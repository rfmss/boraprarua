// Bora Pra Rua — Rigs Especiais do Elenco (Namastreze, Pyx & Karamelo, Mallipe, Fatima),
// Projéteis Exclusivos, Especiais Cinematográficos e Finalizações EXPLODE (Zero-GC, 100% Cel-Shaded!)

import { STAGE } from './constants.js';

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
  const hover = Math.sin(tick * 0.11) * 4.8;
  const breath = Math.sin(tick * 0.08) * 1.4;
  const isVictory = fighter.state === 'VICTORY';
  const ext = getMoveExt(fighter);
  const attacking = fighter.state === 'ATTACK' && fighter.currentMove;
  const tpFlash = fighter.teleportFlash > 0 ? fighter.teleportFlash / 10 : 0;

  ctx.save();

  // A) STAND / BUSTO GUERREIRO AZUL ESPIRITUAL (ESCULPIDO, MUSCULOSO, ARTICULADO — ZERO BONECO DE NEVE!)
  const auraAlpha = attacking ? 0.90 : isVictory ? 0.68 : 0.24 + Math.sin(tick * 0.09) * 0.06;
  const pose = attacking ? fighter.currentMove.pose : 'idle';
  const auraReach = attacking ? Math.max(0, ext) : isVictory ? 0.45 : 0.12;
  const isKick = pose && (pose.includes('kick') || pose === 'sweep' || pose === 'airKick' || pose === 'tatsumaki');
  const isUpper = pose === 'uppercut' || pose === 'shoryuken';

  ctx.save();
  ctx.translate(10 + auraReach * 28, -96 + hover * 0.55 - (isUpper ? auraReach * 34 : 0));
  ctx.globalAlpha = auraAlpha;

  // Halo espiritual azul-elétrico atrás do Stand
  ctx.fillStyle = 'rgba(30, 118, 255, 0.26)';
  fillEllipse(ctx, 8, -14, 62 + auraReach * 20, 74, 0);

  // Silhueta do Busto Guerreiro Espiritual (Passada 1: contorno azul-marinho profundo)
  const drawStandBust = (pad) => {
    // Torso heroico em V (peitoral largo -> cintura espiritual que dissolve em névoa)
    ctx.beginPath();
    ctx.moveTo(-40 - pad, -32 - pad * 0.5);
    ctx.quadraticCurveTo(0, -48 - pad, 42 + pad, -30 - pad * 0.5);
    ctx.quadraticCurveTo(36 + pad, 6, 18 + pad, 34 + pad);
    ctx.lineTo(0, 48 + pad);
    ctx.lineTo(-20 - pad, 32 + pad);
    ctx.quadraticCurveTo(-38 - pad, 4, -40 - pad, -32 - pad * 0.5);
    ctx.closePath();
    ctx.fill();
    // Ombros deltoides esculpidos
    fillCircle(ctx, -34, -22, 18 + pad);
    fillCircle(ctx, 34, -22, 18 + pad);
    // Pescoço forte + cabeça guerreira + crista espiritual / coque flamejante
    fillBridge(ctx, 0, -42, 11 + pad, 2, -62, 10 + pad);
    fillEllipse(ctx, 3, -68, 19 + pad, 22 + pad, 0.04);
    ctx.beginPath();
    ctx.moveTo(-12 - pad, -84);
    ctx.quadraticCurveTo(-2, -112 - pad, 10 + pad, -96);
    ctx.quadraticCurveTo(18 + pad, -88, 14 + pad, -78);
    ctx.closePath();
    ctx.fill();
  };

  const drawStandArm = (pad) => {
    if (!attacking) return;
    const shX = 32;
    const shY = -22;
    const fistX = 48 + auraReach * (isKick ? 78 : 88);
    const fistY = isUpper ? -76 - auraReach * 38 : isKick ? 26 : -22 + Math.sin(tick * 0.4) * 4;
    const elbX = (shX + fistX) * 0.46;
    const elbY = (shY + fistY) * 0.5 + (isUpper ? 24 : 18);
    const fistR = 19 + auraReach * 15;
    fillBridge(ctx, shX, shY, 11.5 + pad, elbX, elbY, 10.2 + pad);
    fillBridge(ctx, elbX, elbY, 10.2 + pad, fistX - 6, fistY, 9.0 + pad);
    fillEllipse(ctx, fistX, fistY, fistR + pad, fistR * 0.90 + pad, isUpper ? -0.4 : 0.08);
  };

  // Passada 1 unificada (contorno externo azul-marinho único do Busto + Braço — ZERO costura no ombro!)
  ctx.fillStyle = '#0a205c';
  drawStandBust(4.0);
  drawStandArm(3.8);

  // Passada 2 unificada (preenchimento azul elétrico contínuo!)
  ctx.fillStyle = '#1b66f2';
  drawStandBust(0);
  ctx.fillStyle = '#2478ff';
  drawStandArm(0);

  // Cel-shading duotone ciano do guerreiro espiritual (peitoral, clavícula, ombros e rosto esculpido!)
  ctx.fillStyle = '#0e3c9c';
  fillEllipse(ctx, -26, -12, 14, 28, -0.14);
  fillEllipse(ctx, -8, 14, 15, 22, 0.1);
  ctx.fillStyle = '#6ecbff';
  // Peitoral iluminado + deltoide dianteiro
  fillEllipse(ctx, 14, -24, 15, 11, -0.12);
  fillEllipse(ctx, 36, -26, 10, 12, 0.22);
  fillEllipse(ctx, 11, -74, 8, 9, -0.1);
  // Olhos luminosos intensos + sobrancelha heroica
  ctx.fillStyle = '#eef8ff';
  ctx.beginPath();
  ctx.moveTo(4, -71); ctx.lineTo(13, -69); ctx.lineTo(11, -66); ctx.lineTo(5, -67); ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(16, -69); ctx.lineTo(22, -71); ctx.lineTo(21, -67); ctx.lineTo(16, -66); ctx.closePath(); ctx.fill();

  // Brilho ciano + rastro cinético no punhão quando ataca!
  if (attacking) {
    const fistX = 48 + auraReach * (isKick ? 78 : 88);
    const fistY = isUpper ? -76 - auraReach * 38 : isKick ? 26 : -22 + Math.sin(tick * 0.4) * 4;
    const fistR = 19 + auraReach * 15;
    ctx.fillStyle = 'rgba(120, 218, 255, 0.36)';
    fillEllipse(ctx, fistX - 16, fistY, 32 + auraReach * 16, fistR * 0.80, isUpper ? -0.6 : 0);
    ctx.fillStyle = '#9be2ff';
    fillEllipse(ctx, fistX + fistR * 0.22, fistY - fistR * 0.22, fistR * 0.46, fistR * 0.32, -0.2);
    fillCircle(ctx, fistX + fistR * 0.50, fistY - fistR * 0.10, fistR * 0.20);
    fillCircle(ctx, fistX + fistR * 0.50, fistY + fistR * 0.20, fistR * 0.18);
  }
  ctx.restore();

  // B) BRILHO DE TELEPORTE QUANDO ELE MUDA DE LUGAR NO CENÁRIO!
  if (tpFlash > 0.02) {
    ctx.save();
    ctx.globalAlpha = tpFlash * 0.78;
    ctx.fillStyle = '#4cb8ff';
    fillEllipse(ctx, 0, -76 + hover, 56 * (1.2 - tpFlash * 0.3), 86, 0);
    ctx.fillStyle = '#eef8ff';
    fillEllipse(ctx, 0, -76 + hover, 26, 70, 0);
    ctx.restore();
  }

  // C) CORPO DO NAMASTREZE — ESCALA 1.24× COM SILHUETA EXTERNA ÚNICA (ZERO STROKES INTERNOS!)
  ctx.save();
  ctx.translate(0, -16 + hover);
  ctx.scale(1.24, 1.24);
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

  // 5. Na Pose de Vitória: faixa brilhante "LULYSTÊ!!" acima da cabeça!
  if (isVictory) {
    ctx.textAlign = 'center';
    ctx.font = '900 italic 19px system-ui, sans-serif';
    ctx.lineWidth = 4.5;
    ctx.strokeStyle = outline;
    ctx.strokeText('LULYSTÊ!!', 0, -126);
    ctx.fillStyle = '#75d6ff';
    ctx.fillText('LULYSTÊ!!', 0, -126);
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

export function drawDefeatedEagle(ctx, x, y, scale = 1, rot = 0) {
  const outline = '#22121f';
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.scale(scale, scale);

  const drawEagleShape = (pad) => {
    fillEllipse(ctx, -26, -8, 20 + pad, 8.5 + pad, -0.22);
    fillEllipse(ctx, 26, -8, 20 + pad, 8.5 + pad, 0.22);
    fillEllipse(ctx, 0, -10, 24 + pad, 12 + pad, 0);
    fillCircle(ctx, 22, -14, 10.5 + pad);
  };

  ctx.fillStyle = outline;
  drawEagleShape(3.2);

  ctx.fillStyle = '#6e492c';
  fillEllipse(ctx, -26, -8, 19, 7.5, -0.22);
  fillEllipse(ctx, 26, -8, 19, 7.5, 0.22);
  ctx.fillStyle = '#5c3b22';
  fillEllipse(ctx, 0, -10, 23, 11.5, 0);
  ctx.fillStyle = '#f2f4f8';
  fillCircle(ctx, 22, -14, 10.2);

  // Bico amarelo caído
  ctx.fillStyle = '#f2b824';
  ctx.beginPath();
  ctx.moveTo(29, -17);
  ctx.lineTo(42, -12);
  ctx.lineTo(29, -9);
  ctx.closePath();
  ctx.fill();
  // Olho X cartunesco
  ctx.strokeStyle = outline;
  ctx.lineWidth = 2.0;
  ctx.beginPath();
  ctx.moveTo(20, -17); ctx.lineTo(25, -12);
  ctx.moveTo(25, -17); ctx.lineTo(20, -12);
  ctx.stroke();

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
// 5. PROJÉTEIS EXCLUSIVOS DO ELENCO (JANERAL, NAMASTREZE, PYX, MALLIPE, FATIMA!)
// =========================================================================
export function drawSpecialProjectile(ctx, proj, tick) {
  const outline = '#22121f';
  ctx.save();
  ctx.translate(proj.x, proj.y);

  if (proj.kind === 'janeralBubble') {
    const txt = proj.label || 'FAKE NEWS!';
    const w = Math.max(108, txt.length * 10.5 + 24);
    const h = 36;
    ctx.fillStyle = outline;
    drawRoundedRect(ctx, -w * 0.5 - 3, -h * 0.5 - 3, w + 6, h + 6, 12);
    ctx.fill();
    ctx.fillStyle = txt.includes('FAKE') ? '#f7c33c' : txt.includes('BANDIDO') ? '#e52432' : '#f5f7fa';
    drawRoundedRect(ctx, -w * 0.5, -h * 0.5, w, h, 9);
    ctx.fill();
    ctx.fillStyle = txt.includes('BANDIDO') ? '#f5f7fa' : '#1b1420';
    ctx.font = '900 italic 13px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(txt, 0, 1);
    ctx.restore();
    return true;
  }

  if (proj.kind === 'ateTeuPai') {
    const pulse = Math.sin(tick * 0.6) * 4;
    ctx.fillStyle = 'rgba(46, 134, 255, 0.35)';
    fillCircle(ctx, 0, 0, 32 + pulse);
    ctx.fillStyle = outline;
    drawRoundedRect(ctx, -64, -18, 128, 36, 14); ctx.fill();
    ctx.fillStyle = '#1b64f2';
    drawRoundedRect(ctx, -60, -14, 120, 28, 11); ctx.fill();
    ctx.fillStyle = '#fff5c8';
    ctx.font = '900 italic 13px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('ATÉ TEU PAI!', 0, 1);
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
  const shakeX = Math.sin(tick * 1.6) * 2.5;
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
// 7. CINEMÁTICAS DOS ESPECIAIS DOS 5 NOVOS LUTADORES (BACKDROP + ARENA + OVERLAY!)
// =========================================================================
function drawHeartShape(ctx, cx, cy, size) {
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

// Objetos cel-shaded reais de redes sociais para a avalanche do Janeral (coração, like 👍, chat, share, hashtag!)
function drawSocialAvalancheItem(ctx, kind, seed, outline) {
  if (kind === 0) {
    // Coração vermelho 3D cel-shaded
    ctx.fillStyle = outline;
    drawHeartShape(ctx, 0, 0, 22); ctx.fill();
    ctx.fillStyle = '#e52432';
    drawHeartShape(ctx, 0, 0, 18.5); ctx.fill();
    ctx.fillStyle = '#ff6b78';
    fillEllipse(ctx, -6, -5, 4.5, 2.8, -0.5);
    return;
  }
  if (kind === 1) {
    // Botão azul de Like com polegar 👍 desenhado em vetor limpo!
    ctx.fillStyle = outline;
    fillCircle(ctx, 0, 0, 22);
    ctx.fillStyle = '#1b74e4';
    fillCircle(ctx, 0, 0, 18.5);
    ctx.fillStyle = '#4d9bff';
    fillEllipse(ctx, -5, -8, 8, 4.5, -0.35);
    // Polegar branco estilizado
    ctx.fillStyle = '#f5f7fa';
    drawRoundedRect(ctx, -10, -2, 6, 12, 2); ctx.fill();
    drawRoundedRect(ctx, -2, -3, 13, 13, 3.5); ctx.fill();
    drawRoundedRect(ctx, -1, -12, 6, 11, 2.5); ctx.fill();
    return;
  }
  if (kind === 2) {
    // Balãozinho de chat/comentário com pontinha + linhas de mensagem!
    ctx.fillStyle = outline;
    drawRoundedRect(ctx, -26, -16, 52, 28, 9); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-14, 10); ctx.lineTo(-22, 21); ctx.lineTo(-4, 10); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#f5f7fa';
    drawRoundedRect(ctx, -23, -13, 46, 22, 7); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-13, 7); ctx.lineTo(-19, 16); ctx.lineTo(-5, 7); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#1b74e4';
    drawRoundedRect(ctx, -16, -7, 30, 4, 2); ctx.fill();
    ctx.fillStyle = '#9aa6bd';
    drawRoundedRect(ctx, -16, 0, 22, 4, 2); ctx.fill();
    return;
  }
  if (kind === 3) {
    // Botão de Compartilhar verde-esmeralda com seta curva!
    ctx.fillStyle = outline;
    drawRoundedRect(ctx, -24, -16, 48, 32, 12); ctx.fill();
    ctx.fillStyle = '#18a84b';
    drawRoundedRect(ctx, -21, -13, 42, 26, 9); ctx.fill();
    ctx.fillStyle = '#f5f7fa';
    ctx.beginPath();
    ctx.moveTo(12, -1);
    ctx.lineTo(1, -10);
    ctx.lineTo(1, -4);
    ctx.quadraticCurveTo(-11, -4, -12, 8);
    ctx.quadraticCurveTo(-7, 2, 1, 2);
    ctx.lineTo(1, 8);
    ctx.closePath();
    ctx.fill();
    return;
  }
  // Tag viral dourada (#EXPLODE / #13 / #LULY)
  const tags = ['#EXPLODE', '#13', '#BORA!!'];
  const txt = tags[seed % tags.length];
  ctx.fillStyle = outline;
  drawRoundedRect(ctx, -34, -15, 68, 30, 10); ctx.fill();
  ctx.fillStyle = '#f7c33c';
  drawRoundedRect(ctx, -31, -12, 62, 24, 8); ctx.fill();
  ctx.fillStyle = '#ffea94';
  ctx.fillRect(-26, -10, 52, 5);
  ctx.fillStyle = '#1b1420';
  ctx.font = '900 italic 11px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(txt, 0, 1);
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
      ctx.fillStyle = isLit ? '#ffffff' : palette[(row * 3 + col + 12) % palette.length];
      ctx.fillRect(x0 + 1, y0 + 1, w - 1.8, h - 1.8);
    }
  }
  // Sombreamento esférico cel-shaded na lateral esquerda/inferior
  ctx.fillStyle = 'rgba(25, 22, 48, 0.34)';
  ctx.beginPath();
  ctx.arc(-r * 0.28, r * 0.25, r * 1.05, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255, 255, 255, 0.48)';
  fillEllipse(ctx, -r * 0.34, -r * 0.36, r * 0.36, r * 0.20, -0.5);
  ctx.restore();

  // Estrelinhas de reflexo piscando na borda do globo
  ctx.fillStyle = '#ffffff';
  drawFourPointSparkle(ctx, -r * 0.55, -r * 0.45, 9 + Math.sin(tick * 0.4) * 3); ctx.fill();
  ctx.fillStyle = '#ffe878';
  drawFourPointSparkle(ctx, r * 0.62, r * 0.28, 7 + Math.cos(tick * 0.35) * 2.5); ctx.fill();
  ctx.fillStyle = '#5eeeff';
  drawFourPointSparkle(ctx, r * 0.32, -r * 0.62, 6.5); ctx.fill();

  ctx.restore();
}

// Figura articulada marchando com burca azul-celeste plissada e cartaz com mastro real (Fatima!)
function drawMarchingWoman(ctx, x, y, opts) {
  const { scale, bodyCol, shadeCol, lightCol, signText, sway, outline } = opts;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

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
    // Pista de patinação anos 80 em perspectiva + holofotes disco coloridos atrás da dupla!
    const cx = rs.targetX;
    const ballY = Math.min(STAGE.floorY - 238, -80 + rs.frame * 16);

    ctx.save();
    // Pista neon no chão (grade synthwave magenta/ciano em perspectiva)
    ctx.fillStyle = 'rgba(22, 12, 42, 0.72)';
    ctx.fillRect(-260, STAGE.floorY - 24, STAGE.width + 520, 160);
    ctx.strokeStyle = 'rgba(56, 228, 255, 0.55)';
    ctx.lineWidth = 2.5;
    for (let i = -7; i <= 7; i++) {
      ctx.beginPath();
      ctx.moveTo(STAGE.width * 0.5 + i * 70, STAGE.floorY - 24);
      ctx.lineTo(STAGE.width * 0.5 + i * 165, STAGE.floorY + 120);
      ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(255, 72, 196, 0.65)';
    for (let r = 0; r < 4; r++) {
      const ly = STAGE.floorY - 12 + r * 26;
      ctx.beginPath(); ctx.moveTo(-260, ly); ctx.lineTo(STAGE.width + 260, ly); ctx.stroke();
    }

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
}

// =========================================================================
// 7B. ELEMENTOS DE ARENA DOS ESPECIAIS (EM PRIMEIRO PLANO!)
// =========================================================================
export function drawRosterSuperArena(ctx, rs, dummy, tick, assets) {
  const outline = '#22121f';

  if (rs.pid === 'JANERAL') {
    // Avalanche REAL de corações, polegares 👍, balões de chat, botões compartilhar e hashtags soterrando o Biro!
    const progress = Math.min(1, rs.frame / 68);
    const pileH = 38 + progress * 124;

    ctx.save();
    for (let i = 0; i < 22; i++) {
      const seed = i * 53 + 7;
      const fallT = Math.min(1, Math.max(0, (rs.frame - i * 1.9) / 18));
      if (fallT <= 0.01) continue;
      const spread = (1 - (i / 22) * 0.42) * 92;
      const ix = rs.targetX + Math.sin(seed) * spread;
      const startY = -80 - (i % 4) * 65;
      const endY = STAGE.floorY - 16 - (i / 22) * pileH;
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

    for (let i = 0; i < 7; i++) {
      const a = tick * 0.13 + (i * Math.PI * 2) / 7;
      const radiusX = 68 + Math.sin(tick * 0.18 + i * 1.4) * 22;
      const gx = rs.targetX + Math.cos(a) * radiusX;
      const gy = STAGE.floorY - 96 + Math.sin(a * 1.4) * 48;
      const tilt = Math.cos(a) * 0.32;
      const sc = 0.86 + (Math.sin(a) + 1) * 0.16;
      drawEtherealSpecter(ctx, gx, gy, sc, tilt, tick, i * 1.7);
    }

    // Mantra místico pulsante "ABRE O SIGILO..."
    const mY = STAGE.floorY - 196 + Math.sin(tick * 0.22) * 5;
    ctx.textAlign = 'center';
    ctx.font = '900 italic 24px system-ui, sans-serif';
    ctx.lineWidth = 6;
    ctx.strokeStyle = '#090716';
    ctx.strokeText('ABRE O SIGILO...', rs.targetX, mY);
    ctx.fillStyle = '#8ad8ff';
    ctx.fillText('ABRE O SIGILO...', rs.targetX, mY);
    ctx.restore();
    return;
  }

  if (rs.pid === 'PYX_KARAMELO') {
    // SUPER-ROBÔ MEGA CACHORRO DE METAL (ESTILO ANIME MECHA!) + RAJADÃO VERDE E AMARELO PULSANTE!
    const mx = rs.heroX;
    const my = STAGE.floorY;
    const dir = rs.facing;
    const beamOn = rs.frame >= 16 && rs.frame < 94;
    const recoil = beamOn ? Math.sin(tick * 1.3) * 3.5 : 0;
    const jawOpen = beamOn ? 0.34 + Math.sin(tick * 0.9) * 0.05 : 0.06;

    ctx.save();
    ctx.translate(mx - recoil, my);
    ctx.scale(dir, 1);

    // Sombra pesada do colosso metálico
    ctx.fillStyle = 'rgba(18, 12, 26, 0.42)';
    fillEllipse(ctx, 4, 4, 92, 16, 0);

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

    // RAJADÃO VERDE E AMARELO MONUMENTAL VIVO (esfera na frente da boca + anéis de energia + núcleo pulsante + raios!)
    if (beamOn) {
      const pulse = Math.sin(tick * 1.45) * 11;
      const bh = 112 + pulse;
      const bx = 114;
      const by = -182;

      // Halo externo translúcido verde
      ctx.fillStyle = 'rgba(22, 184, 72, 0.34)';
      ctx.fillRect(bx, by - bh * 0.68, 920, bh * 1.36);

      // Camada verde-esmeralda com bordas vivas
      ctx.fillStyle = '#16a842';
      ctx.fillRect(bx, by - bh * 0.50, 920, bh);
      // Camada ouro-amarelo vibrante
      ctx.fillStyle = '#f7d426';
      ctx.fillRect(bx, by - bh * 0.30, 920, bh * 0.60);
      // Núcleo branco-creme incandescente
      ctx.fillStyle = '#fffce0';
      ctx.fillRect(bx, by - bh * 0.12, 920, bh * 0.24);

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
    // GLOBO ESPELHADO FACETADO REAL + EXPLOSÃO DE CORAÇÕES NEON NO CLÍMAX DO BEIJO!
    const cx = rs.targetX;
    const ballY = Math.min(STAGE.floorY - 238, -80 + rs.frame * 16);

    ctx.save();
    // Cabo cromado descendo do teto
    ctx.strokeStyle = '#dce8f7';
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(cx, -280); ctx.lineTo(cx, ballY - 34); ctx.stroke();

    // Globo espelhado real com dezenas de facetas cintilantes!
    drawFacetedDiscoBall(ctx, cx, ballY, 36, tick, outline);

    // Clímax do BEIJO NEON (frames 58+): corações cel-shaded estourando + brilho estrelado!
    if (rs.frame >= 58) {
      const k = Math.min(1, (rs.frame - 58) / 16);
      const heartCenterY = STAGE.floorY - 122;

      // 8 corações cel-shaded rosa/ciano flutuando e explodindo ao redor da dupla!
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI * 2) / 8 + tick * 0.04;
        const dist = 38 + k * 96 + Math.sin(tick * 0.25 + i) * 10;
        const hx = (cx + rs.heroX) * 0.5 + Math.cos(a) * dist;
        const hy = heartCenterY + Math.sin(a) * (dist * 0.65) - k * 24;
        const hsz = 13 + (i % 3) * 4;
        ctx.fillStyle = outline;
        drawHeartShape(ctx, hx, hy, hsz + 3); ctx.fill();
        ctx.fillStyle = i % 2 === 0 ? '#ff48b0' : '#38e4ff';
        drawHeartShape(ctx, hx, hy, hsz); ctx.fill();
        ctx.fillStyle = '#ffffff';
        fillEllipse(ctx, hx - hsz * 0.28, hy - hsz * 0.25, hsz * 0.22, hsz * 0.14, -0.5);
      }

      // Letreiro retrô neon pulsante
      ctx.save();
      ctx.translate((cx + rs.heroX) * 0.5, STAGE.floorY - 196);
      const sc = 0.85 + k * 0.22 + Math.sin(tick * 0.35) * 0.04;
      ctx.scale(sc, sc);
      ctx.textAlign = 'center';
      ctx.font = '900 italic 28px system-ui, sans-serif';
      ctx.lineWidth = 6;
      ctx.strokeStyle = outline;
      ctx.strokeText('♥ BEIJO NEON!! ♥', 0, 0);
      ctx.fillStyle = '#ff6ad6';
      ctx.fillText('♥ BEIJO NEON!! ♥', 0, 0);
      ctx.restore();
    }
    ctx.restore();
    return;
  }

  if (rs.pid === 'FATIMA') {
    // MARCHA DAS MULHERES EM 2 CAMADAS DE PROFUNDIDADE (figuras reais com burcas plissadas + cartazes com mastros!)
    const waveX = rs.waveX;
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
        outline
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
        outline
      });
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
  ctx.fillStyle = 'rgba(18, 10, 26, 0.58)';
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
    ctx.fillStyle = '#1b2b4a';
    ctx.fillRect(0, bandY, cw, bandH);
  }
  ctx.restore();

  ctx.strokeStyle = '#f7c33c';
  ctx.lineWidth = Math.max(4, ch * 0.012);
  ctx.beginPath();
  ctx.moveTo(0, bandY + ch * 0.04); ctx.lineTo(cw, bandY - ch * 0.03);
  ctx.moveTo(0, bandY + bandH + ch * 0.04); ctx.lineTo(cw, bandY + bandH - ch * 0.03);
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const sz = Math.max(19, Math.round(ch * 0.078));
  ctx.font = `900 italic ${sz}px system-ui, sans-serif`;
  ctx.lineWidth = 6;
  ctx.strokeStyle = '#22121f';
  ctx.strokeText(rs.banner, cw * 0.5, bandY + bandH - sz * 0.55);
  ctx.fillStyle = '#fff5cc';
  ctx.fillText(rs.banner, cw * 0.5, bandY + bandH - sz * 0.55);
  ctx.restore();
}

export function drawJaneralSelfieOverlay(ctx, cw, ch, rs, tick, img) {
  if (rs.pid !== 'JANERAL' || rs.frame < 58) return;
  const enter = Math.min(1, (rs.frame - 58) / 10);
  const ease = 1 - (1 - enter) * (1 - enter);
  const bob = Math.sin(tick * 0.24) * 3.0;

  ctx.save();
  if (img && img._ready) {
    const targetH = ch * 0.74;
    const targetW = targetH * (img.width / img.height);
    ctx.drawImage(img, -targetW * 0.02, ch - targetH * ease + bob + 4, targetW, targetH);
  }
  if (rs.shutterFlash > 0) {
    ctx.fillStyle = `rgba(255, 253, 245, ${(rs.shutterFlash / 16) * 0.85})`;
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

function getExplodePortraitImg(pid, assets) {
  if (!assets) return null;
  if (pid === 'GOSTOSO_DA_PAULISTA') return assets.fazolCloseupImg;
  if (pid === 'JANERAL') return assets.janeralCloseupImg;
  if (pid === 'NAMASTREZE') return assets.namastrezeCloseupImg;
  if (pid === 'PYX_KARAMELO') return assets.pyxKarameloCloseupImg;
  if (pid === 'MALLIPE') return assets.mallipeCloseupImg;
  if (pid === 'FATIMA') return assets.fatimaCloseupImg;
  return assets.fazolCloseupImg;
}

export function drawExplodeFinisher(ctx, cw, ch, ex, tick, assets) {
  if (!ex || !ex.active) return;
  const t = ex.timer;

  ctx.save();

  // MALLIPE EXPLODE: Cena estilizada de quarto de motel (gravura 3-cores + abajur clicando OFF) -> BLACKOUT -> "CENSURA NUNCA MAIS"!
  if (ex.pid === 'MALLIPE') {
    const blackout = t >= 46;
    ctx.fillStyle = blackout ? '#100d18' : '#b82630';
    ctx.fillRect(0, 0, cw, ch);

    if (!blackout) {
      const lampFlicker = t > 34 && t % 4 < 2;
      // Retrato xilogravura do Mallipe em marca d'água dramática no fundo!
      const poster = getWoodcutPoster('MALLIPE', assets && assets.mallipeCloseupImg);
      if (poster) {
        ctx.save();
        ctx.globalAlpha = lampFlicker ? 0.16 : 0.34;
        const sc = Math.max(cw / poster.width, ch / poster.height);
        const dw = poster.width * sc;
        const dh = poster.height * sc;
        ctx.drawImage(poster, (cw - dw) * 0.5, (ch - dh) * 0.42, dw, dh);
        ctx.restore();
      }

      // Cone de luz quente do abajur retrô iluminando a cama de motel!
      const lampX = cw * 0.78;
      const lampY = ch * 0.46;
      if (!lampFlicker) {
        ctx.fillStyle = 'rgba(255, 232, 138, 0.24)';
        ctx.beginPath();
        ctx.moveTo(lampX - 18, lampY + 12);
        ctx.lineTo(lampX + 18, lampY + 12);
        ctx.lineTo(lampX + cw * 0.22, ch);
        ctx.lineTo(lampX - cw * 0.48, ch);
        ctx.closePath();
        ctx.fill();
      }

      // Cama de motel retrô em xilogravura 3-cores (cabeceira acolchoada + lençol drapeado ciano + travesseiros + casal abraçado!)
      const bx = cw * 0.44;
      const by = ch * 0.72;
      const bw = cw * 0.58;
      // Cabeceira acolchoada retrô
      ctx.fillStyle = '#100e18';
      drawRoundedRect(ctx, bx - bw * 0.54, by - 94, 30, 128, 10); ctx.fill();
      ctx.fillStyle = '#56c4e8';
      fillCircle(ctx, bx - bw * 0.54 + 15, by - 72, 4.5);
      fillCircle(ctx, bx - bw * 0.54 + 15, by - 46, 4.5);
      // Base da cama + pés
      ctx.fillStyle = '#100e18';
      drawRoundedRect(ctx, bx - bw * 0.5, by - 22, bw, 56, 12); ctx.fill();
      // Travesseiros fofos em ciano com dobra preta
      ctx.fillStyle = '#100e18';
      fillEllipse(ctx, bx - bw * 0.34, by - 36, 44, 20, -0.14);
      fillEllipse(ctx, bx - bw * 0.18, by - 32, 42, 18, 0.08);
      ctx.fillStyle = '#56c4e8';
      fillEllipse(ctx, bx - bw * 0.34, by - 36, 38, 15, -0.14);
      fillEllipse(ctx, bx - bw * 0.18, by - 32, 36, 13.5, 0.08);
      // Cobertor drapeado ondulante ciano + sombras de gravura
      ctx.fillStyle = '#56c4e8';
      ctx.beginPath();
      ctx.moveTo(bx - bw * 0.14, by - 38);
      ctx.quadraticCurveTo(bx + bw * 0.16, by - 58, bx + bw * 0.46, by - 26);
      ctx.lineTo(bx + bw * 0.48, by + 22);
      ctx.lineTo(bx - bw * 0.18, by + 22);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#100e18';
      ctx.beginPath();
      ctx.moveTo(bx - bw * 0.06, by - 16);
      ctx.quadraticCurveTo(bx + bw * 0.18, by - 28, bx + bw * 0.42, by - 8);
      ctx.lineTo(bx + bw * 0.42, by + 2);
      ctx.quadraticCurveTo(bx + bw * 0.18, by - 16, bx - bw * 0.06, by - 4);
      ctx.closePath();
      ctx.fill();
      // Silhueta estilizada dos dois rostos encostados no travesseiro com cabelos anos 80 + faixa ciano + brilho rim-light!
      ctx.fillStyle = '#100e18';
      fillEllipse(ctx, bx - bw * 0.32, by - 48, 22, 18, -0.18);
      fillEllipse(ctx, bx - bw * 0.35, by - 58, 17, 10, -0.25); // Cabelo + topete
      fillEllipse(ctx, bx - bw * 0.15, by - 45, 21, 17, 0.16);
      fillEllipse(ctx, bx - bw * 0.12, by - 56, 17, 10, 0.24);  // Cabelo ondulado
      // Rim-light ciano de xilogravura + faixa esportiva anos 80 no primeiro!
      ctx.strokeStyle = '#56c4e8';
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.arc(bx - bw * 0.32, by - 48, 18, -2.2, -0.5);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(bx - bw * 0.15, by - 45, 17, -2.4, -0.6);
      ctx.stroke();
      ctx.fillStyle = '#56c4e8';
      ctx.fillRect(bx - bw * 0.38, by - 57, 22, 4.2);
      // Coraçãozinho neon flutuando acima deles
      ctx.fillStyle = '#ff54c8';
      drawHeartShape(ctx, bx - bw * 0.23, by - 92 - Math.sin(tick * 0.3) * 6, 15); ctx.fill();

      // Criado-mudo + Abajur retrô com cordinha clicando OFF!
      ctx.fillStyle = '#100e18';
      drawRoundedRect(ctx, lampX - 28, by - 18, 56, 52, 6); ctx.fill();
      ctx.fillRect(lampX - 4, lampY + 12, 8, by - 18 - (lampY + 12));
      // Cúpula do abajur
      ctx.fillStyle = lampFlicker ? '#100e18' : '#ffe88a';
      ctx.beginPath();
      ctx.moveTo(lampX - 18, lampY - 22);
      ctx.lineTo(lampX + 18, lampY - 22);
      ctx.lineTo(lampX + 30, lampY + 14);
      ctx.lineTo(lampX - 30, lampY + 14);
      ctx.closePath();
      ctx.fill();
      ctx.lineWidth = 3.5;
      ctx.strokeStyle = '#100e18';
      ctx.stroke();

      if (t >= 32) {
        ctx.textAlign = 'center';
        ctx.font = '900 italic 18px system-ui, sans-serif';
        ctx.fillStyle = '#ffe88a';
        ctx.strokeStyle = '#100e18';
        ctx.lineWidth = 4;
        ctx.strokeText('*CLICK!*', lampX, lampY - 34);
        ctx.fillText('*CLICK!*', lampX, lampY - 34);
      }
    } else {
      // BLACKOUT TOTAL: letreiro neon anos 80 vibrante "CENSURA NUNCA MAIS" + corações pulsando!
      const pop = Math.min(1, (t - 46) / 12);
      const pulse = Math.sin(tick * 0.28) * 0.03;

      // Corações neon sutis piscando no escuro
      for (let i = 0; i < 6; i++) {
        const hx = cw * (0.16 + i * 0.135);
        const hy = ch * (i % 2 === 0 ? 0.24 : 0.76) + Math.sin(tick * 0.16 + i) * 6;
        ctx.fillStyle = i % 2 === 0 ? 'rgba(255, 78, 200, 0.36)' : 'rgba(86, 196, 232, 0.36)';
        drawHeartShape(ctx, hx, hy, 16); ctx.fill();
      }

      ctx.save();
      ctx.translate(cw * 0.5, ch * 0.48);
      ctx.scale(0.84 + pop * 0.16 + pulse, 0.84 + pop * 0.16 + pulse);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const sz = Math.max(26, Math.round(ch * 0.10));
      ctx.font = `900 italic ${sz}px system-ui, sans-serif`;
      // Brilho neon em camadas
      ctx.lineWidth = 10;
      ctx.strokeStyle = 'rgba(255, 78, 200, 0.45)';
      ctx.strokeText('CENSURA NUNCA MAIS', 0, 0);
      ctx.fillStyle = '#ff4ec8';
      ctx.fillText('CENSURA NUNCA MAIS', 4, 4);
      ctx.fillStyle = '#fff5fc';
      ctx.fillText('CENSURA NUNCA MAIS', 0, 0);

      ctx.font = `900 ${Math.max(13, Math.round(ch * 0.044))}px system-ui, sans-serif`;
      ctx.fillStyle = '#56c4e8';
      ctx.fillText('★ EXPLODE!! — MALLIPE ★', 0, sz * 0.88);
      ctx.restore();
    }

    ctx.restore();
    return;
  }

  // ESTÉTICA OFICIAL EXPLODE (vermelho #b82630 + preto #100e18 + ciano #56c4e8 + balão poligonal roxo!)
  ctx.fillStyle = '#b82630';
  ctx.fillRect(0, 0, cw, ch);

  const shakeX = t < 22 ? (Math.random() - 0.5) * 12 : 0;
  const shakeY = t < 22 ? (Math.random() - 0.5) * 12 : 0;

  if (ex.pid === 'LULY' && assets && assets.lulaMarombaExplodeImg && assets.lulaMarombaExplodeImg._ready) {
    const img = assets.lulaMarombaExplodeImg;
    const zoom = 1 + Math.min(0.08, t * 0.0012);
    const scale = Math.max(cw / img.width, ch / img.height) * zoom;
    const dw = img.width * scale;
    const dh = img.height * scale;
    ctx.drawImage(img, (cw - dw) * 0.5 + shakeX, (ch - dh) * 0.5 + shakeY, dw, dh);
  } else {
    // PÔSTER XILOGRAVURA 3-CORES REAL DO LUTADOR (ZERO DESENHO ESQUISITO!)
    const srcImg = getExplodePortraitImg(ex.pid, assets);
    const poster = getWoodcutPoster(ex.pid, srcImg);

    // 1. Raios radiais de impacto estilo pôster underground (#100e18 e #56c4e8)
    ctx.save();
    ctx.translate(cw * 0.42 + shakeX, ch * 0.54 + shakeY);
    for (let i = 0; i < 16; i++) {
      const a = (i * Math.PI * 2) / 16 + t * 0.004;
      ctx.fillStyle = i % 3 === 0 ? '#56c4e8' : '#100e18';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(a) * cw, Math.sin(a) * cw);
      ctx.lineTo(Math.cos(a + 0.14) * cw, Math.sin(a + 0.14) * cw);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    // 2. Retrato oficial em XILOGRAVURA 3-CORES ocupando a tela com corte diagonal dinâmico!
    if (poster) {
      const zoom = 1.06 + Math.min(0.10, t * 0.0016);
      const scale = Math.max((cw * 0.92) / poster.width, (ch * 0.96) / poster.height) * zoom;
      const dw = poster.width * scale;
      const dh = poster.height * scale;

      ctx.save();
      // Moldura diagonal recortada estilo quadrinho underground
      ctx.beginPath();
      ctx.moveTo(0, ch * 0.06);
      ctx.lineTo(cw * 0.86, 0);
      ctx.lineTo(cw * 0.72, ch);
      ctx.lineTo(0, ch);
      ctx.closePath();
      ctx.clip();
      ctx.drawImage(poster, (cw * 0.40 - dw * 0.5) + shakeX, (ch * 0.50 - dh * 0.5) + shakeY, dw, dh);
      ctx.restore();

      // Borda diagonal grossa preta + friso ciano destacando o recorte!
      ctx.strokeStyle = '#100e18';
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.moveTo(cw * 0.86, 0);
      ctx.lineTo(cw * 0.72, ch);
      ctx.stroke();
      ctx.strokeStyle = '#56c4e8';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(cw * 0.86 + 7, 0);
      ctx.lineTo(cw * 0.72 + 7, ch);
      ctx.stroke();
    }

    // 3. Faixa inferior dramática de impacto "EXPLODE!!"
    ctx.fillStyle = '#100e18';
    ctx.beginPath();
    ctx.moveTo(0, ch * 0.82);
    ctx.lineTo(cw, ch * 0.76);
    ctx.lineTo(cw, ch);
    ctx.lineTo(0, ch);
    ctx.closePath();
    ctx.fill();

    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    const footSz = Math.max(18, Math.round(ch * 0.072));
    ctx.font = `900 italic ${footSz}px system-ui, sans-serif`;
    ctx.fillStyle = '#56c4e8';
    ctx.fillText('★ FINALIZAÇÃO EXPLODE!! ★', cw * 0.05 + shakeX * 0.4, ch * 0.91);
  }

  // Balão poligonal geométrico roxo-lavanda (marca registrada da referência EstiloModoUltimatepradaroFatality.jpg!)
  const bx = cw * 0.74;
  const by = ch * 0.25;
  const bw = Math.min(cw * 0.46, 298);
  const bh = Math.min(ch * 0.30, 112);
  ctx.save();
  ctx.translate(bx, by);
  ctx.fillStyle = '#9282e8';
  ctx.beginPath();
  ctx.moveTo(-bw * 0.48, -bh * 0.24);
  ctx.lineTo(-bw * 0.12, -bh * 0.52);
  ctx.lineTo(bw * 0.44, -bh * 0.36);
  ctx.lineTo(bw * 0.50, bh * 0.16);
  ctx.lineTo(bw * 0.08, bh * 0.50);
  ctx.lineTo(-bw * 0.36, bh * 0.34);
  ctx.lineTo(-bw * 0.56, bh * 0.54);
  ctx.lineTo(-bw * 0.42, bh * 0.14);
  ctx.closePath();
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#100e18';
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#100e18';
  ctx.font = `900 italic ${Math.max(14, Math.round(ch * 0.052))}px system-ui, sans-serif`;
  ctx.fillText(ex.quote || 'EXPLODE!!', 0, -6);
  ctx.font = `900 ${Math.max(10, Math.round(ch * 0.032))}px system-ui, sans-serif`;
  ctx.fillText('★ EXPLODE!! ★', 0, 22);
  ctx.restore();

  // Flash inicial no impacto
  if (t < 8) {
    ctx.fillStyle = `rgba(255, 248, 232, ${(1 - t / 8) * 0.85})`;
    ctx.fillRect(0, 0, cw, ch);
  }

  ctx.restore();
}
