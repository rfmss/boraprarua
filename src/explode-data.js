// EXPLODE cinematográfico — DADOS das 7 timelines (60 fps, v0.49.1).
// Cada lutador tem sua própria folha 4×4 (16 frames, 1280×1280 WebP anti-halo) em assets/explode/,
// integrada ao Barzinho real ou em cenas full-bleed (zero quadrados cortados, zero vazio morto),
// com câmera, hitstop, SFX sincronizado, pose de vitória do herói e letreiro 3D no topo da tela.

export const EXPLODE_TIMELINES = {
  // 1. LULY — Barras em POV full-bleed -> jaula fecha EM CIMA DO BIRO no barzinho + cadeado dourado!
  LULY: {
    total: 184,
    aftermath: {
      type: 'world',
      sheet: 'luly',
      cell: 15,
      size: 274,
      groundDy: 10,
      shadow: false,
      hideBiro: false,
      keepBiroStanding: true
    },
    steps: [
      { t0: 0, t1: 4, act: 'dim', a0: 0, a1: 0.50 },
      { t0: 4, t1: 24, act: 'dim', a0: 0.50, a1: 0.55 },
      {
        t0: 4,
        t1: 24,
        act: 'screenSeq',
        sheet: 'luly',
        cells: [0, 1, 2, 3],
        durs: [5, 5, 5, 5],
        fill: 'cover',
        coverScale: 1.04,
        hideBiro: false,
        hideHero: false
      },
      {
        t0: 24,
        t1: 72,
        act: 'worldSeq',
        sheet: 'luly',
        cells: [4, 5, 6, 7, 8, 9, 8, 9],
        durs: [5, 5, 5, 6, 7, 7, 6, 7],
        size: 274,
        groundDy: 10,
        shadow: false,
        hideBiro: false,
        shakeCells: [8, 9],
        shakeAmt: 3.5
      },
      {
        t0: 72,
        t1: 184,
        act: 'worldSeq',
        sheet: 'luly',
        cells: [10, 11, 12, 13, 14, 15],
        durs: [8, 8, 9, 10, 10, 67],
        size: 274,
        groundDy: 10,
        shadow: false,
        hideBiro: false
      },
      { t0: 24, t1: 44, act: 'impactFx', cells: [15], size: 280, dy: 24 },
      { t0: 24, t1: 184, act: 'dim', a0: 0.42, a1: 0.08 },
      {
        t0: 88,
        t1: 178,
        act: 'caption',
        text: 'NO XADREZ!!',
        kicker: '★ EXPLODE • LULY ★',
        palette: 'blue',
        yRatio: 0.16,
        compact: true
      }
    ],
    events: [
      { t: 4, ev: 'sfx', id: 'whooshSpecial' },
      { t: 4, ev: 'cam', focus: 'biro', zoom: 1.24 },
      { t: 24, ev: 'hitstop', frames: 4 },
      { t: 24, ev: 'flash' },
      { t: 24, ev: 'shake' },
      { t: 24, ev: 'sfx', id: 'guardCrush' },
      { t: 39, ev: 'shake' },
      { t: 39, ev: 'sfx', id: 'groundSlam' },
      { t: 50, ev: 'sfx', id: 'voiceHurtLight' },
      { t: 80, ev: 'hitstop', frames: 5 },
      { t: 80, ev: 'flash' },
      { t: 80, ev: 'shake' },
      { t: 80, ev: 'sfx', id: 'guardCrush' },
      { t: 81, ev: 'sfx', id: 'hitHeavy' },
      { t: 82, ev: 'sfx', id: 'voiceKo' },
      { t: 86, ev: 'heroVictory' },
      { t: 90, ev: 'sfx', id: 'lockSnap' },
      { t: 120, ev: 'cam', focus: 'mid', zoom: 1.06 }
    ]
  },

  // 2. JANERAL — Muro "FAKE NEWS" despenca do céu no Biro, racha, explode e vira escombros!
  JANERAL: {
    total: 182,
    aftermath: {
      type: 'world',
      sheet: 'janeral',
      cell: 15,
      size: 284,
      groundDy: 8,
      shadow: true,
      hideBiro: true
    },
    steps: [
      { t0: 0, t1: 16, act: 'dim', a0: 0, a1: 0.54 },
      {
        t0: 4,
        t1: 16,
        act: 'dropSeq',
        sheet: 'janeral',
        cells: [0],
        size: 274,
        groundDy: 8,
        dropH: 420
      },
      { t0: 16, t1: 48, act: 'dim', a0: 0.54, a1: 0.50 },
      {
        t0: 16,
        t1: 48,
        act: 'worldSeq',
        sheet: 'janeral',
        cells: [0, 1, 2, 3],
        durs: [8, 8, 8, 8],
        size: 274,
        groundDy: 8,
        shadow: true,
        hideBiro: true,
        squash: true,
        shakeCells: [2, 3],
        shakeAmt: 3.5
      },
      {
        t0: 48,
        t1: 182,
        act: 'worldSeq',
        sheet: 'janeral',
        cells: [4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
        durs: [6, 6, 7, 7, 7, 7, 7, 7, 9, 10, 12, 49],
        size: 284,
        groundDy: 8,
        shadow: true,
        hideBiro: true
      },
      { t0: 48, t1: 70, act: 'impactFx', cells: [4, 5, 6, 7], size: 280, dy: 10 },
      { t0: 48, t1: 182, act: 'dim', a0: 0.42, a1: 0 },
      {
        t0: 84,
        t1: 176,
        act: 'caption',
        text: 'FAKE NEWS DESTRUÍDA!!',
        kicker: '★ EXPLODE • JANERAL ★',
        palette: 'red',
        yRatio: 0.16,
        compact: true
      }
    ],
    events: [
      { t: 4, ev: 'sfx', id: 'whooshHeavy' },
      { t: 8, ev: 'cam', focus: 'biro', zoom: 1.22 },
      { t: 16, ev: 'shake' },
      { t: 16, ev: 'sfx', id: 'groundSlam' },
      { t: 24, ev: 'shake' },
      { t: 24, ev: 'sfx', id: 'hitHeavy' },
      { t: 40, ev: 'sfx', id: 'whooshHeavy' },
      { t: 48, ev: 'hitstop', frames: 6 },
      { t: 48, ev: 'flash' },
      { t: 48, ev: 'shake' },
      { t: 48, ev: 'biroDown' },
      { t: 48, ev: 'sfx', id: 'janeralBoom' },
      { t: 49, ev: 'sfx', id: 'bomb' },
      { t: 50, ev: 'sfx', id: 'voiceKo' },
      { t: 74, ev: 'heroVictory' },
      { t: 94, ev: 'shake' },
      { t: 94, ev: 'sfx', id: 'groundSlam' },
      { t: 118, ev: 'cam', focus: 'mid', zoom: 1.06 }
    ]
  },

  // 3. GOSTOSO DA PAULISTA — Bandeira da Palestina chicoteia, embrulha o Biro e derruba na calçada!
  GOSTOSO_DA_PAULISTA: {
    total: 184,
    aftermath: {
      type: 'world',
      sheet: 'gostoso',
      cell: 15,
      size: 220,
      groundDy: 5,
      shadow: true,
      hideBiro: true
    },
    steps: [
      { t0: 0, t1: 10, act: 'dim', a0: 0, a1: 0.46 },
      { t0: 10, t1: 93, act: 'dim', a0: 0.46, a1: 0.40 },
      {
        t0: 4,
        t1: 32,
        act: 'flySeq',
        sheet: 'gostoso',
        cells: [0, 1, 2, 3, 4],
        durs: [5, 5, 6, 6, 6],
        size0: 164,
        size1: 238,
        arc: 54
      },
      {
        t0: 32,
        t1: 50,
        act: 'worldSeq',
        sheet: 'gostoso',
        cells: [5, 6, 7],
        durs: [6, 6, 6],
        size: 214,
        groundDy: 2,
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
        size: 214,
        groundDy: 2,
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
        size: 218,
        groundDy: 4,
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
        size: 220,
        groundDy: 5,
        shadow: true,
        hideBiro: true
      },
      { t0: 32, t1: 52, act: 'impactFx', cells: [0, 1, 2, 3], size: 220, dy: 0 },
      { t0: 93, t1: 114, act: 'impactFx', cells: [15], size: 260, dy: 24 },
      { t0: 93, t1: 184, act: 'dim', a0: 0.40, a1: 0 },
      {
        t0: 104,
        t1: 178,
        act: 'caption',
        text: 'PALESTINA LIVRE!!',
        kicker: '★ EXPLODE • GOSTOSO DA PAULISTA ★',
        palette: 'green',
        yRatio: 0.16,
        compact: true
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
      { t: 98, ev: 'heroVictory' },
      { t: 132, ev: 'cam', focus: 'mid', zoom: 1.06 }
    ]
  },

  // 4. FÁTIMA — Burca voa -> POV full-bleed dentro da burca vendo dias/noites pela tela jali -> cai no chão!
  FATIMA: {
    total: 220,
    aftermath: {
      type: 'world',
      sheet: 'fatima',
      cell: 15,
      size: 226,
      groundDy: 5,
      shadow: true,
      hideBiro: true
    },
    steps: [
      { t0: 0, t1: 8, act: 'dim', a0: 0, a1: 0.48 },
      { t0: 8, t1: 28, act: 'dim', a0: 0.48, a1: 0.48 },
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
        yRatio: 0.14,
        compact: true
      },
      {
        t0: 136,
        t1: 220,
        act: 'worldSeq',
        sheet: 'fatima',
        cells: [12, 13, 14, 15, 14, 15],
        durs: [12, 10, 12, 14, 10, 26],
        size: 226,
        groundDy: 5,
        shadow: true,
        hideBiro: true
      },
      { t0: 156, t1: 176, act: 'impactFx', cells: [15], size: 260, dy: 24 },
      { t0: 136, t1: 220, act: 'dim', a0: 0.42, a1: 0 },
      {
        t0: 154,
        t1: 214,
        act: 'caption',
        text: 'NÃO NOS CALARÃO!!',
        kicker: '★ EXPLODE • FÁTIMA ★',
        palette: 'blue',
        yRatio: 0.16,
        compact: true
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
      { t: 158, ev: 'sfx', id: 'voiceKo' },
      { t: 162, ev: 'heroVictory' },
      { t: 184, ev: 'cam', focus: 'mid', zoom: 1.06 }
    ]
  },

  // 5. PYX & KARAMELO — Meteoro símbolo oficial do PIX despenca pelo céu do Barzinho e abre cratera de terra na calçada!
  PYX_KARAMELO: {
    total: 188,
    aftermath: {
      type: 'world',
      sheet: 'dogs',
      cell: 15,
      size: 306,
      groundDy: 18,
      shadow: false,
      hideBiro: true
    },
    steps: [
      { t0: 0, t1: 32, act: 'dim', a0: 0, a1: 0.44 },
      {
        t0: 4,
        t1: 32,
        act: 'meteorDrop',
        sheet: 'dogs',
        cells: [0, 1, 2, 3],
        durs: [7, 7, 7, 7],
        offsetX: 250,
        offsetY: -340,
        size0: 155,
        size1: 295
      },
      {
        t0: 32,
        t1: 38,
        act: 'worldSeq',
        sheet: 'dogs',
        cells: [4],
        size: 288,
        groundDy: 10,
        shadow: false,
        hideBiro: true
      },
      {
        t0: 38,
        t1: 46,
        act: 'worldSeq',
        sheet: 'dogs',
        cells: [5],
        size: 330,
        groundDy: 22,
        shadow: false,
        hideBiro: true
      },
      {
        t0: 46,
        t1: 188,
        act: 'worldSeq',
        sheet: 'dogs',
        cells: [6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
        durs: [7, 8, 9, 9, 9, 10, 10, 10, 12, 58],
        size: 306,
        groundDy: 18,
        shadow: false,
        hideBiro: true
      },
      { t0: 46, t1: 188, act: 'dim', a0: 0.40, a1: 0 },
      {
        t0: 96,
        t1: 182,
        act: 'caption',
        text: 'PIX NA CONTA!!',
        kicker: '★ EXPLODE • PYX & KARAMELO ★',
        palette: 'green',
        yRatio: 0.16,
        compact: true
      }
    ],
    events: [
      { t: 4, ev: 'sfx', id: 'whooshSpecial' },
      { t: 10, ev: 'cam', focus: 'biro', zoom: 1.22 },
      { t: 24, ev: 'sfx', id: 'whooshHeavy' },
      { t: 32, ev: 'hitstop', frames: 5 },
      { t: 32, ev: 'flash' },
      { t: 32, ev: 'shake' },
      { t: 32, ev: 'biroDown' },
      { t: 32, ev: 'sfx', id: 'bomb' },
      { t: 34, ev: 'sfx', id: 'voiceKo' },
      { t: 46, ev: 'shake' },
      { t: 46, ev: 'sfx', id: 'groundSlam' },
      { t: 88, ev: 'heroVictory' },
      { t: 104, ev: 'sfx', id: 'pixChime' },
      { t: 120, ev: 'cam', focus: 'mid', zoom: 1.06 }
    ]
  },

  // 6. MALLIPE — Abajur cai do céu na cabeça do Biro no Barzinho -> Quarto retrô anos 80 + edredom sacudindo!
  MALLIPE: {
    total: 208,
    aftermath: {
      type: 'mallipeRoom',
      sheet: 'mallipe',
      cell: 15
    },
    steps: [
      { t0: 0, t1: 22, act: 'dim', a0: 0, a1: 0.44 },
      {
        t0: 4,
        t1: 22,
        act: 'dropSeq',
        sheet: 'mallipe',
        cells: [0, 1, 2],
        durs: [6, 6, 6],
        size: 205,
        groundDy: -102,
        dropH: 360
      },
      {
        t0: 22,
        t1: 44,
        act: 'worldSeq',
        sheet: 'mallipe',
        cells: [3],
        size: 255,
        groundDy: -40,
        shadow: false,
        hideBiro: false
      },
      { t0: 22, t1: 44, act: 'impactFx', cells: [8, 9, 10, 11], size: 250, dy: -16 },
      { t0: 22, t1: 44, act: 'dim', a0: 0.44, a1: 0.55 },
      {
        t0: 44,
        t1: 208,
        act: 'mallipeRoom',
        sheet: 'mallipe',
        cells: [4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 10, 11, 12, 13, 14, 15],
        durs: [10, 9, 9, 9, 8, 8, 8, 8, 8, 8, 8, 9, 8, 8, 8, 8, 9, 21],
        lightsOutAt: 81
      },
      {
        t0: 108,
        t1: 202,
        act: 'caption',
        text: 'CENSURA NUNCA MAIS!!',
        kicker: '★ EXPLODE • MALLIPE ★',
        palette: 'red',
        yRatio: 0.15,
        compact: true
      }
    ],
    events: [
      { t: 4, ev: 'sfx', id: 'whooshHeavy' },
      { t: 6, ev: 'cam', focus: 'biro', zoom: 1.24 },
      { t: 22, ev: 'hitstop', frames: 5 },
      { t: 22, ev: 'flash' },
      { t: 22, ev: 'shake' },
      { t: 22, ev: 'biroDown' },
      { t: 22, ev: 'sfx', id: 'guardCrush' },
      { t: 23, ev: 'sfx', id: 'hitHeavy' },
      { t: 24, ev: 'sfx', id: 'voiceKo' },
      { t: 44, ev: 'flash' },
      { t: 44, ev: 'sfx', id: 'whooshHeavy' },
      { t: 54, ev: 'sfx', id: 'groundSlam' },
      { t: 81, ev: 'sfx', id: 'lockSnap' },
      { t: 86, ev: 'sfx', id: 'whooshSpecial' }
    ]
  },

  // 8. MILLIPE — Piquenique romântico -> Mary se espreme no meio -> Onda rosa joga Biro longe -> Abraço dos 3 com Biro K.O.!
  MILLIPE: {
    total: 224,
    aftermath: null,
    steps: [
      { t0: 0, t1: 224, act: 'dim', a0: 0.52, a1: 0.25 },
      {
        t0: 0,
        t1: 212,
        act: 'comic2x2',
        sheet: 'millipe',
        cells: [0, 1, 2, 3],
        durs: [44, 46, 52, 70]
      },
      {
        t0: 146,
        t1: 220,
        act: 'caption',
        text: 'CLIMÃO EM CASCAIS!!',
        kicker: '★ EXPLODE • MILLIPE & MARY ★',
        palette: 'red',
        yRatio: 0.12,
        compact: true
      }
    ],
    events: [
      { t: 2, ev: 'sfx', id: 'millipeSparkle' },
      { t: 44, ev: 'flash' },
      { t: 44, ev: 'sfx', id: 'whooshLight' },
      { t: 44, ev: 'sfx', id: 'millipePop' },
      { t: 46, ev: 'sfx', id: 'maryTagYell' },
      { t: 90, ev: 'hitstop', frames: 5 },
      { t: 90, ev: 'flash' },
      { t: 90, ev: 'shake' },
      { t: 90, ev: 'biroDown' },
      { t: 90, ev: 'sfx', id: 'millipeBlast' },
      { t: 90, ev: 'sfx', id: 'hitHeavy' },
      { t: 92, ev: 'sfx', id: 'voiceKo' },
      { t: 142, ev: 'flash' },
      { t: 144, ev: 'sfx', id: 'millipeHappy' }
    ]
  },

  // 8B. MILLIPE — "ABRAÇO BONITÃO!!" (Camisa azul viva estilo Venom laça o Filipe e puxa pro abraço!)
  MILLIPE_ABRACO: {
    total: 236,
    aftermath: null,
    steps: [
      { t0: 0, t1: 236, act: 'dim', a0: 0.44, a1: 0.24 },
      {
        t0: 0,
        t1: 236,
        act: 'stageWide4x4',
        sheet: 'millipeAbraco',
        width: 344,
        footRatio: 0.9306,
        groundDy: 2,
        shadow: true,
        hideHero: true,
        cells: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 14, 15],
        durs:  [14, 14, 14, 14, 16, 16, 16, 12, 10, 12, 12, 14, 14, 12, 12, 12, 10, 12]
      },
      {
        t0: 148,
        t1: 232,
        act: 'caption',
        text: 'ABRAÇO BONITÃO!!',
        kicker: '★ EXPLODE • MILLIPE ★',
        palette: 'yellow',
        yRatio: 0.14,
        compact: true
      }
    ],
    events: [
      { t: 2, ev: 'sfx', id: 'millipeSparkle' },
      { t: 28, ev: 'sfx', id: 'whooshLight' },
      { t: 42, ev: 'flash' },
      { t: 42, ev: 'sfx', id: 'millipePop' },
      { t: 42, ev: 'sfx', id: 'hitMedium' },
      { t: 88, ev: 'sfx', id: 'whooshHeavy' },
      { t: 104, ev: 'hitstop', frames: 5 },
      { t: 104, ev: 'flash' },
      { t: 104, ev: 'shake' },
      { t: 104, ev: 'biroDown' },
      { t: 104, ev: 'sfx', id: 'millipeBlast' },
      { t: 104, ev: 'sfx', id: 'hitHeavy' },
      { t: 106, ev: 'sfx', id: 'voiceKo' },
      { t: 138, ev: 'flash' },
      { t: 140, ev: 'sfx', id: 'millipeHappy' }
    ]
  },

  // 7. NAMASTREZE — Biro pega fogo, vira raio-X cartunesco, torra, desmancha em cinzas e sobram os sapatos!
  NAMASTREZE: {
    total: 204,
    aftermath: {
      type: 'world',
      sheet: 'namastreze',
      cell: 15,
      size: 214,
      groundDy: 2,
      shadow: true,
      hideBiro: true
    },
    steps: [
      { t0: 0, t1: 10, act: 'dim', a0: 0, a1: 0.54 },
      { t0: 10, t1: 34, act: 'dim', a0: 0.54, a1: 0.60 },
      { t0: 34, t1: 76, act: 'dim', a0: 0.60, a1: 0.46 },
      { t0: 76, t1: 102, act: 'dim', a0: 0.46, a1: 0.42 },
      { t0: 102, t1: 204, act: 'dim', a0: 0.42, a1: 0 },
      {
        t0: 0,
        t1: 34,
        act: 'worldSeq',
        sheet: 'namastreze',
        cells: [0, 1, 2, 3],
        durs: [8, 9, 9, 8],
        size: 214,
        groundDy: 2,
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
        size: 216,
        groundDy: 2,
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
        size: 214,
        groundDy: 2,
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
        size: 214,
        groundDy: 2,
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
        yRatio: 0.16,
        compact: true
      }
    ],
    events: [
      { t: 2, ev: 'cam', focus: 'biro', zoom: 1.24 },
      { t: 2, ev: 'sfx', id: 'whooshSpecial' },
      { t: 8, ev: 'flash' },
      { t: 8, ev: 'shake' },
      { t: 8, ev: 'sfx', id: 'fireballHit' },
      { t: 17, ev: 'sfx', id: 'voiceHurtLight' },
      { t: 34, ev: 'hitstop', frames: 5 },
      { t: 34, ev: 'flash' },
      { t: 34, ev: 'shake' },
      { t: 34, ev: 'sfx', id: 'hitHeavy' },
      { t: 35, ev: 'sfx', id: 'teslaZap' },
      { t: 52, ev: 'shake' },
      { t: 52, ev: 'sfx', id: 'teslaZap' },
      { t: 76, ev: 'sfx', id: 'hitHeavy' },
      { t: 102, ev: 'biroDown' },
      { t: 102, ev: 'shake' },
      { t: 102, ev: 'sfx', id: 'groundSlam' },
      { t: 104, ev: 'sfx', id: 'voiceKo' },
      { t: 126, ev: 'heroVictory' },
      { t: 158, ev: 'sfx', id: 'whooshSpecial' },
      { t: 162, ev: 'cam', focus: 'mid', zoom: 1.06 }
    ]
  },

  // 9. SINGULARIDADE (SECRETO) — Fenda Dimensional no oponente -> Backflip 3D Sola Gigante na tela -> Cratera Dimensional (ZERO clone!)
  SINGULARIDADE: {
    total: 186,
    aftermath: {
      type: 'world',
      sheet: 'singularidadeVfx',
      cell: 15,
      size: 268,
      groundDy: 14,
      shadow: false,
      hideBiro: true
    },
    steps: [
      { t0: 0, t1: 14, act: 'dim', a0: 0, a1: 0.62 },
      {
        t0: 4,
        t1: 68,
        act: 'worldSeq',
        sheet: 'singularidadeVfx',
        cells: [8, 9, 10, 11, 10, 11],
        durs: [10, 10, 11, 11, 11, 11],
        size: 272,
        groundDy: 4,
        shadow: false,
        hideBiro: false
      },
      { t0: 68, t1: 126, act: 'dim', a0: 0.62, a1: 0.72 },
      {
        t0: 68,
        t1: 126,
        act: 'screenSeq',
        sheet: 'singularidade5',
        cells: [4, 5, 7, 8, 9, 10, 10, 11],
        durs: [6, 6, 6, 6, 8, 12, 8, 6],
        fill: 'contain',
        hideBiro: true,
        hideHero: true
      },
      { t0: 100, t1: 124, act: 'impactFx', cells: [12, 13, 14, 15], size: 320, dy: 0 },
      {
        t0: 124,
        t1: 186,
        act: 'worldSeq',
        sheet: 'singularidadeVfx',
        cells: [12, 13, 14, 15],
        durs: [12, 14, 16, 20],
        size: 268,
        groundDy: 14,
        shadow: false,
        hideBiro: true
      },
      { t0: 126, t1: 186, act: 'dim', a0: 0.48, a1: 0.08 },
      {
        t0: 112,
        t1: 180,
        act: 'caption',
        text: 'DIMENSÃO QUEBRADA!!',
        kicker: '★ EXPLODE • SINGULARIDADE ★',
        palette: 'blue',
        yRatio: 0.16,
        compact: true
      }
    ],
    events: [
      { t: 4, ev: 'cam', focus: 'mid', zoom: 1.18 },
      { t: 4, ev: 'sfx', id: 'whooshSpecial' },
      { t: 28, ev: 'shake' },
      { t: 28, ev: 'sfx', id: 'teslaZap' },
      { t: 52, ev: 'flash' },
      { t: 52, ev: 'shake' },
      { t: 52, ev: 'sfx', id: 'hitHeavy' },
      { t: 68, ev: 'sfx', id: 'whooshHeavy' },
      { t: 100, ev: 'hitstop', frames: 7 },
      { t: 100, ev: 'flash' },
      { t: 100, ev: 'shake' },
      { t: 100, ev: 'biroDown' },
      { t: 100, ev: 'sfx', id: 'bomb' },
      { t: 101, ev: 'sfx', id: 'guardCrush' },
      { t: 102, ev: 'sfx', id: 'voiceKo' },
      { t: 126, ev: 'heroVictory' },
      { t: 140, ev: 'cam', focus: 'mid', zoom: 1.04 }
    ]
  }
};
