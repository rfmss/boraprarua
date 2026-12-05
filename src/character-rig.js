// Bora Pra Rua — Molde Base "Funko Pop" (Meio-termo Mo.co × Mega Man) + Elasticidade Arcade (Zero-GC)
// Regras absolutas:
//   1. Contorno externo único (#22121f) envolvendo corpo + roupas/balaclava + tênis
//   2. ZERO strokes internos (separação 100% por blocos de cor chapada + cel-shading via source-atop)
//   3. Zero-GC no loop 60Hz (buffers offscreen pré-alocados, esqueleto S pré-alocado, cada forma com beginPath próprio)
//   4. Molde único replicável (troca só o objeto de skin/roupa/maquiagem/acessório por personagem)
//   5. Pulo em bolinha giratória estilo MK, agachar plástico e exagero elástico estilo Mega Man (tapão/chutão) nos combos!

export const MODEL_SCALE = 0.83;

const BUF_W = 440;
const BUF_H = 440;
const BUF_OX = 210;
const BUF_OY = 340;

// Fichas declarativas estilo "Funko Pop" — mesma biologia base, troca só roupa/acessórios/paleta!
export const CHARACTER_SKINS = {
  GOSTOSO_DA_PAULISTA: {
    id: 'GOSTOSO_DA_PAULISTA',
    hasBalaclava: true,
    hasShades: true,
    hasShirt: false,
    pantsBoost: 2.5,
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
    shoeSole: '#283042',

    // Cores da bolinha de pulo MK
    ballA: '#e53333',
    ballB: '#c6cbd4',
    ballAccent: '#1f5be0'
  },

  BIRO: {
    id: 'BIRO',
    hasBalaclava: false,
    hasShades: false,
    hasShirt: false,
    hasSuit: true,
    pantsBoost: 2.0,
    outline: '#1d1420',

    skinBase: '#d4a684',
    skinShade: '#ab7b5b',
    skinDeep: '#7d533a',
    skinLight: '#ecc8ab',
    stubble: '#8a6955',

    // Terno escuro + camisa social branca + gravata azul royal + pin + relógio
    suitBase: '#232630',
    suitShade: '#161820',
    suitLight: '#383d4d',
    suitLapel: '#1b1e27',
    shirtBase: '#eef1f6',
    shirtShade: '#cfd5e0',
    tieBase: '#2e58c7',
    tieShade: '#1d3c94',
    tieLight: '#5a84eb',
    pinGold: '#e9c44c',
    pinGreen: '#288a48',
    watchBand: '#1b1d24',
    watchDial: '#e8edf5',
    watchRim: '#9aa4b5',

    hairBase: '#4f5056',
    hairGrey: '#9a9ca3',
    hairDark: '#2f3036',

    pantsBase: '#232630',
    pantsShade: '#15171f',
    pantsStripe: '#1c1f28',
    pantsWaist: '#14161d',

    shoeBase: '#1f2129',
    shoeFar: '#15171e',
    shoeShade: '#111218',
    shoeAccent: '#484e60',
    shoeAccentFar: '#323745',
    shoeSole: '#121318',

    ballA: '#232630',
    ballB: '#eef1f6',
    ballAccent: '#2e58c7'
  },

  LULY_BASE: {
    id: 'LULY_BASE',
    isLuly: true,
    bellyBoost: 5.8,
    hasBalaclava: false,
    hasShades: false,
    hasShirt: true,
    hasLongSleeve: true,
    hasSuit: false,
    hasPanamaHat: false,
    hasStarGlasses: false,
    pantsBoost: 2.0,
    outline: '#22121f',

    skinBase: '#dca680',
    skinShade: '#b57b56',
    skinDeep: '#875436',
    skinLight: '#f3caa8',

    hairBase: '#e3e6ed',
    hairShade: '#b8c0cf',
    hairLight: '#f5f7fb',

    shirtBase: '#d9202e',
    shirtShade: '#9e1320',
    shirtLight: '#ff5d66',
    shirtTrim: '#b31624',

    pantsBase: '#242733',
    pantsShade: '#161822',
    pantsStripe: '#1c1f2a',
    pantsWaist: '#14161e',

    shoeBase: '#22242d',
    shoeFar: '#161820',
    shoeShade: '#12131a',
    shoeAccent: '#586075',
    shoeAccentFar: '#3d4354',
    shoeSole: '#121318',

    ballA: '#d9202e',
    ballB: '#e3e6ed',
    ballAccent: '#f7c33c'
  },

  LULY_TERNO: {
    id: 'LULY_TERNO',
    isLuly: true,
    bellyBoost: 5.8,
    hasBalaclava: false,
    hasShades: false,
    hasShirt: false,
    hasLongSleeve: false,
    hasSuit: true,
    hasPanamaHat: false,
    hasStarGlasses: false,
    pantsBoost: 2.0,
    outline: '#1d1420',

    skinBase: '#dca680',
    skinShade: '#b57b56',
    skinDeep: '#875436',
    skinLight: '#f3caa8',

    hairBase: '#e3e6ed',
    hairShade: '#b8c0cf',
    hairLight: '#f5f7fb',

    suitBase: '#182b56',
    suitShade: '#0f1c3b',
    suitLight: '#2c4782',
    suitLapel: '#122245',
    shirtBase: '#f0f3f8',
    shirtShade: '#cfd6e2',
    tieBase: '#d9202e',
    tieShade: '#9a1420',
    tieLight: '#ff5c66',
    pinGold: '#f7c33c',
    pinGreen: '#d9202e',
    watchBand: '#1b1d24',
    watchDial: '#e8edf5',
    watchRim: '#9aa4b5',

    pantsBase: '#182b56',
    pantsShade: '#0f1c3b',
    pantsStripe: '#132347',
    pantsWaist: '#0d1730',

    shoeBase: '#1d1f28',
    shoeFar: '#14161d',
    shoeShade: '#101218',
    shoeAccent: '#4b5266',
    shoeAccentFar: '#323747',
    shoeSole: '#111218',

    ballA: '#182b56',
    ballB: '#f0f3f8',
    ballAccent: '#d9202e'
  },

  LULY_CHAPEU: {
    id: 'LULY_CHAPEU',
    isLuly: true,
    bellyBoost: 5.8,
    hasBalaclava: false,
    hasShades: false,
    hasShirt: true,
    hasLongSleeve: true,
    hasSuit: false,
    hasPanamaHat: true,
    hasStarGlasses: false,
    pantsBoost: 2.0,
    outline: '#22121f',

    skinBase: '#dca680',
    skinShade: '#b57b56',
    skinDeep: '#875436',
    skinLight: '#f3caa8',

    hairBase: '#e3e6ed',
    hairShade: '#b8c0cf',
    hairLight: '#f5f7fb',

    shirtBase: '#d9202e',
    shirtShade: '#9e1320',
    shirtLight: '#ff5d66',
    shirtTrim: '#b31624',

    pantsBase: '#242733',
    pantsShade: '#161822',
    pantsStripe: '#1c1f2a',
    pantsWaist: '#14161e',

    shoeBase: '#22242d',
    shoeFar: '#161820',
    shoeShade: '#12131a',
    shoeAccent: '#586075',
    shoeAccentFar: '#3d4354',
    shoeSole: '#121318',

    ballA: '#e8cf8a',
    ballB: '#d9202e',
    ballAccent: '#1e1a24'
  },

  LULY_REDES: {
    id: 'LULY_REDES',
    isLuly: true,
    bellyBoost: 5.8,
    hasBalaclava: false,
    hasShades: false,
    hasShirt: true,
    hasLongSleeve: true,
    hasSuit: false,
    hasPanamaHat: false,
    hasStarGlasses: true,
    pantsBoost: 2.0,
    outline: '#22121f',

    skinBase: '#dca680',
    skinShade: '#b57b56',
    skinDeep: '#875436',
    skinLight: '#f3caa8',

    hairBase: '#e3e6ed',
    hairShade: '#b8c0cf',
    hairLight: '#f5f7fb',

    shirtBase: '#eef1f6',
    shirtShade: '#cad1df',
    shirtLight: '#f8fafc',
    shirtTrim: '#d8dee9',

    pantsBase: '#242733',
    pantsShade: '#161822',
    pantsStripe: '#1c1f2a',
    pantsWaist: '#14161e',

    shoeBase: '#f0f3f8',
    shoeFar: '#cfd6e3',
    shoeShade: '#bcc4d4',
    shoeAccent: '#e52432',
    shoeAccentFar: '#b31824',
    shoeSole: '#242834',

    ballA: '#e52432',
    ballB: '#eef1f6',
    ballAccent: '#f7c33c'
  },

  JANERAL_BASE: {
    id: 'JANERAL_BASE',
    isJaneral: true,
    hasBalaclava: false,
    hasShades: false,
    hasShirt: true,
    hasShortSleeve: true,
    hasLongSleeve: false,
    hasSuit: false,
    hasUniform: false,
    pantsBoost: 2.2,
    outline: '#22121f',

    skinBase: '#dba47e',
    skinShade: '#b37954',
    skinDeep: '#875436',
    skinLight: '#f2c8a6',

    hairBase: '#231b1a',
    hairShade: '#140f10',
    hairLight: '#453835',

    // Camisa verde-amarela genérica de manga curta (sem escudo/marca da CBF!)
    shirtBase: '#f4d026',
    shirtShade: '#c9a212',
    shirtLight: '#ffea75',
    shirtTrim: '#169646',

    pantsBase: '#233254',
    pantsShade: '#152038',
    pantsStripe: '#1c2947',
    pantsWaist: '#141a2b',

    shoeBase: '#f0f3f8',
    shoeFar: '#cfd6e3',
    shoeShade: '#bcc4d4',
    shoeAccent: '#169646',
    shoeAccentFar: '#106e33',
    shoeSole: '#242834',

    ballA: '#f4d026',
    ballB: '#169646',
    ballAccent: '#1e50c8'
  },

  JANERAL_FARDA: {
    id: 'JANERAL_FARDA',
    isJaneral: true,
    hasBalaclava: false,
    hasShades: false,
    hasShirt: true,
    hasShortSleeve: false,
    hasLongSleeve: true,
    hasSuit: false,
    hasUniform: true,
    pantsBoost: 2.2,
    outline: '#22121f',

    skinBase: '#dba47e',
    skinShade: '#b37954',
    skinDeep: '#875436',
    skinLight: '#f2c8a6',

    hairBase: '#231b1a',
    hairShade: '#140f10',
    hairLight: '#453835',

    // Farda militar verde-oliva do Exército do Luly com estrelas douradas!
    shirtBase: '#4f642c',
    shirtShade: '#36461d',
    shirtLight: '#6e8742',
    shirtTrim: '#f7c33c',

    pantsBase: '#3a4a22',
    pantsShade: '#263315',
    pantsStripe: '#2e3c1a',
    pantsWaist: '#1d2610',

    shoeBase: '#231f1e',
    shoeFar: '#161313',
    shoeShade: '#120f0f',
    shoeAccent: '#4b433f',
    shoeAccentFar: '#322c2a',
    shoeSole: '#110f0f',

    ballA: '#4f642c',
    ballB: '#f7c33c',
    ballAccent: '#e52432'
  },

  MALLIPE_RED: {
    id: 'MALLIPE_RED',
    isMallipe: true,
    mallipeVariant: 'red',
    hasBalaclava: false,
    hasShades: false,
    hasShirt: true,
    hasLongSleeve: true,
    isTrackJacket: true,
    hasShorts: true,
    hasSkates: true,
    pantsBoost: 1.2,
    outline: '#22121f',

    skinBase: '#dfa780',
    skinShade: '#b87d57',
    skinDeep: '#8c5838',
    skinLight: '#f5ccb0',

    hairBase: '#241a1b',
    hairShade: '#140e10',
    hairLight: '#4a3838',
    headband: '#f4f6fa',

    shirtBase: '#d92234',
    shirtShade: '#9c1423',
    shirtLight: '#ff5d6c',
    shirtTrim: '#f4f6fa',

    pantsBase: '#c91c2d',
    pantsShade: '#8c1120',
    pantsStripe: '#f4f6fa',
    pantsWaist: '#8c1120',

    sockBase: '#f4f6fa',
    sockStripe: '#d92234',
    wheelColor: '#ff4898',
    wheelShade: '#bd2267',

    shoeBase: '#242632',
    shoeFar: '#181a24',
    shoeShade: '#14151e',
    shoeAccent: '#ff4898',
    shoeAccentFar: '#bd2267',
    shoeSole: '#15161f',

    ballA: '#d92234',
    ballB: '#f4f6fa',
    ballAccent: '#ff4898'
  },

  MALLIPE_WHITE: {
    id: 'MALLIPE_WHITE',
    isMallipe: true,
    mallipeVariant: 'white',
    hasBalaclava: false,
    hasShades: false,
    hasShirt: true,
    hasShortSleeve: true,
    hasLongSleeve: false,
    isPolo: true,
    hasShorts: true,
    hasSkates: true,
    pantsBoost: 1.2,
    outline: '#22121f',

    skinBase: '#e2ac87',
    skinShade: '#ba805b',
    skinDeep: '#8e5a3b',
    skinLight: '#f6d0b4',

    hairBase: '#66432b',
    hairShade: '#422918',
    hairLight: '#8c6142',

    shirtBase: '#f0f3f8',
    shirtShade: '#c8d1e0',
    shirtLight: '#ffffff',
    shirtTrim: '#244878',

    pantsBase: '#284d7d',
    pantsShade: '#183357',
    pantsStripe: '#f4f6fa',
    pantsWaist: '#183357',

    sockBase: '#f4f6fa',
    sockStripe: '#284d7d',
    wheelColor: '#38e4ff',
    wheelShade: '#159eb8',

    shoeBase: '#242632',
    shoeFar: '#181a24',
    shoeShade: '#14151e',
    shoeAccent: '#38e4ff',
    shoeAccentFar: '#159eb8',
    shoeSole: '#15161f',

    ballA: '#f0f3f8',
    ballB: '#284d7d',
    ballAccent: '#38e4ff'
  },

  FATIMA_BURKA: {
    id: 'FATIMA_BURKA',
    isFatima: true,
    hasBurka: true,
    hasBalaclava: false,
    hasShades: false,
    hasShirt: true,
    hasLongSleeve: true,
    pantsBoost: 2.2,
    outline: '#1d1424',

    skinBase: '#e0aa84',
    skinShade: '#b57c58',
    skinDeep: '#8a5538',
    skinLight: '#f4ccb0',

    shirtBase: '#4784e0',
    shirtShade: '#2d5eb0',
    shirtLight: '#7db5ff',
    shirtTrim: '#234a8f',

    pantsBase: '#2d5eb0',
    pantsShade: '#1f4487',
    pantsStripe: '#26519c',
    pantsWaist: '#234a8f',

    shoeBase: '#252633',
    shoeFar: '#181924',
    shoeShade: '#14151e',
    shoeAccent: '#4784e0',
    shoeAccentFar: '#2d5eb0',
    shoeSole: '#14151e',

    ballA: '#4784e0',
    ballB: '#7db5ff',
    ballAccent: '#f7c33c'
  },

  FATIMA_AFGHAN: {
    id: 'FATIMA_AFGHAN',
    isFatima: true,
    hasDress: true,
    hasLongHair: true,
    hasBalaclava: false,
    hasShades: false,
    hasShirt: true,
    hasLongSleeve: true,
    pantsBoost: 2.0,
    outline: '#1d1424',

    skinBase: '#e0aa84',
    skinShade: '#b57c58',
    skinDeep: '#8a5538',
    skinLight: '#f4ccb0',

    hairBase: '#211515',
    hairShade: '#120b0c',
    hairLight: '#4a3333',

    shirtBase: '#c41e30',
    shirtShade: '#8c1222',
    shirtLight: '#eb4d5d',
    shirtTrim: '#f5c23b',

    pantsBase: '#184b94',
    pantsShade: '#10346b',
    pantsStripe: '#f5c23b',
    pantsWaist: '#f5c23b',

    shoeBase: '#2b2024',
    shoeFar: '#1c1518',
    shoeShade: '#171114',
    shoeAccent: '#f5c23b',
    shoeAccentFar: '#bd9222',
    shoeSole: '#141012',

    ballA: '#c41e30',
    ballB: '#f5c23b',
    ballAccent: '#184b94'
  },

  FATIMA_VICTORY: {
    id: 'FATIMA_VICTORY',
    isFatima: true,
    hasTrenchCoat: true,
    hasLongHair: true,
    hasChicShades: true,
    hasBalaclava: false,
    hasShades: false,
    hasShirt: true,
    hasLongSleeve: true,
    pantsBoost: 1.8,
    outline: '#1d1424',

    skinBase: '#e0aa84',
    skinShade: '#b57c58',
    skinDeep: '#8a5538',
    skinLight: '#f4ccb0',

    hairBase: '#331f19',
    hairShade: '#1f120e',
    hairLight: '#634135',

    shirtBase: '#d6a66c',
    shirtShade: '#ab7c46',
    shirtLight: '#edc594',
    shirtTrim: '#1f1c26',

    pantsBase: '#1f1c26',
    pantsShade: '#13111a',
    pantsStripe: '#1a1721',
    pantsWaist: '#f5c23b',

    shoeBase: '#221c22',
    shoeFar: '#161217',
    shoeShade: '#120e12',
    shoeAccent: '#4f434f',
    shoeAccentFar: '#362d36',
    shoeSole: '#110e12',

    ballA: '#d6a66c',
    ballB: '#1f1c26',
    ballAccent: '#f5c23b'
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

function drawFivePointStar(ctx, cx, cy, outerR, innerR) {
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

// Granada vermelha com estrela branca aos pés no startup do ↓ + SP
function drawRedStarGrenade(c, x, y, tick, outline) {
  c.fillStyle = outline;
  fillCircle(c, x, y, 14);
  c.fillStyle = (tick % 4 < 2) ? '#d91c2b' : '#ff3844';
  fillCircle(c, x, y, 11);
  drawFivePointStar(c, x, y, 7.5, 3.1);
  c.fillStyle = '#ffffff';
  c.fill();
  c.lineWidth = 1.6;
  c.lineJoin = 'round';
  c.strokeStyle = outline;
  c.stroke();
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
  c.moveTo(-4.0 * s, -3.4 * s);
  c.lineTo(3.8 * s, -4.8 * s);
  c.lineTo(7.8 * s, -2.4 * s);
  c.lineTo(8.0 * s, 2.0 * s);
  c.lineTo(4.4 * s, 5.0 * s);
  c.lineTo(-3.4 * s, 4.0 * s);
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
    -1.6 * s, -3.5 * s,
    1.8 * s, -6.2 * s,
    5.4 * s, -4.6 * s,
    4.0 * s, -1.6 * s,
    -0.4 * s, -1.2 * s,
    p
  );
  c.restore();
}

// Mão erguida fazendo o sinal de "L" bem nítido e dobrado de tamanho (especial FAZ O L!)
function fillHandSignL(c, x, y, angle, scale, pad) {
  const s = scale;
  const p = pad || 0;
  c.save();
  c.translate(x, y);
  c.rotate(angle);

  // Palma fechada robusta
  fillQuad(c, -4.8 * s, -2.6 * s, 4.4 * s, -2.6 * s, 4.8 * s, 4.6 * s, -4.6 * s, 4.6 * s, p);
  // Dedo indicador apontando reto pro céu (haste vertical bem longa e clara do L!)
  fillQuad(c, -4.4 * s, -15.8 * s, -0.4 * s, -15.8 * s, 0.0 * s, -1.8 * s, -4.6 * s, -1.8 * s, p);
  // Dedo polegar esticado horizontalmente (base longa do L!)
  fillQuad(c, 1.8 * s, 0.4 * s, 14.2 * s, 0.4 * s, 13.8 * s, 4.4 * s, 1.8 * s, 4.4 * s, p);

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
    c.lineTo(5.8 * s, -5.2 * s);
    c.lineTo(10.2 * s, -2.2 * s);
    c.lineTo(9.8 * s, 0.4 * s);
    c.lineTo(-7.4 * s, 0.4 * s);
    c.lineTo(-7.8 * s, -2.6 * s);
    c.lineTo(-5.0 * s, -5.8 * s);
  } else {
    c.moveTo(-3.8 * s, -10.8 * s);
    c.lineTo(3.6 * s, -10.8 * s);
    c.lineTo(7.6 * s, -5.6 * s);
    c.lineTo(14.8 * s, -3.0 * s);
    c.lineTo(15.0 * s, 0.4 * s);
    c.lineTo(-7.0 * s, 0.4 * s);
    c.lineTo(-7.4 * s, -3.0 * s);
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

// Bandeira da Palestina tremulando com ondas senoidais ao vivo (0% alocação!)
export function drawPalestineFlag(c, poleX, poleY, poleLen, flagW, flagH, tick, dir = 1, outline = '#22121f') {
  c.save();
  c.translate(poleX, poleY);

  // Mastro escuro
  c.strokeStyle = outline;
  c.lineWidth = 4.5;
  c.lineCap = 'round';
  c.beginPath();
  c.moveTo(0, 12);
  c.lineTo(0, -poleLen);
  c.stroke();

  c.strokeStyle = '#6c7385';
  c.lineWidth = 2.0;
  c.beginPath();
  c.moveTo(0, 11);
  c.lineTo(0, -poleLen + 1);
  c.stroke();

  // Pano tremulando em 5 segmentos horizontais suaves
  const topY = -poleLen + 2;
  const segs = 5;
  const dx = (flagW / segs) * dir;
  const wavePhase = tick * 0.26;
  const stripeH = flagH / 3;

  const wy = (i) => Math.sin(wavePhase - i * 0.95) * (1.8 + i * 1.15);

  // Contorno externo do pano inteiro
  c.fillStyle = outline;
  c.beginPath();
  c.moveTo(-2 * dir, topY - 2.5);
  for (let i = 1; i <= segs; i++) {
    c.lineTo(dx * i + 2 * dir, topY - 2.5 + wy(i));
  }
  for (let i = segs; i >= 0; i--) {
    c.lineTo(dx * i + (i === segs ? 2 * dir : -2 * dir), topY + flagH + 2.5 + wy(i));
  }
  c.closePath();
  c.fill();

  // 3 faixas horizontais oficiais: Preto (topo), Branco (meio), Verde (base)
  const stripes = ['#1c1d24', '#f2f4f7', '#1a8a44'];
  for (let sIdx = 0; sIdx < 3; sIdx++) {
    const sy0 = topY + sIdx * stripeH;
    const sy1 = sy0 + stripeH + (sIdx < 2 ? 0.5 : 0);
    c.fillStyle = stripes[sIdx];
    c.beginPath();
    c.moveTo(0, sy0 + wy(0));
    for (let i = 1; i <= segs; i++) {
      c.lineTo(dx * i, sy0 + wy(i));
    }
    for (let i = segs; i >= 0; i--) {
      c.lineTo(dx * i, sy1 + wy(i));
    }
    c.closePath();
    c.fill();
  }

  // Triângulo vermelho à esquerda (junto ao mastro)
  const triTipX = flagW * 0.42 * dir;
  const triTipW = Math.sin(wavePhase - 1.9) * 3.8;
  c.fillStyle = '#e02832';
  c.beginPath();
  c.moveTo(0, topY + wy(0));
  c.lineTo(triTipX, topY + flagH * 0.5 + triTipW);
  c.lineTo(0, topY + flagH + wy(0));
  c.closePath();
  c.fill();

  c.restore();
}

// Bandeira do Brasil tremulando com ondas senoidais ao vivo (0% alocação!)
export function drawBrazilFlag(c, poleX, poleY, poleLen, flagW, flagH, tick, dir = 1, outline = '#22121f') {
  c.save();
  c.translate(poleX, poleY);

  // Mastro
  c.strokeStyle = outline;
  c.lineWidth = 4.5;
  c.lineCap = 'round';
  c.beginPath();
  c.moveTo(0, 12);
  c.lineTo(0, -poleLen);
  c.stroke();

  c.strokeStyle = '#6c7385';
  c.lineWidth = 2.0;
  c.beginPath();
  c.moveTo(0, 11);
  c.lineTo(0, -poleLen + 1);
  c.stroke();

  const topY = -poleLen + 2;
  const segs = 5;
  const dx = (flagW / segs) * dir;
  const wavePhase = tick * 0.25 + 1.4;
  const wy = (i) => Math.sin(wavePhase - i * 0.92) * (1.8 + i * 1.15);

  // Contorno externo
  c.fillStyle = outline;
  c.beginPath();
  c.moveTo(-2 * dir, topY - 2.5);
  for (let i = 1; i <= segs; i++) c.lineTo(dx * i + 2 * dir, topY - 2.5 + wy(i));
  for (let i = segs; i >= 0; i--) c.lineTo(dx * i + (i === segs ? 2 * dir : -2 * dir), topY + flagH + 2.5 + wy(i));
  c.closePath();
  c.fill();

  // Retângulo verde bandeira
  c.fillStyle = '#149447';
  c.beginPath();
  c.moveTo(0, topY + wy(0));
  for (let i = 1; i <= segs; i++) c.lineTo(dx * i, topY + wy(i));
  for (let i = segs; i >= 0; i--) c.lineTo(dx * i, topY + flagH + wy(i));
  c.closePath();
  c.fill();

  // Losango amarelo ouro acompanhando a onda central
  const cx = flagW * 0.5 * dir;
  const midW = wy(2.5);
  const cy = topY + flagH * 0.5 + midW;
  c.fillStyle = '#f7cf2c';
  c.beginPath();
  c.moveTo(cx, topY + flagH * 0.12 + midW);
  c.lineTo(cx + flagW * 0.36 * dir, cy + wy(4) * 0.25);
  c.lineTo(cx, topY + flagH * 0.88 + midW);
  c.lineTo(cx - flagW * 0.36 * dir, cy + wy(1) * 0.25);
  c.closePath();
  c.fill();

  // Círculo azul celeste + faixa branca
  c.fillStyle = '#1b41a6';
  fillCircle(c, cx, cy, flagH * 0.24);
  c.fillStyle = '#f4f6fa';
  fillEllipse(c, cx, cy, flagH * 0.23, flagH * 0.055, 0.16 * dir);

  c.restore();
}

// Curva de 3 estados (The Animator's Survival Kit): Startup negativo -> Active extremo -> Recovery suave
function computeThreeStateFactor(moveFrame, m) {
  if (moveFrame < m.startup) {
    const t = moveFrame / Math.max(1, m.startup);
    return -Math.sin(t * Math.PI * 0.5) * 0.76;
  }
  if (moveFrame < m.startup + m.active) {
    const t = (moveFrame - m.startup) / Math.max(1, m.active);
    return 1.12 - t * 0.08;
  }
  const t = Math.min(1, (moveFrame - m.startup - m.active) / Math.max(1, m.recovery));
  return (1 - t) * (1 - t) * 0.84;
}

// =========================================================================
// ESQUELETO ÚNICO PRÉ-ALOCADO (ZERO-GC) — MEIO-TERMO FUNKO POP × MEGA MAN
// =========================================================================
const S = {
  pelvis: { x: 0, y: 0, r: 13.0 },
  waist:  { x: 0, y: 0, r: 8.6 },
  chestL: { x: 0, y: 0, r: 11.4 },
  chestR: { x: 0, y: 0, r: 10.6 },
  neck:   { x: 0, y: 0, r: 5.0 },
  head:   { x: 0, y: 0, r: 16.4 }, // Meio-termo estilizado (mais expressivo estilo Funko/Mega Man!)
  jaw:    { x: 0, y: 0, r: 9.6 },

  // Perna esquerda (próxima da câmera)
  llS:    { x: 0, y: 0, r: 9.2 },
  llM:    { x: 0, y: 0, r: 6.2 },
  llCalf: { x: 0, y: 0, r: 6.8 },
  llE:    { x: 0, y: 0, r: 4.4 },
  llFootAngle: 0,
  llFootScale: 1.54,

  // Perna direita (distante/avançada)
  rlS:    { x: 0, y: 0, r: 8.8 },
  rlM:    { x: 0, y: 0, r: 6.0 },
  rlCalf: { x: 0, y: 0, r: 6.6 },
  rlE:    { x: 0, y: 0, r: 4.2 },
  rlFootAngle: 0,
  rlFootScale: 1.50,

  // Braço direito (distante/avançado)
  raS:    { x: 0, y: 0, r: 6.8 },
  raM:    { x: 0, y: 0, r: 5.0 },
  raFore: { x: 0, y: 0, r: 5.8 },
  raE:    { x: 0, y: 0, r: 4.4 },
  raFistAngle: -0.56,
  raFistScale: 1.38,

  // Braço esquerdo (próximo da câmera)
  laS:    { x: 0, y: 0, r: 7.4 },
  laM:    { x: 0, y: 0, r: 5.4 },
  laFore: { x: 0, y: 0, r: 6.2 },
  laE:    { x: 0, y: 0, r: 4.7 },
  laFistAngle: -0.32,
  laFistScale: 1.46,

  // Auxiliares pré-alocados para sombra projetada do braço esquerdo (Zero-GC!)
  laS_sh:    { x: 0, y: 0, r: 6.8 },
  laM_sh:    { x: 0, y: 0, r: 5.1 },
  laFore_sh: { x: 0, y: 0, r: 5.8 },
  laE_sh:    { x: 0, y: 0, r: 4.4 },

  bodyRot: 0,
  bodyPivotX: 0,
  bodyPivotY: -92,
  squashX: 1,
  squashY: 1,

  // Estados especiais visuais
  isJumpBall: false,
  ballAngle: 0,
  ballY: -62,
  showSignL: false,      // Mão próxima fazendo o "L" no especial FAZ O L!
  showHoldFlag: false,   // Mão distante erguendo e tremulando a bandeira da Palestina!
  showGrenade: false,    // Granada piscando aos pés antes de explodir (↓ + SP)
  shoryuAura: false,     // Chama/energia subindo no punho do Shoryuken (→ + SP)
  tatsuVortex: false,    // Redemoinho de vento no Tatsumaki (← + SP)
  spinFlip: 1,           // 1 ou -1 (giro 2D clássico do Tatsumaki!)

  clothSway: 0,
  headTilt: 0,
  face: 'normal',
  opticGlow: 0,
  llKneeDir: -1,
  rlKneeDir: -1,
  raElbowDir: 1,
  laElbowDir: 1,
  llL1: 44.5,
  llL2: 44.0,
  rlL1: 45.5,
  rlL2: 45.0,
  raL1: 26.5,
  raL2: 28.0,
  laL1: 27.0,
  laL2: 28.5
};

const tmpJoint = { x: 0, y: 0 };

function solveLimbsFromTargets() {
  solveTwoBone(S.llS.x, S.llS.y, S.llE.x, S.llE.y, S.llL1, S.llL2, S.llKneeDir, tmpJoint);
  S.llM.x = tmpJoint.x;
  S.llM.y = tmpJoint.y;
  S.llCalf.x = S.llM.x + (S.llE.x - S.llM.x) * 0.36 - 1.4;
  S.llCalf.y = S.llM.y + (S.llE.y - S.llM.y) * 0.36;

  solveTwoBone(S.rlS.x, S.rlS.y, S.rlE.x, S.rlE.y, S.rlL1, S.rlL2, S.rlKneeDir, tmpJoint);
  S.rlM.x = tmpJoint.x;
  S.rlM.y = tmpJoint.y;
  S.rlCalf.x = S.rlM.x + (S.rlE.x - S.rlM.x) * 0.36 - 1.4;
  S.rlCalf.y = S.rlM.y + (S.rlE.y - S.rlM.y) * 0.36;

  solveTwoBone(S.raS.x, S.raS.y, S.raE.x, S.raE.y, S.raL1, S.raL2, S.raElbowDir, tmpJoint);
  S.raM.x = tmpJoint.x;
  S.raM.y = tmpJoint.y;
  S.raFore.x = S.raM.x + (S.raE.x - S.raM.x) * 0.38;
  S.raFore.y = S.raM.y + (S.raE.y - S.raM.y) * 0.38;

  solveTwoBone(S.laS.x, S.laS.y, S.laE.x, S.laE.y, S.laL1, S.laL2, S.laElbowDir, tmpJoint);
  S.laM.x = tmpJoint.x;
  S.laM.y = tmpJoint.y;
  S.laFore.x = S.laM.x + (S.laE.x - S.laM.x) * 0.38;
  S.laFore.y = S.laM.y + (S.laE.y - S.laM.y) * 0.38;
}

function attachShouldersAndHips() {
  const chestCx = (S.chestL.x + S.chestR.x) * 0.5 + 1;
  const chestCy = (S.chestL.y + S.chestR.y) * 0.5;
  S.neck.x = chestCx + 0.6 + S.headTilt * 6;
  S.neck.y = chestCy - 14.0;
  S.head.x = chestCx + 2.8 + S.headTilt * 14;
  S.head.y = chestCy - 32.0 + Math.abs(S.headTilt) * 3;
  S.jaw.x = S.head.x + 6.8;
  S.jaw.y = S.head.y + 8.6;

  S.llS.x = S.pelvis.x - 7.8;
  S.llS.y = S.pelvis.y + 4.5;
  S.rlS.x = S.pelvis.x + 8.2;
  S.rlS.y = S.pelvis.y + 4.0;

  S.raS.x = S.chestR.x + 7.2;
  S.raS.y = S.chestR.y - 2;
  S.laS.x = S.chestL.x - 8.0;
  S.laS.y = S.chestL.y - 1;
}

function computeMocoPose(fighter, tick, comboHits) {
  const t = tick / 60 + (fighter.isDummy ? 1.45 : 0);
  const bounce = Math.sin(t * 3.8);
  const chestLag = Math.sin(t * 3.8 - 0.45);
  const headLag = Math.sin(t * 3.8 - 0.80);
  const guardLag = Math.sin(t * 3.8 - 0.60);
  const sway = Math.cos(t * 1.9) * 1.6;

  // Defaults do molde base Funko Pop × Mega Man (meio-termo elástico!)
  S.bodyRot = 0;
  S.bodyPivotX = 0;
  S.bodyPivotY = -90;
  S.squashX = 1;
  S.squashY = 1;
  S.isJumpBall = false;
  S.ballAngle = 0;
  S.ballY = -62;
  S.showSignL = false;
  S.showHangLoose = false;
  S.showHoldFlag = false;
  S.showGrenade = false;
  S.shoryuAura = false;
  S.tatsuVortex = false;
  S.spinFlip = 1;

  S.headTilt = 0;
  S.opticGlow = 0;
  S.clothSway = Math.sin(t * 3.8 - 1.15) * 2.0 - clamp(fighter.vx * fighter.facing * 0.65, -8, 8);
  S.face = (tick % 220 > 213) ? 'blink' : 'normal';

  S.llKneeDir = -1;
  S.rlKneeDir = -1;
  S.raElbowDir = 1;
  S.laElbowDir = 1;
  S.llL1 = 44.5; S.llL2 = 44.0;
  S.rlL1 = 45.5; S.rlL2 = 45.0;
  S.raL1 = 26.5; S.raL2 = 28.0;
  S.laL1 = 27.0; S.laL2 = 28.5;

  // Reseta raios dos membros (crescem no Modo Mega Man durante golpes!)
  S.raFore.r = 5.8; S.raE.r = 4.4;
  S.laFore.r = 6.2; S.laE.r = 4.7;
  S.rlCalf.r = 6.6; S.rlE.r = 4.2;
  S.llCalf.r = 6.8; S.llE.r = 4.4;

  S.llFootAngle = 0; S.llFootScale = 1.54;
  S.rlFootAngle = 0; S.rlFootScale = 1.50;
  S.raFistAngle = -0.56 + guardLag * 0.08; S.raFistScale = 1.38;
  S.laFistAngle = -0.32 - guardLag * 0.07; S.laFistScale = 1.46;

  const breath = (chestLag * 0.5 + 0.5) * 0.65;
  S.pelvis.x = -3 + sway * 0.55;
  S.pelvis.y = -102 + bounce * 2.8;
  S.waist.x = -1.5 + sway * 0.7;
  S.waist.y = S.pelvis.y - 16 + chestLag * 0.5;

  S.chestL.x = S.waist.x - 7.4 + sway * 0.2;
  S.chestL.y = S.waist.y - 18.5 + chestLag * 0.9;
  S.chestL.r = 11.4 + breath;

  S.chestR.x = S.waist.x + 8.6 + sway * 0.2;
  S.chestR.y = S.waist.y - 19.5 + chestLag * 0.9;
  S.chestR.r = 10.6 + breath * 0.85;

  attachShouldersAndHips();
  S.head.x += headLag * 0.6;
  S.head.y += headLag * 0.9;
  S.jaw.x = S.head.x + 6.8;
  S.jaw.y = S.head.y + 8.6;

  S.llE.x = -24; S.llE.y = -11;
  S.rlE.x = 28;  S.rlE.y = -12;

  S.raE.x = S.chestR.x + 35 + Math.cos(t * 3.8 - 0.5) * 2.4;
  S.raE.y = S.chestR.y - 3 + guardLag * 3.8;
  S.laE.x = S.chestL.x + 0 + Math.cos(t * 3.8 - 0.85) * 2.2;
  S.laE.y = S.chestL.y + 18 + guardLag * 3.4;

  // =========================================================
  // 1. JUMP / SUPER JUMP — BOLINHA GIRATÓRIA ESTILO MK!
  // =========================================================
  if (fighter.state === 'JUMP') {
    const spinDir = fighter.vx * fighter.facing < -0.5 ? -1 : 1;
    const spinSpeed = fighter.isSuperJumping ? 0.58 : 0.44;
    S.isJumpBall = true;
    S.ballY = -68;
    S.ballAngle = fighter.stateFrame * spinSpeed * spinDir;
    S.face = 'focus';
    return S;
  }

  // =========================================================
  // 2. ROLL KOF — BOLINHA RENTE AO CHÃO!
  // =========================================================
  if (fighter.state === 'ROLL') {
    const dir = fighter.rollDir * fighter.facing;
    S.isJumpBall = true;
    S.ballY = -44;
    S.ballAngle = tick * 0.58 * dir;
    S.face = 'focus';
    return S;
  }

  // =========================================================
  // 3. DASH / BACKDASH (bem elástico com squash & stretch!)
  // =========================================================
  if (fighter.state === 'DASH') {
    const total = fighter.dashForward ? 12 : 11;
    const p = clamp(fighter.stateFrame / total, 0, 1);
    S.face = 'effort';

    if (fighter.dashForward) {
      const lean = p < 0.22 ? -10 : p < 0.78 ? 22 : 10;
      const drop = p < 0.78 ? 14 : 6;
      S.pelvis.x = -6 + lean * 0.25;
      S.pelvis.y = -102 + drop;
      S.waist.x = S.pelvis.x + lean * 0.50;
      S.waist.y = S.pelvis.y - 15;
      S.chestL.x = S.waist.x - 4 + lean * 0.42;
      S.chestL.y = S.waist.y - 17;
      S.chestR.x = S.waist.x + 12 + lean * 0.42;
      S.chestR.y = S.waist.y - 18;
      S.headTilt = lean * 0.012;
      attachShouldersAndHips();

      S.llE.x = -42; S.llE.y = -15; S.llFootAngle = 0.36;
      S.rlE.x = 26;  S.rlE.y = -11; S.rlFootAngle = -0.10;
      S.raE.x = S.chestR.x + 36; S.raE.y = S.chestR.y + 2; S.raFistAngle = -0.2;
      S.laE.x = S.chestL.x - 24; S.laE.y = S.chestL.y + 18; S.laFistAngle = 0.5;
    } else {
      const arc = Math.sin(p * Math.PI);
      S.pelvis.x = -12 * arc;
      S.pelvis.y = -102 - arc * 16;
      S.waist.x = S.pelvis.x - 10 * arc;
      S.waist.y = S.pelvis.y - 16;
      S.chestL.x = S.waist.x - 9;
      S.chestL.y = S.waist.y - 18;
      S.chestR.x = S.waist.x + 8;
      S.chestR.y = S.waist.y - 19;
      S.headTilt = -0.18 * arc;
      attachShouldersAndHips();

      S.llE.x = -34; S.llE.y = -16 - arc * 20; S.llFootAngle = 0.25;
      S.rlE.x = 18;  S.rlE.y = -20 - arc * 15; S.rlFootAngle = -0.2;
      S.raE.x = S.chestR.x + 30; S.raE.y = S.chestR.y - 8;
      S.laE.x = S.chestL.x - 14; S.laE.y = S.chestL.y + 10;
    }
    solveLimbsFromTargets();
    return S;
  }

  // =========================================================
  // 4. WALK (Passada rítmica com quique elástico!)
  // =========================================================
  if (fighter.state === 'WALK') {
    const forward = fighter.vx * fighter.facing >= 0;
    const w = tick * (forward ? 0.27 : -0.24);
    const s1 = Math.sin(w);
    const c1 = Math.cos(w);
    const lean = forward ? 11 : -7;
    const bob = Math.abs(s1) * 7.0;

    S.pelvis.x = -2 + lean * 0.25;
    S.pelvis.y = -100 - bob * 0.55;
    S.waist.x = S.pelvis.x + lean * 0.48;
    S.waist.y = S.pelvis.y - 16;
    S.chestL.x = S.waist.x - 7.4 + lean * 0.28;
    S.chestL.y = S.waist.y - 18.5;
    S.chestR.x = S.waist.x + 8.8 + lean * 0.28;
    S.chestR.y = S.waist.y - 19.5;
    S.headTilt = forward ? 0.10 : -0.06;
    attachShouldersAndHips();

    const strideX = 32;
    S.llE.x = -4 - s1 * strideX;
    S.llE.y = -11 - Math.max(0, -c1) * 18;
    S.llFootAngle = -s1 * 0.20;

    S.rlE.x = 4 + s1 * strideX;
    S.rlE.y = -12 - Math.max(0, c1) * 18;
    S.rlFootAngle = s1 * 0.20;

    S.raE.x = S.chestR.x + 33 - s1 * 9;
    S.raE.y = S.chestR.y - 2 + Math.abs(c1) * 5;
    S.laE.x = S.chestL.x + 3 + s1 * 11;
    S.laE.y = S.chestL.y + 17 - Math.abs(c1) * 4;
    solveLimbsFromTargets();
    return S;
  }

  // =========================================================
  // 5. CROUCH — POSE PLÁSTICA & ELÁSTICA EM MOLA!
  // =========================================================
  if (fighter.state === 'CROUCH') {
    const crouchPulse = Math.sin(t * 4.4) * 2.0;
    S.pelvis.x = -8; S.pelvis.y = -66 + crouchPulse * 0.5;
    S.waist.x = 5;   S.waist.y = -81 + crouchPulse * 0.7;
    S.chestL.x = 0;  S.chestL.y = -97 + crouchPulse;
    S.chestR.x = 17; S.chestR.y = -98 + crouchPulse;
    S.headTilt = 0.22;
    attachShouldersAndHips();

    S.llE.x = -32; S.llE.y = -11; S.llFootAngle = 0.10;
    S.rlE.x = 36;  S.rlE.y = -11; S.rlFootAngle = -0.04;

    S.raE.x = S.chestR.x + 30; S.raE.y = S.chestR.y + 6; S.raFistAngle = -0.25; S.raFistScale = 1.46;
    S.laE.x = S.chestL.x - 2;  S.laE.y = S.chestL.y + 20; S.laFistAngle = -0.15; S.laFistScale = 1.50;
    solveLimbsFromTargets();
    return S;
  }

  // =========================================================
  // 6. BLOCK / GUARD
  // =========================================================
  if (fighter.state === 'BLOCKSTUN' || fighter.guardActive) {
    const low = fighter.guardCrouching;
    S.face = 'focus';
    S.pelvis.x = -9; S.pelvis.y = low ? -68 : -98;
    S.waist.x = -5;  S.waist.y = S.pelvis.y - 15;
    S.chestL.x = S.waist.x - 8; S.chestL.y = S.waist.y - 18;
    S.chestR.x = S.waist.x + 8; S.chestR.y = S.waist.y - 19;
    S.headTilt = -0.08;
    attachShouldersAndHips();

    S.llE.x = -30; S.llE.y = -11;
    S.rlE.x = 28;  S.rlE.y = -11;

    S.raE.x = S.chestR.x + 24; S.raE.y = S.chestR.y - 16; S.raFistAngle = -1.25; S.raFistScale = 1.52;
    S.laE.x = S.chestR.x + 18; S.laE.y = S.chestR.y - 8;  S.laFistAngle = -1.10; S.laFistScale = 1.56;
    solveLimbsFromTargets();
    return S;
  }

  // =========================================================
  // 7. HITSTUN — 6 POSES DRAMÁTICAS DE APANHAR COM EXPRESSÃO REAL DE DOR!
  // =========================================================
  if (fighter.state === 'HITSTUN') {
    const recoil = Math.min(1, (fighter.stateFrame + 2) / 4);
    const inAir = !fighter.grounded;
    const variant = (fighter.hitVariant || 0) % 6;

    switch (variant) {
      case 1: {
        // 2) SOCO NO ESTÔMAGO: recolhido em "C" com as DUAS mãos apertadas na barriga + olhos arregalados de falta de ar!
        S.face = 'hurtWide';
        S.pelvis.x = -18 * recoil;
        S.pelvis.y = -82;
        S.waist.x = -10 * recoil;
        S.waist.y = S.pelvis.y - 12;
        S.chestL.x = S.waist.x + 4;
        S.chestL.y = S.waist.y - 13;
        S.chestR.x = S.waist.x + 20;
        S.chestR.y = S.waist.y - 12;
        S.headTilt = 0.62 * recoil;
        S.clothSway = 11 * recoil;
        attachShouldersAndHips();

        if (inAir) {
          S.bodyRot = 0.58;
          S.bodyPivotX = 0; S.bodyPivotY = -88;
          S.llKneeDir = 1;
          S.llE.x = -24; S.llE.y = -48; S.llFootAngle = 0.62;
          S.rlE.x = 18;  S.rlE.y = -58; S.rlFootAngle = 0.50;
        } else {
          S.bodyRot = 0.40 * recoil;
          S.bodyPivotX = -8; S.bodyPivotY = -72;
          S.llE.x = -28; S.llE.y = -11;
          S.rlE.x = 24;  S.rlE.y = -11;
        }
        // Duas mãos cravadas bem juntas na boca do estômago!
        S.raE.x = S.waist.x + 12; S.raE.y = S.waist.y + 6;  S.raFistAngle = 1.25;
        S.laE.x = S.waist.x + 8;  S.laE.y = S.waist.y + 10; S.laFistAngle = 0.95;
        break;
      }

      case 2: {
        // 3) SOCO NA CARA / BOFETÃO: ABRE OS BRAÇOS BEM LARGOS e VIRA A CARA de lado com dor aguda!
        S.face = 'hurtWince';
        S.spinFlip = -1;
        S.pelvis.x = 4 * recoil;
        S.pelvis.y = -96;
        S.waist.x = 10 * recoil;
        S.waist.y = S.pelvis.y - 16;
        S.chestL.x = S.waist.x - 7;
        S.chestL.y = S.waist.y - 18;
        S.chestR.x = S.waist.x + 9;
        S.chestR.y = S.waist.y - 19;
        S.headTilt = -0.38 * recoil;
        S.clothSway = -12 * recoil;
        attachShouldersAndHips();

        if (inAir) {
          S.bodyRot = -0.44;
          S.bodyPivotX = 0; S.bodyPivotY = -92;
          S.llE.x = -34; S.llE.y = -40; S.llFootAngle = 0.54;
          S.rlE.x = 30;  S.rlE.y = -70; S.rlFootAngle = -0.45;
        } else {
          S.bodyRot = 0.24 * recoil;
          S.bodyPivotX = 0; S.bodyPivotY = -40;
          S.llE.x = -24; S.llE.y = -11;
          S.rlE.x = 28;  S.rlE.y = -20; S.rlFootAngle = -0.32;
        }
        // Braços completamente escancarados pra fora!
        S.raE.x = S.chestR.x + 42; S.raE.y = S.chestR.y - 10; S.raFistAngle = -0.35;
        S.laE.x = S.chestL.x - 42; S.laE.y = S.chestL.y - 6;  S.laFistAngle = -2.85;
        break;
      }

      case 3: {
        // 4) QUEIXO ESTOURADO PRO CÉU: olhos arregalados gritando, na ponta dos pés, braços pro alto!
        S.face = 'hurtScream';
        S.pelvis.x = 6 * recoil;
        S.pelvis.y = -110 - 5 * recoil;
        S.waist.x = -4 * recoil;
        S.waist.y = S.pelvis.y - 16;
        S.chestL.x = S.waist.x - 11;
        S.chestL.y = S.waist.y - 18;
        S.chestR.x = S.waist.x + 5;
        S.chestR.y = S.waist.y - 20;
        S.headTilt = -0.66 * recoil;
        S.clothSway = 8 * recoil;
        attachShouldersAndHips();

        if (inAir) {
          S.bodyRot = -1.18;
          S.bodyPivotX = 0; S.bodyPivotY = -96;
          S.llE.x = -16; S.llE.y = -32; S.llFootAngle = 0.62;
          S.rlE.x = 28;  S.rlE.y = -44; S.rlFootAngle = 0.48;
        } else {
          S.bodyRot = -0.22 * recoil;
          S.bodyPivotX = 0; S.bodyPivotY = -12;
          S.llE.x = -16; S.llE.y = -22; S.llFootAngle = 0.48;
          S.rlE.x = 20;  S.rlE.y = -30; S.rlFootAngle = 0.40;
        }
        S.raE.x = S.head.x + 22; S.raE.y = S.head.y - 26; S.raFistAngle = -1.3;
        S.laE.x = S.head.x - 26; S.laE.y = S.head.y - 22; S.laFistAngle = -2.0;
        break;
      }

      case 4: {
        // 5) QUASE CAINDO DE COSTAS: olhos arregalados de pânico, perna da frente chuta o ar, braços escancarados!
        S.face = 'hurtWide';
        S.pelvis.x = -10 * recoil;
        S.pelvis.y = -90;
        S.waist.x = -18 * recoil;
        S.waist.y = S.pelvis.y - 16;
        S.chestL.x = S.waist.x - 14;
        S.chestL.y = S.waist.y - 17;
        S.chestR.x = S.waist.x + 2;
        S.chestR.y = S.waist.y - 19;
        S.headTilt = -0.38 * recoil;
        S.clothSway = -10 * recoil;
        attachShouldersAndHips();

        if (inAir) {
          S.bodyRot = 1.02;
          S.bodyPivotX = 0; S.bodyPivotY = -92;
          S.llE.x = -34; S.llE.y = -66; S.llFootAngle = 0.64;
          S.rlE.x = 10;  S.rlE.y = -74; S.rlFootAngle = 0.50;
        } else {
          S.bodyRot = -0.46 * recoil;
          S.bodyPivotX = -20; S.bodyPivotY = -12;
          S.llE.x = -30; S.llE.y = -11;
          S.rlE.x = 40;  S.rlE.y = -48; S.rlFootAngle = -0.62;
        }
        S.raE.x = S.chestR.x + 36; S.raE.y = S.chestR.y + 12; S.raFistAngle = 0.4;
        S.laE.x = S.chestL.x - 34; S.laE.y = S.chestL.y - 24; S.laFistAngle = -2.4;
        break;
      }

      case 5: {
        // 6) ENCOLHIDO DE DOR: olhos espremidos (> <), careta forte, agachado protegendo rosto/costelas!
        S.face = 'hurtWince';
        S.pelvis.x = -8 * recoil;
        S.pelvis.y = -66;
        S.waist.x = 2 * recoil;
        S.waist.y = S.pelvis.y - 14;
        S.chestL.x = S.waist.x - 7;
        S.chestL.y = S.waist.y - 15;
        S.chestR.x = S.waist.x + 9;
        S.chestR.y = S.waist.y - 15;
        S.headTilt = 0.46 * recoil;
        S.clothSway = 5 * recoil;
        attachShouldersAndHips();

        if (inAir) {
          S.bodyRot = 0.26;
          S.bodyPivotX = 0; S.bodyPivotY = -82;
          S.llKneeDir = 1;
          S.llE.x = -26; S.llE.y = -44; S.llFootAngle = 0.60;
          S.rlE.x = 22;  S.rlE.y = -46; S.rlFootAngle = 0.50;
        } else {
          S.bodyRot = 0.16 * recoil;
          S.bodyPivotX = 0; S.bodyPivotY = -52;
          S.llE.x = -28; S.llE.y = -11;
          S.rlE.x = 30;  S.rlE.y = -11;
        }
        S.raE.x = S.head.x + 10; S.raE.y = S.head.y + 4; S.raFistAngle = -1.3;
        S.laE.x = S.head.x + 2;  S.laE.y = S.head.y + 8; S.laFistAngle = -1.1;
        break;
      }

      default: {
        // 1) TRANCO VIOLENTO NO ROSTO: cabeça jogada pra trás gritando, braços bem abertos em choque!
        S.face = 'hurtScream';
        S.pelvis.x = 8 * recoil;
        S.pelvis.y = -98;
        S.waist.x = -12 * recoil;
        S.waist.y = S.pelvis.y - 16;
        S.chestL.x = S.waist.x - 16;
        S.chestL.y = S.waist.y - 17;
        S.chestR.x = S.waist.x + 0;
        S.chestR.y = S.waist.y - 20;
        S.headTilt = -0.60 * recoil;
        attachShouldersAndHips();

        if (inAir) {
          S.bodyRot = -0.74;
          S.bodyPivotX = 0; S.bodyPivotY = -94;
          S.llE.x = -26; S.llE.y = -44; S.llFootAngle = 0.52;
          S.rlE.x = 24;  S.rlE.y = -62; S.rlFootAngle = -0.44;
        } else {
          S.bodyRot = -0.32 * recoil;
          S.bodyPivotX = -8; S.bodyPivotY = -20;
          S.llE.x = -26; S.llE.y = -11;
          S.rlE.x = 26;  S.rlE.y = -28; S.rlFootAngle = -0.42;
        }
        S.raE.x = S.chestR.x + 34; S.raE.y = S.chestR.y - 26; S.raFistAngle = -0.7;
        S.laE.x = S.chestL.x - 36; S.laE.y = S.chestL.y - 16; S.laFistAngle = -2.4;
        break;
      }
    }

    solveLimbsFromTargets();
    return S;
  }

  // =========================================================
  // 8. KNOCKDOWN — DEITADO RENTE À CALÇADA (ZERO FLUTUAÇÃO!)
  // =========================================================
  if (fighter.state === 'KNOCKDOWN') {
    S.face = 'hurt';
    S.bodyRot = -Math.PI * 0.49;
    S.bodyPivotX = 0;
    S.bodyPivotY = -16;
    S.pelvis.x = 0;    S.pelvis.y = -18;
    S.waist.x = -2;    S.waist.y = -34;
    S.chestL.x = -10;  S.chestL.y = -51;
    S.chestR.x = 6;    S.chestR.y = -51;
    S.headTilt = -0.18;
    attachShouldersAndHips();

    S.llE.x = -10; S.llE.y = 60; S.llFootAngle = 0.35;
    S.rlE.x = 12;  S.rlE.y = 56; S.rlFootAngle = 0.25;
    S.raE.x = 28;  S.raE.y = -44; S.raFistAngle = 0.2;
    S.laE.x = -26; S.laE.y = -38; S.laFistAngle = 2.4;
    solveLimbsFromTargets();
    return S;
  }

  // =========================================================
  // 8B. VICTORY — POSE DE VITÓRIA (GOSTOSO: "L" | LULY: HANG LOOSE | JANERAL: CONTINÊNCIA!)
  // =========================================================
  if (fighter.state === 'VICTORY') {
    const hype = Math.sin(tick * 0.22);
    const pid = fighter.profile ? fighter.profile.id : 'GOSTOSO_DA_PAULISTA';
    const isLuly = pid === 'LULY';
    const isJaneral = pid === 'JANERAL';
    const isFatima = pid === 'FATIMA';
    const isMallipe = pid === 'MALLIPE';
    S.face = (isLuly || isJaneral || isFatima || isMallipe) ? 'smile' : 'focus';
    S.showSignL = !isLuly && !isJaneral && !isFatima && !isMallipe;
    S.showHangLoose = isLuly;
    S.showHoldFlag = !isLuly && !isJaneral && !isFatima && !isMallipe;
    S.clothSway = Math.sin(tick * 0.20) * 4.5;

    S.pelvis.x = 0; S.pelvis.y = -100 + hype * 1.6;
    S.waist.x = 0;  S.waist.y = S.pelvis.y - 16;
    S.chestL.x = -9; S.chestL.y = S.waist.y - 18.5;
    S.chestR.x = 9;  S.chestR.y = S.waist.y - 18.5;
    S.headTilt = isMallipe ? 0.14 : -0.04;
    attachShouldersAndHips();

    S.llE.x = -20; S.llE.y = -11;
    S.rlE.x = 22;  S.rlE.y = -11;

    if (isJaneral) {
      // Janeral: sentido firme batendo CONTINÊNCIA na testa!
      S.laElbowDir = -1;
      S.laE.x = S.head.x + 8;
      S.laE.y = S.head.y - 10;
      S.laFistAngle = -0.25;
      S.laFistScale = 1.48;

      S.raElbowDir = 1;
      S.raE.x = S.chestR.x + 10;
      S.raE.y = S.pelvis.y + 8;
      S.raFistAngle = 1.4;
    } else if (isLuly) {
      // Luly: mão esquerda erguida aberta fazendo o HANG LOOSE (🤙) com sorriso largo!
      S.laElbowDir = -1;
      S.laE.x = S.chestL.x + 28 + hype * 3.0;
      S.laE.y = S.chestL.y - 34 - Math.abs(hype) * 3.0;
      S.laFistAngle = -0.18 + Math.sin(tick * 0.28) * 0.16;
      S.laFistScale = 1.9;

      // Braço direito na cintura / relaxado confiante
      S.raElbowDir = 1;
      S.raE.x = S.chestR.x + 14;
      S.raE.y = S.waist.y + 10;
      S.raFistAngle = 0.5;
    } else if (isFatima) {
      // Fatima (Novaiorquina): postura elegante de passarela, mão na cintura e outra confiante!
      S.laElbowDir = -1;
      S.laE.x = S.waist.x - 16;
      S.laE.y = S.pelvis.y - 2;
      S.laFistAngle = 0.4;
      S.laFistScale = 1.25;

      S.raElbowDir = 1;
      S.raE.x = S.chestR.x + 26;
      S.raE.y = S.chestR.y - 24 + hype * 2.5;
      S.raFistAngle = -0.7;
      S.raFistScale = 1.25;
    } else if (isMallipe) {
      // Mallipe: inclinados pra frente com as testas coladas e mãos dadas!
      S.laElbowDir = 1;
      S.laE.x = S.chestR.x + 16;
      S.laE.y = S.waist.y - 6;
      S.laFistAngle = -0.2;
      S.laFistScale = 1.32;

      S.raElbowDir = 1;
      S.raE.x = S.chestR.x + 18;
      S.raE.y = S.waist.y + 6;
      S.raFistAngle = 0.1;
      S.raFistScale = 1.30;
    } else {
      // Braço esquerdo erguido com a mãozona fazendo o "L" triunfante
      S.laElbowDir = -1;
      S.laE.x = S.chestL.x - 36 + hype * 2.0;
      S.laE.y = S.chestL.y - 36 - Math.abs(hype) * 3.5;
      S.laFistAngle = -0.06;
      S.laFistScale = 2.4;

      // Braço direito erguido com a bandeira tremulando ao vento
      S.raElbowDir = 1;
      S.raE.x = S.chestR.x + 28 + Math.cos(tick * 0.18) * 3.5;
      S.raE.y = S.chestR.y - 28;
      S.raFistAngle = -1.1;
    }

    solveLimbsFromTargets();
    return S;
  }

  // =========================================================
  // 9. ATTACK — CORPO FIRME + ELASTICIDADE CONTROLADA SÓ NAS MÃOS E PÉS! (ZERO DHALSIM!)
  // =========================================================
  if (fighter.state === 'ATTACK' && fighter.currentMove) {
    const m = fighter.currentMove;
    const isStartup = fighter.moveFrame < m.startup;
    const isActive = fighter.moveFrame >= m.startup && fighter.moveFrame < m.startup + m.active;
    const k = computeThreeStateFactor(fighter.moveFrame, m);
    const posK = Math.max(0, k);
    const comboJuice = comboHits >= 2 ? 1.12 : 1.0;
    const inAir = !fighter.grounded;
    // Inclinação natural de voo: vy < 0 (subindo -> ergue o peito), vy > 0 (caindo -> inclina pra frente/baixo)
    const airVyNorm = clamp(fighter.vy / 12, -1, 1);
    const airTilt = inAir ? clamp(fighter.vy * 0.022, -0.24, 0.28) : 0;
    S.face = (m.damage >= 75 || m.isLauncher) ? 'effort' : 'focus';

    switch (m.pose) {
      case 'punchLight': {
        S.pelvis.x = -2 + k * 5;
        if (inAir) S.pelvis.y = -94;
        S.waist.x = 2 + k * 8;
        if (inAir) S.waist.y = S.pelvis.y - 16;
        S.chestL.x = S.waist.x - 8 + k * 3;
        if (inAir) S.chestL.y = S.waist.y - 18;
        S.chestR.x = S.waist.x + 10 + k * 6;
        if (inAir) S.chestR.y = S.waist.y - 19;
        S.headTilt = k * 0.08 + (inAir ? 0.04 : 0);
        attachShouldersAndHips();

        if (inAir) {
          // Tronco firme na vertical no combo aéreo com as perninhas recolhidas!
          S.bodyRot = clamp(airTilt * 0.22, -0.06, 0.08);
          S.bodyPivotX = 0;
          S.bodyPivotY = -94;
          S.clothSway = -5;
          S.llKneeDir = -1;
          S.rlKneeDir = -1;
          S.llE.x = -26; S.llE.y = -54; S.llFootAngle = 0.58;
          S.rlE.x = 18;  S.rlE.y = -62; S.rlFootAngle = 0.48;
        } else {
          S.llE.x = -26; S.llE.y = -11;
          S.rlE.x = 32 + posK * 5; S.rlE.y = -11;
        }

        // Comprimento normal do braço — só o punho cresce elástico!
        S.raFore.r = 5.8 + posK * 2.2 * comboJuice;
        S.raE.r = 4.5 + posK * 2.4 * comboJuice;
        S.raE.x = S.raS.x + 26 + k * 28;
        S.raE.y = S.raS.y - 2;
        S.raFistAngle = 0;
        S.raFistScale = 1.40 + posK * 0.56 * comboJuice;

        S.laE.x = S.chestL.x - 10 - posK * 8;
        S.laE.y = S.chestL.y + 18;
        break;
      }

      case 'punchMedium': {
        S.pelvis.x = 2 + k * 7;
        if (inAir) S.pelvis.y = -94;
        S.waist.x = 5 + k * 11;
        if (inAir) S.waist.y = S.pelvis.y - 16;
        S.chestL.x = S.waist.x - 2 + k * 10;
        if (inAir) S.chestL.y = S.waist.y - 18;
        S.chestR.x = S.waist.x + 11 + k * 5;
        if (inAir) S.chestR.y = S.waist.y - 19;
        S.headTilt = k * 0.10 + (inAir ? 0.05 : 0);
        attachShouldersAndHips();

        if (inAir) {
          // Tronco vertical no combo aéreo + perninhas recolhidas!
          S.bodyRot = clamp(airTilt * 0.22, -0.06, 0.09);
          S.bodyPivotX = 0;
          S.bodyPivotY = -94;
          S.clothSway = -6;
          S.llKneeDir = -1;
          S.rlKneeDir = -1;
          S.llE.x = -30; S.llE.y = -56; S.llFootAngle = 0.60;
          S.rlE.x = 14;  S.rlE.y = -64; S.rlFootAngle = 0.50;
        } else {
          S.llE.x = -28; S.llE.y = -11;
          S.rlE.x = 36 + posK * 6; S.rlE.y = -11;
        }

        S.laFore.r = 6.2 + posK * 3.0 * comboJuice;
        S.laE.r = 4.8 + posK * 3.2 * comboJuice;
        S.laE.x = S.laS.x + 22 + k * 36;
        S.laE.y = S.laS.y - 4;
        S.laFistAngle = -0.05;
        S.laFistScale = 1.48 + posK * 0.78 * comboJuice;

        S.raE.x = S.chestR.x + 6 - posK * 14;
        S.raE.y = S.chestR.y + 14;
        break;
      }

      case 'punchHeavy': {
        S.pelvis.x = k * 10;
        S.pelvis.y = (inAir ? -94 : -102) + (isStartup ? 8 : 2);
        S.waist.x = S.pelvis.x + k * 13;
        S.waist.y = S.pelvis.y - 16;
        S.chestL.x = S.waist.x - 2 + k * 12;
        S.chestL.y = S.waist.y - 18;
        S.chestR.x = S.waist.x + 12 + k * 6;
        S.chestR.y = S.waist.y - 19;
        S.headTilt = k * 0.12 + (inAir ? 0.08 : 0);
        attachShouldersAndHips();

        if (inAir) {
          // AIR_HP (Meteoro Aéreo!): tronco na vertical/leve inclinação + perninhas recolhidas + martelada pra baixo!
          S.bodyRot = clamp(airTilt * 0.25 + 0.08 * posK, -0.06, 0.16);
          S.bodyPivotX = 0;
          S.bodyPivotY = -94;
          S.clothSway = -7;
          S.llKneeDir = -1;
          S.rlKneeDir = -1;
          S.llE.x = -32; S.llE.y = -58; S.llFootAngle = 0.64;
          S.rlE.x = 10;  S.rlE.y = -62; S.rlFootAngle = 0.54;
        } else {
          S.llE.x = -34; S.llE.y = -11; S.llFootAngle = 0.16;
          S.rlE.x = 38 + posK * 8; S.rlE.y = -11;
        }

        S.laFore.r = 6.4 + posK * 4.0 * comboJuice;
        S.laE.r = 5.0 + posK * 4.2 * comboJuice;
        S.laE.x = S.laS.x + 20 + k * 42;
        S.laE.y = S.laS.y - 2 + (inAir ? posK * 16 : 0);
        S.laFistAngle = inAir ? posK * 0.30 : 0;
        S.laFistScale = 1.54 + posK * 1.02 * comboJuice;

        S.raE.x = S.chestR.x - 14 - posK * 14;
        S.raE.y = S.chestR.y + (inAir ? 8 : 16);
        break;
      }

      case 'kickLight': {
        S.pelvis.x = -4 + k * 5;
        S.waist.x = S.pelvis.x - k * 7;
        S.chestL.x = S.waist.x - 9 - k * 4;
        S.chestR.x = S.waist.x + 7 - k * 4;
        S.headTilt = -k * 0.08;
        attachShouldersAndHips();

        S.llE.x = -22; S.llE.y = -11;
        S.rlCalf.r = 6.8 + posK * 2.4 * comboJuice;
        S.rlE.r = 4.4 + posK * 2.2 * comboJuice;
        S.rlE.x = 24 + k * 52;
        S.rlE.y = -24 - posK * 36;
        S.rlFootAngle = -posK * 0.55;
        S.rlFootScale = 1.52 + posK * 0.54 * comboJuice;

        S.raE.x = S.chestR.x + 22; S.raE.y = S.chestR.y + 8;
        S.laE.x = S.chestL.x - 16; S.laE.y = S.chestL.y + 18;
        break;
      }

      case 'kickMedium': {
        S.pelvis.x = -2 + k * 8;
        S.pelvis.y = -100 - posK * 3;
        S.waist.x = S.pelvis.x - k * 12;
        S.waist.y = S.pelvis.y - 16;
        S.chestL.x = S.waist.x - 10 - k * 7;
        S.chestL.y = S.waist.y - 18;
        S.chestR.x = S.waist.x + 6 - k * 7;
        S.chestR.y = S.waist.y - 19;
        S.headTilt = -k * 0.14;
        attachShouldersAndHips();

        S.llE.x = -24; S.llE.y = -11;
        S.rlCalf.r = 7.0 + posK * 3.4 * comboJuice;
        S.rlE.r = 4.5 + posK * 3.0 * comboJuice;
        S.rlE.x = 22 + k * 60;
        S.rlE.y = -32 - posK * 68;
        S.rlFootAngle = -posK * 0.82;
        S.rlFootScale = 1.56 + posK * 0.78 * comboJuice;

        S.raE.x = S.chestR.x + 18; S.raE.y = S.chestR.y + 14;
        S.laE.x = S.chestL.x - 22; S.laE.y = S.chestL.y + 10;
        break;
      }

      case 'kickHeavy': {
        S.pelvis.x = 4 + k * 9;
        S.pelvis.y = -98 - posK * 10 + (isStartup ? 12 : 0);
        S.waist.x = S.pelvis.x - k * 14;
        S.waist.y = S.pelvis.y - 16;
        S.chestL.x = S.waist.x - 11 - k * 8;
        S.chestL.y = S.waist.y - 18;
        S.chestR.x = S.waist.x + 5 - k * 8;
        S.chestR.y = S.waist.y - 19;
        S.headTilt = -k * 0.18;
        attachShouldersAndHips();

        if (inAir) {
          // AIR_MK (Sky Combo!): perna de apoio dobrada aberta na base suspensa + chute chicoteado!
          S.bodyRot = clamp(airTilt * 0.75 - posK * 0.14, -0.28, 0.22);
          S.bodyPivotX = 0;
          S.bodyPivotY = -92;
          S.clothSway = -5 - airVyNorm * 4;
          S.llKneeDir = 1;
          S.llE.x = -30; S.llE.y = -44; S.llFootAngle = 0.64;
          S.rlCalf.r = 7.2 + posK * 3.8 * comboJuice;
          S.rlE.r = 4.8 + posK * 3.4 * comboJuice;
          S.rlE.x = 24 + k * 56;
          S.rlE.y = -56 - posK * 46 + airVyNorm * 8;
          S.rlFootAngle = -posK * 0.72;
          S.rlFootScale = 1.58 + posK * 0.84 * comboJuice;
        } else {
          S.llE.x = -20; S.llE.y = -11;
          S.rlCalf.r = 7.2 + posK * 4.2 * comboJuice;
          S.rlE.r = 4.8 + posK * 3.8 * comboJuice;
          S.rlE.x = 22 + k * 58;
          S.rlE.y = -34 - posK * 104;
          S.rlFootAngle = -posK * 1.05;
          S.rlFootScale = 1.60 + posK * 0.96 * comboJuice;
        }

        S.raE.x = S.chestR.x + 14; S.raE.y = S.chestR.y + (inAir ? 4 : 20);
        S.laE.x = S.chestL.x - 24; S.laE.y = S.chestL.y + (inAir ? 2 : 16);
        break;
      }

      case 'crouchPunch': {
        S.pelvis.x = -7 + k * 4; S.pelvis.y = -66;
        S.waist.x = 5 + k * 8;   S.waist.y = -81;
        S.chestL.x = S.waist.x - 5 + k * 3; S.chestL.y = -97;
        S.chestR.x = S.waist.x + 11 + k * 6; S.chestR.y = -98;
        S.headTilt = 0.20;
        attachShouldersAndHips();

        S.llE.x = -32; S.llE.y = -11;
        S.rlE.x = 36;  S.rlE.y = -11;

        S.raFore.r = 5.8 + posK * 2.4 * comboJuice;
        S.raE.r = 4.4 + posK * 2.4 * comboJuice;
        S.raE.x = S.raS.x + 24 + k * 30;
        S.raE.y = S.raS.y + 4;
        S.raFistAngle = 0;
        S.raFistScale = 1.44 + posK * 0.60 * comboJuice;

        S.laE.x = S.chestL.x - 8; S.laE.y = S.chestL.y + 18;
        break;
      }

      case 'crouchKick':
      case 'sweep': {
        const isSweep = m.pose === 'sweep';
        S.pelvis.x = -4 + k * 8;
        S.pelvis.y = isSweep ? -52 : -60;
        S.waist.x = S.pelvis.x - 8 - k * 10;
        S.waist.y = S.pelvis.y - 15;
        S.chestL.x = S.waist.x - 9 - k * 6;
        S.chestL.y = S.waist.y - 17;
        S.chestR.x = S.waist.x + 6 - k * 6;
        S.chestR.y = S.waist.y - 18;
        S.headTilt = -0.12;
        attachShouldersAndHips();

        S.llE.x = -34; S.llE.y = -11;
        S.rlCalf.r = 6.8 + posK * (isSweep ? 3.8 : 2.4) * comboJuice;
        S.rlE.r = 4.6 + posK * (isSweep ? 3.6 : 2.2) * comboJuice;
        S.rlE.x = 24 + k * (isSweep ? 62 : 52);
        S.rlE.y = -14;
        S.rlFootAngle = -posK * 0.34;
        S.rlFootScale = 1.54 + posK * (isSweep ? 0.92 : 0.54) * comboJuice;

        S.laE.x = S.chestL.x - 20;
        S.laE.y = isSweep ? -14 : S.chestL.y + 22;
        S.raE.x = S.chestR.x + 20;
        S.raE.y = S.chestR.y + 14;
        break;
      }

      case 'uppercut': {
        if (isStartup) {
          S.pelvis.x = -2; S.pelvis.y = -68;
          S.waist.x = 8;   S.waist.y = -83;
          S.chestL.x = 2;  S.chestL.y = -99;
          S.chestR.x = 18; S.chestR.y = -100;
          S.headTilt = 0.20;
          attachShouldersAndHips();

          S.llE.x = -30; S.llE.y = -11;
          S.rlE.x = 34;  S.rlE.y = -11;
          S.laE.x = S.chestL.x + 12; S.laE.y = S.chestL.y + 32; S.laFistAngle = 0.6;
          S.raE.x = S.chestR.x + 22; S.raE.y = S.chestR.y + 14;
        } else {
          S.pelvis.x = 8 * posK;
          S.pelvis.y = -108 - posK * 16;
          S.waist.x = S.pelvis.x + 7 * posK;
          S.waist.y = S.pelvis.y - 16;
          S.chestL.x = S.waist.x - 2 + 5 * posK;
          S.chestL.y = S.waist.y - 18;
          S.chestR.x = S.waist.x + 12 + 5 * posK;
          S.chestR.y = S.waist.y - 19;
          S.headTilt = -0.12 * posK;
          attachShouldersAndHips();

          S.llE.x = -20; S.llE.y = -11 - posK * 12; S.llFootAngle = 0.24;
          S.rlE.x = 28;  S.rlE.y = -14 - posK * 18; S.rlFootAngle = 0.20;

          S.laFore.r = 6.5 + posK * 4.0 * comboJuice;
          S.laE.r = 5.0 + posK * 4.2 * comboJuice;
          S.laE.x = S.laS.x + 22 + posK * 16;
          S.laE.y = S.laS.y - 34 - posK * 24;
          S.laFistAngle = -Math.PI * 0.42;
          S.laFistScale = 1.54 + posK * 0.98 * comboJuice;

          S.raE.x = S.chestR.x - 14; S.raE.y = S.chestR.y + 22;
        }
        break;
      }

      case 'airKick': {
        const isHeavyAir = m.damage >= 75;
        S.bodyRot = clamp(airTilt * 0.75 + (isHeavyAir ? 0.14 : 0.04) * posK, -0.20, 0.30);
        S.bodyPivotX = 0;
        S.bodyPivotY = -92;
        S.clothSway = -6 - airVyNorm * 4;
        S.pelvis.x = -2; S.pelvis.y = -92;
        S.waist.x = -6 - k * 8; S.waist.y = S.pelvis.y - 16;
        S.chestL.x = S.waist.x - 9; S.chestL.y = S.waist.y - 18;
        S.chestR.x = S.waist.x + 7; S.chestR.y = S.waist.y - 19;
        S.headTilt = -0.04 + airVyNorm * 0.08;
        attachShouldersAndHips();

        // Perna de apoio dobrada aberta estilo base aérea Fei Long + chute estendido à frente!
        S.llKneeDir = 1;
        S.llE.x = -30; S.llE.y = -44; S.llFootAngle = 0.64;
        S.rlCalf.r = 6.8 + posK * (isHeavyAir ? 4.0 : 2.6) * comboJuice;
        S.rlE.r = 4.6 + posK * (isHeavyAir ? 3.6 : 2.2) * comboJuice;
        S.rlE.x = 22 + k * (isHeavyAir ? 60 : 48);
        S.rlE.y = -48 + posK * (isHeavyAir ? 22 : 14) + airVyNorm * 8;
        S.rlFootAngle = -posK * 0.36;
        S.rlFootScale = 1.54 + posK * (isHeavyAir ? 0.92 : 0.56) * comboJuice;

        S.raE.x = S.chestR.x + 22; S.raE.y = S.chestR.y - 8;
        S.laE.x = S.chestL.x - 20; S.laE.y = S.chestL.y - 4;
        break;
      }

      case 'hadouken': {
        S.face = 'effort';
        if (inAir) {
          // AIR_SP (Estrela no ar!): tronco firme na vertical com as perninhas recolhidas (mesma base dos combos no ar!)
          S.bodyRot = clamp(airTilt * 0.20, -0.06, 0.10);
          S.bodyPivotX = 0;
          S.bodyPivotY = -94;
          S.clothSway = -6;
          if (isStartup) {
            S.pelvis.x = -6; S.pelvis.y = -94;
            S.waist.x = -12; S.waist.y = S.pelvis.y - 16;
            S.chestL.x = S.waist.x - 9; S.chestL.y = S.waist.y - 18;
            S.chestR.x = S.waist.x + 7; S.chestR.y = S.waist.y - 19;
            S.headTilt = 0.08;
            attachShouldersAndHips();

            S.llKneeDir = -1;
            S.rlKneeDir = -1;
            S.llE.x = -26; S.llE.y = -54; S.llFootAngle = 0.58;
            S.rlE.x = 18;  S.rlE.y = -62; S.rlFootAngle = 0.48;

            S.raE.x = S.waist.x - 10; S.raE.y = S.waist.y + 4; S.raFistAngle = -0.2;
            S.laE.x = S.waist.x - 18; S.laE.y = S.waist.y + 10; S.laFistAngle = -0.2;
          } else {
            S.pelvis.x = 4 + posK * 6; S.pelvis.y = -94;
            S.waist.x = S.pelvis.x + 8 * posK; S.waist.y = S.pelvis.y - 16;
            S.chestL.x = S.waist.x - 4 + 6 * posK; S.chestL.y = S.waist.y - 18;
            S.chestR.x = S.waist.x + 11 + 6 * posK; S.chestR.y = S.waist.y - 19;
            S.headTilt = 0.12 * posK;
            attachShouldersAndHips();

            S.llKneeDir = -1;
            S.rlKneeDir = -1;
            S.llE.x = -28; S.llE.y = -54; S.llFootAngle = 0.60;
            S.rlE.x = 16;  S.rlE.y = -62; S.rlFootAngle = 0.50;

            S.raE.x = S.chestR.x + 26 + posK * 22; S.raE.y = S.chestR.y + 10 + posK * 6; S.raFistAngle = -Math.PI * 0.34;
            S.laE.x = S.chestR.x + 20 + posK * 24; S.laE.y = S.chestR.y + 18 + posK * 6; S.laFistAngle = -Math.PI * 0.34;
            S.raFistScale = 1.48 + posK * 0.46;
            S.laFistScale = 1.54 + posK * 0.50;
          }
          break;
        }
        if (isStartup) {
          S.pelvis.x = -8; S.pelvis.y = -96;
          S.waist.x = -14; S.waist.y = S.pelvis.y - 16;
          S.chestL.x = S.waist.x - 9; S.chestL.y = S.waist.y - 18;
          S.chestR.x = S.waist.x + 7; S.chestR.y = S.waist.y - 19;
          S.headTilt = 0.08;
          attachShouldersAndHips();

          S.llE.x = -30; S.llE.y = -11;
          S.rlE.x = 32;  S.rlE.y = -11;

          S.raE.x = S.waist.x - 10; S.raE.y = S.waist.y + 4; S.raFistAngle = -0.2;
          S.laE.x = S.waist.x - 18; S.laE.y = S.waist.y + 10; S.laFistAngle = -0.2;
        } else {
          S.pelvis.x = 4 + posK * 8; S.pelvis.y = -94;
          S.waist.x = S.pelvis.x + 10 * posK; S.waist.y = S.pelvis.y - 16;
          S.chestL.x = S.waist.x - 4 + 7 * posK; S.chestL.y = S.waist.y - 18;
          S.chestR.x = S.waist.x + 11 + 7 * posK; S.chestR.y = S.waist.y - 19;
          S.headTilt = 0.12 * posK;
          attachShouldersAndHips();

          S.llE.x = -34; S.llE.y = -11; S.llFootAngle = 0.14;
          S.rlE.x = 38;  S.rlE.y = -11;

          S.raE.x = S.chestR.x + 26 + posK * 24; S.raE.y = S.chestR.y + 4; S.raFistAngle = -Math.PI * 0.42;
          S.laE.x = S.chestR.x + 20 + posK * 26; S.laE.y = S.chestR.y + 12; S.laFistAngle = -Math.PI * 0.42;
          S.raFistScale = 1.48 + posK * 0.46;
          S.laFistScale = 1.54 + posK * 0.50;
        }
        break;
      }

      case 'bombBlast': {
        // ↓ + SP: GRANADA / BOMBA (corpo 100% íntegro!)
        S.face = 'effort';
        if (isStartup) {
          S.showGrenade = true;
          S.pelvis.x = -6; S.pelvis.y = -66;
          S.waist.x = 5;   S.waist.y = -81;
          S.chestL.x = 1;  S.chestL.y = -97;
          S.chestR.x = 17; S.chestR.y = -98;
          S.headTilt = 0.24;
          attachShouldersAndHips();
          S.llE.x = -32; S.llE.y = -11;
          S.rlE.x = 34;  S.rlE.y = -11;
          S.raE.x = 12; S.raE.y = -26; S.raFistAngle = 1.2;
          S.laE.x = S.chestL.x - 10; S.laE.y = S.chestL.y + 18;
        } else {
          S.pelvis.x = -4; S.pelvis.y = -70;
          S.waist.x = -2;  S.waist.y = -85;
          S.chestL.x = -10; S.chestL.y = -101;
          S.chestR.x = 8;   S.chestR.y = -101;
          S.headTilt = 0.12;
          attachShouldersAndHips();
          S.llE.x = -32; S.llE.y = -11;
          S.rlE.x = 34;  S.rlE.y = -11;
          S.raE.x = S.head.x + 12; S.raE.y = S.head.y + 4; S.raFistAngle = -1.2;
          S.laE.x = S.head.x + 6;  S.laE.y = S.head.y + 10; S.laFistAngle = -1.0;
        }
        break;
      }

      case 'shoryuken': {
        // → + SP: SHORYUKEN! — CORPO FIRME (zero afinamento!), só o punho cresce pro céu!
        S.face = 'effort';
        if (isStartup) {
          S.pelvis.x = -4; S.pelvis.y = -66;
          S.waist.x = 8;   S.waist.y = -81;
          S.chestL.x = 2;  S.chestL.y = -97;
          S.chestR.x = 18; S.chestR.y = -98;
          S.headTilt = 0.20;
          attachShouldersAndHips();
          S.llE.x = -32; S.llE.y = -11;
          S.rlE.x = 34;  S.rlE.y = -11;
          S.laE.x = S.chestL.x + 16; S.laE.y = S.chestL.y + 30; S.laFistAngle = 0.7;
          S.raE.x = S.chestR.x + 24; S.raE.y = S.chestR.y + 12;
        } else {
          S.shoryuAura = isActive;
          const lift = isActive ? 1.0 : 0.55;
          S.pelvis.x = 2;  S.pelvis.y = -104;
          S.waist.x = 6;   S.waist.y = -120;
          S.chestL.x = 0;  S.chestL.y = -138;
          S.chestR.x = 16; S.chestR.y = -140;
          S.headTilt = -0.14;
          attachShouldersAndHips();

          // Perna traseira esticada + joelho da frente elevado (pose clássica!)
          S.llE.x = -12; S.llE.y = -14; S.llFootAngle = 0.42;
          S.rlE.x = 26;  S.rlE.y = -60; S.rlFootAngle = 0.46;

          // Comprimento natural do braço (SEM esticar Dhalsim!), só o punho cresce elástico!
          S.laFore.r = 6.5 + lift * 3.8;
          S.laE.r = 5.0 + lift * 4.0;
          S.laE.x = S.laS.x + 18;
          S.laE.y = S.laS.y - 52;
          S.laFistAngle = -Math.PI * 0.48;
          S.laFistScale = 1.56 + lift * 0.92;

          S.raE.x = S.chestR.x - 14; S.raE.y = S.chestR.y + 24;
        }
        break;
      }

      case 'tatsumaki': {
        // ← + SP: TATSUMAKI SENPU-KYAKU! — corpo normal girando + chutão controlado!
        S.face = 'effort';
        if (isActive) {
          S.tatsuVortex = true;
          const rel = fighter.moveFrame - m.startup;
          S.spinFlip = Math.floor(rel / 4) % 2 === 0 ? 1 : -1;
        }
        S.pelvis.x = 0; S.pelvis.y = -102;
        S.waist.x = -3; S.waist.y = -118;
        S.chestL.x = -10; S.chestL.y = -136;
        S.chestR.x = 8;   S.chestR.y = -136;
        S.headTilt = 0.05;
        attachShouldersAndHips();

        S.llE.x = -18; S.llE.y = -48; S.llFootAngle = 0.42;
        const kickExt = isActive ? 1.0 : 0.45;
        S.rlCalf.r = 6.8 + kickExt * 3.2;
        S.rlE.r = 4.6 + kickExt * 3.0;
        S.rlE.x = 24 + kickExt * 58;
        S.rlE.y = -98;
        S.rlFootAngle = -Math.PI * 0.45 * kickExt;
        S.rlFootScale = 1.56 + kickExt * 0.78;

        S.raE.x = S.chestR.x + 14; S.raE.y = S.chestR.y + 18; S.raFistAngle = -0.8;
        S.laE.x = S.chestL.x - 6;  S.laE.y = S.chestL.y + 16; S.laFistAngle = -0.6;
        break;
      }

      case 'fazOL': {
        // === ESPECIAL FAZ O L (NO TOPO DO PONTO DE ÔNIBUS DA PAULISTA!) ===
        // Mão fazendo o "L" DOBRADA DE TAMANHO (elasticidade nítida!) + Bandeira da Palestina na outra mão!
        const hype = Math.sin(tick * 0.34);
        S.face = 'effort';
        S.showSignL = true;
        S.showHoldFlag = true;
        S.clothSway = Math.sin(tick * 0.28) * 5.0;

        S.pelvis.x = 0; S.pelvis.y = -100 + hype * 2.2;
        S.waist.x = 0;  S.waist.y = S.pelvis.y - 16;
        S.chestL.x = -9; S.chestL.y = S.waist.y - 18.5;
        S.chestR.x = 9;  S.chestR.y = S.waist.y - 18.5;
        S.headTilt = -0.05;
        attachShouldersAndHips();

        S.llE.x = -22; S.llE.y = -11;
        S.rlE.x = 24;  S.rlE.y = -11;

        // Braço esquerdo (próximo): bem aberto e erguido exibindo a MÃOZONA DO "L" dobrada de tamanho!
        S.laElbowDir = -1;
        S.laE.x = S.chestL.x - 42 + hype * 2.5;
        S.laE.y = S.chestL.y - 38 - Math.abs(hype) * 4;
        S.laFistAngle = -0.04;
        S.laFistScale = 2.65;

        // Braço direito (avançado): erguido tremulando a Bandeira da Palestina!
        S.raElbowDir = 1;
        S.raE.x = S.chestR.x + 28 + Math.cos(tick * 0.25) * 4;
        S.raE.y = S.chestR.y - 40 + hype * 4;
        S.raFistAngle = -1.25;
        S.raFistScale = 1.48;
        break;
      }

      case 'opticBlast': {
        // === MEGA OPTIC BLAST (GUARDADO PARA FUTURO PERSONAGEM!) ===
        if (isStartup) {
          const p = fighter.moveFrame / Math.max(1, m.startup);
          S.face = 'effort';
          S.opticGlow = 0.35 + p * 0.65;
          S.pelvis.x = -6; S.pelvis.y = -88 - p * 4;
          S.waist.x = -4;  S.waist.y = S.pelvis.y - 15;
          S.chestL.x = S.waist.x - 9; S.chestL.y = S.waist.y - 17;
          S.chestR.x = S.waist.x + 9; S.chestR.y = S.waist.y - 18;
          S.headTilt = 0.10;
          attachShouldersAndHips();

          S.llE.x = -36; S.llE.y = -11;
          S.rlE.x = 38;  S.rlE.y = -11;
          S.laE.x = S.head.x - 3; S.laE.y = S.head.y + 1; S.laFistAngle = -1.2;
          S.raE.x = S.chestR.x + 24; S.raE.y = S.chestR.y + 20;
        } else if (isActive) {
          const recoil = Math.sin(tick * 1.4) * 3.0;
          S.face = 'effort';
          S.opticGlow = 1.0;
          S.pelvis.x = -10 + recoil; S.pelvis.y = -78;
          S.waist.x = -6 + recoil;   S.waist.y = S.pelvis.y - 14;
          S.chestL.x = S.waist.x - 8; S.chestL.y = S.waist.y - 16;
          S.chestR.x = S.waist.x + 10; S.chestR.y = S.waist.y - 17;
          S.headTilt = 0.16;
          attachShouldersAndHips();

          S.llE.x = -44; S.llE.y = -11; S.llFootAngle = 0.14;
          S.rlE.x = 44;  S.rlE.y = -11;
          S.laE.x = S.head.x - 4; S.laE.y = S.head.y + 2; S.laFistAngle = -1.35;
          S.raE.x = S.chestR.x - 16; S.raE.y = S.chestR.y + 26; S.raFistAngle = 0.6;
        } else {
          const r = clamp((fighter.moveFrame - m.startup - m.active) / Math.max(1, m.recovery), 0, 1);
          S.opticGlow = Math.max(0, 1 - r * 2.2);
          S.face = r < 0.6 ? 'effort' : 'normal';
          S.pelvis.x = lerp(-10, -3, r);
          S.pelvis.y = lerp(-82, -102, r);
          S.waist.x = lerp(-6, -1.5, r);
          S.waist.y = S.pelvis.y - 16;
          S.chestL.x = S.waist.x - 8; S.chestL.y = S.waist.y - 18;
          S.chestR.x = S.waist.x + 9; S.chestR.y = S.waist.y - 19;
          S.headTilt = lerp(0.14, 0, r);
          attachShouldersAndHips();

          S.llE.x = lerp(-40, -24, r); S.llE.y = -11;
          S.rlE.x = lerp(40, 28, r);   S.rlE.y = -12;
          S.laE.x = lerp(S.head.x - 4, S.chestL.x, r);
          S.laE.y = lerp(S.head.y + 2, S.chestL.y + 18, r);
          S.raE.x = lerp(S.chestR.x + 12, S.chestR.x + 35, r);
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

    // Sticker oficial da mão fazendo o "L" com faixa vermelha da estrela (especial FAZ O L!)
    this.handLImg = new Image();
    this.handLImg._ready = false;
    this.handLImg.onload = () => { this.handLImg._ready = true; };
    this.handLImg.src = './assets/fazol-hand-l.webp';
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
      hx - 13.5, hy + 4.5,
      hx + 13.0, hy + 9.0,
      nx + 14.0 + sway * 0.7, ny + 14.5,
      nx + 3.5 + sway, ny + 18.5,
      nx - 11.0 + sway * 0.5, ny + 10.0,
      p
    );
  }

  _fillSkateWheelsSilhouette(c, ankleX, ankleY, angle, scale, pad) {
    const p = pad || 0;
    const s = scale / 1.4;
    c.save();
    c.translate(ankleX, ankleY + 11);
    if (angle) c.rotate(angle);
    fillCircle(c, -6.5 * s, 4.2 * s, 4.4 * s + p);
    fillCircle(c, 12.5 * s, 4.2 * s, 4.4 * s + p);
    c.restore();
  }

  _fillFarLeg(c, skin, pad) {
    fillMocoLeg(c, S.rlS, S.rlM, S.rlCalf, S.rlE, pad, skin.pantsBoost);
    fillAnatomicFoot(c, S.rlE.x + 1, S.rlE.y + 11, S.rlFootAngle, S.rlFootScale, pad, 'side');
    if (skin.hasSkates) {
      this._fillSkateWheelsSilhouette(c, S.rlE.x + 1, S.rlE.y, S.rlFootAngle, S.rlFootScale, pad);
    }
  }

  _fillFarArm(c, pad) {
    fillMocoArm(c, S.raS, S.raM, S.raFore, S.raE, pad);
    fillAnatomicFist(c, S.raE.x + 2, S.raE.y - 1, S.raFistAngle, S.raFistScale, pad);
  }

  _fillBurkaSilhouette(c, pad) {
    const p = pad || 0;
    const sway = S.clothSway * 1.15;
    const hx = S.head.x;
    const hy = S.head.y;
    const footMinX = Math.min(S.llE.x, S.rlE.x) - 18;
    const footMaxX = Math.max(S.llE.x, S.rlE.x) + 18;
    const hemY = Math.max(S.llE.y, S.rlE.y) + 6;
    const topY = hy - 22.5;

    c.beginPath();
    c.moveTo(hx - 18.5 - p, hy - 8);
    c.quadraticCurveTo(hx - 15 - p, topY - p, hx + 1, topY - 2.5 - p);
    c.quadraticCurveTo(hx + 17.5 + p, topY - p, hx + 20.5 + p, hy - 5);
    c.quadraticCurveTo(S.chestR.x + 21 + p, S.chestR.y + 4, S.pelvis.x + 26 + sway * 0.4 + p, S.pelvis.y + 14);
    c.quadraticCurveTo(footMaxX + 8 + sway * 0.65 + p, (S.pelvis.y + hemY) * 0.55, footMaxX + 2 + sway + p, hemY + p);
    c.quadraticCurveTo((footMinX + footMaxX) * 0.5 + sway * 0.8, hemY + 5 + p, footMinX - 4 + sway * 0.8 - p, hemY + p);
    c.quadraticCurveTo(S.pelvis.x - 28 + sway * 0.3 - p, (S.pelvis.y + hemY) * 0.55, S.chestL.x - 20 - p, S.chestL.y + 2);
    c.closePath();
    c.fill();
  }

  _fillFlowingSkirtSilhouette(c, pad, skirtDrop = 0.86) {
    const p = pad || 0;
    const sway = S.clothSway * 0.95;
    const hipL = S.pelvis.x - 20;
    const hipR = S.pelvis.x + 20;
    const hipY = S.pelvis.y - 4;
    const footMinX = Math.min(S.llE.x, S.rlE.x) - 15;
    const footMaxX = Math.max(S.llE.x, S.rlE.x) + 15;
    const hemY = lerp(S.pelvis.y, Math.max(S.llE.y, S.rlE.y) + 4, skirtDrop);

    c.beginPath();
    c.moveTo(hipL - p, hipY);
    c.lineTo(hipR + p, hipY);
    c.quadraticCurveTo(footMaxX + 6 + sway * 0.5 + p, lerp(hipY, hemY, 0.58), footMaxX + sway + p, hemY + p);
    c.quadraticCurveTo((footMinX + footMaxX) * 0.5 + sway * 0.7, hemY + 4 + p, footMinX + sway * 0.7 - p, hemY + p);
    c.quadraticCurveTo(footMinX - 6 + sway * 0.3 - p, lerp(hipY, hemY, 0.58), hipL - p, hipY);
    c.closePath();
    c.fill();
  }

  _fillCoreBody(c, skin, pad) {
    const p = pad || 0;
    const pb = skin.pantsBoost;

    fillMocoLeg(c, S.llS, S.llM, S.llCalf, S.llE, p, pb);
    fillAnatomicFoot(c, S.llE.x, S.llE.y + 11, S.llFootAngle, S.llFootScale, p, 'front34');
    if (skin.hasSkates) {
      this._fillSkateWheelsSilhouette(c, S.llE.x, S.llE.y, S.llFootAngle, S.llFootScale, p);
    }

    fillCircle(c, S.pelvis.x, S.pelvis.y, S.pelvis.r + 1.2 + p);
    fillCircle(c, S.waist.x, S.waist.y, S.waist.r + p);
    fillCircle(c, S.chestL.x, S.chestL.y, S.chestL.r + p);
    fillCircle(c, S.chestR.x, S.chestR.y, S.chestR.r + p);
    fillCircle(c, S.neck.x, S.neck.y, S.neck.r + p);
    fillCircle(c, S.head.x, S.head.y, S.head.r + p);
    fillCircle(c, S.jaw.x, S.jaw.y, S.jaw.r + p);

    const belly = skin.bellyBoost || 0;
    fillBallBridge(c, S.pelvis.x, S.pelvis.y, S.pelvis.r + 1.2 + belly * 0.48 + p, S.waist.x, S.waist.y, S.waist.r + belly * 0.55 + p, 0.08);
    fillBallBridge(c, S.waist.x, S.waist.y, S.waist.r + belly * 0.55 + p, S.chestL.x, S.chestL.y, S.chestL.r + belly * 0.25 + p, 0.08);
    fillBallBridge(c, S.waist.x, S.waist.y, S.waist.r + belly * 0.55 + p, S.chestR.x, S.chestR.y, S.chestR.r + belly * 0.28 + p, 0.08);
    fillBallBridge(c, S.chestL.x, S.chestL.y, S.chestL.r + belly * 0.25 + p, S.chestR.x, S.chestR.y, S.chestR.r + belly * 0.28 + p, 0.0);

    // Leve barriguinha simpática / corpo mais chubby (ex.: Luly!) — 100% dentro do contorno externo único!
    if (belly > 0) {
      fillEllipse(c, S.waist.x + 7.2, S.waist.y + 8.5, 13.8 + belly + p, 16.5 + belly * 0.72 + p, 0.14);
      fillEllipse(c, S.pelvis.x + 4.5, S.pelvis.y + 2.5, 14.2 + belly * 0.65 + p, 13.5 + belly * 0.45 + p, 0.08);
    }

    fillBallBridge(c, S.chestL.x, S.chestL.y, S.chestL.r + p, S.neck.x, S.neck.y, S.neck.r + p, 0.34);
    fillBallBridge(c, S.chestR.x, S.chestR.y, S.chestR.r + p, S.neck.x, S.neck.y, S.neck.r + p, 0.34);
    fillBallBridge(c, S.neck.x, S.neck.y, S.neck.r + p, S.head.x, S.head.y, S.head.r + p, 0.18);
    fillBallBridge(c, S.head.x, S.head.y, S.head.r + p, S.jaw.x, S.jaw.y, S.jaw.r + p, 0.02);

    fillBallBridge(c, S.pelvis.x, S.pelvis.y, S.pelvis.r + 1.2 + p, S.llS.x, S.llS.y, S.llS.r + pb + p, 0.04);

    if (skin.hasBalaclava) {
      this._fillBalaclavaDrape(c, p);
    }
    if (skin.isJaneral) {
      // Cachinhos de cabelo integrados à silhueta externa do Janeral!
      const hx = S.head.x;
      const hy = S.head.y;
      fillCircle(c, hx - 10, hy - 16, 5.2 + p);
      fillCircle(c, hx - 2, hy - 18.5, 5.8 + p);
      fillCircle(c, hx + 6, hy - 17, 5.2 + p);
      fillCircle(c, hx + 12, hy - 13.5, 4.2 + p);
    }
    if (skin.isMallipe) {
      // Cabelo ondulado anos 80 integrado à silhueta externa!
      const hx = S.head.x;
      const hy = S.head.y;
      fillEllipse(c, hx - 5, hy - 15.5, 17.5 + p, 9.5 + p, -0.15);
      fillEllipse(c, hx - 15.5, hy - 4, 8.5 + p, 12.5 + p, 0.12);
      if (skin.mallipeVariant === 'red') {
        fillCircle(c, hx + 6, hy - 16, 6.2 + p);
      } else {
        fillEllipse(c, hx + 5, hy - 16.5, 9.5 + p, 6.5 + p, 0.18);
      }
    }
    if (skin.hasLongHair) {
      // Cabelos longos soltos esvoaçantes da Fatima na silhueta externa!
      const hx = S.head.x;
      const hy = S.head.y;
      const sw = S.clothSway * 0.7;
      fillEllipse(c, hx - 10 + sw * 0.3, hy + 8, 16.5 + p, 27 + p, 0.12);
      fillEllipse(c, hx - 15 + sw * 0.6, hy + 26, 12.5 + p, 19 + p, 0.22);
      fillEllipse(c, hx - 2, hy - 13, 19 + p, 12 + p, -0.08);
    }
    if (skin.hasBurka) {
      this._fillBurkaSilhouette(c, p);
    } else if (skin.hasDress) {
      this._fillFlowingSkirtSilhouette(c, p, 0.90);
    } else if (skin.hasTrenchCoat) {
      this._fillFlowingSkirtSilhouette(c, p, 0.62);
    }
  }

  _fillNearArm(c, pad) {
    fillMocoArm(c, S.laS, S.laM, S.laFore, S.laE, pad);
    if (S.showSignL) {
      // Quando o sticker oficial está pronto, a mão do L é desenhada em alta definição por cima do pulso!
      if (!this.handLImg || !this.handLImg._ready) {
        fillHandSignL(c, S.laE.x + 1, S.laE.y - 2, S.laFistAngle, S.laFistScale, pad);
      }
    } else if (!S.showHangLoose) {
      fillAnatomicFist(c, S.laE.x + 2.5, S.laE.y - 0.5, S.laFistAngle, S.laFistScale, pad);
    }
  }

  _drawLulyFaceAndBeard(c, skin) {
    const hx = S.head.x;
    const hy = S.head.y;

    c.save();
    c.translate(hx, hy);
    c.rotate(S.headTilt * 0.65);

    // Sombra suave na parte traseira do rosto + bochecha quente visível acima da barba
    c.fillStyle = skin.skinShade;
    fillEllipse(c, -11.5, 2.0, 9.2, 18.0, -0.08);

    // Cabelo grisalho/branco penteado para trás
    c.fillStyle = skin.hairBase;
    c.beginPath();
    c.moveTo(-18.2, 3.0);
    c.quadraticCurveTo(-19.5, -16.8, -2.5, -19.8);
    c.quadraticCurveTo(10.5, -19.8, 14.2, -13.0);
    c.quadraticCurveTo(6.0, -13.8, 0.5, -11.5);
    c.quadraticCurveTo(-6.2, -10.8, -9.2, -4.0);
    c.lineTo(-10.5, 4.5);
    c.closePath();
    c.fill();

    c.fillStyle = skin.hairShade;
    fillEllipse(c, -13.5, -4.0, 4.2, 8.8, 0.14);
    c.fillStyle = skin.hairLight;
    fillEllipse(c, -1.5, -15.8, 7.2, 2.5, -0.08);

    // Barba orgânica grisalha/branca (deixa bochechas quentes e nariz livres — nunca parece máscara!)
    c.fillStyle = skin.hairBase;
    c.beginPath();
    c.moveTo(-10.4, 3.8);
    c.quadraticCurveTo(-11.2, 18.2, 4.2, 20.0);
    c.quadraticCurveTo(17.8, 19.2, 18.4, 10.6);
    c.quadraticCurveTo(17.2, 7.4, 14.5, 7.2);
    c.quadraticCurveTo(10.2, 6.2, 5.2, 8.0);
    c.quadraticCurveTo(0.2, 10.8, -4.8, 8.8);
    c.quadraticCurveTo(-7.2, 6.8, -7.8, 3.2);
    c.closePath();
    c.fill();

    // Sombra inferior cel-shaded na barba
    c.fillStyle = skin.hairShade;
    fillEllipse(c, 2.4, 16.4, 10.2, 3.6, 0.08);
    fillEllipse(c, -6.5, 11.2, 3.5, 5.8, -0.2);

    // Sombra orgânica do nariz (separa claramente o rosto da barba!)
    c.fillStyle = skin.skinShade;
    c.beginPath();
    c.moveTo(9.4, 0.8);
    c.lineTo(13.0, 4.5);
    c.lineTo(8.8, 5.2);
    c.closePath();
    c.fill();

    // Bigode branco curvado acompanhando o lábio superior
    c.fillStyle = skin.hairLight;
    c.beginPath();
    c.moveTo(4.2, 8.2);
    c.quadraticCurveTo(10.8, 4.8, 16.8, 7.8);
    c.quadraticCurveTo(11.0, 7.8, 4.2, 8.2);
    c.closePath();
    c.fill();

    // Sorriso largo caloroso (contorno escuro discreto + dentes claros) ou boca firme nos ataques
    if (S.face === 'effort') {
      c.fillStyle = skin.outline;
      fillEllipse(c, 11.0, 10.6, 3.9, 2.5, 0);
      c.fillStyle = '#f5f7fb';
      c.fillRect(8.2, 9.0, 5.6, 1.4);
    } else {
      c.fillStyle = '#752b34';
      c.beginPath();
      c.moveTo(6.0, 9.0);
      c.quadraticCurveTo(11.2, 14.6, 15.8, 8.9);
      c.quadraticCurveTo(11.2, 9.6, 6.0, 9.0);
      c.closePath();
      c.fill();
      c.fillStyle = '#f5f7fb';
      c.beginPath();
      c.moveTo(6.6, 9.1);
      c.quadraticCurveTo(11.2, 12.2, 15.2, 9.0);
      c.closePath();
      c.fill();
    }

    // Olhos calorosos + sobrancelhas grisalhas
    const lx = 5.4;
    const rx = 12.8;
    const ey = -0.2;
    if (S.face === 'blink') {
      c.strokeStyle = skin.outline;
      c.lineWidth = 2.2;
      c.lineCap = 'round';
      c.beginPath();
      c.moveTo(lx - 2.4, ey); c.lineTo(lx + 2.4, ey);
      c.moveTo(rx - 1.8, ey); c.lineTo(rx + 1.8, ey);
      c.stroke();
    } else {
      c.fillStyle = skin.outline;
      fillEllipse(c, lx, ey, 2.0, 2.6, 0);
      fillEllipse(c, rx, ey, 1.7, 2.4, 0);
      c.fillStyle = '#f5f7fb';
      fillCircle(c, lx + 0.6, ey - 0.8, 0.9);
      fillCircle(c, rx + 0.5, ey - 0.8, 0.75);
    }

    c.strokeStyle = skin.hairShade;
    c.lineWidth = 2.8;
    c.lineCap = 'round';
    const browDrop = S.face === 'effort' ? 1.4 : -0.4;
    c.beginPath();
    c.moveTo(lx - 3.6, ey - 4.8);
    c.lineTo(lx + 3.0, ey - 3.6 + browDrop);
    c.moveTo(rx + 2.2, ey - 4.8);
    c.lineTo(rx - 2.0, ey - 3.6 + browDrop);
    c.stroke();

    c.restore();
  }

  _drawPanamaHat(c, skin) {
    c.save();
    c.translate(S.head.x - 1.5, S.head.y - 12.5);
    c.rotate(S.headTilt * 0.65 - 0.08);

    // Aba larga do Chapéu Panamá (contorno escuro + palha dourada)
    c.fillStyle = skin.outline;
    fillEllipse(c, 2.5, 2.5, 29.5, 8.8, 0.05);
    c.fillStyle = '#c8ab62';
    fillEllipse(c, 2.5, 3.0, 26.2, 6.2, 0.05);
    c.fillStyle = '#ebd494';
    fillEllipse(c, 2.5, 1.4, 25.5, 5.4, 0.05);

    // Copa do chapéu com vinco central
    c.fillStyle = skin.outline;
    c.beginPath();
    c.moveTo(-17.5, 1.5);
    c.quadraticCurveTo(-15.0, -18.5, -2.5, -18.0);
    c.quadraticCurveTo(3.5, -15.5, 8.5, -17.5);
    c.quadraticCurveTo(18.5, -16.5, 19.5, 1.5);
    c.closePath();
    c.fill();

    c.fillStyle = '#ebd494';
    c.beginPath();
    c.moveTo(-14.5, 0.5);
    c.quadraticCurveTo(-12.2, -15.2, -2.2, -14.8);
    c.quadraticCurveTo(3.2, -12.6, 7.8, -14.5);
    c.quadraticCurveTo(15.6, -13.6, 16.4, 0.5);
    c.closePath();
    c.fill();

    // Sombra cel-shaded lateral esquerda da copa
    c.fillStyle = '#cfb26a';
    fillEllipse(c, -9.2, -6.0, 5.2, 7.0, 0.14);

    // Fita preta clássica do Chapéu Panamá
    c.fillStyle = '#1e1924';
    c.fillRect(-15.0, -4.6, 31.4, 5.0);

    c.restore();
  }

  _drawStarGlasses(c, skin) {
    const hx = S.head.x;
    const hy = S.head.y;
    c.save();
    c.translate(hx, hy);
    c.rotate(S.headTilt * 0.65);

    // Ponte dourada fina
    c.strokeStyle = '#f2c64b';
    c.lineWidth = 2.0;
    c.beginPath();
    c.moveTo(8.5, -0.5);
    c.lineTo(11.0, -0.5);
    c.moveTo(-4.0, -1.2);
    c.lineTo(2.0, -0.5);
    c.stroke();

    // Duas lentes vermelhas em formato de estrela de 5 pontas!
    const drawLens = (cx, cy, r) => {
      drawFivePointStar(c, cx, cy, r, r * 0.48);
      c.fillStyle = 'rgba(229, 24, 38, 0.90)';
      c.fill();
      c.lineWidth = 1.8;
      c.strokeStyle = skin.outline;
      c.stroke();
      c.fillStyle = 'rgba(255, 195, 198, 0.65)';
      fillEllipse(c, cx - r * 0.18, cy - r * 0.22, r * 0.24, r * 0.12, -0.4);
    };
    drawLens(5.4, 0.2, 6.4);
    drawLens(14.2, 0.2, 5.6);

    c.restore();
  }

  _drawJaneralFaceAndHair(c, skin) {
    const hx = S.head.x;
    const hy = S.head.y;

    c.save();
    c.translate(hx, hy);
    c.rotate(S.headTilt * 0.65);

    c.fillStyle = skin.skinShade;
    fillEllipse(c, -11.5, 2.0, 9.2, 18.0, -0.08);

    // Cabelo curto cacheado escuro bem marcante
    c.fillStyle = skin.hairBase;
    c.beginPath();
    c.moveTo(-18.5, 3.0);
    c.quadraticCurveTo(-19.5, -18.5, -2.0, -21.0);
    c.quadraticCurveTo(12.5, -20.5, 15.5, -12.0);
    c.quadraticCurveTo(6.5, -13.5, 0.5, -11.2);
    c.quadraticCurveTo(-7.0, -10.0, -9.8, -3.5);
    c.lineTo(-10.5, 3.5);
    c.closePath();
    c.fill();
    // Cachinhos estilizados no topo
    fillCircle(c, -10, -16, 4.8);
    fillCircle(c, -2, -18, 5.2);
    fillCircle(c, 6, -16.5, 4.8);
    fillCircle(c, 12, -13, 3.8);

    // Barba curta escura fechada (recorte limpo deixando bochechas e nariz visíveis!)
    c.fillStyle = skin.hairBase;
    c.beginPath();
    c.moveTo(-9.5, 5.2);
    c.quadraticCurveTo(-9.8, 17.8, 5.2, 19.6);
    c.quadraticCurveTo(17.2, 18.6, 17.8, 10.6);
    c.quadraticCurveTo(15.2, 7.6, 9.6, 7.2);
    c.quadraticCurveTo(3.0, 9.4, -4.5, 9.8);
    c.closePath();
    c.fill();

    // Sombra do nariz
    c.fillStyle = skin.skinShade;
    c.beginPath();
    c.moveTo(9.4, 1.0);
    c.lineTo(12.8, 4.6);
    c.lineTo(9.0, 5.3);
    c.closePath();
    c.fill();

    // Boca gritando no ataque / sorriso confiante na vitória
    if (S.face === 'effort') {
      c.fillStyle = skin.outline;
      fillEllipse(c, 11.2, 10.6, 4.4, 3.6, 0);
      c.fillStyle = '#f5f7fb';
      c.fillRect(8.0, 7.8, 6.4, 1.8);
    } else {
      c.fillStyle = '#f5f7fb';
      c.beginPath();
      c.moveTo(6.4, 9.4);
      c.quadraticCurveTo(11.4, 14.2, 15.8, 9.2);
      c.quadraticCurveTo(11.4, 10.0, 6.4, 9.4);
      c.closePath();
      c.fill();
    }

    // Olhos expressivos + sobrancelhas escuras firmes
    const lx = 5.4;
    const rx = 12.8;
    const ey = 0.4;
    c.fillStyle = skin.outline;
    fillEllipse(c, lx, ey, 2.0, 2.6, 0);
    fillEllipse(c, rx, ey, 1.7, 2.4, 0);
    c.fillStyle = '#f5f7fb';
    fillCircle(c, lx + 0.6, ey - 0.8, 0.9);
    fillCircle(c, rx + 0.5, ey - 0.8, 0.75);

    c.strokeStyle = skin.hairBase;
    c.lineWidth = 2.8;
    c.lineCap = 'round';
    const browDrop = S.face === 'effort' ? 2.2 : 0.6;
    c.beginPath();
    c.moveTo(lx - 3.6, ey - 5.2);
    c.lineTo(lx + 3.0, ey - 3.4 + browDrop);
    c.moveTo(rx + 2.2, ey - 5.2);
    c.lineTo(rx - 2.0, ey - 3.4 + browDrop);
    c.stroke();

    c.restore();
  }

  _drawMallipeFaceAndHair(c, skin) {
    const hx = S.head.x;
    const hy = S.head.y;
    const isRed = skin.mallipeVariant === 'red';

    c.save();
    c.translate(hx, hy);
    c.rotate(S.headTilt * 0.65);

    // Sombra suave traseira no rosto
    c.fillStyle = skin.skinShade;
    fillEllipse(c, -11.5, 2.0, 9.0, 17.5, -0.08);

    // Cabelo ondulado anos 80 cheio e estilizado
    c.fillStyle = skin.hairBase;
    fillEllipse(c, -5.0, -14.5, 17.8, 9.8, -0.15);
    fillEllipse(c, -14.5, -3.5, 8.4, 13.0, 0.12);
    if (isRed) {
      fillCircle(c, 5.5, -15.0, 6.2);
    } else {
      fillEllipse(c, 4.5, -15.5, 9.5, 6.5, 0.16);
    }
    c.fillStyle = skin.hairLight;
    fillEllipse(c, -1.5, -15.5, 7.6, 2.5, -0.12);

    // Faixa esportiva branca anos 80 no parceiro de jaqueta vermelha!
    if (skin.headband) {
      c.fillStyle = skin.headband;
      fillQuad(c, -17.5, -9.4, 17.0, -7.6, 17.0, -3.4, -17.5, -4.8, 0);
      c.fillStyle = '#cfd7e6';
      fillQuad(c, -17.5, -6.2, -5.5, -5.6, -5.5, -4.2, -17.5, -4.8, 0);
    }

    // Sombra do nariz
    c.fillStyle = skin.skinShade;
    c.beginPath();
    c.moveTo(9.2, 1.2);
    c.lineTo(12.2, 4.6);
    c.lineTo(8.8, 5.2);
    c.closePath();
    c.fill();

    // Olhos expressivos estilo anime arcade
    const lx = 5.4;
    const rx = 12.8;
    const ey = 0.6;
    if (S.face === 'blink') {
      c.strokeStyle = skin.outline;
      c.lineWidth = 2.2;
      c.lineCap = 'round';
      c.beginPath();
      c.moveTo(lx - 2.4, ey); c.lineTo(lx + 2.4, ey);
      c.moveTo(rx - 1.8, ey); c.lineTo(rx + 1.8, ey);
      c.stroke();
    } else {
      c.fillStyle = skin.outline;
      fillEllipse(c, lx, ey, 2.1, 2.8, 0);
      fillEllipse(c, rx, ey, 1.8, 2.6, 0);
      c.fillStyle = '#f5f7fb';
      fillCircle(c, lx + 0.7, ey - 0.9, 0.95);
      fillCircle(c, rx + 0.5, ey - 0.9, 0.8);
    }

    // Sobrancelhas jovens confiantes
    c.strokeStyle = skin.hairBase;
    c.lineWidth = 2.4;
    c.lineCap = 'round';
    const browDrop = S.face === 'effort' ? 1.6 : 0;
    c.beginPath();
    c.moveTo(lx - 3.2, ey - 4.8);
    c.lineTo(lx + 2.8, ey - 3.8 + browDrop);
    c.moveTo(rx + 2.0, ey - 4.8);
    c.lineTo(rx - 1.8, ey - 3.8 + browDrop);
    c.stroke();

    // Sorriso radiante anos 80 / grito de ataque
    if (S.face === 'effort') {
      c.fillStyle = skin.outline;
      fillEllipse(c, 10.6, 9.6, 3.8, 2.8, 0);
      c.fillStyle = '#f5f7fb';
      c.fillRect(8.0, 7.6, 5.2, 1.5);
    } else {
      c.fillStyle = '#b03848';
      c.beginPath();
      c.moveTo(6.2, 8.6);
      c.quadraticCurveTo(10.8, 13.6, 14.8, 8.4);
      c.closePath();
      c.fill();
      c.fillStyle = '#f5f7fb';
      c.beginPath();
      c.moveTo(6.6, 8.6);
      c.quadraticCurveTo(10.8, 11.4, 14.4, 8.5);
      c.closePath();
      c.fill();
    }

    c.restore();
  }

  _drawFatimaFaceAndHair(c, skin) {
    const hx = S.head.x;
    const hy = S.head.y;

    c.save();
    c.translate(hx, hy);
    c.rotate(S.headTilt * 0.65);

    // Sombra suave lateral do rosto
    c.fillStyle = skin.skinShade;
    fillEllipse(c, -11.0, 2.0, 8.8, 17.5, -0.08);

    // Cabelos longos soltos esvoaçantes emoldurando o rosto
    c.fillStyle = skin.hairBase;
    fillEllipse(c, -4.0, -13.5, 18.5, 10.2, -0.10);
    fillEllipse(c, -13.5, 3.5, 11.5, 22.0, 0.12);
    fillEllipse(c, -16.0, 20.0, 10.5, 16.0, 0.22);
    c.fillStyle = skin.hairLight;
    fillEllipse(c, -2.5, -14.8, 8.4, 2.8, -0.08);
    fillEllipse(c, -13.5, 4.0, 3.2, 11.0, 0.14);

    // Nariz delicado
    c.fillStyle = skin.skinShade;
    c.beginPath();
    c.moveTo(9.4, 1.0);
    c.lineTo(12.2, 4.4);
    c.lineTo(9.0, 4.8);
    c.closePath();
    c.fill();

    const lx = 5.4;
    const rx = 12.8;
    const ey = 0.2;

    if (skin.hasChicShades) {
      // Óculos escuros estilosos de Nova York!
      c.fillStyle = '#1b1524';
      fillEllipse(c, lx + 0.5, ey, 5.6, 4.0, -0.12);
      fillEllipse(c, rx + 0.6, ey, 4.8, 3.8, 0.10);
      c.fillRect(lx + 4.0, ey - 1.2, 5.2, 2.0);
      c.fillStyle = '#d4f1ff';
      fillQuad(c, lx - 2.0, ey - 2.4, lx + 0.4, ey - 2.4, lx - 1.0, ey + 2.2, lx - 3.0, ey + 2.0, 0);
      fillQuad(c, rx - 1.2, ey - 2.2, rx + 0.8, ey - 2.2, rx - 0.4, ey + 2.0, rx - 2.2, ey + 1.8, 0);
    } else if (S.face === 'blink') {
      c.strokeStyle = skin.outline;
      c.lineWidth = 2.2;
      c.lineCap = 'round';
      c.beginPath();
      c.moveTo(lx - 2.4, ey); c.lineTo(lx + 2.4, ey);
      c.moveTo(rx - 1.8, ey); c.lineTo(rx + 1.8, ey);
      c.stroke();
    } else {
      // Olhos expressivos com cílios marcantes
      c.fillStyle = skin.outline;
      fillEllipse(c, lx, ey, 2.2, 2.9, 0);
      fillEllipse(c, rx, ey, 1.9, 2.7, 0);
      c.fillStyle = '#f5f7fb';
      fillCircle(c, lx + 0.7, ey - 1.0, 0.95);
      fillCircle(c, rx + 0.6, ey - 1.0, 0.8);
      c.strokeStyle = skin.outline;
      c.lineWidth = 1.6;
      c.beginPath();
      c.moveTo(lx - 3.0, ey - 1.6); c.lineTo(lx + 2.6, ey - 2.2);
      c.moveTo(rx - 2.0, ey - 2.0); c.lineTo(rx + 2.4, ey - 1.5);
      c.stroke();
    }

    // Sobrancelhas firmes determinadas
    c.strokeStyle = skin.hairBase;
    c.lineWidth = 2.2;
    c.lineCap = 'round';
    const browDrop = S.face === 'effort' ? 1.5 : -0.3;
    c.beginPath();
    c.moveTo(lx - 3.4, ey - 5.2);
    c.lineTo(lx + 2.8, ey - 4.0 + browDrop);
    c.moveTo(rx + 2.0, ey - 5.2);
    c.lineTo(rx - 1.8, ey - 4.0 + browDrop);
    c.stroke();

    // Lábios definidos (vermelho novaiorquino na vitória ou expressão determinada no combate)
    c.fillStyle = skin.hasChicShades ? '#d92638' : '#b8545c';
    fillEllipse(c, 10.2, 8.8, 3.8, 1.7, -0.05);
    if (S.face === 'smile') {
      c.fillStyle = '#f5f7fb';
      c.fillRect(8.0, 8.2, 4.4, 1.2);
    }

    c.restore();
  }

  _drawHangLooseHand(c, skin, tick) {
    const wobble = Math.sin(tick * 0.26) * 0.14;
    c.save();
    c.translate(S.laE.x + 2, S.laE.y);
    c.rotate(S.laFistAngle + wobble);

    const drawShape = (pad) => {
      // Palma central fechada
      fillCircle(c, 0, 0, 11.5 + pad);
      // Polegar esticado pra cima/esquerda!
      fillBallBridge(c, -6, -4, 4.8 + pad, -18, -14, 3.8 + pad, 0.05);
      fillCircle(c, -18, -14, 3.8 + pad);
      // Dedo mindinho esticado pra direita/baixo!
      fillBallBridge(c, 7, 3, 4.2 + pad, 20, -6, 3.2 + pad, 0.05);
      fillCircle(c, 20, -6, 3.2 + pad);
    };

    c.fillStyle = skin.outline;
    drawShape(3.2);
    c.fillStyle = skin.skinBase;
    drawShape(0);

    // 3 dedinhos do meio dobrados na palma (blocos de sombra chapada)
    c.fillStyle = skin.skinShade;
    fillEllipse(c, 1.5, 3.2, 7.2, 4.4, -0.15);
    c.fillStyle = skin.skinLight;
    fillCircle(c, -15, -12, 2.2);
    fillCircle(c, 17, -5, 1.8);

    c.restore();
  }

  _drawJumpBall(c, skin, fighter, isFlash) {
    const r = 34;
    c.save();
    c.translate(0, S.ballY);
    c.rotate(S.ballAngle);

    // Contorno externo único
    c.fillStyle = skin.outline;
    fillCircle(c, 0, 0, r + 4.0);

    // Base da bolinha nas cores do personagem
    c.fillStyle = isFlash ? '#fff6f0' : skin.ballB;
    fillCircle(c, 0, 0, r);

    // Metade superior na cor marcante (balaclava vermelha / regata do Biro!)
    c.fillStyle = isFlash ? '#ffe0d4' : skin.ballA;
    c.beginPath();
    c.arc(0, 0, r, -Math.PI * 0.85, Math.PI * 0.15);
    c.closePath();
    c.fill();

    // Faixa central de giro (dá leitura nítida da cambalhota MK!)
    c.fillStyle = isFlash ? '#ffffff' : skin.ballAccent;
    fillEllipse(c, 0, 0, r * 0.92, 6.5, 0.45);

    // Brilho cel-shaded no topo
    c.fillStyle = 'rgba(255, 255, 255, 0.42)';
    fillEllipse(c, -8, -14, 11, 5.2, -0.35);

    // Arcos de velocidade ao redor (ciano turbo no Super Jump!)
    c.strokeStyle = fighter.isSuperJumping ? '#28e7ff' : 'rgba(255, 252, 240, 0.88)';
    c.lineWidth = 4.5;
    c.lineCap = 'round';
    c.beginPath();
    c.arc(0, 0, r + 9, -0.65, 0.85);
    c.stroke();
    c.beginPath();
    c.arc(0, 0, r + 9, Math.PI - 0.65, Math.PI + 0.85);
    c.stroke();

    c.restore();
  }

  _drawPaulistaShades(c, skin, tick) {
    const hx = S.head.x;
    const hy = S.head.y;

    c.fillStyle = skin.shadesDark;
    fillQuad(c, hx - 3.8, hy - 2.4, hx + 3.4, hy - 2.2, hx + 3.2, hy + 0.6, hx - 3.8, hy + 0.1, 0);
    fillQuad(c, hx + 1.8, hy - 3.8, hx + 11.4, hy - 3.4, hx + 10.4, hy + 3.8, hx + 2.8, hy + 3.4, 0.8);
    fillQuad(c, hx + 11.0, hy - 3.2, hx + 17.8, hy - 2.9, hx + 16.9, hy + 3.4, hx + 12.2, hy + 3.5, 0.7);

    if (S.opticGlow > 0.05) {
      c.fillStyle = (tick % 4 < 2) ? '#ffbe2e' : '#ff4d5a';
      fillQuad(c, hx + 2.6, hy - 2.8, hx + 10.8, hy - 2.5, hx + 10.0, hy + 2.8, hx + 3.2, hy + 2.5, 0);
      fillQuad(c, hx + 11.6, hy - 2.4, hx + 17.2, hy - 2.2, hx + 16.5, hy + 2.6, hx + 12.4, hy + 2.6, 0);
      c.fillStyle = '#fffbe6';
      fillEllipse(c, hx + 10.0, hy, 5.8 * S.opticGlow, 2.4 * S.opticGlow, 0);
    } else {
      c.fillStyle = skin.shadesGlint;
      fillQuad(c, hx + 4.6, hy - 2.6, hx + 7.0, hy - 2.5, hx + 5.0, hy + 2.4, hx + 3.4, hy + 2.3, 0);
      fillQuad(c, hx + 13.0, hy - 2.2, hx + 14.8, hy - 2.1, hx + 13.6, hy + 2.2, hx + 12.4, hy + 2.1, 0);
    }
  }

  _drawBiroFace(c, skin) {
    const hx = S.head.x;
    const hy = S.head.y;
    const lx = hx + 5.6;
    const rx = hx + 13.0;
    const ey = hy + 1.5;

    if (S.face === 'hurt') {
      c.strokeStyle = skin.outline;
      c.lineWidth = 2.4;
      c.lineCap = 'round';
      c.beginPath();
      c.moveTo(lx - 2.8, ey - 2.4); c.lineTo(lx + 2.8, ey + 2.4);
      c.moveTo(lx + 2.8, ey - 2.4); c.lineTo(lx - 2.8, ey + 2.4);
      c.moveTo(rx - 2.0, ey - 2.2); c.lineTo(rx + 2.2, ey + 2.2);
      c.moveTo(rx + 2.2, ey - 2.2); c.lineTo(rx - 2.0, ey + 2.2);
      c.stroke();
      c.fillStyle = skin.outline;
      fillEllipse(c, hx + 10.2, ey + 7.8, 3.3, 2.6, 0);
      return;
    }

    if (S.face === 'blink') {
      c.strokeStyle = skin.outline;
      c.lineWidth = 2.2;
      c.lineCap = 'round';
      c.beginPath();
      c.moveTo(lx - 2.6, ey); c.lineTo(lx + 2.6, ey);
      c.moveTo(rx - 1.8, ey); c.lineTo(rx + 2.0, ey);
      c.stroke();
    } else {
      c.fillStyle = skin.outline;
      drawRoundedRect(c, lx - 2.1, ey - 3.3, 4.2, 6.6, 2.1);
      c.fill();
      drawRoundedRect(c, rx - 1.6, ey - 3.2, 3.2, 6.4, 1.6);
      c.fill();
      c.fillStyle = '#ffffff';
      fillCircle(c, lx + 0.8, ey - 1.2, 1.15);
      fillCircle(c, rx + 0.6, ey - 1.2, 0.95);
    }

    c.strokeStyle = skin.outline;
    c.lineWidth = 2.2;
    c.lineCap = 'round';
    const browDrop = S.face === 'focus' || S.face === 'effort' ? 1.4 : 0;
    c.beginPath();
    c.moveTo(lx - 3.3, ey - 6.0);
    c.lineTo(lx + 3.0, ey - 4.2 + browDrop);
    c.moveTo(rx + 2.1, ey - 6.0);
    c.lineTo(rx - 1.7, ey - 4.3 + browDrop);
    c.stroke();

    c.lineWidth = 2.0;
    c.beginPath();
    c.moveTo(hx + 8.0, ey + 6.8);
    c.quadraticCurveTo(hx + 11.0, ey + 7.2, hx + 13.2, ey + 6.0);
    c.stroke();
  }

  _drawBiroSuitFaceAndHair(c, skin) {
    const hx = S.head.x;
    const hy = S.head.y;

    c.save();
    c.translate(hx, hy);
    c.rotate(S.headTilt * 0.65);

    // Sombra traseira do rosto
    c.fillStyle = skin.skinShade;
    fillEllipse(c, -11.5, 2.0, 9.5, 18.5, -0.08);

    // Barba rala / bigode leve (referência)
    c.fillStyle = skin.stubble;
    c.globalAlpha = 0.28;
    fillEllipse(c, 10.0, 9.2, 6.4, 5.2, 0.10);
    c.globalAlpha = 1;

    // Cabelo curto castanho-grisalho com entradas marcadas e testa alta
    c.fillStyle = skin.hairBase;
    c.beginPath();
    c.moveTo(-17.5, 2.0);
    c.quadraticCurveTo(-18.5, -16.5, -3.5, -19.2);
    c.quadraticCurveTo(9.0, -19.5, 13.5, -13.5);
    c.quadraticCurveTo(6.2, -13.8, 1.5, -11.0);
    c.quadraticCurveTo(-5.2, -10.5, -8.2, -4.8);
    c.lineTo(-9.5, 1.5);
    c.lineTo(-14.0, 3.2);
    c.closePath();
    c.fill();

    // Mechas grisalhas discretas nas têmporas e topo
    c.fillStyle = skin.hairGrey;
    fillEllipse(c, -11.8, -4.5, 2.5, 5.6, 0.12);
    fillEllipse(c, -1.8, -15.6, 6.4, 2.1, -0.06);

    // Olhos, sobrancelhas grossas, nariz e boca
    const lx = 5.4;
    const rx = 12.8;
    const ey = 0.8;

    if (S.face === 'hurtWide' || S.face === 'hurtScream') {
      // OLHOS BRANCOS ARREGALADOS DE DOR/CHOQUE + PUPILA MINÚSCULA + BOCA ESCANCARADA!
      const isScream = S.face === 'hurtScream';
      // Olhos brancos grandes arregalados com contorno escuro
      c.fillStyle = '#ffffff';
      c.strokeStyle = skin.outline;
      c.lineWidth = 1.9;
      c.beginPath();
      c.ellipse(lx, ey - 0.4, 3.6, 4.4, 0, 0, Math.PI * 2);
      c.fill();
      c.stroke();
      c.beginPath();
      c.ellipse(rx, ey - 0.4, 3.1, 4.1, 0, 0, Math.PI * 2);
      c.fill();
      c.stroke();

      // Pupilas minúsculas de pânico/dor aguda
      c.fillStyle = skin.outline;
      fillCircle(c, lx + 0.4, ey - 0.2, 1.05);
      fillCircle(c, rx + 0.3, ey - 0.2, 0.95);

      // Sobrancelhas erguidas em arco de susto/dor
      c.strokeStyle = skin.hairDark;
      c.lineWidth = 2.6;
      c.lineCap = 'round';
      c.beginPath();
      c.moveTo(lx - 4.0, ey - 5.2);
      c.quadraticCurveTo(lx - 0.5, ey - 7.8, lx + 3.0, ey - 5.8);
      c.moveTo(rx - 2.4, ey - 5.8);
      c.quadraticCurveTo(rx + 0.4, ey - 7.6, rx + 2.6, ey - 5.2);
      c.stroke();

      // Boca escancarada de dor/falta de ar (com língua vermelha dentro!)
      c.fillStyle = skin.outline;
      fillEllipse(c, 10.2, 9.4, isScream ? 4.4 : 3.9, isScream ? 4.6 : 3.6, 0.08);
      c.fillStyle = '#d93848';
      fillEllipse(c, 10.4, 11.2, isScream ? 2.6 : 2.2, 1.4, 0);
      c.fillStyle = '#f5f7fb';
      c.fillRect(7.6, 6.2, 5.0, 1.5);
      c.restore();
      return;
    }

    if (S.face === 'hurtWince') {
      // CARETA FORTE DE DOR (> <) + DENTES CERRADOS (bofetão / encolhido!)
      c.strokeStyle = skin.outline;
      c.lineWidth = 2.5;
      c.lineCap = 'round';
      c.lineJoin = 'round';
      c.beginPath();
      // Olho esquerdo espremido (>)
      c.moveTo(lx - 3.0, ey - 2.6); c.lineTo(lx + 2.4, ey); c.lineTo(lx - 3.0, ey + 2.6);
      // Olho direito espremido (<)
      c.moveTo(rx + 2.6, ey - 2.4); c.lineTo(rx - 2.0, ey); c.lineTo(rx + 2.6, ey + 2.4);
      c.stroke();

      // Sobrancelhas bem franzidas de dor
      c.strokeStyle = skin.hairDark;
      c.lineWidth = 2.8;
      c.beginPath();
      c.moveTo(lx - 3.6, ey - 5.4); c.lineTo(lx + 2.8, ey - 3.0);
      c.moveTo(rx + 2.6, ey - 5.4); c.lineTo(rx - 2.2, ey - 3.0);
      c.stroke();

      // Boca aberta torta com dentes cerrados
      c.fillStyle = '#f5f7fb';
      c.strokeStyle = skin.outline;
      c.lineWidth = 2.0;
      c.beginPath();
      c.ellipse(10.0, 9.2, 4.3, 2.7, -0.10, 0, Math.PI * 2);
      c.fill();
      c.stroke();
      c.beginPath();
      c.moveTo(6.2, 9.3); c.lineTo(13.8, 8.9);
      c.stroke();
      c.restore();
      return;
    }

    if (S.face === 'hurt') {
      c.strokeStyle = skin.outline;
      c.lineWidth = 2.4;
      c.lineCap = 'round';
      c.beginPath();
      c.moveTo(lx - 2.6, ey - 2.2); c.lineTo(lx + 2.6, ey + 2.2);
      c.moveTo(lx + 2.6, ey - 2.2); c.lineTo(lx - 2.6, ey + 2.2);
      c.moveTo(rx - 2.0, ey - 2.0); c.lineTo(rx + 2.0, ey + 2.0);
      c.moveTo(rx + 2.0, ey - 2.0); c.lineTo(rx - 2.0, ey + 2.0);
      c.stroke();
      c.fillStyle = skin.outline;
      fillEllipse(c, 10.0, 9.2, 3.4, 2.7, 0);
      c.restore();
      return;
    }

    if (S.face === 'blink') {
      c.strokeStyle = skin.outline;
      c.lineWidth = 2.2;
      c.lineCap = 'round';
      c.beginPath();
      c.moveTo(lx - 2.4, ey); c.lineTo(lx + 2.4, ey);
      c.moveTo(rx - 1.8, ey); c.lineTo(rx + 1.8, ey);
      c.stroke();
    } else {
      c.fillStyle = skin.outline;
      fillEllipse(c, lx, ey, 2.0, 2.7, 0);
      fillEllipse(c, rx, ey, 1.7, 2.5, 0);
      c.fillStyle = '#f5f7fb';
      fillCircle(c, lx + 0.6, ey - 0.9, 0.95);
      fillCircle(c, rx + 0.5, ey - 0.9, 0.80);
    }

    c.strokeStyle = skin.hairDark;
    c.lineWidth = 2.8;
    c.lineCap = 'round';
    const browDrop = S.face === 'focus' || S.face === 'effort' ? 1.5 : 0;
    c.beginPath();
    c.moveTo(lx - 3.6, ey - 4.8);
    c.lineTo(lx + 3.0, ey - 3.6 + browDrop);
    c.moveTo(rx + 2.2, ey - 4.8);
    c.lineTo(rx - 2.0, ey - 3.6 + browDrop);
    c.stroke();

    // Sombra do nariz
    c.fillStyle = skin.skinShade;
    c.beginPath();
    c.moveTo(9.8, 1.2);
    c.lineTo(12.8, 4.8);
    c.lineTo(9.4, 5.5);
    c.closePath();
    c.fill();

    c.strokeStyle = skin.outline;
    c.lineWidth = 2.0;
    c.beginPath();
    c.moveTo(7.4, 8.8);
    c.quadraticCurveTo(10.4, 9.4, 12.8, 8.3);
    c.stroke();

    c.restore();
  }

  _drawShoeDetails(c, ankleX, ankleY, angle, scale, baseCol, shadeCol, accentCol, soleCol, isSide, isDressShoe = false, skin = null) {
    c.save();
    c.translate(ankleX, ankleY + 11);
    if (angle) c.rotate(angle);
    const s = scale / 1.4;

    c.fillStyle = baseCol;
    c.fillRect(-16 * s, -13.5 * s, 42 * s, 18 * s);
    if (skin && skin.hasSkates) {
      // Patins anos 80: bota preta + faixa neon + sola + 2 rodinhas neon vibrantes!
      c.fillStyle = accentCol;
      fillQuad(c, -3 * s, -9.5 * s, 9 * s, -8.0 * s, 11.5 * s, -3.5 * s, 0.5 * s, -3.5 * s, 0);
      c.fillStyle = soleCol;
      c.fillRect(-16 * s, -2.5 * s, 44 * s, 5.2 * s);
      // Rodinhas neon
      c.fillStyle = skin.wheelShade || accentCol;
      fillCircle(c, -6.5 * s, 4.2 * s, 4.3 * s);
      fillCircle(c, 12.5 * s, 4.2 * s, 4.3 * s);
      c.fillStyle = skin.wheelColor || accentCol;
      fillCircle(c, -6.2 * s, 3.6 * s, 3.2 * s);
      fillCircle(c, 12.8 * s, 3.6 * s, 3.2 * s);
      c.fillStyle = '#f4f6fa';
      fillCircle(c, -6.2 * s, 3.6 * s, 1.1 * s);
      fillCircle(c, 12.8 * s, 3.6 * s, 1.1 * s);
      c.restore();
      return;
    }
    if (isDressShoe) {
      // Sapato social polido com brilho suave no bico
      c.fillStyle = accentCol;
      fillEllipse(c, 9.0 * s, -4.2 * s, 5.2 * s, 1.8 * s, 0.14);
      c.fillStyle = soleCol;
      c.fillRect(-16 * s, -2.4 * s, 44 * s, 5.5 * s);
      c.restore();
      return;
    }
    if (shadeCol) {
      c.fillStyle = shadeCol;
      c.fillRect(-16 * s, -13.5 * s, 9 * s, 10 * s);
    }
    c.fillStyle = accentCol;
    if (isSide) {
      fillQuad(c, -2 * s, -9.5 * s, 9.5 * s, -7.8 * s, 12.8 * s, -3.0 * s, 2 * s, -3.0 * s, 0);
    } else {
      fillQuad(c, -3.5 * s, -9.5 * s, 6.2 * s, -8.2 * s, 8.0 * s, -3.2 * s, -1.0 * s, -3.2 * s, 0);
    }
    c.fillStyle = soleCol;
    c.fillRect(-16 * s, -3.4 * s, 44 * s, 6.5 * s);
    c.restore();
  }

  _drawShortSleeveOnArm(c, shoulder, elbow, baseCol, trimCol) {
    const ang = Math.atan2(elbow.y - shoulder.y, elbow.x - shoulder.x);
    const len = Math.hypot(elbow.x - shoulder.x, elbow.y - shoulder.y);
    const sleeveLen = len * 0.78;
    c.save();
    c.translate(shoulder.x, shoulder.y);
    c.rotate(ang);
    c.fillStyle = baseCol;
    c.fillRect(-16, -20, sleeveLen + 16, 40);
    if (trimCol) {
      c.fillStyle = trimCol;
      c.fillRect(sleeveLen - 5.5, -20, 5.5, 40);
    }
    c.restore();
  }

  _drawShortsAndSocksOnLeg(c, hip, knee, ankle, skin, isFar) {
    const thighAng = Math.atan2(knee.y - hip.y, knee.x - hip.x);
    const thighLen = Math.hypot(knee.x - hip.x, knee.y - hip.y);
    const shortLen = thighLen * 0.56;
    c.save();
    c.translate(hip.x, hip.y);
    c.rotate(thighAng);
    c.fillStyle = isFar ? skin.pantsShade : skin.pantsBase;
    c.fillRect(-20, -24, shortLen + 20, 48);
    if (skin.pantsStripe) {
      c.fillStyle = skin.pantsStripe;
      c.fillRect(shortLen - 3.6, -24, 3.6, 48);
    }
    c.restore();

    // Meia branca esportiva anos 80 com duas listras coloridas na canela!
    const calfAng = Math.atan2(ankle.y - knee.y, ankle.x - knee.x);
    const calfLen = Math.hypot(ankle.x - knee.x, ankle.y - knee.y);
    const sockStart = calfLen * 0.42;
    c.save();
    c.translate(knee.x, knee.y);
    c.rotate(calfAng);
    c.fillStyle = isFar ? '#d4dae6' : (skin.sockBase || '#f4f6fa');
    c.fillRect(sockStart, -18, calfLen - sockStart + 16, 36);
    if (skin.sockStripe) {
      c.fillStyle = skin.sockStripe;
      c.fillRect(sockStart + 3.0, -18, 2.8, 36);
      c.fillRect(sockStart + 8.0, -18, 2.8, 36);
    }
    c.restore();
  }

  _resolveSkin(fighter) {
    if (fighter.isDummy) return CHARACTER_SKINS.BIRO;
    const pid = fighter.profile ? fighter.profile.id : 'GOSTOSO_DA_PAULISTA';
    if (pid === 'LULY') {
      if (fighter.outfit === 'terno') return CHARACTER_SKINS.LULY_TERNO;
      if (fighter.outfit === 'chapeu') return CHARACTER_SKINS.LULY_CHAPEU;
      if (fighter.outfit === 'redes') return CHARACTER_SKINS.LULY_REDES;
      return CHARACTER_SKINS.LULY_BASE;
    }
    if (pid === 'JANERAL') {
      return fighter.outfit === 'farda' ? CHARACTER_SKINS.JANERAL_FARDA : CHARACTER_SKINS.JANERAL_BASE;
    }
    if (pid === 'MALLIPE') {
      return CHARACTER_SKINS.MALLIPE_RED;
    }
    if (pid === 'FATIMA') {
      if (fighter.state === 'VICTORY') return CHARACTER_SKINS.FATIMA_VICTORY;
      if (fighter.burkaThrown) return CHARACTER_SKINS.FATIMA_AFGHAN;
      return CHARACTER_SKINS.FATIMA_BURKA;
    }
    return CHARACTER_SKINS.GOSTOSO_DA_PAULISTA;
  }

  draw(targetCtx, fighter, tick, comboHits = 0, overrideSkin = null) {
    const skin = overrideSkin || this._resolveSkin(fighter);
    const isFlash = fighter.hitFlash > 0 && fighter.hitFlash % 2 === 1;
    computeMocoPose(fighter, tick, comboHits);

    // Pulo em bolinha giratória estilo MK ou Roll KOF!
    if (S.isJumpBall) {
      targetCtx.save();
      targetCtx.scale(MODEL_SCALE, MODEL_SCALE);
      this._drawJumpBall(targetCtx, skin, fighter, isFlash);
      targetCtx.restore();
      return;
    }

    const pad = 3.2;
    const baseSkin = isFlash ? '#fff6f0' : skin.skinBase;
    const shadeSkin = isFlash ? '#ffe0d4' : skin.skinShade;
    const deepSkin = isFlash ? '#ffd0be' : skin.skinDeep;
    const lightSkin = isFlash ? '#ffffff' : skin.skinLight;

    const fctx = this.fctx;
    const bctx = this.bctx;
    const actx = this.actx;

    // A) LADO DISTANTE
    fctx.clearRect(0, 0, BUF_W, BUF_H);
    fctx.save();
    fctx.translate(BUF_OX, BUF_OY);
    fctx.globalCompositeOperation = 'source-over';
    fctx.fillStyle = !isFlash
      ? skin.hasSuit ? skin.suitShade : skin.hasLongSleeve ? skin.shirtShade : shadeSkin
      : shadeSkin;
    this._fillFarArm(fctx, 0);
    fctx.fillStyle = isFlash ? '#f5f5f8' : skin.hasShorts ? shadeSkin : skin.pantsShade;
    this._fillFarLeg(fctx, skin, 0);

    fctx.globalCompositeOperation = 'source-atop';
    if (!isFlash) {
      if (skin.hasSuit || skin.hasLongSleeve) {
        if (!skin.hasBurka) {
          // Punho + mão de pele no braço distante (terno ou camisa social manga longa!)
          const raAng = Math.atan2(S.raE.y - S.raM.y, S.raE.x - S.raM.x);
          fctx.save();
          fctx.translate(S.raE.x, S.raE.y);
          fctx.rotate(raAng);
          if (skin.hasSuit) {
            fctx.fillStyle = skin.shirtShade;
            fctx.fillRect(-7.5, -7, 5.2, 14);
          } else if (skin.hasDress && skin.shirtTrim) {
            fctx.fillStyle = skin.shirtTrim;
            fctx.fillRect(-6.8, -7, 4.2, 14);
          }
          fctx.fillStyle = shadeSkin;
          fctx.fillRect(-2.3, -11, 24, 22);
          fctx.restore();
        }
      } else if (skin.hasShortSleeve) {
        this._drawShortSleeveOnArm(fctx, S.raS, S.raM, skin.shirtShade, skin.shirtTrim);
      }

      if (skin.hasShorts) {
        this._drawShortsAndSocksOnLeg(fctx, S.rlS, S.rlM, S.rlE, skin, true);
      } else if (!skin.hasSuit && !skin.hasLongSleeve) {
        fctx.fillStyle = skin.pantsStripe;
        fillBallBridge(fctx, S.rlS.x + 6, S.rlS.y, 3.2, S.rlM.x + 5, S.rlM.y, 2.6, 0);
        fillBallBridge(fctx, S.rlM.x + 5, S.rlM.y, 2.5, S.rlE.x + 3.5, S.rlE.y, 2.0, 0);
      }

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
        true,
        Boolean(skin.hasSuit),
        skin
      );
    }
    if (!skin.hasBurka) {
      fctx.fillStyle = baseSkin;
      fillEllipse(fctx, S.raE.x + 4.2, S.raE.y - 3.6, 4.4, 2.0, S.raFistAngle);
    }
    fctx.restore();

    // B) CORPO PRINCIPAL
    bctx.clearRect(0, 0, BUF_W, BUF_H);
    bctx.save();
    bctx.translate(BUF_OX, BUF_OY);
    bctx.globalCompositeOperation = 'source-over';
    bctx.fillStyle = baseSkin;
    this._fillCoreBody(bctx, skin, 0);

    bctx.globalCompositeOperation = 'source-atop';
    bctx.fillStyle = shadeSkin;
    fillEllipse(bctx, S.chestL.x - 10, S.chestL.y + 2, 10, 20, -0.06);
    fillEllipse(bctx, S.waist.x - 9, S.waist.y + 1, 7.5, 16, 0.08);

    if (!isFlash) {
      if (skin.hasSuit) {
        // 1. Calça social escura + sombra traseira + sapato social
        const waistLineY = S.pelvis.y - 9.0;
        bctx.fillStyle = skin.pantsBase;
        bctx.fillRect(-160, waistLineY, 320, 260);
        bctx.fillStyle = skin.pantsShade;
        fillEllipse(bctx, S.pelvis.x - 13, S.pelvis.y + 5, 13.5, 22, 0.14);
        fillBallBridge(bctx, S.llS.x - 6.8, S.llS.y + 1, 7.5, S.llM.x - 5.6, S.llM.y + 1, 5.4, 0);
        fillBallBridge(bctx, S.llM.x - 5.2, S.llM.y + 1, 5.4, S.llE.x - 4.4, S.llE.y + 1, 3.8, 0);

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
          false,
          true
        );

        // 2. Paletó escuro estruturado (desce ligeiramente sobre o cós da calça!)
        const chestCx = (S.chestL.x + S.chestR.x) * 0.5;
        const chestCy = (S.chestL.y + S.chestR.y) * 0.5;
        const neckLineY = S.neck.y + 3.5;
        const coatHemY = S.pelvis.y + 10.5;

        bctx.fillStyle = skin.suitBase;
        bctx.fillRect(-120, neckLineY, 240, coatHemY - neckLineY);

        // Sombra traseira do paletó + destaque no ombro
        bctx.fillStyle = skin.suitShade;
        fillEllipse(bctx, S.chestL.x - 9.5, S.chestL.y + 6, 13.5, 28, -0.06);
        bctx.fillStyle = skin.suitLight;
        fillEllipse(bctx, S.chestR.x + 2.8, S.chestR.y - 5.8, 6.2, 2.5, 0.24);

        // 3. Camisa social branca em V + sombra do colarinho
        const vxTopL = S.neck.x - 3.2;
        const vxTopR = S.neck.x + 11.5;
        const vyTop = neckLineY - 1.0;
        const vxTip = S.waist.x + 7.2;
        const vyTip = S.waist.y + 4.5;

        bctx.fillStyle = skin.shirtBase;
        bctx.beginPath();
        bctx.moveTo(vxTopL - 1.5, vyTop);
        bctx.lineTo(vxTopR + 2.0, vyTop);
        bctx.lineTo(vxTip, vyTip);
        bctx.closePath();
        bctx.fill();

        bctx.fillStyle = skin.shirtShade;
        bctx.beginPath();
        bctx.moveTo(vxTopL - 1.5, vyTop);
        bctx.lineTo(vxTopL + 3.4, vyTop + 8.5);
        bctx.lineTo(vxTopL - 0.6, vyTop + 10.5);
        bctx.closePath();
        bctx.fill();

        // 4. Gravata azul royal com nó + balanço suave
        const tieX = S.neck.x + 5.2;
        const tieY = neckLineY + 2.2;
        const tSway = S.clothSway * 0.22;

        bctx.fillStyle = skin.tieShade;
        fillQuad(
          bctx,
          tieX - 2.6, tieY - 1.5,
          tieX + 3.0, tieY - 1.5,
          tieX + 2.0, tieY + 3.8,
          tieX - 1.6, tieY + 3.8,
          0
        );

        bctx.fillStyle = skin.tieBase;
        fillPent(
          bctx,
          tieX - 1.5, tieY + 3.2,
          tieX + 2.0, tieY + 3.2,
          vxTip + 1.8 + tSway, vyTip - 1.2,
          vxTip - 0.3 + tSway, vyTip + 3.2,
          vxTip - 2.5 + tSway, vyTip - 1.2,
          0
        );

        bctx.fillStyle = skin.tieLight;
        fillQuad(
          bctx,
          tieX + 0.2, tieY + 4.0,
          tieX + 1.4, tieY + 4.0,
          vxTip + 0.8 + tSway, vyTip - 4.0,
          vxTip - 0.2 + tSway, vyTip - 4.0,
          0
        );

        // 5. Lapela escura + pin dourado-verde na lapela + botões
        bctx.fillStyle = skin.suitLapel;
        fillQuad(
          bctx,
          vxTopL - 2.0, vyTop + 1.0,
          vxTopL - 7.5, vyTop + 12.0,
          vxTopL - 3.8, vyTop + 14.5,
          vxTip - 1.5, vyTip + 1.0,
          0
        );

        const pinX = vxTopL - 3.4;
        const pinY = vyTop + 11.8;
        bctx.fillStyle = skin.pinGold;
        fillEllipse(bctx, pinX, pinY, 2.7, 1.8, -0.35);
        bctx.fillStyle = skin.pinGreen;
        fillCircle(bctx, pinX, pinY, 0.95);

        bctx.fillStyle = skin.suitShade;
        fillCircle(bctx, S.waist.x + 6.5, S.waist.y + 8.5, 1.6);
        fillCircle(bctx, S.waist.x + 6.0, S.waist.y + 15.8, 1.6);

        // 6. Rosto e cabelo (Luly de terno ou Biro!)
        if (skin.isLuly) {
          this._drawLulyFaceAndBeard(bctx, skin);
        } else {
          this._drawBiroSuitFaceAndHair(bctx, skin);
        }
      } else if (skin.hasBurka) {
        // FATIMA COMBATE: Burca azul-celeste plissada em cel-shading limpo (zero linhas pretas internas!)
        const sway = S.clothSway * 0.9;
        const hx = S.head.x;
        const hy = S.head.y;
        bctx.fillStyle = skin.shirtBase;
        bctx.fillRect(-160, -240, 320, 320);

        // Sombra traseira volumosa + pregas verticais suaves acompanhando o movimento
        bctx.fillStyle = skin.shirtShade;
        fillEllipse(bctx, S.chestL.x - 16, S.pelvis.y + 18, 22, 92, -0.06);
        fillQuad(bctx, S.chestL.x - 2, S.chestL.y + 14, S.chestL.x + 6, S.chestL.y + 14, S.llE.x + 4 + sway * 0.7, S.llE.y + 10, S.llE.x - 5 + sway * 0.7, S.llE.y + 10, 0);
        fillQuad(bctx, S.chestR.x + 1, S.chestR.y + 18, S.chestR.x + 9, S.chestR.y + 18, S.rlE.x - 4 + sway * 0.8, S.rlE.y + 10, S.rlE.x - 12 + sway * 0.8, S.rlE.y + 10, 0);

        // Brilho cel-shaded no topo da cabeça e ombro iluminado
        bctx.fillStyle = skin.shirtLight;
        fillEllipse(bctx, hx + 3, hy - 15, 11.5, 4.2, -0.14);
        fillEllipse(bctx, S.chestR.x + 8, S.chestR.y + 12, 6.5, 22, -0.08);

        // Barra inferior suave da burca (sombreamento sutil na bainha, sem bloco preto recortado!)
        const burkaHemY = Math.max(S.llE.y, S.rlE.y) + 2;
        bctx.fillStyle = skin.shirtTrim;
        bctx.fillRect(-140, burkaHemY, 280, 18);

        // Telinha bordada retangular dos olhos alinhada à cabeça
        bctx.save();
        bctx.translate(hx, hy);
        bctx.rotate(S.headTilt * 0.65);
        bctx.fillStyle = '#1b2d52';
        drawRoundedRect(bctx, 2.5, -4.5, 15.0, 9.2, 2.8);
        bctx.fill();
        bctx.strokeStyle = '#8ec2ff';
        bctx.lineWidth = 1.1;
        bctx.beginPath();
        bctx.moveTo(6.2, -4.2); bctx.lineTo(6.2, 4.4);
        bctx.moveTo(10.0, -4.2); bctx.lineTo(10.0, 4.4);
        bctx.moveTo(13.8, -4.2); bctx.lineTo(13.8, 4.4);
        bctx.moveTo(2.8, 0.1); bctx.lineTo(17.2, 0.1);
        bctx.stroke();
        bctx.restore();
      } else if (skin.hasDress) {
        // FATIMA TRAJE TRADICIONAL AFEGÃO: Vestido carmim ricamente bordado com dourado e azul-royal!
        const neckLineY = S.neck.y + 4.5;
        const sway = S.clothSway * 0.8;
        bctx.fillStyle = skin.shirtBase;
        bctx.fillRect(-160, neckLineY, 320, 260);
        bctx.fillStyle = skin.shirtShade;
        fillEllipse(bctx, S.chestL.x - 14, S.pelvis.y + 12, 18, 76, -0.05);
        // Pregas sutis da saia
        fillQuad(bctx, S.pelvis.x - 2, S.pelvis.y + 4, S.pelvis.x + 5, S.pelvis.y + 4, S.llE.x + 8 + sway * 0.7, S.llE.y + 4, S.llE.x + sway * 0.7, S.llE.y + 4, 0);

        // Peitoral tradicional bordado geométrico (dourado + azul royal)
        const cx = (S.chestL.x + S.chestR.x) * 0.5 + 3;
        const cy = (S.chestL.y + S.chestR.y) * 0.5 + 2;
        bctx.fillStyle = skin.shirtTrim;
        drawRoundedRect(bctx, cx - 12, neckLineY + 2, 24, 21, 3);
        bctx.fill();
        bctx.fillStyle = skin.pantsBase;
        drawRoundedRect(bctx, cx - 9, neckLineY + 5, 18, 15, 2);
        bctx.fill();
        bctx.fillStyle = skin.shirtTrim;
        fillCircle(bctx, cx, neckLineY + 12.5, 3.0);

        // Faixa dourada na cintura + detalhes na barra da saia
        bctx.fillStyle = skin.shirtTrim;
        bctx.fillRect(-55, S.waist.y + 7, 110, 5.2);
        const hemY = lerp(S.pelvis.y, Math.max(S.llE.y, S.rlE.y) + 4, 0.90) - 9;
        bctx.fillStyle = skin.pantsBase;
        bctx.fillRect(-120, hemY, 240, 14);
        bctx.fillStyle = skin.shirtTrim;
        for (let i = -3; i <= 3; i++) {
          fillCircle(bctx, S.pelvis.x + i * 11 + sway * 0.7, hemY + 5.5, 2.5);
        }

        this._drawShoeDetails(
          bctx, S.llE.x, S.llE.y, S.llFootAngle, S.llFootScale,
          skin.shoeBase, skin.shoeShade, skin.shoeAccent, skin.shoeSole, false, true, skin
        );
        this._drawFatimaFaceAndHair(bctx, skin);
      } else if (skin.hasTrenchCoat) {
        // FATIMA VITÓRIA NOVAIORQUINA: Trench coat camel + gola alta/calça preta + cinto com fivela dourada!
        const neckLineY = S.neck.y + 3.5;
        const coatHemY = lerp(S.pelvis.y, Math.max(S.llE.y, S.rlE.y), 0.62);

        // Calça slim preta abaixo do casaco
        bctx.fillStyle = skin.pantsBase;
        bctx.fillRect(-160, coatHemY - 4, 320, 260);
        bctx.fillStyle = skin.pantsShade;
        fillBallBridge(bctx, S.llM.x - 5.2, S.llM.y + 1, 5.4, S.llE.x - 4.4, S.llE.y + 1, 3.8, 0);

        // Trench coat camel estruturado
        bctx.fillStyle = skin.shirtBase;
        bctx.fillRect(-140, neckLineY, 280, coatHemY - neckLineY + 2);
        bctx.fillStyle = skin.shirtShade;
        fillEllipse(bctx, S.chestL.x - 12, S.waist.y + 10, 15, 42, -0.06);
        bctx.fillStyle = skin.shirtLight;
        fillEllipse(bctx, S.chestR.x + 4, S.chestR.y - 4, 6.2, 2.8, 0.22);

        // Gola alta preta moderna aberta no centro
        const cx = (S.chestL.x + S.chestR.x) * 0.5 + 3.5;
        bctx.fillStyle = skin.shirtTrim;
        bctx.fillRect(cx - 5.5, neckLineY - 2, 11, coatHemY - neckLineY + 2);

        // Cinto preto na cintura + fivela dourada
        bctx.fillStyle = skin.shirtTrim;
        bctx.fillRect(-60, S.waist.y + 5, 120, 6.2);
        bctx.fillStyle = skin.pantsWaist;
        drawRoundedRect(bctx, cx - 4.5, S.waist.y + 4, 9, 8.2, 1.5);
        bctx.fill();

        this._drawShoeDetails(
          bctx, S.llE.x, S.llE.y, S.llFootAngle, S.llFootScale,
          skin.shoeBase, skin.shoeShade, skin.shoeAccent, skin.shoeSole, false, true, skin
        );
        this._drawFatimaFaceAndHair(bctx, skin);
      } else {
        const waistLineY = S.pelvis.y - (skin.bellyBoost ? 1.5 : skin.hasShirt ? 6.5 : 10.5);
        if (skin.hasShirt) {
          const neckLineY = S.neck.y + 4.5;
          bctx.fillStyle = skin.shirtBase;
          bctx.fillRect(-100, neckLineY, 200, waistLineY - neckLineY + 4);
          bctx.fillStyle = skin.shirtShade;
          fillEllipse(bctx, S.chestL.x - 10, S.chestL.y + 8, 13, 28, -0.06);
          if (skin.hasUniform) {
            // Farda do Exército do Luly: bolsos militares, gola, botões e estrelas douradas!
            bctx.fillStyle = skin.shirtShade;
            bctx.fillRect(S.chestL.x - 4, S.chestL.y + 5, 11, 12);
            bctx.fillRect(S.chestR.x - 1, S.chestR.y + 5, 11, 12);
            bctx.fillStyle = '#f7c33c';
            drawFivePointStar(bctx, S.chestL.x + 2, S.neck.y + 9, 3.6, 1.5); bctx.fill();
            drawFivePointStar(bctx, S.chestR.x + 4, S.neck.y + 9, 3.6, 1.5); bctx.fill();
            bctx.fillStyle = '#1b1d24';
            bctx.fillRect(S.chestR.x - 2, S.chestR.y + 1, 13, 4.2);
          } else if (skin.bellyBoost) {
            // Luly: sombra suave sob a barriguinha + colarinho aberto limpo + botões discretos (zero mancha rosa!)
            bctx.fillStyle = skin.shirtShade;
            fillEllipse(bctx, S.waist.x + 7, waistLineY - 2, 16, 6.2, 0.06);
            bctx.fillStyle = skin.shirtLight;
            fillEllipse(bctx, S.chestR.x + 3.0, S.chestR.y - 5.5, 5.8, 2.4, 0.24);
            // Triângulo discreto da gola aberta + colarinho
            bctx.fillStyle = baseSkin;
            bctx.beginPath();
            bctx.moveTo(S.neck.x - 2.0, neckLineY - 1);
            bctx.lineTo(S.neck.x + 9.5, neckLineY - 1);
            bctx.lineTo(S.neck.x + 4.5, neckLineY + 8.5);
            bctx.closePath();
            bctx.fill();
            bctx.fillStyle = skin.shirtShade;
            fillCircle(bctx, S.chestR.x + 1.5, S.chestR.y + 9, 1.4);
            fillCircle(bctx, S.waist.x + 9.5, S.waist.y + 3, 1.4);
            fillCircle(bctx, S.waist.x + 10.5, S.waist.y + 12, 1.4);
          } else if (skin.isTrackJacket) {
            // Mallipe Red: Jaqueta esportiva anos 80 aberta com camiseta branca central e listras nos ombros!
            const cx = (S.chestL.x + S.chestR.x) * 0.5 + 3.5;
            bctx.fillStyle = skin.shirtTrim;
            bctx.fillRect(cx - 5.2, neckLineY, 10.4, waistLineY - neckLineY + 4);
            bctx.fillStyle = '#d4dbe8';
            bctx.fillRect(cx - 5.2, neckLineY, 2.4, waistLineY - neckLineY + 4);
            // Friso esportivo branco no colarinho e na barra da jaqueta
            bctx.fillStyle = skin.shirtTrim;
            bctx.fillRect(-60, waistLineY - 4.2, 120, 4.2);
            fillEllipse(bctx, S.chestR.x + 3.5, S.chestR.y - 5.5, 5.6, 2.2, 0.24);
          } else if (skin.isPolo) {
            // Mallipe White: Polo branca anos 80 com gola azul-petróleo!
            bctx.fillStyle = skin.shirtTrim;
            bctx.beginPath();
            bctx.moveTo(S.neck.x - 8, neckLineY - 1);
            bctx.lineTo(S.neck.x + 12, neckLineY - 1);
            bctx.lineTo(S.neck.x + 5, neckLineY + 9.5);
            bctx.closePath();
            bctx.fill();
            bctx.fillStyle = skin.shirtTrim;
            fillCircle(bctx, S.chestR.x + 1, S.chestR.y + 4, 2.5);
          } else {
            // Janeral Base: Camisa verde-amarela genérica com gola V verde + faixa lateral verde elegante!
            bctx.fillStyle = skin.shirtLight;
            fillEllipse(bctx, S.chestR.x + 3.2, S.chestR.y - 5.5, 5.8, 2.4, 0.25);
            bctx.fillStyle = skin.shirtTrim;
            // Gola V verde
            bctx.beginPath();
            bctx.moveTo(S.neck.x - 6.5, neckLineY - 1);
            bctx.lineTo(S.neck.x + 12.5, neckLineY - 1);
            bctx.lineTo(S.neck.x + 5.0, neckLineY + 11.5);
            bctx.closePath();
            bctx.fill();
            bctx.fillStyle = baseSkin;
            bctx.beginPath();
            bctx.moveTo(S.neck.x - 2.5, neckLineY - 1);
            bctx.lineTo(S.neck.x + 9.0, neckLineY - 1);
            bctx.lineTo(S.neck.x + 4.5, neckLineY + 6.5);
            bctx.closePath();
            bctx.fill();
            // Detalhe verde na barra da camisa
            bctx.fillStyle = skin.shirtTrim;
            bctx.fillRect(-70, waistLineY - 4.5, 140, 4.5);
          }
        } else {
          bctx.fillStyle = shadeSkin;
          bctx.globalAlpha = 0.55;
          fillEllipse(bctx, S.chestR.x + 1.5, S.chestR.y + 6.2, 6.2, 2.3, -0.06);
          fillEllipse(bctx, S.chestL.x + 2.2, S.chestL.y + 7.0, 5.8, 2.2, 0.08);
          fillEllipse(bctx, S.waist.x - 3.2, S.waist.y + 2.5, 4.2, 8.5, 0.12);
          bctx.globalAlpha = 1;

          bctx.fillStyle = lightSkin;
          fillEllipse(bctx, S.chestR.x + 3.6, S.chestR.y - 6.0, 5.8, 2.5, 0.28);
        }

        if (skin.hasShorts) {
          // Short esportivo anos 80 + pernas bronzeadas articuladas + meias listradas!
          bctx.fillStyle = skin.pantsBase;
          bctx.fillRect(-100, waistLineY, 200, S.pelvis.y - waistLineY + 14);
          bctx.fillStyle = skin.pantsShade;
          fillEllipse(bctx, S.pelvis.x - 13, S.pelvis.y + 5, 13.5, 18, 0.14);
          bctx.fillStyle = shadeSkin;
          fillBallBridge(bctx, S.llS.x - 6.5, S.llS.y + 1, 6.5, S.llM.x - 5.2, S.llM.y + 1, 4.8, 0);
          fillBallBridge(bctx, S.llM.x - 4.8, S.llM.y + 1, 4.8, S.llE.x - 4.0, S.llE.y + 1, 3.4, 0);
          this._drawShortsAndSocksOnLeg(bctx, S.llS, S.llM, S.llE, skin, false);
        } else {
          bctx.fillStyle = skin.pantsBase;
          bctx.fillRect(-160, waistLineY, 320, 260);
          bctx.fillStyle = skin.pantsWaist;
          bctx.fillRect(-75, waistLineY - 2, 150, 4.8);

          bctx.fillStyle = skin.pantsShade;
          fillEllipse(bctx, S.pelvis.x - 13, S.pelvis.y + 5, 13.5, 22, 0.14);
          fillBallBridge(bctx, S.llS.x - 6.8, S.llS.y + 1, 7.5, S.llM.x - 5.6, S.llM.y + 1, 5.4, 0);
          fillBallBridge(bctx, S.llM.x - 5.2, S.llM.y + 1, 5.4, S.llE.x - 4.4, S.llE.y + 1, 3.8, 0);

          bctx.fillStyle = skin.pantsStripe;
          fillBallBridge(bctx, S.llS.x - 1.5, S.llS.y + 2, 2.5, S.llM.x - 1.0, S.llM.y + 2, 2.2, 0);
          fillBallBridge(bctx, S.llM.x - 1.0, S.llM.y + 2, 2.2, S.llE.x - 0.5, S.llE.y - 2, 1.8, 0);
        }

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
          false,
          false,
          skin
        );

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
          fillEllipse(bctx, S.head.x - 12.5, S.head.y + 1.5, 11.5, 20.5, -0.10);
          fillQuad(
            bctx,
            S.head.x - 12, S.head.y + 10.5,
            S.head.x + 13, S.head.y + 7.0,
            S.neck.x + 10, S.neck.y + 9.0,
            S.neck.x - 12, S.neck.y + 5.5,
            0
          );

          bctx.fillStyle = skin.maskLight;
          fillEllipse(bctx, S.head.x + 2.8, S.head.y - 12.2, 9.0, 3.4, -0.16);
        } else if (skin.isLuly) {
          this._drawLulyFaceAndBeard(bctx, skin);
        } else if (skin.isJaneral) {
          this._drawJaneralFaceAndHair(bctx, skin);
        } else if (skin.isMallipe) {
          this._drawMallipeFaceAndHair(bctx, skin);
        } else {
          bctx.fillStyle = shadeSkin;
          fillEllipse(bctx, S.head.x - 12.5, S.head.y + 2, 11, 19, -0.10);
          bctx.fillStyle = skin.hairBase;
          fillEllipse(bctx, S.head.x - 3.5, S.head.y - 11.5, 18.2, 10.5, -0.18);
          fillEllipse(bctx, S.head.x - 13.8, S.head.y - 2.0, 7.8, 12.5, 0.10);
          bctx.fillStyle = skin.hairLight;
          fillEllipse(bctx, S.head.x + 1.2, S.head.y - 13.4, 8.2, 2.8, -0.15);
          bctx.fillStyle = skin.headband;
          fillQuad(
            bctx,
            S.head.x - 16.5, S.head.y - 7.4,
            S.head.x + 17.5, S.head.y - 5.6,
            S.head.x + 17.5, S.head.y - 2.0,
            S.head.x - 16.5, S.head.y - 3.2,
            0
          );
        }
      }
    }

    S.laS_sh.x = S.laS.x + 2.2;       S.laS_sh.y = S.laS.y + 3.0;       S.laS_sh.r = S.laS.r * 0.90;
    S.laM_sh.x = S.laM.x + 2.2;       S.laM_sh.y = S.laM.y + 3.0;       S.laM_sh.r = S.laM.r * 0.94;
    S.laFore_sh.x = S.laFore.x + 2.5; S.laFore_sh.y = S.laFore.y + 3.0; S.laFore_sh.r = S.laFore.r * 0.94;
    S.laE_sh.x = S.laE.x + 2.8;       S.laE_sh.y = S.laE.y + 3.0;       S.laE_sh.r = S.laE.r * 0.94;

    bctx.fillStyle = (!isFlash && skin.hasSuit) ? skin.suitShade : deepSkin;
    bctx.globalAlpha = 0.34;
    fillMocoArm(bctx, S.laS_sh, S.laM_sh, S.laFore_sh, S.laE_sh, 0.8);
    if (!S.showSignL) {
      fillAnatomicFist(bctx, S.laE.x + 4.8, S.laE.y + 2.2, S.laFistAngle, S.laFistScale * 0.95, 0.8);
    }
    bctx.globalAlpha = 1;
    bctx.restore();

    // C) BRAÇO ESQUERDO (próximo)
    actx.clearRect(0, 0, BUF_W, BUF_H);
    actx.save();
    actx.translate(BUF_OX, BUF_OY);
    actx.globalCompositeOperation = 'source-over';
    actx.fillStyle = !isFlash
      ? skin.hasSuit ? skin.suitBase : skin.hasLongSleeve ? skin.shirtBase : baseSkin
      : baseSkin;
    this._fillNearArm(actx, 0);

    actx.globalCompositeOperation = 'source-atop';
    actx.fillStyle = !isFlash
      ? skin.hasSuit ? skin.suitShade : skin.hasLongSleeve ? skin.shirtShade : shadeSkin
      : shadeSkin;
    fillBallBridge(actx, S.laS.x - 3, S.laS.y + 4, S.laS.r * 0.72, S.laM.x - 3, S.laM.y + 4, S.laM.r * 0.76, 0.04);
    fillBallBridge(actx, S.laM.x - 1.5, S.laM.y + 4, S.laM.r * 0.70, S.laE.x, S.laE.y + 4.2, S.laE.r * 0.76, 0.04);

    if (!isFlash && (skin.hasSuit || skin.hasLongSleeve)) {
      if (!skin.hasBurka) {
        const laAng = Math.atan2(S.laE.y - S.laM.y, S.laE.x - S.laM.x);
        actx.save();
        actx.translate(S.laE.x, S.laE.y);
        actx.rotate(laAng);
        if (skin.hasSuit) {
          actx.fillStyle = skin.shirtBase;
          actx.fillRect(-9.2, -7.5, 5.6, 15);
        } else if (skin.hasDress && skin.shirtTrim) {
          actx.fillStyle = skin.shirtTrim;
          actx.fillRect(-8.0, -7.5, 4.4, 15);
        }
        actx.fillStyle = baseSkin;
        actx.fillRect(-3.6, -11, 24, 22);
        if (skin.hasSuit && skin.watchBand) {
          actx.fillStyle = skin.watchBand;
          actx.fillRect(-5.0, -6.5, 2.9, 13);
          actx.fillStyle = skin.watchRim;
          fillEllipse(actx, -3.6, -1.2, 3.1, 3.7, 0);
          actx.fillStyle = skin.watchDial;
          fillEllipse(actx, -3.4, -1.2, 2.1, 2.6, 0);
        }
        actx.restore();
      }
      if (skin.isTrackJacket && skin.shirtTrim) {
        // Listrinha esportiva branca ao longo da manga vermelha da jaqueta anos 80!
        actx.fillStyle = skin.shirtTrim;
        fillBallBridge(actx, S.laS.x + 1, S.laS.y - 4.2, 2.0, S.laM.x + 1, S.laM.y - 4.0, 1.8, 0);
      }
    } else if (!isFlash && skin.hasShortSleeve) {
      this._drawShortSleeveOnArm(actx, S.laS, S.laM, skin.shirtBase, skin.shirtTrim);
      actx.fillStyle = lightSkin;
      fillEllipse(actx, (S.laM.x + S.laE.x) * 0.5 + 1.0, (S.laM.y + S.laE.y) * 0.5 - 3.0, 5.4, 1.8, -0.18);
    } else {
      actx.fillStyle = lightSkin;
      fillEllipse(actx, (S.laM.x + S.laE.x) * 0.5 + 1.0, (S.laM.y + S.laE.y) * 0.5 - 3.0, 5.4, 1.8, -0.18);
    }
    actx.restore();

    // D) COMPOSIÇÃO FINAL NO CANVAS PRINCIPAL
    targetCtx.save();
    targetCtx.scale(MODEL_SCALE * S.squashX * S.spinFlip, MODEL_SCALE * S.squashY);

    if (S.bodyRot) {
      targetCtx.translate(S.bodyPivotX, S.bodyPivotY);
      targetCtx.rotate(S.bodyRot);
      targetCtx.translate(-S.bodyPivotX, -S.bodyPivotY);
    }

    // Bandeira da Palestina erguida na mão direita durante o especial FAZ O L
    if (S.showHoldFlag) {
      drawPalestineFlag(targetCtx, S.raE.x + 4, S.raE.y - 6, 86, 72, 42, tick, 1, skin.outline);
    }

    // Granada vermelha com estrela branca aos pés no startup do ↓ + SP
    if (S.showGrenade) {
      drawRedStarGrenade(targetCtx, 10, -14, tick, skin.outline);
    }

    // PASSADA 1: SILHUETA EXTERNA ÚNICA
    targetCtx.fillStyle = skin.outline;
    this._fillFarLeg(targetCtx, skin, pad);
    this._fillFarArm(targetCtx, pad);
    this._fillCoreBody(targetCtx, skin, pad);
    this._fillNearArm(targetCtx, pad);

    // PASSADA 2: LADO DISTANTE
    targetCtx.drawImage(this.farBuf, -BUF_OX, -BUF_OY);

    // PASSADA 3: CORPO + ROUPA/BALACLAVA + ÓCULOS/ROSTO
    targetCtx.drawImage(this.bodyBuf, -BUF_OX, -BUF_OY);
    if (skin.hasShades) {
      this._drawPaulistaShades(targetCtx, skin, tick);
    } else if (skin.hasStarGlasses) {
      this._drawStarGlasses(targetCtx, skin);
    } else if (!skin.hasSuit && !skin.isLuly && !skin.isJaneral && !skin.isMallipe && !skin.isFatima) {
      this._drawBiroFace(targetCtx, skin);
    }
    if (skin.hasPanamaHat && !fighter.hatThrown) {
      this._drawPanamaHat(targetCtx, skin);
    }
    if (skin.hasTrenchCoat && fighter.state === 'VICTORY') {
      targetCtx.save();
      targetCtx.textAlign = 'center';
      targetCtx.font = '900 italic 14px system-ui, sans-serif';
      targetCtx.lineWidth = 4.5;
      targetCtx.strokeStyle = skin.outline;
      targetCtx.strokeText('MY NAME IS FATIMA. I AM NOT BIBI', 0, -214);
      targetCtx.fillStyle = '#f7c33c';
      targetCtx.fillText('MY NAME IS FATIMA. I AM NOT BIBI', 0, -214);
      targetCtx.restore();
    }

    // PASSADA 4: BRAÇO ESQUERDO
    targetCtx.drawImage(this.nearArmBuf, -BUF_OX, -BUF_OY);

    // Mãozona fazendo HANG LOOSE (Pose de Vitória do Luly!)
    if (S.showHangLoose) {
      this._drawHangLooseHand(targetCtx, skin, tick);
    }

    // Mãozona simples fazendo o "L" (estilo Fiona Staples / luva de estádio) encaixada direto no pulso!
    if (S.showSignL && this.handLImg && this.handLImg._ready) {
      const hW = 58;
      const hH = 80;
      targetCtx.save();
      targetCtx.translate(S.laE.x + 1, S.laE.y + 6);
      targetCtx.rotate(-0.08 + Math.sin(tick * 0.34) * 0.06);
      // Pulso (base ~91% da altura, centro ~30% da largura) ancora exato no final do antebraço!
      targetCtx.drawImage(this.handLImg, -hW * 0.30, -hH * 0.91, hW, hH);
      targetCtx.restore();
    }

    // VFX de estrela branca + labareda vermelha no punho do SHORYUKEN! (→ + SP)
    if (S.shoryuAura) {
      targetCtx.fillStyle = 'rgba(217, 28, 43, 0.56)';
      fillEllipse(targetCtx, S.laE.x + 2, S.laE.y - 2, 26, 40, -0.10);
      targetCtx.fillStyle = '#e52432';
      fillEllipse(targetCtx, S.laE.x + 2, S.laE.y - 4, 17, 28, -0.10);
      drawFivePointStar(targetCtx, S.laE.x + 2, S.laE.y - 8, 16, 6.6);
      targetCtx.fillStyle = '#ffffff';
      targetCtx.fill();
      targetCtx.lineWidth = 2.4;
      targetCtx.lineJoin = 'round';
      targetCtx.strokeStyle = skin.outline;
      targetCtx.stroke();
    }

    // VFX de redemoinho vermelho + estrela branca no TATSUMAKI! (← + SP)
    if (S.tatsuVortex) {
      const pulse = Math.sin(tick * 0.9) * 8;
      targetCtx.strokeStyle = 'rgba(229, 36, 50, 0.88)';
      targetCtx.lineWidth = 7;
      targetCtx.lineCap = 'round';
      targetCtx.beginPath();
      targetCtx.ellipse(0, -96, 82 + pulse, 16, 0, -0.3, Math.PI * 1.1);
      targetCtx.stroke();
      targetCtx.strokeStyle = 'rgba(255, 255, 255, 0.92)';
      targetCtx.lineWidth = 4;
      targetCtx.beginPath();
      targetCtx.ellipse(0, -82, 64 - pulse * 0.6, 13, 0, Math.PI * 0.6, Math.PI * 1.9);
      targetCtx.stroke();

      drawFivePointStar(targetCtx, S.rlE.x + 6, S.rlE.y - 2, 14, 5.8);
      targetCtx.fillStyle = '#ffffff';
      targetCtx.fill();
      targetCtx.lineWidth = 2.2;
      targetCtx.lineJoin = 'round';
      targetCtx.strokeStyle = skin.outline;
      targetCtx.stroke();
    }

    targetCtx.restore();
  }
}
