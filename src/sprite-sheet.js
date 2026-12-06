// Bora Pra Rua — Motor de Sprite Sheet 4×4 (Suporta 1 ou 2 Folhas = até 32 Poses Chave estilo MK1 / SF Alpha / HQ Fiona Staples)
// Zero-GC por frame: desenha direto do WebP pré-carregado com âncora exata nos pés e fallback automático para o rig vetorial!

import { drawPalestineFlag } from './character-rig.js';

export const SPRITE_CELLS = {
  // Folha 1 (0..15): Base em pé, andar, agachar, defesa, pulo, golpes de chão, vitória
  IDLE_1: 0,
  IDLE_2: 1,
  WALK_1: 2,
  WALK_2: 3,
  WALK_3: 4,
  CROUCH: 5,
  GUARD: 6,
  JUMP: 7,
  PUNCH_LIGHT: 8,
  PUNCH_HEAVY: 9,
  KICK_LIGHT: 10,
  KICK_HEAVY: 11,
  LAUNCHER: 12,
  HADOUKEN: 13,
  HIT: 14,
  VICTORY: 15,

  // Folha 2 (16..31): Chão baixo, bolinha giratória, pose especial bandeira, dashes, combos aéreos e queda!
  CROUCH_PUNCH: 16,
  LOW_KICK: 17,
  SWEEP: 18,
  CROUCH_GUARD: 19,
  SPIN_BALL: 20,
  SPECIAL_FLAG: 21,
  DASH_FWD: 22,
  DASH_BACK: 23,
  AIR_PUNCH_LIGHT: 24,
  AIR_PUNCH_HEAVY: 25,
  AIR_KICK_LIGHT: 26,
  AIR_KICK_HEAVY: 27,
  AIR_HADOUKEN: 28,
  TATSUMAKI: 29,
  AIR_HIT: 30,
  KNOCKDOWN: 31
};

// Registro de folhas de sprite disponíveis (sheet2 opcional: entra automaticamente quando o arquivo existir!)
export const SPRITE_SHEET_REGISTRY = {
  GOSTOSO_DA_PAULISTA: {
    src: './assets/sprites/gostoso-sheet.webp',
    src2: './assets/sprites/gostoso-sheet-2.webp',
    cols: 4,
    rows: 4,
    drawHeight: 192,
    footRatio: 0.935,
    offsetX: 0
  }
};

export class SpriteSheetManager {
  constructor() {
    this.sheets = Object.create(null);
    this.enabled = this._loadInitialMode();
    for (const [id, cfg] of Object.entries(SPRITE_SHEET_REGISTRY)) {
      const img = new Image();
      img._ready = false;
      img.onload = () => { img._ready = true; };
      img.src = cfg.src;

      let img2 = null;
      if (cfg.src2) {
        img2 = new Image();
        img2._ready = false;
        img2.onload = () => { img2._ready = true; };
        img2.src = cfg.src2;
      }
      this.sheets[id] = { cfg, img, img2 };
    }
  }

  _loadInitialMode() {
    try {
      if (typeof window !== 'undefined' && window.location && window.location.search) {
        const params = new URLSearchParams(window.location.search);
        if (params.get('sprite') === '1') return true;
        if (params.get('sprite') === '0') return false;
      }
      if (typeof localStorage !== 'undefined') {
        const saved = localStorage.getItem('bpr_sprite_pilot_v1');
        if (saved === 'sprite') return true;
        if (saved === 'vector') return false;
      }
    } catch (_) {}
    return true;
  }

  setEnabled(on) {
    this.enabled = Boolean(on);
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem('bpr_sprite_pilot_v1', this.enabled ? 'sprite' : 'vector');
      }
    } catch (_) {}
  }

  hasReadySheet(profileId) {
    if (!this.enabled || !profileId) return false;
    const entry = this.sheets[profileId];
    return Boolean(entry && entry.img && entry.img._ready && entry.img.naturalWidth > 0);
  }

  resolveCell(fighter, tick, hasSheet2) {
    const st = fighter.state;
    const airborne = !fighter.grounded;

    if (st === 'VICTORY') return SPRITE_CELLS.VICTORY;
    if (st === 'KNOCKDOWN') {
      if (hasSheet2) return airborne ? SPRITE_CELLS.AIR_HIT : SPRITE_CELLS.KNOCKDOWN;
      return SPRITE_CELLS.HIT;
    }
    if (st === 'HITSTUN') {
      return (hasSheet2 && airborne) ? SPRITE_CELLS.AIR_HIT : SPRITE_CELLS.HIT;
    }
    if (st === 'BLOCKSTUN') {
      return (hasSheet2 && fighter.guardCrouching) ? SPRITE_CELLS.CROUCH_GUARD : SPRITE_CELLS.GUARD;
    }
    if (st === 'ROLL') {
      return hasSheet2 ? SPRITE_CELLS.SPIN_BALL : SPRITE_CELLS.JUMP;
    }
    if (st === 'JUMP') {
      // Pulo em bolinha giratória estilo MK!
      if (hasSheet2) return SPRITE_CELLS.SPIN_BALL;
      return SPRITE_CELLS.JUMP;
    }
    if (st === 'CROUCH') {
      if (fighter.guardActive) return hasSheet2 ? SPRITE_CELLS.CROUCH_GUARD : SPRITE_CELLS.GUARD;
      return SPRITE_CELLS.CROUCH;
    }

    if (st === 'ATTACK' && fighter.currentMove) {
      const m = fighter.currentMove;
      const pose = m.pose || '';
      const inStartup = fighter.moveFrame < m.startup;
      if (inStartup && m.startup >= 7 && fighter.moveFrame < Math.floor(m.startup * 0.45) && !m.crowdRush) {
        if (airborne) return SPRITE_CELLS.JUMP;
        return fighter.crouching ? SPRITE_CELLS.CROUCH : SPRITE_CELLS.IDLE_2;
      }

      // Pose exclusiva do Especial FAZ O L (bandeira da Palestina + L no topo do ponto de ônibus!)
      if (pose === 'fazOL' || m.crowdRush) {
        return hasSheet2 ? SPRITE_CELLS.SPECIAL_FLAG : SPRITE_CELLS.VICTORY;
      }
      if (pose === 'tatsumaki' || m.isTatsumaki) {
        return hasSheet2 ? SPRITE_CELLS.TATSUMAKI : SPRITE_CELLS.KICK_HEAVY;
      }

      // Golpes no AR (Air Rave — zero boneco em pé no ar!)
      if (airborne || m.id.startsWith('AIR_')) {
        if (pose === 'hadouken' || m.projectile) {
          return hasSheet2 ? SPRITE_CELLS.AIR_HADOUKEN : SPRITE_CELLS.HADOUKEN;
        }
        if (m.id === 'AIR_HP' || pose === 'punchHeavy') {
          return hasSheet2 ? SPRITE_CELLS.AIR_PUNCH_HEAVY : SPRITE_CELLS.PUNCH_HEAVY;
        }
        if (pose === 'airPunch' || m.id === 'AIR_LP' || m.id === 'AIR_MP') {
          return hasSheet2 ? SPRITE_CELLS.AIR_HADOUKEN : SPRITE_CELLS.PUNCH_LIGHT;
        }
        // Chutes aéreos (AIR_LK, AIR_MK, AIR_HK): voadora clássica no ar com joelho dobrado!
        return hasSheet2 ? SPRITE_CELLS.AIR_KICK_HEAVY : SPRITE_CELLS.KICK_HEAVY;
      }

      // Golpes AGACHADOS no chão (rasteira real + chute baixo + soco agachado!)
      if (fighter.crouching || m.id.startsWith('CROUCH_') || pose === 'sweep' || pose === 'crouchPunch') {
        if (pose === 'sweep' || m.id === 'CROUCH_HK' || m.id === 'CROUCH_LK' || pose === 'kickLight') {
          return hasSheet2 ? SPRITE_CELLS.SWEEP : SPRITE_CELLS.KICK_LIGHT;
        }
        return hasSheet2 ? SPRITE_CELLS.LOW_KICK : SPRITE_CELLS.PUNCH_LIGHT;
      }

      // Golpes EM PÉ
      if (pose === 'hadouken' || pose === 'opticBlast' || m.projectile) {
        return SPRITE_CELLS.HADOUKEN;
      }
      if (pose === 'uppercut' || pose === 'shoryuken' || m.isLauncher) {
        return SPRITE_CELLS.LAUNCHER;
      }
      if (pose === 'punchHeavy' || pose === 'punchMedium') {
        return SPRITE_CELLS.PUNCH_HEAVY;
      }
      if (pose === 'punchLight') {
        return SPRITE_CELLS.PUNCH_LIGHT;
      }
      if (pose === 'kickHeavy' || pose === 'kickMedium') {
        return SPRITE_CELLS.KICK_HEAVY;
      }
      if (pose === 'kickLight') {
        return hasSheet2 ? SPRITE_CELLS.SWEEP : SPRITE_CELLS.KICK_LIGHT;
      }
      return SPRITE_CELLS.PUNCH_HEAVY;
    }

    if (st === 'DASH') {
      if (hasSheet2) return fighter.dashForward ? SPRITE_CELLS.DASH_FWD : SPRITE_CELLS.DASH_BACK;
      return (Math.floor(tick / 3) % 2 === 0) ? SPRITE_CELLS.WALK_1 : SPRITE_CELLS.WALK_3;
    }
    if (st === 'WALK') {
      const cycle = [SPRITE_CELLS.WALK_1, SPRITE_CELLS.WALK_2, SPRITE_CELLS.WALK_3, SPRITE_CELLS.WALK_2];
      return cycle[Math.floor(tick / 6) % cycle.length];
    }
    if (fighter.guardActive) {
      return SPRITE_CELLS.GUARD;
    }
    return (Math.floor(tick / 16) % 2 === 0) ? SPRITE_CELLS.IDLE_1 : SPRITE_CELLS.IDLE_2;
  }

  draw(ctx, fighter, tick) {
    const pid = fighter.profile ? fighter.profile.id : '';
    const entry = this.sheets[pid];
    if (!entry || !entry.img._ready) return false;

    const { cfg, img, img2 } = entry;
    const hasSheet2 = Boolean(img2 && img2._ready && img2.naturalWidth > 0);
    const cell = this.resolveCell(fighter, tick, hasSheet2);
    const useSecond = cell >= 16 && hasSheet2;
    const activeImg = useSecond ? img2 : img;
    const localIdx = useSecond ? cell - 16 : cell;

    const col = localIdx % cfg.cols;
    const row = Math.floor(localIdx / cfg.cols);
    const cellW = activeImg.naturalWidth / cfg.cols;
    const cellH = activeImg.naturalHeight / cfg.rows;

    const drawH = cfg.drawHeight;
    const drawW = drawH * (cellW / cellH);

    const isAttackActive =
      fighter.state === 'ATTACK' &&
      fighter.currentMove &&
      fighter.moveFrame >= fighter.currentMove.startup &&
      fighter.moveFrame < fighter.currentMove.startup + fighter.currentMove.active;

    let snapX = cfg.offsetX || 0;
    let snapY = 0;
    let rot = 0;

    if (isAttackActive && !(fighter.currentMove && fighter.currentMove.crowdRush)) {
      snapX += 7;
    }
    if (fighter.state === 'IDLE') {
      snapY = Math.sin(tick * 0.14) * 1.4;
    }

    // Bolinha giratória 360° no Rolamento E em QUALQUER Pulo (vertical ou diagonal estilo MK!)
    const isTatsumaki = fighter.state === 'ATTACK' && fighter.currentMove && fighter.currentMove.isTatsumaki;
    const isAirCentered =
      cell === SPRITE_CELLS.SPIN_BALL ||
      cell === SPRITE_CELLS.AIR_KICK_HEAVY ||
      cell === SPRITE_CELLS.AIR_HADOUKEN ||
      cell === SPRITE_CELLS.TATSUMAKI ||
      cell === SPRITE_CELLS.AIR_HIT;

    let flipX = 1;
    if (fighter.state === 'ROLL' || (fighter.state === 'JUMP' && hasSheet2)) {
      rot = tick * (fighter.state === 'ROLL' ? 0.48 : 0.38);
      snapY = fighter.state === 'ROLL' ? -52 : -82;
    } else if (isTatsumaki) {
      flipX = (Math.floor(tick / 4) % 2 === 0) ? 1 : -1;
      snapY = -78;
    } else if (isAirCentered) {
      snapY = -78;
    } else if (fighter.state === 'KNOCKDOWN' && fighter.grounded && !hasSheet2) {
      rot = -Math.PI * 0.48;
      snapY = -18;
    }

    // Bandeira da Palestina animada extra apenas na Vitória (no FAZ O L a Folha 2 já traz a bandeira ilustrada!)
    const isFazOL = fighter.state === 'ATTACK' && fighter.currentMove && (fighter.currentMove.pose === 'fazOL' || fighter.currentMove.crowdRush);
    if ((fighter.state === 'VICTORY') || (isFazOL && !useSecond)) {
      drawPalestineFlag(ctx, -26, -78, 88, 66, 40, tick, -1, '#1c1018');
    }

    ctx.save();
    if (rot !== 0 || isAirCentered || flipX !== 1) {
      ctx.translate(snapX, snapY);
      if (flipX !== 1) ctx.scale(flipX, 1);
      if (rot !== 0) ctx.rotate(rot);
      ctx.drawImage(
        activeImg,
        col * cellW, row * cellH, cellW, cellH,
        -drawW * 0.5, -drawH * 0.5, drawW, drawH
      );
    } else {
      ctx.drawImage(
        activeImg,
        col * cellW, row * cellH, cellW, cellH,
        snapX - drawW * 0.5, snapY - drawH * cfg.footRatio, drawW, drawH
      );
    }

    if (fighter.hitFlash > 0) {
      ctx.globalCompositeOperation = 'source-atop';
      ctx.fillStyle = 'rgba(255, 244, 210, 0.55)';
      ctx.fillRect(-drawW, -drawH, drawW * 2, drawH * 1.5);
    }
    ctx.restore();
    return true;
  }
}
