// Bora Pra Rua — Biblioteca Universal das 48 Poses 2D (Vanillaware / Spine-2D / ASK × Capcom)
// Convenção 2D (personagem olhando pra DIREITA = +X, +Y pra baixo):
// - Ângulos em graus (0° = apontando reto PRA BAIXO; NEGATIVO = pra FRENTE/+X; POSITIVO = pra TRÁS/-X)
//   Ex.: braço esticado horizontal pra frente (+X) = -90°; punho pro alto = -168°; pra trás = +45°.
//   Ex.: coxa levantada pra frente (chute médio) = -88°; chute alto = -124°; joelho dobrado pra trás = +95°.
// - torsoAngle: POSITIVO inclina PRA FRENTE (+X); NEGATIVO inclina PRA TRÁS (-X).
// - veilDrag: quanto o véu azul-celeste arrasta pra trás (-X); veilLift: elevação/onda do véu.

export const POSE_NAMES_48 = [
  '00_IDLE_HIGH', '01_IDLE_MID', '02_IDLE_LOW', '03_CROUCH',
  '04_WALK_CONTACT', '05_WALK_DOWN', '06_WALK_PASSING', '07_WALK_UP',
  '08_GUARD_STAND', '09_GUARD_CROUCH', '10_DASH_FWD', '11_DASH_BACK',
  '12_JUMP_ANTICIP', '13_JUMP_SPIN_BALL', '14_JUMP_APEX', '15_VICTORY',
  '16_PUNCH_ANTICIP', '17_PUNCH_LIGHT', '18_PUNCH_HEAVY', '19_PUNCH_FOLLOW',
  '20_KICK_CHAMBER', '21_KICK_MID', '22_KICK_HIGH', '23_KICK_FOLLOW',
  '24_CROUCH_PUNCH', '25_SWEEP_ANTICIP', '26_SWEEP_EXTREME', '27_SWEEP_FOLLOW',
  '28_LAUNCHER_ANTICIP', '29_LAUNCHER_EXTREME', '30_SP_CHARGE', '31_SP_RELEASE',
  '32_AIR_PUNCH_ANTICIP', '33_AIR_PUNCH_LIGHT', '34_AIR_SLAM_ANTICIP', '35_AIR_SLAM_IMPACT',
  '36_AIR_KICK_CHAMBER', '37_AIR_KICK_FLYING', '38_AIR_KICK_DIVE', '39_AIR_SPIN_KICK',
  '40_AIR_SP_RELEASE', '41_SUPER_POSE', '42_HIT_HEAD', '43_HIT_GUT',
  '44_AIR_HIT_LAUNCHED', '45_KNOCKDOWN_FLAT', '46_KNOCKDOWN_BOUNCE', '47_GETUP_RISE'
];

// Helper: define pose limpa com defaults naturais
function P(o) {
  return {
    hipX: 320,
    hipY: 368,
    torso: 8,
    head: -4,
    expr: 'determined',
    outfit: null,
    ground: true,
    spinBall: false,
    // Pernas: [coxa, joelho(rel), pe(rel)]  (coxa < 0 = pra frente, joelho > 0 = dobra pra trás!)
    legB: [24, 18, -28],
    legF: [-28, 32, -4],
    // Braços: [ombro, cotovelo(rel)]  (ombro < 0 = pra frente, cotovelo < 0 = dobra pra cima/frente!)
    armB: [-48, -68],
    armF: [-26, -92],
    skirtSwing: -18,
    skirtFlare: 1.0,
    veilDrag: 1.0,
    veilLift: 0.15,
    ...o
  };
}

export const POSES_2D_48 = [
  // ═══ FOLHA 1 — Base, Caminhada 4 Fases, Defesas, Dashes, Pulo 3 Estados & Vitória ═══
  // 00 IDLE_HIGH
  P({ hipY: 360, torso: 6, head: -3, legB: [22, 16, -24], legF: [-26, 28, -2], armB: [-54, -68], armF: [-24, -96], skirtSwing: -14, veilDrag: 0.85, veilLift: 0.08 }),
  // 01 IDLE_MID
  P({ hipY: 370, torso: 9, head: -5, legB: [26, 24, -32], legF: [-34, 40, -6], armB: [-48, -74], armF: [-18, -102], skirtSwing: -20, veilDrag: 0.95, veilLift: 0.14 }),
  // 02 IDLE_LOW
  P({ hipY: 382, torso: 12, head: -7, legB: [30, 32, -40], legF: [-42, 52, -10], armB: [-42, -80], armF: [-12, -108], skirtSwing: -26, veilDrag: 1.08, veilLift: 0.22 }),
  // 03 CROUCH
  P({ hipY: 448, torso: 22, head: -14, legB: [-18, 118, -72], legF: [-82, 100, -18], armB: [-52, -76], armF: [-24, -102], skirtSwing: -32, skirtFlare: 1.15, veilDrag: 1.05, veilLift: 0.10 }),

  // 04 WALK_CONTACT (Fase 1 ASK: passo largo, calcanhar da frente toca o chão)
  P({ hipY: 368, torso: 12, head: -6, legB: [36, 14, -32], legF: [-38, 12, -18], armB: [-56, -58], armF: [26, -64], skirtSwing: -32, skirtFlare: 1.12, veilDrag: 1.18, veilLift: 0.22 }),
  // 05 WALK_DOWN (Fase 2 ASK: joelho da frente absorve o peso — ponto mais baixo!)
  P({ hipY: 384, torso: 15, head: -8, legB: [28, 44, -26], legF: [-42, 50, -8], armB: [-38, -74], armF: [12, -76], skirtSwing: -38, skirtFlare: 1.10, veilDrag: 1.25, veilLift: 0.28 }),
  // 06 WALK_PASSING (Fase 3 ASK: perna de apoio reta, outra cruza dobrada)
  P({ hipY: 358, torso: 8, head: -4, legB: [-26, 76, 16], legF: [-6, 12, -6], armB: [-22, -82], armF: [-16, -88], skirtSwing: -22, skirtFlare: 0.96, veilDrag: 1.10, veilLift: 0.16 }),
  // 07 WALK_UP (Fase 4 ASK: impulso na ponta do pé — ponto mais alto!)
  P({ hipY: 348, torso: 10, head: -5, legB: [28, 16, 22], legF: [-46, 36, -6], armB: [22, -60], armF: [-54, -70], skirtSwing: -36, skirtFlare: 1.14, veilDrag: 1.22, veilLift: 0.30 }),

  // 08 GUARD_STAND
  P({ hipY: 374, torso: -6, head: 4, expr: 'fierce', legB: [26, 24, -32], legF: [-34, 42, -8], armB: [-76, -86], armF: [-68, -94], skirtSwing: -12, veilDrag: 0.78, veilLift: 0.05 }),
  // 09 GUARD_CROUCH
  P({ hipY: 452, torso: 14, head: -6, expr: 'fierce', legB: [-22, 122, -74], legF: [-84, 102, -18], armB: [-76, -88], armF: [-68, -96], skirtSwing: -26, skirtFlare: 1.12, veilDrag: 0.88, veilLift: 0.06 }),
  // 10 DASH_FWD (Arrancada inclinada com véu voando atrás!)
  P({ hipY: 392, torso: 30, head: -20, expr: 'fierce', legB: [56, 24, 18], legF: [-58, 62, -10], armB: [-68, -54], armF: [46, -44], skirtSwing: -58, skirtFlare: 1.20, veilDrag: 1.65, veilLift: 0.55 }),
  // 11 DASH_BACK (Salto recuado pra trás)
  P({ hipY: 356, torso: -20, head: 14, ground: false, legB: [-10, 26, 22], legF: [-62, 86, 18], armB: [-68, -56], armF: [-22, -78], skirtSwing: 26, skirtFlare: 1.08, veilDrag: 0.35, veilLift: 0.35 }),

  // 12 JUMP_ANTICIP (Squash de impulso / aterrissagem)
  P({ hipY: 434, torso: 26, head: -18, expr: 'fierce', legB: [-26, 106, -54], legF: [-78, 96, -18], armB: [36, -52], armF: [44, -46], skirtSwing: -36, skirtFlare: 1.18, veilDrag: 1.15, veilLift: 0.32 }),
  // 13 JUMP_SPIN_BALL (Bolinha giratória super compacta 360°!)
  P({ hipY: 330, torso: 44, head: 14, expr: 'fierce', ground: false, spinBall: true, legB: [-112, 124, 24], legF: [-120, 126, 24], armB: [-86, -104], armF: [-78, -108], skirtSwing: -18, skirtFlare: 0.85, veilDrag: 0.4, veilLift: 0.1 }),
  // 14 JUMP_APEX (No ar com joelhos dobrados pronto pra combo aéreo)
  P({ hipY: 334, torso: 10, head: -6, ground: false, legB: [-42, 92, 22], legF: [-74, 96, 18], armB: [-66, -68], armF: [-34, -92], skirtSwing: -32, skirtFlare: 1.08, veilDrag: 1.28, veilLift: 0.45 }),
  // 15 VICTORY (FATIMA em Nova York: rosto radiante REAL do Explode + Trench Coat caramelo + punho ao céu!)
  P({ hipY: 360, torso: -4, head: 2, expr: 'victory', outfit: 'ny', legB: [16, 10, -14], legF: [-18, 16, 0], armB: [-158, -14], armF: [18, -96], skirtSwing: -8, skirtFlare: 1.02, veilDrag: 0.5, veilLift: 0.1 }),

  // ═══ FOLHA 2 — Golpes de Chão em 3 Estados (Anticipation → Extreme → Follow-through) ═══
  // 16 PUNCH_ANTICIP
  P({ hipY: 374, torso: -4, head: 2, expr: 'fierce', legB: [28, 22, -30], legF: [-34, 40, -6], armB: [-58, -58], armF: [34, -92], skirtSwing: 14, veilDrag: 0.65, veilLift: 0.12 }),
  // 17 PUNCH_LIGHT (Jab rápido de mão da frente!)
  P({ hipY: 368, torso: 14, head: -8, expr: 'determined', legB: [32, 18, -32], legF: [-36, 40, -4], armB: [-90, -6], armF: [-18, -102], skirtSwing: -28, veilDrag: 1.22, veilLift: 0.22 }),
  // 18 PUNCH_HEAVY (Cruzado extremo com alcance máximo + linha de ação agressiva!)
  P({ hipY: 378, torso: 24, head: -14, expr: 'shout', legB: [46, 18, -14], legF: [-48, 54, -6], armB: [34, -76], armF: [-92, -4], skirtSwing: -48, skirtFlare: 1.18, veilDrag: 1.55, veilLift: 0.42 }),
  // 19 PUNCH_FOLLOW
  P({ hipY: 372, torso: 14, head: -8, legB: [30, 22, -30], legF: [-38, 44, -6], armB: [-42, -82], armF: [-54, -44], skirtSwing: -32, veilDrag: 1.25, veilLift: 0.25 }),

  // 20 KICK_CHAMBER (Joelho erguido alto carregando chute!)
  P({ hipY: 360, torso: -6, head: 4, expr: 'fierce', legB: [6, 14, -8], legF: [-102, 114, 20], armB: [-62, -74], armF: [-22, -96], skirtSwing: -24, skirtFlare: 1.10, veilDrag: 0.95, veilLift: 0.18 }),
  // 21 KICK_MID (Chute médio reto na altura do peito)
  P({ hipY: 366, torso: -16, head: 10, expr: 'fierce', legB: [18, 12, -10], legF: [-92, 6, 16], armB: [-58, -68], armF: [28, -64], skirtSwing: -42, skirtFlare: 1.26, veilDrag: 1.32, veilLift: 0.34 }),
  // 22 KICK_HIGH (Chutão alto extremo em arco estilo Capcom!)
  P({ hipY: 370, torso: -28, head: 18, expr: 'shout', legB: [24, 10, -8], legF: [-126, 4, 22], armB: [-72, -52], armF: [40, -48], skirtSwing: -56, skirtFlare: 1.35, veilDrag: 1.52, veilLift: 0.46 }),
  // 23 KICK_FOLLOW
  P({ hipY: 366, torso: -4, head: 2, legB: [14, 18, -12], legF: [-56, 52, 10], armB: [-54, -76], armF: [-18, -88], skirtSwing: -30, skirtFlare: 1.12, veilDrag: 1.15, veilLift: 0.22 }),

  // 24 CROUCH_PUNCH (Soco baixo agachado rápido à frente)
  P({ hipY: 448, torso: 24, head: -16, expr: 'fierce', legB: [-18, 116, -70], legF: [-82, 100, -18], armB: [-42, -88], armF: [-92, -6], skirtSwing: -36, skirtFlare: 1.16, veilDrag: 1.25, veilLift: 0.18 }),
  // 25 SWEEP_ANTICIP (Torcendo baixo preparando rasteira)
  P({ hipY: 468, torso: 26, head: -16, expr: 'fierce', legB: [-42, 122, -50], legF: [-92, 114, -18], armB: [-24, -44], armF: [-62, -78], skirtSwing: -24, skirtFlare: 1.18, veilDrag: 0.95, veilLift: 0.12 }),
  // 26 SWEEP_EXTREME (Rasteira longa estendida rente à calçada!)
  P({ hipY: 484, torso: -16, head: 12, expr: 'shout', legB: [-66, 124, -36], legF: [-78, 6, 24], armB: [32, -16], armF: [42, -46], skirtSwing: -46, skirtFlare: 1.32, veilDrag: 1.35, veilLift: 0.22 }),
  // 27 SWEEP_FOLLOW
  P({ hipY: 458, torso: 14, head: -8, legB: [-26, 120, -64], legF: [-72, 82, -10], armB: [-44, -76], armF: [-18, -88], skirtSwing: -30, skirtFlare: 1.15, veilDrag: 1.10, veilLift: 0.14 }),

  // 28 LAUNCHER_ANTICIP (Enrolada baixo carregando uppercut!)
  P({ hipY: 428, torso: 26, head: -16, expr: 'fierce', legB: [-12, 92, -52], legF: [-72, 88, -16], armB: [-48, -82], armF: [36, -86], skirtSwing: -28, skirtFlare: 1.16, veilDrag: 1.05, veilLift: 0.18 }),
  // 29 LAUNCHER_EXTREME (Uppercut / Shoryuken subindo com punho ao céu!)
  P({ hipY: 324, torso: -12, head: -8, expr: 'shout', ground: false, legB: [18, 16, 24], legF: [-88, 106, 22], armB: [34, -72], armF: [-166, -10], skirtSwing: -22, skirtFlare: 1.14, veilDrag: 0.95, veilLift: -0.25 }),
  // 30 SP_CHARGE (Recolhendo braços pra arremessar a burca)
  P({ hipY: 378, torso: -6, head: 4, expr: 'fierce', legB: [30, 24, -32], legF: [-38, 46, -8], armB: [-72, -96], armF: [-64, -98], skirtSwing: 16, veilDrag: 0.85, veilLift: 0.30 }),
  // 31 SP_RELEASE (Arremesso dramático dos dois braços pra frente — SEM projétil!)
  P({ hipY: 376, torso: 24, head: -14, expr: 'shout', legB: [46, 18, -14], legF: [-48, 54, -6], armB: [-98, -8], armF: [-84, -8], skirtSwing: -52, skirtFlare: 1.22, veilDrag: 1.68, veilLift: 0.52 }),

  // ═══ FOLHA 3 — Combos Aéreos, Especial ★, Dor & Queda/Levantar ═══
  // 32 AIR_PUNCH_ANTICIP
  P({ hipY: 336, torso: 4, head: -2, expr: 'fierce', ground: false, legB: [-44, 92, 22], legF: [-76, 98, 20], armB: [-66, -64], armF: [28, -94], skirtSwing: -24, veilDrag: 1.10, veilLift: 0.32 }),
  // 33 AIR_PUNCH_LIGHT
  P({ hipY: 336, torso: 18, head: -10, expr: 'fierce', ground: false, legB: [-42, 92, 22], legF: [-78, 100, 20], armB: [28, -74], armF: [-92, -6], skirtSwing: -42, veilDrag: 1.42, veilLift: 0.42 }),
  // 34 AIR_SLAM_ANTICIP (Dois punhos erguidos acima da cabeça no ar!)
  P({ hipY: 334, torso: -14, head: 8, expr: 'shout', ground: false, legB: [-40, 88, 22], legF: [-68, 94, 22], armB: [-160, -24], armF: [-150, -32], skirtSwing: -24, veilDrag: 1.15, veilLift: 0.25 }),
  // 35 AIR_SLAM_IMPACT (Martelada aérea descendo com os dois punhos!)
  P({ hipY: 344, torso: 28, head: -16, expr: 'shout', ground: false, legB: [-58, 100, 24], legF: [-86, 106, 22], armB: [-52, -16], armF: [-44, -20], skirtSwing: -48, veilDrag: 1.50, veilLift: 0.56 }),

  // 36 AIR_KICK_CHAMBER
  P({ hipY: 338, torso: 4, head: -2, expr: 'fierce', ground: false, legB: [-46, 94, 22], legF: [-106, 114, 22], armB: [-66, -70], armF: [-22, -88], skirtSwing: -32, veilDrag: 1.22, veilLift: 0.36 }),
  // 37 AIR_KICK_FLYING (Voadora lateral clássica estendida no ar!)
  P({ hipY: 340, torso: -18, head: 12, expr: 'shout', ground: false, legB: [-54, 108, 22], legF: [-92, 4, 18], armB: [-62, -64], armF: [36, -54], skirtSwing: -52, skirtFlare: 1.28, veilDrag: 1.58, veilLift: 0.48 }),
  // 38 AIR_KICK_DIVE (Chute diagonal mergulhando pra baixo-frente!)
  P({ hipY: 326, torso: -14, head: 10, expr: 'shout', ground: false, legB: [-68, 112, 22], legF: [-54, 4, 24], armB: [-76, -48], armF: [42, -46], skirtSwing: -46, skirtFlare: 1.22, veilDrag: 1.54, veilLift: 0.58 }),
  // 39 AIR_SPIN_KICK (Chute giratório horizontal no ar)
  P({ hipY: 338, torso: -10, head: 8, expr: 'fierce', ground: false, legB: [-28, 108, 24], legF: [-100, 4, 20], armB: [-110, -40], armF: [52, -46], skirtSwing: -54, skirtFlare: 1.32, veilDrag: 1.62, veilLift: 0.50 }),

  // 40 AIR_SP_RELEASE
  P({ hipY: 336, torso: 18, head: -10, expr: 'shout', ground: false, legB: [-46, 92, 22], legF: [-76, 98, 22], armB: [-96, -8], armF: [-82, -8], skirtSwing: -46, veilDrag: 1.52, veilLift: 0.48 }),
  // 41 SUPER_POSE ("NÃO NOS CALARÃO!!" — Punho erguido heroicamente ao céu, véu azul-celeste esvoaçando!)
  P({ hipY: 364, torso: -8, head: -6, expr: 'shout', legB: [28, 18, -26], legF: [-30, 34, -4], armB: [-164, -10], armF: [-28, -94], skirtSwing: -44, skirtFlare: 1.20, veilDrag: 1.62, veilLift: 0.52 }),
  // 42 HIT_HEAD (Cabeça jogada pra trás levando golpe alto!)
  P({ hipY: 374, torso: -24, head: -22, expr: 'hurt_scream', legB: [26, 22, -28], legF: [-28, 36, -8], armB: [-118, -32], armF: [36, -42], skirtSwing: 26, veilDrag: 0.42, veilLift: 0.25 }),
  // 43 HIT_GUT (Dobrada no estômago com careta > <!)
  P({ hipY: 396, torso: 30, head: 14, expr: 'hurt_wince', legB: [24, 30, -32], legF: [-44, 54, -10], armB: [-42, -96], armF: [-30, -102], skirtSwing: -34, veilDrag: 1.18, veilLift: 0.34 }),

  // 44 AIR_HIT_LAUNCHED (Voando de costas em arco — juggle!)
  P({ hipY: 342, torso: -64, head: -20, expr: 'hurt_scream', ground: false, legB: [-34, 48, 22], legF: [-54, 62, 20], armB: [-134, -26], armF: [-104, -36], skirtSwing: 42, veilDrag: 0.25, veilLift: -0.20 }),
  // 45 KNOCKDOWN_FLAT (Caída chapada de costas na calçada!)
  P({ hipY: 522, torso: -88, head: 10, expr: 'hurt_wince', ground: false, legB: [-76, 12, 22], legF: [-86, 18, 20], armB: [-122, -26], armF: [-62, -34], skirtSwing: 26, skirtFlare: 1.05, veilDrag: 0.35, veilLift: -0.35 }),
  // 46 KNOCKDOWN_BOUNCE (Quique no chão com cabeça e pernas levantando!)
  P({ hipY: 492, torso: -70, head: 22, expr: 'hurt_scream', ground: false, legB: [-62, 46, 20], legF: [-86, 60, 20], armB: [-106, -34], armF: [-74, -44], skirtSwing: 34, skirtFlare: 1.12, veilDrag: 0.40, veilLift: -0.15 }),
  // 47 GETUP_RISE (Apoiando mão e joelho no chão se levantando!)
  P({ hipY: 454, torso: 28, head: -18, expr: 'fierce', legB: [-26, 114, -56], legF: [-88, 98, -14], armB: [-46, -12], armF: [-34, -92], skirtSwing: -30, skirtFlare: 1.14, veilDrag: 1.02, veilLift: 0.14 })
];
