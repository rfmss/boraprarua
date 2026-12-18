// Bora Pra Rua — Motor de IA Escalável Zero-GC (Rivais Possuídos, Sub-Boss Nikele, Boss Quântico & Muro Bônus)
// + 3 Níveis de Dificuldade (MOLEZA / NORMAL / PESADÃO) e combos reais da CPU!
import { MOVES, STAGE } from './constants.js';

const STORAGE_DIFF_KEY = 'bpr_difficulty_v1';

export const DIFFICULTY_PROFILES = {
  easy: {
    id: 'easy',
    label: 'MOLEZA',
    sub: 'PRA CURTIR E TREINAR',
    dmgMult: 0.65,
    blockMult: 0.42,
    cdMult: 1.65,
    projCdMult: 1.55,
    speedMult: 0.86,
    maxComboLen: 2,
    comboExtendChance: 0.30,
    comboProjFinisherChance: 0.0,
    breakerMult: 0.35,
    antiAirMult: 0.35,
    whiffPunish: false
  },
  normal: {
    id: 'normal',
    label: 'NORMAL',
    sub: 'ARCADE EQUILIBRADO',
    dmgMult: 1.0,
    blockMult: 1.0,
    cdMult: 1.0,
    projCdMult: 1.0,
    speedMult: 1.0,
    maxComboLen: 4,
    comboExtendChance: 0.78,
    comboProjFinisherChance: 0.22,
    breakerMult: 1.0,
    antiAirMult: 0.88,
    whiffPunish: true
  },
  hard: {
    id: 'hard',
    label: 'PESADÃO',
    sub: 'FLIPERAMA RAIZ • CPU COMBA!',
    dmgMult: 1.28,
    blockMult: 1.38,
    cdMult: 0.66,
    projCdMult: 0.72,
    speedMult: 1.15,
    maxComboLen: 5,
    comboExtendChance: 0.96,
    comboProjFinisherChance: 0.50,
    breakerMult: 1.55,
    antiAirMult: 1.28,
    whiffPunish: true
  }
};

export function getDifficultyProfile(diffId) {
  return DIFFICULTY_PROFILES[diffId] || DIFFICULTY_PROFILES.normal;
}

export function loadSavedDifficulty() {
  try {
    const v = localStorage.getItem(STORAGE_DIFF_KEY);
    if (v && DIFFICULTY_PROFILES[v]) return v;
  } catch (_) {}
  return 'normal';
}

export function saveDifficulty(diffId) {
  const clean = DIFFICULTY_PROFILES[diffId] ? diffId : 'normal';
  try { localStorage.setItem(STORAGE_DIFF_KEY, clean); } catch (_) {}
  return clean;
}

export function createAiState() {
  return {
    active: false,
    tier: 1, // 1..5 = possuídos, 6 = NIKELE, 7 = BOSS_QUANTICO, 0 = BONUS_WALL
    difficulty: loadSavedDifficulty(),
    decisionTimer: 16,
    walkDir: 0,
    walkTimer: 0,
    attackCooldown: 24,
    projCooldown: 85,
    dashCooldown: 40,
    antiAirCooldown: 0,
    retreatTimer: 0,
    curseIntroTimer: 0,
    curseIntroMax: 56,
    purifyTimer: 0,
    bossPhase: 1,
    bossTeleportCooldown: 150,
    teleportPendingAttack: false,
    bossBannerText: '',
    bossBannerTimer: 0,
    // Fila pré-alocada de combos encadeados (até 5 hits, Zero-GC!)
    comboQueue: [null, null, null, null, null],
    comboIndex: 0,
    comboLen: 0,
    comboFinisherProj: false,
    // Telégrafo + Rajada dupla de projéteis (Boss Fase 3)
    projWindupTimer: 0,
    projWindupMax: 0,
    projBurstLeft: 0,
    projBurstDelay: 0,
    // Estado da Peruca Loira da Sub-Boss Nikele
    wig: {
      enabled: false,
      attached: false,
      flying: false,
      grounded: false,
      hitsTaken: 0,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      rot: 0,
      vrot: 0,
      bannerTimer: 0
    },
    // Projéteis inimigos (pool fixo de 3 — Zero-GC!)
    enemyProjs: [
      { active: false, x: 0, y: 0, vx: 0, radius: 24, color: '#c026d3', glow: '#f0abfc', life: 0, damage: 75 },
      { active: false, x: 0, y: 0, vx: 0, radius: 24, color: '#06b6d4', glow: '#a5f3fc', life: 0, damage: 85 },
      { active: false, x: 0, y: 0, vx: 0, radius: 24, color: '#e11d48', glow: '#fda4af', life: 0, damage: 85 }
    ],
    // Catapora Viva do Birolismo (4 brotos assíncronos no corpo do infectado — Zero-GC!)
    virusSpots: [
      { active: false, ox: -22, oy: -124, size: 28, phase: 'wait', timer: 18, frame: 0 },
      { active: false, ox: 20, oy: -94, size: 26, phase: 'wait', timer: 64, frame: 0 },
      { active: false, ox: -16, oy: -62, size: 24, phase: 'wait', timer: 112, frame: 0 },
      { active: false, ox: 18, oy: -138, size: 25, phase: 'wait', timer: 155, frame: 0 }
    ],
    // Vírus Mascote maior flutuando/rindo ao lado do infectado de vez em quando!
    virusMascot: {
      active: false,
      phase: 'wait', // 'wait' | 'born' | 'laugh' | 'pop'
      timer: 95,
      frame: 0,
      side: 1,
      ox: 58,
      oy: -148
    },
    // Pool fixo de 6 vírus voando e estourando em POP! quando o infectado apanha ou leva K.O.!
    virusPops: [
      { active: false, x: 0, y: 0, vx: 0, vy: 0, size: 36, timer: 0, maxTimer: 32 },
      { active: false, x: 0, y: 0, vx: 0, vy: 0, size: 36, timer: 0, maxTimer: 32 },
      { active: false, x: 0, y: 0, vx: 0, vy: 0, size: 36, timer: 0, maxTimer: 32 },
      { active: false, x: 0, y: 0, vx: 0, vy: 0, size: 36, timer: 0, maxTimer: 32 },
      { active: false, x: 0, y: 0, vx: 0, vy: 0, size: 36, timer: 0, maxTimer: 32 },
      { active: false, x: 0, y: 0, vx: 0, vy: 0, size: 36, timer: 0, maxTimer: 32 }
    ],
    // Labareda frontal rápida do pentagrama quando carrega projétil / entra em pressão
    flameBurstTimer: 0,
    // Evaporação da chama (frames 11..15) quando o infectado cai no chão / K.O.!
    flameEvapTimer: 0,
    flameEvapDone: false
  };
}

export function resetAiForFloor(ai, floorConfig, opponent) {
  ai.active = Boolean(floorConfig);
  ai.tier = floorConfig ? floorConfig.aiTier : 0;
  ai.decisionTimer = 14;
  ai.walkDir = 0;
  ai.walkTimer = 0;
  ai.attackCooldown = 24;
  ai.projCooldown = 80;
  ai.dashCooldown = 36;
  ai.antiAirCooldown = 0;
  ai.retreatTimer = 0;
  ai.purifyTimer = 0;
  ai.bossPhase = 1;
  ai.bossTeleportCooldown = 145;
  ai.teleportPendingAttack = false;
  ai.bossBannerText = '';
  ai.bossBannerTimer = 0;
  ai.comboIndex = 0;
  ai.comboLen = 0;
  ai.projWindupTimer = 0;
  ai.projWindupMax = 0;
  ai.projBurstLeft = 0;
  ai.projBurstDelay = 0;

  for (let i = 0; i < ai.enemyProjs.length; i++) {
    ai.enemyProjs[i].active = false;
  }
  ai.flameBurstTimer = 0;
  ai.flameEvapTimer = 0;
  ai.flameEvapDone = false;
  for (let i = 0; i < ai.virusSpots.length; i++) {
    const s = ai.virusSpots[i];
    s.active = false;
    s.phase = 'wait';
    s.timer = 20 + i * 38;
    s.frame = 0;
  }
  ai.virusMascot.active = false;
  ai.virusMascot.phase = 'wait';
  ai.virusMascot.timer = 110;
  ai.virusMascot.frame = 0;
  for (let i = 0; i < ai.virusPops.length; i++) {
    ai.virusPops[i].active = false;
  }

  const isBonus = Boolean(floorConfig && floorConfig.kind === 'bonus');
  const isNikele = Boolean(floorConfig && floorConfig.kind === 'subboss');
  const isBoss = Boolean(floorConfig && floorConfig.kind === 'boss');

  if (isBonus) {
    ai.curseIntroTimer = 0;
    ai.curseIntroMax = 0;
  } else if (isNikele) {
    ai.curseIntroTimer = 76; // Transformação Velhinha -> Bruxa Roxa + Peruca Loira!
    ai.curseIntroMax = 76;
  } else if (isBoss) {
    ai.curseIntroTimer = 0;
    ai.curseIntroMax = 0;
  } else {
    // Rivais já entram 100% infectados desde o frame 0 (sem chama paralisada no LUTAR!)
    ai.curseIntroTimer = 0;
    ai.curseIntroMax = 0;
  }

  // Peruca loira da Nikele pausada por decisão do autor (revisaremos depois)
  ai.wig.enabled = false;
  ai.wig.attached = false;
  ai.wig.flying = false;
  ai.wig.grounded = false;
  ai.wig.hitsTaken = 0;
  ai.wig.x = opponent ? opponent.x : 560;
  ai.wig.y = STAGE.floorY - 156;
  ai.wig.vx = 0;
  ai.wig.vy = 0;
  ai.wig.rot = 0;
  ai.wig.vrot = 0;
  ai.wig.bannerTimer = 0;
}

export function spawnVirusPop(ai, x, y, vx, vy, size = 38) {
  if (!ai || !ai.virusPops) return;
  let slot = ai.virusPops[0];
  for (let i = 0; i < ai.virusPops.length; i++) {
    if (!ai.virusPops[i].active) { slot = ai.virusPops[i]; break; }
    if (ai.virusPops[i].timer < slot.timer) slot = ai.virusPops[i];
  }
  slot.active = true;
  slot.x = x;
  slot.y = y;
  slot.vx = vx;
  slot.vy = vy;
  slot.size = size;
  slot.timer = 32;
  slot.maxTimer = 32;
}

export function notifyVirusPop(ai, opponent, isHeavy) {
  if (!ai || !ai.active || !opponent || !opponent.infectedVisual) return;
  // Estoura o mascote se ele estiver provocando ao lado!
  if (ai.virusMascot && ai.virusMascot.active && ai.virusMascot.phase !== 'pop') {
    const mx = opponent.x + ai.virusMascot.ox * ai.virusMascot.side;
    const my = opponent.y + ai.virusMascot.oy;
    spawnVirusPop(ai, mx, my, ai.virusMascot.side * 3.4, -3.2, 50);
    ai.virusMascot.active = false;
    ai.virusMascot.phase = 'wait';
    ai.virusMascot.timer = 210 + Math.floor(Math.random() * 110);
  }
  // Estoura 1 ou 2 brotos de catapora voando pra fora do corpo do infectado!
  const count = isHeavy ? 2 : 1;
  let popped = 0;
  for (let i = 0; i < ai.virusSpots.length && popped < count; i++) {
    const s = ai.virusSpots[i];
    if (s.active && s.phase !== 'wait') {
      spawnVirusPop(
        ai,
        opponent.x + s.ox * opponent.facing,
        opponent.y + s.oy,
        (Math.random() < 0.5 ? -1 : 1) * (2.6 + Math.random() * 2.4),
        -3.0 - Math.random() * 2.2,
        s.size + 10
      );
      s.active = false;
      s.phase = 'wait';
      s.timer = 90 + Math.floor(Math.random() * 90);
      popped++;
    }
  }
  if (popped === 0 && isHeavy) {
    spawnVirusPop(
      ai,
      opponent.x + (Math.random() - 0.5) * 44,
      opponent.y - 96 - Math.random() * 44,
      (Math.random() < 0.5 ? -1 : 1) * 3.2,
      -3.8,
      36
    );
  }
}

export function triggerVirusCureBurst(ai, opponent) {
  if (!ai || !opponent) return;
  for (let i = 0; i < ai.virusSpots.length; i++) {
    ai.virusSpots[i].active = false;
    ai.virusSpots[i].phase = 'wait';
  }
  if (ai.virusMascot) {
    ai.virusMascot.active = false;
    ai.virusMascot.phase = 'wait';
  }
  for (let i = 0; i < 6; i++) {
    const ang = -Math.PI * 0.85 + (i / 5) * Math.PI * 0.7;
    spawnVirusPop(
      ai,
      opponent.x + (Math.random() - 0.5) * 48,
      opponent.y - 88 - Math.random() * 54,
      Math.cos(ang) * (3.5 + Math.random() * 2.2),
      Math.sin(ang) * (4.2 + Math.random() * 2.0) - 1.5,
      40 + (i % 2) * 8
    );
  }
}

export function notifyNikeleHit(ai, opponent, isHeavy, callbacks) {
  if (!ai.wig.enabled || !ai.wig.attached) return;
  ai.wig.hitsTaken += isHeavy ? 2 : 1;
  // 3 hits leves OU 1 golpe forte + 1 leve derrubam a peruca loira!
  if (ai.wig.hitsTaken >= 3) {
    ai.wig.attached = false;
    ai.wig.flying = true;
    ai.wig.grounded = false;
    ai.wig.x = opponent.x;
    ai.wig.y = opponent.y - 156;
    const away = opponent.facing >= 0 ? -1 : 1;
    ai.wig.vx = away * (4.8 + Math.random() * 2.4);
    ai.wig.vy = -12.4;
    ai.wig.rot = 0;
    ai.wig.vrot = away * 0.28;
    ai.wig.bannerTimer = 105;
    if (callbacks && callbacks.onWigDrop) callbacks.onWigDrop(opponent);
  }
}

function spawnEnemyProj(ai, x, y, dir, speed, color, glow, damage) {
  for (let i = 0; i < ai.enemyProjs.length; i++) {
    const p = ai.enemyProjs[i];
    if (!p.active) {
      p.active = true;
      p.x = x;
      p.y = y;
      p.vx = dir * speed;
      p.radius = 22;
      p.color = color;
      p.glow = glow;
      p.life = 135;
      p.damage = damage;
      return true;
    }
  }
  return false;
}

function queueAiCombo(ai, tier, bossPhase, isNikele, diff) {
  const q = ai.comboQueue;
  ai.comboIndex = 0;
  ai.comboLen = 0;
  ai.comboFinisherProj = false;
  const r = Math.random();
  const cap = diff ? diff.maxComboLen : 4;
  const ext = diff ? diff.comboExtendChance : 0.78;

  // Define sequência base conforme o tier + dificuldade (combos reais de 2 a 5 hits!)
  let len = 1;
  if (tier <= 1) {
    if (r < 0.55) {
      q[0] = MOVES.LP;
      q[1] = MOVES.MP;
      q[2] = MOVES.HP;
    } else {
      q[0] = MOVES.LK;
      q[1] = MOVES.MK;
      q[2] = MOVES.CROUCH_HK;
    }
    len = Math.random() < ext ? (diff && diff.id === 'hard' ? 3 : 2) : 1;
  } else if (tier === 2) {
    if (r < 0.5) {
      q[0] = MOVES.LP;
      q[1] = MOVES.MP;
      q[2] = MOVES.HP;
      q[3] = MOVES.CROUCH_HK;
    } else {
      q[0] = MOVES.LK;
      q[1] = MOVES.MK;
      q[2] = MOVES.MP;
      q[3] = MOVES.HP;
    }
    len = Math.random() < ext ? (diff && diff.id === 'hard' ? 4 : 3) : 2;
  } else if (tier === 3) {
    if (r < 0.45) {
      q[0] = MOVES.LP;
      q[1] = MOVES.LK;
      q[2] = MOVES.MP;
      q[3] = MOVES.HP;
    } else {
      q[0] = MOVES.CROUCH_LK || MOVES.LK;
      q[1] = MOVES.MK;
      q[2] = MOVES.MP;
      q[3] = MOVES.CROUCH_HK;
    }
    len = Math.random() < ext ? 4 : 2;
  } else if (tier === 4 || tier === 5) {
    if (r < 0.36) {
      q[0] = MOVES.LP;
      q[1] = MOVES.LK;
      q[2] = MOVES.MP;
      q[3] = MOVES.MK;
      q[4] = MOVES.HP;
      len = 5;
    } else if (r < 0.70) {
      q[0] = MOVES.CROUCH_LK || MOVES.LK;
      q[1] = MOVES.LP;
      q[2] = MOVES.MK;
      q[3] = MOVES.CROUCH_HK;
      len = 4;
    } else {
      q[0] = MOVES.LP;
      q[1] = MOVES.MP;
      q[2] = MOVES.MK;
      q[3] = MOVES.HP;
      len = 4;
    }
  } else if (isNikele) {
    if (r < 0.52) {
      q[0] = MOVES.LP;
      q[1] = MOVES.LK;
      q[2] = MOVES.MK;
      q[3] = MOVES.CROUCH_HK;
      len = 4;
    } else {
      q[0] = MOVES.LP;
      q[1] = MOVES.MP;
      q[2] = MOVES.MK;
      q[3] = MOVES.HP;
      q[4] = MOVES.CROUCH_HK;
      len = 5;
    }
  } else {
    // Boss Final Biro (Tier 7 — 3 Fases!)
    if (bossPhase >= 3) {
      if (r < 0.55) {
        q[0] = MOVES.LP;
        q[1] = MOVES.LK;
        q[2] = MOVES.MP;
        q[3] = MOVES.MK;
        q[4] = MOVES.CROUCH_HK;
        len = 5;
      } else {
        q[0] = MOVES.LP;
        q[1] = MOVES.MP;
        q[2] = MOVES.MK;
        q[3] = MOVES.HP;
        q[4] = MOVES.LAUNCHER || MOVES.CROUCH_HK;
        len = 5;
      }
    } else {
      if (r < 0.5) {
        q[0] = MOVES.LP;
        q[1] = MOVES.LK;
        q[2] = MOVES.MP;
        q[3] = MOVES.HP;
      } else {
        q[0] = MOVES.LK;
        q[1] = MOVES.MK;
        q[2] = MOVES.MP;
        q[3] = MOVES.CROUCH_HK;
      }
      len = 4;
    }
  }

  ai.comboLen = Math.max(1, Math.min(cap, len));
  // Em NORMAL/PESADÃO (Tier 3+), pode cancelar o final do combo direto num projétil rápido!
  if (diff && tier >= 3 && ai.comboLen >= 3 && Math.random() < diff.comboProjFinisherChance) {
    ai.comboFinisherProj = true;
  }
}

function fireEnemyOrb(ai, dummy, dirToHero, floorConfig, callbacks, hero) {
  const isBoss = floorConfig.kind === 'boss';
  const isNikele = floorConfig.kind === 'subboss';
  const color = isBoss ? '#06b6d4' : isNikele ? '#e11d48' : '#a855f7';
  const glow = isBoss ? '#a5f3fc' : isNikele ? '#fda4af' : '#e9d5ff';
  const spd = isBoss
    ? (ai.bossPhase === 3 ? 8.8 : 7.4)
    : isNikele
      ? (ai.wig.enabled && !ai.wig.attached ? 8.4 : 7.8)
      : 6.2;
  const dmg = isBoss ? 86 : isNikele ? 78 : 58 + ai.tier * 5;
  if (spawnEnemyProj(ai, dummy.x + dirToHero * 44, dummy.y - 88, dirToHero, spd, color, glow, dmg)) {
    if (MOVES.LP) dummy.startMove(MOVES.LP, callbacks, hero);
    return true;
  }
  return false;
}

export function updateArcadeAi(ai, dummy, hero, floorConfig, callbacks) {
  if (!ai.active || !floorConfig) return;

  if (ai.bossBannerTimer > 0) ai.bossBannerTimer--;
  if (ai.wig.bannerTimer > 0) ai.wig.bannerTimer--;
  if (ai.purifyTimer > 0) ai.purifyTimer--;
  if (ai.dashCooldown > 0) ai.dashCooldown--;
  if (ai.antiAirCooldown > 0) ai.antiAirCooldown--;
  if (ai.retreatTimer > 0) ai.retreatTimer--;
  if (ai.flameBurstTimer > 0) ai.flameBurstTimer--;
  if (ai.flameEvapTimer > 0) ai.flameEvapTimer--;

  // Detecta inimigo no chão (KNOCKDOWN ou K.O.): evapora a chama (frames 11..15) e recolhe vírus de cima!
  const downOnFloor = Boolean(dummy.koLocked || dummy.state === 'KNOCKDOWN');
  if (downOnFloor) {
    if (!ai.flameEvapDone) {
      ai.flameEvapDone = true;
      ai.flameEvapTimer = 26;
      ai.flameBurstTimer = 0;
    }
    for (let i = 0; i < ai.virusSpots.length; i++) {
      ai.virusSpots[i].active = false;
      ai.virusSpots[i].phase = 'wait';
      ai.virusSpots[i].timer = 35 + i * 25;
    }
    if (ai.virusMascot && ai.virusMascot.active) {
      ai.virusMascot.active = false;
      ai.virusMascot.phase = 'wait';
      ai.virusMascot.timer = 120;
    }
  } else if (ai.flameEvapDone) {
    // Levantou do chão: chama pode reacender normalmente
    ai.flameEvapDone = false;
    ai.flameEvapTimer = 0;
  }

  // Atualiza explosões POP! de vírus voando (Zero-GC)
  for (let i = 0; i < ai.virusPops.length; i++) {
    const vp = ai.virusPops[i];
    if (!vp.active) continue;
    vp.x += vp.vx;
    vp.y += vp.vy;
    vp.vy += 0.14;
    vp.vx *= 0.96;
    vp.timer--;
    if (vp.timer <= 0) vp.active = false;
  }

  // Atualiza Catapora Viva + Vírus Mascote provocador nos lutadores INFECTADOS (e emanação no Boss!)
  const isInfectedFloor = floorConfig.kind === 'rival' || floorConfig.kind === 'subboss';
  if (isInfectedFloor && !downOnFloor && ai.curseIntroTimer <= 0) {
    for (let i = 0; i < ai.virusSpots.length; i++) {
      const s = ai.virusSpots[i];
      s.timer--;
      if (s.phase === 'wait') {
        if (s.timer <= 0) {
          s.active = true;
          s.phase = 'born';
          s.frame = 0;
          s.timer = 24;
          // Alterna sutilmente os pontos no corpo pra parecer catapora viva brotando
          s.ox = (i % 2 === 0 ? -1 : 1) * (12 + Math.floor(Math.random() * 18));
          s.oy = -56 - Math.floor(Math.random() * 88);
          s.size = 22 + (i % 3) * 3;
        }
      } else if (s.phase === 'born') {
        s.frame = Math.min(5, Math.floor(((24 - s.timer) / 24) * 6));
        if (s.timer <= 0) {
          s.phase = 'live';
          s.timer = 70 + Math.floor(Math.random() * 55);
        }
      } else if (s.phase === 'live') {
        s.frame = 5 + (Math.floor(s.timer / 8) % 3); // 5, 6, 7 rindo/piscando!
        if (s.timer <= 0) {
          s.phase = 'fade';
          s.timer = 24;
        }
      } else if (s.phase === 'fade') {
        s.frame = 8 + Math.min(7, Math.floor(((24 - s.timer) / 24) * 8));
        if (s.timer <= 0) {
          s.active = false;
          s.phase = 'wait';
          s.timer = 55 + Math.floor(Math.random() * 95);
        }
      }
    }

    // Vírus Mascote maior aparece de vez em quando do lado rindo malignamente!
    const vm = ai.virusMascot;
    vm.timer--;
    if (vm.phase === 'wait') {
      if (vm.timer <= 0) {
        vm.active = true;
        vm.phase = 'born';
        vm.side = Math.random() < 0.5 ? 1 : -1;
        vm.ox = 54 + Math.floor(Math.random() * 18);
        vm.oy = -138 - Math.floor(Math.random() * 24);
        vm.timer = 24;
        vm.frame = 0;
      }
    } else if (vm.phase === 'born') {
      vm.frame = Math.min(5, Math.floor(((24 - vm.timer) / 24) * 6));
      if (vm.timer <= 0) {
        vm.phase = 'laugh';
        vm.timer = 86;
      }
    } else if (vm.phase === 'laugh') {
      vm.frame = (Math.floor(vm.timer / 7) % 2 === 0) ? 6 : 7;
      if (vm.timer <= 0) {
        vm.phase = 'pop';
        vm.timer = 28;
      }
    } else if (vm.phase === 'pop') {
      vm.frame = 8 + Math.min(7, Math.floor(((28 - vm.timer) / 28) * 8));
      if (vm.timer <= 0) {
        vm.active = false;
        vm.phase = 'wait';
        vm.timer = 210 + Math.floor(Math.random() * 140);
      }
    }
  } else if (floorConfig.kind === 'boss' && !dummy.koLocked && ai.curseIntroTimer <= 0) {
    // Biro é o paciente zero: emana vírus rindo no ambiente de vez em quando!
    const vm = ai.virusMascot;
    vm.timer--;
    if (vm.phase === 'wait') {
      if (vm.timer <= 0) {
        vm.active = true;
        vm.phase = 'born';
        vm.side = Math.random() < 0.5 ? 1 : -1;
        vm.ox = 84 + Math.floor(Math.random() * 24);
        vm.oy = -156 - Math.floor(Math.random() * 30);
        vm.timer = 24;
        vm.frame = 0;
      }
    } else if (vm.phase === 'born') {
      vm.frame = Math.min(5, Math.floor(((24 - vm.timer) / 24) * 6));
      if (vm.timer <= 0) { vm.phase = 'laugh'; vm.timer = 78; }
    } else if (vm.phase === 'laugh') {
      vm.frame = (Math.floor(vm.timer / 7) % 2 === 0) ? 6 : 7;
      if (vm.timer <= 0) { vm.phase = 'pop'; vm.timer = 28; }
    } else if (vm.phase === 'pop') {
      vm.frame = 8 + Math.min(7, Math.floor(((28 - vm.timer) / 28) * 8));
      if (vm.timer <= 0) { vm.active = false; vm.phase = 'wait'; vm.timer = 170 + Math.floor(Math.random() * 120); }
    }
  }

  // Física da Peruca Loira voando e quicando na calçada!
  if (ai.wig.flying) {
    ai.wig.x += ai.wig.vx;
    ai.wig.y += ai.wig.vy;
    ai.wig.vy += 0.56;
    ai.wig.rot += ai.wig.vrot;
    if (ai.wig.x < STAGE.leftWall + 30) {
      ai.wig.x = STAGE.leftWall + 30;
      ai.wig.vx = Math.abs(ai.wig.vx) * 0.68;
    } else if (ai.wig.x > STAGE.rightWall - 30) {
      ai.wig.x = STAGE.rightWall - 30;
      ai.wig.vx = -Math.abs(ai.wig.vx) * 0.68;
    }
    if (ai.wig.y >= STAGE.floorY - 12) {
      ai.wig.y = STAGE.floorY - 12;
      if (Math.abs(ai.wig.vy) > 3.0) {
        ai.wig.vy = -ai.wig.vy * 0.52;
        ai.wig.vx *= 0.72;
        ai.wig.vrot *= 0.65;
      } else {
        ai.wig.vy = 0;
        ai.wig.vx = 0;
        ai.wig.vrot = 0;
        ai.wig.flying = false;
        ai.wig.grounded = true;
      }
    }
  }

  // Atualiza projéteis inimigos (Zero-GC)
  for (let i = 0; i < ai.enemyProjs.length; i++) {
    const p = ai.enemyProjs[i];
    if (!p.active) continue;
    p.x += p.vx;
    p.life--;
    if (p.life <= 0 || p.x < STAGE.leftWall - 60 || p.x > STAGE.rightWall + 60) {
      p.active = false;
      continue;
    }
    if (hero && !hero.koLocked && hero.state !== 'ROLL' && callbacks && callbacks.onEnemyProjectileHit) {
      const hb = hero.hurtbox;
      if (
        p.x + p.radius >= hb.x &&
        p.x - p.radius <= hb.x + hb.w &&
        p.y + p.radius >= hb.y &&
        p.y - p.radius <= hb.y + hb.h
      ) {
        p.active = false;
        callbacks.onEnemyProjectileHit(p);
      }
    }
  }

  // Fase Bônus (Muro das Fake News): imóvel no centro-direita, nunca ataca!
  if (floorConfig.kind === 'bonus') {
    dummy.x = 610;
    dummy.y = STAGE.floorY;
    dummy.vx = 0;
    dummy.vy = 0;
    dummy.guardActive = false;
    dummy.facing = -1;
    return;
  }

  // Intro do Feitiço (Pentagrama / Transformação da Nikele)
  if (ai.curseIntroTimer > 0) {
    ai.curseIntroTimer--;
    dummy.vx = 0;
    dummy.guardActive = false;
    return;
  }

  // Se o oponente está em hitstun, knockdown ou K.O., reseta fila de combo e deixa o motor físico rodar!
  if (
    dummy.koLocked ||
    dummy.state === 'HITSTUN' ||
    dummy.state === 'BLOCKSTUN' ||
    dummy.state === 'KNOCKDOWN'
  ) {
    ai.comboIndex = 0;
    ai.comboLen = 0;
    ai.projWindupTimer = 0;
    ai.projBurstLeft = 0;
    return;
  }

  const tier = ai.tier;
  const diff = getDifficultyProfile(ai.difficulty);
  const isBoss = floorConfig.kind === 'boss';
  const isNikele = floorConfig.kind === 'subboss';
  const dirToHero = hero.x >= dummy.x ? 1 : -1;
  const minSep = (hero.pushbox.w + dummy.pushbox.w) * 0.5;
  const edgeDist = Math.max(0, Math.abs(hero.x - dummy.x) - minSep);

  // Dash ativo (dash-in ou backdash evasivo)
  if (dummy.state === 'DASH') {
    dummy.dashFrames = Math.max(0, (dummy.dashFrames || 0) - 1);
    if (dummy.dashFrames % 3 === 0) dummy.pushAfterimage();
    dummy.applyPhysics(false, callbacks);
    if (dummy.dashFrames <= 0) {
      dummy.state = 'IDLE';
      dummy.vx *= 0.35;
    }
    return;
  }

  // Se o oponente está no meio de um ataque: avança frame e encadeia combo se acertou!
  if (dummy.state === 'ATTACK' && dummy.currentMove) {
    dummy.moveFrame++;
    const m = dummy.currentMove;
    const total = m.startup + m.active + m.recovery;

    if (
      ai.comboIndex < ai.comboLen &&
      dummy.moveHitConnected &&
      dummy.moveFrame >= m.startup + 2
    ) {
      const nextMove = ai.comboQueue[ai.comboIndex++];
      if (nextMove) {
        dummy.startMove(nextMove, callbacks, hero);
        return;
      }
    }

    // Cancel de finalizador de combo em projétil rápido (NORMAL/PESADÃO!)
    if (
      ai.comboFinisherProj &&
      ai.comboIndex >= ai.comboLen &&
      dummy.moveHitConnected &&
      dummy.moveFrame >= m.startup + 3
    ) {
      ai.comboFinisherProj = false;
      dummy.state = 'IDLE';
      dummy.currentMove = null;
      dummy.moveFrame = 0;
      ai.comboIndex = 0;
      ai.comboLen = 0;
      fireEnemyOrb(ai, dummy, dirToHero, floorConfig, callbacks, hero);
      if (callbacks && callbacks.onEnemyProjectileCast) callbacks.onEnemyProjectileCast(dummy, floorConfig.kind);
      ai.projCooldown = Math.round(Math.max(48, (118 - tier * 10) * diff.projCdMult));
      ai.attackCooldown = Math.round(20 * diff.cdMult);
      dummy.applyPhysics(false, callbacks);
      return;
    }

    if (dummy.moveFrame >= total) {
      dummy.state = 'IDLE';
      dummy.currentMove = null;
      dummy.moveFrame = 0;
      dummy.moveHasHit = false;
      dummy.moveHitConnected = false;
      ai.comboIndex = 0;
      ai.comboLen = 0;
      ai.comboFinisherProj = false;

      // Nikele e Tier 4+ podem dar backdash evasivo pós-string para footsies vivos!
      if ((isNikele || tier >= 4) && edgeDist < 42 && ai.dashCooldown <= 0 && Math.random() < (isNikele ? 0.52 : 0.28)) {
        dummy.startDash(-dirToHero, callbacks);
        ai.dashCooldown = isNikele ? 46 : 68;
      }
    }
    dummy.applyPhysics(false, callbacks);
    return;
  }

  // Telégrafo de projétil (14–16 frames de carga antes do disparo!)
  if (ai.projWindupTimer > 0) {
    ai.projWindupTimer--;
    dummy.vx *= 0.6;
    dummy.state = 'IDLE';
    dummy.applyPhysics(false, callbacks);
    if (ai.projWindupTimer === 0) {
      fireEnemyOrb(ai, dummy, dirToHero, floorConfig, callbacks, hero);
      if (isBoss && ai.bossPhase === 3) {
        ai.projBurstLeft = 1;
        ai.projBurstDelay = 14;
      }
      const nikeleMult = isNikele && ai.wig.enabled && !ai.wig.attached ? 0.80 : 1.0;
      ai.projCooldown = Math.round(Math.max(48, 138 - tier * 11 - (ai.bossPhase - 1) * 16) * nikeleMult * diff.projCdMult);
      ai.attackCooldown = Math.round(20 * diff.cdMult);
    }
    return;
  }

  // 2ª esfera da Rajada Dupla do Boss Fase 3
  if (ai.projBurstLeft > 0) {
    ai.projBurstDelay--;
    if (ai.projBurstDelay <= 0) {
      ai.projBurstLeft--;
      fireEnemyOrb(ai, dummy, dirToHero, floorConfig, callbacks, hero);
      if (callbacks && callbacks.onEnemyProjectileCast) callbacks.onEnemyProjectileCast(dummy, floorConfig.kind);
      return;
    }
  }

  // Boss Quântico: transição de 3 fases por HP + Teleporte!
  if (isBoss) {
    const ratio = dummy.hp / Math.max(1, dummy.maxHp);
    const nextPhase = ratio <= 0.34 ? 3 : ratio <= 0.67 ? 2 : 1;
    if (nextPhase > ai.bossPhase) {
      ai.bossPhase = nextPhase;
      ai.bossBannerText = nextPhase === 2 ? 'SOBRECARGA • 50 QUBITS!!' : 'COLAPSO • 100 QUBITS!!';
      ai.bossBannerTimer = 105;
      if (callbacks && callbacks.onBossPhaseShift) callbacks.onBossPhaseShift(nextPhase);
    }
    if (ai.bossPhase >= 2) {
      ai.bossTeleportCooldown--;
      if (ai.bossTeleportCooldown <= 0 && edgeDist > 75) {
        ai.bossTeleportCooldown = ai.bossPhase === 3 ? 105 : 145;
        dummy.pushAfterimage();
        const targetX = hero.x + (hero.facing >= 0 ? -(minSep + 28) : (minSep + 28));
        dummy.x = Math.max(STAGE.leftWall + 64, Math.min(STAGE.rightWall - 64, targetX));
        dummy.teleportFlash = 14;
        dummy.faceOpponent(hero);
        if (callbacks && callbacks.onBossTeleport) callbacks.onBossTeleport(dummy);
        ai.teleportPendingAttack = true;
        // Janela justa (~0.25–0.30s) pro jogador dar Parry ou Roll!
        ai.attackCooldown = ai.bossPhase === 3 ? 15 : 18;
        return;
      }
    }
  }

  if (ai.attackCooldown > 0) ai.attackCooldown--;
  if (ai.projCooldown > 0) ai.projCooldown--;
  if (ai.decisionTimer > 0) ai.decisionTimer--;

  // Ataque imediato pós-teleporte do Boss assim que a janela de reação termina
  if (ai.teleportPendingAttack && ai.attackCooldown <= 0) {
    ai.teleportPendingAttack = false;
    if (edgeDist <= 78) {
      ai.comboQueue[0] = Math.random() < 0.5 ? MOVES.MP : MOVES.CROUCH_HK;
      ai.comboQueue[1] = MOVES.HP;
      ai.comboIndex = 1;
      ai.comboLen = 2;
      if (ai.comboQueue[0]) dummy.startMove(ai.comboQueue[0], callbacks, hero);
      ai.attackCooldown = ai.bossPhase === 3 ? 18 : 24;
      dummy.vx = 0;
      return;
    }
  }

  // Defesa reativa escalada pela Dificuldade (MOLEZA / NORMAL / PESADÃO)
  const rawBlock =
    tier === 1 ? 0.14 :
    tier === 2 ? 0.22 :
    tier === 3 ? 0.30 :
    tier === 4 ? 0.36 :
    tier === 5 ? 0.42 :
    tier === 6 ? 0.46 : 0.50;
  const blockChance = Math.min(0.76, rawBlock * diff.blockMult);

  if (hero.state === 'ATTACK' && edgeDist < 88) {
    // Punição de Whiff em Tier 3+ (desligada no MOLEZA!)
    const mH = hero.currentMove;
    if (
      diff.whiffPunish &&
      tier >= 3 &&
      mH &&
      !hero.moveHitConnected &&
      hero.moveFrame >= mH.startup + mH.active &&
      edgeDist < 72
    ) {
      ai.attackCooldown = 0;
      dummy.guardActive = false;
    } else {
      if (ai.decisionTimer <= 0) {
        dummy.guardActive = Math.random() < blockChance;
        dummy.guardCrouching = Math.random() < 0.35;
        ai.decisionTimer = 14;
      }
      dummy.vx *= 0.7;
      return;
    }
  }
  dummy.guardActive = false;

  // Anti-aéreo quando o herói pula por cima!
  if (!hero.grounded && hero.y < STAGE.floorY - 45 && edgeDist < 95 && ai.antiAirCooldown <= 0) {
    const aaChance = Math.min(0.92, (0.18 + tier * 0.10) * diff.antiAirMult);
    if (Math.random() < aaChance) {
      const aaMove = (tier >= 3 && MOVES.LAUNCHER) ? MOVES.LAUNCHER : MOVES.HP;
      if (aaMove) dummy.startMove(aaMove, callbacks, hero);
      ai.antiAirCooldown = Math.round(55 * diff.cdMult);
      ai.attackCooldown = Math.round(26 * diff.cdMult);
      dummy.vx = 0;
      return;
    }
    ai.antiAirCooldown = 24;
  }

  // Ataque corpo-a-corpo (inicia combo encadeado!)
  if (edgeDist <= 64 && ai.attackCooldown <= 0) {
    queueAiCombo(ai, tier, ai.bossPhase, isNikele, diff);
    const firstMove = ai.comboQueue[0];
    ai.comboIndex = 1;
    if (firstMove) dummy.startMove(firstMove, callbacks, hero);
    const cdBase = Math.max(9, Math.round((38 - tier * 4 - (ai.bossPhase - 1) * 5) * diff.cdMult));
    ai.attackCooldown = cdBase + Math.floor(Math.random() * 10);
    dummy.vx = 0;
    return;
  }

  // Projétil mágico/quântico à distância (com telégrafo!)
  const projMinEdge = (isNikele || isBoss) ? 95 : 115;
  if (tier >= 2 && edgeDist > projMinEdge && ai.projCooldown <= 0) {
    ai.projWindupMax = isBoss ? 14 : isNikele ? 14 : 16;
    ai.projWindupTimer = ai.projWindupMax;
    ai.flameBurstTimer = 34;
    dummy.teleportFlash = 10;
    dummy.vx = 0;
    if (callbacks && callbacks.onEnemyProjectileCast) callbacks.onEnemyProjectileCast(dummy, floorConfig.kind);
    return;
  }

  // Dash-In agressivo para fechar distância (Tier 2+)
  if (tier >= 2 && edgeDist > 130 && ai.dashCooldown <= 0) {
    const dashChance = isBoss ? 0.34 : isNikele ? 0.28 : 0.10 + tier * 0.03;
    if (Math.random() < dashChance) {
      dummy.startDash(dirToHero, callbacks);
      ai.dashCooldown = Math.max(38, 86 - tier * 7);
      return;
    }
    ai.dashCooldown = 18;
  }

  // Footsies vivos (avanço rápido, sem pausas mortas!)
  if (ai.walkTimer <= 0) {
    if (edgeDist > 68) {
      ai.walkDir = dirToHero;
      ai.walkTimer = 18 + Math.floor(Math.random() * 18);
    } else if (edgeDist < 24 && Math.random() < 0.25) {
      ai.walkDir = -dirToHero;
      ai.walkTimer = 10 + Math.floor(Math.random() * 10);
    } else {
      ai.walkDir = Math.random() < 0.86 ? dirToHero : 0;
      ai.walkTimer = 8 + Math.floor(Math.random() * 10);
    }
  } else {
    ai.walkTimer--;
  }

  const rageMult = isNikele && ai.wig.enabled && !ai.wig.attached ? 1.12 : 1.0;
  const moveSpd = (3.6 + tier * 0.34 + (ai.bossPhase - 1) * 0.45) * rageMult * diff.speedMult;
  dummy.vx = ai.walkDir * moveSpd;
  if (Math.abs(dummy.vx) > 0.2) {
    dummy.state = 'WALK';
  } else {
    dummy.state = 'IDLE';
  }
  dummy.applyPhysics(false, callbacks);
}
