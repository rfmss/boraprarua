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
// 1. NAMASTREZE — POSE ÚNICA EM LÓTUS + TELEPORTE + AURA/BUSTO AZUL BATENDO!
// =========================================================================
export function drawNamastrezeFighter(ctx, fighter, tick) {
  const outline = '#1e1222';
  const hover = Math.sin(tick * 0.11) * 4.5;
  const isVictory = fighter.state === 'VICTORY';
  const ext = getMoveExt(fighter);
  const attacking = fighter.state === 'ATTACK' && fighter.currentMove;
  const tpFlash = fighter.teleportFlash > 0 ? fighter.teleportFlash / 10 : 0;

  ctx.save();

  // A) AURA / BUSTO AZUL ESPIRITUAL QUE SAI DE TRÁS DELE E BATE NO BIRO!
  if (attacking || isVictory) {
    const pose = attacking ? fighter.currentMove.pose : 'victory';
    const auraReach = attacking ? Math.max(0, ext) : 0.45 + Math.sin(tick * 0.14) * 0.1;
    const isKick = pose && (pose.includes('kick') || pose === 'sweep' || pose === 'airKick' || pose === 'tatsumaki');
    const isUpper = pose === 'uppercut' || pose === 'shoryuken';

    ctx.save();
    ctx.translate(14 + auraReach * 34, -84 + hover * 0.5 - (isUpper ? auraReach * 36 : 0));
    ctx.globalAlpha = attacking ? 0.86 : 0.58;

    // Halo de energia azul elétrica
    ctx.fillStyle = 'rgba(36, 134, 255, 0.34)';
    fillEllipse(ctx, 8, -14, 54 + auraReach * 16, 62, 0);

    // Busto espiritual azul duotone (ombros largos + torso flutuante + cabeça serena brilhante)
    ctx.fillStyle = '#0d2666';
    fillEllipse(ctx, 0, -4, 34, 42, 0.06);
    fillCircle(ctx, 4, -50, 21);

    ctx.fillStyle = '#1d66f2';
    fillEllipse(ctx, 0, -4, 30, 38, 0.06);
    fillCircle(ctx, 4, -50, 17.5);

    // Brilhos ciano duotone no busto
    ctx.fillStyle = '#6ec8ff';
    fillEllipse(ctx, 10, -14, 12, 22, 0.12);
    fillEllipse(ctx, 9, -54, 8, 9, -0.1);
    // Olhos luminosos brancos do Stand azul
    ctx.fillStyle = '#eef8ff';
    fillEllipse(ctx, 11, -50, 3.6, 1.8, -0.1);
    fillEllipse(ctx, 18, -50, 3.0, 1.6, 0.1);

    // Punho / palma gigante azul avançando e descendo a porrada no Biro!
    if (attacking) {
      const fistX = 24 + auraReach * (isKick ? 68 : 74);
      const fistY = isUpper ? -56 - auraReach * 28 : isKick ? 18 : -16;
      const fistR = 16 + auraReach * 15;
      // Braço de energia
      ctx.strokeStyle = '#1d66f2';
      ctx.lineWidth = 18;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(10, -8);
      ctx.lineTo(fistX, fistY);
      ctx.stroke();

      ctx.fillStyle = '#0d2666';
      fillCircle(ctx, fistX, fistY, fistR + 3.5);
      ctx.fillStyle = '#2e86ff';
      fillCircle(ctx, fistX, fistY, fistR);
      ctx.fillStyle = '#a8e4ff';
      fillCircle(ctx, fistX + 3, fistY - 4, fistR * 0.45);
    }
    ctx.restore();
  }

  // B) BRILHO DE TELEPORTE QUANDO ELE MUDA DE LUGAR NO CENÁRIO!
  if (tpFlash > 0.02) {
    ctx.save();
    ctx.globalAlpha = tpFlash * 0.72;
    ctx.fillStyle = '#4cb8ff';
    fillEllipse(ctx, 0, -64 + hover, 48 * (1.2 - tpFlash * 0.3), 72, 0);
    ctx.fillStyle = '#eef8ff';
    fillEllipse(ctx, 0, -64 + hover, 22, 58, 0);
    ctx.restore();
  }

  // C) CORPO DO NAMASTREZE — SEMPRE CALMO NA POSE ÚNICA SENTADO EM LÓTUS!
  ctx.save();
  ctx.translate(0, -18 + hover);
  if (tpFlash > 0.35) ctx.globalAlpha = 0.45;

  // Aura de lótus no chão abaixo dele
  ctx.fillStyle = 'rgba(42, 134, 255, 0.25)';
  fillEllipse(ctx, 0, 12, 42, 9, 0);

  // 1. Pernas cruzadas em lótus (bermuda escura + pés apoiados)
  ctx.fillStyle = outline;
  fillEllipse(ctx, 0, -8, 39, 17, 0);
  ctx.fillStyle = '#232c3d';
  fillEllipse(ctx, 0, -8, 35, 13.5, 0);
  // Joelhos/pés em pele cruzados
  ctx.fillStyle = '#d9a078';
  fillEllipse(ctx, -20, -6, 11, 7.5, -0.2);
  fillEllipse(ctx, 20, -6, 11, 7.5, 0.2);

  // 2. Tronco — camiseta amarela com gola verde + manto vermelho de monge jogado no ombro!
  ctx.fillStyle = outline;
  drawRoundedRect(ctx, -23, -64, 46, 52, 16);
  ctx.fill();
  // Camiseta amarela vibrante
  ctx.fillStyle = '#f5d423';
  drawRoundedRect(ctx, -19, -60, 38, 45, 13);
  ctx.fill();
  // Gola verde
  ctx.fillStyle = '#178a42';
  fillEllipse(ctx, 1, -58, 11, 5.5, 0);

  // Manto/xale vermelho de monge atravessando o ombro esquerdo e descendo com franjas
  ctx.fillStyle = '#d41b2c';
  ctx.beginPath();
  ctx.moveTo(-20, -58);
  ctx.lineTo(-4, -56);
  ctx.lineTo(18, -16);
  ctx.lineTo(-20, -14);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#99111f';
  fillEllipse(ctx, -13, -36, 7.5, 18, 0.08);

  // Colar de contas de madeira (japamala)
  ctx.fillStyle = '#734222';
  for (let i = 0; i < 9; i++) {
    const a = (i / 8) * Math.PI;
    const bx = Math.cos(a) * 11;
    const by = -54 + Math.sin(a) * 28;
    fillCircle(ctx, bx, by, 2.7);
  }

  // 3. Braços e mãos unidas em NAMASTÊ no centro do peito (sempre sereno!)
  ctx.fillStyle = outline;
  fillEllipse(ctx, -16, -34, 9, 13, 0.45);
  fillEllipse(ctx, 16, -34, 9, 13, -0.45);
  ctx.fillStyle = '#d9a078';
  fillEllipse(ctx, -15, -34, 6.5, 10.5, 0.45);
  fillEllipse(ctx, 15, -34, 6.5, 10.5, -0.45);
  // Mãos juntas em oração
  ctx.fillStyle = outline;
  fillEllipse(ctx, 2, -39, 7.5, 12.5, 0);
  ctx.fillStyle = '#ebb68e';
  fillEllipse(ctx, 2, -39, 5.2, 10.0, 0);

  // 4. Cabeça + coque samurai alto + barba escura fechada + sorriso zen!
  ctx.fillStyle = outline;
  fillCircle(ctx, 0, -104, 10.5); // Coque alto!
  fillCircle(ctx, 0, -82, 21.5);
  // Cabelo + coque
  ctx.fillStyle = '#221818';
  fillCircle(ctx, 0, -104, 7.8);
  fillCircle(ctx, -2, -88, 17.5);
  // Rosto bronzeado
  ctx.fillStyle = '#dca47c';
  fillCircle(ctx, 2, -80, 17.5);
  // Barba escura cheia
  ctx.fillStyle = '#221818';
  ctx.beginPath();
  ctx.moveTo(-12, -77);
  ctx.quadraticCurveTo(-11, -61, 4, -60);
  ctx.quadraticCurveTo(18, -61, 18, -74);
  ctx.quadraticCurveTo(12, -77, 4, -75);
  ctx.closePath();
  ctx.fill();
  // Olhos calmos fechados em sorriso zen (ou abertos serenos)
  ctx.strokeStyle = outline;
  ctx.lineWidth = 2.2;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(3, -82, 3.2, 0.2, Math.PI - 0.2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(12, -82, 2.8, 0.2, Math.PI - 0.2);
  ctx.stroke();
  // Sorriso sereno na barba
  ctx.fillStyle = '#f5f7fa';
  fillEllipse(ctx, 7.5, -70.5, 4.4, 2.0, 0);

  // 5. Na Pose de Vitória: faixa brilhante "LULYSTÊ!" acima da cabeça!
  if (isVictory) {
    ctx.textAlign = 'center';
    ctx.font = '900 italic 22px system-ui, sans-serif';
    ctx.lineWidth = 5;
    ctx.strokeStyle = outline;
    ctx.strokeText('LULYSTÊ!!', 0, -128);
    ctx.fillStyle = '#75d6ff';
    ctx.fillText('LULYSTÊ!!', 0, -128);
  }

  ctx.restore();
  ctx.restore();
}

// =========================================================================
// 2. PYX & KARAMELO — DUPLA CANINA SIMULTÂNEA ALTERNANDO GOLPE A GOLPE!
// =========================================================================
function drawCartoonDog(ctx, x, y, opts) {
  const { bodyCol, shadeCol, bellyCol, fierce, collarCol, tagText, lungeX, lungeY, wag, scale = 1 } = opts;
  const outline = '#22121f';
  ctx.save();
  ctx.translate(x + lungeX, y + lungeY);
  ctx.scale(scale, scale);

  // Rabinho abanando
  ctx.save();
  ctx.translate(-22, -26);
  ctx.rotate(-0.4 + wag);
  ctx.fillStyle = outline;
  fillEllipse(ctx, -6, -6, 11, 5, -0.5);
  ctx.fillStyle = bodyCol;
  fillEllipse(ctx, -6, -6, 8, 3.2, -0.5);
  ctx.restore();

  // Perninhas
  ctx.fillStyle = outline;
  drawRoundedRect(ctx, -19, -20, 11, 20, 5); ctx.fill();
  drawRoundedRect(ctx, 8, -20, 11, 20, 5); ctx.fill();
  ctx.fillStyle = shadeCol;
  drawRoundedRect(ctx, -16.5, -18, 6.5, 16, 3); ctx.fill();
  ctx.fillStyle = bodyCol;
  drawRoundedRect(ctx, 10.5, -18, 6.5, 16, 3); ctx.fill();

  // Corpo rechonchudo
  ctx.fillStyle = outline;
  fillEllipse(ctx, 0, -28, 25, 17, 0);
  ctx.fillStyle = bodyCol;
  fillEllipse(ctx, 0, -28, 21.5, 13.8, 0);
  ctx.fillStyle = bellyCol;
  fillEllipse(ctx, 5, -22, 13, 6.5, 0);

  // Coleira + plaquinha PIX (para o Pyx!)
  if (collarCol) {
    ctx.fillStyle = collarCol;
    drawRoundedRect(ctx, 6, -42, 16, 6, 3); ctx.fill();
    if (tagText) {
      ctx.fillStyle = '#e8edf5';
      ctx.strokeStyle = outline;
      ctx.lineWidth = 1.6;
      drawRoundedRect(ctx, 14, -37, 15, 9, 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = outline;
      ctx.font = '900 6.5px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(tagText, 21.5, -30.5);
    }
  }

  // Cabeça expressiva
  ctx.fillStyle = outline;
  fillCircle(ctx, 14, -49, 18.5);
  ctx.fillStyle = bodyCol;
  fillCircle(ctx, 14, -49, 15.5);
  // Focinho
  ctx.fillStyle = bellyCol;
  fillEllipse(ctx, 25, -45, 9.5, 7.2, 0.05);
  // Narizinho escuro
  ctx.fillStyle = outline;
  fillEllipse(ctx, 31, -48, 4.2, 3.0, 0);

  // Orelhas (caídas pro Pyx, alertas pro Karamelo)
  ctx.fillStyle = outline;
  if (fierce) {
    fillEllipse(ctx, 1, -49, 7.5, 13.5, 0.25);
    ctx.fillStyle = shadeCol;
    fillEllipse(ctx, 1, -49, 5.2, 10.5, 0.25);
  } else {
    fillEllipse(ctx, 5, -62, 6.5, 11, -0.3);
    ctx.fillStyle = shadeCol;
    fillEllipse(ctx, 5, -62, 4.2, 8.2, -0.3);
  }

  // Olhos + boca (brabíssimo mostrando dentes pro Pyx, destemido sorrindo pro Karamelo!)
  ctx.fillStyle = '#f5f7fa';
  fillCircle(ctx, 18, -53, 4.2);
  ctx.fillStyle = outline;
  fillCircle(ctx, 19.5, -53, 2.1);

  if (fierce) {
    ctx.strokeStyle = outline;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(13, -59);
    ctx.lineTo(23, -55);
    ctx.stroke();
    // Dentes cerrados brabos!
    ctx.fillStyle = '#f5f7fa';
    ctx.strokeStyle = outline;
    ctx.lineWidth = 1.6;
    drawRoundedRect(ctx, 18, -44, 12, 6.2, 2);
    ctx.fill();
    ctx.stroke();
  } else {
    ctx.strokeStyle = outline;
    ctx.lineWidth = 2.0;
    ctx.beginPath();
    ctx.moveTo(20, -42);
    ctx.quadraticCurveTo(26, -39, 30, -43);
    ctx.stroke();
  }

  // Patinha gigante esticada quando dá patada/mordida no combo!
  if (lungeX > 12) {
    ctx.fillStyle = outline;
    fillCircle(ctx, 35, -30, 12.5);
    ctx.fillStyle = bodyCol;
    fillCircle(ctx, 35, -30, 9.5);
    ctx.fillStyle = '#f5f7fa';
    fillCircle(ctx, 38, -32, 3.2);
  }

  ctx.restore();
}

export function drawDefeatedEagle(ctx, x, y, scale = 1, rot = 0) {
  const outline = '#22121f';
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.scale(scale, scale);

  // Asas marrons abertas caídas
  ctx.fillStyle = outline;
  fillEllipse(ctx, -26, -8, 22, 10, -0.22);
  fillEllipse(ctx, 26, -8, 22, 10, 0.22);
  ctx.fillStyle = '#6e492c';
  fillEllipse(ctx, -26, -8, 18, 7, -0.22);
  fillEllipse(ctx, 26, -8, 18, 7, 0.22);

  // Corpo marrom
  ctx.fillStyle = outline;
  fillEllipse(ctx, 0, -10, 26, 14, 0);
  ctx.fillStyle = '#5c3b22';
  fillEllipse(ctx, 0, -10, 22, 10.5, 0);

  // Cabeça branca de águia americana com olhos "X" de nocauteada + bico amarelo!
  ctx.fillStyle = outline;
  fillCircle(ctx, 22, -14, 12.5);
  ctx.fillStyle = '#f2f4f8';
  fillCircle(ctx, 22, -14, 9.8);
  // Bico amarelo caído
  ctx.fillStyle = '#f2b824';
  ctx.beginPath();
  ctx.moveTo(29, -17);
  ctx.lineTo(41, -12);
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
  const ext = Math.max(0, getMoveExt(fighter));
  const isVictory = fighter.state === 'VICTORY';
  const walkBob = fighter.state === 'WALK' ? Math.abs(Math.sin(tick * 0.35)) * 7 : Math.sin(tick * 0.14) * 2.2;
  const activeDog = fighter.duoTurn % 2; // 0 = Pyx ataca | 1 = Karamelo ataca!

  if (isVictory) {
    // Pose de Vitória: os dois cachorros triunfantes EM CIMA DA ÁGUIA MORTA!
    drawDefeatedEagle(ctx, 4, -2, 1.35, 0);
    drawCartoonDog(ctx, -20, -24, {
      bodyCol: '#558c44', shadeCol: '#3c662e', bellyCol: '#80b56d',
      fierce: true, collarCol: '#f7c33c', tagText: 'PIX',
      lungeX: 0, lungeY: -Math.abs(Math.sin(tick * 0.22)) * 4, wag: Math.sin(tick * 0.35) * 0.4, scale: 0.92
    });
    drawCartoonDog(ctx, 24, -24, {
      bodyCol: '#d99338', shadeCol: '#a66a1e', bellyCol: '#f7d8a3',
      fierce: false, collarCol: null, tagText: null,
      lungeX: 0, lungeY: -Math.abs(Math.cos(tick * 0.22)) * 4, wag: Math.sin(tick * 0.40) * 0.45, scale: 1.02
    });
    return;
  }

  // Karamelo (atrás quando Pyx ataca; avança dando patada/mordida quando activeDog === 1!)
  const karaLungeX = activeDog === 1 ? ext * 58 : 0;
  const karaLungeY = activeDog === 1 ? -ext * 16 : 0;
  drawCartoonDog(ctx, -18, -walkBob, {
    bodyCol: '#d99338', shadeCol: '#a66a1e', bellyCol: '#f7d8a3',
    fierce: false, collarCol: null, tagText: null,
    lungeX: karaLungeX, lungeY: karaLungeY, wag: Math.sin(tick * 0.30) * 0.32, scale: 1.05
  });

  // Pyx (doguinho verde bravo com plaquinha PIX — avança no combo quando activeDog === 0!)
  const pyxLungeX = activeDog === 0 ? ext * 62 : 0;
  const pyxLungeY = activeDog === 0 ? -ext * 14 : 0;
  drawCartoonDog(ctx, 22, -walkBob * 0.8, {
    bodyCol: '#558c44', shadeCol: '#3c662e', bellyCol: '#80b56d',
    fierce: true, collarCol: '#f7c33c', tagText: 'PIX',
    lungeX: pyxLungeX, lungeY: pyxLungeY, wag: Math.cos(tick * 0.38) * 0.35, scale: 0.92
  });
}

// =========================================================================
// 3. MALLIPE — DUPLA ANOS 80 DE PATINS ALTERNANDO GOLPE A GOLPE!
// =========================================================================
function drawSkaterCharacter(ctx, x, y, opts) {
  const { isRedTrack, lungeX, lungeY, kickMode, tick, scale = 1 } = opts;
  const outline = '#22121f';
  const glide = Math.sin(tick * 0.22 + (isRedTrack ? 0 : 1.4)) * 2.4;

  ctx.save();
  ctx.translate(x + lungeX, y + lungeY + glide);
  ctx.scale(scale, scale);

  // Patins pretos anos 80 com rodinhas!
  const drawSkate = (sx, sy, rot = 0) => {
    ctx.save();
    ctx.translate(sx, sy);
    ctx.rotate(rot);
    ctx.fillStyle = outline;
    drawRoundedRect(ctx, -11, -14, 24, 14, 4); ctx.fill();
    ctx.fillStyle = '#232630';
    drawRoundedRect(ctx, -8.5, -11.5, 19, 9.5, 3); ctx.fill();
    // Rodinhas neon anos 80
    ctx.fillStyle = isRedTrack ? '#ff5470' : '#3ee6ff';
    fillCircle(ctx, -5, 2, 3.6);
    fillCircle(ctx, 7, 2, 3.6);
    ctx.restore();
  };

  // Pernas com meias listradas anos 80
  ctx.strokeStyle = outline;
  ctx.lineWidth = 14;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-8, -50); ctx.lineTo(-10, -14);
  ctx.moveTo(8, -50); ctx.lineTo(kickMode && lungeX > 10 ? 32 : 12, kickMode && lungeX > 10 ? -36 : -14);
  ctx.stroke();

  ctx.strokeStyle = '#dca47c';
  ctx.lineWidth = 9.5;
  ctx.beginPath();
  ctx.moveTo(-8, -50); ctx.lineTo(-10, -18);
  ctx.moveTo(8, -50); ctx.lineTo(kickMode && lungeX > 10 ? 30 : 12, kickMode && lungeX > 10 ? -36 : -18);
  ctx.stroke();

  // Meias brancas listradas
  ctx.fillStyle = '#f2f4f8';
  ctx.fillRect(-14, -26, 8, 12);
  ctx.fillStyle = isRedTrack ? '#e52432' : '#263859';
  ctx.fillRect(-14, -24, 8, 2.4);

  drawSkate(-10, -3, 0);
  drawSkate(kickMode && lungeX > 10 ? 34 : 12, kickMode && lungeX > 10 ? -34 : -3, kickMode && lungeX > 10 ? -0.5 : 0);

  // Shortinho anos 80 com debrum branco (vermelho ou azul-petróleo)
  ctx.fillStyle = outline;
  drawRoundedRect(ctx, -18, -62, 36, 20, 7); ctx.fill();
  ctx.fillStyle = isRedTrack ? '#db2334' : '#32527a';
  drawRoundedRect(ctx, -15, -59, 30, 14, 5); ctx.fill();
  ctx.fillStyle = '#f5f7fa';
  ctx.fillRect(-15, -47, 30, 2.2);

  // Tronco: Jaqueta vermelha com faixas brancas + camiseta branca OU Polo branca com friso!
  ctx.fillStyle = outline;
  drawRoundedRect(ctx, -19, -104, 38, 46, 12); ctx.fill();
  if (isRedTrack) {
    ctx.fillStyle = '#db2334';
    drawRoundedRect(ctx, -16, -101, 32, 40, 9); ctx.fill();
    // Camiseta branca aberta no centro + listra branca esportiva
    ctx.fillStyle = '#f5f7fa';
    ctx.fillRect(-5, -100, 12, 38);
    ctx.fillRect(-16, -86, 32, 4.5);
  } else {
    ctx.fillStyle = '#f2f4f8';
    drawRoundedRect(ctx, -16, -101, 32, 40, 9); ctx.fill();
    ctx.fillStyle = '#32527a';
    ctx.fillRect(-16, -100, 32, 4.5);
  }

  // Braço/punho atacando
  if (!kickMode && lungeX > 8) {
    ctx.strokeStyle = outline;
    ctx.lineWidth = 14;
    ctx.beginPath(); ctx.moveTo(10, -88); ctx.lineTo(42, -88); ctx.stroke();
    ctx.strokeStyle = isRedTrack ? '#db2334' : '#dca47c';
    ctx.lineWidth = 9;
    ctx.beginPath(); ctx.moveTo(10, -88); ctx.lineTo(38, -88); ctx.stroke();
    ctx.fillStyle = outline; fillCircle(ctx, 44, -88, 10);
    ctx.fillStyle = '#dca47c'; fillCircle(ctx, 44, -88, 7.2);
  }

  // Cabeça + cabelo + faixa branca anos 80 no de vermelho!
  ctx.fillStyle = outline;
  fillCircle(ctx, 2, -121, 18.5);
  ctx.fillStyle = '#e0aa84';
  fillCircle(ctx, 2, -121, 15.5);
  // Cabelo
  ctx.fillStyle = isRedTrack ? '#231919' : '#6e4c30';
  fillEllipse(ctx, 0, -132, 16, 8.5, -0.1);
  if (isRedTrack) {
    // Faixa branca anos 80 na testa!
    ctx.fillStyle = '#f5f7fa';
    ctx.fillRect(-13, -131, 30, 5.2);
  }
  // Olhos + sorriso radiante
  ctx.fillStyle = outline;
  fillCircle(ctx, 7, -121, 2.0);
  fillCircle(ctx, 13, -121, 1.8);
  ctx.fillStyle = '#f5f7fa';
  fillEllipse(ctx, 10, -113.5, 4.5, 2.2, 0);

  ctx.restore();
}

export function drawMallipeDuo(ctx, fighter, tick) {
  const ext = Math.max(0, getMoveExt(fighter));
  const isVictory = fighter.state === 'VICTORY';
  const activeIdx = fighter.duoTurn % 2; // 0 = Vermelho ataca | 1 = Polo Branca ataca
  const pose = fighter.currentMove ? fighter.currentMove.pose : '';
  const isKick = pose.includes('kick') || pose === 'sweep' || pose === 'airKick';

  if (isVictory) {
    // Pose de Vitória: os dois de TESTAS COLADAS ILUMINADAS (referência HYubVHLW8AEw94b.jpg!)
    ctx.save();
    ctx.fillStyle = 'rgba(255, 238, 166, 0.36)';
    fillCircle(ctx, 0, -118, 56 + Math.sin(tick * 0.16) * 5);
    ctx.fillStyle = 'rgba(255, 248, 220, 0.55)';
    fillCircle(ctx, 0, -118, 26);

    drawSkaterCharacter(ctx, -18, 0, { isRedTrack: true, lungeX: 0, lungeY: 0, kickMode: false, tick, scale: 0.96 });
    ctx.save();
    ctx.translate(18, 0);
    ctx.scale(-1, 1);
    drawSkaterCharacter(ctx, 0, 0, { isRedTrack: false, lungeX: 0, lungeY: 0, kickMode: false, tick, scale: 1.0 });
    ctx.restore();
    ctx.restore();
    return;
  }

  // Parceiro de polo branca (atrás ou avançando na vez dele)
  drawSkaterCharacter(ctx, -22, 0, {
    isRedTrack: false,
    lungeX: activeIdx === 1 ? ext * 64 : 0,
    lungeY: 0,
    kickMode: isKick,
    tick,
    scale: 1.0
  });

  // Parceiro de jaqueta vermelha + faixa branca (na frente ou avançando na vez dele)
  drawSkaterCharacter(ctx, 18, 0, {
    isRedTrack: true,
    lungeX: activeIdx === 0 ? ext * 60 : 0,
    lungeY: 0,
    kickMode: isKick,
    tick,
    scale: 0.95
  });
}

// =========================================================================
// 4. MY NAME IS FATIMA. I AM NOT BIBI — BURCA AZUL / TRAJE AFEGÃO / NOVAIORQUINA!
// =========================================================================
export function drawFatimaFighter(ctx, fighter, tick) {
  const outline = '#1d1424';
  const ext = Math.max(0, getMoveExt(fighter));
  const isVictory = fighter.state === 'VICTORY';
  const traditionalAfghan = Boolean(fighter.burkaThrown) && !isVictory;
  const sway = Math.sin(tick * 0.16) * 4;
  const bob = Math.sin(tick * 0.12) * 2.5;

  ctx.save();
  ctx.translate(0, bob);

  if (isVictory) {
    // POSE DE VITÓRIA: Traje lindo de mulher moderna novaiorquina (trench coat camel elegante, cabelos soltos, óculos estilosos!)
    // Botas/saltos modernos
    ctx.fillStyle = outline;
    drawRoundedRect(ctx, -16, -24, 12, 24, 4); ctx.fill();
    drawRoundedRect(ctx, 6, -24, 12, 24, 4); ctx.fill();
    ctx.fillStyle = '#241c24';
    drawRoundedRect(ctx, -14, -22, 8, 20, 3); ctx.fill();
    drawRoundedRect(ctx, 8, -22, 8, 20, 3); ctx.fill();

    // Trench coat novaiorquino camel elegante + gola alta preta por baixo
    ctx.fillStyle = outline;
    ctx.beginPath();
    ctx.moveTo(-22, -104); ctx.lineTo(22, -104);
    ctx.lineTo(30, -20); ctx.lineTo(-30, -20);
    ctx.closePath(); ctx.fill();

    ctx.fillStyle = '#d4a66e';
    ctx.beginPath();
    ctx.moveTo(-18, -100); ctx.lineTo(18, -100);
    ctx.lineTo(26, -24); ctx.lineTo(-26, -24);
    ctx.closePath(); ctx.fill();
    // Gola alta preta moderna + cinto
    ctx.fillStyle = '#1f1d28';
    ctx.fillRect(-7, -100, 14, 72);
    ctx.fillRect(-21, -66, 42, 6);
    ctx.fillStyle = '#f7c33c';
    ctx.fillRect(-4, -67, 8, 8);

    // Cabelos castanhos longos soltos esvoaçantes + rosto confiante + óculos modernos
    ctx.fillStyle = outline;
    fillEllipse(ctx, -4, -118, 24, 26, -0.05);
    ctx.fillStyle = '#2d1c18';
    fillEllipse(ctx, -4, -118, 21, 23, -0.05);
    ctx.fillStyle = '#e0ac84';
    fillCircle(ctx, 4, -122, 15.5);
    // Óculos escuros chiques de Nova York
    ctx.fillStyle = '#1b1524';
    fillEllipse(ctx, 6, -123, 5.8, 3.8, -0.1);
    fillEllipse(ctx, 15, -123, 5.2, 3.6, 0.1);
    ctx.fillStyle = '#d92638';
    fillEllipse(ctx, 10, -114, 4.2, 2.0, 0);

    // Frase oficial acima
    ctx.textAlign = 'center';
    ctx.font = '900 italic 13px system-ui, sans-serif';
    ctx.lineWidth = 4;
    ctx.strokeStyle = outline;
    ctx.strokeText('MY NAME IS FATIMA. I AM NOT BIBI', 0, -156);
    ctx.fillStyle = '#f7c33c';
    ctx.fillText('MY NAME IS FATIMA. I AM NOT BIBI', 0, -156);

    ctx.restore();
    return;
  }

  if (traditionalAfghan) {
    // ENQUANTO A BURCA ESTÁ NO BIRO (SP): Traje típico tradicional afegão ricamente bordado!
    ctx.fillStyle = outline;
    ctx.beginPath();
    ctx.moveTo(-22, -104); ctx.lineTo(22, -104);
    ctx.lineTo(34 + sway * 0.4, -4); ctx.lineTo(-34 + sway * 0.4, -4);
    ctx.closePath(); ctx.fill();

    // Vestido tradicional vermelho-carmim com bordados dourados e barra azul-turquesa
    ctx.fillStyle = '#b81d2c';
    ctx.beginPath();
    ctx.moveTo(-18, -100); ctx.lineTo(18, -100);
    ctx.lineTo(30 + sway * 0.4, -8); ctx.lineTo(-30 + sway * 0.4, -8);
    ctx.closePath(); ctx.fill();

    // Bordado geométrico dourado tradicional no peito e na barra
    ctx.fillStyle = '#f5c23b';
    ctx.fillRect(-13, -92, 26, 22);
    ctx.fillStyle = '#1854a8';
    ctx.fillRect(-10, -89, 20, 16);
    ctx.fillStyle = '#f5c23b';
    for (let i = -2; i <= 2; i++) {
      fillCircle(ctx, i * 10 + sway * 0.3, -18, 3.2);
    }

    // Cabelos longos soltos + rosto determinado
    ctx.fillStyle = outline;
    fillEllipse(ctx, -4, -118, 22, 24, 0);
    ctx.fillStyle = '#231614';
    fillEllipse(ctx, -4, -118, 19, 21, 0);
    ctx.fillStyle = '#e0ac84';
    fillCircle(ctx, 4, -122, 15);
    ctx.fillStyle = outline;
    fillCircle(ctx, 7, -123, 2.0);
    fillCircle(ctx, 13, -123, 1.8);
  } else {
    // VISUAL DE COMBATE: Burca azul-celeste plissada com telinha nos olhos!
    ctx.fillStyle = outline;
    ctx.beginPath();
    ctx.moveTo(-20, -138);
    ctx.quadraticCurveTo(0, -150, 20, -136);
    ctx.lineTo(34 + sway * 0.5, -4);
    ctx.lineTo(-34 + sway * 0.5, -4);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#4784e0';
    ctx.beginPath();
    ctx.moveTo(-16, -134);
    ctx.quadraticCurveTo(0, -145, 16, -133);
    ctx.lineTo(30 + sway * 0.5, -8);
    ctx.lineTo(-30 + sway * 0.5, -8);
    ctx.closePath();
    ctx.fill();

    // Pregas / plissado cel-shaded da burca azul
    ctx.fillStyle = '#2d5eb0';
    ctx.fillRect(-20, -104, 7, 94);
    ctx.fillRect(-5, -96, 6, 86);
    ctx.fillRect(10, -98, 6, 88);
    ctx.fillStyle = '#7bb2ff';
    fillEllipse(ctx, 4, -134, 11, 5, 0);

    // Telinha retangular nos olhos (referência real da burca afegã)
    ctx.fillStyle = '#1b2b4a';
    drawRoundedRect(ctx, 2, -128, 16, 10, 3);
    ctx.fill();
    ctx.strokeStyle = '#7bb2ff';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(6, -128); ctx.lineTo(6, -118);
    ctx.moveTo(10, -128); ctx.lineTo(10, -118);
    ctx.moveTo(14, -128); ctx.lineTo(14, -118);
    ctx.moveTo(2, -123); ctx.lineTo(18, -123);
    ctx.stroke();
  }

  // Golpe de tecido / punho estendendo nos ataques normais
  if (ext > 0.1) {
    const reach = 22 + ext * 68;
    ctx.fillStyle = outline;
    fillEllipse(ctx, reach * 0.55, -84, reach * 0.55, 13, 0);
    ctx.fillStyle = traditionalAfghan ? '#f5c23b' : '#7bb2ff';
    fillEllipse(ctx, reach * 0.55, -84, reach * 0.48, 9, 0);
  }

  ctx.restore();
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
// 6. BURCA DA FATIMA SUFOCANDO O BIRO (ESTILO CAPA DO DOUTOR ESTRANHO!)
// =========================================================================
export function drawBurkaTrapOnBiro(ctx, dummy, trap, tick) {
  if (!trap || !trap.active) return;
  const squeeze = Math.sin(tick * 0.85) * 4;
  ctx.save();
  ctx.translate(dummy.x, dummy.y - 68);
  ctx.fillStyle = '#1d1424';
  fillEllipse(ctx, 0, 0, 38 - squeeze * 0.5, 68 + squeeze * 0.4, Math.sin(tick * 0.5) * 0.08);
  ctx.fillStyle = '#4784e0';
  fillEllipse(ctx, 0, 0, 34 - squeeze * 0.5, 63 + squeeze * 0.4, Math.sin(tick * 0.5) * 0.08);
  ctx.fillStyle = '#2d5eb0';
  ctx.fillRect(-16, -50, 7, 98);
  ctx.fillRect(6, -50, 7, 98);
  ctx.fillStyle = '#7bb2ff';
  ctx.strokeStyle = '#1d1424';
  ctx.lineWidth = 3;
  // Faixas apertando!
  ctx.beginPath();
  ctx.moveTo(-34, -18); ctx.lineTo(34, -10);
  ctx.moveTo(-34, 12); ctx.lineTo(34, 20);
  ctx.stroke();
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
