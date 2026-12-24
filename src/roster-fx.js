// Bora Pra Rua — Rigs Especiais do Elenco (Namastreze, Pyx & Karamelo, Mallipe, Fatima),
// Projéteis Exclusivos, Especiais Cinematográficos e Finalizações EXPLODE (Zero-GC, 100% Cel-Shaded!)

import { STAGE } from './constants.js';

const BPR_FONT = '"Barlow Condensed", "Impact", "Arial Narrow", system-ui, sans-serif';

function drawBpr3DBlock(ctx, x, y, w, h, dx, dy, frontCol, rightCol, botCol, slope = -0.06) {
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

function drawStar5(ctx, cx, cy, outerR, innerR) {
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
}

function fillCircle(ctx, x, y, r) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

function fillEllipse(ctx, x, y, rx, ry, rot = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  ctx.fill();
}

function getMoveExt(fighter) {
  if (fighter.state !== 'ATTACK' || !fighter.currentMove) return 0;
  const m = fighter.currentMove;
  if (fighter.moveFrame < m.startup) {
    return -(fighter.moveFrame / Math.max(1, m.startup)) * 0.55;
  }
  if (fighter.moveFrame < m.startup + m.active) {
    return 1.05;
  }
  const t = Math.min(1, (fighter.moveFrame - m.startup - m.active) / Math.max(1, m.recovery));
  return (1 - t) * (1 - t) * 0.78;
}

// =========================================================================
// 1. NAMASTREZE — POSE ÚNICA EM LÓTUS (2-PASS SILHOUETTE) + STAND GUERREIRO AZUL!
// =========================================================================
function fillBridge(ctx, x1, y1, r1, x2, y2, r2) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const dist = Math.hypot(dx, dy);
  if (dist < 0.5) {
    fillCircle(ctx, x1, y1, Math.max(r1, r2));
    return;
  }
  const nx = -dy / dist;
  const ny = dx / dist;
  ctx.beginPath();
  ctx.moveTo(x1 + nx * r1, y1 + ny * r1);
  ctx.lineTo(x2 + nx * r2, y2 + ny * r2);
  ctx.lineTo(x2 - nx * r2, y2 - ny * r2);
  ctx.lineTo(x1 - nx * r1, y1 - ny * r1);
  ctx.closePath();
  ctx.fill();
  fillCircle(ctx, x1, y1, r1);
  fillCircle(ctx, x2, y2, r2);
}

export function drawNamastrezeFighter(ctx, fighter, tick) {
  const outline = '#1e1222';
  const hover = Math.sin(tick * 0.11) * 4.2;
  const breath = Math.sin(tick * 0.08) * 1.2;
  const isVictory = fighter.state === 'VICTORY';
  const ext = getMoveExt(fighter);
  const attacking = fighter.state === 'ATTACK' && fighter.currentMove;
  const tpFlash = fighter.teleportFlash > 0 ? fighter.teleportFlash / 10 : 0;

  ctx.save();

  // A) STAND / GUERREIRO AZUL ESPIRITUAL — ACABAMENTO CEL-SHADED + SOCOS E CHUTES!
  const auraAlpha = attacking ? 0.94 : isVictory ? 0.74 : 0.30 + Math.sin(tick * 0.09) * 0.06;
  const pose = attacking ? (fighter.currentMove.pose || 'punchLight') : 'idle';
  const auraReach = attacking ? Math.max(0, ext) : isVictory ? 0.42 : 0.10;
  const isKick = Boolean(pose && (pose.includes('kick') || pose === 'sweep' || pose === 'airKick' || pose === 'tatsumaki'));
  const isLowKick = pose === 'sweep' || pose === 'kickLight';
  const isHighKick = pose === 'kickHeavy' || pose === 'airKick';
  const isTatsumaki = pose === 'tatsumaki';
  const isUpper = pose === 'uppercut' || pose === 'shoryuken';
  const isHadouken = pose === 'hadouken';
  const standScale = 0.86;

  ctx.save();
  ctx.translate(-4 + auraReach * (isKick ? 18 : 22), -76 + hover * 0.55 - (isUpper ? auraReach * 28 : 0));
  ctx.scale(standScale, standScale);
  ctx.globalAlpha = auraAlpha;

  // Halo espiritual azul-elétrico atrás do Stand
  ctx.fillStyle = 'rgba(30, 118, 255, 0.24)';
  fillEllipse(ctx, 6, -8, 56 + auraReach * 18, 68, 0);

  // Silhueta esculpida do Guerreiro Espiritual (tronco atlético, ombreiras de aura, cabeça + faixa flutuante)
  const drawStandBody = (pad) => {
    // Torso em V atlético com cintura definida e cauda etérea (ou quadril quando chuta!)
    ctx.beginPath();
    ctx.moveTo(-36 - pad, -34 - pad * 0.5);
    ctx.quadraticCurveTo(0, -48 - pad, 38 + pad, -32 - pad * 0.5);
    ctx.quadraticCurveTo(32 + pad, 2, 20 + pad, 28 + pad);
    ctx.lineTo(0, isKick ? 36 + pad : 46 + pad);
    ctx.lineTo(-22 - pad, 26 + pad);
    ctx.quadraticCurveTo(-34 - pad, 2, -36 - pad, -34 - pad * 0.5);
    ctx.closePath();
    ctx.fill();
    // Ombreiras angulares de energia (acabamento anime!)
    fillEllipse(ctx, -34, -24, 17 + pad, 14 + pad, -0.35);
    fillEllipse(ctx, 34, -24, 17 + pad, 14 + pad, 0.35);
    // Pescoço forte + cabeça heroica + crista flamejante + faixa astral esvoaçante
    fillBridge(ctx, 0, -42, 10 + pad, 2, -60, 9.5 + pad);
    fillEllipse(ctx, 3, -67, 17.5 + pad, 20 + pad, 0.05);
    // Crista de cabelo flamejante
    ctx.beginPath();
    ctx.moveTo(-14 - pad, -78);
    ctx.quadraticCurveTo(-18 - pad, -104 - pad, 0, -108 - pad);
    ctx.quadraticCurveTo(14 + pad, -98 - pad, 17 + pad, -78);
    ctx.closePath();
    ctx.fill();
    // Pontas da faixa espiritual tremulando atrás da cabeça
    const tailWave = Math.sin(tick * 0.22) * 7;
    ctx.beginPath();
    ctx.moveTo(-12, -74);
    ctx.quadraticCurveTo(-36 - pad, -84 + tailWave, -52 - pad, -72 + tailWave * 1.2);
    ctx.quadraticCurveTo(-34, -64 + tailWave * 0.5, -12, -66);
    ctx.closePath();
    ctx.fill();
  };

  // Braço de guarda traseiro (sempre presente pra silhueta marcial completa!)
  const drawStandGuardArm = (pad) => {
    const shX = -32;
    const shY = -20;
    const elbX = -46;
    const elbY = isKick ? -2 : 4;
    const handX = isHadouken ? 34 + auraReach * 32 : -24;
    const handY = isHadouken ? -24 : -14;
    fillBridge(ctx, shX, shY, 10 + pad, elbX, elbY, 9 + pad);
    fillBridge(ctx, elbX, elbY, 9 + pad, handX, handY, 8.5 + pad);
    fillEllipse(ctx, handX, handY, 12.5 + pad, 11.5 + pad, 0.1);
  };

  // Braço atacante (Socos / Uppercut / Hadouken / Guarda quando em Idle ou Chute!)
  const drawStandFrontArm = (pad) => {
    const shX = 32;
    const shY = -22;
    if (!attacking || isKick) {
      // Guarda marcial firme enquanto em idle ou executando chute!
      const elbX = 44;
      const elbY = -2;
      const handX = isKick ? 26 : 36;
      const handY = isKick ? -28 : -16 + Math.sin(tick * 0.14) * 3;
      fillBridge(ctx, shX, shY, 10 + pad, elbX, elbY, 9 + pad);
      fillBridge(ctx, elbX, elbY, 9 + pad, handX, handY, 8.5 + pad);
      fillEllipse(ctx, handX, handY, 12.5 + pad, 11.5 + pad, -0.15);
      return;
    }
    const fistX = 48 + auraReach * (isHadouken ? 64 : 88);
    const fistY = isUpper ? -76 - auraReach * 38 : pose === 'crouchPunch' ? 14 : -22 + Math.sin(tick * 0.4) * 3;
    const elbX = (shX + fistX) * 0.46;
    const elbY = (shY + fistY) * 0.5 + (isUpper ? 22 : 16);
    const fistR = 17.5 + auraReach * 13;
    fillBridge(ctx, shX, shY, 11 + pad, elbX, elbY, 9.8 + pad);
    fillBridge(ctx, elbX, elbY, 9.8 + pad, fistX - 6, fistY, 9.0 + pad);
    fillEllipse(ctx, fistX, fistY, fistR + pad, fistR * 0.88 + pad, isUpper ? -0.42 : 0.06);
  };

  // Perna espiritual atacante (CHUTES: rasteira, chute médio, chute alto, aéreo e tatsumaki!)
  const drawStandKickLeg = (pad) => {
    if (!attacking || !isKick) return;
    const hipX = 8;
    const hipY = 24;
    const spinOsc = isTatsumaki ? Math.sin(tick * 0.75) * 18 : 0;
    const footX = 46 + auraReach * (isLowKick ? 88 : isHighKick ? 82 : 92) + spinOsc;
    const footY = isLowKick ? 56 : isHighKick ? -22 - auraReach * 22 : 16;
    const kneeX = (hipX + footX) * 0.48;
    const kneeY = (hipY + footY) * 0.46 - (isLowKick ? -8 : 14);
    const footAngle = Math.atan2(footY - kneeY, footX - kneeX);
    // Coxa + canela blindada de aura + pé energético!
    fillBridge(ctx, hipX, hipY, 13.5 + pad, kneeX, kneeY, 11.2 + pad);
    fillBridge(ctx, kneeX, kneeY, 11.0 + pad, footX - 8, footY, 9.5 + pad);
    fillEllipse(ctx, footX + 4, footY, 21 + auraReach * 10 + pad, 12.5 + auraReach * 4 + pad, footAngle);
  };

  // Passada 1 unificada (contorno externo azul-marinho único — ZERO costura entre tronco, braços e perna!)
  ctx.fillStyle = '#071a4d';
  drawStandBody(3.8);
  drawStandGuardArm(3.4);
  drawStandFrontArm(3.6);
  drawStandKickLeg(3.8);

  // Passada 2 unificada (azul elétrico vibrante)
  ctx.fillStyle = '#1554d6';
  drawStandGuardArm(0);
  ctx.fillStyle = '#1d6bff';
  drawStandBody(0);
  ctx.fillStyle = '#2982ff';
  drawStandFrontArm(0);
  drawStandKickLeg(0);

  // Cel-shading duotone detalhado (peitoral, abdômen, ombreiras, crista e rosto esculpido!)
  ctx.fillStyle = '#0d3690';
  fillEllipse(ctx, -22, -12, 12, 26, -0.14);
  fillEllipse(ctx, -8, 14, 13, 20, 0.10);
  // Linhas sutis de peitoral e abdômen em luz ciano
  ctx.fillStyle = '#6ecbff';
  fillEllipse(ctx, 13, -24, 14, 10, -0.10);
  fillEllipse(ctx, -11, -24, 11, 8.5, 0.12);
  fillEllipse(ctx, 35, -26, 9.5, 8.5, 0.30);
  fillEllipse(ctx, -34, -27, 9, 7.5, -0.30);
  fillEllipse(ctx, 8, -5, 9, 5.5, 0);
  fillEllipse(ctx, 7, 7, 8, 5, 0);
  // Brilho na testa/crista
  fillEllipse(ctx, 9, -73, 7.5, 8.5, -0.1);
  fillEllipse(ctx, 0, -96, 6, 9, 0.15);
  // Faixa luminosa na testa do guerreiro
  ctx.fillStyle = '#bfefff';
  drawRoundedRect(ctx, -12, -77, 30, 4.5, 2);
  ctx.fill();
  // Olhos luminosos intensos + sobrancelha heroica
  ctx.fillStyle = '#F6F7F2';
  ctx.beginPath();
  ctx.moveTo(3, -71); ctx.lineTo(12, -68.5); ctx.lineTo(10, -65.5); ctx.lineTo(4, -67); ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(15, -68.5); ctx.lineTo(21, -71); ctx.lineTo(20, -67); ctx.lineTo(15, -65.5); ctx.closePath(); ctx.fill();

  // Brilho ciano + rastro cinético no punhão OU no chutão!
  if (attacking) {
    if (isKick) {
      const spinOsc = isTatsumaki ? Math.sin(tick * 0.75) * 18 : 0;
      const footX = 46 + auraReach * (isLowKick ? 88 : isHighKick ? 82 : 92) + spinOsc;
      const footY = isLowKick ? 56 : isHighKick ? -22 - auraReach * 22 : 16;
      ctx.fillStyle = 'rgba(120, 224, 255, 0.40)';
      fillEllipse(ctx, footX - 18, footY, 38 + auraReach * 18, 16, isHighKick ? -0.35 : isLowKick ? 0.25 : 0);
      ctx.fillStyle = '#b0ebff';
      fillEllipse(ctx, footX + 6, footY - 3, 14, 7, isHighKick ? -0.35 : 0.1);
      if (isTatsumaki) {
        ctx.strokeStyle = 'rgba(130, 232, 255, 0.65)';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.ellipse(24, 16, 68, 20, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
    } else {
      const fistX = 48 + auraReach * (isHadouken ? 64 : 88);
      const fistY = isUpper ? -76 - auraReach * 38 : pose === 'crouchPunch' ? 14 : -22 + Math.sin(tick * 0.4) * 3;
      const fistR = 17.5 + auraReach * 13;
      ctx.fillStyle = 'rgba(120, 218, 255, 0.38)';
      fillEllipse(ctx, fistX - 16, fistY, 32 + auraReach * 16, fistR * 0.78, isUpper ? -0.6 : 0);
      ctx.fillStyle = '#aef0ff';
      fillEllipse(ctx, fistX + fistR * 0.22, fistY - fistR * 0.20, fistR * 0.46, fistR * 0.30, -0.2);
      fillCircle(ctx, fistX + fistR * 0.50, fistY - fistR * 0.12, fistR * 0.18);
      fillCircle(ctx, fistX + fistR * 0.50, fistY + fistR * 0.18, fistR * 0.16);
    }
  }
  ctx.restore();

  // B) BRILHO DE TELEPORTE QUANDO ELE MUDA DE LUGAR NO CENÁRIO!
  if (tpFlash > 0.02) {
    ctx.save();
    ctx.globalAlpha = tpFlash * 0.78;
    ctx.fillStyle = '#4cb8ff';
    fillEllipse(ctx, 0, -56 + hover, 40 * (1.2 - tpFlash * 0.3), 66, 0);
    ctx.fillStyle = '#eef8ff';
    fillEllipse(ctx, 0, -56 + hover, 18, 52, 0);
    ctx.restore();
  }

  // C) CORPO DO NAMASTREZE — ESCALA 0.72× (CABEÇA 13.8px = EXATAMENTE IGUAL À CABEÇA 13.6px DO BIRO!)
  ctx.save();
  ctx.translate(0, -14 + hover);
  ctx.scale(0.72, 0.72);
  if (tpFlash > 0.35) ctx.globalAlpha = 0.45;

  // Aura de lótus no chão abaixo dele
  ctx.fillStyle = 'rgba(42, 134, 255, 0.28)';
  fillEllipse(ctx, 0, 10, 46, 10, 0);

  const drawLotusSilhouette = (pad) => {
    // Pernas cruzadas em lótus (base larga firme)
    fillEllipse(ctx, 0, -9, 41 + pad, 16.5 + pad, 0);
    fillCircle(ctx, -31, -8, 10 + pad);
    fillCircle(ctx, 31, -8, 10 + pad);
    // Tronco + ombros arredondados + manto
    drawRoundedRect(ctx, -23 - pad, -64 - pad, 46 + pad * 2, 54 + pad * 2, 17 + pad);
    ctx.fill();
    // Cotovelos dobrados nas laterais (posição Namastê)
    fillBridge(ctx, -21, -50, 8.5 + pad, -25, -31, 7.5 + pad);
    fillBridge(ctx, 21, -50, 8.5 + pad, 25, -31, 7.5 + pad);
    // Pescoço + Cabeça + Coque Samurai alto
    fillBridge(ctx, 0, -64, 8 + pad, 1, -82, 8 + pad);
    fillCircle(ctx, 1, -83, 19.5 + pad);
    fillCircle(ctx, -1, -106, 9.2 + pad);
  };

  // PASSADA 1: SILHUETA EXTERNA ÚNICA (#1e1222)
  ctx.fillStyle = outline;
  drawLotusSilhouette(3.4);

  // PASSADA 2: BLOCOS DE COR CHAPADA + CEL-SHADING LIMPO (ZERO LINHAS PRETAS INTERNAS!)
  // 1. Pernas cruzadas + bermuda azul-marinho
  ctx.fillStyle = '#20293b';
  fillEllipse(ctx, 0, -10, 38, 14.5, 0);
  ctx.fillStyle = '#151b29';
  fillEllipse(ctx, -12, -8, 22, 10, 0.08);
  // Joelhos e pés descalços cruzados em lótus
  ctx.fillStyle = '#b57b56';
  fillEllipse(ctx, -27, -8, 11, 7.5, -0.18);
  ctx.fillStyle = '#dca47c';
  fillEllipse(ctx, 26, -8, 11.5, 7.5, 0.18);
  fillEllipse(ctx, -15, -4, 9.5, 5.2, 0.12);
  fillEllipse(ctx, 16, -4, 9.5, 5.2, -0.12);

  // 2. Tronco — camiseta amarela vibrante + sombra lateral + gola verde!
  ctx.fillStyle = '#f5d423';
  drawRoundedRect(ctx, -22, -63, 44, 50, 15);
  ctx.fill();
  ctx.fillStyle = '#d1ae11';
  fillEllipse(ctx, -12, -38, 11, 22, 0);
  // Gola verde em V
  ctx.fillStyle = '#168f44';
  ctx.beginPath();
  ctx.moveTo(-9, -63);
  ctx.lineTo(11, -63);
  ctx.lineTo(2, -52);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#dca47c';
  ctx.beginPath();
  ctx.moveTo(-5, -63);
  ctx.lineTo(7, -63);
  ctx.lineTo(2, -56);
  ctx.closePath();
  ctx.fill();

  // Manto/xale vermelho de monge jogado no ombro esquerdo com dobra cel-shaded
  ctx.fillStyle = '#d41b2c';
  ctx.beginPath();
  ctx.moveTo(-22, -60);
  ctx.lineTo(-4, -58);
  ctx.lineTo(18, -16);
  ctx.lineTo(-22, -13);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#99111f';
  fillEllipse(ctx, -14, -36, 7.5, 19, 0.08);
  ctx.fillStyle = '#f7c33c';
  ctx.beginPath();
  ctx.moveTo(-4, -58);
  ctx.lineTo(-1, -58);
  ctx.lineTo(20, -16);
  ctx.lineTo(17, -16);
  ctx.closePath();
  ctx.fill();

  // Colar de contas de madeira (japamala)
  ctx.fillStyle = '#754120';
  for (let i = 0; i < 9; i++) {
    const a = (i / 8) * Math.PI;
    fillCircle(ctx, Math.cos(a) * 11, -55 + Math.sin(a) * 26, 2.6);
  }

  // 3. Braços musculosos dobrados + mãos unidas em NAMASTÊ (sem traço preto separando!)
  ctx.fillStyle = '#b57b56';
  fillBridge(ctx, -20, -49, 7.5, -24, -31, 6.5);
  fillBridge(ctx, -24, -31, 6.2, -3, -36, 5.5);
  ctx.fillStyle = '#dca47c';
  fillBridge(ctx, 20, -49, 7.5, 24, -31, 6.5);
  fillBridge(ctx, 24, -31, 6.2, 5, -36, 5.5);
  // Mangas curtas amarela (dir) / vermelha (esq)
  ctx.fillStyle = '#f5d423';
  fillCircle(ctx, 20, -50, 8.8);
  ctx.fillStyle = '#d41b2c';
  fillCircle(ctx, -20, -50, 8.8);
  // Mãos juntas em oração (com leve sombra separando as palmas)
  ctx.fillStyle = '#b57b56';
  fillEllipse(ctx, 0.5, -39 + breath * 0.4, 6.2, 11.5, -0.06);
  ctx.fillStyle = '#f0bc94';
  fillEllipse(ctx, 2.8, -39 + breath * 0.4, 5.2, 11.2, 0.06);

  // 4. Cabeça + coque samurai + cabelo + barba orgânica + sorriso sereno!
  ctx.fillStyle = '#dca47c';
  fillCircle(ctx, 1, -83, 19.2);
  ctx.fillStyle = '#b57b56';
  fillEllipse(ctx, -9, -81, 8.5, 16.5, -0.06);

  // Cabelo escuro + coque samurai alto + elástico vermelho
  ctx.fillStyle = '#221818';
  fillCircle(ctx, -1, -106, 8.8);
  ctx.fillStyle = '#d41b2c';
  fillEllipse(ctx, -1, -99, 6.8, 2.2, 0);
  ctx.fillStyle = '#221818';
  ctx.beginPath();
  ctx.moveTo(-17.5, -80);
  ctx.quadraticCurveTo(-19, -101, -1, -102);
  ctx.quadraticCurveTo(14, -101, 17, -92);
  ctx.quadraticCurveTo(6, -94, -4, -90);
  ctx.quadraticCurveTo(-10, -86, -11, -78);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#473636';
  fillEllipse(ctx, -3, -108, 4.2, 2.2, -0.2);

  // Barba escura orgânica (deixa bochechas quentes e nariz definidos!)
  ctx.fillStyle = '#221818';
  ctx.beginPath();
  ctx.moveTo(-11, -79);
  ctx.quadraticCurveTo(-11, -63, 4, -62);
  ctx.quadraticCurveTo(18.5, -63, 19.2, -74);
  ctx.quadraticCurveTo(15, -77, 8, -76.5);
  ctx.quadraticCurveTo(2, -74, -6, -75);
  ctx.closePath();
  ctx.fill();

  // Sombra delicada do nariz
  ctx.fillStyle = '#b57b56';
  ctx.beginPath();
  ctx.moveTo(8, -83); ctx.lineTo(11.5, -79); ctx.lineTo(7.5, -78.5); ctx.closePath(); ctx.fill();

  // Olhos calmos fechados em meditação feliz + sobrancelhas serenas
  ctx.strokeStyle = outline;
  ctx.lineWidth = 2.2;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(4.2, -83.5, 3.0, 0.25, Math.PI - 0.25);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(13.2, -83.5, 2.7, 0.25, Math.PI - 0.25);
  ctx.stroke();

  // Sorriso sereno na barba
  ctx.fillStyle = '#f5f7fa';
  ctx.beginPath();
  ctx.moveTo(4.2, -73);
  ctx.quadraticCurveTo(9.5, -68.5, 14.2, -73);
  ctx.closePath();
  ctx.fill();

  // 5. Na Pose de Vitória: bloco 3D "LULYSTÊ!!" acima da cabeça (sem contorno!)
  if (isVictory) {
    const bw = 112;
    const bh = 26;
    const slope = -0.07;
    ctx.save();
    ctx.translate(0, -128);
    drawBpr3DBlock(ctx, -bw * 0.5, -bh * 0.5 - (bw * 0.5) * slope, bw, bh, 4, 4, '#0034D0', '#002EB2', '#002497', slope);
    ctx.transform(1, slope, 0, 1, 0, 0);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `900 18px ${BPR_FONT}`;
    ctx.fillStyle = '#FED501';
    ctx.fillText('LULYSTÊ!!', 0, 1, bw - 12);
    ctx.restore();
  }

  ctx.restore();
  ctx.restore();
}

// =========================================================================
// 2. PYX & KARAMELO — DUPLA CANINA EM 2-PASS SILHOUETTE CEL-SHADED (ESCALA +30%!)
// =========================================================================
function drawCartoonDog(ctx, x, y, opts) {
  const { bodyCol, shadeCol, bellyCol, fierce, collarCol, tagText, lungeX, lungeY, wag, walkPhase = 0, scale = 1 } = opts;
  const outline = '#22121f';
  const stride = Math.sin(walkPhase) * 8.5;
  const isLunging = lungeX > 10;

  ctx.save();
  ctx.translate(x + lungeX, y + lungeY);
  ctx.scale(scale, scale);

  const drawDogSilhouette = (pad) => {
    // Rabinho abanando
    ctx.save();
    ctx.translate(-22, -28);
    ctx.rotate(-0.45 + wag);
    fillEllipse(ctx, -7, -6, 10 + pad, 4.4 + pad, -0.45);
    ctx.restore();

    // 4 Perninhas articuladas com passo animado!
    fillBridge(ctx, -16, -24, 5.5 + pad, -18 - stride, -5, 4.8 + pad);
    fillBridge(ctx, -9, -24, 5.5 + pad, -9 + stride * 0.7, -5, 4.8 + pad);
    fillBridge(ctx, 10, -24, 5.8 + pad, 12 + stride, -5, 5.0 + pad);
    if (isLunging) {
      // Patona gigante esticada dando patada/mordida elástica!
      fillBridge(ctx, 16, -28, 6.2 + pad, 38, -32, 9.5 + pad);
      fillCircle(ctx, 41, -33, 11.5 + pad);
    } else {
      fillBridge(ctx, 16, -24, 5.5 + pad, 18 - stride * 0.7, -5, 4.8 + pad);
    }

    // Corpo atlético rechonchudo
    fillEllipse(ctx, 0, -30, 24.5 + pad, 15.5 + pad, -0.05);
    // Pescoço + Cabeça expressiva + Focinho
    fillBridge(ctx, 9, -36, 11 + pad, 14, -49, 12 + pad);
    fillCircle(ctx, 15, -51, 17.0 + pad);
    fillEllipse(ctx, 27, -46, 10.5 + pad, 7.6 + pad, 0.05);

    // Orelhas integradas à silhueta externa (ZERO stroke interno!)
    if (fierce) {
      fillEllipse(ctx, 1, -48, 6.8 + pad, 13.0 + pad, 0.28);
      fillEllipse(ctx, 21, -63, 5.5 + pad, 8.5 + pad, 0.25);
    } else {
      fillEllipse(ctx, 5, -65, 6.2 + pad, 12.2 + pad, -0.28);
      fillEllipse(ctx, 17, -65, 5.6 + pad, 10.5 + pad, 0.22);
    }
  };

  // PASSADA 1: SILHUETA EXTERNA ÚNICA (#22121f)
  ctx.fillStyle = outline;
  drawDogSilhouette(3.4);

  // PASSADA 2: CORES CHAPADAS + CEL-SHADING LIMPO (ZERO LINHAS PRETAS INTERNAS!)
  // Pernas distantes (sombreadas)
  ctx.fillStyle = shadeCol;
  fillBridge(ctx, -9, -24, 5.4, -9 + stride * 0.7, -5, 4.6);
  if (!isLunging) {
    fillBridge(ctx, 16, -24, 5.4, 18 - stride * 0.7, -5, 4.6);
  }

  // Rabinho
  ctx.save();
  ctx.translate(-22, -28);
  ctx.rotate(-0.45 + wag);
  ctx.fillStyle = bodyCol;
  fillEllipse(ctx, -7, -6, 9.6, 4.2, -0.45);
  ctx.fillStyle = bellyCol;
  fillCircle(ctx, -13, -10, 3.2);
  ctx.restore();

  // Corpo + sombra inferior + barriguinha clara
  ctx.fillStyle = bodyCol;
  fillEllipse(ctx, 0, -30, 24.2, 15.2, -0.05);
  ctx.fillStyle = shadeCol;
  fillEllipse(ctx, -10, -28, 12, 12, 0.12);
  ctx.fillStyle = bellyCol;
  fillEllipse(ctx, 6, -23, 14, 6.8, -0.04);

  // Pernas próximas + patinhas claras
  ctx.fillStyle = bodyCol;
  fillBridge(ctx, -16, -24, 5.4, -18 - stride, -5, 4.6);
  fillBridge(ctx, 10, -24, 5.6, 12 + stride, -5, 4.8);
  ctx.fillStyle = bellyCol;
  fillEllipse(ctx, -17 - stride, -4.5, 5.2, 3.2, 0);
  fillEllipse(ctx, 13 + stride, -4.5, 5.4, 3.2, 0);

  // Coleira (plaquinha PIX é desenhada depois do focinho pra nunca cortar nenhuma letra!)
  if (collarCol) {
    ctx.fillStyle = collarCol;
    fillBridge(ctx, 8, -37, 4.2, 19, -32, 4.0);
  }

  // Cabeça + orelha traseira + orelha frontal cel-shaded
  ctx.fillStyle = shadeCol;
  if (fierce) {
    fillEllipse(ctx, 21, -63, 5.2, 8.2, 0.25);
  } else {
    fillEllipse(ctx, 17, -65, 5.4, 10.2, 0.22);
  }

  ctx.fillStyle = bodyCol;
  fillBridge(ctx, 9, -36, 10.8, 14, -49, 11.8);
  fillCircle(ctx, 15, -51, 16.8);
  // Focinho claro + sombra de volume
  ctx.fillStyle = bellyCol;
  fillEllipse(ctx, 27, -46, 10.2, 7.2, 0.05);
  // Narizinho brilhante
  ctx.fillStyle = outline;
  fillEllipse(ctx, 33.5, -49.5, 4.4, 3.2, 0);
  ctx.fillStyle = '#736578';
  fillEllipse(ctx, 34.5, -50.8, 1.5, 0.9, -0.2);

  // Orelha da frente (sem linha preta interna — separação por tom!)
  ctx.fillStyle = shadeCol;
  if (fierce) {
    fillEllipse(ctx, 1, -48, 6.5, 12.6, 0.28);
  } else {
    fillEllipse(ctx, 5, -65, 6.0, 11.8, -0.28);
    ctx.fillStyle = bellyCol;
    fillEllipse(ctx, 6.5, -64, 2.6, 6.5, -0.28);
  }

  // Olho expressivo + sobrancelha + dentes/sorriso
  ctx.fillStyle = '#f5f7fa';
  fillEllipse(ctx, 19.5, -54.5, 4.2, 4.8, 0);
  ctx.fillStyle = outline;
  fillCircle(ctx, 21.0, -54.5, 2.3);
  ctx.fillStyle = '#f5f7fa';
  fillCircle(ctx, 21.8, -55.8, 0.9);

  if (fierce) {
    // Sobrancelha braba + dentinhos cerrados marcantes do Pyx!
    ctx.fillStyle = shadeCol;
    ctx.beginPath();
    ctx.moveTo(13, -61); ctx.lineTo(25, -57); ctx.lineTo(24, -54.5); ctx.lineTo(13, -58); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#f5f7fa';
    drawRoundedRect(ctx, 19, -44.5, 12.5, 5.8, 2);
    ctx.fill();
    ctx.fillStyle = outline;
    ctx.fillRect(22.5, -44.5, 1.2, 5.8);
    ctx.fillRect(26.5, -44.5, 1.2, 5.8);
  } else {
    // Sorriso heroico aberto com linguinha rosa do Karamelo!
    ctx.fillStyle = '#6e2230';
    ctx.beginPath();
    ctx.moveTo(20, -43.5);
    ctx.quadraticCurveTo(27, -37.5, 32, -43.5);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#ff6b86';
    fillEllipse(ctx, 26.5, -40.5, 3.2, 2.0, 0);
  }

  // Plaquinha PIX sempre legível na coleira!
  if (collarCol && tagText) {
    ctx.fillStyle = outline;
    drawRoundedRect(ctx, 15.5, -35.5, 19, 11.5, 3);
    ctx.fill();
    ctx.fillStyle = '#eef2f7';
    drawRoundedRect(ctx, 17, -34, 16, 8.5, 2);
    ctx.fill();
    ctx.fillStyle = outline;
    ctx.font = '900 7px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(tagText, 25, -27.2);
  }

  // Pata gigante + smear elástico quando dá patada/mordida no combo!
  if (isLunging) {
    ctx.fillStyle = bodyCol;
    fillBridge(ctx, 16, -28, 6.0, 38, -32, 9.2);
    fillCircle(ctx, 41, -33, 11.2);
    ctx.fillStyle = bellyCol;
    fillCircle(ctx, 44, -35, 5.0);
    // Arco de velocidade cel-shaded
    ctx.strokeStyle = fierce ? 'rgba(133, 224, 102, 0.82)' : 'rgba(255, 222, 122, 0.85)';
    ctx.lineWidth = 4.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(36, -33, 19, -1.0, 1.0);
    ctx.stroke();
  }

  ctx.restore();
}

export function drawDefeatedEagle(ctx, x, y, scale = 1, rot = 0, eagleImg = null) {
  const outline = '#1e1120';
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.scale(scale, scale);

  // Gancho pronto para o sprite recortado da Fiona ('./assets/aguia-morta.webp') assim que entrar!
  if (eagleImg && eagleImg._ready) {
    const iw = eagleImg.naturalWidth || 256;
    const ih = eagleImg.naturalHeight || 160;
    const drawW = 104;
    const drawH = drawW * (ih / Math.max(1, iw));
    ctx.drawImage(eagleImg, -drawW * 0.5, -drawH * 0.5 - 6, drawW, drawH);
    ctx.restore();
    return;
  }

  // Fallback HQ em comic cel-shaded (penas recortadas, bico curvo, língua pra fora, garras e olho X!)
  const drawEagleHull = (pad) => {
    // Cauda em leque de penas brancas (esquerda)
    ctx.beginPath();
    ctx.moveTo(-20, -10);
    ctx.lineTo(-48 - pad, -22 - pad);
    ctx.lineTo(-52 - pad, -10);
    ctx.lineTo(-46 - pad, 2 + pad);
    ctx.lineTo(-20, -2);
    ctx.closePath();
    ctx.fill();

    // Asa superior caída com recortes de penas
    ctx.beginPath();
    ctx.moveTo(-18, -14);
    ctx.quadraticCurveTo(-34 - pad, -36 - pad, -10, -34 - pad);
    ctx.quadraticCurveTo(6, -36 - pad, 16, -22);
    ctx.lineTo(10, -10);
    ctx.closePath();
    ctx.fill();

    // Asa dianteira molenga
    ctx.beginPath();
    ctx.moveTo(-16, -4);
    ctx.quadraticCurveTo(-26 - pad, 16 + pad, -4, 14 + pad);
    ctx.quadraticCurveTo(10, 14 + pad, 18, 0);
    ctx.closePath();
    ctx.fill();

    // Corpo oval plumado + pescoço + cabeça branca
    fillEllipse(ctx, -2, -8, 25 + pad, 13.5 + pad, -0.05);
    fillEllipse(ctx, 24, -14, 13.5 + pad, 11.5 + pad, 0.12);

    // Bico adunco grande
    ctx.beginPath();
    ctx.moveTo(33, -19 - pad * 0.5);
    ctx.quadraticCurveTo(50 + pad, -19 - pad * 0.4, 48 + pad, -7 + pad * 0.5);
    ctx.quadraticCurveTo(42, -9, 34, -8 + pad * 0.5);
    ctx.closePath();
    ctx.fill();

    // Garras amarelas caídas
    fillEllipse(ctx, 6, 8, 9 + pad * 0.6, 5.5 + pad * 0.6, 0.25);
  };

  // Passada 1: silhueta única espessa de quadrinho
  ctx.fillStyle = outline;
  drawEagleHull(3.0);

  // Cauda branca com pontas de pena sombreadas
  ctx.fillStyle = '#e8edf5';
  ctx.beginPath();
  ctx.moveTo(-20, -9);
  ctx.lineTo(-46, -20);
  ctx.lineTo(-49, -10);
  ctx.lineTo(-44, 0);
  ctx.lineTo(-20, -3);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#c4cfde';
  ctx.fillRect(-44, -12, 22, 3);

  // Asa traseira marrom escuro + corpo plumado
  ctx.fillStyle = '#4e301a';
  ctx.beginPath();
  ctx.moveTo(-18, -14);
  ctx.quadraticCurveTo(-32, -33, -10, -31);
  ctx.quadraticCurveTo(4, -33, 14, -20);
  ctx.lineTo(8, -10);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#6e4526';
  fillEllipse(ctx, -2, -8, 24, 12.5, -0.05);
  // Highlight marrom quente nas costas
  ctx.fillStyle = '#8f5d38';
  fillEllipse(ctx, -4, -14, 16, 5.5, -0.08);

  // Asa dianteira caída com 3 penas bem desenhadas
  ctx.fillStyle = '#5c381f';
  ctx.beginPath();
  ctx.moveTo(-14, -4);
  ctx.quadraticCurveTo(-23, 13, -3, 11.5);
  ctx.quadraticCurveTo(9, 11, 16, -1);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#7e502d';
  fillEllipse(ctx, -5, 2, 11, 4.5, 0.15);

  // Garras amarelas flácidas
  ctx.fillStyle = '#f2b824';
  fillEllipse(ctx, 6, 8, 8.2, 4.6, 0.25);

  // Pescoço recortado em penas + cabeça branca
  ctx.fillStyle = '#f4f7fc';
  fillEllipse(ctx, 24, -14, 12.8, 10.8, 0.12);
  ctx.beginPath();
  ctx.moveTo(12, -20); ctx.lineTo(18, -13); ctx.lineTo(11, -7); ctx.lineTo(17, -4); ctx.lineTo(24, -14);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#d3dce8';
  fillEllipse(ctx, 21, -7, 9.5, 4.2, 0.12);

  // Bico adunco dourado + linguinha rosa de nocaute!
  ctx.fillStyle = '#f5be28';
  ctx.beginPath();
  ctx.moveTo(33, -18.5);
  ctx.quadraticCurveTo(48, -18.5, 46.5, -7.5);
  ctx.quadraticCurveTo(41, -10.5, 34, -10.5);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#ffdf78';
  fillEllipse(ctx, 39, -16, 4.8, 1.8, 0.12);
  // Língua cartunesca pra fora
  ctx.fillStyle = '#e84a70';
  fillEllipse(ctx, 39, -8.2, 4.6, 2.6, 0.35);

  // Olho X bem expressivo estilo quadrinho + sobrancelha caída
  ctx.strokeStyle = outline;
  ctx.lineWidth = 2.4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(22.5, -18.5); ctx.lineTo(28.5, -12.5);
  ctx.moveTo(28.5, -18.5); ctx.lineTo(22.5, -12.5);
  ctx.stroke();

  // Estrelinha de tontura em cima da cabeça
  ctx.fillStyle = '#ffe052';
  drawStar5(ctx, 26, -29, 4.5, 2.0);
  ctx.fill();

  ctx.restore();
}

export function drawPyxKarameloDuo(ctx, fighter, tick) {
  // Pulo/Roll em bolinha giratória dupla (verde & caramelo)!
  if (fighter.state === 'JUMP' || fighter.state === 'ROLL') {
    const r = 34;
    const ballY = fighter.state === 'ROLL' ? -38 : -64;
    ctx.save();
    ctx.translate(0, ballY);
    ctx.rotate(tick * 0.48);
    ctx.fillStyle = '#22121f';
    fillCircle(ctx, 0, 0, r + 4);
    ctx.fillStyle = '#de9436';
    fillCircle(ctx, 0, 0, r);
    ctx.fillStyle = '#558c44';
    ctx.beginPath();
    ctx.arc(0, 0, r, -Math.PI * 0.8, Math.PI * 0.2);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#f7c33c';
    fillEllipse(ctx, 0, 0, r * 0.9, 6.5, 0.45);
    ctx.restore();
    return;
  }

  const ext = Math.max(0, getMoveExt(fighter));
  const isVictory = fighter.state === 'VICTORY';
  const isMoving = fighter.state === 'WALK' || fighter.state === 'DASH';
  const walkPhase = isMoving ? tick * 0.44 : 0;
  const walkBob = isMoving ? Math.abs(Math.sin(walkPhase)) * 7 : Math.sin(tick * 0.14) * 2.2;
  const activeDog = fighter.duoTurn % 2; // 0 = Pyx ataca | 1 = Karamelo ataca!

  if (isVictory) {
    // Pose de Vitória: os dois cachorros triunfantes EM CIMA DA ÁGUIA MORTA!
    drawDefeatedEagle(ctx, 4, -2, 1.55, 0);
    drawCartoonDog(ctx, -26, -28, {
      bodyCol: '#558c44', shadeCol: '#38612b', bellyCol: '#85ba72',
      fierce: true, collarCol: '#f7c33c', tagText: 'PIX',
      lungeX: 0, lungeY: -Math.abs(Math.sin(tick * 0.22)) * 5, wag: Math.sin(tick * 0.35) * 0.4, scale: 1.15
    });
    drawCartoonDog(ctx, 28, -28, {
      bodyCol: '#de9436', shadeCol: '#ad6b1a', bellyCol: '#fae0ae',
      fierce: false, collarCol: null, tagText: null,
      lungeX: 0, lungeY: -Math.abs(Math.cos(tick * 0.22)) * 5, wag: Math.sin(tick * 0.40) * 0.45, scale: 1.26
    });
    return;
  }

  // Karamelo (atrás quando Pyx ataca; avança dando patada/mordida quando activeDog === 1!)
  const karaLungeX = activeDog === 1 ? ext * 68 : 0;
  const karaLungeY = activeDog === 1 ? -ext * 18 : 0;
  drawCartoonDog(ctx, -24, -walkBob, {
    bodyCol: '#de9436', shadeCol: '#ad6b1a', bellyCol: '#fae0ae',
    fierce: false, collarCol: null, tagText: null,
    lungeX: karaLungeX, lungeY: karaLungeY, wag: Math.sin(tick * 0.30) * 0.32, walkPhase, scale: 1.32
  });

  // Pyx (doguinho verde bravo com plaquinha PIX — avança no combo quando activeDog === 0!)
  const pyxLungeX = activeDog === 0 ? ext * 72 : 0;
  const pyxLungeY = activeDog === 0 ? -ext * 16 : 0;
  drawCartoonDog(ctx, 26, -walkBob * 0.8, {
    bodyCol: '#558c44', shadeCol: '#38612b', bellyCol: '#85ba72',
    fierce: true, collarCol: '#f7c33c', tagText: 'PIX',
    lungeX: pyxLungeX, lungeY: pyxLungeY, wag: Math.cos(tick * 0.38) * 0.35, walkPhase: walkPhase + 1.4, scale: 1.16
  });
}

// =========================================================================
// 5. PROJÉTEIS EXCLUSIVOS DO ELENCO (FOLHA 4x4 OFICIAL FIONA + FALLBACK VETOR)
// =========================================================================
let _projSheetImg = null;
function getProjectilesSheet() {
  if (_projSheetImg) return _projSheetImg;
  if (typeof Image === 'undefined') return null;
  _projSheetImg = new Image();
  _projSheetImg._ready = false;
  _projSheetImg.onload = () => { _projSheetImg._ready = true; };
  _projSheetImg.src = './assets/sprites/projectiles-sheet.webp';
  return _projSheetImg;
}

export function drawProjectileSpriteCell(ctx, cellIndex, x, y, drawW, drawH, rot = 0, flipX = 1) {
  const img = getProjectilesSheet();
  if (!img || !img._ready || !img.naturalWidth) return false;
  const col = cellIndex % 4;
  const row = Math.floor(cellIndex / 4);
  const cw = img.naturalWidth / 4;
  const ch = img.naturalHeight / 4;
  ctx.save();
  ctx.translate(x, y);
  if (flipX !== 1) ctx.scale(flipX, 1);
  if (rot !== 0) ctx.rotate(rot);
  ctx.drawImage(img, col * cw, row * ch, cw, ch, -drawW * 0.5, -drawH * 0.5, drawW, drawH);
  ctx.restore();
  return true;
}

let _explodeFxImg = null;
function getExplodeFxSheet() {
  if (_explodeFxImg) return _explodeFxImg;
  if (typeof Image === 'undefined') return null;
  _explodeFxImg = new Image();
  _explodeFxImg._ready = false;
  _explodeFxImg.onload = () => { _explodeFxImg._ready = true; };
  _explodeFxImg.src = './assets/explode/fx-explosao.webp';
  return _explodeFxImg;
}

let _explodeImpactImg = null;
function getExplodeImpactSheet() {
  if (_explodeImpactImg) return _explodeImpactImg;
  if (typeof Image === 'undefined') return null;
  _explodeImpactImg = new Image();
  _explodeImpactImg._ready = false;
  _explodeImpactImg.onload = () => { _explodeImpactImg._ready = true; };
  _explodeImpactImg.src = './assets/explode/fx-impacto.webp';
  return _explodeImpactImg;
}

function drawSheetCell(ctx, img, idx, x, y, w, h, rot = 0, flipX = 1) {
  if (!img || !img._ready || !img.naturalWidth) return false;
  const cw = img.naturalWidth / 4;
  const ch = img.naturalHeight / 4;
  const col = idx % 4;
  const row = (idx / 4) | 0;
  ctx.save();
  ctx.translate(x, y);
  if (flipX !== 1) ctx.scale(flipX, 1);
  if (rot !== 0) ctx.rotate(rot);
  ctx.drawImage(img, col * cw, row * ch, cw, ch, -w * 0.5, -h * 0.5, w, h);
  ctx.restore();
  return true;
}

let _mallipeFxSheetImg = null;
function getMallipeFxSheet() {
  if (_mallipeFxSheetImg) return _mallipeFxSheetImg;
  if (typeof Image === 'undefined') return null;
  _mallipeFxSheetImg = new Image();
  _mallipeFxSheetImg._ready = false;
  _mallipeFxSheetImg.onload = () => { _mallipeFxSheetImg._ready = true; };
  _mallipeFxSheetImg.src = './assets/sprites/mallipe-fx-sheet.webp';
  return _mallipeFxSheetImg;
}

export function drawMallipeFxCell(ctx, cellIndex, x, y, drawW, drawH, rot = 0, flipX = 1) {
  const img = getMallipeFxSheet();
  if (!img || !img._ready || !img.naturalWidth) return false;
  const col = cellIndex % 4;
  const row = Math.floor(cellIndex / 4);
  const cw = img.naturalWidth / 4;
  const ch = img.naturalHeight / 2;
  ctx.save();
  ctx.translate(x, y);
  if (flipX !== 1) ctx.scale(flipX, 1);
  if (rot !== 0) ctx.rotate(rot);
  ctx.drawImage(img, col * cw, row * ch, cw, ch, -drawW * 0.5, -drawH * 0.5, drawW, drawH);
  ctx.restore();
  return true;
}

let _namastrezeFxImg = null;
function getNamastrezeFxSheet() {
  if (_namastrezeFxImg) return _namastrezeFxImg;
  if (typeof Image === 'undefined') return null;
  _namastrezeFxImg = new Image();
  _namastrezeFxImg._ready = false;
  _namastrezeFxImg.onload = () => { _namastrezeFxImg._ready = true; };
  _namastrezeFxImg.src = './assets/sprites/namastreze-fx-sheet.webp';
  return _namastrezeFxImg;
}

let _fatimaMarchImg = null;
function getFatimaMarchSheet() {
  if (_fatimaMarchImg) return _fatimaMarchImg;
  if (typeof Image === 'undefined') return null;
  _fatimaMarchImg = new Image();
  _fatimaMarchImg._ready = false;
  _fatimaMarchImg.onload = () => { _fatimaMarchImg._ready = true; };
  _fatimaMarchImg.src = './assets/sprites/fatima-march-sheet.webp';
  return _fatimaMarchImg;
}

let _singularidadeVfxImg = null;
function getSingularidadeVfxSheet() {
  if (_singularidadeVfxImg) return _singularidadeVfxImg;
  if (typeof Image === 'undefined') return null;
  _singularidadeVfxImg = new Image();
  _singularidadeVfxImg._ready = false;
  _singularidadeVfxImg.onload = () => { _singularidadeVfxImg._ready = true; };
  _singularidadeVfxImg.src = './assets/vfx/singularidade-vfx-4x4.webp?v=0.58.16';
  return _singularidadeVfxImg;
}

let _singularidadeSuperFxImg = null;
function getSingularidadeSuperFxSheet() {
  if (_singularidadeSuperFxImg) return _singularidadeSuperFxImg;
  if (typeof Image === 'undefined') return null;
  _singularidadeSuperFxImg = new Image();
  _singularidadeSuperFxImg._ready = false;
  _singularidadeSuperFxImg.onload = () => { _singularidadeSuperFxImg._ready = true; };
  _singularidadeSuperFxImg.src = './assets/vfx/singularidade-super-fx-4x4.webp?v=0.58.16';
  return _singularidadeSuperFxImg;
}

export function drawSpecialProjectile(ctx, proj, tick) {
  const sheet = getProjectilesSheet();
  const hasArt = Boolean(sheet && sheet._ready && sheet.naturalWidth > 0);

  if (hasArt) {
    const f = proj.facing || 1;
    if (proj.kind === 'burkaCloak') {
      const cell = Math.floor(tick / 4) % 3; // Células 0, 1, 2: véu/burca azul-celeste viva voando em espiral!
      const bob = Math.sin(tick * 0.45) * 4;
      const tilt = Math.sin(tick * 0.35) * 0.08;
      drawProjectileSpriteCell(ctx, cell, proj.x, proj.y + bob, 118, 118, tilt, f);
      return true;
    }
    if (proj.kind === 'panamaHat') {
      const cell = 4 + (Math.floor(tick / 4) % 2); // Células 4, 5: Chapéu Panamá girando!
      const tilt = Math.sin(tick * 0.55) * 0.14;
      drawProjectileSpriteCell(ctx, cell, proj.x, proj.y, 92, 92, tilt, f);
      return true;
    }
    if (proj.kind === 'janeralBubble') {
      const bob = Math.sin(tick * 0.45) * 3;
      const tilt = Math.sin(tick * 0.35) * 0.12;
      drawProjectileSpriteCell(ctx, 7, proj.x, proj.y + bob, 102, 102, tilt, f); // Célula 7: cluster redes sociais HQ!
      return true;
    }
    if (proj.kind === 'incense' || proj.kind === 'ateTeuPai') {
      const cell = 8 + (Math.floor(tick / 5) % 2); // Células 8, 9: 3 incensos acesos com fumaça mística!
      const bob = Math.sin(tick * 0.5) * 2.5;
      drawProjectileSpriteCell(ctx, cell, proj.x, proj.y + bob, 108, 108, 0, f);
      return true;
    }
    if (proj.kind === 'deadEagle') {
      const cell = 10 + (Math.floor(tick / 5) % 2); // Células 10, 11: Águia Morta cômica girando!
      const bob = Math.sin(tick * 0.45) * 4;
      drawProjectileSpriteCell(ctx, cell, proj.x, proj.y + bob, 112, 112, 0, f);
      return true;
    }
    if (proj.kind === 'discoBall') {
      // Mallipe SP: sorteia Livros voando (Loiro: células 0,1) e Rosas vermelhas (Moreno: células 2,3)!
      const mfx = getMallipeFxSheet();
      if (mfx && mfx._ready && mfx.naturalWidth > 0) {
        const isRose = proj.mallipeKind === 1;
        const baseCell = isRose ? 2 : 0;
        const cell = baseCell + (Math.floor(tick / 5) % 2);
        const bob = Math.sin(tick * 0.45) * 4;
        const tilt = Math.sin(tick * 0.35) * 0.16 * f;
        drawMallipeFxCell(ctx, cell, proj.x, proj.y + bob, 98, 98, tilt, f);
        return true;
      }
      const cell = 12 + (Math.floor(tick / 5) % 2); // Fallback: Globo Espelhado anos 80
      const spin = (tick * 0.08) % (Math.PI * 2);
      drawProjectileSpriteCell(ctx, cell, proj.x, proj.y, 88, 88, spin, 1);
      return true;
    }
    if (!proj.kind || proj.kind === 'hadouken' || proj.kind === 'fireball') {
      const bob = Math.sin(tick * 0.65) * 2.5;
      drawProjectileSpriteCell(ctx, 14, proj.x, proj.y + bob, 124, 124, 0, f); // Célula 14: Hadouken Estrela de Fogo!
      return true;
    }
  }

  const outline = '#22121f';
  ctx.save();
  ctx.translate(proj.x, proj.y);

  if (proj.kind === 'janeralBubble') {
    // Janeral SP: arremessa aleatoriamente Coração, Like, Balãozinho de fala, Compartilhar ou Salvar!
    const sk = proj.socialKind !== undefined ? proj.socialKind : 2;
    const bob = Math.sin(tick * 0.45) * 2.5;
    const tilt = Math.sin(tick * 0.35) * 0.14 * proj.facing;
    ctx.translate(0, bob);
    ctx.rotate(tilt);
    ctx.scale(1.18, 1.18);
    drawSocialAvalancheItem(ctx, sk, proj.socialSeed || 0, outline, proj.label);
    ctx.restore();
    return true;
  }

  if (proj.kind === 'incense' || proj.kind === 'ateTeuPai') {
    // Namastreze SP: feixe de 3 varetas de INCENSO ACESAS com brasa pulsante + fumaça aromática!
    ctx.scale(proj.facing, 1);
    const pulse = Math.sin(tick * 0.65) * 2.8;

    // Trilha de fumaça perfumada ondulante atrás das brasas
    for (let s = 0; s < 4; s++) {
      const sx = -10 - s * 13;
      const sy = Math.sin(tick * 0.35 + s * 1.4) * (5 + s * 2.2) - s * 1.8;
      const sr = 5.5 + s * 2.8;
      ctx.fillStyle = s % 2 === 0 ? 'rgba(235, 224, 255, 0.50)' : 'rgba(165, 225, 255, 0.38)';
      fillCircle(ctx, sx, sy, sr);
    }

    // 3 varetas de incenso em leque fechado (bambu + carvão aromático + ponta em brasa!)
    const sticks = [
      { dy: -7, ang: -0.10 },
      { dy: 0,  ang: 0.0 },
      { dy: 7,  ang: 0.10 }
    ];
    for (let i = 0; i < sticks.length; i++) {
      const st = sticks[i];
      ctx.save();
      ctx.translate(0, st.dy);
      ctx.rotate(st.ang);
      // Contorno da vareta
      ctx.fillStyle = outline;
      drawRoundedRect(ctx, -30, -3.6, 56, 7.2, 3);
      ctx.fill();
      // Haste de bambu (trás)
      ctx.fillStyle = '#e0a95c';
      drawRoundedRect(ctx, -28, -2.0, 20, 4.0, 2);
      ctx.fill();
      // Massa aromática marrom-escuro (frente)
      ctx.fillStyle = '#4a2b20';
      drawRoundedRect(ctx, -10, -2.2, 34, 4.4, 2);
      ctx.fill();
      // Halo de brasa quente na ponta
      ctx.fillStyle = 'rgba(255, 92, 24, 0.55)';
      fillCircle(ctx, 25, 0, 8.5 + pulse * 0.5);
      // Brasa vermelha-laranja + núcleo branco-amarelo incandescente
      ctx.fillStyle = '#ff4b18';
      fillCircle(ctx, 24.5, 0, 4.4 + pulse * 0.25);
      ctx.fillStyle = '#fff399';
      fillCircle(ctx, 25.5, 0, 2.2);
      ctx.restore();
    }

    // Faíscas voando da brasa
    ctx.fillStyle = '#ffbf36';
    fillCircle(ctx, 20 + Math.sin(tick * 0.9) * 5, -13, 2.2);
    fillCircle(ctx, 14 + Math.cos(tick * 0.8) * 6, 13, 2.0);
    ctx.restore();
    return true;
  }

  if (proj.kind === 'deadEagle') {
    ctx.scale(proj.facing, 1);
    drawDefeatedEagle(ctx, 0, 6, 0.95, tick * 0.32);
    ctx.restore();
    return true;
  }

  if (proj.kind === 'discoBall') {
    const r = proj.radius || 22;
    ctx.fillStyle = 'rgba(255, 76, 198, 0.30)';
    fillCircle(ctx, 0, 0, r * 1.45);
    ctx.fillStyle = outline;
    fillCircle(ctx, 0, 0, r + 3);
    ctx.fillStyle = '#d4e4f7';
    fillCircle(ctx, 0, 0, r);
    // Facetas espelhadas girando
    ctx.fillStyle = tick % 6 < 3 ? '#ff4cc6' : '#3ee6ff';
    ctx.fillRect(-r * 0.55, -r * 0.45, 7, 7);
    ctx.fillRect(r * 0.15, r * 0.05, 7, 7);
    ctx.fillStyle = '#fff9d6';
    ctx.fillRect(r * 0.05, -r * 0.55, 6, 6);
    ctx.restore();
    return true;
  }

  if (proj.kind === 'burkaCloak') {
    ctx.scale(proj.facing, 1);
    const wave = Math.sin(tick * 0.55) * 8;
    ctx.fillStyle = outline;
    ctx.beginPath();
    ctx.moveTo(26, -18);
    ctx.quadraticCurveTo(-8, -28 + wave, -36, -12 - wave);
    ctx.lineTo(-26, 20 + wave * 0.5);
    ctx.quadraticCurveTo(4, 24, 26, 14);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#4784e0';
    ctx.beginPath();
    ctx.moveTo(22, -14);
    ctx.quadraticCurveTo(-6, -22 + wave, -30, -9 - wave);
    ctx.lineTo(-22, 16 + wave * 0.5);
    ctx.quadraticCurveTo(4, 19, 22, 10);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#7bb2ff';
    fillEllipse(ctx, 4, -4, 12, 5, -0.2);
    ctx.restore();
    return true;
  }

  ctx.restore();
  return false;
}

// =========================================================================
// 6. BURCA DA FATIMA SUFOCANDO O BIRO (CAPA ORGÂNICA ESTILO DOUTOR ESTRANHO!)
// =========================================================================
export function drawBurkaTrapOnBiro(ctx, dummy, trap, tick) {
  if (!trap || !trap.active) return;
  const squeeze = Math.sin(tick * 0.85) * 4.5;
  const flutter = Math.sin(tick * 0.55) * 9;
  const shakeX = Math.sin(tick * 1.6) * 2.8;

  // Arte oficial Fiona da Burca enrolada sufocando o Biro (Célula 3 da projectiles-sheet.webp!)
  const sheet = getProjectilesSheet();
  if (sheet && sheet._ready && sheet.naturalWidth > 0) {
    const pulseW = 114 - squeeze * 1.4;
    const pulseH = 128 + squeeze * 1.2;
    const tilt = Math.sin(tick * 0.7) * 0.06;
    drawProjectileSpriteCell(ctx, 3, dummy.x + shakeX, dummy.y - 84, pulseW, pulseH, tilt, 1);
    return;
  }

  const outline = '#1d1424';

  const drawCloakWrap = (pad) => {
    // Manto orgânico envolvendo cabeça, ombros e tronco do Biro + duas pontas de pano esvoaçando!
    ctx.beginPath();
    ctx.moveTo(-24 - pad, -68 - pad);
    ctx.quadraticCurveTo(0, -84 - pad, 24 + pad, -66 - pad);
    ctx.quadraticCurveTo(38 - squeeze * 0.4 + pad, -22, 34 + pad, 24);
    ctx.quadraticCurveTo(22 + pad, 62 + pad, 6, 72 + pad);
    ctx.quadraticCurveTo(-24 - pad, 66 + pad, -34 - pad, 22);
    ctx.quadraticCurveTo(-38 + squeeze * 0.4 - pad, -24, -24 - pad, -68 - pad);
    ctx.closePath();
    ctx.fill();

    // Pontas dramáticas da capa estalando no ar enquanto aperta!
    ctx.beginPath();
    ctx.moveTo(-26, -34);
    ctx.quadraticCurveTo(-56, -42 + flutter, -64, -18 + flutter * 0.6);
    ctx.quadraticCurveTo(-48, -10 + flutter * 0.3, -24, -12);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(26, -14);
    ctx.quadraticCurveTo(54, -22 - flutter, 62, 4 - flutter * 0.5);
    ctx.quadraticCurveTo(44, 12 - flutter * 0.2, 24, 10);
    ctx.closePath();
    ctx.fill();
  };

  ctx.save();
  ctx.translate(dummy.x + shakeX, dummy.y - 78);

  // Passada 1: Silhueta externa única
  ctx.fillStyle = outline;
  drawCloakWrap(3.6);

  // Passada 2: Tecido azul-celeste cel-shaded com dobras diagonais apertando!
  ctx.fillStyle = '#4784e0';
  drawCloakWrap(0);

  // Sombras orgânicas de pressão (zero faixas pretas rígidas!)
  ctx.fillStyle = '#2a58a8';
  fillEllipse(ctx, -18, 2, 14, 54, -0.06);
  // Dobras diagonais apertando o torso estilo capa viva
  ctx.beginPath();
  ctx.moveTo(-32, -26);
  ctx.quadraticCurveTo(0, -14 + squeeze * 0.4, 32, -22);
  ctx.lineTo(31, -10);
  ctx.quadraticCurveTo(0, -2 + squeeze * 0.4, -31, -14);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(-31, 12);
  ctx.quadraticCurveTo(0, 24 - squeeze * 0.4, 31, 16);
  ctx.lineTo(29, 28);
  ctx.quadraticCurveTo(0, 36 - squeeze * 0.4, -29, 24);
  ctx.closePath();
  ctx.fill();

  // Brilhos cel-shaded no topo e nas dobras esticadas
  ctx.fillStyle = '#82bbff';
  fillEllipse(ctx, 4, -68, 12, 4.5, -0.08);
  fillEllipse(ctx, 10, -28, 16, 4.0, 0.14);
  fillEllipse(ctx, 8, 8, 15, 3.8, 0.12);

  // Gotinhas de sufoco/tensão pulando ao redor
  ctx.fillStyle = '#eef8ff';
  fillEllipse(ctx, -38, -56 - Math.abs(squeeze) * 2, 4.2, 2.2, -0.5);
  fillEllipse(ctx, 40, -52 - Math.abs(squeeze) * 2, 4.2, 2.2, 0.5);

  ctx.restore();
}

// =========================================================================
// 6B. BIRO PEGANDO FOGO (CHAMAS CEL-SHADED DO INCENSO DO NAMASTREZE!)
// =========================================================================
export function drawBiroBurningFx(ctx, dummy, burnTimer, tick) {
  if (!dummy || burnTimer <= 0) return;
  const fade = Math.min(1, burnTimer / 18);
  const baseY = dummy.y - (dummy.state === 'KNOCKDOWN' ? 18 : 16);
  const nfx = getNamastrezeFxSheet();
  const fxImg = getExplodeFxSheet();

  ctx.save();
  ctx.translate(dummy.x, baseY);
  ctx.globalAlpha = fade * 0.92;

  // Brilho quente atrás do Biro
  ctx.fillStyle = 'rgba(255, 110, 20, 0.24)';
  fillEllipse(ctx, 0, -56, 48, 66, 0);

  if (nfx && nfx._ready && nfx.naturalWidth > 0) {
    // Ciclo contínuo de 8 frames das chamas em U (linhas 1-2: células 0..7) envolvendo o Biro!
    const f1 = Math.floor(tick / 4) % 8;
    const f2 = (f1 + 4) % 8;
    const wobble = Math.sin(tick * 0.36) * 3;
    ctx.globalAlpha = fade * 0.42;
    drawSheetCell(ctx, nfx, f2, -wobble, -78, 136, 148, 0, -1);
    ctx.globalAlpha = fade * 0.94;
    drawSheetCell(ctx, nfx, f1, wobble * 0.5, -76, 152, 164, 0, 1);
    for (let k = 0; k < 3; k++) {
      const prog = ((tick * 0.045 + k * 0.33) % 1);
      const sx = Math.sin(tick * 0.18 + k * 2.1) * 18;
      const sy = -126 - prog * 44;
      ctx.fillStyle = `rgba(42, 34, 40, ${fade * (1 - prog) * 0.38})`;
      fillCircle(ctx, sx, sy, 5 + prog * 7);
      ctx.fillStyle = '#ffd24d';
      fillCircle(ctx, -sx * 0.8, sy + 12, 2.2 * (1 - prog * 0.5));
    }
    ctx.restore();
    return;
  }

  if (fxImg && fxImg._ready && fxImg.naturalWidth > 0) {
    // Camadas pintadas da folha fx-explosao.webp (chamas 2..7 + fumaça/brasas 14..15)
    const c1 = [2, 3, 4, 5, 6, 7][((tick / 4) | 0) % 6];
    const c2 = [4, 5, 6, 7, 2, 3][(((tick + 9) / 4) | 0) % 6];
    const wobble = Math.sin(tick * 0.4) * 4;
    drawSheetCell(ctx, fxImg, c1, wobble * 0.4, -46, 118, 148, 0, 1);
    ctx.globalAlpha = fade * 0.72;
    drawSheetCell(ctx, fxImg, c2, -wobble * 0.5, -74, 96, 132, 0, -1);
    const smokeCell = ((tick / 6) | 0) % 2 === 0 ? 14 : 15;
    const smokeProg = ((tick * 0.04) % 1);
    ctx.globalAlpha = fade * (1 - smokeProg) * 0.65;
    drawSheetCell(ctx, fxImg, smokeCell, Math.sin(tick * 0.2) * 10, -112 - smokeProg * 48, 72, 72, 0, 1);
    ctx.restore();
    return;
  }

  const outline = '#380b0b';

  // 5 línguas de fogo cel-shaded subindo pelo terno e cabeça do Biro!
  const tongues = [
    { x: -24, y: -20, h: 48, w: 14, ph: 0.0 },
    { x: 24,  y: -22, h: 46, w: 14, ph: 1.7 },
    { x: -12, y: -56, h: 52, w: 15, ph: 3.1 },
    { x: 14,  y: -58, h: 50, w: 15, ph: 4.4 },
    { x: 0,   y: -96, h: 42, w: 14, ph: 2.3 }
  ];

  for (let i = 0; i < tongues.length; i++) {
    const f = tongues[i];
    const sway = Math.sin(tick * 0.42 + f.ph) * 6.5;
    const stretch = 0.86 + Math.sin(tick * 0.55 + f.ph * 1.3) * 0.18;
    const h = f.h * stretch;
    const w = f.w;

    const drawFlameDrop = (sx, sy, fw, fh, sw) => {
      ctx.beginPath();
      ctx.moveTo(sx, sy + fw * 0.6);
      ctx.bezierCurveTo(sx - fw, sy + fw * 0.2, sx - fw * 0.9, sy - fh * 0.45, sx + sw, sy - fh);
      ctx.bezierCurveTo(sx + fw * 0.9, sy - fh * 0.45, sx + fw, sy + fw * 0.2, sx, sy + fw * 0.6);
      ctx.closePath();
      ctx.fill();
    };

    // Contorno vermelho escuro
    ctx.fillStyle = outline;
    drawFlameDrop(f.x, f.y, w + 2.6, h + 3.2, sway);
    // Chama externa vermelha-laranja
    ctx.fillStyle = '#e83414';
    drawFlameDrop(f.x, f.y, w, h, sway);
    // Chama média laranja brilhante
    ctx.fillStyle = '#ff8c1a';
    drawFlameDrop(f.x, f.y - 2, w * 0.68, h * 0.72, sway * 0.8);
    // Núcleo amarelo incandescente
    ctx.fillStyle = '#fff27a';
    drawFlameDrop(f.x, f.y - 4, w * 0.36, h * 0.42, sway * 0.5);
  }

  // Fumaça escura + brasas subindo acima da cabeça!
  for (let k = 0; k < 4; k++) {
    const prog = ((tick * 0.045 + k * 0.25) % 1);
    const sx = Math.sin(tick * 0.18 + k * 2.1) * 18;
    const sy = -112 - prog * 54;
    ctx.fillStyle = `rgba(42, 34, 40, ${(1 - prog) * 0.45})`;
    fillCircle(ctx, sx, sy, 6 + prog * 8);
    ctx.fillStyle = '#ffd24d';
    fillCircle(ctx, -sx * 0.8, sy + 14, 2.4 * (1 - prog * 0.5));
  }

  ctx.restore();
}

// =========================================================================
// 7. CINEMÁTICAS DOS ESPECIAIS DOS 5 NOVOS LUTADORES (BACKDROP + ARENA + OVERLAY!)
// =========================================================================
export function drawHeartShape(ctx, cx, cy, size) {
  ctx.beginPath();
  ctx.moveTo(cx, cy + size * 0.72);
  ctx.bezierCurveTo(cx - size * 1.15, cy + size * 0.05, cx - size * 0.95, cy - size * 0.85, cx, cy - size * 0.25);
  ctx.bezierCurveTo(cx + size * 0.95, cy - size * 0.85, cx + size * 1.15, cy + size * 0.05, cx, cy + size * 0.72);
  ctx.closePath();
}

function drawFourPointSparkle(ctx, cx, cy, r) {
  const ir = r * 0.28;
  ctx.beginPath();
  ctx.moveTo(cx, cy - r);
  ctx.lineTo(cx + ir, cy - ir);
  ctx.lineTo(cx + r, cy);
  ctx.lineTo(cx + ir, cy + ir);
  ctx.lineTo(cx, cy + r);
  ctx.lineTo(cx - ir, cy + ir);
  ctx.lineTo(cx - r, cy);
  ctx.lineTo(cx - ir, cy - ir);
  ctx.closePath();
}

// Auxiliar 3D isométrico chapado (sem contorno, 3 faces sólidas no tema do logo Bora Pra Rua)
function drawIsoBlock3D(ctx, x, y, w, h, dx, dy, frontCol, rightCol, botCol, slope = -0.08) {
  const trx = x + w;
  const try_ = y + w * slope;
  const brx = trx;
  const bry = try_ + h;
  const bly = y + h;

  ctx.fillStyle = botCol;
  ctx.beginPath();
  ctx.moveTo(x, bly);
  ctx.lineTo(brx, bry);
  ctx.lineTo(brx + dx, bry + dy);
  ctx.lineTo(x + dx, bly + dy);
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
  ctx.moveTo(x, y);
  ctx.lineTo(trx, try_);
  ctx.lineTo(brx, bry);
  ctx.lineTo(x, bly);
  ctx.closePath();
  ctx.fill();
}

// Ícones 3D isométricos sem contorno no tema do logo para o Janeral (0: coração, 1: like, 2: comentário, 3: compartilhar, 4: salvar)
function drawSocialAvalancheItem(ctx, kind, seed, _outline, customBubbleText = null) {
  const slope = -0.08;
  const offWhite = '#F6F7F2';
  const ink = '#0A142E';

  if (kind === 0) {
    // Bloco 3D Vermelho canônico + coração chapado off-white (zero contorno!)
    const w = 38;
    const h = 36;
    drawIsoBlock3D(ctx, -w * 0.5, -h * 0.5 - (-w * 0.5) * slope * 0, w, h, 5, 5, '#FD0002', '#D70101', '#BE0000', slope);
    ctx.save();
    ctx.transform(1, slope, 0, 1, 0, 0);
    ctx.fillStyle = offWhite;
    drawHeartShape(ctx, 0, -1, 13);
    ctx.fill();
    ctx.restore();
    return;
  }
  if (kind === 1) {
    // Bloco 3D Azul canônico + joinha chapado off-white (zero contorno!)
    const w = 38;
    const h = 38;
    drawIsoBlock3D(ctx, -w * 0.5, -h * 0.5, w, h, 5, 5, '#0034D0', '#002EB2', '#002497', slope);
    ctx.save();
    ctx.transform(1, slope, 0, 1, 0, 0);
    ctx.fillStyle = offWhite;
    ctx.fillRect(-11, -2, 5.5, 12);
    ctx.fillRect(-3.5, -3, 13.5, 13);
    ctx.fillRect(-2.5, -11.5, 5.5, 10);
    ctx.restore();
    return;
  }
  if (kind === 2) {
    // Bloco 3D Off-White canônico de comentário (sem contorno, tipografia reta Barlow Condensed!)
    const hasTxt = Boolean(customBubbleText);
    const w = hasTxt ? Math.max(76, customBubbleText.length * 8.4 + 22) : 50;
    const h = 28;
    drawIsoBlock3D(ctx, -w * 0.5, -h * 0.5, w, h, 5, 4.5, offWhite, '#E2E5DE', '#C4C9BF', slope);
    // Pontinha geométrica extrudada sem contorno
    ctx.fillStyle = '#C4C9BF';
    ctx.beginPath();
    ctx.moveTo(-12, h * 0.5);
    ctx.lineTo(-18, h * 0.5 + 10);
    ctx.lineTo(-2, h * 0.5);
    ctx.closePath();
    ctx.fill();
    ctx.save();
    ctx.transform(1, slope, 0, 1, 0, 0);
    if (hasTxt) {
      ctx.fillStyle = ink;
      ctx.font = '900 11.5px "Barlow Condensed", "Impact", "Arial Narrow", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(customBubbleText).toUpperCase(), 0, 1, w - 12);
    } else {
      ctx.fillStyle = '#0034D0';
      ctx.fillRect(-16, -6, 32, 4.5);
      ctx.fillStyle = '#01B51E';
      ctx.fillRect(-16, 1.5, 22, 4.5);
    }
    ctx.restore();
    return;
  }
  if (kind === 3) {
    // Bloco 3D Verde canônico + seta de compartilhar chapada off-white (zero contorno!)
    const w = 44;
    const h = 32;
    drawIsoBlock3D(ctx, -w * 0.5, -h * 0.5, w, h, 5, 5, '#01B51E', '#009A1F', '#007F16', slope);
    ctx.save();
    ctx.transform(1, slope, 0, 1, 0, 0);
    ctx.fillStyle = offWhite;
    ctx.beginPath();
    ctx.moveTo(12, -1);
    ctx.lineTo(1, -10);
    ctx.lineTo(1, -4);
    ctx.quadraticCurveTo(-11, -4, -12, 8);
    ctx.quadraticCurveTo(-7, 2, 1, 2);
    ctx.lineTo(1, 8);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    return;
  }
  // kind === 4: Bloco 3D Amarelo canônico + bandeirinha de salvar em marinho #0A142E (zero contorno!)
  const w = 38;
  const h = 38;
  drawIsoBlock3D(ctx, -w * 0.5, -h * 0.5, w, h, 5, 5, '#FED501', '#F1B600', '#DF9A00', slope);
  ctx.save();
  ctx.transform(1, slope, 0, 1, 0, 0);
  ctx.fillStyle = ink;
  ctx.beginPath();
  ctx.moveTo(-8, -11);
  ctx.lineTo(8, -11);
  ctx.lineTo(8, 11);
  ctx.lineTo(0, 4.5);
  ctx.lineTo(-8, 11);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

// Espectro etéreo alongado do Namastreze (ZERO fantasminha de Pac-Man!)
function drawEtherealSpecter(ctx, x, y, scale, rot, tick, seed) {
  const wave = Math.sin(tick * 0.28 + seed) * 7;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.scale(scale, scale);

  // Halo espectral translúcido
  ctx.fillStyle = 'rgba(56, 162, 255, 0.28)';
  ctx.beginPath();
  ctx.moveTo(0, -28);
  ctx.bezierCurveTo(22, -26, 26, 4, 8 + wave, 36);
  ctx.quadraticCurveTo(-2 + wave * 1.4, 52, -10 + wave * 1.2, 42);
  ctx.bezierCurveTo(-24, 14, -22, -26, 0, -28);
  ctx.closePath();
  ctx.fill();

  // Corpo etéreo cel-shaded com cauda ondulante afilada
  ctx.fillStyle = '#1b64f2';
  ctx.beginPath();
  ctx.moveTo(0, -22);
  ctx.bezierCurveTo(16, -20, 18, 4, 6 + wave * 0.8, 28);
  ctx.quadraticCurveTo(0 + wave, 42, -6 + wave * 0.9, 32);
  ctx.bezierCurveTo(-18, 8, -16, -20, 0, -22);
  ctx.closePath();
  ctx.fill();

  // Brilho ciano no rosto/topo do espectro
  ctx.fillStyle = '#8ad8ff';
  ctx.beginPath();
  ctx.moveTo(0, -19);
  ctx.bezierCurveTo(12, -17, 13, 0, 2 + wave * 0.4, 14);
  ctx.bezierCurveTo(-11, 0, -12, -17, 0, -19);
  ctx.closePath();
  ctx.fill();

  // Olhos ocos assustadores + boca gritando "SIGILO!"
  ctx.fillStyle = '#090b1c';
  ctx.beginPath();
  ctx.moveTo(-8, -9); ctx.lineTo(-2, -6); ctx.lineTo(-7, -3); ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(8, -9); ctx.lineTo(2, -6); ctx.lineTo(7, -3); ctx.closePath(); ctx.fill();
  fillEllipse(ctx, 0, 3, 4.2, 6.2, 0);
  // Brilhinho branco dentro dos olhos
  ctx.fillStyle = '#eef8ff';
  fillCircle(ctx, -5.5, -6.5, 1.2);
  fillCircle(ctx, 5.5, -6.5, 1.2);

  ctx.restore();
}

// Globo Espelhado Facetado Real anos 80 (esfera com grade de facetas cintilantes!)
function drawFacetedDiscoBall(ctx, cx, cy, r, tick, outline) {
  ctx.save();
  ctx.translate(cx, cy);

  // Brilho difuso ao redor
  ctx.fillStyle = 'rgba(255, 120, 232, 0.25)';
  fillCircle(ctx, 0, 0, r * 1.48);

  // Contorno externo único
  ctx.fillStyle = outline;
  fillCircle(ctx, 0, 0, r + 3.8);

  // Clip interno esférico para as facetas de espelho!
  ctx.save();
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.clip();

  ctx.fillStyle = '#8fa3bf';
  ctx.fillRect(-r, -r, r * 2, r * 2);

  const rows = 6;
  const cols = 8;
  const phase = (tick * 0.06) % 1;
  const palette = ['#dce8f7', '#a8bcd6', '#f7fbff', '#ff7ae0', '#5eeeff', '#ffe98a'];
  for (let row = 0; row < rows; row++) {
    const y0 = -r + (row / rows) * r * 2;
    const h = (r * 2) / rows;
    for (let col = -1; col <= cols; col++) {
      const x0 = -r + ((col + phase) / cols) * r * 2;
      const w = (r * 2) / cols;
      const hash = (row * 7 + col * 13 + Math.floor(tick / 6)) % 11;
      const isLit = hash === 0 || hash === 4;
      ctx.fillStyle = isLit ? '#F6F7F2' : palette[(row * 3 + col + 12) % palette.length];
      ctx.fillRect(x0 + 1, y0 + 1, w - 1.8, h - 1.8);
    }
  }
  // Sombreamento esférico cel-shaded na lateral esquerda/inferior
  ctx.fillStyle = 'rgba(25, 22, 48, 0.34)';
  ctx.beginPath();
  ctx.arc(-r * 0.28, r * 0.25, r * 1.05, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(246, 247, 242, 0.48)';
  fillEllipse(ctx, -r * 0.34, -r * 0.36, r * 0.36, r * 0.20, -0.5);
  ctx.restore();

  // Estrelinhas de reflexo piscando na borda do globo
  ctx.fillStyle = '#F6F7F2';
  drawFourPointSparkle(ctx, -r * 0.55, -r * 0.45, 9 + Math.sin(tick * 0.4) * 3); ctx.fill();
  ctx.fillStyle = '#ffe878';
  drawFourPointSparkle(ctx, r * 0.62, r * 0.28, 7 + Math.cos(tick * 0.35) * 2.5); ctx.fill();
  ctx.fillStyle = '#5eeeff';
  drawFourPointSparkle(ctx, r * 0.32, -r * 0.62, 6.5); ctx.fill();

  ctx.restore();
}

// Figura articulada marchando com burca azul-celeste plissada e cartaz com mastro real (Fatima!)
function drawMarchingWoman(ctx, x, y, opts) {
  const { scale, bodyCol, shadeCol, lightCol, signText, sway, outline, facing = 1 } = opts;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale * facing, scale);

  // Mastro de madeira + cartaz erguido (se houver)
  if (signText) {
    ctx.save();
    ctx.translate(14, -104);
    ctx.rotate(Math.sin(sway * 0.5) * 0.08);
    // Cabo de madeira com contorno
    ctx.fillStyle = outline;
    ctx.fillRect(-3.5, -52, 7, 74);
    ctx.fillStyle = '#b57b42';
    ctx.fillRect(-1.8, -50, 3.6, 70);
    // Placa do cartaz
    const pw = Math.max(54, signText.length * 6.4 + 14);
    ctx.fillStyle = outline;
    drawRoundedRect(ctx, -pw * 0.5 - 3, -72, pw + 6, 30, 5); ctx.fill();
    ctx.fillStyle = '#f7f2e6';
    drawRoundedRect(ctx, -pw * 0.5, -69, pw, 24, 3); ctx.fill();
    ctx.fillStyle = '#f7c33c';
    ctx.fillRect(-pw * 0.5, -69, pw, 5);
    ctx.fillStyle = outline;
    ctx.font = '900 8.5px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(signText, 0, -55);
    ctx.restore();
  }

  // Passada 1: Silhueta orgânica humana com cabeça, ombros, braço erguido e burca esvoaçante!
  const drawWomanShape = (pad) => {
    // Cabeça arredondada
    fillCircle(ctx, 0, -112, 13.5 + pad);
    // Braço erguido segurando o mastro ou punho cerrado
    fillBridge(ctx, 8, -94, 6 + pad, 16, -104, 5.5 + pad);
    // Manto fluido dos ombros até a barra esvoaçando para trás!
    ctx.beginPath();
    ctx.moveTo(-14 - pad, -104);
    ctx.quadraticCurveTo(-22 - pad, -72, -26 - sway * 0.7 - pad, -4 + pad);
    ctx.quadraticCurveTo(0, 2 + pad, 22 - sway * 0.3 + pad, -4 + pad);
    ctx.quadraticCurveTo(20 + pad, -68, 14 + pad, -102);
    ctx.closePath();
    ctx.fill();
  };

  ctx.fillStyle = outline;
  drawWomanShape(3.2);
  ctx.fillStyle = bodyCol;
  drawWomanShape(0);

  // Pregas cel-shaded (zero linhas pretas internas!)
  ctx.fillStyle = shadeCol;
  ctx.beginPath();
  ctx.moveTo(-14, -98);
  ctx.quadraticCurveTo(-18, -56, -22 - sway * 0.6, -4);
  ctx.lineTo(-8 - sway * 0.4, -4);
  ctx.quadraticCurveTo(-6, -54, -4, -96);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(4, -92);
  ctx.lineTo(10, -92);
  ctx.lineTo(13 - sway * 0.3, -4);
  ctx.lineTo(6 - sway * 0.3, -4);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = lightCol;
  fillEllipse(ctx, 3, -120, 7, 3, -0.15);

  // Telinha dos olhos voltada pra frente
  ctx.fillStyle = '#192a4d';
  drawRoundedRect(ctx, 2, -116, 10, 6.2, 2); ctx.fill();
  ctx.fillStyle = '#8cc2ff';
  ctx.fillRect(4, -115, 1.2, 4.2);
  ctx.fillRect(7, -115, 1.2, 4.2);

  ctx.restore();
}

// =========================================================================
// 7A. BACKDROP DOS ESPECIAIS (DESENHADO ATRÁS DOS LUTADORES!)
// =========================================================================
export function drawRosterSuperBackdrop(ctx, rs, dummy, hero, tick) {
  if (!rs || !rs.active) return;

  if (rs.pid === 'NAMASTREZE') {
    // Noite mística escura ATRÁS dos lutadores — mantém Namastreze brilhando em destaque!
    ctx.save();
    ctx.fillStyle = 'rgba(7, 5, 18, 0.84)';
    ctx.fillRect(-260, -420, STAGE.width + 520, STAGE.height + 540);

    // Aura zen azul-dourada radiante iluminando o próprio Namastreze!
    const hx = hero ? hero.x : rs.heroX;
    const hy = (hero ? hero.y : STAGE.floorY) - 82;
    ctx.fillStyle = 'rgba(46, 152, 255, 0.24)';
    fillCircle(ctx, hx, hy, 106 + Math.sin(tick * 0.18) * 8);
    ctx.fillStyle = 'rgba(247, 212, 86, 0.16)';
    fillCircle(ctx, hx, hy, 68);

    // Mandala geométrica sagrada girando no chão sob o Biro!
    ctx.save();
    ctx.translate(rs.targetX, STAGE.floorY - 2);
    ctx.scale(1, 0.26);
    ctx.rotate(tick * 0.05);
    ctx.strokeStyle = '#38a8ff';
    ctx.lineWidth = 6;
    ctx.beginPath(); ctx.arc(0, 0, 104, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = '#9be2ff';
    ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.arc(0, 0, 74, 0, Math.PI * 2); ctx.stroke();
    // Estrela sagrada de 6 pontas (dois triângulos entrelaçados)
    for (let s = 0; s < 2; s++) {
      ctx.beginPath();
      for (let i = 0; i < 3; i++) {
        const a = (i * Math.PI * 2) / 3 + s * Math.PI;
        const px = Math.cos(a) * 98;
        const py = Math.sin(a) * 98;
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.stroke();
    }
    ctx.restore();
    ctx.restore();
    return;
  }

  if (rs.pid === 'MALLIPE') {
    // Holofotes disco coloridos atrás da dupla (fundo limpo, sem linha de chão!)
    const cx = rs.targetX;
    const ballY = Math.min(STAGE.floorY - 238, -80 + rs.frame * 16);

    ctx.save();
    // Holofotes disco girando pelo fundo!
    ctx.globalAlpha = 0.26;
    for (let i = 0; i < 6; i++) {
      const a = tick * 0.065 + (i * Math.PI) / 3;
      ctx.fillStyle = i % 3 === 0 ? '#ff44c8' : i % 3 === 1 ? '#32e8ff' : '#ffe266';
      ctx.beginPath();
      ctx.moveTo(cx, ballY);
      ctx.lineTo(cx + Math.cos(a) * 680, ballY + Math.sin(a) * 680);
      ctx.lineTo(cx + Math.cos(a + 0.16) * 680, ballY + Math.sin(a + 0.16) * 680);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
    return;
  }

  if (rs.pid === 'FATIMA') {
    // Faixas luminosas diagonais dourada e azul-celeste estilo quadrinho (zero retângulo chapado!)
    ctx.save();
    ctx.globalAlpha = 0.42;
    ctx.fillStyle = '#f7c33c';
    ctx.beginPath();
    ctx.moveTo(-260, STAGE.floorY - 240);
    ctx.lineTo(STAGE.width + 260, STAGE.floorY - 310);
    ctx.lineTo(STAGE.width + 260, STAGE.floorY - 120);
    ctx.lineTo(-260, STAGE.floorY - 50);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#4784e0';
    ctx.beginPath();
    ctx.moveTo(-260, STAGE.floorY - 150);
    ctx.lineTo(STAGE.width + 260, STAGE.floorY - 210);
    ctx.lineTo(STAGE.width + 260, STAGE.floorY + 10);
    ctx.lineTo(-260, STAGE.floorY + 20);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  if (rs.pid === 'MILLIPE') {
    ctx.save();
    ctx.globalAlpha = 0.44;
    ctx.fillStyle = '#d62839';
    ctx.beginPath();
    ctx.moveTo(-260, STAGE.floorY - 250);
    ctx.lineTo(STAGE.width + 260, STAGE.floorY - 310);
    ctx.lineTo(STAGE.width + 260, STAGE.floorY - 120);
    ctx.lineTo(-260, STAGE.floorY - 60);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#ffd166';
    ctx.beginPath();
    ctx.moveTo(-260, STAGE.floorY - 140);
    ctx.lineTo(STAGE.width + 260, STAGE.floorY - 200);
    ctx.lineTo(STAGE.width + 260, STAGE.floorY + 14);
    ctx.lineTo(-260, STAGE.floorY + 22);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  if (rs.pid === 'SINGULARIDADE') {
    ctx.save();
    // Fenda cósmica profunda + bolinhas P&B em perspectiva profunda 3D irradiando do centro!
    ctx.fillStyle = 'rgba(13, 7, 28, 0.72)';
    ctx.fillRect(-260, -260, STAGE.width + 520, STAGE.height + 520);

    const cx = STAGE.width * 0.5;
    const cy = STAGE.floorY - 128;
    const vfx = getSingularidadeVfxSheet();
    if (vfx && vfx._ready && vfx.naturalWidth > 0) {
      // Portal Dimensional raster gigante atrás da arena (Row 3: células 8..11)
      const pCell = 8 + (Math.floor(tick / 4) % 4);
      ctx.globalAlpha = 0.76;
      drawSheetCell(ctx, vfx, pCell, cx, cy, 420, 420, Math.sin(tick * 0.06) * 0.04, 1);
      ctx.globalAlpha = 1;
    }

    // Chuva de bolinhas claras/escuras e prótons em perspectiva profunda (estilo abertura do logo!)
    for (let i = 0; i < 24; i++) {
      const ang = (i * 2.399963) + tick * 0.015;
      const dist = ((i * 0.17 + tick * 0.022) % 1.0);
      const rad = 1.6 + dist * dist * 13;
      const px = cx + Math.cos(ang) * dist * 460;
      const py = cy + Math.sin(ang) * dist * 290;
      ctx.globalAlpha = Math.min(0.9, 0.2 + dist * 0.75);
      ctx.beginPath();
      ctx.arc(px, py, rad, 0, Math.PI * 2);
      if (i % 3 === 0) {
        ctx.fillStyle = '#f5f9ff';
        ctx.fill();
      } else if (i % 3 === 1) {
        ctx.fillStyle = '#0d0718';
        ctx.fill();
        ctx.strokeStyle = 'rgba(34, 230, 255, 0.65)';
        ctx.lineWidth = 1.4;
        ctx.stroke();
      } else {
        ctx.fillStyle = '#22e6ff';
        ctx.fill();
      }
    }
    ctx.restore();
  }
}

// =========================================================================
// 7B. ELEMENTOS DE ARENA DOS ESPECIAIS (EM PRIMEIRO PLANO!)
// =========================================================================
export function drawRosterSuperArena(ctx, rs, dummy, tick, assets) {
  const outline = '#22121f';

  if (rs.pid === 'JANERAL') {
    // Avalanche REAL de corações, likes 👍, balões, compartilhar e salvar soterrando o Biro até o grito "EXPLODE!!" (frame 314)!
    const progress = Math.min(1, rs.frame / 314);
    const pileH = 38 + progress * 136;

    ctx.save();
    for (let i = 0; i < 36; i++) {
      const seed = i * 53 + 7;
      const fallT = Math.min(1, Math.max(0, (rs.frame - i * 8.2) / 22));
      if (fallT <= 0.01) continue;
      const spread = (1 - (i / 36) * 0.42) * 96;
      const ix = rs.targetX + Math.sin(seed) * spread;
      const startY = -80 - (i % 4) * 65;
      const endY = STAGE.floorY - 16 - (i / 36) * pileH;
      const iy = startY + (endY - startY) * (fallT * fallT);

      // Linhas de velocidade enquanto o objeto cai
      if (fallT < 0.92) {
        ctx.strokeStyle = 'rgba(255, 245, 210, 0.55)';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(ix, iy - 42);
        ctx.lineTo(ix, iy - 14);
        ctx.stroke();
      }

      ctx.save();
      ctx.translate(ix, iy);
      ctx.rotate(Math.sin(seed) * 0.36);
      drawSocialAvalancheItem(ctx, i % 5, i, outline);
      ctx.restore();
    }
    ctx.restore();
    return;
  }

  if (rs.pid === 'NAMASTREZE') {
    // 7 Espectros etéreos alongados rodopiando ao redor do Biro + ondas sonoras "ABRE O SIGILO..."!
    ctx.save();
    // Ondas psíquicas concêntricas saindo do centro
    const waveR = 32 + ((tick * 4.5) % 120);
    ctx.strokeStyle = `rgba(122, 214, 255, ${Math.max(0, 1 - waveR / 152) * 0.65})`;
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.arc(rs.targetX, STAGE.floorY - 92, waveR, 0, Math.PI * 2);
    ctx.stroke();

    const nfx = getNamastrezeFxSheet();
    const usePaintedGhosts = Boolean(nfx && nfx._ready && nfx.naturalWidth > 0);
    for (let i = 0; i < 7; i++) {
      const a = tick * 0.13 + (i * Math.PI * 2) / 7;
      const radiusX = 68 + Math.sin(tick * 0.18 + i * 1.4) * 22;
      const gx = rs.targetX + Math.cos(a) * radiusX;
      const gy = STAGE.floorY - 96 + Math.sin(a * 1.4) * 48;
      const tilt = Math.cos(a) * 0.32;
      const sc = 0.86 + (Math.sin(a) + 1) * 0.16;
      if (usePaintedGhosts) {
        const dirX = -Math.sin(a) >= 0 ? 1 : -1;
        const cell = 8 + ((Math.floor(tick / 4) + i * 2) % 8);
        ctx.save();
        ctx.globalAlpha = 0.88;
        drawSheetCell(ctx, nfx, cell, gx, gy, 118 * sc, 118 * sc, tilt * 0.45, dirX);
        ctx.restore();
      } else {
        drawEtherealSpecter(ctx, gx, gy, sc, tilt, tick, i * 1.7);
      }
    }

    // Mantra místico pulsante "ABRE O SIGILO..." em bloco 3D sem contorno
    const mY = STAGE.floorY - 196 + Math.sin(tick * 0.22) * 5;
    const mW = 196;
    const mH = 34;
    const mSlope = -0.06;
    ctx.save();
    ctx.translate(rs.targetX, mY);
    drawBpr3DBlock(ctx, -mW * 0.5, -mH * 0.5 - (mW * 0.5) * mSlope, mW, mH, 5, 5, '#0034D0', '#002EB2', '#002497', mSlope);
    ctx.transform(1, mSlope, 0, 1, 0, 0);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `900 22px ${BPR_FONT}`;
    ctx.fillStyle = '#FED501';
    ctx.fillText('ABRE O SIGILO...', 0, 1, mW - 18);
    ctx.restore();
    ctx.restore();
    return;
  }

  if (rs.pid === 'PYX_KARAMELO') {
    // SUPER-ROBÔ MEGA CACHORRO DE METAL (ESTILO ANIME MECHA!) + RAJADÃO VERDE E AMARELO PULSANTE!
    const mx = rs.heroX;
    const my = STAGE.floorY;
    const dir = rs.facing;
    const beamOn = rs.frame >= 16 && rs.frame < 124;
    const recoil = beamOn ? Math.sin(tick * 1.3) * 3.5 : 0;
    const jawOpen = beamOn ? 0.34 + Math.sin(tick * 0.9) * 0.05 : 0.06;

    ctx.save();
    ctx.translate(mx - recoil, my);
    ctx.scale(dir, 1);

    // Sombra pesada do colosso metálico
    ctx.fillStyle = 'rgba(18, 12, 26, 0.42)';
    fillEllipse(ctx, 4, 4, 92, 16, 0);

    // Se o sprite do Megazord da Fiona estiver carregado, usa a ilustração real; senão, usa o Mecha-Dog cel-shaded!
    if (assets && assets.megazordDogImg && assets.megazordDogImg._ready) {
      const mImg = assets.megazordDogImg;
      const mh = 264;
      const mw = mh * (mImg.width / Math.max(1, mImg.height));
      ctx.drawImage(mImg, -mw * 0.52, -mh + 6, mw, mh);
    } else {
      // PASSADA 1: SILHUETA EXTERNA ÚNICA DO MECHA-DOG COLOSSAL!
    const drawMechaBody = (pad) => {
      // Cauda metálica articulada erguida atrás
      fillBridge(ctx, -64, -124, 10 + pad, -98, -168, 7 + pad);
      // Pernas blindadas traseira e dianteira + garras
      drawRoundedRect(ctx, -66 - pad, -68 - pad, 36 + pad * 2, 68 + pad * 2, 10 + pad); ctx.fill();
      drawRoundedRect(ctx, 18 - pad, -72 - pad, 38 + pad * 2, 72 + pad * 2, 10 + pad); ctx.fill();
      // Patas/garras metálicas largas
      drawRoundedRect(ctx, -70 - pad, -22 - pad, 50 + pad * 2, 22 + pad * 2, 7 + pad); ctx.fill();
      drawRoundedRect(ctx, 14 - pad, -22 - pad, 54 + pad * 2, 22 + pad * 2, 7 + pad); ctx.fill();
      // Torso blindado trapezoidal + ombreira gigante
      ctx.beginPath();
      ctx.moveTo(-74 - pad, -158 - pad);
      ctx.lineTo(54 + pad, -172 - pad);
      ctx.lineTo(64 + pad, -64 + pad);
      ctx.lineTo(-66 - pad, -58 + pad);
      ctx.closePath();
      ctx.fill();
      fillCircle(ctx, 32, -142, 34 + pad); // Ombreira super-robô
      // Pescoço mecânico + Cabeça canina esculpida + Orelhas metálicas pontudas!
      fillBridge(ctx, 28, -168, 22 + pad, 44, -208, 20 + pad);
      // Crânio + focinho superior blindado
      ctx.beginPath();
      ctx.moveTo(6 - pad, -238 - pad);
      ctx.lineTo(68 + pad, -234 - pad);
      ctx.lineTo(106 + pad, -202 - pad);
      ctx.lineTo(102 + pad, -178 + pad);
      ctx.lineTo(12 - pad, -178 + pad);
      ctx.closePath();
      ctx.fill();
      // Orelhas mecha caninas apontando pra trás/cima!
      ctx.beginPath();
      ctx.moveTo(10 - pad, -232);
      ctx.lineTo(-18 - pad, -268 - pad);
      ctx.lineTo(34 + pad, -236);
      ctx.closePath();
      ctx.fill();
      // Mandíbula inferior metálica articulada abrindo pra soltar o Rajadão!
      ctx.save();
      ctx.translate(46, -180);
      ctx.rotate(jawOpen);
      drawRoundedRect(ctx, -6 - pad, -2 - pad, 56 + pad * 2, 20 + pad * 2, 6 + pad);
      ctx.fill();
      ctx.restore();
    };

    ctx.fillStyle = outline;
    drawMechaBody(4.5);

    // PASSADA 2: BLINDAGEM METÁLICA CEL-SHADED (TITÂNIO + VERDE PIX + OURO CARAMELO!)
    // Cauda de aço
    ctx.fillStyle = '#5e6d85';
    fillBridge(ctx, -64, -124, 9.5, -98, -168, 6.5);
    ctx.fillStyle = '#f7cf2c';
    fillCircle(ctx, -100, -170, 7);

    // Pernas blindadas + joelheiras douradas
    ctx.fillStyle = '#58667d';
    drawRoundedRect(ctx, -66, -68, 36, 68, 10); ctx.fill();
    ctx.fillStyle = '#73849e';
    drawRoundedRect(ctx, 18, -72, 38, 72, 10); ctx.fill();
    // Garras metálicas + pistões
    ctx.fillStyle = '#9aaac4';
    drawRoundedRect(ctx, -70, -22, 50, 22, 7); ctx.fill();
    drawRoundedRect(ctx, 14, -22, 54, 22, 7); ctx.fill();
    ctx.fillStyle = '#f7cf2c';
    drawRoundedRect(ctx, 22, -56, 30, 14, 4); ctx.fill();

    // Chassi principal blindado em 3 tons de aço
    ctx.fillStyle = '#7c8da8';
    ctx.beginPath();
    ctx.moveTo(-74, -158); ctx.lineTo(54, -172); ctx.lineTo(64, -64); ctx.lineTo(-66, -58); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#536178';
    ctx.beginPath();
    ctx.moveTo(-74, -158); ctx.lineTo(-26, -162); ctx.lineTo(-18, -60); ctx.lineTo(-66, -58); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#b9c8e0';
    ctx.beginPath();
    ctx.moveTo(-64, -154); ctx.lineTo(46, -166); ctx.lineTo(44, -142); ctx.lineTo(-62, -134); ctx.closePath(); ctx.fill();

    // Armadura peitoral verde/amarela + reator "PIX" brilhando no peito!
    ctx.fillStyle = '#169e40';
    ctx.fillRect(-52, -124, 104, 24);
    ctx.fillStyle = '#f7cf2c';
    ctx.fillRect(-52, -100, 104, 12);
    ctx.fillStyle = '#1b2230';
    drawRoundedRect(ctx, -20, -122, 46, 26, 6); ctx.fill();
    ctx.fillStyle = '#38ff72';
    ctx.font = '900 italic 14px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('PIX', 3, -104);

    // Ombreira super-robô com destaque cel-shaded
    ctx.fillStyle = '#8b9db8';
    fillCircle(ctx, 32, -142, 33);
    ctx.fillStyle = '#cad8ed';
    fillEllipse(ctx, 42, -156, 14, 7, -0.3);
    ctx.fillStyle = '#169e40';
    fillCircle(ctx, 32, -142, 13);
    ctx.fillStyle = '#f7cf2c';
    fillCircle(ctx, 32, -142, 6.5);

    // Cabeça canina mecha esculpida + orelha blindada + mandíbula + visor verde feroz!
    ctx.fillStyle = '#9aaac4';
    ctx.beginPath();
    ctx.moveTo(6, -238); ctx.lineTo(68, -234); ctx.lineTo(106, -202); ctx.lineTo(102, -178); ctx.lineTo(12, -178); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#d3dff2';
    ctx.beginPath();
    ctx.moveTo(14, -235); ctx.lineTo(66, -231); ctx.lineTo(94, -208); ctx.lineTo(20, -214); ctx.closePath(); ctx.fill();
    // Orelha blindada dourada-aço
    ctx.fillStyle = '#6c7c96';
    ctx.beginPath(); ctx.moveTo(10, -232); ctx.lineTo(-18, -268); ctx.lineTo(34, -236); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#f7cf2c';
    ctx.beginPath(); ctx.moveTo(8, -234); ctx.lineTo(-8, -255); ctx.lineTo(22, -236); ctx.closePath(); ctx.fill();
    // Nariz de aço escuro no focinho
    ctx.fillStyle = '#242b38';
    fillEllipse(ctx, 100, -196, 8, 5.5, 0.2);
    // Visor verde-laser feroz!
    ctx.fillStyle = '#142420';
    ctx.beginPath(); ctx.moveTo(44, -216); ctx.lineTo(78, -212); ctx.lineTo(74, -196); ctx.lineTo(42, -200); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#38ff72';
    ctx.beginPath(); ctx.moveTo(48, -213); ctx.lineTo(74, -210); ctx.lineTo(71, -201); ctx.lineTo(46, -203); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#e8fff0';
    fillEllipse(ctx, 64, -207, 6, 2.2, 0);

    // Mandíbula inferior articulada com dentes de aço
    ctx.save();
    ctx.translate(46, -180);
    ctx.rotate(jawOpen);
    ctx.fillStyle = '#6d7d96';
    drawRoundedRect(ctx, -6, -2, 56, 20, 6); ctx.fill();
    ctx.fillStyle = '#eef4fc';
    for (let t = 0; t < 3; t++) {
      ctx.beginPath();
      ctx.moveTo(12 + t * 12, -2); ctx.lineTo(17 + t * 12, -10); ctx.lineTo(22 + t * 12, -2); ctx.closePath(); ctx.fill();
    }
    ctx.restore();
    }

    // RAJADÃO VERDE E AMARELO MONUMENTAL VIVO (ondas senoidais + anéis + impactos pintados!)
    if (beamOn) {
      const pulse = Math.sin(tick * 1.45) * 11;
      const bh = 112 + pulse;
      const usingFionaMegazord = Boolean(assets && assets.megazordDogImg && assets.megazordDogImg._ready);
      const bx = usingFionaMegazord ? 122 : 114;
      const by = usingFionaMegazord ? -174 : -130;

      const drawWavyBeam = (halfH, col) => {
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.moveTo(bx, by - halfH);
        for (let sx = 1; sx <= 12; sx++) {
          const px = bx + sx * 76;
          const wy = Math.sin(tick * 0.8 + sx * 0.9) * (halfH * 0.16);
          ctx.lineTo(px, by - halfH + wy);
        }
        for (let sx = 12; sx >= 0; sx--) {
          const px = bx + sx * 76;
          const wy = Math.sin(tick * 0.8 + sx * 0.9 + 1.5) * (halfH * 0.16);
          ctx.lineTo(px, by + halfH + wy);
        }
        ctx.closePath();
        ctx.fill();
      };

      drawWavyBeam(bh * 0.68, 'rgba(22, 184, 72, 0.34)');
      drawWavyBeam(bh * 0.50, '#16a842');
      drawWavyBeam(bh * 0.30, '#f7d426');
      drawWavyBeam(bh * 0.12, '#fffce0');

      const impImg = getExplodeImpactSheet();
      if (impImg && impImg._ready && impImg.naturalWidth > 0) {
        const ic = [4, 5, 6, 7][((tick / 2) | 0) % 4];
        drawSheetCell(ctx, impImg, ic, bx + 18, by, 140, 140, tick * 0.15, 1);
        const targetLocalX = Math.max(bx + 80, (dummy.x - mx) * dir);
        drawSheetCell(ctx, impImg, ic, targetLocalX, by + 6, 175, 175, -tick * 0.18, 1);
      }

      // Esfera explosiva de disparo à frente das presas (deixando o visor verde e a cabeça do Mecha-Dog 100% visíveis!)
      ctx.fillStyle = '#16a842';
      fillCircle(ctx, bx + 4, by, bh * 0.44);
      ctx.fillStyle = '#f7d426';
      fillCircle(ctx, bx + 4, by, bh * 0.30);
      ctx.fillStyle = '#fffce0';
      fillCircle(ctx, bx + 6, by, bh * 0.17);

      // Anéis de energia disparando em alta velocidade pelo feixe!
      ctx.strokeStyle = '#fffce0';
      ctx.lineWidth = 5;
      for (let i = 0; i < 4; i++) {
        const rx = bx + 45 + (((tick * 28) + i * 190) % 760);
        ctx.beginPath();
        ctx.ellipse(rx, by, 14, bh * 0.52, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      // Raios zigue-zague verde-limão correndo no Rajadão!
      ctx.strokeStyle = '#8cff75';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(bx + 20, by - bh * 0.38);
      for (let s = 1; s <= 10; s++) {
        ctx.lineTo(bx + 20 + s * 68, by + (s % 2 === 0 ? -1 : 1) * bh * 0.36 + Math.sin(tick + s) * 8);
      }
      ctx.stroke();
    }
    ctx.restore();
    return;
  }

  if (rs.pid === 'MALLIPE') {
    // GLOBO ESPELHADO FIONA + CHUVA DE CONFETES + EXPLOSÃO DO CORAÇÃO NEON NO CLÍMAX DO BEIJO NA PISTA!
    const cx = rs.targetX;
    const ballY = Math.min(STAGE.floorY - 238, -80 + rs.frame * 16);

    ctx.save();
    // Cabo cromado descendo do teto
    ctx.strokeStyle = '#dce8f7';
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(cx, -280); ctx.lineTo(cx, ballY - 40); ctx.stroke();

    // Globo espelhado Fiona Staples (células 4 e 5) com fallback vetorial!
    if (!drawMallipeFxCell(ctx, 4 + (Math.floor(tick / 6) % 2), cx, ballY, 108, 108, Math.sin(tick * 0.08) * 0.06, 1)) {
      drawFacetedDiscoBall(ctx, cx, ballY, 36, tick, outline);
    }

    // Chuva de confetes & estrelas disco descendo pela pista (célula 7)!
    const mfx = getMallipeFxSheet();
    if (mfx && mfx._ready) {
      ctx.save();
      ctx.globalAlpha = 0.85;
      for (let i = 0; i < 3; i++) {
        const fx = cx - 190 + i * 190 + Math.sin(tick * 0.05 + i * 2) * 24;
        const fy = ((rs.frame * 3.4 + i * 95) % 270) + (STAGE.floorY - 265);
        drawMallipeFxCell(ctx, 7, fx, fy, 138, 138, Math.sin(tick * 0.04 + i) * 0.25, i % 2 === 0 ? 1 : -1);
      }
      ctx.restore();
    }

    // Clímax do BEIJO NEON NA PISTA (frames 76+): Explosão do Coração Neon Fiona (célula 6) + letreiro!
    if (rs.frame >= 74) {
      const k = Math.min(1, (rs.frame - 74) / 14);
      const kissX = rs.heroX;
      const heartCenterY = STAGE.floorY - 128;

      if (mfx && mfx._ready) {
        ctx.save();
        ctx.globalAlpha = Math.min(1, k * 1.4) * (rs.frame > 114 ? Math.max(0.25, 1 - (rs.frame - 114) / 16) : 1);
        const hSize = 110 + k * 78 + Math.sin(tick * 0.35) * 8;
        drawMallipeFxCell(ctx, 6, kissX, heartCenterY - 22, hSize, hSize, Math.sin(tick * 0.14) * 0.08, 1);
        ctx.restore();
      } else {
        for (let i = 0; i < 8; i++) {
          const a = (i * Math.PI * 2) / 8 + tick * 0.04;
          const dist = 38 + k * 96;
          const hx = kissX + Math.cos(a) * dist;
          const hy = heartCenterY + Math.sin(a) * (dist * 0.65) - k * 24;
          const hsz = 13 + (i % 3) * 4;
          ctx.fillStyle = i % 2 === 0 ? '#ff48b0' : '#38e4ff';
          drawHeartShape(ctx, hx, hy, hsz); ctx.fill();
        }
      }

      // Letreiro retrô 3D sem contorno "♥ BEIJO NEON!! ♥"
      ctx.save();
      ctx.translate(kissX, STAGE.floorY - 216);
      const sc = 0.85 + k * 0.20 + Math.sin(tick * 0.35) * 0.04;
      ctx.scale(sc, sc);
      const bW = 218;
      const bH = 38;
      const bSlope = -0.06;
      drawBpr3DBlock(ctx, -bW * 0.5, -bH * 0.5 - (bW * 0.5) * bSlope, bW, bH, 6, 5, '#FD0002', '#D70101', '#BE0000', bSlope);
      ctx.transform(1, bSlope, 0, 1, 0, 0);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = `900 24px ${BPR_FONT}`;
      ctx.fillStyle = '#FED501';
      ctx.fillText('♥ BEIJO NEON!! ♥', 0, 1, bW - 20);
      ctx.restore();
    }
    ctx.restore();
    return;
  }

  if (rs.pid === 'FATIMA') {
    // MARCHA DAS MULHERES EM 2 CAMADAS DE PROFUNDIDADE (sprite sheet pintado em 4 passos ou fallback vetorial)
    const waveX = rs.waveX;
    const fImg = getFatimaMarchSheet();

    if (fImg && fImg._ready && fImg.naturalWidth > 0) {
      ctx.save();
      // Camada de fundo (6 mulheres marchando em profundidade)
      for (let i = 0; i < 6; i++) {
        const mx = waveX + 28 + i * 84;
        const charRow = (i + 1) % 4;
        const step = (Math.floor(tick / 5) + i) % 4;
        const bob = Math.abs(Math.sin(tick * 0.42 + i * 1.1)) * 4;
        const size = (charRow === 1 || charRow === 3) ? 148 : 134;
        ctx.fillStyle = 'rgba(18, 12, 26, 0.32)';
        fillEllipse(ctx, mx, STAGE.floorY - 12, 26, 6, 0);
        drawSheetCell(ctx, fImg, charRow * 4 + step, mx, STAGE.floorY - 14 - size * 0.5 - bob, size, size, 0, rs.facing);
      }
      // Camada da frente (7 mulheres maiores marchando firmes!)
      for (let i = 0; i < 7; i++) {
        const mx = waveX + i * 76;
        const charRow = i % 4;
        const step = (Math.floor(tick / 5) + i * 2) % 4;
        const bob = Math.abs(Math.sin(tick * 0.46 + i * 0.9)) * 5;
        const size = (charRow === 1 || charRow === 3) ? 182 : 164;
        ctx.fillStyle = 'rgba(18, 12, 26, 0.40)';
        fillEllipse(ctx, mx, STAGE.floorY + 2, 32, 7.5, 0);
        drawSheetCell(ctx, fImg, charRow * 4 + step, mx, STAGE.floorY + 2 - size * 0.5 - bob, size, size, 0, rs.facing);
      }
      ctx.restore();
      return;
    }

    const signs = ['FATIMA!', 'DIREITOS!', 'LIBERDADE!', 'NÃO NOS CALARÃO!'];

    ctx.save();
    // Camada de fundo (6 figuras em profundidade mais escura)
    for (let i = 0; i < 6; i++) {
      const mx = waveX + 24 + i * 82;
      const sway = Math.sin(tick * 0.42 + i * 1.1) * 8;
      const bob = Math.abs(Math.sin(tick * 0.42 + i * 1.1)) * 6;
      drawMarchingWoman(ctx, mx, STAGE.floorY - 14 - bob, {
        scale: 0.88,
        bodyCol: '#3162b8',
        shadeCol: '#1f448a',
        lightCol: '#598fe6',
        signText: i % 2 === 0 ? signs[(i + 1) % signs.length] : '',
        sway,
        outline,
        facing: rs.facing
      });
    }

    // Camada da frente (7 figuras maiores vibrantes marchando firmes!)
    for (let i = 0; i < 7; i++) {
      const mx = waveX + i * 74;
      const sway = Math.sin(tick * 0.46 + i * 0.9) * 10;
      const bob = Math.abs(Math.sin(tick * 0.46 + i * 0.9)) * 7.5;
      drawMarchingWoman(ctx, mx, STAGE.floorY - bob, {
        scale: 1.06,
        bodyCol: i % 2 === 0 ? '#4784e0' : '#5896f2',
        shadeCol: '#2957a8',
        lightCol: '#85bfff',
        signText: i % 2 === 1 ? signs[Math.floor(i / 2) % signs.length] : '',
        sway,
        outline,
        facing: rs.facing
      });
    }
    ctx.restore();
  }

  if (rs.pid === 'MILLIPE') {
    const vanAnimImg = assets && assets.milipeVanAnimImg;
    const vanEmptyImg = assets && assets.milipeVanEmptyImg;
    const mounted = Boolean(rs.vanMounted);
    const vx = rs.waveX;
    const bounce = Math.abs(Math.sin(tick * 0.55)) * 6;
    ctx.save();
    ctx.translate(vx, STAGE.floorY + 6 - bounce);
    ctx.scale(rs.facing, 1);
    ctx.fillStyle = 'rgba(18, 12, 26, 0.42)';
    fillEllipse(ctx, 0, 2 + bounce, 148, 18, 0);
    if (!mounted && vanEmptyImg && vanEmptyImg._ready && vanEmptyImg.naturalWidth > 0) {
      // Fase 1 & 2: Autocaravana vazia entrando enquanto os meninos pulam pro teto trocando de roupa!
      const dh = 196;
      const dw = dh * (vanEmptyImg.naturalWidth / vanEmptyImg.naturalHeight);
      ctx.drawImage(vanEmptyImg, -dw * 0.5, -dh, dw, dh);
    } else if (vanAnimImg && vanAnimImg._ready && vanAnimImg.naturalWidth > 0) {
      // Fase 3: Os meninos já montados no teto (3 frames animados) atropelando o Biro!
      const frameIdx = Math.floor(tick / 6) % 3;
      const fw = vanAnimImg.naturalWidth / 3;
      const fh = vanAnimImg.naturalHeight;
      const dh = 264;
      const dw = dh * (fw / fh);
      ctx.drawImage(vanAnimImg, frameIdx * fw, 0, fw, fh, -dw * 0.5, -dh, dw, dh);
      const notes = ['♪', '♫', '♬'];
      ctx.font = 'bold 28px sans-serif';
      for (let i = 0; i < 4; i++) {
        const tNote = ((tick * 0.08 + i * 0.25) % 1);
        const nx = -40 - tNote * 130;
        const ny = -220 - Math.sin(tNote * Math.PI) * 55 - i * 10;
        ctx.globalAlpha = 1 - tNote;
        ctx.fillStyle = i % 2 === 0 ? '#ffd166' : '#ff4d6d';
        ctx.fillText(notes[i % notes.length], nx, ny);
      }
    }
    ctx.restore();
  }

  if (rs.pid === 'SINGULARIDADE') {
    const rf = rs.frame || 0;
    const vx = dummy.x;
    const vy = Math.min(STAGE.floorY - 96, dummy.y - 84);
    const vfx = getSingularidadeVfxSheet();
    const sfx = getSingularidadeSuperFxSheet();
    const hasSfx = Boolean(sfx && sfx._ready && sfx.naturalWidth > 0);
    const hasVfx = Boolean(vfx && vfx._ready && vfx.naturalWidth > 0);
    ctx.save();

    if (rf < 58 && hasSfx) {
      // ATO 1 (0..58): Buraco Negro Supermassivo (Row 2: 4..6) abrindo e engolindo o alvo flutuando!
      const p1 = Math.min(1, rf / 58);
      const bhCell = rf < 20 ? 4 : (rf < 40 ? 5 : 6);
      const sz = 128 + p1 * 155;
      drawSheetCell(ctx, sfx, bhCell, vx, vy, sz, sz, tick * 0.08, 1);
    } else if (rf >= 58 && rf < 116 && hasSfx) {
      // ATO 2 (58..116): Rajada Gravitacional horizontal (Row 1: 0..3) conectando o Singularidade ao Buraco Negro!
      const bhCell = rf < 104 ? 6 : 7; // célula 7 = núcleo branco-ciano instável prestes a detonar!
      const bhSz = rf < 104 ? 268 + Math.sin(tick * 0.5) * 16 : 295;
      drawSheetCell(ctx, sfx, bhCell, vx, vy, bhSz, bhSz, tick * 0.11, 1);

      // Feixe horizontal cósmico do punho do herói até o Buraco Negro no oponente
      const dir = rs.facing || 1;
      const startX = vx - dir * 215;
      const midX = (startX + vx) * 0.5;
      const beamSpan = Math.max(160, Math.abs(vx - startX) * 1.18);
      const bCell = rf < 64 ? 0 : (rf < 72 ? 1 : (rf < 104 ? 2 : 3));
      drawSheetCell(ctx, sfx, bCell, midX, vy + 6, beamSpan, 175, 0, dir);
    } else if (rf >= 116) {
      // ATO 3 (116+): SUPERNOVA & REALIDADE ESTILHAÇADA (Row 3: 8..11) + Cratera Dimensional no chão!
      const age = rf - 116;
      if (hasVfx) {
        const craterCell = 12 + Math.min(3, Math.floor(age / 7));
        drawSheetCell(ctx, vfx, craterCell, vx, STAGE.floorY - 36, 286, 224, 0, 1);
      }
      if (hasSfx) {
        const snCell = 8 + Math.min(3, Math.floor(age / 6));
        const snSz = 240 + Math.min(180, age * 8.5);
        ctx.globalAlpha = Math.max(0, 1 - Math.max(0, age - 16) / 18);
        drawSheetCell(ctx, sfx, snCell, vx, vy, snSz, snSz, age * 0.03, 1);
      }
    } else if (hasVfx) {
      const orbCell = Math.floor(tick / 3) % 4;
      drawSheetCell(ctx, vfx, orbCell, vx, vy, 210, 210, tick * 0.12, 1);
    }
    ctx.restore();
  }
}

export function drawRosterCloseup(ctx, cw, ch, rs, img) {
  const p = 1 - rs.closeupTimer / Math.max(1, rs.closeupMax);
  const slideIn = Math.min(1, p * 5.2);
  const slideOut = p > 0.82 ? Math.max(0, 1 - (p - 0.82) / 0.18) : 1;
  const ease = 1 - (1 - slideIn) * (1 - slideIn);
  const bandH = ch * 0.56;
  const bandY = ch * 0.19;
  const shiftX = (1 - ease) * cw * 0.34 * rs.facing;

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

  if (img && img._ready) {
    const scale = Math.max((cw * 1.12) / img.width, (bandH * 1.24) / img.height);
    const dw = img.width * scale;
    const dh = img.height * scale;
    ctx.drawImage(img, (cw - dw) * 0.5 + shiftX, bandY + (bandH - dh) * 0.44, dw, dh);
  } else {
    ctx.fillStyle = '#0034D0';
    ctx.fillRect(0, bandY, cw, bandH);
  }
  ctx.restore();

  // Bloco 3D isométrico chapado sem contorno para o letreiro do Especial no close-up
  const sz = Math.max(18, Math.round(ch * 0.072));
  ctx.font = `900 ${sz}px ${BPR_FONT}`;
  const maxW = cw * 0.84;
  const textW = Math.min(maxW, ctx.measureText(rs.banner).width + 36);
  const slabH = Math.max(34, Math.round(sz * 1.44));
  const slabSlope = -0.055;
  const centerY = bandY + bandH - slabH * 0.15;

  ctx.save();
  ctx.translate(cw * 0.5, centerY);
  drawBpr3DBlock(ctx, -textW * 0.5, -slabH * 0.5 - (textW * 0.5) * slabSlope, textW, slabH, 7, 6, '#FD0002', '#D70101', '#BE0000', slabSlope);
  ctx.transform(1, slabSlope, 0, 1, 0, 0);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#F6F7F2';
  ctx.fillText(rs.banner, 0, 1, textW - 20);
  ctx.restore();
  ctx.restore();
}

export function drawMallipeSpecialClosesOverlay(ctx, cw, ch, rs, tick, assets) {
  if (!rs || rs.pid !== 'MALLIPE' || rs.frame < 42) return;
  const imgs = [
    assets && assets.mallipeSpClose1Img,
    assets && assets.mallipeSpClose2Img,
    assets && assets.mallipeSpClose3Img
  ];
  const rel = rs.frame - 42;
  const idx = rel < 28 ? 0 : rel < 56 ? 1 : 2;
  const img = imgs[idx];
  if (!img || !img._ready) return;

  const localFrame = idx === 0 ? rel : idx === 1 ? rel - 28 : rel - 56;
  ctx.save();
  const scale = Math.max(cw / img.width, ch / img.height);
  const dw = img.width * scale;
  const dh = img.height * scale;
  ctx.drawImage(img, (cw - dw) * 0.5, (ch - dh) * 0.5, dw, dh);

  if (localFrame < 5) {
    ctx.fillStyle = `rgba(246, 247, 242, ${(1 - localFrame / 5) * 0.72})`;
    ctx.fillRect(0, 0, cw, ch);
  }
  ctx.restore();
}

export function drawJaneralSelfieOverlay(ctx, cw, ch, rs, tick, img, sheetImg = null) {
  if (rs.pid !== 'JANERAL' || rs.frame < 314) return;
  const expFrame = rs.frame - 314;

  ctx.save();
  // 1) EXPLOSÃO NUCLEAR REAL EM SPRITE SHEET 5×5 (25 FRAMES, 100% IMUNE A BUG DE <video> NO MOBILE!)
  if (sheetImg && sheetImg._ready && sheetImg.naturalWidth > 0) {
    const cols = 5;
    const rows = 5;
    const totalCells = cols * rows;
    const idx = Math.min(totalCells - 1, Math.max(0, Math.floor((expFrame / 110) * totalCells)));
    const col = idx % cols;
    const row = Math.floor(idx / cols);
    const cellW = sheetImg.naturalWidth / cols;
    const cellH = sheetImg.naturalHeight / rows;
    ctx.drawImage(sheetImg, col * cellW, row * cellH, cellW, cellH, 0, 0, cw, ch);
  } else {
    ctx.fillStyle = '#e86a18';
    ctx.fillRect(0, 0, cw, ch);
  }

  // 2) Selfie do Janeral de farda + Luly de óculos estrelinha entra 0.45s depois na frente da nuvem cogumelo!
  if (expFrame >= 26 && img && img._ready) {
    const enter = Math.min(1, (expFrame - 26) / 12);
    const ease = 1 - (1 - enter) * (1 - enter);
    const bob = Math.sin(tick * 0.24) * 3.0;
    const targetH = ch * 0.72;
    const targetW = targetH * (img.width / img.height);
    ctx.drawImage(img, -targetW * 0.02, ch - targetH * ease + bob + 4, targetW, targetH);
  }

  if (rs.shutterFlash > 0) {
    ctx.fillStyle = `rgba(255, 253, 245, ${(rs.shutterFlash / 18) * 0.88})`;
    ctx.fillRect(0, 0, cw, ch);
  }
  ctx.restore();
}

// =========================================================================
// 8. ETAPA 8 — FINALIZAÇÕES "EXPLODE" EM XILOGRAVURA 3-CORES DE ALTO CONTRASTE!
// Cache Zero-GC: converte o retrato HD oficial de cada lutador UMA única vez
// para a estética exata de pôster underground (#b82630 vermelho + #100e18 preto + #56c4e8 ciano)!
// =========================================================================
const WOODCUT_CACHE = new Map();

function getWoodcutPoster(key, img) {
  if (!img || !img._ready) return null;
  if (WOODCUT_CACHE.has(key)) return WOODCUT_CACHE.get(key);

  const w = 360;
  const h = Math.max(120, Math.round((img.height / Math.max(1, img.width)) * w));
  const off = document.createElement('canvas');
  off.width = w;
  off.height = h;
  const octx = off.getContext('2d');
  octx.drawImage(img, 0, 0, w, h);

  try {
    const idata = octx.getImageData(0, 0, w, h);
    const d = idata.data;
    for (let i = 0; i < d.length; i += 4) {
      if (d[i + 3] < 24) continue;
      // Luminância perceptual -> 3 cores chapadas de gravura underground!
      const lum = d[i] * 0.299 + d[i + 1] * 0.587 + d[i + 2] * 0.114;
      if (lum < 92) {
        // Preto nanquim (#100e18)
        d[i] = 16; d[i + 1] = 14; d[i + 2] = 24;
      } else if (lum < 172) {
        // Vermelho pôster (#b82630)
        d[i] = 184; d[i + 1] = 38; d[i + 2] = 48;
      } else {
        // Ciano elétrico de destaque (#56c4e8)
        d[i] = 86; d[i + 1] = 196; d[i + 2] = 232;
      }
      d[i + 3] = 255;
    }
    octx.putImageData(idata, 0, 0);
  } catch (_) {
    // Fallback seguro caso o canvas seja tainted
  }

  WOODCUT_CACHE.set(key, off);
  return off;
}

function getExplodeSceneImg(pid, assets) {
  if (!assets) return null;
  // Cenas dedicadas desenhadas pela Fiona (prioridade absoluta — sem zoom no rosto!)
  if (pid === 'LULY' && assets.lulaMarombaExplodeImg && assets.lulaMarombaExplodeImg._ready) {
    return { img: assets.lulaMarombaExplodeImg, nativeColor: true };
  }
  if (pid === 'PYX_KARAMELO' && assets.pyxKarameloExplodeImg && assets.pyxKarameloExplodeImg._ready) {
    return { img: assets.pyxKarameloExplodeImg, nativeColor: true };
  }
  if (pid === 'GOSTOSO_DA_PAULISTA' && assets.gostosoExplodeImg && assets.gostosoExplodeImg._ready) {
    return { img: assets.gostosoExplodeImg, nativeColor: true };
  }
  if (pid === 'JANERAL' && assets.janeralExplodeImg && assets.janeralExplodeImg._ready) {
    return { img: assets.janeralExplodeImg, nativeColor: true };
  }
  if (pid === 'NAMASTREZE' && assets.namastrezeExplodeImg && assets.namastrezeExplodeImg._ready) {
    return { img: assets.namastrezeExplodeImg, nativeColor: true };
  }
  if (pid === 'FATIMA' && assets.fatimaExplodeImg && assets.fatimaExplodeImg._ready) {
    return { img: assets.fatimaExplodeImg, nativeColor: true };
  }
  // Fallback temporário estático em xilogravura 3-cores (enquanto chegam as cenas da Fiona restantes)
  if (pid === 'GOSTOSO_DA_PAULISTA') return { img: assets.fazolSlingBgImg || assets.fazolCloseupImg, nativeColor: false };
  if (pid === 'JANERAL') return { img: assets.janeralCloseupImg, nativeColor: false };
  if (pid === 'NAMASTREZE') return { img: assets.namastrezeCloseupImg, nativeColor: false };
  if (pid === 'FATIMA') return { img: assets.fatimaCloseupImg, nativeColor: false };
  return { img: assets.fazolSlingBgImg || assets.fazolCloseupImg, nativeColor: false };
}

export function drawExplodeFinisher(ctx, cw, ch, ex, tick, assets) {
  if (!ex || !ex.active) return;
  const t = ex.timer;

  ctx.save();

  // =========================================================================
  // MINI TEATRINHO 1: MALLIPE — 3 QUADROS NA CAMA (Deitando -> Abraçando -> Puxando Abajur *CLICK!*)
  // -> BLACKOUT "CENSURA NUNCA MAIS" -> A LUZ ACENDE NO CLOSE DO BEIJÃO!!
  // =========================================================================
  if (ex.pid === 'MALLIPE') {
    const phase = t < 135 ? 'bed' : (t < 199 ? 'blackout' : 'kissReveal');
    ctx.fillStyle = '#0A142E';
    ctx.fillRect(0, 0, cw, ch);

    if (phase === 'bed') {
      // 3 quadros sequenciais
      let img = assets && assets.mallipeExplodeImg;
      if (t < 45 && assets && assets.mallipeExplode1Img && assets.mallipeExplode1Img._ready) {
        img = assets.mallipeExplode1Img;
      } else if (t >= 45 && t < 90 && assets && assets.mallipeExplode2Img && assets.mallipeExplode2Img._ready) {
        img = assets.mallipeExplode2Img;
      } else if (t >= 90 && assets && assets.mallipeExplode3Img && assets.mallipeExplode3Img._ready) {
        img = assets.mallipeExplode3Img;
      }
      if (img && img._ready) {
        const scale = Math.max(cw / img.width, ch / img.height);
        const dw = img.width * scale;
        const dh = img.height * scale;
        ctx.drawImage(img, (cw - dw) * 0.5, (ch - dh) * 0.5, dw, dh);
      }

      // Piscada da luz do abajur no frame 118+ quando ele puxa a cordinha (*CLICK!*)
      const lampFlicker = t >= 118 && t % 4 < 2;
      if (lampFlicker) {
        ctx.fillStyle = 'rgba(10, 20, 46, 0.58)';
        ctx.fillRect(0, 0, cw, ch);
      } else if (t < 118) {
        ctx.fillStyle = `rgba(254, 213, 1, ${0.10 + Math.sin(tick * 0.35) * 0.04})`;
        fillCircle(ctx, cw * 0.14, ch * 0.34, ch * 0.24);
      }

      // Selo 3D sem contorno "*CLICK!*" bem na cordinha do abajur!
      if (t >= 116) {
        const cW = 104;
        const cH = 34;
        const cSlope = -0.07;
        ctx.save();
        ctx.translate(cw * 0.19, ch * 0.46);
        drawBpr3DBlock(ctx, -cW * 0.5, -cH * 0.5 - (cW * 0.5) * cSlope, cW, cH, 5, 4, '#FED501', '#F1B600', '#DF9A00', cSlope);
        ctx.transform(1, cSlope, 0, 1, 0, 0);
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = `900 ${Math.max(18, Math.round(ch * 0.064))}px ${BPR_FONT}`;
        ctx.fillStyle = '#FD0002';
        ctx.fillText('*CLICK!*', 0, 1, cW - 12);
        ctx.restore();
      }
    } else if (phase === 'blackout') {
      // BLACKOUT TOTAL: bloco 3D isométrico "CENSURA NUNCA MAIS"
      const pop = Math.min(1, (t - 135) / 10);
      const pulse = Math.sin(tick * 0.28) * 0.025;

      for (let i = 0; i < 6; i++) {
        const hx = cw * (0.16 + i * 0.135);
        const hy = ch * (i % 2 === 0 ? 0.24 : 0.76) + Math.sin(tick * 0.16 + i) * 6;
        ctx.fillStyle = i % 2 === 0 ? 'rgba(253, 0, 2, 0.42)' : 'rgba(254, 213, 1, 0.38)';
        drawHeartShape(ctx, hx, hy, 16); ctx.fill();
      }

      ctx.save();
      ctx.translate(cw * 0.5, ch * 0.48);
      ctx.scale(0.86 + pop * 0.14 + pulse, 0.86 + pop * 0.14 + pulse);
      const sz = Math.max(28, Math.round(ch * 0.10));
      const bW = Math.min(cw * 0.86, 480);
      const bH = Math.max(54, Math.round(sz * 1.48));
      const bSlope = -0.06;
      drawBpr3DBlock(ctx, -bW * 0.5, -bH * 0.5 - (bW * 0.5) * bSlope, bW, bH, 9, 8, '#FD0002', '#D70101', '#BE0000', bSlope);
      ctx.save();
      ctx.transform(1, bSlope, 0, 1, 0, 0);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = `900 ${sz}px ${BPR_FONT}`;
      ctx.fillStyle = '#0A142E';
      ctx.fillText('CENSURA NUNCA MAIS', 3, 4, bW - 24);
      ctx.fillStyle = '#F6F7F2';
      ctx.fillText('CENSURA NUNCA MAIS', 0, 1, bW - 24);
      ctx.restore();

      const kW = 240;
      const kH = 26;
      const ky = bH * 0.5 + 16;
      drawBpr3DBlock(ctx, -kW * 0.5, ky - kH * 0.5 - (kW * 0.5) * bSlope, kW, kH, 4, 4, '#0034D0', '#002EB2', '#002497', bSlope);
      ctx.save();
      ctx.translate(0, ky);
      ctx.transform(1, bSlope, 0, 1, 0, 0);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = `900 ${Math.max(13, Math.round(ch * 0.040))}px ${BPR_FONT}`;
      ctx.fillStyle = '#FED501';
      ctx.fillText('★ EXPLODE!! — MALLIPE ★', 0, 1, kW - 14);
      ctx.restore();
      ctx.restore();
    } else {
      // A LUZ ACENDE!! CLOSE DO BEIJÃO EM TELA CHEIA!
      const img = assets && assets.mallipeSpClose1Img;
      const zoom = 1.0 + Math.min(0.06, (t - 199) * 0.0008);
      if (img && img._ready) {
        const scale = Math.max(cw / img.width, ch / img.height) * zoom;
        const dw = img.width * scale;
        const dh = img.height * scale;
        ctx.drawImage(img, (cw - dw) * 0.5, (ch - dh) * 0.5, dw, dh);
      }

      if (t < 208) {
        const fa = Math.max(0, 1 - (t - 199) / 9);
        ctx.fillStyle = `rgba(246, 247, 242, ${fa * 0.85})`;
        ctx.fillRect(0, 0, cw, ch);
      }

      // Selo 3D discreto no rodapé sem contorno!
      ctx.save();
      ctx.translate(cw * 0.5, ch * 0.88);
      const sz = Math.max(18, Math.round(ch * 0.060));
      const fW = Math.min(cw * 0.72, 340);
      const fH = Math.max(30, Math.round(sz * 1.42));
      const fSlope = -0.05;
      drawBpr3DBlock(ctx, -fW * 0.5, -fH * 0.5 - (fW * 0.5) * fSlope, fW, fH, 5, 5, '#FD0002', '#D70101', '#BE0000', fSlope);
      ctx.transform(1, fSlope, 0, 1, 0, 0);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = `900 ${sz}px ${BPR_FONT}`;
      ctx.fillStyle = '#F6F7F2';
      ctx.fillText('CENSURA NUNCA MAIS! ♥', 0, 1, fW - 20);
      ctx.restore();
    }

    if (t >= 135 && t < 138) {
      ctx.fillStyle = 'rgba(246, 247, 242, 0.25)';
      ctx.fillRect(0, 0, cw, ch);
    }

    ctx.restore();
    return;
  }

  // =========================================================================
  // MINI TEATRINHO PADRÃO EXPLODE: CENA ESTÁTICA DA FIONA + BLOCO 3D SEM CONTORNO!
  // =========================================================================
  ctx.fillStyle = '#0A142E';
  ctx.fillRect(0, 0, cw, ch);

  const shakeMag = t < 16 ? (1 - t / 16) * 11 : 0;
  const shakeX = shakeMag ? (Math.random() - 0.5) * shakeMag * 2 : 0;
  const shakeY = shakeMag ? (Math.random() - 0.5) * shakeMag * 2 : 0;

  const scene = getExplodeSceneImg(ex.pid, assets);
  if (scene && scene.img && scene.img._ready) {
    const drawTarget = scene.nativeColor ? scene.img : (getWoodcutPoster(ex.pid, scene.img) || scene.img);
    const scale = Math.max(cw / drawTarget.width, ch / drawTarget.height);
    const dw = drawTarget.width * scale;
    const dh = drawTarget.height * scale;
    ctx.drawImage(drawTarget, (cw - dw) * 0.5 + shakeX, (ch - dh) * 0.5 + shakeY, dw, dh);
  }

  const spA = Math.sin(tick * 0.35) * 3;
  ctx.fillStyle = '#FED501';
  drawFourPointSparkle(ctx, cw * 0.09, ch * 0.16, 11 + spA); ctx.fill();
  ctx.fillStyle = '#01B51E';
  drawFourPointSparkle(ctx, cw * 0.90, ch * 0.80, 12 - spA); ctx.fill();

  // Bloco 3D isométrico sem contorno no lugar do balão pontiagudo com borda preta!
  const popIn = Math.min(1, t / 8);
  const popScale = 0.78 + popIn * 0.22;
  const bx = cw * 0.76;
  const by = ch * 0.17;
  const bw = Math.min(cw * 0.40, 254);
  const bh = Math.min(ch * 0.18, 72);
  const bSlope = -0.06;
  ctx.save();
  ctx.translate(bx, by);
  ctx.scale(popScale, popScale);
  drawBpr3DBlock(ctx, -bw * 0.5, -bh * 0.5 - (bw * 0.5) * bSlope, bw, bh, 7, 6, '#0034D0', '#002EB2', '#002497', bSlope);

  // Kicker amarelo 3D "★ EXPLODE!! ★"
  const kw = Math.min(bw * 0.68, 134);
  const kh = 20;
  const kTopY = -bh * 0.5 - (bw * 0.5) * bSlope - kh + 2;
  drawBpr3DBlock(ctx, -bw * 0.5 + 10, kTopY + 10 * bSlope, kw, kh, 4, 3.5, '#FED501', '#F1B600', '#DF9A00', bSlope);
  ctx.save();
  ctx.translate(-bw * 0.5 + 10, kTopY + 10 * bSlope);
  ctx.transform(1, bSlope, 0, 1, 0, 0);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#FD0002';
  ctx.font = `900 ${Math.max(11, Math.round(ch * 0.028))}px ${BPR_FONT}`;
  ctx.fillText('★ EXPLODE!! ★', kw * 0.5, kh * 0.54, kw - 12);
  ctx.restore();

  ctx.save();
  ctx.transform(1, bSlope, 0, 1, 0, 0);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#F6F7F2';
  ctx.font = `900 ${Math.max(16, Math.round(ch * 0.052))}px ${BPR_FONT}`;
  ctx.fillText(ex.quote || 'EXPLODE!!', 0, 2, bw - 22);
  ctx.restore();
  ctx.restore();

  // Flash inicial de impacto
  if (t < 7) {
    ctx.fillStyle = `rgba(246, 247, 242, ${(1 - t / 7) * 0.85})`;
    ctx.fillRect(0, 0, cw, ch);
  }

  ctx.restore();
}
