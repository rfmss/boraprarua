// EXPLODE cinematográfico — ExplodeDirector (v0.44.0)
// Reaproveita 100% das 7 folhas em assets/explode/ (incluindo fx-impacto.webp),
// com câmera, hitstop, SFX sincronizado, Z-order em 2 camadas (Back/Front) e letreiros legíveis.
// Zero alocação por frame: paletas, estrelas e prédios pré-calculados.
import { STAGE } from './constants.js';
import { EXPLODE_TIMELINES } from './explode-data.js';

const CELL = 320;
const SHEET_FILES = {
  fx: './assets/explode/fx-explosao.webp',
  impacto: './assets/explode/fx-impacto.webp',
  letreiros: './assets/explode/letreiros-queda.webp',
  luly: './assets/explode/luly-barras-gaiola.webp',
  abajur: './assets/explode/mallipe-abajur.webp',
  gostoso: './assets/explode/gostoso-explode-bandeira.webp',
  fatima: './assets/explode/fatima-explode-pano.webp'
};
const IMG_FILES = {
  mallipeBeijo: './assets/mallipe-sp-close1-beijo.webp',
  mallipeCostas: './assets/mallipe-sp-close3-costas.webp'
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
  for (const k in IMG_FILES) ASSETS[k] = load(IMG_FILES[k]);
}

function getAsset(name) {
  if (!preloaded) preloadExplodeAssets();
  return ASSETS[name];
}

// Aliases aceitos no modo debug (?explode=fatima)
const ALIASES = { GOSTOSO: 'GOSTOSO_DA_PAULISTA', PYX: 'PYX_KARAMELO', DOGS: 'PYX_KARAMELO', CACHORROS: 'PYX_KARAMELO' };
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

// ---- Flags de mundo (herói/Biro ocultos, escurecimento) — chamado antes de desenhar lutadores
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
      case 'launch':
        ex.hideHero = true;
        break;
      case 'wrap':
      case 'debate':
      case 'collapse':
      case 'twitch':
        ex.hideBiro = true;
        break;
      case 'sky':
      case 'fullimg':
        ex.hideHero = true;
        ex.hideBiro = true;
        ex.opaque = true;
        break;
      case 'pov':
        ex.hideHero = true;
        ex.hideBiro = true;
        ex.dim = Math.max(ex.dim, 0.78);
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

// ---- Camada de MUNDO ATRÁS dos lutadores (rachaduras no chão sob o Biro)
export function drawExplodeWorldBack(ctx, ex, hero, dummy) {
  const tl = EXPLODE_TIMELINES[ex.pid];
  if (!tl) return;
  const t = ex.timer;
  for (let i = 0; i < tl.steps.length; i++) {
    const s = tl.steps[i];
    if (t < s.t0 || t >= s.t1) continue;
    if (s.act === 'crack') {
      drawCell(ctx, 'letreiros', 12, dummy.x, dummy.y + 34, s.size || 250);
    }
  }
}

// ---- Camada de MUNDO À FRENTE dos lutadores (objetos, pano, gaiola, impacto, fogo)
export function drawExplodeWorldFront(ctx, ex, hero, dummy) {
  const tl = EXPLODE_TIMELINES[ex.pid];
  if (!tl) return;
  const t = ex.timer;
  for (let i = 0; i < tl.steps.length; i++) {
    const s = tl.steps[i];
    if (t < s.t0 || t >= s.t1) continue;
    const p = (t - s.t0) / Math.max(1, s.t1 - s.t0);
    switch (s.act) {
      case 'launch': {
        ctx.save();
        ctx.translate(hero.x, hero.y);
        ctx.scale(hero.facing, 1);
        drawCell(ctx, s.sheet, cellAtStep(s, t), 0, 6, s.size || 208);
        ctx.restore();
        break;
      }
      case 'flyPano': {
        const startX = hero.x + hero.facing * 68;
        const x = startX + (dummy.x - startX) * p;
        const y = dummy.y - 68 - Math.sin(p * Math.PI) * 54;
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(hero.facing, 1);
        drawCell(ctx, s.sheet, cellAtStep(s, t), 0, 88, 135 + p * 60);
        ctx.restore();
        break;
      }
      case 'wrap': {
        ctx.fillStyle = 'rgba(18, 12, 26, 0.36)';
        ctx.beginPath();
        ctx.ellipse(dummy.x, dummy.y + 3, 44, 10, 0, 0, Math.PI * 2);
        ctx.fill();
        drawCell(ctx, s.sheet, s.cell, dummy.x, dummy.y + 8, s.size || 212);
        break;
      }
      case 'debate': {
        const sh = Math.sin(t * 1.9) * 3;
        ctx.fillStyle = 'rgba(18, 12, 26, 0.36)';
        ctx.beginPath();
        ctx.ellipse(dummy.x + sh, dummy.y + 3, 46, 10, 0, 0, Math.PI * 2);
        ctx.fill();
        drawCell(ctx, s.sheet, cellAtStep(s, t), dummy.x + sh, dummy.y + 8, s.size || 212);
        break;
      }
      case 'collapse': {
        ctx.fillStyle = 'rgba(18, 12, 26, 0.38)';
        ctx.beginPath();
        ctx.ellipse(dummy.x, dummy.y + 3, 56, 11, 0, 0, Math.PI * 2);
        ctx.fill();
        drawCell(ctx, s.sheet, 12, dummy.x, dummy.y + 12, s.size || 212);
        break;
      }
      case 'twitch': {
        ctx.fillStyle = 'rgba(18, 12, 26, 0.38)';
        ctx.beginPath();
        ctx.ellipse(dummy.x, dummy.y + 3, 62, 11, 0, 0, Math.PI * 2);
        ctx.fill();
        drawCell(ctx, s.sheet, cellAtStep(s, t), dummy.x, dummy.y + 22, s.size || 216);
        break;
      }
      case 'drop': {
        const e = p * p; // aceleração de gravidade
        const yBottom = (dummy.y - 430) + (442) * e;
        ctx.fillStyle = `rgba(18, 12, 26, ${(0.12 + e * 0.36).toFixed(2)})`;
        ctx.beginPath();
        ctx.ellipse(dummy.x, dummy.y + 4, 24 + e * 54, 6 + e * 8, 0, 0, Math.PI * 2);
        ctx.fill();
        drawCell(ctx, s.sheet, s.cell, dummy.x, yBottom, s.size || 240);
        break;
      }
      case 'prop': {
        const tt = t - s.t0;
        let sx = 1;
        let sy = 1;
        if (s.squash && tt < 7) {
          const sq = 1 - tt / 7;
          sx = 1 + sq * 0.24;
          sy = 1 - sq * 0.22;
        }
        drawCell(ctx, s.sheet, s.cell, dummy.x + (s.dx || 0), dummy.y + (s.dy !== undefined ? s.dy : 14), s.size || 245, sx, sy);
        if (s.sparkle && tt > 12 && (tt % 16 < 10)) {
          drawCell(ctx, 'abajur', 15, dummy.x + (s.dx || 0) + 18, dummy.y - 42, 64);
        }
        break;
      }
      case 'fireBlast': {
        const idx = cellAtStep(s, t);
        drawCell(ctx, 'fx', idx, dummy.x, dummy.y + 36, s.size || 290);
        if (p > 0.22 && p < 0.56) {
          drawCell(ctx, 'fx', 10, dummy.x, dummy.y + 18, 250);
        }
        break;
      }
      case 'impactFx': {
        drawCell(ctx, 'impacto', cellAtStep(s, t), dummy.x + (s.dx || 0), dummy.y + (s.dy !== undefined ? s.dy : 24), s.size || 250);
        break;
      }
      case 'landFx': {
        drawCell(ctx, 'letreiros', cellAtStep(s, t), dummy.x, dummy.y + 28, s.size || 300);
        break;
      }
      case 'cage': {
        const idx = cellAtStep(s, t);
        const shakeX = (idx === 13 || idx === 14) ? Math.sin(t * 2.4) * 3.5 : 0;
        drawCell(ctx, 'luly', idx, dummy.x + shakeX, dummy.y + 18, s.size || 248);
        break;
      }
      case 'abajurSmash': {
        const idx = cellAtStep(s, t);
        drawCell(ctx, 'abajur', idx, dummy.x + (s.dx || 0), dummy.y + (s.dy !== undefined ? s.dy : -26), s.size || 220);
        break;
      }
      default:
        break;
    }
  }
}

// Compatibilidade caso algum trecho legado chame drawExplodeWorld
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
for (let i = 0; i < 32; i++) STARS.push([(i * 0.6180339 % 1), ((i * 0.3819660 + 0.08) % 0.65)]);
const BUILD = [[0.00, 0.28], [0.11, 0.44], [0.22, 0.32], [0.34, 0.56], [0.48, 0.36], [0.60, 0.50], [0.73, 0.30], [0.85, 0.42]];

function drawSky(ctx, cw, ch, t, t0) {
  // Moldura orgânica da burca azul-celeste vista por dentro
  ctx.fillStyle = '#0b1d33';
  ctx.fillRect(0, 0, cw, ch);

  const winW = Math.min(cw * 0.52, ch * 0.64);
  const winH = ch * 0.60;
  const wx = (cw - winW) * 0.5;
  const wy = ch * 0.16;
  const breath = Math.sin(t * 0.22) * 2.5;
  const phase = (((t - t0) * 0.042) % 1);
  const skyIdx = (phase * SKY_N) | 0;

  ctx.save();
  ctx.beginPath();
  ctx.roundRect(wx, wy + breath, winW, winH, 14);
  ctx.clip();

  // Gradiente vertical de céu (sem cor chapada!)
  const grad = ctx.createLinearGradient(0, wy, 0, wy + winH);
  grad.addColorStop(0, SKY_TOP[skyIdx]);
  grad.addColorStop(1, SKY_BOT[skyIdx]);
  ctx.fillStyle = grad;
  ctx.fillRect(wx, wy + breath, winW, winH);

  const ang = phase * Math.PI * 2;
  const night = Math.sin(ang) < 0;
  if (night) {
    ctx.fillStyle = '#f2ede2';
    for (let i = 0; i < STARS.length; i++) {
      ctx.fillRect(wx + STARS[i][0] * winW, wy + breath + STARS[i][1] * winH, 2.5, 2.5);
    }
  }

  // Sol / Lua em arco
  const bx = wx + winW * 0.5 + Math.cos(ang) * winW * 0.42;
  const by = wy + breath + winH * 0.68 - Math.sin(ang) * winH * 0.50;
  ctx.fillStyle = night ? '#e9e4cf' : '#ffd23a';
  ctx.beginPath();
  ctx.arc(bx, by, winW * 0.09, 0, 6.2832);
  ctx.fill();

  // Nuvens em paralaxe
  ctx.fillStyle = night ? 'rgba(130, 150, 195, 0.22)' : 'rgba(255, 250, 240, 0.48)';
  for (let c = 0; c < 3; c++) {
    const cx = wx + ((phase * 320 + c * 110) % (winW + 80)) - 40;
    const cy = wy + breath + winH * (0.22 + c * 0.14);
    ctx.beginPath();
    ctx.ellipse(cx, cy, 34, 11, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Prédios estilizados da Av. Paulista
  ctx.fillStyle = '#10121c';
  for (let i = 0; i < BUILD.length; i++) {
    const bh = winH * BUILD[i][1];
    ctx.fillRect(wx + BUILD[i][0] * winW, wy + breath + winH - bh, winW * 0.13, bh);
  }

  // Grade treliçada (jali) da burca afegã sobre a janela de visão
  ctx.strokeStyle = 'rgba(23, 74, 120, 0.65)';
  ctx.lineWidth = 2;
  const stepX = winW / 12;
  const stepY = winH / 10;
  ctx.beginPath();
  for (let gx = wx + stepX; gx < wx + winW; gx += stepX) {
    ctx.moveTo(gx, wy + breath);
    ctx.lineTo(gx, wy + breath + winH);
  }
  for (let gy = wy + breath + stepY; gy < wy + breath + winH; gy += stepY) {
    ctx.moveTo(wx, gy);
    ctx.lineTo(wx + winW, gy);
  }
  ctx.stroke();
  ctx.restore();

  // Dobras drapeadas azuis ao redor da abertura (paleta Fiona Staples)
  ctx.strokeStyle = '#2f8fd1';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.roundRect(wx - 4, wy + breath - 4, winW + 8, winH + 8, 16);
  ctx.stroke();

  ctx.strokeStyle = '#174a78';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(wx - 12, wy + breath - 12, winW + 24, winH + 24, 22);
  ctx.stroke();
}

function cover(ctx, img, cw, ch, zoom = 1) {
  if (!img || !img._ready) return;
  const s = Math.max(cw / img.naturalWidth, ch / img.naturalHeight) * zoom;
  const w = img.naturalWidth * s;
  const h = img.naturalHeight * s;
  ctx.drawImage(img, (cw - w) * 0.5, (ch - h) * 0.5, w, h);
}

function drawExplodeCaption(ctx, cw, ch, s, t) {
  const dur = Math.max(1, s.t1 - s.t0);
  const el = t - s.t0;
  const rem = s.t1 - t;
  const alpha = el < 7 ? el / 7 : (rem < 10 ? rem / 10 : 1);
  const slideX = el < 7 ? -(1 - el / 7) * cw * 0.16 : 0;

  ctx.save();
  ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
  const y = ch * (s.yRatio || 0.80);
  const h = Math.max(46, Math.round(ch * 0.13));
  ctx.translate(cw * 0.5 + slideX, y);
  ctx.rotate(-0.025);

  ctx.fillStyle = '#151824';
  ctx.fillRect(-cw * 0.6, -h * 0.5 - 3, cw * 1.2, h + 8);
  ctx.fillStyle = s.bg || '#d62234';
  ctx.fillRect(-cw * 0.6, -h * 0.5, cw * 1.2, h);
  ctx.fillStyle = '#f5c138';
  ctx.fillRect(-cw * 0.6, -h * 0.5, cw * 1.2, 4);
  ctx.fillRect(-cw * 0.6, h * 0.5 - 4, cw * 1.2, 4);

  if (s.kicker) {
    const ks = Math.max(9, Math.round(ch * 0.026));
    ctx.font = `900 italic ${ks}px system-ui, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#f5c138';
    ctx.fillText(s.kicker, 0, -h * 0.25, cw * 0.86);
  }

  const ts = Math.max(20, Math.round(ch * 0.068));
  ctx.font = `900 italic ${ts}px system-ui, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round';
  ctx.lineWidth = Math.max(4, Math.round(ts * 0.16));
  ctx.strokeStyle = '#151824';
  ctx.strokeText(s.text, 0, s.kicker ? h * 0.14 : 0, cw * 0.86);
  ctx.fillStyle = s.fg || '#f2ede2';
  ctx.fillText(s.text, 0, s.kicker ? h * 0.14 : 0, cw * 0.86);
  ctx.restore();
}

// ---- Camada de TELA (POV, imagens cheias, letreiros, flash). Chamar em coordenadas de tela.
export function drawExplodeScreen(ctx, cw, ch, ex, reduceFlash = false) {
  const tl = EXPLODE_TIMELINES[ex.pid];
  if (!tl) return;
  const t = ex.timer;
  for (let i = 0; i < tl.steps.length; i++) {
    const s = tl.steps[i];
    if (t < s.t0 || t >= s.t1) continue;
    const p = (t - s.t0) / Math.max(1, s.t1 - s.t0);
    if (s.act === 'pov') {
      // Fundo temático limpo (sem quadrado roxo vazio ou speedlines vermelhas brigando com a arte!)
      ctx.fillStyle = s.bg || 'rgba(14, 10, 24, 0.82)';
      ctx.fillRect(0, 0, cw, ch);
      const idx = cellAtStep(s, t);
      const baseSize = Math.min(cw, ch) * 0.90;
      const grow = s.zoom === 0 ? 1 : (0.90 + p * 0.14 + Math.sin(t * 2.1) * 0.01);
      const size = baseSize * grow;
      const img = getAsset(s.sheet);
      if (img && img._ready) {
        ctx.drawImage(img, (idx % 4) * CELL, ((idx / 4) | 0) * CELL, CELL, CELL, (cw - size) * 0.5, (ch - size) * 0.5, size, size);
      }
    } else if (s.act === 'sky') {
      drawSky(ctx, cw, ch, t, s.t0);
    } else if (s.act === 'fullimg') {
      ctx.fillStyle = '#0d0914';
      ctx.fillRect(0, 0, cw, ch);
      cover(ctx, getAsset(s.img), cw, ch, s.zoom ? 1 + p * 0.08 : 1);
      if (s.sparkles) {
        const spImg = getAsset('abajur');
        if (spImg && spImg._ready && (t % 14 < 10)) {
          const sp = Math.min(cw, ch) * 0.14;
          ctx.drawImage(spImg, 3 * CELL, 3 * CELL, CELL, CELL, cw * 0.10, ch * 0.08, sp, sp);
          ctx.drawImage(spImg, 3 * CELL, 3 * CELL, CELL, CELL, cw * 0.78, ch * 0.10, sp * 0.85, sp * 0.85);
        }
      }
    } else if (s.act === 'caption') {
      drawExplodeCaption(ctx, cw, ch, s, t);
    }
  }
  if (ex.flash > 0.03) {
    const maxAlpha = reduceFlash ? 0.22 : 1;
    ctx.fillStyle = `rgba(255,252,240,${(ex.flash * maxAlpha).toFixed(2)})`;
    ctx.fillRect(0, 0, cw, ch);
  }
}
