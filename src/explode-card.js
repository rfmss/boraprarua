// Cartela de Apresentação 3D Isométrica Extrudada (Bíblia do Logo) + Player de Mini-Vídeo 3s
// Módulo reutilizável para todo o elenco do Bora Pra Rua (Zero-GC no loop 60fps).
// Paleta canônica sem #000000 nem #ffffff absolutos (regra do projeto).

const FONT_DISPLAY = '"Barlow Condensed", "Impact", "Arial Narrow", system-ui, sans-serif';
const FONT_UI = '"Barlow Condensed", "Impact", "Arial Narrow", system-ui, sans-serif';

const CANON_PALETTES = {
  red: { front: '#FD0002', right: '#D70101', bot: '#BE0000' },
  yellow: { front: '#FED501', right: '#F1B600', bot: '#DF9A00' },
  green: { front: '#01B51E', right: '#009A1F', bot: '#007F16' },
  blue: { front: '#0034D0', right: '#002EB2', bot: '#002497' },
  white: { front: '#F6F7F2', right: '#E2E5DE', bot: '#C4C9BF' },
  ink: '#0A142E'
};

const SHARED_CARD_PALETTE = {
  darkBg: '#0A142E',
  darkBg2: '#0E1838',
  lightBg: '#F6F7F2',
  lightBg2: '#E2E5DE',
  primary: '#FD0002',
  secondary: '#01B51E',
  gold: '#FED501',
  cream: '#F6F7F2',
  muted: '#C4C9BF'
};

// Perfis de Cartela + Mini-Vídeo para TODOS os 9 slots/variações do Bora Pra Rua!
export const HERO_CARD_CONFIGS = {
  GOSTOSO_DA_PAULISTA: {
    id: 'GOSTOSO_DA_PAULISTA',
    heroNum: '01',
    heroTone: 'red',
    rosterTag: 'LUTADOR 01',
    tier: 'NÍVEL S',
    stars: 4,
    nameMain: 'GOSTOSO',
    nameSub: 'DA PAULISTA',
    role: 'Muay Thai de Rua',
    traits: [
      { icon: 'pin', label: 'Avenida Paulista', color: '#01B51E' },
      { icon: 'star', label: 'Estrela & Granada', color: '#FD0002' },
      { icon: 'bolt', label: 'Especial: FAZ O L!!', color: '#FED501' }
    ],
    creditLabel: 'EXPLODE:',
    creditValue: 'Palestina Livre!!',
    cardDuration: 132,
    videoMaxFrames: 215,
    palette: { ...SHARED_CARD_PALETTE, primary: '#FD0002', secondary: '#01B51E' },
    heroArtSrc: '',
    fallbackSheetSrc: './assets/sprites/gostoso-sheet-1.webp',
    fallbackCell: 15,
    ghostPortraitSrc: './assets/fazol-closeup.webp',
    videoSrc: './assets/explode/videos/gostoso-explode-cutin.mp4'
  },
  LULY: {
    id: 'LULY',
    heroNum: '02',
    heroTone: 'red',
    rosterTag: 'LUTADOR 02',
    tier: 'NÍVEL S',
    stars: 4,
    nameMain: 'LULY',
    nameSub: 'O COMPANHEIRO',
    role: 'Estadista de Rua',
    traits: [
      { icon: 'pin', label: 'Brasília • A Rampa', color: '#01B51E' },
      { icon: 'star', label: 'Chapéu Panamá & Vovó', color: '#FD0002' },
      { icon: 'bolt', label: 'Especial: LULY 4!!', color: '#FED501' }
    ],
    creditLabel: 'EXPLODE:',
    creditValue: 'No Xadrez!!',
    cardDuration: 132,
    videoMaxFrames: 215,
    palette: { ...SHARED_CARD_PALETTE, primary: '#FD0002', secondary: '#0034D0' },
    heroArtSrc: '',
    fallbackSheetSrc: './assets/sprites/luly-reveal-sheet-1.webp',
    fallbackCell: 15,
    ghostPortraitSrc: './assets/luly-closeup.webp',
    videoSrc: './assets/explode/videos/luly-explode-cutin.mp4'
  },
  JANERAL: {
    id: 'JANERAL',
    heroNum: '03',
    heroTone: 'green',
    rosterTag: 'LUTADOR 03',
    tier: 'NÍVEL S',
    stars: 4,
    nameMain: 'JANERAL',
    nameSub: 'EXÉRCITO DO LULY',
    role: 'Linha de Frente',
    traits: [
      { icon: 'pin', label: 'Redes & Comício', color: '#01B51E' },
      { icon: 'star', label: 'Avalanche de Likes', color: '#FD0002' },
      { icon: 'bolt', label: 'Especial: EXPLODE!!', color: '#FED501' }
    ],
    creditLabel: 'EXPLODE:',
    creditValue: 'Fake News Destruída!!',
    cardDuration: 132,
    videoMaxFrames: 215,
    palette: { ...SHARED_CARD_PALETTE, primary: '#01B51E', secondary: '#FD0002' },
    heroArtSrc: '',
    fallbackSheetSrc: './assets/sprites/janeral-farda-sheet-1.webp',
    fallbackCell: 15,
    ghostPortraitSrc: './assets/janeral-closeup.webp',
    videoSrc: './assets/explode/videos/janeral-explode-cutin.mp4'
  },
  NAMASTREZE: {
    id: 'NAMASTREZE',
    heroNum: '04',
    heroTone: 'blue',
    rosterTag: 'LUTADOR 04',
    tier: 'NÍVEL S',
    stars: 4,
    nameMain: 'NAMASTREZE',
    nameSub: 'MONGE DO SIGILO',
    role: 'Místico & Stand Azul',
    traits: [
      { icon: 'pin', label: 'Plano Astral • BR', color: '#01B51E' },
      { icon: 'star', label: 'Incensos & Teleporte', color: '#FD0002' },
      { icon: 'bolt', label: 'Especial: ABRE O SIGILO', color: '#FED501' }
    ],
    creditLabel: 'EXPLODE:',
    creditValue: 'Lulystê!!',
    cardDuration: 132,
    videoMaxFrames: 215,
    palette: { ...SHARED_CARD_PALETTE, primary: '#0034D0', secondary: '#FD0002' },
    heroArtSrc: '',
    fallbackSheetSrc: './assets/sprites/namastreze-sheet-1.webp',
    fallbackCell: 15,
    ghostPortraitSrc: './assets/namastreze-closeup.webp',
    videoSrc: './assets/explode/videos/namastreze-explode-cutin.mp4'
  },
  PYX_KARAMELO: {
    id: 'PYX_KARAMELO',
    heroNum: '05',
    heroTone: 'green',
    rosterTag: 'LUTADOR 05',
    tier: 'NÍVEL S',
    stars: 4,
    nameMain: 'PYX &',
    nameSub: 'KARAMELO',
    role: 'Dupla Canina BR',
    traits: [
      { icon: 'pin', label: 'Rua Brasileira', color: '#01B51E' },
      { icon: 'star', label: 'Águia & Mega Dog', color: '#0034D0' },
      { icon: 'bolt', label: 'Especial: MEGA RAJADÃO', color: '#FED501' }
    ],
    creditLabel: 'EXPLODE:',
    creditValue: 'PIX na Conta!!',
    cardDuration: 132,
    videoMaxFrames: 215,
    palette: { ...SHARED_CARD_PALETTE, primary: '#01B51E', secondary: '#0034D0' },
    heroArtSrc: '',
    fallbackSheetSrc: './assets/sprites/pyx-karamelo-sheet-1.webp',
    fallbackCell: 15,
    ghostPortraitSrc: './assets/pyx-karamelo-closeup.webp',
    videoSrc: './assets/explode/videos/pyx-explode-cutin.mp4'
  },
  MALLIPE: {
    id: 'MALLIPE',
    heroNum: '06',
    heroTone: 'red',
    rosterTag: 'LUTADOR 06',
    tier: 'NÍVEL S',
    stars: 4,
    nameMain: 'MALLIPE',
    nameSub: 'PISTA ANOS 80',
    role: 'Dupla Patins Neon',
    traits: [
      { icon: 'pin', label: 'Pista Retrô 80s', color: '#01B51E' },
      { icon: 'star', label: 'Bola Espelhada', color: '#0034D0' },
      { icon: 'bolt', label: 'Especial: BEIJO NEON!!', color: '#FED501' }
    ],
    creditLabel: 'EXPLODE:',
    creditValue: 'Censura Nunca Mais!!',
    cardDuration: 132,
    videoMaxFrames: 215,
    palette: { ...SHARED_CARD_PALETTE, primary: '#FD0002', secondary: '#0034D0' },
    heroArtSrc: '',
    fallbackSheetSrc: './assets/sprites/mallipe-80s-sheet-1.webp',
    fallbackCell: 15,
    ghostPortraitSrc: './assets/mallipe-closeup.webp',
    videoSrc: './assets/explode/videos/mallipe-explode-cutin.mp4'
  },
  FATIMA: {
    id: 'FATIMA',
    heroNum: '07',
    heroTone: 'blue',
    rosterTag: 'LUTADOR 07',
    tier: 'NÍVEL S',
    stars: 4,
    nameMain: 'FATIMA',
    nameSub: 'NOT BIBI!!',
    role: 'Voz da Liberdade',
    traits: [
      { icon: 'pin', label: 'Nova York & Mundo', color: '#01B51E' },
      { icon: 'star', label: 'Burca & Reveal Afegão', color: '#FD0002' },
      { icon: 'bolt', label: 'Especial: NÃO NOS CALARÃO', color: '#FED501' }
    ],
    creditLabel: 'EXPLODE:',
    creditValue: 'My Name is Fatima!!',
    cardDuration: 132,
    videoMaxFrames: 215,
    palette: { ...SHARED_CARD_PALETTE, primary: '#0034D0', secondary: '#FD0002' },
    heroArtSrc: '',
    fallbackSheetSrc: './assets/sprites/fatima-sheet-1.webp?v=0.51.4',
    fallbackCell: 15,
    ghostPortraitSrc: './assets/fatima-closeup.webp',
    videoSrc: './assets/explode/videos/fatima-explode-cutin.mp4'
  },
  MILLIPE: {
    id: 'MILLIPE',
    heroNum: '08',
    heroTone: 'red',
    rosterTag: 'LUTADOR 08',
    tier: 'NÍVEL S',
    stars: 4,
    nameMain: 'MILLIPE',
    nameSub: 'AMICI EM CASCAIS',
    role: 'Violão, Tinta & Mary',
    traits: [
      { icon: 'pin', label: 'Cascais • Portugal', color: '#01B51E' },
      { icon: 'star', label: 'Tag-In Jogável [Y]', color: '#FD0002' },
      { icon: 'bolt', label: 'Especial: AUTOCARAVANA', color: '#FED501' }
    ],
    creditLabel: 'EXPLODE:',
    creditValue: 'Climão em Cascais!!',
    cardDuration: 132,
    videoMaxFrames: 215,
    palette: { ...SHARED_CARD_PALETTE, primary: '#FD0002', secondary: '#01B51E' },
    heroArtSrc: '',
    fallbackSheetSrc: './assets/sprites/milipe-reveal-sheet-1.webp',
    fallbackCell: 15,
    ghostPortraitSrc: './assets/milipe-closeup.webp',
    videoSrc: './assets/explode/videos/millipe-explode-cutin.mp4'
  },
  MILLIPE_ABRACO: {
    id: 'MILLIPE_ABRACO',
    heroNum: '08',
    heroTone: 'green',
    rosterTag: 'LUTADOR 08',
    tier: 'NÍVEL S',
    stars: 4,
    nameMain: 'MILLIPE',
    nameSub: 'ABRAÇO BONITÃO',
    role: 'Violão, Tinta & Mary',
    traits: [
      { icon: 'pin', label: 'Cascais • Portugal', color: '#01B51E' },
      { icon: 'star', label: 'Tag-In Jogável [Y]', color: '#FD0002' },
      { icon: 'bolt', label: 'Especial: AUTOCARAVANA', color: '#FED501' }
    ],
    creditLabel: 'EXPLODE:',
    creditValue: 'Abraço Bonitão!!',
    cardDuration: 132,
    videoMaxFrames: 215,
    palette: { ...SHARED_CARD_PALETTE, primary: '#01B51E', secondary: '#FD0002' },
    heroArtSrc: '',
    fallbackSheetSrc: './assets/sprites/milipe-reveal-sheet-1.webp',
    fallbackCell: 15,
    ghostPortraitSrc: './assets/milipe-closeup.webp',
    videoSrc: './assets/explode/videos/millipe-explode-cutin.mp4'
  },
  SINGULARIDADE: {
    id: 'SINGULARIDADE',
    heroNum: '09',
    heroTone: 'blue',
    rosterTag: 'SECRETO ??',
    tier: 'NÍVEL Ω',
    stars: 5,
    nameMain: 'SINGULARIDADE',
    nameSub: 'ALÉM DO PLANO 2D',
    role: 'Entidade Cósmica 3D',
    traits: [
      { icon: 'pin', label: 'Horizonte de Eventos', color: '#22e6ff' },
      { icon: 'star', label: 'Buraco Negro & Backflip 3D', color: '#9d4edd' },
      { icon: 'bolt', label: 'Especial: COLAPSO DIMENSIONAL', color: '#FED501' }
    ],
    creditLabel: 'EXPLODE:',
    creditValue: 'Dimensão Quebrada!!',
    cardDuration: 132,
    videoMaxFrames: 215,
    palette: { ...SHARED_CARD_PALETTE, primary: '#9d4edd', secondary: '#22e6ff' },
    heroArtSrc: '',
    fallbackSheetSrc: './assets/sprites/singularidade-sheet-4.webp?v=0.58.16',
    fallbackCell: 15,
    ghostPortraitSrc: './assets/singularidade-closeup.webp?v=0.58.16',
    videoSrc: './assets/explode/videos/singularidade-explode-cutin.mp4'
  }
};

// Cache de imagens e vídeos (carregados uma única vez; MP4 via fetch -> Blob URL para 100% Mobile/iOS/Android/Offline!)
const CARD_IMAGES = {};
const VIDEO_BLOBS = {};
let preloadedCards = false;

const activeCutin = {
  pid: '',
  src: '',
  el: null,
  layer: null,
  wired: false,
  playing: false,
  ended: false,
  failed: false,
  hasFrame: false,
  playToken: 0
};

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

function resolveCutinVideoSrc(pid) {
  const cfg = HERO_CARD_CONFIGS[pid];
  if (!cfg || !cfg.videoSrc) return '';
  return getVideoOverrideFor() || cfg.videoSrc;
}

function getCutinDom() {
  if (typeof document === 'undefined') return { el: null, layer: null };
  if (!activeCutin.el) {
    activeCutin.layer = document.getElementById('explode-cutin-layer');
    activeCutin.el = document.getElementById('explode-cutin-video');
    if (!activeCutin.el) {
      const v = document.createElement('video');
      v.id = 'explode-cutin-video';
      v.className = 'explode-cutin-video';
      v.style.cssText = 'position:fixed;left:0;top:0;width:2px;height:2px;opacity:0.001;pointer-events:none;z-index:-1;';
      if (document.body) document.body.appendChild(v);
      activeCutin.el = v;
    }
  }
  const v = activeCutin.el;
  if (v && !activeCutin.wired) {
    activeCutin.wired = true;
    v.muted = true;
    v.defaultMuted = true;
    v.setAttribute('muted', '');
    v.playsInline = true;
    v.setAttribute('playsinline', '');
    v.setAttribute('webkit-playsinline', '');
    v.preload = 'auto';
    v.loop = false;
    v.disablePictureInPicture = true;
    v.disableRemotePlayback = true;
    const revealFrame = () => {
      if (!activeCutin.playing) return;
      activeCutin.hasFrame = true;
      v.style.opacity = '1';
    };
    v.addEventListener('loadeddata', revealFrame);
    v.addEventListener('playing', revealFrame);
    v.addEventListener('timeupdate', () => {
      if (activeCutin.playing && v.currentTime > 0) revealFrame();
    });
    v.addEventListener('ended', () => {
      if (!activeCutin.playing) return;
      activeCutin.ended = true;
      activeCutin.playing = false;
      if (activeCutin.layer) activeCutin.layer.classList.remove('is-active');
    });
    v.addEventListener('error', () => {
      if (!activeCutin.playing) return;
      activeCutin.failed = true;
      activeCutin.ended = true;
      activeCutin.playing = false;
      if (activeCutin.layer) activeCutin.layer.classList.remove('is-active');
    });
  }
  return { el: activeCutin.el, layer: activeCutin.layer };
}

function warmCutinBlob(src) {
  if (!src) return null;
  if (VIDEO_BLOBS[src]) return VIDEO_BLOBS[src];
  const entry = {
    src,
    url: '',
    ready: false,
    fetching: true,
    failed: false
  };
  VIDEO_BLOBS[src] = entry;
  if (typeof fetch !== 'function' || typeof URL === 'undefined' || typeof URL.createObjectURL !== 'function') {
    entry.url = src;
    entry.ready = true;
    entry.fetching = false;
    return entry;
  }
  fetch(src)
    .then((resp) => {
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      return resp.blob();
    })
    .then((rawBlob) => {
      const mp4Blob = rawBlob.type === 'video/mp4' ? rawBlob : new Blob([rawBlob], { type: 'video/mp4' });
      entry.url = URL.createObjectURL(mp4Blob);
      entry.ready = true;
      entry.fetching = false;
    })
    .catch(() => {
      // Fallback direto para a URL original (ex.: ambiente sem fetch ou protocolo local)
      entry.url = src;
      entry.ready = true;
      entry.fetching = false;
    });
  return entry;
}

// Aquece sob demanda os assets (imagens + MP4 em Blob RAM) do lutador ativo sem entupir a rede no boot!
export function warmHeroCardAssets(pid) {
  const cfg = HERO_CARD_CONFIGS[pid];
  if (!cfg) return;
  if (cfg.heroArtSrc) loadImageOnce(cfg.heroArtSrc);
  if (cfg.fallbackSheetSrc) loadImageOnce(cfg.fallbackSheetSrc);
  if (cfg.ghostPortraitSrc) loadImageOnce(cfg.ghostPortraitSrc);
  const src = resolveCutinVideoSrc(pid);
  if (src) {
    warmCutinBlob(src);
    getCutinDom();
  }
}

export function preloadHeroCardAssets() {
  if (preloadedCards) return;
  preloadedCards = true;
  for (const pid in HERO_CARD_CONFIGS) {
    const cfg = HERO_CARD_CONFIGS[pid];
    if (cfg.heroArtSrc) loadImageOnce(cfg.heroArtSrc);
    if (cfg.fallbackSheetSrc) loadImageOnce(cfg.fallbackSheetSrc);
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
  const src = resolveCutinVideoSrc(pid);
  if (!src) return false;
  const blobEntry = VIDEO_BLOBS[src];
  return Boolean(blobEntry && blobEntry.ready && blobEntry.url);
}

export function startCutinVideo(pid) {
  const src = resolveCutinVideoSrc(pid);
  if (!src) return false;
  const blobEntry = warmCutinBlob(src);
  const { el: v, layer } = getCutinDom();
  if (!v) return false;

  const srcToUse = (blobEntry && blobEntry.url) ? blobEntry.url : src;
  const token = ++activeCutin.playToken;
  activeCutin.pid = pid;
  activeCutin.src = srcToUse;
  activeCutin.ended = false;
  activeCutin.failed = false;
  activeCutin.playing = true;
  activeCutin.hasFrame = false;

  try {
    v.muted = true;
    v.defaultMuted = true;
    v.setAttribute('muted', '');
    v.playsInline = true;
    v.setAttribute('playsinline', '');
    v.setAttribute('webkit-playsinline', '');
    v.style.opacity = '0';

    if (v.getAttribute('data-bpr-src') !== srcToUse) {
      v.setAttribute('data-bpr-src', srcToUse);
      v.src = srcToUse;
      v.load();
    } else {
      try { v.currentTime = 0; } catch {}
    }

    if (layer) layer.classList.add('is-active');

    const p = v.play();
    if (p && typeof p.then === 'function') {
      p.then(() => {
        if (activeCutin.playToken !== token || !activeCutin.playing) return;
        if (v.readyState >= 2) {
          activeCutin.hasFrame = true;
          v.style.opacity = '1';
        }
      }).catch(() => {
        if (activeCutin.playToken !== token) return;
        activeCutin.failed = true;
        activeCutin.playing = false;
        activeCutin.ended = true;
        if (layer) layer.classList.remove('is-active');
      });
    } else if (v.readyState >= 2) {
      activeCutin.hasFrame = true;
      v.style.opacity = '1';
    }
    return true;
  } catch {
    activeCutin.failed = true;
    activeCutin.playing = false;
    activeCutin.ended = true;
    if (layer) layer.classList.remove('is-active');
    return false;
  }
}

export function stopCutinVideo() {
  activeCutin.playToken++;
  activeCutin.playing = false;
  activeCutin.ended = true;
  activeCutin.hasFrame = false;
  if (activeCutin.layer) activeCutin.layer.classList.remove('is-active');
  const v = activeCutin.el;
  if (!v) return;
  try {
    v.pause();
    v.style.opacity = '0';
    if (v.readyState >= 1) v.currentTime = 0;
  } catch {
    // ignore
  }
}

export function isCutinVideoDone(pid) {
  if (activeCutin.pid && pid && activeCutin.pid !== pid) return true;
  if (activeCutin.failed || activeCutin.ended) return true;
  const v = activeCutin.el;
  if (!v) return true;
  return Boolean(v.ended || (v.duration > 0.3 && v.currentTime >= v.duration - 0.04));
}

export function isCutinVideoShowingFrame() {
  const v = activeCutin.el;
  return Boolean(activeCutin.hasFrame || (v && v.readyState >= 2 && v.currentTime > 0));
}

// ---- Auxiliares de Easing & Blocos 3D Extrudados (Zero-GC)
function clamp01(v) {
  return v < 0 ? 0 : (v > 1 ? 1 : v);
}

function easeOutCubic(t) {
  const inv = 1 - clamp01(t);
  return 1 - inv * inv * inv;
}

function drawBpr3D(ctx, x, y, w, h, dx, dy, frontCol, rightCol, botCol, slope) {
  const tlx = x;
  const tly = y;
  const trx = x + w;
  const try_ = y + w * slope;
  const brx = trx;
  const bry = try_ + h;
  const blx = x;
  const bly = y + h;

  ctx.fillStyle = botCol;
  ctx.beginPath();
  ctx.moveTo(blx, bly);
  ctx.lineTo(brx, bry);
  ctx.lineTo(brx + dx, bry + dy);
  ctx.lineTo(blx + dx, bly + dy);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = rightCol;
  ctx.beginPath();
  ctx.moveTo(trx, try_);
  ctx.lineTo(trx + dx, try_ + dy);
  ctx.lineTo(brx + dx, bry + dy);
  ctx.lineTo(brx, bry);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = frontCol;
  ctx.beginPath();
  ctx.moveTo(tlx, tly);
  ctx.lineTo(trx, try_);
  ctx.lineTo(brx, bry);
  ctx.lineTo(blx, bly);
  ctx.closePath();
  ctx.fill();
}

// ---- Showcase Isométrico 3D Extrudado (60fps, Zero-GC, zero contornos!)
export function drawHeroPresentationCard(ctx, cw, ch, pid, timer, duration = 102, reduceFlash = false, holdEnd = false) {
  const cfg = HERO_CARD_CONFIGS[pid];
  if (!cfg) return;
  if (!preloadedCards) preloadHeroCardAssets();

  const dur = Math.max(30, duration || cfg.cardDuration || 102);
  const t = Math.max(0, timer);
  const exitP = holdEnd ? 0 : clamp01((t - (dur - 12)) / 12);

  const kickerIn = easeOutCubic(t / 10);
  const nameIn = easeOutCubic((t - 2) / 11);
  const movesIn = easeOutCubic((t - 5) / 12);
  const stageIn = easeOutCubic((t - 1) / 12);
  const heroIn = easeOutCubic((t - 4) / 13);

  const slope = -0.055;
  const colX = cw * 0.05;
  const colW = cw * 0.44;

  const grn = CANON_PALETTES.green;
  const yel = CANON_PALETTES.yellow;
  const blu = CANON_PALETTES.blue;
  const red = CANON_PALETTES.red;
  const heroPal = CANON_PALETTES[cfg.heroTone] || red;
  const offWhite = CANON_PALETTES.white.front;

  ctx.save();

  // 1. FUNDO SÓLIDO CHAPADO #0A142E (zero gradiente, zero halftone, zero ruído!)
  ctx.fillStyle = CANON_PALETTES.ink;
  ctx.fillRect(0, 0, cw, ch);

  // 2. PALCO DIREITO: BLOCO ISOMÉTRICO AMARELO 3D EXTRUDADO (x = 52%..95%)
  const stageSlideX = (1 - stageIn) * (cw * 0.30);
  const stageX = cw * 0.525 + stageSlideX;
  const stageW = cw * 0.415;
  const stageH = ch * 0.68;
  const stageY = ch * 0.195;

  ctx.save();
  ctx.globalAlpha = clamp01(stageIn * 1.4);
  drawBpr3D(ctx, stageX, stageY, stageW, stageH, 10, 9, yel.front, yel.right, yel.bot, slope);

  // Sombra plana de aterramento no piso do bloco amarelo (zero shadowBlur!)
  const stageFloorX = stageX + stageW * 0.50;
  const stageFloorY = stageY + stageW * 0.50 * slope + stageH * 0.87;
  ctx.fillStyle = 'rgba(10, 20, 46, 0.20)';
  ctx.beginPath();
  ctx.ellipse(stageFloorX, stageFloorY, stageW * 0.28, ch * 0.030, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // 3. PERSONAGEM ENQUADRADO NO PALCO DIREITO (shadowBlur = 0, aterrado sobre o bloco amarelo!)
  const heroArt = CARD_IMAGES[cfg.heroArtSrc];
  const fallbackSheet = CARD_IMAGES[cfg.fallbackSheetSrc];
  const floatY = Math.sin(t * 0.08) * 3.0;
  const heroSlideX = (1 - heroIn) * (cw * 0.26);
  const heroScale = 0.94 + 0.06 * heroIn;
  const anchorX = cw * 0.735 + heroSlideX;
  const anchorBottomY = stageY + stageW * 0.50 * slope + stageH * 0.88 + floatY;

  ctx.save();
  ctx.globalAlpha = clamp01(heroIn * 1.35);
  ctx.shadowBlur = 0;
  if (heroArt && heroArt._ready && heroArt.naturalWidth > 0) {
    const targetH = ch * 0.82 * heroScale;
    const targetW = targetH * (heroArt.naturalWidth / heroArt.naturalHeight);
    const maxStageW = cw * 0.44;
    const fitScale = targetW > maxStageW ? (maxStageW / targetW) : 1;
    const dw = targetW * fitScale;
    const dh = targetH * fitScale;
    ctx.drawImage(heroArt, anchorX - dw * 0.5, anchorBottomY - dh + ch * 0.03, dw, dh);
  } else if (fallbackSheet && fallbackSheet._ready && fallbackSheet.naturalWidth > 0) {
    const cellW = fallbackSheet.naturalWidth / 4;
    const cellH = fallbackSheet.naturalHeight / 4;
    const ci = cfg.fallbackCell || 15;
    const targetH = ch * 0.80 * heroScale;
    const targetW = targetH * (cellW / cellH);
    const maxStageW = cw * 0.44;
    const fitScale = targetW > maxStageW ? (maxStageW / targetW) : 1;
    const dw = targetW * fitScale;
    const dh = targetH * fitScale;
    ctx.translate(anchorX, anchorBottomY - dh * 0.5 + ch * 0.02);
    ctx.scale(-1, 1);
    ctx.drawImage(
      fallbackSheet,
      (ci % 4) * cellW, ((ci / 4) | 0) * cellH, cellW, cellH,
      -dw * 0.5, -dh * 0.5, dw, dh
    );
  }
  ctx.restore();

  // 4. COLUNA ESQUERDA (x = 5%..49%): 3 BLOCOS 3D EMPILHADOS SEM CONTORNO!
  // Bloco 1 — Kicker Verde ("LUTADOR XX • ROLE")
  const kSlideX = -(1 - kickerIn) * (cw * 0.28);
  const kX = colX + kSlideX;
  const kY = ch * 0.135;
  const kW = colW * 0.90;
  const kH = Math.max(30, Math.round(ch * 0.088));
  ctx.save();
  ctx.globalAlpha = clamp01(kickerIn * 1.4);
  drawBpr3D(ctx, kX, kY, kW, kH, 6, 5, grn.front, grn.right, grn.bot, slope);
  ctx.translate(kX, kY);
  ctx.transform(1, slope, 0, 1, 0, 0);
  const kickerLabel = `LUTADOR ${cfg.heroNum || '01'} • ${String(cfg.role || '').toUpperCase()}`;
  const kFontSz = Math.max(13, Math.round(kH * 0.50));
  ctx.font = `900 ${kFontSz}px ${FONT_UI}`;
  ctx.fillStyle = offWhite;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(kickerLabel, 14, kH * 0.53, kW - 26);
  ctx.restore();

  // Bloco 2 — Placa do Lutador (Cor Canônica do Herói)
  const nSlideX = -(1 - nameIn) * (cw * 0.32);
  const nX = colX + nSlideX;
  const nY = kY + kH + ch * 0.032;
  const nW = colW;
  const nH = Math.max(88, Math.round(ch * 0.245));
  ctx.save();
  ctx.globalAlpha = clamp01(nameIn * 1.4);
  drawBpr3D(ctx, nX, nY, nW, nH, 9, 8, heroPal.front, heroPal.right, heroPal.bot, slope);
  ctx.translate(nX, nY);
  ctx.transform(1, slope, 0, 1, 0, 0);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  const mainSz = Math.max(30, Math.round(nH * 0.48));
  ctx.font = `900 ${mainSz}px ${FONT_DISPLAY}`;
  ctx.fillStyle = offWhite;
  ctx.fillText(String(cfg.nameMain || '').toUpperCase(), 16, nH * 0.36, nW - 30);

  const subSz = Math.max(16, Math.round(nH * 0.24));
  ctx.font = `900 ${subSz}px ${FONT_DISPLAY}`;
  ctx.fillStyle = yel.front;
  ctx.fillText(String(cfg.nameSub || '').toUpperCase(), 16, nH * 0.74, nW - 30);
  ctx.restore();

  // Bloco 3 — Identidade & Golpes (Azul 3D #0034D0 / #002EB2 / #002497)
  const mSlideX = -(1 - movesIn) * (cw * 0.34);
  const mX = colX + mSlideX;
  const mY = nY + nH + ch * 0.036;
  const mW = colW * 0.96;
  const mH = Math.max(120, Math.round(ch * 0.345));
  ctx.save();
  ctx.globalAlpha = clamp01(movesIn * 1.4);
  drawBpr3D(ctx, mX, mY, mW, mH, 8, 7, blu.front, blu.right, blu.bot, slope);
  ctx.translate(mX, mY);
  ctx.transform(1, slope, 0, 1, 0, 0);

  const rowFontSz = Math.max(14, Math.round(mH * 0.148));
  const pipSize = 6;
  const textX = 30;
  const maxRowW = mW - 44;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';

  const row0Text = String((cfg.traits && cfg.traits[0] && cfg.traits[0].label) || cfg.role || '').toUpperCase();
  const row1Text = String((cfg.traits && cfg.traits[2] && cfg.traits[2].label) || (cfg.traits && cfg.traits[1] && cfg.traits[1].label) || '').toUpperCase();
  const row2Text = `${String(cfg.creditLabel || 'EXPLODE:').toUpperCase()} ${String(cfg.creditValue || '').toUpperCase()}`;

  // Linha 1: Origem / Cenário
  const r0Y = mH * 0.23;
  ctx.fillStyle = grn.front;
  ctx.fillRect(16, r0Y - pipSize * 0.5, pipSize, pipSize);
  ctx.font = `900 ${rowFontSz}px ${FONT_UI}`;
  ctx.fillStyle = offWhite;
  ctx.fillText(row0Text, textX, r0Y + 1, maxRowW);

  // Linha 2: Especial
  const r1Y = mH * 0.50;
  ctx.fillStyle = red.front;
  ctx.fillRect(16, r1Y - pipSize * 0.5, pipSize, pipSize);
  ctx.font = `900 ${rowFontSz}px ${FONT_UI}`;
  ctx.fillStyle = offWhite;
  ctx.fillText(row1Text, textX, r1Y + 1, maxRowW);

  // Linha 3: EXPLODE destacado em Amarelo Canônico (#FED501)
  const r2Y = mH * 0.77;
  ctx.fillStyle = yel.front;
  ctx.fillRect(16, r2Y - pipSize * 0.5, pipSize, pipSize);
  ctx.font = `900 ${rowFontSz}px ${FONT_UI}`;
  ctx.fillStyle = yel.front;
  ctx.fillText(row2Text, textX, r2Y + 1, maxRowW);
  ctx.restore();

  // 5. FLASH SUAVE NA ENTRADA + WIPE DIAGONAL 3D SEM CONTORNO NA SAÍDA
  if (!reduceFlash && t < 7) {
    const fa = (1 - t / 7) * 0.42;
    ctx.fillStyle = `rgba(246, 247, 242, ${fa.toFixed(3)})`;
    ctx.fillRect(0, 0, cw, ch);
  }

  if (exitP > 0.01) {
    const wX = cw * (1.25 - exitP * 1.55);
    // Faixa vermelha 3D de corte diagonal (polígono sólido, zero stroke!)
    ctx.fillStyle = red.front;
    ctx.beginPath();
    ctx.moveTo(wX + cw * 0.16, 0);
    ctx.lineTo(wX + cw * 0.22, 0);
    ctx.lineTo(wX - cw * 0.12, ch);
    ctx.lineTo(wX - cw * 0.18, ch);
    ctx.closePath();
    ctx.fill();

    // Fechamento azul-marinho #0A142E
    ctx.fillStyle = CANON_PALETTES.ink;
    ctx.beginPath();
    ctx.moveTo(wX + cw * 0.20, 0);
    ctx.lineTo(cw + 40, 0);
    ctx.lineTo(cw + 40, ch);
    ctx.lineTo(wX - cw * 0.14, ch);
    ctx.closePath();
    ctx.fill();

    if (!reduceFlash && exitP > 0.72) {
      const fOut = ((exitP - 0.72) / 0.28) * 0.55;
      ctx.fillStyle = `rgba(246, 247, 242, ${fOut.toFixed(3)})`;
      ctx.fillRect(0, 0, cw, ch);
    }
  }

  ctx.restore();
}

// ---- Desenha o Mini-Vídeo 3s de Cut-In limpo em tela cheia no Canvas (zero barras/linhas!)
export function drawCutinVideoFrame(ctx, cw, ch, pid, timer, maxFrames = 210, reduceFlash = false) {
  const v = activeCutin.el;

  ctx.save();
  ctx.fillStyle = CANON_PALETTES.ink;
  ctx.fillRect(0, 0, cw, ch);

  if (v && v.readyState >= 2 && v.videoWidth > 0) {
    const vw = v.videoWidth;
    const vh = v.videoHeight;
    const scale = Math.max(cw / vw, ch / vh);
    const dw = vw * scale;
    const dh = vh * scale;
    ctx.drawImage(v, (cw - dw) * 0.5, (ch - dh) * 0.5, dw, dh);
  }

  if (!reduceFlash && timer < 7) {
    const fa = (1 - timer / 7) * 0.56;
    ctx.fillStyle = `rgba(246, 247, 242, ${fa.toFixed(3)})`;
    ctx.fillRect(0, 0, cw, ch);
  }

  const remaining = maxFrames - timer;
  if (!reduceFlash && remaining <= 6) {
    const fa = clamp01(1 - remaining / 6) * 0.68;
    ctx.fillStyle = `rgba(246, 247, 242, ${fa.toFixed(3)})`;
    ctx.fillRect(0, 0, cw, ch);
  }

  ctx.restore();
}
