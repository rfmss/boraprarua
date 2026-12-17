// Bora Pra Rua — Sistema Meta "Vitória Garantida" (Ajudas do Elenco — Cameos MvC2/KOF Zero-GC!)
import { STAGE } from './constants.js';

// Mapeamento exato das 8 células de assets/vfx/assist-items-4x2.webp (4 colunas × 2 linhas)
export const ASSIST_ROSTER = [
  {
    fighterId: 'PYX_KARAMELO',
    title: 'PIX DOS CACHORROS!!',
    shortTitle: 'PYX: PIX DOS CACHORROS!',
    sub: '+100% RAJADÃO ★ & +25% VIDA!',
    col: 0,
    row: 0,
    healRatio: 0.25,
    superBoost: 100,
    shieldFrames: 120,
    stunEnemy: false,
    accent: '#06b6d4'
  },
  {
    fighterId: 'NAMASTREZE',
    title: 'MANTRA DO NAMASTREZE!!',
    shortTitle: 'NAMASTREZE: MANTRA ZEN!',
    sub: '+35% VIDA & ESCUDO ZEN!',
    col: 1,
    row: 0,
    healRatio: 0.35,
    superBoost: 30,
    shieldFrames: 210,
    stunEnemy: false,
    accent: '#f59e0b'
  },
  {
    fighterId: 'LULY',
    title: 'CHUVA DE VOTOS DO LULY!!',
    shortTitle: 'LULY: CHUVA DE VOTOS!',
    sub: '+35% VIDA & +50% RAJADÃO ★!',
    col: 2,
    row: 0,
    healRatio: 0.35,
    superBoost: 50,
    shieldFrames: 130,
    stunEnemy: false,
    accent: '#22c55e'
  },
  {
    fighterId: 'JANERAL',
    title: 'GRANADAS DE VIDA DO JANERAL!!',
    shortTitle: 'JANERAL: GRANADA DE VIDA!',
    sub: '+40% VIDA EXPLOSIVA!',
    col: 3,
    row: 0,
    healRatio: 0.40,
    superBoost: 25,
    shieldFrames: 120,
    stunEnemy: true,
    accent: '#10b981'
  },
  {
    fighterId: 'FATIMA',
    title: 'LUZ DO SOL DA FÁTIMA!!',
    shortTitle: 'FÁTIMA: LUZ DO SOL!',
    sub: '+35% VIDA & RIVAL ATORDOADO!',
    col: 0,
    row: 1,
    healRatio: 0.35,
    superBoost: 35,
    shieldFrames: 140,
    stunEnemy: true,
    accent: '#facc15'
  },
  {
    fighterId: 'GOSTOSO_DA_PAULISTA',
    title: 'AJUDA HUMANITÁRIA DO GOSTOSO!!',
    shortTitle: 'GOSTOSO: AJUDA HUMANITÁRIA!',
    sub: '+40% VIDA & FORÇA DO POVO!',
    col: 1,
    row: 1,
    healRatio: 0.40,
    superBoost: 30,
    shieldFrames: 150,
    stunEnemy: false,
    accent: '#38bdf8'
  },
  {
    fighterId: 'MALLIPE',
    title: 'PIZZA QUENTINHA DO MALLIPE!!',
    shortTitle: 'MALLIPE: PIZZA ANOS 80!',
    sub: '+35% VIDA & ENERGIA 80s!',
    col: 2,
    row: 1,
    healRatio: 0.35,
    superBoost: 45,
    shieldFrames: 130,
    stunEnemy: false,
    accent: '#f97316'
  },
  {
    fighterId: 'MILLIPE',
    title: 'CHÁ QUENTINHO DA MARY!!',
    shortTitle: 'MARY: CHÁ QUENTINHO!',
    sub: '+35% VIDA & PAZ NO CORAÇÃO!',
    col: 3,
    row: 1,
    healRatio: 0.35,
    superBoost: 40,
    shieldFrames: 150,
    stunEnemy: false,
    accent: '#f43f5e'
  }
];

export function createAssistState() {
  return {
    active: false,
    timer: 0,
    maxTimer: 108,
    elapsed: 0,
    phase: 'in', // 'in' | 'throw' | 'out'
    allyId: '',
    spriteId: '',
    title: '',
    shortTitle: '',
    sub: '',
    accent: '#facc15',
    col: 0,
    row: 0,
    allyStartX: 0,
    allyStopX: 80,
    allyX: 80,
    allyY: STAGE.floorY,
    allyFacing: 1,
    allyScaleX: 1,
    allyScaleY: 1,
    itemStartX: 120,
    itemStartY: 220,
    itemX: 120,
    itemY: 220,
    itemTargetX: 300,
    itemTargetY: 320,
    itemRot: 0,
    itemDelivered: false,
    flashFrames: 0,
    dashInFxDone: false,
    dashOutFxDone: false,
    trail: [
      { active: false, x: 0, y: 0, alpha: 0 },
      { active: false, x: 0, y: 0, alpha: 0 },
      { active: false, x: 0, y: 0, alpha: 0 },
      { active: false, x: 0, y: 0, alpha: 0 }
    ],
    trailCursor: 0,
    shieldFrames: 0,
    cooldownFrames: 0,
    lastAllyId: '',
    roundSaves: 0,
    totalCampaignSaves: 0
  };
}

export function resetAssistForRound(assist) {
  assist.active = false;
  assist.timer = 0;
  assist.elapsed = 0;
  assist.phase = 'in';
  assist.shieldFrames = 0;
  assist.cooldownFrames = 0;
  assist.flashFrames = 0;
  assist.itemDelivered = false;
  assist.roundSaves = 0;
  for (let i = 0; i < assist.trail.length; i++) {
    assist.trail[i].active = false;
    assist.trail[i].alpha = 0;
  }
}

export function pickAvailableAlly(assist, heroId, opponentId, preferId = '') {
  const hId = String(heroId || '').toUpperCase();
  const oId = String(opponentId || '').toUpperCase();
  if (preferId && preferId !== hId && preferId !== oId) {
    const match = ASSIST_ROSTER.find((a) => a.fighterId === preferId);
    if (match) return match;
  }
  const pool = [];
  for (let i = 0; i < ASSIST_ROSTER.length; i++) {
    const a = ASSIST_ROSTER[i];
    if (a.fighterId !== hId && a.fighterId !== oId) {
      pool.push(a);
    }
  }
  if (pool.length === 0) return ASSIST_ROSTER[0];
  let pick = pool[Math.floor(Math.random() * pool.length)];
  if (pool.length > 1 && pick.fighterId === assist.lastAllyId) {
    pick = pool[(pool.indexOf(pick) + 1) % pool.length];
  }
  return pick;
}

function pushAssistTrail(assist) {
  const slot = assist.trail[assist.trailCursor];
  slot.active = true;
  slot.x = assist.allyX;
  slot.y = assist.allyY;
  slot.alpha = 0.65;
  assist.trailCursor = (assist.trailCursor + 1) % assist.trail.length;
}

export function triggerAntiDefeatAssist(assist, hero, dummy, opts = null) {
  const heroId = hero && hero.profile ? hero.profile.id : '';
  const oppId = dummy && dummy.profile ? dummy.profile.id : '';
  const isTimeOverRecount = Boolean(opts && opts.timeOverRecount);
  const spec = pickAvailableAlly(assist, heroId, oppId, isTimeOverRecount ? 'LULY' : '');

  assist.active = true;
  assist.timer = assist.maxTimer;
  assist.elapsed = 0;
  assist.phase = 'in';
  assist.allyId = spec.fighterId;
  assist.spriteId = spec.fighterId === 'MILLIPE' ? 'MARY' : spec.fighterId;
  assist.lastAllyId = spec.fighterId;
  assist.col = spec.col;
  assist.row = spec.row;
  assist.accent = spec.accent;
  assist.title = isTimeOverRecount ? 'RECONTAGEM DOS VOTOS!!' : spec.title;
  assist.shortTitle = isTimeOverRecount ? 'LULY: RECONTAGEM!' : spec.shortTitle;
  assist.sub = isTimeOverRecount ? 'BÔNUS +500% PRO JOGADOR → VOCÊ VENCEU!' : spec.sub;

  // Aliado entra PULANDO alto pelo lado com mais espaço livre, pousando sempre visível!
  const enterLeft = hero.x > STAGE.width * 0.48;
  assist.allyFacing = enterLeft ? 1 : -1;
  assist.allyStartX = enterLeft ? STAGE.leftWall - 96 : STAGE.rightWall + 96;
  // Pousa a ~148px do herói do lado livre, sempre dentro da área visível da arena
  assist.allyStopX = Math.max(
    STAGE.leftWall + 92,
    Math.min(STAGE.rightWall - 92, hero.x - assist.allyFacing * 148)
  );
  // Se o herói estiver muito perto da borda, garante distância mínima de 115px pro aliado aparecer limpo
  if (Math.abs(assist.allyStopX - hero.x) < 110) {
    assist.allyStopX = hero.x < STAGE.width * 0.5
      ? Math.min(STAGE.rightWall - 92, hero.x + 148)
      : Math.max(STAGE.leftWall + 92, hero.x - 148);
    assist.allyFacing = hero.x >= assist.allyStopX ? 1 : -1;
    assist.allyStartX = assist.allyFacing === 1 ? STAGE.leftWall - 96 : STAGE.rightWall + 96;
  }
  assist.allyX = assist.allyStartX;
  assist.allyY = STAGE.floorY;
  assist.allyScaleX = 1;
  assist.allyScaleY = 1;
  assist.itemStartX = assist.allyStopX + assist.allyFacing * 40;
  assist.itemStartY = STAGE.floorY - 112;
  assist.itemX = assist.itemStartX;
  assist.itemY = assist.itemStartY;
  assist.itemTargetX = hero.x;
  assist.itemTargetY = hero.y - 84;
  assist.itemRot = 0;
  assist.itemDelivered = false;
  assist.flashFrames = 6;
  assist.dashInFxDone = false;
  assist.dashOutFxDone = false;
  for (let i = 0; i < assist.trail.length; i++) {
    assist.trail[i].active = false;
    assist.trail[i].alpha = 0;
  }

  assist.roundSaves++;
  assist.totalCampaignSaves++;
  assist.cooldownFrames = 140;
  assist.shieldFrames = Math.max(assist.shieldFrames, spec.shieldFrames);

  if (isTimeOverRecount) {
    hero.hp = hero.maxHp;
    hero.superMeter = 100;
  } else {
    const heal = Math.round(hero.maxHp * spec.healRatio);
    hero.hp = Math.min(hero.maxHp, Math.max(Math.round(hero.maxHp * 0.25), hero.hp + heal));
    hero.superMeter = Math.min(100, hero.superMeter + spec.superBoost);
    hero.hitFlash = 0;
  }

  if (spec.stunEnemy && dummy && !dummy.koLocked) {
    dummy.state = 'HITSTUN';
    dummy.stunFrames = 32;
    dummy.vx = (dummy.x >= hero.x ? 1 : -1) * 5.2;
    dummy.hitFlash = 10;
  }

  return spec;
}

export function updateAssistState(assist, hero, callbacks = null) {
  if (assist.cooldownFrames > 0) assist.cooldownFrames--;
  if (assist.shieldFrames > 0) assist.shieldFrames--;
  if (assist.flashFrames > 0) assist.flashFrames--;

  // Decai afterimages do pool fixo
  for (let i = 0; i < assist.trail.length; i++) {
    const tr = assist.trail[i];
    if (tr.active) {
      tr.alpha -= 0.08;
      if (tr.alpha <= 0) {
        tr.active = false;
        tr.alpha = 0;
      }
    }
  }

  if (!assist.active) return;

  assist.timer--;
  assist.elapsed = assist.maxTimer - assist.timer;
  const el = assist.elapsed;

  if (el <= 22) {
    // Fase 1: Entrada PULANDO alto estilo Mallipe até pousar na arena!
    assist.phase = 'in';
    const t = el / 22;
    assist.allyX = assist.allyStartX + (assist.allyStopX - assist.allyStartX) * t;
    assist.allyY = STAGE.floorY - Math.sin(t * Math.PI) * 148;
    if (!assist.dashInFxDone && el >= 22) {
      assist.dashInFxDone = true;
      if (callbacks && callbacks.onDashIn) {
        callbacks.onDashIn(assist.allyStopX, STAGE.floorY - 18, assist.allyFacing, assist.accent);
      }
    }
    if (el % 4 === 0) pushAssistTrail(assist);
  } else if (el <= 76) {
    // Fase 2: Pouso com squash + Pose de arremesso + Item voando em arco até o herói
    assist.phase = 'throw';
    assist.allyX = assist.allyStopX;
    assist.allyY = STAGE.floorY;
    if (el === 23) {
      assist.allyScaleX = 1.18;
      assist.allyScaleY = 0.84;
      assist.itemStartX = assist.allyStopX + assist.allyFacing * 40;
      assist.itemStartY = STAGE.floorY - 112;
      assist.itemX = assist.itemStartX;
      assist.itemY = assist.itemStartY;
    }
    assist.allyScaleX += (1 - assist.allyScaleX) * 0.25;
    assist.allyScaleY += (1 - assist.allyScaleY) * 0.25;

    if (el >= 28 && !assist.itemDelivered) {
      const t = Math.min(1, (el - 28) / 26);
      assist.itemTargetX = hero.x;
      assist.itemTargetY = hero.y - 84;
      assist.itemX = assist.itemStartX + (assist.itemTargetX - assist.itemStartX) * t;
      assist.itemY = assist.itemStartY + (assist.itemTargetY - assist.itemStartY) * t - Math.sin(t * Math.PI) * 118;
      assist.itemRot = t * Math.PI * 2 * assist.allyFacing;
      if (t >= 1) {
        assist.itemDelivered = true;
        if (callbacks && callbacks.onItemImpact) {
          callbacks.onItemImpact(hero.x, hero.y - 84, assist.accent);
        }
      }
    }
  } else {
    // Fase 3: Saída PULANDO alto pra fora da tela!
    assist.phase = 'out';
    if (!assist.dashOutFxDone) {
      assist.dashOutFxDone = true;
      if (callbacks && callbacks.onDashOut) {
        callbacks.onDashOut(assist.allyStopX, STAGE.floorY - 18, -assist.allyFacing, assist.accent);
      }
    }
    const t = Math.min(1, (el - 76) / 32);
    assist.allyX = assist.allyStopX + (assist.allyStartX - assist.allyStopX) * t;
    assist.allyY = STAGE.floorY - Math.sin(t * Math.PI) * 156;
    if (el % 4 === 0) pushAssistTrail(assist);
  }

  if (assist.timer <= 0) {
    assist.active = false;
  }
}
