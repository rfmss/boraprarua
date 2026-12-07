// Bora Pra Rua — Motor Cutout 2D (estilo Vanillaware / Spine 2D / Rayman Legends)
// Usa 100% as peças REAIS recortadas de assets/fatima-explode.webp (rosto, cabelo, brincos,
// corpete bordado, saia plissada com deformação 2D de malha em tiras e punho fechado HQ),
// combinadas com véu azul-celeste fluido (overlapping action real) e pernas/botas no mesmo nanquim!
// 100% Canvas 2D puro — ZERO WebGL, roda em qualquer navegador/tablet/celular!

import { POSES_2D_48 } from './poses-2d-48.js';

const D = Math.PI / 180;
const INK = '#160d18';

function loadImage(src) {
  return new Promise((resolve) => {
    const im = new Image();
    im.onload = () => resolve(im);
    im.onerror = () => resolve(null);
    im.src = src;
  });
}

export async function loadFatimaParts(baseUrl = './parts/fatima') {
  const names = [
    'head_victory', 'head_determined', 'head_fierce', 'head_shout',
    'head_hurt_wince', 'head_hurt_scream',
    'bodice', 'skirt', 'fist'
  ];
  const entries = await Promise.all(names.map(async (n) => [n, await loadImage(`${baseUrl}/${n}.png`)]));
  return Object.fromEntries(entries);
}

/**
 * Desenha uma imagem de saia com deformação de malha 2D (14 fatias horizontais)
 * curvando com swingX e abrindo com flare (estilo Spine 2D / Odin Sphere!).
 */
function drawWarpedSkirt(ctx, skirtImg, waistX, waistY, baseAngle, width, height, swingX, flare) {
  if (!skirtImg) return;
  const slices = 14;
  const sw = skirtImg.width;
  const sh = skirtImg.height;
  ctx.save();
  ctx.translate(waistX, waistY);
  ctx.rotate(baseAngle);

  for (let i = 0; i < slices; i++) {
    const t0 = i / slices;
    const t1 = (i + 1) / slices;
    const tm = (t0 + t1) * 0.5;
    const sy = Math.floor(t0 * sh);
    const sH = Math.max(1, Math.ceil((t1 - t0) * sh) + 1);
    const dy = t0 * height;
    const dH = (t1 - t0) * height + 1.5;

    // Curva quadrática suave de arrasto (overlapping action) + abertura gradual do evasê
    const offsetX = swingX * (tm * tm);
    const scaleW = 1.0 + (flare - 1.0) * tm;
    const dW = width * scaleW;

    ctx.drawImage(skirtImg, 0, sy, sw, sH, -dW * 0.5 + offsetX, dy, dW, dH);
  }
  ctx.restore();
}

/**
 * Desenha uma perna articulada 2D (coxa legging azul-noite + bota de combate escura)
 * exatamente no peso de nanquim e cel-shading de assets/fatima-explode.webp!
 */
function drawLeg(ctx, hipX, hipY, [thighDeg, kneeRelDeg, footRelDeg], isBack) {
  const thA = thighDeg * D;
  const knA = (thighDeg + kneeRelDeg) * D;
  const ftA = (thighDeg + kneeRelDeg + footRelDeg) * D;

  const L1 = 84; // coxa
  const L2 = 82; // canela

  const kx = hipX - Math.sin(thA) * L1;
  const ky = hipY + Math.cos(thA) * L1;
  const ax = kx - Math.sin(knA) * L2;
  const ay = ky + Math.cos(knA) * L2;

  const legCol = isBack ? '#162040' : '#21315e';
  const legHi = isBack ? '#243563' : '#354f91';
  const bootCol = isBack ? '#1e1319' : '#2d1e26';
  const bootHi = isBack ? '#35242d' : '#523946';

  // Segmento arredondado com contorno nanquim HQ
  const capsule = (x0, y0, x1, y1, r0, r1, fill, hi) => {
    const dx = x1 - x0, dy = y1 - y0;
    const len = Math.hypot(dx, dy) || 1;
    const ang = Math.atan2(dy, dx);
    ctx.save();
    ctx.translate(x0, y0);
    ctx.rotate(ang);

    ctx.beginPath();
    ctx.arc(0, 0, r0, Math.PI * 0.5, Math.PI * 1.5);
    ctx.arc(len, 0, r1, -Math.PI * 0.5, Math.PI * 0.5);
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();

    // Faixa de luz cel-shaded na frente da perna
    ctx.save();
    ctx.clip();
    ctx.fillStyle = hi;
    ctx.fillRect(0, -r0, len, r0 * 0.72);
    ctx.restore();

    ctx.strokeStyle = INK;
    ctx.lineWidth = 5.5;
    ctx.lineJoin = 'round';
    ctx.stroke();
    ctx.restore();
  };

  // Coxa + canela superior (legging)
  capsule(hipX, hipY, kx, ky, 19, 14, legCol, legHi);
  const bootTopX = kx + (ax - kx) * 0.36;
  const bootTopY = ky + (ay - ky) * 0.36;
  capsule(kx, ky, bootTopX, bootTopY, 14, 12.5, legCol, legHi);

  // Cano da bota
  capsule(bootTopX, bootTopY, ax, ay, 14.5, 13, bootCol, bootHi);

  // Dobra superior da bota
  ctx.save();
  ctx.translate(bootTopX, bootTopY);
  ctx.rotate(knA);
  ctx.fillStyle = '#472d26';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.roundRect(-16, -6, 32, 13, 5);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Pé / Bico da bota chunky de fliperama!
  ctx.save();
  ctx.translate(ax, ay);
  ctx.rotate(ftA);
  ctx.beginPath();
  ctx.moveTo(-14, -10);
  ctx.lineTo(10, -10);
  ctx.quadraticCurveTo(28, -8, 36, 4);
  ctx.quadraticCurveTo(40, 14, 34, 20);
  ctx.lineTo(-16, 20);
  ctx.quadraticCurveTo(-20, 10, -14, -10);
  ctx.closePath();
  ctx.fillStyle = bootCol;
  ctx.fill();

  // Brilho de couro no bico
  ctx.fillStyle = bootHi;
  ctx.beginPath();
  ctx.ellipse(15, 1, 10, 4.5, 0.25, 0, Math.PI * 2);
  ctx.fill();

  // Sola firme
  ctx.fillStyle = '#4d2f24';
  ctx.fillRect(-16, 14, 52, 7);

  ctx.strokeStyle = INK;
  ctx.lineWidth = 5.5;
  ctx.lineJoin = 'round';
  ctx.stroke();
  ctx.restore();

  // Retorna ponto mais baixo da sola (para auto-alinhar pés no chão!)
  const soleY = ay + Math.cos(ftA) * 20 + Math.abs(Math.sin(ftA)) * 18;
  return { kx, ky, ax, ay, soleY };
}

/**
 * Desenha um braço articulado 2D com manga carmim/trench coat + punho bordado dourado +
 * o PUNHO FECHADO REAL (fist.png) de assets/fatima-explode.webp!
 */
function drawArm(ctx, shX, shY, [upDeg, elRelDeg], parts, outfit, isBack) {
  const upA = upDeg * D;
  const foA = (upDeg + elRelDeg) * D;
  const L1 = 62;
  const L2 = 58;

  const ex = shX - Math.sin(upA) * L1;
  const ey = shY + Math.cos(upA) * L1;
  const wx = ex - Math.sin(foA) * L2;
  const wy = ey + Math.cos(foA) * L2;

  const isNY = outfit === 'ny';
  const mainCol = isNY ? (isBack ? '#a87c4b' : '#cfa06b') : (isBack ? '#7c1420' : '#a81e2c');
  const hiCol = isNY ? (isBack ? '#c49662' : '#e3ba88') : (isBack ? '#9c1d2b' : '#cc2f3f');

  const sleeveSeg = (x0, y0, x1, y1, r0, r1, drawCuff) => {
    const dx = x1 - x0, dy = y1 - y0;
    const len = Math.hypot(dx, dy) || 1;
    const ang = Math.atan2(dy, dx);
    ctx.save();
    ctx.translate(x0, y0);
    ctx.rotate(ang);

    ctx.beginPath();
    ctx.arc(0, 0, r0, Math.PI * 0.5, Math.PI * 1.5);
    ctx.arc(len, 0, r1, -Math.PI * 0.5, Math.PI * 0.5);
    ctx.closePath();
    ctx.fillStyle = mainCol;
    ctx.fill();

    ctx.save();
    ctx.clip();
    ctx.fillStyle = hiCol;
    ctx.fillRect(0, -r0, len, r0 * 0.72);
    // Faixa dourada bordada fiel ao punho de fatima-explode.webp!
    if (drawCuff && !isNY) {
      ctx.fillStyle = '#6e0d18';
      ctx.fillRect(len - 26, -r1 - 2, 24, (r1 + 2) * 2);
      ctx.fillStyle = '#f2c14e';
      ctx.fillRect(len - 27, -r1 - 2, 4, (r1 + 2) * 2);
      ctx.fillRect(len - 5, -r1 - 2, 4, (r1 + 2) * 2);
      for (let yy = -r1 + 4; yy < r1; yy += 9) {
        ctx.fillStyle = '#f7cf63';
        ctx.beginPath();
        ctx.moveTo(len - 15, yy - 3.5);
        ctx.lineTo(len - 9, yy);
        ctx.lineTo(len - 15, yy + 3.5);
        ctx.lineTo(len - 21, yy);
        ctx.closePath();
        ctx.fill();
      }
    } else if (drawCuff && isNY) {
      ctx.fillStyle = '#9e6f3d';
      ctx.fillRect(len - 18, -r1 - 2, 12, (r1 + 2) * 2);
    }
    ctx.restore();

    ctx.strokeStyle = INK;
    ctx.lineWidth = 5.0;
    ctx.lineJoin = 'round';
    ctx.stroke();
    ctx.restore();
  };

  sleeveSeg(shX, shY, ex, ey, 14.5, 13.5, false);
  sleeveSeg(ex, ey, wx, wy, 13.5, 15.0, true);

  // Punho fechado REAL extraído de fatima-explode.webp!
  ctx.save();
  ctx.translate(wx, wy);
  ctx.rotate(foA + Math.PI); // alinha pulso no antebraço
  if (isBack) ctx.scale(-1, 1);
  if (parts.fist) {
    const fw = 42, fh = 48;
    ctx.drawImage(parts.fist, -fw * 0.5, -fh * 0.65, fw, fh);
  } else {
    ctx.fillStyle = '#e59c6c';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.arc(0, -10, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
}

/**
 * Véu / Burca Azul-Celeste Luminoso (camada traseira fluida com dobras HQ de fatima-explode.webp)
 */
function drawSkyVeilBack(ctx, headX, headY, shX, shY, drag, lift, torsoRad) {
  // Em quedas horizontais (torso muito deitado), o véu acompanha o chão atrás da cabeça sem vazar pra baixo!
  const flatGround = torsoRad < -0.95;
  const dx = flatGround ? -95 : -125 * drag;
  const dy = flatGround ? 24 : 148 - 115 * lift;
  const midX = shX + dx * 0.52;
  const midY = shY + dy * 0.42 - (flatGround ? 6 : 26 * lift);
  const tipX = shX + dx * 1.18;
  const tipY = shY + dy * 0.96 - (flatGround ? 4 : 18 * lift);

  ctx.save();
  // Silhueta principal esvoaçante do véu azul-celeste (#74cdf4)
  ctx.beginPath();
  ctx.moveTo(headX - 38, headY - 52);
  ctx.quadraticCurveTo(headX - 88, headY + 12, midX - 24, midY - 22);
  ctx.quadraticCurveTo(tipX - 28, tipY - 36, tipX - 18, tipY + 14);
  ctx.quadraticCurveTo(tipX + 26, tipY + 46, midX + 38, midY + 76);
  ctx.quadraticCurveTo(shX - 18, shY + 95, shX + 12, shY + 18);
  ctx.closePath();

  const grad = ctx.createLinearGradient(headX, headY - 50, tipX, tipY + 40);
  grad.addColorStop(0, '#a8e7ff');
  grad.addColorStop(0.55, '#6ec6f0');
  grad.addColorStop(1, '#43a0d6');
  ctx.fillStyle = grad;
  ctx.fill();

  // Sombra cel-shaded na dobra inferior
  ctx.save();
  ctx.clip();
  ctx.beginPath();
  ctx.moveTo(headX - 46, headY + 10);
  ctx.quadraticCurveTo(midX + 6, midY + 18, tipX + 10, tipY + 12);
  ctx.lineTo(tipX + 40, tipY + 90);
  ctx.lineTo(shX + 30, shY + 120);
  ctx.closePath();
  ctx.fillStyle = 'rgba(42, 128, 186, 0.58)';
  ctx.fill();

  // Faixa de brilho celeste no topo do véu
  ctx.beginPath();
  ctx.moveTo(headX - 36, headY - 46);
  ctx.quadraticCurveTo(midX - 16, midY - 14, tipX - 18, tipY - 12);
  ctx.lineWidth = 14;
  ctx.strokeStyle = 'rgba(210, 245, 255, 0.65)';
  ctx.stroke();

  // Linhas de dobra em nanquim fino estilo Fiona Staples!
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.2;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(headX - 42, headY - 6);
  ctx.quadraticCurveTo(midX - 8, midY + 4, tipX - 8, tipY + 2);
  ctx.moveTo(shX - 24, shY + 24);
  ctx.quadraticCurveTo(midX + 12, midY + 34, tipX + 6, tipY + 22);
  ctx.stroke();
  ctx.restore();

  // Contorno externo nanquim HQ
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5.5;
  ctx.lineJoin = 'round';
  ctx.stroke();
  ctx.restore();
}

/**
 * Arco superior do Véu Azul-Celeste sobre a coroa da cabeça (deixa 100% do rosto, franja e brincos livres!)
 */
function drawSkyVeilCrown(ctx, headX, headY, headRad) {
  ctx.save();
  ctx.translate(headX, headY);
  ctx.rotate(headRad);

  ctx.beginPath();
  ctx.moveTo(-66, 22);
  ctx.quadraticCurveTo(-70, -44, -22, -62);
  ctx.quadraticCurveTo(22, -68, 56, -42);
  ctx.quadraticCurveTo(64, -32, 54, -22);
  ctx.quadraticCurveTo(20, -48, -16, -44);
  ctx.quadraticCurveTo(-50, -34, -50, 24);
  ctx.closePath();

  const grad = ctx.createLinearGradient(-50, -64, 50, 10);
  grad.addColorStop(0, '#b8edff');
  grad.addColorStop(0.55, '#72c9f2');
  grad.addColorStop(1, '#4ca8dc');
  ctx.fillStyle = grad;
  ctx.fill();

  ctx.strokeStyle = INK;
  ctx.lineWidth = 5.2;
  ctx.lineJoin = 'round';
  ctx.stroke();

  // Dobra interna sutil de nanquim
  ctx.beginPath();
  ctx.moveTo(-54, 8);
  ctx.quadraticCurveTo(-48, -42, 4, -52);
  ctx.lineWidth = 2.6;
  ctx.stroke();

  ctx.restore();
}

/**
 * Cabelo longo ondulado solto atrás das costas (modo Afegão pós-SP e Vitória NY!)
 */
function drawFlowingHairBack(ctx, headX, headY, drag, lift) {
  ctx.save();
  const dx = -68 * Math.min(1.15, drag);
  const dy = 86 - 38 * lift;
  ctx.beginPath();
  ctx.moveTo(headX - 36, headY - 24);
  ctx.bezierCurveTo(
    headX + dx * 0.45, headY + dy * 0.15,
    headX + dx * 0.95, headY + dy * 0.55,
    headX + dx * 0.88, headY + dy * 0.96
  );
  ctx.quadraticCurveTo(headX + dx * 0.42, headY + dy * 1.10, headX + dx * 0.18, headY + dy * 0.84);
  ctx.quadraticCurveTo(headX + 6, headY + dy * 0.65, headX + 14, headY + 34);
  ctx.closePath();
  ctx.fillStyle = '#231012';
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5.0;
  ctx.lineJoin = 'round';
  ctx.stroke();

  // Ondas de brilho castanho quente casando com o cabelo real do Explode!
  ctx.beginPath();
  ctx.moveTo(headX - 26, headY - 8);
  ctx.bezierCurveTo(headX + dx * 0.35, headY + dy * 0.25, headX + dx * 0.72, headY + dy * 0.55, headX + dx * 0.68, headY + dy * 0.84);
  ctx.strokeStyle = '#6e3f2d';
  ctx.lineWidth = 5.0;
  ctx.lineCap = 'round';
  ctx.stroke();
  ctx.restore();
}

/**
 * Trench Coat Caramelo de Nova York (desenhado no mesmo nanquim HQ de fatima-explode.webp!)
 */
function drawNYTrenchCoat(ctx, waistX, waistY, torsoRad, swingX, flare) {
  ctx.save();
  ctx.translate(waistX, waistY);
  ctx.rotate(torsoRad);

  // Saia do trench coat
  const h = 152;
  const wTop = 44;
  const wBot = 92 * flare;
  ctx.beginPath();
  ctx.moveTo(-wTop, -4);
  ctx.lineTo(wTop, -4);
  ctx.quadraticCurveTo(wTop + 26 + swingX * 0.4, h * 0.5, wBot + swingX, h);
  ctx.lineTo(-wBot + swingX, h);
  ctx.quadraticCurveTo(-wTop - 26 + swingX * 0.4, h * 0.5, -wTop, -4);
  ctx.closePath();
  ctx.fillStyle = '#cfa06b';
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5.2;
  ctx.lineJoin = 'round';
  ctx.stroke();

  // Corpo superior do trench coat
  ctx.beginPath();
  ctx.moveTo(-46, -108);
  ctx.lineTo(46, -108);
  ctx.lineTo(42, 4);
  ctx.lineTo(-42, 4);
  ctx.closePath();
  ctx.fillStyle = '#cfa06b';
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5.2;
  ctx.stroke();

  // Sombra esquerda cel-shaded
  ctx.fillStyle = 'rgba(130, 82, 38, 0.34)';
  ctx.fillRect(-44, -106, 28, 108);

  // Gola alta escura moderna + lapelas
  ctx.fillStyle = '#25212d';
  ctx.beginPath();
  ctx.moveTo(-24, -108);
  ctx.lineTo(24, -108);
  ctx.lineTo(8, -76);
  ctx.lineTo(-8, -76);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Lapelas
  ctx.fillStyle = '#dfB480';
  for (const s of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(s * 22, -108);
    ctx.lineTo(s * 42, -96);
    ctx.lineTo(s * 24, -68);
    ctx.lineTo(s * 10, -78);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  // Botões duplos escuros
  ctx.fillStyle = '#361f16';
  for (const by of [-62, -32, 26]) {
    for (const bx of [-14, 14]) {
      ctx.beginPath();
      ctx.arc(bx, by, 5.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Cinto + fivela dourada
  ctx.fillStyle = '#ad7b46';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4.2;
  ctx.beginPath();
  ctx.roundRect(-45, -14, 90, 20, 4);
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = '#f4c852';
  ctx.lineWidth = 4.5;
  ctx.strokeRect(-11, -12, 22, 16);

  ctx.restore();
}

/**
 * Renderiza uma das 48 poses da FATIMA no Canvas 2D (640x640 RGBA puro!)
 */
export function renderFatima2DPose(ctx, parts, poseIndex, { outfitOverride = null } = {}) {
  const pose = POSES_2D_48[poseIndex] || POSES_2D_48[0];
  const outfit = (pose.outfit === 'ny' && outfitOverride !== 'burka')
    ? 'ny'
    : (outfitOverride || pose.outfit || 'burka');

  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);

  // Calcula cinemática central (quadril -> ombro -> pescoço/cabeça)
  const torsoRad = pose.torso * D;
  const torsoLen = 112;

  // Passo 1: mede altura das solas nas poses de chão para cravar exatamente em y = 574!
  let offsetY = 0;
  if (pose.ground) {
    const calcSoleY = ([tD, kD, fD]) => {
      const thA = tD * D, knA = (tD + kD) * D, ftA = (tD + kD + fD) * D;
      const ay = pose.hipY + Math.cos(thA) * 84 + Math.cos(knA) * 82;
      return ay + Math.cos(ftA) * 20 + Math.abs(Math.sin(ftA)) * 18;
    };
    const maxY = Math.max(calcSoleY(pose.legB), calcSoleY(pose.legF));
    offsetY = 574 - maxY;
  }

  const hipX = pose.hipX;
  const hipY = pose.hipY + offsetY;
  const shX = hipX + Math.sin(torsoRad) * torsoLen;
  const shY = hipY - Math.cos(torsoRad) * torsoLen;

  const headRad = (pose.torso * 0.45 + pose.head) * D;
  const headX = shX + Math.sin(torsoRad) * 34;
  const headY = shY - Math.cos(torsoRad) * 34;

  // ── Caso especial: Bolinha Giratória Compacta (célula 13) ──
  if (pose.spinBall) {
    ctx.save();
    ctx.translate(320, 320);
    // Anel compacto giratório com véu azul-celeste e saia carmim enrolados
    ctx.beginPath();
    ctx.arc(0, 0, 112, 0, Math.PI * 2);
    ctx.fillStyle = outfit === 'burka' ? '#58bce8' : '#a81e2c';
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 7;
    ctx.stroke();

    // Faixa interna giratória carmim/ouro
    ctx.save();
    ctx.beginPath();
    ctx.arc(0, 0, 108, 0, Math.PI * 2);
    ctx.clip();
    ctx.beginPath();
    ctx.arc(-18, 22, 92, 0, Math.PI * 2);
    ctx.fillStyle = '#a81e2c';
    ctx.fill();
    ctx.strokeStyle = '#f4c652';
    ctx.lineWidth = 10;
    ctx.stroke();

    // Cabeça encolhida dentro da bolinha
    const hImg = parts['head_' + (pose.expr || 'fierce')] || parts.head_determined;
    if (hImg) {
      ctx.save();
      ctx.rotate(0.55);
      ctx.drawImage(hImg, -74, -84, 152, 112);
      ctx.restore();
    }
    ctx.restore();

    // Borda externa firme + linhas de velocidade HQ
    ctx.beginPath();
    ctx.arc(0, 0, 112, 0, Math.PI * 2);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 7;
    ctx.stroke();
    ctx.restore();
    return pose;
  }

  // ── 1. CAMADAS DE TRÁS (Véu traseiro / Cabelo solto + Braço de trás + Perna de trás) ──
  if (outfit === 'burka') {
    drawSkyVeilBack(ctx, headX, headY, shX, shY, pose.veilDrag, pose.veilLift, torsoRad);
  } else {
    drawFlowingHairBack(ctx, headX, headY, pose.veilDrag, pose.veilLift);
  }

  // Braço de trás (ombro um pouco à frente/atrás no 3/4)
  drawArm(ctx, shX + 18, shY + 12, pose.armB, parts, outfit, true);

  // Perna de trás
  drawLeg(ctx, hipX - 10, hipY + 4, pose.legB, true);

  // Perna da frente (se chute alto/rasteira, fica à frente da metade traseira mas sob a barra superior da saia!)
  const frontKickHigh = pose.legF[0] < -65;
  if (!frontKickHigh) {
    drawLeg(ctx, hipX + 14, hipY + 4, pose.legF, false);
  }

  // ── 2. TRONCO & SAIA REAIS DE assets/fatima-explode.webp (ou Trench Coat NY) ──
  if (outfit === 'ny') {
    drawNYTrenchCoat(ctx, hipX, hipY + 4, torsoRad, pose.skirtSwing, pose.skirtFlare);
    if (frontKickHigh) {
      drawLeg(ctx, hipX + 14, hipY + 4, pose.legF, false);
    }
  } else {
    // Saia real deformada em 2D (Spine-2D warp!)
    drawWarpedSkirt(
      ctx,
      parts.skirt,
      hipX,
      hipY - 4,
      torsoRad * 0.45,
      198,
      154,
      pose.skirtSwing,
      pose.skirtFlare
    );

    if (frontKickHigh) {
      drawLeg(ctx, hipX + 14, hipY + 4, pose.legF, false);
    }

    // Corpete bordado REAL de fatima-explode.webp!
    if (parts.bodice) {
      ctx.save();
      ctx.translate(hipX, hipY + 6);
      ctx.rotate(torsoRad);
      const bw = 98, bh = 122;
      ctx.drawImage(parts.bodice, -bw * 0.5, -bh + 4, bw, bh);
      // Contorno lateral suave integrando ao nanquim
      ctx.restore();
    }
  }

  // ── 3. CABEÇA REAL DE assets/fatima-explode.webp (Rosto + Cabelo + Brincos!) ──
  const headKey = 'head_' + (pose.expr || 'determined');
  const headImg = parts[headKey] || parts.head_determined || parts.head_victory;
  if (headImg) {
    ctx.save();
    ctx.translate(headX, headY - 1);
    ctx.rotate(headRad);
    // Leve deslocamento do eixo pro 3/4 olhando pra direita (+X)
    const hw = 158, hh = 116;
    ctx.drawImage(headImg, -hw * 0.48, -hh * 0.72, hw, hh);
    ctx.restore();
  }

  // Arco superior do Véu Azul-Celeste sobre a cabeça (deixa rosto + cabelo + brincos 100% lindos!)
  if (outfit === 'burka') {
    drawSkyVeilCrown(ctx, headX, headY - 1, headRad);
  }

  // ── 4. BRAÇO DA FRENTE (sempre legível na frente do corpo!) ──
  drawArm(ctx, shX - 18, shY + 14, pose.armF, parts, outfit, false);

  return pose;
}
