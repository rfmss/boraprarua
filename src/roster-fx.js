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
// 7. CINEMÁTICAS DOS ESPECIAIS DOS 5 NOVOS LUTADORES (ARENA + OVERLAY!)
// =========================================================================
export function drawRosterSuperArena(ctx, rs, dummy, tick, assets) {
  const outline = '#22121f';

  if (rs.pid === 'JANERAL') {
    // Avalanche de likes, corações, balões de chat, hashtags e compartilhar soterrando o Biro!
    const progress = Math.min(1, rs.frame / 72);
    const icons = ['👍', '❤️', '💬', '#13', '↗', '#EXPLODE', '👍', '❤️', '💬', '↗'];
    const pileH = 30 + progress * 115;

    ctx.save();
    // Pilha soterrando o Biro!
    for (let i = 0; i < 16; i++) {
      const seed = i * 47;
      const fallT = Math.min(1, Math.max(0, (rs.frame - i * 2.5) / 22));
      const ix = rs.targetX + Math.sin(seed) * 78;
      const startY = -60 - (i % 4) * 55;
      const endY = STAGE.floorY - 14 - (i / 16) * pileH;
      const iy = startY + (endY - startY) * (fallT * fallT);
      const label = icons[i % icons.length];
      ctx.save();
      ctx.translate(ix, iy);
      ctx.rotate(Math.sin(seed) * 0.35);
      ctx.fillStyle = outline;
      drawRoundedRect(ctx, -28, -16, 56, 32, 10); ctx.fill();
      ctx.fillStyle = i % 3 === 0 ? '#1b74e4' : i % 3 === 1 ? '#e52432' : '#f7c33c';
      drawRoundedRect(ctx, -25, -13, 50, 26, 8); ctx.fill();
      ctx.fillStyle = i % 3 === 2 ? '#1b1420' : '#f5f7fa';
      ctx.font = '900 12px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, 0, 1);
      ctx.restore();
    }
    ctx.restore();
    return;
  }

  if (rs.pid === 'NAMASTREZE') {
    // Cenário todo escuro + círculo de meditação + fantasmas aterrorizando o Biro ouvindo "ABRE O SIGILO"!
    ctx.save();
    ctx.fillStyle = 'rgba(8, 6, 18, 0.84)';
    ctx.fillRect(-260, -400, STAGE.width + 520, STAGE.height + 520);

    // Mandala azul sob o Biro
    ctx.strokeStyle = '#38a2ff';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.ellipse(rs.targetX, STAGE.floorY - 2, 76, 18, 0, 0, Math.PI * 2);
    ctx.stroke();

    // 6 Fantasmas girando e assombrando o Biro!
    for (let i = 0; i < 6; i++) {
      const a = tick * 0.14 + (i * Math.PI * 2) / 6;
      const gx = rs.targetX + Math.cos(a) * (62 + Math.sin(tick * 0.2 + i) * 18);
      const gy = STAGE.floorY - 82 + Math.sin(a * 1.5) * 44;
      ctx.save();
      ctx.translate(gx, gy);
      ctx.fillStyle = 'rgba(130, 214, 255, 0.85)';
      ctx.beginPath();
      ctx.arc(0, -8, 18, Math.PI, 0);
      ctx.lineTo(18, 16);
      ctx.lineTo(8, 10);
      ctx.lineTo(0, 16);
      ctx.lineTo(-8, 10);
      ctx.lineTo(-18, 16);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#0d0b1a';
      fillCircle(ctx, -6, -8, 3.2);
      fillCircle(ctx, 6, -8, 3.2);
      fillEllipse(ctx, 0, 1, 4.5, 5.5, 0);
      ctx.restore();
    }

    // Mantra flutuante "ABRE O SIGILO..."
    ctx.textAlign = 'center';
    ctx.font = '900 italic 22px system-ui, sans-serif';
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#0c0818';
    ctx.strokeText('ABRE O SIGILO...', rs.targetX, STAGE.floorY - 178 + Math.sin(tick * 0.2) * 6);
    ctx.fillStyle = '#75d6ff';
    ctx.fillText('ABRE O SIGILO...', rs.targetX, STAGE.floorY - 178 + Math.sin(tick * 0.2) * 6);
    ctx.restore();
    return;
  }

  if (rs.pid === 'PYX_KARAMELO') {
    // MEGA CACHORRO DE METAL GIGANTE disparando RAJADÃO VERDE E AMARELO no Biro!
    const mx = rs.heroX;
    const my = STAGE.floorY;
    const dir = rs.facing;
    const beamOn = rs.frame >= 16 && rs.frame < 94;

    ctx.save();
    ctx.translate(mx, my);
    ctx.scale(dir, 1);

    // Corpo colosso metálico (Mecha-Dog)
    ctx.fillStyle = outline;
    drawRoundedRect(ctx, -68, -162, 128, 124, 18); ctx.fill();
    ctx.fillStyle = '#7c8aa1';
    drawRoundedRect(ctx, -62, -156, 116, 112, 14); ctx.fill();
    ctx.fillStyle = '#b9c6db';
    ctx.fillRect(-52, -148, 96, 26);
    // Faixa verde/amarela no peito do Mecha-Dog
    ctx.fillStyle = '#18a842';
    ctx.fillRect(-56, -98, 104, 14);
    ctx.fillStyle = '#f7cf2c';
    ctx.fillRect(-56, -84, 104, 10);

    // Cabeça metálica gigante com boca aberta atirando o feixe!
    ctx.fillStyle = outline;
    drawRoundedRect(ctx, 2, -214, 86, 76, 14); ctx.fill();
    ctx.fillStyle = '#9aa8bf';
    drawRoundedRect(ctx, 7, -209, 76, 66, 10); ctx.fill();
    // Olho verde brilhante
    ctx.fillStyle = '#36ff6b';
    fillEllipse(ctx, 56, -184, 10, 6, -0.12);

    // Pernas blindadas
    ctx.fillStyle = outline;
    drawRoundedRect(ctx, -56, -46, 32, 46, 8); ctx.fill();
    drawRoundedRect(ctx, 18, -46, 32, 46, 8); ctx.fill();
    ctx.fillStyle = '#5c687d';
    drawRoundedRect(ctx, -51, -42, 22, 38, 5); ctx.fill();
    drawRoundedRect(ctx, 23, -42, 22, 38, 5); ctx.fill();

    // RAJADÃO MONUMENTAL VERDE E AMARELO!
    if (beamOn) {
      const pulse = Math.sin(tick * 1.4) * 10;
      const bh = 112 + pulse;
      const by = -164;
      ctx.fillStyle = 'rgba(22, 168, 66, 0.42)';
      ctx.fillRect(72, by - bh * 0.65, 920, bh * 1.3);
      ctx.fillStyle = '#16a842';
      ctx.fillRect(72, by - bh * 0.5, 920, bh);
      ctx.fillStyle = '#f7d426';
      ctx.fillRect(72, by - bh * 0.28, 920, bh * 0.56);
      ctx.fillStyle = '#fff9d4';
      ctx.fillRect(72, by - bh * 0.11, 920, bh * 0.22);
    }
    ctx.restore();
    return;
  }

  if (rs.pid === 'MALLIPE') {
    // GLOBO ESPELHADO ANOS 80 + LUZES DE PISTA + PATINAÇÃO SINCRONIZADA + BEIJO NEON!
    const cx = rs.targetX;
    const ballY = Math.min(STAGE.floorY - 240, -80 + rs.frame * 16);

    ctx.save();
    // Luzes de pista girando no fundo
    ctx.globalAlpha = 0.28;
    for (let i = 0; i < 6; i++) {
      const a = tick * 0.08 + i * 1.05;
      ctx.fillStyle = i % 2 === 0 ? '#ff44c8' : '#32e8ff';
      ctx.beginPath();
      ctx.moveTo(cx, ballY);
      ctx.lineTo(cx + Math.cos(a) * 620, ballY + Math.sin(a) * 620);
      ctx.lineTo(cx + Math.cos(a + 0.18) * 620, ballY + Math.sin(a + 0.18) * 620);
      ctx.closePath();
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // Globo espelhado descendo do teto
    ctx.strokeStyle = '#d4e4f7';
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx, -260); ctx.lineTo(cx, ballY); ctx.stroke();
    ctx.fillStyle = outline; fillCircle(ctx, cx, ballY, 34);
    ctx.fillStyle = '#e0ecfa'; fillCircle(ctx, cx, ballY, 30);
    ctx.fillStyle = '#ff44c8'; ctx.fillRect(cx - 14, ballY - 12, 10, 10);
    ctx.fillStyle = '#32e8ff'; ctx.fillRect(cx + 4, ballY + 2, 10, 10);

    // Corações neon explodindo no momento do beijo (frames 64+)!
    if (rs.frame >= 62) {
      const k = Math.min(1, (rs.frame - 62) / 18);
      ctx.fillStyle = 'rgba(255, 68, 200, 0.36)';
      fillCircle(ctx, cx, STAGE.floorY - 90, 40 + k * 140);
      ctx.textAlign = 'center';
      ctx.font = '900 italic 26px system-ui, sans-serif';
      ctx.lineWidth = 5;
      ctx.strokeStyle = outline;
      ctx.strokeText('♥ BEIJO NEON!! ♥', cx, STAGE.floorY - 170);
      ctx.fillStyle = '#ff7be2';
      ctx.fillText('♥ BEIJO NEON!! ♥', cx, STAGE.floorY - 170);
    }
    ctx.restore();
    return;
  }

  if (rs.pid === 'FATIMA') {
    // MARCHA DAS MULHERES DE BURCA AZUL + ONDA DOURADA/AZUL "NÃO NOS CALARÃO!!"
    const waveX = rs.waveX;
    ctx.save();
    // Onda radiante dourada e azul-celeste varrendo a calçada!
    ctx.fillStyle = 'rgba(247, 195, 60, 0.32)';
    ctx.fillRect(waveX - 60, STAGE.floorY - 210, 560, 214);
    ctx.fillStyle = 'rgba(71, 132, 224, 0.45)';
    ctx.fillRect(waveX - 20, STAGE.floorY - 170, 500, 174);

    // 7 figuras estilizadas marchando firmes de burca azul com cartazes erguidos!
    for (let i = 0; i < 7; i++) {
      const mx = waveX + i * 68;
      const bob = Math.abs(Math.sin(tick * 0.45 + i)) * 7;
      ctx.save();
      ctx.translate(mx, STAGE.floorY - bob);
      // Silhueta burca azul-celeste
      ctx.fillStyle = outline;
      ctx.beginPath();
      ctx.moveTo(-14, -108); ctx.quadraticCurveTo(0, -118, 14, -108);
      ctx.lineTo(24, 0); ctx.lineTo(-24, 0); ctx.closePath(); ctx.fill();
      ctx.fillStyle = i % 2 === 0 ? '#4784e0' : '#5e99f2';
      ctx.beginPath();
      ctx.moveTo(-11, -104); ctx.quadraticCurveTo(0, -113, 11, -104);
      ctx.lineTo(20, -4); ctx.lineTo(-20, -4); ctx.closePath(); ctx.fill();
      // Cartaz erguido em cada 2ª mulher!
      if (i % 2 === 1) {
        ctx.fillStyle = '#f5f2eb';
        ctx.strokeStyle = outline;
        ctx.lineWidth = 2.5;
        ctx.fillRect(-18, -148, 46, 26);
        ctx.strokeRect(-18, -148, 46, 26);
        ctx.fillStyle = outline;
        ctx.font = '900 7px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(i === 3 ? 'FATIMA!' : 'DIREITOS!', 5, -132);
      }
      ctx.restore();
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
// 8. ETAPA 8 — FINALIZAÇÕES "EXPLODE" (ESTÉTICA ALTO CONTRASTE VERMELHO/PRETO/CIANO!)
// =========================================================================
export function drawExplodeFinisher(ctx, cw, ch, ex, tick, assets) {
  if (!ex || !ex.active) return;
  const t = ex.timer;

  ctx.save();

  // MALLIPE EXPLODE: Cama de motel -> luzes apagam em blackout dramático -> "CENSURA NUNCA MAIS"!
  if (ex.pid === 'MALLIPE') {
    const blackout = t >= 42;
    ctx.fillStyle = blackout ? '#121018' : '#b82630';
    ctx.fillRect(0, 0, cw, ch);

    if (!blackout) {
      // Cama de motel estilizada em silhueta alto contraste + luz quente prestes a apagar
      const cx = cw * 0.5;
      const cy = ch * 0.66;
      ctx.fillStyle = '#100e18';
      drawRoundedRect(ctx, cx - cw * 0.34, cy - 28, cw * 0.68, 74, 12); ctx.fill();
      ctx.fillRect(cx - cw * 0.34, cy - 78, 18, 92); // Cabeceira
      // Travesseiros ciano
      ctx.fillStyle = '#56c4e8';
      fillEllipse(ctx, cx - cw * 0.22, cy - 34, 34, 15, -0.1);
      fillEllipse(ctx, cx - cw * 0.08, cy - 34, 34, 15, 0.1);
      // Silhueta dos dois deitados abraçados
      ctx.fillStyle = '#100e18';
      fillCircle(ctx, cx - cw * 0.18, cy - 42, 16);
      fillCircle(ctx, cx - cw * 0.06, cy - 40, 16);
      // Abajur no canto clicando OFF
      ctx.fillStyle = t > 32 && t % 4 < 2 ? '#100e18' : '#ffe88a';
      fillCircle(ctx, cx + cw * 0.30, cy - 72, 14);
    } else {
      // Blackout total: brilha "CENSURA NUNCA MAIS" com corações neon!
      const pop = Math.min(1, (t - 42) / 14);
      ctx.save();
      ctx.translate(cw * 0.5, ch * 0.48);
      ctx.scale(0.85 + pop * 0.15, 0.85 + pop * 0.15);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const sz = Math.max(24, Math.round(ch * 0.095));
      ctx.font = `900 italic ${sz}px system-ui, sans-serif`;
      ctx.fillStyle = '#ff4ec8';
      ctx.fillText('CENSURA NUNCA MAIS', 3, 3);
      ctx.fillStyle = '#f5f7fa';
      ctx.fillText('CENSURA NUNCA MAIS', 0, 0);
      ctx.font = `900 ${Math.max(13, Math.round(ch * 0.042))}px system-ui, sans-serif`;
      ctx.fillStyle = '#56c4e8';
      ctx.fillText('★ EXPLODE!! — MALLIPE ★', 0, sz * 0.85);
      ctx.restore();
    }

    ctx.restore();
    return;
  }

  // ESTÉTICA OFICIAL EXPLODE (vermelho #b82630 + preto #100e18 + ciano #56c4e8 + balão poligonal roxo!)
  ctx.fillStyle = '#b82630';
  ctx.fillRect(0, 0, cw, ch);

  if (ex.pid === 'LULY' && assets.lulaMarombaExplodeImg && assets.lulaMarombaExplodeImg._ready) {
    const img = assets.lulaMarombaExplodeImg;
    const zoom = 1 + Math.min(0.08, t * 0.0012);
    const scale = Math.max(cw / img.width, ch / img.height) * zoom;
    const dw = img.width * scale;
    const dh = img.height * scale;
    const shake = t < 24 ? (Math.random() - 0.5) * 10 : 0;
    ctx.drawImage(img, (cw - dw) * 0.5 + shake, (ch - dh) * 0.5 + shake, dw, dh);
  } else {
    // Arte dramática procedural em 3 cores (vermelho/preto/ciano) para os demais lutadores!
    const shake = t < 20 ? (Math.random() - 0.5) * 12 : 0;
    ctx.save();
    ctx.translate(cw * 0.42 + shake, ch * 0.56 + shake);
    // Impacto radial ciano + preto estilo gravura underground
    ctx.fillStyle = '#56c4e8';
    drawStar5(ctx, 0, 36, ch * 0.42, ch * 0.16);
    ctx.fill();
    ctx.fillStyle = '#100e18';
    drawStar5(ctx, 0, 36, ch * 0.30, ch * 0.11);
    ctx.fill();
    // Silhueta heroica descendo o golpe final
    ctx.fillStyle = '#100e18';
    fillCircle(ctx, -20, -ch * 0.18, ch * 0.12);
    fillEllipse(ctx, -10, ch * 0.02, ch * 0.18, ch * 0.24, 0.25);
    ctx.strokeStyle = '#56c4e8';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(-20, -ch * 0.18, ch * 0.12, -1.1, 0.8);
    ctx.stroke();
    ctx.restore();
  }

  // Balão poligonal geométrico roxo-lavanda (marca registrada da referência EstiloModoUltimatepradaroFatality.jpg!)
  const bx = cw * 0.72;
  const by = ch * 0.24;
  const bw = Math.min(cw * 0.46, 290);
  const bh = Math.min(ch * 0.30, 108);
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
  ctx.lineWidth = 3.5;
  ctx.strokeStyle = '#100e18';
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#100e18';
  ctx.font = `900 italic ${Math.max(14, Math.round(ch * 0.052))}px system-ui, sans-serif`;
  ctx.fillText(ex.quote || 'EXPLODE!!', 0, -6);
  ctx.font = `900 ${Math.max(10, Math.round(ch * 0.032))}px system-ui, sans-serif`;
  ctx.fillText('★ EXPLODE!! ★', 0, 20);
  ctx.restore();

  // Flash inicial no impacto
  if (t < 8) {
    ctx.fillStyle = `rgba(255, 248, 232, ${(1 - t / 8) * 0.85})`;
    ctx.fillRect(0, 0, cw, ch);
  }

  ctx.restore();
}
