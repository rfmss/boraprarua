// Bora Pra Rua — Gerador de Texturas 2D HQ (Fiona Staples × Capcom)
// Pinta rosto expressivo em 6 expressões, bordado tradicional afegão em carmim/ouro,
// tecido plissado azul-cobalto com barra floral dourada e trench coat novaiorquino.

import * as THREE from './vendor/three.module.min.js';

function makeCanvasTexture(canvas) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Gera a textura facial 2D HQ (512x512) mapeada na face frontal da cabeça.
 * UV frontal: u=0.5 centro horizontal (olhos ~0.35 e ~0.65), v=0.52 altura dos olhos.
 */
export function createFatimaFaceTexture(expression = 'determined') {
  const S = 512;
  const c = document.createElement('canvas');
  c.width = S;
  c.height = S;
  const g = c.getContext('2d');

  // 1. Pele oliva quente (base fiel ao assets/fatima-closeup.webp)
  g.fillStyle = '#e7b48b';
  g.fillRect(0, 0, S, S);

  // Sombra suave sob a franja (topo da testa)
  const topGrad = g.createLinearGradient(0, 0, 0, S * 0.28);
  topGrad.addColorStop(0, 'rgba(135, 72, 48, 0.30)');
  topGrad.addColorStop(1, 'rgba(135, 72, 48, 0.0)');
  g.fillStyle = topGrad;
  g.fillRect(0, 0, S, S * 0.28);

  // Blush pêssego quente nas bochechas
  for (const cx of [S * 0.30, S * 0.70]) {
    const blush = g.createRadialGradient(cx, S * 0.59, 4, cx, S * 0.59, 46);
    blush.addColorStop(0, 'rgba(218, 108, 86, 0.34)');
    blush.addColorStop(1, 'rgba(218, 108, 86, 0.0)');
    g.fillStyle = blush;
    g.beginPath();
    g.arc(cx, S * 0.59, 46, 0, Math.PI * 2);
    g.fill();
  }

  // Nariz delicado de quadrinho (pequeno traço sombra + pontinho de luz)
  g.strokeStyle = '#9c5c40';
  g.lineWidth = 4.5;
  g.lineCap = 'round';
  g.beginPath();
  g.moveTo(S * 0.508, S * 0.555);
  g.quadraticCurveTo(S * 0.522, S * 0.592, S * 0.494, S * 0.605);
  g.stroke();

  g.fillStyle = 'rgba(255, 236, 214, 0.55)';
  g.beginPath();
  g.ellipse(S * 0.495, S * 0.578, 5, 11, -0.1, 0, Math.PI * 2);
  g.fill();

  // Helper de olho amendoado estilo Fiona Staples / fatima-closeup
  const drawEye = (cx, cy, dir, mode) => {
    g.save();
    g.translate(cx, cy);
    g.scale(dir, 1);

    if (mode === 'hurt_wince') {
      // Careta > < de dor forte
      g.strokeStyle = '#1b1116';
      g.lineWidth = 10;
      g.lineCap = 'round';
      g.lineJoin = 'round';
      g.beginPath();
      g.moveTo(-26, -16);
      g.lineTo(18, 2);
      g.lineTo(-24, 18);
      g.stroke();
      g.restore();
      return;
    }

    if (mode === 'victory') {
      // Olhos radiantes sorridentes (arco alegre com cílios longos estilo closeup)
      g.strokeStyle = '#1a1016';
      g.lineWidth = 11;
      g.lineCap = 'round';
      g.beginPath();
      g.moveTo(-34, 6);
      g.quadraticCurveTo(0, -24, 34, 4);
      g.stroke();
      // Cílios puxados
      g.lineWidth = 6.5;
      g.beginPath();
      g.moveTo(28, -1);
      g.lineTo(44, -10);
      g.moveTo(22, -7);
      g.lineTo(36, -18);
      g.stroke();
      g.restore();
      return;
    }

    const openY = mode === 'hurt_scream' ? 34 : (mode === 'fierce' ? 24 : 29);

    // Esclera branca levemente quente (olhos maiores e expressivos estilo fatima-closeup!)
    g.fillStyle = '#fff9f4';
    g.beginPath();
    g.moveTo(-42, 5);
    g.quadraticCurveTo(0, -openY - 8, 44, -3);
    g.quadraticCurveTo(12, openY + 4, -42, 5);
    g.closePath();
    g.fill();

    // Íris castanho-âmbar rica (estilo HQ)
    const irisR = mode === 'hurt_scream' ? 16 : 26;
    const irisX = mode === 'hurt_scream' ? 2 : 4;
    const irisY = mode === 'hurt_scream' ? 1 : -1;

    g.save();
    g.clip();
    const irisGrad = g.createRadialGradient(irisX, irisY + 7, 4, irisX, irisY, irisR);
    irisGrad.addColorStop(0, '#9a5828');
    irisGrad.addColorStop(0.62, '#4a2313');
    irisGrad.addColorStop(1, '#1a0b09');
    g.fillStyle = irisGrad;
    g.beginPath();
    g.arc(irisX, irisY, irisR, 0, Math.PI * 2);
    g.fill();

    // Pupila
    g.fillStyle = '#11090c';
    g.beginPath();
    g.arc(irisX, irisY - 1, irisR * 0.44, 0, Math.PI * 2);
    g.fill();

    // Sombra superior da pálpebra sobre a íris
    g.fillStyle = 'rgba(26, 12, 22, 0.32)';
    g.fillRect(-48, -openY - 10, 96, openY * 0.52);

    // Dois brilhos nítidos de quadrinho (catchlights)
    g.fillStyle = '#ffffff';
    g.beginPath();
    g.arc(irisX - 8, irisY - 8, 7.2, 0, Math.PI * 2);
    g.fill();
    g.beginPath();
    g.arc(irisX + 9, irisY + 6, 3.6, 0, Math.PI * 2);
    g.fill();
    g.restore();

    // Delineado superior espesso + cílios marcantes (marca registrada do closeup!)
    g.strokeStyle = '#150b12';
    g.lineWidth = 13.5;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(-44, 5);
    g.quadraticCurveTo(0, -openY - 9, 46, -5);
    g.stroke();

    // Puxadinho de cílios
    g.lineWidth = 7.5;
    g.beginPath();
    g.moveTo(38, -6);
    g.lineTo(54, -18);
    g.moveTo(30, -12);
    g.lineTo(44, -25);
    g.stroke();

    // Dobra da pálpebra
    g.strokeStyle = '#9c5a3f';
    g.lineWidth = 3.8;
    g.beginPath();
    g.moveTo(-30, -openY - 12);
    g.quadraticCurveTo(2, -openY - 24, 34, -openY - 11);
    g.stroke();

    // Linha inferior sutil
    g.strokeStyle = '#3b1e1b';
    g.lineWidth = 4.2;
    g.beginPath();
    g.moveTo(-30, 11);
    g.quadraticCurveTo(4, openY - 1, 34, 6);
    g.stroke();

    g.restore();
  };

  // Olho esquerdo e direito
  drawEye(S * 0.335, S * 0.505, -1, expression);
  drawEye(S * 0.665, S * 0.505, 1, expression);

  // Sobrancelhas expressivas (castanho bem escuro)
  const drawBrow = (cx, dir) => {
    g.save();
    g.translate(cx, S * 0.398);
    g.scale(dir, 1);
    g.strokeStyle = '#22110d';
    g.lineWidth = 12.5;
    g.lineCap = 'round';
    g.beginPath();
    if (expression === 'fierce' || expression === 'shout') {
      g.moveTo(-36, 10);
      g.quadraticCurveTo(2, -5, 40, -16);
    } else if (expression === 'hurt_wince' || expression === 'hurt_scream') {
      g.moveTo(-34, -12);
      g.quadraticCurveTo(4, -2, 36, 10);
    } else if (expression === 'victory') {
      g.moveTo(-36, -5);
      g.quadraticCurveTo(2, -19, 38, -5);
    } else {
      // Determinada
      g.moveTo(-36, 4);
      g.quadraticCurveTo(4, -12, 40, -7);
    }
    g.stroke();
    g.restore();
  };
  drawBrow(S * 0.335, -1);
  drawBrow(S * 0.665, 1);

  // Boca expressiva (lábios naturais cor-de-rosa-terracota)
  const mx = S * 0.5;
  const my = S * 0.688;
  g.lineCap = 'round';
  g.lineJoin = 'round';

  if (expression === 'shout' || expression === 'hurt_scream') {
    g.fillStyle = '#6e1925';
    g.strokeStyle = '#240f14';
    g.lineWidth = 5;
    g.beginPath();
    g.ellipse(mx, my + 4, 24, 20, 0, 0, Math.PI * 2);
    g.fill();
    g.stroke();
    // Dentes superiores brancos
    g.fillStyle = '#fff9f2';
    g.fillRect(mx - 15, my - 12, 30, 9);
    // Língua
    g.fillStyle = '#c94c5b';
    g.beginPath();
    g.ellipse(mx, my + 14, 14, 7, 0, 0, Math.PI * 2);
    g.fill();
  } else if (expression === 'fierce') {
    // Dentes cerrados determinados
    g.fillStyle = '#fff9f2';
    g.strokeStyle = '#240f14';
    g.lineWidth = 5;
    g.beginPath();
    g.moveTo(mx - 24, my - 2);
    g.quadraticCurveTo(mx, my - 8, mx + 26, my - 4);
    g.quadraticCurveTo(mx + 22, my + 14, mx, my + 12);
    g.quadraticCurveTo(mx - 20, my + 14, mx - 24, my - 2);
    g.closePath();
    g.fill();
    g.stroke();
  } else if (expression === 'hurt_wince') {
    g.strokeStyle = '#240f14';
    g.lineWidth = 6.5;
    g.beginPath();
    g.moveTo(mx - 24, my + 10);
    g.quadraticCurveTo(mx - 8, my - 8, mx, my + 4);
    g.quadraticCurveTo(mx + 10, my - 8, mx + 24, my + 10);
    g.stroke();
  } else if (expression === 'victory') {
    // Sorriso largo radiante
    g.fillStyle = '#b94d54';
    g.strokeStyle = '#2a1216';
    g.lineWidth = 4.5;
    g.beginPath();
    g.moveTo(mx - 30, my - 4);
    g.quadraticCurveTo(mx, my + 24, mx + 30, my - 4);
    g.quadraticCurveTo(mx, my + 4, mx - 30, my - 4);
    g.closePath();
    g.fill();
    g.stroke();
    g.fillStyle = '#fffaf4';
    g.beginPath();
    g.moveTo(mx - 22, my - 1);
    g.quadraticCurveTo(mx, my + 10, mx + 22, my - 1);
    g.quadraticCurveTo(mx, my + 2, mx - 22, my - 1);
    g.fill();
  } else {
    // Determinada (lábios firmes confiantes)
    g.fillStyle = '#c4635d';
    g.beginPath();
    g.ellipse(mx, my + 4, 21, 9, 0, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = '#331719';
    g.lineWidth = 4.8;
    g.beginPath();
    g.moveTo(mx - 22, my + 2);
    g.quadraticCurveTo(mx, my - 2, mx + 22, my + 1);
    g.stroke();
    // Brilho sutil no lábio inferior
    g.fillStyle = 'rgba(255, 224, 214, 0.5)';
    g.beginPath();
    g.ellipse(mx, my + 7, 9, 3, 0, 0, Math.PI * 2);
    g.fill();
  }

  return makeCanvasTexture(c);
}

/**
 * Tecido da Burca / Véu Azul-Cobalto Plissado com barra floral dourada
 * (inspirado diretamente no véu azul de assets/fatima-closeup.webp).
 */
export function createBurkaClothTexture() {
  const S = 512;
  const c = document.createElement('canvas');
  c.width = S;
  c.height = S;
  const g = c.getContext('2d');

  g.fillStyle = '#3e77dc';
  g.fillRect(0, 0, S, S);

  // Dobras amplas e suaves de seda cel-shaded (sem efeito "listrado de pijama"!)
  const pleats = 7;
  const pw = S / pleats;
  for (let i = 0; i < pleats; i++) {
    const x = i * pw;
    const grad = g.createLinearGradient(x, 0, x + pw, 0);
    grad.addColorStop(0.0, '#3364c4');
    grad.addColorStop(0.42, '#4a85ea');
    grad.addColorStop(0.68, '#5894f5');
    grad.addColorStop(1.0, '#3364c4');
    g.fillStyle = grad;
    g.fillRect(x, 0, pw + 1, S);
  }

  // Barra ornamental dourada + carmim no rodapé do manto/véu (v próximo de 0 ou 1)
  const drawBorder = (yBase) => {
    g.fillStyle = '#1f3b85';
    g.fillRect(0, yBase - 34, S, 38);
    g.fillStyle = '#e8b647';
    g.fillRect(0, yBase - 34, S, 5);
    g.fillRect(0, yBase - 4, S, 5);
    for (let x = 16; x < S; x += 32) {
      // Losango dourado
      g.fillStyle = '#f5ca5c';
      g.beginPath();
      g.moveTo(x, yBase - 27);
      g.lineTo(x + 9, yBase - 18);
      g.lineTo(x, yBase - 9);
      g.lineTo(x - 9, yBase - 18);
      g.closePath();
      g.fill();
      // Miolo carmim
      g.fillStyle = '#c42733';
      g.beginPath();
      g.arc(x, yBase - 18, 3.5, 0, Math.PI * 2);
      g.fill();
      // Pontinhos laterais
      g.fillStyle = '#8cc2ff';
      g.beginPath();
      g.arc(x + 16, yBase - 18, 2.8, 0, Math.PI * 2);
      g.fill();
    }
  };
  drawBorder(S - 6);

  const tex = makeCanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

/**
 * Tecido do Vestido Tradicional Afegão Carmim com Bordado Dourado
 */
export function createAfghanDressTexture() {
  const S = 512;
  const c = document.createElement('canvas');
  c.width = S;
  c.height = S;
  const g = c.getContext('2d');

  g.fillStyle = '#a81e2b';
  g.fillRect(0, 0, S, S);

  // Pregas sutis do vestido
  for (let i = 0; i < 12; i++) {
    const x = i * (S / 12);
    const grad = g.createLinearGradient(x, 0, x + S / 12, 0);
    grad.addColorStop(0, 'rgba(90, 12, 24, 0.25)');
    grad.addColorStop(0.5, 'rgba(225, 65, 75, 0.14)');
    grad.addColorStop(1, 'rgba(90, 12, 24, 0.25)');
    g.fillStyle = grad;
    g.fillRect(x, 0, S / 12 + 1, S);
  }

  // Faixas bordadas horizontais (peito + cintura + barra)
  const drawBand = (y, h, rich) => {
    g.fillStyle = '#73101c';
    g.fillRect(0, y, S, h);
    g.fillStyle = '#f2c14e';
    g.fillRect(0, y, S, 5);
    g.fillRect(0, y + h - 5, S, 5);
    const step = rich ? 28 : 36;
    for (let x = step / 2; x < S; x += step) {
      g.fillStyle = '#f7cf63';
      g.beginPath();
      g.moveTo(x, y + 8);
      g.lineTo(x + 10, y + h / 2);
      g.lineTo(x, y + h - 8);
      g.lineTo(x - 10, y + h / 2);
      g.closePath();
      g.fill();

      g.fillStyle = '#3876db';
      g.beginPath();
      g.arc(x, y + h / 2, 4, 0, Math.PI * 2);
      g.fill();

      if (rich) {
        g.fillStyle = '#fff0c2';
        g.beginPath();
        g.arc(x + step / 2, y + h / 2, 3, 0, Math.PI * 2);
        g.fill();
      }
    }
  };

  drawBand(48, 56, true);
  drawBand(225, 34, false);
  drawBand(430, 68, true);

  // Painel central vertical de bordado afegão no torso
  g.fillStyle = '#7c111e';
  g.fillRect(S * 0.41, 100, S * 0.18, 130);
  g.strokeStyle = '#f4c755';
  g.lineWidth = 4;
  g.strokeRect(S * 0.41, 100, S * 0.18, 130);
  for (let y = 118; y < 220; y += 26) {
    g.fillStyle = '#f7cf63';
    g.beginPath();
    g.moveTo(S * 0.5, y - 9);
    g.lineTo(S * 0.5 + 16, y);
    g.lineTo(S * 0.5, y + 9);
    g.lineTo(S * 0.5 - 16, y);
    g.closePath();
    g.fill();
    g.fillStyle = '#27a3a3';
    g.beginPath();
    g.arc(S * 0.5, y, 4, 0, Math.PI * 2);
    g.fill();
  }

  const tex = makeCanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

/**
 * Tecido do Trench Coat Caramelo/Bege (Vitória em Nova York)
 */
export function createTrenchCoatTexture() {
  const S = 512;
  const c = document.createElement('canvas');
  c.width = S;
  c.height = S;
  const g = c.getContext('2d');

  g.fillStyle = '#cfa06b';
  g.fillRect(0, 0, S, S);

  // Costura sutil vertical
  g.strokeStyle = '#a37546';
  g.lineWidth = 4;
  g.beginPath();
  g.moveTo(S * 0.5, 0);
  g.lineTo(S * 0.5, S);
  g.stroke();

  // Botões duplos escuros (trench coat clássico NY)
  for (const y of [130, 210, 290]) {
    for (const x of [S * 0.43, S * 0.57]) {
      g.fillStyle = '#3a2216';
      g.beginPath();
      g.arc(x, y, 9, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#6b432b';
      g.beginPath();
      g.arc(x - 2, y - 2, 3, 0, Math.PI * 2);
      g.fill();
    }
  }

  // Cinto na cintura + fivela latão
  g.fillStyle = '#b4824f';
  g.fillRect(0, 240, S, 32);
  g.strokeStyle = '#6e4726';
  g.lineWidth = 3;
  g.strokeRect(0, 240, S, 32);
  g.strokeStyle = '#e8bf59';
  g.lineWidth = 6;
  g.strokeRect(S * 0.47, 238, 30, 36);

  const tex = makeCanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}
