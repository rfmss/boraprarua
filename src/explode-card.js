// Cartela de Apresentação estilo AFK Journey × Capcom Arcade + Player de Mini-Vídeo 3s (Google Flow)
// Módulo reutilizável para todo o elenco do Bora Pra Rua (Zero-GC no loop 60fps).
// Paleta sem #000000 nem #ffffff absolutos (regra do projeto).

const FONT_DISPLAY = '"Impact", "Arial Black", "Segoe UI Black", sans-serif';
const FONT_UI = '"Trebuchet MS", "Segoe UI", system-ui, sans-serif';

// Perfis de Cartela + Mini-Vídeo para TODOS os 8 lutadores do Bora Pra Rua!
export const HERO_CARD_CONFIGS = {
  GOSTOSO_DA_PAULISTA: {
    id: 'GOSTOSO_DA_PAULISTA',
    rosterTag: '★ BORA PRA RUA • LUTADOR 01',
    tier: 'NÍVEL S',
    stars: 4,
    nameMain: 'GOSTOSO',
    nameSub: 'DA PAULISTA',
    role: 'Muay Thai de Rua',
    traits: [
      { icon: 'pin', label: 'Avenida Paulista', color: '#1ba350' },
      { icon: 'star', label: 'Estrela & Granada', color: '#e52432' },
      { icon: 'bolt', label: 'Especial: FAZ O L!!', color: '#f0b829' }
    ],
    creditLabel: 'EXPLODE:',
    creditValue: 'Palestina Livre!!',
    cardDuration: 132,
    videoMaxFrames: 215,
    palette: {
      darkBg: '#121626',
      darkBg2: '#1b223b',
      lightBg: '#f5efe1',
      lightBg2: '#e6dcc5',
      primary: '#e52432',
      secondary: '#1ba350',
      gold: '#f4c63a',
      cream: '#f6f0e2',
      muted: '#b8c0d4'
    },
    heroArtSrc: './assets/cards/gostoso-card-hero.webp',
    fallbackSheetSrc: './assets/sprites/gostoso-sheet-1.webp',
    fallbackCell: 15,
    ghostPortraitSrc: './assets/fazol-closeup.webp',
    videoSrc: './assets/explode/videos/gostoso-explode-cutin.mp4'
  },
  LULY: {
    id: 'LULY',
    rosterTag: '★ BORA PRA RUA • LUTADOR 02',
    tier: 'NÍVEL S',
    stars: 4,
    nameMain: 'LULY',
    nameSub: 'O COMPANHEIRO',
    role: 'Estadista de Rua',
    traits: [
      { icon: 'pin', label: 'Brasília • A Rampa', color: '#1ba350' },
      { icon: 'star', label: 'Chapéu Panamá & Vovó', color: '#d91e2b' },
      { icon: 'bolt', label: 'Especial: LULY 4!!', color: '#f0b829' }
    ],
    creditLabel: 'EXPLODE:',
    creditValue: 'No Xadrez!!',
    cardDuration: 132,
    videoMaxFrames: 215,
    palette: {
      darkBg: '#13172c',
      darkBg2: '#1d274b',
      lightBg: '#f6efe0',
      lightBg2: '#e7ddc6',
      primary: '#d91e2b',
      secondary: '#1c5cd6',
      gold: '#f4c63a',
      cream: '#f6f0e2',
      muted: '#b8c0d4'
    },
    heroArtSrc: '',
    fallbackSheetSrc: './assets/sprites/luly-reveal-sheet-1.webp',
    fallbackCell: 15,
    ghostPortraitSrc: './assets/luly-closeup.webp',
    videoSrc: './assets/explode/videos/luly-explode-cutin.mp4'
  },
  JANERAL: {
    id: 'JANERAL',
    rosterTag: '★ BORA PRA RUA • LUTADOR 03',
    tier: 'NÍVEL S',
    stars: 4,
    nameMain: 'JANERAL',
    nameSub: 'EXÉRCITO DO LULY',
    role: 'Linha de Frente',
    traits: [
      { icon: 'pin', label: 'Redes & Comício', color: '#189648' },
      { icon: 'star', label: 'Avalanche de Likes', color: '#e52432' },
      { icon: 'bolt', label: 'Especial: EXPLODE!!', color: '#f0b829' }
    ],
    creditLabel: 'EXPLODE:',
    creditValue: 'Fake News Destruída!!',
    cardDuration: 132,
    videoMaxFrames: 215,
    palette: {
      darkBg: '#111e18',
      darkBg2: '#1b3428',
      lightBg: '#f5f0df',
      lightBg2: '#e4ddc4',
      primary: '#189648',
      secondary: '#e52432',
      gold: '#f4c63a',
      cream: '#f6f0e2',
      muted: '#b8c8be'
    },
    heroArtSrc: '',
    fallbackSheetSrc: './assets/sprites/janeral-farda-sheet-1.webp',
    fallbackCell: 15,
    ghostPortraitSrc: './assets/janeral-closeup.webp',
    videoSrc: './assets/explode/videos/janeral-explode-cutin.mp4'
  },
  NAMASTREZE: {
    id: 'NAMASTREZE',
    rosterTag: '★ BORA PRA RUA • LUTADOR 04',
    tier: 'NÍVEL S',
    stars: 4,
    nameMain: 'NAMASTREZE',
    nameSub: 'MONGE DO SIGILO',
    role: 'Místico & Stand Azul',
    traits: [
      { icon: 'pin', label: 'Plano Astral • BR', color: '#1a68e0' },
      { icon: 'star', label: 'Incensos & Teleporte', color: '#e03636' },
      { icon: 'bolt', label: 'Especial: ABRE O SIGILO', color: '#f0b829' }
    ],
    creditLabel: 'EXPLODE:',
    creditValue: 'Lulystê!!',
    cardDuration: 132,
    videoMaxFrames: 215,
    palette: {
      darkBg: '#0f162e',
      darkBg2: '#182856',
      lightBg: '#f4f0e4',
      lightBg2: '#dfd9ca',
      primary: '#1a68e0',
      secondary: '#d92b3a',
      gold: '#f4c63a',
      cream: '#f6f0e2',
      muted: '#b4c2e0'
    },
    heroArtSrc: '',
    fallbackSheetSrc: './assets/sprites/namastreze-sheet-1.webp',
    fallbackCell: 15,
    ghostPortraitSrc: './assets/namastreze-closeup.webp',
    videoSrc: './assets/explode/videos/namastreze-explode-cutin.mp4'
  },
  PYX_KARAMELO: {
    id: 'PYX_KARAMELO',
    rosterTag: '★ BORA PRA RUA • LUTADOR 05',
    tier: 'NÍVEL S',
    stars: 4,
    nameMain: 'PYX &',
    nameSub: 'KARAMELO',
    role: 'Dupla Canina BR',
    traits: [
      { icon: 'pin', label: 'Rua Brasileira', color: '#1ba350' },
      { icon: 'star', label: 'Águia & Mega Dog', color: '#1aa6a6' },
      { icon: 'bolt', label: 'Especial: MEGA RAJADÃO', color: '#f0b829' }
    ],
    creditLabel: 'EXPLODE:',
    creditValue: 'PIX na Conta!!',
    cardDuration: 132,
    videoMaxFrames: 215,
    palette: {
      darkBg: '#10211c',
      darkBg2: '#17382e',
      lightBg: '#f6f1df',
      lightBg2: '#e6dec4',
      primary: '#1ea866',
      secondary: '#22b8a6',
      gold: '#f4c63a',
      cream: '#f6f0e2',
      muted: '#b6d0c6'
    },
    heroArtSrc: '',
    fallbackSheetSrc: './assets/sprites/pyx-karamelo-sheet-1.webp',
    fallbackCell: 15,
    ghostPortraitSrc: './assets/pyx-karamelo-closeup.webp',
    videoSrc: './assets/explode/videos/pyx-explode-cutin.mp4'
  },
  MALLIPE: {
    id: 'MALLIPE',
    rosterTag: '★ BORA PRA RUA • LUTADOR 06',
    tier: 'NÍVEL S',
    stars: 4,
    nameMain: 'MALLIPE',
    nameSub: 'PISTA ANOS 80',
    role: 'Dupla Patins Neon',
    traits: [
      { icon: 'pin', label: 'Pista Retrô 80s', color: '#e0366c' },
      { icon: 'star', label: 'Bola Espelhada', color: '#1ea8d6' },
      { icon: 'bolt', label: 'Especial: BEIJO NEON!!', color: '#f0b829' }
    ],
    creditLabel: 'EXPLODE:',
    creditValue: 'Censura Nunca Mais!!',
    cardDuration: 132,
    videoMaxFrames: 215,
    palette: {
      darkBg: '#1b1128',
      darkBg2: '#311a47',
      lightBg: '#f7eef0',
      lightBg2: '#e8d8df',
      primary: '#e0366c',
      secondary: '#22b2d8',
      gold: '#f4c63a',
      cream: '#f6f0e2',
      muted: '#d2b8cc'
    },
    heroArtSrc: '',
    fallbackSheetSrc: './assets/sprites/mallipe-80s-sheet-1.webp',
    fallbackCell: 15,
    ghostPortraitSrc: './assets/mallipe-closeup.webp',
    videoSrc: './assets/explode/videos/mallipe-explode-cutin.mp4'
  },
  FATIMA: {
    id: 'FATIMA',
    rosterTag: '★ BORA PRA RUA • LUTADOR 07',
    tier: 'NÍVEL S',
    stars: 4,
    nameMain: 'FATIMA',
    nameSub: 'NOT BIBI!!',
    role: 'Voz da Liberdade',
    traits: [
      { icon: 'pin', label: 'Nova York & Mundo', color: '#2b7de9' },
      { icon: 'star', label: 'Burca & Reveal Afegão', color: '#d92434' },
      { icon: 'bolt', label: 'Especial: NÃO NOS CALARÃO', color: '#f0b829' }
    ],
    creditLabel: 'EXPLODE:',
    creditValue: 'My Name is Fatima!!',
    cardDuration: 132,
    videoMaxFrames: 215,
    palette: {
      darkBg: '#111830',
      darkBg2: '#1b2b57',
      lightBg: '#f6f0e2',
      lightBg2: '#e5dcc6',
      primary: '#2b7de9',
      secondary: '#d92434',
      gold: '#f4c63a',
      cream: '#f6f0e2',
      muted: '#b8c4de'
    },
    heroArtSrc: '',
    fallbackSheetSrc: './assets/sprites/fatima-sheet-1.webp?v=0.51.4',
    fallbackCell: 15,
    ghostPortraitSrc: './assets/fatima-closeup.webp',
    videoSrc: './assets/explode/videos/fatima-explode-cutin.mp4'
  },
  MILLIPE: {
    id: 'MILLIPE',
    rosterTag: '★ BORA PRA RUA • LUTADOR 08',
    tier: 'NÍVEL S',
    stars: 4,
    nameMain: 'MILLIPE',
    nameSub: 'AMICI EM CASCAIS',
    role: 'Violão, Tinta & Mary',
    traits: [
      { icon: 'pin', label: 'Cascais • Portugal', color: '#1b8ea8' },
      { icon: 'star', label: 'Tag-In Jogável [Y]', color: '#d62839' },
      { icon: 'bolt', label: 'Especial: AUTOCARAVANA', color: '#f0b829' }
    ],
    creditLabel: 'EXPLODE:',
    creditValue: 'Climão em Cascais!!',
    cardDuration: 132,
    videoMaxFrames: 215,
    palette: {
      darkBg: '#14192b',
      darkBg2: '#1d2d45',
      lightBg: '#f6efe4',
      lightBg2: '#e7dbcc',
      primary: '#d62839',
      secondary: '#1b8ea8',
      gold: '#f4c63a',
      cream: '#f6f0e2',
      muted: '#b8c8d8'
    },
    heroArtSrc: '',
    fallbackSheetSrc: './assets/sprites/milipe-reveal-sheet-1.webp',
    fallbackCell: 15,
    ghostPortraitSrc: './assets/milipe-closeup.webp',
    videoSrc: './assets/explode/videos/millipe-explode-cutin.mp4'
  },
  MILLIPE_ABRACO: {
    id: 'MILLIPE_ABRACO',
    rosterTag: '★ BORA PRA RUA • LUTADOR 08',
    tier: 'NÍVEL S',
    stars: 4,
    nameMain: 'MILLIPE',
    nameSub: 'ABRAÇO BONITÃO',
    role: 'Violão, Tinta & Mary',
    traits: [
      { icon: 'pin', label: 'Cascais • Portugal', color: '#1b8ea8' },
      { icon: 'star', label: 'Tag-In Jogável [Y]', color: '#d62839' },
      { icon: 'bolt', label: 'Especial: AUTOCARAVANA', color: '#f0b829' }
    ],
    creditLabel: 'EXPLODE:',
    creditValue: 'Abraço Bonitão!!',
    cardDuration: 132,
    videoMaxFrames: 215,
    palette: {
      darkBg: '#14192b',
      darkBg2: '#1d2d45',
      lightBg: '#f6efe4',
      lightBg2: '#e7dbcc',
      primary: '#d62839',
      secondary: '#1b8ea8',
      gold: '#f4c63a',
      cream: '#f6f0e2',
      muted: '#b8c8d8'
    },
    heroArtSrc: '',
    fallbackSheetSrc: './assets/sprites/milipe-reveal-sheet-1.webp',
    fallbackCell: 15,
    ghostPortraitSrc: './assets/milipe-closeup.webp',
    videoSrc: './assets/explode/videos/millipe-explode-cutin.mp4'
  }
};

// Cache de imagens e vídeos (carregados uma única vez)
const CARD_IMAGES = {};
const CUTIN_VIDEOS = {};
let preloadedCards = false;

// Pontos pré-calculados para estrelas/partículas da divisória diagonal (Zero-GC!)
const ARC_SPARKS = [
  [0.06, 0.14, 1.0], [0.18, 0.28, 0.7], [0.30, 0.42, 1.15],
  [0.44, 0.56, 0.8], [0.58, 0.68, 1.05], [0.72, 0.79, 0.75],
  [0.84, 0.89, 1.2], [0.94, 0.96, 0.85]
];

const HALFTONE_DOTS = [];
for (let r = 0; r < 14; r++) {
  for (let c = 0; c < 14; c++) {
    HALFTONE_DOTS.push([
      0.46 + c * 0.042 + (r % 2) * 0.021,
      0.03 + r * 0.072,
      1.6 + ((c + r) % 3) * 0.85
    ]);
  }
}

function loadImageOnce(src) {
  if (!src) return null;
  if (CARD_IMAGES[src]) return CARD_IMAGES[src];
  if (typeof Image === 'undefined') {
    const stub = { _ready: false, _failed: false, naturalWidth: 0, naturalHeight: 0, src };
    CARD_IMAGES[src] = stub;
    return stub;
  }
  const img = new Image();
  img._ready = false;
  img._failed = false;
  img.decoding = 'async';
  img.onload = () => { img._ready = true; };
  img.onerror = () => { img._failed = true; };
  img.src = src;
  CARD_IMAGES[src] = img;
  return img;
}

function getVideoOverrideFor() {
  if (typeof location === 'undefined') return '';
  try {
    const params = new URLSearchParams(location.search);
    const custom = params.get('video');
    if (custom) return custom;
  } catch {
    // ignore
  }
  return '';
}

function loadCutinVideo(pid, src) {
  if (!src || typeof document === 'undefined') return null;
  const effectiveSrc = getVideoOverrideFor() || src;
  const existing = CUTIN_VIDEOS[pid];
  if (existing && existing.src === effectiveSrc) return existing;

  const entry = {
    src: effectiveSrc,
    el: null,
    ready: false,
    failed: false,
    playing: false,
    ended: false
  };
  CUTIN_VIDEOS[pid] = entry;
  mountVideoElement(entry);
  return entry;
}

function mountVideoElement(entry) {
  if (entry.el || entry.failed || typeof document === 'undefined') return;
  const v = document.createElement('video');
  v.muted = true;
  v.defaultMuted = true;
  v.playsInline = true;
  v.setAttribute('playsinline', '');
  v.setAttribute('webkit-playsinline', '');
  v.preload = 'auto';
  v.loop = false;
  v.crossOrigin = 'anonymous';
  v.addEventListener('canplay', () => {
    entry.ready = true;
  });
  v.addEventListener('ended', () => {
    entry.ended = true;
    entry.playing = false;
  });
  v.addEventListener('error', () => {
    entry.failed = true;
    entry.ready = false;
  });
  v.src = entry.src;
  v.load();
  entry.el = v;
}

// Aquece sob demanda os assets (imagens + MP4) do lutador ativo sem entupir a rede no boot!
export function warmHeroCardAssets(pid) {
  const cfg = HERO_CARD_CONFIGS[pid];
  if (!cfg) return;
  if (cfg.heroArtSrc) loadImageOnce(cfg.heroArtSrc);
  if (cfg.fallbackSheetSrc) loadImageOnce(cfg.fallbackSheetSrc);
  if (cfg.ghostPortraitSrc) loadImageOnce(cfg.ghostPortraitSrc);
  if (cfg.videoSrc) loadCutinVideo(pid, cfg.videoSrc);
}

export function preloadHeroCardAssets() {
  if (preloadedCards) return;
  preloadedCards = true;
  // Pré-carrega apenas as artes estáticas leves das cartelas; vídeos MP4 carregam sob demanda via warmHeroCardAssets(pid)!
  for (const pid in HERO_CARD_CONFIGS) {
    const cfg = HERO_CARD_CONFIGS[pid];
    if (cfg.heroArtSrc) loadImageOnce(cfg.heroArtSrc);
    if (cfg.ghostPortraitSrc) loadImageOnce(cfg.ghostPortraitSrc);
  }
}

export function hasHeroCard(pid) {
  return Boolean(HERO_CARD_CONFIGS[pid]);
}

export function getHeroCardConfig(pid) {
  return HERO_CARD_CONFIGS[pid] || null;
}

export function hasReadyCutinVideo(pid) {
  const entry = CUTIN_VIDEOS[pid];
  return Boolean(entry && entry.ready && !entry.failed && entry.el && entry.el.readyState >= 2);
}

export function startCutinVideo(pid) {
  const entry = CUTIN_VIDEOS[pid];
  if (!entry || !entry.el || entry.failed || !entry.ready) return false;
  entry.ended = false;
  entry.playing = true;
  try {
    entry.el.currentTime = 0;
    const p = entry.el.play();
    if (p && typeof p.catch === 'function') {
      p.catch(() => {
        entry.playing = false;
        entry.ended = true;
      });
    }
    return true;
  } catch {
    entry.playing = false;
    entry.ended = true;
    return false;
  }
}

export function stopCutinVideo(pid) {
  const entry = CUTIN_VIDEOS[pid];
  if (!entry || !entry.el) return;
  entry.playing = false;
  try {
    entry.el.pause();
    entry.el.currentTime = 0;
  } catch {
    // ignore
  }
}

export function isCutinVideoDone(pid) {
  const entry = CUTIN_VIDEOS[pid];
  if (!entry || !entry.el || entry.failed) return true;
  return Boolean(entry.ended || entry.el.ended);
}

// ---- Auxiliares de Easing & Formas Vetoriais (Zero-GC)
function clamp01(v) {
  return v < 0 ? 0 : (v > 1 ? 1 : v);
}

function easeOutCubic(t) {
  const inv = 1 - clamp01(t);
  return 1 - inv * inv * inv;
}

function easeOutBack(t) {
  const x = clamp01(t);
  const c1 = 1.65;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
}

function drawFourPointStar(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x, y - r);
  ctx.lineTo(x + r * 0.28, y - r * 0.28);
  ctx.lineTo(x + r, y);
  ctx.lineTo(x + r * 0.28, y + r * 0.28);
  ctx.lineTo(x, y + r);
  ctx.lineTo(x - r * 0.28, y + r * 0.28);
  ctx.lineTo(x - r, y);
  ctx.lineTo(x - r * 0.28, y - r * 0.28);
  ctx.closePath();
  ctx.fill();
}

function drawFacetedGem(ctx, cx, cy, w, h, pal, tick) {
  const hw = w * 0.5;
  const hh = h * 0.5;
  const pulse = 0.82 + Math.sin(tick * 0.16) * 0.18;

  ctx.save();
  // Brilho suave atrás do cristal
  ctx.fillStyle = pal.gold;
  ctx.globalAlpha = 0.22 * pulse;
  ctx.beginPath();
  ctx.moveTo(cx, cy - hh * 1.18);
  ctx.lineTo(cx + hw * 1.24, cy);
  ctx.lineTo(cx, cy + hh * 1.18);
  ctx.lineTo(cx - hw * 1.24, cy);
  ctx.closePath();
  ctx.fill();
  ctx.globalAlpha = 1;

  // Faceta superior-esquerda (luz quente)
  ctx.fillStyle = '#ffdf78';
  ctx.beginPath();
  ctx.moveTo(cx, cy - hh);
  ctx.lineTo(cx, cy - hh * 0.08);
  ctx.lineTo(cx - hw, cy);
  ctx.closePath();
  ctx.fill();

  // Faceta superior-direita (dourado vivo)
  ctx.fillStyle = pal.gold;
  ctx.beginPath();
  ctx.moveTo(cx, cy - hh);
  ctx.lineTo(cx + hw, cy);
  ctx.lineTo(cx, cy - hh * 0.08);
  ctx.closePath();
  ctx.fill();

  // Faceta inferior-esquerda (carmesim)
  ctx.fillStyle = pal.primary;
  ctx.beginPath();
  ctx.moveTo(cx - hw, cy);
  ctx.lineTo(cx, cy - hh * 0.08);
  ctx.lineTo(cx, cy + hh);
  ctx.closePath();
  ctx.fill();

  // Faceta inferior-direita (rubi escuro)
  ctx.fillStyle = '#991522';
  ctx.beginPath();
  ctx.moveTo(cx + hw, cy);
  ctx.lineTo(cx, cy + hh);
  ctx.lineTo(cx, cy - hh * 0.08);
  ctx.closePath();
  ctx.fill();

  // Losango interno brilhante
  ctx.fillStyle = '#fff1be';
  ctx.globalAlpha = 0.45 * pulse;
  ctx.beginPath();
  ctx.moveTo(cx, cy - hh * 0.56);
  ctx.lineTo(cx + hw * 0.44, cy - hh * 0.04);
  ctx.lineTo(cx, cy + hh * 0.48);
  ctx.lineTo(cx - hw * 0.44, cy - hh * 0.04);
  ctx.closePath();
  ctx.fill();
  ctx.globalAlpha = 1;

  // Contorno HQ
  ctx.strokeStyle = '#121626';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(cx, cy - hh);
  ctx.lineTo(cx + hw, cy);
  ctx.lineTo(cx, cy + hh);
  ctx.lineTo(cx - hw, cy);
  ctx.closePath();
  ctx.stroke();
  ctx.restore();
}

function drawTraitIcon(ctx, cx, cy, r, kind, bgColor) {
  ctx.save();
  ctx.fillStyle = bgColor;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#f6f0e2';
  ctx.lineWidth = 1.6;
  ctx.stroke();

  ctx.fillStyle = '#f6f0e2';
  if (kind === 'pin') {
    // Ícone de avenida/localização
    ctx.beginPath();
    ctx.arc(cx, cy - r * 0.14, r * 0.36, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(cx - r * 0.30, cy + r * 0.04);
    ctx.lineTo(cx + r * 0.30, cy + r * 0.04);
    ctx.lineTo(cx, cy + r * 0.58);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = bgColor;
    ctx.beginPath();
    ctx.arc(cx, cy - r * 0.14, r * 0.15, 0, Math.PI * 2);
    ctx.fill();
  } else if (kind === 'star') {
    // Estrela 5 pontas
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI * 0.5 + (i * Math.PI) / 5;
      const rad = i % 2 === 0 ? r * 0.58 : r * 0.25;
      const px = cx + Math.cos(a) * rad;
      const py = cy + Math.sin(a) * rad;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
  } else if (kind === 'bolt') {
    // Raio de Especial
    ctx.beginPath();
    ctx.moveTo(cx + r * 0.14, cy - r * 0.58);
    ctx.lineTo(cx - r * 0.36, cy + r * 0.06);
    ctx.lineTo(cx + r * 0.02, cy + r * 0.06);
    ctx.lineTo(cx - r * 0.14, cy + r * 0.58);
    ctx.lineTo(cx + r * 0.36, cy - r * 0.06);
    ctx.lineTo(cx - r * 0.02, cy - r * 0.06);
    ctx.closePath();
    ctx.fill();
  } else {
    // Emblema de classe (escudo/punho estilizado)
    ctx.beginPath();
    ctx.moveTo(cx, cy - r * 0.55);
    ctx.lineTo(cx + r * 0.45, cy - r * 0.18);
    ctx.lineTo(cx + r * 0.32, cy + r * 0.48);
    ctx.lineTo(cx, cy + r * 0.62);
    ctx.lineTo(cx - r * 0.32, cy + r * 0.48);
    ctx.lineTo(cx - r * 0.45, cy - r * 0.18);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

// ---- Desenha a Cartela de Apresentação estilo AFK Journey (60fps, 100% responsivo!)
export function drawHeroPresentationCard(ctx, cw, ch, pid, timer, duration = 102, reduceFlash = false, holdEnd = false) {
  const cfg = HERO_CARD_CONFIGS[pid];
  if (!cfg) return;
  if (!preloadedCards) preloadHeroCardAssets();

  const pal = cfg.palette;
  const dur = Math.max(30, duration || cfg.cardDuration || 102);
  const t = Math.max(0, timer);
  const p = holdEnd ? Math.min(0.65, t / dur) : clamp01(t / dur);

  // Timings escalonados (entrada elástica rápida -> leitura cristalina -> saída whip!)
  const bgSlide = easeOutCubic(t / 10);
  const exitP = holdEnd ? 0 : clamp01((t - (dur - 12)) / 12);
  const heroIn = easeOutBack((t - 3) / 16);
  const titleIn = easeOutCubic((t - 5) / 11);
  const roleIn = easeOutCubic((t - 10) / 10);

  // Coordenadas da divisão diagonal curva (igual ao Grezhul!)
  const splitTopX = cw * (0.55 - (1 - bgSlide) * 0.25);
  const splitBotX = cw * (0.42 - (1 - bgSlide) * 0.25);
  const curveCtrlX = cw * (0.43 - (1 - bgSlide) * 0.20);
  const curveCtrlY = ch * 0.46;

  ctx.save();

  // 1. FUNDO DIREITO CLARO (Papel Comic Creme + Halftone + Raios sutis)
  const rightGrad = ctx.createRadialGradient(cw * 0.76, ch * 0.46, ch * 0.08, cw * 0.72, ch * 0.50, cw * 0.62);
  rightGrad.addColorStop(0, pal.lightBg);
  rightGrad.addColorStop(1, pal.lightBg2);
  ctx.fillStyle = rightGrad;
  ctx.fillRect(0, 0, cw, ch);

  // Raios de velocidade suaves no painel claro atrás do herói
  ctx.save();
  ctx.fillStyle = 'rgba(229, 36, 50, 0.055)';
  const rayCx = cw * 0.74;
  const rayCy = ch * 0.48;
  for (let i = 0; i < 12; i++) {
    const a0 = (i / 12) * Math.PI * 2 + t * 0.0025;
    const a1 = a0 + 0.11;
    ctx.beginPath();
    ctx.moveTo(rayCx, rayCy);
    ctx.lineTo(rayCx + Math.cos(a0) * cw, rayCy + Math.sin(a0) * cw);
    ctx.lineTo(rayCx + Math.cos(a1) * cw, rayCy + Math.sin(a1) * cw);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  // Pontinhos comic halftone na metade direita
  ctx.fillStyle = 'rgba(18, 22, 38, 0.065)';
  for (let i = 0; i < HALFTONE_DOTS.length; i++) {
    const d = HALFTONE_DOTS[i];
    ctx.beginPath();
    ctx.arc(d[0] * cw, d[1] * ch, d[2], 0, Math.PI * 2);
    ctx.fill();
  }

  // 4 losangos decorativos sutis no canto superior direito (assinatura do card AFK Journey!)
  for (let i = 0; i < 4; i++) {
    const sx = cw * 0.84 + i * (cw * 0.032);
    const sy = ch * 0.085;
    const pulse = 0.65 + 0.35 * Math.sin(t * 0.12 + i * 0.9);
    drawFourPointStar(ctx, sx, sy, ch * 0.017 * pulse, i === 0 ? pal.primary : '#485269');
  }

  // 2. PAINEL ESQUERDO ESCURO COM CURVA DINÂMICA + SILHUETA FANTASMA GIGANTE!
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(splitTopX, 0);
  ctx.quadraticCurveTo(curveCtrlX, curveCtrlY, splitBotX, ch);
  ctx.lineTo(0, ch);
  ctx.closePath();
  ctx.clip();

  const leftGrad = ctx.createLinearGradient(0, 0, cw * 0.58, ch);
  leftGrad.addColorStop(0, pal.darkBg);
  leftGrad.addColorStop(0.58, pal.darkBg2);
  leftGrad.addColorStop(1, '#0e1220');
  ctx.fillStyle = leftGrad;
  ctx.fillRect(0, 0, cw, ch);

  // Silhueta fantasma gigante do close-up no fundo escuro (idêntico ao Grezhul!)
  const ghostImg = CARD_IMAGES[cfg.ghostPortraitSrc];
  if (ghostImg && ghostImg._ready && ghostImg.naturalWidth > 0) {
    const gh = ch * 1.18;
    const gw = gh * (ghostImg.naturalWidth / ghostImg.naturalHeight);
    ctx.save();
    ctx.globalAlpha = 0.14 * bgSlide;
    ctx.drawImage(ghostImg, -gw * 0.16, -ch * 0.06, gw, gh);
    ctx.restore();
    // Véu azul-marinho por cima pra manter leitura 100% cristalina do texto
    ctx.fillStyle = 'rgba(18, 22, 38, 0.56)';
    ctx.fillRect(0, 0, cw * 0.62, ch);
  }

  // Faixa de energia curvilínea na base esquerda (como a chama verde na base do Grezhul)
  ctx.fillStyle = pal.secondary;
  ctx.globalAlpha = 0.88;
  ctx.beginPath();
  ctx.moveTo(-10, ch);
  ctx.quadraticCurveTo(cw * 0.16, ch * 0.87 + Math.sin(t * 0.14) * 5, cw * 0.36, ch * 0.94);
  ctx.quadraticCurveTo(cw * 0.44, ch * 0.97, cw * 0.48, ch + 8);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = pal.primary;
  ctx.globalAlpha = 0.85;
  ctx.beginPath();
  ctx.moveTo(-10, ch);
  ctx.quadraticCurveTo(cw * 0.11, ch * 0.92 + Math.cos(t * 0.16) * 4, cw * 0.28, ch * 0.97);
  ctx.lineTo(cw * 0.34, ch + 8);
  ctx.closePath();
  ctx.fill();
  ctx.globalAlpha = 1;
  ctx.restore();

  // 3. FAIA / ARCO DE ENERGIA NA DIVISÓRIA DIAGONAL (Vermelho + Verde + Dourado + Estrelas!)
  ctx.save();
  // Arco principal carmesim
  ctx.strokeStyle = pal.primary;
  ctx.lineWidth = Math.max(8, cw * 0.015);
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(splitTopX + 10, -10);
  ctx.quadraticCurveTo(curveCtrlX + 12, curveCtrlY, splitBotX + 10, ch + 10);
  ctx.stroke();

  // Contraluz esmeralda vibrante (Paleta Palestina/Brasil!)
  ctx.strokeStyle = pal.secondary;
  ctx.lineWidth = Math.max(4, cw * 0.0075);
  ctx.beginPath();
  ctx.moveTo(splitTopX + 20, -10);
  ctx.quadraticCurveTo(curveCtrlX + 22, curveCtrlY, splitBotX + 20, ch + 10);
  ctx.stroke();

  // Traço preto HQ firme separando o painel escuro
  ctx.strokeStyle = '#121626';
  ctx.lineWidth = Math.max(5, cw * 0.009);
  ctx.beginPath();
  ctx.moveTo(splitTopX, -10);
  ctx.quadraticCurveTo(curveCtrlX, curveCtrlY, splitBotX, ch + 10);
  ctx.stroke();

  // Fio fino dourado brilhante
  ctx.strokeStyle = pal.gold;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(splitTopX + 4, -10);
  ctx.quadraticCurveTo(curveCtrlX + 5, curveCtrlY, splitBotX + 4, ch + 10);
  ctx.stroke();

  // Estrelinhas correndo ao longo da curva diagonal
  for (let i = 0; i < ARC_SPARKS.length; i++) {
    const sp = ARC_SPARKS[i];
    const u = (sp[0] + t * 0.008) % 1;
    const inv = 1 - u;
    const bx = inv * inv * splitTopX + 2 * inv * u * curveCtrlX + u * u * splitBotX + 14;
    const by = inv * inv * 0 + 2 * inv * u * curveCtrlY + u * u * ch;
    const sr = Math.max(4, ch * 0.015) * sp[2] * (0.7 + 0.3 * Math.sin(t * 0.22 + i));
    drawFourPointStar(ctx, bx, by, sr, i % 2 === 0 ? pal.gold : pal.cream);
  }
  ctx.restore();

  // 4. ARTE DO HERÓI ESTOURANDO NA METADE DIREITA (sobrepondo a divisória diagonal!)
  const heroArt = CARD_IMAGES[cfg.heroArtSrc];
  const fallbackSheet = CARD_IMAGES[cfg.fallbackSheetSrc];
  const floatY = Math.sin(t * 0.09) * 4.5;
  const heroSlideX = (1 - heroIn) * (cw * 0.34);
  const heroScale = 0.88 + 0.12 * Math.min(1.06, heroIn);

  ctx.save();
  if (heroArt && heroArt._ready && heroArt.naturalWidth > 0) {
    const targetH = ch * 0.96 * heroScale;
    const targetW = targetH * (heroArt.naturalWidth / heroArt.naturalHeight);
    const hx = cw * 0.725 - targetW * 0.5 + heroSlideX;
    const hy = ch * 0.53 - targetH * 0.5 + floatY;

    // Aura/Rim-light atrás da silhueta
    ctx.save();
    ctx.shadowColor = pal.primary;
    ctx.shadowBlur = 18;
    ctx.drawImage(heroArt, hx, hy, targetW, targetH);
    ctx.restore();

    // Desenho principal ultra nítido
    ctx.drawImage(heroArt, hx, hy, targetW, targetH);
  } else if (fallbackSheet && fallbackSheet._ready && fallbackSheet.naturalWidth > 0) {
    // Fallback imediato usando a pose épica fazendo "L" (célula 15 da Folha 1)
    const cellW = fallbackSheet.naturalWidth / 4;
    const cellH = fallbackSheet.naturalHeight / 4;
    const ci = cfg.fallbackCell || 15;
    const targetH = ch * 0.92 * heroScale;
    const targetW = targetH * (cellW / cellH);
    const hx = cw * 0.72 + heroSlideX;
    const hy = ch * 0.53 + floatY;
    ctx.translate(hx, hy);
    ctx.scale(-1, 1); // Olhando para a esquerda/centro, de frente pro texto do card!
    ctx.shadowColor = pal.primary;
    ctx.shadowBlur = 16;
    ctx.drawImage(
      fallbackSheet,
      (ci % 4) * cellW, ((ci / 4) | 0) * cellH, cellW, cellH,
      -targetW * 0.5, -targetH * 0.5, targetW, targetH
    );
  }
  ctx.restore();

  // 5. TIPOGRAFIA E INSÍGNIAS DO PAINEL ESQUERDO (Hierarquia exata do AFK Journey!)
  const leftX = cw * 0.055;
  const textX = cw * 0.118;
  const titleOffsetX = -(1 - titleIn) * 48;

  ctx.save();
  ctx.globalAlpha = clamp01(titleIn * 1.25);

  // Tag discreta "BORA PRA RUA • LUTADOR 0X" no topo esquerdo
  const tagSize = Math.max(9, Math.round(ch * 0.023));
  ctx.font = `900 ${tagSize}px ${FONT_UI}`;
  ctx.fillStyle = pal.gold;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(cfg.rosterTag || '★ BORA PRA RUA', leftX + titleOffsetX * 0.4, ch * 0.078);

  // Cristal lapidado à esquerda do nome (igual ao cristal laranja do Grezhul!)
  const gemX = leftX + cw * 0.024 + titleOffsetX * 0.8;
  const gemY = ch * 0.255;
  drawFacetedGem(ctx, gemX, gemY, cw * 0.044, ch * 0.175, pal, t);

  // Linha NÍVEL S + 4 estrelas
  const tierY = ch * 0.175;
  drawTraitIcon(ctx, textX + 10 + titleOffsetX, tierY, Math.max(9, ch * 0.022), 'star', pal.primary);
  const tierSize = Math.max(13, Math.round(ch * 0.036));
  ctx.font = `italic 900 ${tierSize}px ${FONT_UI}`;
  ctx.fillStyle = pal.gold;
  ctx.fillText(cfg.tier, textX + 26 + titleOffsetX, tierY + 1);

  const tierW = ctx.measureText(cfg.tier).width;
  for (let i = 0; i < (cfg.stars || 4); i++) {
    const starDelay = clamp01((t - (14 + i * 3)) / 8);
    const stX = textX + 38 + tierW + i * (ch * 0.032) + titleOffsetX;
    const sr = Math.max(4.5, ch * 0.014) * starDelay;
    if (sr > 0.5) drawFourPointStar(ctx, stX, tierY, sr, pal.cream);
  }

  // NOME PRINCIPAL ("GOSTOSO")
  const mainNameSize = Math.max(28, Math.round(ch * 0.104));
  ctx.font = `900 ${mainNameSize}px ${FONT_DISPLAY}`;
  const nameY = ch * 0.275;
  const nameGrad = ctx.createLinearGradient(0, nameY - mainNameSize * 0.5, 0, nameY + mainNameSize * 0.5);
  nameGrad.addColorStop(0, '#faf5e6');
  nameGrad.addColorStop(0.55, '#f6e1a8');
  nameGrad.addColorStop(1, '#e8a848');

  ctx.lineJoin = 'round';
  ctx.lineWidth = Math.max(5, mainNameSize * 0.12);
  ctx.strokeStyle = '#0f1321';
  ctx.strokeText(cfg.nameMain, textX + titleOffsetX, nameY, cw * 0.34);
  ctx.fillStyle = nameGrad;
  ctx.fillText(cfg.nameMain, textX + titleOffsetX, nameY, cw * 0.34);

  // SUBTÍTULO ("DA PAULISTA")
  const subNameSize = Math.max(15, Math.round(ch * 0.049));
  ctx.font = `900 ${subNameSize}px ${FONT_DISPLAY}`;
  const subY = ch * 0.358;
  ctx.lineWidth = Math.max(3.5, subNameSize * 0.14);
  ctx.strokeStyle = '#0f1321';
  ctx.strokeText(cfg.nameSub, textX + 2 + titleOffsetX, subY, cw * 0.33);
  ctx.fillStyle = pal.cream;
  ctx.fillText(cfg.nameSub, textX + 2 + titleOffsetX, subY, cw * 0.33);
  ctx.restore();

  // CLASSE + LINHA PONTILHADA + 3 ATRIBUTOS (entrada escalonada!)
  const roleOffsetX = -(1 - roleIn) * 34;
  const roleY = ch * 0.475;
  ctx.save();
  ctx.globalAlpha = clamp01(roleIn * 1.2);
  drawTraitIcon(ctx, leftX + 16 + roleOffsetX, roleY, Math.max(12, ch * 0.032), 'role', pal.primary);
  const roleSize = Math.max(16, Math.round(ch * 0.044));
  ctx.font = `800 ${roleSize}px ${FONT_UI}`;
  ctx.fillStyle = pal.cream;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(cfg.role, leftX + 40 + roleOffsetX, roleY + 1, cw * 0.36);

  // Divisória pontilhada elegante (igual ao Grezhul!)
  const divY = ch * 0.535;
  ctx.fillStyle = 'rgba(246, 240, 226, 0.38)';
  const dotCount = 26;
  const dotSpan = cw * 0.32;
  for (let i = 0; i < dotCount; i++) {
    ctx.fillRect(leftX + 6 + (i / dotCount) * dotSpan + roleOffsetX, divY, 2.5, 2);
  }
  ctx.restore();

  // 3 Linhas de atributos
  const traitSize = Math.max(13, Math.round(ch * 0.033));
  for (let i = 0; i < cfg.traits.length; i++) {
    const tr = cfg.traits[i];
    const trIn = easeOutCubic((t - (13 + i * 3)) / 8);
    const trX = leftX + 14 - (1 - trIn) * 28;
    const trY = ch * (0.60 + i * 0.072);
    ctx.save();
    ctx.globalAlpha = clamp01(trIn * 1.25);
    drawTraitIcon(ctx, trX, trY, Math.max(9, ch * 0.022), tr.icon, tr.color);
    ctx.font = `700 ${traitSize}px ${FONT_UI}`;
    ctx.fillStyle = pal.cream;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(tr.label, trX + Math.max(18, ch * 0.042), trY + 1, cw * 0.34);
    ctx.restore();
  }

  // Assinatura final no rodapé esquerdo (mesma posição de "CV: Darrel J. Delfin"!)
  const credIn = easeOutCubic((t - 20) / 10);
  const credY = ch * 0.855;
  const credSize = Math.max(13, Math.round(ch * 0.034));
  ctx.save();
  ctx.globalAlpha = clamp01(credIn * 1.25);
  ctx.font = `900 ${credSize}px ${FONT_UI}`;
  ctx.fillStyle = pal.gold;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(cfg.creditLabel, leftX + 4 - (1 - credIn) * 20, credY);
  const clw = ctx.measureText(cfg.creditLabel).width;
  ctx.font = `800 ${credSize}px ${FONT_UI}`;
  ctx.fillStyle = pal.cream;
  ctx.fillText(cfg.creditValue, leftX + 12 + clw - (1 - credIn) * 20, credY, cw * 0.25);
  ctx.restore();

  // 6. FLASH DE IMPACTO NA ENTRADA + WIPE DIAGONAL NA SAÍDA
  if (!reduceFlash && t < 8) {
    const fa = (1 - t / 8) * 0.58;
    ctx.fillStyle = `rgba(246, 240, 226, ${fa.toFixed(3)})`;
    ctx.fillRect(0, 0, cw, ch);
  }

  if (exitP > 0.01) {
    // Corte diagonal energético fechando a cartela pro mini-vídeo / EXPLODE!
    const wX = cw * (1.25 - exitP * 1.55);
    ctx.fillStyle = pal.darkBg;
    ctx.beginPath();
    ctx.moveTo(wX + cw * 0.20, 0);
    ctx.lineTo(cw + 40, 0);
    ctx.lineTo(cw + 40, ch);
    ctx.lineTo(wX - cw * 0.14, ch);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = pal.primary;
    ctx.lineWidth = Math.max(8, cw * 0.016);
    ctx.beginPath();
    ctx.moveTo(wX + cw * 0.20, -10);
    ctx.lineTo(wX - cw * 0.14, ch + 10);
    ctx.stroke();

    if (!reduceFlash && exitP > 0.72) {
      const fOut = ((exitP - 0.72) / 0.28) * 0.65;
      ctx.fillStyle = `rgba(246, 240, 226, ${fOut.toFixed(3)})`;
      ctx.fillRect(0, 0, cw, ch);
    }
  }

  ctx.restore();
}

// ---- Desenha o Mini-Vídeo 3s de Cut-In do Google Flow em tela cheia no Canvas!
export function drawCutinVideoFrame(ctx, cw, ch, pid, timer, maxFrames = 210, reduceFlash = false) {
  const cfg = HERO_CARD_CONFIGS[pid];
  const pal = cfg ? cfg.palette : { darkBg: '#121626', primary: '#e52432', secondary: '#1ba350', gold: '#f4c63a' };
  const entry = CUTIN_VIDEOS[pid];

  ctx.save();
  ctx.fillStyle = pal.darkBg;
  ctx.fillRect(0, 0, cw, ch);

  if (entry && entry.el && entry.el.readyState >= 2 && entry.el.videoWidth > 0) {
    const v = entry.el;
    const vw = v.videoWidth;
    const vh = v.videoHeight;
    // Cover proporcional (16:9 no canvas 840x480 sem esticar nem cortar ação central)
    const scale = Math.max(cw / vw, ch / vh);
    const dw = vw * scale;
    const dh = vh * scale;
    ctx.drawImage(v, (cw - dw) * 0.5, (ch - dh) * 0.5, dw, dh);
  }

  // Moldura cinematográfica sutil estilo Ultimate de anime (barras finas + brilho temático)
  const barH = Math.max(10, Math.round(ch * 0.036));
  ctx.fillStyle = pal.darkBg;
  ctx.fillRect(0, 0, cw, barH);
  ctx.fillRect(0, ch - barH, cw, barH);

  ctx.fillStyle = pal.primary;
  ctx.fillRect(0, barH, cw, 2.5);
  ctx.fillStyle = pal.secondary;
  ctx.fillRect(0, ch - barH - 2.5, cw, 2.5);

  // Flash rápido de abertura (0..7f)
  if (!reduceFlash && timer < 7) {
    const fa = (1 - timer / 7) * 0.62;
    ctx.fillStyle = `rgba(246, 240, 226, ${fa.toFixed(3)})`;
    ctx.fillRect(0, 0, cw, ch);
  }

  // Flash de transição no encerramento do vídeo pro impacto no Biro!
  const remaining = maxFrames - timer;
  if (!reduceFlash && remaining <= 6) {
    const fa = clamp01(1 - remaining / 6) * 0.72;
    ctx.fillStyle = `rgba(246, 240, 226, ${fa.toFixed(3)})`;
    ctx.fillRect(0, 0, cw, ch);
  }

  ctx.restore();
}
