// Bora Pra Rua — Motor Oficial de Sprite Sheets 4×4 (Suporta 2 Folhas=32, 3 Folhas=48 & Padrão Ouro 4 Folhas=64 Poses)
// Baseado em docs/BIBLIA-SPRITES-ANIMACAO.md (The Animator's Survival Kit + Smear Frames O Máskara × Darkstalkers)
// Zero-GC por frame: desenha direto dos WebPs pré-carregados com âncora matemática nos pés, flash de impacto recortado na silhueta e fallback automático para o rig vetorial!

import { drawPalestineFlag } from './character-rig.js';

// === LAYOUT LEGADO (2 Folhas 4×4 = 32 poses — Piloto Gostoso v0.24.2) ===
export const SPRITE_CELLS = {
  // Folha 1 (0..15): Base em pé, andar, agachar, defesa, pulo, golpes de chão, vitória
  IDLE_1: 0,
  IDLE_2: 1,
  WALK_1: 2,
  WALK_2: 3,
  WALK_3: 4,
  CROUCH: 5,
  GUARD: 6,
  JUMP: 7,
  PUNCH_LIGHT: 8,
  PUNCH_HEAVY: 9,
  KICK_LIGHT: 10,
  KICK_HEAVY: 11,
  LAUNCHER: 12,
  HADOUKEN: 13,
  HIT: 14,
  VICTORY: 15,

  // Folha 2 (16..31): Chão baixo, bolinha giratória, pose especial bandeira, dashes, combos aéreos e queda!
  CROUCH_PUNCH: 16,
  LOW_KICK: 17,
  SWEEP: 18,
  CROUCH_GUARD: 19,
  SPIN_BALL: 20,
  SPECIAL_FLAG: 21,
  DASH_FWD: 22,
  DASH_BACK: 23,
  AIR_PUNCH_LIGHT: 24,
  AIR_PUNCH_HEAVY: 25,
  AIR_KICK_LIGHT: 26,
  AIR_KICK_HEAVY: 27,
  AIR_HADOUKEN: 28,
  TATSUMAKI: 29,
  AIR_HIT: 30,
  KNOCKDOWN: 31
};

// === LAYOUT OFICIAL CAPCOM / ANIMATOR'S SURVIVAL KIT (3 Folhas 4×4 = 48 poses) ===
export const SPRITE_CELLS_48 = {
  // Folha 1 (00..15): Idle 3 estados, agachar, caminhada 4 fases, defesas, dashes, pulo 3 estados & Vitória
  IDLE_HIGH: 0,
  IDLE_MID: 1,
  IDLE_LOW: 2,
  CROUCH: 3,
  WALK_CONTACT: 4,
  WALK_DOWN: 5,
  WALK_PASSING: 6,
  WALK_UP: 7,
  GUARD_STAND: 8,
  GUARD_CROUCH: 9,
  DASH_FWD: 10,
  DASH_BACK: 11,
  JUMP_ANTICIP: 12,
  JUMP_SPIN_BALL: 13,
  JUMP_APEX: 14,
  VICTORY: 15,

  // Folha 2 (16..31): Golpes de chão em 3 estados (Antecipação -> Extremo -> Follow-through)
  PUNCH_ANTICIP: 16,
  PUNCH_LIGHT: 17,
  PUNCH_HEAVY: 18,
  PUNCH_FOLLOW: 19,
  KICK_CHAMBER: 20,
  KICK_MID: 21,
  KICK_HIGH: 22,
  KICK_FOLLOW: 23,
  CROUCH_PUNCH: 24,
  SWEEP_ANTICIP: 25,
  SWEEP_EXTREME: 26,
  SWEEP_FOLLOW: 27,
  LAUNCHER_ANTICIP: 28,
  LAUNCHER_EXTREME: 29,
  SP_CHARGE: 30,
  SP_RELEASE: 31,

  // Folha 3 (32..47): Combos aéreos em 3 estados, Especial ★, Dor em pé (Head/Gut) & Queda/Levantar em 3 estados
  AIR_PUNCH_ANTICIP: 32,
  AIR_PUNCH_LIGHT: 33,
  AIR_SLAM_ANTICIP: 34,
  AIR_SLAM_IMPACT: 35,
  AIR_KICK_CHAMBER: 36,
  AIR_KICK_FLYING: 37,
  AIR_KICK_DIVE: 38,
  AIR_SPIN_KICK: 39,
  AIR_SP_RELEASE: 40,
  SUPER_POSE: 41,
  HIT_HEAD: 42,
  HIT_GUT: 43,
  AIR_HIT_LAUNCHED: 44,
  KNOCKDOWN_FLAT: 45,
  KNOCKDOWN_BOUNCE: 46,
  GETUP_RISE: 47
};

// === LAYOUT OURO 4 FOLHAS 4×4 = 64 POSES (Fraco ≠ Médio ≠ Forte + Smear Frames!) ===
export const SPRITE_CELLS_64 = {
  // Folha 1 (00..15): Base, Caminhada 4 Fases, Defesas, Dashes, Pulo 3 Estados & Vitória (100% igual à Folha 1 do ask48!)
  IDLE_HIGH: 0,
  IDLE_MID: 1,
  IDLE_LOW: 2,
  CROUCH: 3,
  WALK_CONTACT: 4,
  WALK_DOWN: 5,
  WALK_PASSING: 6,
  WALK_UP: 7,
  GUARD_STAND: 8,
  GUARD_CROUCH: 9,
  DASH_FWD: 10,
  DASH_BACK: 11,
  JUMP_ANTICIP: 12,
  JUMP_SPIN_BALL: 13,
  JUMP_APEX: 14,
  VICTORY: 15,

  // Folha 2 (16..31): SOCOS Completos (LP ≠ MP ≠ HP em 3 estados + Agachados + Launcher + SP + Aéreo Médio)
  LP_ANTICIP: 16,
  LP_SMEAR: 17,
  LP_FOLLOW: 18,
  CROUCH_LP: 19,
  MP_ANTICIP: 20,
  MP_SMEAR: 21,
  MP_FOLLOW: 22,
  CROUCH_HP: 23,
  HP_ANTICIP: 24,
  HP_EXTREME: 25,
  HP_FOLLOW: 26,
  LAUNCHER_ANTICIP: 27,
  LAUNCHER_EXTREME: 28,
  SP_CHARGE: 29,
  SP_RELEASE: 30,
  AIR_MP_SMEAR: 31,

  // Folha 3 (32..47): CHUTES Completos (LK ≠ MK ≠ HK com Vulto + Rasteira 3 estados + Agachado + Aéreo Médio)
  LK_CHAMBER: 32,
  LK_SMEAR: 33,
  LK_FOLLOW: 34,
  CROUCH_LK: 35,
  MK_CHAMBER: 36,
  MK_SMEAR: 37,
  MK_FOLLOW: 38,
  AIR_MK_SMEAR: 39,
  HK_ANTICIP: 40,
  HK_SMEAR: 41,
  HK_EXTREME: 42,
  HK_FOLLOW: 43,
  SWEEP_ANTICIP: 44,
  SWEEP_EXTREME: 45,
  SWEEP_FOLLOW: 46,
  SPECIAL_KICK_ALT: 47,

  // Folha 4 (48..63): Combos Aéreos, Especial ★, Dor & Queda/Levantar (100% igual à Folha 3 do ask48!)
  AIR_PUNCH_ANTICIP: 48,
  AIR_LP_SMEAR: 49,
  AIR_SLAM_ANTICIP: 50,
  AIR_SLAM_IMPACT: 51,
  AIR_KICK_CHAMBER: 52,
  AIR_LK_FLYING: 53,
  AIR_KICK_DIVE: 54,
  AIR_SPIN_KICK: 55,
  AIR_SP_RELEASE: 56,
  SUPER_POSE: 57,
  HIT_HEAD: 58,
  HIT_GUT: 59,
  AIR_HIT_LAUNCHED: 60,
  KNOCKDOWN_FLAT: 61,
  KNOCKDOWN_BOUNCE: 62,
  GETUP_RISE: 63
};

// === LAYOUT COMPACTO 1 FOLHA 4×4 = 16 POSES (Namastreze, Stand Azul, Pyx, Karamelo, Mallipe) ===
export const SPRITE_CELLS_16 = {
  IDLE_1: 0,
  IDLE_2: 1,
  WALK_1: 2,
  WALK_2: 3,
  CROUCH_GUARD: 4,
  SPIN_DASH: 5,
  PUNCH_ANTICIP: 6,
  PUNCH_EXTREME: 7,
  KICK_CHAMBER: 8,
  KICK_EXTREME: 9,
  LOW_SWEEP: 10,
  UPPERCUT: 11,
  SP_RELEASE: 12,
  SUPER_POSE: 13,
  HIT_DOWN: 14,
  VICTORY: 15
};

// Ciclos pré-alocados (Zero-GC por frame!)
const LEGACY_WALK_CYCLE = [
  SPRITE_CELLS.WALK_1,
  SPRITE_CELLS.WALK_2,
  SPRITE_CELLS.WALK_3,
  SPRITE_CELLS.WALK_2
];

const ASK48_IDLE_CYCLE = [
  SPRITE_CELLS_48.IDLE_HIGH,
  SPRITE_CELLS_48.IDLE_MID,
  SPRITE_CELLS_48.IDLE_LOW,
  SPRITE_CELLS_48.IDLE_MID
];

const ASK48_WALK_CYCLE = [
  SPRITE_CELLS_48.WALK_CONTACT,
  SPRITE_CELLS_48.WALK_DOWN,
  SPRITE_CELLS_48.WALK_PASSING,
  SPRITE_CELLS_48.WALK_UP
];

// Registro de folhas de sprite disponíveis:
// - layout: 'legacy32' (1-2 folhas, piloto Gostoso) ou 'ask48' (padrão oficial 3 folhas = 48 poses)
// - sheets: array de 1 a 3 URLs WebP (também aceita src / src2 / src3 por retrocompatibilidade)
export const SPRITE_SHEET_REGISTRY = {
  GOSTOSO_DA_PAULISTA: {
    layout: 'ask64',
    sheets: [
      './assets/sprites/gostoso-sheet-1.webp',
      './assets/sprites/gostoso-sheet-2.webp',
      './assets/sprites/gostoso-sheet-3.webp',
      './assets/sprites/gostoso-sheet-4.webp'
    ],
    cols: 4,
    rows: 4,
    drawHeight: 192,
    footRatio: 0.945,
    offsetX: 0,
    victoryPalestineFlag: true
  },
  BIRO: {
    layout: 'ask64',
    sheets: [
      './assets/sprites/biro-sheet-1.webp?v=0.51.6',
      './assets/sprites/biro-sheet-2.webp?v=0.51.6',
      './assets/sprites/biro-sheet-3.webp?v=0.51.6',
      './assets/sprites/biro-sheet-4.webp?v=0.51.6'
    ],
    cols: 4,
    rows: 4,
    drawHeight: 192,
    footRatio: 0.935,
    offsetX: 0
  },
  NIKELE: {
    layout: 'nikele16',
    sheets: [
      './assets/sprites/nikele-transform-4x4.webp'
    ],
    cols: 4,
    rows: 4,
    drawHeight: 204,
    footRatio: 0.935,
    offsetX: 0
  },
  LULY: {
    layout: 'ask64',
    sheets: [
      './assets/sprites/luly-sheet-1.webp',
      './assets/sprites/luly-sheet-2.webp',
      './assets/sprites/luly-sheet-3.webp',
      './assets/sprites/luly-sheet-4.webp'
    ],
    cols: 4,
    rows: 4,
    drawHeight: 192,
    footRatio: 0.945,
    offsetX: 0
  },
  LULY_REVEAL: {
    layout: 'ask64',
    sheets: [
      './assets/sprites/luly-reveal-sheet-1.webp',
      './assets/sprites/luly-reveal-sheet-2.webp',
      './assets/sprites/luly-reveal-sheet-3.webp',
      './assets/sprites/luly-reveal-sheet-4.webp'
    ],
    cols: 4,
    rows: 4,
    drawHeight: 192,
    footRatio: 0.945,
    offsetX: 0
  },
  JANERAL: {
    layout: 'ask64',
    sheets: [
      './assets/sprites/janeral-sheet-1.webp',
      './assets/sprites/janeral-sheet-2.webp',
      './assets/sprites/janeral-sheet-3.webp',
      './assets/sprites/janeral-sheet-4.webp'
    ],
    cols: 4,
    rows: 4,
    drawHeight: 192,
    footRatio: 0.945,
    offsetX: 0
  },
  JANERAL_FARDA: {
    layout: 'ask64',
    sheets: [
      './assets/sprites/janeral-farda-sheet-1.webp',
      './assets/sprites/janeral-farda-sheet-2.webp',
      './assets/sprites/janeral-farda-sheet-3.webp',
      './assets/sprites/janeral-farda-sheet-4.webp'
    ],
    cols: 4,
    rows: 4,
    drawHeight: 192,
    footRatio: 0.945,
    offsetX: 0
  },
  FATIMA: {
    layout: 'ask64',
    sheets: [
      './assets/sprites/fatima-burca-sheet-1.webp',
      './assets/sprites/fatima-burca-sheet-2.webp',
      './assets/sprites/fatima-burca-sheet-3.webp',
      './assets/sprites/fatima-burca-sheet-4.webp'
    ],
    cols: 4,
    rows: 4,
    drawHeight: 192,
    footRatio: 0.945,
    offsetX: 0
  },
  FATIMA_REVEAL: {
    layout: 'ask64',
    sheets: [
      './assets/sprites/fatima-sheet-1.webp?v=0.51.4',
      './assets/sprites/fatima-sheet-2.webp?v=0.51.4',
      './assets/sprites/fatima-sheet-3.webp?v=0.51.4',
      './assets/sprites/fatima-sheet-4.webp?v=0.51.4'
    ],
    cols: 4,
    rows: 4,
    drawHeight: 192,
    footRatio: 0.945,
    offsetX: 0
  },
  MALLIPE: {
    layout: 'ask64',
    sheets: [
      './assets/sprites/mallipe-salao-sheet-1.webp',
      './assets/sprites/mallipe-salao-sheet-2.webp',
      './assets/sprites/mallipe-salao-sheet-3.webp',
      './assets/sprites/mallipe-salao-sheet-4.webp'
    ],
    cols: 4,
    rows: 4,
    drawHeight: 188,
    footRatio: 0.945,
    offsetX: 0
  },
  MALLIPE_REVEAL: {
    layout: 'ask64',
    sheets: [
      './assets/sprites/mallipe-80s-sheet-1.webp',
      './assets/sprites/mallipe-80s-sheet-2.webp',
      './assets/sprites/mallipe-80s-sheet-3.webp',
      './assets/sprites/mallipe-80s-sheet-4.webp'
    ],
    cols: 4,
    rows: 4,
    drawHeight: 178,
    footRatio: 0.945,
    offsetX: 0
  },
  MILLIPE: {
    layout: 'ask64',
    sheets: [
      './assets/sprites/milipe-sheet-1.webp',
      './assets/sprites/milipe-sheet-2.webp',
      './assets/sprites/milipe-sheet-3.webp',
      './assets/sprites/milipe-sheet-4.webp'
    ],
    cols: 4,
    rows: 4,
    drawHeight: 204,
    footRatio: 0.945,
    offsetX: 0
  },
  MILLIPE_REVEAL: {
    layout: 'ask64',
    sheets: [
      './assets/sprites/milipe-reveal-sheet-1.webp',
      './assets/sprites/milipe-reveal-sheet-2.webp',
      './assets/sprites/milipe-reveal-sheet-3.webp',
      './assets/sprites/milipe-reveal-sheet-4.webp'
    ],
    cols: 4,
    rows: 4,
    drawHeight: 204,
    footRatio: 0.945,
    offsetX: 0
  },
  MARY: {
    layout: 'ask64',
    sheets: [
      './assets/sprites/mary-sheet-1.webp',
      './assets/sprites/mary-sheet-2.webp',
      './assets/sprites/mary-sheet-3.webp',
      './assets/sprites/mary-sheet-4.webp'
    ],
    cols: 4,
    rows: 4,
    drawHeight: 186,
    footRatio: 0.945,
    offsetX: 0
  },
  PYX_KARAMELO: {
    layout: 'ask64',
    sheets: [
      './assets/sprites/pyx-karamelo-sheet-1.webp',
      './assets/sprites/pyx-karamelo-sheet-2.webp',
      './assets/sprites/pyx-karamelo-sheet-3.webp',
      './assets/sprites/pyx-karamelo-sheet-4.webp'
    ],
    cols: 4,
    rows: 4,
    drawHeight: 124,
    footRatio: 0.945,
    offsetX: 0,
    cellScales: { 15: 1.48 }
  },
  NAMASTREZE: {
    layout: 'ask64',
    sheets: [
      './assets/sprites/namastreze-sheet-1.webp',
      './assets/sprites/namastreze-sheet-2.webp',
      './assets/sprites/namastreze-sheet-3.webp',
      './assets/sprites/namastreze-sheet-4.webp'
    ],
    cols: 4,
    rows: 4,
    drawHeight: 164,
    footRatio: 0.945,
    offsetX: 0,
    sheetScales: [1.0, 1.40, 1.40, 1.40],
    cellScales: { 8: 1.40, 9: 1.40, 15: 1.40, 58: 1.0, 59: 1.0, 60: 1.0, 61: 1.0, 62: 1.0, 63: 1.0 }
  },
  SINGULARIDADE: {
    layout: 'singularidade80',
    sheets: [
      './assets/sprites/singularidade-sheet-1.webp?v=0.58.16',
      './assets/sprites/singularidade-sheet-2.webp?v=0.58.16',
      './assets/sprites/singularidade-sheet-3.webp?v=0.58.16',
      './assets/sprites/singularidade-sheet-4.webp?v=0.58.16',
      './assets/sprites/singularidade-sheet-5.webp?v=0.58.16'
    ],
    cols: 4,
    rows: 4,
    drawHeight: 198,
    footRatio: 0.9375,
    offsetX: 0
  }
};

function isAsk64AirCenteredCell(cell) {
  return (
    cell === SPRITE_CELLS_64.JUMP_SPIN_BALL ||
    cell === SPRITE_CELLS_64.JUMP_APEX ||
    cell === SPRITE_CELLS_64.AIR_MP_SMEAR ||
    cell === SPRITE_CELLS_64.AIR_MK_SMEAR ||
    cell === SPRITE_CELLS_64.AIR_PUNCH_ANTICIP ||
    cell === SPRITE_CELLS_64.AIR_LP_SMEAR ||
    cell === SPRITE_CELLS_64.AIR_SLAM_ANTICIP ||
    cell === SPRITE_CELLS_64.AIR_SLAM_IMPACT ||
    cell === SPRITE_CELLS_64.AIR_KICK_CHAMBER ||
    cell === SPRITE_CELLS_64.AIR_LK_FLYING ||
    cell === SPRITE_CELLS_64.AIR_KICK_DIVE ||
    cell === SPRITE_CELLS_64.AIR_SPIN_KICK ||
    cell === SPRITE_CELLS_64.AIR_SP_RELEASE ||
    cell === SPRITE_CELLS_64.AIR_HIT_LAUNCHED
  );
}

function isAsk48AirCenteredCell(cell) {
  return (
    cell === SPRITE_CELLS_48.JUMP_SPIN_BALL ||
    cell === SPRITE_CELLS_48.JUMP_APEX ||
    cell === SPRITE_CELLS_48.AIR_PUNCH_ANTICIP ||
    cell === SPRITE_CELLS_48.AIR_PUNCH_LIGHT ||
    cell === SPRITE_CELLS_48.AIR_SLAM_ANTICIP ||
    cell === SPRITE_CELLS_48.AIR_SLAM_IMPACT ||
    cell === SPRITE_CELLS_48.AIR_KICK_CHAMBER ||
    cell === SPRITE_CELLS_48.AIR_KICK_FLYING ||
    cell === SPRITE_CELLS_48.AIR_KICK_DIVE ||
    cell === SPRITE_CELLS_48.AIR_SPIN_KICK ||
    cell === SPRITE_CELLS_48.AIR_SP_RELEASE ||
    cell === SPRITE_CELLS_48.AIR_HIT_LAUNCHED
  );
}

function isLegacyAirCenteredCell(cell) {
  return (
    cell === SPRITE_CELLS.SPIN_BALL ||
    cell === SPRITE_CELLS.AIR_KICK_HEAVY ||
    cell === SPRITE_CELLS.AIR_HADOUKEN ||
    cell === SPRITE_CELLS.TATSUMAKI ||
    cell === SPRITE_CELLS.AIR_HIT
  );
}

export class SpriteSheetManager {
  constructor() {
    this.sheets = Object.create(null);
    this.enabled = this._loadInitialMode();
    this._flashCanvas = null;
    this._flashCtx = null;
    this._mirrorCanvasCache = new WeakMap();

    if (typeof document !== 'undefined') {
      this._flashCanvas = document.createElement('canvas');
      this._flashCanvas.width = 320;
      this._flashCanvas.height = 320;
      this._flashCtx = this._flashCanvas.getContext('2d');
    }

    for (const [id, cfg] of Object.entries(SPRITE_SHEET_REGISTRY)) {
      this._registerEntry(id, cfg);
    }

    // Folha raster 4x4 de VFX do Singularidade (orbe, portal, cratera) + Super/Jump Black Hole FX
    this.singularidadeVfxImg = null;
    this.singularidadeSuperFxImg = null;
    if (typeof Image !== 'undefined') {
      const vimg = new Image();
      vimg._ready = false;
      vimg._started = false;
      vimg._failed = false;
      vimg._url = './assets/vfx/singularidade-vfx-4x4.webp?v=0.58.16';
      vimg._promise = null;
      vimg.decoding = 'async';
      this.singularidadeVfxImg = vimg;

      const simg = new Image();
      simg._ready = false;
      simg._started = false;
      simg._failed = false;
      simg._url = './assets/vfx/singularidade-super-fx-4x4.webp?v=0.58.16';
      simg._promise = null;
      simg.decoding = 'async';
      this.singularidadeSuperFxImg = simg;
    }
  }

  _registerEntry(id, cfg) {
    const urls = Array.isArray(cfg.sheets)
      ? cfg.sheets
      : [cfg.src, cfg.src2, cfg.src3, cfg.src4].filter(Boolean);

    // Registro sob demanda (lazy): evita disparar 60+ WebPs simultâneos no boot e congestionar
    // cards de personagens e cenários. Cada imagem é disparada em prioridade via ensureCharacterLoaded()
    // / warmCharacter() / preloadAllInBackground() ou no primeiro uso.
    const imgs = urls.map((url) => {
      if (typeof Image === 'undefined') {
        return { _ready: false, _started: false, _failed: false, _url: url, _promise: null, naturalWidth: 0, naturalHeight: 0, src: url };
      }
      const img = new Image();
      img._ready = false;
      img._started = false;
      img._failed = false;
      img._url = url;
      img._promise = null;
      img.decoding = 'async';
      return img;
    });

    this.sheets[id] = {
      cfg: {
        layout: cfg.layout || (urls.length >= 4 ? 'ask64' : (urls.length >= 3 ? 'ask48' : 'legacy32')),
        cols: cfg.cols || 4,
        rows: cfg.rows || 4,
        drawHeight: cfg.drawHeight || 192,
        footRatio: cfg.footRatio !== undefined ? cfg.footRatio : 0.935,
        offsetX: cfg.offsetX || 0,
        victoryPalestineFlag: Boolean(cfg.victoryPalestineFlag),
        sheetScales: cfg.sheetScales || null,
        cellScales: cfg.cellScales || null
      },
      imgs
    };
  }

  _startImg(img) {
    if (!img || !img._url || typeof Image === 'undefined') return Promise.resolve(false);
    if (img._ready && img.naturalWidth > 0) return Promise.resolve(true);
    if (img._promise) return img._promise;

    img._started = true;
    img._promise = new Promise((resolve) => {
      const finish = (ok) => {
        if (ok && img.naturalWidth > 0) {
          img._ready = true;
          resolve(true);
        } else {
          img._failed = true;
          resolve(false);
        }
      };
      img.onload = () => {
        if (typeof img.decode === 'function') {
          img.decode().then(() => finish(true)).catch(() => finish(true));
        } else {
          finish(true);
        }
      };
      img.onerror = () => finish(false);
      img.src = img._url;
      if (img.complete && img.naturalWidth > 0) {
        if (typeof img.decode === 'function') {
          img.decode().then(() => finish(true)).catch(() => finish(true));
        } else {
          finish(true);
        }
      }
    });
    return img._promise;
  }

  getRelatedKeys(profileId) {
    if (!profileId) return [];
    const id = String(profileId).toUpperCase();
    const out = [];
    if (this.sheets[id]) out.push(id);
    if (this.sheets[`${id}_REVEAL`]) out.push(`${id}_REVEAL`);
    if (id === 'JANERAL' && this.sheets.JANERAL_FARDA) out.push('JANERAL_FARDA');
    if (id === 'MILLIPE' && this.sheets.MARY) out.push('MARY');
    return out;
  }

  isCharacterReady(profileId, allSheets = true) {
    if (!this.enabled || !profileId) return true;
    const id = String(profileId).toUpperCase();
    const entry = this.sheets[id];
    if (!entry || !entry.imgs.length) return true;
    if (!allSheets) return this._isImgReady(entry.imgs[0]);
    for (let i = 0; i < entry.imgs.length; i++) {
      if (!this._isImgReady(entry.imgs[i]) && !entry.imgs[i]._failed) return false;
    }
    return this._isImgReady(entry.imgs[0]);
  }

  ensureKeyLoaded(key, { firstOnly = false, onStep = null } = {}) {
    const entry = this.sheets[key];
    if (!entry || !entry.imgs.length) return Promise.resolve(true);
    const list = firstOnly ? [entry.imgs[0]] : entry.imgs;
    const jobs = list.map((img) => this._startImg(img).then((ok) => {
      if (onStep) onStep();
      return ok;
    }));
    return Promise.all(jobs).then(() => this._isImgReady(entry.imgs[0]));
  }

  ensureCharacterLoaded(profileId, { includeVariants = true, onStep = null } = {}) {
    if (!this.enabled || !profileId) return Promise.resolve(true);
    const id = String(profileId).toUpperCase();
    const mainEntry = this.sheets[id];
    if (!mainEntry) return Promise.resolve(true);

    // Folhas principais do lutador são aguardadas; variantes (Reveal / Mary) são aquecidas em paralelo!
    const primaryPromise = this.ensureKeyLoaded(id, { firstOnly: false, onStep });
    if (includeVariants) {
      const related = this.getRelatedKeys(id);
      for (let i = 0; i < related.length; i++) {
        if (related[i] !== id) {
          this.ensureKeyLoaded(related[i], { firstOnly: false });
        }
      }
    }
    return primaryPromise;
  }

  warmCharacter(profileId) {
    if (!this.enabled || !profileId) return;
    const related = this.getRelatedKeys(profileId);
    for (let i = 0; i < related.length; i++) {
      this.ensureKeyLoaded(related[i], { firstOnly: false });
    }
  }

  preloadAllInBackground() {
    if (this._bgPreloadStarted || !this.enabled) return;
    this._bgPreloadStarted = true;
    // Prioridade 1: Folha 1 de todos os personagens base + Biro + Nikele
    // Prioridade 2: Folhas 2..4 de todos os base + variantes (em fila leve de 2 workers!)
    const queue = [];
    const baseKeys = ['GOSTOSO_DA_PAULISTA', 'BIRO', 'LULY', 'JANERAL', 'NAMASTREZE', 'PYX_KARAMELO', 'MALLIPE', 'FATIMA', 'MILLIPE', 'NIKELE', 'MARY'];
    const allKeys = Object.keys(this.sheets);
    const orderedKeys = [
      ...baseKeys.filter((k) => this.sheets[k]),
      ...allKeys.filter((k) => !baseKeys.includes(k))
    ];
    for (let i = 0; i < orderedKeys.length; i++) {
      const e = this.sheets[orderedKeys[i]];
      if (e && e.imgs[0] && !e.imgs[0]._started) queue.push(e.imgs[0]);
    }
    for (let i = 0; i < orderedKeys.length; i++) {
      const e = this.sheets[orderedKeys[i]];
      if (!e) continue;
      for (let j = 1; j < e.imgs.length; j++) {
        if (!e.imgs[j]._started) queue.push(e.imgs[j]);
      }
    }
    let cursor = 0;
    const runWorker = async () => {
      while (cursor < queue.length) {
        const img = queue[cursor++];
        if (!img._ready && !img._failed) {
          await this._startImg(img);
        }
      }
    };
    runWorker();
    runWorker();
  }

  _loadInitialMode() {
    try {
      if (typeof window !== 'undefined' && window.location && window.location.search) {
        const params = new URLSearchParams(window.location.search);
        if (params.get('sprite') === '1') return true;
        if (params.get('sprite') === '0') return false;
      }
      // Limpa qualquer flag antiga de debug que pudesse deixar jogadores presos nos bonecos vetoriais!
      if (typeof localStorage !== 'undefined' && localStorage.getItem('bpr_sprite_pilot_v1') === 'vector') {
        localStorage.removeItem('bpr_sprite_pilot_v1');
      }
    } catch (_) {}
    return true;
  }

  setEnabled(on) {
    this.enabled = Boolean(on);
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem('bpr_sprite_pilot_v1', this.enabled ? 'sprite' : 'vector');
      }
    } catch (_) {}
  }

  _isImgReady(img) {
    return Boolean(img && img._ready && img.naturalWidth > 0);
  }

  _resolveRegistryId(profileId, fighter) {
    if (!profileId) return '';
    if (fighter && fighter.maryActive && this.sheets.MARY) return 'MARY';
    if (fighter && fighter.outfit && fighter.outfit !== 'base') {
      const outfitKey = `${profileId}_${String(fighter.outfit).toUpperCase()}`;
      if (this.sheets[outfitKey]) return outfitKey;
      const revealKey = `${profileId}_REVEAL`;
      if (this.sheets[revealKey]) return revealKey;
    }
    return profileId;
  }

  hasReadySheet(profileId, fighter = null) {
    if (!this.enabled || !profileId) return false;
    const key = this._resolveRegistryId(profileId, fighter);
    const entry = this.sheets[key];
    if (!entry || !entry.imgs.length) return false;
    if (!entry.imgs[0]._started) {
      // Dispara imediatamente se algum fluxo pediu antes do pré-carregamento
      this.ensureKeyLoaded(key, { firstOnly: false });
    }
    return this._isImgReady(entry.imgs[0]);
  }

  // =========================================================================
  // RESOLVER DEDICADO 5 FOLHAS = 80 POSES (SINGULARIDADE — Protótipo de Ponta)
  // Folha 1 (0..15): Idle, Guarda, Dash, Socos
  // Folha 2 (16..31): Chutes, Rasteira, Pulo/Voadora
  // Folha 3 (32..47): Hitstun, Voo, Queda, Levantar
  // Folha 4 (48..63): Especial / SP Buraco Negro + Vitória
  // Folha 5 (64..79): Backflip Dimensional 3D (16 quadros + sola quebrando o plano!)
  // =========================================================================
  resolveCellSingularidade80(fighter, tick, hasSheet2, hasSheet3, hasSheet4, hasSheet5) {
    const st = fighter.state;
    const airborne = !fighter.grounded;

    if (st === 'VICTORY') return hasSheet4 ? 63 : 0;

    if (st === 'KNOCKDOWN') {
      if (!hasSheet3) return 6;
      if (airborne) return 35 + (Math.floor(tick / 4) % 3);
      if (fighter.koLocked) return fighter.stateFrame <= 5 ? 38 : 40;
      if (fighter.stunFrames > 0 && fighter.stunFrames <= 12) {
        return fighter.stunFrames > 6 ? 42 : 44;
      }
      return fighter.stateFrame <= 5 ? 38 : 40;
    }

    if (st === 'HITSTUN') {
      if (!hasSheet3) return 5;
      if (airborne) return 35 + ((fighter.hitVariant || 0) % 3);
      return ((fighter.hitVariant || 0) % 2 === 0) ? 33 : 34;
    }

    if (st === 'BLOCKSTUN') {
      return fighter.guardCrouching ? 6 : 5;
    }

    if (st === 'ROLL') {
      return hasSheet5 ? (67 + (Math.floor(tick / 2) % 6)) : 10;
    }

    if (st === 'JUMP') {
      // NUNCA vira bolinha giratória: sobe de propulsor nos pés (29), faz o "legzinho"
      // ao desligar o propulsor no ápice (23) e firma a base na descida (28)!
      if (!hasSheet2) return 10;
      if (fighter.stateFrame < 2 && fighter.vy < -8) return 28;
      if (fighter.vy < -2.2) return 29;
      if (fighter.vy <= 5.5) return 23;
      return 28;
    }

    if (st === 'CROUCH') {
      return fighter.guardActive ? 6 : (hasSheet2 ? 24 : 6);
    }

    if (st === 'ATTACK' && fighter.currentMove) {
      const m = fighter.currentMove;
      const pose = m.pose || '';
      const f = fighter.moveFrame || 0;
      const total = Math.max(1, (m.startup || 4) + (m.active || 6) + (m.recovery || 10));
      const inStartup = f < m.startup;
      const activeEnd = m.startup + m.active;
      const inActive = f >= m.startup && f < activeEnd;
      const recFrame = f - activeEnd;
      const inEarlyRecovery = !inStartup && !inActive && recFrame < Math.max(3, Math.ceil((m.recovery || 8) * 0.6));

      // BACKFLIP DIMENSIONAL 3D (arco seco de 12 poses na Folha 5 v2 — 100% anatomia limpa, sola gigante na célula 74!)
      if ((pose === 'dimensionBreak' || m.id === 'SP_SINGULARIDADE_BACKFLIP') && hasSheet5) {
        const arc = [66, 67, 68, 69, 71, 73, 74, 74, 75, 76, 77, 78];
        const idx = Math.min(arc.length - 1, Math.floor((f / total) * arc.length));
        return arc[idx];
      }

      // ESPECIAL ★ COLAPSO DIMENSIONAL (Roteiro 3 Atos: Ato 1 Carga 49..54 -> Ato 2 Rajada 55..59 -> Ato 3 Sola 3D 66..77!)
      if (m.rosterSuper === 'SINGULARIDADE' || m.meterCost >= 100) {
        if (hasSheet5 && f >= 102) {
          const arc = [66, 67, 69, 73, 74, 74, 75, 77, 78, 79];
          const bfIdx = Math.min(arc.length - 1, Math.floor(((f - 102) / Math.max(1, total - 102)) * arc.length));
          return arc[bfIdx];
        }
        if (hasSheet4) {
          if (f < 58) {
            // Ato 1: Carregando o Horizonte de Eventos (49..54)
            const a1 = Math.min(5, Math.floor((f / 58) * 6));
            return 49 + a1;
          }
          // Ato 2: Disparando a Rajada Gravitacional (55..59 segurando o feixe!)
          const a2 = Math.min(4, Math.floor(((f - 58) / 44) * 5));
          return 55 + a2;
        }
        return 14;
      }

      // SP Buraco Negro (Folha 4)
      if (pose === 'hadouken' || m.projectile) {
        if (!hasSheet4) return inStartup ? 12 : 14;
        if (inStartup) return f < Math.ceil(m.startup * 0.5) ? 50 : 53;
        if (inActive) return 55;
        return inEarlyRecovery ? 58 : 61;
      }

      // Launcher / Anti-aéreo: usa chute alto com arco lilás (ou Backflip início)
      if (pose === 'uppercut' || m.isLauncher) {
        if (hasSheet2) {
          if (inStartup) return 20;
          if (inActive) return 22;
          return inEarlyRecovery ? 23 : 16;
        }
        return inStartup ? 12 : 14;
      }

      // Golpes no AR
      if (airborne || m.id.startsWith('AIR_')) {
        if (hasSheet2 && (pose.includes('kick') || pose === 'airKick' || m.id.includes('K'))) {
          return inStartup ? 29 : 30;
        }
        if (hasSheet5 && (m.id === 'AIR_HP' || m.id === 'AIR_HK')) {
          return inStartup ? 73 : 75;
        }
        return inStartup ? 12 : 14;
      }

      // Golpes agachados / Rasteira (Folha 2: 24..27)
      if (fighter.crouching || m.id.startsWith('CROUCH_') || pose === 'sweep' || pose === 'crouchKick') {
        if (hasSheet2) {
          if (inStartup) return 24;
          if (inActive) return pose === 'sweep' || m.id === 'CROUCH_HK' ? 26 : 25;
          return inEarlyRecovery ? 27 : 24;
        }
        return 6;
      }

      // Chutes em pé (Folha 2: LK/MK 17..19, HK 20..23)
      if (pose === 'kickLight' || pose === 'kickMedium' || pose === 'kickHeavy') {
        if (hasSheet2) {
          if (pose === 'kickHeavy') {
            if (inStartup) return 20;
            if (inActive) return f < m.startup + Math.ceil(m.active * 0.45) ? 21 : 22;
            return inEarlyRecovery ? 23 : 16;
          }
          if (inStartup) return 17;
          if (inActive) return pose === 'kickMedium' ? 19 : 18;
          return inEarlyRecovery ? 16 : 1;
        }
      }

      // Socos em pé (Folha 1: 12..15)
      if (inStartup) return 12;
      if (inActive) return (pose === 'punchHeavy' || pose === 'punchMedium') ? 14 : 13;
      return inEarlyRecovery ? 15 : 1;
    }

    if (st === 'DASH') {
      return fighter.dashForward ? 10 : 8;
    }

    if (st === 'WALK') {
      const cycle = [8, 9, 11, 9];
      const phase = Math.floor(tick / 5) % 4;
      const back = fighter.vx * fighter.facing < -0.1;
      return cycle[back ? (4 - phase) % 4 : phase];
    }

    if (fighter.guardActive) return 5;

    // Respiração Idle cósmica (0 -> 1 -> 2 -> 3 -> 1)
    const idleCycle = [0, 1, 2, 3, 2, 1];
    return idleCycle[Math.floor(tick / 9) % idleCycle.length];
  }

  _drawSingVfxCell(ctx, cellIdx, x, y, drawW, drawH, alpha = 1, rot = 0) {
    const img = this.singularidadeVfxImg;
    if (!img) return false;
    if (!img._started) this._startImg(img);
    if (!img._ready || img.naturalWidth <= 0) return false;
    const cw = img.naturalWidth / 4;
    const ch = img.naturalHeight / 4;
    const col = cellIdx % 4;
    const row = (cellIdx / 4) | 0;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(x, y);
    if (rot) ctx.rotate(rot);
    ctx.drawImage(img, col * cw, row * ch, cw, ch, -drawW * 0.5, -drawH * 0.5, drawW, drawH);
    ctx.restore();
    return true;
  }

  _drawSingSuperFxCell(ctx, cellIdx, x, y, drawW, drawH, alpha = 1, rot = 0) {
    const img = this.singularidadeSuperFxImg;
    if (!img) return false;
    if (!img._started) this._startImg(img);
    if (!img._ready || img.naturalWidth <= 0) return false;
    const cw = img.naturalWidth / 4;
    const ch = img.naturalHeight / 4;
    const col = cellIdx % 4;
    const row = (cellIdx / 4) | 0;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(x, y);
    if (rot) ctx.rotate(rot);
    ctx.drawImage(img, col * cw, row * ch, cw, ch, -drawW * 0.5, -drawH * 0.5, drawW, drawH);
    ctx.restore();
    return true;
  }

  _drawSingBlackHoleJump(ctx, fighter, tick) {
    // No pulo (ou rolamento), o Singularidade colapsa num BURACO NEGRO giratório (Row 4: células 12..15)!
    const isRoll = fighter.state === 'ROLL';
    const cy = isRoll ? -54 : -84;
    const spinDir = isRoll
      ? (fighter.rollDir * fighter.facing)
      : (fighter.vx * fighter.facing < -0.5 ? -1 : 1);
    const rot = tick * (fighter.isSuperJumping ? 0.32 : 0.24) * (spinDir || 1);
    const pulse = 1 + Math.sin(tick * 0.45) * 0.06;
    const sz = (isRoll ? 124 : (fighter.isSuperJumping ? 156 : 142)) * pulse;
    const cell = 12 + (Math.floor(tick / 3) % 4);
    if (this._drawSingSuperFxCell(ctx, cell, 0, cy, sz, sz, 0.98, rot)) {
      return true;
    }
    // Fallback imediato usando Row 1 de singularidadeVfxImg se a super-fx ainda estiver decodificando
    return this._drawSingVfxCell(ctx, Math.floor(tick / 3) % 4, 0, cy, sz * 1.05, sz * 1.05, 0.96, rot);
  }

  _drawDimensionBreakFloorGrid(ctx, tick, intensity = 1) {
    // Usa a cratera/onda de choque raster pintada da folha singularidade-vfx-4x4.webp (Row 4: 12..13)
    const cell = intensity > 1.1 ? 13 : 12;
    this._drawSingVfxCell(ctx, cell, 0, -24, 210 * intensity, 148 * intensity, 0.82, 0);
  }

  // =========================================================================
  // RESOLVER COMPACTO 1 FOLHA = 16 POSES (Duplas & Namastreze/Stand Azul)
  // =========================================================================
  resolveCell16(fighter, tick) {
    const C = SPRITE_CELLS_16;
    const st = fighter.state;
    const airborne = !fighter.grounded;

    if (st === 'VICTORY') return C.VICTORY;
    if (st === 'KNOCKDOWN' || st === 'HITSTUN') return C.HIT_DOWN;
    if (st === 'BLOCKSTUN' || st === 'CROUCH') return C.CROUCH_GUARD;
    if (st === 'ROLL' || st === 'JUMP' || st === 'DASH') return C.SPIN_DASH;

    if (st === 'ATTACK' && fighter.currentMove) {
      const m = fighter.currentMove;
      const pose = m.pose || '';
      const f = fighter.moveFrame;
      const inStartup = f < m.startup;
      const isSuper =
        m.id === 'SUPER' ||
        Boolean(m.rosterSuper) ||
        Boolean(m.lulySpecial) ||
        Boolean(m.crowdRush) ||
        Boolean(m.beam) ||
        (m.meterCost >= 100);
      if (isSuper) return C.SUPER_POSE;
      if (pose === 'hadouken' || pose === 'bombBlast' || m.projectile || m.isBomb) return C.SP_RELEASE;
      if (pose === 'uppercut' || pose === 'shoryuken' || m.isShoryuken || (m.isLauncher && pose !== 'kickHeavy')) {
        return inStartup ? C.PUNCH_ANTICIP : C.UPPERCUT;
      }
      if (fighter.crouching || m.id.startsWith('CROUCH_') || pose === 'sweep' || pose === 'crouchKick') {
        return inStartup ? C.CROUCH_GUARD : C.LOW_SWEEP;
      }
      if (pose === 'kickLight' || pose === 'kickMedium' || pose === 'kickHeavy' || pose === 'airKick' || pose === 'tatsumaki' || m.isTatsumaki) {
        return inStartup ? C.KICK_CHAMBER : C.KICK_EXTREME;
      }
      return inStartup ? C.PUNCH_ANTICIP : C.PUNCH_EXTREME;
    }

    if (st === 'WALK') {
      return (Math.floor(tick / 6) % 2 === 0) ? C.WALK_1 : C.WALK_2;
    }
    if (fighter.guardActive) return C.CROUCH_GUARD;
    if (airborne) return C.SPIN_DASH;
    return (Math.floor((tick + (fighter.isDummy ? 12 : 0)) / 12) % 2 === 0) ? C.IDLE_1 : C.IDLE_2;
  }

  // =========================================================================
  // RESOLVER PADRÃO OURO 4 FOLHAS = 64 POSES (LP≠MP≠HP, LK≠MK≠HK + Smears!)
  // =========================================================================
  resolveCell64(fighter, tick, hasSheet2, hasSheet3, hasSheet4) {
    const C = SPRITE_CELLS_64;
    const st = fighter.state;
    const airborne = !fighter.grounded;

    if (st === 'VICTORY') return C.VICTORY;

    if (st === 'KNOCKDOWN') {
      if (airborne) return hasSheet4 ? C.AIR_HIT_LAUNCHED : C.JUMP_APEX;
      if (!hasSheet4) return C.CROUCH;
      if (fighter.koLocked) {
        return fighter.stateFrame <= 4 ? C.KNOCKDOWN_BOUNCE : C.KNOCKDOWN_FLAT;
      }
      if (fighter.stunFrames > 0 && fighter.stunFrames <= 9) {
        return C.GETUP_RISE;
      }
      if (fighter.stateFrame <= 4 || (fighter.stunFrames >= 24 && fighter.stunFrames <= 28)) {
        return C.KNOCKDOWN_BOUNCE;
      }
      return C.KNOCKDOWN_FLAT;
    }

    if (st === 'HITSTUN') {
      if (airborne) return hasSheet4 ? C.AIR_HIT_LAUNCHED : C.JUMP_APEX;
      if (!hasSheet4) return C.DASH_BACK;
      if (fighter.crouching) return C.HIT_GUT;
      return ((fighter.hitVariant || 0) % 2 === 0) ? C.HIT_HEAD : C.HIT_GUT;
    }

    if (st === 'BLOCKSTUN') {
      return fighter.guardCrouching ? C.GUARD_CROUCH : C.GUARD_STAND;
    }

    if (st === 'ROLL') return C.JUMP_SPIN_BALL;

    if (st === 'JUMP') {
      if (fighter.stateFrame < 2) return C.JUMP_ANTICIP;
      if (fighter.airAttacksUsed > 0) return C.JUMP_APEX;
      return C.JUMP_SPIN_BALL;
    }

    if (st === 'CROUCH') {
      return fighter.guardActive ? C.GUARD_CROUCH : C.CROUCH;
    }

    if (st === 'ATTACK' && fighter.currentMove) {
      const m = fighter.currentMove;
      const pose = m.pose || '';
      const f = fighter.moveFrame;
      const inStartup = f < m.startup;
      const activeEnd = m.startup + m.active;
      const inActive = f >= m.startup && f < activeEnd;
      const recFrame = f - activeEnd;
      const inEarlyRecovery = !inStartup && !inActive && recFrame < Math.max(2, Math.ceil(m.recovery * 0.6));

      const isSuper =
        pose === 'fazOL' ||
        pose === 'opticBlast' ||
        m.id === 'SUPER' ||
        Boolean(m.crowdRush) ||
        Boolean(m.lulySpecial) ||
        Boolean(m.rosterSuper) ||
        Boolean(m.beam) ||
        (m.meterCost >= 100);
      if (isSuper) {
        if (m.crowdRush && (inStartup || (!inActive && recFrame >= 0))) return C.JUMP_APEX;
        return hasSheet4 ? C.SUPER_POSE : C.VICTORY;
      }

      if (pose === 'tatsumaki' || m.isTatsumaki) {
        if (inStartup) return hasSheet4 ? C.AIR_KICK_CHAMBER : C.JUMP_APEX;
        if (inActive || inEarlyRecovery) return hasSheet4 ? C.AIR_SPIN_KICK : (hasSheet3 ? C.HK_EXTREME : C.JUMP_APEX);
        return C.JUMP_APEX;
      }

      // ── Uppercut / Launcher / Shoryuken (antes de airborne para Shoryuken não virar voadora!) ──
      if (pose === 'uppercut' || pose === 'shoryuken' || m.isShoryuken || (m.isLauncher && pose !== 'kickHeavy')) {
        if (!hasSheet2) return C.IDLE_MID;
        if (inStartup) return C.LAUNCHER_ANTICIP;
        if (inActive || inEarlyRecovery || airborne) return C.LAUNCHER_EXTREME;
        return C.IDLE_MID;
      }

      // ── Golpes no AR (LP ≠ MP ≠ HP e LK ≠ MK ≠ HK!) ──
      if (airborne || m.id.startsWith('AIR_')) {
        if (pose === 'hadouken' || m.projectile) {
          if (inStartup) return C.JUMP_APEX;
          return (inActive || inEarlyRecovery) ? (hasSheet4 ? C.AIR_SP_RELEASE : (hasSheet2 ? C.SP_RELEASE : C.JUMP_APEX)) : C.JUMP_APEX;
        }
        if (m.id === 'AIR_HP' || pose === 'punchHeavy') {
          if (inStartup) return hasSheet4 ? C.AIR_SLAM_ANTICIP : C.JUMP_APEX;
          return (inActive || inEarlyRecovery) ? (hasSheet4 ? C.AIR_SLAM_IMPACT : (hasSheet2 ? C.HP_EXTREME : C.JUMP_APEX)) : C.JUMP_APEX;
        }
        if (m.id === 'AIR_MP' || pose === 'punchMedium') {
          if (inStartup) return hasSheet4 ? C.AIR_PUNCH_ANTICIP : C.JUMP_APEX;
          return (inActive || inEarlyRecovery) ? (hasSheet2 ? C.AIR_MP_SMEAR : (hasSheet4 ? C.AIR_LP_SMEAR : C.JUMP_APEX)) : C.JUMP_APEX;
        }
        if (m.id === 'AIR_LP' || pose === 'punchLight' || pose === 'airPunch') {
          if (inStartup) return hasSheet4 ? C.AIR_PUNCH_ANTICIP : C.JUMP_APEX;
          return (inActive || inEarlyRecovery) ? (hasSheet4 ? C.AIR_LP_SMEAR : (hasSheet2 ? C.LP_SMEAR : C.JUMP_APEX)) : C.JUMP_APEX;
        }
        if (m.id === 'AIR_HK') {
          if (inStartup) return hasSheet4 ? C.AIR_KICK_CHAMBER : C.JUMP_APEX;
          return (inActive || inEarlyRecovery) ? (hasSheet4 ? C.AIR_KICK_DIVE : (hasSheet3 ? C.HK_EXTREME : C.JUMP_APEX)) : C.JUMP_APEX;
        }
        if (m.id === 'AIR_MK' || pose === 'kickMedium') {
          if (inStartup) return hasSheet4 ? C.AIR_KICK_CHAMBER : C.JUMP_APEX;
          return (inActive || inEarlyRecovery) ? (hasSheet3 ? C.AIR_MK_SMEAR : (hasSheet4 ? C.AIR_LK_FLYING : C.JUMP_APEX)) : C.JUMP_APEX;
        }
        if (inStartup) return hasSheet4 ? C.AIR_KICK_CHAMBER : C.JUMP_APEX;
        return (inActive || inEarlyRecovery) ? (hasSheet4 ? C.AIR_LK_FLYING : (hasSheet3 ? C.MK_SMEAR : C.JUMP_APEX)) : C.JUMP_APEX;
      }

      // ── Golpes AGACHADOS no chão (LP ≠ HP e LK ≠ Sweep!) ──
      if (fighter.crouching || m.id.startsWith('CROUCH_') || pose === 'sweep' || pose === 'crouchPunch' || pose === 'crouchKick') {
        if (pose === 'sweep' || m.id === 'CROUCH_HK') {
          if (!hasSheet3) return C.CROUCH;
          if (inStartup) return C.SWEEP_ANTICIP;
          if (inActive) return C.SWEEP_EXTREME;
          return inEarlyRecovery ? C.SWEEP_FOLLOW : C.CROUCH;
        }
        if (pose === 'crouchKick' || m.id === 'CROUCH_LK' || m.id === 'CROUCH_MK') {
          if (!hasSheet3) return C.CROUCH;
          if (inStartup) return C.CROUCH;
          return (inActive || inEarlyRecovery) ? C.CROUCH_LK : C.CROUCH;
        }
        if (!hasSheet2) return C.CROUCH;
        if (inStartup) return C.CROUCH;
        const isHeavyCrouch = m.id === 'CROUCH_HP' || m.id === 'CROUCH_MP' || pose === 'punchHeavy' || pose === 'punchMedium';
        return (inActive || inEarlyRecovery) ? (isHeavyCrouch ? C.CROUCH_HP : C.CROUCH_LP) : C.CROUCH;
      }

      // ── SP de chão ──
      if (pose === 'hadouken' || pose === 'bombBlast' || m.projectile || m.isBomb) {
        if (!hasSheet2) return C.IDLE_MID;
        if (inStartup) return C.SP_CHARGE;
        return (inActive || inEarlyRecovery) ? C.SP_RELEASE : C.IDLE_MID;
      }

      // ── CHUTES EM PÉ: LK ≠ MK ≠ HK (com Vulto intermediário no HK!) ──
      if (pose === 'kickLight' || pose === 'kickMedium' || pose === 'kickHeavy') {
        if (!hasSheet3) return C.IDLE_MID;
        if (pose === 'kickHeavy') {
          if (inStartup) {
            return (m.startup >= 4 && f >= m.startup - 2) ? C.HK_SMEAR : C.HK_ANTICIP;
          }
          if (inActive) {
            return (f === m.startup && m.active >= 3) ? C.HK_SMEAR : C.HK_EXTREME;
          }
          return inEarlyRecovery ? C.HK_FOLLOW : C.IDLE_MID;
        }
        if (pose === 'kickMedium') {
          if (inStartup) return C.MK_CHAMBER;
          if (inActive) return C.MK_SMEAR;
          return inEarlyRecovery ? C.MK_FOLLOW : C.IDLE_MID;
        }
        if (inStartup) return C.LK_CHAMBER;
        if (inActive) return C.LK_SMEAR;
        return inEarlyRecovery ? C.LK_FOLLOW : C.IDLE_MID;
      }

      // ── SOCOS EM PÉ: LP ≠ MP ≠ HP (cada um com seus próprios 3 estados!) ──
      if (!hasSheet2) return C.IDLE_MID;
      if (pose === 'punchHeavy') {
        if (inStartup) return C.HP_ANTICIP;
        if (inActive) return C.HP_EXTREME;
        return inEarlyRecovery ? C.HP_FOLLOW : C.IDLE_MID;
      }
      if (pose === 'punchMedium') {
        if (inStartup) return C.MP_ANTICIP;
        if (inActive) return C.MP_SMEAR;
        return inEarlyRecovery ? C.MP_FOLLOW : C.IDLE_MID;
      }
      if (inStartup) return C.LP_ANTICIP;
      if (inActive) return C.LP_SMEAR;
      return inEarlyRecovery ? C.LP_FOLLOW : C.IDLE_MID;
    }

    if (st === 'DASH') {
      return fighter.dashForward ? C.DASH_FWD : C.DASH_BACK;
    }

    if (st === 'WALK') {
      const phase = Math.floor(tick / 5) % 4;
      const walkingBackward = fighter.vx * fighter.facing < -0.1;
      const idx = walkingBackward ? (4 - phase) % 4 : phase;
      return ASK48_WALK_CYCLE[idx];
    }

    if (fighter.guardActive) return C.GUARD_STAND;

    if (st === 'IDLE' && fighter.stateFrame <= 3 && fighter.scaleY < 0.92) {
      return C.JUMP_ANTICIP;
    }

    const offset = fighter.isDummy ? 2 : 0;
    return ASK48_IDLE_CYCLE[(Math.floor(tick / 10) + offset) % ASK48_IDLE_CYCLE.length];
  }

  // =========================================================================
  // RESOLVER PADRÃO OFICIAL 3 FOLHAS = 48 POSES (The Animator's Survival Kit)
  // =========================================================================
  resolveCell48(fighter, tick, hasSheet2, hasSheet3) {
    const C = SPRITE_CELLS_48;
    const st = fighter.state;
    const airborne = !fighter.grounded;

    if (st === 'VICTORY') return C.VICTORY;

    if (st === 'KNOCKDOWN') {
      if (airborne) return hasSheet3 ? C.AIR_HIT_LAUNCHED : C.JUMP_APEX;
      if (!hasSheet3) return C.CROUCH;
      if (fighter.koLocked) {
        return fighter.stateFrame <= 4 ? C.KNOCKDOWN_BOUNCE : C.KNOCKDOWN_FLAT;
      }
      if (fighter.stunFrames > 0 && fighter.stunFrames <= 9) {
        return C.GETUP_RISE;
      }
      if (fighter.stateFrame <= 4 || (fighter.stunFrames >= 24 && fighter.stunFrames <= 28)) {
        return C.KNOCKDOWN_BOUNCE;
      }
      return C.KNOCKDOWN_FLAT;
    }

    if (st === 'HITSTUN') {
      if (airborne) return hasSheet3 ? C.AIR_HIT_LAUNCHED : C.JUMP_APEX;
      if (!hasSheet3) return C.DASH_BACK;
      if (fighter.crouching) return C.HIT_GUT;
      return ((fighter.hitVariant || 0) % 2 === 0) ? C.HIT_HEAD : C.HIT_GUT;
    }

    if (st === 'BLOCKSTUN') {
      return fighter.guardCrouching ? C.GUARD_CROUCH : C.GUARD_STAND;
    }

    if (st === 'ROLL') {
      return C.JUMP_SPIN_BALL;
    }

    if (st === 'JUMP') {
      if (fighter.stateFrame < 2) return C.JUMP_ANTICIP;
      if (fighter.airAttacksUsed > 0) return C.JUMP_APEX;
      return C.JUMP_SPIN_BALL;
    }

    if (st === 'CROUCH') {
      return fighter.guardActive ? C.GUARD_CROUCH : C.CROUCH;
    }

    if (st === 'ATTACK' && fighter.currentMove) {
      const m = fighter.currentMove;
      const pose = m.pose || '';
      const f = fighter.moveFrame;
      const inStartup = f < m.startup;
      const activeEnd = m.startup + m.active;
      const inActive = f >= m.startup && f < activeEnd;
      const recFrame = f - activeEnd;
      const inEarlyRecovery = !inStartup && !inActive && recFrame < Math.max(2, Math.ceil(m.recovery * 0.6));

      // Especial cinematográfico ★ (FAZ O L, Luly 1-3, Janeral, Namastreze, Pyx, Mallipe, Fatima, Optic Blast)
      const isSuper =
        pose === 'fazOL' ||
        pose === 'opticBlast' ||
        m.id === 'SUPER' ||
        Boolean(m.crowdRush) ||
        Boolean(m.lulySpecial) ||
        Boolean(m.rosterSuper) ||
        Boolean(m.beam) ||
        (m.meterCost >= 100);
      if (isSuper) {
        if (m.crowdRush && (inStartup || (!inActive && recFrame >= 0))) {
          return C.JUMP_APEX;
        }
        return hasSheet3 ? C.SUPER_POSE : C.VICTORY;
      }

      // Chute giratório aéreo (← + SP)
      if (pose === 'tatsumaki' || m.isTatsumaki) {
        if (inStartup) return hasSheet3 ? C.AIR_KICK_CHAMBER : C.JUMP_APEX;
        if (inActive || inEarlyRecovery) {
          return hasSheet3 ? C.AIR_SPIN_KICK : (hasSheet2 ? C.KICK_HIGH : C.JUMP_APEX);
        }
        return C.JUMP_APEX;
      }

      // Uppercut / Gancho Celeste (↓+HP) / Shoryuken (→+SP) — antes de airborne!
      if (pose === 'uppercut' || pose === 'shoryuken' || m.isShoryuken || (m.isLauncher && pose !== 'kickHeavy')) {
        if (!hasSheet2) return C.IDLE_MID;
        if (inStartup) return C.LAUNCHER_ANTICIP;
        if (inActive || inEarlyRecovery || airborne) return C.LAUNCHER_EXTREME;
        return C.IDLE_MID;
      }

      // Golpes no AR (3 estados da Folha 3: Antecipação/Chamber -> Impacto/Voadora -> Ápice)
      if (airborne || m.id.startsWith('AIR_')) {
        if (pose === 'hadouken' || m.projectile) {
          if (inStartup) return C.JUMP_APEX;
          if (inActive || inEarlyRecovery) {
            return hasSheet3 ? C.AIR_SP_RELEASE : (hasSheet2 ? C.SP_RELEASE : C.JUMP_APEX);
          }
          return C.JUMP_APEX;
        }
        if (m.id === 'AIR_HP' || pose === 'punchHeavy') {
          if (inStartup) return hasSheet3 ? C.AIR_SLAM_ANTICIP : C.JUMP_APEX;
          if (inActive || inEarlyRecovery) {
            return hasSheet3 ? C.AIR_SLAM_IMPACT : (hasSheet2 ? C.PUNCH_HEAVY : C.JUMP_APEX);
          }
          return C.JUMP_APEX;
        }
        if (pose === 'punchLight' || pose === 'punchMedium' || pose === 'airPunch' || m.id === 'AIR_LP' || m.id === 'AIR_MP') {
          if (inStartup) return hasSheet3 ? C.AIR_PUNCH_ANTICIP : C.JUMP_APEX;
          if (inActive || inEarlyRecovery) {
            return hasSheet3 ? C.AIR_PUNCH_LIGHT : (hasSheet2 ? C.PUNCH_LIGHT : C.JUMP_APEX);
          }
          return C.JUMP_APEX;
        }
        if (m.id === 'AIR_HK') {
          if (inStartup) return hasSheet3 ? C.AIR_KICK_CHAMBER : C.JUMP_APEX;
          if (inActive || inEarlyRecovery) {
            return hasSheet3 ? C.AIR_KICK_DIVE : (hasSheet2 ? C.KICK_HIGH : C.JUMP_APEX);
          }
          return C.JUMP_APEX;
        }
        // AIR_LK / AIR_MK: voadora clássica
        if (inStartup) return hasSheet3 ? C.AIR_KICK_CHAMBER : C.JUMP_APEX;
        if (inActive || inEarlyRecovery) {
          return hasSheet3 ? C.AIR_KICK_FLYING : (hasSheet2 ? C.KICK_MID : C.JUMP_APEX);
        }
        return C.JUMP_APEX;
      }

      // Golpes AGACHADOS no chão (Folha 2 em 3 estados!)
      if (fighter.crouching || m.id.startsWith('CROUCH_') || pose === 'sweep' || pose === 'crouchPunch' || pose === 'crouchKick') {
        if (!hasSheet2) return C.CROUCH;
        if (pose === 'sweep' || pose === 'crouchKick' || m.id === 'CROUCH_HK' || m.id === 'CROUCH_LK') {
          if (inStartup) return C.SWEEP_ANTICIP;
          if (inActive) return C.SWEEP_EXTREME;
          return inEarlyRecovery ? C.SWEEP_FOLLOW : C.CROUCH;
        }
        if (inStartup) return C.CROUCH;
        return (inActive || inEarlyRecovery) ? C.CROUCH_PUNCH : C.CROUCH;
      }

      // Golpes EM PÉ no chão (Folha 2 em 3 estados!)
      if (!hasSheet2) return C.IDLE_MID;

      // SP de chão (Hadouken / Granada / Arremessos do Elenco)
      if (pose === 'hadouken' || pose === 'bombBlast' || m.projectile || m.isBomb) {
        if (inStartup) return C.SP_CHARGE;
        return (inActive || inEarlyRecovery) ? C.SP_RELEASE : C.IDLE_MID;
      }

      // Chutes em pé (Chamber -> Mid/High -> Follow-through)
      if (pose === 'kickLight' || pose === 'kickMedium' || pose === 'kickHeavy') {
        if (inStartup) return C.KICK_CHAMBER;
        if (inActive) return pose === 'kickHeavy' ? C.KICK_HIGH : C.KICK_MID;
        return inEarlyRecovery ? C.KICK_FOLLOW : C.IDLE_MID;
      }

      // Socos em pé (Anticip -> Light/Heavy -> Follow-through)
      if (inStartup) return C.PUNCH_ANTICIP;
      if (inActive) return pose === 'punchLight' ? C.PUNCH_LIGHT : C.PUNCH_HEAVY;
      return inEarlyRecovery ? C.PUNCH_FOLLOW : C.IDLE_MID;
    }

    if (st === 'DASH') {
      return fighter.dashForward ? C.DASH_FWD : C.DASH_BACK;
    }

    if (st === 'WALK') {
      // Caminhada oficial em 4 fases do Richard Williams (Contact -> Down -> Passing -> Up)
      const phase = Math.floor(tick / 5) % 4;
      const walkingBackward = fighter.vx * fighter.facing < -0.1;
      const idx = walkingBackward ? (4 - phase) % 4 : phase;
      return ASK48_WALK_CYCLE[idx];
    }

    if (fighter.guardActive) {
      return C.GUARD_STAND;
    }

    // Squash de aterrissagem (3 frames após cair de um pulo!)
    if (st === 'IDLE' && fighter.stateFrame <= 3 && fighter.scaleY < 0.92) {
      return C.JUMP_ANTICIP;
    }

    // Respiração Idle em 3 estados Ping-Pong (High -> Mid -> Low -> Mid), defasada para o oponente
    const phaseTick = tick + (fighter.isDummy ? 15 : 0);
    return ASK48_IDLE_CYCLE[Math.floor(phaseTick / 10) % 4];
  }

  // =========================================================================
  // RESOLVER LEGADO 2 FOLHAS = 32 POSES (Piloto Gostoso v0.24.2 preservado!)
  // =========================================================================
  resolveCell(fighter, tick, hasSheet2) {
    const st = fighter.state;
    const airborne = !fighter.grounded;

    if (st === 'VICTORY') return SPRITE_CELLS.VICTORY;
    if (st === 'KNOCKDOWN') {
      if (hasSheet2) return airborne ? SPRITE_CELLS.AIR_HIT : SPRITE_CELLS.KNOCKDOWN;
      return SPRITE_CELLS.HIT;
    }
    if (st === 'HITSTUN') {
      return (hasSheet2 && airborne) ? SPRITE_CELLS.AIR_HIT : SPRITE_CELLS.HIT;
    }
    if (st === 'BLOCKSTUN') {
      return (hasSheet2 && fighter.guardCrouching) ? SPRITE_CELLS.CROUCH_GUARD : SPRITE_CELLS.GUARD;
    }
    if (st === 'ROLL') {
      return hasSheet2 ? SPRITE_CELLS.SPIN_BALL : SPRITE_CELLS.JUMP;
    }
    if (st === 'JUMP') {
      if (hasSheet2) return SPRITE_CELLS.SPIN_BALL;
      return SPRITE_CELLS.JUMP;
    }
    if (st === 'CROUCH') {
      if (fighter.guardActive) return hasSheet2 ? SPRITE_CELLS.CROUCH_GUARD : SPRITE_CELLS.GUARD;
      return SPRITE_CELLS.CROUCH;
    }

    if (st === 'ATTACK' && fighter.currentMove) {
      const m = fighter.currentMove;
      const pose = m.pose || '';
      const inStartup = fighter.moveFrame < m.startup;
      if (inStartup && m.startup >= 7 && fighter.moveFrame < Math.floor(m.startup * 0.45) && !m.crowdRush) {
        if (airborne) return SPRITE_CELLS.JUMP;
        return fighter.crouching ? SPRITE_CELLS.CROUCH : SPRITE_CELLS.IDLE_2;
      }

      if (pose === 'fazOL' || m.crowdRush) {
        return hasSheet2 ? SPRITE_CELLS.SPECIAL_FLAG : SPRITE_CELLS.VICTORY;
      }
      if (pose === 'tatsumaki' || m.isTatsumaki) {
        return hasSheet2 ? SPRITE_CELLS.TATSUMAKI : SPRITE_CELLS.KICK_HEAVY;
      }

      if (airborne || m.id.startsWith('AIR_')) {
        if (pose === 'hadouken' || m.projectile) {
          return hasSheet2 ? SPRITE_CELLS.AIR_HADOUKEN : SPRITE_CELLS.HADOUKEN;
        }
        if (m.id === 'AIR_HP' || pose === 'punchHeavy') {
          return hasSheet2 ? SPRITE_CELLS.AIR_PUNCH_HEAVY : SPRITE_CELLS.PUNCH_HEAVY;
        }
        if (pose === 'airPunch' || m.id === 'AIR_LP' || m.id === 'AIR_MP') {
          return hasSheet2 ? SPRITE_CELLS.AIR_HADOUKEN : SPRITE_CELLS.PUNCH_LIGHT;
        }
        return hasSheet2 ? SPRITE_CELLS.AIR_KICK_HEAVY : SPRITE_CELLS.KICK_HEAVY;
      }

      if (fighter.crouching || m.id.startsWith('CROUCH_') || pose === 'sweep' || pose === 'crouchPunch') {
        if (pose === 'sweep' || m.id === 'CROUCH_HK' || m.id === 'CROUCH_LK' || pose === 'kickLight') {
          return hasSheet2 ? SPRITE_CELLS.SWEEP : SPRITE_CELLS.KICK_LIGHT;
        }
        return hasSheet2 ? SPRITE_CELLS.LOW_KICK : SPRITE_CELLS.PUNCH_LIGHT;
      }

      if (pose === 'hadouken' || pose === 'opticBlast' || m.projectile) {
        return SPRITE_CELLS.HADOUKEN;
      }
      if (pose === 'uppercut' || pose === 'shoryuken' || m.isLauncher) {
        return SPRITE_CELLS.LAUNCHER;
      }
      if (pose === 'punchHeavy' || pose === 'punchMedium') {
        return SPRITE_CELLS.PUNCH_HEAVY;
      }
      if (pose === 'punchLight') {
        return SPRITE_CELLS.PUNCH_LIGHT;
      }
      if (pose === 'kickHeavy' || pose === 'kickMedium') {
        return SPRITE_CELLS.KICK_HEAVY;
      }
      if (pose === 'kickLight') {
        return hasSheet2 ? SPRITE_CELLS.SWEEP : SPRITE_CELLS.KICK_LIGHT;
      }
      return SPRITE_CELLS.PUNCH_HEAVY;
    }

    if (st === 'DASH') {
      if (hasSheet2) return fighter.dashForward ? SPRITE_CELLS.DASH_FWD : SPRITE_CELLS.DASH_BACK;
      return (Math.floor(tick / 3) % 2 === 0) ? SPRITE_CELLS.WALK_1 : SPRITE_CELLS.WALK_3;
    }
    if (st === 'WALK') {
      return LEGACY_WALK_CYCLE[Math.floor(tick / 6) % LEGACY_WALK_CYCLE.length];
    }
    if (fighter.guardActive) {
      return SPRITE_CELLS.GUARD;
    }
    return (Math.floor(tick / 16) % 2 === 0) ? SPRITE_CELLS.IDLE_1 : SPRITE_CELLS.IDLE_2;
  }

  // Palette Swap Cirúrgico por Pixel (HSL seletivo com cache offscreen por folha — Zero-GC nos 60fps!)
  // Preserva 100% pele, olhos, barba, branco e contorno preto HQ, trocando APENAS roupas/cores características!
  _getSurgicalMirrorSheet(img, rawPid) {
    if (!img || !img.naturalWidth || !img.naturalHeight || typeof document === 'undefined') return img;
    let perImg = this._mirrorCanvasCache.get(img);
    if (perImg && perImg[rawPid]) return perImg[rawPid];

    const w = img.naturalWidth;
    const h = img.naturalHeight;
    const off = document.createElement('canvas');
    off.width = w;
    off.height = h;
    const octx = off.getContext('2d', { willReadFrequently: true });
    octx.drawImage(img, 0, 0, w, h);

    try {
      const imgData = octx.getImageData(0, 0, w, h);
      const data = imgData.data;
      const mode = rawPid;

      for (let i = 0; i < data.length; i += 4) {
        const a = data[i + 3];
        if (a < 20) continue;
        const r = data[i] / 255;
        const g = data[i + 1] / 255;
        const b = data[i + 2] / 255;
        const max = r > g ? (r > b ? r : b) : (g > b ? g : b);
        const min = r < g ? (r < b ? r : b) : (g < b ? g : b);
        const l = (max + min) * 0.5;
        if (l < 0.13 || l > 0.90) continue;
        const d = max - min;
        if (d < 0.0001) continue;
        const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
        if (s < 0.14) continue;

        let hNorm = 0;
        if (max === r) hNorm = ((g - b) / d + (g < b ? 6 : 0)) / 6;
        else if (max === g) hNorm = ((b - r) / d + 2) / 6;
        else hNorm = ((r - g) / d + 4) / 6;
        const deg = hNorm * 360;

        let nh = -1;
        let ns = s;
        let nl = l;

        if (mode === 'GOSTOSO_DA_PAULISTA') {
          // Só vermelho da máscara/faixa/luvas/tênis -> Azul Royal (pele 14°..45° preservada 100%!)
          if ((deg >= 320 || deg <= 13) && s >= 0.34) {
            nh = (deg + 215) % 360;
            ns = Math.min(1, s * 1.05);
          }
        } else if (mode === 'NAMASTREZE') {
          // Só o manto vermelho -> Azul-Turquesa Zen (rosto, pele, barba e camiseta amarela intactos!)
          if ((deg >= 320 || deg <= 14) && s >= 0.32) {
            nh = (deg + 195) % 360;
            ns = Math.min(1, s * 0.96);
          }
        } else if (mode === 'PYX_KARAMELO') {
          // Pyx verde -> Azul; coleira amarela -> Vermelha; Karamelo -> Canela-Chocolate limpo!
          if (deg >= 58 && deg <= 165) {
            nh = (deg + 145) % 360;
            ns = Math.min(1, s * 1.15);
          } else if (deg >= 45 && deg < 58 && s >= 0.45) {
            nh = 352;
          } else if (deg >= 15 && deg < 45 && s >= 0.20) {
            nh = (deg - 10 + 360) % 360;
            nl = l * 0.86;
            ns = s * 0.72;
          }
        } else if (mode === 'SINGULARIDADE') {
          // Só energia ciano/roxa -> Dourado-Solar / Rubi!
          if (deg >= 170 && deg <= 320 && s >= 0.26) {
            nh = (deg + 125) % 360;
          }
        } else {
          // Fallback limpo para qualquer outro lutador sem roupa 2: gira só roupas muito saturadas fora da pele!
          if ((deg >= 165 || deg <= 10) && s >= 0.34) {
            nh = (deg + 180) % 360;
          }
        }

        if (nh >= 0) {
          const hn = nh / 360;
          const q = nl < 0.5 ? nl * (1 + ns) : nl + ns - nl * ns;
          const p = 2 * nl - q;
          const hue2rgb = (t) => {
            if (t < 0) t += 1;
            if (t > 1) t -= 1;
            if (t < 1 / 6) return p + (q - p) * 6 * t;
            if (t < 1 / 2) return q;
            if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
            return p;
          };
          data[i] = Math.round(hue2rgb(hn + 1 / 3) * 255);
          data[i + 1] = Math.round(hue2rgb(hn) * 255);
          data[i + 2] = Math.round(hue2rgb(hn - 1 / 3) * 255);
        }
      }
      octx.putImageData(imgData, 0, 0);
    } catch (_) {
      return img;
    }

    if (!perImg) {
      perImg = Object.create(null);
      this._mirrorCanvasCache.set(img, perImg);
    }
    perImg[rawPid] = off;
    return off;
  }

  _drawSpriteWithOptionalFlash(ctx, activeImg, sx, sy, sw, sh, dx, dy, dw, dh, hitFlash, infectedTint = false) {
    if ((hitFlash > 0 || infectedTint) && this._flashCanvas && this._flashCtx) {
      const fCanvas = this._flashCanvas;
      const fCtx = this._flashCtx;
      const bw = Math.max(1, Math.min(320, Math.ceil(sw)));
      const bh = Math.max(1, Math.min(320, Math.ceil(sh)));
      if (fCanvas.width !== bw || fCanvas.height !== bh) {
        fCanvas.width = bw;
        fCanvas.height = bh;
      }
      fCtx.globalCompositeOperation = 'source-over';
      fCtx.clearRect(0, 0, bw, bh);
      fCtx.drawImage(activeImg, sx, sy, sw, sh, 0, 0, bw, bh);

      // Efeito Photoshop em camadas para lutadores INFECTADOS pelo Vírus do Birolismo:
      // 1) "color" puxa toda a paleta pro roxo-vírus mantendo luminância & contornos pretos HQ;
      // 2) "source-atop" aplica um banho violeta/magenta sutil + clipa 100% na silhueta do sprite!
      if (infectedTint) {
        fCtx.globalCompositeOperation = 'color';
        fCtx.fillStyle = 'rgba(139, 44, 245, 0.78)';
        fCtx.fillRect(0, 0, bw, bh);
        fCtx.globalCompositeOperation = 'source-atop';
        fCtx.fillStyle = 'rgba(168, 85, 247, 0.24)';
        fCtx.fillRect(0, 0, bw, bh);
        // Preserva o canal alpha original do sprite (evita vazamento do 'color' nas bordas transparentes)
        fCtx.globalCompositeOperation = 'destination-in';
        fCtx.drawImage(activeImg, sx, sy, sw, sh, 0, 0, bw, bh);
      }

      if (hitFlash > 0) {
        fCtx.globalCompositeOperation = 'source-atop';
        fCtx.fillStyle = 'rgba(255, 244, 210, 0.58)';
        fCtx.fillRect(0, 0, bw, bh);
      }

      fCtx.globalCompositeOperation = 'source-over';
      ctx.drawImage(fCanvas, 0, 0, bw, bh, dx, dy, dw, dh);
      return;
    }
    ctx.drawImage(activeImg, sx, sy, sw, sh, dx, dy, dw, dh);
  }

  draw(ctx, fighter, tick, overrideId = '') {
    const rawPid = overrideId || (fighter.profile ? fighter.profile.id : (fighter.isDummy ? 'BIRO' : ''));
    const pid = overrideId ? overrideId : this._resolveRegistryId(rawPid, fighter);
    const entry = this.sheets[pid];
    if (!entry || !this._isImgReady(entry.imgs[0])) return false;

    const { cfg, imgs } = entry;
    const isAsk64 = cfg.layout === 'ask64';
    const isAsk48 = cfg.layout === 'ask48';
    const isSingularidade80 = cfg.layout === 'singularidade80';
    const isModernAsk = isAsk64 || isAsk48 || isSingularidade80;
    const isCompact16 = cfg.layout === 'compact16';
    const isNikele16 = cfg.layout === 'nikele16';
    const hasSheet2 = this._isImgReady(imgs[1]);
    const hasSheet3 = this._isImgReady(imgs[2]);
    const hasSheet4 = this._isImgReady(imgs[3]);
    const hasSheet5 = this._isImgReady(imgs[4]);

    let cell;
    if (isSingularidade80) {
      cell = this.resolveCellSingularidade80(fighter, tick, hasSheet2, hasSheet3, hasSheet4, hasSheet5);
    } else if (isNikele16) {
      if (typeof fighter.nikeleIntroFrame === 'number' && fighter.nikeleIntroFrame >= 0) {
        cell = Math.max(0, Math.min(7, fighter.nikeleIntroFrame));
      } else if (fighter.koLocked) {
        const koAge = fighter.stateFrame || 0;
        cell = koAge < 10 ? 12 : koAge < 22 ? 13 : koAge < 36 ? 14 : 15;
      } else if (fighter.state === 'KNOCKDOWN') {
        cell = fighter.grounded ? 15 : 14;
      } else if (fighter.state === 'HITSTUN') {
        cell = 12;
      } else if (fighter.state === 'BLOCKSTUN' || fighter.guardActive) {
        cell = 6;
      } else if (fighter.state === 'ATTACK' && fighter.currentMove) {
        const mf = fighter.moveFrame || 0;
        const st = fighter.currentMove.startup || 5;
        const ac = fighter.currentMove.active || 6;
        cell = mf < st ? 9 : mf < st + ac ? 10 : 11;
      } else if (fighter.state === 'WALK') {
        cell = Math.floor(tick / 10) % 2 === 0 ? 7 : 8;
      } else {
        cell = Math.floor(tick / 16) % 2 === 0 ? 7 : 8;
      }
    } else {
      cell = isAsk64
        ? this.resolveCell64(fighter, tick, hasSheet2, hasSheet3, hasSheet4)
        : isAsk48
          ? this.resolveCell48(fighter, tick, hasSheet2, hasSheet3)
          : isCompact16
            ? this.resolveCell16(fighter, tick)
            : this.resolveCell(fighter, tick, hasSheet2);
    }

    const sheetIdx = Math.floor(cell / 16);
    const activeImg = (sheetIdx < imgs.length && this._isImgReady(imgs[sheetIdx]))
      ? imgs[sheetIdx]
      : imgs[0];
    const localIdx = activeImg === imgs[0] && sheetIdx > 0 ? 0 : (cell % 16);

    const col = localIdx % cfg.cols;
    const row = Math.floor(localIdx / cfg.cols);
    const cellW = activeImg.naturalWidth / cfg.cols;
    const cellH = activeImg.naturalHeight / cfg.rows;

    let scaleMult = 1;
    if (cfg.cellScales && cfg.cellScales[cell] != null) {
      scaleMult = cfg.cellScales[cell];
    } else if (cfg.sheetScales && cfg.sheetScales[sheetIdx] != null) {
      scaleMult = cfg.sheetScales[sheetIdx];
    }
    if (fighter.bossScaleMult && fighter.bossScaleMult > 0) {
      scaleMult *= fighter.bossScaleMult;
    }
    const drawH = cfg.drawHeight * scaleMult;
    const drawW = drawH * (cellW / cellH);

    const isAttackActive =
      fighter.state === 'ATTACK' &&
      fighter.currentMove &&
      fighter.moveFrame >= fighter.currentMove.startup &&
      fighter.moveFrame < fighter.currentMove.startup + fighter.currentMove.active;

    let snapX = cfg.offsetX || 0;
    let snapY = 0;
    let rot = 0;
    let flipX = 1;

    if (isAttackActive && !(fighter.currentMove && (fighter.currentMove.crowdRush || fighter.currentMove.meterCost >= 100))) {
      snapX += isModernAsk ? 5 : 7;
    }

    if (!isModernAsk && fighter.state === 'IDLE') {
      snapY = Math.sin(tick * 0.14) * 1.4;
    }

    const isTatsumaki = fighter.state === 'ATTACK' && fighter.currentMove && fighter.currentMove.isTatsumaki;
    const isSpinBall = isSingularidade80
      ? false
      : isAsk64
        ? cell === SPRITE_CELLS_64.JUMP_SPIN_BALL
        : isAsk48
          ? cell === SPRITE_CELLS_48.JUMP_SPIN_BALL
          : isCompact16
            ? (fighter.state === 'ROLL' || fighter.state === 'JUMP')
            : (fighter.state === 'ROLL' || (fighter.state === 'JUMP' && hasSheet2));
    const isSingBackflip = isSingularidade80 && fighter.state === 'ATTACK' && fighter.currentMove && (
      fighter.currentMove.pose === 'dimensionBreak' ||
      fighter.currentMove.id === 'SP_SINGULARIDADE_BACKFLIP' ||
      (fighter.currentMove.rosterSuper === 'SINGULARIDADE' && cell >= 66 && cell <= 78)
    );
    const isSingAirCentered = isSingularidade80 && !isSingBackflip && (
      cell === 30 || cell === 35 || cell === 36 || cell === 37
    );
    const isAirCentered = isSingularidade80
      ? isSingAirCentered
      : isAsk64
        ? isAsk64AirCenteredCell(cell)
        : isAsk48
          ? isAsk48AirCenteredCell(cell)
          : isCompact16
            ? (fighter.state === 'ROLL' || fighter.state === 'JUMP' || (!fighter.grounded && fighter.state === 'ATTACK'))
            : isLegacyAirCenteredCell(cell);

    // Pulo & Rolamento do Singularidade: vira um BURACO NEGRO giratório em vez de mostrar o corpo!
    // Ao atacar no ar (st === 'ATTACK'), ele materializa de volta instantaneamente para desferir o golpe!
    if (isSingularidade80 && ((fighter.state === 'JUMP' && !fighter.grounded) || fighter.state === 'ROLL')) {
      if (this._drawSingBlackHoleJump(ctx, fighter, tick)) {
        return true;
      }
    }

    // Backflip Dimensional 3D com arco parabólico contínuo (ZERO teleporte vertical!) + punch na sola gigante (73..74)
    if (isSingBackflip && cell >= 66 && cell <= 78) {
      const m = fighter.currentMove;
      const isSuperPhase = m.rosterSuper === 'SINGULARIDADE';
      const fLocal = isSuperPhase ? Math.max(0, (fighter.moveFrame || 0) - 102) : (fighter.moveFrame || 0);
      const totalLocal = isSuperPhase
        ? Math.max(1, ((m.startup || 14) + (m.active || 126) + (m.recovery || 24)) - 102)
        : Math.max(1, (m.startup || 4) + (m.active || 12) + (m.recovery || 8));
      const p = Math.max(0, Math.min(1, fLocal / totalLocal));
      // Arco suave parabólico apenas durante a janela aérea do mortal (p: 0.04 -> 0.86)
      if (p > 0.04 && p < 0.86) {
        const airP = (p - 0.04) / 0.82;
        snapY = -Math.sin(airP * Math.PI) * 88;
      }
      if (cell === 73 || cell === 74) {
        this._drawDimensionBreakFloorGrid(ctx, tick, cell === 74 ? 1.25 : 0.95);
        scaleMult *= cell === 74 ? 1.18 : 1.10;
      } else if (cell === 66 || cell === 77) {
        this._drawDimensionBreakFloorGrid(ctx, tick, 0.72);
      }
    }

    const drawH2 = cfg.drawHeight * scaleMult;
    const drawW2 = drawH2 * (cellW / cellH);

    if (isSpinBall) {
      const spinDir = fighter.state === 'ROLL'
        ? (fighter.rollDir * fighter.facing)
        : (fighter.vx * fighter.facing < -0.5 ? -1 : 1);
      const speed = fighter.state === 'ROLL' ? 0.48 : (fighter.isSuperJumping ? 0.48 : 0.38);
      rot = tick * speed * (spinDir || 1);
      snapY = fighter.state === 'ROLL' ? -52 : -82;
    } else if (isTatsumaki && (!isModernAsk || (isAsk64 ? cell === SPRITE_CELLS_64.AIR_SPIN_KICK : cell === SPRITE_CELLS_48.AIR_SPIN_KICK))) {
      flipX = (Math.floor(tick / 4) % 2 === 0) ? 1 : -1;
      snapY = -78;
    } else if (isAirCentered) {
      snapY = -78;
    } else if (fighter.state === 'KNOCKDOWN' && fighter.grounded && ((isAsk64 && !hasSheet4) || (isAsk48 && !hasSheet3) || (!isModernAsk && !isCompact16 && !hasSheet2) || isCompact16)) {
      rot = -Math.PI * 0.48;
      snapY = -18;
    }

    // Bandeira da Palestina animada plantada na calçada ao lado do Gostoso na Vitória (ou fallback do FAZ O L sem folha de especial)
    if (cfg.victoryPalestineFlag) {
      const isFazOL = fighter.state === 'ATTACK' && fighter.currentMove && (fighter.currentMove.pose === 'fazOL' || fighter.currentMove.crowdRush);
      const hasSpecialSheet = isAsk64 ? hasSheet4 : (isAsk48 ? hasSheet3 : hasSheet2);
      if (fighter.state === 'VICTORY' || (isFazOL && !hasSpecialSheet)) {
        const flagX = 44;
        ctx.save();
        ctx.fillStyle = 'rgba(18, 12, 26, 0.36)';
        ctx.beginPath();
        ctx.ellipse(flagX, 1, 10, 3.2, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        drawPalestineFlag(ctx, flagX, -12, 174, 74, 44, tick, 1, '#1c1018');
      }
    }

    const sx = col * cellW;
    const sy = row * cellH;

    const infectedTint = Boolean(fighter.infectedVisual);
    const drawImg = (fighter.isMirrorP2 && !infectedTint)
      ? this._getSurgicalMirrorSheet(activeImg, rawPid)
      : activeImg;
    const useCenteredPivot = isAirCentered || isSpinBall || isTatsumaki || (fighter.state === 'KNOCKDOWN' && rot !== 0);
    ctx.save();
    if (useCenteredPivot) {
      ctx.translate(snapX, snapY);
      if (flipX !== 1) ctx.scale(flipX, 1);
      if (rot !== 0) ctx.rotate(rot);
      this._drawSpriteWithOptionalFlash(
        ctx, drawImg, sx, sy, cellW, cellH,
        -drawW2 * 0.5, -drawH2 * 0.5, drawW2, drawH2,
        fighter.hitFlash, infectedTint
      );
    } else if (rot !== 0 || flipX !== 1) {
      // Pivô no centro do corpo para rotações sutis (propulsor/legzinho) sem deslocar os pés!
      const pivotY = snapY - drawH2 * (cfg.footRatio - 0.45);
      ctx.translate(snapX, pivotY);
      if (flipX !== 1) ctx.scale(flipX, 1);
      if (rot !== 0) ctx.rotate(rot);
      this._drawSpriteWithOptionalFlash(
        ctx, drawImg, sx, sy, cellW, cellH,
        -drawW2 * 0.5, -drawH2 * 0.45, drawW2, drawH2,
        fighter.hitFlash, infectedTint
      );
    } else {
      this._drawSpriteWithOptionalFlash(
        ctx, drawImg, sx, sy, cellW, cellH,
        snapX - drawW2 * 0.5, snapY - drawH2 * cfg.footRatio, drawW2, drawH2,
        fighter.hitFlash, infectedTint
      );
    }
    ctx.restore();
    return true;
  }
}
