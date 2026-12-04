// Bora Pra Rua — Motor de Personagens Mo.co (~6 cabeças) × Postura MK (Zero-GC)
// Regras absolutas:
//   1. Contorno externo único (#22121f) envolvendo corpo + roupas/balaclava + tênis
//   2. ZERO strokes internos (separação 100% por blocos de cor chapada + cel-shading via source-atop)
//   3. Zero-GC no loop 60Hz (buffers offscreen pré-alocados, esqueleto S pré-alocado, cada forma com beginPath próprio)

export const MODEL_SCALE = 0.78;

const BUF_W = 420;
const BUF_H = 420;
const BUF_OX = 200;
const BUF_OY = 330;

// Paletas chapadas por personagem (zero gradientes, zero strokes internos)
export const CHARACTER_SKINS = {
  GOSTOSO_DA_PAULISTA: {
    id: 'GOSTOSO_DA_PAULISTA',
    hasBalaclava: true,
    hasShades: true,
    hasShirt: false,
    pantsBoost: 2.4,
    outline: '#22121f',

    // Pele bronzeada quente (sem camisa)
    skinBase: '#dba077',
    skinShade: '#b3714b',
    skinDeep: '#874c2f',
    skinLight: '#f2c5a2',

    // Balaclava / camiseta vermelha amarrada na cabeça
    maskBase: '#e53333',
    maskShade: '#a81922',
    maskLight: '#ff6b63',

    // Óculos escuros
    shadesDark: '#1b1524',
    shadesGlint: '#d2f2ff',

    // Calça cinza moletom com faixa lateral escura
    pantsBase: '#c6cbd4',
    pantsShade: '#9097a8',
    pantsStripe: '#29334a',
    pantsWaist: '#3a4257',

    // Tênis branco + detalhe azul royal + sola escura
    shoeBase: '#f4f6fa',
    shoeFar: '#cfd5e3',
    shoeShade: '#bcc4d4',
    shoeAccent: '#1f5be0',
    shoeAccentFar: '#1641a6',
    shoeSole: '#283042'
  },

  BIRO: {
    id: 'BIRO',
    hasBalaclava: false,
    hasShades: false,
    hasShirt: true,
    pantsBoost: 2.0,
    outline: '#22121f',

    // Paleta urbana cinza-ardósia característica do Biro (manequim padrão de treino/rua!)
    skinBase: '#c9a68a',
    skinShade: '#9e7a60',
    skinDeep: '#73533d',
    skinLight: '#e3c4aa',

    // Regata / camiseta esportiva cinza-ardósia do Biro
    shirtBase: '#7c8ca3',
    shirtShade: '#4f5d73',
    shirtLight: '#bac8db',
    shirtTrim: '#f7c33c',

    // Cabelo / faixa de cabeça estilosa
    hairBase: '#2d3442',
    hairLight: '#4b556b',
    headband: '#f7c33c',

    // Calça esportiva grafite com listra ouro discreta
    pantsBase: '#485266',
    pantsShade: '#313847',
    pantsStripe: '#f7c33c',
    pantsWaist: '#242936',

    // Tênis grafite + detalhe dourado
    shoeBase: '#d8dee8',
    shoeFar: '#aeb6c4',
    shoeShade: '#9aa4b5',
    shoeAccent: '#f7c33c',
    shoeAccentFar: '#c89828',
    shoeSole: '#222630'
  }
};

function clamp(v, min, max) {
  return v < min ? min : v > max ? max : v;
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function solveTwoBone(sx, sy, ex, ey, l1, l2, bendDir, out) {
  const dx = ex - sx;
  const dy = ey - sy;
  let dist = Math.hypot(dx, dy) || 0.001;
  let a = l1;
  let b = l2;
  if (dist > (l1 + l2) * 0.996) {
    const s = dist / ((l1 + l2) * 0.996);
    a *= s;
    b *= s;
  } else if (dist < Math.abs(l1 - l2) + 2) {
    dist = Math.abs(l1 - l2) + 2;
  }
  const baseAngle = Math.atan2(dy, dx);
  const cosA = clamp((a * a + dist * dist - b * b) / (2 * a * dist), -1, 1);
  const jointAngle = baseAngle + Math.acos(cosA) * bendDir;
  out.x = sx + Math.cos(jointAngle) * a;
  out.y = sy + Math.sin(jointAngle) * a;
}

function fillCircle(c, x, y, r) {
  if (r <= 0.2) return;
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.fill();
}

function fillEllipse(c, x, y, rx, ry, rot) {
  if (rx <= 0.2 || ry <= 0.2) return;
  c.beginPath();
  c.ellipse(x, y, rx, ry, rot || 0, 0, Math.PI * 2);
  c.fill();
}

function fillQuad(c, x0, y0, x1, y1, x2, y2, x3, y3, pad) {
  c.beginPath();
  c.moveTo(x0, y0);
  c.lineTo(x1, y1);
  c.lineTo(x2, y2);
  c.lineTo(x3, y3);
  c.closePath();
  c.fill();
  if (pad > 0) {
    c.lineJoin = 'round';
    c.lineCap = 'round';
    c.lineWidth = pad * 2;
    c.strokeStyle = c.fillStyle;
    c.stroke();
  }
}

function fillPent(c, x0, y0, x1, y1, x2, y2, x3, y3, x4, y4, pad) {
  c.beginPath();
  c.moveTo(x0, y0);
  c.lineTo(x1, y1);
  c.lineTo(x2, y2);
  c.lineTo(x3, y3);
  c.lineTo(x4, y4);
  c.closePath();
  c.fill();
  if (pad > 0) {
    c.lineJoin = 'round';
    c.lineCap = 'round';
    c.lineWidth = pad * 2;
    c.strokeStyle = c.fillStyle;
    c.stroke();
  }
}

function fillBallBridge(c, x1, y1, r1, x2, y2, r2, bulge) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const dist = Math.hypot(dx, dy);
  if (dist < 0.5) return;

  const angle = Math.atan2(dy, dx);
  const sinA = clamp((r1 - r2) / dist, -0.94, 0.94);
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
  const k = bulge || 0;

  const c1x = (p1x + p2x) * 0.5 + (midX - (p1x + p2x) * 0.5) * k;
  const c1y = (p1y + p2y) * 0.5 + (midY - (p1y + p2y) * 0.5) * k;
  const c2x = (p3x + p4x) * 0.5 + (midX - (p3x + p4x) * 0.5) * k;
  const c2y = (p3y + p4y) * 0.5 + (midY - (p3y + p4y) * 0.5) * k;

  c.beginPath();
  c.moveTo(p1x, p1y);
  c.quadraticCurveTo(c1x, c1y, p2x, p2y);
  c.lineTo(p3x, p3y);
  c.quadraticCurveTo(c2x, c2y, p4x, p4y);
  c.closePath();
  c.fill();
}

function drawRoundedRect(c, x, y, w, h, r) {
  const rr = Math.min(r, w * 0.5, h * 0.5);
  c.beginPath();
  c.moveTo(x + rr, y);
  c.arcTo(x + w, y, x + w, y + h, rr);
  c.arcTo(x + w, y + h, x, y + h, rr);
  c.arcTo(x, y + h, x, y, rr);
  c.arcTo(x, y, x + w, y, rr);
  c.closePath();
}

function fillMocoArm(c, s, m, fore, e, pad) {
  const p = pad || 0;
  fillCircle(c, s.x, s.y, s.r + p);
  fillCircle(c, m.x, m.y, m.r + p);
  fillCircle(c, fore.x, fore.y, fore.r + p);
  fillCircle(c, e.x, e.y, e.r + p);
  fillBallBridge(c, s.x, s.y, s.r + p, m.x, m.y, m.r + p, 0.08);
  fillBallBridge(c, m.x, m.y, m.r + p, fore.x, fore.y, fore.r + p, -0.02);
  fillBallBridge(c, fore.x, fore.y, fore.r + p, e.x, e.y, e.r + p, 0.08);
}

function fillMocoLeg(c, s, m, calf, e, pad, pantsBoost) {
  const p = pad || 0;
  const pb = pantsBoost || 0;
  fillCircle(c, s.x, s.y, s.r + pb * 1.1 + p);
  fillCircle(c, m.x, m.y, m.r + pb * 1.15 + p);
  fillCircle(c, calf.x, calf.y, calf.r + pb * 1.2 + p);
  fillCircle(c, e.x, e.y, e.r + pb * 0.45 + p);
  fillBallBridge(c, s.x, s.y, s.r + pb * 1.1 + p, m.x, m.y, m.r + pb * 1.15 + p, 0.06);
  fillBallBridge(c, m.x, m.y, m.r + pb * 1.15 + p, calf.x, calf.y, calf.r + pb * 1.2 + p, -0.03);
  fillBallBridge(c, calf.x, calf.y, calf.r + pb * 1.2 + p, e.x, e.y, e.r + pb * 0.45 + p, 0.08);
}

function fillAnatomicFist(c, x, y, angle, scale, pad) {
  const s = scale;
  const p = pad || 0;
  c.save();
  c.translate(x, y);
  c.rotate(angle);

  c.beginPath();
  c.moveTo(-4.0 * s, -3.2 * s);
  c.lineTo(3.6 * s, -4.4 * s);
  c.lineTo(7.2 * s, -2.2 * s);
  c.lineTo(7.4 * s, 1.8 * s);
  c.lineTo(4.2 * s, 4.6 * s);
  c.lineTo(-3.2 * s, 3.8 * s);
  c.closePath();
  c.fill();
  if (p > 0) {
    c.lineJoin = 'round';
    c.lineCap = 'round';
    c.lineWidth = p * 2;
    c.strokeStyle = c.fillStyle;
    c.stroke();
  }

  fillPent(
    c,
    -1.6 * s, -3.4 * s,
    1.6 * s, -5.8 * s,
    5.0 * s, -4.4 * s,
    3.8 * s, -1.6 * s,
    -0.4 * s, -1.2 * s,
    p
  );
  c.restore();
}

function fillAnatomicFoot(c, x, y, angle, scale, pad, mode) {
  const s = scale;
  const p = pad || 0;
  c.save();
  c.translate(x, y);
  if (angle) c.rotate(angle);

  c.beginPath();
  if (mode === 'front34') {
    c.moveTo(-3.8 * s, -11.0 * s);
    c.lineTo(3.8 * s, -11.0 * s);
    c.lineTo(5.4 * s, -5.2 * s);
    c.lineTo(9.4 * s, -2.2 * s);
    c.lineTo(9.0 * s, 0.4 * s);
    c.lineTo(-7.2 * s, 0.4 * s);
    c.lineTo(-7.6 * s, -2.6 * s);
    c.lineTo(-5.0 * s, -5.8 * s);
  } else {
    c.moveTo(-3.8 * s, -10.8 * s);
    c.lineTo(3.6 * s, -10.8 * s);
    c.lineTo(7.2 * s, -5.6 * s);
    c.lineTo(13.8 * s, -3.0 * s);
    c.lineTo(14.2 * s, 0.4 * s);
    c.lineTo(-6.8 * s, 0.4 * s);
    c.lineTo(-7.2 * s, -3.0 * s);
    c.lineTo(-4.8 * s, -6.2 * s);
  }
  c.closePath();
  c.fill();
  if (p > 0) {
    c.lineJoin = 'round';
    c.lineCap = 'round';
    c.lineWidth = p * 2;
    c.strokeStyle = c.fillStyle;
    c.stroke();
  }
  c.restore();
}

// Curva de 3 estados (The Animator's Survival Kit): Startup negativo -> Active extremo -> Recovery suave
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

// =========================================================================
// ESQUELETO ÚNICO PRÉ-ALOCADO (ZERO-GC)
// =========================================================================
const S = {
  pelvis: { x: 0, y: 0, r: 12.6 },
  waist:  { x: 0, y: 0, r: 8.8 },
  chestL: { x: 0, y: 0, r: 11.6 },
  chestR: { x: 0, y: 0, r: 10.6 },
  neck:   { x: 0, y: 0, r: 5.0 },
  head:   { x: 0, y: 0, r: 14.8 },
  jaw:    { x: 0, y: 0, r: 8.8 },

  // Perna esquerda (próxima da câmera)
  llS:    { x: 0, y: 0, r: 9.2 },
  llM:    { x: 0, y: 0, r: 6.1 },
  llCalf: { x: 0, y: 0, r: 6.3 },
  llE:    { x: 0, y: 0, r: 4.0 },
  llFootAngle: 0,
  llFootScale: 1.42,

  // Perna direita (distante/avançada)
  rlS:    { x: 0, y: 0, r: 8.8 },
  rlM:    { x: 0, y: 0, r: 5.9 },
  rlCalf: { x: 0, y: 0, r: 6.1 },
  rlE:    { x: 0, y: 0, r: 3.8 },
  rlFootAngle: 0,
  rlFootScale: 1.38,

  // Braço direito (distante/avançado)
  raS:    { x: 0, y: 0, r: 6.8 },
  raM:    { x: 0, y: 0, r: 5.0 },
  raFore: { x: 0, y: 0, r: 5.3 },
  raE:    { x: 0, y: 0, r: 4.0 },
  raFistAngle: -0.58,
  raFistScale: 1.24,

  // Braço esquerdo (próximo da câmera)
  laS:    { x: 0, y: 0, r: 7.5 },
  laM:    { x: 0, y: 0, r: 5.4 },
  laFore: { x: 0, y: 0, r: 5.7 },
  laE:    { x: 0, y: 0, r: 4.3 },
  laFistAngle: -0.34,
  laFistScale: 1.32,

  // Auxiliares pré-alocados para sombra projetada do braço esquerdo (Zero-GC!)
  laS_sh:    { x: 0, y: 0, r: 6.8 },
  laM_sh:    { x: 0, y: 0, r: 5.1 },
  laFore_sh: { x: 0, y: 0, r: 5.4 },
  laE_sh:    { x: 0, y: 0, r: 4.0 },

  // Transformação de corpo inteiro (Roll / Knockdown / Rotação)
  bodyRot: 0,
  bodyPivotX: 0,
  bodyPivotY: -100,

  // Expressão e efeitos
  clothSway: 0,
  headTilt: 0,
  face: 'normal', // 'normal' | 'blink' | 'focus' | 'effort' | 'hurt'
  opticGlow: 0,   // 0..1 brilho nos óculos durante o RAJADÃO!
  llKneeDir: -1,
  rlKneeDir: -1,
  raElbowDir: 1,
  laElbowDir: 1,
  llL1: 52.5,
  llL2: 52.0,
  rlL1: 53.5,
  rlL2: 53.0,
  raL1: 28.5,
  raL2: 29.5,
  laL1: 29.0,
  laL2: 29.5
};

const tmpJoint = { x: 0, y: 0 };

function solveLimbsFromTargets() {
  // Perna esquerda (próxima)
  solveTwoBone(S.llS.x, S.llS.y, S.llE.x, S.llE.y, S.llL1, S.llL2, S.llKneeDir, tmpJoint);
  S.llM.x = tmpJoint.x;
  S.llM.y = tmpJoint.y;
  S.llCalf.x = S.llM.x + (S.llE.x - S.llM.x) * 0.34 - 1.4;
  S.llCalf.y = S.llM.y + (S.llE.y - S.llM.y) * 0.34;

  // Perna direita (distante/avançada)
  solveTwoBone(S.rlS.x, S.rlS.y, S.rlE.x, S.rlE.y, S.rlL1, S.rlL2, S.rlKneeDir, tmpJoint);
  S.rlM.x = tmpJoint.x;
  S.rlM.y = tmpJoint.y;
  S.rlCalf.x = S.rlM.x + (S.rlE.x - S.rlM.x) * 0.34 - 1.4;
  S.rlCalf.y = S.rlM.y + (S.rlE.y - S.rlM.y) * 0.34;

  // Braço direito (distante/avançado)
  solveTwoBone(S.raS.x, S.raS.y, S.raE.x, S.raE.y, S.raL1, S.raL2, S.raElbowDir, tmpJoint);
  S.raM.x = tmpJoint.x;
  S.raM.y = tmpJoint.y;
  S.raFore.x = S.raM.x + (S.raE.x - S.raM.x) * 0.36;
  S.raFore.y = S.raM.y + (S.raE.y - S.raM.y) * 0.36;

  // Braço esquerdo (próximo)
  solveTwoBone(S.laS.x, S.laS.y, S.laE.x, S.laE.y, S.laL1, S.laL2, S.laElbowDir, tmpJoint);
  S.laM.x = tmpJoint.x;
  S.laM.y = tmpJoint.y;
  S.laFore.x = S.laM.x + (S.laE.x - S.laM.x) * 0.36;
  S.laFore.y = S.laM.y + (S.laE.y - S.laM.y) * 0.36;
}

function attachShouldersAndHips() {
  const chestCx = (S.chestL.x + S.chestR.x) * 0.5 + 1;
  const chestCy = (S.chestL.y + S.chestR.y) * 0.5;
  S.neck.x = chestCx + 0.6 + S.headTilt * 6;
  S.neck.y = chestCy - 15.5;
  S.head.x = chestCx + 2.8 + S.headTilt * 14;
  S.head.y = chestCy - 33.5 + Math.abs(S.headTilt) * 3;
  S.jaw.x = S.head.x + 6.4;
  S.jaw.y = S.head.y + 8.0;

  S.llS.x = S.pelvis.x - 7.8;
  S.llS.y = S.pelvis.y + 5;
  S.rlS.x = S.pelvis.x + 8.2;
  S.rlS.y = S.pelvis.y + 4;

  S.raS.x = S.chestR.x + 7.4;
  S.raS.y = S.chestR.y - 2;
  S.laS.x = S.chestL.x - 8.2;
  S.laS.y = S.chestL.y - 1;
}

function computeMocoPose(fighter, tick) {
  const t = tick / 60 + (fighter.isDummy ? 1.45 : 0);
  const bounce = Math.sin(t * 3.5);
  const chestLag = Math.sin(t * 3.5 - 0.45);
  const headLag = Math.sin(t * 3.5 - 0.80);
  const guardLag = Math.sin(t * 3.5 - 0.60);
  const sway = Math.cos(t * 1.75) * 1.4;

  // Reset defaults (guarda 3/4 MK aprovada em teste-anatomia.html!)
  S.bodyRot = 0;
  S.bodyPivotX = 0;
  S.bodyPivotY = -100;
  S.headTilt = 0;
  S.opticGlow = 0;
  S.clothSway = Math.sin(t * 3.5 - 1.15) * 1.6 - clamp(fighter.vx * fighter.facing * 0.6, -7, 7);
  S.face = (tick % 220 > 213) ? 'blink' : 'normal';

  S.llKneeDir = -1;
  S.rlKneeDir = -1;
  S.raElbowDir = 1;
  S.laElbowDir = 1;
  S.llL1 = 52.5; S.llL2 = 52.0;
  S.rlL1 = 53.5; S.rlL2 = 53.0;
  S.raL1 = 28.5; S.raL2 = 29.5;
  S.laL1 = 29.0; S.laL2 = 29.5;

  S.llFootAngle = 0; S.llFootScale = 1.42;
  S.rlFootAngle = 0; S.rlFootScale = 1.38;
  S.raFistAngle = -0.58 + guardLag * 0.07; S.raFistScale = 1.24;
  S.laFistAngle = -0.32 - guardLag * 0.06; S.laFistScale = 1.32;

  const breath = (chestLag * 0.5 + 0.5) * 0.55;
  S.pelvis.x = -3 + sway * 0.5;
  S.pelvis.y = -117 + bounce * 2.2;
  S.waist.x = -1.5 + sway * 0.65;
  S.waist.y = S.pelvis.y - 18 + chestLag * 0.45;

  S.chestL.x = S.waist.x - 7.6 + sway * 0.18;
  S.chestL.y = S.waist.y - 20 + chestLag * 0.8;
  S.chestL.r = 11.6 + breath;

  S.chestR.x = S.waist.x + 8.8 + sway * 0.18;
  S.chestR.y = S.waist.y - 21.5 + chestLag * 0.8;
  S.chestR.r = 10.6 + breath * 0.85;

  attachShouldersAndHips();
  S.head.x += headLag * 0.55;
  S.head.y += headLag * 0.85;
  S.jaw.x = S.head.x + 6.4;
  S.jaw.y = S.head.y + 8.0;

  // Pés firmes no chão
  S.llE.x = -24; S.llE.y = -11;
  S.rlE.x = 28;  S.rlE.y = -13;

  // Guarda MK
  S.raE.x = S.chestR.x + 37 + Math.cos(t * 3.5 - 0.5) * 2.0;
  S.raE.y = S.chestR.y - 3 + guardLag * 3.2;
  S.laE.x = S.chestL.x - 1 + Math.cos(t * 3.5 - 0.85) * 1.8;
  S.laE.y = S.chestL.y + 19 + guardLag * 2.8;

  // =========================================================
  // 1. ROLL KOF (Cambalhota acrobática compacta!)
  // =========================================================
  if (fighter.state === 'ROLL') {
    const dir = fighter.rollDir * fighter.facing;
    S.bodyRot = tick * 0.44 * dir;
    S.bodyPivotX = 0;
    S.bodyPivotY = -66;
    S.pelvis.x = -4; S.pelvis.y = -66;
    S.waist.x = 2;   S.waist.y = -82;
    S.chestL.x = 0;  S.chestL.y = -98;
    S.chestR.x = 14; S.chestR.y = -98;
    S.headTilt = 0.25;
    attachShouldersAndHips();
    S.llE.x = -22; S.llE.y = -40; S.llFootAngle = 0.45;
    S.rlE.x = 20;  S.rlE.y = -46; S.rlFootAngle = 0.35;
    S.raE.x = 24;  S.raE.y = -78;
    S.laE.x = -10; S.laE.y = -72;
    S.face = 'focus';
    solveLimbsFromTargets();
    return S;
  }

  // =========================================================
  // 2. DASH / BACKDASH
  // =========================================================
  if (fighter.state === 'DASH') {
    const total = fighter.dashForward ? 12 : 11;
    const p = clamp(fighter.stateFrame / total, 0, 1);
    S.face = 'effort';

    if (fighter.dashForward) {
      const lean = p < 0.25 ? -6 : p < 0.78 ? 22 : 10;
      const drop = p < 0.78 ? 14 : 6;
      S.pelvis.x = -6 + lean * 0.2;
      S.pelvis.y = -117 + drop;
      S.waist.x = S.pelvis.x + lean * 0.5;
      S.waist.y = S.pelvis.y - 16;
      S.chestL.x = S.waist.x - 5 + lean * 0.45;
      S.chestL.y = S.waist.y - 18;
      S.chestR.x = S.waist.x + 11 + lean * 0.45;
      S.chestR.y = S.waist.y - 19;
      S.headTilt = lean * 0.012;
      attachShouldersAndHips();

      S.llE.x = -46; S.llE.y = -18; S.llFootAngle = 0.35;
      S.rlE.x = 26;  S.rlE.y = -12; S.rlFootAngle = -0.10;
      S.raE.x = S.chestR.x + 40; S.raE.y = S.chestR.y + 2; S.raFistAngle = -0.2;
      S.laE.x = S.chestL.x - 28; S.laE.y = S.chestL.y + 18; S.laFistAngle = 0.5;
    } else {
      const arc = Math.sin(p * Math.PI);
      S.pelvis.x = -12 * arc;
      S.pelvis.y = -117 - arc * 16;
      S.waist.x = S.pelvis.x - 8 * arc;
      S.waist.y = S.pelvis.y - 18;
      S.chestL.x = S.waist.x - 9;
      S.chestL.y = S.waist.y - 20;
      S.chestR.x = S.waist.x + 8;
      S.chestR.y = S.waist.y - 21;
      S.headTilt = -0.15 * arc;
      attachShouldersAndHips();

      S.llE.x = -34; S.llE.y = -16 - arc * 18; S.llFootAngle = 0.25;
      S.rlE.x = 18;  S.rlE.y = -20 - arc * 14; S.rlFootAngle = -0.2;
      S.raE.x = S.chestR.x + 30; S.raE.y = S.chestR.y - 8;
      S.laE.x = S.chestL.x - 14; S.laE.y = S.chestL.y + 10;
    }
    solveLimbsFromTargets();
    return S;
  }

  // =========================================================
  // 3. WALK (Passada atlética pra frente / recuo em guarda)
  // =========================================================
  if (fighter.state === 'WALK') {
    const forward = fighter.vx * fighter.facing >= 0;
    const w = tick * (forward ? 0.25 : -0.22);
    const s1 = Math.sin(w);
    const c1 = Math.cos(w);
    const lean = forward ? 9 : -6;
    const bob = Math.abs(s1) * 5.5;

    S.pelvis.x = -2 + lean * 0.25;
    S.pelvis.y = -115 - bob * 0.5;
    S.waist.x = S.pelvis.x + lean * 0.45;
    S.waist.y = S.pelvis.y - 18;
    S.chestL.x = S.waist.x - 7.5 + lean * 0.25;
    S.chestL.y = S.waist.y - 20;
    S.chestR.x = S.waist.x + 9.0 + lean * 0.25;
    S.chestR.y = S.waist.y - 21;
    S.headTilt = forward ? 0.08 : -0.05;
    attachShouldersAndHips();

    const strideX = 32;
    S.llE.x = -4 - s1 * strideX;
    S.llE.y = -11 - Math.max(0, -c1) * 16;
    S.llFootAngle = -s1 * 0.16;

    S.rlE.x = 4 + s1 * strideX;
    S.rlE.y = -12 - Math.max(0, c1) * 16;
    S.rlFootAngle = s1 * 0.16;

    S.raE.x = S.chestR.x + 34 - s1 * 7;
    S.raE.y = S.chestR.y - 2 + Math.abs(c1) * 4;
    S.laE.x = S.chestL.x + 2 + s1 * 9;
    S.laE.y = S.chestL.y + 18 - Math.abs(c1) * 3;
    solveLimbsFromTargets();
    return S;
  }

  // =========================================================
  // 4. CROUCH (Agachado firme estilo MK / SF)
  // =========================================================
  if (fighter.state === 'CROUCH') {
    S.pelvis.x = -5; S.pelvis.y = -76;
    S.waist.x = 1;   S.waist.y = -92;
    S.chestL.x = -4; S.chestL.y = -110;
    S.chestR.x = 12; S.chestR.y = -111;
    S.headTilt = 0.12;
    attachShouldersAndHips();

    S.llE.x = -28; S.llE.y = -11; S.llFootAngle = 0.08;
    S.rlE.x = 32;  S.rlE.y = -12; S.rlFootAngle = 0;

    S.raE.x = S.chestR.x + 34; S.raE.y = S.chestR.y + 2; S.raFistAngle = -0.38;
    S.laE.x = S.chestL.x + 8;  S.laE.y = S.chestL.y + 18; S.laFistAngle = -0.22;
    solveLimbsFromTargets();
    return S;
  }

  // =========================================================
  // 5. JUMP / SUPER JUMP (Salto atlético com joelhos recolhidos!)
  // =========================================================
  if (fighter.state === 'JUMP') {
    const rising = fighter.vy < -2;
    const apex = Math.abs(fighter.vy) <= 5;
    S.face = 'focus';
    S.pelvis.x = -2;
    S.pelvis.y = -118;
    S.waist.x = 3;
    S.waist.y = S.pelvis.y - 17;
    S.chestL.x = S.waist.x - 6;
    S.chestL.y = S.waist.y - 19;
    S.chestR.x = S.waist.x + 10;
    S.chestR.y = S.waist.y - 20;
    S.headTilt = rising ? -0.06 : 0.14;
    S.bodyRot = clamp(fighter.vx * fighter.facing * 0.018, -0.16, 0.16);
    S.bodyPivotY = -120;
    attachShouldersAndHips();

    if (rising || apex) {
      // Joelhos dobrados atléticos no ar!
      S.llE.x = -26; S.llE.y = -48; S.llFootAngle = 0.42;
      S.rlE.x = 16;  S.rlE.y = -62; S.rlFootAngle = 0.35;
      S.raE.x = S.chestR.x + 32; S.raE.y = S.chestR.y - 16;
      S.laE.x = S.chestL.x - 8;  S.laE.y = S.chestL.y + 6;
    } else {
      // Descida preparada pra pousar
      S.llE.x = -24; S.llE.y = -24; S.llFootAngle = 0.18;
      S.rlE.x = 24;  S.rlE.y = -32; S.rlFootAngle = 0.15;
      S.raE.x = S.chestR.x + 36; S.raE.y = S.chestR.y - 6;
      S.laE.x = S.chestL.x - 10; S.laE.y = S.chestL.y + 12;
    }
    solveLimbsFromTargets();
    return S;
  }

  // =========================================================
  // 6. BLOCK / GUARD (Alta e Baixa)
  // =========================================================
  if (fighter.state === 'BLOCKSTUN' || fighter.guardActive) {
    const low = fighter.guardCrouching;
    S.face = 'focus';
    S.pelvis.x = -8; S.pelvis.y = low ? -78 : -112;
    S.waist.x = -6;  S.waist.y = S.pelvis.y - 17;
    S.chestL.x = S.waist.x - 8; S.chestL.y = S.waist.y - 19;
    S.chestR.x = S.waist.x + 8; S.chestR.y = S.waist.y - 20;
    S.headTilt = -0.06;
    attachShouldersAndHips();

    S.llE.x = -30; S.llE.y = -11;
    S.rlE.x = 26;  S.rlE.y = -12;

    // Antebraços cruzados fechando a guarda à frente do rosto/peito
    S.raE.x = S.chestR.x + 24; S.raE.y = S.chestR.y - 18; S.raFistAngle = -1.25;
    S.laE.x = S.chestR.x + 18; S.laE.y = S.chestR.y - 10; S.laFistAngle = -1.10;
    solveLimbsFromTargets();
    return S;
  }

  // =========================================================
  // 7. HITSTUN (Arqueado para trás em C-curve dramática!)
  // =========================================================
  if (fighter.state === 'HITSTUN') {
    const recoil = Math.min(1, fighter.stateFrame / 5);
    S.face = 'hurt';
    S.pelvis.x = 6 * recoil;
    S.pelvis.y = -112;
    S.waist.x = -8 * recoil;
    S.waist.y = S.pelvis.y - 18;
    S.chestL.x = S.waist.x - 14;
    S.chestL.y = S.waist.y - 19;
    S.chestR.x = S.waist.x + 2;
    S.chestR.y = S.waist.y - 22;
    S.headTilt = -0.34;
    attachShouldersAndHips();

    S.llE.x = -24; S.llE.y = -11;
    S.rlE.x = 24;  S.rlE.y = -14; S.rlFootAngle = -0.25;

    S.raE.x = S.chestR.x + 24; S.raE.y = S.chestR.y - 28; S.raFistAngle = -0.9;
    S.laE.x = S.chestL.x - 24; S.laE.y = S.chestL.y - 16; S.laFistAngle = -2.2;
    solveLimbsFromTargets();
    return S;
  }

  // =========================================================
  // 8. KNOCKDOWN (Deitado de costas no chão da calçada!)
  // =========================================================
  if (fighter.state === 'KNOCKDOWN') {
    S.face = 'hurt';
    S.bodyRot = -Math.PI * 0.48;
    S.bodyPivotX = -10;
    S.bodyPivotY = -100;
    S.pelvis.x = 62;  S.pelvis.y = -98;
    S.waist.x = 60;   S.waist.y = -116;
    S.chestL.x = 52;  S.chestL.y = -134;
    S.chestR.x = 68;  S.chestR.y = -134;
    S.headTilt = -0.18;
    attachShouldersAndHips();

    S.llE.x = 46; S.llE.y = -10; S.llFootAngle = 0.35;
    S.rlE.x = 76; S.rlE.y = -16; S.rlFootAngle = 0.25;
    S.raE.x = 92; S.raE.y = -126; S.raFistAngle = 0.2;
    S.laE.x = 30; S.laE.y = -118; S.laFistAngle = 2.4;
    solveLimbsFromTargets();
    return S;
  }

  // =========================================================
  // 9. ATTACK (Todos os golpes com antecipação -> impacto -> retorno!)
  // =========================================================
  if (fighter.state === 'ATTACK' && fighter.currentMove) {
    const m = fighter.currentMove;
    const isStartup = fighter.moveFrame < m.startup;
    const isActive = fighter.moveFrame >= m.startup && fighter.moveFrame < m.startup + m.active;
    const k = computeThreeStateFactor(fighter.moveFrame, m);
    const posK = Math.max(0, k);
    S.face = (m.damage >= 75 || m.isLauncher) ? 'effort' : 'focus';

    switch (m.pose) {
      case 'punchLight': {
        // Jab rápido de direita esticado à frente
        S.pelvis.x = -2 + k * 6;
        S.waist.x = 2 + k * 10;
        S.chestL.x = S.waist.x - 8 + k * 4;
        S.chestR.x = S.waist.x + 11 + k * 8;
        S.headTilt = k * 0.08;
        attachShouldersAndHips();

        S.llE.x = -26; S.llE.y = -11;
        S.rlE.x = 32 + posK * 6; S.rlE.y = -12;

        S.raL1 = 30 + posK * 12;
        S.raL2 = 31 + posK * 14;
        S.raE.x = S.raS.x + 28 + k * 54;
        S.raE.y = S.raS.y - 2;
        S.raFistAngle = 0;
        S.raFistScale = 1.24 + posK * 0.42;

        S.laE.x = S.chestL.x - 10 - posK * 10;
        S.laE.y = S.chestL.y + 18;
        break;
      }

      case 'punchMedium': {
        // Direto/cruzado firme com o braço próximo (mais peso visual!)
        S.pelvis.x = 0 + k * 9;
        S.waist.x = 4 + k * 14;
        S.chestL.x = S.waist.x - 2 + k * 12;
        S.chestR.x = S.waist.x + 12 + k * 6;
        S.headTilt = k * 0.12;
        attachShouldersAndHips();

        S.llE.x = -28; S.llE.y = -11;
        S.rlE.x = 36 + posK * 8; S.rlE.y = -12;

        S.laL1 = 32 + posK * 14;
        S.laL2 = 33 + posK * 16;
        S.laE.x = S.laS.x + 20 + k * 76;
        S.laE.y = S.laS.y - 4 - posK * 4;
        S.laFistAngle = -0.06;
        S.laFistScale = 1.32 + posK * 0.62;

        S.raE.x = S.chestR.x + 8 - posK * 16;
        S.raE.y = S.chestR.y + 14;
        break;
      }

      case 'punchHeavy': {
        // Socão pesado demolidor — ombro entra inteiro e punho cresce no impacto!
        S.pelvis.x = k * 12;
        S.pelvis.y = -117 + (isStartup ? 10 : 4);
        S.waist.x = S.pelvis.x + k * 18;
        S.waist.y = S.pelvis.y - 17;
        S.chestL.x = S.waist.x + k * 14;
        S.chestL.y = S.waist.y - 19;
        S.chestR.x = S.waist.x + 14 + k * 8;
        S.chestR.y = S.waist.y - 20;
        S.headTilt = k * 0.16;
        attachShouldersAndHips();

        S.llE.x = -34; S.llE.y = -11; S.llFootAngle = 0.18;
        S.rlE.x = 40 + posK * 10; S.rlE.y = -12;

        S.laL1 = 34 + posK * 18;
        S.laL2 = 35 + posK * 20;
        S.laE.x = S.laS.x + 14 + k * 92;
        S.laE.y = S.laS.y - 2;
        S.laFistAngle = 0;
        S.laFistScale = 1.38 + posK * 0.92;

        S.raE.x = S.chestR.x - 16 - posK * 18;
        S.raE.y = S.chestR.y + 16;
        break;
      }

      case 'kickLight': {
        // Chute frontal baixo/médio rápido
        S.pelvis.x = -4 + k * 6;
        S.waist.x = S.pelvis.x - k * 8;
        S.chestL.x = S.waist.x - 9 - k * 6;
        S.chestR.x = S.waist.x + 7 - k * 6;
        S.headTilt = -k * 0.10;
        attachShouldersAndHips();

        S.llE.x = -20; S.llE.y = -11;
        S.rlL1 = 54 + posK * 10;
        S.rlL2 = 54 + posK * 12;
        S.rlE.x = 24 + k * 78;
        S.rlE.y = -24 - posK * 42;
        S.rlFootAngle = -posK * 0.55;
        S.rlFootScale = 1.38 + posK * 0.35;

        S.raE.x = S.chestR.x + 22; S.raE.y = S.chestR.y + 8;
        S.laE.x = S.chestL.x - 16; S.laE.y = S.chestL.y + 18;
        break;
      }

      case 'kickMedium': {
        // Chute alto/lateral clássico com contrapeso do tronco!
        S.pelvis.x = -2 + k * 10;
        S.pelvis.y = -115 - posK * 4;
        S.waist.x = S.pelvis.x - k * 14;
        S.waist.y = S.pelvis.y - 17;
        S.chestL.x = S.waist.x - 10 - k * 10;
        S.chestL.y = S.waist.y - 18;
        S.chestR.x = S.waist.x + 6 - k * 10;
        S.chestR.y = S.waist.y - 20;
        S.headTilt = -k * 0.16;
        attachShouldersAndHips();

        S.llE.x = -24; S.llE.y = -11;
        S.rlL1 = 56 + posK * 14;
        S.rlL2 = 56 + posK * 14;
        S.rlE.x = 20 + k * 90;
        S.rlE.y = -32 - posK * 92;
        S.rlFootAngle = -posK * 0.85;
        S.rlFootScale = 1.42 + posK * 0.52;

        S.raE.x = S.chestR.x + 18; S.raE.y = S.chestR.y + 14;
        S.laE.x = S.chestL.x - 24; S.laE.y = S.chestL.y + 10;
        break;
      }

      case 'kickHeavy': {
        // Chutão ascendente / Launcher de perna lá no alto!
        S.pelvis.x = 4 + k * 12;
        S.pelvis.y = -114 - posK * 14 + (isStartup ? 16 : 0);
        S.waist.x = S.pelvis.x - k * 18;
        S.waist.y = S.pelvis.y - 17;
        S.chestL.x = S.waist.x - 12 - k * 10;
        S.chestL.y = S.waist.y - 18;
        S.chestR.x = S.waist.x + 4 - k * 10;
        S.chestR.y = S.waist.y - 20;
        S.headTilt = -k * 0.22;
        attachShouldersAndHips();

        S.llE.x = -20; S.llE.y = -11;
        S.rlL1 = 56 + posK * 16;
        S.rlL2 = 56 + posK * 18;
        S.rlE.x = 20 + k * 84;
        S.rlE.y = -34 - posK * 145;
        S.rlFootAngle = -posK * 1.15;
        S.rlFootScale = 1.45 + posK * 0.72;

        S.raE.x = S.chestR.x + 14; S.raE.y = S.chestR.y + 20;
        S.laE.x = S.chestL.x - 26; S.laE.y = S.chestL.y + 16;
        break;
      }

      case 'crouchPunch': {
        // Jab agachado rápido
        S.pelvis.x = -5 + k * 5; S.pelvis.y = -76;
        S.waist.x = 2 + k * 10;  S.waist.y = -92;
        S.chestL.x = S.waist.x - 5 + k * 4; S.chestL.y = -110;
        S.chestR.x = S.waist.x + 11 + k * 8; S.chestR.y = -111;
        S.headTilt = 0.14;
        attachShouldersAndHips();

        S.llE.x = -28; S.llE.y = -11;
        S.rlE.x = 32;  S.rlE.y = -12;

        S.raL1 = 30 + posK * 12;
        S.raL2 = 31 + posK * 14;
        S.raE.x = S.raS.x + 24 + k * 60;
        S.raE.y = S.raS.y + 4;
        S.raFistAngle = 0;
        S.raFistScale = 1.24 + posK * 0.42;

        S.laE.x = S.chestL.x - 6; S.laE.y = S.chestL.y + 18;
        break;
      }

      case 'crouchKick':
      case 'sweep': {
        const isSweep = m.pose === 'sweep';
        S.pelvis.x = -4 + k * 10;
        S.pelvis.y = isSweep ? -56 : -68;
        S.waist.x = S.pelvis.x - 10 - k * 12;
        S.waist.y = S.pelvis.y - 16;
        S.chestL.x = S.waist.x - 10 - k * 8;
        S.chestL.y = S.waist.y - 17;
        S.chestR.x = S.waist.x + 6 - k * 8;
        S.chestR.y = S.waist.y - 19;
        S.headTilt = -0.14;
        attachShouldersAndHips();

        S.llE.x = -34; S.llE.y = -11;
        S.rlL1 = 55 + posK * (isSweep ? 18 : 10);
        S.rlL2 = 55 + posK * (isSweep ? 18 : 12);
        S.rlE.x = 24 + k * (isSweep ? 98 : 78);
        S.rlE.y = -14;
        S.rlFootAngle = -posK * 0.35;
        S.rlFootScale = 1.40 + posK * (isSweep ? 0.65 : 0.32);

        // Mão de apoio perto da calçada na rasteira!
        S.laE.x = S.chestL.x - 20;
        S.laE.y = isSweep ? -16 : S.chestL.y + 24;
        S.raE.x = S.chestR.x + 20;
        S.raE.y = S.chestR.y + 16;
        break;
      }

      case 'uppercut': {
        // Gancho Celeste / Launcher: agacha carregando -> explode com uppercut pro céu!
        if (isStartup) {
          S.pelvis.x = 0; S.pelvis.y = -80;
          S.waist.x = 8;  S.waist.y = -96;
          S.chestL.x = 2; S.chestL.y = -112;
          S.chestR.x = 18; S.chestR.y = -114;
          S.headTilt = 0.16;
          attachShouldersAndHips();

          S.llE.x = -26; S.llE.y = -11;
          S.rlE.x = 32;  S.rlE.y = -12;
          S.laE.x = S.chestL.x + 12; S.laE.y = S.chestL.y + 34; S.laFistAngle = 0.6;
          S.raE.x = S.chestR.x + 24; S.raE.y = S.chestR.y + 14;
        } else {
          S.pelvis.x = 8 * posK;
          S.pelvis.y = -124 - posK * 24;
          S.waist.x = S.pelvis.x + 8 * posK;
          S.waist.y = S.pelvis.y - 19;
          S.chestL.x = S.waist.x - 2 + 6 * posK;
          S.chestL.y = S.waist.y - 20;
          S.chestR.x = S.waist.x + 13 + 6 * posK;
          S.chestR.y = S.waist.y - 22;
          S.headTilt = -0.14 * posK;
          attachShouldersAndHips();

          S.llE.x = -20; S.llE.y = -11 - posK * 14; S.llFootAngle = 0.25;
          S.rlE.x = 28;  S.rlE.y = -14 - posK * 22; S.rlFootAngle = 0.20;

          S.laL1 = 33 + posK * 14;
          S.laL2 = 34 + posK * 18;
          S.laElbowDir = 1;
          S.laE.x = S.laS.x + 26 + posK * 28;
          S.laE.y = S.laS.y - 42 - posK * 66;
          S.laFistAngle = -Math.PI * 0.42;
          S.laFistScale = 1.38 + posK * 0.88;

          S.raE.x = S.chestR.x - 12; S.raE.y = S.chestR.y + 22;
        }
        break;
      }

      case 'airKick': {
        const isHeavyAir = m.damage >= 75;
        S.pelvis.x = -2; S.pelvis.y = -116;
        S.waist.x = -8 - k * 8; S.waist.y = S.pelvis.y - 17;
        S.chestL.x = S.waist.x - 10; S.chestL.y = S.waist.y - 18;
        S.chestR.x = S.waist.x + 6;  S.chestR.y = S.waist.y - 20;
        S.headTilt = -0.10;
        attachShouldersAndHips();

        S.llE.x = -34; S.llE.y = -58; S.llFootAngle = 0.45;
        S.rlL1 = 55 + posK * (isHeavyAir ? 14 : 8);
        S.rlL2 = 55 + posK * (isHeavyAir ? 16 : 10);
        S.rlE.x = 22 + k * (isHeavyAir ? 86 : 68);
        S.rlE.y = -56 + posK * 22;
        S.rlFootAngle = -posK * 0.40;
        S.rlFootScale = 1.40 + posK * (isHeavyAir ? 0.65 : 0.35);

        S.raE.x = S.chestR.x + 24; S.raE.y = S.chestR.y - 10;
        S.laE.x = S.chestL.x - 22; S.laE.y = S.chestL.y - 4;
        break;
      }

      case 'hadouken': {
        S.face = 'effort';
        if (isStartup) {
          // Carrega a energia com as duas mãos juntas na cintura traseira!
          S.pelvis.x = -8; S.pelvis.y = -108;
          S.waist.x = -14; S.waist.y = S.pelvis.y - 17;
          S.chestL.x = S.waist.x - 9; S.chestL.y = S.waist.y - 19;
          S.chestR.x = S.waist.x + 7; S.chestR.y = S.waist.y - 20;
          S.headTilt = 0.08;
          attachShouldersAndHips();

          S.llE.x = -32; S.llE.y = -11;
          S.rlE.x = 32;  S.rlE.y = -12;

          S.raE.x = S.waist.x - 10; S.raE.y = S.waist.y + 4; S.raFistAngle = -0.2;
          S.laE.x = S.waist.x - 18; S.laE.y = S.waist.y + 10; S.laFistAngle = -0.2;
        } else {
          // Empurra as DUAS mãos juntas à frente lançando o poder!
          S.pelvis.x = 4 + posK * 8; S.pelvis.y = -104;
          S.waist.x = S.pelvis.x + 12 * posK; S.waist.y = S.pelvis.y - 17;
          S.chestL.x = S.waist.x - 4 + 8 * posK; S.chestL.y = S.waist.y - 19;
          S.chestR.x = S.waist.x + 12 + 8 * posK; S.chestR.y = S.waist.y - 20;
          S.headTilt = 0.14 * posK;
          attachShouldersAndHips();

          S.llE.x = -36; S.llE.y = -11; S.llFootAngle = 0.16;
          S.rlE.x = 38;  S.rlE.y = -12;

          S.raL1 = 32 + posK * 10; S.raL2 = 33 + posK * 10;
          S.laL1 = 32 + posK * 10; S.laL2 = 33 + posK * 10;
          S.raE.x = S.chestR.x + 28 + posK * 44; S.raE.y = S.chestR.y + 6; S.raFistAngle = -Math.PI * 0.42;
          S.laE.x = S.chestR.x + 22 + posK * 46; S.laE.y = S.chestR.y + 14; S.laFistAngle = -Math.PI * 0.42;
          S.raFistScale = 1.35;
          S.laFistScale = 1.42;
        }
        break;
      }

      case 'opticBlast': {
        // === RAJADÃO (POSE CICLOPE MvC2: MÃO NOS ÓCULOS ESCUROS + BASE ABERTA!) ===
        if (isStartup) {
          const p = fighter.moveFrame / Math.max(1, m.startup);
          S.face = 'effort';
          S.opticGlow = 0.35 + p * 0.65;
          S.pelvis.x = -6; S.pelvis.y = -100 - p * 4;
          S.waist.x = -4;  S.waist.y = S.pelvis.y - 16;
          S.chestL.x = S.waist.x - 9; S.chestL.y = S.waist.y - 18;
          S.chestR.x = S.waist.x + 9; S.chestR.y = S.waist.y - 19;
          S.headTilt = 0.10;
          attachShouldersAndHips();

          S.llE.x = -36; S.llE.y = -11;
          S.rlE.x = 38;  S.rlE.y = -12;
          // Mão próxima sobe até a lateral dos óculos escuros (ativando o visor!)
          S.laE.x = S.head.x - 3; S.laE.y = S.head.y + 1; S.laFistAngle = -1.2;
          S.raE.x = S.chestR.x + 24; S.raE.y = S.chestR.y + 20;
        } else if (isActive) {
          const recoil = Math.sin(tick * 1.4) * 3.0;
          S.face = 'effort';
          S.opticGlow = 1.0;
          // Base super aberta e baixa para alinhar os óculos escuros direto na linha do feixe!
          S.pelvis.x = -10 + recoil; S.pelvis.y = -88;
          S.waist.x = -6 + recoil;   S.waist.y = S.pelvis.y - 15;
          S.chestL.x = S.waist.x - 8; S.chestL.y = S.waist.y - 17;
          S.chestR.x = S.waist.x + 10; S.chestR.y = S.waist.y - 18;
          S.headTilt = 0.16;
          attachShouldersAndHips();

          S.llE.x = -44; S.llE.y = -11; S.llFootAngle = 0.14;
          S.rlE.x = 44;  S.rlE.y = -12;
          // Mão esquerda tocando o aro dos óculos + braço direito aberto estabilizando o recuo!
          S.laE.x = S.head.x - 4; S.laE.y = S.head.y + 2; S.laFistAngle = -1.35;
          S.raE.x = S.chestR.x - 16; S.raE.y = S.chestR.y + 26; S.raFistAngle = 0.6;
        } else {
          const r = clamp((fighter.moveFrame - m.startup - m.active) / Math.max(1, m.recovery), 0, 1);
          S.opticGlow = Math.max(0, 1 - r * 2.2);
          S.face = r < 0.6 ? 'effort' : 'normal';
          S.pelvis.x = lerp(-10, -3, r);
          S.pelvis.y = lerp(-92, -117, r);
          S.waist.x = lerp(-6, -1.5, r);
          S.waist.y = S.pelvis.y - 17;
          S.chestL.x = S.waist.x - 8; S.chestL.y = S.waist.y - 19;
          S.chestR.x = S.waist.x + 9; S.chestR.y = S.waist.y - 20;
          S.headTilt = lerp(0.14, 0, r);
          attachShouldersAndHips();

          S.llE.x = lerp(-40, -24, r); S.llE.y = -11;
          S.rlE.x = lerp(40, 28, r);   S.rlE.y = -13;
          S.laE.x = lerp(S.head.x - 4, S.chestL.x - 1, r);
          S.laE.y = lerp(S.head.y + 2, S.chestL.y + 19, r);
          S.raE.x = lerp(S.chestR.x + 12, S.chestR.x + 37, r);
          S.raE.y = lerp(S.chestR.y + 14, S.chestR.y - 3, r);
        }
        break;
      }

      default:
        break;
    }
  }

  solveLimbsFromTargets();
  return S;
}

export class CharacterRigRenderer {
  constructor() {
    this.bodyBuf = document.createElement('canvas');
    this.bodyBuf.width = BUF_W;
    this.bodyBuf.height = BUF_H;
    this.bctx = this.bodyBuf.getContext('2d');

    this.nearArmBuf = document.createElement('canvas');
    this.nearArmBuf.width = BUF_W;
    this.nearArmBuf.height = BUF_H;
    this.actx = this.nearArmBuf.getContext('2d');

    this.farBuf = document.createElement('canvas');
    this.farBuf.width = BUF_W;
    this.farBuf.height = BUF_H;
    this.fctx = this.farBuf.getContext('2d');
  }

  _fillBalaclavaDrape(c, pad) {
    const p = pad || 0;
    const sway = S.clothSway;
    const hx = S.head.x;
    const hy = S.head.y;
    const nx = S.neck.x;
    const ny = S.neck.y;

    fillPent(
      c,
      hx - 12.5, hy + 4.0,
      hx + 12.0, hy + 8.5,
      nx + 13.5 + sway * 0.7, ny + 14.5,
      nx + 3.5 + sway, ny + 18.5,
      nx - 10.5 + sway * 0.5, ny + 10.0,
      p
    );
  }

  _fillFarLeg(c, skin, pad) {
    fillMocoLeg(c, S.rlS, S.rlM, S.rlCalf, S.rlE, pad, skin.pantsBoost);
    fillAnatomicFoot(c, S.rlE.x + 1, S.rlE.y + 11, S.rlFootAngle, S.rlFootScale, pad, 'side');
  }

  _fillFarArm(c, pad) {
    fillMocoArm(c, S.raS, S.raM, S.raFore, S.raE, pad);
    fillAnatomicFist(c, S.raE.x + 2, S.raE.y - 1, S.raFistAngle, S.raFistScale, pad);
  }

  _fillCoreBody(c, skin, pad) {
    const p = pad || 0;
    const pb = skin.pantsBoost;

    // Perna esquerda (próxima) + pé
    fillMocoLeg(c, S.llS, S.llM, S.llCalf, S.llE, p, pb);
    fillAnatomicFoot(c, S.llE.x, S.llE.y + 11, S.llFootAngle, S.llFootScale, p, 'front34');

    // Tronco + cabeça
    fillCircle(c, S.pelvis.x, S.pelvis.y, S.pelvis.r + 1.2 + p);
    fillCircle(c, S.waist.x, S.waist.y, S.waist.r + p);
    fillCircle(c, S.chestL.x, S.chestL.y, S.chestL.r + p);
    fillCircle(c, S.chestR.x, S.chestR.y, S.chestR.r + p);
    fillCircle(c, S.neck.x, S.neck.y, S.neck.r + p);
    fillCircle(c, S.head.x, S.head.y, S.head.r + p);
    fillCircle(c, S.jaw.x, S.jaw.y, S.jaw.r + p);

    fillBallBridge(c, S.pelvis.x, S.pelvis.y, S.pelvis.r + 1.2 + p, S.waist.x, S.waist.y, S.waist.r + p, 0.14);
    fillBallBridge(c, S.waist.x, S.waist.y, S.waist.r + p, S.chestL.x, S.chestL.y, S.chestL.r + p, 0.12);
    fillBallBridge(c, S.waist.x, S.waist.y, S.waist.r + p, S.chestR.x, S.chestR.y, S.chestR.r + p, 0.12);
    fillBallBridge(c, S.chestL.x, S.chestL.y, S.chestL.r + p, S.chestR.x, S.chestR.y, S.chestR.r + p, 0.0);

    fillBallBridge(c, S.chestL.x, S.chestL.y, S.chestL.r + p, S.neck.x, S.neck.y, S.neck.r + p, 0.34);
    fillBallBridge(c, S.chestR.x, S.chestR.y, S.chestR.r + p, S.neck.x, S.neck.y, S.neck.r + p, 0.34);
    fillBallBridge(c, S.neck.x, S.neck.y, S.neck.r + p, S.head.x, S.head.y, S.head.r + p, 0.18);
    fillBallBridge(c, S.head.x, S.head.y, S.head.r + p, S.jaw.x, S.jaw.y, S.jaw.r + p, 0.02);

    fillBallBridge(c, S.pelvis.x, S.pelvis.y, S.pelvis.r + 1.2 + p, S.llS.x, S.llS.y, S.llS.r + pb + p, 0.04);

    if (skin.hasBalaclava) {
      this._fillBalaclavaDrape(c, p);
    }
  }

  _fillNearArm(c, pad) {
    fillMocoArm(c, S.laS, S.laM, S.laFore, S.laE, pad);
    fillAnatomicFist(c, S.laE.x + 2.5, S.laE.y - 0.5, S.laFistAngle, S.laFistScale, pad);
  }

  _drawPaulistaShades(c, skin, tick) {
    const hx = S.head.x;
    const hy = S.head.y;

    // Haste lateral
    c.fillStyle = skin.shadesDark;
    fillQuad(c, hx - 3.5, hy - 2.2, hx + 3.2, hy - 2.0, hx + 3.0, hy + 0.6, hx - 3.5, hy + 0.1, 0);

    // Lente próxima + distante (em perfil 3/4)
    fillQuad(c, hx + 1.8, hy - 3.4, hx + 10.6, hy - 3.0, hx + 9.6, hy + 3.4, hx + 2.6, hy + 3.0, 0.8);
    fillQuad(c, hx + 10.2, hy - 2.8, hx + 16.4, hy - 2.6, hx + 15.6, hy + 3.0, hx + 11.4, hy + 3.1, 0.7);

    // Durante o RAJADÃO, os óculos acendem em ouro-rubi estilo Ciclope!
    if (S.opticGlow > 0.05) {
      c.fillStyle = (tick % 4 < 2) ? '#ffbe2e' : '#ff4d5a';
      fillQuad(c, hx + 2.4, hy - 2.6, hx + 10.0, hy - 2.3, hx + 9.2, hy + 2.6, hx + 3.0, hy + 2.3, 0);
      fillQuad(c, hx + 10.8, hy - 2.2, hx + 15.8, hy - 2.0, hx + 15.2, hy + 2.4, hx + 11.6, hy + 2.4, 0);
      c.fillStyle = '#fffbe6';
      fillEllipse(c, hx + 9.2, hy, 5.5 * S.opticGlow, 2.2 * S.opticGlow, 0);
    } else {
      // Reflexo diagonal estiloso nas lentes
      c.fillStyle = skin.shadesGlint;
      fillQuad(c, hx + 4.4, hy - 2.4, hx + 6.6, hy - 2.3, hx + 4.8, hy + 2.1, hx + 3.2, hy + 2.0, 0);
      fillQuad(c, hx + 12.2, hy - 2.0, hx + 13.7, hy - 1.9, hx + 12.6, hy + 2.0, hx + 11.5, hy + 1.9, 0);
    }
  }

  _drawBiroFace(c, skin) {
    const hx = S.head.x;
    const hy = S.head.y;
    const lx = hx + 5.2;
    const rx = hx + 12.0;
    const ey = hy + 1.4;

    if (S.face === 'hurt') {
      c.strokeStyle = skin.outline;
      c.lineWidth = 2.2;
      c.lineCap = 'round';
      c.beginPath();
      c.moveTo(lx - 2.5, ey - 2.2); c.lineTo(lx + 2.5, ey + 2.2);
      c.moveTo(lx + 2.5, ey - 2.2); c.lineTo(lx - 2.5, ey + 2.2);
      c.moveTo(rx - 1.8, ey - 2.0); c.lineTo(rx + 2.0, ey + 2.0);
      c.moveTo(rx + 2.0, ey - 2.0); c.lineTo(rx - 1.8, ey + 2.0);
      c.stroke();
      c.fillStyle = skin.outline;
      fillEllipse(c, hx + 9.5, ey + 7.2, 3.0, 2.4, 0);
      return;
    }

    if (S.face === 'blink') {
      c.strokeStyle = skin.outline;
      c.lineWidth = 2.0;
      c.lineCap = 'round';
      c.beginPath();
      c.moveTo(lx - 2.4, ey); c.lineTo(lx + 2.4, ey);
      c.moveTo(rx - 1.6, ey); c.lineTo(rx + 1.8, ey);
      c.stroke();
    } else {
      c.fillStyle = skin.outline;
      drawRoundedRect(c, lx - 1.9, ey - 3.0, 3.8, 6.0, 1.9);
      c.fill();
      drawRoundedRect(c, rx - 1.4, ey - 2.9, 2.8, 5.8, 1.4);
      c.fill();
      c.fillStyle = '#ffffff';
      fillCircle(c, lx + 0.7, ey - 1.1, 1.05);
      fillCircle(c, rx + 0.5, ey - 1.1, 0.85);
    }

    // Sobrancelhas expressivas
    c.strokeStyle = skin.outline;
    c.lineWidth = 2.0;
    c.lineCap = 'round';
    const browDrop = S.face === 'focus' || S.face === 'effort' ? 1.2 : 0;
    c.beginPath();
    c.moveTo(lx - 3.0, ey - 5.6);
    c.lineTo(lx + 2.7, ey - 4.0 + browDrop);
    c.moveTo(rx + 1.9, ey - 5.6);
    c.lineTo(rx - 1.5, ey - 4.1 + browDrop);
    c.stroke();

    // Boca
    c.lineWidth = 1.8;
    c.beginPath();
    c.moveTo(hx + 7.4, ey + 6.2);
    c.quadraticCurveTo(hx + 10.2, ey + 6.6, hx + 12.2, ey + 5.6);
    c.stroke();
  }

  _drawShoeDetails(c, ankleX, ankleY, angle, scale, baseCol, shadeCol, accentCol, soleCol, isSide) {
    c.save();
    c.translate(ankleX, ankleY + 11);
    if (angle) c.rotate(angle);
    const s = scale / 1.4;

    c.fillStyle = baseCol;
    c.fillRect(-16 * s, -13.5 * s, 40 * s, 18 * s);
    if (shadeCol) {
      c.fillStyle = shadeCol;
      c.fillRect(-16 * s, -13.5 * s, 9 * s, 10 * s);
    }
    c.fillStyle = accentCol;
    if (isSide) {
      fillQuad(c, -2 * s, -9.5 * s, 9 * s, -7.8 * s, 12 * s, -3.0 * s, 2 * s, -3.0 * s, 0);
    } else {
      fillQuad(c, -3.5 * s, -9.5 * s, 5.8 * s, -8.2 * s, 7.5 * s, -3.2 * s, -1.0 * s, -3.2 * s, 0);
    }
    c.fillStyle = soleCol;
    c.fillRect(-16 * s, -3.4 * s, 42 * s, 6.5 * s);
    c.restore();
  }

  draw(targetCtx, fighter, tick) {
    const skin = fighter.isDummy ? CHARACTER_SKINS.BIRO : CHARACTER_SKINS.GOSTOSO_DA_PAULISTA;
    const isFlash = fighter.hitFlash > 0 && fighter.hitFlash % 2 === 1;
    computeMocoPose(fighter, tick);

    const pad = 3.2;
    const baseSkin = isFlash ? '#fff6f0' : skin.skinBase;
    const shadeSkin = isFlash ? '#ffe0d4' : skin.skinShade;
    const deepSkin = isFlash ? '#ffd0be' : skin.skinDeep;
    const lightSkin = isFlash ? '#ffffff' : skin.skinLight;

    const fctx = this.fctx;
    const bctx = this.bctx;
    const actx = this.actx;

    // ---------------------------------------------------------
    // A) BUFFER DO LADO DISTANTE (braço direito + perna direita + tênis)
    // ---------------------------------------------------------
    fctx.clearRect(0, 0, BUF_W, BUF_H);
    fctx.save();
    fctx.translate(BUF_OX, BUF_OY);
    fctx.globalCompositeOperation = 'source-over';
    fctx.fillStyle = shadeSkin;
    this._fillFarArm(fctx, 0);
    fctx.fillStyle = isFlash ? '#f5f5f8' : skin.pantsShade;
    this._fillFarLeg(fctx, skin, 0);

    fctx.globalCompositeOperation = 'source-atop';
    if (!isFlash) {
      fctx.fillStyle = skin.pantsStripe;
      fillBallBridge(fctx, S.rlS.x + 6, S.rlS.y, 3.2, S.rlM.x + 5, S.rlM.y, 2.6, 0);
      fillBallBridge(fctx, S.rlM.x + 5, S.rlM.y, 2.5, S.rlE.x + 3.5, S.rlE.y, 2.0, 0);

      this._drawShoeDetails(
        fctx,
        S.rlE.x + 1,
        S.rlE.y,
        S.rlFootAngle,
        S.rlFootScale,
        skin.shoeFar,
        null,
        skin.shoeAccentFar,
        skin.shoeSole,
        true
      );
    }
    fctx.fillStyle = baseSkin;
    fillEllipse(fctx, S.raE.x + 4.2, S.raE.y - 3.6, 4.2, 1.9, S.raFistAngle);
    fctx.restore();

    // ---------------------------------------------------------
    // B) BUFFER DO CORPO PRINCIPAL (PELE + ROUPA + CALÇA + TÊNIS + BALACLAVA via source-atop!)
    // ---------------------------------------------------------
    bctx.clearRect(0, 0, BUF_W, BUF_H);
    bctx.save();
    bctx.translate(BUF_OX, BUF_OY);
    bctx.globalCompositeOperation = 'source-over';
    bctx.fillStyle = baseSkin;
    this._fillCoreBody(bctx, skin, 0);

    bctx.globalCompositeOperation = 'source-atop';

    // 1. Sombra cel-shaded lateral/traseira na pele do tronco
    bctx.fillStyle = shadeSkin;
    fillEllipse(bctx, S.chestL.x - 10, S.chestL.y + 2, 10, 20, -0.06);
    fillEllipse(bctx, S.waist.x - 9, S.waist.y + 1, 7.5, 16, 0.08);

    if (!isFlash) {
      if (skin.hasShirt) {
        // Regata esportiva do Biro cobrindo o tronco (recortada pelo source-atop!)
        const waistLineY = S.pelvis.y - 10.5;
        const neckLineY = S.neck.y + 5.5;
        bctx.fillStyle = skin.shirtBase;
        bctx.fillRect(-100, neckLineY, 200, waistLineY - neckLineY + 2);
        bctx.fillStyle = skin.shirtShade;
        fillEllipse(bctx, S.chestL.x - 10, S.chestL.y + 4, 12, 24, -0.06);
        bctx.fillStyle = skin.shirtLight;
        fillEllipse(bctx, S.chestR.x + 3.2, S.chestR.y - 5.5, 5.8, 2.4, 0.25);
        // Faixa diagonal discreta na regata do Biro
        bctx.fillStyle = skin.shirtTrim;
        fillQuad(
          bctx,
          S.chestL.x - 12, S.chestL.y + 6,
          S.chestR.x + 14, S.chestR.y + 1,
          S.chestR.x + 14, S.chestR.y + 6,
          S.chestL.x - 12, S.chestL.y + 11,
          0
        );
      } else {
        // Planos sutis de definição no peitoral e abdômen do Gostoso da Paulista (ZERO stroke!)
        bctx.fillStyle = shadeSkin;
        bctx.globalAlpha = 0.55;
        fillEllipse(bctx, S.chestR.x + 1.5, S.chestR.y + 6.2, 6.2, 2.3, -0.06);
        fillEllipse(bctx, S.chestL.x + 2.2, S.chestL.y + 7.0, 5.8, 2.2, 0.08);
        fillEllipse(bctx, S.waist.x - 3.2, S.waist.y + 2.5, 4.2, 8.5, 0.12);
        bctx.globalAlpha = 1;

        bctx.fillStyle = lightSkin;
        fillEllipse(bctx, S.chestR.x + 3.6, S.chestR.y - 6.0, 5.8, 2.5, 0.28);
      }

      // 2. CALÇA (cobre do quadril para baixo, acompanhando qualquer inclinação!)
      const waistLineY = S.pelvis.y - 10.5;
      bctx.fillStyle = skin.pantsBase;
      bctx.fillRect(-150, waistLineY, 300, 260);
      // Cós elástico escuro
      bctx.fillStyle = skin.pantsWaist;
      bctx.fillRect(-70, waistLineY - 2, 140, 4.8);

      // Sombra cel-shaded no quadril e perna esquerda
      bctx.fillStyle = skin.pantsShade;
      fillEllipse(bctx, S.pelvis.x - 13, S.pelvis.y + 5, 13.5, 22, 0.14);
      fillBallBridge(bctx, S.llS.x - 6.8, S.llS.y + 1, 7.5, S.llM.x - 5.6, S.llM.y + 1, 5.4, 0);
      fillBallBridge(bctx, S.llM.x - 5.2, S.llM.y + 1, 5.4, S.llE.x - 4.4, S.llE.y + 1, 3.8, 0);

      // Listra lateral estilosa na perna esquerda
      bctx.fillStyle = skin.pantsStripe;
      fillBallBridge(bctx, S.llS.x - 1.5, S.llS.y + 2, 2.5, S.llM.x - 1.0, S.llM.y + 2, 2.2, 0);
      fillBallBridge(bctx, S.llM.x - 1.0, S.llM.y + 2, 2.2, S.llE.x - 0.5, S.llE.y - 2, 1.8, 0);

      // 3. TÊNIS ESQUERDO
      this._drawShoeDetails(
        bctx,
        S.llE.x,
        S.llE.y,
        S.llFootAngle,
        S.llFootScale,
        skin.shoeBase,
        skin.shoeShade,
        skin.shoeAccent,
        skin.shoeSole,
        false
      );

      // 4. CABEÇA: Balaclava vermelha (Gostoso da Paulista) OU Cabelo + faixa (Biro)
      if (skin.hasBalaclava) {
        bctx.fillStyle = deepSkin;
        bctx.globalAlpha = 0.34;
        bctx.save();
        bctx.translate(0, 3.2);
        this._fillBalaclavaDrape(bctx, 0.5);
        bctx.restore();
        bctx.globalAlpha = 1;

        bctx.fillStyle = skin.maskBase;
        fillCircle(bctx, S.head.x, S.head.y, S.head.r + 3);
        fillCircle(bctx, S.jaw.x, S.jaw.y, S.jaw.r + 3);
        fillCircle(bctx, S.neck.x, S.neck.y, S.neck.r + 3);
        this._fillBalaclavaDrape(bctx, 0.2);

        bctx.fillStyle = skin.maskShade;
        fillEllipse(bctx, S.head.x - 11.5, S.head.y + 1.5, 10.5, 18.5, -0.10);
        fillQuad(
          bctx,
          S.head.x - 11, S.head.y + 9.5,
          S.head.x + 12, S.head.y + 6.5,
          S.neck.x + 9, S.neck.y + 9.0,
          S.neck.x - 11, S.neck.y + 5.5,
          0
        );

        bctx.fillStyle = skin.maskLight;
        fillEllipse(bctx, S.head.x + 2.5, S.head.y - 11.0, 8.2, 3.1, -0.16);
      } else {
        // Cabelo curto estilizado + faixa esportiva do Biro
        bctx.fillStyle = shadeSkin;
        fillEllipse(bctx, S.head.x - 11.5, S.head.y + 2, 10, 17, -0.10);
        bctx.fillStyle = skin.hairBase;
        fillEllipse(bctx, S.head.x - 3.5, S.head.y - 10.5, 16.5, 9.5, -0.18);
        fillEllipse(bctx, S.head.x - 12.5, S.head.y - 2.0, 7.2, 11.5, 0.10);
        bctx.fillStyle = skin.hairLight;
        fillEllipse(bctx, S.head.x + 1.0, S.head.y - 12.2, 7.5, 2.6, -0.15);
        bctx.fillStyle = skin.headband;
        fillQuad(
          bctx,
          S.head.x - 15, S.head.y - 6.8,
          S.head.x + 16, S.head.y - 5.2,
          S.head.x + 16, S.head.y - 1.8,
          S.head.x - 15, S.head.y - 3.0,
          0
        );
      }
    }

    // 5. Sombra projetada suave atrás do braço esquerdo (separa o braço do peito/calça SEM stroke!)
    S.laS_sh.x = S.laS.x + 2.2;       S.laS_sh.y = S.laS.y + 3.0;       S.laS_sh.r = S.laS.r * 0.90;
    S.laM_sh.x = S.laM.x + 2.2;       S.laM_sh.y = S.laM.y + 3.0;       S.laM_sh.r = S.laM.r * 0.94;
    S.laFore_sh.x = S.laFore.x + 2.5; S.laFore_sh.y = S.laFore.y + 3.0; S.laFore_sh.r = S.laFore.r * 0.94;
    S.laE_sh.x = S.laE.x + 2.8;       S.laE_sh.y = S.laE.y + 3.0;       S.laE_sh.r = S.laE.r * 0.94;

    bctx.fillStyle = deepSkin;
    bctx.globalAlpha = 0.34;
    fillMocoArm(bctx, S.laS_sh, S.laM_sh, S.laFore_sh, S.laE_sh, 0.8);
    fillAnatomicFist(bctx, S.laE.x + 4.8, S.laE.y + 2.2, S.laFistAngle, S.laFistScale * 0.95, 0.8);
    bctx.globalAlpha = 1;
    bctx.restore();

    // ---------------------------------------------------------
    // C) BUFFER DO BRAÇO ESQUERDO (próximo da câmera)
    // ---------------------------------------------------------
    actx.clearRect(0, 0, BUF_W, BUF_H);
    actx.save();
    actx.translate(BUF_OX, BUF_OY);
    actx.globalCompositeOperation = 'source-over';
    actx.fillStyle = baseSkin;
    this._fillNearArm(actx, 0);

    actx.globalCompositeOperation = 'source-atop';
    actx.fillStyle = shadeSkin;
    fillBallBridge(actx, S.laS.x - 3, S.laS.y + 4, S.laS.r * 0.72, S.laM.x - 3, S.laM.y + 4, S.laM.r * 0.76, 0.04);
    fillBallBridge(actx, S.laM.x - 1.5, S.laM.y + 4, S.laM.r * 0.70, S.laE.x, S.laE.y + 4.2, S.laE.r * 0.76, 0.04);
    actx.save();
    actx.translate(S.laE.x + 2.5, S.laE.y - 0.5);
    actx.rotate(S.laFistAngle);
    actx.fillRect(-5, 2.4, 18, 8);
    actx.restore();

    actx.fillStyle = lightSkin;
    fillEllipse(actx, (S.laM.x + S.laE.x) * 0.5 + 1.0, (S.laM.y + S.laE.y) * 0.5 - 3.0, 5.4, 1.8, -0.18);
    actx.save();
    actx.translate(S.laE.x + 2.5, S.laE.y - 0.5);
    actx.rotate(S.laFistAngle);
    fillEllipse(actx, 2.2, -4.2, 4.4, 1.6, -0.12);
    actx.restore();
    actx.restore();

    // ---------------------------------------------------------
    // D) COMPOSIÇÃO FINAL NO CANVAS PRINCIPAL DA ARENA
    // ---------------------------------------------------------
    targetCtx.save();
    targetCtx.scale(MODEL_SCALE, MODEL_SCALE);

    if (S.bodyRot) {
      targetCtx.translate(S.bodyPivotX, S.bodyPivotY);
      targetCtx.rotate(S.bodyRot);
      targetCtx.translate(-S.bodyPivotX, -S.bodyPivotY);
    }

    // PASSADA 1: SILHUETA EXTERNA ÚNICA (O CONTORNO DO BALÃO ENVOLVENDO TUDO!)
    targetCtx.fillStyle = skin.outline;
    this._fillFarLeg(targetCtx, skin, pad);
    this._fillFarArm(targetCtx, pad);
    this._fillCoreBody(targetCtx, skin, pad);
    this._fillNearArm(targetCtx, pad);

    // PASSADA 2: LADO DISTANTE RECORTADO (braço direito + perna direita + tênis)
    targetCtx.drawImage(this.farBuf, -BUF_OX, -BUF_OY);

    // PASSADA 3: TRONCO + BALACLAVA/ROUPA + CALÇA + TÊNIS ESQUERDO + ROSTO/ÓCULOS
    targetCtx.drawImage(this.bodyBuf, -BUF_OX, -BUF_OY);
    if (skin.hasShades) {
      this._drawPaulistaShades(targetCtx, skin, tick);
    } else {
      this._drawBiroFace(targetCtx, skin);
    }

    // PASSADA 4: BRAÇO ESQUERDO RECORTADO
    targetCtx.drawImage(this.nearArmBuf, -BUF_OX, -BUF_OY);

    // Brilho sutil ao redor durante Super Jump
    if (fighter.state === 'JUMP' && fighter.isSuperJumping) {
      targetCtx.strokeStyle = 'rgba(40, 231, 255, 0.72)';
      targetCtx.lineWidth = 4;
      targetCtx.lineCap = 'round';
      targetCtx.beginPath();
      targetCtx.arc(0, -104, 72, -0.6, 0.75);
      targetCtx.stroke();
      targetCtx.beginPath();
      targetCtx.arc(0, -104, 72, Math.PI - 0.6, Math.PI + 0.75);
      targetCtx.stroke();
    }

    targetCtx.restore();
  }
}
