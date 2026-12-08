// EXPLODE econômico — ExplodeDirector.
// Executa timelines de explode-data.js. O Biro NUNCA ganha frame novo: fica congelado no frame existente
// (KNOCKDOWN), escondido atrás de um objeto, ou iluminado sobre arena escurecida.
// Zero alocação por frame: paletas/posições pré-calculadas; nenhuma lib nova.
import { EXPLODE_TIMELINES } from './explode-data.js';

const CELL = 320;
const SHEET_FILES = {
  fx: './assets/explode/fx-explosao.webp',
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

function drawCell(ctx, name, idx, cx, bottom, size) {
  const img = getAsset(name);
  if (!img || !img._ready) return;
  ctx.drawImage(img, (idx % 4) * CELL, ((idx / 4) | 0) * CELL, CELL, CELL, cx - size * 0.5, bottom - size, size, size);
}

function cellAt(cells, t, t0, t1) {
  const p = Math.min(0.999, Math.max(0, (t - t0) / Math.max(1, t1 - t0)));
  return cells[(p * cells.length) | 0];
}

// ---- Flags de mundo (herói/Biro escondidos, escurecimento) — chamado antes de desenhar lutadores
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
      case 'dim': ex.dim = Math.max(ex.dim, s.a0 + (s.a1 - s.a0) * ((t - s.t0) / (s.t1 - s.t0))); break;
      case 'launch': ex.hideHero = true; break;
      case 'wrap': case 'debate': ex.hideBiro = true; break;
      case 'pov': case 'sky': case 'fullimg': case 'sheetFS':
        ex.hideHero = true; ex.hideBiro = true; ex.opaque = true; break;
      default: break;
    }
  }
}

// ---- Eventos (shake/flash/biroDown) disparados no frame exato. Chamar 1x por frame de lógica.
export function explodeTick(ex, onEvent) {
  ex.flash = (ex.flash || 0) * 0.78;
  const tl = EXPLODE_TIMELINES[ex.pid];
  if (!tl) return;
  for (let i = 0; i < tl.events.length; i++) {
    const e = tl.events[i];
    if (e.t !== ex.timer) continue;
    if (e.ev === 'flash') ex.flash = 1;
    onEvent(e.ev);
  }
}

// ---- Camada de MUNDO (ancorada no herói/Biro e no chão). Chamar com a transform do mundo ativa.
export function drawExplodeWorld(ctx, ex, hero, dummy) {
  const tl = EXPLODE_TIMELINES[ex.pid];
  if (!tl) return;
  const t = ex.timer;
  for (let i = 0; i < tl.steps.length; i++) {
    const s = tl.steps[i];
    if (t < s.t0 || t >= s.t1) continue;
    const p = (t - s.t0) / (s.t1 - s.t0);
    switch (s.act) {
      case 'launch': {
        ctx.save();
        ctx.translate(hero.x, hero.y);
        ctx.scale(hero.facing, 1);
        drawCell(ctx, s.sheet, cellAt(s.cells, t, s.t0, s.t1), 0, 14, 300);
        ctx.restore();
        break;
      }
      case 'flyPano': {
        const x = hero.x + (dummy.x - hero.x) * p;
        const y = dummy.y - 70 - Math.sin(p * Math.PI) * 60;
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(hero.facing, 1);
        drawCell(ctx, s.sheet, cellAt(s.cells, t, s.t0, s.t1), 0, 100, 170 + p * 70);
        ctx.restore();
        break;
      }
      case 'wrap':
        drawCell(ctx, s.sheet, s.cell, dummy.x, dummy.y + 18, 270);
        break;
      case 'debate': {
        // balançar leve junto com a troca de células
        const sh = Math.sin(t * 1.7) * 2;
        drawCell(ctx, s.sheet, cellAt(s.cells, t, s.t0, s.t1), dummy.x + sh, dummy.y + 18, 270);
        break;
      }
      case 'boom': {
        const idx = Math.min(15, (p * 16) | 0);
        drawCell(ctx, 'fx', idx, dummy.x, dummy.y - 30, 380);
        break;
      }
      case 'landFx':
        drawCell(ctx, 'letreiros', cellAt(s.cells, t, s.t0, s.t1), dummy.x, dummy.y + 24, 320);
        break;
      case 'prop':
        drawCell(ctx, s.sheet, s.cell, dummy.x, dummy.y + 18, s.w * 1.2);
        break;
      case 'cage': {
        const tt = t - s.t0;
        let idx;
        if (tt < 24) idx = 8 + ((tt / 6) | 0);
        else idx = [12, 13, 14, 13, 14, 13, 14, 15][(((tt - 24) / 6) | 0) % 8];
        drawCell(ctx, 'luly', idx, dummy.x, dummy.y + 22, 290);
        break;
      }
      default: break;
    }
  }
}

// ---- Paletas e elementos do POV do pano (céu com dias e noites muito rápidos), pré-calculados
const SKY_N = 48;
const SKY = new Array(SKY_N);
for (let i = 0; i < SKY_N; i++) {
  const b = Math.max(0, Math.sin((i / SKY_N) * Math.PI * 2) * 0.5 + 0.5); // 0 noite … 1 dia
  const r = Math.round(14 + b * 110);
  const g = Math.round(18 + b * 170);
  const bl = Math.round(52 + b * 180);
  SKY[i] = `rgb(${r},${g},${bl})`;
}
const STARS = [];
for (let i = 0; i < 28; i++) STARS.push([(i * 0.6180339 % 1), ((i * 0.3819660 + 0.11) % 0.6)]);
const BUILD = [[0.00, 0.30], [0.12, 0.46], [0.25, 0.34], [0.38, 0.55], [0.52, 0.38], [0.66, 0.50], [0.80, 0.33], [0.92, 0.44]];

function drawSky(ctx, cw, ch, t, t0) {
  ctx.fillStyle = '#05030a';
  ctx.fillRect(0, 0, cw, ch);
  const sw = cw * 0.15;
  const sx = cw * 0.5 - sw * 0.5;
  const sy = ch * 0.14;
  const sh = ch * 0.72;
  const phase = (((t - t0) * 0.045) % 1);
  ctx.save();
  ctx.beginPath();
  ctx.rect(sx, sy, sw, sh);
  ctx.clip();
  ctx.fillStyle = SKY[(phase * SKY_N) | 0];
  ctx.fillRect(sx, sy, sw, sh);
  const a = phase * Math.PI * 2;
  const night = Math.sin(a) < 0;
  if (night) {
    ctx.fillStyle = '#f2ede2';
    for (let i = 0; i < STARS.length; i++) ctx.fillRect(sx + STARS[i][0] * sw, sy + STARS[i][1] * sh, 2, 2);
  }
  // sol/lua em arco
  const ang = phase * Math.PI * 2;
  const bx = sx + sw * 0.5 + Math.cos(ang) * sw * 0.45;
  const by = sy + sh * 0.7 - Math.sin(ang) * sh * 0.55;
  ctx.fillStyle = night ? '#e9e4cf' : '#ffd23a';
  ctx.beginPath();
  ctx.arc(bx, by, sw * 0.16, 0, 6.2832);
  ctx.fill();
  // prédios
  ctx.fillStyle = '#10121c';
  for (let i = 0; i < BUILD.length; i++) {
    const bh = sh * BUILD[i][1];
    ctx.fillRect(sx + BUILD[i][0] * sw, sy + sh - bh, sw * 0.13, bh);
  }
  ctx.restore();
  // bordas do pano (dobras azuis/amarelas nos lados da fresta)
  ctx.fillStyle = '#15110f';
  ctx.fillRect(sx - 4, sy - 4, 4, sh + 8);
  ctx.fillRect(sx + sw, sy - 4, 4, sh + 8);
}

function drawSpeedLines(ctx, cw, ch, t, color) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  const cx = cw * 0.5;
  const cy = ch * 0.5;
  const R = Math.hypot(cw, ch) * 0.6;
  ctx.beginPath();
  for (let i = 0; i < 28; i++) {
    const a = i * 0.2244 + (t % 7) * 0.013;
    const r0 = R * (0.30 + ((i * 37) % 11) * 0.02);
    ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
    ctx.lineTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R);
  }
  ctx.stroke();
}

function cover(ctx, img, cw, ch) {
  if (!img || !img._ready) return;
  const s = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
  const w = img.naturalWidth * s;
  const h = img.naturalHeight * s;
  ctx.drawImage(img, (cw - w) * 0.5, (ch - h) * 0.5, w, h);
}

// ---- Camada de TELA (POV, imagens cheias, flash). Chamar em coordenadas de tela.
export function drawExplodeScreen(ctx, cw, ch, ex, reduceFlash = false) {
  const tl = EXPLODE_TIMELINES[ex.pid];
  if (!tl) return;
  const t = ex.timer;
  for (let i = 0; i < tl.steps.length; i++) {
    const s = tl.steps[i];
    if (t < s.t0 || t >= s.t1) continue;
    const p = (t - s.t0) / (s.t1 - s.t0);
    if (s.act === 'pov') {
      ctx.fillStyle = '#12091a';
      ctx.fillRect(0, 0, cw, ch);
      drawSpeedLines(ctx, cw, ch, t, '#b82630');
      const idx = cellAt(s.cells, t, s.t0, s.t1);
      const grow = 0.82 + p * 0.3 + Math.sin(t * 2.3) * 0.015;
      const size = ch * 1.15 * grow;
      const img = getAsset(s.sheet);
      if (img && img._ready) {
        ctx.drawImage(img, (idx % 4) * CELL, ((idx / 4) | 0) * CELL, CELL, CELL, (cw - size) * 0.5 + Math.sin(t * 1.9) * 3, (ch - size) * 0.5, size, size);
      }
    } else if (s.act === 'sky') {
      drawSky(ctx, cw, ch, t, s.t0);
    } else if (s.act === 'fullimg') {
      ctx.fillStyle = '#0d0914';
      ctx.fillRect(0, 0, cw, ch);
      cover(ctx, getAsset(s.img), cw, ch);
      if (s.rest) {
        // restos do abajur sobre a imagem final
        const img = getAsset('abajur');
        if (img && img._ready) {
          const size = ch * 0.5;
          const rIdx = [12, 13, 14][Math.min(2, (p * 3) | 0)];
          ctx.drawImage(img, (rIdx % 4) * CELL, ((rIdx / 4) | 0) * CELL, CELL, CELL, cw * 0.5 - size * 0.5, ch - size * 0.95, size, size);
          if (p > 0.5) {
            const sp = size * 0.4;
            ctx.drawImage(img, 3 * CELL, 3 * CELL, CELL, CELL, cw * 0.72, ch * 0.12, sp, sp);
          }
        }
      }
    } else if (s.act === 'sheetFS') {
      ctx.fillStyle = '#12091a';
      ctx.fillRect(0, 0, cw, ch);
      const idx = cellAt(s.cells, t, s.t0, s.t1);
      const size = ch * 1.1;
      const img = getAsset(s.sheet);
      if (img && img._ready) {
        ctx.drawImage(img, (idx % 4) * CELL, ((idx / 4) | 0) * CELL, CELL, CELL, (cw - size) * 0.5, (ch - size) * 0.5, size, size);
      }
    }
  }
  if (ex.flash > 0.03) {
    const maxAlpha = reduceFlash ? 0.22 : 1;
    ctx.fillStyle = `rgba(255,252,240,${(ex.flash * maxAlpha).toFixed(2)})`;
    ctx.fillRect(0, 0, cw, ch);
  }
}
