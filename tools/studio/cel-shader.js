// Bora Pra Rua — Shader Cel-Shading HQ (Guilty Gear Xrd × Fiona Staples)
// Suporta 100% SkinnedMesh (ossos WebGL2), sombras coloridas (nunca cinza sujo),
// normais faciais planas (flatFace), rim light e contorno interno seletivo (Inverted Hull).

import * as THREE from './vendor/three.module.min.js';

const CEL_VERT = /* glsl */ `
#include <common>
#include <uv_pars_vertex>
#include <skinning_pars_vertex>

varying vec3 vWorldNormal;
varying vec3 vViewDir;
varying vec2 vUv2;
varying vec3 vLocalPos;

void main() {
  vUv2 = uv;
  vLocalPos = position;

  #include <beginnormal_vertex>
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <defaultnormal_vertex>

  #include <begin_vertex>
  #include <skinning_vertex>
  #include <project_vertex>

  vec4 worldPosition = modelMatrix * vec4(transformed, 1.0);
  vWorldNormal = normalize(mat3(modelMatrix) * objectNormal);
  vViewDir = normalize(cameraPosition - worldPosition.xyz);
}
`;

const CEL_FRAG = /* glsl */ `
precision highp float;

uniform vec3 uBaseColor;
uniform vec3 uShadowColor;
uniform vec3 uRimColor;
uniform vec3 uSpecColor;
uniform vec3 uLightDir;
uniform float uShadowThreshold;
uniform float uShadowSoftness;
uniform float uRimPower;
uniform float uRimStrength;
uniform float uSpecStrength;
uniform float uSpecCutoff;
uniform float uFlatFace;
uniform float uHasMap;
uniform sampler2D uMap;

varying vec3 vWorldNormal;
varying vec3 vViewDir;
varying vec2 vUv2;
varying vec3 vLocalPos;

void main() {
  vec3 N = normalize(vWorldNormal);
  vec3 V = normalize(vViewDir);
  vec3 L = normalize(uLightDir);

  // Truque Guilty Gear Xrd: no rosto, suaviza a normal para evitar sombras 3D feias no nariz/bochechas
  vec3 litN = mix(N, normalize(mix(N, V, 0.58)), uFlatFace);
  float ndl = dot(litN, L);

  // Degrau duro de quadrinho (2 tons chapados com antialias limpo)
  float litFactor = smoothstep(
    uShadowThreshold - uShadowSoftness,
    uShadowThreshold + uShadowSoftness,
    ndl
  );

  vec3 baseCol = uBaseColor;
  vec3 shadCol = uShadowColor;

  if (uHasMap > 0.5) {
    vec4 tex = texture2D(uMap, vUv2);
    // Preserva a saturação da pintura 2D na luz e tinge a sombra com cor rica (nunca cinza)
    baseCol = tex.rgb * uBaseColor;
    vec3 shadowTint = uShadowColor / max(uBaseColor, vec3(0.001));
    shadCol = tex.rgb * shadowTint;
  }

  vec3 col = mix(shadCol, baseCol, litFactor);

  // Brilho especular chapado (cabelo, botas, ouro)
  if (uSpecStrength > 0.001) {
    vec3 H = normalize(L + V);
    float ndh = max(dot(N, H), 0.0);
    float specBand = smoothstep(uSpecCutoff - 0.02, uSpecCutoff + 0.02, ndh) * litFactor;
    col = mix(col, uSpecColor, specBand * uSpecStrength);
  }

  // Rim light sutil na borda iluminada (separa membros e dá volume de HQ)
  if (uRimStrength > 0.001) {
    float fresnel = pow(1.0 - max(dot(N, V), 0.0), uRimPower);
    float rimMask = smoothstep(0.45, 0.62, fresnel) * smoothstep(-0.15, 0.25, ndl);
    col = mix(col, uRimColor, rimMask * uRimStrength);
  }

  gl_FragColor = vec4(col, 1.0);
}
`;

const OUTLINE_VERT = /* glsl */ `
#include <common>
#include <skinning_pars_vertex>

uniform float uThickness;

void main() {
  #include <beginnormal_vertex>
  #include <skinbase_vertex>
  #include <skinnormal_vertex>

  #include <begin_vertex>
  transformed += normalize(objectNormal) * uThickness;
  #include <skinning_vertex>
  #include <project_vertex>
}
`;

const OUTLINE_FRAG = /* glsl */ `
precision highp float;
uniform vec3 uColor;
void main() {
  gl_FragColor = vec4(uColor, 1.0);
}
`;

export const STUDIO_LIGHT_DIR = new THREE.Vector3(-0.38, 0.62, 0.68).normalize();

export function createCelMaterial({
  base = '#ffffff',
  shadow = '#8888aa',
  rim = '#ffffff',
  spec = '#ffffff',
  shadowThreshold = 0.08,
  shadowSoftness = 0.025,
  rimPower = 2.8,
  rimStrength = 0.16,
  specStrength = 0.0,
  specCutoff = 0.92,
  flatFace = false,
  map = null,
  side = THREE.FrontSide
} = {}) {
  return new THREE.ShaderMaterial({
    vertexShader: CEL_VERT,
    fragmentShader: CEL_FRAG,
    side,
    uniforms: {
      uBaseColor: { value: new THREE.Color(base) },
      uShadowColor: { value: new THREE.Color(shadow) },
      uRimColor: { value: new THREE.Color(rim) },
      uSpecColor: { value: new THREE.Color(spec) },
      uLightDir: { value: STUDIO_LIGHT_DIR.clone() },
      uShadowThreshold: { value: shadowThreshold },
      uShadowSoftness: { value: shadowSoftness },
      uRimPower: { value: rimPower },
      uRimStrength: { value: rimStrength },
      uSpecStrength: { value: specStrength },
      uSpecCutoff: { value: specCutoff },
      uFlatFace: { value: flatFace ? 1.0 : 0.0 },
      uHasMap: { value: map ? 1.0 : 0.0 },
      uMap: { value: map }
    }
  });
}

export function createOutlineMaterial(thickness = 0.0085, color = '#160f1c') {
  return new THREE.ShaderMaterial({
    vertexShader: OUTLINE_VERT,
    fragmentShader: OUTLINE_FRAG,
    side: THREE.BackSide,
    uniforms: {
      uThickness: { value: thickness },
      uColor: { value: new THREE.Color(color) }
    }
  });
}

// Clona um Mesh ou SkinnedMesh como contorno BackSide ligado exatamente ao mesmo esqueleto
export function attachInkOutline(mesh, thickness = 0.0085, color = '#160f1c') {
  const mat = createOutlineMaterial(thickness, color);
  let out;
  if (mesh.isSkinnedMesh) {
    out = new THREE.SkinnedMesh(mesh.geometry, mat);
    out.bind(mesh.skeleton, mesh.bindMatrix);
  } else {
    out = new THREE.Mesh(mesh.geometry, mat);
  }
  out.renderOrder = -1;
  out.name = (mesh.name || 'part') + '_outline';
  return out;
}
