// Rellik Fight v0.2 — Entrada Tátil Zero-Latência (D-pad SNES Háptico Throttled + 6 Botões / KOFAS + Defesa 2 Dedos + Teclado)

import { INPUT_BUFFER_FRAMES } from './constants.js';
import { getTopActiveModal, moveFocus2D, focusPrimaryInModal } from './menu-nav.js';

const CARDINALS = new Set(['U', 'D', 'L', 'R']);
const DIAGONALS = new Set(['UL', 'UR', 'DL', 'DR']);

/**
 * Mapeamento angular calibrado para jogo de luta no polegar esquerdo (360°):
 * - Zona morta central alinhada exatamente ao rebaixo circular do novo D-pad (11,5% para engatar, 8,8% para soltar — zero pisca!).
 * - Histerese angular de ±5° na direção ativa: evita tremulação de LED ou pulo acidental ao defender/andar na borda do setor.
 * - Diagonais superiores UL e UR generosas (48° cada), Esquerda/Direita firmes (46°), Agachar (48°), Cima neutro focado (36°).
 */
const DPAD_SECTORS = [
  ['R', 337, 23],
  ['DR', 23, 67],
  ['D', 67, 113],
  ['DL', 113, 157],
  ['L', 157, 203],
  ['UL', 203, 252],
  ['U', 252, 288],
  ['UR', 288, 337]
];

function angleInSector(deg, start, end, pad = 0) {
  const s = (start - pad + 360) % 360;
  const e = (end + pad + 360) % 360;
  return s > e ? (deg >= s || deg < e) : (deg >= s && deg < e);
}

export function resolveDpadDirection(dx, dy, width, prevDir = 'N') {
  const dist = Math.hypot(dx, dy);
  const deadzone = prevDir && prevDir !== 'N' ? width * 0.088 : width * 0.115;
  if (dist < deadzone) return 'N';

  const deg = ((Math.atan2(dy, dx) * 180) / Math.PI + 360) % 360;
  if (prevDir && prevDir !== 'N') {
    for (let i = 0; i < DPAD_SECTORS.length; i++) {
      const sec = DPAD_SECTORS[i];
      if (sec[0] === prevDir && angleInSector(deg, sec[1], sec[2], 5)) {
        return prevDir;
      }
    }
  }
  for (let i = 0; i < DPAD_SECTORS.length; i++) {
    const sec = DPAD_SECTORS[i];
    if (angleInSector(deg, sec[1], sec[2], 0)) return sec[0];
  }
  return 'N';
}

const HAPTICS_STORAGE_KEY = 'rellik_haptics_v1';

let lastVibrateTs = 0;
function safeVibrate(pattern, force = false) {
  const now = performance.now();
  if (!force && now - lastVibrateTs < 24) return; // Evita enfileirar IPC do vibrador no Android
  lastVibrateTs = now;
  if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
    try {
      navigator.vibrate(pattern);
    } catch (_) {}
  }
}

export class InputController {
  constructor({ dpadZone, controlsLayer, arenaViewport, twoFingerBadge, sound, isEditing, isUiBlocked, onPauseToggle }) {
    this.dpadZone = dpadZone;
    this.controlsLayer = controlsLayer;
    this.arenaViewport = arenaViewport;
    this.twoFingerBadge = twoFingerBadge;
    this.sound = sound;
    this.isEditing = isEditing;
    this.isUiBlocked = isUiBlocked;
    this.onPauseToggle = onPauseToggle;

    this.preset = 'arcade'; // 'arcade' | 'kofas'
    this.autoChainToggle = false;
    this.haptics = this._loadHaptics();

    this.touchDir = 'N';
    this.dpadPointerId = null;
    this.dpadStartX = 0;
    this.dpadStartY = 0;
    this.dpadStartAt = 0;
    this.dpadSwipeFired = false;
    this.keys = new Set();

    // Detecção de Dash (duplo toque ou swipe) e Super Jump MvC (↓ -> ↑ ou giro no direcional)
    this.prevHorizDir = '';
    this.lastHorizTapDir = '';
    this.lastHorizTapAt = -1000;
    this.lastDashAt = -1000;
    this.prevWasUp = false;
    this.lastDownAt = -1000;
    this.superJumpQueuedUntil = 0;

    // Defesa com 2 dedos na área livre + botão DEF/ROLAR do preset KOFAS
    this.freePointers = new Map();
    this.twoFingerGuard = false;
    this.twoFingerCrouch = false;
    this.holdGuard = false;
    this.lkHoldTimer = null;

    // Input Buffer pré-alocado/enxuto
    this.buffer = [];

    this._lastDpadVisual = 'N';
    this.btnSuper = document.getElementById('btn-super');
    this.actionBtns = {};
    this._glowTimers = {};
    controlsLayer.querySelectorAll('.fight-btn[data-action]').forEach((btn) => {
      this.actionBtns[btn.dataset.action] = btn;
    });

    // Estado reutilizável (Zero-GC por frame!)
    this._stateObj = {
      dir: 'N',
      up: false,
      down: false,
      left: false,
      right: false,
      twoFingerGuard: false,
      twoFingerCrouch: false,
      holdGuard: false,
      autoChain: false
    };

    this._bindDpad();
    this._bindActionButtons();
    this._bindTwoFingerGuard();
    this._bindKeyboard();
  }

  _loadHaptics() {
    try {
      const raw = typeof localStorage !== 'undefined' ? localStorage.getItem(HAPTICS_STORAGE_KEY) : null;
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          dpad: parsed.dpad !== false,
          buttons: parsed.buttons !== false
        };
      }
    } catch (_) {}
    return { dpad: true, buttons: true };
  }

  _saveHaptics() {
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(HAPTICS_STORAGE_KEY, JSON.stringify(this.haptics));
      }
    } catch (_) {}
  }

  setHaptics({ dpad, buttons }) {
    if (typeof dpad === 'boolean') this.haptics.dpad = dpad;
    if (typeof buttons === 'boolean') this.haptics.buttons = buttons;
    this._saveHaptics();
  }

  getHaptics() {
    return { dpad: this.haptics.dpad, buttons: this.haptics.buttons };
  }

  _vibrate(channel, pattern) {
    if (channel === 'dpad' && !this.haptics.dpad) return;
    if (channel === 'buttons' && !this.haptics.buttons) return;
    safeVibrate(pattern);
  }

  // Vibração forte para impactos especiais (QUEBRA TUDO!!, K.O., etc.) — celular + controle Bluetooth/USB
  triggerImpactRumble(pattern, strong = 0.85, weak = 0.65, durationMs = 280) {
    if (!this.haptics.buttons && !this.haptics.dpad) return;
    safeVibrate(pattern, true);
    if (typeof navigator !== 'undefined' && typeof navigator.getGamepads === 'function') {
      try {
        const pads = navigator.getGamepads() || [];
        for (let i = 0; i < pads.length; i++) {
          const pad = pads[i];
          if (pad && pad.connected && pad.vibrationActuator && typeof pad.vibrationActuator.playEffect === 'function') {
            pad.vibrationActuator.playEffect('dual-rumble', {
              startDelay: 0,
              duration: durationMs,
              strongMagnitude: strong,
              weakMagnitude: weak
            }).catch(() => {});
          }
        }
      } catch (_) {}
    }
  }

  setPreset(preset) {
    this.preset = preset === 'kofas' ? 'kofas' : 'arcade';
    this.holdGuard = false;
  }

  setAutoChain(enabled) {
    this.autoChainToggle = Boolean(enabled);
  }

  updateSuperReadyUI(isReady) {
    if (this.btnSuper) {
      this.btnSuper.classList.toggle('super-ready', Boolean(isReady));
    }
  }

  flashButtonGlow(action, durationMs = 190) {
    const btn = this.actionBtns[action];
    if (!btn) return;
    if (this._glowTimers[action]) {
      window.clearTimeout(this._glowTimers[action]);
    }
    btn.classList.add('is-glow');
    this._glowTimers[action] = window.setTimeout(() => {
      btn.classList.remove('is-glow');
      this._glowTimers[action] = 0;
    }, durationMs);
  }

  _syncDpadVisual() {
    if (!this.dpadZone) return;
    let state = 'N';
    if (this.touchDir !== 'N') {
      state = this.touchDir;
    } else if (this.dpadPointerId !== null) {
      state = 'C';
    } else {
      const kDir = this.peekDirection();
      if (kDir && kDir !== 'N') state = kDir;
    }
    if (state !== this._lastDpadVisual) {
      this._lastDpadVisual = state;
      this.dpadZone.dataset.dpadState = state;
    }
  }

  enqueueAction(action, frame) {
    this.buffer.push({ action, frame });
    if (this.buffer.length > 8) this.buffer.shift();
  }

  consumeBufferedAction(currentFrame, predicate) {
    for (let i = this.buffer.length - 1; i >= 0; i--) {
      const maxAge = this.buffer[i].action === 'SUPER' ? INPUT_BUFFER_FRAMES + 10 : INPUT_BUFFER_FRAMES;
      if (currentFrame - this.buffer[i].frame > maxAge) {
        this.buffer.splice(i, 1);
      }
    }
    for (let i = 0; i < this.buffer.length; i++) {
      if (predicate(this.buffer[i].action)) {
        const action = this.buffer[i].action;
        this.buffer.splice(i, 1);
        return action;
      }
    }
    return null;
  }

  peekDirection() {
    if (this.touchDir !== 'N') return this.touchDir;
    const up = this.keys.has('KeyW') || this.keys.has('ArrowUp') || this.keys.has('GPUp');
    const down = this.keys.has('KeyS') || this.keys.has('ArrowDown') || this.keys.has('GPDown');
    const left = this.keys.has('KeyA') || this.keys.has('ArrowLeft') || this.keys.has('GPLeft');
    const right = this.keys.has('KeyD') || this.keys.has('ArrowRight') || this.keys.has('GPRight');
    const v = up && !down ? 'U' : down && !up ? 'D' : '';
    const h = left && !right ? 'L' : right && !left ? 'R' : '';
    return (v + h) || 'N';
  }

  getState() {
    const dir = this.peekDirection();
    const keyGuard = this.keys.has('Space') || this.keys.has('GPGuard');
    const s = this._stateObj;
    s.dir = dir;
    s.up = dir.includes('U');
    s.down = dir.includes('D');
    s.left = dir.includes('L');
    s.right = dir.includes('R');
    s.twoFingerGuard = this.twoFingerGuard || keyGuard;
    s.twoFingerCrouch = this.twoFingerCrouch || (keyGuard && s.down);
    s.holdGuard = this.holdGuard;
    s.autoChain = this.autoChainToggle || this.preset === 'kofas';
    return s;
  }

  consumeSuperJump() {
    // Opção A: Super Pulo exclusivo pós-Launcher (zero mega pulo acidental no neutro!)
    return false;
  }

  _trackDirectionGestures(nextDir) {
    const now = performance.now();
    const hasDown = nextDir.includes('D');
    const hasUp = nextDir.includes('U');
    const horiz = nextDir.includes('R') ? 'R' : nextDir.includes('L') ? 'L' : '';

    // Dash por duplo toque pra frente ou pra trás (→ → ou ← ← em até 270ms)
    if (horiz && horiz !== this.prevHorizDir && !hasUp && !hasDown) {
      if (horiz === this.lastHorizTapDir && now - this.lastHorizTapAt <= 270 && now - this.lastDashAt > 200) {
        this._emit(horiz === 'R' ? 'DASH_R' : 'DASH_L');
        this.lastDashAt = now;
        this.lastHorizTapAt = 0;
        this.lastHorizTapDir = '';
        this._vibrate('dpad', 22);
      } else {
        this.lastHorizTapDir = horiz;
        this.lastHorizTapAt = now;
      }
    }
    this.prevHorizDir = horiz;
  }

  _bindDpad() {
    const updateFromPointer = (e) => {
      const rect = this.dpadZone.getBoundingClientRect();
      const cx = rect.left + rect.width * 0.5;
      const cy = rect.top + rect.height * 0.5;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;

      const dir = resolveDpadDirection(dx, dy, rect.width, this.touchDir);
      this._setTouchDir(dir);
    };

    this.dpadZone.addEventListener('pointerdown', (e) => {
      if (this.isEditing()) return;
      e.preventDefault();
      e.stopPropagation();
      this.sound.unlock();
      if (this.dpadPointerId !== null) return;
      this.dpadPointerId = e.pointerId;
      this.dpadStartX = e.clientX;
      this.dpadStartY = e.clientY;
      this.dpadStartAt = performance.now();
      this.dpadSwipeFired = false;
      this.dpadZone.setPointerCapture(e.pointerId);
      updateFromPointer(e);
    });

    this.dpadZone.addEventListener('pointermove', (e) => {
      if (this.isEditing() || e.pointerId !== this.dpadPointerId) return;
      e.preventDefault();
      updateFromPointer(e);

      // Deslizar rápido o dedo (swipe) no D-pad dispara Dash APENAS em movimento puramente horizontal
      // que termina claramente no lado correspondente do D-pad (nunca ao subir de L -> UL para pular pra trás!)
      if (!this.dpadSwipeFired && (this.touchDir === 'R' || this.touchDir === 'L')) {
        const dt = performance.now() - this.dpadStartAt;
        const dx = e.clientX - this.dpadStartX;
        const dy = e.clientY - this.dpadStartY;
        const rect = this.dpadZone.getBoundingClientRect();
        const cx = rect.left + rect.width * 0.5;
        const threshold = Math.max(38, rect.width * 0.36);
        const horizontalClean = Math.abs(dy) < Math.abs(dx) * 0.42 && dy > -18;
        const matchesSide =
          (dx > 0 && this.touchDir === 'R' && e.clientX > cx + rect.width * 0.16) ||
          (dx < 0 && this.touchDir === 'L' && e.clientX < cx - rect.width * 0.16);

        if (dt <= 165 && Math.abs(dx) >= threshold && horizontalClean && matchesSide) {
          const now = performance.now();
          if (now - this.lastDashAt > 240) {
            this.dpadSwipeFired = true;
            this.lastDashAt = now;
            this._emit(dx > 0 ? 'DASH_R' : 'DASH_L');
            this._vibrate('dpad', 22);
          }
        }
      }
    });

    const releaseDpad = (e) => {
      if (e.pointerId !== this.dpadPointerId) return;
      this.dpadPointerId = null;
      this._setTouchDir('N');
      this._syncDpadVisual();
    };

    this.dpadZone.addEventListener('pointerup', releaseDpad);
    this.dpadZone.addEventListener('pointercancel', releaseDpad);
    this.dpadZone.addEventListener('lostpointercapture', releaseDpad);
  }

  _setTouchDir(nextDir) {
    if (nextDir === this.touchDir) {
      this._syncDpadVisual();
      return;
    }
    this.touchDir = nextDir;
    this._trackDirectionGestures(nextDir);

    if (CARDINALS.has(nextDir)) {
      this._vibrate('dpad', 24);
    } else if (DIAGONALS.has(nextDir)) {
      this._vibrate('dpad', 16);
    }

    this._syncDpadVisual();
  }

  _bindActionButtons() {
    const buttons = this.controlsLayer.querySelectorAll('.fight-btn');

    buttons.forEach((btn) => {
      const action = btn.dataset.action;
      const activePointers = new Set();

      btn.addEventListener('pointerdown', (e) => {
        if (this.isEditing()) return;
        e.preventDefault();
        e.stopPropagation();
        this.sound.unlock();
        activePointers.add(e.pointerId);
        btn.classList.add('pressed');

        // No preset KOF ALLSTAR, o botão LK vira DEF/ROLAR (toque = Rolamento KOF, segurar = Guarda!)
        if (action === 'LK' && this.preset === 'kofas') {
          this.holdGuard = true;
          this.lkHoldTimer = window.setTimeout(() => {
            this.lkHoldTimer = null;
          }, 150);
          this._vibrate('buttons', 20);
          return;
        }

        // Todos os botões (inclusive SUPER!) com LATÊNCIA ZERO no pointerdown e pulso tátil firme!
        this._emit(action);
        const pulse = action === 'SUPER' ? [30, 26, 48] : (action === 'HP' || action === 'HK' || action === 'SP') ? 30 : 22;
        this._vibrate('buttons', pulse);
      });

      const releaseBtn = (e) => {
        if (e && e.pointerId !== undefined) {
          activePointers.delete(e.pointerId);
        } else {
          activePointers.clear();
        }
        if (activePointers.size === 0) {
          btn.classList.remove('pressed');
        }
        if (action === 'LK' && this.preset === 'kofas') {
          this.holdGuard = false;
          if (this.lkHoldTimer !== null) {
            window.clearTimeout(this.lkHoldTimer);
            this.lkHoldTimer = null;
            this._emit('ROLL');
          }
        }
      };

      btn.addEventListener('pointerup', releaseBtn);
      btn.addEventListener('pointercancel', releaseBtn);
      btn.addEventListener('pointerleave', (e) => {
        if (activePointers.has(e.pointerId)) releaseBtn(e);
      });
    });
  }

  _bindTwoFingerGuard() {
    const isInsideUI = (target) => {
      if (!target || !target.closest) return false;
      return Boolean(
        target.closest('.hud-control') ||
        target.closest('.top-utility-bar') ||
        target.closest('.hud-editor-panel') ||
        target.closest('.portrait-guard')
      );
    };

    const recalc = () => {
      const count = this.freePointers.size;
      const wasActive = this.twoFingerGuard;
      this.twoFingerGuard = !this.isEditing() && count >= 2;

      if (this.twoFingerGuard) {
        let sumY = 0;
        let sumDy = 0;
        this.freePointers.forEach((p) => {
          sumY += p.y;
          sumDy += p.y - p.startY;
        });
        const avgY = sumY / count;
        const avgDy = sumDy / count;
        const rect = this.arenaViewport.getBoundingClientRect();
        this.twoFingerCrouch = avgDy > 22 || avgY > rect.top + rect.height * 0.62;
        if (!wasActive) this._vibrate('buttons', 22);
      } else {
        this.twoFingerCrouch = false;
      }

      if (this.twoFingerBadge) {
        this.twoFingerBadge.classList.toggle('active', this.twoFingerGuard);
        this.twoFingerBadge.textContent = this.twoFingerCrouch
          ? 'DEFESA 2 DEDOS (AGACHADA)'
          : 'DEFESA 2 DEDOS';
      }
    };

    window.addEventListener('pointerdown', (e) => {
      if (this.isEditing() || (this.isUiBlocked && this.isUiBlocked()) || isInsideUI(e.target)) return;
      this.sound.unlock();
      this.freePointers.set(e.pointerId, {
        x: e.clientX,
        y: e.clientY,
        startX: e.clientX,
        startY: e.clientY,
        startAt: performance.now(),
        swiped: false
      });
      recalc();
    });

    window.addEventListener('pointermove', (e) => {
      const entry = this.freePointers.get(e.pointerId);
      if (!entry) return;
      entry.x = e.clientX;
      entry.y = e.clientY;

      // Swipe rápido com 1 dedo livre na arena também dispara Dash!
      if (!entry.swiped && this.freePointers.size === 1) {
        const dt = performance.now() - entry.startAt;
        const dx = entry.x - entry.startX;
        const dy = entry.y - entry.startY;
        if (dt <= 220 && Math.abs(dx) >= 44 && Math.abs(dx) > Math.abs(dy) * 1.6) {
          const now = performance.now();
          if (now - this.lastDashAt > 220) {
            entry.swiped = true;
            this.lastDashAt = now;
            this._emit(dx > 0 ? 'DASH_R' : 'DASH_L');
            this._vibrate('dpad', 22);
          }
        }
      }

      recalc();
    });

    const removeFree = (e) => {
      if (!this.freePointers.has(e.pointerId)) return;
      this.freePointers.delete(e.pointerId);
      recalc();
    };

    window.addEventListener('pointerup', removeFree);
    window.addEventListener('pointercancel', removeFree);
  }

  _bindKeyboard() {
    const keyMap = {
      KeyU: 'LP',
      KeyI: 'HP',
      KeyO: 'SP',
      KeyJ: 'LK',
      KeyK: 'HK',
      KeyL: 'SUPER',
      ShiftLeft: 'ROLL',
      ShiftRight: 'ROLL'
    };

    const combatNavKeys = new Set([
      'Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight',
      'KeyW', 'KeyA', 'KeyS', 'KeyD', 'KeyU', 'KeyI', 'KeyO', 'KeyJ', 'KeyK', 'KeyL',
      'Slash', 'Quote', 'F3'
    ]);

    const isEditableTarget = (target) => Boolean(
      target && (
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.tagName === 'SELECT' ||
        target.isContentEditable
      )
    );

    // Bloqueia o "Localizar ao digitar" (Quick Find) do Firefox/Gecko em QUALQUER tela do jogo
    window.addEventListener('keypress', (e) => {
      if (isEditableTarget(e.target)) return;
      const isPlain = !e.ctrlKey && !e.metaKey && !e.altKey && typeof e.key === 'string' && e.key.length === 1;
      const isInteractiveFocus = e.target && (e.target.tagName === 'BUTTON' || e.target.tagName === 'A');
      if (isPlain && !(e.key === ' ' && isInteractiveFocus)) {
        e.preventDefault();
      }
    }, true);

    window.addEventListener('keydown', (e) => {
      if (isEditableTarget(e.target)) return;

      // Bloqueia Ctrl+F, F3, / e ' e digitação avulsa fora de inputs em TODAS as telas (inclusive menus/pausa/seleção)
      // para nunca abrir o Quick Find do Firefox nem derrubar o fullscreen no ESC!
      const keyLower = String(e.key || '').toLowerCase();
      const isFindShortcut = ((e.ctrlKey || e.metaKey) && (keyLower === 'f' || keyLower === 'g')) || e.code === 'F3';
      const isPlainTypingKey = !e.ctrlKey && !e.metaKey && !e.altKey && typeof e.key === 'string' && e.key.length === 1;
      const isInteractiveFocus = e.target && (e.target.tagName === 'BUTTON' || e.target.tagName === 'A');
      if (isFindShortcut || (isPlainTypingKey && !(e.key === ' ' && isInteractiveFocus))) {
        e.preventDefault();
      }

      if (this.isEditing()) return;
      if (this.isUiBlocked && this.isUiBlocked()) return;

      // Em combate: Enter ou P funcionam como START / PAUSA (padrão fliperama!)
      if ((e.code === 'Enter' || e.code === 'KeyP') && !e.repeat && this.onPauseToggle) {
        e.preventDefault();
        this.sound.unlock();
        this.onPauseToggle();
        return;
      }

      if (isPlainTypingKey || combatNavKeys.has(e.code)) {
        e.preventDefault();
      }

      if (e.repeat) return;
      this.sound.unlock();
      this.keys.add(e.code);
      this._trackDirectionGestures(this.peekDirection());
      this._syncDpadVisual();
      const mapped = keyMap[e.code];
      if (mapped) {
        if (this.actionBtns[mapped]) this.actionBtns[mapped].classList.add('pressed');
        this._emit(mapped);
      }
    });

    window.addEventListener('keyup', (e) => {
      this.keys.delete(e.code);
      this._trackDirectionGestures(this.peekDirection());
      this._syncDpadVisual();
      const mapped = keyMap[e.code];
      if (mapped && this.actionBtns[mapped]) {
        this.actionBtns[mapped].classList.remove('pressed');
      }
    });

    this._bindGamepad();

    window.addEventListener('blur', () => {
      this.keys.clear();
      this.freePointers.clear();
      this.dpadPointerId = null;
      if (this.lkHoldTimer) {
        clearTimeout(this.lkHoldTimer);
        this.lkHoldTimer = null;
      }
      this.twoFingerGuard = false;
      this.twoFingerCrouch = false;
      this.holdGuard = false;
      this._setTouchDir('N');
      this._syncDpadVisual();
      Object.keys(this.actionBtns).forEach((k) => {
        this.actionBtns[k].classList.remove('pressed');
      });
    });
  }

  // Gamepad (Bluetooth/USB) via Gamepad API — mapeamento padrão (Xbox/PlayStation/8BitDo):
  // D-Pad/Analógico = mover · X=LP · Y=HP · A=LK · B=HK · RB=SP · RT=★ · LB=Defesa · LT=Rolar
  _bindGamepad() {
    if (typeof navigator === 'undefined' || !navigator.getGamepads) return;
    const btnMap = { 2: 'LP', 3: 'HP', 0: 'LK', 1: 'HK', 5: 'SP', 7: 'SUPER', 6: 'ROLL' };
    const prev = {};
    const dirKeys = ['GPUp', 'GPDown', 'GPLeft', 'GPRight', 'GPGuard'];
    let active = false;
    let lastDir = 'N';
    let wasBlocked = false;

    const setKey = (k, on) => {
      if (on) this.keys.add(k); else this.keys.delete(k);
    };

    window.addEventListener('gamepadconnected', (e) => {
      document.documentElement.classList.add('has-gamepad');
      window.dispatchEvent(new CustomEvent('bpr-gamepad', { detail: { connected: true, id: e.gamepad.id } }));
    });
    window.addEventListener('gamepaddisconnected', () => {
      const any = Array.from(navigator.getGamepads() || []).some(Boolean);
      if (!any) {
        document.documentElement.classList.remove('has-gamepad');
        dirKeys.forEach((k) => this.keys.delete(k));
        lastDir = 'N';
        window.dispatchEvent(new CustomEvent('bpr-gamepad', { detail: { connected: false } }));
      }
    });

    const poll = () => {
      if (document.hidden) {
        requestAnimationFrame(poll);
        return;
      }
      const pads = navigator.getGamepads() || [];
      let pad = null;
      for (const p of pads) { if (p && p.connected) { pad = p; break; } }
      const blocked = this.isEditing() || (this.isUiBlocked && this.isUiBlocked());
      if (pad && !blocked) {
        active = true;
        const ax = pad.axes[0] || 0;
        const ay = pad.axes[1] || 0;
        const b = (i) => Boolean(pad.buttons[i] && pad.buttons[i].pressed);
        setKey('GPLeft', b(14) || ax < -0.5);
        setKey('GPRight', b(15) || ax > 0.5);
        setKey('GPUp', b(12) || ay < -0.6);
        setKey('GPDown', b(13) || ay > 0.6);
        setKey('GPGuard', b(4));
        const dir = this.peekDirection();
        if (dir !== lastDir) {
          lastDir = dir;
          this._trackDirectionGestures(dir);
          this._syncDpadVisual();
        }
        for (const i in btnMap) {
          const now = b(Number(i));
          const act = btnMap[i];
          if (this.actionBtns[act]) this.actionBtns[act].classList.toggle('pressed', now);
          if (now && !prev[i]) {
            this.sound.unlock();
            this._emit(act);
          }
          prev[i] = now;
        }
        const startNow = b(9);
        if (startNow && !prev[9] && this.onPauseToggle) {
          this.sound.unlock();
          this.onPauseToggle();
        }
        prev[9] = startNow;
      } else {
        if (active) {
          active = false;
          dirKeys.forEach((k) => this.keys.delete(k));
          lastDir = 'N';
        }
        if (pad && blocked) {
          const b = (i) => Boolean(pad.buttons[i] && pad.buttons[i].pressed);
          for (const i in btnMap) {
            prev[i] = b(Number(i));
          }
          prev[9] = b(9);
        }
      }
      if (pad && blocked && !this.isEditing()) {
        if (!wasBlocked) {
          const b = (i) => Boolean(pad.buttons[i] && pad.buttons[i].pressed);
          this._gpMenu = { a: b(0), b: b(1), start: b(9), dirAt: performance.now() };
        }
        this._gamepadMenu(pad);
      }
      wasBlocked = blocked;
      requestAnimationFrame(poll);
    };
    requestAnimationFrame(poll);
  }

  // Navega menus (capa, elenco, torre, pausa, continue, oficina, guia, vitória) com o controle:
  // D-Pad/analógico move o foco (compartilhado com teclado via menu-nav.js), A confirma, B volta/fecha, Start joga!
  _gamepadMenu(pad) {
    const modal = getTopActiveModal();
    if (!modal) return;
    const b = (i) => Boolean(pad.buttons[i] && pad.buttons[i].pressed);
    const ax = pad.axes[0] || 0;
    const ay = pad.axes[1] || 0;
    let dx = 0;
    let dy = 0;
    if (b(14) || ax < -0.6) dx = -1; else if (b(15) || ax > 0.6) dx = 1;
    if (b(12) || ay < -0.6) dy = -1; else if (b(13) || ay > 0.6) dy = 1;
    const st = this._gpMenu || (this._gpMenu = { a: false, b: false, start: false, dirAt: 0 });
    const now = performance.now();
    if ((dx || dy) && now - st.dirAt > 190) {
      st.dirAt = now;
      moveFocus2D(modal, dx, dy, this.sound);
    }
    const a = b(0);
    if (a && !st.a) {
      this.sound.unlock();
      const cur = modal.contains(document.activeElement) ? document.activeElement : null;
      if (modal.id === 'roster-modal' && cur && cur.classList.contains('roster-slot')) {
        const go = modal.querySelector('#btn-roster-start');
        if (go && !go.disabled) go.click();
      } else if (cur && typeof cur.click === 'function') {
        cur.click();
      } else {
        const primary = focusPrimaryInModal(modal);
        if (primary && typeof primary.click === 'function') primary.click();
      }
    }
    st.a = a;
    const back = b(1);
    if (back && !st.b) {
      const closer = modal.querySelector('#btn-pause-resume, #btn-guide-close, #btn-roster-back, #btn-suggest-close, #btn-continue-no');
      if (closer && closer.offsetParent !== null) {
        closer.click();
      } else {
        window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', code: 'Escape', bubbles: true }));
      }
    }
    st.b = back;
    const start = b(9);
    if (start && !st.start) {
      const go = modal.querySelector('#btn-splash-gate, #btn-splash-start, #btn-continue-yes, #btn-pause-resume, #btn-roster-start, #btn-title-tower, #btn-title-roster, #btn-victory-rematch');
      if (go && !go.disabled && go.offsetParent !== null) go.click();
    }
    st.start = start;
  }

  _emit(action) {
    if (this.onAction) this.onAction(action);
  }
}
