// EXPLODE econômico — DADOS das timelines (frames a 60 fps; máx. 180 = 3 s).
// Para adicionar um EXPLODE novo basta editar este arquivo.
// Cada passo: { t0, t1, act, ...params }. Eventos: { t, ev } ('shake' | 'flash' | 'biroDown').
//
// Atos (implementados em explode-director.js):
//   pov       { sheet, cells:[...] , zoom }  camada 1ª pessoa tela cheia (fundo escuro + linhas de velocidade) — ninguém em cena
//   launch    { sheet, cells:[...] }         substitui o sprite do herói durante o lance (herói oculto)
//   flyPano   { sheet, cells:[...] }         pano voando do herói até o Biro (Biro oculto a partir do fim)
//   wrap      { sheet, cell }                bundle sobre o Biro (Biro oculto)
//   debate    { sheet, cells:[...] }         bundle se debatendo (loop)
//   sky       {}                             POV de dentro do pano: céu com dias/noites rápidos (código)
//   boom      { }                            EXPLOSAO (fx-explosao 1→16) no Biro + flash no pico
//   landFx    { cells:[12..15] }             FX de pouso de letreiro (letreiros-queda 13-16)
//   cage      { cells:[...] }                gaiola sobre o Biro caído
//   prop      { sheet, cell, w }             objeto pousado sobre o Biro caído (final comum)
//   fullimg   { img }                        imagem de cena em tela cheia
//   sheetFS   { sheet, cells:[...] }         sheet em tela cheia (abajur do Mallipe)
//   dim       { a0, a1 }                     escurece a arena (Biro iluminado)

const TOTAL = 180;

const LETREIRO = (row, ) => ({
  total: TOTAL,
  steps: [
    { t0: 0, t1: 14, act: 'dim', a0: 0, a1: 0.7 },
    { t0: 14, t1: 62, act: 'pov', sheet: 'letreiros', cells: [row * 4, row * 4 + 1, row * 4 + 2] },
    { t0: 62, t1: 104, act: 'landFx', cells: [12, 13, 14, 15] },
    { t0: 62, t1: 104, act: 'boom' },
    { t0: 62, t1: 180, act: 'dim', a0: 0.35, a1: 0 },
    { t0: 62, t1: 180, act: 'prop', sheet: 'letreiros', cell: row * 4 + 3, w: 230 }
  ],
  events: [{ t: 62, ev: 'biroDown' }, { t: 62, ev: 'flash' }, { t: 62, ev: 'shake' }]
});

const PANO = (sheet, withSky) => {
  // Gostoso: lance(0-28) → voa(28-52) → embrulha(52-62) → debate(62-110) → boom(110-150) → final com pano amassado.
  // Fátima: lance(0-20) → voa(20-38) → embrulha(38-46) → debate(46-70) → POV céu(70-125) → boom(125-160) → final.
  const k = withSky ? [0, 20, 38, 46, 70, 125, 160] : [0, 28, 52, 62, 110, 110, 150];
  const [a, b, c, d, e, f, g] = k;
  const steps = [
    { t0: 0, t1: 10, act: 'dim', a0: 0, a1: 0.55 },
    { t0: a, t1: b, act: 'launch', sheet, cells: [0, 1, 2, 3] },
    { t0: b, t1: c, act: 'flyPano', sheet, cells: [4, 5, 6] },
    { t0: c, t1: d, act: 'wrap', sheet, cell: 7 },
    { t0: d, t1: e, act: 'debate', sheet, cells: [8, 9, 10, 11] }
  ];
  if (withSky) steps.push({ t0: e, t1: f, act: 'sky' });
  steps.push({ t0: f, t1: g, act: 'boom' });
  steps.push({ t0: g, t1: TOTAL, act: 'prop', sheet, cell: 13, w: 220 });
  steps.push({ t0: g, t1: TOTAL, act: 'dim', a0: 0.4, a1: 0 });
  return {
    total: TOTAL,
    steps,
    events: [{ t: f, ev: 'flash' }, { t: f, ev: 'shake' }, { t: g, ev: 'biroDown' }, { t: b, ev: 'shake' }]
  };
};

export const EXPLODE_TIMELINES = {
  JANERAL: LETREIRO(0),
  NAMASTREZE: LETREIRO(1),
  PYX_KARAMELO: LETREIRO(2),
  GOSTOSO_DA_PAULISTA: PANO('gostoso', false),
  FATIMA: PANO('fatima', true),
  LULY: {
    total: TOTAL,
    steps: [
      { t0: 0, t1: 14, act: 'dim', a0: 0, a1: 0.7 },
      { t0: 14, t1: 66, act: 'pov', sheet: 'luly', cells: [0, 1, 2, 3, 4, 5, 6, 7], zoom: 0 },
      { t0: 66, t1: 104, act: 'boom' },
      { t0: 66, t1: 180, act: 'dim', a0: 0.35, a1: 0 },
      { t0: 104, t1: 180, act: 'cage', cells: [8, 9, 10, 11, 12, 13, 14, 15] }
    ],
    events: [{ t: 66, ev: 'biroDown' }, { t: 66, ev: 'flash' }, { t: 66, ev: 'shake' }, { t: 104, ev: 'shake' }]
  },
  MALLIPE: {
    total: TOTAL,
    steps: [
      { t0: 0, t1: 30, act: 'fullimg', img: 'mallipeBeijo' },
      { t0: 30, t1: 54, act: 'sheetFS', sheet: 'abajur', cells: [0, 1, 2, 3] },
      { t0: 54, t1: 78, act: 'sheetFS', sheet: 'abajur', cells: [4, 5, 6, 7] },
      { t0: 78, t1: 96, act: 'sheetFS', sheet: 'abajur', cells: [8, 9, 10, 11] },
      { t0: 96, t1: 132, act: 'fullimg', img: 'mallipeCostas', rest: true },
      { t0: 132, t1: 168, act: 'boom' },
      { t0: 132, t1: 180, act: 'dim', a0: 0.4, a1: 0 }
    ],
    events: [{ t: 54, ev: 'shake' }, { t: 54, ev: 'flash' }, { t: 132, ev: 'biroDown' }, { t: 132, ev: 'flash' }, { t: 132, ev: 'shake' }]
  }
};
