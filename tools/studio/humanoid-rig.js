// Bora Pra Rua — Rig Humanoide Universal 3D→2D (Piloto: FATIMA)
// Malhas orgânicas contínuas (SkinnedMesh) com esqueleto de luta completo + ossos de tecido
// (burca plissada, véu, saia e cabelo com overlapping action real do Animator's Survival Kit)
// e troca instantânea de figurino ('burka' | 'afghan' | 'ny') + 6 expressões faciais HQ.

import * as THREE from './vendor/three.module.min.js';
import { createCelMaterial, attachInkOutline } from './cel-shader.js';
import {
  createFatimaFaceTexture,
  createBurkaClothTexture,
  createAfghanDressTexture,
  createTrenchCoatTexture
} from './textures.js';

/**
 * Constrói uma malha orgânica contínua (loft de anéis com pesos de osso).
 * theta = (s/seg - 0.5) * 2π => u=0.5 fica exatamente na frente (+Z), sem costura frontal!
 */
function buildLoftedGeometry(rings, radialSegs = 24, {
  capBottom = false,
  capTop = false,
  uvMode = 'cylindrical',
  arcStart = -Math.PI,
  arcEnd = Math.PI
} = {}) {
  const closed = Math.abs((arcEnd - arcStart) - Math.PI * 2) < 1e-4;
  const cols = radialSegs + 1;
  const positions = [];
  const uvs = [];
  const skinIndices = [];
  const skinWeights = [];
  const indices = [];

  const yMin = rings[0].y;
  const yMax = rings[rings.length - 1].y;
  const ySpan = Math.max(1e-5, yMax - yMin);

  for (let r = 0; r < rings.length; r++) {
    const ring = rings[r];
    const vFrac = ring.v !== undefined ? ring.v : (ring.y - yMin) / ySpan;
    const cx = ring.cx || 0;
    const cz = ring.cz || 0;
    const rx = ring.rx;
    const rz = ring.rz;
    const bIds = ring.bones || [0, 0, 0, 0];
    const bWts = ring.weights || [1, 0, 0, 0];

    for (let s = 0; s < cols; s++) {
      const uFrac = s / radialSegs;
      const theta = arcStart + uFrac * (arcEnd - arcStart);
      let modR = 1.0;
      let dx = 0;
      let dz = 0;
      let dy = 0;
      if (ring.shape) {
        const res = ring.shape(theta, uFrac, vFrac);
        if (typeof res === 'number') {
          modR = res;
        } else if (res) {
          if (res.r !== undefined) modR = res.r;
          if (res.dx !== undefined) dx = res.dx;
          if (res.dy !== undefined) dy = res.dy;
          if (res.dz !== undefined) dz = res.dz;
        }
      }

      const x = cx + Math.sin(theta) * rx * modR + dx;
      const z = cz + Math.cos(theta) * rz * modR + dz;
      const y = ring.y + dy;

      positions.push(x, y, z);

      if (uvMode === 'face') {
        // Mapeamento frontal limpo: ±72° cobre toda a largura da textura facial (u=0.5 centro!)
        const faceU = THREE.MathUtils.clamp(0.5 + theta / (Math.PI * 0.80), 0.03, 0.97);
        const faceV = THREE.MathUtils.clamp(vFrac, 0.02, 0.98);
        uvs.push(faceU, faceV);
      } else {
        uvs.push(uFrac, vFrac);
      }

      let ids = bIds;
      let wts = bWts;
      if (ring.boneFn) {
        const bw = ring.boneFn(theta, uFrac, x, y, z);
        ids = bw.bones;
        wts = bw.weights;
      }
      // Garante 4 entradas e soma = 1
      const sum = (wts[0] || 0) + (wts[1] || 0) + (wts[2] || 0) + (wts[3] || 0) || 1;
      skinIndices.push(ids[0] || 0, ids[1] || 0, ids[2] || 0, ids[3] || 0);
      skinWeights.push(
        (wts[0] || 0) / sum,
        (wts[1] || 0) / sum,
        (wts[2] || 0) / sum,
        (wts[3] || 0) / sum
      );
    }
  }

  for (let r = 0; r < rings.length - 1; r++) {
    for (let s = 0; s < radialSegs; s++) {
      const a = r * cols + s;
      const b = r * cols + (s + 1);
      const c = (r + 1) * cols + s;
      const d = (r + 1) * cols + (s + 1);
      // Normal apontando pra fora (+Z em theta=0)
      indices.push(a, b, d, a, d, c);
    }
  }

  if (capBottom && closed) {
    const r0 = rings[0];
    const centerIdx = positions.length / 3;
    positions.push(r0.cx || 0, r0.y, r0.cz || 0);
    uvs.push(0.5, 0.02);
    const ids = r0.bones || [0, 0, 0, 0];
    const wts = r0.weights || [1, 0, 0, 0];
    const sum = (wts[0] || 0) + (wts[1] || 0) + (wts[2] || 0) + (wts[3] || 0) || 1;
    skinIndices.push(ids[0] || 0, ids[1] || 0, ids[2] || 0, ids[3] || 0);
    skinWeights.push((wts[0] || 0) / sum, (wts[1] || 0) / sum, (wts[2] || 0) / sum, (wts[3] || 0) / sum);
    for (let s = 0; s < radialSegs; s++) {
      indices.push(centerIdx, s + 1, s);
    }
  }

  if (capTop && closed) {
    const rLast = rings[rings.length - 1];
    const baseOffset = (rings.length - 1) * cols;
    const centerIdx = positions.length / 3;
    positions.push(rLast.cx || 0, rLast.y, rLast.cz || 0);
    uvs.push(0.5, 0.98);
    const ids = rLast.bones || [0, 0, 0, 0];
    const wts = rLast.weights || [1, 0, 0, 0];
    const sum = (wts[0] || 0) + (wts[1] || 0) + (wts[2] || 0) + (wts[3] || 0) || 1;
    skinIndices.push(ids[0] || 0, ids[1] || 0, ids[2] || 0, ids[3] || 0);
    skinWeights.push((wts[0] || 0) / sum, (wts[1] || 0) / sum, (wts[2] || 0) / sum, (wts[3] || 0) / sum);
    for (let s = 0; s < radialSegs; s++) {
      indices.push(centerIdx, baseOffset + s, baseOffset + s + 1);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(skinIndices, 4));
  geo.setAttribute('skinWeight', new THREE.Float32BufferAttribute(skinWeights, 4));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Converte uma geometria comum (esfera/tubo/etc.) em geometria skinned presa a um osso único.
 */
function skinGeometryToBone(geo, boneIdx) {
  const count = geo.attributes.position.count;
  const idx = new Uint16Array(count * 4);
  const wts = new Float32Array(count * 4);
  for (let i = 0; i < count; i++) {
    idx[i * 4] = boneIdx;
    wts[i * 4] = 1.0;
  }
  geo.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(idx, 4));
  geo.setAttribute('skinWeight', new THREE.Float32BufferAttribute(wts, 4));
  return geo;
}

/**
 * Constrói a hierarquia completa do esqueleto humanoide universal de luta.
 */
export function createFightingSkeleton() {
  const bones = [];
  const byName = {};
  const idx = {};

  function addBone(name, parentName, x, y, z) {
    const b = new THREE.Bone();
    b.name = name;
    b.position.set(x, y, z);
    if (parentName && byName[parentName]) {
      byName[parentName].add(b);
    }
    idx[name] = bones.length;
    bones.push(b);
    byName[name] = b;
    return b;
  }

  // Cadeia central (Bind Pose em pé: pés em y=0, topo da cabeça ~1.73)
  addBone('root', null, 0, 0, 0);
  addBone('hips', 'root', 0, 0.88, 0);
  addBone('spine', 'hips', 0, 0.14, 0);        // world y = 1.02
  addBone('chest', 'spine', 0, 0.22, 0);       // world y = 1.24
  addBone('neck', 'chest', 0, 0.15, 0);        // world y = 1.39
  addBone('head', 'neck', 0, 0.07, 0);         // world y = 1.46

  // Cabelo & cauda do véu (filhos da cabeça)
  addBone('hairBack1', 'head', 0, 0.10, -0.10);
  addBone('hairBack2', 'hairBack1', 0, -0.24, -0.04);
  addBone('veilTail1', 'head', 0, 0.04, -0.13);
  addBone('veilTail2', 'veilTail1', 0, -0.26, -0.05);

  // Braço Esquerdo (+X)
  addBone('shoulderL', 'chest', 0.11, 0.10, 0); // world (0.11, 1.34, 0)
  addBone('upperArmL', 'shoulderL', 0.06, 0, 0);// world (0.17, 1.34, 0)
  addBone('forearmL', 'upperArmL', 0, -0.26, 0);// world (0.17, 1.08, 0)
  addBone('handL', 'forearmL', 0, -0.24, 0);    // world (0.17, 0.84, 0)

  // Braço Direito (-X)
  addBone('shoulderR', 'chest', -0.11, 0.10, 0);
  addBone('upperArmR', 'shoulderR', -0.06, 0, 0);
  addBone('forearmR', 'upperArmR', 0, -0.26, 0);
  addBone('handR', 'forearmR', 0, -0.24, 0);

  // Perna Esquerda (+X)
  addBone('thighL', 'hips', 0.095, -0.04, 0);   // world (0.095, 0.84, 0)
  addBone('shinL', 'thighL', 0, -0.39, 0);      // world (0.095, 0.45, 0)
  addBone('footL', 'shinL', 0, -0.37, 0);       // world (0.095, 0.08, 0)

  // Perna Direita (-X)
  addBone('thighR', 'hips', -0.095, -0.04, 0);
  addBone('shinR', 'thighR', 0, -0.39, 0);
  addBone('footR', 'shinR', 0, -0.37, 0);

  // Ossos secundários de tecido (Overlapping Action — Animator's Survival Kit!)
  addBone('capeBack1', 'chest', 0, 0.10, -0.10);
  addBone('capeBack2', 'capeBack1', 0, -0.32, -0.04);
  addBone('capeBack3', 'capeBack2', 0, -0.34, -0.03);
  addBone('capeSideL', 'chest', 0.16, 0.08, -0.04);
  addBone('capeSideR', 'chest', -0.16, 0.08, -0.04);
  addBone('skirtBack', 'hips', 0, -0.06, -0.09);
  addBone('skirtFront', 'hips', 0, -0.06, 0.09);

  byName.root.updateMatrixWorld(true);
  const skeleton = new THREE.Skeleton(bones);
  return { skeleton, bones, byName, idx };
}

/**
 * Constrói o Diorama 3D completo da FATIMA (com 3 figurinos instantâneos e 6 expressões!).
 */
export function buildFatimaCharacter() {
  const { skeleton, bones, byName, idx: B } = createFightingSkeleton();

  const characterGroup = new THREE.Group();
  characterGroup.name = 'FatimaRoot';
  characterGroup.add(byName.root);

  // ── Materiais Cel-Shaded HQ alimentados pela arte REAL de assets/fatima-explode.webp! ──
  const loader = new THREE.TextureLoader();
  const pendingTextures = [];
  function loadTex(url, { wrapS = THREE.ClampToEdgeWrapping } = {}) {
    let resolveFn;
    pendingTextures.push(new Promise((r) => { resolveFn = r; }));
    const tex = loader.load(
      url,
      (loaded) => {
        loaded.colorSpace = THREE.SRGBColorSpace;
        loaded.anisotropy = 4;
        loaded.wrapS = wrapS;
        loaded.wrapT = THREE.ClampToEdgeWrapping;
        loaded.needsUpdate = true;
        resolveFn(loaded);
      },
      undefined,
      () => resolveFn(null)
    );
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = wrapS;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    return tex;
  }

  const faceTextures = {
    determined: loadTex('./textures/fatima/face_determined.png'),
    fierce: loadTex('./textures/fatima/face_fierce.png'),
    shout: loadTex('./textures/fatima/face_shout.png'),
    hurt_wince: loadTex('./textures/fatima/face_hurt_wince.png'),
    hurt_scream: loadTex('./textures/fatima/face_hurt_scream.png'),
    victory: loadTex('./textures/fatima/face_victory.png')
  };

  const burkaTex = loadTex('./textures/fatima/veil_skyblue.png', { wrapS: THREE.RepeatWrapping });
  const bodiceTex = loadTex('./textures/fatima/bodice_afghan.png', { wrapS: THREE.RepeatWrapping });
  const skirtTex = loadTex('./textures/fatima/skirt_afghan.png', { wrapS: THREE.RepeatWrapping });
  const sleeveTex = loadTex('./textures/fatima/sleeve_afghan.png', { wrapS: THREE.RepeatWrapping });
  const trenchTex = createTrenchCoatTexture();

  const matFace = createCelMaterial({
    base: '#ffffff',
    shadow: '#db9c78',
    rim: '#ffe8d4',
    shadowThreshold: -0.10,
    rimStrength: 0.12,
    flatFace: true,
    map: faceTextures.determined
  });

  const matSkin = createCelMaterial({
    base: '#e59c6c',
    shadow: '#ba724c',
    rim: '#ffe4cc',
    shadowThreshold: 0.06,
    rimStrength: 0.14
  });

  const matHair = createCelMaterial({
    base: '#2e1915',
    shadow: '#14090c',
    rim: '#734535',
    spec: '#8a5540',
    specStrength: 0.45,
    specCutoff: 0.85,
    rimStrength: 0.24
  });

  const matGold = createCelMaterial({
    base: '#f6c84c',
    shadow: '#b5741c',
    rim: '#fff3ba',
    spec: '#fff7d4',
    specStrength: 0.65,
    specCutoff: 0.82
  });

  // Véu / Burca azul-celeste luminoso idêntico a assets/fatima-explode.webp!
  const matBurka = createCelMaterial({
    base: '#ffffff',
    shadow: '#7ebee3',
    rim: '#dcf6ff',
    shadowThreshold: 0.06,
    rimStrength: 0.24,
    map: burkaTex,
    side: THREE.DoubleSide
  });

  const matBurkaInner = createCelMaterial({
    base: '#5cb5e3',
    shadow: '#317fb3',
    rim: '#b8ecff',
    shadowThreshold: 0.10,
    rimStrength: 0.14,
    side: THREE.DoubleSide
  });

  const matBodice = createCelMaterial({
    base: '#ffffff',
    shadow: '#9e535e',
    rim: '#ffa89c',
    shadowThreshold: 0.06,
    rimStrength: 0.16,
    map: bodiceTex,
    side: THREE.DoubleSide
  });

  const matSkirt = createCelMaterial({
    base: '#ffffff',
    shadow: '#964c58',
    rim: '#ff9e92',
    shadowThreshold: 0.06,
    rimStrength: 0.16,
    map: skirtTex,
    side: THREE.DoubleSide
  });

  const matSleeve = createCelMaterial({
    base: '#ffffff',
    shadow: '#964c58',
    rim: '#ff9e92',
    shadowThreshold: 0.06,
    rimStrength: 0.16,
    map: sleeveTex,
    side: THREE.DoubleSide
  });

  const matLeggings = createCelMaterial({
    base: '#1e2c52',
    shadow: '#10162e',
    rim: '#4b68ab',
    shadowThreshold: 0.08,
    rimStrength: 0.15
  });

  const matBoots = createCelMaterial({
    base: '#2b1e24',
    shadow: '#140c12',
    rim: '#6b4d5a',
    spec: '#856573',
    specStrength: 0.35,
    specCutoff: 0.88,
    rimStrength: 0.20
  });

  const matBootTrim = createCelMaterial({
    base: '#4a2e25',
    shadow: '#241411',
    rim: '#946350',
    shadowThreshold: 0.1
  });

  const matTrench = createCelMaterial({
    base: '#ffffff',
    shadow: '#a87c53',
    rim: '#ffe2be',
    shadowThreshold: 0.08,
    rimStrength: 0.18,
    map: trenchTex,
    side: THREE.DoubleSide
  });

  const matNYTop = createCelMaterial({
    base: '#26232e',
    shadow: '#120f17',
    rim: '#595169',
    shadowThreshold: 0.1
  });

  // Helper para adicionar SkinnedMesh + contorno seletivo opcional
  const outfitGroups = {
    common: new THREE.Group(),
    burka: new THREE.Group(),
    afghan: new THREE.Group(),
    afghanShared: new THREE.Group(), // visível em 'burka' e 'afghan'
    ny: new THREE.Group()
  };
  Object.values(outfitGroups).forEach((g) => characterGroup.add(g));

  function addSkinned(parent, geo, mat, name, outlineThickness = 0) {
    const mesh = new THREE.SkinnedMesh(geo, mat);
    mesh.name = name;
    mesh.frustumCulled = false;
    mesh.bind(skeleton);
    parent.add(mesh);
    if (outlineThickness > 0) {
      const out = attachInkOutline(mesh, outlineThickness, '#181020');
      out.frustumCulled = false;
      parent.add(out);
    }
    return mesh;
  }

  // ═══════════════════════════════════════════════════════════════════════
  // 1. CABEÇA ESCULPIDA (Proporção Arcade HQ ~1.16x + Nariz Delicado + Brincos Ouro)
  // ═══════════════════════════════════════════════════════════════════════
  const headRings = [
    { y: 1.440, rx: 0.048, rz: 0.050, cz: 0.008, v: 0.00, bones: [B.head], weights: [1] },
    { y: 1.472, rx: 0.084, rz: 0.100, cz: 0.014, v: 0.12, bones: [B.head], weights: [1],
      shape: (th) => ({ dz: Math.max(0, Math.cos(th)) * 0.015 }) }, // queixo delicado
    { y: 1.522, rx: 0.122, rz: 0.130, cz: 0.010, v: 0.28, bones: [B.head], weights: [1] },
    { y: 1.568, rx: 0.140, rz: 0.145, cz: 0.005, v: 0.44, bones: [B.head], weights: [1],
      shape: (th) => {
        // Sutil relevo do nariz no centro frontal (+Z)
        const nose = Math.exp(-Math.pow(th / 0.24, 2)) * 0.016;
        return { dz: nose };
      }
    },
    { y: 1.615, rx: 0.145, rz: 0.150, cz: 0.000, v: 0.60, bones: [B.head], weights: [1] },
    { y: 1.672, rx: 0.140, rz: 0.146, cz: -0.004, v: 0.78, bones: [B.head], weights: [1] },
    { y: 1.724, rx: 0.116, rz: 0.126, cz: -0.008, v: 0.92, bones: [B.head], weights: [1] },
    { y: 1.758, rx: 0.062, rz: 0.072, cz: -0.010, v: 1.00, bones: [B.head], weights: [1] }
  ];
  const headGeo = buildLoftedGeometry(headRings, 28, { capBottom: true, capTop: true, uvMode: 'face' });
  addSkinned(outfitGroups.common, headGeo, matFace, 'head', 0.0055);

  // Pescoço contínuo (chest → neck → head)
  const neckRings = [
    { y: 1.355, rx: 0.062, rz: 0.058, bones: [B.chest, B.neck], weights: [0.65, 0.35] },
    { y: 1.395, rx: 0.050, rz: 0.050, bones: [B.neck], weights: [1.0] },
    { y: 1.445, rx: 0.048, rz: 0.050, bones: [B.neck, B.head], weights: [0.4, 0.6] },
    { y: 1.485, rx: 0.050, rz: 0.052, bones: [B.head], weights: [1.0] }
  ];
  addSkinned(outfitGroups.common, buildLoftedGeometry(neckRings, 16), matSkin, 'neck');

  // Orelhas + Brincos Dourados Estilo Candelabro (marca registrada de fatima-closeup.webp!)
  for (const side of [-1, 1]) {
    const earGeo = new THREE.SphereGeometry(0.028, 10, 8);
    earGeo.scale(0.55, 1.15, 0.85);
    earGeo.translate(side * 0.140, 1.572, -0.006);
    skinGeometryToBone(earGeo, B.head);
    addSkinned(outfitGroups.common, earGeo, matSkin, 'ear_' + side);

    // Brinco dourado gota dupla
    const topDrop = new THREE.OctahedronGeometry(0.017, 1);
    topDrop.scale(0.85, 1.35, 0.6);
    topDrop.translate(side * 0.144, 1.530, 0.003);
    skinGeometryToBone(topDrop, B.head);
    addSkinned(outfitGroups.common, topDrop, matGold, 'earring_top_' + side, 0.003);

    const lowDrop = new THREE.ConeGeometry(0.021, 0.040, 8);
    lowDrop.rotateX(Math.PI);
    lowDrop.translate(side * 0.145, 1.500, 0.006);
    skinGeometryToBone(lowDrop, B.head);
    addSkinned(outfitGroups.common, lowDrop, matGold, 'earring_low_' + side, 0.003);
  }

  // ═══════════════════════════════════════════════════════════════════════
  // 2. CABELO ESCULPIDO (Franja visível em todos os looks + Cabelo longo solto em Afegão/NY)
  // ═══════════════════════════════════════════════════════════════════════
  function buildHairLock(points, radii, boneIds, weights, parentGroup, name) {
    const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(p[0], p[1], p[2])));
    const steps = 12;
    const radial = 8;
    const pos = [];
    const uvs = [];
    const sIdx = [];
    const sWt = [];
    const ind = [];
    const frames = curve.computeFrenetFrames(steps, false);

    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const pt = curve.getPoint(t);
      const r = THREE.MathUtils.lerp(radii[0], radii[1], t) * (1 - 0.55 * Math.pow(Math.max(0, t - 0.65) / 0.35, 1.5));
      const N = frames.normals[i];
      const Bi = frames.binormals[i];

      // Interpola pesos ao longo do comprimento da mecha
      const w0 = boneIds.length > 1 ? Math.max(0, 1 - t * 1.15) : 1;
      const w1 = boneIds.length > 1 ? 1 - w0 : 0;

      for (let s = 0; s <= radial; s++) {
        const a = (s / radial) * Math.PI * 2;
        const ca = Math.cos(a) * r;
        const sa = Math.sin(a) * r * 0.65;
        pos.push(
          pt.x + N.x * ca + Bi.x * sa,
          pt.y + N.y * ca + Bi.y * sa,
          pt.z + N.z * ca + Bi.z * sa
        );
        uvs.push(s / radial, t);
        sIdx.push(boneIds[0], boneIds[1] || 0, 0, 0);
        sWt.push(w0, w1, 0, 0);
      }
    }
    const cols = radial + 1;
    for (let i = 0; i < steps; i++) {
      for (let s = 0; s < radial; s++) {
        const a = i * cols + s;
        const b = a + 1;
        const c = (i + 1) * cols + s;
        const d = c + 1;
        ind.push(a, b, d, a, d, c);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(sIdx, 4));
    geo.setAttribute('skinWeight', new THREE.Float32BufferAttribute(sWt, 4));
    geo.setIndex(ind);
    geo.computeVertexNormals();
    return addSkinned(parentGroup, geo, matHair, name, 0.0045);
  }

  // Franja partida com caimento suave nas têmporas (sempre visível sob o véu!)
  buildHairLock([[0.006, 1.745, 0.065], [0.078, 1.70, 0.110], [0.135, 1.61, 0.082], [0.144, 1.52, 0.046]], [0.042, 0.018], [B.head], [1], outfitGroups.common, 'bangL1');
  buildHairLock([[-0.006, 1.745, 0.065], [-0.078, 1.70, 0.110], [-0.135, 1.61, 0.082], [-0.144, 1.52, 0.046]], [0.042, 0.018], [B.head], [1], outfitGroups.common, 'bangR1');
  buildHairLock([[0.025, 1.755, 0.025], [0.110, 1.685, 0.070], [0.150, 1.575, 0.032], [0.148, 1.465, 0.014]], [0.038, 0.016], [B.head], [1], outfitGroups.common, 'bangL2');
  buildHairLock([[-0.025, 1.755, 0.025], [-0.110, 1.685, 0.070], [-0.150, 1.575, 0.032], [-0.148, 1.465, 0.014]], [0.038, 0.016], [B.head], [1], outfitGroups.common, 'bangR2');

  // Calota de cabelo no topo/nuca (base para todos)
  const hairCap = new THREE.SphereGeometry(0.156, 20, 16, 0, Math.PI * 2, 0, Math.PI * 0.62);
  hairCap.scale(1.02, 1.06, 1.06);
  hairCap.rotateX(-0.34);
  hairCap.translate(0, 1.622, -0.020);
  skinGeometryToBone(hairCap, B.head);
  addSkinned(outfitGroups.common, hairCap, matHair, 'hairCap', 0.005);

  // Cabelo longo ondulado solto (visível quando tira a burca: 'afghan' e 'ny')
  const freeHairGroup = new THREE.Group();
  characterGroup.add(freeHairGroup);
  for (const offset of [-0.095, -0.048, 0, 0.048, 0.095]) {
    const zBack = -0.120 - (0.045 - Math.abs(offset) * 0.35);
    buildHairLock(
      [
        [offset * 0.9, 1.67, zBack + 0.04],
        [offset * 1.15, 1.49, zBack - 0.02],
        [offset * 1.30, 1.30, zBack - 0.05],
        [offset * 1.38, 1.12, zBack - 0.03]
      ],
      [0.050, 0.026],
      [B.hairBack1, B.hairBack2],
      [0.5, 0.5],
      freeHairGroup,
      'freeHair_' + offset
    );
  }

  // ═══════════════════════════════════════════════════════════════════════
  // 3. TORSO CONTÍNUO & VESTIDO AFEGÃO BORDADO REAL (extraído de fatima-explode.webp!)
  // ═══════════════════════════════════════════════════════════════════════
  const torsoRings = [
    { y: 0.85, rx: 0.138, rz: 0.102, v: 0.02, bones: [B.hips], weights: [1] },
    { y: 0.96, rx: 0.114, rz: 0.086, v: 0.22, bones: [B.hips, B.spine], weights: [0.45, 0.55] },
    { y: 1.07, rx: 0.104, rz: 0.082, v: 0.44, bones: [B.spine], weights: [1] },
    { y: 1.18, rx: 0.132, rz: 0.104, cz: 0.012, v: 0.66, bones: [B.spine, B.chest], weights: [0.3, 0.7] },
    { y: 1.28, rx: 0.146, rz: 0.102, cz: 0.008, v: 0.84, bones: [B.chest], weights: [1] },
    { y: 1.36, rx: 0.132, rz: 0.082, v: 0.98, bones: [B.chest], weights: [1] }
  ];
  const torsoGeo = buildLoftedGeometry(torsoRings, 24, { capBottom: true, capTop: true });
  addSkinned(outfitGroups.afghanShared, torsoGeo, matBodice, 'afghanTorso', 0.005);

  // Saia evasê bordada afegã (barra bordada real + dobras nanquim de fatima-explode.webp!)
  const skirtBoneFn = (th, u, x, y, z) => {
    const t = THREE.MathUtils.clamp((0.88 - y) / 0.42, 0, 1);
    if (t < 0.15) return { bones: [B.hips], weights: [1] };
    // Mistura suavemente com as coxas e ossos da saia para acompanhar chutes altos/rasteiras!
    const isLeft = x >= 0;
    const thigh = isLeft ? B.thighL : B.thighR;
    const skirtDir = z >= 0 ? B.skirtFront : B.skirtBack;
    return {
      bones: [B.hips, thigh, skirtDir],
      weights: [0.32 * (1 - t), 0.42 * t + 0.12, 0.50 * t]
    };
  };
  const skirtRings = [
    { y: 0.46, rx: 0.275, rz: 0.230, v: 0.01, boneFn: skirtBoneFn,
      shape: (th) => 1.0 + 0.050 * Math.cos(th * 8) },
    { y: 0.60, rx: 0.238, rz: 0.195, v: 0.34, boneFn: skirtBoneFn,
      shape: (th) => 1.0 + 0.035 * Math.cos(th * 8) },
    { y: 0.74, rx: 0.198, rz: 0.162, v: 0.68, boneFn: skirtBoneFn,
      shape: (th) => 1.0 + 0.02 * Math.cos(th * 8) },
    { y: 0.87, rx: 0.155, rz: 0.125, v: 0.98, bones: [B.hips], weights: [1] }
  ];
  addSkinned(outfitGroups.afghanShared, buildLoftedGeometry(skirtRings, 28), matSkirt, 'afghanSkirt', 0.0045);

  // ═══════════════════════════════════════════════════════════════════════
  // 4. BRAÇOS CONTÍNUOS & MÃOS LEGÍVEIS DE ARCADE (esquerdo e direito)
  // ═══════════════════════════════════════════════════════════════════════
  function buildArm(side) {
    const sign = side === 'L' ? 1 : -1;
    const bSh = B['shoulder' + side];
    const bUp = B['upperArm' + side];
    const bFo = B['forearm' + side];
    const bHa = B['hand' + side];
    const cx = sign * 0.17;

    // Manga do vestido / casaco até o punho
    const sleeveRings = [
      { y: 0.90, rx: 0.044, rz: 0.044, cx, v: 0.05, bones: [bFo], weights: [1] },
      { y: 1.02, rx: 0.050, rz: 0.050, cx, v: 0.28, bones: [bFo], weights: [1] },
      { y: 1.09, rx: 0.053, rz: 0.053, cx, v: 0.45, bones: [bUp, bFo], weights: [0.5, 0.5] },
      { y: 1.21, rx: 0.056, rz: 0.056, cx, v: 0.72, bones: [bUp], weights: [1] },
      { y: 1.33, rx: 0.062, rz: 0.060, cx: sign * 0.155, v: 0.95, bones: [bSh, bUp], weights: [0.45, 0.55] }
    ];
    const sleeveGeo = buildLoftedGeometry(sleeveRings, 16, { capBottom: true, capTop: true });
    addSkinned(outfitGroups.afghanShared, sleeveGeo, matSleeve, 'sleeveAfghan_' + side, 0.0045);
    addSkinned(outfitGroups.ny, sleeveGeo, matTrench, 'sleeveNY_' + side, 0.0045);

    // Punho pele + Mão expressiva chunky de arcade (estilo Capcom/SfAlpha!)
    const wristRings = [
      { y: 0.85, rx: 0.032, rz: 0.030, cx, bones: [bFo, bHa], weights: [0.5, 0.5] },
      { y: 0.91, rx: 0.036, rz: 0.035, cx, bones: [bFo], weights: [1] }
    ];
    addSkinned(outfitGroups.common, buildLoftedGeometry(wristRings, 12), matSkin, 'wrist_' + side);

    // Palma/punho fechado robusto
    const fistGeo = new THREE.SphereGeometry(0.056, 12, 10);
    fistGeo.scale(0.92, 1.08, 1.02);
    fistGeo.translate(cx, 0.81, 0.01);
    skinGeometryToBone(fistGeo, bHa);
    addSkinned(outfitGroups.common, fistGeo, matSkin, 'hand_' + side, 0.005);

    // Polegar esculpido para leitura clara de silhueta
    const thumbGeo = new THREE.CapsuleGeometry(0.017, 0.028, 6, 8);
    thumbGeo.rotateZ(sign * 0.45);
    thumbGeo.translate(cx - sign * 0.035, 0.825, 0.032);
    skinGeometryToBone(thumbGeo, bHa);
    addSkinned(outfitGroups.common, thumbGeo, matSkin, 'thumb_' + side, 0.003);
  }
  buildArm('L');
  buildArm('R');

  // ═══════════════════════════════════════════════════════════════════════
  // 5. PERNAS CONTÍNUAS & BOTAS DE COMBATE
  // ═══════════════════════════════════════════════════════════════════════
  function buildLeg(side) {
    const sign = side === 'L' ? 1 : -1;
    const bTh = B['thigh' + side];
    const bSh = B['shin' + side];
    const bFt = B['foot' + side];
    const cx = sign * 0.095;

    // Coxa + canela (leggings azul-noite, levemente afinadas no quadril para ZERO clipping na saia/casaco!)
    const legRings = [
      { y: 0.24, rx: 0.048, rz: 0.050, cx, bones: [bSh], weights: [1] },
      { y: 0.36, rx: 0.055, rz: 0.056, cx, bones: [bSh], weights: [1] },
      { y: 0.46, rx: 0.056, rz: 0.058, cx, bones: [bTh, bSh], weights: [0.5, 0.5] },
      { y: 0.64, rx: 0.064, rz: 0.066, cx, bones: [bTh], weights: [1] },
      { y: 0.84, rx: 0.070, rz: 0.070, cx, bones: [B.hips, bTh], weights: [0.4, 0.6] }
    ];
    addSkinned(outfitGroups.common, buildLoftedGeometry(legRings, 16, { capTop: true }), matLeggings, 'leg_' + side, 0.0045);

    // Cano da bota com dobra estilosa
    const bootShaftRings = [
      { y: 0.08, rx: 0.050, rz: 0.056, cx, bones: [bFt, bSh], weights: [0.65, 0.35] },
      { y: 0.16, rx: 0.054, rz: 0.058, cx, bones: [bSh], weights: [1] },
      { y: 0.25, rx: 0.060, rz: 0.062, cx, bones: [bSh], weights: [1] },
      { y: 0.27, rx: 0.064, rz: 0.066, cx, bones: [bSh], weights: [1] }
    ];
    addSkinned(outfitGroups.common, buildLoftedGeometry(bootShaftRings, 16, { capTop: true }), matBoots, 'bootShaft_' + side, 0.005);

    // Pé / bico da bota chunky (sola tocando exatamente y = 0.0!)
    const footGeo = new THREE.CapsuleGeometry(0.052, 0.115, 8, 12);
    footGeo.rotateX(Math.PI / 2);
    footGeo.scale(1.0, 0.78, 1.05);
    footGeo.translate(cx, 0.044, 0.052);
    skinGeometryToBone(footGeo, bFt);
    addSkinned(outfitGroups.common, footGeo, matBoots, 'bootFoot_' + side, 0.0055);

    // Sola reforçada de bota
    const soleGeo = new THREE.BoxGeometry(0.102, 0.022, 0.215);
    soleGeo.translate(cx, 0.011, 0.052);
    skinGeometryToBone(soleGeo, bFt);
    addSkinned(outfitGroups.common, soleGeo, matBootTrim, 'bootSole_' + side);
  }
  buildLeg('L');
  buildLeg('R');

  // ═══════════════════════════════════════════════════════════════════════
  // 6. BURCA / VÉU AZUL-COBALTO PLISSADO (Traje Oficial Principal — 'burka')
  // ═══════════════════════════════════════════════════════════════════════
  // 6A. Capuz / Véu em arco aberto ao redor do rosto (ajustado à cabeça 1.16x!)
  const hoodRings = [
    { y: 1.38, rx: 0.184, rz: 0.172, cz: -0.032, v: 0.04, bones: [B.chest, B.neck], weights: [0.55, 0.45],
      shape: (th) => 1.0 + 0.025 * Math.cos(th * 6) },
    { y: 1.48, rx: 0.184, rz: 0.182, cz: -0.024, v: 0.25, bones: [B.head, B.neck], weights: [0.75, 0.25],
      shape: (th) => 1.0 + 0.025 * Math.cos(th * 6) },
    { y: 1.60, rx: 0.182, rz: 0.188, cz: -0.018, v: 0.52, bones: [B.head], weights: [1],
      shape: (th) => 1.0 + 0.02 * Math.cos(th * 6) },
    { y: 1.72, rx: 0.165, rz: 0.180, cz: -0.016, v: 0.80, bones: [B.head], weights: [1] },
    { y: 1.80, rx: 0.105, rz: 0.125, cz: -0.016, v: 0.96, bones: [B.head], weights: [1] }
  ];
  // Arco de +64° até +296° (abre lindamente ao redor do rosto, franja ondulada e brincos dourados — igual fatima-explode.webp!)
  const hoodGeo = buildLoftedGeometry(hoodRings, 26, {
    arcStart: 0.36 * Math.PI,
    arcEnd: 1.64 * Math.PI
  });
  addSkinned(outfitGroups.burka, hoodGeo, matBurka, 'burkaHood', 0.005);

  // Coroa superior do véu (fecha o topo da cabeça sem cobrir a testa)
  const hoodCrown = new THREE.SphereGeometry(0.170, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.44);
  hoodCrown.scale(1.04, 0.98, 1.12);
  hoodCrown.rotateX(-0.24);
  hoodCrown.translate(0, 1.656, -0.022);
  skinGeometryToBone(hoodCrown, B.head);
  addSkinned(outfitGroups.burka, hoodCrown, matBurka, 'burkaCrown', 0.0045);

  // Gola/xale leve aberto na frente (deixa o decote bordado real 100% visível como no Explode!)
  const shawlRings = [
    { y: 1.24, rx: 0.215, rz: 0.155, cz: -0.022, v: 0.06, bones: [B.chest], weights: [1],
      shape: (th) => 1.0 + 0.03 * Math.cos(th * 6) },
    { y: 1.34, rx: 0.195, rz: 0.145, cz: -0.020, v: 0.55, bones: [B.chest], weights: [1] },
    { y: 1.41, rx: 0.155, rz: 0.132, cz: -0.018, v: 0.95, bones: [B.chest, B.neck], weights: [0.55, 0.45] }
  ];
  addSkinned(outfitGroups.burka, buildLoftedGeometry(shawlRings, 24, {
    arcStart: 0.30 * Math.PI,
    arcEnd: 1.70 * Math.PI
  }), matBurka, 'burkaShawl', 0.0045);

  // 6B. Manto/Burca Plissada Escoando pelas Costas (caimento gracioso sem virar "tapete voador"!)
  const cloakBoneFn = (th, u, x, y) => {
    const t = THREE.MathUtils.clamp((1.34 - y) / 0.84, 0, 1);
    const sideMix = Math.min(1, Math.abs(x) / 0.24) * 0.30;
    const sideBone = x >= 0 ? B.capeSideL : B.capeSideR;
    if (t < 0.30) {
      return { bones: [B.chest, B.capeBack1, sideBone], weights: [0.55, 0.45 - sideMix * 0.4, sideMix * 0.4] };
    } else if (t < 0.65) {
      const f = (t - 0.30) / 0.35;
      return { bones: [B.capeBack1, B.capeBack2, sideBone], weights: [1 - f, f, sideMix * 0.45] };
    } else {
      const f = (t - 0.65) / 0.35;
      return { bones: [B.capeBack2, B.capeBack3, sideBone], weights: [1 - f, f, sideMix * 0.20] };
    }
  };

  const cloakRings = [
    { y: 0.50, rx: 0.33, rz: 0.24, cz: -0.12, v: 0.02, boneFn: cloakBoneFn,
      shape: (th) => 1.0 + 0.065 * Math.sin(th * 7) },
    { y: 0.72, rx: 0.30, rz: 0.21, cz: -0.10, v: 0.26, boneFn: cloakBoneFn,
      shape: (th) => 1.0 + 0.052 * Math.sin(th * 7) },
    { y: 0.94, rx: 0.26, rz: 0.18, cz: -0.07, v: 0.52, boneFn: cloakBoneFn,
      shape: (th) => 1.0 + 0.038 * Math.sin(th * 7) },
    { y: 1.15, rx: 0.23, rz: 0.15, cz: -0.05, v: 0.78, boneFn: cloakBoneFn,
      shape: (th) => 1.0 + 0.024 * Math.sin(th * 7) },
    { y: 1.33, rx: 0.19, rz: 0.13, cz: -0.02, v: 0.98, bones: [B.chest], weights: [1] }
  ];
  // Abre na frente (+58° até +302°): mantém braços, vestido bordado e pernas 100% legíveis em combate!
  const cloakGeo = buildLoftedGeometry(cloakRings, 28, {
    arcStart: 0.34 * Math.PI,
    arcEnd: 1.66 * Math.PI
  });
  addSkinned(outfitGroups.burka, cloakGeo, matBurka, 'burkaCloak', 0.005);

  // Cauda fluida do véu atrás da cabeça (overlapping action extra!)
  const veilRings = [
    { y: 1.05, rx: 0.13, rz: 0.04, cz: -0.22, v: 0.03, bones: [B.veilTail2], weights: [1],
      shape: (th) => 1.0 + 0.12 * Math.cos(th * 6) },
    { y: 1.28, rx: 0.12, rz: 0.045, cz: -0.18, v: 0.45, bones: [B.veilTail1, B.veilTail2], weights: [0.55, 0.45] },
    { y: 1.50, rx: 0.11, rz: 0.05, cz: -0.14, v: 0.96, bones: [B.head, B.veilTail1], weights: [0.6, 0.4] }
  ];
  addSkinned(outfitGroups.burka, buildLoftedGeometry(veilRings, 14), matBurkaInner, 'veilTail');

  // ═══════════════════════════════════════════════════════════════════════
  // 7. TRENCH COAT NOVAIORQUINO ('ny' — Pose de Vitória Oficial!)
  // ═══════════════════════════════════════════════════════════════════════
  const nyTorsoRings = [
    { y: 0.44, rx: 0.275, rz: 0.220, v: 0.04, boneFn: skirtBoneFn,
      shape: (th) => 1.0 + 0.03 * Math.cos(th * 6) },
    { y: 0.68, rx: 0.215, rz: 0.172, v: 0.26, boneFn: skirtBoneFn },
    { y: 0.88, rx: 0.155, rz: 0.125, v: 0.46, bones: [B.hips], weights: [1] },
    { y: 1.02, rx: 0.122, rz: 0.098, v: 0.60, bones: [B.spine], weights: [1] },
    { y: 1.20, rx: 0.148, rz: 0.114, cz: 0.008, v: 0.80, bones: [B.spine, B.chest], weights: [0.3, 0.7] },
    { y: 1.35, rx: 0.148, rz: 0.095, v: 0.96, bones: [B.chest], weights: [1] }
  ];
  addSkinned(outfitGroups.ny, buildLoftedGeometry(nyTorsoRings, 26, { capTop: true }), matTrench, 'nyTrench', 0.005);

  // Gola alta moderna por dentro do trench coat
  const collarRings = [
    { y: 1.33, rx: 0.095, rz: 0.088, bones: [B.chest], weights: [1] },
    { y: 1.42, rx: 0.068, rz: 0.068, bones: [B.neck], weights: [1] }
  ];
  addSkinned(outfitGroups.ny, buildLoftedGeometry(collarRings, 16), matNYTop, 'nyTurtleneck');

  // Lapelas do trench coat
  for (const side of [-1, 1]) {
    const lapelGeo = new THREE.BoxGeometry(0.065, 0.16, 0.022);
    lapelGeo.rotateZ(side * 0.22);
    lapelGeo.rotateY(side * -0.25);
    lapelGeo.translate(side * 0.068, 1.28, 0.102);
    skinGeometryToBone(lapelGeo, B.chest);
    addSkinned(outfitGroups.ny, lapelGeo, matTrench, 'nyLapel_' + side, 0.003);
  }

  // ── Controles públicos do personagem ──
  function setOutfit(mode = 'burka') {
    outfitGroups.burka.visible = (mode === 'burka');
    outfitGroups.afghan.visible = (mode === 'afghan');
    outfitGroups.afghanShared.visible = (mode === 'burka' || mode === 'afghan');
    outfitGroups.ny.visible = (mode === 'ny');
    // Mantém o cabelo longo ondulado em TODOS os looks (aparecendo sob o véu azul-celeste como no Explode!)
    freeHairGroup.visible = true;
  }

  function setExpression(expr = 'determined') {
    const tex = faceTextures[expr] || faceTextures.determined;
    matFace.uniforms.uMap.value = tex;
    matFace.uniforms.uMap.value.needsUpdate = true;
  }

  function resetPose() {
    for (const b of bones) {
      b.rotation.set(0, 0, 0);
    }
    byName.root.position.set(0, 0, 0);
    byName.root.rotation.set(0, 0, 0);
    byName.hips.position.set(0, 0.88, 0);
  }

  setOutfit('burka');
  setExpression('determined');

  return {
    rootGroup: characterGroup,
    skeleton,
    bones: byName,
    ready: Promise.all(pendingTextures),
    setOutfit,
    setExpression,
    resetPose
  };
}
