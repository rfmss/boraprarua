// EXPLODE cinematográfico — ExplodeDirector (v0.49.1)
// Motor das 7 novas folhas 4×4 (16 frames, 1280×1280 WebP anti-halo) em assets/explode/,
// com câmera, hitstop, SFX sincronizado, POV full-bleed na burca, quarto retrô anos 80 do Mallipe
// e letreiros na Bíblia 3D chapada no topo da tela.
// Zero alocação por frame: paletas, estrelas e prédios pré-calculados.
import { STAGE } from './constants.js';
import { EXPLODE_TIMELINES } from './explode-data.js';
import {
  preloadHeroCardAssets,
  warmHeroCardAssets,
  hasHeroCard,
  getHeroCardConfig,
  hasReadyCutinVideo,
  startCutinVideo,
  stopCutinVideo,
  isCutinVideoDone,
  drawHeroPresentationCard,
  drawCutinVideoFrame
} from './explode-card.js';

const CELL = 320;
// Margem transparente inferior exata (em px de 0..320) medida em cada célula das 7 folhas,
// para ancorar 100% dos elementos no mesmo chão (STAGE.floorY) sem ninguém flutuar!
const CELL_PAD_BOT = {
  luly: [70, 20, 20, 21, 23, 23, 24, 24, 28, 28, 28, 28, 31, 31, 31, 31],
  janeral: [34, 34, 34, 34, 32, 22, 25, 21, 18, 14, 13, 12, 20, 27, 27, 27],
  gostoso: [87, 71, 71, 41, 27, 17, 17, 17, 19, 18, 22, 25, 56, 62, 64, 63],
  fatima: [46, 41, 27, 26, 25, 26, 28, 30, 30, 31, 32, 32, 30, 35, 36, 46],
  dogs: [77, 49, 30, 65, 19, 10, 21, 42, 28, 40, 48, 48, 50, 50, 50, 50],
  mallipe: [6, 6, 0, 0, 4, 1, 0, 0, 2, 10, 0, 16, 5, 2, 5, 2],
  namastreze: [20, 21, 21, 20, 21, 20, 13, 17, 18, 16, 15, 25, 34, 34, 33, 40],
  singularidadeVfx: [75, 73, 58, 44, 12, 12, 12, 12, 12, 12, 12, 12, 88, 80, 79, 96]
};
const SHEET_FILES = {
  impacto: './assets/explode/fx-impacto.webp',
  explodeWord: './assets/explode/explode-word-sheet.webp?v=0.58.15',
  explodeWordSingularidade: './assets/explode/singularidade-explode-word-4x4.webp?v=0.58.16',
  explodeBgBlue: './assets/vfx/raios-fundo-azul.webp',
  explodeNuke: './assets/explode/explode-nuke-sheet.webp',
  luly: './assets/explode/luly-explode-jaula.webp',
  janeral: './assets/explode/janeral-explode-muro.webp',
  gostoso: './assets/explode/gostoso-explode-bandeira.webp',
  fatima: './assets/explode/fatima-explode-burca.webp',
  dogs: './assets/explode/dogs-explode-pix.webp',
  mallipe: './assets/explode/mallipe-explode-cama.webp',
  namastreze: './assets/explode/namastreze-explode-cinzas.webp',
  millipe: './assets/explode/milipe-explode-sheet.webp',
  millipeAbraco: './assets/sprites/milipe-abraco-bonitao.webp?v=0.58.3',
  singularidade4: './assets/sprites/singularidade-sheet-4.webp?v=0.58.16',
  singularidade5: './assets/sprites/singularidade-sheet-5.webp?v=0.58.16',
  singularidadeVfx: './assets/vfx/singularidade-vfx-4x4.webp?v=0.58.16'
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
  preloadHeroCardAssets();
}

export function initExplodeIntro(ex, { cardOnly = false } = {}) {
  if (!ex) return;
  if (!preloaded) preloadExplodeAssets();
  ex.cardHoldOnly = Boolean(cardOnly);
  if (cardOnly && hasHeroCard(ex.pid)) {
    warmHeroCardAssets(ex.pid);
    const cfg = getHeroCardConfig(ex.pid);
    ex.introPhase = 'card';
    ex.introTimer = 0;
    ex.cardDur = cfg.cardDuration || 132;
    ex.videoMax = cfg.videoMaxFrames || 215;
    return;
  }
  // No EXPLODE real, a Ficha/Card já foi exibida na seleção do lutador:
  // aqui entra DIRETO no Mini-Vídeo 3s anime -> emenda no EXPLODE do cenário!
  if (hasHeroCard(ex.pid)) {
    warmHeroCardAssets(ex.pid);
    const cfg = getHeroCardConfig(ex.pid);
    if (!cfg || !cfg.videoSrc) {
      ex.introPhase = 'main';
      ex.introTimer = 0;
      return;
    }
    ex.videoMax = cfg.videoMaxFrames || 215;
    if (hasReadyCutinVideo(ex.pid) && startCutinVideo(ex.pid)) {
      ex.introPhase = 'video';
      ex.introTimer = 0;
      return;
    }
    // Se o Blob do MP4 ainda estiver terminando o fetch (ex.: cold start ou ?explode=),
    // aguarda até 120 frames (~2.0s) antes de desistir e cair no 'main'.
    ex.introPhase = 'videoWait';
    ex.introTimer = 0;
    return;
  }
  ex.introPhase = 'main';
  ex.introTimer = 0;
}

export function stopExplodeIntro(ex) {
  if (!ex) return;
  if (ex.pid) stopCutinVideo(ex.pid);
  ex.introPhase = 'main';
  ex.introTimer = 0;
  ex.cardHoldOnly = false;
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
  CACHORROS: 'PYX_KARAMELO',
  MILIPE: 'MILLIPE',
  MARY: 'MILLIPE',
  ABRACO: 'MILLIPE_ABRACO',
  ABRAÇO: 'MILLIPE_ABRACO',
  MILLIPE_ABRACO: 'MILLIPE_ABRACO',
  SING: 'SINGULARIDADE',
  SINGULARITY: 'SINGULARIDADE'
};
export function resolveExplodeId(raw) {
  const id = String(raw || '').toUpperCase();
  return EXPLODE_TIMELINES[id] ? id : (EXPLODE_TIMELINES[ALIASES[id]] ? ALIASES[id] : '');
}
export function hasExplode(pid) { return Boolean(EXPLODE_TIMELINES[pid]); }
export function explodeDuration(pid) { return EXPLODE_TIMELINES[pid].total; }
export function getExplodeAftermath(pid) {
  const tl = pid ? EXPLODE_TIMELINES[pid] : null;
  return tl && tl.aftermath ? tl.aftermath : null;
}

function drawCell(ctx, name, idx, cx, bottom, size, scaleX = 1, scaleY = 1) {
  const img = getAsset(name);
  if (!img || !img._ready) return;
  const cellSz = Math.round((img.naturalWidth || 1280) / 4);
  const dw = size * scaleX;
  const dh = size * scaleY;
  ctx.drawImage(img, (idx % 4) * cellSz, ((idx / 4) | 0) * cellSz, cellSz, cellSz, cx - dw * 0.5, bottom - dh, dw, dh);
}

// Desenha a célula ancorando o ÚLTIMO PIXEL PINTADO exatamente em groundY (mesma gravidade em todo quadro!)
function drawCellGrounded(ctx, name, idx, cx, groundY, size, scaleX = 1, scaleY = 1) {
  const pads = CELL_PAD_BOT[name];
  const padPx = pads ? (pads[idx] || 0) * (size / CELL) * scaleY : 0;
  drawCell(ctx, name, idx, cx, groundY + padPx, size, scaleX, scaleY);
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
  if (ex.introPhase === 'card' || ex.introPhase === 'video' || ex.introPhase === 'videoWait') {
    ex.hideHero = true;
    ex.hideBiro = true;
    ex.dim = 0;
    ex.opaque = true;
    return;
  }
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
      case 'stageWide4x4':
        if (s.hideBiro) ex.hideBiro = true;
        if (s.hideHero) ex.hideHero = true;
        break;
      case 'burkaPov':
      case 'mallipeRoom':
      case 'comic2x2':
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

// ---- Eventos (shake/flash/biroDown/heroReveal/heroVictory/hitstop/cam/sfx) disparados no frame exato.
export function explodeTick(ex, onEvent) {
  ex.flash = (ex.flash || 0) * 0.76;

  // Fase 1 do Pre-Roll: Cartela de Apresentação estilo AFK Journey
  if (ex.introPhase === 'card') {
    ex.introTimer = (ex.introTimer || 0) + 1;
    if (ex.introTimer === 1) onEvent({ ev: 'sfx', id: 'whooshSpecial' });
    if (ex.introTimer === 12) onEvent({ ev: 'sfx', id: 'uiConfirm' });
    if (ex.cardHoldOnly) return;
    if (ex.introTimer >= (ex.cardDur || 102)) {
      if (hasReadyCutinVideo(ex.pid) && startCutinVideo(ex.pid)) {
        ex.introPhase = 'video';
        ex.introTimer = 0;
        onEvent({ ev: 'cutinSfx', pid: ex.pid });
        onEvent({ ev: 'shake' });
      } else {
        ex.introPhase = 'main';
        ex.introTimer = 0;
        ex.flash = 0.85;
      }
    }
    return;
  }

  // Micro-espera de buffer (<=2.0s) se o Blob do MP4 ainda estiver terminando de baixar
  if (ex.introPhase === 'videoWait') {
    ex.introTimer = (ex.introTimer || 0) + 1;
    if (hasReadyCutinVideo(ex.pid) && startCutinVideo(ex.pid)) {
      ex.introPhase = 'video';
      ex.introTimer = 0;
      return;
    }
    if (ex.introTimer >= 120) {
      ex.introPhase = 'main';
      ex.introTimer = 0;
    }
    return;
  }

  // Fase 2 do Pre-Roll: Mini-Vídeo 3s do Google Flow sincronizado (entra direto no EXPLODE!)
  if (ex.introPhase === 'video') {
    ex.introTimer = (ex.introTimer || 0) + 1;
    if (ex.introTimer === 1) {
      onEvent({ ev: 'cutinSfx', pid: ex.pid });
      onEvent({ ev: 'shake' });
    }
    const done = (ex.introTimer >= 18 && isCutinVideoDone(ex.pid)) || ex.introTimer >= (ex.videoMax || 215);
    if (done) {
      stopCutinVideo(ex.pid);
      ex.introPhase = 'main';
      ex.introTimer = 0;
      ex.flash = 1;
      onEvent({ ev: 'shake' });
    }
    return;
  }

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

export function drawExplodeWorldBack() {
  // Efeitos de solo integrados nas próprias folhas 4×4.
}

// ---- Camada de MUNDO NO ALVO (à frente do Biro, ATRÁS do Herói!):
// Garante coerência visual absoluta: PIX, jaula, escombros, bandeira, burca e cinzas
// cobrem/prendem o Biro mas NUNCA passam por cima do Herói!
export function drawExplodeWorldTarget(ctx, ex, hero, dummy) {
  const tl = EXPLODE_TIMELINES[ex.pid];
  if (!tl) return;
  const t = ex.timer;
  const floorY = STAGE.floorY;
  for (let i = 0; i < tl.steps.length; i++) {
    const s = tl.steps[i];
    if (t < s.t0 || t >= s.t1) continue;
    const p = (t - s.t0) / Math.max(1, s.t1 - s.t0);
    if (s.act === 'dropSeq') {
      const e = p * p; // aceleração gravitacional
      const dropH = s.dropH || 420;
      const targetGroundY = floorY + (s.groundDy || 0);
      const currGroundY = targetGroundY - dropH * (1 - e);
      ctx.fillStyle = `rgba(18, 12, 26, ${(0.12 + e * 0.34).toFixed(2)})`;
      ctx.beginPath();
      ctx.ellipse(dummy.x, floorY + 3, 24 + e * 56, 6 + e * 7, 0, 0, Math.PI * 2);
      ctx.fill();
      drawCellGrounded(ctx, s.sheet, cellAtStep(s, t), dummy.x, currGroundY, s.size || 240);
    } else if (s.act === 'meteorDrop') {
      const e = Math.pow(p, 1.45);
      const x = dummy.x + (s.offsetX || 250) * (1 - e);
      const y = floorY + (s.offsetY || -340) * (1 - e);
      const sz = (s.size0 || 155) + ((s.size1 || 295) - (s.size0 || 155)) * e;
      ctx.fillStyle = `rgba(12, 28, 16, ${(0.10 + e * 0.38).toFixed(2)})`;
      ctx.beginPath();
      ctx.ellipse(dummy.x, floorY + 3, 20 + e * 68, 5 + e * 9, 0, 0, Math.PI * 2);
      ctx.fill();
      drawCellGrounded(ctx, s.sheet, cellAtStep(s, t), x, y, sz);
    } else if (s.act === 'worldSeq') {
      const idx = cellAtStep(s, t);
      const shaking = s.shakeCells && s.shakeCells.indexOf(idx) !== -1;
      const sh = shaking ? Math.sin(t * 2.3) * (s.shakeAmt || 3.5) : 0;
      const cx = dummy.x + (s.dx || 0) + sh;
      let sx = 1;
      let sy = 1;
      const tt = t - s.t0;
      if (s.squash && tt < 7) {
        const sq = 1 - tt / 7;
        sx = 1 + sq * 0.16;
        sy = 1 - sq * 0.14;
      }
      const gY = floorY + (s.groundDy || 0);
      if (s.shadow) {
        ctx.fillStyle = 'rgba(18, 12, 26, 0.36)';
        ctx.beginPath();
        ctx.ellipse(cx, floorY + 3, 56, 10, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      drawCellGrounded(ctx, s.sheet, idx, cx, gY, s.size || 244, sx, sy);
    } else if (s.act === 'stageWide4x4') {
      // Folha 4x4 widescreen (16:9, ex.: 2048x1152 -> células 512x288) aterrada no piso STAGE.floorY cobrindo o palco!
      const img = getAsset(s.sheet);
      if (img && img._ready && img.naturalWidth > 0) {
        const idx = cellAtStep(s, t);
        const cellW = img.naturalWidth / 4;
        const cellH = img.naturalHeight / 4;
        const dw = s.width || 720;
        const dh = dw * (cellH / cellW);
        const cx = STAGE.width * 0.5 + (s.dx || 0);
        const footRatio = s.footRatio || 0.9306;
        const gY = floorY + (s.groundDy || 0);
        const dy = gY - dh * footRatio;
        if (s.shadow) {
          ctx.fillStyle = 'rgba(12, 14, 24, 0.30)';
          if (idx >= 10) {
            ctx.beginPath();
            ctx.ellipse(cx, floorY + 3, dw * 0.14, 7, 0, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.beginPath();
            ctx.ellipse(cx - dw * 0.31, floorY + 3, dw * 0.10, 6, 0, 0, Math.PI * 2);
            ctx.ellipse(cx + dw * 0.31, floorY + 3, dw * 0.10, 6, 0, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.drawImage(
          img,
          (idx % 4) * cellW,
          ((idx / 4) | 0) * cellH,
          cellW,
          cellH,
          cx - dw * 0.5,
          dy,
          dw,
          dh
        );
      }
    } else if (s.act === 'impactFx') {
      drawCell(ctx, 'impacto', cellAtStep(s, t), dummy.x + (s.dx || 0), floorY + (s.dy !== undefined ? s.dy : 24), s.size || 250);
    }
  }
}

// ---- Camada de MUNDO À FRENTE do Herói (apenas projéteis lançados da mão do herói: flySeq)
export function drawExplodeWorldFront(ctx, ex, hero, dummy) {
  const tl = EXPLODE_TIMELINES[ex.pid];
  if (!tl) return;
  const t = ex.timer;
  const floorY = STAGE.floorY;
  for (let i = 0; i < tl.steps.length; i++) {
    const s = tl.steps[i];
    if (s.act !== 'flySeq' || t < s.t0 || t >= s.t1) continue;
    const p = (t - s.t0) / Math.max(1, s.t1 - s.t0);
    const startX = hero.x + hero.facing * 56;
    const x = startX + (dummy.x - startX) * p;
    const arc = s.arc !== undefined ? s.arc : 52;
    const y = floorY - 56 - Math.sin(p * Math.PI) * arc;
    const sz = (s.size0 || 160) + ((s.size1 || 236) - (s.size0 || 160)) * p;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(hero.facing, 1);
    drawCell(ctx, s.sheet, cellAtStep(s, t), 0, sz * 0.45, sz);
    ctx.restore();
  }
}

// ---- Consequência permanente do EXPLODE na tela de Vitória (desenhada à frente do Biro e ATRÁS do Herói!)
export function drawExplodeAftermathWorld(ctx, aftermath, dummy) {
  if (!aftermath || aftermath.type !== 'world') return;
  const floorY = STAGE.floorY;
  const cx = dummy.x + (aftermath.dx || 0);
  if (aftermath.shadow) {
    ctx.fillStyle = 'rgba(18, 12, 26, 0.36)';
    ctx.beginPath();
    ctx.ellipse(cx, floorY + 3, 56, 10, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  drawCellGrounded(ctx, aftermath.sheet, aftermath.cell, cx, floorY + (aftermath.groundDy || 0), aftermath.size || 244);
}

const MALLIPE_AFTERMATH_STEP = { sheet: 'mallipe', cell: 15, lightsOutAt: 0 };

// ---- Consequência permanente em tela cheia (Quarto anos 80 do Mallipe com cama calma + corações pulsando!)
export function drawExplodeAftermathScreen(ctx, cw, ch, aftermath, tick) {
  if (!aftermath || aftermath.type !== 'mallipeRoom') return;
  MALLIPE_AFTERMATH_STEP.sheet = aftermath.sheet || 'mallipe';
  MALLIPE_AFTERMATH_STEP.cell = aftermath.cell !== undefined ? aftermath.cell : 15;
  drawMallipeRoom(ctx, cw, ch, MALLIPE_AFTERMATH_STEP, tick);
}

export function drawExplodeWorld(ctx, ex, hero, dummy) {
  drawExplodeWorldBack(ctx, ex, hero, dummy);
  drawExplodeWorldTarget(ctx, ex, hero, dummy);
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

// POV FULL-BLEED da Fátima: tecido da burca sangra além das 4 bordas da tela (zero almofada flutuando!)
// e o céu animado dia/noite aparece exclusivamente dentro da tela jali vazada!
function drawBurkaPov(ctx, cw, ch, s, t) {
  ctx.fillStyle = '#184d78';
  ctx.fillRect(0, 0, cw, ch);

  const breath = Math.sin(t * 0.20) * 3.5;
  // Escala full-bleed generosa para jogar os cantos arredondados da arte 100% fora do canvas (zero serrilhado em qualquer proporção!)
  const dw = Math.max(cw * 1.64, ch * 1.72);
  const dh = Math.max(ch * 1.82, dw * 0.92);
  const sx = (cw - dw) * 0.5;
  const sy = (ch - dh) * 0.5 + breath;

  // Janela do céu posicionada exatamente atrás da grade jali central
  const winW = dw * 0.48;
  const winH = dh * 0.46;
  const wx = (cw - winW) * 0.5;
  const wy = (ch - winH) * 0.5 + breath;

  const phase = (((t - s.t0) * 0.038) % 1);
  const skyIdx = (phase * SKY_N) | 0;

  ctx.save();
  ctx.beginPath();
  ctx.rect(wx, wy, winW, winH);
  ctx.clip();

  ctx.fillStyle = SKY_TOP[skyIdx];
  ctx.fillRect(wx, wy, winW, winH * 0.58);
  ctx.fillStyle = SKY_BOT[skyIdx];
  ctx.fillRect(wx, wy + winH * 0.55, winW, winH * 0.46);

  const ang = phase * Math.PI * 2;
  const night = Math.sin(ang) < 0;
  if (night) {
    ctx.fillStyle = '#F6F7F2';
    for (let i = 0; i < STARS.length; i++) {
      ctx.fillRect(wx + STARS[i][0] * winW, wy + STARS[i][1] * winH, 3, 3);
    }
  }

  const bx = wx + winW * 0.5 + Math.cos(ang) * winW * 0.40;
  const by = wy + winH * 0.68 - Math.sin(ang) * winH * 0.46;
  ctx.fillStyle = night ? '#E5E7E6' : '#FED501';
  ctx.beginPath();
  ctx.arc(bx, by, Math.min(winW, winH) * 0.11, 0, 6.2832);
  ctx.fill();

  ctx.fillStyle = night ? 'rgba(130, 150, 195, 0.25)' : 'rgba(246, 247, 242, 0.58)';
  for (let c = 0; c < 3; c++) {
    const cx = wx + ((phase * 380 + c * 130) % (winW + 90)) - 45;
    const cy = wy + winH * (0.22 + c * 0.14);
    ctx.beginPath();
    ctx.ellipse(cx, cy, 40, 12, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = '#101626';
  for (let i = 0; i < BUILD.length; i++) {
    const bh = winH * BUILD[i][1];
    ctx.fillRect(wx + BUILD[i][0] * winW, wy + winH - bh, winW * 0.13, bh);
  }
  ctx.restore();

  // Arte real da burca desenhada à mão por cima em full-bleed (furos jali 100% transparentes!)
  const idx = cellAtStep(s, t);
  const img = getAsset(s.sheet);
  if (img && img._ready) {
    ctx.drawImage(img, (idx % 4) * CELL, ((idx / 4) | 0) * CELL, CELL, CELL, sx, sy, dw, dh);
  }
}

// ---- Quarto Retrô Anos 80 do Mallipe (arquitetura 100% flat-color, cama aterrada no piso!)
const ROOM_SPARKS = [
  [0.14, 0.34, 0], [0.86, 0.32, 1], [0.18, 0.56, 2], [0.82, 0.54, 3], [0.26, 0.28, 4], [0.74, 0.26, 5]
];

function drawFlatHeart(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x, y + r * 0.9);
  ctx.bezierCurveTo(x - r * 1.4, y + r * 0.1, x - r * 1.2, y - r * 0.9, x, y - r * 0.25);
  ctx.bezierCurveTo(x + r * 1.2, y - r * 0.9, x + r * 1.4, y + r * 0.1, x, y + r * 0.9);
  ctx.closePath();
  ctx.fill();
}

function drawFlatStar4(ctx, x, y, r, color) {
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

function drawMallipeRoom(ctx, cw, ch, s, t) {
  const lightsOut = t >= (s.lightsOutAt || 81);
  const floorY = Math.round(ch * 0.69);

  // Parede do quarto retrô anos 80 (cores chapadas, sem gradiente!)
  ctx.fillStyle = lightsOut ? '#1a0a28' : '#3a1448';
  ctx.fillRect(0, 0, cw, floorY);

  // Faixas geométricas de papel de parede retrô anos 80
  const stripeY = Math.round(ch * 0.36);
  ctx.fillStyle = lightsOut ? '#2b0f3e' : '#561b66';
  ctx.fillRect(0, stripeY, cw, Math.round(ch * 0.14));
  ctx.fillStyle = lightsOut ? '#9c1c5a' : '#e03586';
  ctx.fillRect(0, stripeY, cw, 6);
  ctx.fillStyle = lightsOut ? '#1b89a8' : '#33d2f5';
  ctx.fillRect(0, stripeY + Math.round(ch * 0.14) - 5, cw, 5);

  // Quadro retrô decorativo na parede esquerda + janela neon à direita
  const picX = Math.round(cw * 0.08);
  const picY = Math.round(ch * 0.28);
  const picW = Math.round(cw * 0.13);
  const picH = Math.round(ch * 0.18);
  ctx.fillStyle = lightsOut ? '#421959' : '#FED501';
  ctx.fillRect(picX - 4, picY - 4, picW + 8, picH + 8);
  ctx.fillStyle = lightsOut ? '#12071c' : '#251038';
  ctx.fillRect(picX, picY, picW, picH);
  drawFlatHeart(ctx, picX + picW * 0.5, picY + picH * 0.52, picW * 0.18, lightsOut ? '#FD0002' : '#ff4d9e');

  const winX = Math.round(cw * 0.79);
  const winY = Math.round(ch * 0.26);
  const winW = Math.round(cw * 0.14);
  const winH = Math.round(ch * 0.22);
  ctx.fillStyle = lightsOut ? '#3c1854' : '#732987';
  ctx.fillRect(winX - 4, winY - 4, winW + 8, winH + 8);
  ctx.fillStyle = '#0c1026';
  ctx.fillRect(winX, winY, winW, winH);
  // Estrelinhas pela janela da cidade à noite
  ctx.fillStyle = '#FED501';
  ctx.fillRect(winX + winW * 0.24, winY + winH * 0.22, 3, 3);
  ctx.fillRect(winX + winW * 0.72, winY + winH * 0.30, 3, 3);
  ctx.fillRect(winX + winW * 0.48, winY + winH * 0.16, 2.5, 2.5);
  // Persiana neon
  ctx.fillStyle = lightsOut ? '#28113b' : '#4a1b61';
  for (let b = 0; b < 4; b++) {
    ctx.fillRect(winX, winY + Math.round(winH * (0.58 + b * 0.10)), winW, 3);
  }

  // Rodapé e piso do quarto
  ctx.fillStyle = lightsOut ? '#3b1552' : '#69257d';
  ctx.fillRect(0, floorY - 8, cw, 8);
  ctx.fillStyle = lightsOut ? '#12061c' : '#250c33';
  ctx.fillRect(0, floorY, cw, ch - floorY);
  // Tapete central retrô sob a cama
  ctx.fillStyle = lightsOut ? '#240b36' : '#471557';
  ctx.beginPath();
  ctx.moveTo(cw * 0.16, floorY + 14);
  ctx.lineTo(cw * 0.84, floorY + 14);
  ctx.lineTo(cw * 0.94, ch);
  ctx.lineTo(cw * 0.06, ch);
  ctx.closePath();
  ctx.fill();

  // Sombra da cama aterrada no piso do quarto (pés da cama sempre no mesmo chão!)
  const bedSize = Math.min(cw * 0.56, ch * 0.86);
  const bedCx = cw * 0.5;
  const bedFloorY = ch * 0.90;
  ctx.fillStyle = 'rgba(6, 2, 12, 0.52)';
  ctx.beginPath();
  ctx.ellipse(bedCx, bedFloorY - 4, bedSize * 0.42, bedSize * 0.068, 0, 0, Math.PI * 2);
  ctx.fill();

  // Arte da cama + Mallipe pulando e edredom sacudindo!
  // Close-ups (células 6 e 7: puxando o edredom / espiando) rodam em TELA CHEIA (cover, encostados na base — ZERO quadradinho flutuando!)
  const idx = cellAtStep(s, t);
  if (idx === 6 || idx === 7) {
    const img = getAsset(s.sheet);
    if (img && img._ready) {
      const cellSz = Math.round((img.naturalWidth || 1280) / 4);
      const zoom = idx === 6 ? 1.04 : 1.08;
      const drawW = Math.max(cw * 1.02, ch * 1.12) * zoom;
      const drawH = drawW;
      ctx.drawImage(
        img,
        (idx % 4) * cellSz,
        ((idx / 4) | 0) * cellSz,
        cellSz,
        cellSz,
        (cw - drawW) * 0.5,
        ch - drawH + (ch * 0.02),
        drawW,
        drawH
      );
    }
  } else if (idx === 5) {
    // Pulo na cama: ancorado rente à base inferior (ch) para nunca mostrar corte reto flutuando!
    const jumpSize = Math.min(cw * 0.72, ch * 0.96);
    drawCellGrounded(ctx, s.sheet, idx, bedCx, ch + 4, jumpSize);
  } else {
    const bounceY = (lightsOut && idx >= 8 && idx <= 14) ? Math.abs(Math.sin(t * 0.55)) * -5 : 0;
    drawCellGrounded(ctx, s.sheet, idx, bedCx, bedFloorY + bounceY, bedSize);
  }

  // Corações e estrelinhas neon pulsando quando a luz apaga e o edredom mexe!
  if (lightsOut) {
    for (let i = 0; i < ROOM_SPARKS.length; i++) {
      const sp = ROOM_SPARKS[i];
      const pulse = Math.sin(t * 0.22 + sp[2] * 1.4);
      if (pulse < -0.2) continue;
      const sx = cw * sp[0];
      const sy = ch * sp[1] - (pulse * 8);
      const r = 8 + pulse * 4;
      if (i % 2 === 0) drawFlatHeart(ctx, sx, sy, r, i % 4 === 0 ? '#FD0002' : '#ff4d9e');
      else drawFlatStar4(ctx, sx, sy, r * 1.15, i % 3 === 0 ? '#FED501' : '#33d2f5');
    }
  }
}

// ---- Bíblia de Identidade Visual 3D Extrudada Chapada (zero borda preta, zero sombra, zero itálico)
const BPR_PALETTES = {
  red: ['#FD0002', '#D70101', '#BE0000', '#F6F7F2'],
  yellow: ['#FED501', '#F1B600', '#DF9A00', '#FD0002'],
  green: ['#01B51E', '#009A1F', '#007F16', '#F6F7F2'],
  blue: ['#0034D0', '#002EB2', '#002497', '#F6F7F2']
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
  const slope = -0.070;

  const titleSize = compact
    ? Math.max(20, Math.round(ch * 0.062))
    : Math.max(24, Math.round(ch * 0.078));
  ctx.save();
  ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
  ctx.font = `900 ${titleSize}px ${fontStack}`;
  const measuredW = ctx.measureText(s.text).width;
  const bandW = Math.min(cw * 0.80, Math.max(compact ? 230 : 280, measuredW + 48));
  const bandH = compact ? Math.max(38, Math.round(ch * 0.105)) : Math.max(48, Math.round(ch * 0.135));
  const extX = compact ? 6 : 9;
  const extY = compact ? 5 : 7;

  ctx.translate(cw * 0.5 + slideX, ch * (s.yRatio || 0.16));

  const bx = -bandW * 0.5;
  const by = -bandH * 0.5 - (bandW * 0.5) * slope;
  drawBpr3D(ctx, bx, by, bandW, bandH, extX, extY, pal[0], pal[1], pal[2], slope);

  if (s.kicker) {
    const kSize = Math.max(10, Math.round(ch * 0.026));
    ctx.font = `900 ${kSize}px ${fontStack}`;
    const kw = Math.min(bandW * 0.84, ctx.measureText(s.kicker).width + 20);
    const kh = Math.max(16, Math.round(kSize * 1.32));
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

// ---- Camada de TELA (cartela AFK, mini-vídeo 3s, screenSeq, burkaPov, mallipeRoom, letreiros 3D, flash)
export function drawExplodeScreen(ctx, cw, ch, ex, reduceFlash = false) {
  if (ex.introPhase === 'card') {
    drawHeroPresentationCard(ctx, cw, ch, ex.pid, ex.introTimer || 0, ex.cardDur || 102, reduceFlash, Boolean(ex.cardHoldOnly));
    return;
  }
  if (ex.introPhase === 'video' || ex.introPhase === 'videoWait') {
    drawCutinVideoFrame(ctx, cw, ch, ex.pid, ex.introTimer || 0, ex.videoMax || 215, reduceFlash);
    return;
  }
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
      const baseSize = s.fill === 'cover'
        ? Math.max(cw, ch) * (s.coverScale || 1.06)
        : Math.min(cw, ch) * (s.sizeRatio || 0.94);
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
    } else if (s.act === 'comic2x2') {
      const img = getAsset(s.sheet);
      if (img && img._ready && img.naturalWidth > 0) {
        const localT = t - s.t0;
        let idx = s.cells[s.cells.length - 1];
        let acc = 0;
        let panelP = 0;
        for (let ci = 0; ci < s.cells.length; ci++) {
          const d = s.durs[ci] || 40;
          if (localT < acc + d) {
            idx = s.cells[ci];
            panelP = (localT - acc) / Math.max(1, d);
            break;
          }
          acc += d;
        }
        const pw = img.naturalWidth * 0.5;
        const ph = img.naturalHeight * 0.5;
        const col = idx % 2;
        const row = (idx / 2) | 0;
        const zoom = 1.0 + panelP * 0.06;
        const fit = Math.min((cw * 0.92) / pw, (ch * 0.88) / ph) * zoom;
        const dw = pw * fit;
        const dh = ph * fit;
        const dx = (cw - dw) * 0.5;
        const dy = (ch - dh) * 0.5;
        ctx.save();
        ctx.fillStyle = 'rgba(10, 20, 46, 0.86)';
        ctx.fillRect(0, 0, cw, ch);
        drawBpr3D(ctx, dx - 6, dy - 6, dw + 12, dh + 12, 8, 8, '#0034D0', '#002EB2', '#002497', 0);
        ctx.drawImage(img, col * pw, row * ph, pw, ph, dx, dy, dw, dh);
        ctx.restore();
      }
    } else if (s.act === 'mallipeRoom') {
      drawMallipeRoom(ctx, cw, ch, s, t);
    } else if (s.act === 'caption') {
      drawExplodeCaption(ctx, cw, ch, s, t);
    }
  }
  if (ex.flash > 0.03) {
    const maxAlpha = reduceFlash ? 0.22 : 1;
    ctx.fillStyle = `rgba(246,247,242,${(ex.flash * maxAlpha).toFixed(2)})`;
    ctx.fillRect(0, 0, cw, ch);
  }
}

// Abertura "EXPLODE!" limpa no tema 3D isométrico (100% contida na arena, zero corte nas bordas!)
// Quando o lutador ativo é o SINGULARIDADE, usa a folha cósmica exclusiva singularidade-explode-word-4x4.webp!
export function drawExplodeCalloutOverlay(ctx, cw, ch, timer, introDur = 54, reduceFlash = false, pid = '') {
  if (timer < 0 || timer >= introDur) return;
  const isSing = pid === 'SINGULARIDADE';
  const singImg = isSing ? getAsset('explodeWordSingularidade') : null;
  const useSing = Boolean(singImg && singImg._ready && singImg.naturalWidth > 0);
  const wordImg = useSing ? singImg : getAsset('explodeWord');
  const p = timer / Math.max(1, introDur);
  const bgAlpha = p < 0.14 ? (p / 0.14) * 0.78 : (p > 0.78 ? ((1 - p) / 0.22) * 0.78 : 0.78);
  ctx.save();
  // Scrim chapado #0A142E (ou vácuo cósmico #0D071C pro Singularidade!) mantendo a arena visível
  ctx.fillStyle = useSing
    ? `rgba(13, 7, 28, ${bgAlpha.toFixed(3)})`
    : `rgba(10, 20, 46, ${bgAlpha.toFixed(3)})`;
  ctx.fillRect(0, 0, cw, ch);

  if (wordImg && wordImg._ready && wordImg.naturalWidth > 0) {
    let wf;
    if (useSing) {
      // Singularidade 4×4 (16 frames): 0 buraco negro -> 1..5 "EXPLODE!" brilhando -> 6..15 estilhaçando em cristais cósmicos!
      if (p < 0.12) {
        wf = p < 0.06 ? 0 : 1;
      } else if (p < 0.64) {
        wf = 2 + Math.min(3, Math.floor(((p - 0.12) / 0.52) * 4));
      } else {
        wf = 6 + Math.min(9, Math.floor(((p - 0.64) / 0.36) * 10));
      }
    } else {
      // Padrão 4×4 (16 frames): 0..2 montando -> 3..9 "EXPLODE!" segurado -> 10..15 estilhaçando em cubos
      if (p < 0.14) {
        wf = Math.min(2, Math.floor((p / 0.14) * 3));
      } else if (p < 0.76) {
        wf = 3 + Math.min(6, Math.floor(((p - 0.14) / 0.62) * 7));
      } else {
        wf = 10 + Math.min(5, Math.floor(((p - 0.76) / 0.24) * 6));
      }
    }
    const wcw = wordImg.naturalWidth / 4;
    const wch = wordImg.naturalHeight / 4;
    // Proporção exata no limite da tela (1.00x contain; 1.18x pro Singularidade 1:1 pra preencher bem a tela 16:9 sem cortar!)
    const fitScale = Math.min(cw / wcw, ch / wch) * (useSing ? 1.16 : 1.0);
    const ww = wcw * fitScale;
    const wh = wch * fitScale;
    const alpha = p > 0.86 ? Math.max(0, (1 - p) / 0.14) : 1;
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = alpha;
    ctx.drawImage(
      wordImg,
      (wf % 4) * wcw,
      ((wf / 4) | 0) * wch,
      wcw,
      wch,
      (cw - ww) * 0.5,
      (ch - wh) * 0.5,
      ww,
      wh
    );
  }
  if (!reduceFlash && timer >= 8 && timer <= 14) {
    const fAlpha = (1 - (timer - 8) / 6) * 0.34;
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = `rgba(246, 247, 242, ${fAlpha.toFixed(3)})`;
    ctx.fillRect(0, 0, cw, ch);
  }
  ctx.restore();
}

// Explosão rápida de Bomba Atômica em TELA CHEIA na transição para a Seleção de Personagens!
export function drawExplodeNukeOutro(ctx, cw, ch, progress, reduceFlash = false) {
  const nukeImg = getAsset('explodeNuke');
  const p = Math.min(0.999, Math.max(0, progress));
  ctx.save();
  ctx.clearRect(0, 0, cw, ch);
  // Fundo escuro rápido no começo da detonação e transparente no fade-out para revelar o Elenco por baixo!
  const dimAlpha = p < 0.14 ? (p / 0.14) * 0.72 : (p < 0.52 ? 0.72 : Math.max(0, (1 - p) / 0.48) * 0.72);
  if (dimAlpha > 0.01) {
    ctx.fillStyle = `rgba(5, 7, 16, ${dimAlpha.toFixed(3)})`;
    ctx.fillRect(0, 0, cw, ch);
  }

  if (nukeImg && nukeImg._ready && nukeImg.naturalWidth > 0) {
    const nf = Math.min(15, Math.floor(p * 16));
    const ncw = nukeImg.naturalWidth / 4;
    const nch = nukeImg.naturalHeight / 4;
    const coverScale = Math.max(cw / ncw, ch / nch) * 1.12;
    const nw = ncw * coverScale;
    const nh = nch * coverScale;
    const shakeAmp = p >= 0.15 && p <= 0.65 ? (1 - (p - 0.15) / 0.50) * 9 : 0;
    const shakeX = shakeAmp ? Math.sin(p * 95) * shakeAmp : 0;
    const shakeY = shakeAmp ? Math.cos(p * 78) * shakeAmp * 0.7 : 0;
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = p > 0.76 ? Math.max(0, (1 - p) / 0.24) : 0.98;
    ctx.drawImage(
      nukeImg,
      (nf % 4) * ncw,
      ((nf / 4) | 0) * nch,
      ncw,
      nch,
      (cw - nw) * 0.5 + shakeX,
      ch - nh * 0.89 + shakeY,
      nw,
      nh
    );
  }

  // Clarão quente rápido no instante em que o Elenco aparece por baixo (p = 0.36..0.62)
  if (!reduceFlash && p >= 0.34 && p <= 0.64) {
    const fl = Math.sin(((p - 0.34) / 0.30) * Math.PI) * 0.70;
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = `rgba(255, 244, 212, ${fl.toFixed(3)})`;
    ctx.fillRect(0, 0, cw, ch);
  }
  ctx.restore();
}
