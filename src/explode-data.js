// EXPLODE cinematográfico — DADOS das 7 timelines (60 fps, v0.49.0).
// Cada lutador tem sua própria folha 4×4 (16 frames, 1280×1280 WebP) em assets/explode/,
// com direção própria de câmera, hitstop, SFX sincronizado, Z-order e letreiro na Bíblia 3D.

export const EXPLODE_TIMELINES = {
  // 1. LULY — Grades da prisão voando em POV sobre a arena + cadeado dourado travando!
  LULY: {
    total: 184,
    steps: [
      { t0: 0, t1: 8, act: 'dim', a0: 0, a1: 0.56 },
      { t0: 8, t1: 184, act: 'dim', a0: 0.56, a1: 0.44 },
      {
        t0: 8,
        t1: 184,
        act: 'screenSeq',
        sheet: 'luly',
        cells: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 8, 9, 10, 11, 12, 13, 14, 15],
        durs: [5, 4, 4, 4, 5, 5, 5, 6, 7, 7, 6, 6, 8, 7, 8, 9, 10, 70],
        sizeRatio: 0.96,
        opaque: false,
        hideHero: false,
        hideBiro: false,
        shakeCells: [8, 9],
        shakeAmt: 4
      },
      {
        t0: 96,
        t1: 178,
        act: 'caption',
        text: 'NO XADREZ!!',
        kicker: '★ EXPLODE • LULY ★',
        palette: 'blue',
        yRatio: 0.84
      }
    ],
    events: [
      { t: 8, ev: 'sfx', id: 'whooshSpecial' },
      { t: 8, ev: 'cam', focus: 'biro', zoom: 1.24 },
      { t: 25, ev: 'hitstop', frames: 4 },
      { t: 25, ev: 'flash' },
      { t: 25, ev: 'shake' },
      { t: 25, ev: 'sfx', id: 'guardCrush' },
      { t: 40, ev: 'shake' },
      { t: 40, ev: 'sfx', id: 'groundSlam' },
      { t: 54, ev: 'sfx', id: 'voiceHurtLight' },
      { t: 76, ev: 'hitstop', frames: 5 },
      { t: 76, ev: 'flash' },
      { t: 76, ev: 'shake' },
      { t: 76, ev: 'sfx', id: 'guardCrush' },
      { t: 77, ev: 'sfx', id: 'hitHeavy' },
      { t: 78, ev: 'biroDown' },
      { t: 78, ev: 'sfx', id: 'voiceKo' },
      { t: 88, ev: 'sfx', id: 'uiConfirm' }
    ]
  },

  // 2. JANERAL — Muro de tijolos "FAKE NEWS" rachando, explodindo e virando escombros!
  JANERAL: {
    total: 174,
    steps: [
      { t0: 0, t1: 10, act: 'dim', a0: 0, a1: 0.56 },
      { t0: 10, t1: 42, act: 'dim', a0: 0.56, a1: 0.56 },
      {
        t0: 10,
        t1: 42,
        act: 'worldSeq',
        sheet: 'janeral',
        cells: [0, 1, 2, 3],
        durs: [10, 8, 8, 6],
        size: 278,
        dy: 22,
        shadow: true,
        hideBiro: false,
        shakeCells: [2, 3],
        shakeAmt: 3.5
      },
      {
        t0: 42,
        t1: 174,
        act: 'worldSeq',
        sheet: 'janeral',
        cells: [4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
        durs: [6, 6, 7, 7, 7, 7, 7, 7, 9, 10, 12, 47],
        size: 288,
        dy: 24,
        shadow: true,
        hideBiro: true
      },
      { t0: 42, t1: 64, act: 'impactFx', cells: [4, 5, 6, 7], size: 280, dy: 10 },
      { t0: 42, t1: 174, act: 'dim', a0: 0.42, a1: 0 },
      {
        t0: 82,
        t1: 168,
        act: 'caption',
        text: 'FAKE NEWS DESTRUÍDA!!',
        kicker: '★ EXPLODE • JANERAL ★',
        palette: 'red',
        yRatio: 0.84
      }
    ],
    events: [
      { t: 6, ev: 'sfx', id: 'whooshSpecial' },
      { t: 10, ev: 'cam', focus: 'biro', zoom: 1.24 },
      { t: 10, ev: 'sfx', id: 'groundSlam' },
      { t: 20, ev: 'shake' },
      { t: 20, ev: 'sfx', id: 'hitHeavy' },
      { t: 36, ev: 'sfx', id: 'whooshHeavy' },
      { t: 42, ev: 'hitstop', frames: 6 },
      { t: 42, ev: 'flash' },
      { t: 42, ev: 'shake' },
      { t: 42, ev: 'biroDown' },
      { t: 42, ev: 'sfx', id: 'janeralBoom' },
      { t: 43, ev: 'sfx', id: 'bomb' },
      { t: 44, ev: 'sfx', id: 'voiceKo' },
      { t: 88, ev: 'shake' },
      { t: 88, ev: 'sfx', id: 'groundSlam' },
      { t: 114, ev: 'cam', focus: 'mid', zoom: 1.06 }
    ]
  },

  // 3. GOSTOSO DA PAULISTA — Bandeira da Palestina chicoteia, embrulha o Biro e derruba no chão!
  GOSTOSO_DA_PAULISTA: {
    total: 184,
    steps: [
      { t0: 0, t1: 10, act: 'dim', a0: 0, a1: 0.48 },
      { t0: 10, t1: 93, act: 'dim', a0: 0.48, a1: 0.42 },
      {
        t0: 4,
        t1: 32,
        act: 'flySeq',
        sheet: 'gostoso',
        cells: [0, 1, 2, 3, 4],
        durs: [5, 5, 6, 6, 6],
        size0: 162,
        size1: 236,
        arc: 54
      },
      {
        t0: 32,
        t1: 50,
        act: 'worldSeq',
        sheet: 'gostoso',
        cells: [5, 6, 7],
        durs: [6, 6, 6],
        size: 236,
        dy: 16,
        shadow: true,
        hideBiro: true
      },
      {
        t0: 50,
        t1: 86,
        act: 'worldSeq',
        sheet: 'gostoso',
        cells: [8, 9, 10, 9, 8, 10],
        durs: [6, 6, 6, 6, 6, 6],
        size: 236,
        dy: 16,
        shadow: true,
        hideBiro: true,
        shakeCells: [8, 9, 10],
        shakeAmt: 3.5
      },
      {
        t0: 86,
        t1: 102,
        act: 'worldSeq',
        sheet: 'gostoso',
        cells: [11, 12],
        durs: [7, 9],
        size: 242,
        dy: 22,
        shadow: true,
        hideBiro: true
      },
      {
        t0: 102,
        t1: 184,
        act: 'worldSeq',
        sheet: 'gostoso',
        cells: [13, 14, 15, 14, 13, 15],
        durs: [10, 10, 10, 10, 10, 32],
        size: 244,
        dy: 28,
        shadow: true,
        hideBiro: true
      },
      { t0: 32, t1: 52, act: 'impactFx', cells: [0, 1, 2, 3], size: 220, dy: 0 },
      { t0: 93, t1: 114, act: 'impactFx', cells: [15], size: 260, dy: 24 },
      { t0: 93, t1: 184, act: 'dim', a0: 0.42, a1: 0 },
      {
        t0: 104,
        t1: 178,
        act: 'caption',
        text: 'PALESTINA LIVRE!!',
        kicker: '★ EXPLODE • GOSTOSO DA PAULISTA ★',
        palette: 'green',
        yRatio: 0.84
      }
    ],
    events: [
      { t: 4, ev: 'sfx', id: 'whooshSpecial' },
      { t: 20, ev: 'cam', focus: 'biro', zoom: 1.22 },
      { t: 32, ev: 'shake' },
      { t: 32, ev: 'sfx', id: 'hitHeavy' },
      { t: 52, ev: 'sfx', id: 'voiceHurtLight' },
      { t: 70, ev: 'sfx', id: 'voiceHurtLight' },
      { t: 93, ev: 'hitstop', frames: 5 },
      { t: 93, ev: 'flash' },
      { t: 93, ev: 'shake' },
      { t: 93, ev: 'biroDown' },
      { t: 93, ev: 'sfx', id: 'groundSlam' },
      { t: 95, ev: 'sfx', id: 'voiceKo' },
      { t: 132, ev: 'cam', focus: 'mid', zoom: 1.06 }
    ]
  },

  // 4. FÁTIMA — Burca voa, POV através da tela jali vazada vendo dias e noites passarem, sufoca e cai!
  FATIMA: {
    total: 220,
    steps: [
      { t0: 0, t1: 8, act: 'dim', a0: 0, a1: 0.50 },
      { t0: 8, t1: 28, act: 'dim', a0: 0.50, a1: 0.50 },
      {
        t0: 0,
        t1: 28,
        act: 'flySeq',
        sheet: 'fatima',
        cells: [0, 1, 2, 3],
        durs: [7, 7, 7, 7],
        size0: 168,
        size1: 245,
        arc: 50
      },
      {
        t0: 28,
        t1: 136,
        act: 'burkaPov',
        sheet: 'fatima',
        cells: [4, 4, 5, 6, 7, 8, 9, 10, 11],
        durs: [18, 16, 12, 12, 11, 10, 10, 9, 10]
      },
      {
        t0: 34,
        t1: 118,
        act: 'caption',
        text: 'DIAS E NOITES...',
        kicker: 'DENTRO DA BURCA',
        palette: 'blue',
        yRatio: 0.85,
        compact: true
      },
      {
        t0: 136,
        t1: 220,
        act: 'worldSeq',
        sheet: 'fatima',
        cells: [12, 13, 14, 15, 14, 15],
        durs: [12, 10, 12, 14, 10, 26],
        size: 242,
        dy: 22,
        shadow: true,
        hideBiro: true
      },
      { t0: 156, t1: 176, act: 'impactFx', cells: [15], size: 260, dy: 24 },
      { t0: 136, t1: 220, act: 'dim', a0: 0.45, a1: 0 },
      {
        t0: 154,
        t1: 214,
        act: 'caption',
        text: 'NÃO NOS CALARÃO!!',
        kicker: '★ EXPLODE • FÁTIMA ★',
        palette: 'blue',
        yRatio: 0.84
      }
    ],
    events: [
      { t: 4, ev: 'sfx', id: 'whooshSpecial' },
      { t: 10, ev: 'heroReveal' },
      { t: 28, ev: 'shake' },
      { t: 28, ev: 'sfx', id: 'hitHeavy' },
      { t: 54, ev: 'sfx', id: 'voiceHurtLight' },
      { t: 104, ev: 'sfx', id: 'whooshHeavy' },
      { t: 136, ev: 'cam', focus: 'biro', zoom: 1.24 },
      { t: 136, ev: 'flash' },
      { t: 156, ev: 'hitstop', frames: 5 },
      { t: 156, ev: 'biroDown' },
      { t: 156, ev: 'shake' },
      { t: 156, ev: 'sfx', id: 'groundSlam' },
      { t: 158, ev: 'sfx', id: 'voiceKo' }
    ]
  },

  // 5. PYX & KARAMELO — Meteoro 3D "PIX" verde-dourado despenca em POV, explode e crava no asfalto!
  PYX_KARAMELO: {
    total: 184,
    steps: [
      { t0: 0, t1: 8, act: 'dim', a0: 0, a1: 0.72 },
      {
        t0: 8,
        t1: 184,
        act: 'screenSeq',
        sheet: 'dogs',
        bg: '#072412',
        cells: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
        durs: [7, 7, 7, 7, 7, 6, 6, 7, 8, 8, 8, 8, 10, 12, 14, 54],
        sizeRatio: 0.96,
        opaque: true,
        hideHero: true,
        hideBiro: true
      },
      {
        t0: 98,
        t1: 178,
        act: 'caption',
        text: 'PIX NA CONTA!!',
        kicker: '★ EXPLODE • PYX & KARAMELO ★',
        palette: 'green',
        yRatio: 0.84
      }
    ],
    events: [
      { t: 8, ev: 'sfx', id: 'whooshSpecial' },
      { t: 36, ev: 'sfx', id: 'whooshHeavy' },
      { t: 49, ev: 'hitstop', frames: 6 },
      { t: 49, ev: 'flash' },
      { t: 49, ev: 'shake' },
      { t: 49, ev: 'biroDown' },
      { t: 49, ev: 'sfx', id: 'bomb' },
      { t: 50, ev: 'sfx', id: 'fireballHit' },
      { t: 51, ev: 'sfx', id: 'voiceKo' },
      { t: 62, ev: 'shake' },
      { t: 62, ev: 'sfx', id: 'groundSlam' },
      { t: 104, ev: 'sfx', id: 'uiConfirm' }
    ]
  },

  // 6. MALLIPE — Abajur retrô anos 80 cai e estilhaça em POV -> pulo na cama + edredom sacudindo!
  MALLIPE: {
    total: 204,
    steps: [
      { t0: 0, t1: 8, act: 'dim', a0: 0, a1: 0.72 },
      {
        t0: 8,
        t1: 46,
        act: 'screenSeq',
        sheet: 'mallipe',
        bg: '#230726',
        cells: [0, 1, 2, 3],
        durs: [10, 9, 8, 11],
        sizeRatio: 0.92,
        zoomGrow: 0.14,
        opaque: true,
        hideHero: true,
        hideBiro: true
      },
      {
        t0: 46,
        t1: 204,
        act: 'screenSeq',
        sheet: 'mallipe',
        bg: '#16091f',
        cells: [4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 10, 11, 12, 13, 14, 15],
        durs: [10, 9, 9, 9, 8, 8, 8, 8, 8, 8, 8, 9, 7, 7, 7, 7, 8, 20],
        sizeRatio: 0.94,
        opaque: true,
        hideHero: true,
        hideBiro: true
      },
      {
        t0: 112,
        t1: 198,
        act: 'caption',
        text: 'CENSURA NUNCA MAIS!!',
        kicker: '★ EXPLODE • MALLIPE ★',
        palette: 'red',
        yRatio: 0.85
      }
    ],
    events: [
      { t: 8, ev: 'sfx', id: 'whooshHeavy' },
      { t: 35, ev: 'hitstop', frames: 5 },
      { t: 35, ev: 'flash' },
      { t: 35, ev: 'shake' },
      { t: 35, ev: 'biroDown' },
      { t: 35, ev: 'sfx', id: 'guardCrush' },
      { t: 36, ev: 'sfx', id: 'hitHeavy' },
      { t: 37, ev: 'sfx', id: 'voiceKo' },
      { t: 46, ev: 'flash' },
      { t: 46, ev: 'sfx', id: 'uiConfirm' },
      { t: 56, ev: 'sfx', id: 'groundSlam' },
      { t: 83, ev: 'sfx', id: 'whooshSpecial' },
      { t: 123, ev: 'sfx', id: 'uiConfirm' }
    ]
  },

  // 7. NAMASTREZE — Biro pega fogo, vira raio-X cartunesco, torra, desmancha em cinzas e sobram os sapatos!
  NAMASTREZE: {
    total: 204,
    steps: [
      { t0: 0, t1: 10, act: 'dim', a0: 0, a1: 0.56 },
      { t0: 10, t1: 34, act: 'dim', a0: 0.56, a1: 0.62 },
      { t0: 34, t1: 76, act: 'dim', a0: 0.62, a1: 0.48 },
      { t0: 76, t1: 102, act: 'dim', a0: 0.48, a1: 0.44 },
      { t0: 102, t1: 204, act: 'dim', a0: 0.44, a1: 0 },
      {
        t0: 0,
        t1: 34,
        act: 'worldSeq',
        sheet: 'namastreze',
        cells: [0, 1, 2, 3],
        durs: [8, 9, 9, 8],
        size: 244,
        dy: 18,
        shadow: true,
        hideBiro: true
      },
      {
        t0: 34,
        t1: 76,
        act: 'worldSeq',
        sheet: 'namastreze',
        cells: [4, 5, 6, 5, 4, 6, 5],
        durs: [6, 6, 6, 6, 6, 6, 6],
        size: 248,
        dy: 18,
        shadow: true,
        hideBiro: true,
        shakeCells: [4, 5, 6],
        shakeAmt: 4
      },
      {
        t0: 76,
        t1: 126,
        act: 'worldSeq',
        sheet: 'namastreze',
        cells: [7, 8, 9, 10],
        durs: [14, 12, 12, 12],
        size: 244,
        dy: 18,
        shadow: true,
        hideBiro: true
      },
      {
        t0: 126,
        t1: 204,
        act: 'worldSeq',
        sheet: 'namastreze',
        cells: [11, 12, 13, 14, 15],
        durs: [16, 16, 9, 9, 28],
        size: 244,
        dy: 22,
        shadow: true,
        hideBiro: true
      },
      {
        t0: 126,
        t1: 198,
        act: 'caption',
        text: 'LULYSTÊ!!',
        kicker: '★ EXPLODE • NAMASTREZE ★',
        palette: 'blue',
        yRatio: 0.84
      }
    ],
    events: [
      { t: 2, ev: 'cam', focus: 'biro', zoom: 1.26 },
      { t: 2, ev: 'sfx', id: 'whooshSpecial' },
      { t: 8, ev: 'flash' },
      { t: 8, ev: 'shake' },
      { t: 8, ev: 'sfx', id: 'fireballHit' },
      { t: 17, ev: 'sfx', id: 'voiceHurtLight' },
      { t: 34, ev: 'hitstop', frames: 5 },
      { t: 34, ev: 'flash' },
      { t: 34, ev: 'shake' },
      { t: 34, ev: 'sfx', id: 'hitHeavy' },
      { t: 35, ev: 'sfx', id: 'bomb' },
      { t: 52, ev: 'shake' },
      { t: 52, ev: 'sfx', id: 'fireballHit' },
      { t: 76, ev: 'sfx', id: 'uiConfirm' },
      { t: 102, ev: 'biroDown' },
      { t: 102, ev: 'shake' },
      { t: 102, ev: 'sfx', id: 'groundSlam' },
      { t: 104, ev: 'sfx', id: 'voiceKo' },
      { t: 158, ev: 'sfx', id: 'whooshSpecial' },
      { t: 166, ev: 'cam', focus: 'mid', zoom: 1.06 }
    ]
  }
};
