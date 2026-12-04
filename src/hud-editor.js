// Bora Pra Rua — Editor Livre de HUD (Posição X/Y, Tamanho Individual, Opacidade e 2 Presets calibrados pra carcaça Game Boy 65%)

const STORAGE_KEY = 'bpr_hud_layout_v3';
const ACTION_BUTTON_IDS = ['LP', 'HP', 'SP', 'LK', 'HK', 'SUPER'];

export const HUD_PRESETS = {
  arcade: {
    name: 'ARCADE MvC2',
    opacity: 96,
    labels: {
      LP: { code: 'LP', sub: 'SOCO ×2' },
      HP: { code: 'HP', sub: 'FORTE' },
      SP: { code: 'SP', sub: 'RAJADA' },
      LK: { code: 'LK', sub: 'CHUTE ×2' },
      HK: { code: 'HK', sub: 'SUBIR' },
      SUPER: { code: '★', sub: 'RAJADÃO' }
    },
    controls: {
      // Abas da carcaça Game Boy: 0..17.5% (esq) e 82.5..100% (dir)
      dpad:  { x: 9.2,  y: 71, scale: 0.94 },
      LP:    { x: 80.5, y: 63, scale: 0.92 },
      HP:    { x: 87.8, y: 59, scale: 0.92 },
      SP:    { x: 95.0, y: 62, scale: 0.92 },
      LK:    { x: 81.2, y: 81, scale: 0.92 },
      HK:    { x: 88.5, y: 78, scale: 0.92 },
      SUPER: { x: 95.2, y: 81, scale: 0.96 }
    }
  },
  kofas: {
    name: 'KOF ALLSTAR',
    opacity: 96,
    labels: {
      LP: { code: 'ATK', sub: 'COMBO' },
      HP: { code: 'S2', sub: 'FORTE' },
      SP: { code: 'S1', sub: 'RAJADA' },
      LK: { code: 'DEF', sub: 'ROLAR' },
      HK: { code: 'S3', sub: 'SUBIR' },
      SUPER: { code: '★', sub: 'RAJADÃO' }
    },
    controls: {
      dpad:  { x: 9.2,  y: 71, scale: 0.94 },
      LP:    { x: 91.5, y: 78, scale: 1.28 },
      LK:    { x: 80.8, y: 83, scale: 0.90 },
      SP:    { x: 81.0, y: 63, scale: 0.88 },
      HP:    { x: 87.8, y: 52, scale: 0.88 },
      HK:    { x: 95.0, y: 56, scale: 0.88 },
      SUPER: { x: 90.5, y: 34, scale: 0.90 }
    }
  }
};

function cloneLayout(presetId) {
  const src = HUD_PRESETS[presetId] || HUD_PRESETS.arcade;
  const controls = {};
  Object.keys(src.controls).forEach((k) => {
    controls[k] = { ...src.controls[k] };
  });
  return {
    preset: presetId,
    opacity: src.opacity,
    controls
  };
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
    this.selectedId = 'dpad';
    this.groupButtons = false;
    this.groupSnapshot = null;
    this.dragState = null;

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
    this.btnDone = document.getElementById('btn-editor-done');
    this.presetBtns = panel.querySelectorAll('.preset-btn[data-preset]');

    this.layout = this._load();
    this.applyAll();
    this._bindEvents();
  }

  get preset() {
    return this.layout.preset;
  }

  _load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.controls && parsed.controls.dpad) {
          const base = cloneLayout(parsed.preset === 'kofas' ? 'kofas' : 'arcade');
          base.opacity = typeof parsed.opacity === 'number' ? parsed.opacity : 95;
          Object.keys(base.controls).forEach((id) => {
            if (parsed.controls[id]) {
              base.controls[id] = {
                x: Number(parsed.controls[id].x) || base.controls[id].x,
                y: Number(parsed.controls[id].y) || base.controls[id].y,
                scale: Number(parsed.controls[id].scale) || base.controls[id].scale
              };
            }
          });
          return base;
        }
      }
    } catch (_) {}
    return cloneLayout('arcade');
  }

  _save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.layout));
    } catch (_) {}
  }

  open() {
    this.editing = true;
    this.appShell.classList.add('editing-hud');
    this.panel.hidden = false;
    if (this.groupButtons) {
      this.selectButtonsGroup();
    } else {
      this.selectControl(this.selectedId);
    }
    if (this.onEditingChange) this.onEditingChange(true);
  }

  close() {
    this.editing = false;
    this.dragState = null;
    this.appShell.classList.remove('editing-hud');
    this.panel.hidden = true;
    this.elements.forEach((el) => el.classList.remove('selected-control'));
    this._save();
    if (this.onEditingChange) this.onEditingChange(false);
  }

  applyPreset(presetId) {
    this.layout = cloneLayout(presetId);
    this.applyAll();
    if (this.groupButtons) {
      this.selectButtonsGroup();
    } else {
      this.selectControl(this.selectedId);
    }
    this._save();
  }

  applyAll() {
    document.documentElement.style.setProperty('--hud-opacity', String(this.layout.opacity / 100));
    this.sliderOpacity.value = String(this.layout.opacity);
    this.valOpacity.textContent = `${this.layout.opacity}%`;

    const presetSpec = HUD_PRESETS[this.layout.preset] || HUD_PRESETS.arcade;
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
        const dxPct = ((e.clientX - this.dragState.startClientX) / window.innerWidth) * 100;
        const dyPct = ((e.clientY - this.dragState.startClientY) / window.innerHeight) * 100;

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
        this.dragState = null;
        if (wasGroup) this._captureGroupSnapshot();
        this._save();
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
    });

    this.sliderScale.addEventListener('change', () => {
      this._save();
    });

    this.sliderOpacity.addEventListener('input', () => {
      const pct = Number(this.sliderOpacity.value);
      this.layout.opacity = pct;
      this.valOpacity.textContent = `${pct}%`;
      document.documentElement.style.setProperty('--hud-opacity', String(pct / 100));
    });

    this.presetBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        this.applyPreset(btn.dataset.preset);
        if (this.onUiSound) this.onUiSound('confirm');
      });
    });

    this.btnReset.addEventListener('click', () => {
      this.applyPreset(this.layout.preset);
      if (this.onUiSound) this.onUiSound('cursor');
    });

    this.btnDone.addEventListener('click', () => {
      if (this.onUiSound) this.onUiSound('confirm');
      this.close();
    });
  }
}
