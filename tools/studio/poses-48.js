// Bora Pra Rua — Biblioteca Universal das 48 Poses (SPRITE_CELLS_48)
// Baseada em The Animator's Survival Kit (Richard Williams) × Capcom / MvC2:
// - Idle 3 estados, Caminhada 4 fases (Contact → Down → Passing → Up)
// - Golpes em 3 estados (Anticipation → Extreme → Follow-through)
// - Overlapping action real nos ossos secundários (capeBack, veilTail, skirt, hair)
// - Expressão facial e troca automática de figurino (ex.: Vitória NY na célula 15!)

import * as THREE from './vendor/three.module.min.js';

const D = Math.PI / 180; // graus → radianos

// Helper para definir rotação [rx, ry, rz] em graus
const rot = (x = 0, y = 0, z = 0) => [x * D, y * D, z * D];

/**
 * Convenção matemática verificada do esqueleto (bind pose em pé olhando +Z):
 * - rootYaw padrão = 66° (ângulo clássico 3/4 de fliperama olhando pra DIREITA!)
 * - Membros pendurados (-Y): rx NEGATIVO levanta PRA FRENTE (+Z); rx POSITIVO joga PRA TRÁS (-Z).
 * - Joelhos (shin): dobra pra trás => rx POSITIVO (+20° a +125°).
 * - Cotovelos (forearm): dobra pra frente => rx NEGATIVO (-20° a -125°).
 * - Tronco/Cabeça (+Y): rx POSITIVO inclina PRA FRENTE; rx NEGATIVO inclina PRA TRÁS.
 * - Capa/Véu/Cabelo (-Y): rx POSITIVO arrasta PRA TRÁS (-Z, overlapping action!).
 * - Braço/Perna Esq (+X): rz POSITIVO abre pro lado; Braço/Perna Dir (-X): rz NEGATIVO abre pro lado.
 */

export const POSE_NAMES_48 = [
  // Folha 1 (0..15)
  '00_IDLE_HIGH', '01_IDLE_MID', '02_IDLE_LOW', '03_CROUCH',
  '04_WALK_CONTACT', '05_WALK_DOWN', '06_WALK_PASSING', '07_WALK_UP',
  '08_GUARD_STAND', '09_GUARD_CROUCH', '10_DASH_FWD', '11_DASH_BACK',
  '12_JUMP_ANTICIP', '13_JUMP_SPIN_BALL', '14_JUMP_APEX', '15_VICTORY',
  // Folha 2 (16..31)
  '16_PUNCH_ANTICIP', '17_PUNCH_LIGHT', '18_PUNCH_HEAVY', '19_PUNCH_FOLLOW',
  '20_KICK_CHAMBER', '21_KICK_MID', '22_KICK_HIGH', '23_KICK_FOLLOW',
  '24_CROUCH_PUNCH', '25_SWEEP_ANTICIP', '26_SWEEP_EXTREME', '27_SWEEP_FOLLOW',
  '28_LAUNCHER_ANTICIP', '29_LAUNCHER_EXTREME', '30_SP_CHARGE', '31_SP_RELEASE',
  // Folha 3 (32..47)
  '32_AIR_PUNCH_ANTICIP', '33_AIR_PUNCH_LIGHT', '34_AIR_SLAM_ANTICIP', '35_AIR_SLAM_IMPACT',
  '36_AIR_KICK_CHAMBER', '37_AIR_KICK_FLYING', '38_AIR_KICK_DIVE', '39_AIR_SPIN_KICK',
  '40_AIR_SP_RELEASE', '41_SUPER_POSE', '42_HIT_HEAD', '43_HIT_GUT',
  '44_AIR_HIT_LAUNCHED', '45_KNOCKDOWN_FLAT', '46_KNOCKDOWN_BOUNCE', '47_GETUP_RISE'
];

export const POSES_48 = [
  // ═══════════════════════════════════════════════════════════════════════
  // FOLHA 1 — Base, Caminhada 4 Fases, Defesas, Dashes, Pulo 3 Estados & Vitória
  // ═══════════════════════════════════════════════════════════════════════

  // 00: IDLE_HIGH (Guarda firme, inspirando alto)
  {
    rootYaw: 64, hipsY: 0.85, expr: 'determined', ground: true,
    bones: {
      hips: rot(4, -14, 0), spine: rot(5, 8, 0), chest: rot(3, 10, 0), head: rot(-4, -6, 2),
      upperArmL: rot(-56, 12, 16), forearmL: rot(-86, 0, -14), handL: rot(0, 0, 0),
      upperArmR: rot(-38, -14, -20), forearmR: rot(-105, 0, 18), handR: rot(0, 0, 0),
      thighL: rot(-24, 14, 8), shinL: rot(28, 0, 0), footL: rot(-4, 0, 0),
      thighR: rot(16, -14, -10), shinR: rot(18, 0, 0), footR: rot(-28, 0, 0),
      capeBack1: rot(16, 0, 0), capeBack2: rot(10, 0, 0), capeBack3: rot(8, 0, 0),
      veilTail1: rot(18, 0, 0), veilTail2: rot(12, 0, 0),
      skirtFront: rot(-12, 0, 0), skirtBack: rot(14, 0, 0)
    }
  },
  // 01: IDLE_MID (Respiração intermediária)
  {
    rootYaw: 64, hipsY: 0.81, expr: 'determined', ground: true,
    bones: {
      hips: rot(6, -14, 0), spine: rot(8, 8, 0), chest: rot(5, 10, 0), head: rot(-6, -6, 0),
      upperArmL: rot(-50, 14, 20), forearmL: rot(-92, 0, -16),
      upperArmR: rot(-32, -14, -22), forearmR: rot(-110, 0, 20),
      thighL: rot(-32, 14, 10), shinL: rot(40, 0, 0), footL: rot(-8, 0, 0),
      thighR: rot(18, -14, -10), shinR: rot(28, 0, 0), footR: rot(-36, 0, 0),
      capeBack1: rot(22, 0, 0), capeBack2: rot(16, 0, 0), capeBack3: rot(12, 0, 0),
      veilTail1: rot(24, 0, 0), veilTail2: rot(16, 0, 0),
      skirtFront: rot(-16, 0, 0), skirtBack: rot(18, 0, 0)
    }
  },
  // 02: IDLE_LOW (Peso baixo nos joelhos, roupa assentando atrás)
  {
    rootYaw: 64, hipsY: 0.77, expr: 'determined', ground: true,
    bones: {
      hips: rot(8, -16, 0), spine: rot(11, 10, 0), chest: rot(6, 10, 0), head: rot(-9, -6, -2),
      upperArmL: rot(-44, 16, 24), forearmL: rot(-98, 0, -18),
      upperArmR: rot(-26, -16, -25), forearmR: rot(-114, 0, 22),
      thighL: rot(-40, 14, 12), shinL: rot(52, 0, 0), footL: rot(-12, 0, 0),
      thighR: rot(20, -14, -12), shinR: rot(38, 0, 0), footR: rot(-44, 0, 0),
      capeBack1: rot(28, 0, 0), capeBack2: rot(20, 0, 0), capeBack3: rot(14, 0, 0),
      veilTail1: rot(30, 0, 0), veilTail2: rot(18, 0, 0),
      skirtFront: rot(-20, 0, 0), skirtBack: rot(24, 0, 0)
    }
  },
  // 03: CROUCH (Agachado compacto, pronto pra defender/atacar)
  {
    rootYaw: 64, hipsY: 0.50, expr: 'determined', ground: true,
    bones: {
      hips: rot(16, -12, 0), spine: rot(18, 8, 0), chest: rot(12, 8, 0), head: rot(-24, -6, 0),
      upperArmL: rot(-52, 16, 22), forearmL: rot(-92, 0, -18),
      upperArmR: rot(-34, -18, -24), forearmR: rot(-108, 0, 22),
      thighL: rot(-92, 16, 14), shinL: rot(106, 0, 0), footL: rot(-16, 0, 0),
      thighR: rot(-48, -14, -14), shinR: rot(118, 0, 0), footR: rot(-56, 0, 0),
      capeBack1: rot(36, 0, 0), capeBack2: rot(24, 0, 0), capeBack3: rot(-12, 0, 0),
      veilTail1: rot(32, 0, 0), veilTail2: rot(16, 0, 0),
      skirtFront: rot(-45, 0, 0), skirtBack: rot(36, 0, 0)
    }
  },

  // 04: WALK_CONTACT (Fase 1 ASK: calcanhar dianteiro toca o chão)
  {
    rootYaw: 74, hipsY: 0.83, expr: 'determined', ground: true,
    bones: {
      hips: rot(6, -18, 0), spine: rot(7, 12, 0), chest: rot(6, 14, 0), head: rot(-8, -10, 0),
      upperArmL: rot(24, 0, 14), forearmL: rot(-68, 0, -10),
      upperArmR: rot(-54, -8, -16), forearmR: rot(-86, 0, 12),
      thighL: rot(-36, 6, 4), shinL: rot(10, 0, 0), footL: rot(-18, 0, 0),
      thighR: rot(32, -6, -4), shinR: rot(16, 0, 0), footR: rot(-36, 0, 0),
      capeBack1: rot(26, 0, 0), capeBack2: rot(20, 0, 0), capeBack3: rot(14, 0, 0),
      veilTail1: rot(28, 0, 0), veilTail2: rot(20, 0, 0),
      skirtFront: rot(-24, 0, 0), skirtBack: rot(28, 0, 0)
    }
  },
  // 05: WALK_DOWN (Fase 2 ASK: joelho absorve o peso — ponto mais baixo!)
  {
    rootYaw: 74, hipsY: 0.77, expr: 'determined', ground: true,
    bones: {
      hips: rot(10, -10, 0), spine: rot(10, 8, 0), chest: rot(7, 8, 0), head: rot(-12, -8, 0),
      upperArmL: rot(10, 0, 16), forearmL: rot(-76, 0, -12),
      upperArmR: rot(-42, -6, -18), forearmR: rot(-94, 0, 14),
      thighL: rot(-38, 4, 4), shinL: rot(48, 0, 0), footL: rot(-12, 0, 0),
      thighR: rot(24, -4, -4), shinR: rot(52, 0, 0), footR: rot(-30, 0, 0),
      capeBack1: rot(32, 0, 0), capeBack2: rot(24, 0, 0), capeBack3: rot(16, 0, 0),
      veilTail1: rot(34, 0, 0), veilTail2: rot(22, 0, 0),
      skirtFront: rot(-26, 0, 0), skirtBack: rot(30, 0, 0)
    }
  },
  // 06: WALK_PASSING (Fase 3 ASK: perna de apoio reta, outra cruza dobrada)
  {
    rootYaw: 74, hipsY: 0.85, expr: 'determined', ground: true,
    bones: {
      hips: rot(5, 4, 0), spine: rot(6, -4, 0), chest: rot(4, -4, 0), head: rot(-6, 4, 0),
      upperArmL: rot(-22, 8, 16), forearmL: rot(-84, 0, -14),
      upperArmR: rot(-18, -8, -18), forearmR: rot(-96, 0, 14),
      thighL: rot(-6, 2, 2), shinL: rot(12, 0, 0), footL: rot(-6, 0, 0),
      thighR: rot(-34, -4, -4), shinR: rot(76, 0, 0), footR: rot(14, 0, 0),
      capeBack1: rot(24, 0, 0), capeBack2: rot(18, 0, 0), capeBack3: rot(12, 0, 0),
      veilTail1: rot(26, 0, 0), veilTail2: rot(18, 0, 0),
      skirtFront: rot(-18, 0, 0), skirtBack: rot(22, 0, 0)
    }
  },
  // 07: WALK_UP (Fase 4 ASK: impulso na ponta do pé — ponto mais alto!)
  {
    rootYaw: 74, hipsY: 0.90, expr: 'determined', ground: true,
    bones: {
      hips: rot(4, 16, 0), spine: rot(5, -10, 0), chest: rot(4, -12, 0), head: rot(-5, 8, 0),
      upperArmL: rot(-52, 10, 14), forearmL: rot(-82, 0, -12),
      upperArmR: rot(24, 0, -16), forearmR: rot(-64, 0, 10),
      thighL: rot(26, 4, 4), shinL: rot(14, 0, 0), footL: rot(24, 0, 0),
      thighR: rot(-46, -6, -4), shinR: rot(38, 0, 0), footR: rot(-10, 0, 0),
      capeBack1: rot(28, 0, 0), capeBack2: rot(22, 0, 0), capeBack3: rot(18, 0, 0),
      veilTail1: rot(30, 0, 0), veilTail2: rot(22, 0, 0),
      skirtFront: rot(-26, 0, 0), skirtBack: rot(28, 0, 0)
    }
  },

  // 08: GUARD_STAND (Defesa em pé: antebraços cruzados protegendo o rosto)
  {
    rootYaw: 66, hipsY: 0.80, expr: 'fierce', ground: true,
    bones: {
      hips: rot(-6, -14, 0), spine: rot(-6, 6, 0), chest: rot(4, 8, 0), head: rot(8, -6, 0),
      upperArmL: rot(-78, -26, 8), forearmL: rot(-108, 0, -24),
      upperArmR: rot(-74, 24, -12), forearmR: rot(-112, 0, 26),
      thighL: rot(-34, 12, 10), shinL: rot(44, 0, 0), footL: rot(-8, 0, 0),
      thighR: rot(20, -12, -10), shinR: rot(30, 0, 0), footR: rot(-38, 0, 0),
      capeBack1: rot(16, 0, 0), capeBack2: rot(10, 0, 0), capeBack3: rot(8, 0, 0),
      veilTail1: rot(16, 0, 0), veilTail2: rot(10, 0, 0),
      skirtFront: rot(-14, 0, 0), skirtBack: rot(16, 0, 0)
    }
  },
  // 09: GUARD_CROUCH (Defesa agachada)
  {
    rootYaw: 66, hipsY: 0.49, expr: 'fierce', ground: true,
    bones: {
      hips: rot(10, -12, 0), spine: rot(14, 6, 0), chest: rot(10, 6, 0), head: rot(-12, -6, 0),
      upperArmL: rot(-82, -26, 8), forearmL: rot(-108, 0, -24),
      upperArmR: rot(-76, 26, -12), forearmR: rot(-112, 0, 26),
      thighL: rot(-94, 16, 14), shinL: rot(108, 0, 0), footL: rot(-14, 0, 0),
      thighR: rot(-52, -14, -14), shinR: rot(120, 0, 0), footR: rot(-54, 0, 0),
      capeBack1: rot(30, 0, 0), capeBack2: rot(20, 0, 0), capeBack3: rot(-10, 0, 0),
      veilTail1: rot(24, 0, 0), veilTail2: rot(14, 0, 0),
      skirtFront: rot(-44, 0, 0), skirtBack: rot(34, 0, 0)
    }
  },
  // 10: DASH_FWD (Arrancada pra frente com burca esvoaçando horizontalmente atrás!)
  {
    rootYaw: 74, hipsY: 0.72, expr: 'fierce', ground: true,
    bones: {
      hips: rot(22, -14, 0), spine: rot(16, 6, 0), chest: rot(10, 6, 0), head: rot(-34, -4, 0),
      upperArmL: rot(-62, 10, 14), forearmL: rot(-74, 0, -10),
      upperArmR: rot(48, 0, -18), forearmR: rot(-56, 0, 10),
      thighL: rot(-62, 8, 6), shinL: rot(66, 0, 0), footL: rot(-16, 0, 0),
      thighR: rot(48, -8, -6), shinR: rot(28, 0, 0), footR: rot(20, 0, 0),
      capeBack1: rot(18, 0, 0), capeBack2: rot(14, 0, 0), capeBack3: rot(8, 0, 0),
      capeSideL: rot(14, 0, 12), capeSideR: rot(14, 0, -12),
      veilTail1: rot(28, 0, 0), veilTail2: rot(16, 0, 0),
      skirtFront: rot(-36, 0, 0), skirtBack: rot(42, 0, 0)
    }
  },
  // 11: DASH_BACK (Salto evasivo pra trás inclinado)
  {
    rootYaw: 72, hipsY: 0.86, expr: 'determined', ground: false,
    bones: {
      hips: rot(-22, -10, 0), spine: rot(-10, 6, 0), chest: rot(-6, 6, 0), head: rot(20, -4, 0),
      upperArmL: rot(-68, 12, 24), forearmL: rot(-72, 0, -16),
      upperArmR: rot(-28, -10, -28), forearmR: rot(-84, 0, 14),
      thighL: rot(-58, 10, 8), shinL: rot(84, 0, 0), footL: rot(20, 0, 0),
      thighR: rot(-12, -8, -8), shinR: rot(22, 0, 0), footR: rot(26, 0, 0),
      capeBack1: rot(-12, 0, 0), capeBack2: rot(-10, 0, 0), capeBack3: rot(-8, 0, 0),
      veilTail1: rot(-8, 0, 0), veilTail2: rot(-6, 0, 0),
      skirtFront: rot(-38, 0, 0), skirtBack: rot(8, 0, 0)
    }
  },

  // 12: JUMP_ANTICIP (Squash de impulso / aterrissagem)
  {
    rootYaw: 64, hipsY: 0.56, expr: 'fierce', ground: true,
    bones: {
      hips: rot(18, -10, 0), spine: rot(16, 6, 0), chest: rot(10, 6, 0), head: rot(-28, -4, 0),
      upperArmL: rot(42, 0, 20), forearmL: rot(-56, 0, -10),
      upperArmR: rot(46, 0, -22), forearmR: rot(-52, 0, 10),
      thighL: rot(-86, 12, 10), shinL: rot(102, 0, 0), footL: rot(-18, 0, 0),
      thighR: rot(-64, -10, -10), shinR: rot(96, 0, 0), footR: rot(-28, 0, 0),
      capeBack1: rot(6, 0, 0), capeBack2: rot(-8, 0, 0), capeBack3: rot(-14, 0, 0),
      veilTail1: rot(16, 0, 0), veilTail2: rot(8, 0, 0),
      skirtFront: rot(-42, 0, 0), skirtBack: rot(32, 0, 0)
    }
  },
  // 13: JUMP_SPIN_BALL (Bolinha giratória super compacta com manto enrolado no corpo!)
  {
    rootYaw: 74, hipsY: 0.88, expr: 'fierce', ground: false,
    bones: {
      hips: rot(48, 0, 0), spine: rot(32, 0, 0), chest: rot(28, 0, 0), head: rot(24, 0, 0),
      upperArmL: rot(-92, -18, 18), forearmL: rot(-112, 0, -24),
      upperArmR: rot(-92, 18, -18), forearmR: rot(-112, 0, 24),
      thighL: rot(-124, 8, 10), shinL: rot(132, 0, 0), footL: rot(28, 0, 0),
      thighR: rot(-122, -8, -10), shinR: rot(132, 0, 0), footR: rot(28, 0, 0),
      capeBack1: rot(-52, 0, 0), capeBack2: rot(-44, 0, 0), capeBack3: rot(-38, 0, 0),
      veilTail1: rot(-46, 0, 0), veilTail2: rot(-36, 0, 0),
      skirtFront: rot(-74, 0, 0), skirtBack: rot(-12, 0, 0)
    }
  },
  // 14: JUMP_APEX (No ar com joelhos dobrados pronto pra combo aéreo)
  {
    rootYaw: 66, hipsY: 0.96, expr: 'determined', ground: false,
    bones: {
      hips: rot(8, -12, 0), spine: rot(10, 8, 0), chest: rot(6, 8, 0), head: rot(-10, -4, 0),
      upperArmL: rot(-68, 10, 24), forearmL: rot(-86, 0, -16),
      upperArmR: rot(-48, -12, -26), forearmR: rot(-104, 0, 18),
      thighL: rot(-76, 12, 10), shinL: rot(96, 0, 0), footL: rot(20, 0, 0),
      thighR: rot(-46, -10, -10), shinR: rot(92, 0, 0), footR: rot(24, 0, 0),
      capeBack1: rot(36, 0, 0), capeBack2: rot(24, 0, 0), capeBack3: rot(18, 0, 0),
      veilTail1: rot(34, 0, 0), veilTail2: rot(24, 0, 0),
      skirtFront: rot(-36, 0, 0), skirtBack: rot(30, 0, 0)
    }
  },
  // 15: VICTORY (FATIMA em Nova York: Trench Coat caramelo, cabelo solto, punho erguido e sorriso radiante!)
  {
    rootYaw: 32, hipsY: 0.86, expr: 'victory', outfit: 'ny', ground: true,
    bones: {
      hips: rot(0, -14, -4), spine: rot(-4, 10, 4), chest: rot(-4, 12, 4), head: rot(-4, -14, 6),
      upperArmL: rot(-152, 8, 22), forearmL: rot(-24, 0, -12),
      upperArmR: rot(-18, -12, -32), forearmR: rot(-96, 0, 42), // mão na cintura!
      thighL: rot(-12, 12, 10), shinL: rot(16, 0, 0), footL: rot(-4, 0, 0),
      thighR: rot(10, -14, -12), shinR: rot(10, 0, 0), footR: rot(-16, 0, 0),
      hairBack1: rot(24, 10, 8), hairBack2: rot(18, 12, 6),
      skirtFront: rot(-10, 0, 0), skirtBack: rot(16, 0, 0)
    }
  },

  // ═══════════════════════════════════════════════════════════════════════
  // FOLHA 2 — Golpes de Chão em 3 Estados (Anticipation → Extreme → Follow-through)
  // ═══════════════════════════════════════════════════════════════════════

  // 16: PUNCH_ANTICIP (Ombro direito recolhido, quadril carregando força)
  {
    rootYaw: 64, hipsY: 0.80, expr: 'fierce', ground: true,
    bones: {
      hips: rot(8, -28, 0), spine: rot(8, -16, 0), chest: rot(6, -18, 0), head: rot(-6, 36, 0),
      upperArmL: rot(-68, 16, 18), forearmL: rot(-64, 0, -12),
      upperArmR: rot(28, -10, -28), forearmR: rot(-104, 0, 14),
      thighL: rot(-34, 16, 10), shinL: rot(42, 0, 0), footL: rot(-8, 0, 0),
      thighR: rot(24, -16, -10), shinR: rot(26, 0, 0), footR: rot(-38, 0, 0),
      capeBack1: rot(20, -18, 0), capeBack2: rot(14, -14, 0), capeBack3: rot(10, 0, 0),
      veilTail1: rot(22, -16, 0), veilTail2: rot(14, 0, 0),
      skirtFront: rot(-18, 0, 0), skirtBack: rot(22, 0, 0)
    }
  },
  // 17: PUNCH_LIGHT (Jab rápido de esquerda estendido à frente)
  {
    rootYaw: 74, hipsY: 0.82, expr: 'determined', ground: true,
    bones: {
      hips: rot(8, -22, 0), spine: rot(8, -12, 0), chest: rot(6, -14, 0), head: rot(-6, 26, 0),
      upperArmL: rot(-94, -10, 6), forearmL: rot(-8, 0, 0),
      upperArmR: rot(-28, -10, -22), forearmR: rot(-112, 0, 22),
      thighL: rot(-34, 12, 8), shinL: rot(40, 0, 0), footL: rot(-6, 0, 0),
      thighR: rot(26, -12, -8), shinR: rot(24, 0, 0), footR: rot(-40, 0, 0),
      capeBack1: rot(34, 0, 0), capeBack2: rot(24, 0, 0), capeBack3: rot(16, 0, 0),
      veilTail1: rot(34, 0, 0), veilTail2: rot(20, 0, 0),
      skirtFront: rot(-22, 0, 0), skirtBack: rot(26, 0, 0)
    }
  },
  // 18: PUNCH_HEAVY (Direto / Cruzado extremo estendido bem à direita com peito aberto pra câmera!)
  {
    rootYaw: 72, hipsY: 0.78, expr: 'shout', ground: true,
    bones: {
      hips: rot(12, -16, 0), spine: rot(10, -10, 0), chest: rot(8, -12, 0), head: rot(-12, 22, 0),
      upperArmL: rot(-96, -8, 12), forearmL: rot(-4, 0, 0), // braço esquerdo esticado ao máximo pra direita!
      upperArmR: rot(24, -10, -28), forearmR: rot(-96, 0, 20), // ombro direito recolhido em guarda
      thighL: rot(-48, 12, 8), shinL: rot(54, 0, 0), footL: rot(-10, 0, 0),
      thighR: rot(40, -14, -8), shinR: rot(22, 0, 0), footR: rot(18, 0, 0),
      capeBack1: rot(30, -8, 0), capeBack2: rot(20, -6, 0), capeBack3: rot(14, 0, 0),
      veilTail1: rot(34, -6, 0), veilTail2: rot(18, 0, 0),
      skirtFront: rot(-30, 0, 0), skirtBack: rot(38, 0, 0)
    }
  },
  // 19: PUNCH_FOLLOW (Follow-through com braço cruzando e tecido acompanhando o embalo)
  {
    rootYaw: 72, hipsY: 0.80, expr: 'determined', ground: true,
    bones: {
      hips: rot(10, 10, 0), spine: rot(10, 14, 0), chest: rot(8, 12, 0), head: rot(-10, -24, 0),
      upperArmL: rot(-32, 10, 20), forearmL: rot(-96, 0, -16),
      upperArmR: rot(-62, 34, 10), forearmR: rot(-52, 0, 18),
      thighL: rot(-38, 10, 8), shinL: rot(46, 0, 0), footL: rot(-8, 0, 0),
      thighR: rot(28, -12, -8), shinR: rot(26, 0, 0), footR: rot(-38, 0, 0),
      capeBack1: rot(38, 16, 0), capeBack2: rot(26, 12, 0), capeBack3: rot(18, 0, 0),
      veilTail1: rot(36, 14, 0), veilTail2: rot(20, 0, 0),
      skirtFront: rot(-24, 0, 0), skirtBack: rot(32, 0, 0)
    }
  },

  // 20: KICK_CHAMBER (Joelho erguido alto carregando chute clássico Capcom!)
  {
    rootYaw: 68, hipsY: 0.84, expr: 'fierce', ground: true,
    bones: {
      hips: rot(-6, -12, 6), spine: rot(4, 10, -4), chest: rot(4, 10, -4), head: rot(-4, -8, 0),
      upperArmL: rot(-62, 12, 22), forearmL: rot(-94, 0, -14),
      upperArmR: rot(-34, -10, -26), forearmR: rot(-104, 0, 18),
      thighL: rot(-10, 10, 4), shinL: rot(18, 0, 0), footL: rot(-8, 0, 0),
      thighR: rot(-106, -12, -14), shinR: rot(118, 0, 0), footR: rot(24, 0, 0),
      capeBack1: rot(24, 0, 0), capeBack2: rot(18, 0, 0), capeBack3: rot(12, 0, 0),
      veilTail1: rot(26, 0, 0), veilTail2: rot(16, 0, 0),
      skirtFront: rot(-56, 0, 0), skirtBack: rot(20, 0, 0)
    }
  },
  // 21: KICK_MID (Chute médio frontal/lateral na altura do peito)
  {
    rootYaw: 74, hipsY: 0.83, expr: 'fierce', ground: true,
    bones: {
      hips: rot(-14, 14, 8), spine: rot(-8, -8, -6), chest: rot(-4, -10, -6), head: rot(14, 6, 0),
      upperArmL: rot(-56, 10, 28), forearmL: rot(-88, 0, -14),
      upperArmR: rot(24, -6, -34), forearmR: rot(-76, 0, 14),
      thighL: rot(12, 16, 4), shinL: rot(14, 0, 0), footL: rot(-10, 0, 0),
      thighR: rot(-96, 10, -8), shinR: rot(6, 0, 0), footR: rot(16, 0, 0),
      capeBack1: rot(42, 12, 0), capeBack2: rot(28, 10, 0), capeBack3: rot(18, 0, 0),
      veilTail1: rot(44, 10, 0), veilTail2: rot(22, 0, 0),
      skirtFront: rot(-62, 0, 0), skirtBack: rot(34, 0, 0)
    }
  },
  // 22: KICK_HIGH (Chutão alto extremo em arco estilo Chun-Li / Capcom!)
  {
    rootYaw: 74, hipsY: 0.82, expr: 'shout', ground: true,
    bones: {
      hips: rot(-28, 20, 12), spine: rot(-16, -12, -8), chest: rot(-10, -14, -8), head: rot(26, 8, 4),
      upperArmL: rot(-74, 12, 34), forearmL: rot(-68, 0, -12),
      upperArmR: rot(34, -8, -42), forearmR: rot(-64, 0, 12),
      thighL: rot(24, 18, 4), shinL: rot(14, 0, 0), footL: rot(-10, 0, 0),
      thighR: rot(-130, 12, -10), shinR: rot(4, 0, 0), footR: rot(24, 0, 0),
      capeBack1: rot(56, 16, 0), capeBack2: rot(36, 14, 0), capeBack3: rot(24, 0, 0),
      veilTail1: rot(58, 12, 0), veilTail2: rot(28, 0, 0),
      skirtFront: rot(-82, 0, 0), skirtBack: rot(46, 0, 0)
    }
  },
  // 23: KICK_FOLLOW (Recuperação baixando a perna com equilíbrio)
  {
    rootYaw: 70, hipsY: 0.82, expr: 'determined', ground: true,
    bones: {
      hips: rot(-6, 6, 4), spine: rot(2, -4, -2), chest: rot(4, -4, -2), head: rot(0, 0, 0),
      upperArmL: rot(-56, 12, 22), forearmL: rot(-88, 0, -14),
      upperArmR: rot(-24, -10, -28), forearmR: rot(-94, 0, 16),
      thighL: rot(-6, 12, 4), shinL: rot(20, 0, 0), footL: rot(-10, 0, 0),
      thighR: rot(-58, 4, -8), shinR: rot(54, 0, 0), footR: rot(12, 0, 0),
      capeBack1: rot(34, 8, 0), capeBack2: rot(24, 6, 0), capeBack3: rot(16, 0, 0),
      veilTail1: rot(34, 6, 0), veilTail2: rot(18, 0, 0),
      skirtFront: rot(-38, 0, 0), skirtBack: rot(28, 0, 0)
    }
  },

  // 24: CROUCH_PUNCH (Soco baixo agachado rápido à frente)
  {
    rootYaw: 72, hipsY: 0.49, expr: 'fierce', ground: true,
    bones: {
      hips: rot(16, 10, 0), spine: rot(18, 14, 0), chest: rot(10, 16, 0), head: rot(-22, -26, 0),
      upperArmL: rot(-46, 10, 24), forearmL: rot(-96, 0, -16),
      upperArmR: rot(-96, 10, -8), forearmR: rot(-6, 0, 0),
      thighL: rot(-92, 16, 14), shinL: rot(106, 0, 0), footL: rot(-16, 0, 0),
      thighR: rot(-52, -16, -14), shinR: rot(118, 0, 0), footR: rot(-54, 0, 0),
      capeBack1: rot(44, 14, 0), capeBack2: rot(26, 10, 0), capeBack3: rot(-8, 0, 0),
      veilTail1: rot(38, 10, 0), veilTail2: rot(18, 0, 0),
      skirtFront: rot(-46, 0, 0), skirtBack: rot(38, 0, 0)
    }
  },
  // 25: SWEEP_ANTICIP (Apoiando mão baixa torcendo quadril pra rasteira)
  {
    rootYaw: 66, hipsY: 0.42, expr: 'fierce', ground: true,
    bones: {
      hips: rot(20, -20, 6), spine: rot(18, -10, -6), chest: rot(12, -10, -6), head: rot(-26, 22, 0),
      upperArmL: rot(-38, 0, 36), forearmL: rot(-44, 0, -10),
      upperArmR: rot(-70, 12, -22), forearmR: rot(-82, 0, 16),
      thighL: rot(-102, 16, 14), shinL: rot(118, 0, 0), footL: rot(-16, 0, 0),
      thighR: rot(-76, -16, -18), shinR: rot(116, 0, 0), footR: rot(-24, 0, 0),
      capeBack1: rot(6, -10, 0), capeBack2: rot(-6, -8, 0), capeBack3: rot(-12, 0, 0),
      veilTail1: rot(16, -8, 0), veilTail2: rot(8, 0, 0),
      skirtFront: rot(-54, 0, 0), skirtBack: rot(32, 0, 0)
    }
  },
  // 26: SWEEP_EXTREME (Rasteira longa estendida rente à calçada!)
  {
    rootYaw: 76, hipsY: 0.36, expr: 'shout', ground: true,
    bones: {
      hips: rot(-18, 22, 14), spine: rot(22, -16, -10), chest: rot(16, -16, -10), head: rot(-12, 18, 4),
      upperArmL: rot(-16, -12, 42), forearmL: rot(-22, 0, -8), // mão esquerda apoia no equilíbrio atrás
      upperArmR: rot(38, 0, -34), forearmR: rot(-56, 0, 12),
      thighL: rot(-94, 18, 18), shinL: rot(118, 0, 0), footL: rot(-22, 0, 0),
      thighR: rot(-74, 14, -10), shinR: rot(6, 0, 0), footR: rot(26, 0, 0), // perna direita rasgando rente ao chão!
      capeBack1: rot(52, 22, 0), capeBack2: rot(26, 16, 0), capeBack3: rot(-10, 0, 0),
      veilTail1: rot(48, 18, 0), veilTail2: rot(22, 0, 0),
      skirtFront: rot(-66, 0, 0), skirtBack: rot(42, 0, 0)
    }
  },
  // 27: SWEEP_FOLLOW (Recolhendo perna da rasteira voltando ao agachado)
  {
    rootYaw: 70, hipsY: 0.45, expr: 'determined', ground: true,
    bones: {
      hips: rot(10, 8, 6), spine: rot(16, -6, -4), chest: rot(12, -6, -4), head: rot(-20, 4, 0),
      upperArmL: rot(-42, 12, 26), forearmL: rot(-84, 0, -14),
      upperArmR: rot(-24, -12, -26), forearmR: rot(-96, 0, 16),
      thighL: rot(-94, 14, 14), shinL: rot(110, 0, 0), footL: rot(-16, 0, 0),
      thighR: rot(-68, -8, -14), shinR: rot(84, 0, 0), footR: rot(-12, 0, 0),
      capeBack1: rot(38, 10, 0), capeBack2: rot(22, 8, 0), capeBack3: rot(-12, 0, 0),
      veilTail1: rot(32, 8, 0), veilTail2: rot(16, 0, 0),
      skirtFront: rot(-48, 0, 0), skirtBack: rot(34, 0, 0)
    }
  },

  // 28: LAUNCHER_ANTICIP (Enrolada baixo carregando uppercut!)
  {
    rootYaw: 62, hipsY: 0.58, expr: 'fierce', ground: true,
    bones: {
      hips: rot(18, -20, 0), spine: rot(16, -14, 0), chest: rot(12, -14, 0), head: rot(-28, 24, 0),
      upperArmL: rot(-54, 12, 24), forearmL: rot(-86, 0, -14),
      upperArmR: rot(22, -16, -24), forearmR: rot(-96, 0, 14),
      thighL: rot(-76, 14, 12), shinL: rot(92, 0, 0), footL: rot(-16, 0, 0),
      thighR: rot(-24, -14, -12), shinR: rot(82, 0, 0), footR: rot(-46, 0, 0),
      capeBack1: rot(10, -10, 0), capeBack2: rot(4, -6, 0), capeBack3: rot(-8, 0, 0),
      veilTail1: rot(18, -8, 0), veilTail2: rot(8, 0, 0),
      skirtFront: rot(-38, 0, 0), skirtBack: rot(28, 0, 0)
    }
  },
  // 29: LAUNCHER_EXTREME (Uppercut / Shoryuken subindo com peito ABERTO pra câmera e punho ao céu!)
  {
    rootYaw: 56, hipsY: 0.98, expr: 'shout', ground: false,
    bones: {
      hips: rot(-10, -12, 0), spine: rot(-10, -10, 0), chest: rot(-8, -12, 0), head: rot(-10, 18, 0),
      upperArmL: rot(28, 12, 26), forearmL: rot(-86, 0, -16),
      upperArmR: rot(-168, 10, -16), forearmR: rot(-12, 0, 0), // punho cravado pro alto!
      thighL: rot(12, 8, 6), shinL: rot(20, 0, 0), footL: rot(28, 0, 0),
      thighR: rot(-88, -8, -8), shinR: rot(108, 0, 0), footR: rot(24, 0, 0), // joelho direito erguido!
      capeBack1: rot(28, -10, 0), capeBack2: rot(22, -8, 0), capeBack3: rot(14, 0, 0),
      veilTail1: rot(30, -8, 0), veilTail2: rot(18, 0, 0),
      skirtFront: rot(-48, 0, 0), skirtBack: rot(24, 0, 0)
    }
  },
  // 30: SP_CHARGE (Carregando o arremesso da burca: braços recolhidos no peito)
  {
    rootYaw: 56, hipsY: 0.78, expr: 'fierce', ground: true,
    bones: {
      hips: rot(8, -22, 0), spine: rot(8, -12, 0), chest: rot(6, -14, 0), head: rot(-6, 26, 0),
      upperArmL: rot(-76, -24, 14), forearmL: rot(-96, 0, -28),
      upperArmR: rot(-72, 24, -18), forearmR: rot(-98, 0, 28),
      thighL: rot(-38, 14, 12), shinL: rot(46, 0, 0), footL: rot(-8, 0, 0),
      thighR: rot(24, -14, -12), shinR: rot(28, 0, 0), footR: rot(-38, 0, 0),
      capeBack1: rot(24, -14, 0), capeBack2: rot(16, -10, 0), capeBack3: rot(12, 0, 0),
      veilTail1: rot(26, -12, 0), veilTail2: rot(14, 0, 0),
      skirtFront: rot(-22, 0, 0), skirtBack: rot(26, 0, 0)
    }
  },
  // 31: SP_RELEASE (Arremesso dramático dos dois braços pra frente — SEM projétil desenhado!)
  {
    rootYaw: 68, hipsY: 0.78, expr: 'shout', ground: true,
    bones: {
      hips: rot(14, -8, 0), spine: rot(12, -6, 0), chest: rot(10, -8, 0), head: rot(-16, 12, 0),
      upperArmL: rot(-96, -10, 16), forearmL: rot(-10, 0, -6),
      upperArmR: rot(-96, 10, -16), forearmR: rot(-10, 0, 6),
      thighL: rot(-48, 10, 8), shinL: rot(54, 0, 0), footL: rot(-10, 0, 0),
      thighR: rot(38, -12, -8), shinR: rot(20, 0, 0), footR: rot(16, 0, 0),
      capeBack1: rot(26, 0, 0), capeBack2: rot(20, 0, 0), capeBack3: rot(14, 0, 0),
      capeSideL: rot(20, 0, 18), capeSideR: rot(20, 0, -18),
      veilTail1: rot(32, 0, 0), veilTail2: rot(18, 0, 0),
      skirtFront: rot(-32, 0, 0), skirtBack: rot(38, 0, 0)
    }
  },

  // ═══════════════════════════════════════════════════════════════════════
  // FOLHA 3 — Combos Aéreos, Especial ★, Dor (Head/Gut) & Queda/Levantar
  // ═══════════════════════════════════════════════════════════════════════

  // 32: AIR_PUNCH_ANTICIP (No ar armando soco, joelhos dobrados)
  {
    rootYaw: 66, hipsY: 0.94, expr: 'fierce', ground: false,
    bones: {
      hips: rot(8, -22, 0), spine: rot(8, -12, 0), chest: rot(6, -14, 0), head: rot(-6, 26, 0),
      upperArmL: rot(-68, 14, 22), forearmL: rot(-76, 0, -14),
      upperArmR: rot(24, -12, -26), forearmR: rot(-104, 0, 16),
      thighL: rot(-78, 12, 10), shinL: rot(98, 0, 0), footL: rot(22, 0, 0),
      thighR: rot(-48, -10, -10), shinR: rot(94, 0, 0), footR: rot(24, 0, 0),
      capeBack1: rot(36, -14, 0), capeBack2: rot(24, -10, 0), capeBack3: rot(16, 0, 0),
      veilTail1: rot(36, -12, 0), veilTail2: rot(20, 0, 0),
      skirtFront: rot(-40, 0, 0), skirtBack: rot(32, 0, 0)
    }
  },
  // 33: AIR_PUNCH_LIGHT (Soco aéreo horizontal firme estendido bem à direita!)
  {
    rootYaw: 72, hipsY: 0.94, expr: 'fierce', ground: false,
    bones: {
      hips: rot(10, -14, 0), spine: rot(8, -10, 0), chest: rot(6, -12, 0), head: rot(-8, 22, 0),
      upperArmL: rot(-96, -8, 10), forearmL: rot(-4, 0, 0),
      upperArmR: rot(18, -12, -26), forearmR: rot(-96, 0, 18),
      thighL: rot(-78, 10, 10), shinL: rot(100, 0, 0), footL: rot(22, 0, 0),
      thighR: rot(-44, -10, -10), shinR: rot(92, 0, 0), footR: rot(24, 0, 0),
      capeBack1: rot(30, -8, 0), capeBack2: rot(20, -6, 0), capeBack3: rot(14, 0, 0),
      veilTail1: rot(32, -6, 0), veilTail2: rot(16, 0, 0),
      skirtFront: rot(-42, 0, 0), skirtBack: rot(34, 0, 0)
    }
  },
  // 34: AIR_SLAM_ANTICIP (No ar com os dois punhos erguidos acima da cabeça!)
  {
    rootYaw: 64, hipsY: 0.96, expr: 'shout', ground: false,
    bones: {
      hips: rot(-14, -8, 0), spine: rot(-12, 4, 0), chest: rot(-10, 4, 0), head: rot(14, -4, 0),
      upperArmL: rot(-160, -12, 14), forearmL: rot(-34, 0, -16),
      upperArmR: rot(-160, 12, -14), forearmR: rot(-34, 0, 16),
      thighL: rot(-68, 10, 10), shinL: rot(94, 0, 0), footL: rot(24, 0, 0),
      thighR: rot(-42, -10, -10), shinR: rot(90, 0, 0), footR: rot(24, 0, 0),
      capeBack1: rot(24, 0, 0), capeBack2: rot(16, 0, 0), capeBack3: rot(12, 0, 0),
      veilTail1: rot(26, 0, 0), veilTail2: rot(16, 0, 0),
      skirtFront: rot(-36, 0, 0), skirtBack: rot(28, 0, 0)
    }
  },
  // 35: AIR_SLAM_IMPACT (Martelada aérea com os dois punhos descendo!)
  {
    rootYaw: 68, hipsY: 0.94, expr: 'shout', ground: false,
    bones: {
      hips: rot(20, -6, 0), spine: rot(18, -4, 0), chest: rot(14, -4, 0), head: rot(-20, 6, 0),
      upperArmL: rot(-56, -18, 10), forearmL: rot(-20, 0, -14),
      upperArmR: rot(-56, 18, -10), forearmR: rot(-20, 0, 14),
      thighL: rot(-86, 12, 12), shinL: rot(106, 0, 0), footL: rot(24, 0, 0),
      thighR: rot(-62, -10, -12), shinR: rot(102, 0, 0), footR: rot(24, 0, 0),
      capeBack1: rot(16, 0, 0), capeBack2: rot(10, 0, 0), capeBack3: rot(6, 0, 0),
      veilTail1: rot(22, 0, 0), veilTail2: rot(12, 0, 0),
      skirtFront: rot(-46, 0, 0), skirtBack: rot(38, 0, 0)
    }
  },

  // 36: AIR_KICK_CHAMBER (No ar com joelho dobrado carregando voadora)
  {
    rootYaw: 72, hipsY: 0.94, expr: 'fierce', ground: false,
    bones: {
      hips: rot(-4, -10, 6), spine: rot(8, 6, -4), chest: rot(6, 6, -4), head: rot(-6, -6, 0),
      upperArmL: rot(-66, 10, 26), forearmL: rot(-86, 0, -16),
      upperArmR: rot(-28, -10, -28), forearmR: rot(-96, 0, 16),
      thighL: rot(-52, 10, 8), shinL: rot(96, 0, 0), footL: rot(24, 0, 0),
      thighR: rot(-108, -8, -12), shinR: rot(116, 0, 0), footR: rot(22, 0, 0),
      capeBack1: rot(38, 0, 0), capeBack2: rot(26, 0, 0), capeBack3: rot(18, 0, 0),
      veilTail1: rot(38, 0, 0), veilTail2: rot(22, 0, 0),
      skirtFront: rot(-56, 0, 0), skirtBack: rot(34, 0, 0)
    }
  },
  // 37: AIR_KICK_FLYING (Voadora clássica lateral estendida no ar!)
  {
    rootYaw: 78, hipsY: 0.94, expr: 'shout', ground: false,
    bones: {
      hips: rot(-20, 16, 10), spine: rot(-8, -10, -6), chest: rot(-4, -12, -6), head: rot(18, 6, 0),
      upperArmL: rot(-62, 10, 32), forearmL: rot(-76, 0, -14),
      upperArmR: rot(34, -8, -36), forearmR: rot(-68, 0, 12),
      thighL: rot(-54, 14, 14), shinL: rot(108, 0, 0), footL: rot(24, 0, 0),
      thighR: rot(-94, 10, -6), shinR: rot(4, 0, 0), footR: rot(18, 0, 0),
      capeBack1: rot(56, 14, 0), capeBack2: rot(36, 10, 0), capeBack3: rot(24, 0, 0),
      veilTail1: rot(58, 12, 0), veilTail2: rot(28, 0, 0),
      skirtFront: rot(-62, 0, 0), skirtBack: rot(44, 0, 0)
    }
  },
  // 38: AIR_KICK_DIVE (Chute diagonal descendo em mergulho — dive kick nítido!)
  {
    rootYaw: 74, hipsY: 0.96, expr: 'shout', ground: false,
    bones: {
      hips: rot(-14, 12, 8), spine: rot(-6, -8, -6), chest: rot(-4, -8, -6), head: rot(14, 6, 0),
      upperArmL: rot(-74, 10, 34), forearmL: rot(-62, 0, -12),
      upperArmR: rot(36, -8, -36), forearmR: rot(-58, 0, 12),
      thighL: rot(-76, 12, 12), shinL: rot(112, 0, 0), footL: rot(24, 0, 0),
      thighR: rot(-58, 8, -6), shinR: rot(4, 0, 0), footR: rot(26, 0, 0), // bota direita mergulhando em diagonal!
      capeBack1: rot(36, 10, 0), capeBack2: rot(24, 8, 0), capeBack3: rot(16, 0, 0),
      veilTail1: rot(40, 8, 0), veilTail2: rot(22, 0, 0),
      skirtFront: rot(-46, 0, 0), skirtBack: rot(36, 0, 0)
    }
  },
  // 39: AIR_SPIN_KICK (Chute voador giratório horizontal no ar)
  {
    rootYaw: 84, hipsY: 0.96, expr: 'fierce', ground: false,
    bones: {
      hips: rot(-14, 28, 12), spine: rot(-6, -14, -8), chest: rot(-4, -14, -8), head: rot(12, 16, 0),
      upperArmL: rot(-38, 14, 48), forearmL: rot(-66, 0, -12),
      upperArmR: rot(-38, -14, -48), forearmR: rot(-66, 0, 12),
      thighL: rot(-102, 16, 12), shinL: rot(4, 0, 0), footL: rot(20, 0, 0),
      thighR: rot(-24, -14, -14), shinR: rot(108, 0, 0), footR: rot(26, 0, 0),
      capeBack1: rot(60, 34, 0), capeBack2: rot(36, 28, 0), capeBack3: rot(24, 18, 0),
      veilTail1: rot(62, 30, 0), veilTail2: rot(32, 20, 0),
      skirtFront: rot(-58, 0, 0), skirtBack: rot(46, 0, 0)
    }
  },

  // 40: AIR_SP_RELEASE (Arremesso de SP no ar com joelhos recolhidos)
  {
    rootYaw: 68, hipsY: 0.95, expr: 'shout', ground: false,
    bones: {
      hips: rot(10, -6, 0), spine: rot(10, -6, 0), chest: rot(6, -6, 0), head: rot(-12, 10, 0),
      upperArmL: rot(-94, -10, 16), forearmL: rot(-10, 0, -6),
      upperArmR: rot(-94, 10, -16), forearmR: rot(-10, 0, 6),
      thighL: rot(-76, 12, 10), shinL: rot(98, 0, 0), footL: rot(22, 0, 0),
      thighR: rot(-48, -10, -10), shinR: rot(94, 0, 0), footR: rot(24, 0, 0),
      capeBack1: rot(26, 0, 0), capeBack2: rot(18, 0, 0), capeBack3: rot(12, 0, 0),
      veilTail1: rot(30, 0, 0), veilTail2: rot(16, 0, 0),
      skirtFront: rot(-42, 0, 0), skirtBack: rot(36, 0, 0)
    }
  },
  // 41: SUPER_POSE ("NÃO NOS CALARÃO!!" — Punho erguido heroicamente ao céu, burca e véu esvoaçando!)
  {
    rootYaw: 52, hipsY: 0.84, expr: 'shout', ground: true,
    bones: {
      hips: rot(-4, -14, 0), spine: rot(-8, 10, 0), chest: rot(-10, 12, 0), head: rot(-14, -12, 0),
      upperArmL: rot(-164, 6, 20), forearmL: rot(-12, 0, -8), // punho erguido ao alto!
      upperArmR: rot(-34, -12, -32), forearmR: rot(-92, 0, 22),
      thighL: rot(-28, 14, 12), shinL: rot(32, 0, 0), footL: rot(-6, 0, 0),
      thighR: rot(24, -14, -12), shinR: rot(22, 0, 0), footR: rot(-34, 0, 0),
      capeBack1: rot(38, 12, 0), capeBack2: rot(24, 10, 0), capeBack3: rot(16, 0, 0),
      capeSideL: rot(28, 0, 20), capeSideR: rot(28, 0, -20),
      veilTail1: rot(42, 10, 0), veilTail2: rot(24, 0, 0),
      skirtFront: rot(-22, 0, 0), skirtBack: rot(34, 0, 0)
    }
  },
  // 42: HIT_HEAD (Cabeça jogada pra trás levando pancada alta, expressão chocada)
  {
    rootYaw: 64, hipsY: 0.80, expr: 'hurt_scream', ground: true,
    bones: {
      hips: rot(-14, -8, 0), spine: rot(-18, -6, 0), chest: rot(-16, -6, 0), head: rot(-32, 8, 8),
      upperArmL: rot(-44, 14, 46), forearmL: rot(-56, 0, -14),
      upperArmR: rot(-38, -14, -48), forearmR: rot(-62, 0, 14),
      thighL: rot(-24, 12, 10), shinL: rot(34, 0, 0), footL: rot(-10, 0, 0),
      thighR: rot(22, -12, -10), shinR: rot(26, 0, 0), footR: rot(-36, 0, 0),
      capeBack1: rot(12, 0, 0), capeBack2: rot(8, 0, 0), capeBack3: rot(6, 0, 0),
      veilTail1: rot(14, 0, 0), veilTail2: rot(8, 0, 0),
      skirtFront: rot(-18, 0, 0), skirtBack: rot(16, 0, 0)
    }
  },
  // 43: HIT_GUT (Tronco dobrado pra frente levando golpe no estômago, careta > <)
  {
    rootYaw: 64, hipsY: 0.74, expr: 'hurt_wince', ground: true,
    bones: {
      hips: rot(14, -10, 0), spine: rot(22, 6, 0), chest: rot(18, 6, 0), head: rot(10, -4, -4),
      upperArmL: rot(-54, -22, 16), forearmL: rot(-96, 0, -28),
      upperArmR: rot(-54, 22, -16), forearmR: rot(-96, 0, 28),
      thighL: rot(-42, 14, 10), shinL: rot(54, 0, 0), footL: rot(-12, 0, 0),
      thighR: rot(16, -14, -10), shinR: rot(34, 0, 0), footR: rot(-40, 0, 0),
      capeBack1: rot(12, 0, 0), capeBack2: rot(8, 0, 0), capeBack3: rot(4, 0, 0),
      veilTail1: rot(18, 0, 0), veilTail2: rot(10, 0, 0),
      skirtFront: rot(-26, 0, 0), skirtBack: rot(28, 0, 0)
    }
  },

  // 44: AIR_HIT_LAUNCHED (Voando de costas em arco no ar — juggle!)
  {
    rootYaw: 74, hipsY: 0.94, expr: 'hurt_scream', ground: false,
    bones: {
      hips: rot(-62, -6, 0), spine: rot(-14, 0, 0), chest: rot(-12, 0, 0), head: rot(-22, 6, 0),
      upperArmL: rot(-94, 14, 52), forearmL: rot(-38, 0, -10),
      upperArmR: rot(-86, -14, -52), forearmR: rot(-42, 0, 10),
      thighL: rot(-38, 10, 14), shinL: rot(56, 0, 0), footL: rot(22, 0, 0),
      thighR: rot(-14, -10, -14), shinR: rot(38, 0, 0), footR: rot(24, 0, 0),
      capeBack1: rot(-24, 0, 0), capeBack2: rot(-18, 0, 0), capeBack3: rot(-12, 0, 0),
      veilTail1: rot(-22, 0, 0), veilTail2: rot(-14, 0, 0),
      skirtFront: rot(-34, 0, 0), skirtBack: rot(-8, 0, 0)
    }
  },
  // 45: KNOCKDOWN_FLAT (Caída chapada de costas na calçada)
  {
    rootYaw: 76, hipsY: 0.16, expr: 'hurt_wince', ground: false,
    bones: {
      hips: rot(-88, 0, 0), spine: rot(2, 0, 0), chest: rot(2, 0, 0), head: rot(10, 8, 0),
      upperArmL: rot(-18, 0, 48), forearmL: rot(-34, 0, -10),
      upperArmR: rot(-14, 0, -52), forearmR: rot(-28, 0, 10),
      thighL: rot(-14, 8, 10), shinL: rot(20, 0, 0), footL: rot(20, 0, 0),
      thighR: rot(-6, -8, -10), shinR: rot(10, 0, 0), footR: rot(24, 0, 0),
      capeBack1: rot(-8, 0, 0), capeBack2: rot(-4, 0, 0), capeBack3: rot(0, 0, 0),
      veilTail1: rot(-6, 0, 0), veilTail2: rot(-4, 0, 0),
      skirtFront: rot(-18, 0, 0), skirtBack: rot(-6, 0, 0)
    }
  },
  // 46: KNOCKDOWN_BOUNCE (Quique no chão com cabeça e membros levantando levemente!)
  {
    rootYaw: 76, hipsY: 0.28, expr: 'hurt_scream', ground: false,
    bones: {
      hips: rot(-74, 0, 0), spine: rot(12, 0, 0), chest: rot(14, 0, 0), head: rot(24, 6, 0),
      upperArmL: rot(-56, 0, 44), forearmL: rot(-48, 0, -12),
      upperArmR: rot(-50, 0, -48), forearmR: rot(-52, 0, 12),
      thighL: rot(-46, 10, 12), shinL: rot(62, 0, 0), footL: rot(20, 0, 0),
      thighR: rot(-28, -10, -12), shinR: rot(44, 0, 0), footR: rot(22, 0, 0),
      capeBack1: rot(-18, 0, 0), capeBack2: rot(-12, 0, 0), capeBack3: rot(-8, 0, 0),
      veilTail1: rot(-16, 0, 0), veilTail2: rot(-10, 0, 0),
      skirtFront: rot(-34, 0, 0), skirtBack: rot(-8, 0, 0)
    }
  },
  // 47: GETUP_RISE (Apoiando mão/joelho no chão se levantando pra guarda!)
  {
    rootYaw: 66, hipsY: 0.44, expr: 'fierce', ground: true,
    bones: {
      hips: rot(22, -10, 0), spine: rot(18, 8, 0), chest: rot(12, 8, 0), head: rot(-30, -6, 0),
      upperArmL: rot(-64, 0, 18), forearmL: rot(-14, 0, -8), // mão apoiando o impulso
      upperArmR: rot(-48, -14, -24), forearmR: rot(-96, 0, 18),
      thighL: rot(-96, 14, 12), shinL: rot(104, 0, 0), footL: rot(-14, 0, 0),
      thighR: rot(-24, -12, -12), shinR: rot(116, 0, 0), footR: rot(-52, 0, 0),
      capeBack1: rot(8, 0, 0), capeBack2: rot(-4, 0, 0), capeBack3: rot(-10, 0, 0),
      veilTail1: rot(16, 0, 0), veilTail2: rot(8, 0, 0),
      skirtFront: rot(-46, 0, 0), skirtBack: rot(32, 0, 0)
    }
  }
];

/**
 * Aplica uma das 48 poses ao personagem e ajusta automaticamente a altura para que
 * os pés toquem o chão (y=0) nas poses de chão!
 */
export function applyPose48(character, poseIndex, { outfitOverride = null } = {}) {
  const pose = POSES_48[poseIndex] || POSES_48[0];
  character.resetPose();

  const outfit = (pose.outfit === 'ny' && outfitOverride !== 'burka')
    ? 'ny'
    : (outfitOverride || pose.outfit || 'burka');
  character.setOutfit(outfit);
  character.setExpression(pose.expr || 'determined');

  const root = character.bones.root;
  root.rotation.y = (pose.rootYaw !== undefined ? pose.rootYaw : 66) * D;
  character.bones.hips.position.y = pose.hipsY !== undefined ? pose.hipsY : 0.85;

  if (pose.bones) {
    for (const [name, euler] of Object.entries(pose.bones)) {
      const bone = character.bones[name];
      if (bone) {
        bone.rotation.set(euler[0], euler[1], euler[2]);
      }
    }
  }

  character.rootGroup.updateMatrixWorld(true);

  // Auto-alinhamento de chão nas poses aterradas: mede a menor posição Y dos pés e pousa em y=0.05!
  if (pose.ground) {
    const vL = new THREE.Vector3();
    const vR = new THREE.Vector3();
    character.bones.footL.getWorldPosition(vL);
    character.bones.footR.getWorldPosition(vR);
    const minFootY = Math.min(vL.y, vR.y) - 0.08; // compensa altura da sola abaixo do osso do tornozelo
    character.bones.hips.position.y -= minFootY;
    character.rootGroup.updateMatrixWorld(true);
  }

  return pose;
}
