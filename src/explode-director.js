// EXPLODE cinematográfico — ExplodeDirector (v0.49.0)
// Motor das 7 novas folhas 4×4 (16 frames, 1280×1280 WebP) em assets/explode/,
// com câmera, hitstop, SFX sincronizado, POV vazado na burca da Fátima e letreiros na Bíblia 3D chapada.
// Zero alocação por frame: paletas, estrelas e prédios pré-calculados.
import { EXPLODE_TIMELINES } from './explode-data.js';

const CELL = 320;
const SHEET_FILES = {
  impacto: './assets/explode/fx-impacto.webp',
  luly: './assets/explode/luly-explode-jaula.webp',
  janeral: './assets/explode/janeral-explode-muro.webp',
  gostoso: './assets/explode/gostoso-explode-bandeira.webp',
  fatima: './assets/explode/fatima-explode-burca.webp',
  dogs: './assets/explode/dogs-explode-pix.webp',
  mallipe: './assets/explode/mallipe-explode-cama.webp',
  namastreze: './assets/explode/namastreze-explode-cinzas.webp'
};

const ASSETS = {};
let preloaded = false;

function load(src) {
  if (typeof Image === 'undefined') return { _ready: false, naturalWidth: 0, naturalHeight: 0, src };
  const img = new Image();
  img._ready = false;
  img.decoding = 'async';
  img.onload = () => { img._ready = true; };
  img.src = src;
  return img;
}

export function preloadExplodeAssets() {
  if (preloaded) return;
  preloaded = true;
  for (const k in SHEET_FILES) ASSETS[k] = load(SHEET_FILES[k]);
}

function getAsset(name) {
  if (!preloaded) preloadExplodeAssets();
  return ASSETS[name];
}

// Aliases aceitos no modo debug (?explode=fatima)
const ALIASES = {
  GOSTOSO: 'GOSTOSO_DA_PAULISTA',
  PYX: 'PYX_KARAMELO',
  DOGS: 'PYX_KARAMELO',
  CACHORROS: 'PYX_KARAMELO'
};
export function resolveExplodeId(raw) {
  const id = String(raw || '').toUpperCase();
  return EXPLODE_TIMELINES[id] ? id : (EXPLODE_TIMELINES[ALIASES[id]] ? ALIASES[id] : '');
}
export function hasExplode(pid) { return Boolean(EXPLODE_TIMELINES[pid]); }
export function explodeDuration(pid) { return EXPLODE_TIMELINES[pid].total; }

function drawCell(ctx, name, idx, cx, bottom, size, scaleX = 1, scaleY = 1) {
  const img = getAsset(name);
  if (!img || !img._ready) return;
  const dw = size * scaleX;
  const dh = size * scaleY;
  ctx.drawImage(img, (idx % 4) * CELL, ((idx / 4) | 0) * CELL, CELL, CELL, cx - dw * 0.5, bottom - dh, dw, dh);
}

function cellAtStep(s, t) {
  const cells = s.cells;
  if (!cells || !cells.length) return s.cell || 0;
  const durs = s.durs;
  if (durs && durs.length === cells.length) {
    let acc = s.t0;
    for (let i = 0; i < durs.length; i++) {
      acc += durs[i];
      if (t < acc) return cells[i];
    }
    return cells[cells.length - 1];
  }
  const p = Math.min(0.999, Math.max(0, (t - s.t0) / Math.max(1, s.t1 - s.t0)));
  return cells[(p * cells.length) | 0];
}

// ---- Flags de mundo (herói/Biro ocultos, escurecimento, tela opaca)
export function explodeFlags(ex) {
  const tl = EXPLODE_TIMELINES[ex.pid];
  ex.hideHero = false;
  ex.hideBiro = false;
  ex.dim = 0;
  ex.opaque = false;
  if (!tl) return;
  const t = ex.timer;
  for (let i = 0; i < tl.steps.length; i++) {
    const s = tl.steps[i];
    if (t < s.t0 || t >= s.t1) continue;
    switch (s.act) {
      case 'dim':
        ex.dim = Math.max(ex.dim, s.a0 + (s.a1 - s.a0) * ((t - s.t0) / Math.max(1, s.t1 - s.t0)));
        break;
      case 'worldSeq':
        if (s.hideBiro) ex.hideBiro = true;
        if (s.hideHero) ex.hideHero = true;
        break;
      case 'burkaPov':
        ex.hideHero = true;
        ex.hideBiro = true;
        ex.opaque = true;
        break;
      case 'screenSeq':
        if (s.opaque) ex.opaque = true;
        if (s.hideHero) ex.hideHero = true;
        if (s.hideBiro) ex.hideBiro = true;
        break;
      default:
        break;
    }
  }
}

// ---- Eventos (shake/flash/biroDown/heroReveal/hitstop/cam/sfx) disparados no frame exato.
export function explodeTick(ex, onEvent) {
  ex.flash = (ex.flash || 0) * 0.76;
  const tl = EXPLODE_TIMELINES[ex.pid];
  if (!tl) return;
  for (let i = 0; i < tl.events.length; i++) {
    const e = tl.events[i];
    if (e.t !== ex.timer) continue;
    if (e.ev === 'flash') ex.flash = 1;
    else if (e.ev === 'cam') {
      ex.camFocus = e.focus || 'biro';
      ex.camZoom = e.zoom || 1.2;
    } else if (e.ev === 'hitstop') {
      ex.hitstop = Math.max(ex.hitstop || 0, e.frames || 4);
    }
    onEvent(e);
  }
}

// ---- Camada de MUNDO ATRÁS dos lutadores (reservada para efeitos de solo)
export function drawExplodeWorldBack() {
  // As novas 7 folhas carregam o próprio impacto/escombros integrados à arte Fiona Staples.
}

// ---- Camada de MUNDO À FRENTE dos lutadores (flySeq, worldSeq, impactFx)
export function drawExplodeWorldFront(ctx, ex, hero, dummy) {
  const tl = EXPLODE_TIMELINES[ex.pid];
  if (!tl) return;
  const t = ex.timer;
  for (let i = 0; i < tl.steps.length; i++) {
    const s = tl.steps[i];
    if (t < s.t0 || t >= s.t1) continue;
    const p = (t - s.t0) / Math.max(1, s.t1 - s.t0);
    if (s.act === 'flySeq') {
      const startX = hero.x + hero.facing * 56;
      const x = startX + (dummy.x - startX) * p;
      const arc = s.arc !== undefined ? s.arc : 52;
      const y = dummy.y - 60 - Math.sin(p * Math.PI) * arc;
      const sz = (s.size0 || 160) + ((s.size1 || 236) - (s.size0 || 160)) * p;
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(hero.facing, 1);
      drawCell(ctx, s.sheet, cellAtStep(s, t), 0, sz * 0.45, sz);
      ctx.restore();
    } else if (s.act === 'worldSeq') {
      const idx = cellAtStep(s, t);
      const shaking = s.shakeCells && s.shakeCells.indexOf(idx) !== -1;
      const sh = shaking ? Math.sin(t * 2.3) * (s.shakeAmt || 3.5) : 0;
      const cx = dummy.x + (s.dx || 0) + sh;
      if (s.shadow) {
        ctx.fillStyle = 'rgba(18, 12, 26, 0.36)';
        ctx.beginPath();
        ctx.ellipse(cx, dummy.y + 4, 56, 11, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      drawCell(ctx, s.sheet, idx, cx, dummy.y + (s.dy !== undefined ? s.dy : 18), s.size || 244);
    } else if (s.act === 'impactFx') {
      drawCell(ctx, 'impacto', cellAtStep(s, t), dummy.x + (s.dx || 0), dummy.y + (s.dy !== undefined ? s.dy : 24), s.size || 250);
    }
  }
}

export function drawExplodeWorld(ctx, ex, hero, dummy) {
  drawExplodeWorldBack(ctx, ex, hero, dummy);
  drawExplodeWorldFront(ctx, ex, hero, dummy);
}

// ---- Paletas pré-calculadas do POV da burca (Fátima: céu alvorada -> dia -> entardecer -> noite estrelada)
const SKY_N = 64;
const SKY_TOP = new Array(SKY_N);
const SKY_BOT = new Array(SKY_N);
for (let i = 0; i < SKY_N; i++) {
  const b = Math.max(0, Math.sin((i / SKY_N) * Math.PI * 2) * 0.5 + 0.5);
  const dusk = Math.pow(Math.max(0, 1 - Math.abs(b - 0.38) * 3.5), 1.4);
  const rT = Math.round(12 + b * 48 + dusk * 95);
  const gT = Math.round(14 + b * 130 + dusk * 32);
  const bT = Math.round(38 + b * 195);
  SKY_TOP[i] = `rgb(${rT},${gT},${bT})`;
  const rB = Math.round(22 + b * 130 + dusk * 115);
  const gB = Math.round(24 + b * 165 + dusk * 42);
  const blB = Math.round(52 + b * 165);
  SKY_BOT[i] = `rgb(${rB},${gB},${blB})`;
}
const STARS = [];
for (let i = 0; i < 36; i++) STARS.push([(i * 0.6180339 % 1), ((i * 0.3819660 + 0.08) % 0.65)]);
const BUILD = [[0.00, 0.28], [0.11, 0.44], [0.22, 0.32], [0.34, 0.56], [0.48, 0.36], [0.60, 0.50], [0.73, 0.30], [0.85, 0.42]];

// POV cinematográfico da Fátima: céu animado passando atrás da tela jali vazada (frames 4..11)
function drawBurkaPov(ctx, cw, ch, s, t) {
  // Fundo azul-marinho profundo das dobras da burca nas bordas widescreen
  ctx.fillStyle = '#0f2d4d';
  ctx.fillRect(0, 0, cw, ch);

  const breath = Math.sin(t * 0.20) * 3;
  const spriteSize = Math.min(cw, ch) * 1.02;
  const sx = (cw - spriteSize) * 0.5;
  const sy = (ch - spriteSize) * 0.5 + breath;

  // Janela de céu restrita à abertura central da tela jali (sem vazar pelas bordas externas do tecido!)
  const winW = spriteSize * 0.62;
  const winH = spriteSize * 0.60;
  const wx = (cw - winW) * 0.5;
  const wy = (ch - winH) * 0.5 + breath;

  const phase = (((t - s.t0) * 0.038) % 1);
  const skyIdx = (phase * SKY_N) | 0;

  ctx.save();
  ctx.beginPath();
  ctx.rect(wx, wy, winW, winH);
  ctx.clip();

  // Céu em 2 faixas chapadas (topo + horizonte)
  ctx.fillStyle = SKY_TOP[skyIdx];
  ctx.fillRect(wx, wy, winW, winH * 0.58);
  ctx.fillStyle = SKY_BOT[skyIdx];
  ctx.fillRect(wx, wy + winH * 0.55, winW, winH * 0.46);

  const ang = phase * Math.PI * 2;
  const night = Math.sin(ang) < 0;
  if (night) {
    ctx.fillStyle = '#FFFFFF';
    for (let i = 0; i < STARS.length; i++) {
      ctx.fillRect(wx + STARS[i][0] * winW, wy + STARS[i][1] * winH, 2.5, 2.5);
    }
  }

  // Sol / Lua em arco
  const bx = wx + winW * 0.5 + Math.cos(ang) * winW * 0.42;
  const by = wy + winH * 0.68 - Math.sin(ang) * winH * 0.48;
  ctx.fillStyle = night ? '#E5E7E6' : '#FED501';
  ctx.beginPath();
  ctx.arc(bx, by, winW * 0.10, 0, 6.2832);
  ctx.fill();

  // Nuvens em paralaxe
  ctx.fillStyle = night ? 'rgba(130, 150, 195, 0.25)' : 'rgba(255, 255, 255, 0.55)';
  for (let c = 0; c < 3; c++) {
    const cx = wx + ((phase * 340 + c * 115) % (winW + 80)) - 40;
    const cy = wy + winH * (0.22 + c * 0.15);
    ctx.beginPath();
    ctx.ellipse(cx, cy, 32, 10, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Silhueta dos prédios da Av. Paulista
  ctx.fillStyle = '#101626';
  for (let i = 0; i < BUILD.length; i++) {
    const bh = winH * BUILD[i][1];
    ctx.fillRect(wx + BUILD[i][0] * winW, wy + winH - bh, winW * 0.13, bh);
  }
  ctx.restore();

  // Arte real da burca desenhada à mão por cima (buracos da tela jali são 100% transparentes!)
  const idx = cellAtStep(s, t);
  const img = getAsset(s.sheet);
  if (img && img._ready) {
    ctx.drawImage(img, (idx % 4) * CELL, ((idx / 4) | 0) * CELL, CELL, CELL, sx, sy, spriteSize, spriteSize);
  }
}

// ---- Bíblia de Identidade Visual 3D Extrudada Chapada (zero borda preta, zero sombra, zero itálico)
const BPR_PALETTES = {
  red: ['#FD0002', '#D70101', '#BE0000', '#FFFFFF'],
  yellow: ['#FED501', '#F1B600', '#DF9A00', '#FD0002'],
  green: ['#01B51E', '#009A1F', '#007F16', '#FFFFFF'],
  blue: ['#0034D0', '#002EB2', '#002497', '#FFFFFF']
};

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

function drawExplodeCaption(ctx, cw, ch, s, t) {
  const el = t - s.t0;
  const rem = s.t1 - t;
  const alpha = el < 7 ? el / 7 : (rem < 10 ? rem / 10 : 1);
  const ease = el < 8 ? (1 - Math.pow(1 - el / 8, 3)) : 1;
  const slideX = -(1 - ease) * cw * 0.18;

  const fontStack = '"Barlow Condensed", "Impact", "Arial Narrow", sans-serif';
  const pal = BPR_PALETTES[s.palette] || BPR_PALETTES.red;
  const compact = Boolean(s.compact);
  const slope = -0.075;

  const titleSize = compact
    ? Math.max(18, Math.round(ch * 0.056))
    : Math.max(24, Math.round(ch * 0.078));
  ctx.save();
  ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
  ctx.font = `900 ${titleSize}px ${fontStack}`;
  const measuredW = ctx.measureText(s.text).width;
  const bandW = Math.min(cw * 0.84, Math.max(compact ? 220 : 280, measuredW + 52));
  const bandH = compact ? Math.max(38, Math.round(ch * 0.105)) : Math.max(48, Math.round(ch * 0.135));
  const extX = compact ? 6 : 9;
  const extY = compact ? 5 : 7;

  ctx.translate(cw * 0.5 + slideX, ch * (s.yRatio || 0.84));

  // Bloco 3D principal centrado matematicamente em (0, 0) com slope ascendente
  const bx = -bandW * 0.5;
  const by = -bandH * 0.5 - (bandW * 0.5) * slope;
  drawBpr3D(ctx, bx, by, bandW, bandH, extX, extY, pal[0], pal[1], pal[2], slope);

  // Kicker superior amarelo 3D chapado
  if (s.kicker) {
    const kSize = Math.max(10, Math.round(ch * 0.028));
    ctx.font = `900 ${kSize}px ${fontStack}`;
    const kw = Math.min(bandW * 0.82, ctx.measureText(s.kicker).width + 20);
    const kh = Math.max(16, Math.round(kSize * 1.35));
    const kx = bx + 10;
    const ky = by - kh + 2 + 10 * slope;
    const kPal = s.palette === 'yellow' ? BPR_PALETTES.red : BPR_PALETTES.yellow;
    drawBpr3D(ctx, kx, ky, kw, kh, 4, 3.5, kPal[0], kPal[1], kPal[2], slope);
    ctx.save();
    ctx.translate(kx + kw * 0.5, ky + kw * 0.5 * slope + kh * 0.5);
    ctx.transform(1, slope, 0, 1, 0, 0);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = kPal[3];
    ctx.fillText(s.kicker, 0, 1, kw - 10);
    ctx.restore();
  }

  // Manchete principal vertical reta centrada exatamente na face frontal
  ctx.save();
  ctx.transform(1, slope, 0, 1, 0, 0);
  ctx.font = `900 ${titleSize}px ${fontStack}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = pal[3];
  ctx.fillText(s.text, 0, 1, bandW - 24);
  ctx.restore();

  ctx.restore();
}

// ---- Camada de TELA (screenSeq, burkaPov, letreiros 3D, flash). Chamar em coordenadas de tela.
export function drawExplodeScreen(ctx, cw, ch, ex, reduceFlash = false) {
  const tl = EXPLODE_TIMELINES[ex.pid];
  if (!tl) return;
  const t = ex.timer;
  for (let i = 0; i < tl.steps.length; i++) {
    const s = tl.steps[i];
    if (t < s.t0 || t >= s.t1) continue;
    const p = (t - s.t0) / Math.max(1, s.t1 - s.t0);
    if (s.act === 'screenSeq') {
      if (s.bg) {
        ctx.fillStyle = s.bg;
        ctx.fillRect(0, 0, cw, ch);
      }
      const idx = cellAtStep(s, t);
      const baseSize = Math.min(cw, ch) * (s.sizeRatio || 0.94);
      const grow = s.zoomGrow ? (1 - s.zoomGrow * 0.5 + p * s.zoomGrow) : 1;
      const size = baseSize * grow;
      const shaking = s.shakeCells && s.shakeCells.indexOf(idx) !== -1;
      const shX = shaking ? Math.sin(t * 2.4) * (s.shakeAmt || 4) : 0;
      const img = getAsset(s.sheet);
      if (img && img._ready) {
        ctx.drawImage(
          img,
          (idx % 4) * CELL,
          ((idx / 4) | 0) * CELL,
          CELL,
          CELL,
          (cw - size) * 0.5 + shX,
          (ch - size) * 0.5,
          size,
          size
        );
      }
    } else if (s.act === 'burkaPov') {
      drawBurkaPov(ctx, cw, ch, s, t);
    } else if (s.act === 'caption') {
      drawExplodeCaption(ctx, cw, ch, s, t);
    }
  }
  if (ex.flash > 0.03) {
    const maxAlpha = reduceFlash ? 0.22 : 1;
    ctx.fillStyle = `rgba(255,255,255,${(ex.flash * maxAlpha).toFixed(2)})`;
    ctx.fillRect(0, 0, cw, ch);
  }
}
