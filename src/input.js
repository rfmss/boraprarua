// Rellik Fight / Bora Pra Rua — Entrada Tátil Zero-Latência + 2 Jogadores (Mesmo PC) + Configurador de Gamepad & Teclado

import { INPUT_BUFFER_FRAMES } from './constants.js';
import { getTopActiveModal, moveFocus2D, focusPrimaryInModal } from './menu-nav.js';

const CARDINALS = new Set(['U', 'D', 'L', 'R']);
const DIAGONALS = new Set(['UL', 'UR', 'DL', 'DR']);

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
const CONTROLS_STORAGE_KEY = 'bpr_controls_v1';

export const BINDABLE_ACTIONS = [
  { id: 'LP', name: 'SB • SOCO', desc: 'Fraco (2× Médio)' },
  { id: 'HP', name: 'SA • FORTE', desc: 'Soco Forte / ↓+SA Sobe' },
  { id: 'SP', name: 'SM • RAJADA', desc: 'Poder / Especial Dir.' },
  { id: 'LK', name: 'CB • CHUTE', desc: 'Fraco (2× Médio)' },
  { id: 'HK', name: 'CA • SUBIR', desc: 'Chute Alto / Launcher' },
  { id: 'SUPER', name: '★ RAJADÃO', desc: 'Especial (100% Barra)' },
  { id: 'GUARD', name: 'DEFESA', desc: 'Segurar Guarda' },
  { id: 'ROLL', name: 'ROLAR', desc: 'Esquiva Invulnerável' }
];

export const DEFAULT_CONTROLS_CONFIG = {
  p1Source: 'auto', // 'auto' | 'kb_left' | 'gp0' | 'gp1'
  p2Source: 'auto', // 'auto' | 'kb_right' | 'gp0' | 'gp1'
  p1: {
    gamepad: { LP: 2, HP: 3, LK: 0, HK: 1, SP: 5, SUPER: 7, GUARD: 4, ROLL: 6 },
    keyboard: { LP: 'KeyU', HP: 'KeyI', SP: 'KeyO', LK: 'KeyJ', HK: 'KeyK', SUPER: 'KeyL', GUARD: 'Space', ROLL: 'ShiftLeft' }
  },
  p2: {
    gamepad: { LP: 2, HP: 3, LK: 0, HK: 1, SP: 5, SUPER: 7, GUARD: 4, ROLL: 6 },
    keyboard: { LP: 'Numpad4', HP: 'Numpad5', SP: 'Numpad6', LK: 'Numpad1', HK: 'Numpad2', SUPER: 'Numpad3', GUARD: 'Numpad0', ROLL: 'NumpadEnter' }
  }
};

// Teclas secundárias automáticas do P2 para notebooks sem Numpad!
const P2_NOTEBOOK_FALLBACK = {
  KeyN: 'LP',
  KeyM: 'HP',
  Comma: 'SP',
  KeyH: 'LK',
  KeyB: 'HK',
  Period: 'SUPER',
  Slash: 'GUARD',
  ShiftRight: 'ROLL'
};

export function formatGamepadButtonLabel(idx) {
  const map = {
    0: 'A / ✕',
    1: 'B / ○',
    2: 'X / □',
    3: 'Y / △',
    4: 'LB / L1',
    5: 'RB / R1',
    6: 'LT / L2',
    7: 'RT / R2',
    8: 'SELECT',
    9: 'START',
    10: 'L3',
    11: 'R3',
    12: '↑',
    13: '↓',
    14: '←',
    15: '→'
  };
  return map[idx] || `BOTÃO ${idx}`;
}

export function formatKeyLabel(code) {
  if (!code) return '—';
  if (code.startsWith('Key')) return code.slice(3);
  if (code.startsWith('Digit')) return code.slice(5);
  if (code.startsWith('Numpad')) {
    const rest = code.slice(6);
    if (rest === 'Enter') return 'NUM ENTER';
    return `NUM ${rest}`;
  }
  const special = {
    Space: 'ESPAÇO',
    ShiftLeft: 'SHIFT ESQ',
    ShiftRight: 'SHIFT DIR',
    ControlLeft: 'CTRL ESQ',
    ControlRight: 'CTRL DIR',
    AltLeft: 'ALT ESQ',
    AltRight: 'ALT DIR',
    Comma: ',',
    Period: '.',
    Slash: '/',
    Semicolon: ';',
    Quote: "'",
    BracketLeft: '[',
    BracketRight: ']',
    Backslash: '\\',
    Minus: '-',
    Equal: '=',
    Enter: 'ENTER',
    Backspace: 'BACKSPACE',
    ArrowUp: '↑',
    ArrowDown: '↓',
    ArrowLeft: '←',
    ArrowRight: '→'
  };
  return special[code] || code.toUpperCase();
}

function cloneDefaultControls() {
  return {
    p1Source: DEFAULT_CONTROLS_CONFIG.p1Source,
    p2Source: DEFAULT_CONTROLS_CONFIG.p2Source,
    p1: {
      gamepad: { ...DEFAULT_CONTROLS_CONFIG.p1.gamepad },
      keyboard: { ...DEFAULT_CONTROLS_CONFIG.p1.keyboard }
    },
    p2: {
      gamepad: { ...DEFAULT_CONTROLS_CONFIG.p2.gamepad },
      keyboard: { ...DEFAULT_CONTROLS_CONFIG.p2.keyboard }
    }
  };
}

function shortPadName(rawId, fallbackIdx) {
  if (!rawId) return `CONTROLE ${fallbackIdx + 1}`;
  const clean = String(rawId)
    .replace(/\s*\(STANDARD GAMEPAD.*?\)/gi, '')
    .replace(/\s*\(Vendor:.*?\)/gi, '')
    .replace(/standard gamepad/gi, '')
    .trim();
  if (!clean) return `CONTROLE ${fallbackIdx + 1}`;
  return clean.length > 22 ? `${clean.slice(0, 21).trim()}…` : clean;
}

let lastVibrateTs = 0;
function safeVibrate(pattern, force = false) {
  const now = performance.now();
  if (!force && now - lastVibrateTs < 24) return;
  lastVibrateTs = now;
  if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
    try {
      navigator.vibrate(pattern);
    } catch (_) {}
  }
}

// =========================================================
// SLOT DE ENTRADA DO JOGADOR 2 (MESMA INTERFACE DO P1 — ZERO-GC!)
// =========================================================
class Player2InputProxy {
  constructor(parent) {
    this.parent = parent;
    this.buffer = [];
    this.onAction = null;
    this.autoChainToggle = false;
    this.prevHorizDir = '';
    this.lastHorizTapDir = '';
    this.lastHorizTapAt = -1000;
    this.lastDashAt = -1000;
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

  consumeSuperJump() {
    return false;
  }

  updateSuperReadyUI() {}
  flashButtonGlow() {}

  peekDirection() {
    const k = this.parent.p2Keys;
    const up = k.has('ArrowUp') || k.has('GPUp');
    const down = k.has('ArrowDown') || k.has('GPDown');
    const left = k.has('ArrowLeft') || k.has('GPLeft');
    const right = k.has('ArrowRight') || k.has('GPRight');
    const v = up && !down ? 'U' : down && !up ? 'D' : '';
    const h = left && !right ? 'L' : right && !left ? 'R' : '';
    return (v + h) || 'N';
  }

  getState() {
    const dir = this.peekDirection();
    const guardOn = this.parent.p2Keys.has('KBGuard') || this.parent.p2Keys.has('GPGuard');
    const s = this._stateObj;
    s.dir = dir;
    s.up = dir.includes('U');
    s.down = dir.includes('D');
    s.left = dir.includes('L');
    s.right = dir.includes('R');
    s.twoFingerGuard = guardOn;
    s.twoFingerCrouch = guardOn && s.down;
    s.holdGuard = false;
    s.autoChain = this.autoChainToggle || this.parent.preset === 'kofas';
    return s;
  }

  trackDirectionGestures(nextDir) {
    const now = performance.now();
    const hasDown = nextDir.includes('D');
    const hasUp = nextDir.includes('U');
    const horiz = nextDir.includes('R') ? 'R' : nextDir.includes('L') ? 'L' : '';
    if (horiz && horiz !== this.prevHorizDir && !hasUp && !hasDown) {
      if (horiz === this.lastHorizTapDir && now - this.lastHorizTapAt <= 270 && now - this.lastDashAt > 200) {
        this._emit(horiz === 'R' ? 'DASH_R' : 'DASH_L');
        this.lastDashAt = now;
        this.lastHorizTapAt = 0;
        this.lastHorizTapDir = '';
      } else {
        this.lastHorizTapDir = horiz;
        this.lastHorizTapAt = now;
      }
    }
    this.prevHorizDir = horiz;
  }

  _emit(action) {
    if (this.onAction) this.onAction(action);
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
    this.versusMode = false;
    this.haptics = this._loadHaptics();
    this.config = this._loadControlsConfig();
    this._rebuildKeyLookups();

    this.touchDir = 'N';
    this.dpadPointerId = null;
    this.dpadStartX = 0;
    this.dpadStartY = 0;
    this.dpadStartAt = 0;
    this.dpadSwipeFired = false;
    this.keys = new Set();
    this.p2Keys = new Set();

    // Proxy completo do P2 (para Modo Versus 2P)
    this.p2 = new Player2InputProxy(this);

    // Estado de remapeamento e teste ao vivo na tela Controles & Gamepad
    this._rebind = null; // { player: 'p1'|'p2', device: 'gamepad'|'keyboard', action, onDone, startedAt }
    this.onLiveInput = null;
    this.onGamepadChange = null;
    this.onVersusMenuInput = null;

    this.prevHorizDir = '';
    this.lastHorizTapDir = '';
    this.lastHorizTapAt = -1000;
    this.lastDashAt = -1000;
    this.prevWasUp = false;
    this.lastDownAt = -1000;
    this.superJumpQueuedUntil = 0;

    this.freePointers = new Map();
    this.twoFingerGuard = false;
    this.twoFingerCrouch = false;
    this.holdGuard = false;
    this.lkHoldTimer = null;

    this.buffer = [];

    this._lastDpadVisual = 'N';
    this.btnSuper = document.getElementById('btn-super');
    this.actionBtns = {};
    this._glowTimers = {};
    controlsLayer.querySelectorAll('.fight-btn[data-action]').forEach((btn) => {
      this.actionBtns[btn.dataset.action] = btn;
    });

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

  _loadControlsConfig() {
    const base = cloneDefaultControls();
    try {
      const raw = typeof localStorage !== 'undefined' ? localStorage.getItem(CONTROLS_STORAGE_KEY) : null;
      if (!raw) return base;
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        if (['auto', 'kb_left', 'gp0', 'gp1'].includes(parsed.p1Source)) base.p1Source = parsed.p1Source;
        if (['auto', 'kb_right', 'gp0', 'gp1'].includes(parsed.p2Source)) base.p2Source = parsed.p2Source;
        for (const p of ['p1', 'p2']) {
          if (parsed[p] && parsed[p].gamepad) {
            for (const act of Object.keys(base[p].gamepad)) {
              const v = parsed[p].gamepad[act];
              if (typeof v === 'number' && v >= 0 && v <= 17) base[p].gamepad[act] = v;
            }
          }
          if (parsed[p] && parsed[p].keyboard) {
            for (const act of Object.keys(base[p].keyboard)) {
              const v = parsed[p].keyboard[act];
              if (typeof v === 'string' && v.length > 0) base[p].keyboard[act] = v;
            }
          }
        }
      }
    } catch (_) {}
    return base;
  }

  _saveControlsConfig() {
    this._rebuildKeyLookups();
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(CONTROLS_STORAGE_KEY, JSON.stringify(this.config));
      }
    } catch (_) {}
  }

  _rebuildKeyLookups() {
    const p1CodeToAction = Object.create(null);
    for (const [act, code] of Object.entries(this.config.p1.keyboard)) {
      if (code) p1CodeToAction[code] = act;
    }
    const p2CodeToAction = Object.create(null);
    for (const [act, code] of Object.entries(this.config.p2.keyboard)) {
      if (code) p2CodeToAction[code] = act;
    }
    // Adiciona fallback notebook do P2 sem sobrescrever teclas customizadas do P1 nem do P2
    for (const [code, act] of Object.entries(P2_NOTEBOOK_FALLBACK)) {
      if (!p1CodeToAction[code] && !p2CodeToAction[code]) {
        p2CodeToAction[code] = act;
      }
    }
    this._p1CodeToAction = p1CodeToAction;
    this._p2CodeToAction = p2CodeToAction;
  }

  getControlsConfig() {
    return this.config;
  }

  resetControlsConfig() {
    this.config = cloneDefaultControls();
    this._saveControlsConfig();
  }

  setVersusMode(enabled) {
    this.versusMode = Boolean(enabled);
    this.keys.clear();
    this.p2Keys.clear();
    this.buffer.length = 0;
    this.p2.buffer.length = 0;
  }

  cyclePlayerSource(player) {
    const order = player === 'p1'
      ? ['auto', 'kb_left', 'gp0', 'gp1']
      : ['auto', 'kb_right', 'gp0', 'gp1'];
    const key = player === 'p1' ? 'p1Source' : 'p2Source';
    const cur = this.config[key] || 'auto';
    const next = order[(order.indexOf(cur) + 1) % order.length];
    this.config[key] = next;
    // Evita que P1 e P2 escolham explicitamente o MESMO gamepad ao mesmo tempo
    const otherKey = player === 'p1' ? 'p2Source' : 'p1Source';
    if ((next === 'gp0' || next === 'gp1') && this.config[otherKey] === next) {
      this.config[otherKey] = otherKey === 'p1Source' ? 'kb_left' : 'kb_right';
    }
    this._saveControlsConfig();
    return next;
  }

  swapPlayers() {
    const resolved = this.getActiveAssignment(true);
    const n = resolved.connectedPads.length;
    if (n >= 2) {
      const p1Was = resolved.p1PadIdx === 1 ? 'gp1' : 'gp0';
      this.config.p1Source = p1Was === 'gp0' ? 'gp1' : 'gp0';
      this.config.p2Source = p1Was === 'gp0' ? 'gp0' : 'gp1';
    } else if (n === 1) {
      // Com 1 controle: alterna entre (P1 Controle + P2 Teclado) e (P1 Teclado + P2 Controle)!
      if (resolved.p2PadIdx === 0) {
        this.config.p1Source = 'gp0';
        this.config.p2Source = 'kb_right';
      } else {
        this.config.p1Source = 'kb_left';
        this.config.p2Source = 'gp0';
      }
    } else {
      // Sem gamepads: ativa Teclado Dividido (P1 WASD + P2 Setas) ou volta pro P1 sozinho!
      if (this.config.p2Source === 'kb_right') {
        this.config.p1Source = 'auto';
        this.config.p2Source = 'auto';
      } else {
        this.config.p1Source = 'kb_left';
        this.config.p2Source = 'kb_right';
      }
    }
    this._saveControlsConfig();
  }

  getConnectedGamepads() {
    if (typeof navigator === 'undefined' || !navigator.getGamepads) return [];
    const raw = navigator.getGamepads() || [];
    const list = [];
    for (let i = 0; i < raw.length; i++) {
      const p = raw[i];
      if (p && p.connected) {
        list.push({ index: p.index, slot: list.length, id: p.id, shortName: shortPadName(p.id, list.length), pad: p });
      }
    }
    return list;
  }

  getActiveAssignment(forVersus = this.versusMode) {
    const pads = this.getConnectedGamepads();
    const n = pads.length;
    let p1PadIdx = -1;
    let p2PadIdx = -1;
    let p1Kb = true;
    let p2Kb = false;
    let p1AllowArrows = true;

    const s1 = this.config.p1Source || 'auto';
    const s2 = this.config.p2Source || 'auto';

    if (!forVersus) {
      // Modo 1P: P1 aceita Teclado completo (WASD + Setas + UIOJKL) + Toque + Gamepad
      p1Kb = true;
      p2Kb = false;
      p1AllowArrows = true;
      if (s1 === 'gp0' && n >= 1) p1PadIdx = 0;
      else if (s1 === 'gp1' && n >= 2) p1PadIdx = 1;
      else if (s1 === 'auto' && n >= 1) p1PadIdx = 0;
      else if (s1 === 'kb_left') p1PadIdx = -1;
    } else {
      // Modo Versus 2P — REGRA ANTI-MISTURA:
      // Nunca divide Setas (P2) com golpes (P1) no automático!
      // Só entrega Setas ao P2 quando o usuário escolheu explicitamente P2 = TECLADO DIR (kb_right).
      if (s1 === 'gp0' && n >= 1) p1PadIdx = 0;
      else if (s1 === 'gp1' && n >= 2) p1PadIdx = 1;

      if (s2 === 'gp0' && n >= 1 && p1PadIdx !== 0) p2PadIdx = 0;
      else if (s2 === 'gp1' && n >= 2 && p1PadIdx !== 1) p2PadIdx = 1;
      else if (s2 === 'kb_right') p2Kb = true;

      if (s1 === 'auto') {
        if (n >= 1 && p2PadIdx !== 0) p1PadIdx = 0;
        else if (n >= 2 && p2PadIdx !== 1) p1PadIdx = 1;
      }
      if (s2 === 'auto') {
        // Em AUTO: P2 só assume automaticamente se houver um 2º controle livre plugado!
        if (n >= 2) {
          p2PadIdx = p1PadIdx === 1 ? 0 : 1;
        }
      }

      // P1 sempre pode usar teclado (exceto se explicitamente travado no gamepad sem necessidade, mas manter backup é seguro)
      p1Kb = true;
      // Setas ficam no P1 (movimento + golpes 100% juntos!) a menos que P2 esteja explicitamente no Teclado Dividido!
      p1AllowArrows = !p2Kb;
    }

    const p1Summary = p1PadIdx >= 0 && pads[p1PadIdx]
      ? `CONTROLE ${p1PadIdx + 1} (${pads[p1PadIdx].shortName})`
      : (p1AllowArrows ? 'TECLADO COMPLETO (WASD/SETAS + UIOJKL)' : 'TECLADO ESQ (WASD + UIOJKL)');
    const p2Summary = p2PadIdx >= 0 && pads[p2PadIdx]
      ? `CONTROLE ${p2PadIdx + 1} (${pads[p2PadIdx].shortName})`
      : p2Kb
        ? 'TECLADO DIR (SETAS + NUM / NM,)'
        : 'AGUARDANDO (PLUGUE 2º CONTROLE OU ATIVE EM CONTROLES)';

    return {
      connectedPads: pads,
      p1PadIdx,
      p2PadIdx,
      p1Kb,
      p2Kb,
      p1AllowArrows,
      p1Summary,
      p2Summary
    };
  }

  startRebind(player, device, action, onDone) {
    this._rebind = {
      player: player === 'p2' ? 'p2' : 'p1',
      device: device === 'keyboard' ? 'keyboard' : 'gamepad',
      action,
      onDone,
      startedAt: performance.now()
    };
    document.documentElement.dataset.rebinding = '1';
  }

  cancelRebind() {
    const prev = this._rebind;
    this._rebind = null;
    delete document.documentElement.dataset.rebinding;
    if (prev && typeof prev.onDone === 'function') prev.onDone(false, null);
  }

  isRebinding() {
    return Boolean(this._rebind);
  }

  _finishRebind(value) {
    const cur = this._rebind;
    if (!cur) return;
    this._rebind = null;
    delete document.documentElement.dataset.rebinding;
    const map = this.config[cur.player][cur.device];
    // Se outro botão do mesmo jogador usava esse mesmo código/índice, faz troca limpa (swap)
    const oldVal = map[cur.action];
    for (const [k, v] of Object.entries(map)) {
      if (k !== cur.action && v === value) {
        map[k] = oldVal;
      }
    }
    map[cur.action] = value;
    this._saveControlsConfig();
    if (this.sound) this.sound.playUiConfirm();
    if (typeof cur.onDone === 'function') cur.onDone(true, value);
  }

  _emitLiveInput(player, device, label) {
    if (typeof this.onLiveInput === 'function') {
      this.onLiveInput({ player, device, label });
    }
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
    const allowArrows = !this.versusMode || this.config.p2Source !== 'kb_right';
    const up = this.keys.has('KeyW') || (allowArrows && this.keys.has('ArrowUp')) || this.keys.has('GPUp');
    const down = this.keys.has('KeyS') || (allowArrows && this.keys.has('ArrowDown')) || this.keys.has('GPDown');
    const left = this.keys.has('KeyA') || (allowArrows && this.keys.has('ArrowLeft')) || this.keys.has('GPLeft');
    const right = this.keys.has('KeyD') || (allowArrows && this.keys.has('ArrowRight')) || this.keys.has('GPRight');
    const v = up && !down ? 'U' : down && !up ? 'D' : '';
    const h = left && !right ? 'L' : right && !left ? 'R' : '';
    return (v + h) || 'N';
  }

  getState() {
    const dir = this.peekDirection();
    const keyGuard = this.keys.has('KBGuard') || this.keys.has('GPGuard');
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
    return false;
  }

  _trackDirectionGestures(nextDir) {
    const now = performance.now();
    const hasDown = nextDir.includes('D');
    const hasUp = nextDir.includes('U');
    const horiz = nextDir.includes('R') ? 'R' : nextDir.includes('L') ? 'L' : '';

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

        if (action === 'LK' && this.preset === 'kofas') {
          this.holdGuard = true;
          this.lkHoldTimer = window.setTimeout(() => {
            this.lkHoldTimer = null;
          }, 150);
          this._vibrate('buttons', 20);
          return;
        }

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
    const combatNavKeys = new Set([
      'Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight',
      'KeyW', 'KeyA', 'KeyS', 'KeyD', 'KeyU', 'KeyI', 'KeyO', 'KeyJ', 'KeyK', 'KeyL',
      'KeyN', 'KeyM', 'KeyH', 'KeyB', 'Comma', 'Period', 'Slash', 'Quote', 'F3',
      'Numpad0', 'Numpad1', 'Numpad2', 'Numpad3', 'Numpad4', 'Numpad5', 'Numpad6', 'NumpadEnter'
    ]);

    const isEditableTarget = (target) => Boolean(
      target && (
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.tagName === 'SELECT' ||
        target.isContentEditable
      )
    );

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

      // Captura de remapeamento de teclado na tela Controles & Gamepad!
      if (this._rebind && this._rebind.device === 'keyboard') {
        e.preventDefault();
        e.stopPropagation();
        if (e.code === 'Escape') {
          this.cancelRebind();
          return;
        }
        const blockedCodes = new Set(['Tab', 'MetaLeft', 'MetaRight', 'ContextMenu', 'CapsLock', 'KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight']);
        if (!blockedCodes.has(e.code)) {
          this._finishRebind(e.code);
        }
        return;
      }

      const keyLower = String(e.key || '').toLowerCase();
      const isFindShortcut = ((e.ctrlKey || e.metaKey) && (keyLower === 'f' || keyLower === 'g')) || e.code === 'F3';
      const isPlainTypingKey = !e.ctrlKey && !e.metaKey && !e.altKey && typeof e.key === 'string' && e.key.length === 1;
      const isInteractiveFocus = e.target && (e.target.tagName === 'BUTTON' || e.target.tagName === 'A');
      if (isFindShortcut || (isPlainTypingKey && !(e.key === ' ' && isInteractiveFocus))) {
        e.preventDefault();
      }

      // Teste ao vivo na tela Controles & Gamepad
      const topModal = getTopActiveModal();
      if (topModal && topModal.id === 'controls-modal' && !e.repeat) {
        const p1Act = this._p1CodeToAction[e.code];
        const p2Act = this._p2CodeToAction[e.code];
        if (p1Act) this._emitLiveInput('p1', 'keyboard', `${p1Act} (${formatKeyLabel(e.code)})`);
        else if (p2Act) this._emitLiveInput('p2', 'keyboard', `${p2Act} (${formatKeyLabel(e.code)})`);
        else if (['KeyW', 'KeyA', 'KeyS', 'KeyD'].includes(e.code)) this._emitLiveInput('p1', 'keyboard', `MOVER ${formatKeyLabel(e.code)}`);
        else if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) this._emitLiveInput('p2', 'keyboard', `MOVER ${formatKeyLabel(e.code)}`);
      }

      if (this.isEditing()) return;
      if (this.isUiBlocked && this.isUiBlocked()) return;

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

      const assign = this.getActiveAssignment(this.versusMode);

      // Jogador 2 no Teclado (somente em Modo Versus!)
      if (this.versusMode && assign.p2Kb) {
        if (e.code === 'ArrowUp' || e.code === 'ArrowDown' || e.code === 'ArrowLeft' || e.code === 'ArrowRight') {
          this.p2Keys.add(e.code);
          this.p2.trackDirectionGestures(this.p2.peekDirection());
          return;
        }
        const p2Act = this._p2CodeToAction[e.code];
        if (p2Act) {
          if (p2Act === 'GUARD') {
            this.p2Keys.add('KBGuard');
          } else {
            this.p2._emit(p2Act);
          }
          return;
        }
      }

      // Jogador 1 no Teclado
      if (assign.p1Kb) {
        this.keys.add(e.code);
        const p1Act = this._p1CodeToAction[e.code];
        if (p1Act === 'GUARD') {
          this.keys.add('KBGuard');
        }
        this._trackDirectionGestures(this.peekDirection());
        this._syncDpadVisual();
        if (p1Act && p1Act !== 'GUARD') {
          if (this.actionBtns[p1Act]) this.actionBtns[p1Act].classList.add('pressed');
          this._emit(p1Act);
        }
      }
    });

    window.addEventListener('keyup', (e) => {
      this.keys.delete(e.code);
      if (this._p1CodeToAction[e.code] === 'GUARD') {
        this.keys.delete('KBGuard');
      }
      this._trackDirectionGestures(this.peekDirection());
      this._syncDpadVisual();
      const mapped = this._p1CodeToAction[e.code];
      if (mapped && this.actionBtns[mapped]) {
        this.actionBtns[mapped].classList.remove('pressed');
      }

      if (this.p2Keys.delete(e.code)) {
        this.p2.trackDirectionGestures(this.p2.peekDirection());
      }
      if (this._p2CodeToAction[e.code] === 'GUARD') {
        this.p2Keys.delete('KBGuard');
      }
    });

    this._bindGamepad();

    window.addEventListener('blur', () => {
      this.keys.clear();
      this.p2Keys.clear();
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

  // Gamepad (USB/Bluetooth) — Suporta 1 ou 2+ controles simultâneos + Remapeamento + Teste Ao Vivo!
  _bindGamepad() {
    if (typeof navigator === 'undefined' || !navigator.getGamepads) return;
    const prevBySlot = [{}, {}, {}, {}];
    const lastDirByPlayer = { p1: 'N', p2: 'N' };
    const gpDirKeys = ['GPUp', 'GPDown', 'GPLeft', 'GPRight', 'GPGuard'];
    let wasBlocked = false;
    let lastConnectedCount = -1;

    const setKeyOn = (set, k, on) => {
      if (on) set.add(k); else set.delete(k);
    };

    const emitPadStatus = () => {
      const pads = this.getConnectedGamepads();
      document.documentElement.classList.toggle('has-gamepad', pads.length > 0);
      if (pads.length === 0) {
        gpDirKeys.forEach((k) => { this.keys.delete(k); this.p2Keys.delete(k); });
        lastDirByPlayer.p1 = 'N';
        lastDirByPlayer.p2 = 'N';
      }
      const detail = {
        connected: pads.length > 0,
        count: pads.length,
        id: pads[0] ? pads[0].id : '',
        pads: pads.map((p) => ({ slot: p.slot, id: p.id, shortName: p.shortName }))
      };
      window.dispatchEvent(new CustomEvent('bpr-gamepad', { detail }));
      if (typeof this.onGamepadChange === 'function') this.onGamepadChange(detail);
    };

    window.addEventListener('gamepadconnected', emitPadStatus);
    window.addEventListener('gamepaddisconnected', emitPadStatus);

    const pollPadCombat = (pad, slotIdx, playerKey) => {
      const prev = prevBySlot[slotIdx] || (prevBySlot[slotIdx] = {});
      const isP1 = playerKey === 'p1';
      const targetKeys = isP1 ? this.keys : this.p2Keys;
      const gMap = this.config[playerKey].gamepad;
      const b = (i) => Boolean(pad.buttons[i] && (pad.buttons[i].pressed || pad.buttons[i].value > 0.45));
      const ax = pad.axes[0] || 0;
      const ay = pad.axes[1] || 0;

      setKeyOn(targetKeys, 'GPLeft', b(14) || ax < -0.5);
      setKeyOn(targetKeys, 'GPRight', b(15) || ax > 0.5);
      setKeyOn(targetKeys, 'GPUp', b(12) || ay < -0.6);
      setKeyOn(targetKeys, 'GPDown', b(13) || ay > 0.6);
      setKeyOn(targetKeys, 'GPGuard', b(gMap.GUARD));

      const dir = isP1 ? this.peekDirection() : this.p2.peekDirection();
      if (dir !== lastDirByPlayer[playerKey]) {
        lastDirByPlayer[playerKey] = dir;
        if (isP1) {
          this._trackDirectionGestures(dir);
          this._syncDpadVisual();
        } else {
          this.p2.trackDirectionGestures(dir);
        }
      }

      const actions = ['LP', 'HP', 'LK', 'HK', 'SP', 'SUPER', 'ROLL'];
      for (let ai = 0; ai < actions.length; ai++) {
        const act = actions[ai];
        const btnIdx = gMap[act];
        const now = b(btnIdx);
        if (isP1 && this.actionBtns[act]) {
          this.actionBtns[act].classList.toggle('pressed', now);
        }
        if (now && !prev[btnIdx]) {
          this.sound.unlock();
          if (isP1) this._emit(act);
          else this.p2._emit(act);
        }
        prev[btnIdx] = now;
      }

      const startNow = b(9);
      if (startNow && !prev[9] && this.onPauseToggle) {
        this.sound.unlock();
        this.onPauseToggle();
      }
      prev[9] = startNow;
    };

    const poll = () => {
      if (document.hidden) {
        requestAnimationFrame(poll);
        return;
      }
      const assign = this.getActiveAssignment(this.versusMode);
      const pads = assign.connectedPads;
      if (pads.length !== lastConnectedCount) {
        lastConnectedCount = pads.length;
        emitPadStatus();
      }

      // 1) Remapeamento de Gamepad ativo!
      if (this._rebind && this._rebind.device === 'gamepad') {
        const elapsed = performance.now() - this._rebind.startedAt;
        if (elapsed > 180) {
          for (let s = 0; s < pads.length; s++) {
            const pad = pads[s].pad;
            const prev = prevBySlot[s] || (prevBySlot[s] = {});
            for (let bi = 0; bi < Math.min(16, pad.buttons.length); bi++) {
              // Ignora D-Pad (12..15) e Start (9) no rebind de golpes
              if (bi >= 12 || bi === 9) continue;
              const pressed = Boolean(pad.buttons[bi] && (pad.buttons[bi].pressed || pad.buttons[bi].value > 0.55));
              if (pressed && !prev[bi]) {
                prev[bi] = true;
                this._finishRebind(bi);
                requestAnimationFrame(poll);
                return;
              }
              prev[bi] = pressed;
            }
          }
        }
        requestAnimationFrame(poll);
        return;
      }

      const blocked = this.isEditing() || (this.isUiBlocked && this.isUiBlocked());
      const topModal = blocked ? getTopActiveModal() : null;

      // 2) Teste Ao Vivo quando a tela Controles & Gamepad está aberta
      if (topModal && topModal.id === 'controls-modal') {
        for (let s = 0; s < pads.length; s++) {
          const pad = pads[s].pad;
          const prev = prevBySlot[s] || (prevBySlot[s] = {});
          const owner = s === assign.p1PadIdx ? 'p1' : (s === assign.p2PadIdx ? 'p2' : (s === 0 ? 'p1' : 'p2'));
          for (let bi = 0; bi < Math.min(16, pad.buttons.length); bi++) {
            const pressed = Boolean(pad.buttons[bi] && (pad.buttons[bi].pressed || pad.buttons[bi].value > 0.5));
            if (pressed && !prev[bi]) {
              this._emitLiveInput(owner, 'gamepad', `C${s + 1} • ${formatGamepadButtonLabel(bi)}`);
            }
            prev[bi] = pressed;
          }
        }
        wasBlocked = blocked;
        requestAnimationFrame(poll);
        return;
      }

      if (!blocked) {
        if (assign.p1PadIdx >= 0 && pads[assign.p1PadIdx]) {
          pollPadCombat(pads[assign.p1PadIdx].pad, assign.p1PadIdx, 'p1');
        } else if (lastDirByPlayer.p1 !== 'N') {
          gpDirKeys.forEach((k) => this.keys.delete(k));
          lastDirByPlayer.p1 = 'N';
        }
        if (this.versusMode && assign.p2PadIdx >= 0 && pads[assign.p2PadIdx]) {
          pollPadCombat(pads[assign.p2PadIdx].pad, assign.p2PadIdx, 'p2');
        } else if (lastDirByPlayer.p2 !== 'N') {
          gpDirKeys.forEach((k) => this.p2Keys.delete(k));
          lastDirByPlayer.p2 = 'N';
        }
      } else {
        // Zera direcionais travados ao entrar em menu
        if (!wasBlocked) {
          gpDirKeys.forEach((k) => { this.keys.delete(k); this.p2Keys.delete(k); });
          lastDirByPlayer.p1 = 'N';
          lastDirByPlayer.p2 = 'N';
        }
        // Navegação de menus com qualquer controle plugado (C1 ou C2!)
        if (pads.length > 0 && !this.isEditing()) {
          const activePad = pads[0].pad;
          if (!wasBlocked) {
            const b = (i) => Boolean(activePad.buttons[i] && activePad.buttons[i].pressed);
            this._gpMenu = { a: b(0), b: b(1), start: b(9), dirAt: performance.now() };
          }
          this._gamepadMenu(activePad);
          // No menu de seleção Versus, o Controle 2 também pode mover/confirmar!
          if (pads.length >= 2 && topModal && topModal.id === 'roster-modal') {
            this._gamepadMenu(pads[1].pad, '_gpMenu2');
          }
        }
      }
      wasBlocked = blocked;
      requestAnimationFrame(poll);
    };
    requestAnimationFrame(poll);
  }

  _gamepadMenu(pad, stateField = '_gpMenu') {
    const modal = getTopActiveModal();
    if (!modal) return;
    const b = (i) => Boolean(pad.buttons[i] && pad.buttons[i].pressed);
    const ax = pad.axes[0] || 0;
    const ay = pad.axes[1] || 0;
    let dx = 0;
    let dy = 0;
    if (b(14) || ax < -0.6) dx = -1; else if (b(15) || ax > 0.6) dx = 1;
    if (b(12) || ay < -0.6) dy = -1; else if (b(13) || ay > 0.6) dy = 1;
    const st = this[stateField] || (this[stateField] = { a: false, b: false, start: false, dirAt: 0 });
    const now = performance.now();
    if ((dx || dy) && now - st.dirAt > 190) {
      st.dirAt = now;
      moveFocus2D(modal, dx, dy, this.sound);
    }
    const a = b(0);
    if (a && !st.a) {
      this.sound.unlock();
      const cur = modal.contains(document.activeElement) ? document.activeElement : null;
      if (cur && typeof cur.click === 'function') {
        cur.click();
      } else {
        const primary = focusPrimaryInModal(modal);
        if (primary && typeof primary.click === 'function') primary.click();
      }
    }
    st.a = a;
    const back = b(1);
    if (back && !st.b) {
      const closer = modal.querySelector('#btn-controls-close, #btn-pause-resume, #btn-guide-close, #btn-roster-back, #btn-suggest-close, #btn-continue-no');
      if (closer && closer.offsetParent !== null) {
        closer.click();
      } else {
        window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', code: 'Escape', bubbles: true }));
      }
    }
    st.b = back;
    const start = b(9);
    if (start && !st.start) {
      const go = modal.querySelector('#btn-splash-gate, #btn-splash-start, #btn-continue-yes, #btn-pause-resume, #btn-roster-start, #btn-title-tower, #btn-title-versus, #btn-title-roster, #btn-victory-rematch');
      if (go && !go.disabled && go.offsetParent !== null) go.click();
    }
    st.start = start;
  }

  _emit(action) {
    if (this.onAction) this.onAction(action);
  }
}
