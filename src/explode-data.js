// EXPLODE cinematográfico — DADOS das 7 timelines (60 fps).
// Cada timeline tem direção própria de câmera, hitstop, SFX sincronizado, Z-order e letreiro legível.

function makeLetreiro({ row, bg, impactCells, captionText, captionKicker, captionBg, isPix = false }) {
  const total = isPix ? 176 : 168;
  const steps = [
    { t0: 0, t1: 8, act: 'dim', a0: 0, a1: 0.72 },
    { t0: 8, t1: 32, act: 'pov', sheet: 'letreiros', cells: [row * 4, row * 4 + 1, row * 4 + 2], durs: [10, 8, 6], bg },
    { t0: 32, t1: 39, act: 'drop', sheet: 'letreiros', cell: row * 4 + 1, size: 240 },
    { t0: 39, t1: total, act: 'crack', size: 255 },
    { t0: 39, t1: total, act: 'prop', sheet: 'letreiros', cell: row * 4 + 3, size: 245, squash: true },
    { t0: 39, t1: 72, act: 'landFx', cells: [13, 14, 15], durs: [9, 11, 13], size: 300 },
    { t0: 39, t1: total, act: 'dim', a0: 0.36, a1: 0 },
    { t0: 52, t1: total - 6, act: 'caption', text: captionText, kicker: captionKicker, bg: captionBg, yRatio: 0.82 }
  ];
  if (isPix) {
    steps.push({ t0: 39, t1: 86, act: 'fireBlast', cells: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 12, 14, 15], size: 295 });
  } else {
    steps.push({ t0: 39, t1: 63, act: 'impactFx', cells: impactCells, size: 270, dy: 20 });
  }
  const events = [
    { t: 8, ev: 'sfx', id: 'whooshSpecial' },
    { t: 32, ev: 'cam', focus: 'biro', zoom: 1.24 },
    { t: 39, ev: 'hitstop', frames: isPix ? 6 : 5 },
    { t: 39, ev: 'biroDown' },
    { t: 39, ev: 'flash' },
    { t: 39, ev: 'shake' },
    { t: 39, ev: 'sfx', id: isPix ? 'bomb' : 'groundSlam' },
    { t: 40, ev: 'sfx', id: isPix ? 'fireballHit' : (row === 0 ? 'janeralBoom' : 'hitHeavy') },
    { t: 41, ev: 'sfx', id: 'voiceKo' },
    { t: 112, ev: 'cam', focus: 'mid', zoom: 1.05 }
  ];
  return { total, steps, events };
}

function makePano({ sheet, withSky, captionText, captionKicker, captionBg }) {
  const total = withSky ? 205 : 180;
  const steps = withSky
    ? [
        { t0: 0, t1: 10, act: 'dim', a0: 0, a1: 0.55 },
        { t0: 0, t1: 20, act: 'launch', sheet, cells: [0, 1, 2, 3], durs: [5, 5, 5, 5], size: 208 },
        { t0: 20, t1: 32, act: 'flyPano', sheet, cells: [4, 5, 6] },
        { t0: 32, t1: 40, act: 'wrap', sheet, cell: 7, size: 212 },
        { t0: 40, t1: 64, act: 'debate', sheet, cells: [8, 9, 10, 11], durs: [6, 6, 6, 6], size: 212 },
        { t0: 40, t1: 60, act: 'impactFx', cells: [0, 1, 2, 3], size: 220, dy: 0 },
        { t0: 64, t1: 128, act: 'sky' },
        { t0: 68, t1: 124, act: 'caption', text: 'DIAS E NOITES...', kicker: 'DENTRO DA BURCA', bg: '#174a78', yRatio: 0.84 },
        { t0: 128, t1: 140, act: 'collapse', sheet, size: 212 },
        { t0: 128, t1: 152, act: 'impactFx', cells: [15], size: 260, dy: 24 },
        { t0: 140, t1: total, act: 'twitch', sheet, cells: [13, 13, 14, 15, 14, 13], size: 216 },
        { t0: 128, t1: total, act: 'dim', a0: 0.45, a1: 0 },
        { t0: 142, t1: total - 6, act: 'caption', text: captionText, kicker: captionKicker, bg: captionBg, yRatio: 0.82 }
      ]
    : [
        { t0: 0, t1: 10, act: 'dim', a0: 0, a1: 0.55 },
        { t0: 0, t1: 22, act: 'launch', sheet, cells: [0, 1, 2, 3], durs: [6, 5, 5, 6], size: 208 },
        { t0: 22, t1: 36, act: 'flyPano', sheet, cells: [4, 5, 6] },
        { t0: 36, t1: 44, act: 'wrap', sheet, cell: 7, size: 212 },
        { t0: 44, t1: 80, act: 'debate', sheet, cells: [8, 9, 10, 11, 8, 9, 10, 11], size: 212 },
        { t0: 36, t1: 58, act: 'impactFx', cells: [0, 1, 2, 3], size: 220, dy: 0 },
        { t0: 80, t1: 92, act: 'collapse', sheet, size: 212 },
        { t0: 80, t1: 106, act: 'impactFx', cells: [15], size: 260, dy: 24 },
        { t0: 92, t1: total, act: 'twitch', sheet, cells: [13, 13, 14, 15, 14, 13], size: 216 },
        { t0: 80, t1: total, act: 'dim', a0: 0.40, a1: 0 },
        { t0: 96, t1: total - 6, act: 'caption', text: captionText, kicker: captionKicker, bg: captionBg, yRatio: 0.82 }
      ];

  const events = withSky
    ? [
        { t: 4, ev: 'sfx', id: 'whooshSpecial' },
        { t: 18, ev: 'heroReveal' },
        { t: 22, ev: 'cam', focus: 'biro', zoom: 1.18 },
        { t: 32, ev: 'sfx', id: 'hitHeavy' },
        { t: 32, ev: 'shake' },
        { t: 46, ev: 'sfx', id: 'voiceHurtLight' },
        { t: 128, ev: 'cam', focus: 'biro', zoom: 1.22 },
        { t: 128, ev: 'hitstop', frames: 4 },
        { t: 128, ev: 'biroDown' },
        { t: 128, ev: 'shake' },
        { t: 128, ev: 'sfx', id: 'groundSlam' },
        { t: 130, ev: 'sfx', id: 'voiceKo' }
      ]
    : [
        { t: 4, ev: 'sfx', id: 'whooshSpecial' },
        { t: 24, ev: 'cam', focus: 'biro', zoom: 1.20 },
        { t: 36, ev: 'sfx', id: 'hitHeavy' },
        { t: 36, ev: 'shake' },
        { t: 50, ev: 'sfx', id: 'voiceHurtLight' },
        { t: 66, ev: 'sfx', id: 'voiceHurtLight' },
        { t: 80, ev: 'hitstop', frames: 4 },
        { t: 80, ev: 'biroDown' },
        { t: 80, ev: 'shake' },
        { t: 80, ev: 'sfx', id: 'groundSlam' },
        { t: 82, ev: 'sfx', id: 'voiceKo' }
      ];

  return { total, steps, events };
}

export const EXPLODE_TIMELINES = {
  JANERAL: makeLetreiro({
    row: 0,
    bg: 'rgba(130, 18, 28, 0.84)',
    impactCells: [4, 5, 6, 7],
    captionText: 'FAKE NEWS!!',
    captionKicker: '★ EXPLODE • JANERAL ★',
    captionBg: '#d62234'
  }),
  NAMASTREZE: makeLetreiro({
    row: 1,
    bg: 'rgba(26, 22, 68, 0.86)',
    impactCells: [0, 1, 2, 3],
    captionText: 'LULYSTÊ!!',
    captionKicker: '★ EXPLODE • NAMASTREZE ★',
    captionBg: '#2259b8'
  }),
  PYX_KARAMELO: makeLetreiro({
    row: 2,
    bg: 'rgba(16, 62, 34, 0.84)',
    impactCells: [0, 1, 2, 3],
    captionText: 'PIX NA CONTA!!',
    captionKicker: '★ EXPLODE • PYX & KARAMELO ★',
    captionBg: '#169648',
    isPix: true
  }),
  GOSTOSO_DA_PAULISTA: makePano({
    sheet: 'gostoso',
    withSky: false,
    captionText: 'FAZ O L!!',
    captionKicker: '★ EXPLODE • GOSTOSO DA PAULISTA ★',
    captionBg: '#d62234'
  }),
  FATIMA: makePano({
    sheet: 'fatima',
    withSky: true,
    captionText: 'NÃO NOS CALARÃO!!',
    captionKicker: '★ EXPLODE • FÁTIMA ★',
    captionBg: '#2259b8'
  }),
  LULY: {
    total: 180,
    steps: [
      { t0: 0, t1: 8, act: 'dim', a0: 0, a1: 0.72 },
      { t0: 8, t1: 44, act: 'pov', sheet: 'luly', cells: [0, 1, 2, 3, 4, 5, 6, 7], durs: [5, 4, 4, 4, 5, 5, 5, 4], zoom: 0, bg: 'rgba(18, 32, 54, 0.88)' },
      { t0: 44, t1: 180, act: 'cage', cells: [8, 9, 10, 11, 12, 13, 14, 13, 14, 15], durs: [4, 4, 8, 6, 12, 6, 6, 6, 6, 78], size: 248 },
      { t0: 52, t1: 70, act: 'impactFx', cells: [15], size: 280, dy: 24 },
      { t0: 44, t1: 180, act: 'dim', a0: 0.38, a1: 0 },
      { t0: 76, t1: 174, act: 'caption', text: 'NO XADREZ!!', kicker: '★ EXPLODE • LULY ★', bg: '#2259b8', yRatio: 0.82 }
    ],
    events: [
      { t: 8, ev: 'sfx', id: 'whooshSpecial' },
      { t: 44, ev: 'cam', focus: 'biro', zoom: 1.22 },
      { t: 52, ev: 'hitstop', frames: 5 },
      { t: 52, ev: 'flash' },
      { t: 52, ev: 'shake' },
      { t: 52, ev: 'sfx', id: 'guardCrush' },
      { t: 53, ev: 'sfx', id: 'groundSlam' },
      { t: 66, ev: 'sfx', id: 'hitHeavy' },
      { t: 78, ev: 'sfx', id: 'voiceHurtLight' },
      { t: 102, ev: 'sfx', id: 'uiConfirm' }
    ]
  },
  MALLIPE: {
    total: 225,
    steps: [
      { t0: 0, t1: 26, act: 'fullimg', img: 'mallipeBeijo', zoom: true },
      { t0: 26, t1: 48, act: 'pov', sheet: 'abajur', cells: [0, 1, 2, 3], durs: [7, 6, 5, 4], bg: 'rgba(52, 12, 54, 0.86)' },
      { t0: 48, t1: 72, act: 'abajurSmash', cells: [4, 5, 6, 7], durs: [6, 6, 6, 6], size: 230, dy: -22 },
      { t0: 48, t1: 74, act: 'impactFx', cells: [8, 9, 10, 11], size: 260, dy: -16 },
      { t0: 72, t1: 100, act: 'abajurSmash', cells: [8, 9, 10, 11], durs: [7, 7, 7, 7], size: 195, dy: 12 },
      { t0: 100, t1: 136, act: 'prop', sheet: 'abajur', cell: 12, size: 125, dx: -56, dy: 14 },
      { t0: 100, t1: 136, act: 'prop', sheet: 'abajur', cell: 13, size: 120, dx: 58, dy: 14, sparkle: true },
      { t0: 100, t1: 136, act: 'prop', sheet: 'abajur', cell: 14, size: 110, dx: 8, dy: 18 },
      { t0: 48, t1: 136, act: 'dim', a0: 0.40, a1: 0.1 },
      { t0: 136, t1: 225, act: 'fullimg', img: 'mallipeCostas', sparkles: true },
      { t0: 142, t1: 218, act: 'caption', text: 'CENSURA NUNCA MAIS!!', kicker: '★ EXPLODE • MALLIPE ★', bg: '#b8265c', yRatio: 0.82 }
    ],
    events: [
      { t: 26, ev: 'sfx', id: 'whooshHeavy' },
      { t: 48, ev: 'cam', focus: 'biro', zoom: 1.24 },
      { t: 48, ev: 'hitstop', frames: 5 },
      { t: 48, ev: 'biroDown' },
      { t: 48, ev: 'flash' },
      { t: 48, ev: 'shake' },
      { t: 48, ev: 'sfx', id: 'guardCrush' },
      { t: 49, ev: 'sfx', id: 'hitHeavy' },
      { t: 50, ev: 'sfx', id: 'voiceKo' },
      { t: 136, ev: 'flash' },
      { t: 136, ev: 'sfx', id: 'uiConfirm' }
    ]
  }
};
