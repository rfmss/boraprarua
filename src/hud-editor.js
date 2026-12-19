// Bora Pra Rua — Editor Livre de HUD (Posição X/Y, Tamanho Individual/Agrupado, Opacidade e 2 Presets)
// Fluxo seguro:
// - Estado salvo vira o padrão atual do usuário até clicar e confirmar RESETAR.
// - Abrir EDITAR cria snapshot: CANCELAR (ou fechar sem salvar) descarta mudanças acidentais.
// - Clicar no preset já ativo NUNCA reseta suas posições; cada preset guarda seu próprio ajuste customizado.

const STORAGE_KEY_LANDSCAPE = 'bpr_hud_layout_v5';
const STORAGE_KEY_PORTRAIT = 'bpr_hud_layout_portrait_v3';
const LEGACY_STORAGE_KEYS = ['rellik_hud_layout_v2'];
const ACTION_BUTTON_IDS = ['LP', 'HP', 'SP', 'LK', 'HK', 'SUPER'];

export const HUD_PRESETS_PORTRAIT = {
  arcade: {
    name: 'ARCADE 6 BOTÕES',
    opacity: 96,
    labels: {
      LP: { code: 'SB', sub: 'SOCO ×2' },
      HP: { code: 'SA', sub: 'FORTE' },
      SP: { code: 'SM', sub: 'RAJADA' },
      LK: { code: 'CB', sub: 'CHUTE ×2' },
      HK: { code: 'CA', sub: 'SUBIR' },
      SUPER: { code: '★', sub: 'RAJADÃO' }
    },
    controls: {
      // Ergonomia de celular vertical: tela no centro-alto e polegares juntos na base!
      dpad:  { x: 22.0, y: 78.0, scale: 1.06 },
      LP:    { x: 56.5, y: 72.0, scale: 1.04 },
      HP:    { x: 73.0, y: 69.5, scale: 1.04 },
      SP:    { x: 89.5, y: 71.5, scale: 1.04 },
      LK:    { x: 57.0, y: 82.5, scale: 1.04 },
      HK:    { x: 73.5, y: 80.0, scale: 1.04 },
      SUPER: { x: 89.5, y: 82.0, scale: 1.08 }
    }
  },
  kofas: {
    name: 'COMBO RÁPIDO',
    opacity: 96,
    labels: {
      LP: { code: 'ATC', sub: 'COMBO' },
      HP: { code: 'S2', sub: 'FORTE' },
      SP: { code: 'S1', sub: 'RAJADA' },
      LK: { code: 'DEF', sub: 'ROLAR' },
      HK: { code: 'S3', sub: 'SUBIR' },
      SUPER: { code: '★', sub: 'RAJADÃO' }
    },
    controls: {
      dpad:  { x: 22.0, y: 78.0, scale: 1.06 },
      LP:    { x: 84.0, y: 81.5, scale: 1.26 },
      LK:    { x: 60.5, y: 83.0, scale: 1.02 },
      SP:    { x: 59.5, y: 72.5, scale: 1.00 },
      HP:    { x: 74.0, y: 68.5, scale: 1.00 },
      HK:    { x: 89.0, y: 70.5, scale: 1.00 },
      SUPER: { x: 82.5, y: 60.5, scale: 0.98 }
    }
  }
};

export const HUD_PRESETS = {
  arcade: {
    name: 'ARCADE 6 BOTÕES',
    opacity: 96,
    labels: {
      LP: { code: 'SB', sub: 'SOCO ×2' },
      HP: { code: 'SA', sub: 'FORTE' },
      SP: { code: 'SM', sub: 'RAJADA' },
      LK: { code: 'CB', sub: 'CHUTE ×2' },
      HK: { code: 'CA', sub: 'SUBIR' },
      SUPER: { code: '★', sub: 'RAJADÃO' }
    },
    controls: {
      // Controles 100% encaixados na carcaça física lateral do Game Boy (sem invadir a arena!)
      dpad:  { x: 9.8,  y: 70,   scale: 1.12 },
      LP:    { x: 85.2, y: 61,   scale: 0.94 },
      HP:    { x: 90.5, y: 55.5, scale: 0.94 },
      SP:    { x: 95.8, y: 60,   scale: 0.94 },
      LK:    { x: 85.2, y: 80.5, scale: 0.94 },
      HK:    { x: 90.5, y: 76.5, scale: 0.94 },
      SUPER: { x: 95.8, y: 81,   scale: 0.98 }
    }
  },
  kofas: {
    name: 'COMBO RÁPIDO',
    opacity: 96,
    labels: {
      LP: { code: 'ATC', sub: 'COMBO' },
      HP: { code: 'S2', sub: 'FORTE' },
      SP: { code: 'S1', sub: 'RAJADA' },
      LK: { code: 'DEF', sub: 'ROLAR' },
      HK: { code: 'S3', sub: 'SUBIR' },
      SUPER: { code: '★', sub: 'RAJADÃO' }
    },
    controls: {
      dpad:  { x: 10.2, y: 70, scale: 1.14 },
      LP:    { x: 90.5, y: 77, scale: 1.38 },
      LK:    { x: 78.5, y: 82, scale: 1.04 },
      SP:    { x: 78.5, y: 62, scale: 1.02 },
      HP:    { x: 86.2, y: 51, scale: 1.02 },
      HK:    { x: 94.2, y: 55, scale: 1.02 },
      SUPER: { x: 89.5, y: 34, scale: 1.04 }
    }
  }
};

function normalizePresetId(presetId) {
  return presetId === 'kofas' ? 'kofas' : 'arcade';
}

function getPresetTable(orientation) {
  return orientation === 'portrait' ? HUD_PRESETS_PORTRAIT : HUD_PRESETS;
}

function getStorageKey(orientation) {
  return orientation === 'portrait' ? STORAGE_KEY_PORTRAIT : STORAGE_KEY_LANDSCAPE;
}

function clonePresetLayout(presetId, orientation = 'landscape') {
  const id = normalizePresetId(presetId);
  const table = getPresetTable(orientation);
  const src = table[id];
  const controls = {};
  Object.keys(src.controls).forEach((k) => {
    controls[k] = { ...src.controls[k] };
  });
  return {
    preset: id,
    opacity: src.opacity,
    controls
  };
}

function sanitizeLayoutData(raw, fallbackPreset, orientation = 'landscape') {
  const presetId = normalizePresetId((raw && raw.preset) || fallbackPreset);
  const base = clonePresetLayout(presetId, orientation);
  if (!raw || typeof raw !== 'object') return base;

  if (typeof raw.opacity === 'number' && !Number.isNaN(raw.opacity)) {
    base.opacity = Math.max(45, Math.min(100, Math.round(raw.opacity)));
  }

  if (raw.controls && typeof raw.controls === 'object') {
    Object.keys(base.controls).forEach((id) => {
      const src = raw.controls[id];
      if (!src) return;
      const x = Number(src.x);
      const y = Number(src.y);
      const scale = Number(src.scale);
      base.controls[id] = {
        x: Number.isFinite(x) ? Math.max(4, Math.min(96.5, x)) : base.controls[id].x,
        y: Number.isFinite(y) ? Math.max(16, Math.min(93, y)) : base.controls[id].y,
        scale: Number.isFinite(scale) ? Math.max(0.55, Math.min(1.75, scale)) : base.controls[id].scale
      };
    });
  }
  return base;
}

function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

export class HudEditor {
  constructor({ appShell, panel, controlsLayer, onEditingChange, onPresetChange, onUiSound }) {
    this.appShell = appShell;
    this.panel = panel;
    this.controlsLayer = controlsLayer;
    this.onEditingChange = onEditingChange;
    this.onPresetChange = onPresetChange;
    this.onUiSound = onUiSound;

    this.editing = false;
    this.dirty = false;
    this.selectedId = 'dpad';
    this.groupButtons = false;
    this.groupSnapshot = null;
    this.dragState = null;
    this.openSnapshot = null;
    this.resetArmed = false;
    this.resetArmTimer = null;

    this.elements = new Map();
    controlsLayer.querySelectorAll('.hud-control').forEach((el) => {
      this.elements.set(el.dataset.controlId, el);
    });

    this.elSelectedName = document.getElementById('editor-selected-name');
    this.btnGroupButtons = document.getElementById('btn-group-buttons');
    this.sliderScale = document.getElementById('slider-scale');
    this.valScale = document.getElementById('val-scale');
    this.sliderOpacity = document.getElementById('slider-opacity');
    this.valOpacity = document.getElementById('val-opacity');
    this.btnReset = document.getElementById('btn-editor-reset');
    this.btnCancel = document.getElementById('btn-editor-cancel');
    this.btnDone = document.getElementById('btn-editor-done');
    this.presetBtns = panel.querySelectorAll('.preset-btn[data-preset]');

    this.orientation = (typeof window !== 'undefined' && window.innerHeight > window.innerWidth * 1.05) ? 'portrait' : 'landscape';

    const loaded = this._load(this.orientation);
    this.layout = loaded.layout;
    this.customByPreset = loaded.customByPreset;

    this.applyAll();
    this._bindEvents();
  }

  setOrientation(nextOrientation) {
    const mode = nextOrientation === 'portrait' ? 'portrait' : 'landscape';
    if (mode === this.orientation) return;
    if (this.editing) this.cancel();
    this.orientation = mode;
    const loaded = this._load(this.orientation);
    this.layout = loaded.layout;
    this.customByPreset = loaded.customByPreset;
    this.applyAll();
  }

  get preset() {
    return this.layout.preset;
  }

  _load(orientation = this.orientation) {
    const key = getStorageKey(orientation);
    let rawStr = null;
    try {
      rawStr = localStorage.getItem(key);
      if (!rawStr && orientation === 'landscape') {
        for (let i = 0; i < LEGACY_STORAGE_KEYS.length; i++) {
          const legacy = localStorage.getItem(LEGACY_STORAGE_KEYS[i]);
          if (legacy) {
            rawStr = legacy;
            break;
          }
        }
      }
    } catch (_) {}

    const customByPreset = {};
    if (rawStr) {
      try {
        const parsed = JSON.parse(rawStr);
        if (parsed && parsed.controls && parsed.controls.dpad) {
          const layout = sanitizeLayoutData(parsed, parsed.preset, orientation);
          if (parsed.customByPreset && typeof parsed.customByPreset === 'object') {
            Object.keys(HUD_PRESETS).forEach((pid) => {
              if (parsed.customByPreset[pid]) {
                customByPreset[pid] = sanitizeLayoutData(parsed.customByPreset[pid], pid, orientation);
              }
            });
          }
          customByPreset[layout.preset] = deepClone(layout);
          return { layout, customByPreset };
        }
      } catch (_) {}
    }

    return {
      layout: clonePresetLayout('arcade', orientation),
      customByPreset
    };
  }

  _save() {
    try {
      this.customByPreset[this.layout.preset] = deepClone(this.layout);
      const payload = {
        preset: this.layout.preset,
        opacity: this.layout.opacity,
        controls: this.layout.controls,
        customByPreset: this.customByPreset
      };
      localStorage.setItem(getStorageKey(this.orientation), JSON.stringify(payload));
    } catch (_) {}
  }

  _markDirty() {
    this.dirty = true;
    this.customByPreset[this.layout.preset] = deepClone(this.layout);
    this._disarmReset();
    this._syncActionLabels();
  }

  _syncActionLabels() {
    if (this.btnDone) {
      this.btnDone.textContent = this.dirty ? 'SALVAR PADRÃO' : 'SALVAR E JOGAR';
    }
  }

  _disarmReset() {
    this.resetArmed = false;
    if (this.resetArmTimer) {
      clearTimeout(this.resetArmTimer);
      this.resetArmTimer = null;
    }
    if (this.btnReset) {
      this.btnReset.textContent = 'RESETAR';
      this.btnReset.classList.remove('danger-arm');
    }
  }

  _armReset() {
    this._disarmReset();
    this.resetArmed = true;
    if (this.btnReset) {
      this.btnReset.textContent = 'CONFIRMAR RESET?';
      this.btnReset.classList.add('danger-arm');
    }
    this.resetArmTimer = setTimeout(() => {
      this._disarmReset();
    }, 3500);
  }

  open() {
    this.editing = true;
    this.dirty = false;
    this._disarmReset();
    // Snapshot imutável do estado atual para CANCELAR restaurar 100% intacto
    this.openSnapshot = {
      layout: deepClone(this.layout),
      customByPreset: deepClone(this.customByPreset)
    };
    this._syncActionLabels();
    this.appShell.classList.add('editing-hud');
    this.panel.hidden = false;
    if (this.groupButtons) {
      this.selectButtonsGroup();
    } else {
      this.selectControl(this.selectedId);
    }
    if (this.onEditingChange) this.onEditingChange(true);
  }

  // Salva o estado atual como novo padrão persistente do usuário e fecha
  saveAndClose() {
    this._disarmReset();
    this.editing = false;
    this.dirty = false;
    this.dragState = null;
    this.openSnapshot = null;
    this.appShell.classList.remove('editing-hud');
    this.panel.hidden = true;
    this.elements.forEach((el) => el.classList.remove('selected-control'));
    this._save();
    if (this.onEditingChange) this.onEditingChange(false);
  }

  // Fecha descartando alterações não salvas (protege contra clique acidental em EDITAR!)
  cancel() {
    this._disarmReset();
    if (this.openSnapshot) {
      this.layout = deepClone(this.openSnapshot.layout);
      this.customByPreset = deepClone(this.openSnapshot.customByPreset);
      this.applyAll();
    }
    this.editing = false;
    this.dirty = false;
    this.dragState = null;
    this.openSnapshot = null;
    this.appShell.classList.remove('editing-hud');
    this.panel.hidden = true;
    this.elements.forEach((el) => el.classList.remove('selected-control'));
    if (this.onEditingChange) this.onEditingChange(false);
  }

  // Compatibilidade: close() salva (usado apenas quando confirmado)
  close() {
    this.saveAndClose();
  }

  // Troca de preset SEM apagar o layout customizado salvo de cada preset
  switchPreset(presetId) {
    const targetId = normalizePresetId(presetId);
    if (targetId === this.layout.preset) {
      // Clicar no preset que já está ativo NUNCA reseta suas posições pro template!
      return;
    }
    // Guarda o estado atual do preset de origem antes de trocar
    this.customByPreset[this.layout.preset] = deepClone(this.layout);

    if (this.customByPreset[targetId]) {
      this.layout = deepClone(this.customByPreset[targetId]);
    } else {
      this.layout = clonePresetLayout(targetId, this.orientation);
    }
    this.applyAll();
    if (this.groupButtons) {
      this.selectButtonsGroup();
    } else {
      this.selectControl(this.selectedId);
    }
    this._markDirty();
  }

  // Volta explicitamente o preset atual ao template original de fábrica (somente após confirmar RESETAR)
  resetCurrentPresetToTemplate() {
    const pid = this.layout.preset;
    delete this.customByPreset[pid];
    this.layout = clonePresetLayout(pid, this.orientation);
    this.applyAll();
    if (this.groupButtons) {
      this.selectButtonsGroup();
    } else {
      this.selectControl(this.selectedId);
    }
    this._markDirty();
  }

  applyAll() {
    document.documentElement.style.setProperty('--hud-opacity', String(this.layout.opacity / 100));
    this.sliderOpacity.value = String(this.layout.opacity);
    this.valOpacity.textContent = `${this.layout.opacity}%`;

    const table = getPresetTable(this.orientation);
    const presetSpec = table[this.layout.preset] || table.arcade;
    this.elements.forEach((el, id) => {
      const cfg = this.layout.controls[id];
      if (!cfg) return;
      el.style.setProperty('--ctrl-x', `${cfg.x.toFixed(1)}%`);
      el.style.setProperty('--ctrl-y', `${cfg.y.toFixed(1)}%`);
      el.style.setProperty('--ctrl-scale', String(cfg.scale));

      if (presetSpec.labels[id]) {
        const codeEl = el.querySelector('.btn-code');
        const subEl = el.querySelector('.btn-sub');
        if (codeEl) codeEl.textContent = presetSpec.labels[id].code;
        if (subEl) subEl.textContent = presetSpec.labels[id].sub;
      }
    });

    this.presetBtns.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.preset === this.layout.preset);
    });

    if (this.onPresetChange) this.onPresetChange(this.layout.preset);
  }

  _captureGroupSnapshot() {
    let sumX = 0;
    let sumY = 0;
    let sumScale = 0;
    const items = {};
    ACTION_BUTTON_IDS.forEach((id) => {
      const cfg = this.layout.controls[id];
      sumX += cfg.x;
      sumY += cfg.y;
      sumScale += cfg.scale;
      items[id] = { x: cfg.x, y: cfg.y, scale: cfg.scale };
    });
    const count = ACTION_BUTTON_IDS.length;
    this.groupSnapshot = {
      cx: sumX / count,
      cy: sumY / count,
      avgScale: Math.max(0.2, sumScale / count),
      items
    };
  }

  _syncGroupButtonUI() {
    if (!this.btnGroupButtons) return;
    this.btnGroupButtons.classList.toggle('active', this.groupButtons);
    this.btnGroupButtons.setAttribute('aria-pressed', String(this.groupButtons));
  }

  selectButtonsGroup() {
    this.groupButtons = true;
    this._captureGroupSnapshot();
    this._syncGroupButtonUI();
    this.elements.forEach((el, key) => {
      el.classList.toggle('selected-control', this.editing && ACTION_BUTTON_IDS.includes(key));
    });
    this.elSelectedName.textContent = 'GRADE 6 BOT';
    const pct = Math.max(65, Math.min(155, Math.round((this.groupSnapshot.avgScale * 100) / 5) * 5));
    this.sliderScale.value = String(pct);
    this.valScale.textContent = `${pct}%`;
  }

  selectControl(id) {
    if (!this.layout.controls[id]) return;
    this.groupButtons = false;
    this.groupSnapshot = null;
    this._syncGroupButtonUI();
    this.selectedId = id;
    this.elements.forEach((el, key) => {
      el.classList.toggle('selected-control', this.editing && key === id);
    });
    const el = this.elements.get(id);
    this.elSelectedName.textContent = el ? el.dataset.label || id : id;
    const pct = Math.round(this.layout.controls[id].scale * 100);
    this.sliderScale.value = String(pct);
    this.valScale.textContent = `${pct}%`;
  }

  _bindEvents() {
    if (this.btnGroupButtons) {
      this.btnGroupButtons.addEventListener('click', () => {
        if (this.onUiSound) this.onUiSound('confirm');
        if (this.groupButtons) {
          this.selectControl(ACTION_BUTTON_IDS.includes(this.selectedId) ? this.selectedId : 'LP');
        } else {
          this.selectButtonsGroup();
        }
      });
    }

    this.elements.forEach((el, id) => {
      el.addEventListener('pointerdown', (e) => {
        if (!this.editing) return;
        e.preventDefault();
        e.stopPropagation();
        const isActionBtn = ACTION_BUTTON_IDS.includes(id);
        const dragGroup = this.groupButtons && isActionBtn;
        if (!dragGroup) {
          this.selectControl(id);
        } else {
          this._captureGroupSnapshot();
        }
        if (this.onUiSound) this.onUiSound('cursor');
        el.setPointerCapture(e.pointerId);
        this.dragState = {
          id,
          isGroup: dragGroup,
          moved: false,
          pointerId: e.pointerId,
          startClientX: e.clientX,
          startClientY: e.clientY,
          originX: this.layout.controls[id].x,
          originY: this.layout.controls[id].y,
          groupOrigins: dragGroup ? { ...this.groupSnapshot.items } : null
        };
      }, true);

      el.addEventListener('pointermove', (e) => {
        if (!this.editing || !this.dragState || this.dragState.pointerId !== e.pointerId) return;
        e.preventDefault();
        e.stopPropagation();
        const dxPx = e.clientX - this.dragState.startClientX;
        const dyPx = e.clientY - this.dragState.startClientY;
        if (!this.dragState.moved && Math.abs(dxPx) + Math.abs(dyPx) < 3) return;
        this.dragState.moved = true;

        const vpW = (window.visualViewport && window.visualViewport.width) || window.innerWidth;
        const vpH = (window.visualViewport && window.visualViewport.height) || window.innerHeight;
        const dxPct = (dxPx / vpW) * 100;
        const dyPct = (dyPx / vpH) * 100;

        if (this.dragState.isGroup && this.dragState.groupOrigins) {
          let minDx = -Infinity;
          let maxDx = Infinity;
          let minDy = -Infinity;
          let maxDy = Infinity;
          ACTION_BUTTON_IDS.forEach((bid) => {
            const orig = this.dragState.groupOrigins[bid];
            minDx = Math.max(minDx, 5 - orig.x);
            maxDx = Math.min(maxDx, 95 - orig.x);
            minDy = Math.max(minDy, 16 - orig.y);
            maxDy = Math.min(maxDy, 93 - orig.y);
          });
          const clampedDx = Math.max(minDx, Math.min(maxDx, dxPct));
          const clampedDy = Math.max(minDy, Math.min(maxDy, dyPct));

          ACTION_BUTTON_IDS.forEach((bid) => {
            const orig = this.dragState.groupOrigins[bid];
            const nx = orig.x + clampedDx;
            const ny = orig.y + clampedDy;
            this.layout.controls[bid].x = nx;
            this.layout.controls[bid].y = ny;
            const bEl = this.elements.get(bid);
            if (bEl) {
              bEl.style.setProperty('--ctrl-x', `${nx.toFixed(1)}%`);
              bEl.style.setProperty('--ctrl-y', `${ny.toFixed(1)}%`);
            }
          });
        } else {
          const nextX = Math.max(5, Math.min(95, this.dragState.originX + dxPct));
          const nextY = Math.max(16, Math.min(93, this.dragState.originY + dyPct));
          this.layout.controls[id].x = nextX;
          this.layout.controls[id].y = nextY;
          el.style.setProperty('--ctrl-x', `${nextX.toFixed(1)}%`);
          el.style.setProperty('--ctrl-y', `${nextY.toFixed(1)}%`);
        }
      }, true);

      const endDrag = (e) => {
        if (!this.dragState || this.dragState.pointerId !== e.pointerId) return;
        e.stopPropagation();
        const wasGroup = this.dragState.isGroup;
        const moved = this.dragState.moved;
        this.dragState = null;
        if (wasGroup) this._captureGroupSnapshot();
        if (moved) this._markDirty();
      };

      el.addEventListener('pointerup', endDrag, true);
      el.addEventListener('pointercancel', endDrag, true);
    });

    this.sliderScale.addEventListener('input', () => {
      const pct = Number(this.sliderScale.value);
      const scale = pct / 100;
      this.valScale.textContent = `${pct}%`;

      if (this.groupButtons) {
        if (!this.groupSnapshot) this._captureGroupSnapshot();
        const snap = this.groupSnapshot;
        const ratio = scale / snap.avgScale;
        const spread = 1 + (ratio - 1) * 0.65;

        ACTION_BUTTON_IDS.forEach((bid) => {
          const orig = snap.items[bid];
          const nextScale = Math.max(0.55, Math.min(1.75, orig.scale * ratio));
          const nextX = Math.max(5, Math.min(95, snap.cx + (orig.x - snap.cx) * spread));
          const nextY = Math.max(16, Math.min(93, snap.cy + (orig.y - snap.cy) * spread));

          this.layout.controls[bid].scale = nextScale;
          this.layout.controls[bid].x = nextX;
          this.layout.controls[bid].y = nextY;

          const bEl = this.elements.get(bid);
          if (bEl) {
            bEl.style.setProperty('--ctrl-scale', String(nextScale));
            bEl.style.setProperty('--ctrl-x', `${nextX.toFixed(1)}%`);
            bEl.style.setProperty('--ctrl-y', `${nextY.toFixed(1)}%`);
          }
        });
      } else {
        this.layout.controls[this.selectedId].scale = scale;
        const el = this.elements.get(this.selectedId);
        if (el) el.style.setProperty('--ctrl-scale', String(scale));
      }
      this._markDirty();
    });

    this.sliderOpacity.addEventListener('input', () => {
      const pct = Number(this.sliderOpacity.value);
      this.layout.opacity = pct;
      this.valOpacity.textContent = `${pct}%`;
      document.documentElement.style.setProperty('--hud-opacity', String(pct / 100));
      this._markDirty();
    });

    this.presetBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const prev = this.layout.preset;
        this.switchPreset(btn.dataset.preset);
        if (this.onUiSound) {
          this.onUiSound(prev !== this.layout.preset ? 'confirm' : 'cursor');
        }
      });
    });

    this.btnReset.addEventListener('click', () => {
      if (!this.resetArmed) {
        this._armReset();
        if (this.onUiSound) this.onUiSound('cursor');
      } else {
        this._disarmReset();
        this.resetCurrentPresetToTemplate();
        if (this.onUiSound) this.onUiSound('confirm');
      }
    });

    if (this.btnCancel) {
      this.btnCancel.addEventListener('click', () => {
        if (this.onUiSound) this.onUiSound('cursor');
        this.cancel();
      });
    }

    this.btnDone.addEventListener('click', () => {
      if (this.onUiSound) this.onUiSound('confirm');
      this.saveAndClose();
    });

    window.addEventListener('keydown', (e) => {
      if (this.editing && e.key === 'Escape') {
        e.preventDefault();
        if (this.onUiSound) this.onUiSound('cursor');
        this.cancel();
      }
    });
  }
}
