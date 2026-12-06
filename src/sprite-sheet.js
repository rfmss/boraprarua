// Bora Pra Rua — Motor de Sprite Sheet 4×4 (16 Poses Chave estilo MK1 / SF Alpha / HQ Fiona Staples)
// Zero-GC por frame: desenha direto do WebP pré-carregado com âncora exata nos pés e fallback automático para o rig vetorial!

export const SPRITE_CELLS = {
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
  VICTORY: 15
};

// Registro de folhas de sprite disponíveis (basta adicionar 1 linha por personagem quando a arte ficar pronta!)
export const SPRITE_SHEET_REGISTRY = {
  GOSTOSO_DA_PAULISTA: {
    src: './assets/sprites/gostoso-sheet.webp',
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
      this.sheets[id] = { cfg, img };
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
    // Piloto ativo por padrão para o Gostoso da Paulista (comparável com 1 toque em ⚙ OPÇÕES!)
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

  resolveCell(fighter, tick) {
    const st = fighter.state;
    if (st === 'VICTORY') return SPRITE_CELLS.VICTORY;
    if (st === 'HITSTUN' || st === 'KNOCKDOWN') return SPRITE_CELLS.HIT;
    if (st === 'BLOCKSTUN') return SPRITE_CELLS.GUARD;
    if (st === 'ROLL' || st === 'JUMP') return SPRITE_CELLS.JUMP;
    if (st === 'CROUCH') return fighter.guardActive ? SPRITE_CELLS.GUARD : SPRITE_CELLS.CROUCH;

    if (st === 'ATTACK' && fighter.currentMove) {
      const m = fighter.currentMove;
      const pose = m.pose || '';
      const inStartup = fighter.moveFrame < m.startup;
      // Micro-antecipação no startup: mantém guarda/preparo antes do estalo do golpe!
      if (inStartup && m.startup >= 7 && fighter.moveFrame < Math.floor(m.startup * 0.45)) {
        return fighter.crouching ? SPRITE_CELLS.CROUCH : SPRITE_CELLS.IDLE_2;
      }
      if (pose === 'hadouken' || pose === 'fazOL' || pose === 'opticBlast' || m.projectile) {
        return SPRITE_CELLS.HADOUKEN;
      }
      if (pose === 'uppercut' || pose === 'shoryuken' || m.isLauncher) {
        return SPRITE_CELLS.LAUNCHER;
      }
      if (pose === 'punchHeavy' || pose === 'punchMedium') {
        return SPRITE_CELLS.PUNCH_HEAVY;
      }
      if (pose === 'punchLight' || pose === 'crouchPunch' || pose === 'airPunch') {
        return SPRITE_CELLS.PUNCH_LIGHT;
      }
      if (pose === 'kickHeavy' || pose === 'kickMedium' || pose === 'airKick' || pose === 'tatsumaki') {
        return SPRITE_CELLS.KICK_HEAVY;
      }
      if (pose === 'kickLight' || pose === 'sweep') {
        return SPRITE_CELLS.KICK_LIGHT;
      }
      return SPRITE_CELLS.PUNCH_HEAVY;
    }

    if (st === 'DASH') {
      return (Math.floor(tick / 3) % 2 === 0) ? SPRITE_CELLS.WALK_1 : SPRITE_CELLS.WALK_3;
    }
    if (st === 'WALK') {
      const cycle = [SPRITE_CELLS.WALK_1, SPRITE_CELLS.WALK_2, SPRITE_CELLS.WALK_3, SPRITE_CELLS.WALK_2];
      return cycle[Math.floor(tick / 6) % cycle.length];
    }
    if (fighter.guardActive) {
      return SPRITE_CELLS.GUARD;
    }
    // Idle 2-frame breathing rhythm (clássico SF2/MK1)
    return (Math.floor(tick / 16) % 2 === 0) ? SPRITE_CELLS.IDLE_1 : SPRITE_CELLS.IDLE_2;
  }

  /**
   * Desenha o lutador a partir da folha 4×4 já ancorado em (0, 0) = chão sob os pés,
   * com o ctx já transladado para (fighter.x, fighter.y) e escalado por (fighter.facing, 1).
   */
  draw(ctx, fighter, tick) {
    const pid = fighter.profile ? fighter.profile.id : '';
    const entry = this.sheets[pid];
    if (!entry || !entry.img._ready) return false;

    const { cfg, img } = entry;
    const cell = this.resolveCell(fighter, tick);
    const col = cell % cfg.cols;
    const row = Math.floor(cell / cfg.cols);
    const cellW = img.naturalWidth / cfg.cols;
    const cellH = img.naturalHeight / cfg.rows;

    const drawH = cfg.drawHeight;
    const drawW = drawH * (cellW / cellH);

    // Sombra suave sob os pés (quando no chão)
    const isAttackActive =
      fighter.state === 'ATTACK' &&
      fighter.currentMove &&
      fighter.moveFrame >= fighter.currentMove.startup &&
      fighter.moveFrame < fighter.currentMove.startup + fighter.currentMove.active;

    // Micro-juice de arcade (avanço seco no frame ativo do golpe + giro no pulo/roll/tatsumaki!)
    let snapX = cfg.offsetX || 0;
    let snapY = 0;
    let rot = 0;
    if (isAttackActive) {
      snapX += 7;
    }
    if (fighter.state === 'IDLE') {
      snapY = Math.sin(tick * 0.14) * 1.4;
    }
    if (fighter.state === 'ROLL') {
      rot = tick * 0.45;
      snapY = -44;
    } else if (fighter.state === 'ATTACK' && fighter.currentMove && fighter.currentMove.isTatsumaki) {
      snapX += Math.sin(tick * 0.7) * 5;
    } else if (fighter.state === 'KNOCKDOWN' && fighter.grounded) {
      rot = -Math.PI * 0.48;
      snapY = -18;
    }

    ctx.save();
    if (rot !== 0) {
      ctx.translate(snapX, snapY);
      ctx.rotate(rot);
      ctx.drawImage(
        img,
        col * cellW, row * cellH, cellW, cellH,
        -drawW * 0.5, -drawH * 0.5, drawW, drawH
      );
    } else {
      ctx.drawImage(
        img,
        col * cellW, row * cellH, cellW, cellH,
        snapX - drawW * 0.5, snapY - drawH * cfg.footRatio, drawW, drawH
      );
    }

    // Flash de impacto ao levar golpe (clássico arcade)
    if (fighter.hitFlash > 0) {
      ctx.globalCompositeOperation = 'source-atop';
      ctx.fillStyle = 'rgba(255, 244, 210, 0.55)';
      ctx.fillRect(-drawW, -drawH, drawW * 2, drawH * 1.5);
    }
    ctx.restore();
    return true;
  }
}
