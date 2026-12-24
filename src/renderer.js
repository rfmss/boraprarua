// Rellik Fight v0.6 — Renderizador Zero-GC:
// - Hero: Fall Guy Autoral no estilo "Balão" (feijão gordinho sem contornos internos, membros curtos que esticam na pancada, rostinho simpático próprio)
// - Especial: Mega Optic Blast (Ciclope / MvC2) — 48 HITS + metamorfose de ida e volta + olhos arregalados!
// - Camada Acetato estilo Fiona Staples: torcida firme no chão (sem pular!), caramelo abanando o rabo e Mesa de Bar com cerveja & bolinhos de feijoada que chacoalha a cada pancada!

import { DEFAULT_STAGE_ID, INTRO_FIGHT_FRAMES, INTRO_TITLE_FRAMES, PALETTE, ROUND_TIME_SECONDS, STAGE, STAGES, STAGE_BY_ID } from './constants.js';
import { CHARACTER_ENDINGS } from './arcade.js';
import { getDifficultyProfile } from './ai.js';
import { CharacterRigRenderer, CHARACTER_SKINS, drawPalestineFlag, drawBrazilFlag } from './character-rig.js';
import { SpriteSheetManager } from './sprite-sheet.js';
import {
  hasExplode,
  explodeFlags,
  getExplodeAftermath,
  drawExplodeWorldBack,
  drawExplodeWorldTarget,
  drawExplodeWorldFront,
  drawExplodeAftermathWorld,
  drawExplodeAftermathScreen,
  drawExplodeScreen,
  drawExplodeCalloutOverlay
} from './explode-director.js';
import {
  drawBiroBurningFx,
  drawBurkaTrapOnBiro,
  drawExplodeFinisher,
  drawHeartShape,
  drawJaneralSelfieOverlay,
  drawMallipeSpecialClosesOverlay,
  drawNamastrezeFighter,
  drawProjectileSpriteCell,
  drawPyxKarameloDuo,
  drawRosterCloseup,
  drawRosterSuperArena,
  drawRosterSuperBackdrop,
  drawSpecialProjectile
} from './roster-fx.js';

// Puffs pré-alocados da dissipação em anel oval estilo Capcom (Zero-GC!)
const STAR_BURST_PUFFS = [
  { a: -1.55, r: 1.08, ox: 0.04, oy: -0.05 },
  { a: -0.62, r: 0.96, ox: 0.08, oy: 0.02 },
  { a: 0.22,  r: 0.90, ox: -0.04, oy: 0.06 },
  { a: 1.06,  r: 1.04, ox: 0.05, oy: 0.04 },
  { a: 2.00,  r: 1.02, ox: -0.06, oy: 0.05 },
  { a: 2.86,  r: 0.92, ox: -0.05, oy: -0.04 },
  { a: -2.40, r: 1.06, ox: -0.04, oy: -0.06 }
];

// Posições normalizadas das lampadinhas no varal do toldo de assets/stage-barzinho.webp
const BAR_BULBS = [
  [0.106, 0.518], [0.134, 0.525], [0.163, 0.514], [0.204, 0.522],
  [0.244, 0.515], [0.281, 0.524], [0.304, 0.516], [0.335, 0.506],
  [0.362, 0.512], [0.388, 0.508], [0.486, 0.515], [0.514, 0.528],
  [0.542, 0.534], [0.576, 0.541]
];

// Geometria exata da Camada Acetato (Teatrinho de Papel — estilo Fiona Staples)
const ACETATE_PARTS = {
  crowdLeft: {
    x: 42, yBase: 381, w: 214, h: 158,
    arm: {
      pivotBaseX: 0.8780, pivotBaseY: 0.2460,
      rectW: 0.1333, rectH: 0.2684,
      pivotPartX: 0.0850, pivotPartY: 0.9167
    }
  },
  crowdRight: {
    x: 582, yBase: 366, w: 216, h: 169,
    arm: {
      pivotBaseX: 0.9180, pivotBaseY: 0.2280,
      rectW: 0.0917, rectH: 0.2427,
      pivotPartX: 0.5827, pivotPartY: 0.9396
    }
  },
  barTable: {
    x: 342, yBase: 374, w: 86, h: 110
  }
};

function drawRoundedRect(ctx, x, y, w, h, r) {
  const rr = Math.min(r, w * 0.5, h * 0.5);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

function drawFourPointStar(ctx, x, y, outerR, innerR, rot) {
  ctx.save();
  ctx.translate(x, y);
  if (rot) ctx.rotate(rot);
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const a = (i * Math.PI) / 4;
    const px = Math.cos(a) * r;
    const py = Math.sin(a) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawCapsuleLimb(ctx, x1, y1, x2, y2, thickness, fill, outline) {
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = outline;
  ctx.lineWidth = thickness + 8;
  ctx.stroke();

  ctx.strokeStyle = fill;
  ctx.lineWidth = thickness;
  ctx.stroke();
}

/**
 * Ponte convexa/suave da membrana do balão envolvendo duas massas (sem estrangular pescoço/cintura!).
 * Com pinch levemente negativo (-0.05), cria o volume gordinho contínuo de um Fall Guy!
 */
function fillBeanBridge(ctx, x1, y1, r1, x2, y2, r2, bulge) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const dist = Math.hypot(dx, dy);
  if (dist < 0.5) return;

  const angle = Math.atan2(dy, dx);
  const sinA = Math.max(-0.92, Math.min(0.92, (r1 - r2) / dist));
  const spread = Math.acos(sinA);

  const a1 = angle + spread;
  const a2 = angle - spread;

  const p1x = x1 + Math.cos(a1) * r1;
  const p1y = y1 + Math.sin(a1) * r1;
  const p2x = x2 + Math.cos(a1) * r2;
  const p2y = y2 + Math.sin(a1) * r2;

  const p3x = x2 + Math.cos(a2) * r2;
  const p3y = y2 + Math.sin(a2) * r2;
  const p4x = x1 + Math.cos(a2) * r1;
  const p4y = y1 + Math.sin(a2) * r1;

  const midX = (x1 + x2) * 0.5;
  const midY = (y1 + y2) * 0.5;
  const k = bulge !== undefined ? bulge : -0.05; // Negativo = barriguinha fofa sem pescoço!
  const c1x = (p1x + p2x) * 0.5 + (midX - (p1x + p2x) * 0.5) * k;
  const c1y = (p1y + p2y) * 0.5 + (midY - (p1y + p2y) * 0.5) * k;
  const c2x = (p3x + p4x) * 0.5 + (midX - (p3x + p4x) * 0.5) * k;
  const c2y = (p3y + p4y) * 0.5 + (midY - (p3y + p4y) * 0.5) * k;

  ctx.beginPath();
  ctx.moveTo(p1x, p1y);
  ctx.quadraticCurveTo(c1x, c1y, p2x, p2y);
  ctx.lineTo(p3x, p3y);
  ctx.quadraticCurveTo(c2x, c2y, p4x, p4y);
  ctx.closePath();
  ctx.fill();
}

function strokeBalloonSegment(ctx, x1, y1, x2, y2, width) {
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

/**
 * Ossatura mínima articulada de brinquedo (2 ossinhos por membro: Ombro->Cotovelo->Pulso / Quadril->Joelho->Tornozelo).
 * Calcula a junta (cotovelo/joelho) por cinemática inversa 2D (Zero-GC, grava direto em outObj!).
 * bendDir: +1 dobra pra frente (joelho), -1 dobra pra trás/baixo (cotovelo).
 */
function solveTwoBone(sx, sy, ex, ey, l1, l2, bendDir, outXKey, outYKey, target) {
  const dx = ex - sx;
  const dy = ey - sy;
  const rawDist = Math.hypot(dx, dy) || 0.001;
  // Se esticou muito (golpe elástico!), acompanha esticando proporcionalmente os 2 ossinhos
  const maxReach = l1 + l2;
  let a = l1;
  let b = l2;
  let dist = rawDist;
  if (rawDist > maxReach * 0.98) {
    const scale = rawDist / (maxReach * 0.98);
    a *= scale;
    b *= scale;
  } else if (rawDist < Math.abs(l1 - l2) + 2) {
    dist = Math.abs(l1 - l2) + 2;
  }

  const baseAngle = Math.atan2(dy, dx);
  const cosAngle = Math.max(-1, Math.min(1, (a * a + dist * dist - b * b) / (2 * a * dist)));
  const offset = Math.acos(cosAngle) * bendDir;
  const jointAngle = baseAngle + offset;

  target[outXKey] = sx + Math.cos(jointAngle) * a;
  target[outYKey] = sy + Math.sin(jointAngle) * a;
}

/**
 * Desenha uma MÃO / PUNHO FECHADO morfo no estilo balão (usada na Passada 1 com pad e na Passada 2 sem pad!).
 * Presente sempre na ponta dos dois braços (ossatura de brinquedo) e cresce conforme a potência do golpe!
 */
function fillMorphHand(ctx, x, y, angle, size, pad) {
  const s = size;
  const p = pad || 0;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);

  // Palma/punho fechado parrudo
  drawRoundedRect(ctx, -s * 0.56 - p, -s * 0.64 - p, s * 1.42 + p * 2, s * 1.28 + p * 2, s * 0.54 + p);
  ctx.fill();

  // Polegarzinho dobrado em cima marcando a silhueta clara de mão fechada!
  ctx.beginPath();
  ctx.ellipse(s * 0.06, -s * 0.62, s * 0.42 + p, s * 0.28 + p, -0.22, 0, Math.PI * 2);
  ctx.fill();

  // Nós frontais dos dedos
  ctx.beginPath();
  ctx.ellipse(s * 0.68, -s * 0.22, s * 0.26 + p, s * 0.32 + p, 0, 0, Math.PI * 2);
  ctx.ellipse(s * 0.68, s * 0.20, s * 0.24 + p, s * 0.30 + p, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

/**
 * Desenha um PÉ MORFO (calcanhar + arco + bico dos dedos + sola) no estilo balão!
 * Presente sempre na ponta das duas pernas (ossatura de brinquedo) e cresce conforme a potência do chute!
 */
function fillMorphFoot(ctx, x, y, angle, size, pad) {
  const s = size;
  const p = pad || 0;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);

  // Calcanhar arredondado atrás
  ctx.beginPath();
  ctx.arc(-s * 0.42, -s * 0.14, s * 0.46 + p, 0, Math.PI * 2);
  ctx.fill();

  // Sola horizontal firme apontando pra frente (+X) com bico arredondado
  drawRoundedRect(ctx, -s * 0.72 - p, -s * 0.52 - p, s * 1.62 + p * 2, s * 0.86 + p * 2, s * 0.40 + p);
  ctx.fill();

  // Ponta gordinha dos dedos na frente
  ctx.beginPath();
  ctx.ellipse(s * 0.72, -s * 0.04, s * 0.44 + p, s * 0.38 + p, -0.10, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

// =========================================================
// OBJETO DE POSE ÚNICO (ZERO-GC) — FALL GUY AUTORAL NO BALÃO
// 3 pontos internos bem sobrepostos formam um feijão gordinho único que dobra em C/S!
// =========================================================
const POSE = {
  // Centros internos do feijão (bem próximos para formar pílula gordinha contínua!)
  topX: 3, topY: -96, topR: 26,
  midX: 1, midY: -69, midR: 30,
  botX: -1, botY: -41, botR: 30,

  // Campos legados para o Dummy cinza
  bodyX: 0, bodyY: -66, bodyTilt: 0, bodyW: 54, bodyH: 88,

  // Bracinhos e perninhas curtos e gordinhos (que esticam como borracha ao bater/chutar!)
  baSx: -12, baSy: -72, baCx: -14, baCy: -62, baEx: 8,  baEy: -58,
  faSx: 14,  faSy: -70, faCx: 20,  faCy: -62, faEx: 27, faEy: -66,
  blSx: -12, blSy: -30, blCx: -15, blCy: -18, blEx: -16, blEy: -9,
  flSx: 12,  flSy: -30, flCx: 15,  flCy: -18, flEx: 17,  flEy: -9,

  faW: 15, baW: 14, flW: 17, blW: 15,
  // Ossatura mínima: mãozinhas e pézinhos SEMPRE presentes nas 4 extremidades (crescem no golpe!)
  baHandSize: 10.5, baHandAngle: 0,
  faHandSize: 11.5, faHandAngle: -0.25,
  blFootSize: 12.0, blFootAngle: 0,
  flFootSize: 12.5, flFootAngle: 0,
  attackEnd: 'none', // 'none' | 'hand' | 'foot'
  attackEndSize: 0,
  attackEndAngle: 0,

  isJumpBall: false,
  ballAngle: 0,
  opticMorph: 0, // 0 = normal, 0..1 = virando canhão Rage, -1..0 = voltando metamórfico!
  face: 'normal' // 'normal' | 'blink' | 'focus' | 'effort' | 'wide' | 'hurt' | 'relief'
};

// Curva de 3 estados (The Animator's Survival Kit):
// Startup -> Negativo (Antecipação/Inércia) | Active -> +1.08 (Extremo elástico) | Recovery -> 0 (Assentamento)
function computeThreeStateFactor(moveFrame, m) {
  if (moveFrame < m.startup) {
    const t = moveFrame / Math.max(1, m.startup);
    return -Math.sin(t * Math.PI * 0.5) * 0.72;
  }
  if (moveFrame < m.startup + m.active) {
    const t = (moveFrame - m.startup) / Math.max(1, m.active);
    return 1.08 - t * 0.10;
  }
  const t = Math.min(1, (moveFrame - m.startup - m.active) / Math.max(1, m.recovery));
  return (1 - t) * (1 - t) * 0.82;
}

function computePose(fighter, tick) {
  const p = POSE;
  const phaseOffset = fighter.isDummy ? 1.8 : 0;
  const breath = Math.sin(tick * 0.1 + phaseOffset);
  const idleBob = breath * 3.2;
  const lagBob = Math.sin(tick * 0.1 + phaseOffset - 0.5) * 2.8;
  const velDrag = Math.max(-9, Math.min(9, -fighter.vx * fighter.facing * 0.55));

  // === CORPO BASE: FEIJÃO GORDINHO FALL GUY (BASE CHEINHA + TOPO REDONDINHO SEM PESCOÇO) ===
  p.botX = -1;
  p.botY = -41 + idleBob * 0.4;
  p.botR = 30;

  p.midX = 1 + velDrag * 0.2;
  p.midY = -69 + idleBob * 0.85;
  p.midR = 30;

  p.topX = 3 + velDrag * 0.4;
  p.topY = -96 + lagBob;
  p.topR = 26;

  // Dummy legacy
  p.bodyX = 0; p.bodyY = -66 + idleBob; p.bodyTilt = 0.04; p.bodyW = 54; p.bodyH = 88;

  // Bracinhos e perninhas curtinhos com ossatura mínima (cotovelo/joelho + mãozinhas e pézinhos!)
  p.baSx = p.midX - 12; p.baSy = p.midY - 3; p.baEx = 10; p.baEy = -60 + idleBob;
  p.faSx = p.midX + 12; p.faSy = p.midY - 2; p.faEx = 27; p.faEy = -68 + lagBob;
  p.blSx = p.botX - 11; p.blSy = p.botY + 12; p.blEx = -16; p.blEy = -6;
  p.flSx = p.botX + 11; p.flSy = p.botY + 12; p.flEx = 18;  p.flEy = -6;
  p.faW = 15; p.baW = 14; p.flW = 17; p.blW = 15;
  p.baHandSize = 10.5; p.baHandAngle = -0.15;
  p.faHandSize = 11.5; p.faHandAngle = -0.35;
  p.blFootSize = 12.0; p.blFootAngle = 0;
  p.flFootSize = 12.5; p.flFootAngle = 0;
  p.attackEnd = 'none';
  p.attackEndSize = 0;
  p.attackEndAngle = 0;

  p.isJumpBall = false;
  p.ballAngle = 0;
  p.opticMorph = 0;
  p.face = (tick % 200 > 193) ? 'blink' : 'normal';

  // === DASH (3 estados: Inércia -> Feijão Torpedo -> Freio) ===
  if (fighter.state === 'DASH') {
    const total = fighter.dashForward ? 12 : 11;
    const t = Math.min(1, fighter.stateFrame / total);
    p.face = 'effort';

    if (fighter.dashForward) {
      if (t < 0.25) {
        p.botX = 12; p.botY = -40; p.botR = 30;
        p.midX = 4;  p.midY = -65; p.midR = 29;
        p.topX = -6; p.topY = -90; p.topR = 25;
      } else if (t < 0.72) {
        p.botX = -12; p.botY = -44; p.botR = 28;
        p.midX = 12;  p.midY = -62; p.midR = 29;
        p.topX = 30;  p.topY = -78; p.topR = 25;
        p.faEx = 44;  p.faEy = -66; p.faCx = 28; p.faCy = -64;
        p.baEx = -26; p.baEy = -56; p.baCx = -12; p.baCy = -60;
        p.blEx = -32; p.blEy = -12; p.blCx = -22; p.blCy = -26;
        p.flEx = 10;  p.flEy = -9;  p.flCx = 4;   p.flCy = -24;
      } else {
        p.botX = -2; p.botY = -39; p.botR = 31;
        p.midX = 14; p.midY = -66; p.midR = 30;
        p.topX = 22; p.topY = -92; p.topR = 26;
        p.flEx = 26; p.flEy = -9;  p.flCx = 16; p.flCy = -22;
        p.blEx = -18; p.blEy = -9;
      }
    } else {
      const arc = Math.sin(t * Math.PI);
      p.botX = -10 * arc; p.botY = -44 - arc * 10; p.botR = 29;
      p.midX = -18 * arc; p.midY = -70 - arc * 9;  p.midR = 29;
      p.topX = -14 * arc + (t > 0.7 ? 8 : -6); p.topY = -96 - arc * 6; p.topR = 25;
      p.faEx = 18; p.faEy = -68; p.baEx = -26; p.baEy = -62;
      p.flEx = 14; p.flEy = -14 - arc * 9; p.blEx = -24; p.blEy = -18 - arc * 10;
    }
    p.faSx = p.midX + 12; p.faSy = p.midY - 2;
    p.baSx = p.midX - 10; p.baSy = p.midY - 2;
    p.flSx = p.botX + 10; p.flSy = p.botY + 10;
    p.blSx = p.botX - 10; p.blSy = p.botY + 10;
    return p;
  }

  // === ROLL KOF ===
  if (fighter.state === 'ROLL') {
    p.isJumpBall = true;
    p.bodyY = -34;
    p.ballAngle = tick * 0.58 * (fighter.rollDir * fighter.facing);
    p.face = 'focus';
    return p;
  }

  // === WALK (Passadinha fofa de Fall Guy com inclinação e quique!) ===
  if (fighter.state === 'WALK') {
    const t = tick * 0.30;
    const stride = Math.sin(t) * 16;
    const lift = Math.abs(Math.cos(t)) * 6.5;
    const forward = fighter.vx * fighter.facing > 0;
    const lean = forward ? 9 : -7;

    p.botX = 0; p.botY = -40 - lift * 0.55; p.botR = 30;
    p.midX = lean * 0.6; p.midY = -68 - lift * 0.9; p.midR = 30;
    p.topX = lean * 1.1; p.topY = -95 - Math.abs(Math.cos(t - 0.3)) * 6; p.topR = 26;

    p.bodyY = -64 - lift * 0.5;
    p.bodyTilt = forward ? 0.14 : -0.1;

    p.blSx = p.botX - 10; p.blSy = p.botY + 10;
    p.blEx = -stride; p.blEy = -6 - Math.max(0, -stride * 0.45);
    p.blFootAngle = -stride * 0.018;

    p.flSx = p.botX + 10; p.flSy = p.botY + 10;
    p.flEx = stride; p.flEy = -6 - Math.max(0, stride * 0.45);
    p.flFootAngle = stride * 0.018;

    p.baSx = p.midX - 12; p.baSy = p.midY - 2;
    p.baEx = 6 - stride * 0.45; p.baEy = -60;

    p.faSx = p.midX + 12; p.faSy = p.midY - 2;
    p.faEx = 26 + stride * 0.45; p.faEy = -66;
    return p;
  }

  // === CROUCH (Feijão achatado e bem gordinho perto do chão!) ===
  if (fighter.state === 'CROUCH') {
    p.botX = -3; p.botY = -30; p.botR = 32;
    p.midX = 4;  p.midY = -50; p.midR = 31;
    p.topX = 10; p.topY = -72; p.topR = 26;
    p.bodyY = -44; p.bodyH = 66; p.bodyW = 60; p.bodyTilt = 0.16;

    p.blSx = -14; p.blSy = -22; p.blCx = -18; p.blCy = -14; p.blEx = -20; p.blEy = -8;
    p.flSx = 12;  p.flSy = -22; p.flCx = 18;  p.flCy = -14; p.flEx = 21;  p.flEy = -8;
    p.baSx = -4;  p.baSy = -52; p.baCx = 6;   p.baCy = -44; p.baEx = 16;  p.baEy = -46;
    p.faSx = 14;  p.faSy = -52; p.faCx = 22;  p.faCy = -46; p.faEx = 28;  p.faEy = -52;
    return p;
  }

  // === JUMP (Bolinha giratória cel-shaded + giro turbo ciano no Super Jump!) ===
  if (fighter.state === 'JUMP') {
    const spinDir = fighter.vx * fighter.facing < -0.5 ? -1 : 1;
    const spinSpeed = fighter.isSuperJumping ? 0.58 : 0.42;
    p.isJumpBall = true;
    p.bodyY = -58;
    p.bodyW = 58;
    p.bodyH = 58;
    p.ballAngle = fighter.stateFrame * spinSpeed * spinDir;
    p.face = 'focus';
    return p;
  }

  // === HITSTUN (Feijão entorta em C-curve dramática!) ===
  if (fighter.state === 'HITSTUN') {
    p.botX = 4;   p.botY = -40; p.botR = 29;
    p.midX = -10; p.midY = -68; p.midR = 30;
    p.topX = -22; p.topY = -94; p.topR = 25;
    p.bodyX = -10; p.bodyY = -66; p.bodyTilt = -0.34;

    p.baSx = -16; p.baSy = -72; p.baCx = -28; p.baCy = -82; p.baEx = -36; p.baEy = -92;
    p.faSx = -2;  p.faSy = -72; p.faCx = 12;  p.faCy = -86; p.faEx = 22;  p.faEy = -98;
    p.blSx = -4;  p.blSy = -28; p.blCx = -16; p.blCy = -18; p.blEx = -20; p.blEy = -8;
    p.flSx = 10;  p.flSy = -28; p.flCx = 14;  p.flCy = -18; p.flEx = 16;  p.flEy = -8;
    p.face = 'hurt';
    return p;
  }

  // === BLOCK / GUARD ===
  if (fighter.state === 'BLOCKSTUN' || fighter.guardActive) {
    const low = fighter.guardCrouching;
    p.botX = -4; p.botY = low ? -30 : -40; p.botR = 31;
    p.midX = -4; p.midY = low ? -50 : -67; p.midR = 30;
    p.topX = -5; p.topY = low ? -72 : -93; p.topR = 26;
    p.bodyY = low ? -44 : -64; p.bodyH = low ? 66 : 84; p.bodyTilt = -0.1;

    p.baSx = -6; p.baSy = low ? -50 : -70; p.baCx = 10; p.baCy = low ? -50 : -70; p.baEx = 22; p.baEy = low ? -56 : -84;
    p.faSx = 6;  p.faSy = low ? -48 : -68; p.faCx = 18; p.faCy = low ? -48 : -68; p.faEx = 26; p.faEy = low ? -62 : -90;
    p.face = 'focus';
    return p;
  }

  // === KNOCKDOWN (Feijão deitado amassadinho!) ===
  if (fighter.state === 'KNOCKDOWN') {
    p.topX = -32; p.topY = -24; p.topR = 23;
    p.midX = -4;  p.midY = -26; p.midR = 26;
    p.botX = 24;  p.botY = -24; p.botR = 25;
    p.bodyX = -12; p.bodyY = -24; p.bodyW = 86; p.bodyH = 44; p.bodyTilt = -0.08;

    p.baSx = -14; p.baSy = -24; p.baCx = -28; p.baCy = -16; p.baEx = -40; p.baEy = -12;
    p.faSx = 4;   p.faSy = -28; p.faCx = 16;  p.faCy = -22; p.faEx = 26;  p.faEy = -16;
    p.blSx = 22;  p.blSy = -20; p.blCx = 34;  p.blCy = -14; p.blEx = 44;  p.blEy = -10;
    p.flSx = 24;  p.flSy = -24; p.flCx = 36;  p.flCy = -22; p.flEx = 46;  p.flEy = -20;
    p.face = 'hurt';
    return p;
  }

  // === ATTACK (Membros curtos que ESTICAM COMO BORRACHA + 3 estados do Animator's Survival Kit!) ===
  if (fighter.state === 'ATTACK' && fighter.currentMove) {
    const m = fighter.currentMove;
    const isStartup = fighter.moveFrame < m.startup;
    const isActive = fighter.moveFrame >= m.startup && fighter.moveFrame < m.startup + m.active;
    const k = computeThreeStateFactor(fighter.moveFrame, m);
    const posK = Math.max(0, k);
    p.face = (m.damage >= 75 || m.isLauncher) ? 'effort' : 'focus';

    switch (m.pose) {
      case 'punchLight':
        // Soco FRACO: mãozinha morfa compacta (size ~15)
        p.botX = -1 + k * 4;
        p.midX = 3 + k * 9;  p.midY = -69 - posK * 2;
        p.topX = 6 + k * 12; p.topY = -96 - posK * 2;
        p.faSx = p.midX + 12; p.faSy = p.midY - 6;
        p.faCx = p.midX + 16 + k * 24; p.faCy = -82;
        p.faEx = 26 + k * 54; p.faEy = -84;
        p.faW = 16;
        if (posK > 0.15) {
          p.attackEnd = 'hand';
          p.attackEndSize = 11 + posK * 5.5; // Fraco: ~16.5
          p.attackEndAngle = 0;
        }
        p.baEx = -6 - posK * 12; p.baEy = -62;
        break;

      case 'punchMedium':
        // Soco MÉDIO: mão morfa visivelmente maior (size ~23)
        p.botX = -1 + k * 6;
        p.midX = 4 + k * 14; p.midY = -69 - posK * 3;
        p.topX = 7 + k * 17; p.topY = -96;
        p.faSx = p.midX + 12; p.faSy = p.midY - 6;
        p.faCx = p.midX + 18 + k * 28; p.faCy = -86;
        p.faEx = 26 + k * 60; p.faEy = -90;
        p.faW = 18;
        if (posK > 0.15) {
          p.attackEnd = 'hand';
          p.attackEndSize = 14 + posK * 9.5; // Médio: ~23.5
          p.attackEndAngle = -0.10;
        }
        p.baEx = -14 - posK * 14; p.baEy = -64;
        break;

      case 'punchHeavy':
        // Soco FORTE: MÃOZONA / PUNHO GIGANTE (size ~32) sem nenhum traço colorido por cima!
        p.botX = k * 7; p.botY = -41 + (isStartup ? 5 : 0);
        p.midX = k * 18; p.midY = -68 + (isStartup ? 7 : -3);
        p.topX = k * 22; p.topY = -94 + (isStartup ? 8 : -3);
        p.faSx = p.midX + 12; p.faSy = p.midY - 6;
        p.faCx = p.midX + 18 + k * 34; p.faCy = -82;
        p.faEx = 24 + k * 68; p.faEy = -84;
        p.faW = 20;
        if (posK > 0.12) {
          p.attackEnd = 'hand';
          p.attackEndSize = 17 + posK * 15.0; // Forte: ~32!
          p.attackEndAngle = 0;
        }
        p.baSx = p.midX - 10; p.baSy = p.midY - 4;
        p.baEx = -18 - posK * 16; p.baEy = -66;
        break;

      case 'kickLight':
        // Chute FRACO: pézinho morfo compacto (size ~15)
        p.botX = -1 + k * 4;
        p.midX = -2 - k * 9; p.midY = -69;
        p.topX = -4 - k * 13; p.topY = -96;
        p.flSx = p.botX + 10; p.flSy = p.botY + 8;
        p.flCx = 14 + k * 26; p.flCy = -26;
        p.flEx = 22 + k * 56; p.flEy = -26;
        p.flW = 17;
        if (posK > 0.15) {
          p.attackEnd = 'foot';
          p.attackEndSize = 11 + posK * 5.5; // Fraco: ~16.5
          p.attackEndAngle = -Math.PI * 0.42; // Sola pra frente, bico pra cima!
        }
        break;

      case 'kickMedium':
        // Chute MÉDIO: pé morfo maior (size ~23)
        p.botX = 2 + k * 7;
        p.midX = -4 - k * 12; p.midY = -69;
        p.topX = -8 - k * 16; p.topY = -96;
        p.flSx = p.botX + 10; p.flSy = p.botY + 4;
        p.flCx = 16 + k * 30; p.flCy = -46;
        p.flEx = 24 + k * 62; p.flEy = -58;
        p.flW = 19;
        if (posK > 0.15) {
          p.attackEnd = 'foot';
          p.attackEndSize = 14 + posK * 9.5; // Médio: ~23.5
          p.attackEndAngle = -Math.PI * 0.58;
        }
        break;

      case 'kickHeavy':
        // Chute FORTE / Lançador: PEZÃO GIGANTE pra cima (size ~31)!
        p.botX = 4 + k * 9; p.botY = -41 - posK * 8 + (isStartup ? 7 : 0);
        p.midX = -5 - k * 14; p.midY = -69 - posK * 7 + (isStartup ? 8 : 0);
        p.topX = -12 - k * 18; p.topY = -95 - posK * 5 + (isStartup ? 10 : 0);
        p.flSx = p.botX + 10; p.flSy = p.botY;
        p.flCx = 18 + k * 32; p.flCy = -60 - posK * 20;
        p.flEx = 24 + k * 62; p.flEy = -28 - posK * 78;
        p.flW = 21;
        if (posK > 0.12) {
          p.attackEnd = 'foot';
          p.attackEndSize = 16 + posK * 15.0; // Forte: ~31!
          p.attackEndAngle = -Math.PI * 0.75;
        }
        break;

      case 'crouchPunch':
        // Jab Baixo FRACO: mãozinha compacta
        p.botX = -3; p.botY = -30; p.botR = 32;
        p.midX = 5 + k * 10; p.midY = -50; p.midR = 31;
        p.topX = 10 + k * 11; p.topY = -72; p.topR = 26;
        p.faSx = p.midX + 10; p.faSy = p.midY - 2;
        p.faCx = 20 + k * 24; p.faCy = -52;
        p.faEx = 24 + k * 54; p.faEy = -52;
        p.faW = 16;
        if (posK > 0.15) {
          p.attackEnd = 'hand';
          p.attackEndSize = 11 + posK * 5.5;
          p.attackEndAngle = 0;
        }
        p.blEx = -20; p.blEy = -8; p.flEx = 20; p.flEy = -8;
        break;

      case 'crouchKick':
      case 'sweep': {
        const isSweep = m.pose === 'sweep';
        p.botX = -2 + k * 8; p.botY = -28; p.botR = 30;
        p.midX = -8 - k * 14; p.midY = -48; p.midR = 29;
        p.topX = -14 - k * 18; p.topY = -70; p.topR = 25;
        p.flSx = p.botX + 10; p.flSy = -18;
        p.flCx = 20 + k * 32; p.flCy = -14;
        p.flEx = 24 + k * (isSweep ? 66 : 56); p.flEy = -14;
        p.flW = isSweep ? 20 : 17;
        if (posK > 0.14) {
          p.attackEnd = 'foot';
          p.attackEndSize = isSweep ? (16 + posK * 14.0) : (11 + posK * 6.0);
          p.attackEndAngle = -Math.PI * 0.35;
        }
        p.blEx = -22; p.blEy = -8;
        break;
      }

      case 'uppercut':
        // Gancho Celeste (LAUNCHER): MÃOZONA GIGANTE socando pro céu!
        if (isStartup) {
          p.botX = 2; p.botY = -30; p.botR = 32;
          p.midX = 8; p.midY = -48; p.midR = 31;
          p.topX = 12; p.topY = -70; p.topR = 26;
          p.faSx = 14; p.faSy = -48; p.faCx = 18; p.faCy = -32; p.faEx = 24; p.faEy = -28;
        } else {
          p.botX = 4; p.botY = -48 - posK * 20; p.botR = 27;
          p.midX = 9; p.midY = -82 - posK * 24; p.midR = 28;
          p.topX = 8; p.topY = -114 - posK * 22; p.topR = 25;
          p.faSx = 14; p.faSy = p.midY - 6;
          p.faCx = 30 + posK * 12; p.faCy = p.midY - 30 * posK;
          p.faEx = 34 + posK * 18; p.faEy = -84 - posK * 68;
          p.faW = 20;
          if (posK > 0.12) {
            p.attackEnd = 'hand';
            p.attackEndSize = 17 + posK * 15.0; // Forte gigante!
            p.attackEndAngle = -Math.PI * 0.44;
          }
          p.baEx = -18; p.baEy = -58 - posK * 14;
        }
        break;

      case 'airKick': {
        const isHeavyAir = m.damage >= 75;
        p.botX = 0; p.botY = -46; p.botR = 28;
        p.midX = -8 - k * 7; p.midY = -70; p.midR = 29;
        p.topX = -12 - k * 9; p.topY = -95; p.topR = 25;
        p.flSx = p.botX + 10; p.flSy = p.botY + 6;
        p.flCx = 16 + k * 28; p.flCy = -28;
        p.flEx = 24 + k * (isHeavyAir ? 58 : 50); p.flEy = -18;
        p.flW = isHeavyAir ? 20 : 17;
        if (posK > 0.14) {
          p.attackEnd = 'foot';
          p.attackEndSize = isHeavyAir ? (16 + posK * 15.0) : (11 + posK * 6.0);
          p.attackEndAngle = -Math.PI * 0.25;
        }
        p.blEx = -22; p.blEy = -26;
        break;
      }

      case 'hadouken':
        p.face = 'effort';
        if (isStartup) {
          p.botX = -4; p.botY = -38; p.botR = 30;
          p.midX = -12; p.midY = -66; p.midR = 30;
          p.topX = -14; p.topY = -92; p.topR = 26;
          p.baSx = -12; p.baSy = -66; p.baCx = -20; p.baCy = -64; p.baEx = -10; p.baEy = -70;
          p.faSx = -2;  p.faSy = -66; p.faCx = -10; p.faCy = -62; p.faEx = 0;   p.faEy = -68;
        } else {
          p.botX = 5 * posK; p.botY = -40; p.botR = 29;
          p.midX = 14 * posK; p.midY = -67; p.midR = 30;
          p.topX = 18 * posK; p.topY = -94; p.topR = 26;
          p.baSx = p.midX; p.baSy = -70; p.baCx = 24 * posK; p.baCy = -74; p.baEx = 50 * posK; p.baEy = -76;
          p.faSx = p.midX + 8; p.faSy = -68; p.faCx = 28 * posK; p.faCy = -70; p.faEx = 56 * posK; p.faEy = -72;
        }
        break;

      case 'opticBlast':
        // === MEGA OPTIC BLAST (CICLOPE MvC2) ===
        // 1) Startup: OLHOS ARREGALADOS NO TALO + compressão de carga!
        // 2) Active: O BONECO VIRA O PRÓPRIO CANHÃO/FEIXE METAMÓRFICO!
        // 3) Recovery: VOLTA METAMÓRFICA ELÁSTICA pro Fall Guy com cara de alívio/esforço!
        if (isStartup) {
          const t = fighter.moveFrame / Math.max(1, m.startup);
          p.face = 'wide';
          p.opticMorph = t * 0.55;
          p.botX = -6 * t; p.botY = -38; p.botR = 32;
          p.midX = -8 * t; p.midY = -66; p.midR = 33 + t * 4;
          p.topX = -4 * t; p.topY = -94; p.topR = 28 + t * 5;
          p.faSx = p.midX + 10; p.faSy = -66; p.faCx = 16; p.faCy = -74; p.faEx = 22; p.faEy = -84;
          p.baSx = p.midX - 8;  p.baSy = -66; p.baCx = -20; p.baCy = -72; p.baEx = -26; p.baEy = -82;
        } else if (isActive) {
          p.face = 'wide';
          p.opticMorph = 1.0; // Totalmente transformado no emissor do Mega Optic Blast!
          const recoil = Math.sin(tick * 1.4) * 4;
          p.botX = -16 + recoil; p.botY = -42; p.botR = 26;
          p.midX = -6 + recoil;  p.midY = -74; p.midR = 34;
          p.topX = 24 + recoil;  p.topY = -78; p.topR = 36;
          p.faSx = 6; p.faSy = -78; p.faCx = 28; p.faCy = -96; p.faEx = 44; p.faEy = -104;
          p.baSx = 6; p.baSy = -78; p.baCx = 28; p.baCy = -58; p.baEx = 44; p.baEy = -52;
        } else {
          // Volta metamórfica elástica (estica -> amassa -> volta fofinho!)
          const t = Math.min(1, (fighter.moveFrame - m.startup - m.active) / Math.max(1, m.recovery));
          const wobble = Math.sin(t * Math.PI * 2.5) * (1 - t);
          p.opticMorph = -(1 - t);
          p.face = t < 0.55 ? 'effort' : 'relief';
          p.botX = -8 * (1 - t); p.botY = -41; p.botR = 30 + wobble * 5;
          p.midX = 2 * (1 - t);  p.midY = -69 - wobble * 6; p.midR = 30 - wobble * 4;
          p.topX = 12 * (1 - t); p.topY = -94 - wobble * 10; p.topR = 26 + wobble * 4;
          p.faSx = p.midX + 12; p.faSy = p.midY - 2; p.faCx = 22; p.faCy = -62; p.faEx = 28; p.faEy = -66;
          p.baSx = p.midX - 10; p.baSy = p.midY - 2; p.baCx = -8; p.baCy = -60; p.baEx = 10; p.baEy = -60;
        }
        break;

      default:
        break;
    }

    if (m.pose !== 'uppercut' && m.pose !== 'hadouken' && m.pose !== 'opticBlast') {
      p.baSx = p.midX - 12; p.baSy = p.midY - 2;
      p.blSx = p.botX - 10; p.blSy = p.botY + 10;
    }
  }

  return p;
}

export class GameRenderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d', { alpha: false });
    this.camX = STAGE.width * 0.5;
    this.camY = STAGE.height * 0.5;
    this.camZoom = 1;
    this.shakeX = 0;
    this.shakeY = 0;

    // 1. Os 5 Cenários Oficiais do Brasil (carregamento único, troca instantânea Zero-GC!)
    this.stageImgs = {};
    for (let i = 0; i < STAGES.length; i++) {
      this.stageImgs[STAGES[i].id] = this._loadImage(STAGES[i].image);
    }
    this.stageImg = this.stageImgs[DEFAULT_STAGE_ID];

    // 2. Camada Acetato "Teatrinho de Papel" estilo Fiona Staples (Saga)
    this.crowdLeftImg = this._loadImage('./assets/crowd-left.webp');
    this.crowdLeftArmImg = this._loadImage('./assets/crowd-left-arm.webp');
    this.crowdRightImg = this._loadImage('./assets/crowd-right.webp');
    this.crowdRightArmImg = this._loadImage('./assets/crowd-right-arm.webp');
    this.barTableImg = this._loadImage('./assets/bar-table.webp');
    // Folhas opcionais desenhadas à mão (Fiona props 4x2 + Raios MvSF 4x2 para o Boss Stage Quântico PB!)
    this.stagePropsImg = this._loadImage('./assets/sprites/stage-props-sheet.webp');
    this.teslaLightningImg = this._loadImage('./assets/vfx/raios-quantico-4x4.webp');

    // 3. Motor de Lutadores Mo.co × Mega Man (Gostoso, Luly, Janeral, Mallipe, Fatima & Biro — Zero-GC)
    this.charRig = new CharacterRigRenderer();
    this.spriteSheets = new SpriteSheetManager();
    this._duoProxy = {
      isDummy: false,
      profile: null,
      state: 'IDLE',
      stateFrame: 0,
      moveFrame: 0,
      currentMove: null,
      vx: 0,
      vy: 0,
      facing: 1,
      grounded: true,
      hitFlash: 0,
      hitVariant: 0,
      guardActive: false,
      guardCrouching: false,
      dashForward: true,
      rollDir: 1,
      isSuperJumping: false,
      outfit: 'base',
      hatThrown: false,
      burkaThrown: false
    };

    // 4. Artes Fiona Staples do Especial FAZ O L & LULY (carregamento único, super leves em RAM!)
    this.fazolCloseupImg = this._loadImage('./assets/fazol-closeup.webp');
    this.panamaHatImg = this._loadImage('./assets/panama-hat.webp');
    this.fazolBusStopImg = this._loadImage('./assets/fazol-bus-stop.webp');
    this.fazolPasseataImg = this._loadImage('./assets/fazol-passeata.webp');
    this.fazolSlingBgImg = this._loadImage('./assets/fazol-sling-bg.webp');
    this.lulyCloseupImg = this._loadImage('./assets/luly-closeup.webp');
    this.armaSecretaVovoImg = this._loadImage('./assets/arma-secreta-vovo.webp');
    this.lulySelfieFgImg = this._loadImage('./assets/luly-selfie-fg.webp');
    this.janeralCloseupImg = this._loadImage('./assets/janeral-closeup.webp');
    this.janeralSelfieFgImg = this._loadImage('./assets/janeral-selfie-fg.webp');
    this.janeralExplodeSheetImg = this._loadImage('./assets/janeral-explode-sheet.webp');
    this.namastrezeCloseupImg = this._loadImage('./assets/namastreze-closeup.webp');
    this.pyxKarameloCloseupImg = this._loadImage('./assets/pyx-karamelo-closeup.webp');
    this.mallipeCloseupImg = this._loadImage('./assets/mallipe-closeup.webp');
    this.fatimaCloseupImg = this._loadImage('./assets/fatima-closeup.webp');
    this.milipeCloseupImg = this._loadImage('./assets/milipe-closeup.webp');
    this.singularidadeCloseupImg = this._loadImage('./assets/singularidade-closeup.webp?v=0.58.16');
    this.singularidadeVfxImg = this._loadImage('./assets/vfx/singularidade-vfx-4x4.webp?v=0.58.16');
    this.singularidadeSuperFxImg = this._loadImage('./assets/vfx/singularidade-super-fx-4x4.webp?v=0.58.16');
    // Buffers Zero-GC do Singularidade: distorção "asfalto quente" + bolinhas/prótons/elétrons/meteoros em perspectiva 3D!
    this._singWarpCanvas = typeof document !== 'undefined' ? document.createElement('canvas') : null;
    if (this._singWarpCanvas) {
      this._singWarpCanvas.width = 220;
      this._singWarpCanvas.height = 240;
      this._singWarpCtx = this._singWarpCanvas.getContext('2d');
    } else {
      this._singWarpCtx = null;
    }
    this._singLastTick = -1;
    this._singOrbs = Array.from({ length: 30 }, (_, i) => ({
      angle: ((i * 2.399963 + 0.52) % (Math.PI * 2)),
      dist: 0.08 + ((i * 19) % 100) / 105,
      speed: 0.52 + (i % 6) * 0.14,
      kind: i % 5, // 0=bolinha clara, 1=bolinha escura c/ aro ciano, 2=elétron ciano, 3=próton violeta/ouro, 4=micro-meteoro 3D
      sizeMul: i % 5 === 0 ? 1.55 : (i % 3 === 0 ? 1.15 : 0.78),
      orbitSpeed: (i % 2 === 0 ? 1 : -1) * (0.045 + (i % 4) * 0.018),
      rot: i * 0.7,
      spin: (i % 2 === 0 ? 1 : -1) * (0.06 + (i % 3) * 0.03),
      warm: i % 3 === 0
    }));
    this.maryIconImg = this._loadImage('./assets/mary-icon.webp');
    this.maryExitImg = this._loadImage('./assets/sprites/mary-exit-sheet.webp');
    this.cursePentagramImg = this._loadImage('./assets/vfx/curse-pentagram-4x4.webp');
    this.virusSheetImg = this._loadImage('./assets/vfx/birolismo-virus-8x2.webp');
    this.quebraTudoSheetImg = this._loadImage('./assets/vfx/quebra-tudo-4x3.webp?v=0.58.14');
    this.singQuebraTudoSheetImg = this._loadImage('./assets/vfx/singularidade-quebra-tudo-4x4.webp?v=0.58.16');
    this.assistItemsImg = this._loadImage('./assets/vfx/assist-items-4x2.webp');
    this.nikeleWigImg = this._loadImage('./assets/sprites/nikele-wig.webp');
    this.bonusWallImg = this._loadImage('./assets/sprites/bonus-wall-4x4.webp?v=0.55.10');
    this._assistThrowMove = { id: 'ASSIST_THROW', pose: 'hadouken', projectile: true, startup: 6, active: 40, recovery: 12 };
    this._assistProfileObj = { id: '' };
    this._assistDummyFighter = {
      x: 100,
      y: STAGE.floorY,
      facing: 1,
      state: 'ATTACK',
      stateFrame: 0,
      moveFrame: 8,
      currentMove: this._assistThrowMove,
      dashForward: true,
      grounded: true,
      crouching: false,
      hitFlash: 0,
      scaleX: 1,
      scaleY: 1,
      profile: this._assistProfileObj,
      isDummy: false,
      outfit: 'default',
      afterimages: []
    };
    this._shieldFramesSeq = [5, 6, 7, 8, 9, 8, 7, 6];
    this._curseBaseFramesSeq = [2, 3, 4, 3];
    this.milipeVanAnimImg = this._loadImage('./assets/sprites/milipe-van-anim.webp');
    this.milipeVanEmptyImg = this._loadImage('./assets/sprites/milipe-van-empty.webp');
    this.milipeProjectilesImg = this._loadImage('./assets/sprites/milipe-projectiles.webp');
    this.maryProjectilesImg = this._loadImage('./assets/sprites/mary-projectiles.webp');
    this.cabanaDiaImg = this._loadImage('./assets/stage-cabana-dia.webp');
    this.cabanaNoiteImg = this._loadImage('./assets/stage-cabana-noite.webp');
    this.portugalFlagImg = this._loadImage('./assets/sprites/portugal-flag-4x4.webp');
    this.raiosEspecialImg = this._loadImage('./assets/vfx/raios-especial-4x4.webp');
    this.chuva4x4Img = this._loadImage('./assets/vfx/chuva-4x4.webp');
    this.dashDustImg = this._loadImage('./assets/vfx/dash-dust-4x4.webp');
    this.hitArcadeImg = this._loadImage('./assets/vfx/hit-arcade-4x4.webp');
    this.hitCosmicImg = this._loadImage('./assets/vfx/hit-cosmic-4x4.webp');
    this.explosoesMagicasImg = this._loadImage('./assets/vfx/explosoes-magicas-4x4.webp');
    this.meteorosCraterasImg = this._loadImage('./assets/vfx/meteoros-crateras-4x4.webp');
    this.comboAcidRainImg = this._loadImage('./assets/vfx/combo-acid-rain-4x4.webp?v=0.55.10');
    this.koWordSheetImg = this._loadImage('./assets/vfx/ko-word-4x4.webp?v=0.58.12');
    this.easterArcadeImg = this._loadImage('./assets/sprites/easter-arcade-tumble-4x4.webp');
    this._acidLoopSeq = [9, 10, 11, 12, 13, 14, 15, 14, 13, 12, 11, 10];
    this.parryImg = this._loadImage('./assets/vfx/parry-4x4.webp');
    this.mallipeKissStripImg = this._loadImage('./assets/sprites/mallipe-kiss-strip.webp');
    this.megazordDogImg = this._loadImage('./assets/megazord-dog.webp');
    this.mallipeSpClose1Img = this._loadImage('./assets/mallipe-sp-close1-beijo.webp');
    this.mallipeSpClose2Img = this._loadImage('./assets/mallipe-sp-close2-dorso.webp');
    this.mallipeSpClose3Img = this._loadImage('./assets/mallipe-sp-close3-costas.webp');
    this.passeataRunSheetImg = this._loadImage('./assets/sprites/passeata-run-sheet.webp');
    this.lulyVovoSheetImg = this._loadImage('./assets/sprites/luly-vovo-sheet.webp?v=0.56.2');
  }

  _drawSheetCell4x4(ctx, img, cellIdx, x, y, drawW, drawH, flipX = 1) {
    if (!img || !img._ready || !img.naturalWidth) return false;
    const cw = img.naturalWidth / 4;
    const ch = img.naturalHeight / 4;
    const col = cellIdx % 4;
    const row = (cellIdx / 4) | 0;
    ctx.save();
    ctx.translate(x, y);
    if (flipX !== 1) ctx.scale(flipX, 1);
    ctx.drawImage(img, col * cw, row * ch, cw, ch, -drawW * 0.5, -drawH, drawW, drawH);
    ctx.restore();
    return true;
  }

  _loadImage(src) {
    const img = new Image();
    img._ready = false;
    img._failed = false;
    img._url = src;
    img.decoding = 'async';
    img._promise = new Promise((resolve) => {
      const done = (ok) => {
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
          img.decode().then(() => done(true)).catch(() => done(true));
        } else {
          done(true);
        }
      };
      img.onerror = () => done(false);
    });
    img.src = src;
    return img;
  }

  _waitImage(img) {
    if (!img) return Promise.resolve(true);
    if (img._ready && img.naturalWidth > 0) return Promise.resolve(true);
    if (img._failed) return Promise.resolve(false);
    return img._promise || Promise.resolve(true);
  }

  _getStageImages(stageId) {
    const sid = stageId || DEFAULT_STAGE_ID;
    const list = [];
    const main = this.stageImgs[sid] || this.stageImg;
    if (main) list.push(main);
    if (sid === 'RUA_BRASILEIRA') {
      list.push(this.crowdLeftImg, this.crowdLeftArmImg, this.crowdRightImg, this.crowdRightArmImg, this.barTableImg);
    } else if (sid === 'CABANA') {
      list.push(this.cabanaDiaImg, this.cabanaNoiteImg);
    } else if (sid === 'QUANTICO_NE') {
      list.push(this.teslaLightningImg);
    } else if (sid === 'CASCAIS') {
      list.push(this.portugalFlagImg);
    }
    return list.filter(Boolean);
  }

  isMatchAssetsReady(heroId, oppId, stageId) {
    const stImgs = this._getStageImages(stageId);
    for (let i = 0; i < stImgs.length; i++) {
      if (!stImgs[i]._ready && !stImgs[i]._failed) return false;
    }
    if (this.spriteSheets) {
      if (heroId && !this.spriteSheets.isCharacterReady(heroId, true)) return false;
      if (oppId === 'BONUS_WALL') {
        if (this.bonusWallImg && !this.bonusWallImg._ready && !this.bonusWallImg._failed) return false;
      } else if (oppId && !this.spriteSheets.isCharacterReady(oppId, true)) {
        return false;
      }
    }
    return true;
  }

  ensureMatchAssetsReady(heroId, oppId, stageId, { onProgress = null, timeoutMs = 6500 } = {}) {
    const stImgs = this._getStageImages(stageId);
    const totalStages = stImgs.length;
    const heroSheets = (this.spriteSheets && heroId && this.spriteSheets.sheets[heroId]) ? this.spriteSheets.sheets[heroId].imgs.length : 0;
    const oppSheets = oppId === 'BONUS_WALL'
      ? 1
      : ((this.spriteSheets && oppId && this.spriteSheets.sheets[oppId]) ? this.spriteSheets.sheets[oppId].imgs.length : 0);
    const total = Math.max(1, totalStages + heroSheets + oppSheets);
    let done = 0;
    const bump = () => {
      done++;
      if (onProgress) onProgress(Math.min(1, done / total));
    };

    const jobs = [];
    for (let i = 0; i < stImgs.length; i++) {
      jobs.push(this._waitImage(stImgs[i]).then(bump));
    }
    if (this.spriteSheets && heroId) {
      jobs.push(this.spriteSheets.ensureCharacterLoaded(heroId, { includeVariants: true, onStep: bump }));
    }
    if (oppId === 'BONUS_WALL') {
      jobs.push(this._waitImage(this.bonusWallImg).then(bump));
    } else if (this.spriteSheets && oppId) {
      jobs.push(this.spriteSheets.ensureCharacterLoaded(oppId, { includeVariants: true, onStep: bump }));
    }

    const allDone = Promise.all(jobs).then(() => true);
    if (!timeoutMs || timeoutMs <= 0) return allDone;
    return Promise.race([
      allDone,
      new Promise((resolve) => window.setTimeout(() => resolve(false), timeoutMs))
    ]);
  }

  resize() {
    if (this._resizeLocked) return;
    const parent = this.canvas.parentElement;
    if (!parent) return;
    const rect = parent.getBoundingClientRect();
    const rawDpr = window.devicePixelRatio || 1;
    const maxDpr = rect.width > 700 ? 1.25 : 1.5;
    const dpr = Math.min(rawDpr, maxDpr);
    // Dimensões sempre PARES (evita falha de encoder H.264/VP8 no MediaRecorder Android!)
    const w = Math.max(2, Math.floor(rect.width * dpr) & ~1);
    const h = Math.max(2, Math.floor(rect.height * dpr) & ~1);
    if (this.canvas.width !== w || this.canvas.height !== h) {
      this.canvas.width = w;
      this.canvas.height = h;
    }
  }

  setResizeLocked(locked) {
    this._resizeLocked = Boolean(locked);
    if (!this._resizeLocked) this.resize();
  }

  render(state) {
    const { ctx, canvas } = this;
    const cw = canvas.width;
    const ch = canvas.height;
    const scale = Math.min(cw / STAGE.width, ch / STAGE.height);

    const exDir = state.explode && state.explode.active && hasExplode(state.explode.pid);
    if (exDir) explodeFlags(state.explode);
    const exAftermath = !exDir && state.explode && state.explode.aftermathPid
      ? getExplodeAftermath(state.explode.aftermathPid)
      : null;
    const opaqueAftermath = Boolean(exAftermath && exAftermath.type === 'mallipeRoom');
    const opaqueScreen = Boolean((exDir && state.explode.opaque) || opaqueAftermath);

    let targetCamX = (state.hero.x + state.dummy.x) * 0.5;
    if (exDir && state.explode.camFocus === 'biro') targetCamX = state.dummy.x;
    else if (exDir && state.explode.camFocus === 'hero') targetCamX = state.hero.x;

    const highestY = Math.min(state.hero.y, state.dummy.y);
    const liftAmount = Math.max(0, STAGE.floorY - 125 - highestY);
    const targetCamY = STAGE.height * 0.5 - Math.min(180, liftAmount * 0.72);

    this.camX += (targetCamX - this.camX) * 0.16;
    this.camY += (targetCamY - this.camY) * 0.16;

    const targetZoom = exDir && state.explode.camZoom
      ? state.explode.camZoom
      : state.superFreeze > 0
        ? 1.10
        : state.hyperBgTimer > 0
          ? 1.03
          : 1.0;
    this.camZoom += (targetZoom - this.camZoom) * 0.16;

    this._reduceFlash = Boolean(state.reduceFlash);
    const shakeScale = this._reduceFlash ? 0.35 : 1;
    const shakeMag = state.shakeFrames > 0 ? state.shakeStrength * (state.shakeFrames / 10) * shakeScale : 0;
    this.shakeX = shakeMag ? (Math.random() - 0.5) * shakeMag * 2 : 0;
    this.shakeY = shakeMag ? (Math.random() - 0.5) * shakeMag * 2 : 0;

    if (!opaqueScreen) {
      ctx.save();
      ctx.fillStyle = state.hyperBgTimer > 0 ? PALETTE.hyperBg1 : '#55ccbd';
      ctx.fillRect(0, 0, cw, ch);

    // Câmera responsiva à prova de corte (celular 20:9, Tablet VAIO TL10 5:3, iPad 4:3 e desktop!):
    // Garante SEMPRE largura visível suficiente para enquadrar os dois lutadores + respiro lateral!
    const fightersSpan = Math.abs(state.hero.x - state.dummy.x) + 270;
    const neededW = Math.max(720, Math.min(STAGE.width + 20, fightersSpan));
    const widthFitScale = cw / neededW;
    const heightFitScale = ch / STAGE.height;
    const coverScale = Math.min(widthFitScale, heightFitScale) * this.camZoom;

    // Quanto mais estreita a janela (ex.: tablet), mais a câmera acompanha o ponto médio dos dois lutadores
    // e mantém o chão confortavelmente ancorado perto da base da tela (mostrando mais céu acima)!
    const visibleStageW = cw / coverScale;
    const visibleStageH = ch / coverScale;
    const maxPanX = Math.max(0, (STAGE.width + 60 - visibleStageW) * 0.5);
    const rawOffsetX = (this.camX - STAGE.width * 0.5) * (visibleStageW < STAGE.width ? 0.82 : 0.24);
    const camOffsetX = Math.max(-maxPanX, Math.min(maxPanX, rawOffsetX));
    const extraHeightLift = Math.max(0, (visibleStageH - STAGE.height) * 0.34);
    // Clamping premium da câmera: nunca sobe acima do topo real da arte do cenário (-194) evitando qualquer faixa vazia/esticada!
    const rawCamOffsetY = this.camY - STAGE.height * 0.5 - extraHeightLift;
    const stageTopWorld = -194;
    const minCamOffsetY = stageTopWorld + visibleStageH * 0.5 - STAGE.height * 0.5;
    const maxCamOffsetY = 502 - visibleStageH * 0.5 - STAGE.height * 0.5;
    const camOffsetY = minCamOffsetY <= maxCamOffsetY
      ? Math.max(minCamOffsetY, Math.min(maxCamOffsetY, rawCamOffsetY))
      : maxCamOffsetY;

    if (state.hyperBgTimer > 0) {
      this._drawHyperBackground(ctx, cw, ch, state.tick, state.superFreeze, state.hyperFinishTimer);
      // Camada elétrica de raios estilo CPS-2 (~24fps) sobre o Hyper BG durante Especiais ★!
      if (this.raiosEspecialImg && this.raiosEspecialImg._ready && this.raiosEspecialImg.naturalWidth > 0) {
        const rf = Math.floor((state.tick * 2) / 5) % 16;
        const rcw = this.raiosEspecialImg.naturalWidth / 4;
        const rch = this.raiosEspecialImg.naturalHeight / 4;
        const padX = rcw * 0.06;
        const padY = rch * 0.06;
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = this._reduceFlash ? 0.32 : 0.76;
        ctx.drawImage(
          this.raiosEspecialImg,
          (rf % 4) * rcw + padX, ((rf / 4) | 0) * rch + padY,
          rcw - padX * 2, rch - padY * 2,
          -24, -24, cw + 48, ch + 48
        );
        ctx.restore();
      }
    }

    ctx.translate(cw * 0.5 + this.shakeX * scale, ch * 0.5 + this.shakeY * scale);
    ctx.scale(coverScale, coverScale);
    ctx.translate(-STAGE.width * 0.5 - camOffsetX, -STAGE.height * 0.5 - camOffsetY);

    if (state.hyperBgTimer <= 0) {
      this._drawStage(ctx, state, camOffsetX);
      // Camada Acetato: torcida firme no chão + mesa de bar com cerveja/bolinhos que chacoalha + caramelo!
      this._drawAcetateCrowdLayer(ctx, state);
      // Boss Final (Biro — Paciente Zero): cenário inteiro emana a coloração roxo-vírus do Birolismo!
      const bossFloor = state.arcade && state.arcade.active ? state.arcade.floors[state.arcade.floorIndex] : null;
      if (bossFloor && bossFloor.kind === 'boss' && state.dummy && !state.dummy.koLocked) {
        ctx.save();
        ctx.globalCompositeOperation = 'color';
        ctx.fillStyle = 'rgba(139, 44, 245, 0.56)';
        ctx.fillRect(-200, -100, STAGE.width + 400, STAGE.height + 240);
        ctx.globalCompositeOperation = 'multiply';
        ctx.fillStyle = 'rgba(168, 85, 247, 0.24)';
        ctx.fillRect(-200, -100, STAGE.width + 400, STAGE.height + 240);
        ctx.restore();
      }
      // Easter Egg Fliperama Feno: SEMPRE à frente da torcida/extras e ATRÁS dos lutadores!
      if (state.easterArcade && state.easterArcade.active && (!state.explode || !state.explode.active)) {
        this._drawEasterArcade(ctx, state.easterArcade);
      }
    }

    // Rajadão nas cores da Bandeira da Palestina ATRÁS DE TUDO no FAZ O L
    if (state.crowdRush && state.crowdRush.active) {
      this._drawPalestineRajadaoBg(ctx, state.crowdRush, state.tick);
    }

    // EXPLODE econômico: escurecimento atrás dos lutadores
    if (exDir && state.explode.dim > 0.01) {
      ctx.fillStyle = `rgba(10,8,20,${state.explode.dim.toFixed(2)})`;
      ctx.fillRect(-300, -500, STAGE.width + 600, 1100);
    }

    // Explosão Ácida + Chuva Ácida em loop quando o round termina no meio de um combo:
    // Fica À FRENTE do cenário e ATRÁS dos jogadores, entrando já no último golpe até a pessoa dar o EXPLODE!
    if (
      state.comboAcid &&
      state.comboAcid.active &&
      (!state.explode || !state.explode.active) &&
      this.comboAcidRainImg &&
      this.comboAcidRainImg._ready &&
      this.comboAcidRainImg.naturalWidth > 0
    ) {
      const elapsed = state.comboAcid.frame || 0;
      let af;
      let acidAlpha;
      if (elapsed < 24) {
        af = Math.min(5, (elapsed / 4) | 0);
        acidAlpha = 0.96;
      } else if (elapsed < 36) {
        af = 6 + Math.min(2, ((elapsed - 24) / 4) | 0);
        acidAlpha = 0.90;
      } else {
        const seq = this._acidLoopSeq;
        af = seq[(((elapsed - 36) / 4) | 0) % seq.length];
        acidAlpha = 0.86;
      }
      const acw = this.comboAcidRainImg.naturalWidth / 4;
      const ach = this.comboAcidRainImg.naturalHeight / 4;
      const pad = 3;
      const sx = (af % 4) * acw + pad;
      const sy = ((af / 4) | 0) * ach + pad;
      const sw = acw - pad * 2;
      const sh = ach - pad * 2;
      const viewLeft = STAGE.width * 0.5 + camOffsetX - visibleStageW * 0.5;
      const viewTop = STAGE.height * 0.5 + camOffsetY - visibleStageH * 0.5;
      const floorBottom = STAGE.floorY + 34;
      const targetH = Math.max(visibleStageH, floorBottom - viewTop);
      const fitScale = Math.max((visibleStageW * 1.04) / sw, (targetH * 1.04) / sh);
      const dw = sw * fitScale;
      const dh = sh * fitScale;
      const dx = viewLeft + (visibleStageW - dw) * 0.5;
      const dy = af >= 6 ? floorBottom - dh : (viewTop + (targetH - dh) * 0.5);
      ctx.save();
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = acidAlpha;
      ctx.drawImage(this.comboAcidRainImg, sx, sy, sw, sh, dx, dy, dw, dh);
      ctx.restore();
    }

    // Sombras de contato no chão
    const isVersusRender = Boolean(state.versus && state.versus.active);
    const crOwnerP2 = Boolean(isVersusRender && state.crowdRush && state.crowdRush.active && state.crowdRush.owner === 'p2');
    const lsOwnerP2 = Boolean(isVersusRender && state.lulySuper && state.lulySuper.active && state.lulySuper.owner === 'p2');
    const rsOwnerP2 = Boolean(isVersusRender && state.rosterSuper && state.rosterSuper.active && state.rosterSuper.owner === 'p2');
    const hideBiro = Boolean((exDir && state.explode.hideBiro) || (exAftermath && exAftermath.hideBiro));
    const hideHeroVan = Boolean(state.rosterSuper && state.rosterSuper.active && state.rosterSuper.pid === 'MILLIPE' && state.rosterSuper.vanMounted);
    const hideHeroPortal = Boolean(state.hero && state.hero.singPortalPhase === 'forming');
    if (!hideBiro && !crOwnerP2 && !(rsOwnerP2 && hideHeroVan)) this._drawShadow(ctx, state.dummy);
    if ((!state.crowdRush || !state.crowdRush.active || crOwnerP2) && (!exDir || !state.explode.hideHero) && !(hideHeroVan && !rsOwnerP2) && !hideHeroPortal) {
      this._drawShadow(ctx, state.hero);
    }

    // Rastros fantasmas (Super Jump, Dash, Roll — pros dois lados no Versus!)
    this._drawAfterimages(ctx, state.hero);
    if (isVersusRender) this._drawAfterimages(ctx, state.dummy);

    // Lutadores (durante o FAZ O L, o atacante posa atrás da camada frontal do ponto de ônibus!)
    if (state.crowdRush && state.crowdRush.active) {
      const crAtk = crOwnerP2 ? state.dummy : state.hero;
      const crDef = crOwnerP2 ? state.hero : state.dummy;
      const crCombo = crOwnerP2 ? (state.comboP2 ? state.comboP2.hits : 0) : state.combo.hits;
      this._drawFighter(ctx, crAtk, state.tick, crCombo);
      this._drawBusStop(ctx, state.crowdRush, state.tick);
      this._drawFighter(ctx, crDef, state.tick, 0);
      if (state.crowdRush.phase === 'rush') {
        this._drawCrowdRush(ctx, state.crowdRush, state.tick);
      }
    } else if (state.lulySuper && state.lulySuper.active) {
      const lsAtk = lsOwnerP2 ? state.dummy : state.hero;
      const lsDef = lsOwnerP2 ? state.hero : state.dummy;
      const lsCombo = lsOwnerP2 ? (state.comboP2 ? state.comboP2.hits : 0) : state.combo.hits;
      this._drawFighter(ctx, lsDef, state.tick, 0);
      this._drawFighter(ctx, lsAtk, state.tick, lsCombo);
      this._drawLulySuperArena(ctx, state.lulySuper, state.tick);
    } else if (state.rosterSuper && state.rosterSuper.active) {
      const rsAtk = rsOwnerP2 ? state.dummy : state.hero;
      const rsDef = rsOwnerP2 ? state.hero : state.dummy;
      const rsCombo = rsOwnerP2 ? (state.comboP2 ? state.comboP2.hits : 0) : state.combo.hits;
      drawRosterSuperBackdrop(ctx, state.rosterSuper, rsDef, rsAtk, state.tick);
      this._drawFighter(ctx, rsDef, state.tick, 0);
      if (state.rosterSuper.pid === 'MALLIPE' && state.rosterSuper.frame >= 46) {
        // Clímax do BEIJO NEON NA PISTA: tira 1×3 (Início -> Intermediário -> Tango-Dip Clímax) sobre os patins!
        ctx.save();
        ctx.translate(rsAtk.x, rsAtk.y);
        ctx.scale(rsAtk.facing, 1);
        if (this.mallipeKissStripImg && this.mallipeKissStripImg._ready && this.mallipeKissStripImg.naturalWidth > 0) {
          const rf = state.rosterSuper.frame;
          const kIdx = rf < 62 ? 0 : (rf < 78 ? 1 : 2);
          const sw = this.mallipeKissStripImg.naturalWidth / 3;
          const sh = this.mallipeKissStripImg.naturalHeight;
          const dh = 204;
          const dw = dh * (sw / sh);
          const dy = -dh * 0.945;
          ctx.drawImage(this.mallipeKissStripImg, kIdx * sw, 0, sw, sh, -dw * 0.5, dy, dw, dh);
        } else {
          const p = this._duoProxy;
          p.profile = rsAtk.profile;
          p.outfit = rsAtk.outfit;
          p.state = 'VICTORY';
          p.stateFrame = state.tick;
          p.currentMove = null;
          p.vx = 0;
          p.vy = 0;
          p.facing = rsAtk.facing;
          p.grounded = true;
          p.hitFlash = 0;
          if (this.spriteSheets && this.spriteSheets.hasReadySheet('MALLIPE', p)) {
            this.spriteSheets.draw(ctx, p, state.tick);
          } else {
            this._drawMallipeArticulatedDuo(ctx, p, state.tick, 0);
          }
        }
        ctx.restore();
      } else if (state.rosterSuper.pid !== 'PYX_KARAMELO' && !(state.rosterSuper.pid === 'MILLIPE' && state.rosterSuper.vanMounted)) {
        const jumpLift = (state.rosterSuper.pid === 'MILLIPE' && state.rosterSuper.heroJumpY) ? state.rosterSuper.heroJumpY : 0;
        if (jumpLift > 0) {
          ctx.save();
          ctx.translate(0, -jumpLift);
          this._drawFighter(ctx, rsAtk, state.tick, rsCombo);
          ctx.restore();
        } else {
          this._drawFighter(ctx, rsAtk, state.tick, rsCombo);
        }
      }
      drawRosterSuperArena(ctx, state.rosterSuper, rsDef, state.tick, this);
    } else if (exDir) {
      drawExplodeWorldBack(ctx, state.explode, state.hero, state.dummy);
      if (!state.explode.hideBiro) this._drawFighter(ctx, state.dummy, state.tick, 0);
      drawExplodeWorldTarget(ctx, state.explode, state.hero, state.dummy);
      if (!state.explode.hideHero) this._drawFighter(ctx, state.hero, state.tick, state.combo.hits);
      drawExplodeWorldFront(ctx, state.explode, state.hero, state.dummy);
    } else if (exAftermath && exAftermath.type === 'world') {
      if (!exAftermath.hideBiro) this._drawFighter(ctx, state.dummy, state.tick, 0);
      drawExplodeAftermathWorld(ctx, exAftermath, state.dummy);
      this._drawFighter(ctx, state.hero, state.tick, state.combo.hits);
    } else {
      const isBonusWall = Boolean(state.arcade && state.arcade.active && state.arcade.floors[state.arcade.floorIndex] && state.arcade.floors[state.arcade.floorIndex].kind === 'bonus');
      this._drawTowerOpponentUnderlay(ctx, state);
      if (isBonusWall) {
        this._drawBonusFakeNewsWall(ctx, state.dummy, state.tick);
      } else {
        this._drawFighter(ctx, state.dummy, state.tick, 0);
      }
      this._drawTowerOpponentOverlay(ctx, state);
      this._drawAssistCameoWorld(ctx, state);
      const isRoundOverWorld = Boolean(
        (state.victory && (state.victory.active || state.victory.pendingKo)) ||
        (state.timer && state.timer.timeOver) ||
        (state.explode && state.explode.active)
      );
      if (state.assist && state.assist.shieldFrames > 0 && !isRoundOverWorld) {
        this._drawHeroAssistShield(ctx, state.hero, state.tick, state.assist.shieldFrames);
      }
      this._drawFighter(ctx, state.hero, state.tick, state.combo.hits);

      // Etiquetas flutuantes P1 (Azul) e P2 (Vermelho) no início de cada round Versus (especialmente útil em luta espelho!)
      if (state.versus && state.versus.active && !state.victory.active && !state.roundBreak.active && state.simFrame < 140) {
        const alpha = state.simFrame > 110 ? Math.max(0, 1 - (state.simFrame - 110) / 30) : 1;
        const bob = Math.sin(state.tick * 0.2) * 3;
        const fontStack = '"Barlow Condensed", "Impact", "Arial Narrow", sans-serif';
        const drawTag = (f, label, pal) => {
          const tx = f.x - 16;
          const ty = f.y - 216 + bob;
          ctx.save();
          ctx.globalAlpha = alpha;
          this._drawBpr3D(ctx, tx, ty, 32, 20, 3, 3, pal[0], pal[1], pal[2], 0);
          ctx.font = `900 14px ${fontStack}`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = '#F6F7F2';
          ctx.fillText(label, tx + 16, ty + 11);
          // Seta triangular apontando pro lutador
          ctx.fillStyle = pal[0];
          ctx.beginPath();
          ctx.moveTo(tx + 11, ty + 20);
          ctx.lineTo(tx + 21, ty + 20);
          ctx.lineTo(tx + 16, ty + 27);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        };
        drawTag(state.hero, 'P1', ['#0034D0', '#002EB2', '#002497']);
        drawTag(state.dummy, 'P2', ['#FD0002', '#D70101', '#BE0000']);
      }
    }

    // Animação 16 frames da MARY saindo correndo/pulando pra esquerda (Tag-Out ou entrada do EXPLODE!)
    if (state.maryExit && state.maryExit.active && this.maryExitImg && this.maryExitImg._ready && this.maryExitImg.naturalWidth > 0) {
      const me = state.maryExit;
      const idx = me.frame < 16
        ? Math.min(7, Math.floor(me.frame / 2))
        : 8 + (Math.floor((me.frame - 16) / 2.5) % 8);
      const drawH = 162;
      const drawW = 162;
      const liftY = idx >= 12 ? Math.sin(((idx - 12) / 4) * Math.PI) * 48 : (idx === 5 || idx === 6 ? 34 : 0);
      this._drawSheetCell4x4(ctx, this.maryExitImg, idx, me.x, STAGE.floorY + 6 - liftY, drawW, drawH, 1);
    }

    // Burca da Fatima sufocando o Biro estilo Capa do Doutor Estranho!
    if (state.burkaTrap && state.burkaTrap.active) {
      drawBurkaTrapOnBiro(ctx, state.dummy, state.burkaTrap, state.tick);
    }

    // Biro pegando fogo pelo incenso aceso do Namastreze!
    if (state.burn && state.burn.timer > 0) {
      drawBiroBurningFx(ctx, state.dummy, state.burn.timer, state.tick);
    }

    // Explosão da Granada (↓ + SP)
    if (state.bombBlast && state.bombBlast.active) {
      this._drawBombBlast(ctx, state.bombBlast, state.tick);
    }

    // MEGA OPTIC BLAST (guardado para futuro personagem!)
    if (state.opticBeam && state.opticBeam.active) {
      this._drawOpticBlast(ctx, state.opticBeam, state.tick, state.dummy);
    }

    // Projéteis normais (Hadouken)
    for (let i = 0; i < state.projectiles.length; i++) {
      const p = state.projectiles[i];
      if (p.active) this._drawProjectile(ctx, p, state.tick);
    }

    // Partículas (Pool fixo)
    for (let i = 0; i < state.particles.length; i++) {
      const pt = state.particles[i];
      if (pt.active) this._drawParticle(ctx, pt);
    }

    // Feedback tátil discreto do 1º tempo (faísca dourada) / trava anti-mash (✕) de SAI QUEBRANDO!!
    if (state.breaker && state.breaker.lockFxTimer > 0) {
      const b = state.breaker;
      const a = Math.min(1, b.lockFxTimer / 12);
      ctx.save();
      ctx.globalAlpha = a;
      ctx.translate(b.lockFxX, b.lockFxY);
      if (b.lockFxOk) {
        // Estrela/faísca dourada 1/2 engatilhada (sem texto!)
        ctx.fillStyle = '#FED501';
        ctx.strokeStyle = '#090e1f';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
          const r = i % 2 === 0 ? 18 : 7;
          const ang = (i * Math.PI) / 4 + state.tick * 0.15;
          if (i === 0) ctx.moveTo(Math.cos(ang) * r, Math.sin(ang) * r);
          else ctx.lineTo(Math.cos(ang) * r, Math.sin(ang) * r);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      } else {
        // Pequeno X vermelho de trava anti-mash (sem texto!)
        ctx.strokeStyle = '#FD0002';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(-10, -10); ctx.lineTo(10, 10);
        ctx.moveTo(10, -10); ctx.lineTo(-10, 10);
        ctx.stroke();
      }
      ctx.restore();
    }

    this._drawCombatTags(ctx, state);

      if (state.showHitboxes) {
        this._drawHitboxes(ctx, state.hero, state.dummy, state.projectiles);
      }

      ctx.restore();
    }

    // Close-up dramático de 0.55s no rosto furioso do Gostoso da Paulista convocando ajuda (estilo anime / MvC)!
    if (state.crowdRush && state.crowdRush.closeupTimer > 0) {
      this._drawFazOLCloseup(ctx, cw, ch, state.crowdRush, state.tick);
    }

    // Close-up & Selfie em tela cheia dos 3 Especiais do Luly!
    if (state.lulySuper && state.lulySuper.closeupTimer > 0) {
      this._drawLulyCloseup(ctx, cw, ch, state.lulySuper, state.tick);
    } else if (state.lulySuper && state.lulySuper.active && state.lulySuper.kind === 3) {
      this._drawLulySelfieOverlay(ctx, cw, ch, state.lulySuper, state.tick);
    }

    // Close-ups & Selfie dos 5 novos lutadores (Janeral, Namastreze, Pyx & Karamelo, Mallipe, Fatima!)
    if (state.rosterSuper && state.rosterSuper.closeupTimer > 0) {
      const imgMap = {
        JANERAL: this.janeralCloseupImg,
        NAMASTREZE: this.namastrezeCloseupImg,
        PYX_KARAMELO: this.pyxKarameloCloseupImg,
        MALLIPE: this.mallipeCloseupImg,
        FATIMA: this.fatimaCloseupImg,
        MILLIPE: this.milipeCloseupImg,
        SINGULARIDADE: this.singularidadeCloseupImg
      };
      drawRosterCloseup(ctx, cw, ch, state.rosterSuper, imgMap[state.rosterSuper.pid]);
    } else if (state.rosterSuper && state.rosterSuper.active && state.rosterSuper.pid === 'JANERAL') {
      drawJaneralSelfieOverlay(ctx, cw, ch, state.rosterSuper, state.tick, this.janeralSelfieFgImg, this.janeralExplodeSheetImg);
    }

    // Flash global de Reveal / Shutter dos Especiais do elenco (Mallipe, Fátima, etc.)
    if (state.rosterSuper && state.rosterSuper.active && state.rosterSuper.shutterFlash > 0 && state.rosterSuper.pid !== 'JANERAL') {
      const sfAlpha = (state.rosterSuper.shutterFlash / 16) * (this._reduceFlash ? 0.22 : 0.85);
      ctx.fillStyle = `rgba(255, 253, 245, ${sfAlpha.toFixed(2)})`;
      ctx.fillRect(0, 0, cw, ch);
    }

    // Finalização EXPLODE (Fatality do personagem direto e limpo!)
    if (state.explode && state.explode.active) {
      if (hasExplode(state.explode.pid)) {
        drawExplodeScreen(ctx, cw, ch, state.explode, this._reduceFlash);
      } else {
        drawExplodeFinisher(ctx, cw, ch, state.explode, state.tick, this);
      }
    } else if (opaqueAftermath) {
      drawExplodeAftermathScreen(ctx, cw, ch, exAftermath, state.tick);
    }

    // Abertura "EXPLODE!" em tela cheia ANTES do botão frenético aparecer (estilo FINISH HIM!)
    const finishCalloutRunning = Boolean(
      state.finishWindow && state.finishWindow.active && state.finishWindow.timer < (state.finishWindow.introDur || 54)
    );
    const finishWaitingMash = Boolean(
      state.finishWindow && state.finishWindow.active && !finishCalloutRunning
    );
    if (finishWaitingMash) {
      // Escurecimento dramático do cenário + holofote pulsante nos lutadores pra criar tensão imediata!
      const pulse = 0.5 + 0.5 * Math.sin(state.tick * 0.22);
      ctx.save();
      const spot = ctx.createRadialGradient(cw * 0.5, ch * 0.56, ch * 0.14, cw * 0.5, ch * 0.50, cw * 0.68);
      spot.addColorStop(0, 'rgba(10, 20, 46, 0.34)');
      spot.addColorStop(0.55, 'rgba(10, 20, 46, 0.70)');
      spot.addColorStop(1, `rgba(10, 20, 46, ${(0.84 + pulse * 0.08).toFixed(2)})`);
      ctx.fillStyle = spot;
      ctx.fillRect(0, 0, cw, ch);
      ctx.restore();
    }
    if (finishCalloutRunning) {
      const heroPid = state.hero && state.hero.profile ? state.hero.profile.id : '';
      drawExplodeCalloutOverlay(ctx, cw, ch, state.finishWindow.timer, state.finishWindow.introDur || 54, this._reduceFlash, heroPid);
    }

    // HUD limpa 100% chapada (oculta em overlays de tela cheia como Luly Selfie, Janeral Selfie e chamada EXPLODE!)
    const fullScreenCinema =
      finishCalloutRunning ||
      (state.lulySuper && state.lulySuper.active && state.lulySuper.kind === 3) ||
      (state.rosterSuper && state.rosterSuper.active && state.rosterSuper.pid === 'JANERAL' && state.rosterSuper.frame >= 314);
    if ((!state.explode || !state.explode.active) && !fullScreenCinema) {
      this._drawHUD(ctx, cw, ch, state);
    }

    // Flash curto de impacto ao entrar Ajuda do Bonde
    const isRoundOverFx = Boolean(
      (state.victory && (state.victory.active || state.victory.pendingKo)) ||
      (state.timer && state.timer.timeOver) ||
      (state.explode && state.explode.active)
    );
    if (state.assist && state.assist.flashFrames > 0 && !this._reduceFlash && !isRoundOverFx) {
      ctx.fillStyle = 'rgba(254, 213, 1, 0.20)';
      ctx.fillRect(0, 0, cw, ch);
    }

    // Callouts 3D do Modo Torre (oculta durante K.O. / roundBreak pra nunca encavalar letreiros!)
    if (!(state.roundBreak && state.roundBreak.active)) {
      this._drawTowerScreenOverlays(ctx, cw, ch, state);
    }

    // Banner intermediário de fim de round (Melhor de 3 no Modo Conquista ou derrota de round!)
    if (state.roundBreak && state.roundBreak.active) {
      this._drawRoundBreakOverlay(ctx, cw, ch, state);
    }

    // Finais exclusivos do Modo Conquista (SF2 3 atos) / Torre Rápida Concluída / Créditos Finais!
    if (state.arcade && state.arcade.endingActive) {
      this._drawTowerEndingScreen(ctx, cw, ch, state);
    } else if (state.arcade && state.arcade.quickCompleteActive) {
      this._drawTowerQuickCompleteScreen(ctx, cw, ch, state);
    } else if (state.arcade && state.arcade.creditsActive) {
      this._drawTowerCreditsScreen(ctx, cw, ch, state);
    }
  }

  _drawBonusFakeNewsWall(ctx, dummy, tick) {
    const x = dummy.x;
    const y = STAGE.floorY;
    const ratio = Math.max(0, dummy.hp / Math.max(1, dummy.maxHp));
    const shakeX = dummy.hitFlash > 0 ? Math.sin(tick * 2.3) * 8 : 0;
    const shakeY = dummy.hitFlash > 0 ? Math.cos(tick * 1.9) * 4 : 0;

    ctx.save();
    // Sombra na calçada
    ctx.fillStyle = 'rgba(10, 14, 24, 0.42)';
    ctx.beginPath();
    ctx.ellipse(x, y + 4, 118, 18, 0, 0, Math.PI * 2);
    ctx.fill();

    if (this.bonusWallImg && this.bonusWallImg._ready && this.bonusWallImg.naturalWidth > 0) {
      // Nova Muralha 4×4 dedicada (16 quadros progressivos: 0 intacto -> 1..13 quebrando -> 14..15 pilha de escombros!)
      const iw = this.bonusWallImg.naturalWidth / 4;
      const ih = this.bonusWallImg.naturalHeight / 4;
      let frameIdx = 0;
      if (dummy.koLocked || ratio <= 0) {
        frameIdx = Math.min(15, 13 + Math.floor((dummy.stateFrame || 0) / 5));
      } else {
        const dmgProgress = Math.max(0, Math.min(1, 1 - ratio));
        frameIdx = Math.min(13, Math.floor(dmgProgress * 14));
        if (dummy.hitFlash > 0 && frameIdx === 0) frameIdx = 1;
      }
      const col = frameIdx % 4;
      const row = Math.floor(frameIdx / 4);
      // Lei Permanente do Piso Gravitacional Único (STAGE.floorY): assenta a base de concreto 100% cravada na sombra!
      const drawH = 252;
      const drawW = drawH * (iw / ih);
      ctx.drawImage(
        this.bonusWallImg,
        col * iw, row * ih, iw, ih,
        x - drawW * 0.5 + shakeX,
        y + 10 - drawH * 0.930 + shakeY,
        drawW,
        drawH
      );
      // Impacto arcade HQ real (fundo preto -> 'screen'!) sem quadrado preto!
      if (dummy.hitFlash > 0 && this.hitArcadeImg && this.hitArcadeImg._ready && this.hitArcadeImg.naturalWidth > 0) {
        ctx.save();
        ctx.globalCompositeOperation = 'screen';
        this._drawSheetCell4x4(
          ctx,
          this.hitArcadeImg,
          2 + (dummy.hitFlash % 4),
          x - 18 + shakeX,
          y - 52 + shakeY,
          136,
          136,
          1
        );
        ctx.restore();
      }
    } else {
      ctx.fillStyle = '#475569';
      ctx.fillRect(x - 90 + shakeX, y - 190 + shakeY, 180, 190);
    }
    ctx.restore();
  }

  _drawSheetCell8x2(ctx, img, idx, cx, cy, w, h, alpha = 1, rot = 0) {
    if (!img || !img._ready || img.naturalWidth <= 0) return;
    const cw = img.naturalWidth / 8;
    const ch = img.naturalHeight / 2;
    const c = Math.max(0, Math.min(15, idx)) % 8;
    const r = Math.floor(Math.max(0, Math.min(15, idx)) / 8);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(cx, cy);
    if (rot !== 0) ctx.rotate(rot);
    ctx.drawImage(img, c * cw, r * ch, cw, ch, -w * 0.5, -h * 0.5, w, h);
    ctx.restore();
  }

  _drawTowerOpponentUnderlay(ctx, state) {
    const ai = state.ai;
    const arcade = state.arcade;
    if (!arcade || !arcade.active || !ai || !ai.active) return;
    const floor = arcade.floors[arcade.floorIndex];
    if (!floor || floor.kind === 'bonus') return;

    const d = state.dummy;
    const isBoss = floor.kind === 'boss';
    const isSub = floor.kind === 'subboss';
    const downOnFloor = Boolean(d.koLocked || d.state === 'KNOCKDOWN');

    // 1. Boss Final Quântico: raios quânticos reais no chão (ZERO elipse primitiva!)
    if (isBoss) {
      if (downOnFloor) return;
      if (this.teslaLightningImg && this.teslaLightningImg._ready && this.teslaLightningImg.naturalWidth > 0) {
        const fIdx = 3 + (Math.floor(state.tick / 3) % 8);
        ctx.save();
        ctx.translate(d.x, STAGE.floorY + 6);
        ctx.scale(1, 0.34);
        ctx.globalCompositeOperation = 'screen';
        ctx.globalAlpha = 0.85;
        this._drawSheetCell4x4(ctx, this.teslaLightningImg, fIdx, 0, 90, 280, 220, 1);
        ctx.restore();
      }
      return;
    }

    // 2. Rivais Infectados & Sub-Boss Nikele:
    // - Se caiu no chão / K.O.: toca evaporação (frames 11..15) e desaparece completamente!
    // - Se em pé: pentagrama vivo animando sempre via state.tick (nunca paralisado no LUTAR!).
    if (this.cursePentagramImg && this.cursePentagramImg._ready && this.cursePentagramImg.naturalWidth > 0) {
      if (downOnFloor) {
        if (ai.flameEvapTimer > 0) {
          const ep = 1 - ai.flameEvapTimer / 26;
          const evapIdx = 11 + Math.min(4, Math.floor(ep * 5));
          ctx.save();
          ctx.globalAlpha = 0.90;
          this._drawSheetCell4x4(ctx, this.cursePentagramImg, evapIdx, d.x, STAGE.floorY + 46, 256, 256, 1);
          ctx.restore();
        }
        return;
      }
      if (ai.curseIntroTimer <= 0) {
        const fIdx = this._curseBaseFramesSeq[Math.floor(state.tick / 6) % 4];
        const breathe = 1 + Math.sin(state.tick * 0.14) * 0.04;
        const sz = (isSub ? 256 : 236) * breathe;
        ctx.save();
        ctx.globalAlpha = 0.92;
        this._drawSheetCell4x4(ctx, this.cursePentagramImg, fIdx, d.x, STAGE.floorY + 46, sz, sz, 1);
        ctx.restore();
      }
    }
  }

  _drawTowerOpponentOverlay(ctx, state) {
    const ai = state.ai;
    const arcade = state.arcade;
    if (!ai || !ai.active) return;
    const inTower = Boolean(arcade && arcade.active);
    const floor = inTower ? arcade.floors[arcade.floorIndex] : { kind: 'free' };
    if (!floor || floor.kind === 'bonus') return;

    const d = state.dummy;
    const isFree = floor.kind === 'free';
    const isBoss = floor.kind === 'boss';
    const isSub = floor.kind === 'subboss';
    const downOnFloor = Boolean(d.koLocked || d.state === 'KNOCKDOWN');

    // 1. Novo Pentagrama + Chama Roxa 4×4 RGBA animado NA FRENTE (apenas Torre infectados/Nikele!)
    if (!isFree && !downOnFloor && !isBoss && this.cursePentagramImg && this.cursePentagramImg._ready && this.cursePentagramImg.naturalWidth > 0) {
      if (ai.curseIntroTimer > 0) {
        // Anima suavemente com state.tick mesmo antes do LUTAR! destravar (nunca congela!)
        const p = 1 - ai.curseIntroTimer / Math.max(1, ai.curseIntroMax);
        const frameIdx = p <= 0.01
          ? 2 + (Math.floor(state.tick / 5) % 4)
          : Math.min(15, Math.max(0, Math.floor(p * 16)));
        const size = isSub ? 310 : 285;
        ctx.save();
        ctx.globalAlpha = 0.95;
        this._drawSheetCell4x4(ctx, this.cursePentagramImg, frameIdx, d.x, STAGE.floorY + 54, size, size, 1);
        ctx.restore();
      } else if (ai.flameBurstTimer > 0) {
        const p = 1 - ai.flameBurstTimer / 34;
        const frameIdx = 5 + Math.min(6, Math.floor(p * 7));
        ctx.save();
        ctx.globalAlpha = 0.88;
        this._drawSheetCell4x4(ctx, this.cursePentagramImg, frameIdx, d.x, STAGE.floorY + 46, 268, 268, 1);
        ctx.restore();
      }
    }

    // 2. Peruca Loira da Sub-Boss Nikele (vestida na cabeça ou voando/quicando no chão!)
    if (ai.wig && ai.wig.enabled && this.nikeleWigImg && this.nikeleWigImg._ready && this.nikeleWigImg.naturalWidth > 0) {
      if (ai.wig.attached && !d.koLocked && (typeof d.nikeleIntroFrame !== 'number' || d.nikeleIntroFrame < 0 || d.nikeleIntroFrame >= 5)) {
        const wigW = 60;
        const wigH = 60;
        const isAtk = d.state === 'ATTACK';
        const isWalk = d.state === 'WALK';
        const dx = isAtk ? -3 : 2;
        const dy = isAtk ? -154 : isWalk ? -156 : -160;
        const bob = Math.sin(state.tick * 0.18) * 1.4;
        ctx.save();
        ctx.translate(d.x + d.facing * dx, d.y + dy + bob);
        ctx.scale(d.facing >= 0 ? 1 : -1, 1);
        ctx.drawImage(this.nikeleWigImg, -wigW * 0.60, -wigH * 0.14, wigW, wigH);
        ctx.restore();
      } else if (ai.wig.flying || ai.wig.grounded) {
        const wigW = 56;
        const wigH = 56;
        ctx.save();
        ctx.translate(ai.wig.x, ai.wig.y - 12);
        ctx.rotate(ai.wig.rot);
        ctx.drawImage(this.nikeleWigImg, -wigW * 0.5, -wigH * 0.5, wigW, wigH);
        ctx.restore();
      }
    }

    // 3. Catapora Viva do Birolismo + Vírus Mascote provocador + Explosões POP! (nunca fica em cima no chão!)
    if (this.virusSheetImg && this.virusSheetImg._ready && this.virusSheetImg.naturalWidth > 0) {
      if (!isBoss && !downOnFloor && ai.curseIntroTimer <= 0 && ai.virusSpots) {
        for (let i = 0; i < ai.virusSpots.length; i++) {
          const s = ai.virusSpots[i];
          if (!s.active) continue;
          const sx = d.x + s.ox * d.facing;
          const sy = d.y + s.oy + Math.sin(state.tick * 0.18 + i * 1.7) * 2.5;
          this._drawSheetCell8x2(ctx, this.virusSheetImg, s.frame, sx, sy, s.size, s.size, 0.94);
        }
      }
      if (ai.virusMascot && ai.virusMascot.active && !downOnFloor) {
        const vm = ai.virusMascot;
        const bounce = vm.phase === 'laugh' ? Math.sin(state.tick * 0.45) * 6 : Math.sin(state.tick * 0.16) * 3;
        const mx = d.x + vm.ox * vm.side;
        const my = d.y + vm.oy + bounce;
        this._drawSheetCell8x2(ctx, this.virusSheetImg, vm.frame, mx, my, 48, 48, 0.98);
      }
      if (ai.virusPops) {
        for (let i = 0; i < ai.virusPops.length; i++) {
          const vp = ai.virusPops[i];
          if (!vp.active) continue;
          const p = 1 - vp.timer / Math.max(1, vp.maxTimer);
          const fIdx = 8 + Math.min(7, Math.floor(p * 8));
          this._drawSheetCell8x2(ctx, this.virusSheetImg, fIdx, vp.x, vp.y, vp.size, vp.size, 1);
        }
      }
    }

    // 4. Boss Final Mega Biro Quântico: raios quânticos reais + cósmico Fase 3 + fagulhas HQ (ZERO círculo!)
    if (isBoss && !d.koLocked) {
      if (this.teslaLightningImg && this.teslaLightningImg._ready && this.teslaLightningImg.naturalWidth > 0) {
        const fIdx = 2 + (Math.floor(state.tick / 3) % 10);
        ctx.save();
        ctx.globalCompositeOperation = 'screen';
        ctx.globalAlpha = ai.bossPhase === 3 ? 0.90 : 0.70;
        this._drawSheetCell4x4(ctx, this.teslaLightningImg, fIdx, d.x, d.y - 18, 268, 238, 1);
        ctx.restore();
      }
      if (ai.bossPhase === 3 && this.hitCosmicImg && this.hitCosmicImg._ready && this.hitCosmicImg.naturalWidth > 0) {
        const cIdx = 6 + (Math.floor(state.tick / 4) % 6);
        ctx.save();
        ctx.globalCompositeOperation = 'screen';
        ctx.globalAlpha = 0.52;
        this._drawSheetCell4x4(ctx, this.hitCosmicImg, cIdx, d.x, d.y - 10, 245, 245, 1);
        ctx.restore();
      }
    }

    // 5. Projéteis Inimigos: Vírus do Birolismo ANIMADO girando e rindo (ZERO bola roxa primitiva!)
    for (let i = 0; i < ai.enemyProjs.length; i++) {
      const p = ai.enemyProjs[i];
      if (!p.active) continue;
      if (this.virusSheetImg && this.virusSheetImg._ready && this.virusSheetImg.naturalWidth > 0) {
        const vFrame = 4 + (Math.floor(state.tick / 5 + i) % 4); // frames 4..7 rindo diabólico!
        const rot = Math.sin(state.tick * 0.25 + i) * 0.22;
        this._drawSheetCell8x2(ctx, this.virusSheetImg, vFrame, p.x, p.y, 58, 58, 1, rot);
      } else {
        ctx.save();
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }
  }

  _drawAssistCameoWorld(ctx, state) {
    const assist = state.assist;
    const isRoundOver = Boolean(
      (state.victory && (state.victory.active || state.victory.pendingKo)) ||
      (state.timer && state.timer.timeOver) ||
      (state.explode && state.explode.active)
    );
    if (!assist || !assist.active || isRoundOver) return;

    const drawPid = assist.spriteId || assist.allyId;

    // 1. Lutador aliado PULANDO estilo Mallipe na arena -> Pose de Arremesso -> Pulando embora!
    if (this.spriteSheets && drawPid) {
      const df = this._assistDummyFighter;
      this._assistProfileObj.id = drawPid;
      df.profile = this._assistProfileObj;
      df.facing = assist.allyFacing;
      df.stateFrame = state.tick;

      if (assist.phase === 'in') {
        df.state = 'JUMP';
        df.currentMove = null;
        df.grounded = false;
        df.stateFrame = assist.elapsed + 4;
      } else if (assist.phase === 'throw') {
        df.state = 'ATTACK';
        df.currentMove = this._assistThrowMove;
        df.moveFrame = Math.max(0, assist.elapsed - 23);
        df.grounded = true;
      } else {
        df.state = 'JUMP';
        df.currentMove = null;
        df.grounded = false;
        df.stateFrame = assist.elapsed + 4;
      }

      // Sombra no chão (STAGE.floorY) acompanhando o salto do aliado!
      const altRatio = Math.max(0.35, 1 - Math.max(0, STAGE.floorY - assist.allyY) / 260);
      ctx.save();
      ctx.fillStyle = 'rgba(10, 14, 24, 0.34)';
      ctx.beginPath();
      ctx.ellipse(assist.allyX, STAGE.floorY + 3, 44 * altRatio, 9 * altRatio, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Afterimages do salto de entrada / saída (com translate/scale corretos!)
      for (let i = 0; i < assist.trail.length; i++) {
        const tr = assist.trail[i];
        if (!tr.active || tr.alpha <= 0.04) continue;
        df.x = tr.x;
        df.y = tr.y;
        df.scaleX = 1;
        df.scaleY = 1;
        ctx.save();
        ctx.globalAlpha = tr.alpha * 0.42;
        ctx.translate(tr.x, tr.y);
        ctx.scale(df.facing, 1);
        this.spriteSheets.draw(ctx, df, state.tick, drawPid);
        ctx.restore();
      }

      // Sprite principal do aliado (com translate/scale corretos — AGORA APARECE 100%!)
      df.x = assist.allyX;
      df.y = assist.allyY;
      df.scaleX = assist.allyScaleX;
      df.scaleY = assist.allyScaleY;
      ctx.save();
      ctx.translate(assist.allyX, assist.allyY);
      ctx.scale(df.facing * assist.allyScaleX, assist.allyScaleY);
      this.spriteSheets.draw(ctx, df, state.tick, drawPid);
      ctx.restore();
    }

    // 2. Item de Ajuda voando em arco girando até o herói (assist-items-4x2.webp)
    if (
      assist.elapsed >= 28 &&
      !assist.itemDelivered &&
      this.assistItemsImg &&
      this.assistItemsImg._ready &&
      this.assistItemsImg.naturalWidth > 0
    ) {
      const cw = this.assistItemsImg.naturalWidth / 4;
      const ch = this.assistItemsImg.naturalHeight / 2;
      const drawSize = 86;
      // 3 estrelinhas de rastro chapadas HQ (zero gradiente!)
      ctx.save();
      ctx.fillStyle = assist.accent || '#FED501';
      for (let i = 1; i <= 3; i++) {
        const rx = assist.itemX - assist.allyFacing * i * 16;
        const ry = assist.itemY + i * 7;
        const r = 8 - i * 1.8;
        ctx.globalAlpha = 0.8 - i * 0.2;
        ctx.fillRect(rx - r * 0.5, ry - r * 0.5, r, r);
      }
      ctx.restore();

      ctx.save();
      ctx.translate(assist.itemX, assist.itemY);
      ctx.rotate(assist.itemRot);
      ctx.drawImage(
        this.assistItemsImg,
        assist.col * cw, assist.row * ch, cw, ch,
        -drawSize * 0.5,
        -drawSize * 0.5,
        drawSize,
        drawSize
      );
      ctx.restore();
    }
  }

  _drawHeroAssistShield(ctx, hero, tick, shieldFrames = 99) {
    // Barreira translúcida atrás do herói (parry-4x4.webp em screen + 4 losangos dourados HQ — nunca tampa o lutador!)
    if (this.parryImg && this.parryImg._ready && this.parryImg.naturalWidth > 0) {
      const fIdx = this._shieldFramesSeq[Math.floor(tick / 4) % 8];
      const sz = 166 * (1 + Math.sin(tick * 0.22) * 0.04);
      const blinkAlpha = shieldFrames < 30 ? (tick % 8 < 4 ? 0.18 : 0.44) : 0.40;
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      ctx.globalAlpha = blinkAlpha;
      this._drawSheetCell4x4(ctx, this.parryImg, fIdx, hero.x, hero.y + 8, sz, sz, 1);
      ctx.restore();
    }
    ctx.save();
    ctx.fillStyle = '#FED501';
    for (let i = 0; i < 4; i++) {
      const ang = tick * 0.11 + i * 1.5708;
      const ox = hero.x + Math.cos(ang) * 58;
      const oy = hero.y - 86 + Math.sin(ang) * 74;
      ctx.beginPath();
      ctx.moveTo(ox, oy - 5);
      ctx.lineTo(ox + 4, oy);
      ctx.lineTo(ox, oy + 5);
      ctx.lineTo(ox - 4, oy);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  _getFighterCloseupImg(pid, fighter = null) {
    switch (pid) {
      case 'GOSTOSO_DA_PAULISTA': return this.fazolCloseupImg;
      case 'LULY': return this.lulyCloseupImg;
      case 'JANERAL': return this.janeralCloseupImg;
      case 'NAMASTREZE': return this.namastrezeCloseupImg;
      case 'PYX_KARAMELO': return this.pyxKarameloCloseupImg;
      case 'MALLIPE': return this.mallipeCloseupImg;
      case 'FATIMA': return this.fatimaCloseupImg;
      case 'MILLIPE': return (fighter && fighter.maryActive) ? this.maryIconImg : this.milipeCloseupImg;
      case 'SINGULARIDADE': return this.singularidadeCloseupImg;
      case 'MARY': return this.maryIconImg;
      case 'BONUS_WALL': return this.bonusWallImg;
      default: return null;
    }
  }

  _drawTowerScreenOverlays(ctx, cw, ch, state) {
    // Guard absoluto: nunca sobrepõe tela de vitória, TIME OVER, EXPLODE ou Créditos!
    const isRoundOver = Boolean(
      (state.victory && (state.victory.active || state.victory.pendingKo)) ||
      (state.timer && state.timer.timeOver) ||
      (state.explode && state.explode.active) ||
      (state.arcade && state.arcade.creditsActive)
    );
    if (isRoundOver) return;

    const fontStack = '"Barlow Condensed", "Impact", "Arial Narrow", sans-serif';

    // 1. Callout Compacto Bíblia 3D Extrudada para Ajuda do Bonde (canto superior esquerdo abaixo do HUD!)
    if (state.assist && state.assist.active) {
      const assist = state.assist;
      const el = assist.elapsed;
      const rem = assist.timer;
      let slideT = 1;
      if (el < 10) {
        const t = el / 10;
        slideT = 1 - (1 - t) * (1 - t) * (1 - t);
      } else if (rem < 12) {
        slideT = Math.max(0, rem / 12);
      }
      ctx.save();
      ctx.font = `900 15px ${fontStack}`;
      const titleW = ctx.measureText(assist.shortTitle || assist.title || '').width;
      ctx.font = `800 11px ${fontStack}`;
      const subW = ctx.measureText(assist.sub || '').width;
      const boxW = Math.max(194, Math.min(cw * 0.48, Math.max(titleW, subW) + 28));
      ctx.restore();
      const boxH = 44;
      const portSz = 44;
      const totalW = portSz + 6 + boxW;
      const baseX = 16 - (1 - slideT) * (totalW + 24);
      const baseY = Math.max(92, Math.round(ch * 0.215));
      const slope = -0.055;

      ctx.save();
      // Kicker verde 3D no topo ("★ AJUDA DO BONDE")
      this._drawBpr3D(ctx, baseX + portSz + 8, baseY - 16, 118, 15, 3, 3, '#01B51E', '#009A1F', '#007F16', slope);
      ctx.save();
      ctx.translate(baseX + portSz + 15, baseY - 8);
      ctx.transform(1, slope, 0, 1, 0, 0);
      ctx.fillStyle = '#F6F7F2';
      ctx.font = `900 10px ${fontStack}`;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText('★ AJUDA DO BONDE', 0, 0);
      ctx.restore();

      // Retrato 3D do aliado que enviou a ajuda (sem borda externa ao redor)
      this._drawBpr3D(ctx, baseX, baseY, portSz, portSz, 4, 4, '#FED501', '#F1B600', '#DF9A00', 0);
      const allyImg = this._getFighterCloseupImg(assist.spriteId || assist.allyId);
      ctx.save();
      ctx.beginPath();
      ctx.rect(baseX, baseY, portSz, portSz);
      ctx.clip();
      ctx.fillStyle = '#002497';
      ctx.fillRect(baseX, baseY, portSz, portSz);
      if (allyImg && allyImg._ready && allyImg.naturalWidth > 0) {
        const s = Math.max(portSz / allyImg.naturalWidth, portSz / allyImg.naturalHeight);
        const dw = allyImg.naturalWidth * s;
        const dh = allyImg.naturalHeight * s;
        ctx.drawImage(allyImg, baseX + (portSz - dw) * 0.5, baseY + (portSz - dh) * 0.18, dw, dh);
      }
      ctx.restore();

      // Bloco 3D principal azul Bíblia
      const bx = baseX + portSz + 6;
      this._drawBpr3D(ctx, bx, baseY, boxW, boxH, 6, 5, '#0034D0', '#002EB2', '#002497', slope);
      ctx.save();
      ctx.translate(bx + 12, baseY + 14);
      ctx.transform(1, slope, 0, 1, 0, 0);
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#FED501';
      ctx.font = `900 15px ${fontStack}`;
      ctx.fillText(assist.shortTitle || assist.title, 0, 0);
      ctx.fillStyle = '#F6F7F2';
      ctx.font = `800 11px ${fontStack}`;
      ctx.fillText(assist.sub || '', 0, 16);
      ctx.restore();
      ctx.restore();
    }

    // 2. Callout compacto Bíblia 3D para Peruca Loira da Nikele & Fase do Boss Final
    const drawCompactCallout = (kicker, headline, palMain, palSub, yPos) => {
      ctx.save();
      ctx.font = `900 18px ${fontStack}`;
      const tw = Math.max(190, Math.min(cw - 48, ctx.measureText(headline).width + 38));
      const th = 34;
      const bx = cw * 0.5 - tw * 0.5;
      const slope = -0.05;
      if (kicker) {
        this._drawBpr3D(ctx, bx + 8, yPos - 15, Math.min(180, tw * 0.65), 15, 3, 3, palSub[0], palSub[1], palSub[2], slope);
        ctx.save();
        ctx.translate(bx + 16, yPos - 7);
        ctx.transform(1, slope, 0, 1, 0, 0);
        ctx.fillStyle = '#F6F7F2';
        ctx.font = `900 10px ${fontStack}`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(kicker, 0, 0);
        ctx.restore();
      }
      this._drawBpr3D(ctx, bx, yPos, tw, th, 6, 5, palMain[0], palMain[1], palMain[2], slope);
      ctx.save();
      ctx.translate(cw * 0.5, yPos + th * 0.5 + (tw * 0.5) * slope);
      ctx.transform(1, slope, 0, 1, 0, 0);
      ctx.fillStyle = '#F6F7F2';
      ctx.font = `900 18px ${fontStack}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(headline, 0, 1, tw - 18);
      ctx.restore();
      ctx.restore();
    };

    if (state.ai && state.ai.wig && state.ai.wig.bannerTimer > 0) {
      drawCompactCallout(
        'DESMASCARADA!',
        'A PERUCA LOIRA CAIU!!',
        ['#FD0002', '#D70101', '#BE0000'],
        ['#FED501', '#F1B600', '#DF9A00'],
        Math.round(ch * 0.22)
      );
    }
    if (state.ai && state.ai.bossBannerTimer > 0 && state.ai.bossBannerText) {
      drawCompactCallout(
        'CHEFÃO FINAL • QUÂNTICO PB',
        state.ai.bossBannerText,
        ['#0034D0', '#002EB2', '#002497'],
        ['#FD0002', '#D70101', '#BE0000'],
        Math.round(ch * 0.22)
      );
    }

    // 3. EXPLOSÃO GLOBAL: S-S-S-SAI QUEBRANDO!! (funciona na Torre, Luta Livre e Versus!)
    if (state.breaker && state.breaker.active && state.breaker.timer > 0) {
      const b = state.breaker;
      const el = b.maxTimer - b.timer;
      const popScale = el < 6 ? 1.55 - (el / 6) * 0.55 : b.timer < 10 ? 0.92 + (b.timer / 10) * 0.08 : 1;
      const alpha = b.timer < 10 ? b.timer / 10 : 1;
      const cy = Math.round(ch * 0.48);

      ctx.save();
      ctx.globalAlpha = alpha;
      // Flash de impacto nos primeiros 5 frames
      if (el < 5 && !this._reduceFlash) {
        ctx.fillStyle = b.who === 'p1' ? 'rgba(254, 213, 1, 0.26)' : 'rgba(253, 0, 2, 0.24)';
        ctx.fillRect(0, 0, cw, ch);
      }
      ctx.translate(cw * 0.5, cy);
      ctx.scale(popScale, popScale);

      const breakerFighter = (b.who === 'p2' && state.versus && state.versus.active) ? state.dummy : state.hero;
      const isSingBreaker = Boolean(
        breakerFighter &&
        breakerFighter.profile &&
        breakerFighter.profile.id === 'SINGULARIDADE' &&
        this.singQuebraTudoSheetImg &&
        this.singQuebraTudoSheetImg._ready &&
        this.singQuebraTudoSheetImg.naturalWidth > 0
      );
      const qtImg = isSingBreaker ? this.singQuebraTudoSheetImg : this.quebraTudoSheetImg;

      if (qtImg && qtImg._ready && qtImg.naturalWidth > 0) {
        const p = el / Math.max(1, b.maxTimer);
        let frameIdx;
        let rows;
        if (isSingBreaker) {
          // Singularidade 4×4 (16 quadros): frames 0..5 "QUEBRA TUDO!!" cósmico pulsando + 6..15 estilhaçando em cristais!
          rows = 4;
          if (p < 0.44) {
            frameIdx = Math.min(5, Math.floor((p / 0.44) * 6));
          } else {
            frameIdx = 6 + Math.min(9, Math.floor(((p - 0.44) / 0.56) * 10));
          }
        } else {
          // Padrão 4×3 (12 quadros): frames 0..4 rachando/tremendo + 5..11 explodindo em mil cacos!
          rows = 3;
          if (p < 0.46) {
            frameIdx = Math.min(4, Math.floor((p / 0.46) * 5));
          } else {
            frameIdx = 5 + Math.min(6, Math.floor(((p - 0.46) / 0.54) * 7));
          }
        }
        const cwCell = qtImg.naturalWidth / 4;
        const chCell = qtImg.naturalHeight / rows;
        const col = frameIdx % 4;
        const row = Math.floor(frameIdx / 4);
        const dw = Math.min(cw * (isSingBreaker ? 0.62 : 0.67), isSingBreaker ? 440 : 468);
        const dh = dw * (chCell / cwCell);
        const jx = frameIdx <= (isSingBreaker ? 5 : 4) ? Math.sin(state.tick * 2.8) * 3 : 0;
        const jy = frameIdx <= (isSingBreaker ? 5 : 4) ? Math.cos(state.tick * 3.1) * 2 : 0;
        ctx.drawImage(
          qtImg,
          col * cwCell, row * chCell, cwCell, chCell,
          -dw * 0.5 + jx, -dh * 0.5 + jy, dw, dh
        );
        // Selo discreto da vida recuperada enquanto o texto está visível (frames 0..6)
        if (b.healAmount > 0 && frameIdx <= 6) {
          const isVsBrk = Boolean(state.versus && state.versus.active);
          const slope = -0.06;
          const hw = isVsBrk ? 176 : 148;
          const hh = 22;
          const hCenterY = dh * 0.36 + hh * 0.5;
          this._drawBpr3D(ctx, -hw * 0.5, hCenterY - hh * 0.5 - (hw * 0.5) * slope, hw, hh, 4, 4, '#01B51E', '#009A1F', '#007F16', slope);
          ctx.save();
          ctx.translate(0, hCenterY);
          ctx.transform(1, slope, 0, 1, 0, 0);
          ctx.fillStyle = '#F6F7F2';
          ctx.font = `900 13px ${fontStack}`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          const healText = isVsBrk
            ? `${b.who === 'p2' ? 'P2' : 'P1'} • +${b.healAmount} VIDA • +15 ★`
            : (b.who === 'p1' ? `+${b.healAmount} VIDA • +15 ★` : `+${b.healAmount} VIDA`);
          ctx.fillText(healText, 0, 1);
          ctx.restore();
        }
      } else {
        // Fallback Bíblia 3D Extrudada rachando em 2 blocos deslocados (cores sólidas HQ, ZERO gradiente!)
        const slope = -0.08;
        const bw = Math.min(cw - 48, 368);
        const bh = 54;
        const split = el < 10 ? 0 : Math.min(8, (el - 10) * 0.7);
        const mainPal = b.who === 'p1'
          ? ['#FD0002', '#D70101', '#BE0000']
          : ['#0034D0', '#002EB2', '#002497'];

        // Kicker amarelo acima (alinhado no centro da inclinação!)
        const kw = 166;
        const kh = 20;
        const kcx = -bw * 0.44 + kw * 0.5;
        const kcy = -bh * 0.5 - 14 + kcx * slope;
        this._drawBpr3D(ctx, kcx - kw * 0.5, kcy - kh * 0.5 - (kw * 0.5) * slope, kw, kh, 4, 4, '#FED501', '#F1B600', '#DF9A00', slope);
        ctx.save();
        ctx.translate(kcx, kcy);
        ctx.transform(1, slope, 0, 1, 0, 0);
        ctx.fillStyle = '#FD0002';
        ctx.font = `900 13px ${fontStack}`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(b.who === 'p1' ? 'QUEBRA DE COMBO!' : 'RIVAL QUEBROU!', 0, 1);
        ctx.restore();

        // Bloco principal 3D rachado
        this._drawBpr3D(ctx, -bw * 0.5 - split * 0.5, -bh * 0.5 - (bw * 0.5) * slope, bw, bh, 8, 7, mainPal[0], mainPal[1], mainPal[2], slope);
        ctx.save();
        ctx.translate(-split * 0.5, 0);
        ctx.transform(1, slope, 0, 1, 0, 0);
        ctx.fillStyle = '#F6F7F2';
        ctx.font = `900 34px ${fontStack}`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('QUEBRA TUDO!!', 0, 1);
        ctx.restore();

        // Selo de cura recuperada (+50% do dano do combo!)
        if (b.healAmount > 0) {
          const sw = 148;
          const sh = 22;
          const scx = bw * 0.14 + sw * 0.5;
          const scy = bh * 0.5 + 10 + scx * slope;
          this._drawBpr3D(ctx, scx - sw * 0.5, scy - sh * 0.5 - (sw * 0.5) * slope, sw, sh, 4, 4, '#01B51E', '#009A1F', '#007F16', slope);
          ctx.save();
          ctx.translate(scx, scy);
          ctx.transform(1, slope, 0, 1, 0, 0);
          ctx.fillStyle = '#F6F7F2';
          ctx.font = `900 13px ${fontStack}`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(`+${b.healAmount} VIDA • +15 ★`, 0, 1);
          ctx.restore();
        }
      }
      ctx.restore();
    }
  }

  _drawRoundBreakOverlay(ctx, cw, ch, state) {
    const rb = state.roundBreak;
    const arc = state.arcade;
    const fontStack = '"Barlow Condensed", "Impact", "Arial Narrow", sans-serif';
    const isP1 = rb.winner === 'p1';
    const bannerStr = String(rb.banner || 'K.O.!!');
    const isKoBanner = isP1 && bannerStr.toUpperCase().includes('K.O');
    const useKoSheet = Boolean(
      isKoBanner &&
      this.koWordSheetImg &&
      this.koWordSheetImg._ready &&
      this.koWordSheetImg.naturalWidth > 0
    );
    const pop = Math.min(1, rb.timer / 10);
    // Overshoot elástico de arcade na entrada (explode grande -> assenta firme!)
    const scale = useKoSheet
      ? (rb.timer < 6 ? 0.52 + (rb.timer / 6) * 0.66 : rb.timer < 12 ? 1.18 - ((rb.timer - 6) / 6) * 0.18 : 1.0)
      : (0.78 + 0.22 * pop);
    const slope = -0.09;

    ctx.save();
    ctx.translate(cw * 0.5, useKoSheet ? ch * 0.40 : ch * 0.38);
    ctx.scale(scale, scale);

    let subCenterY = 58;
    if (useKoSheet) {
      // Folha 4×4 (16 frames) em loop contínuo infinito com identidade 3D Bora Pra Rua + raios!
      const frameIdx = Math.floor((rb.timer || 0) / 3) % 16;
      const col = frameIdx % 4;
      const row = (frameIdx / 4) | 0;
      const cellW = this.koWordSheetImg.naturalWidth / 4;
      const cellH = this.koWordSheetImg.naturalHeight / 4;
      const drawW = Math.min(cw * 0.34, 264);
      const drawH = drawW * (cellH / cellW);
      ctx.drawImage(
        this.koWordSheetImg,
        col * cellW, row * cellH, cellW, cellH,
        -drawW * 0.5, -drawH * 0.5, drawW, drawH
      );
      // Folga limpa abaixo dos raios para a placa de rounds nunca encavalar!
      subCenterY = drawH * 0.50 + 16;
    } else {
      // 1. Placa principal 3D ("K.O.!!" fallback / "VOCÊ CAIU!") — texto e placa na MESMA inclinação e centro exato!
      const bw = Math.min(cw * 0.68, 340);
      const bh = 68;
      const bx = -bw * 0.5;
      const by = -bh * 0.5 - (bw * 0.5) * slope;
      if (isP1) {
        this._drawBpr3D(ctx, bx, by, bw, bh, 6, 7, '#01B51E', '#009A1F', '#007F16', slope);
      } else {
        this._drawBpr3D(ctx, bx, by, bw, bh, 6, 7, '#FD0002', '#D70101', '#BE0000', slope);
      }
      ctx.save();
      ctx.transform(1, slope, 0, 1, 0, 0);
      ctx.font = `900 ${Math.max(32, Math.round(bh * 0.68))}px ${fontStack}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#FED501';
      ctx.fillText(bannerStr, 0, 2, bw - 24);
      ctx.restore();
      subCenterY = bh * 0.5 + 24;
    }

    // 2. Sub-placa de placar de Rounds paralela e centralizada logo abaixo (Modo Conquista)
    if (arc && arc.active && arc.mode === 'conquest') {
      const subW = 228;
      const subH = 28;
      const sx = -subW * 0.5;
      const sy = subCenterY - subH * 0.5 - (subW * 0.5) * slope;
      this._drawBpr3D(ctx, sx, sy, subW, subH, 4, 4, '#0034D0', '#002EB2', '#002497', slope);
      ctx.save();
      ctx.translate(0, subCenterY);
      ctx.transform(1, slope, 0, 1, 0, 0);
      ctx.font = `900 16px ${fontStack}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#F6F7F2';
      ctx.fillText(`ROUNDS:  P1  ${arc.p1Rounds}  ×  ${arc.p2Rounds}  CPU`, 0, 1, subW - 18);
      ctx.restore();
    }
    ctx.restore();
  }

  _drawTowerEndingScreen(ctx, cw, ch, state) {
    const arc = state.arcade;
    const ending = CHARACTER_ENDINGS[arc.heroId] || CHARACTER_ENDINGS.GOSTOSO_DA_PAULISTA;
    const slides = ending.slides || [];
    const slideIdx = Math.min(slides.length - 1, arc.endingSlide || 0);
    const curSlide = slides[slideIdx] || { kicker: 'FINAL', text: '' };
    const fontStack = '"Barlow Condensed", "Impact", "Arial Narrow", system-ui, sans-serif';

    ctx.save();
    // 1. Cenário temático do lutador ao fundo (escurecido suavemente para leitura cinematográfica estilo SF2!)
    const stgImg = this.stageImgs[ending.stageId] || this.stageImg;
    ctx.fillStyle = '#0A142E';
    ctx.fillRect(0, 0, cw, ch);
    if (stgImg && stgImg._ready && stgImg.naturalWidth > 0) {
      const s = Math.max(cw / stgImg.naturalWidth, ch / stgImg.naturalHeight);
      const dw = stgImg.naturalWidth * s;
      const dh = stgImg.naturalHeight * s;
      ctx.globalAlpha = 0.55;
      ctx.drawImage(stgImg, (cw - dw) * 0.5, (ch - dh) * 0.5, dw, dh);
      ctx.globalAlpha = 1;
    }
    ctx.fillStyle = 'rgba(10, 20, 46, 0.56)';
    ctx.fillRect(0, 0, cw, ch);

    // 2. Cartaz topo com título do Final — placa e texto na MESMA inclinação e centro exato!
    const topW = Math.min(cw * 0.86, 580);
    const topH = Math.max(40, Math.round(ch * 0.095));
    const topSlope = -0.045;
    const topCenterY = Math.max(36, ch * 0.095);
    const topX = (cw - topW) * 0.5;
    const topY = topCenterY - topH * 0.5 - (topW * 0.5) * topSlope;
    this._drawBpr3D(ctx, topX, topY, topW, topH, 5, 5, '#FED501', '#F1B600', '#DF9A00', topSlope);
    ctx.save();
    ctx.translate(cw * 0.5, topCenterY);
    ctx.transform(1, topSlope, 0, 1, 0, 0);
    ctx.font = `900 ${Math.max(18, Math.round(topH * 0.56))}px ${fontStack}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#0A142E';
    ctx.fillText(ending.title, 0, 1, topW - 28);
    ctx.restore();

    // 3. Retrato 3D em destaque do campeão no centro (bloco sem borda frontal!)
    const pSize = Math.min(cw * 0.34, ch * 0.42, 210);
    const px = (cw - pSize) * 0.5;
    const py = ch * 0.21;
    this._drawBpr3D(ctx, px, py, pSize, pSize, 7, 7, '#0034D0', '#01B51E', '#FED501', 0);
    const pImg = this._getFighterCloseupImg(arc.heroId, state.hero);
    if (pImg && pImg._ready && pImg.naturalWidth > 0) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(px, py, pSize, pSize);
      ctx.clip();
      const sc = Math.max(pSize / pImg.naturalWidth, pSize / pImg.naturalHeight);
      const dw = pImg.naturalWidth * sc;
      const dh = pImg.naturalHeight * sc;
      ctx.drawImage(pImg, px + (pSize - dw) * 0.5, py + (pSize - dh) * 0.2, dw, dh);
      ctx.restore();
    }

    // 4. Caixa de diálogo estilo Street Fighter II na base
    const boxW = Math.min(cw * 0.90, 680);
    const boxH = Math.max(88, Math.round(ch * 0.23));
    const bx = (cw - boxW) * 0.5;
    const by = ch - boxH - Math.max(24, ch * 0.05);
    this._drawBpr3D(ctx, bx, by, boxW, boxH, 5, 6, '#0034D0', '#002EB2', '#002497', 0);

    // Kicker do ato + contador 1/3 — texto e etiqueta paralelos e 100% encaixados!
    const kLabel = `${curSlide.kicker}  (${slideIdx + 1}/${slides.length})`;
    ctx.font = `900 13px ${fontStack}`;
    const kW = Math.max(168, ctx.measureText(kLabel).width + 26);
    const kH = 24;
    const kSlope = -0.055;
    const kx = bx + 14;
    const kCenterY = by - 6;
    const ky = kCenterY - kH * 0.5 - (kW * 0.5) * kSlope;
    this._drawBpr3D(ctx, kx, ky, kW, kH, 4, 3, '#FD0002', '#D70101', '#BE0000', kSlope);
    ctx.save();
    ctx.translate(kx + kW * 0.5, kCenterY);
    ctx.transform(1, kSlope, 0, 1, 0, 0);
    ctx.font = `900 13px ${fontStack}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#FED501';
    ctx.fillText(kLabel, 0, 1, kW - 14);
    ctx.restore();

    // Texto quebrado em linhas limpas
    const textFont = Math.max(15, Math.min(22, Math.round(boxH * 0.22)));
    ctx.font = `800 ${textFont}px ${fontStack}`;
    ctx.fillStyle = '#F6F7F2';
    ctx.textAlign = 'center';
    const words = String(curSlide.text || '').split(' ');
    const maxLineW = boxW - 36;
    const lines = [];
    let cur = '';
    for (let i = 0; i < words.length; i++) {
      const test = cur ? `${cur} ${words[i]}` : words[i];
      if (ctx.measureText(test).width > maxLineW && cur) {
        lines.push(cur);
        cur = words[i];
      } else {
        cur = test;
      }
    }
    if (cur) lines.push(cur);
    const lineH = textFont * 1.28;
    const startY = by + boxH * 0.5 - ((lines.length - 1) * lineH) * 0.5 + 2;
    for (let i = 0; i < lines.length; i++) {
      ctx.fillText(lines[i], cw * 0.5, startY + i * lineH);
    }

    // Dica piscante de avançar
    if (state.tick % 48 < 34) {
      ctx.font = `900 12px ${fontStack}`;
      ctx.fillStyle = '#FED501';
      ctx.textAlign = 'right';
      ctx.fillText(slideIdx + 1 < slides.length ? 'TOQUE / ENTER ▶ PRÓXIMO' : 'TOQUE / ENTER ▶ CRÉDITOS', bx + boxW - 14, by + boxH - 10);
    }
    ctx.restore();
  }

  _drawTowerQuickCompleteScreen(ctx, cw, ch, state) {
    const arc = state.arcade;
    const fontStack = '"Barlow Condensed", "Impact", "Arial Narrow", system-ui, sans-serif';
    const heroName = state.hero && state.hero.profile ? state.hero.profile.name : 'CAMPEÃO';
    const diff = getDifficultyProfile(state.ai && state.ai.difficulty);

    ctx.save();
    ctx.fillStyle = '#0A142E';
    ctx.fillRect(0, 0, cw, ch);

    const cardW = Math.min(cw * 0.88, 560);
    const cardH = Math.min(ch * 0.78, 330);
    const cx = (cw - cardW) * 0.5;
    const cy = (ch - cardH) * 0.5;
    this._drawBpr3D(ctx, cx, cy, cardW, cardH, 7, 8, '#0034D0', '#002EB2', '#002497', 0);

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `900 ${Math.max(26, Math.round(cardH * 0.13))}px ${fontStack}`;
    ctx.fillStyle = '#FED501';
    ctx.fillText('⚡ TORRE RÁPIDA CONCLUÍDA!!', cw * 0.5, cy + cardH * 0.18, cardW - 28);

    ctx.font = `900 ${Math.max(18, Math.round(cardH * 0.085))}px ${fontStack}`;
    ctx.fillStyle = '#F6F7F2';
    ctx.fillText(`${heroName} • NÍVEL ${diff.label}`, cw * 0.5, cy + cardH * 0.34, cardW - 28);

    ctx.font = `800 ${Math.max(16, Math.round(cardH * 0.072))}px ${fontStack}`;
    ctx.fillStyle = '#FED501';
    ctx.fillText(`${arc.totalScore.toLocaleString('pt-BR')} PTS   •   MAIOR COMBO: ${arc.maxCombo} HITS`, cw * 0.5, cy + cardH * 0.48, cardW - 28);

    // Destaque convidando para o MODO CONQUISTA (bloco verde reto, 100% encaixado dentro do cartão!)
    const ctaW = cardW - 44;
    const ctaH = Math.max(54, cardH * 0.22);
    this._drawBpr3D(ctx, cx + 22, cy + cardH * 0.58, ctaW, ctaH, 5, 5, '#01B51E', '#009A1F', '#007F16', 0);
    ctx.font = `900 ${Math.max(15, Math.round(ctaH * 0.30))}px ${fontStack}`;
    ctx.fillStyle = '#FED501';
    ctx.fillText('★ QUER VER O FINAL EXCLUSIVO DESTE LUTADOR?', cw * 0.5, cy + cardH * 0.58 + ctaH * 0.34, ctaW - 20);
    ctx.fillStyle = '#F6F7F2';
    ctx.fillText('JOGUE O MODO CONQUISTA (MELHOR DE 3 ROUNDS)!', cw * 0.5, cy + cardH * 0.58 + ctaH * 0.70, ctaW - 20);

    if (state.tick % 48 < 34) {
      ctx.font = `900 13px ${fontStack}`;
      ctx.fillStyle = '#FED501';
      ctx.fillText('TOQUE OU APERTE ENTER PARA VOLTAR À CAPA', cw * 0.5, cy + cardH - 18, cardW - 28);
    }
    ctx.restore();
  }

  _drawTowerCreditsScreen(ctx, cw, ch, state) {
    const arc = state.arcade;
    const fontStack = '"Barlow Condensed", "Impact", "Arial Narrow", system-ui, sans-serif';
    ctx.save();
    // Fundo sólido chapado canônico #0A142E (ZERO gradiente, sem #000000 absoluto!)
    ctx.fillStyle = '#0A142E';
    ctx.fillRect(0, 0, cw, ch);

    // Estrelinhas sutis
    ctx.fillStyle = 'rgba(254, 213, 1, 0.55)';
    for (let i = 0; i < 28; i++) {
      const sx = ((i * 197 + 43) % cw);
      const sy = ((i * 131 + Math.floor(state.tick * 0.35)) % ch);
      ctx.fillRect(sx, sy, 3, 3);
    }

    const saves = state.assist ? state.assist.totalCampaignSaves : 0;
    const medal = saves === 0 ? '★ VITÓRIA RAIZ (0 AJUDAS!)' : `🤝 SALVO PELO BONDE (${saves}× AJUDAS!)`;
    const rank = saves === 0 && arc.maxCombo >= 15 ? 'S+' : saves === 0 ? 'S' : saves <= 3 ? 'A' : 'LENDÁRIO';
    const heroName = state.hero && state.hero.profile ? state.hero.profile.name : 'CAMPEÃO';

    const lines = [
      { kind: 'head', text: '★ TORRE ZERADA!! ★' },
      { kind: 'sub', text: 'O FEITIÇO DO BIRO FOI QUEBRADO!' },
      { kind: 'gap' },
      { kind: 'label', text: 'CAMPEÃO DA RUA' },
      { kind: 'val', text: heroName },
      { kind: 'label', text: 'SELO DA CAMPANHA' },
      { kind: 'val', text: medal },
      { kind: 'label', text: 'PONTUAÇÃO TOTAL • MAIOR COMBO • RANK' },
      { kind: 'val', text: `${arc.totalScore.toLocaleString('pt-BR')} PTS  •  ${arc.maxCombo} HITS  •  RANK ${rank}` },
      { kind: 'gap' },
      { kind: 'head', text: 'DONA ZELI GAMES™' },
      { kind: 'sub', text: 'UM JOGO SATÍRICO BRASILEIRO POR @xrafamass' },
      { kind: 'gap' },
      { kind: 'label', text: 'ELENCO LIBERTADO' },
      { kind: 'val', text: 'GOSTOSO DA PAULISTA • LULY • JANERAL • NAMASTREZE' },
      { kind: 'val', text: 'PYX & KARAMELO • MALLIPE • FÁTIMA • MILLIPE & MARY' },
      { kind: 'gap' },
      { kind: 'label', text: 'SUB-CHEFE & CHEFÃO FINAL' },
      { kind: 'val', text: 'NIKELE (A BRUXA) • MEGA BIRO QUÂNTICO' },
      { kind: 'gap' },
      { kind: 'label', text: 'TRILHA SONORA & SOUND DESIGN' },
      { kind: 'val', text: 'MILES UNDER AN OPEN SKY • SONNISS GDC 2026 • SUNO 8-BIT' },
      { kind: 'gap' },
      { kind: 'head', text: 'OBRIGADO POR JOGAR!' },
      { kind: 'sub', text: '#BoraPraRuaOGame — APERTE QUALQUER BOTÃO PARA VOLTAR' }
    ];

    const startY = ch + 30 - arc.creditsScrollY;
    let y = startY;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (let i = 0; i < lines.length; i++) {
      const ln = lines[i];
      if (ln.kind === 'gap') {
        y += 26;
        continue;
      }
      if (y > -40 && y < ch + 40) {
        if (ln.kind === 'head') {
          ctx.fillStyle = '#FED501';
          ctx.font = `900 30px ${fontStack}`;
          ctx.fillText(ln.text, cw * 0.5, y, cw - 36);
        } else if (ln.kind === 'sub') {
          ctx.fillStyle = '#01B51E';
          ctx.font = `900 17px ${fontStack}`;
          ctx.fillText(ln.text, cw * 0.5, y, cw - 36);
        } else if (ln.kind === 'label') {
          ctx.fillStyle = '#C4C9BF';
          ctx.font = `900 14px ${fontStack}`;
          ctx.fillText(ln.text, cw * 0.5, y, cw - 36);
        } else {
          ctx.fillStyle = '#F6F7F2';
          ctx.font = `900 19px ${fontStack}`;
          ctx.fillText(ln.text, cw * 0.5, y, cw - 36);
        }
      }
      y += ln.kind === 'head' ? 40 : 28;
    }

    // Rodapé fixo discreto em bloco azul canônico para sair/printar
    ctx.fillStyle = '#0034D0';
    ctx.fillRect(0, ch - 38, cw, 38);
    ctx.fillStyle = '#FED501';
    ctx.font = `900 14px ${fontStack}`;
    ctx.fillText('F8 = PRINT #BoraPraRuaOGame   •   CLIQUE OU ENTER = VOLTAR AO MENU', cw * 0.5, ch - 19, cw - 24);
    ctx.restore();
  }

  _drawStage(ctx, state, camOffset) {
    const tick = state.tick;
    const stageCfg = STAGE_BY_ID[state.stageId] || STAGE_BY_ID[DEFAULT_STAGE_ID];
    let activeImg = this.stageImgs[stageCfg.id] || this.stageImg;
    let skyColor = stageCfg.skyColor || '#55ccbd';
    if (stageCfg.id === 'CABANA') {
      const isMillipePlaying = Boolean(state.hero && state.hero.profile && state.hero.profile.id === 'MILLIPE');
      activeImg = isMillipePlaying ? this.cabanaDiaImg : this.cabanaNoiteImg;
      skyColor = isMillipePlaying ? '#4da8c4' : '#09152e';
    }

    // Enquadramento 100% proporcional (ZERO pixel esticado / zero gambiarra de edge smear!):
    // Ancora a base do cenário no piso (y=474) e mantém proporção 16:9 intacta até y=-194!
    const iw = (activeImg && activeImg._ready && activeImg.naturalWidth) ? activeImg.naturalWidth : 1024;
    const ih = (activeImg && activeImg._ready && activeImg.naturalHeight) ? activeImg.naturalHeight : 572;
    const stageH = 668;
    const stageW = Math.round(stageH * (iw / ih));
    const stageX = Math.round(STAGE.width * 0.5 - stageW * 0.5);
    const stageY = 474 - stageH; // -194

    // Céu limpo contínuo atrás/acima (para telas verticais/retrato sem nunca esticar a imagem!)
    ctx.fillStyle = skyColor;
    ctx.fillRect(-480, -900, STAGE.width + 960, 1450);

    if (activeImg && activeImg._ready) {
      ctx.drawImage(activeImg, stageX, stageY, stageW, stageH);
      // Fusão atmosférica suave de 32px no topo (apenas se aparecer céu acima em tela vertical — sem linha dura!)
      const topGrad = ctx.createLinearGradient(0, stageY, 0, stageY + 34);
      topGrad.addColorStop(0, skyColor);
      topGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = topGrad;
      ctx.fillRect(stageX, stageY - 1, stageW, 36);
      ctx.fillStyle = stageCfg.floorColor || '#484c52';
      ctx.fillRect(-480, stageY + stageH - 2, STAGE.width + 960, 340);
    } else {
      ctx.fillStyle = skyColor;
      ctx.fillRect(-420, -120, STAGE.width + 840, 440);
      ctx.fillStyle = '#d9b587';
      ctx.fillRect(-420, 320, STAGE.width + 840, 110);
      ctx.fillStyle = '#f2c14e';
      ctx.fillRect(-420, 430, STAGE.width + 840, 240);
    }

    if (stageCfg.ambientKind === 'rua') {
      this._drawRuaBrasileiraAmbient(ctx, tick, stageX, stageY, stageW, stageH);
    } else if (stageCfg.ambientKind === 'paulista') {
      this._drawPaulistaAmbient(ctx, tick, stageX, stageY, stageW, stageH);
    } else if (stageCfg.ambientKind === 'brasilia') {
      this._drawBrasiliaAmbient(ctx, tick, stageX, stageY, stageW, stageH);
    } else if (stageCfg.ambientKind === 'praia') {
      this._drawPraiaNordesteAmbient(ctx, tick, stageX, stageY, stageW, stageH);
    } else if (stageCfg.ambientKind === 'quantico') {
      this._drawQuanticoTeslaAmbient(ctx, state, tick, stageX, stageY, stageW, stageH);
    } else if (stageCfg.ambientKind === 'cascais') {
      if (this.portugalFlagImg && this.portugalFlagImg._ready && this.portugalFlagImg.naturalWidth > 0) {
        const fi = Math.floor(tick / 7) % 16;
        const fcw = this.portugalFlagImg.naturalWidth / 4;
        const fch = this.portugalFlagImg.naturalHeight / 4;
        const col = fi % 4;
        const row = (fi / 4) | 0;
        // Encaixa a ponteira e toda a borda verde da bandeira portuguesa alinhadas ao mastro prateado da varanda!
        const fx = stageX + stageW * 0.2227;
        const fy = stageY + stageH * 0.1681;
        const fw = stageW * 0.165;
        const fh = stageH * 0.165;
        ctx.save();
        ctx.translate(fx, fy);
        ctx.rotate(0.55);
        ctx.drawImage(this.portugalFlagImg, col * fcw, row * fch, fcw, fch, -fw * 0.356, -fh * 0.135, fw, fh);
        ctx.restore();
      }
    }

    // Camada elétrica de raios durante Especiais ★ foi promovida para render() logo após _drawHyperBackground()!

    // Aura cósmica 6s APENAS no Herói pós-Reveal (nunca no Biro!) e no Boss Stage Quântico!
    if (state.cosmicAfterTimer > 0 && state.hero && this.hitCosmicImg && this.hitCosmicImg._ready && this.hitCosmicImg.naturalWidth > 0) {
      const cf = Math.floor(tick / 4) % 16;
      const ccw = this.hitCosmicImg.naturalWidth / 4;
      const cch = this.hitCosmicImg.naturalHeight / 4;
      const fade = Math.min(1, state.cosmicAfterTimer / 45);
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = fade * (this._reduceFlash ? 0.25 : 0.62);
      const sz = 360;
      ctx.drawImage(this.hitCosmicImg, (cf % 4) * ccw, ((cf / 4) | 0) * cch, ccw, cch, state.hero.x - sz * 0.5, state.hero.y - sz * 0.62, sz, sz);
      ctx.restore();
    }

    // Meteoros, Fissuras e Crateras no Combo Altíssimo OU no pós-round (atrás dos lutadores, escala proporcional!)
    const showVictoryMeteors = Boolean(state.victory && state.victory.active && state.victoryWeather === 'meteors');
    if ((state.meteorFxTimer > 0 || showVictoryMeteors) && this.meteorosCraterasImg && this.meteorosCraterasImg._ready && this.meteorosCraterasImg.naturalWidth > 0) {
      const mf = state.meteorFxTimer > 0
        ? Math.min(15, Math.floor(Math.min(0.999, Math.max(0, 1 - state.meteorFxTimer / Math.max(1, state.meteorFxMax || 96))) * 16))
        : Math.floor((tick / 4) % 16);
      const mcw = this.meteorosCraterasImg.naturalWidth / 4;
      const mch = this.meteorosCraterasImg.naturalHeight / 4;
      const drawW = 680;
      const drawH = 360;
      ctx.save();
      ctx.globalAlpha = state.meteorFxTimer > 0 ? Math.min(0.92, state.meteorFxTimer / 20) : 0.72;
      ctx.drawImage(this.meteorosCraterasImg, (mf % 4) * mcw, ((mf / 4) | 0) * mch, mcw, mch, (STAGE.width - drawW) * 0.5, STAGE.floorY - drawH + 22, drawW, drawH);
      ctx.restore();
    }

    // Chuva pós-round removida para manter a tela de vitória limpa estilo SF2!
  }

  _drawRuaBrasileiraAmbient(ctx, tick, stageX, stageY, stageW, stageH) {
    for (let i = 0; i < BAR_BULBS.length; i++) {
      const bx = stageX + stageW * BAR_BULBS[i][0];
      const by = stageY + stageH * BAR_BULBS[i][1];
      const pulse = 0.45 + 0.55 * Math.sin(tick * 0.08 + i * 0.85);
      ctx.fillStyle = pulse > 0.65 ? '#fff5b0' : '#ffcf54';
      ctx.beginPath();
      ctx.arc(bx, by, 3.2 + pulse * 1.4, 0, Math.PI * 2);
      ctx.fill();
    }

    const birdCycle = (tick * 1.35) % 1650;
    if (birdCycle < 1050) {
      const birdX = -90 + birdCycle;
      const birdY = 26 + Math.sin(tick * 0.12) * 8;
      const wing = Math.sin(tick * 0.42) * 6;
      ctx.strokeStyle = '#221324';
      ctx.lineWidth = 3;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(birdX - 8, birdY - wing);
      ctx.lineTo(birdX, birdY);
      ctx.lineTo(birdX + 8, birdY - wing);
      ctx.stroke();
      ctx.fillStyle = '#ffd633';
      ctx.beginPath();
      ctx.arc(birdX, birdY + 1, 3.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Helper Zero-GC para desenhar célula da folha Fiona 4x2 (assets/sprites/stage-props-sheet.webp) quando existir
  _drawStagePropCell(ctx, col, row, x, y, drawW, drawH, flipX = false) {
    const img = this.stagePropsImg;
    if (!img || !img._ready || !img.naturalWidth) return false;
    const cw = img.naturalWidth / 4;
    const ch = img.naturalHeight / 2;
    ctx.save();
    ctx.translate(x, y);
    if (flipX) ctx.scale(-1, 1);
    ctx.drawImage(img, col * cw, row * ch, cw, ch, -drawW * 0.5, -drawH, drawW, drawH);
    ctx.restore();
    return true;
  }

  _drawPaulistaAmbient(ctx, tick, stageX, stageY, stageW, stageH) {
    // 1. Semáforo da Avenida Paulista alternando verde -> amarelo -> vermelho no poste real
    const phase = Math.floor(tick / 150) % 3;
    const tlX = stageX + stageW * 0.417;
    const tlBaseY = stageY + stageH * 0.606;
    const glowColor = phase === 0 ? '#36f58b' : phase === 1 ? '#ffd84d' : '#ff4747';
    const glowOffsetY = phase === 0 ? 11 : phase === 1 ? 5 : -1;
    ctx.save();
    ctx.fillStyle = glowColor;
    ctx.globalAlpha = 0.88;
    ctx.beginPath();
    ctx.arc(tlX, tlBaseY + glowOffsetY, 3.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 0.26;
    ctx.beginPath();
    ctx.arc(tlX, tlBaseY + glowOffsetY, 8.2, 0, Math.PI * 2);
    ctx.fill();

    // 2. Objetos vivos desenhados pela Fiona (opacidade 100%, ZERO blocos geométricos!)
    ctx.globalAlpha = 1;
    if (this.stagePropsImg && this.stagePropsImg._ready) {
      const roadY = stageY + stageH * 0.748;
      const busX = stageX + stageW + 140 - ((tick * 1.15) % (stageW + 340));
      this._drawStagePropCell(ctx, 0, 0, busX, roadY, 92, 46, false);
      const carX = stageX - 110 + ((tick * 1.75 + 280) % (stageW + 260));
      this._drawStagePropCell(ctx, 1, 0, carX, roadY + 2, 58, 32, false);
      const bikeX = stageX + stageW + 80 - ((tick * 0.82 + 460) % (stageW + 220));
      this._drawStagePropCell(ctx, 2, 0, bikeX, roadY + 5, 36, 36, false);
      // Ave desenhada pela Fiona cruzando o céu
      const wingRow = 1;
      const wingCol = Math.floor(tick / 10) % 2 === 0 ? 1 : 2;
      const bx = stageX - 60 + ((tick * 0.95) % (stageW + 160));
      const by = 44 + Math.sin(tick * 0.08) * 7;
      this._drawStagePropCell(ctx, wingCol, wingRow, bx, by, 30, 22, false);
    }

    // 3. Reflexo solar suave RECORTADO estritamente dentro da vidraça do MASP (abaixo da viga vermelha!)
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(stageX + stageW * 0.295, stageY + stageH * 0.468);
    ctx.lineTo(stageX + stageW * 0.505, stageY + stageH * 0.522);
    ctx.lineTo(stageX + stageW * 0.505, stageY + stageH * 0.620);
    ctx.lineTo(stageX + stageW * 0.295, stageY + stageH * 0.592);
    ctx.closePath();
    ctx.clip();
    const glintX = stageX + stageW * (0.28 + ((tick * 0.0010) % 0.24));
    ctx.globalAlpha = 0.12;
    ctx.fillStyle = '#fff5cc';
    ctx.beginPath();
    ctx.moveTo(glintX, stageY + stageH * 0.45);
    ctx.lineTo(glintX + 16, stageY + stageH * 0.45);
    ctx.lineTo(glintX + 4, stageY + stageH * 0.64);
    ctx.lineTo(glintX - 12, stageY + stageH * 0.64);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    ctx.restore();
  }

  _drawBrasiliaAmbient(ctx, tick, stageX, stageY, stageW, stageH) {
    ctx.save();
    // 1. Espelho d'água do Palácio do Planalto cintilando ao sol do Cerrado
    const poolY = stageY + stageH * 0.708;
    ctx.fillStyle = '#e8fbff';
    for (let i = 0; i < 11; i++) {
      const rx = stageX + stageW * (0.14 + ((i * 0.077 + tick * 0.0005) % 0.74));
      const ry = poolY + (i % 3) * 4.2;
      const rw = 12 + Math.sin(tick * 0.08 + i * 1.7) * 6;
      ctx.globalAlpha = 0.20 + 0.18 * Math.sin(tick * 0.09 + i * 1.3);
      ctx.fillRect(rx, ry, rw, 1.8);
    }

    // 2. Bem-te-vi / ave desenhada pela Fiona (quando stage-props-sheet.webp estiver carregado)
    if (this.stagePropsImg && this.stagePropsImg._ready) {
      const bx = stageX + stageW + 60 - ((tick * 0.92) % (stageW + 180));
      const by = 48 + Math.sin(tick * 0.07) * 8;
      this._drawStagePropCell(ctx, 3, 1, bx, by, 30, 22, true);
    }
    ctx.restore();
  }

  _drawPraiaNordesteAmbient(ctx, tick, stageX, stageY, stageW, stageH) {
    ctx.save();
    // 1. Cintilação sutil do sol no mar verde-esmeralda (SEM traço feio de vento/onda!)
    ctx.fillStyle = '#fff9d6';
    for (let i = 0; i < 12; i++) {
      const sx = stageX + stageW * (0.29 + (i * 0.043));
      const sy = stageY + stageH * (0.525 + (i % 4) * 0.021);
      const twinkle = Math.max(0, Math.sin(tick * 0.10 + i * 2.3));
      if (twinkle > 0.40) {
        ctx.globalAlpha = twinkle * 0.55;
        ctx.fillRect(sx, sy, 5 + twinkle * 7, 1.8);
      }
    }

    // 2. Barquinho/jangada + gaivota desenhados pela Fiona navegando lá no fundo do horizonte!
    if (this.stagePropsImg && this.stagePropsImg._ready) {
      const boat1X = stageX + stageW * (0.26 + ((tick * 0.00028) % 0.56));
      const boat1Y = stageY + stageH * 0.525 + Math.sin(tick * 0.06) * 2.2;
      this._drawStagePropCell(ctx, 3, 0, boat1X, boat1Y, 54, 44, false);

      const boat2X = stageX + stageW * (0.80 - ((tick * 0.00019 + 0.25) % 0.52));
      const boat2Y = stageY + stageH * 0.508 + Math.cos(tick * 0.055) * 1.8;
      this._drawStagePropCell(ctx, 0, 1, boat2X, boat2Y, 36, 30, true);

      const wingCol = Math.floor(tick / 11) % 2 === 0 ? 1 : 2;
      const gx = stageX - 60 + ((tick * 0.85) % (stageW + 160));
      const gy = 38 + Math.sin(tick * 0.07) * 7;
      this._drawStagePropCell(ctx, wingCol, 1, gx, gy, 32, 22, false);
    }
    ctx.restore();
  }

  // Helper Zero-GC para desenhar raios desenhados à mão (4x2 estilo Marvel vs Street Fighter, blend aditivo 'lighter'!)
  _drawTeslaSpriteCell(ctx, col, row, x, y, drawW, drawH, rot = 0, alpha = 0.95, flipX = false) {
    const img = this.teslaLightningImg;
    if (!img || !img._ready || !img.naturalWidth) return false;
    const cw = img.naturalWidth / 4;
    const ch = img.naturalHeight / 2;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = alpha;
    ctx.translate(x, y);
    if (rot) ctx.rotate(rot);
    if (flipX) ctx.scale(-1, 1);
    ctx.drawImage(img, col * cw, row * ch, cw, ch, -drawW * 0.5, -drawH * 0.5, drawW, drawH);
    ctx.restore();
    return true;
  }

  _drawQuanticoTeslaAmbient(ctx, state, tick, stageX, stageY, stageW, stageH) {
    const coreX = stageX + stageW * 0.50;
    const coreY = stageY + stageH * 0.485;
    const leftAnchorX = stageX + stageW * 0.295;
    const rightAnchorX = stageX + stageW * 0.705;
    const panelY = stageY + stageH * 0.485;

    const impactBoost = state.tableShake > 0
      ? Math.min(1.4, state.tableShakeStrength * Math.min(1, state.tableShake / 8))
      : 0;
    const isSurging = impactBoost > 0.25 || state.superBannerTimer > 0;
    const pulse = 0.5 + 0.5 * Math.sin(tick * 0.14);

    ctx.save();
    // 1. Halo luminoso suave dentro da câmara quântica (limpo, sem linhas vetoriais finas!)
    const auraRadius = 128 * (0.94 + pulse * 0.08 + impactBoost * 0.18);
    const auraGrad = ctx.createRadialGradient(coreX, coreY, 14, coreX, coreY, auraRadius);
    auraGrad.addColorStop(0, isSurging ? 'rgba(130, 255, 255, 0.34)' : 'rgba(90, 252, 255, 0.20)');
    auraGrad.addColorStop(0.55, 'rgba(24, 218, 224, 0.08)');
    auraGrad.addColorStop(1, 'rgba(24, 218, 224, 0)');
    ctx.fillStyle = auraGrad;
    ctx.beginPath();
    ctx.arc(coreX, coreY, auraRadius, 0, Math.PI * 2);
    ctx.fill();

    // 2. SHOW DE RAIOS TESLA COREOGRAFADO — 1 DESCARGA POR VEZ (spritesheet 4x2 MvSF, ZERO anel girando, ZERO empilhamento!)
    if (this.teslaLightningImg && this.teslaLightningImg._ready) {
      const f = Math.floor(tick / 3);

      if (isSurging) {
        // Em pancada pesada / combo / especial: 1 único surto radial (bordas suavizadas) no núcleo quântico!
        const sAlpha = Math.min(0.95, 0.58 + impactBoost * 0.34);
        this._drawTeslaSpriteCell(ctx, 1, 1, coreX, coreY, 340, 260, 0, sAlpha, f % 2 === 1);
      } else {
        // Em regime normal: eletricidade viva saltando 1 DESCARGA POR VEZ (13 frames ativa + 5 frames respiro!)
        const slotLen = 18;
        const phase = tick % slotLen;
        const slot = Math.floor(tick / slotLen) % 5;
        const activeDur = 13;

        if (phase < activeDur) {
          const env = Math.sin(((phase + 0.5) / activeDur) * Math.PI);
          if (slot === 0) {
            // Slot 0: Descarga vertical RECORTADA exatamente dentro do cilindro de vidro do computador quântico!
            ctx.save();
            ctx.beginPath();
            ctx.rect(stageX + stageW * 0.402, stageY + stageH * 0.282, stageW * 0.196, stageH * 0.456);
            ctx.clip();
            this._drawTeslaSpriteCell(ctx, 2 + (f % 2), 0, coreX + (f % 2 === 0 ? -8 : 8), stageY + stageH * 0.51, 152, stageH * 0.47, 0, 0.94 * env, f % 4 >= 2);
            ctx.restore();
          } else if (slot === 1) {
            // Slot 1: Arco horizontal conectando o lustre dourado ao painel esquerdo (JOÃO PESSOA - PB)
            const spanW = (coreX - stageW * 0.042) - leftAnchorX;
            const midX = (leftAnchorX + (coreX - stageW * 0.042)) * 0.5;
            this._drawTeslaSpriteCell(ctx, f % 2, 0, midX, panelY - 4, spanW * 1.18, 98, -0.04, 0.94 * env, true);
          } else if (slot === 2) {
            // Slot 2: Faísca diagonal superior esquerda saindo do topo da câmara
            this._drawTeslaSpriteCell(ctx, 2 + (f % 2), 1, coreX - stageW * 0.095, stageY + stageH * 0.345, 158, 118, -0.22, 0.88 * env, false);
          } else if (slot === 3) {
            // Slot 3: Arco horizontal conectando o lustre dourado ao painel direito (100 QUBITS)
            const startX = coreX + stageW * 0.042;
            const spanW = rightAnchorX - startX;
            const midX = (startX + rightAnchorX) * 0.5;
            this._drawTeslaSpriteCell(ctx, f % 2, 0, midX, panelY - 4, spanW * 1.18, 98, 0.04, 0.94 * env, false);
          } else {
            // Slot 4: Faísca diagonal superior direita saindo do topo da câmara
            this._drawTeslaSpriteCell(ctx, 2 + (f % 2), 1, coreX + stageW * 0.095, stageY + stageH * 0.345, 158, 118, 0.22, 0.88 * env, true);
          }
        }
      }
    }
    ctx.restore();
  }

  // Helper reutilizável Zero-GC para desenhar grupo de torcida com braço animado e pés cravados no chão!
  _drawCrowdGroup(ctx, img, armImg, x, yBase, w, h, armCfg, tick, phaseOffset, shadowAlpha = 0.20, shadowH = 6.5) {
    if (!img || !img._ready) return;
    const waveSpeed = 0.085;
    const waveAmp = 0.10;
    const breathScaleY = 1 + Math.sin(tick * 0.055 + phaseOffset) * 0.013;

    // Sombra de contato firme no chão sob os pés (garante que nunca pareçam flutuando!)
    ctx.fillStyle = `rgba(30, 20, 15, ${shadowAlpha})`;
    ctx.beginPath();
    ctx.ellipse(x + w * 0.50, yBase - 1.5, w * 0.45, shadowH, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.translate(x + w * 0.5, yBase);
    ctx.scale(1, breathScaleY);
    ctx.drawImage(img, -w * 0.5, -h, w, h);

    if (armImg && armImg._ready && armCfg) {
      const px = -w * 0.5 + armCfg.pivotBaseX * w;
      const py = -h + armCfg.pivotBaseY * h;
      const aw = armCfg.rectW * w;
      const ah = armCfg.rectH * h;
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(Math.sin(tick * waveSpeed + phaseOffset * 0.76) * waveAmp);
      ctx.drawImage(armImg, -armCfg.pivotPartX * aw, -armCfg.pivotPartY * ah, aw, ah);
      ctx.restore();
    }
    ctx.restore();
  }

  /**
   * Camada Acetato "Teatrinho de Papel" (estilo Fiona Staples):
   * - Rua Brasileira: torcida esquerda/direita em primeiro plano + mesa de bar que chacoalha nas pancadas!
   * - Brasília (A Rampa): a mesma torcida lá atrás na esplanada (menor, pés firmes no piso de concreto + sombra de contato!).
   */
  _drawAcetateCrowdLayer(ctx, state) {
    const stageCfg = STAGE_BY_ID[state.stageId] || STAGE_BY_ID[DEFAULT_STAGE_ID];
    const tick = state.tick;

    // Brasília (A Rampa): mesma torcida do 1º cenário lá atrás na esplanada, menor e cravada no piso claro!
    if (stageCfg.ambientKind === 'brasilia') {
      const cl = ACETATE_PARTS.crowdLeft;
      const cr = ACETATE_PARTS.crowdRight;
      const distScale = 0.48;
      this._drawCrowdGroup(
        ctx, this.crowdLeftImg, this.crowdLeftArmImg,
        88, 336, cl.w * distScale, cl.h * distScale, cl.arm,
        tick, 0, 0.27, 3.8
      );
      this._drawCrowdGroup(
        ctx, this.crowdRightImg, this.crowdRightArmImg,
        616, 336, cr.w * distScale, cr.h * distScale, cr.arm,
        tick, 2.1, 0.27, 3.8
      );
      return;
    }

    if (!stageCfg.hasBarProps) return;

    // 1. Torcida Esquerda (Verde e Amarelo — Seleção) — SEM PULAR!
    {
      const cfg = ACETATE_PARTS.crowdLeft;
      this._drawCrowdGroup(ctx, this.crowdLeftImg, this.crowdLeftArmImg, cfg.x, cfg.yBase, cfg.w, cfg.h, cfg.arm, tick, 0, 0.20, 6.5);
    }

    // 2. Torcida Direita (Vermelho com Estrela Branca) — SEM PULAR!
    {
      const cfg = ACETATE_PARTS.crowdRight;
      this._drawCrowdGroup(ctx, this.crowdRightImg, this.crowdRightArmImg, cfg.x, cfg.yBase, cfg.w, cfg.h, cfg.arm, tick, 2.1, 0.20, 6.5);
    }

    // 3. MESA DE BAR (Cerveja 600ml + Copos Americanos + Bolinhos de Feijoada) — CHACOALHA NAS PANCADAS!!
    if (this.barTableImg._ready) {
      const cfg = ACETATE_PARTS.barTable;
      const shakePower = state.tableShake > 0
        ? Math.min(1.5, state.tableShakeStrength * Math.min(1, state.tableShake / 8))
        : 0;
      const tilt = shakePower > 0 ? Math.sin(tick * 1.45) * 0.095 * shakePower : 0;
      const rattleX = shakePower > 0 ? Math.cos(tick * 1.9) * 3.2 * shakePower : 0;
      const rattleY = shakePower > 0 ? Math.abs(Math.sin(tick * 1.65)) * 5.5 * shakePower : 0;
      const squashX = 1 + (shakePower > 0 ? Math.sin(tick * 1.8) * 0.035 * shakePower : 0);
      const squashY = 1 - (shakePower > 0 ? Math.sin(tick * 1.8) * 0.035 * shakePower : 0);

      // Sombra no chão sob os pés da mesa
      ctx.fillStyle = 'rgba(30, 20, 15, 0.24)';
      ctx.beginPath();
      ctx.ellipse(cfg.x + cfg.w * 0.5, cfg.yBase - 2, cfg.w * 0.44, 6.5, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.translate(cfg.x + cfg.w * 0.5 + rattleX, cfg.yBase - rattleY);
      ctx.rotate(tilt);
      ctx.scale(squashX, squashY);
      ctx.drawImage(this.barTableImg, -cfg.w * 0.5, -cfg.h, cfg.w, cfg.h);

      // Gotinhas de espuma de cerveja pulando quando a mesa treme forte!
      if (shakePower > 0.65) {
        ctx.fillStyle = '#fff9df';
        const d1 = ((tick * 3) % 14);
        ctx.beginPath();
        ctx.arc(-12, -cfg.h + 26 - d1, 2.3, 0, Math.PI * 2);
        ctx.arc(8, -cfg.h + 20 - ((tick * 4 + 5) % 14), 2.1, 0, Math.PI * 2);
        ctx.arc(20, -cfg.h + 34 - ((tick * 3 + 9) % 12), 1.9, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  // === HYPER BACKGROUND AFK JOURNEY + SUPERCELL (CORES RICAS SEM CONTORNO INTERNO!) ===
  _drawHyperBackground(ctx, cw, ch, tick, superFreeze, hyperFinishTimer) {
    if (!this._reduceFlash && ((superFreeze > 22 && superFreeze % 2 === 0) || (hyperFinishTimer > 91 && hyperFinishTimer % 2 === 0))) {
      ctx.fillStyle = '#fff9e6';
      ctx.fillRect(0, 0, cw, ch);
      return;
    }

    // Céu noturno ameixa profundo
    ctx.fillStyle = PALETTE.hyperBg1;
    ctx.fillRect(0, 0, cw, ch);

    // Aura central suave em camadas de cor (sem contorno!)
    ctx.save();
    ctx.translate(cw * 0.5, ch * 0.5);
    const maxR = Math.hypot(cw, ch) * 0.65;
    ctx.fillStyle = 'rgba(232, 50, 78, 0.14)';
    ctx.beginPath();
    ctx.arc(0, 0, maxR * 0.62, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(247, 195, 60, 0.10)';
    ctx.beginPath();
    ctx.arc(0, 0, maxR * 0.36, 0, Math.PI * 2);
    ctx.fill();

    // Raios luminosos translúcidos girando (estética AFK Journey!)
    const baseRot = tick * 0.065;
    for (let i = 0; i < 14; i++) {
      const a0 = baseRot + (i * Math.PI * 2) / 14;
      const a1 = a0 + (i % 2 === 0 ? 0.14 : 0.08);
      ctx.fillStyle = i % 3 === 0
        ? 'rgba(232, 50, 78, 0.30)'
        : i % 3 === 1
          ? 'rgba(247, 195, 60, 0.22)'
          : 'rgba(40, 216, 245, 0.18)';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(a0) * maxR * 1.4, Math.sin(a0) * maxR * 1.4);
      ctx.lineTo(Math.cos(a1) * maxR * 1.4, Math.sin(a1) * maxR * 1.4);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    // Estrelas de 4 pontas e faixas finas douradas correndo em velocidade
    for (let i = 0; i < 10; i++) {
      const y = ((i * 59 + tick * 6) % ch);
      const w = cw * (0.20 + (i % 3) * 0.12);
      const x = ((tick * (26 + i * 4) + i * 190) % (cw + w)) - w;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(247, 195, 60, 0.55)' : 'rgba(255, 248, 220, 0.45)';
      ctx.fillRect(x, y, w, 3 + (i % 2) * 2);
      if (i % 2 === 0) {
        ctx.fillStyle = '#fff2b0';
        drawFourPointStar(ctx, x + w, y + 2, 7 + (i % 3) * 2, 2.2, tick * 0.08 + i);
      }
    }
  }

  _drawShadow(ctx, fighter) {
    const heightAboveFloor = Math.max(0, STAGE.floorY - fighter.y);
    const factor = Math.max(0.32, 1 - heightAboveFloor / 340);
    ctx.fillStyle = 'rgba(28, 16, 26, 0.32)';
    ctx.beginPath();
    ctx.ellipse(fighter.x, STAGE.floorY + 3, 40 * factor, 10 * factor, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  _drawAfterimages(ctx, fighter) {
    for (let i = 0; i < fighter.afterimages.length; i++) {
      const img = fighter.afterimages[i];
      if (!img.active) continue;
      ctx.save();
      ctx.globalAlpha = img.alpha * 0.45;
      ctx.translate(img.x, img.y);
      ctx.scale(img.facing, 1);
      ctx.fillStyle = fighter.state === 'DASH' ? '#ff6b63' : '#3ee6ff';
      drawRoundedRect(ctx, -20, -144, 40, 134, 18);
      ctx.fill();
      ctx.restore();
    }
  }

  /**
   * MEGA OPTIC BLAST (AFK Journey + Supercell — ZERO CONTORNO INTERNO! As cores fazem a divisão!)
   * - 'charge': vórtice de sucção dourado-rubi puxando o Biro pra perto + estrela brilhante
   * - 'fire': feixe monumental em camadas puras de luz (aura rubi -> vermelho -> dourado -> branco cegante)
   * - 'retract': recolhe suavemente em filamento de luz pro corpo metamórfico do Tral!
   */
  _drawOpticBlast(ctx, beam, tick, dummy) {
    const { x, y, facing, halfHeight, phase, progress } = beam;
    const beamLen = 960;

    ctx.save();
    ctx.translate(x, y);
    ctx.scale(facing, 1);

    if (phase === 'charge') {
      const r = 16 + progress * 38;
      // Halo externo translúcido de sucção
      ctx.fillStyle = 'rgba(232, 50, 62, 0.26)';
      ctx.beginPath();
      ctx.arc(0, 0, r * 2.1, 0, Math.PI * 2);
      ctx.fill();

      // Anéis convergindo pra dentro (vórtice de sucção sem stroke preto!)
      ctx.strokeStyle = 'rgba(247, 195, 60, 0.85)';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(0, 0, r * (2.0 - progress * 0.9), 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = '#ff3b4e';
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = PALETTE.gold;
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.72, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#fffdf2';
      drawFourPointStar(ctx, 0, 0, r * 1.45, r * 0.35, tick * 0.25);
      ctx.restore();
      return;
    }

    const scaleH = phase === 'retract'
      ? Math.max(0.04, 1 - progress)
      : Math.min(1, 0.35 + progress * 9.0);
    const pulse = Math.sin(tick * 1.35) * 9 * scaleH;
    const auraH = (halfHeight * 1.48) * scaleH + pulse;
    const outerH = (halfHeight * 1.12) * scaleH + pulse * 0.85;
    const midH = (halfHeight * 0.74) * scaleH + pulse * 0.55;
    const coreH = (halfHeight * 0.38) * scaleH + pulse * 0.3;

    // 1. Aura translúcida externa rubi-quente (ZERO contorno preto!)
    ctx.fillStyle = 'rgba(232, 50, 62, 0.28)';
    drawRoundedRect(ctx, -36, -auraH, beamLen + 50, auraH * 2, auraH);
    ctx.fill();

    // 2. Corpo externo vermelho-rubi vibrante
    ctx.fillStyle = tick % 4 < 2 ? '#e8293f' : '#ff4054';
    drawRoundedRect(ctx, -26, -outerH, beamLen + 40, outerH * 2, outerH);
    ctx.fill();

    // 3. Camada energética dourada-solar (as cores dividem o feixe com clareza!)
    ctx.fillStyle = tick % 6 < 3 ? '#ffbe2e' : '#ffda57';
    drawRoundedRect(ctx, -18, -midH, beamLen + 32, midH * 2, midH);
    ctx.fill();

    // 4. Filamentos ciano-turquesa sutis dentro do dourado para toque Supercell
    ctx.fillStyle = 'rgba(56, 232, 255, 0.45)';
    const waveOff = Math.sin(tick * 0.9) * (midH * 0.24);
    drawRoundedRect(ctx, -10, -coreH * 1.35 + waveOff, beamLen + 20, coreH * 0.45, coreH * 0.22);
    ctx.fill();
    drawRoundedRect(ctx, -10, coreH * 0.9 - waveOff, beamLen + 20, coreH * 0.45, coreH * 0.22);
    ctx.fill();

    // 5. Núcleo branco-marfim cegante
    ctx.fillStyle = '#fffdf4';
    drawRoundedRect(ctx, -12, -coreH, beamLen + 24, coreH * 2, coreH);
    ctx.fill();

    // 6. Flor de energia na origem (onde o Tral metamórfico dispara o raio — sem stroke preto!)
    ctx.fillStyle = 'rgba(255, 190, 46, 0.42)';
    ctx.beginPath();
    ctx.ellipse(-6, 0, 44 * scaleH, auraH * 0.98, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffbe2e';
    ctx.beginPath();
    ctx.ellipse(-2, 0, 28 * scaleH, outerH * 1.05, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fffdf4';
    drawFourPointStar(ctx, 2, 0, 48 * scaleH, 16 * scaleH, tick * 0.18);

    // 7. Anéis elípticos translúcidos dourados/marfim correndo pelo feixe (ZERO contorno preto!)
    if (phase === 'fire') {
      for (let i = 0; i < 6; i++) {
        const rx = ((tick * 34 + i * 165) % beamLen);
        ctx.strokeStyle = i % 2 === 0 ? 'rgba(255, 253, 240, 0.85)' : 'rgba(247, 195, 60, 0.72)';
        ctx.lineWidth = i % 2 === 0 ? 5 : 7;
        ctx.beginPath();
        ctx.ellipse(rx, 0, 15, outerH * 1.08, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Estrela monumental + halo no ponto de impacto triturando o Biro!
      const hitDist = (dummy.x - x) * facing;
      if (hitDist > -10 && hitDist < beamLen) {
        const br = 42 + (tick % 4) * 9;
        ctx.fillStyle = 'rgba(255, 70, 88, 0.36)';
        ctx.beginPath();
        ctx.arc(hitDist, 0, br * 1.45, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#ffbe2e';
        drawFourPointStar(ctx, hitDist, 0, br * 1.35, br * 0.45, tick * 0.35);

        ctx.fillStyle = '#fffdf4';
        drawFourPointStar(ctx, hitDist, 0, br * 0.92, br * 0.32, -tick * 0.25);
      }
    }

    ctx.restore();
  }

  /**
   * Rostinho Autoral & Super Simpático do Rellik (sem plágio de Fall Guys!):
   * Olhos expressivos + sobrancelhas móveis + bochechinhas + boquinha que reage à luta!
   */
  _drawHeroFace(ctx, x, y, face, tick, outline) {
    // Bochechinhas coradas sutis (muito simpáticas!)
    if (face !== 'wide') {
      ctx.fillStyle = PALETTE.heroCheek;
      ctx.beginPath();
      ctx.ellipse(x - 10, y + 6, 4.5, 2.5, 0, 0, Math.PI * 2);
      ctx.ellipse(x + 17, y + 6, 4.5, 2.5, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    if (face === 'wide') {
      // === OLHOS ARREGALADOS NO TALO (ESPECIAL MEGA OPTIC BLAST!) ===
      const jitter = Math.sin(tick * 2.1) * 1.4;
      const lx = x - 3;
      const rx = x + 13;

      // Sobrancelhas erguidas lá em cima no susto/poder!
      ctx.strokeStyle = outline;
      ctx.lineWidth = 3.2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(lx - 7, y - 14); ctx.quadraticCurveTo(lx, y - 19, lx + 6, y - 13);
      ctx.moveTo(rx - 6, y - 13); ctx.quadraticCurveTo(rx, y - 19, rx + 7, y - 14);
      ctx.stroke();

      // Duas esferas claras arregaladas!
      ctx.fillStyle = '#F6F7F2';
      ctx.strokeStyle = outline;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(lx, y - 2, 7.8, 10.2, 0, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();

      ctx.beginPath();
      ctx.ellipse(rx, y - 2, 7.8, 10.2, 0, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();

      // Pupilas contraídas energizadas (brilhando ciano/escuro!)
      ctx.fillStyle = tick % 4 < 2 ? '#28e7ff' : outline;
      ctx.beginPath();
      ctx.arc(lx + 1 + jitter, y - 2, 3.0, 0, Math.PI * 2);
      ctx.arc(rx + 1 - jitter, y - 2, 3.0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#F6F7F2';
      ctx.beginPath();
      ctx.arc(lx - 1.5, y - 5.5, 1.8, 0, Math.PI * 2);
      ctx.arc(rx - 1.5, y - 5.5, 1.8, 0, Math.PI * 2);
      ctx.fill();

      // Boca aberta num grito épico de carregamento!
      ctx.fillStyle = outline;
      ctx.beginPath();
      ctx.ellipse(x + 5, y + 12, 6.2, 5.2, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ff9ec4';
      ctx.beginPath();
      ctx.ellipse(x + 5, y + 14.5, 3.5, 1.8, 0, 0, Math.PI * 2);
      ctx.fill();
      return;
    }

    if (face === 'hurt') {
      ctx.strokeStyle = outline;
      ctx.lineWidth = 3.2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x - 7, y - 5); ctx.lineTo(x, y - 1); ctx.lineTo(x - 7, y + 3);
      ctx.moveTo(x + 15, y - 5); ctx.lineTo(x + 8, y - 1); ctx.lineTo(x + 15, y + 3);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(x - 1, y + 10);
      ctx.quadraticCurveTo(x + 4, y + 6, x + 9, y + 10);
      ctx.stroke();
      return;
    }

    if (face === 'blink' || face === 'relief') {
      ctx.strokeStyle = outline;
      ctx.lineWidth = 3;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(x - 2, y, 4.2, Math.PI * 1.1, Math.PI * 1.9);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(x + 10, y, 4.2, Math.PI * 1.1, Math.PI * 1.9);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(x + 4, y + 7, 3.8, 0.15, Math.PI - 0.15);
      ctx.stroke();
      return;
    }

    // Normal / Focus / Effort (dando duro na luta!)
    const isEffort = face === 'effort';
    const isFocus = face === 'focus';
    const lx = x - 2;
    const rx = x + 10;

    // Olhinhos expressivos redondos-ovais com brilho duplo
    ctx.fillStyle = outline;
    const eh = isEffort ? 8.5 : isFocus ? 9.5 : 10.5;
    drawRoundedRect(ctx, lx - 3.2, y - eh * 0.5, 6.4, eh, 3.2);
    ctx.fill();
    drawRoundedRect(ctx, rx - 3.2, y - eh * 0.5, 6.4, eh, 3.2);
    ctx.fill();

    // Brilho duplo fofo nos olhos
    ctx.fillStyle = '#F6F7F2';
    ctx.beginPath();
    ctx.arc(lx + 1.1, y - 2.3, 2.0, 0, Math.PI * 2);
    ctx.arc(rx + 1.1, y - 2.3, 2.0, 0, Math.PI * 2);
    ctx.arc(lx - 1.0, y + 1.6, 1.0, 0, Math.PI * 2);
    ctx.arc(rx - 1.0, y + 1.6, 1.0, 0, Math.PI * 2);
    ctx.fill();

    // Sobrancelhas expressivas!
    ctx.strokeStyle = outline;
    ctx.lineWidth = 2.8;
    ctx.lineCap = 'round';
    if (isEffort) {
      // Determinado ("dando duro na luta!")
      ctx.beginPath();
      ctx.moveTo(lx - 5, y - 10); ctx.lineTo(lx + 4, y - 6.5);
      ctx.moveTo(rx + 5, y - 10); ctx.lineTo(rx - 4, y - 6.5);
      ctx.stroke();
      // Boca aberta de esforço/grito
      ctx.fillStyle = outline;
      ctx.beginPath();
      ctx.ellipse(x + 4, y + 9.5, 4.6, 3.8, 0, 0, Math.PI * 2);
      ctx.fill();
    } else if (isFocus) {
      ctx.beginPath();
      ctx.moveTo(lx - 4, y - 9.5); ctx.lineTo(lx + 3, y - 7.5);
      ctx.moveTo(rx + 4, y - 9.5); ctx.lineTo(rx - 3, y - 7.5);
      ctx.stroke();
      // Boquinha séria concentrada
      ctx.beginPath();
      ctx.moveTo(x + 1, y + 9); ctx.lineTo(x + 8, y + 8.2);
      ctx.stroke();
    } else {
      // Simpático & tranquilo!
      ctx.beginPath();
      ctx.moveTo(lx - 3, y - 9.5); ctx.quadraticCurveTo(lx, y - 11.5, lx + 3, y - 9.5);
      ctx.moveTo(rx - 3, y - 9.5); ctx.quadraticCurveTo(rx, y - 11.5, rx + 3, y - 9.5);
      ctx.stroke();
      // Sorrisinho fofo!
      ctx.beginPath();
      ctx.arc(x + 4, y + 7.2, 4.2, 0.2, Math.PI - 0.2);
      ctx.stroke();
    }
  }

  /**
   * Desenha o Hero Rosa — Fall Guy Autoral no estilo "Balão":
   * Silhueta contínua gordinha (sem contornos internos colidindo!) + membros curtos que esticam no golpe!
   */
  _drawBalloonHero(ctx, pose, tick, base, shade, light, outline) {
    const pad = 5.2;

    // Durante o disparo total do Mega Optic Blast (opticMorph >= 0.95),
    // o próprio boneco rosa se derrete metamorficamente num funil/canhão luminoso!
    if (pose.opticMorph >= 0.95) {
      const pulse = Math.sin(tick * 1.4) * 4;
      ctx.fillStyle = outline;
      fillBeanBridge(ctx, pose.botX, pose.botY, pose.botR + pad, pose.topX + 6, pose.topY, pose.topR + pad + pulse, -0.05);
      ctx.beginPath();
      ctx.arc(pose.botX, pose.botY, pose.botR + pad, 0, Math.PI * 2);
      ctx.arc(pose.topX + 6, pose.topY, pose.topR + pad + pulse, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = base;
      fillBeanBridge(ctx, pose.botX, pose.botY, pose.botR, pose.topX + 6, pose.topY, pose.topR + pulse, -0.05);
      ctx.beginPath();
      ctx.arc(pose.botX, pose.botY, pose.botR, 0, Math.PI * 2);
      ctx.arc(pose.topX + 6, pose.topY, pose.topR + pulse, 0, Math.PI * 2);
      ctx.fill();

      // Brilho dourado-rubi escorrendo pelo corpo metamórfico enquanto dispara o raio (sem stroke interno!)
      ctx.fillStyle = PALETTE.gold;
      ctx.beginPath();
      ctx.arc(pose.topX + 4, pose.topY, pose.topR * 0.78, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fffdf4';
      ctx.beginPath();
      ctx.arc(pose.topX + 8, pose.topY, pose.topR * 0.45, 0, Math.PI * 2);
      ctx.fill();
      return;
    }

    // === OSSATURA MÍNIMA DE BRINQUEDO (2 ossinhos por braço/perna + mãos e pés articulados!) ===
    // Resolve automaticamente cotovelos (dobram pra trás/baixo) e joelhos (dobram pra frente) por IK 2D!
    solveTwoBone(pose.baSx, pose.baSy, pose.baEx, pose.baEy, 14, 14, 1, 'baCx', 'baCy', pose);
    solveTwoBone(pose.faSx, pose.faSy, pose.faEx, pose.faEy, 15, 15, 1, 'faCx', 'faCy', pose);
    solveTwoBone(pose.blSx, pose.blSy, pose.blEx, pose.blEy, 15, 15, -1, 'blCx', 'blCy', pose);
    solveTwoBone(pose.flSx, pose.flSy, pose.flEx, pose.flEy, 15, 15, -1, 'flCx', 'flCy', pose);

    const faHandSz = pose.attackEnd === 'hand' && pose.attackEndSize > 0 ? pose.attackEndSize : pose.faHandSize;
    const faHandAng = pose.attackEnd === 'hand' && pose.attackEndSize > 0 ? pose.attackEndAngle : pose.faHandAngle;
    const flFootSz = pose.attackEnd === 'foot' && pose.attackEndSize > 0 ? pose.attackEndSize : pose.flFootSize;
    const flFootAng = pose.attackEnd === 'foot' && pose.attackEndSize > 0 ? pose.attackEndAngle : pose.flFootAngle;

    // === PASSADA 1: SILHUETA EXTERNA ÚNICA (O CONTORNO DO BALÃO ENVOLVENDO TODA A OSSATURA!) ===
    ctx.fillStyle = outline;
    ctx.strokeStyle = outline;

    // Ossinhos traseiros (ombro->cotovelo->pulso + mão, quadril->joelho->tornozelo + pé)
    strokeBalloonSegment(ctx, pose.blSx, pose.blSy, pose.blCx, pose.blCy, pose.blW + pad * 2);
    strokeBalloonSegment(ctx, pose.blCx, pose.blCy, pose.blEx, pose.blEy, pose.blW * 0.9 + pad * 2);
    fillMorphFoot(ctx, pose.blEx, pose.blEy, pose.blFootAngle, pose.blFootSize, pad);

    strokeBalloonSegment(ctx, pose.baSx, pose.baSy, pose.baCx, pose.baCy, pose.baW + pad * 2);
    strokeBalloonSegment(ctx, pose.baCx, pose.baCy, pose.baEx, pose.baEy, pose.baW * 0.9 + pad * 2);
    fillMorphHand(ctx, pose.baEx, pose.baEy, pose.baHandAngle, pose.baHandSize, pad);

    // Ossinhos dianteiros (perna + pé + braço + mão — crescem no golpe!)
    strokeBalloonSegment(ctx, pose.flSx, pose.flSy, pose.flCx, pose.flCy, pose.flW + pad * 2);
    strokeBalloonSegment(ctx, pose.flCx, pose.flCy, pose.flEx, pose.flEy, pose.flW * 0.92 + pad * 2);
    fillMorphFoot(ctx, pose.flEx, pose.flEy, flFootAng, flFootSz, pad);

    strokeBalloonSegment(ctx, pose.faSx, pose.faSy, pose.faCx, pose.faCy, pose.faW + pad * 2);
    strokeBalloonSegment(ctx, pose.faCx, pose.faCy, pose.faEx, pose.faEy, pose.faW * 0.92 + pad * 2);
    fillMorphHand(ctx, pose.faEx, pose.faEy, faHandAng, faHandSz, pad);

    // Feijão gordinho contínuo (bulge negativo = sem pescoço nem cintura marcada!)
    fillBeanBridge(ctx, pose.botX, pose.botY, pose.botR + pad, pose.midX, pose.midY, pose.midR + pad, -0.06);
    fillBeanBridge(ctx, pose.midX, pose.midY, pose.midR + pad, pose.topX, pose.topY, pose.topR + pad, -0.04);

    ctx.beginPath();
    ctx.arc(pose.botX, pose.botY, pose.botR + pad, 0, Math.PI * 2);
    ctx.arc(pose.midX, pose.midY, pose.midR + pad, 0, Math.PI * 2);
    ctx.arc(pose.topX, pose.topY, pose.topR + pad, 0, Math.PI * 2);
    ctx.fill();

    // === PASSADA 2: PELE UNIFICADA DO BALÃO (100% ZERO CONTORNOS INTERNOS!) ===
    // Membros traseiros + mãozinha e pézinho de trás em sombra suave
    ctx.fillStyle = shade;
    ctx.strokeStyle = shade;
    strokeBalloonSegment(ctx, pose.blSx, pose.blSy, pose.blCx, pose.blCy, pose.blW);
    strokeBalloonSegment(ctx, pose.blCx, pose.blCy, pose.blEx, pose.blEy, pose.blW * 0.9);
    fillMorphFoot(ctx, pose.blEx, pose.blEy, pose.blFootAngle, pose.blFootSize, 0);

    strokeBalloonSegment(ctx, pose.baSx, pose.baSy, pose.baCx, pose.baCy, pose.baW);
    strokeBalloonSegment(ctx, pose.baCx, pose.baCy, pose.baEx, pose.baEy, pose.baW * 0.9);
    fillMorphHand(ctx, pose.baEx, pose.baEy, pose.baHandAngle, pose.baHandSize, 0);

    // Corpo inteiro de feijão + perna/pé dianteiros na mesma pele vermelha!
    ctx.fillStyle = base;
    ctx.strokeStyle = base;
    strokeBalloonSegment(ctx, pose.flSx, pose.flSy, pose.flCx, pose.flCy, pose.flW);
    strokeBalloonSegment(ctx, pose.flCx, pose.flCy, pose.flEx, pose.flEy, pose.flW * 0.92);
    fillMorphFoot(ctx, pose.flEx, pose.flEy, flFootAng, flFootSz, 0);

    fillBeanBridge(ctx, pose.botX, pose.botY, pose.botR, pose.midX, pose.midY, pose.midR, -0.06);
    fillBeanBridge(ctx, pose.midX, pose.midY, pose.midR, pose.topX, pose.topY, pose.topR, -0.04);

    ctx.beginPath();
    ctx.arc(pose.botX, pose.botY, pose.botR, 0, Math.PI * 2);
    ctx.arc(pose.midX, pose.midY, pose.midR, 0, Math.PI * 2);
    ctx.arc(pose.topX, pose.topY, pose.topR, 0, Math.PI * 2);
    ctx.fill();

    // === PASSADA 3: VOLUME CEL-SHADED DO FEIJÃO, MÃOS E PÉS (ZERO CONTORNO INTERNO!) ===
    ctx.fillStyle = shade;
    fillBeanBridge(ctx, pose.botX - 6, pose.botY + 1, pose.botR * 0.72, pose.midX - 6, pose.midY, pose.midR * 0.72, -0.04);
    fillBeanBridge(ctx, pose.midX - 6, pose.midY, pose.midR * 0.72, pose.topX - 5, pose.topY + 1, pose.topR * 0.68, -0.02);
    ctx.beginPath();
    ctx.arc(pose.botX - 6, pose.botY + 1, pose.botR * 0.72, 0, Math.PI * 2);
    ctx.arc(pose.topX - 5, pose.topY + 1, pose.topR * 0.68, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = base;
    fillBeanBridge(ctx, pose.botX + 4, pose.botY - 1, pose.botR * 0.80, pose.midX + 4, pose.midY - 1, pose.midR * 0.80, -0.04);
    fillBeanBridge(ctx, pose.midX + 4, pose.midY - 1, pose.midR * 0.80, pose.topX + 4, pose.topY - 1, pose.topR * 0.78, -0.02);
    ctx.beginPath();
    ctx.arc(pose.botX + 4, pose.botY - 1, pose.botR * 0.80, 0, Math.PI * 2);
    ctx.arc(pose.topX + 4, pose.topY - 1, pose.topR * 0.78, 0, Math.PI * 2);
    ctx.fill();

    // Braço dianteiro articulado + mãozinha/mãozona fundidos por cima
    ctx.fillStyle = base;
    ctx.strokeStyle = base;
    strokeBalloonSegment(ctx, pose.faSx, pose.faSy, pose.faCx, pose.faCy, pose.faW);
    strokeBalloonSegment(ctx, pose.faCx, pose.faCy, pose.faEx, pose.faEy, pose.faW * 0.92);
    fillMorphHand(ctx, pose.faEx, pose.faEy, faHandAng, faHandSz, 0);

    // Volume na mão dianteira (sombra inferior + brilho nos nós)
    ctx.save();
    ctx.translate(pose.faEx, pose.faEy);
    ctx.rotate(faHandAng);
    ctx.fillStyle = shade;
    ctx.beginPath();
    ctx.ellipse(-faHandSz * 0.04, faHandSz * 0.34, faHandSz * 0.52, faHandSz * 0.22, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = light;
    ctx.beginPath();
    ctx.ellipse(faHandSz * 0.20, -faHandSz * 0.30, faHandSz * 0.38, faHandSz * 0.16, -0.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Volume no pé dianteiro (sola sombreada + brilho no peito do pé)
    ctx.save();
    ctx.translate(pose.flEx, pose.flEy);
    ctx.rotate(flFootAng);
    ctx.fillStyle = shade;
    ctx.beginPath();
    ctx.ellipse(flFootSz * 0.08, flFootSz * 0.22, flFootSz * 0.66, flFootSz * 0.16, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = light;
    ctx.beginPath();
    ctx.ellipse(flFootSz * 0.26, -flFootSz * 0.22, flFootSz * 0.34, flFootSz * 0.15, -0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 1 brilho suave de látex/balão no topo do feijão
    ctx.fillStyle = light;
    ctx.beginPath();
    ctx.ellipse(pose.topX - 4, pose.topY - pose.topR * 0.56, 10, 4.5, -0.32, 0, Math.PI * 2);
    ctx.fill();

    // Rostinho autoral simpático do Rellik!
    this._drawHeroFace(ctx, pose.topX + 5, pose.topY + 2, pose.face, tick, outline);
  }

  _drawMallipeArticulatedDuo(ctx, fighter, tick, comboHits) {
    if (fighter.state === 'VICTORY') {
      // Pose de Vitória oficial: os dois de testas coladas iluminadas (100% rig articulado!)
      ctx.save();
      ctx.fillStyle = 'rgba(255, 238, 166, 0.34)';
      ctx.beginPath();
      ctx.arc(0, -148, 56 + Math.sin(tick * 0.16) * 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(255, 248, 220, 0.52)';
      ctx.beginPath();
      ctx.arc(0, -148, 26, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.translate(-22, 0);
      this.charRig.draw(ctx, fighter, tick, 0, CHARACTER_SKINS.MALLIPE_RED);
      ctx.restore();

      ctx.save();
      ctx.translate(22, 0);
      ctx.scale(-1, 1);
      this.charRig.draw(ctx, fighter, tick + 12, 0, CHARACTER_SKINS.MALLIPE_WHITE);
      ctx.restore();
      ctx.restore();
      return;
    }

    if (fighter.state === 'JUMP' || fighter.state === 'ROLL') {
      ctx.save();
      ctx.translate(-16, 4);
      this.charRig.draw(ctx, fighter, tick + 6, comboHits, CHARACTER_SKINS.MALLIPE_WHITE);
      ctx.restore();
      ctx.save();
      ctx.translate(10, 0);
      this.charRig.draw(ctx, fighter, tick, comboHits, CHARACTER_SKINS.MALLIPE_RED);
      ctx.restore();
      return;
    }

    const activeIdx = fighter.duoTurn % 2; // 0 = Jaqueta Vermelha ataca | 1 = Polo Branca ataca
    const p = this._duoProxy;
    p.profile = fighter.profile;
    p.state = fighter.state === 'ATTACK' ? 'IDLE' : fighter.state;
    p.stateFrame = fighter.stateFrame;
    p.moveFrame = 0;
    p.currentMove = null;
    p.vx = fighter.vx;
    p.vy = fighter.vy;
    p.facing = fighter.facing;
    p.grounded = fighter.grounded;
    p.hitFlash = fighter.hitFlash;
    p.hitVariant = fighter.hitVariant;
    p.guardActive = fighter.guardActive;
    p.guardCrouching = fighter.guardCrouching;
    p.dashForward = fighter.dashForward;
    p.rollDir = fighter.rollDir;
    p.isSuperJumping = fighter.isSuperJumping;

    if (activeIdx === 1) {
      // Polo Branca avança atacando na frente; Jaqueta Vermelha dá cobertura logo atrás!
      ctx.save();
      ctx.translate(-28, 0);
      this.charRig.draw(ctx, p, tick + 24, 0, CHARACTER_SKINS.MALLIPE_RED);
      ctx.restore();

      ctx.save();
      ctx.translate(16, 0);
      this.charRig.draw(ctx, fighter, tick, comboHits, CHARACTER_SKINS.MALLIPE_WHITE);
      ctx.restore();
    } else {
      // Jaqueta Vermelha avança atacando na frente; Polo Branca dá cobertura logo atrás!
      ctx.save();
      ctx.translate(-28, 0);
      this.charRig.draw(ctx, p, tick + 24, 0, CHARACTER_SKINS.MALLIPE_WHITE);
      ctx.restore();

      ctx.save();
      ctx.translate(14, 0);
      this.charRig.draw(ctx, fighter, tick, comboHits, CHARACTER_SKINS.MALLIPE_RED);
      ctx.restore();
    }
  }

  _syncDuoProxy(fighter) {
    const p = this._duoProxy;
    p.profile = fighter.profile;
    p.state = fighter.state === 'ATTACK' ? 'IDLE' : fighter.state;
    p.stateFrame = fighter.stateFrame;
    p.moveFrame = 0;
    p.currentMove = null;
    p.vx = fighter.vx;
    p.vy = fighter.vy;
    p.facing = fighter.facing;
    p.grounded = fighter.grounded;
    p.hitFlash = fighter.hitFlash;
    p.hitVariant = fighter.hitVariant;
    p.guardActive = fighter.guardActive;
    p.guardCrouching = fighter.guardCrouching;
    p.dashForward = fighter.dashForward;
    p.rollDir = fighter.rollDir;
    p.isSuperJumping = fighter.isSuperJumping;
    return p;
  }

  _drawSpriteDuo(ctx, fighter, tick, primaryId, secondaryId, backX = -28, frontX = 14) {
    const p = this._syncDuoProxy(fighter);
    const activeIdx = fighter.state === 'ATTACK' ? (fighter.duoTurn || 0) : 0;
    const backId = activeIdx === 1 ? primaryId : secondaryId;
    const frontId = activeIdx === 1 ? secondaryId : primaryId;

    ctx.save();
    ctx.translate(backX, 0);
    this.spriteSheets.draw(ctx, p, tick + 24, backId);
    ctx.restore();

    ctx.save();
    ctx.translate(frontX, 0);
    this.spriteSheets.draw(ctx, fighter, tick, frontId);
    ctx.restore();
  }

  _drawNamastrezeSprite(ctx, fighter, tick) {
    const hover = Math.sin(tick * 0.11) * 4.5;
    const attacking = fighter.state === 'ATTACK' && fighter.currentMove;
    const isVictory = fighter.state === 'VICTORY';

    // 1. Stand Guerreiro Azul atrás/acima batendo pelo Namastreze!
    if (this.spriteSheets.hasReadySheet('NAMASTREZE_STAND')) {
      ctx.save();
      ctx.translate(attacking ? 18 : -8, -14 + hover * 0.5);
      ctx.globalAlpha = attacking ? 0.94 : isVictory ? 0.78 : 0.42 + Math.sin(tick * 0.09) * 0.08;
      this.spriteSheets.draw(ctx, fighter, tick, 'NAMASTREZE_STAND');
      ctx.restore();
    }

    // 2. Namastreze em lótus flutuando na frente (mantém meditação mesmo enquanto o Stand bate!)
    const bodyState = attacking ? this._syncDuoProxy(fighter) : fighter;
    ctx.save();
    ctx.translate(0, hover - 8);
    if (fighter.teleportFlash > 0) {
      ctx.globalAlpha = 0.45 + 0.55 * (1 - fighter.teleportFlash / 10);
    }
    this.spriteSheets.draw(ctx, bodyState, tick, 'NAMASTREZE_BODY');
    ctx.restore();
  }

  // Efeito "Asfalto Quente" (lente gravitacional distorcendo o cenário atrás do Singularidade — Zero-GC!)
  _drawSingularityHeatHaze(ctx, fighter, tick) {
    const wCanvas = this._singWarpCanvas;
    const wCtx = this._singWarpCtx;
    if (!wCanvas || !wCtx || !ctx.canvas || typeof ctx.getTransform !== 'function') return;

    const moving = Math.abs(fighter.vx || 0) > 0.25 || !fighter.grounded;
    const attacking = fighter.state === 'ATTACK' || fighter.state === 'DASH';
    const amp = attacking ? 8.2 : (moving ? 5.8 : 3.1);

    const boxW = 212;
    const boxH = 228;
    const x0 = fighter.x - boxW * 0.5;
    const y0 = fighter.y - 202;

    const m = ctx.getTransform();
    const scaleX = m.a;
    const scaleY = m.d;
    if (!(scaleX > 0.05 && scaleY > 0.05 && Math.abs(m.b) < 0.02 && Math.abs(m.c) < 0.02)) return;

    const cw = ctx.canvas.width;
    const ch = ctx.canvas.height;
    let sx = Math.floor(scaleX * x0 + m.e);
    let sy = Math.floor(scaleY * y0 + m.f);
    let sw = Math.ceil(scaleX * boxW);
    let sh = Math.ceil(scaleY * boxH);

    // Recorta nos limites do backing-store do canvas
    let dstOffX = 0;
    let dstOffY = 0;
    if (sx < 0) { dstOffX = -sx / scaleX; sw += sx; sx = 0; }
    if (sy < 0) { dstOffY = -sy / scaleY; sh += sy; sy = 0; }
    if (sx + sw > cw) sw = cw - sx;
    if (sy + sh > ch) sh = ch - sy;
    if (sw < 16 || sh < 16) return;

    const drawStageW = sw / scaleX;
    const drawStageH = sh / scaleY;
    const bufW = Math.min(wCanvas.width, Math.max(16, Math.round(drawStageW)));
    const bufH = Math.min(wCanvas.height, Math.max(16, Math.round(drawStageH)));

    wCtx.clearRect(0, 0, bufW, bufH);
    wCtx.drawImage(ctx.canvas, sx, sy, sw, sh, 0, 0, bufW, bufH);

    const coreX = fighter.x + fighter.facing * 4;
    const coreY = fighter.y - 114;
    const rx = attacking ? 94 : (moving ? 84 : 72);
    const ry = attacking ? 106 : (moving ? 98 : 90);

    ctx.save();
    // Clip suave em oval gravitacional ao redor da silhueta
    ctx.beginPath();
    ctx.ellipse(coreX, coreY + 4, rx, ry, 0, 0, Math.PI * 2);
    ctx.clip();

    const sliceH = 4;
    const stageLeft = x0 + dstOffX;
    const stageTop = y0 + dstOffY;
    const bufScaleY = bufH / drawStageH;

    for (let y = 0; y < drawStageH; y += sliceH) {
      const shCur = Math.min(sliceH, drawStageH - y);
      const wy = stageTop + y;
      const dyNorm = (wy - coreY) / ry;
      const falloff = Math.max(0, 1 - dyNorm * dyNorm);
      // Ondulação contínua estilo ar quente sobre asfalto + leve puxão gravitacional pro núcleo do peito!
      const wave = Math.sin(y * 0.165 + tick * 0.27) * amp + Math.sin(y * 0.072 - tick * 0.19) * (amp * 0.48);
      const pinch = Math.sin(dyNorm * Math.PI) * (attacking ? 4.2 : 2.2);
      const dx = (wave + pinch) * falloff;
      const srcY = y * bufScaleY;
      const srcH = Math.max(1, shCur * bufScaleY);
      ctx.drawImage(wCanvas, 0, srcY, bufW, srcH, stageLeft + dx, wy, drawStageW, shCur + 0.6);
    }

    // Brilho refrativo sutil de calor/gravidade (sem borda dura!)
    const grad = ctx.createRadialGradient(coreX, coreY, 12, coreX, coreY, rx);
    grad.addColorStop(0, 'rgba(34, 230, 255, 0.13)');
    grad.addColorStop(0.55, 'rgba(157, 78, 221, 0.09)');
    grad.addColorStop(1, 'rgba(13, 7, 28, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(coreX - rx, coreY - ry, rx * 2, ry * 2);
    ctx.restore();
  }

  // Prótons, elétrons, bolinhas P&B e micro-meteoros em perspectiva profunda 3D (inspirado na abertura do logo!)
  _drawSingularityCosmosParticles(ctx, fighter, tick, layer) {
    const orbs = this._singOrbs;
    if (!orbs) return;

    const erupting = fighter.singPortalPhase === 'forming'
      ? false
      : (fighter.singPortalPhase === 'emerging' || fighter.state === 'ATTACK' || fighter.state === 'DASH' || fighter.state === 'VICTORY' || (!fighter.grounded && fighter.vy < -1.5));
    const moving = Math.abs(fighter.vx || 0) > 0.25 || !fighter.grounded;
    const coreX = fighter.x + fighter.facing * 5;
    const coreY = fighter.y - (fighter.crouching ? 74 : 118);
    const maxR = erupting ? 168 : (moving ? 136 : 118);

    // Atualiza física 1 vez por tick (no passe 'back', Zero-GC!)
    if (layer === 'back' && this._singLastTick !== tick) {
      this._singLastTick = tick;
      const flowSpeed = erupting ? 1.55 : (moving ? 1.15 : 0.82);
      for (let i = 0; i < orbs.length; i++) {
        const o = orbs[i];
        o.rot += o.spin;
        if (erupting) {
          // Modo erupção (como os meteoros/bolinhas saindo do logo!): dispara em perspectiva profunda!
          o.dist += (0.014 + o.dist * 0.052) * o.speed * flowSpeed;
          o.angle += o.orbitSpeed * 0.35;
          if (o.dist > 1.16) {
            o.dist = 0.04 + ((i * 7 + tick) % 10) * 0.008;
            o.angle = ((o.angle + 2.399963) % (Math.PI * 2));
          }
        } else {
          // Modo atração gravitacional: puxa prótons, elétrons e bolinhas em espiral pro buraco negro do peito!
          const pull = (0.008 + (1.05 - Math.min(1, o.dist)) * 0.026) * o.speed * flowSpeed;
          o.dist -= pull;
          o.angle += o.orbitSpeed * (0.85 + 0.55 / (0.25 + Math.max(0.05, o.dist)));
          if (o.dist < 0.05) {
            o.dist = 0.94 + ((i * 11 + tick) % 12) * 0.015;
            o.angle = ((o.angle + 1.618033) % (Math.PI * 2));
          }
        }
      }
    }

    ctx.save();
    for (let i = 0; i < orbs.length; i++) {
      const o = orbs[i];
      const sinA = Math.sin(o.angle);
      // Separa profundidade 3D: metade passa atrás do corpo, metade passa na frente!
      const isFront = sinA >= 0;
      if ((layer === 'front') !== isFront) continue;

      const d = Math.max(0.02, o.dist);
      const rDist = d * maxR;
      const cosA = Math.cos(o.angle);
      const px = coreX + cosA * rDist;
      const py = coreY + sinA * rDist * (o.kind === 4 ? 0.84 : 0.72);
      // Perspectiva profunda (dist^2) igual às bolinhas & meteoros da abertura!
      const depthScale = 0.25 + d * d * 1.45;
      const alpha = Math.min(0.94, erupting
        ? (0.25 + d * 0.72) * (d > 0.92 ? Math.max(0, (1.16 - d) / 0.24) : 1)
        : (0.18 + Math.sin(Math.min(1, d) * Math.PI) * 0.82));
      if (alpha <= 0.03) continue;

      ctx.globalAlpha = alpha;

      if (o.kind === 4) {
        // Micro-meteoro em perspectiva profunda com cauda de plasma apontando pro buraco negro!
        const sz = (1.9 + d * d * 7.8) * (erupting ? 1.28 : 0.86);
        const tail = sz * (2.4 + d * 2.2);
        const dirSign = erupting ? -1 : 1;
        const tx = px + cosA * tail * dirSign;
        const ty = py + sinA * 0.84 * tail * dirSign;
        ctx.fillStyle = o.warm ? '#fed501' : '#22e6ff';
        ctx.beginPath();
        ctx.moveTo(px - sinA * sz * 0.55, py + cosA * sz * 0.55);
        ctx.lineTo(tx, ty);
        ctx.lineTo(px + sinA * sz * 0.55, py - cosA * sz * 0.55);
        ctx.closePath();
        ctx.fill();

        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(o.rot);
        ctx.fillStyle = '#2b2042';
        ctx.beginPath();
        for (let v = 0; v < 6; v++) {
          const va = (v * Math.PI) / 3;
          const vr = sz * (v % 2 === 0 ? 1.05 : 0.72);
          if (v === 0) ctx.moveTo(Math.cos(va) * vr, Math.sin(va) * vr);
          else ctx.lineTo(Math.cos(va) * vr, Math.sin(va) * vr);
        }
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = o.warm ? '#ffe184' : '#9ceeff';
        ctx.beginPath();
        ctx.arc(-sz * 0.2, -sz * 0.2, sz * 0.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else if (o.kind === 0) {
        // Bolinha clara de luz em perspectiva profunda (estilo abertura do logo!)
        const rad = (1.3 + depthScale * 3.1) * o.sizeMul;
        ctx.fillStyle = '#f5f9ff';
        ctx.beginPath();
        ctx.arc(px, py, rad, 0, Math.PI * 2);
        ctx.fill();
      } else if (o.kind === 1) {
        // Bolinha escura de antimatéria com aro ciano (estilo abertura do logo!)
        const rad = (1.5 + depthScale * 3.5) * o.sizeMul;
        ctx.fillStyle = '#0d0718';
        ctx.beginPath();
        ctx.arc(px, py, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'rgba(124, 232, 255, 0.72)';
        ctx.lineWidth = 1.1;
        ctx.stroke();
      } else if (o.kind === 2) {
        // Elétron ciano acelerando com rastro fino em espiral
        const rad = (1.2 + depthScale * 2.1) * o.sizeMul;
        const prevAngle = o.angle - o.orbitSpeed * 2.2;
        const prevD = erupting ? Math.max(0.02, d - 0.08) : Math.min(1.08, d + 0.07);
        ctx.strokeStyle = 'rgba(34, 230, 255, 0.58)';
        ctx.lineWidth = Math.max(1, rad * 0.65);
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(coreX + Math.cos(prevAngle) * prevD * maxR, coreY + Math.sin(prevAngle) * prevD * maxR * 0.72);
        ctx.stroke();
        ctx.fillStyle = '#7ce8ff';
        ctx.beginPath();
        ctx.arc(px, py, rad, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Próton violeta/dourado com halo quente
        const rad = (1.4 + depthScale * 2.5) * o.sizeMul;
        ctx.fillStyle = o.warm ? 'rgba(254, 213, 1, 0.36)' : 'rgba(199, 125, 255, 0.38)';
        ctx.beginPath();
        ctx.arc(px, py, rad * 2.0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = o.warm ? '#fed501' : '#e0aaff';
        ctx.beginPath();
        ctx.arc(px, py, rad, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  // Entrada cinematográfica do Singularidade no 1º round: formação do Buraco Negro -> emergência!
  _drawSingularityPortalIntro(ctx, fighter, tick, pass) {
    const phase = fighter.singPortalPhase;
    if (!phase) return;
    const p = Math.max(0, Math.min(1, fighter.singPortalProgress || 0));
    const sfx = this.singularidadeSuperFxImg;
    const vfx = this.singularidadeVfxImg;
    const cx = fighter.x;
    const cy = STAGE.floorY - 108;

    ctx.save();
    if (phase === 'forming') {
      if (pass !== 'back') { ctx.restore(); return; }
      // Buraco Negro crescendo e acelerando do vácuo (Row 2 de singularidade-super-fx-4x4.webp: 4 -> 5 -> 6 -> 7)
      const ease = 1 - Math.pow(1 - p, 2.2);
      const sz = 24 + ease * 218;
      const cell = p < 0.25 ? 4 : (p < 0.55 ? 5 : (p < 0.84 ? 6 : 7));
      if (sfx && sfx._ready && sfx.naturalWidth > 0) {
        const cw = sfx.naturalWidth / 4;
        const ch = sfx.naturalHeight / 4;
        ctx.translate(cx, cy);
        ctx.rotate(tick * (0.08 + p * 0.16));
        ctx.globalAlpha = Math.min(1, 0.25 + p * 1.25);
        ctx.drawImage(sfx, (cell % 4) * cw, ((cell / 4) | 0) * ch, cw, ch, -sz * 0.5, -sz * 0.5, sz, sz);
      }
    } else if (phase === 'emerging') {
      if (pass === 'back' && vfx && vfx._ready && vfx.naturalWidth > 0) {
        // Portal Dimensional atrás dele se dissipando enquanto ele emerge (Row 3: 10 -> 11)
        const fade = Math.max(0, 1 - p * 1.15);
        if (fade > 0.02) {
          const cw = vfx.naturalWidth / 4;
          const ch = vfx.naturalHeight / 4;
          const cell = p < 0.45 ? 10 : 11;
          const sz = 250 * (1 - p * 0.32);
          ctx.globalAlpha = fade * 0.92;
          ctx.drawImage(vfx, (cell % 4) * cw, ((cell / 4) | 0) * ch, cw, ch, cx - sz * 0.5, cy - sz * 0.5, sz, sz);
        }
      } else if (pass === 'front' && sfx && sfx._ready && sfx.naturalWidth > 0 && p < 0.65) {
        // Clarão de ruptura & cristais explodindo na frente ao sair do portal (Row 3: 8 -> 9 -> 10)
        const sp = p / 0.65;
        const cell = sp < 0.28 ? 8 : (sp < 0.62 ? 9 : 10);
        const cw = sfx.naturalWidth / 4;
        const ch = sfx.naturalHeight / 4;
        const sz = 160 + sp * 170;
        ctx.globalAlpha = Math.max(0, (1 - sp) * 0.95);
        ctx.drawImage(sfx, (cell % 4) * cw, ((cell / 4) | 0) * ch, cw, ch, cx - sz * 0.5, cy - sz * 0.5, sz, sz);
      }
    }
    ctx.restore();
  }

  _drawFighter(ctx, fighter, tick, comboHits = 0) {
    // Muralha da Fase Bônus sempre desenhada com sua folha dedicada (inclusive durante TODOS os Especiais ★!)
    if (fighter && fighter.profile && fighter.profile.id === 'BONUS_WALL') {
      this._drawBonusFakeNewsWall(ctx, fighter, tick);
      return;
    }
    const pid = fighter.profile ? fighter.profile.id : (fighter.isDummy ? 'BIRO' : '');
    const isSingularidade = pid === 'SINGULARIDADE';
    const singPortalPhase = isSingularidade ? (fighter.singPortalPhase || '') : '';
    if (isSingularidade) {
      // 1) Distorção "asfalto quente" dobrando o cenário atrás do Singularidade!
      this._drawSingularityHeatHaze(ctx, fighter, tick);
      // 2) Camada traseira de prótons, elétrons, bolinhas e micro-meteoros 3D!
      this._drawSingularityCosmosParticles(ctx, fighter, tick, 'back');
      if (singPortalPhase) {
        this._drawSingularityPortalIntro(ctx, fighter, tick, 'back');
      }
    }

    if (singPortalPhase === 'forming') {
      // Durante a formação do Buraco Negro no 1º round, só o vórtice e as partículas aparecem!
      this._drawSingularityCosmosParticles(ctx, fighter, tick, 'front');
      return;
    }

    ctx.save();
    ctx.translate(fighter.x, fighter.y);
    // Zero squash/stretch artificial no corpo — exceção apenas na materialização saindo do Buraco Negro!
    if (singPortalPhase === 'emerging') {
      const ep = Math.max(0, Math.min(1, fighter.singPortalProgress || 0));
      const matScale = 0.42 + Math.min(1, ep * 1.9) * 0.58;
      ctx.globalAlpha = Math.min(1, ep * 2.4);
      ctx.scale(fighter.facing * matScale, matScale);
    } else {
      ctx.scale(fighter.facing, 1);
    }

    // Motor Oficial de Sprite Sheets 4×4 (32, 48 ou 16 poses): vale para heróis, duplas, Stand E oponente (Biro), com fallback automático para o rig vetorial!
    if (pid && this.spriteSheets && this.spriteSheets.hasReadySheet(pid, fighter)) {
      this.spriteSheets.draw(ctx, fighter, tick);
    } else if (!fighter.isDummy && pid === 'NAMASTREZE' && this.spriteSheets && this.spriteSheets.hasReadySheet('NAMASTREZE_BODY')) {
      this._drawNamastrezeSprite(ctx, fighter, tick);
    } else if (!fighter.isDummy && pid === 'PYX_KARAMELO' && this.spriteSheets && this.spriteSheets.hasReadySheet('PYX') && this.spriteSheets.hasReadySheet('KARAMELO')) {
      this._drawSpriteDuo(ctx, fighter, tick, 'PYX', 'KARAMELO', -34, 18);
    } else if (!fighter.isDummy && pid === 'MALLIPE' && this.spriteSheets && this.spriteSheets.hasReadySheet('MALLIPE_RED') && this.spriteSheets.hasReadySheet('MALLIPE_WHITE')) {
      this._drawSpriteDuo(ctx, fighter, tick, 'MALLIPE_RED', 'MALLIPE_WHITE', -28, 15);
    } else if (!fighter.isDummy && pid === 'NAMASTREZE') {
      drawNamastrezeFighter(ctx, fighter, tick);
    } else if (!fighter.isDummy && pid === 'PYX_KARAMELO') {
      drawPyxKarameloDuo(ctx, fighter, tick);
    } else if (!fighter.isDummy && pid === 'MALLIPE') {
      this._drawMallipeArticulatedDuo(ctx, fighter, tick, comboHits);
    } else {
      this.charRig.draw(ctx, fighter, tick, comboHits);
    }

    // Escudo Cristalino AFK Journey + Supercell (ZERO contorno preto interno — pura luz em facetas!)
    if (fighter.guardActive && fighter.state !== 'ATTACK' && fighter.state !== 'HITSTUN') {
      this._drawGuardShield(ctx, fighter, tick);
    }

    ctx.restore();

    if (isSingularidade) {
      if (singPortalPhase) {
        this._drawSingularityPortalIntro(ctx, fighter, tick, 'front');
      }
      // 3) Camada frontal de elétrons, bolinhas P&B e micro-meteoros em perspectiva profunda!
      this._drawSingularityCosmosParticles(ctx, fighter, tick, 'front');
    }
  }

  // Explosão da Granada (↓ + SP) — Tema Estrela Branca de 5 Pontas + Fundo Vermelho (estrela cresce e some!)
  _drawBombBlast(ctx, blast, tick) {
    const p = 1 - blast.timer / Math.max(1, blast.maxTimer); // 0 -> 1
    const alpha = Math.max(0, 1 - Math.max(0, p - 0.35) / 0.65);
    const radius = 36 + Math.sin(Math.min(1, p * 1.4) * Math.PI * 0.5) * 102;

    ctx.save();
    ctx.translate(blast.x, blast.y);
    ctx.globalAlpha = alpha;

    // 1. Onda de choque externa vermelha
    ctx.strokeStyle = '#ff3844';
    ctx.lineWidth = Math.max(2, (1 - p) * 11);
    ctx.beginPath();
    ctx.arc(0, 0, radius * 1.16, 0, Math.PI * 2);
    ctx.stroke();

    // 2. Nuvem explosiva de fundo vermelho escuro -> vermelho vibrante
    ctx.fillStyle = '#b51422';
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI * 2 * i) / 6 + 0.2;
      const dist = radius * 0.56;
      ctx.beginPath();
      ctx.arc(Math.cos(a) * dist, Math.sin(a) * dist, radius * 0.46, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = tick % 2 === 0 ? '#d91c2b' : '#ff3342';
    ctx.beginPath();
    ctx.arc(0, 0, radius * 0.86, 0, Math.PI * 2);
    ctx.fill();

    // 3. A MESMA ESTRELA BRANCA DE 5 PONTAS (reta, sem girar!) aumentando e sumindo com a explosão!
    const starOuter = radius * (0.58 + p * 0.48);
    const starInner = starOuter * 0.41;
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI * 0.5 + (i * Math.PI) / 5;
      const rad = i % 2 === 0 ? starOuter : starInner;
      const px = Math.cos(a) * rad;
      const py = Math.sin(a) * rad;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fillStyle = '#F6F7F2';
    ctx.fill();
    ctx.lineJoin = 'round';
    ctx.lineWidth = Math.max(2.2, 4.0 * alpha);
    ctx.strokeStyle = '#22121f';
    ctx.stroke();

    ctx.restore();
  }
  // Fundo monumental do Especial FAZ O L:
  // 1) Ilustração gigante em cores chapadas estilo Fiona Staples (bandeira + funda na fumaça) atrás de tudo
  // 2) Faixa de luz/rajadão nas cores da Palestina REDUZIDA e suave para valorizar a ilustração!
  _drawPalestineRajadaoBg(ctx, cr, tick) {
    const dir = cr.facing;
    const intensity = cr.phase === 'rush' ? 1.0 : cr.busRise * 0.78;
    if (intensity <= 0.02) return;

    const leftX = -260;
    const fullW = STAGE.width + 520;

    // 1. Ilustração gigante estilo Fiona Staples preenchendo o céu/fundo do especial
    if (this.fazolSlingBgImg && this.fazolSlingBgImg._ready) {
      const bgW = 1080;
      const bgH = 608;
      const driftX = (cr.progress || 0) * 28 * dir;
      const cx = STAGE.width * 0.5 + driftX * 0.4;
      const topY = STAGE.floorY - bgH + 62;

      ctx.save();
      ctx.globalAlpha = Math.min(0.95, 0.25 + intensity * 0.72);
      ctx.translate(cx, topY + bgH * 0.5);
      if (dir === -1) ctx.scale(-1, 1);
      ctx.drawImage(this.fazolSlingBgImg, -bgW * 0.5, -bgH * 0.5, bgW, bgH);
      ctx.restore();
    }

    // 2. Efeito de luz / Rajadão Palestina reduzido e elegante (sem ofuscar a arte gigante atrás!)
    const cy = STAGE.floorY - 118;
    const pulse = Math.sin(tick * 1.1) * 5 * intensity;
    const totalH = (128 * intensity) + pulse;
    const stripeH = totalH / 3;

    ctx.save();
    ctx.globalAlpha = 0.30 * intensity;

    ctx.fillStyle = 'rgba(24, 156, 76, 0.22)';
    ctx.fillRect(leftX, cy - totalH * 0.58, fullW, totalH * 1.16);

    ctx.fillStyle = '#12131a';
    ctx.fillRect(leftX, cy - totalH * 0.5, fullW, stripeH + 1);

    ctx.fillStyle = '#f5f7fa';
    ctx.fillRect(leftX, cy - totalH * 0.5 + stripeH, fullW, stripeH + 1);

    ctx.fillStyle = '#169648';
    ctx.fillRect(leftX, cy - totalH * 0.5 + stripeH * 2, fullW, stripeH + 1);

    // Cunha vermelha suave na origem
    ctx.fillStyle = '#e52432';
    ctx.beginPath();
    if (dir === 1) {
      ctx.moveTo(leftX, cy - totalH * 0.52);
      ctx.lineTo(cr.busX + 120 + Math.sin(tick * 0.8) * 12, cy);
      ctx.lineTo(leftX, cy + totalH * 0.52);
    } else {
      ctx.moveTo(leftX + fullW, cy - totalH * 0.52);
      ctx.lineTo(cr.busX - 120 - Math.sin(tick * 0.8) * 12, cy);
      ctx.lineTo(leftX + fullW, cy + totalH * 0.52);
    }
    ctx.closePath();
    ctx.fill();

    // Riscos sutis de velocidade cruzando o fundo
    ctx.globalAlpha = 0.26 * intensity;
    ctx.fillStyle = '#f5f7fa';
    for (let i = 0; i < 6; i++) {
      const speedX = ((tick * 30 + i * 210) % fullW);
      const sx = dir === 1 ? leftX + speedX : leftX + fullW - speedX;
      const sy = cy - totalH * 0.42 + ((i * 31) % Math.max(20, totalH * 0.84));
      ctx.fillRect(sx, sy, 76, 3);
    }

    ctx.restore();
  }

  // Ponto de Ônibus da Avenida Paulista em contra-plongée (Arte Fiona Staples!)
  _drawBusStop(ctx, cr, tick) {
    const rise = cr.busRise;
    if (rise <= 0.01) return;
    const baseY = STAGE.floorY + 18 + (1 - rise) * 230;
    const bx = cr.busX;

    ctx.save();

    // Sombra pesada do ponto de ônibus na calçada
    ctx.fillStyle = 'rgba(18, 12, 26, 0.42)';
    ctx.beginPath();
    ctx.ellipse(bx, STAGE.floorY + 6, 138 * rise, 15 * rise, 0, 0, Math.PI * 2);
    ctx.fill();

    if (this.fazolBusStopImg && this.fazolBusStopImg._ready) {
      const drawW = 336;
      const drawH = 240;
      ctx.translate(bx, baseY);
      if (cr.facing === -1) ctx.scale(-1, 1);
      ctx.drawImage(this.fazolBusStopImg, -drawW * 0.5 + 34, -drawH, drawW, drawH);
    } else {
      const roofY = baseY + cr.roofOffsetY;
      ctx.fillStyle = '#22121f';
      drawRoundedRect(ctx, bx - 110, roofY, 220, baseY - roofY, 6);
      ctx.fill();
      ctx.fillStyle = '#566070';
      ctx.fillRect(bx - 106, roofY + 4, 212, 16);
    }

    ctx.restore();
  }

  // Close-up cinematográfico de 0.55s no rosto furioso do Gostoso da Paulista convocando a galera!
  _drawFazOLCloseup(ctx, cw, ch, cr, tick) {
    const p = 1 - cr.closeupTimer / Math.max(1, cr.closeupMax); // 0 -> 1
    const slideIn = Math.min(1, p * 5.2);
    const slideOut = p > 0.82 ? Math.max(0, 1 - (p - 0.82) / 0.18) : 1;
    const ease = slideIn * slideOut;

    const bandH = ch * 0.56 * Math.max(0.15, ease);
    const bandY = (ch - bandH) * 0.5;
    const zoom = 1.0 + p * 0.14;
    const shakeX = (Math.sin(tick * 2.1) * 4) * (1 - p * 0.5);
    const shakeY = (Math.cos(tick * 2.7) * 3) * (1 - p * 0.5);

    ctx.save();

    ctx.fillStyle = `rgba(10, 8, 16, ${0.68 * ease})`;
    ctx.fillRect(0, 0, cw, ch);

    ctx.beginPath();
    ctx.moveTo(0, bandY + 18);
    ctx.lineTo(cw, bandY - 18);
    ctx.lineTo(cw, bandY + bandH - 18);
    ctx.lineTo(0, bandY + bandH + 18);
    ctx.closePath();

    ctx.save();
    ctx.clip();

    if (this.fazolCloseupImg && this.fazolCloseupImg._ready) {
      const img = this.fazolCloseupImg;
      const scaleCover = Math.max(cw / img.width, (bandH + 44) / img.height) * zoom;
      const dw = img.width * scaleCover;
      const dh = img.height * scaleCover;
      ctx.translate(cw * 0.5 + shakeX, ch * 0.5 + shakeY);
      if (cr.facing === -1) ctx.scale(-1, 1);
      ctx.drawImage(img, -dw * 0.5, -dh * 0.5, dw, dh);
    } else {
      ctx.fillStyle = '#18141f';
      ctx.fillRect(0, bandY - 24, cw, bandH + 48);
    }

    if (p < 0.20) {
      const fAlpha = (1 - p / 0.20) * (this._reduceFlash ? 0.18 : 0.72);
      ctx.fillStyle = `rgba(246, 247, 242, ${fAlpha.toFixed(2)})`;
      ctx.fillRect(0, 0, cw, ch);
    }
    ctx.restore();

    ctx.restore();
  }

  // Avalanche da Passeata Fiona Staples arrastando tremendo + Bandeiras do Brasil e da Palestina tremulando ao vivo!
  _drawCrowdRush(ctx, cr, tick) {
    const dir = cr.facing;
    const shakeX = Math.sin(tick * 1.95) * 4.0;
    const bounceY = Math.abs(Math.sin(tick * 0.62)) * 8.0;
    const stripW = cr.stripWidth;
    const drawH = 228;
    const floorY = STAGE.floorY + 6;
    const drawX = cr.crowdX + shakeX;

    ctx.save();

    // 1. Sombra corrida coletiva na calçada
    ctx.fillStyle = 'rgba(18, 12, 26, 0.36)';
    ctx.beginPath();
    ctx.ellipse(drawX + stripW * 0.5, STAGE.floorY + 4, stripW * 0.52, 15, 0, 0, Math.PI * 2);
    ctx.fill();

    // 2. Bandeiras do Brasil e da Palestina tremulando ao vivo ATRÁS/ACIMA da passeata!
    drawPalestineFlag(ctx, drawX + stripW * 0.16, floorY - 128 - bounceY * 0.7, 86, 74, 44, tick, -dir, '#22121f');
    drawBrazilFlag(ctx, drawX + stripW * 0.42, floorY - 138 - bounceY * 0.85, 92, 78, 46, tick + 6, -dir, '#22121f');
    drawPalestineFlag(ctx, drawX + stripW * 0.68, floorY - 134 - bounceY * 0.75, 88, 76, 44, tick + 13, -dir, '#22121f');
    drawBrazilFlag(ctx, drawX + stripW * 0.88, floorY - 124 - bounceY * 0.65, 82, 70, 42, tick + 19, -dir, '#22121f');

    // 3. Manifestantes animados em 4 fases reais de corrida (3 fileiras compactas — cara de multidão sem frames extras!)
    if (this.passeataRunSheetImg && this.passeataRunSheetImg._ready && this.passeataRunSheetImg.naturalWidth > 0) {
      const runners = 15;
      for (let i = 0; i < runners; i++) {
        const rowLayer = i < 5 ? 0 : (i < 10 ? 1 : 2);
        const idxInRow = i % 5;
        const rowShift = rowLayer === 0 ? -14 : (rowLayer === 1 ? 10 : -4);
        const rx = drawX + ((idxInRow + 0.5) / 5) * stripW + rowShift;
        const ry = floorY + (rowLayer === 0 ? -18 : (rowLayer === 1 ? -8 : 4));
        const charRow = (i + rowLayer) % 4;
        const phase = (i * 2 + rowLayer) % 4;
        const runFrame = (Math.floor(tick / 4) + phase) % 4;
        const bob = Math.abs(Math.sin(tick * 0.45 + i * 1.1)) * 4;
        const size = rowLayer === 0 ? 132 : (rowLayer === 1 ? 152 : 172);

        if (rowLayer >= 1 && (runFrame === 0 || runFrame === 2)) {
          ctx.fillStyle = 'rgba(245, 232, 205, 0.36)';
          ctx.beginPath();
          ctx.ellipse(rx - dir * 18, ry - 4, 11, 5, 0, 0, Math.PI * 2);
          ctx.fill();
        }
        this._drawSheetCell4x4(ctx, this.passeataRunSheetImg, charRow * 4 + runFrame, rx, ry - bob, size, size, dir);
      }
    } else if (this.fazolPasseataImg && this.fazolPasseataImg._ready) {
      ctx.save();
      if (dir === 1) {
        ctx.drawImage(this.fazolPasseataImg, drawX, floorY - drawH - bounceY, stripW, drawH);
      } else {
        ctx.translate(drawX + stripW, 0);
        ctx.scale(-1, 1);
        ctx.drawImage(this.fazolPasseataImg, 0, floorY - drawH - bounceY, stripW, drawH);
      }
      ctx.restore();
    }

    ctx.restore();
  }

  _drawGuardShield(ctx, fighter, tick) {
    const sy = fighter.guardCrouching ? -46 : -74;
    const sh = fighter.guardCrouching ? 44 : 66;
    const isTwoFinger = fighter.twoFingerGuard;
    const pulse = 1 + Math.sin(tick * 0.25) * 0.05;
    const sx = 34;

    ctx.save();
    ctx.translate(sx, sy);
    ctx.scale(pulse, pulse);

    // 1. Halo translúcido externo suave
    ctx.fillStyle = isTwoFinger ? 'rgba(247, 195, 60, 0.22)' : 'rgba(46, 224, 255, 0.22)';
    ctx.beginPath();
    ctx.ellipse(2, 0, 22, sh * 0.86, 0, 0, Math.PI * 2);
    ctx.fill();

    // 2. Corpo do escudo em hexágono/losango alongado (estética cristal AFK Journey, sem stroke interno!)
    ctx.fillStyle = isTwoFinger ? 'rgba(247, 195, 60, 0.58)' : 'rgba(40, 216, 245, 0.56)';
    ctx.beginPath();
    ctx.moveTo(-4, -sh * 0.72);
    ctx.lineTo(14, -sh * 0.42);
    ctx.lineTo(18, 0);
    ctx.lineTo(14, sh * 0.42);
    ctx.lineTo(-4, sh * 0.72);
    ctx.lineTo(2, 0);
    ctx.closePath();
    ctx.fill();

    // 3. Faceta luminosa interna (cor faz a divisão, zero linha preta!)
    ctx.fillStyle = isTwoFinger ? '#fff2b0' : '#b8f8ff';
    ctx.beginPath();
    ctx.moveTo(2, -sh * 0.56);
    ctx.lineTo(13, -sh * 0.30);
    ctx.lineTo(16, 0);
    ctx.lineTo(13, sh * 0.30);
    ctx.lineTo(2, sh * 0.56);
    ctx.lineTo(7, 0);
    ctx.closePath();
    ctx.fill();

    // 4. Fio de brilho claro na borda frontal
    ctx.fillStyle = '#F6F7F2';
    ctx.beginPath();
    ctx.ellipse(13, -sh * 0.16, 2.8, sh * 0.26, -0.1, 0, Math.PI * 2);
    ctx.fill();

    // 5. Duas estrelinhas de 4 pontas (runas mágicas) flutuando nos vértices do escudo!
    const bob = Math.sin(tick * 0.2) * 3;
    ctx.fillStyle = '#F6F7F2';
    drawFourPointStar(ctx, 12, -sh * 0.54 + bob, 8.5, 2.6, tick * 0.08);
    drawFourPointStar(ctx, 12, sh * 0.54 - bob, 7.0, 2.2, -tick * 0.08);

    ctx.restore();
  }

  // === ESPECIAIS DO LULY NA ARENA (1: URNA ELETRÔNICA | 2: CABINE + SENHORINHA | 3: JOVENS ATROPELANDO) ===
  _drawLulySuperArena(ctx, ls, tick) {
    if (ls.kind === 1) {
      // ESPECIAL 1: URNA ELETRÔNICA 3D CEL-SHADED ESTILO QUADRINHO CAINDO NO BIRO!
      const ux = ls.targetX;
      const uy = ls.urnaY - ls.urnaBounce;
      const w = 186;
      const h = 122;
      const alt = Math.max(0, STAGE.floorY - uy);
      const shadowScale = Math.max(0.25, 1 - alt / 460);

      ctx.save();
      // Rastro cinético vertical durante a queda
      if (alt > 18) {
        ctx.fillStyle = 'rgba(247, 195, 60, 0.24)';
        ctx.fillRect(ux - w * 0.44, uy - h - 180, w * 0.88, 190);
        ctx.strokeStyle = 'rgba(255, 245, 200, 0.75)';
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.moveTo(ux - 66, uy - h - 140); ctx.lineTo(ux - 66, uy - h - 12);
        ctx.moveTo(ux + 68, uy - h - 160); ctx.lineTo(ux + 68, uy - h - 18);
        ctx.stroke();
      }

      // Sombra de contato no chão
      ctx.fillStyle = 'rgba(18, 10, 26, 0.42)';
      ctx.beginPath();
      ctx.ellipse(ux + 4, STAGE.floorY + 4, 96 * shadowScale, 14 * shadowScale, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.translate(ux, uy);

      const usedPaintedUrna = drawProjectileSpriteCell(ctx, 6, 0, -h * 0.54, 218, 218, 0, 1);
      if (!usedPaintedUrna) {
      // PASSADA 1: SILHUETA EXTERNA ÚNICA 3D (plano superior inclinado + frente + base)
      const drawUrnaOuter = (pad) => {
        ctx.beginPath();
        ctx.moveTo(-w * 0.43 - pad, -h - 18 - pad);
        ctx.lineTo(w * 0.43 + pad, -h - 18 - pad);
        ctx.lineTo(w * 0.52 + pad, -h + 10);
        ctx.lineTo(w * 0.52 + pad, -6 + pad);
        ctx.lineTo(-w * 0.52 - pad, -6 + pad);
        ctx.lineTo(-w * 0.52 - pad, -h + 10);
        ctx.closePath();
        ctx.fill();
      };
      ctx.fillStyle = '#22121f';
      drawUrnaOuter(4.5);

      // PASSADA 2: CARCAÇA EM 3 PLANOS DE COR CEL-SHADED (bege creme / sombra lateral / topo claro)
      // Topo inclinado (visão 3/4 de cima!)
      ctx.fillStyle = '#f2efe6';
      ctx.beginPath();
      ctx.moveTo(-w * 0.43, -h - 18);
      ctx.lineTo(w * 0.43, -h - 18);
      ctx.lineTo(w * 0.52, -h + 10);
      ctx.lineTo(-w * 0.52, -h + 10);
      ctx.closePath();
      ctx.fill();

      // Face frontal inclinada
      ctx.fillStyle = '#e0dcd0';
      ctx.beginPath();
      ctx.moveTo(-w * 0.52, -h + 10);
      ctx.lineTo(w * 0.52, -h + 10);
      ctx.lineTo(w * 0.52, -6);
      ctx.lineTo(-w * 0.52, -6);
      ctx.closePath();
      ctx.fill();

      // Sombra lateral esquerda & chanfro inferior
      ctx.fillStyle = '#c5bfb0';
      ctx.fillRect(-w * 0.52, -20, w * 1.04, 14);
      ctx.beginPath();
      ctx.moveTo(-w * 0.52, -h + 10);
      ctx.lineTo(-w * 0.36, -h + 10);
      ctx.lineTo(-w * 0.40, -6);
      ctx.lineTo(-w * 0.52, -6);
      ctx.closePath();
      ctx.fill();

      // Brasão / Tarja superior "JUSTIÇA ELEITORAL"
      ctx.fillStyle = '#155c32';
      drawRoundedRect(ctx, -w * 0.38, -h - 11, w * 0.76, 15, 4);
      ctx.fill();
      ctx.fillStyle = '#f7e58c';
      ctx.font = '900 9.5px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('★ JUSTIÇA ELEITORAL ★', 0, -h - 0.5);

      // Moldura esquerda da tela LCD com profundidade + reflexo diagonal
      ctx.fillStyle = '#202630';
      drawRoundedRect(ctx, -w * 0.46, -h + 18, 92, 78, 8);
      ctx.fill();
      ctx.fillStyle = '#e8f5fa';
      drawRoundedRect(ctx, -w * 0.46 + 5, -h + 23, 82, 68, 5);
      ctx.fill();
      // Reflexo cel-shaded no vidro LCD
      ctx.fillStyle = 'rgba(255, 255, 255, 0.58)';
      ctx.beginPath();
      ctx.moveTo(-w * 0.46 + 10, -h + 23);
      ctx.lineTo(-w * 0.46 + 28, -h + 23);
      ctx.lineTo(-w * 0.46 + 14, -h + 91);
      ctx.lineTo(-w * 0.46 + 5, -h + 91);
      ctx.closePath();
      ctx.fill();
      // Conteúdo do LCD: cabeçalho "PRESIDENTE" + dígitos [1][3] em caixinhas!
      ctx.fillStyle = '#1d222b';
      ctx.font = '900 8px system-ui, sans-serif';
      ctx.fillText('PRESIDENTE', -w * 0.46 + 46, -h + 34);
      ctx.fillStyle = '#F6F7F2';
      ctx.strokeStyle = '#1d222b';
      ctx.lineWidth = 2;
      ctx.fillRect(-w * 0.46 + 14, -h + 40, 28, 34);
      ctx.strokeRect(-w * 0.46 + 14, -h + 40, 28, 34);
      ctx.fillRect(-w * 0.46 + 48, -h + 40, 28, 34);
      ctx.strokeRect(-w * 0.46 + 48, -h + 40, 28, 34);
      ctx.fillStyle = '#1d222b';
      ctx.font = '900 24px system-ui, sans-serif';
      ctx.fillText('1', -w * 0.46 + 28, -h + 66);
      ctx.fillText('3', -w * 0.46 + 62, -h + 66);
      ctx.fillStyle = '#158f3c';
      ctx.font = '900 7.5px system-ui, sans-serif';
      ctx.fillText('LULY • PARTIDO 13', -w * 0.46 + 46, -h + 85);

      // Painel direito: Teclado numérico preto real (3×3) + teclas BRANCO / CORRIGE / CONFIRMA!
      ctx.fillStyle = '#181a22';
      drawRoundedRect(ctx, 10, -h + 18, 78, 78, 8);
      ctx.fill();
      // Grade de 9 teclas numéricas
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
          const num = r * 3 + c + 1;
          const kx = 17 + c * 22;
          const ky = -h + 24 + r * 14;
          const activeKey = (num === 1 || num === 3);
          ctx.fillStyle = activeKey ? '#343b4d' : '#262a36';
          drawRoundedRect(ctx, kx, ky, 18, 11, 2.5);
          ctx.fill();
          ctx.fillStyle = activeKey ? '#f7e58c' : '#d2d8e4';
          ctx.font = '900 8px system-ui, sans-serif';
          ctx.fillText(String(num), kx + 9, ky + 8.5);
        }
      }
      // Teclas BRANCO (branca), CORRIGE (laranja) e CONFIRMA (verde piscando!)
      ctx.fillStyle = '#f2f4f8';
      drawRoundedRect(ctx, 15, -h + 72, 18, 17, 3); ctx.fill();
      ctx.fillStyle = '#eb6b26';
      drawRoundedRect(ctx, 35, -h + 72, 20, 17, 3); ctx.fill();
      ctx.fillStyle = tick % 6 < 3 ? '#18b846' : '#32eb68';
      drawRoundedRect(ctx, 57, -h + 67, 26, 22, 4); ctx.fill();
      ctx.fillStyle = '#F6F7F2';
      ctx.font = '900 6.2px system-ui, sans-serif';
      ctx.fillText('CONF.', 70, -h + 81);
      }

      // Ondas sonoras e selo 3D sem contorno do PILILIM!
      if (ls.pililimTimer > 0) {
        const waveR = 40 + (46 - ls.pililimTimer) * 2.4;
        ctx.strokeStyle = 'rgba(1, 181, 30, 0.72)';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(0, -h * 0.5, waveR, -Math.PI * 0.85, -Math.PI * 0.15);
        ctx.stroke();

        const pw = 148;
        const ph = 30;
        const pSlope = -0.06;
        ctx.save();
        ctx.translate(0, -h - 30);
        this._drawBpr3D(ctx, -pw * 0.5, -ph * 0.5 - (pw * 0.5) * pSlope, pw, ph, 4, 4, '#01B51E', '#009A1F', '#007F16', pSlope);
        ctx.transform(1, pSlope, 0, 1, 0, 0);
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = '900 20px "Barlow Condensed", "Impact", "Arial Narrow", system-ui, sans-serif';
        ctx.fillStyle = '#FED501';
        ctx.fillText('♪ PILILIM!! ♪', 0, 1, pw - 14);
        ctx.restore();
      }
      ctx.restore();
    } else if (ls.kind === 2) {
      // ESPECIAL 2: ARMA SECRETA — CABINE DE VOTAÇÃO PINTADA + VOVÓ EM 4 PASSOS + REAÇÕES HQ + CONFETE!
      const bx = ls.targetX + ls.boothShake;
      const explodeLift = ls.boothExplode * 320;
      const by = ls.boothY - explodeLift;
      const bw = 158;
      const bh = 202;

      if (this.lulyVovoSheetImg && this.lulyVovoSheetImg._ready && this.lulyVovoSheetImg.naturalWidth > 0) {
        const sheet = this.lulyVovoSheetImg;
        ctx.save();
        ctx.translate(bx, by);
        ctx.rotate(ls.boothExplode * 0.45 + ls.boothShake * 0.008);

        // Sombra de contato da cabine
        ctx.fillStyle = 'rgba(18, 10, 26, 0.36)';
        ctx.beginPath();
        ctx.ellipse(0, 4, 86, 13, 0, 0, Math.PI * 2);
        ctx.fill();

        // Linha 3 (células 8..11): Cabine aberta -> fechada -> cortina esvoaçando -> estufada com estrelas
        let boothCell = 8;
        if (ls.boothExplode > 0 || ls.pililimTimer > 0) {
          boothCell = 11;
        } else if (ls.vovoInside) {
          const cycle = Math.floor(tick / 6) % 4;
          boothCell = cycle === 0 ? 9 : (cycle === 1 || cycle === 3 ? 10 : 11);
        }
        this._drawSheetCell4x4(ctx, sheet, boothCell, 0, 4, 216, 216, 1);

        // Linha 4 (células 12..15): Confetes & notas musicais no PILILIM!
        if (ls.pililimTimer > 0 || ls.boothExplode > 0) {
          const cf = Math.floor(tick / 4) % 4;
          const lift = ls.pililimTimer > 0 ? (46 - ls.pililimTimer) * 0.9 : 14;
          this._drawSheetCell4x4(ctx, sheet, 12 + cf, -48, -120 - lift, 148, 148, 1);
          this._drawSheetCell4x4(ctx, sheet, 12 + ((cf + 2) % 4), 56, -138 - lift * 0.85, 148, 148, -1);
        }
        ctx.restore();

        // Linha 1 (células 0..3): Vovó de vermelho com andador em 4 passos reais
        if (!ls.vovoInside) {
          const stepFrame = Math.floor(tick / 6) % 4;
          ctx.fillStyle = 'rgba(20, 14, 24, 0.34)';
          ctx.beginPath();
          ctx.ellipse(ls.vovoX, STAGE.floorY + 3, 30, 7, 0, 0, Math.PI * 2);
          ctx.fill();
          this._drawSheetCell4x4(ctx, sheet, stepFrame, ls.vovoX, STAGE.floorY + 4, 150, 150, ls.vovoDir);
        } else {
          // Linha 2 (células 4..7): Bloco 3D sem contorno da Vovó reagindo (piscadinha -> CONFIRMA -> L -> risada)
          const qx = bx - ls.vovoDir * 116;
          const qy = STAGE.floorY - 196;
          let reactCell = 5;
          if (ls.pililimTimer > 0 || ls.boothExplode > 0) {
            reactCell = Math.floor(tick / 8) % 2 === 0 ? 6 : 7;
          } else {
            reactCell = (Math.floor(tick / 10) % 3 === 0) ? 4 : 5;
          }
          ctx.save();
          const bSize = 98;
          const bxPlate = qx - bSize * 0.5;
          const byPlate = qy - bSize * 0.5;
          this._drawBpr3D(ctx, bxPlate, byPlate, bSize, bSize, 6, 6, '#F6F7F2', '#0034D0', '#002497', -0.04);
          ctx.beginPath();
          ctx.rect(bxPlate, byPlate, bSize, bSize);
          ctx.clip();
          this._drawSheetCell4x4(ctx, sheet, reactCell, qx, qy + 52, 102, 102, ls.vovoDir);
          ctx.restore();
        }
      } else {
        ctx.save();
        ctx.translate(bx, by);
        ctx.rotate(ls.boothExplode * 0.45 + ls.boothShake * 0.008);

        ctx.fillStyle = '#22121f';
        drawRoundedRect(ctx, -bw * 0.5 - 4, -bh - 12, bw + 8, bh + 16, 10);
        ctx.fill();
        ctx.fillStyle = '#b4bfd1';
        drawRoundedRect(ctx, -bw * 0.5, -bh - 8, bw, bh + 8, 7);
        ctx.fill();
        ctx.fillStyle = '#8b97ad';
        ctx.fillRect(-bw * 0.5, -bh - 8, 22, bh + 8);
        ctx.fillStyle = '#182442';
        ctx.fillRect(-bw * 0.5 + 22, -bh + 32, bw - 44, bh - 36);

        ctx.fillStyle = '#164ea8';
        drawRoundedRect(ctx, -bw * 0.5 + 4, -bh - 4, bw - 8, 34, 5);
        ctx.fill();
        ctx.fillStyle = '#f7e48b';
        ctx.font = '900 10.5px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('★ CABINE DE VOTAÇÃO ★', 0, -bh + 14);

        const sway = Math.sin(tick * 0.5) * (ls.vovoInside ? 7.5 : 2.0);
        const openGap = ls.vovoInside ? 0 : 18;
        const drawCurtainPanel = (x0, w0) => {
          ctx.fillStyle = '#1d5ec9';
          ctx.beginPath();
          ctx.moveTo(x0, -bh + 38);
          ctx.lineTo(x0 + w0, -bh + 38);
          ctx.quadraticCurveTo(x0 + w0 + sway * 0.5, -bh + 120, x0 + w0 + sway, -12);
          ctx.lineTo(x0 + sway * 0.6, -12);
          ctx.closePath();
          ctx.fill();
        };
        drawCurtainPanel(-bw * 0.5 + 20, (bw - 40) * 0.5 - openGap * 0.5);
        drawCurtainPanel(openGap * 0.5, (bw - 40) * 0.5 - openGap * 0.5);
        ctx.restore();

        if (!ls.vovoInside && this.armaSecretaVovoImg && this.armaSecretaVovoImg._ready) {
          const vw = 76;
          const vh = 134;
          const stepBob = Math.abs(Math.sin(tick * 0.28)) * 4.5;
          ctx.save();
          ctx.translate(ls.vovoX, STAGE.floorY - stepBob);
          if (ls.vovoDir === -1) ctx.scale(-1, 1);
          ctx.drawImage(this.armaSecretaVovoImg, -vw * 0.5, -vh, vw, vh);
          ctx.restore();
        }
      }

      if (ls.pililimTimer > 0) {
        const pw = 160;
        const ph = 34;
        const pSlope = -0.06;
        ctx.save();
        ctx.translate(ls.targetX, STAGE.floorY - bh - 34 - (46 - ls.pililimTimer) * 0.7);
        this._drawBpr3D(ctx, -pw * 0.5, -ph * 0.5 - (pw * 0.5) * pSlope, pw, ph, 5, 5, '#01B51E', '#009A1F', '#007F16', pSlope);
        ctx.transform(1, pSlope, 0, 1, 0, 0);
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = '900 22px "Barlow Condensed", "Impact", "Arial Narrow", system-ui, sans-serif';
        ctx.fillStyle = '#FED501';
        ctx.fillText('♪ PILILIM!! ♪', 0, 1, pw - 16);
        ctx.restore();
      }
    } else if (ls.kind === 3) {
      // ESPECIAL 3: JOVENS CORRENDO EM PASSOS REAIS E ATROPELANDO O BIRO LÁ ATRÁS ENQUANTO O LULY TIRA SELFIE!
      const drawW = 540;
      if (this.passeataRunSheetImg && this.passeataRunSheetImg._ready && this.passeataRunSheetImg.naturalWidth > 0) {
        const runners = 13;
        for (let i = 0; i < runners; i++) {
          const rowLayer = i < 4 ? 0 : (i < 8 ? 1 : 2);
          const countInRow = rowLayer === 2 ? 5 : 4;
          const idxInRow = rowLayer === 2 ? i - 8 : (i % 4);
          const rowShift = rowLayer === 0 ? -12 : (rowLayer === 1 ? 14 : -2);
          const rx = ls.crowdX + ((idxInRow + 0.5) / countInRow) * drawW + rowShift;
          const ry = STAGE.floorY + (rowLayer === 0 ? -16 : (rowLayer === 1 ? -6 : 4));
          const charRow = (i + rowLayer + 1) % 4;
          const runFrame = (Math.floor(tick / 4) + i * 2) % 4;
          const bob = Math.abs(Math.sin(tick * 0.48 + i)) * 4;
          const size = rowLayer === 0 ? 128 : (rowLayer === 1 ? 148 : 168);
          if (rowLayer >= 1 && (runFrame === 0 || runFrame === 2)) {
            ctx.fillStyle = 'rgba(245, 232, 205, 0.36)';
            ctx.beginPath();
            ctx.ellipse(rx - ls.facing * 16, ry - 3, 10, 4.5, 0, 0, Math.PI * 2);
            ctx.fill();
          }
          this._drawSheetCell4x4(ctx, this.passeataRunSheetImg, charRow * 4 + runFrame, rx, ry - bob, size, size, ls.facing);
        }
      } else if (this.fazolPasseataImg && this.fazolPasseataImg._ready) {
        const drawH = 210;
        const bounceY = Math.abs(Math.sin(tick * 0.58)) * 8;
        ctx.save();
        if (ls.facing === -1) {
          ctx.translate(ls.crowdX + drawW, 0);
          ctx.scale(-1, 1);
          ctx.drawImage(this.fazolPasseataImg, 0, STAGE.floorY - drawH - bounceY, drawW, drawH);
        } else {
          ctx.drawImage(this.fazolPasseataImg, ls.crowdX, STAGE.floorY - drawH - bounceY, drawW, drawH);
        }
        ctx.restore();
      }
    }
  }

  // Close-up dramático dos 3 Especiais do Luly (estilo Fiona Staples!)
  _drawLulyCloseup(ctx, cw, ch, ls, tick) {
    const p = 1 - ls.closeupTimer / Math.max(1, ls.closeupMax);
    const slideIn = Math.min(1, p * 5.2);
    const slideOut = p > 0.82 ? Math.max(0, 1 - (p - 0.82) / 0.18) : 1;
    const ease = 1 - (1 - slideIn) * (1 - slideIn);
    const bandH = ch * 0.56;
    const bandY = ch * 0.19;
    const shiftX = (1 - ease) * cw * 0.34 * ls.facing;

    ctx.save();
    ctx.globalAlpha = slideOut;
    ctx.fillStyle = 'rgba(10, 20, 46, 0.72)';
    ctx.fillRect(0, 0, cw, ch);

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(0, bandY + ch * 0.04);
    ctx.lineTo(cw, bandY - ch * 0.03);
    ctx.lineTo(cw, bandY + bandH - ch * 0.03);
    ctx.lineTo(0, bandY + bandH + ch * 0.04);
    ctx.closePath();
    ctx.clip();

    if (this.lulyCloseupImg && this.lulyCloseupImg._ready) {
      const img = this.lulyCloseupImg;
      const scale = Math.max((cw * 1.12) / img.width, (bandH * 1.24) / img.height);
      const dw = img.width * scale;
      const dh = img.height * scale;
      const dx = (cw - dw) * 0.5 + shiftX;
      const dy = bandY + (bandH - dh) * 0.44;
      ctx.drawImage(img, dx, dy, dw, dh);
    } else {
      ctx.fillStyle = '#FD0002';
      ctx.fillRect(0, bandY, cw, bandH);
    }
    ctx.restore();

    const fontStack = '"Barlow Condensed", "Impact", "Arial Narrow", system-ui, sans-serif';
    const sz = Math.max(20, Math.round(ch * 0.072));
    ctx.font = `900 ${sz}px ${fontStack}`;
    const bannerW = Math.min(cw * 0.84, ctx.measureText(ls.banner).width + 38);
    const bannerH = Math.max(36, Math.round(sz * 1.42));
    const bSlope = -0.055;
    ctx.save();
    ctx.translate(cw * 0.5, bandY + bandH - bannerH * 0.18);
    this._drawBpr3D(ctx, -bannerW * 0.5, -bannerH * 0.5 - (bannerW * 0.5) * bSlope, bannerW, bannerH, 7, 6, '#FD0002', '#D70101', '#BE0000', bSlope);
    ctx.transform(1, bSlope, 0, 1, 0, 0);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#FED501';
    ctx.fillText(ls.banner, 0, 1, bannerW - 20);
    ctx.restore();
    ctx.restore();
  }

  // Primeiro plano de tela cheia do Especial 3 (LULA NAS REDES): Luly tirando selfie enquanto os jovens passam atrás!
  _drawLulySelfieOverlay(ctx, cw, ch, ls, tick) {
    const enter = Math.min(1, ls.frame / 10);
    const ease = 1 - (1 - enter) * (1 - enter);
    const bob = Math.sin(tick * 0.25) * 3.5;

    ctx.save();

    const pad = Math.max(10, Math.round(ch * 0.03));
    const corner = Math.max(18, Math.round(ch * 0.055));
    ctx.strokeStyle = 'rgba(246, 247, 242, 0.85)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(pad, pad + corner); ctx.lineTo(pad, pad); ctx.lineTo(pad + corner, pad);
    ctx.moveTo(cw - pad - corner, pad); ctx.lineTo(cw - pad, pad); ctx.lineTo(cw - pad, pad + corner);
    ctx.moveTo(pad, ch - pad - corner); ctx.lineTo(pad, ch - pad); ctx.lineTo(pad + corner, ch - pad);
    ctx.moveTo(cw - pad - corner, ch - pad); ctx.lineTo(cw - pad, ch - pad); ctx.lineTo(cw - pad, ch - pad - corner);
    ctx.stroke();

    const badgeW = 94;
    const badgeH = 24;
    const bx = cw - pad - badgeW - 8;
    const by = pad + 8;
    const bSlope = -0.04;
    this._drawBpr3D(ctx, bx, by, badgeW, badgeH, 4, 3.5, '#FD0002', '#D70101', '#BE0000', bSlope);
    ctx.save();
    ctx.translate(bx, by);
    ctx.transform(1, bSlope, 0, 1, 0, 0);
    ctx.fillStyle = '#F6F7F2';
    ctx.font = '900 13px "Barlow Condensed", "Impact", "Arial Narrow", system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('● AO VIVO', badgeW * 0.5, badgeH * 0.54, badgeW - 10);
    ctx.restore();

    if (this.lulySelfieFgImg && this.lulySelfieFgImg._ready) {
      const img = this.lulySelfieFgImg;
      const targetH = ch * 0.78;
      const targetW = targetH * (img.width / img.height);
      const drawX = -targetW * 0.04;
      const drawY = ch - targetH * ease + bob + 4;
      ctx.drawImage(img, drawX, drawY, targetW, targetH);
    }

    if (ls.shutterFlash > 0) {
      const fAlpha = (ls.shutterFlash / 16) * (this._reduceFlash ? 0.22 : 0.85);
      ctx.fillStyle = `rgba(246, 247, 242, ${fAlpha.toFixed(2)})`;
      ctx.fillRect(0, 0, cw, ch);
    }

    ctx.restore();
  }

  /**
   * Hadouken do Gostoso da Paulista / Chapéu Panamá do Luly:
   */
  _drawProjectile(ctx, proj, tick) {
    if (drawSpecialProjectile(ctx, proj, tick)) return;
    if (proj.kind === 'blackHole') {
      const r = proj.radius || 26;
      const pulse = 1 + Math.sin(tick * 0.42) * 0.08;
      ctx.save();
      ctx.translate(proj.x, proj.y);
      ctx.scale(proj.facing, 1);

      const vfx = this.singularidadeVfxImg;
      if (vfx && vfx._ready && vfx.naturalWidth > 0) {
        // Esfera de Buraco Negro raster pintada (Row 1: células 0..3 da singularidade-vfx-4x4.webp!)
        const cw = vfx.naturalWidth / 4;
        const ch = vfx.naturalHeight / 4;
        const frame = Math.floor(tick / 3) % 4;
        const drawSz = r * 4.2 * pulse;
        ctx.save();
        ctx.rotate(tick * 0.14);
        ctx.drawImage(vfx, frame * cw, 0, cw, ch, -drawSz * 0.5, -drawSz * 0.5, drawSz, drawSz);
        ctx.restore();

        // Bolinhas/prótons orbitando em perspectiva ao redor da esfera!
        for (let k = 0; k < 5; k++) {
          const a = tick * 0.24 + k * 1.256;
          const ox = Math.cos(a) * r * 1.45;
          const oy = Math.sin(a) * r * 0.85;
          ctx.fillStyle = k % 2 === 0 ? '#f5f9ff' : '#22e6ff';
          ctx.beginPath();
          ctx.arc(ox, oy, k % 2 === 0 ? 2.8 : 2.1, 0, Math.PI * 2);
          ctx.fill();
        }
      } else {
        // Fallback leve caso a folha raster ainda esteja carregando
        ctx.fillStyle = 'rgba(157, 78, 221, 0.58)';
        ctx.beginPath();
        ctx.arc(0, 0, r * 1.05 * pulse, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#0d0718';
        ctx.beginPath();
        ctx.arc(0, 0, r * 0.65, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
      return;
    }
    if (
      proj.kind === 'millipeGuitar' ||
      proj.kind === 'millipeBrush' ||
      proj.kind === 'maryTeacup' ||
      proj.kind === 'maryChampagne'
    ) {
      const isMary = proj.kind === 'maryTeacup' || proj.kind === 'maryChampagne';
      const img = isMary ? this.maryProjectilesImg : this.milipeProjectilesImg;
      const row = (proj.kind === 'millipeBrush' || proj.kind === 'maryChampagne') ? 1 : 0;
      const col = Math.floor(tick / 4) % 4;
      if (img && img._ready && img.naturalWidth > 0) {
        const cw = img.naturalWidth / 4;
        const ch = img.naturalHeight / 4;
        const sz = isMary ? 82 : 96;
        ctx.save();
        ctx.translate(proj.x, proj.y);
        ctx.scale(proj.facing, 1);
        ctx.drawImage(img, col * cw, row * ch, cw, ch, -sz * 0.5, -sz * 0.5, sz, sz);
        ctx.restore();
      }
      return;
    }
    if (proj.kind === 'panamaHat') {
      ctx.save();
      ctx.translate(proj.x, proj.y);
      ctx.scale(proj.facing, 1);
      const r = proj.radius;
      const spinTilt = Math.sin(tick * 0.65) * 0.16;

      ctx.fillStyle = 'rgba(247, 195, 60, 0.34)';
      ctx.beginPath();
      ctx.ellipse(-r * 0.9, 0, r * 1.9, r * 0.52, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.rotate(spinTilt);
      ctx.fillStyle = '#22121f';
      ctx.beginPath();
      ctx.ellipse(0, 4, r * 1.32, r * 0.48, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(0, -5, r * 0.78, r * 0.60, 0, Math.PI, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#c8ab62';
      ctx.beginPath();
      ctx.ellipse(0, 4.5, r * 1.18, r * 0.36, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ebd494';
      ctx.beginPath();
      ctx.ellipse(0, 2.5, r * 1.14, r * 0.31, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#ebd494';
      ctx.beginPath();
      ctx.ellipse(0, -3.5, r * 0.66, r * 0.52, 0, Math.PI, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#1e1924';
      ctx.fillRect(-r * 0.66, -4.5, r * 1.32, 5.2);

      ctx.strokeStyle = 'rgba(255, 248, 214, 0.85)';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.ellipse(0, 2, r * 1.44, r * 0.42, 0, -0.4, 1.3);
      ctx.stroke();

      ctx.restore();
      return;
    }

    ctx.save();
    ctx.translate(proj.x, proj.y);
    ctx.scale(proj.facing, 1);
    const r = proj.radius;
    const wag = Math.sin(tick * 0.72) * 5.5;
    const wag2 = Math.cos(tick * 0.95) * 4.0;

    // 1. Aura translúcida vermelha-rubi atrás da estrela
    ctx.fillStyle = 'rgba(229, 36, 50, 0.28)';
    ctx.beginPath();
    ctx.ellipse(-r * 0.65, 0, r * 2.45, r * 1.45, 0, 0, Math.PI * 2);
    ctx.fill();

    // 2. Labareda vermelha principal atrás da estrela (línguas de fogo ondulando!)
    ctx.fillStyle = '#d91c2b';
    ctx.beginPath();
    ctx.moveTo(6, -r * 0.98);
    ctx.quadraticCurveTo(-r * 1.35, -r * 1.05 + wag * 0.4, -r * 3.1, -r * 0.34 + wag);
    ctx.quadraticCurveTo(-r * 1.65, -r * 0.08, -r * 3.5, wag2 * 0.65);
    ctx.quadraticCurveTo(-r * 1.65, r * 0.14, -r * 2.9, r * 0.42 - wag);
    ctx.quadraticCurveTo(-r * 1.35, r * 1.05, 6, r * 0.98);
    ctx.closePath();
    ctx.fill();

    // 3. Camada interna da labareda (vermelho-vivo / carmim brilhante!)
    ctx.fillStyle = '#ff3844';
    ctx.beginPath();
    ctx.moveTo(4, -r * 0.66);
    ctx.quadraticCurveTo(-r * 1.0, -r * 0.62 - wag2 * 0.4, -r * 2.25, -r * 0.16 - wag2);
    ctx.quadraticCurveTo(-r * 1.15, 0, -r * 2.45, wag * 0.4);
    ctx.quadraticCurveTo(-r * 1.15, r * 0.12, -r * 2.05, r * 0.28 + wag2);
    ctx.quadraticCurveTo(-r * 0.95, r * 0.66, 4, r * 0.66);
    ctx.closePath();
    ctx.fill();

    // 4. Núcleo de calor atrás da estrela
    ctx.fillStyle = '#ff8a5b';
    ctx.beginPath();
    ctx.ellipse(-r * 0.45, 0, r * 1.05, r * 0.44, 0, 0, Math.PI * 2);
    ctx.fill();

    // 5. ESTRELA BRANCA DE 5 PONTAS — NÃO GIRA! Vai reta deslocando-se apenas na horizontal!
    const drawFivePointStar = (cx, cy, outerR, innerR) => {
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const a = -Math.PI * 0.5 + (i * Math.PI) / 5;
        const rad = i % 2 === 0 ? outerR : innerR;
        const px = cx + Math.cos(a) * rad;
        const py = cy + Math.sin(a) * rad;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
    };

    drawFivePointStar(3, 0, r * 1.04, r * 0.43);
    ctx.fillStyle = '#F6F7F2';
    ctx.fill();
    ctx.lineJoin = 'round';
    ctx.lineWidth = 3.2;
    ctx.strokeStyle = '#22121f';
    ctx.stroke();

    ctx.restore();
  }

  _drawParticle(ctx, pt) {
    const alpha = Math.max(0, pt.life / pt.maxLife);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(pt.x, pt.y);
    ctx.rotate(pt.rot);

    if (
      pt.kind === 'millipePaintSplatter' ||
      pt.kind === 'millipeNotesBurst' ||
      pt.kind === 'maryTeaShatter' ||
      pt.kind === 'maryChampagneBurst'
    ) {
      const isMary = pt.kind === 'maryTeaShatter' || pt.kind === 'maryChampagneBurst';
      const img = isMary ? this.maryProjectilesImg : this.milipeProjectilesImg;
      const row = (pt.kind === 'millipeNotesBurst' || pt.kind === 'maryChampagneBurst') ? 3 : 2;
      const prog = Math.min(0.999, Math.max(0, 1 - pt.life / Math.max(1, pt.maxLife)));
      const col = Math.min(3, Math.floor(prog * 4));
      if (img && img._ready && img.naturalWidth > 0) {
        const cw = img.naturalWidth / 4;
        const ch = img.naturalHeight / 4;
        const sz = (pt.size || 132);
        ctx.globalAlpha = Math.min(1, alpha * 1.45);
        ctx.drawImage(img, col * cw, row * ch, cw, ch, -sz * 0.5, -sz * 0.5, sz, sz);
      }
      ctx.restore();
      return;
    }

    if (
      pt.kind === 'vfxDashDust' ||
      pt.kind === 'vfxParry' ||
      pt.kind === 'vfxCosmic' ||
      pt.kind === 'vfxArcadeSpark' ||
      pt.kind === 'vfxArcadeDust' ||
      pt.kind === 'vfxArcadeSlash' ||
      pt.kind === 'vfxArcadeGround' ||
      pt.kind === 'vfxMagicDark' ||
      pt.kind === 'vfxMagicBlue' ||
      pt.kind === 'vfxMagicFire' ||
      pt.kind === 'vfxMagicPurple'
    ) {
      const prog = Math.min(0.999, Math.max(0, 1 - pt.life / Math.max(1, pt.maxLife)));
      let img = null;
      let col = 0;
      let row = 0;
      let additive = false;
      if (pt.kind === 'vfxDashDust') {
        img = this.dashDustImg;
        const f = Math.min(15, Math.floor(prog * 16));
        col = f % 4; row = (f / 4) | 0;
      } else if (pt.kind === 'vfxParry') {
        img = this.parryImg;
        const f = Math.min(15, Math.floor(prog * 16));
        col = f % 4; row = (f / 4) | 0;
        additive = true;
      } else if (pt.kind === 'vfxCosmic') {
        img = this.hitCosmicImg;
        const f = Math.min(15, Math.floor(prog * 16));
        col = f % 4; row = (f / 4) | 0;
        additive = true;
      } else if (pt.kind.startsWith('vfxArcade')) {
        img = this.hitArcadeImg;
        col = Math.min(3, Math.floor(prog * 4));
        row = pt.kind === 'vfxArcadeSpark' ? 0 : pt.kind === 'vfxArcadeDust' ? 1 : pt.kind === 'vfxArcadeSlash' ? 2 : 3;
        additive = true;
      } else {
        img = this.explosoesMagicasImg;
        col = Math.min(3, Math.floor(prog * 4));
        row = pt.kind === 'vfxMagicDark' ? 0 : pt.kind === 'vfxMagicBlue' ? 1 : pt.kind === 'vfxMagicFire' ? 2 : 3;
      }
      if (img && img._ready && img.naturalWidth > 0) {
        const cw = img.naturalWidth / 4;
        const ch = img.naturalHeight / 4;
        const sz = pt.size || 132;
        if (additive) ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = Math.min(1, alpha * 1.5);
        if (pt.vx < -0.05) ctx.scale(-1, 1);
        ctx.drawImage(img, col * cw, row * ch, cw, ch, -sz * 0.5, -sz * 0.5, sz, sz);
      }
      ctx.restore();
      return;
    }

    if (pt.kind === 'starBurst') {
      // Dissipação clássica Capcom (anel oval de 7 puffs de fogo vermelho com contorno escuro que abre e se separa!)
      const t = 1 - alpha; // 0.0 (impacto) -> 1.0 (dissipado)
      const s = pt.size || 1.0;
      const puffs = STAR_BURST_PUFFS;

      // Anel ovalado vertical que abre do núcleo até separar os puffs
      const ringRx = (4 + t * 34) * s;
      const ringRy = (6 + t * 44) * s;
      const puffBaseR = (t < 0.22 ? (12.5 + t * 14) : Math.max(2.4, 15.6 - (t - 0.22) * 16.2)) * s;
      const outlinePad = Math.max(2.0, (3.6 - t * 1.4) * s);

      // Mantém opacidade forte nos 4 primeiros quadros e some suave só no último trecho
      ctx.globalAlpha = t < 0.78 ? 1.0 : Math.max(0, (1 - t) / 0.22);

      // Passada 1: Contorno externo escuro único (funde os puffs nos quadros iniciais e separa nos finais!)
      ctx.fillStyle = '#22121f';
      for (let i = 0; i < puffs.length; i++) {
        const pf = puffs[i];
        const px = Math.cos(pf.a) * ringRx + pf.ox * ringRx;
        const py = Math.sin(pf.a) * ringRy + pf.oy * ringRy;
        const pr = puffBaseR * pf.r;
        ctx.beginPath();
        ctx.arc(px, py, pr + outlinePad, 0, Math.PI * 2);
        ctx.fill();
        // Bolhinhas satélites quebrando nos quadros finais (quadro 5 da referência!)
        if (t > 0.62 && i % 2 === 0) {
          const sx = px + Math.cos(pf.a + 0.35) * (pr + 4 * s);
          const sy = py + Math.sin(pf.a + 0.35) * (pr + 4 * s);
          ctx.beginPath();
          ctx.arc(sx, sy, pr * 0.44 + outlinePad * 0.7, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Passada 2: Corpo vermelho-fogo (fica brasa mais escura ao esfriar/dissipar)
      ctx.fillStyle = t < 0.45 ? '#e52432' : t < 0.75 ? '#c41c29' : '#9e1622';
      for (let i = 0; i < puffs.length; i++) {
        const pf = puffs[i];
        const px = Math.cos(pf.a) * ringRx + pf.ox * ringRx;
        const py = Math.sin(pf.a) * ringRy + pf.oy * ringRy;
        const pr = puffBaseR * pf.r;
        ctx.beginPath();
        ctx.arc(px, py, pr, 0, Math.PI * 2);
        ctx.fill();
        if (t > 0.62 && i % 2 === 0) {
          const sx = px + Math.cos(pf.a + 0.35) * (pr + 4 * s);
          const sy = py + Math.sin(pf.a + 0.35) * (pr + 4 * s);
          ctx.beginPath();
          ctx.arc(sx, sy, pr * 0.44, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Passada 3: Miolo claro luminoso dentro de cada puff (branco-quente -> laranja-salmão -> apaga)
      const hotScale = t < 0.25 ? 0.64 : t < 0.55 ? 0.52 : t < 0.85 ? 0.38 : 0.26;
      ctx.fillStyle = t < 0.32 ? '#fff4d6' : t < 0.62 ? '#ff8b6b' : '#e0483e';
      for (let i = 0; i < puffs.length; i++) {
        const pf = puffs[i];
        const px = Math.cos(pf.a) * ringRx + pf.ox * ringRx;
        const py = Math.sin(pf.a) * ringRy + pf.oy * ringRy;
        const pr = puffBaseR * pf.r * hotScale;
        ctx.beginPath();
        ctx.arc(px - pr * 0.15, py - pr * 0.15, pr, 0, Math.PI * 2);
        ctx.fill();
      }

      // Flash inicial da estrela branca de 5 pontas estourando no centro no 1º instante
      if (t < 0.26) {
        const starR = (14 + t * 28) * s;
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
          const a = -Math.PI * 0.5 + (i * Math.PI) / 5;
          const rad = i % 2 === 0 ? starR : starR * 0.42;
          const sx = Math.cos(a) * rad;
          const sy = Math.sin(a) * rad;
          if (i === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        }
        ctx.closePath();
        ctx.fillStyle = '#F6F7F2';
        ctx.fill();
      }
    } else if (pt.kind === 'ring') {
      ctx.strokeStyle = pt.color;
      ctx.lineWidth = Math.max(1.5, 5 * alpha);
      ctx.beginPath();
      ctx.arc(0, 0, pt.size * (1.85 - alpha), 0, Math.PI * 2);
      ctx.stroke();
    } else if (pt.kind === 'star5') {
      // Estrela branca de 5 pontas assinatura do Gostoso da Paulista (cresce e some, sem girar!)
      const grow = 0.75 + (1 - alpha) * 0.95;
      const outerR = pt.size * grow;
      const innerR = outerR * 0.42;
      ctx.rotate(-pt.rot); // mantém a estrela reta!
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const a = -Math.PI * 0.5 + (i * Math.PI) / 5;
        const rad = i % 2 === 0 ? outerR : innerR;
        const px = Math.cos(a) * rad;
        const py = Math.sin(a) * rad;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fillStyle = pt.color;
      ctx.fill();
      ctx.lineJoin = 'round';
      ctx.lineWidth = Math.max(1.6, 2.6 * alpha);
      ctx.strokeStyle = '#22121f';
      ctx.stroke();
    } else if (pt.kind === 'star4') {
      ctx.fillStyle = pt.color;
      drawFourPointStar(ctx, 0, 0, pt.size * (0.6 + alpha * 0.6), pt.size * 0.24, alpha * 1.6);
    } else if (pt.kind === 'petal' || pt.kind === 'spark') {
      // Faísca em formato de diamante/pétala afiada (ZERO contorno preto!)
      ctx.fillStyle = pt.color;
      const len = pt.size * (0.7 + alpha * 0.6);
      const wid = pt.size * 0.36;
      ctx.beginPath();
      ctx.moveTo(len, 0);
      ctx.lineTo(0, -wid);
      ctx.lineTo(-len * 0.7, 0);
      ctx.lineTo(0, wid);
      ctx.closePath();
      ctx.fill();
    } else if (pt.kind === 'heart') {
      const sz = pt.size * (0.75 + Math.sin((1 - alpha) * Math.PI) * 0.35);
      ctx.rotate(-pt.rot);
      ctx.fillStyle = pt.color;
      drawHeartShape(ctx, 0, 0, sz);
      ctx.fill();
      ctx.lineWidth = Math.max(1.4, 2.2 * alpha);
      ctx.strokeStyle = '#22121f';
      ctx.stroke();
    } else {
      ctx.fillStyle = pt.color;
      ctx.beginPath();
      ctx.arc(0, 0, pt.size * alpha, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  _drawHitboxes(ctx, hero, dummy, projectiles) {
    const drawBox = (box, stroke, fill) => {
      if (!box) return;
      ctx.fillStyle = fill;
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 2;
      ctx.fillRect(box.x, box.y, box.w, box.h);
      ctx.strokeRect(box.x, box.y, box.w, box.h);
    };

    drawBox(hero.hurtbox, '#3cf08c', 'rgba(60,240,140,0.2)');
    drawBox(dummy.hurtbox, '#3cf08c', 'rgba(60,240,140,0.2)');
    drawBox(hero.getActiveHitbox(), '#ff415f', 'rgba(255,65,95,0.28)');
    for (let i = 0; i < projectiles.length; i++) {
      const p = projectiles[i];
      if (p.active) {
        drawBox({ x: p.x - p.radius, y: p.y - p.radius, w: p.radius * 2, h: p.radius * 2 }, '#ffbe2e', 'rgba(255,190,46,0.25)');
      }
    }
  }

  _drawSkewRect(ctx, x, y, w, h, skew) {
    ctx.beginPath();
    ctx.moveTo(x + skew, y);
    ctx.lineTo(x + w + skew, y);
    ctx.lineTo(x + w, y + h);
    ctx.lineTo(x, y + h);
    ctx.closePath();
  }

  _drawChamferRect(ctx, x, y, w, h, cut) {
    const c = Math.max(0, Math.min(cut, w * 0.45, h * 0.45));
    ctx.beginPath();
    ctx.moveTo(x + c, y);
    ctx.lineTo(x + w - c, y);
    ctx.lineTo(x + w, y + c);
    ctx.lineTo(x + w, y + h - c);
    ctx.lineTo(x + w - c, y + h);
    ctx.lineTo(x + c, y + h);
    ctx.lineTo(x, y + h - c);
    ctx.lineTo(x, y + c);
    ctx.closePath();
  }

  _drawBpr3D(ctx, x, y, w, h, dx, dy, frontCol, rightCol, botCol, slope = 0) {
    const tlx = x;
    const tly = y;
    const trx = x + w;
    const try_ = y + w * slope;
    const brx = trx;
    const bry = try_ + h;
    const blx = x;
    const bly = y + h;

    // Face inferior 3D (mais escura)
    ctx.fillStyle = botCol;
    ctx.beginPath();
    ctx.moveTo(blx, bly);
    ctx.lineTo(brx, bry);
    ctx.lineTo(brx + dx, bry + dy);
    ctx.lineTo(blx + dx, bly + dy);
    ctx.closePath();
    ctx.fill();

    // Face lateral direita 3D (média)
    ctx.fillStyle = rightCol;
    ctx.beginPath();
    ctx.moveTo(trx, try_);
    ctx.lineTo(trx + dx, try_ + dy);
    ctx.lineTo(brx + dx, bry + dy);
    ctx.lineTo(brx, bry);
    ctx.closePath();
    ctx.fill();

    // Face frontal chapada
    ctx.fillStyle = frontCol;
    ctx.beginPath();
    ctx.moveTo(tlx, tly);
    ctx.lineTo(trx, try_);
    ctx.lineTo(brx, bry);
    ctx.lineTo(blx, bly);
    ctx.closePath();
    ctx.fill();
  }

  _drawComicBanner(ctx, cw, ch, tick, opts) {
    const {
      xRatio = 0.50,
      yRatio = 0.30,
      compact = false,
      kicker = '',
      title = '',
      subtitle = '',
      bandBg = '#FD0002',
      bandRight = '#D70101',
      bandBot = '#BE0000',
      titleColor = '#F6F7F2',
      subBg = '#0034D0',
      subRight = '#002EB2',
      subBot = '#002497',
      subColor = '#F6F7F2',
      scalePop = 1,
      timer = 0,
      maxTimer = 0
    } = opts;

    let animAlpha = 1;
    let slideX = 0;
    let dynScale = scalePop;
    if (maxTimer > 0 && timer > 0) {
      const elapsed = maxTimer - timer;
      if (elapsed < 8) {
        const e = 1 - Math.pow(1 - elapsed / 8, 3);
        slideX = (compact ? 1 : -1) * (1 - e) * cw * 0.22;
        dynScale = scalePop * (1 + (1 - e) * 0.06);
        animAlpha = Math.min(1, elapsed / 4);
      } else if (timer < 12) {
        animAlpha = Math.max(0, timer / 12);
        slideX = (1 - animAlpha) * cw * 0.10;
      }
    }

    const fontStack = '"Barlow Condensed", "Impact", "Arial Narrow", sans-serif';
    const bandW = compact ? Math.min(cw * 0.44, 290) : Math.min(cw * 0.78, 480);
    const bandH = compact
      ? Math.max(32, Math.round(ch * 0.095))
      : (subtitle ? Math.max(60, Math.round(ch * 0.18)) : Math.max(48, Math.round(ch * 0.145)));
    const maxW = bandW - 22;
    const slope = compact ? -0.075 : -0.10;
    const extX = compact ? 6 : 10;
    const extY = compact ? 5 : 8;

    ctx.save();
    ctx.globalAlpha *= animAlpha;
    ctx.translate(cw * xRatio + slideX, ch * yRatio);
    ctx.scale(dynScale, dynScale);

    // 1. Bloco 3D principal perfeitamente centrado em (0, 0)
    const bx = -bandW * 0.5;
    const by = -bandH * 0.5 - (bandW * 0.5) * slope;
    this._drawBpr3D(ctx, bx, by, bandW, bandH, extX, extY, bandBg, bandRight, bandBot, slope);

    // 2. Kicker superior verde 3D
    if (kicker) {
      const kSize = compact ? Math.max(9.5, Math.round(ch * 0.025)) : Math.max(11, Math.round(ch * 0.030));
      ctx.font = `900 ${kSize}px ${fontStack}`;
      const kw = Math.min(maxW * 0.78, ctx.measureText(kicker).width + 18);
      const kh = Math.max(15, Math.round(kSize * 1.32));
      const kx = bx + 10;
      const ky = by - kh + 2 + 10 * slope;
      this._drawBpr3D(ctx, kx, ky, kw, kh, 4, 3.5, '#01B51E', '#009A1F', '#007F16', slope);
      ctx.save();
      ctx.translate(kx + kw * 0.5, ky + kw * 0.5 * slope + kh * 0.5);
      ctx.transform(1, slope, 0, 1, 0, 0);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#F6F7F2';
      ctx.fillText(kicker, 0, 0, kw - 10);
      ctx.restore();
    }

    // 3. Manchete principal vertical reta centrada exatamente na face frontal
    const titleSize = compact
      ? Math.max(15, Math.round(ch * 0.048))
      : Math.max(22, Math.round(ch * (subtitle ? 0.080 : 0.086)));
    ctx.save();
    ctx.translate(0, subtitle ? -Math.round(bandH * 0.14) : 0);
    ctx.transform(1, slope, 0, 1, 0, 0);
    ctx.font = `900 ${titleSize}px ${fontStack}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = titleColor;
    ctx.fillText(title, 0, 1, maxW);
    ctx.restore();

    // 4. Subtítulo em bloco 3D centrado abaixo
    if (subtitle) {
      const subSize = Math.max(12, Math.round(ch * 0.034));
      ctx.font = `900 ${subSize}px ${fontStack}`;
      const sw = Math.min(maxW * 0.86, ctx.measureText(subtitle).width + 24);
      const sh = Math.max(20, Math.round(subSize * 1.34));
      const scx = 12;
      const scy = bandH * 0.44;
      const sx = scx - sw * 0.5;
      const sy = scy - sh * 0.5 - (sw * 0.5) * slope;
      this._drawBpr3D(ctx, sx, sy, sw, sh, 5, 4, subBg, subRight, subBot, slope);
      ctx.save();
      ctx.translate(scx, scy);
      ctx.transform(1, slope, 0, 1, 0, 0);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = subColor;
      ctx.fillText(subtitle, 0, 1, sw - 12);
      ctx.restore();
    }

    ctx.restore();
  }

  _drawCombatTags(ctx, state) {
    const tags = state.combatTags;
    if (
      !tags ||
      (state.victory && (state.victory.active || state.victory.pendingKo)) ||
      (state.timer && state.timer.timeOver)
    ) return;
    const fontStack = '"Barlow Condensed", "Impact", "Arial Narrow", sans-serif';
    for (let i = 0; i < tags.length; i++) {
      const t = tags[i];
      if (!t.active) continue;
      const alpha = t.timer < 10 ? t.timer / 10 : 1;
      const pop = t.timer > t.maxTimer - 6 ? 1 + ((t.timer - (t.maxTimer - 6)) / 6) * 0.22 : 1;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.font = `900 16px ${fontStack}`;
      const w = ctx.measureText(t.text).width + 18;
      const h = 22;
      const clampedX = Math.max(STAGE.leftWall + w * 0.5, Math.min(STAGE.rightWall - w * 0.5, t.x));
      const clampedY = Math.max(112, t.y);
      ctx.translate(clampedX, clampedY);
      ctx.scale(pop, pop);
      const isBlock = /BLOCK|DEFESA/i.test(t.text);
      const isCounter = /COUNTER|CONTRA/i.test(t.text);
      const pal = isBlock
        ? ['#0034D0', '#002EB2', '#002497', '#F6F7F2']
        : isCounter
          ? ['#FD0002', '#D70101', '#BE0000', '#F6F7F2']
          : ['#FED501', '#F1B600', '#DF9A00', '#FD0002'];
      const slope = -0.10;
      // Centro exato do bloco em (0, 0): y = -h/2 - (w/2)*slope
      this._drawBpr3D(ctx, -w * 0.5, -h * 0.5 - (w * 0.5) * slope, w, h, 4, 3.5, pal[0], pal[1], pal[2], slope);
      ctx.transform(1, slope, 0, 1, 0, 0);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = pal[3];
      ctx.fillText(t.text, 0, 0.5);
      ctx.restore();
    }
  }

  _drawHudPortrait(ctx, x, y, size, fighter, flipRight, tick) {
    const pct = Math.max(0, Math.min(1, fighter.hp / Math.max(1, fighter.maxHp)));
    const hurt = fighter.hitFlash > 0 || (fighter.isDummy && (fighter.state === 'HITSTUN' || fighter.state === 'KNOCKDOWN'));
    const lowHp = pct < 0.30;
    const jx = fighter.hitFlash > 0 ? Math.sin(tick * 2.7) * 2 : 0;
    const jy = fighter.hitFlash > 0 ? Math.cos(tick * 3.3) * 2 : 0;

    ctx.save();
    ctx.translate(jx, jy);

    // Bloco 3D extrudado sem borda externa ao redor do retrato!
    const rimBlink = fighter.hitFlash > 0 || (lowHp && tick % 16 < 8);
    const rimPal = rimBlink
      ? ['#FD0002', '#D70101', '#BE0000']
      : flipRight
        ? ['#0034D0', '#002EB2', '#002497']
        : ['#FED501', '#F1B600', '#DF9A00'];
    this._drawBpr3D(ctx, x, y, size, size, 5, 5, '#0A142E', rimPal[1], rimPal[2], 0);

    // Miolo recortado
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, size, size);
    ctx.clip();
    ctx.fillStyle = '#0A142E';
    ctx.fillRect(x, y, size, size);

    const pid = fighter.profile ? fighter.profile.id : (fighter.isDummy ? 'BIRO' : 'GOSTOSO_DA_PAULISTA');
    const img = (pid !== 'BIRO' && pid !== 'NIKELE') ? this._getFighterCloseupImg(pid, fighter) : null;

    if (pid === 'BONUS_WALL' && img && img._ready && img.naturalWidth > 0) {
      // Nova Muralha 4×4: recorte limpo centralizado no muro de tijolos
      const iw = img.naturalWidth * 0.25;
      const ih = img.naturalHeight * 0.25;
      const cell = pct > 0.62 ? 0 : pct > 0.28 ? 5 : 11;
      const sx = (cell % 4) * iw + iw * 0.08;
      const sy = Math.floor(cell / 4) * ih + ih * 0.06;
      const sw = iw * 0.84;
      const sh = ih * 0.88;
      const s = Math.max(size / sw, size / sh);
      const dw = sw * s;
      const dh = sh * s;
      ctx.drawImage(img, sx, sy, sw, sh, x + (size - dw) * 0.5, y + (size - dh) * 0.5, dw, dh);
    } else if (pid === 'NIKELE') {
      // Retrato recortado direto de nikele-transform-4x4.webp (célula 6 normal / célula 12 chocada)
      const nEntry = this.spriteSheets && this.spriteSheets.sheets && this.spriteSheets.sheets.NIKELE;
      const nImg = nEntry && nEntry.imgs && nEntry.imgs[0] && nEntry.imgs[0]._ready ? nEntry.imgs[0] : null;
      if (nImg && nImg.naturalWidth > 0) {
        const sc = nImg.naturalWidth / 1280;
        const sx = (hurt || lowHp) ? 94 * sc : (640 + 98) * sc;
        const sy = (hurt || lowHp) ? (960 + 34) * sc : (320 + 38) * sc;
        const sw = 128 * sc;
        const sh = 128 * sc;
        ctx.save();
        ctx.translate(x + size * 0.5, y + size * 0.5);
        ctx.scale(-1, 1);
        ctx.drawImage(nImg, sx, sy, sw, sh, -size * 0.5, -size * 0.5, size, size);
        ctx.restore();
      }
    } else if (img && img._ready && img.naturalWidth > 0) {
      const drawPortraitImg = (fighter.isMirrorP2 && this.spriteSheets && typeof this.spriteSheets._getSurgicalMirrorSheet === 'function')
        ? this.spriteSheets._getSurgicalMirrorSheet(img, pid)
        : img;
      const iw = drawPortraitImg.naturalWidth || drawPortraitImg.width;
      const ih = drawPortraitImg.naturalHeight || drawPortraitImg.height;
      const s = Math.max(size / iw, size / ih);
      const dw = iw * s;
      const dh = ih * s;
      ctx.save();
      if (fighter.isDummy) {
        ctx.translate(x + size * 0.5, y + size * 0.5);
        ctx.scale(-1, 1);
        ctx.drawImage(drawPortraitImg, 0, 0, iw, ih, -dw * 0.5, -dh * 0.35, dw, dh);
      } else {
        ctx.drawImage(drawPortraitImg, 0, 0, iw, ih, x + (size - dw) * 0.5, y + (size - dh) * 0.25, dw, dh);
      }
      ctx.restore();
    } else {
      const biroEntry = this.spriteSheets && this.spriteSheets.sheets && this.spriteSheets.sheets.BIRO;
      const imgs = biroEntry && biroEntry.imgs;
      const painImg = imgs && imgs[3] && imgs[3]._ready ? imgs[3] : (imgs && imgs[2] && imgs[2]._ready ? imgs[2] : null);
      const normImg = imgs && imgs[0] && imgs[0]._ready ? imgs[0] : null;
      ctx.save();
      ctx.translate(x + size * 0.5, y + size * 0.5);
      ctx.scale(-1, 1);
      if ((hurt || lowHp) && painImg && painImg.naturalWidth > 0) {
        const sc = painImg.naturalWidth / 1280;
        ctx.drawImage(painImg, (640 + 102) * sc, (640 + 52) * sc, 138 * sc, 138 * sc, -size * 0.5, -size * 0.5, size, size);
      } else if (normImg && normImg.naturalWidth > 0) {
        const sc = normImg.naturalWidth / 1280;
        ctx.drawImage(normImg, 94 * sc, 44 * sc, 134 * sc, 134 * sc, -size * 0.5, -size * 0.5, size, size);
      }
      ctx.restore();
    }

    if (fighter.infectedVisual) {
      // Mantém o retrato do HUD também roxo (nunca revela a cor original da Nikele!)
      ctx.save();
      ctx.globalCompositeOperation = 'color';
      ctx.fillStyle = 'rgba(139, 44, 245, 0.82)';
      ctx.fillRect(x, y, size, size);
      ctx.restore();
    }

    if (fighter.hitFlash > 0 || (lowHp && tick % 20 < 8)) {
      ctx.fillStyle = 'rgba(253, 0, 2, 0.36)';
      ctx.fillRect(x, y, size, size);
    }

    ctx.restore();
    ctx.restore();
  }

  _drawHUD(ctx, cw, ch, state) {
    const padX = Math.max(12, cw * 0.026);
    const barH = Math.max(15, Math.round(ch * 0.040));
    const topY = Math.max(26, Math.round(barH * 1.45), ch * 0.068);
    const portraitSize = Math.max(36, Math.round(barH * 2.25));
    const portGap = 6;
    const timerW = Math.max(52, Math.round(barH * 3.1));
    const timerH = Math.max(32, Math.round(barH * 1.9));
    const barW = Math.max(80, (cw - padX * 2 - portraitSize * 2 - portGap * 2 - timerW - 14) * 0.5);
    const leftBarX = padX + portraitSize + portGap;
    const rightBarX = cw - padX - portraitSize - portGap - barW;

    ctx.save();

    this._drawHudPortrait(ctx, padX, topY - 4, portraitSize, state.hero, false, state.tick);
    this._drawHudPortrait(ctx, cw - padX - portraitSize, topY - 4, portraitSize, state.dummy, true, state.tick);
    const isVersusHud = Boolean(state.versus && state.versus.active);
    this._drawHealthBar(ctx, leftBarX, topY, barW, barH, state.hero, false, isVersusHud);
    this._drawHealthBar(ctx, rightBarX, topY, barW, barH, state.dummy, true, isVersusHud);

    // Cronômetro central de 90s — Placa HQ Chanfrada Marvel Tōkon (zero cápsula SaaS!)
    const timer = state.timer || { seconds: ROUND_TIME_SECONDS, timeOver: false, urgentPulse: 0 };
    const isInfiniteTraining = Boolean(state.infiniteLife && !(state.arcade && state.arcade.active));
    const secs = Math.max(0, Math.min(ROUND_TIME_SECONDS, Math.floor(timer.seconds)));
    const secStr = isInfiniteTraining ? '∞' : (secs < 10 ? `0${secs}` : `${secs}`);
    const isUrgent = !isInfiniteTraining && secs <= 10 && secs > 0;
    const isTimeOver = !isInfiniteTraining && Boolean(timer.timeOver);
    const isFrozen = state.superFreeze > 0;
    const pulseScale = isUrgent ? 1 + (timer.urgentPulse / 14) * 0.14 : 1;

    const tx = cw * 0.5;
    const ty = topY + barH * 0.45;
    const tw = timerW;
    const th = timerH;
    const cut = 6;

    ctx.save();
    ctx.translate(tx, ty);
    ctx.scale(pulseScale, pulseScale);

    const fontStack = '"Barlow Condensed", "Impact", "Arial Narrow", sans-serif';
    const urgentBlink = (isUrgent && state.tick % 16 < 8) || isTimeOver;

    // Relógio central 90 — Bloco 3D Extrudado da Bíblia (zero contorno preto!)
    const tPal = urgentBlink
      ? ['#FD0002', '#D70101', '#BE0000', '#F6F7F2']
      : isFrozen
        ? ['#0034D0', '#002EB2', '#002497', '#F6F7F2']
        : ['#FED501', '#F1B600', '#DF9A00', '#FD0002'];
    this._drawBpr3D(ctx, -tw * 0.5, -th * 0.5, tw, th, 4, 4, tPal[0], tPal[1], tPal[2], 0);

    const timerFontSize = Math.max(20, Math.round(th * 0.72));
    ctx.font = `900 ${timerFontSize}px ${fontStack}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = tPal[3];
    ctx.fillText(secStr, 0, 1);
    ctx.restore();

    // Placar de Rounds 3D no Modo Conquista OU Modo Versus 2P (Melhor de 3)!
    const arc = state.arcade;
    const vs = state.versus;
    const isConquestFight = Boolean(
      arc && arc.active && arc.mode === 'conquest' &&
      arc.floors && arc.floors[arc.floorIndex] && arc.floors[arc.floorIndex].kind !== 'bonus'
    );
    const showRoundPips = isConquestFight || isVersusHud;
    const roundNeeded = isVersusHud ? ((vs && vs.roundsToWin) || 2) : ((arc && arc.roundsToWin) || 2);
    const p1RoundsWon = isVersusHud ? ((vs && vs.p1Rounds) || 0) : ((arc && arc.p1Rounds) || 0);
    const p2RoundsWon = isVersusHud ? ((vs && vs.p2Rounds) || 0) : ((arc && arc.p2Rounds) || 0);
    const pipSize = Math.max(11, Math.round(barH * 0.62));
    const pipGap = 5;
    if (showRoundPips) {
      const pipY = topY + barH + 7;
      for (let i = 0; i < roundNeeded; i++) {
        // P1 rounds (esquerda, perto do relógio, com respiro)
        const lx = leftBarX + barW - (i + 1) * (pipSize + pipGap) + pipGap - 2;
        const p1Won = i < p1RoundsWon;
        this._drawBpr3D(ctx, lx, pipY, pipSize, pipSize, 2, 2, p1Won ? '#FED501' : '#0E1838', p1Won ? '#DF9A00' : '#0A142E', '#0A142E', 0);
        // P2 rounds (direita, perto do relógio, com respiro)
        const rx = rightBarX + i * (pipSize + pipGap) + 2;
        const p2Won = i < p2RoundsWon;
        this._drawBpr3D(ctx, rx, pipY, pipSize, pipSize, 2, 2, p2Won ? '#FD0002' : '#0E1838', p2Won ? '#BE0000' : '#0A142E', '#0A142E', 0);
      }
    }

    // Mini-etiqueta central abaixo do relógio: oculta durante tela de vitória SF2 para nunca encavalar em "GANHOU"!
    const isVictoryShowing = Boolean(state.victory && state.victory.active);
    const narrowHud = cw < 480;
    let centerBadgeLeft = tx - timerW * 0.5;
    let centerBadgeRight = tx + timerW * 0.5;
    if (!isVictoryShowing && isVersusHud) {
      const badgeY = topY + timerH + 7;
      const hasWins = (vs.p1WinsTotal || 0) > 0 || (vs.p2WinsTotal || 0) > 0;
      const badgeText = hasWins ? `P1 ${vs.p1WinsTotal} × ${vs.p2WinsTotal} P2` : `VERSUS • R${vs.roundNumber || 1}`;
      ctx.font = `900 ${narrowHud ? 9.5 : 11}px ${fontStack}`;
      const bw = Math.max(narrowHud ? 68 : 84, ctx.measureText(badgeText).width + 14);
      const bh = narrowHud ? 16 : 17;
      centerBadgeLeft = tx - bw * 0.5;
      centerBadgeRight = tx + bw * 0.5;
      this._drawBpr3D(ctx, centerBadgeLeft, badgeY, bw, bh, 2, 2, '#FD0002', '#D70101', '#BE0000', 0);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#FED501';
      ctx.fillText(badgeText, tx, badgeY + bh * 0.54, bw - 8);
    } else if (!isVictoryShowing && arc && arc.active) {
      const diff = getDifficultyProfile(state.ai && state.ai.difficulty);
      const badgeY = topY + timerH + 7;
      const badgeText = arc.mode === 'quick' ? `RÁPIDA • ${diff.label}` : `CONQUISTA • ${diff.label}`;
      ctx.font = `900 ${narrowHud ? 9.5 : 11}px ${fontStack}`;
      const bw = Math.max(narrowHud ? 68 : 82, ctx.measureText(badgeText).width + (narrowHud ? 12 : 16));
      const bh = narrowHud ? 16 : 17;
      centerBadgeLeft = tx - bw * 0.5;
      const bPal = diff.id === 'hard'
        ? ['#FD0002', '#D70101', '#BE0000']
        : diff.id === 'easy'
          ? ['#01B51E', '#009A1F', '#007F16']
          : ['#0034D0', '#002EB2', '#002497'];
      this._drawBpr3D(ctx, centerBadgeLeft, badgeY, bw, bh, 2, 2, bPal[0], bPal[1], bPal[2], 0);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#FED501';
      ctx.fillText(badgeText, tx, badgeY + bh * 0.54, bw - 8);
    } else if (!isVictoryShowing && state.sessionWins > 0) {
      const pipY = topY + timerH + 4;
      const winsText = state.sessionWins <= 3 ? '★'.repeat(state.sessionWins) : `★×${state.sessionWins}`;
      ctx.font = `900 12px ${fontStack}`;
      const pw = Math.max(24, ctx.measureText(winsText).width + 10);
      centerBadgeLeft = tx - pw * 0.5;
      this._drawBpr3D(ctx, centerBadgeLeft, pipY, pw, 15, 2.5, 2.5, '#F6F7F2', '#E2E5DE', '#C4C9BF', 0);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#FD0002';
      ctx.fillText(winsText, tx, pipY + 8);
    }

    // Contador compacto de combo da CPU (lado direito, só fora do Versus — no Versus usa o combo oficial do P2!)
    if (!isVersusHud && state.breaker && state.breaker.p1 && state.breaker.p1.comboHits >= 2 && (state.simFrame - state.breaker.p1.lastHitFrame) < 55) {
      const hits = state.breaker.p1.comboHits;
      const cwBox = 98;
      const chBox = 30;
      const cSlope = -0.07;
      const cxBox = rightBarX + barW - cwBox;
      const cyCenter = topY + barH + 41;
      const cyBox = cyCenter - chBox * 0.5 - (cwBox * 0.5) * cSlope;
      this._drawBpr3D(ctx, cxBox, cyBox, cwBox, chBox, 3, 4, '#FD0002', '#D70101', '#BE0000', cSlope);
      ctx.save();
      ctx.translate(cxBox + cwBox * 0.5, cyCenter);
      ctx.transform(1, cSlope, 0, 1, 0, 0);
      ctx.font = `900 18px ${fontStack}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#FED501';
      ctx.fillText(`CPU ${hits} HITS!`, 0, 1, cwBox - 10);
      ctx.restore();
    }

    const victoryActive = Boolean(state.victory && state.victory.active);
    const prof = state.hero.profile || {
      name: 'LUTADOR',
      shortName: 'LUTADOR',
      rageReady: '★ RAJADÃO PRONTO!',
      rageBanner: 'RAJADÃO!!',
      rageFinish: 'EXPLODE!!'
    };

    // Barra de Especial (RAJADÃO) e Contador de Combo somem ao vencer para deixar a pose de vitória 100% limpa!
    if (!victoryActive) {
      const superY = topY + barH + 8;
      const superH = Math.max(8, Math.round(barH * 0.50));
      const pipsReserve = showRoundPips ? (roundNeeded * (pipSize + pipGap) + 10) : 0;
      const superW = showRoundPips ? Math.max(44, barW - pipsReserve) : barW * 0.88;
      const superPct = Math.max(0, Math.min(1, state.hero.superMeter / 100));
      const isFull = superPct >= 1;

      // Fundo marinho 3D chapado + preenchimento edge-to-edge 3D
      this._drawBpr3D(ctx, leftBarX, superY, superW, superH, 3, 3, '#0A142E', '#002EB2', '#002497', 0);
      if (superPct > 0.01) {
        const fw = Math.max(4, superW * superPct);
        const fPal = isFull
          ? (state.tick % 14 < 7 ? ['#FED501', '#F1B600', '#DF9A00'] : ['#FD0002', '#D70101', '#BE0000'])
          : ['#01B51E', '#009A1F', '#007F16'];
        this._drawBpr3D(ctx, leftBarX, superY, fw, superH, 2.5, 2.5, fPal[0], fPal[1], fPal[2], 0);
      }

      // Etiqueta 3D chapada abaixo da barra de Rajadão (sempre à esquerda da etiqueta central do modo/nível)
      const superLabel = isFull ? prof.rageReady : `RAJADÃO ${Math.floor(state.hero.superMeter)}%`;
      const tagFont = narrowHud ? Math.max(9.5, Math.round(superH * 1.05)) : Math.max(10.5, Math.round(superH * 1.15));
      const tagPad = narrowHud ? 10 : 14;
      ctx.font = `900 ${tagFont}px ${fontStack}`;
      const maxTagSpace = Math.max(46, Math.min(barW, centerBadgeLeft - leftBarX - 8));
      const tagW = Math.min(maxTagSpace, ctx.measureText(superLabel).width + tagPad);
      const tagH = Math.max(15, Math.round(tagFont * 1.38));
      const tagY = superY + superH + 5;

      const sPal = isFull
        ? (state.tick % 16 < 8 ? ['#FED501', '#F1B600', '#DF9A00', '#FD0002'] : ['#FD0002', '#D70101', '#BE0000', '#F6F7F2'])
        : ['#0034D0', '#002EB2', '#002497', '#F6F7F2'];
      this._drawBpr3D(ctx, leftBarX, tagY, tagW, tagH, 3, 3, sPal[0], sPal[1], sPal[2], 0);

      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = sPal[3];
      ctx.fillText(superLabel, leftBarX + Math.round(tagPad * 0.45), tagY + tagH * 0.54, tagW - Math.round(tagPad * 0.8));

      // Callout legível do golpe SP ativo (bloco verde 3D compacto, alinhado no pixel)
      let comboOffsetY = tagY + tagH + 12;
      if (state.spCallout && state.spCallout.active) {
        const sp = state.spCallout;
        const elapsed = sp.maxTimer - sp.timer;
        const spAlpha = elapsed < 6 ? elapsed / 6 : (sp.timer < 10 ? sp.timer / 10 : 1);
        const spSlide = elapsed < 6 ? -(1 - elapsed / 6) * 24 : 0;
        const spLabel = `★ ${sp.text.toUpperCase()}`;
        const spSize = Math.max(10, Math.round(ch * 0.026));
        const spSlope = -0.04;
        ctx.save();
        ctx.globalAlpha = Math.max(0, Math.min(1, spAlpha));
        ctx.font = `900 ${spSize}px ${fontStack}`;
        const spW = Math.min(cw * 0.36, ctx.measureText(spLabel).width + 16);
        const spH = Math.max(16, Math.round(spSize * 1.32));
        const spX = leftBarX + spSlide;
        const spY = tagY + tagH + 7;
        this._drawBpr3D(ctx, spX, spY, spW, spH, 3, 3, '#01B51E', '#009A1F', '#007F16', spSlope);
        ctx.save();
        ctx.translate(spX + 7, spY + 7 * spSlope + spH * 0.5);
        ctx.transform(1, spSlope, 0, 1, 0, 0);
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#F6F7F2';
        ctx.fillText(spLabel, 0, 0.5, spW - 12);
        ctx.restore();
        ctx.restore();
        comboOffsetY = spY + spH + 12;
      }

      // Contador de Combo em blocos 3D da Bíblia (zero contorno preto, 100% alinhado!)
      const shownHits = state.combo.hits > 0 ? state.combo.hits : (state.combo.displayHits || 0);
      const shownDamage = state.combo.hits > 0 ? state.combo.damage : (state.combo.displayDamage || 0);
      if (state.combo.displayTimer > 0 && shownHits > 0) {
        const pop = Math.min(1, state.combo.popScale);
        const comboX = leftBarX + 2;
        const comboY = comboOffsetY;
        const slope = -0.07;

        ctx.save();
        ctx.translate(comboX, comboY);
        ctx.scale(1 + pop * 0.12, 1 + pop * 0.12);

        const numSize = Math.max(26, Math.round(ch * 0.082));
        const labelSize = Math.max(12, Math.round(ch * 0.032));
        const numStr = `${shownHits}`;
        const unitStr = shownHits === 1 ? 'HIT' : 'HITS';

        ctx.font = `900 ${numSize}px ${fontStack}`;
        const numW = ctx.measureText(numStr).width;
        ctx.font = `900 ${labelSize}px ${fontStack}`;
        const unitW = ctx.measureText(unitStr).width;

        const boxW = numW + unitW + 20;
        const boxH = Math.round(numSize * 1.02);
        const isBig = shownHits >= 10;
        const cPal = isBig
          ? ['#FD0002', '#D70101', '#BE0000', '#F6F7F2', '#FED501']
          : ['#FED501', '#F1B600', '#DF9A00', '#FD0002', '#0034D0'];
        this._drawBpr3D(ctx, 0, 0, boxW, boxH, 4.5, 4, cPal[0], cPal[1], cPal[2], slope);

        ctx.save();
        ctx.transform(1, slope, 0, 1, 0, 0);
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.font = `900 ${numSize}px ${fontStack}`;
        ctx.fillStyle = cPal[3];
        ctx.fillText(numStr, 8, boxH * 0.52);
        ctx.font = `900 ${labelSize}px ${fontStack}`;
        ctx.fillStyle = cPal[4];
        ctx.fillText(unitStr, numW + 12, boxH * 0.58);
        ctx.restore();

        let nextY = boxH + 7;

        if (state.combo.callout) {
          const subSize = Math.max(12, Math.round(ch * 0.033));
          ctx.font = `900 ${subSize}px ${fontStack}`;
          const callW = Math.min(cw * 0.40, ctx.measureText(state.combo.callout).width + 16);
          const callH = Math.max(18, Math.round(subSize * 1.34));
          const tPal2 = shownHits >= 15
            ? ['#FD0002', '#D70101', '#BE0000', '#F6F7F2']
            : ['#01B51E', '#009A1F', '#007F16', '#F6F7F2'];
          this._drawBpr3D(ctx, 0, nextY, callW, callH, 3.5, 3, tPal2[0], tPal2[1], tPal2[2], slope);
          ctx.save();
          ctx.translate(7, nextY + 7 * slope + callH * 0.5);
          ctx.transform(1, slope, 0, 1, 0, 0);
          ctx.textAlign = 'left';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = tPal2[3];
          ctx.fillText(state.combo.callout, 0, 0.5, callW - 12);
          ctx.restore();
          nextY += callH + 6;
        }

        const dmgSize = Math.max(10.5, Math.round(ch * 0.027));
        const dmgText = `${shownDamage} DANO`;
        ctx.font = `900 ${dmgSize}px ${fontStack}`;
        const dmgW = ctx.measureText(dmgText).width + 14;
        const dmgH = Math.max(15, Math.round(dmgSize * 1.34));
        this._drawBpr3D(ctx, 0, nextY, dmgW, dmgH, 3, 2.5, '#0034D0', '#002EB2', '#002497', slope);
        ctx.save();
        ctx.translate(7, nextY + 7 * slope + dmgH * 0.5);
        ctx.transform(1, slope, 0, 1, 0, 0);
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#F6F7F2';
        ctx.fillText(dmgText, 0, 0.5);
        ctx.restore();

        ctx.restore();
      }

      // === BARRA DE RAJADÃO & COMBO DO P2 (LADO DIREITO NO MODO VERSUS!) ===
      if (isVersusHud && state.dummy) {
        const p2SuperX = rightBarX + (barW - superW);
        const p2Pct = Math.max(0, Math.min(1, (state.dummy.superMeter || 0) / 100));
        const p2Full = p2Pct >= 1;
        this._drawBpr3D(ctx, p2SuperX, superY, superW, superH, 3, 3, '#0A142E', '#002EB2', '#002497', 0);
        if (p2Pct > 0.01) {
          const fw = Math.max(4, superW * p2Pct);
          const fx = p2SuperX + (superW - fw);
          const fPal = p2Full
            ? (state.tick % 14 < 7 ? ['#FED501', '#F1B600', '#DF9A00'] : ['#FD0002', '#D70101', '#BE0000'])
            : ['#01B51E', '#009A1F', '#007F16'];
          this._drawBpr3D(ctx, fx, superY, fw, superH, 2.5, 2.5, fPal[0], fPal[1], fPal[2], 0);
        }

        const p2Prof = state.dummy.profile || { rageReady: '★ RAJADÃO PRONTO!' };
        const p2Label = p2Full ? p2Prof.rageReady : `RAJADÃO ${Math.floor(state.dummy.superMeter || 0)}%`;
        ctx.font = `900 ${tagFont}px ${fontStack}`;
        const maxTagSpaceR = Math.max(46, Math.min(barW, (rightBarX + barW) - centerBadgeRight - 8));
        const tagWR = Math.min(maxTagSpaceR, ctx.measureText(p2Label).width + tagPad);
        const tagXR = rightBarX + barW - tagWR;
        const sPalR = p2Full
          ? (state.tick % 16 < 8 ? ['#FED501', '#F1B600', '#DF9A00', '#FD0002'] : ['#FD0002', '#D70101', '#BE0000', '#F6F7F2'])
          : ['#FD0002', '#D70101', '#BE0000', '#F6F7F2'];
        this._drawBpr3D(ctx, tagXR, tagY, tagWR, tagH, 3, 3, sPalR[0], sPalR[1], sPalR[2], 0);
        ctx.textAlign = 'right';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = sPalR[3];
        ctx.fillText(p2Label, tagXR + tagWR - Math.round(tagPad * 0.45), tagY + tagH * 0.54, tagWR - Math.round(tagPad * 0.8));

        // Contador de Combo do P2 (espelhado à direita!)
        const c2 = state.comboP2;
        const shownHits2 = c2 && (c2.hits > 0 ? c2.hits : (c2.displayHits || 0));
        const shownDmg2 = c2 && (c2.hits > 0 ? c2.damage : (c2.displayDamage || 0));
        if (c2 && c2.displayTimer > 0 && shownHits2 > 0) {
          const pop2 = Math.min(1, c2.popScale || 0);
          const slope2 = -0.07;
          const numSize = Math.max(26, Math.round(ch * 0.082));
          const labelSize = Math.max(12, Math.round(ch * 0.032));
          const numStr = `${shownHits2}`;
          const unitStr = shownHits2 === 1 ? 'HIT' : 'HITS';
          ctx.font = `900 ${numSize}px ${fontStack}`;
          const numW = ctx.measureText(numStr).width;
          ctx.font = `900 ${labelSize}px ${fontStack}`;
          const unitW = ctx.measureText(unitStr).width;
          const boxW = numW + unitW + 20;
          const boxH = Math.round(numSize * 1.02);
          const comboX2 = rightBarX + barW - boxW - 2;
          const comboY2 = tagY + tagH + 12;

          ctx.save();
          ctx.translate(comboX2, comboY2);
          ctx.scale(1 + pop2 * 0.12, 1 + pop2 * 0.12);
          const cPal2 = shownHits2 >= 10
            ? ['#FD0002', '#D70101', '#BE0000', '#F6F7F2', '#FED501']
            : ['#FED501', '#F1B600', '#DF9A00', '#FD0002', '#0034D0'];
          this._drawBpr3D(ctx, 0, 0, boxW, boxH, 4.5, 4, cPal2[0], cPal2[1], cPal2[2], slope2);
          ctx.save();
          ctx.transform(1, slope2, 0, 1, 0, 0);
          ctx.textAlign = 'left';
          ctx.textBaseline = 'middle';
          ctx.font = `900 ${numSize}px ${fontStack}`;
          ctx.fillStyle = cPal2[3];
          ctx.fillText(numStr, 8, boxH * 0.52);
          ctx.font = `900 ${labelSize}px ${fontStack}`;
          ctx.fillStyle = cPal2[4];
          ctx.fillText(unitStr, numW + 12, boxH * 0.58);
          ctx.restore();

          let nextY2 = boxH + 7;
          if (c2.callout) {
            const subSize = Math.max(12, Math.round(ch * 0.033));
            ctx.font = `900 ${subSize}px ${fontStack}`;
            const callW = Math.min(cw * 0.40, ctx.measureText(c2.callout).width + 16);
            const callH = Math.max(18, Math.round(subSize * 1.34));
            const callX = boxW - callW;
            this._drawBpr3D(ctx, callX, nextY2, callW, callH, 3.5, 3, '#FD0002', '#D70101', '#BE0000', slope2);
            ctx.save();
            ctx.translate(callX + 7, nextY2 + 7 * slope2 + callH * 0.5);
            ctx.transform(1, slope2, 0, 1, 0, 0);
            ctx.textAlign = 'left';
            ctx.textBaseline = 'middle';
            ctx.fillStyle = '#F6F7F2';
            ctx.fillText(c2.callout, 0, 0.5, callW - 12);
            ctx.restore();
            nextY2 += callH + 6;
          }
          const dmgSize = Math.max(10.5, Math.round(ch * 0.027));
          const dmgText = `${shownDmg2} DANO`;
          ctx.font = `900 ${dmgSize}px ${fontStack}`;
          const dmgW = ctx.measureText(dmgText).width + 14;
          const dmgH = Math.max(15, Math.round(dmgSize * 1.34));
          const dmgX = boxW - dmgW;
          this._drawBpr3D(ctx, dmgX, nextY2, dmgW, dmgH, 3, 2.5, '#0034D0', '#002EB2', '#002497', slope2);
          ctx.save();
          ctx.translate(dmgX + 7, nextY2 + 7 * slope2 + dmgH * 0.5);
          ctx.transform(1, slope2, 0, 1, 0, 0);
          ctx.textAlign = 'left';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = '#F6F7F2';
          ctx.fillText(dmgText, 0, 0.5);
          ctx.restore();
          ctx.restore();
        }
      }
    }

    // Banner de Especial / Finalização compacto à direita — nunca colide com HITS à esquerda!
    const closeupActive =
      (state.crowdRush && state.crowdRush.closeupTimer > 0) ||
      (state.lulySuper && state.lulySuper.closeupTimer > 0) ||
      (state.rosterSuper && state.rosterSuper.closeupTimer > 0);
    const roundBreakBlockingBanner = Boolean(state.roundBreak && state.roundBreak.active);
    if (!closeupActive && !roundBreakBlockingBanner && (state.superBannerTimer > 0 || state.hyperFinishTimer > 0)) {
      const isFinish = state.hyperFinishTimer > 0;
      const text = isVersusHud && vs.superBanner
        ? vs.superBanner
        : state.lulySuper && state.lulySuper.active
          ? (isFinish ? state.lulySuper.finishBanner : state.lulySuper.banner)
          : state.rosterSuper && state.rosterSuper.active
            ? (isFinish ? state.rosterSuper.finishBanner : state.rosterSuper.banner)
            : (isFinish ? prof.rageFinish : prof.rageBanner);
      const vsKicker = isVersusHud ? `★ ${vs.superOwner === 'p2' ? 'P2' : 'P1'} RAJADÃO ★` : (isFinish ? '★ CLÍMAX ★' : '★ RAJADÃO ★');
      this._drawComicBanner(ctx, cw, ch, state.tick, {
        xRatio: isVersusHud ? (vs.superOwner === 'p2' ? 0.33 : 0.67) : 0.67,
        yRatio: 0.24,
        compact: true,
        kicker: vsKicker,
        title: text,
        bandBg: (isFinish || (isVersusHud && vs.superOwner === 'p2')) ? '#FD0002' : '#0034D0',
        bandRight: (isFinish || (isVersusHud && vs.superOwner === 'p2')) ? '#D70101' : '#002EB2',
        bandBot: (isFinish || (isVersusHud && vs.superOwner === 'p2')) ? '#BE0000' : '#002497',
        titleColor: '#F6F7F2',
        timer: isFinish ? state.hyperFinishTimer : state.superBannerTimer,
        maxTimer: isFinish ? (state.hyperFinishMax || 96) : (state.superBannerMax || 110)
      });
    }

    // Placar transparente estilo Street Fighter II (ZERO fundo/caixa, pose de vitória 100% visível!)
    if (victoryActive) {
      this._drawSf2VictoryOverlay(ctx, cw, ch, state, prof);
    }

    // Banner Monumental TIME OVER! (quando a minutagem de 90s zera)
    if (state.timer && state.timer.timeOver && !(state.victory && state.victory.active)) {
      this._drawComicBanner(ctx, cw, ch, state.tick, {
        yRatio: 0.35,
        kicker: 'TEMPO ESGOTADO • 90s',
        title: 'SEM TEMPO, IRMÃO!',
        subtitle: state.timer.winnerText || 'VITÓRIA GARANTIDA!',
        bandBg: '#FD0002',
        bandRight: '#D70101',
        bandBot: '#BE0000',
        titleColor: '#F6F7F2',
        subBg: '#FED501',
        subRight: '#F1B600',
        subBot: '#DF9A00',
        subColor: '#FD0002'
      });
    }

    const specialOrVictoryActive =
      closeupActive ||
      state.superBannerTimer > 0 ||
      state.hyperFinishTimer > 0 ||
      Boolean(state.victory && state.victory.active);
    if (!specialOrVictoryActive && state.intro && state.intro.phase !== 'done') {
      this._drawRoundIntro(ctx, cw, ch, state);
    }

    // Aviso de Combo Aéreo em bloco 3D azul da Bíblia (nunca encavala sobre K.O., EXPLODE ou Vitória!)
    const hintBlocked = Boolean(
      victoryActive ||
      (state.roundBreak && state.roundBreak.active) ||
      (state.finishWindow && state.finishWindow.active) ||
      (state.explode && state.explode.active)
    );
    if (!hintBlocked && state.launcherHintTimer > 0) {
      const hintText = '▲ APERTE CIMA PARA COMBO AÉREO!';
      const hSize = Math.max(13, Math.round(ch * 0.036));
      ctx.font = `900 ${hSize}px ${fontStack}`;
      const hw = Math.min(cw * 0.78, ctx.measureText(hintText).width + 26);
      const hh = Math.max(22, Math.round(hSize * 1.45));
      const hx = cw * 0.5 - hw * 0.5;
      const hy = ch * 0.22 - hh * 0.5;
      const slope = -0.06;

      this._drawBpr3D(ctx, hx, hy - (hw * 0.5) * slope, hw, hh, 4, 4, '#0034D0', '#002EB2', '#002497', slope);
      ctx.save();
      ctx.translate(cw * 0.5, hy + hh * 0.54);
      ctx.transform(1, slope, 0, 1, 0, 0);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#F6F7F2';
      ctx.fillText(hintText, 0, 0, hw - 14);
      ctx.restore();
    }

    if (state.showHitboxes) {
      const info = `${state.fps} FPS | TRAL: ${state.hero.state}${state.hero.currentMove ? ` (${state.hero.currentMove.id})` : ''} | Y:${Math.round(STAGE.floorY - state.hero.y)}`;
      ctx.fillStyle = '#151824';
      ctx.fillRect(cw * 0.5 - 180, ch - 26, 360, 18);
      ctx.fillStyle = '#48b8e0';
      ctx.font = '700 10px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(info, cw * 0.5, ch - 17);
    }

    ctx.restore();
  }

  // =========================================================
  // VITÓRIA TRANSPARENTE ESTILO STREET FIGHTER II (SEM FUNDO!)
  // =========================================================
  _drawSf2VictoryOverlay(ctx, cw, ch, state, prof) {
    const v = state.victory;
    if (!v || !v.active) return;

    const isVersusWin = Boolean(state.versus && state.versus.active);
    const vsWinProf = isVersusWin && state.versus.winner === 'p2' && state.dummy && state.dummy.profile
      ? state.dummy.profile
      : prof;
    const vsPrefix = isVersusWin ? (state.versus.winner === 'p2' ? 'P2 • ' : 'P1 • ') : '';
    const winnerLabel = `${vsPrefix}${(vsWinProf.shortName || vsWinProf.name || 'VITÓRIA').toUpperCase()} GANHOU`;
    const pop = Math.min(1, v.timer / 10);
    const scalePop = 1 + (1 - pop) * 0.14;
    const fontStack = '"Barlow Condensed", "Impact", "Arial Narrow", system-ui, sans-serif';

    ctx.save();

    const drawArcadeText = (text, x, y, size, fill, align = 'center', shadowCol = '#0A142E') => {
      ctx.font = `900 ${size}px ${fontStack}`;
      ctx.textAlign = align;
      ctx.textBaseline = 'middle';
      ctx.fillStyle = shadowCol;
      ctx.fillText(text, x + 3, y + 3);
      ctx.fillStyle = fill;
      ctx.fillText(text, x, y);
    };

    // 1. Título "P1 • LULY GANHOU" / "FÁTIMA GANHOU" flutuando limpo no alto (tipografia reta da Bíblia, zero strokeText!)
    const titleSize = Math.max(22, Math.round(ch * 0.076));
    const titleY = ch * 0.212;
    ctx.save();
    ctx.translate(cw * 0.5, titleY);
    ctx.scale(scalePop, scalePop);
    drawArcadeText(winnerLabel, 0, 0, titleSize, '#FED501', 'center', '#BE0000');
    ctx.restore();

    if (isVersusWin && v.timer >= 10) {
      const scoreSize = Math.max(13, Math.round(ch * 0.036));
      drawArcadeText(
        `PLACAR: P1 ${state.versus.p1WinsTotal || 0} × ${state.versus.p2WinsTotal || 0} P2`,
        cw * 0.5,
        titleY + titleSize * 0.62,
        scoreSize,
        '#F6F7F2',
        'center',
        '#0A142E'
      );
    }

    // Selo "ARRASOU!" super limpo se fechou com 100% de vida (com folga abaixo do placar no Versus!)
    if (v.perfect && v.timer >= 14) {
      const perfSize = Math.max(14, Math.round(ch * 0.040));
      const perfColor = state.tick % 14 < 7 ? '#F6F7F2' : '#FD0002';
      const perfY = isVersusWin ? (titleY + titleSize * 1.12) : (titleY + titleSize * 0.68);
      drawArcadeText('ARRASOU!', cw * 0.5, perfY, perfSize, perfColor, 'center', '#0A142E');
    }

    // 2. Contagem clássica SF2 (TEMPO / VIDA / BÔNUS) sem nenhum fundo nem caixa!
    if (v.phase !== 'pose') {
      const rowSize = Math.max(15, Math.round(ch * 0.046));
      const rowGap = Math.max(20, Math.round(rowSize * 1.26));
      const startY = isVersusWin ? (v.perfect ? ch * 0.365 : ch * 0.340) : (v.perfect ? ch * 0.325 : ch * 0.305);
      const colHalfW = Math.min(cw * 0.22, 138);
      const leftX = cw * 0.5 - colHalfW;
      const rightX = cw * 0.5 + colHalfW;

      const fmtPts = (n) => String(Math.max(0, Math.round(n))).padStart(5, '0');

      // Linha 1: TEMPO
      drawArcadeText('TEMPO', leftX, startY, rowSize, '#F6F7F2', 'left', '#0A142E');
      drawArcadeText(fmtPts(v.timeShown), rightX, startY, rowSize, '#FED501', 'right', '#0A142E');

      // Linha 2: VIDA (entra após TEMPO terminar)
      if (v.phase === 'vital' || v.phase === 'done') {
        drawArcadeText('VIDA', leftX, startY + rowGap, rowSize, '#F6F7F2', 'left', '#0A142E');
        drawArcadeText(fmtPts(v.vitalShown), rightX, startY + rowGap, rowSize, '#01B51E', 'right', '#0A142E');
      }

      // Linha 3: BÔNUS (total acumulado em amarelo ouro, igual SF2)
      const bonusY = startY + rowGap * 2.15;
      const bonusFlash = v.phase === 'done' && v.phaseFrame < 24 && state.tick % 8 < 4;
      drawArcadeText('BÔNUS', leftX, bonusY, rowSize, '#FED501', 'left', '#BE0000');
      drawArcadeText(
        fmtPts(v.totalShown),
        rightX,
        bonusY,
        rowSize,
        bonusFlash ? '#F6F7F2' : '#FED501',
        'right',
        '#BE0000'
      );
    }

    ctx.restore();
  }

  _drawHealthBar(ctx, x, y, w, h, fighter, flipRight, isVersus = false) {
    const pct = Math.max(0, Math.min(1, fighter.hp / fighter.maxHp));
    const trailPct = Math.max(pct, Math.min(1, fighter.displayHp / fighter.maxHp));
    const fontStack = '"Barlow Condensed", "Impact", "Arial Narrow", system-ui, sans-serif';

    // 1. Etiqueta de Nome 3D acima da barra (Verde P1 / Vermelho P2 no Versus ou Azul Biro)
    const nameSize = Math.max(11, Math.round(h * 0.78));
    const tagH = Math.max(15, Math.round(nameSize * 1.25));
    const tagY = y - tagH - 3;
    const labelText = flipRight ? (isVersus ? `P2 • ${fighter.name}` : `${fighter.name}`) : `P1 • ${fighter.name}`;
    ctx.font = `900 ${nameSize}px ${fontStack}`;
    const tagW = Math.min(w * 0.92, ctx.measureText(labelText).width + 16);
    const tagX = flipRight ? (x + w - tagW) : x;

    const tagPal = flipRight
      ? (isVersus ? ['#FD0002', '#D70101', '#BE0000'] : ['#0034D0', '#002EB2', '#002497'])
      : (isVersus ? ['#0034D0', '#002EB2', '#002497'] : ['#01B51E', '#009A1F', '#007F16']);
    this._drawBpr3D(ctx, tagX, tagY, tagW, tagH, 3, 2.5, tagPal[0], tagPal[1], tagPal[2], 0);

    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#F6F7F2';
    if (flipRight) {
      ctx.textAlign = 'right';
      ctx.fillText(labelText, tagX + tagW - 8, tagY + tagH * 0.54, tagW - 14);
    } else {
      ctx.textAlign = 'left';
      ctx.fillText(labelText, tagX + 8, tagY + tagH * 0.54, tagW - 14);
    }

    // 2. Barra de HP 3D extrudada edge-to-edge (base marinho #0A142E sem moldura interna!)
    this._drawBpr3D(ctx, x, y, w, h, 4, 4, '#0A142E', '#0E1838', '#0A142E', 0);

    // 3. Trilha de dano + vida chapada edge-to-edge na face frontal
    if (trailPct > 0.005) {
      const tw = w * trailPct;
      const tx = flipRight ? x : x + (w - tw);
      ctx.fillStyle = fighter.isDummy ? '#FD0002' : '#FED501';
      ctx.fillRect(tx, y, tw, h);
    }

    if (pct > 0.005) {
      const fw = Math.max(3, w * pct);
      const fx = flipRight ? x : x + (w - fw);
      ctx.fillStyle = fighter.isDummy ? '#FED501' : '#FD0002';
      ctx.fillRect(fx, y, fw, h);
    }
  }

  /**
   * Letreiro de abertura de round — Bíblia 3D Extrudada (idêntica ao Logo SVG!):
   * - Fase 'title' (<3s): blocos 3D "BORA" (verde) + "★" (branco) + "PRA RUA" (vermelho) + cubo amarelo
   * - Fase 'fight' (2s): bloco 3D vermelho/amarelo "LUTAR!" liberando a arena!
   */
  _drawRoundIntro(ctx, cw, ch, state) {
    const { phase, frame } = state.intro;
    const cx = cw * 0.5;
    const cy = ch * 0.46;
    const fontStack = '"Barlow Condensed", "Impact", "Arial Narrow", sans-serif';
    const slope = -0.19;

    ctx.save();

    if (phase === 'title') {
      const total = INTRO_TITLE_FRAMES;
      const inT = Math.min(1, frame / 16);
      const easeIn = 1 - Math.pow(1 - inT, 3);
      const outStart = total - 16;
      const outT = frame > outStart ? Math.min(1, (frame - outStart) / 16) : 0;
      const easeOut = outT * outT;

      const alpha = outT > 0 ? Math.max(0, 1 - easeOut) : Math.min(1, frame / 8);
      const slideLeft = (1 - easeIn) * (-cw * 0.42) + easeOut * (cw * 0.45);
      const slideRight = (1 - easeIn) * (cw * 0.42) - easeOut * (cw * 0.45);

      const unit = Math.min(cw * 0.72, 430);
      const redW = unit * 0.74;
      const redH = Math.max(54, Math.round(ch * 0.165));
      const grnW = redW * 0.62;
      const grnH = Math.max(24, Math.round(redH * 0.46));
      const starW = grnH * 1.15;
      const yelW = unit * 0.24;
      const yelH = redH * 1.02;
      const bluW = redW * 0.66;
      const bluH = Math.max(24, Math.round(redH * 0.44));

      ctx.globalAlpha = alpha;
      ctx.translate(cx - unit * 0.48, cy);

      // 1) Bloco Verde 3D "BORA" + Cubo Branco 3D "★"
      ctx.save();
      ctx.translate(slideLeft, 0);
      const gx = 0;
      const gy = -redH * 0.5 - grnH + 4;
      this._drawBpr3D(ctx, gx, gy, grnW, grnH, 7, 6, '#01B51E', '#009A1F', '#007F16', slope);
      ctx.save();
      ctx.translate(gx + grnW * 0.5, gy + grnW * 0.5 * slope + grnH * 0.54);
      ctx.transform(1, slope, 0, 1, 0, 0);
      ctx.font = `900 ${Math.round(grnH * 0.86)}px ${fontStack}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#F6F7F2';
      ctx.fillText('BORA', 0, 0, grnW - 14);
      ctx.restore();

      const sx = grnW + 10;
      const sy = gy + (grnW + 10) * slope;
      this._drawBpr3D(ctx, sx, sy, starW, grnH, 7, 6, '#F6F7F2', '#E2E5DE', '#C4C9BF', slope);
      ctx.save();
      ctx.translate(sx + starW * 0.5, sy + starW * 0.5 * slope + grnH * 0.52);
      ctx.transform(1, slope, 0, 1, 0, 0);
      ctx.font = `900 ${Math.round(grnH * 0.85)}px ${fontStack}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#FD0002';
      ctx.fillText('★', 0, 0);
      ctx.restore();
      ctx.restore();

      // 2) Bloco Vermelho 3D "PRA RUA" + Cubo Amarelo 3D "13"
      ctx.save();
      ctx.translate(slideLeft * 0.5, 0);
      const rx = 0;
      const ry = -redH * 0.5 + 16;
      this._drawBpr3D(ctx, rx, ry, redW, redH, 11, 9, '#FD0002', '#D70101', '#BE0000', slope);
      ctx.save();
      ctx.translate(rx + redW * 0.5, ry + redW * 0.5 * slope + redH * 0.54);
      ctx.transform(1, slope, 0, 1, 0, 0);
      ctx.font = `900 ${Math.round(redH * 0.88)}px ${fontStack}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#F6F7F2';
      ctx.fillText('PRA RUA', 0, 0, redW - 20);
      ctx.restore();
      ctx.restore();

      ctx.save();
      ctx.translate(slideRight * 0.5, 0);
      const yx = redW + 14;
      const yy = ry + (redW + 14) * slope - 4;
      this._drawBpr3D(ctx, yx, yy, yelW, yelH, 11, 9, '#FED501', '#F1B600', '#DF9A00', slope);
      if (this.panamaHatImg && this.panamaHatImg._ready && this.panamaHatImg.naturalWidth > 0) {
        const hcx = yx + yelW * 0.5;
        const hcy = yy + yelW * 0.5 * slope + yelH * 0.5;
        const aspect = this.panamaHatImg.naturalWidth / this.panamaHatImg.naturalHeight;
        let hw = yelW * 0.88;
        let hh = hw / aspect;
        if (hh > yelH * 0.82) {
          hh = yelH * 0.82;
          hw = hh * aspect;
        }
        ctx.drawImage(this.panamaHatImg, hcx - hw * 0.5, hcy - hh * 0.5, hw, hh);
      }
      ctx.restore();

      // 3) Bloco Azul 3D dinâmico com o número da Luta + nome do cenário ativo!
      const introStage = STAGE_BY_ID[state.stageId] || STAGE_BY_ID[DEFAULT_STAGE_ID];
      const lutaKind = state.intro && state.intro.lutaKind ? state.intro.lutaKind : 1;
      const lutaPrefix = lutaKind === 'final'
        ? 'LUTA FINAL'
        : (lutaKind === 2 ? 'SEGUNDA LUTA' : 'PRIMEIRA LUTA');
      const introStageLabel = `${lutaPrefix} • ${introStage ? introStage.shortName : 'BORA PRA RUA'}`;
      ctx.save();
      ctx.translate(slideRight, 0);
      const bx = redW * 0.36;
      const by = ry + redH + bx * slope + 8;
      this._drawBpr3D(ctx, bx, by, bluW, bluH, 7, 6, '#0034D0', '#002EB2', '#002497', slope);
      ctx.save();
      ctx.translate(bx + bluW * 0.5, by + bluW * 0.5 * slope + bluH * 0.52);
      ctx.transform(1, slope, 0, 1, 0, 0);
      ctx.font = `900 ${Math.round(bluH * 0.72)}px ${fontStack}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#F6F7F2';
      ctx.fillText(introStageLabel, 0, 0, bluW - 14);
      ctx.restore();
      ctx.restore();

    } else if (phase === 'fight') {
      const total = INTRO_FIGHT_FRAMES;
      const slamT = Math.min(1, frame / 11);
      const easeSlam = 1 - Math.pow(1 - slamT, 3);
      const outStart = total - 24;
      const outT = frame > outStart ? Math.min(1, (frame - outStart) / 24) : 0;

      const alpha = outT > 0 ? Math.max(0, 1 - outT) : 1;
      const slamScale = (2.1 - 1.1 * easeSlam) * (1 + outT * 0.2);
      const jitterX = frame < 14 ? (Math.sin(frame * 2.7) * (14 - frame) * 0.45) : 0;
      const jitterY = frame < 14 ? (Math.cos(frame * 3.1) * (14 - frame) * 0.35) : 0;

      ctx.save();
      ctx.translate(cx + jitterX, ch * 0.31 + jitterY);
      ctx.globalAlpha = alpha;
      ctx.scale(slamScale, slamScale);

      const lutaKind = state.intro && state.intro.lutaKind ? state.intro.lutaKind : 1;
      const fightCallText = lutaKind === 'final'
        ? 'VALENDO!'
        : (lutaKind === 2 ? 'MACETA!' : 'TACA-LHE PAU!');
      const fW = Math.min(cw * 0.72, lutaKind === 1 ? 370 : 310);
      const fH = Math.max(54, Math.round(ch * 0.16));
      const fx = -fW * 0.5;
      // Centro exato em (0, 0): fy = -fH/2 - (fW/2)*slope
      const fy = -fH * 0.5 - (fW * 0.5) * slope;
      this._drawBpr3D(ctx, fx, fy, fW, fH, 11, 9, '#FD0002', '#D70101', '#BE0000', slope);

      ctx.save();
      ctx.transform(1, slope, 0, 1, 0, 0);
      const fightSize = Math.max(36, Math.round(fH * 0.80));
      ctx.font = `900 ${fightSize}px ${fontStack}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#F6F7F2';
      ctx.fillText(fightCallText, 0, 1, fW - 22);
      ctx.restore();

      ctx.restore();
    }

    ctx.restore();
  }

  _drawEasterArcade(ctx, ea) {
    const img = this.easterArcadeImg;
    if (!img || !img._ready || img.naturalWidth <= 0) return;

    const fi = Math.max(0, Math.min(15, Math.floor(ea.frame)));
    const cw = img.naturalWidth / 4;
    const ch = img.naturalHeight / 4;
    const col = fi % 4;
    const row = (fi / 4) | 0;

    // Tamanho discreto atrás dos lutadores, na mesma linha de piso gravitacional (6px atrás do plano P1/CPU)
    const drawSize = 138;
    const floorY = STAGE.floorY - 6;
    const footRatio = 0.945;

    // Sombra de contato no chão (pulsa conforme quica nos quadros 2, 5, 8 e 11)
    const isImpact = fi === 2 || fi === 5 || fi === 8 || fi === 11;
    const isAir = fi === 3 || fi === 4 || fi === 6 || fi === 9 || fi === 10;
    const shRx = isImpact ? 46 : isAir ? 36 : 40;
    const shRy = isImpact ? 9.5 : isAir ? 7.5 : 8.5;
    const shAlpha = isImpact ? 0.34 : isAir ? 0.22 : 0.28;

    ctx.save();
    ctx.fillStyle = `rgba(10, 12, 22, ${shAlpha})`;
    ctx.beginPath();
    ctx.ellipse(ea.x, floorY + 2, shRx, shRy, 0, 0, Math.PI * 2);
    ctx.fill();

    // Desenha o fliperama rolando (espelhado horizontalmente quando vem da direita pra esquerda)
    ctx.translate(ea.x, floorY);
    if (ea.dir < 0) ctx.scale(-1, 1);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(
      img,
      col * cw, row * ch, cw, ch,
      -drawSize * 0.5, -drawSize * footRatio, drawSize, drawSize
    );
    ctx.restore();
  }
}
