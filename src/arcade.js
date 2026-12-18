// Bora Pra Rua — Modo Torre (8 Andares, Fase Bônus Muro Fake News, Sub-Boss Nikele, Boss Quântico & Créditos!)

const STORAGE_RUN_KEY = 'bpr_tower_run_v1';
const STORAGE_CROWNS_KEY = 'bpr_tower_crowns_v1';

export const PLAYABLE_IDS = [
  'GOSTOSO_DA_PAULISTA',
  'LULY',
  'JANERAL',
  'NAMASTREZE',
  'PYX_KARAMELO',
  'MALLIPE',
  'FATIMA',
  'MILLIPE'
];

export const POSSESSED_QUOTES = {
  GOSTOSO_DA_PAULISTA: {
    cursed: '“A PAULISTA AGORA É DO FEITIÇO DO BIRO!!”',
    freed: '“UFA!! OBRIGADO POR ME LIBERTAR, BORA FAZER O L!”'
  },
  LULY: {
    cursed: '“MEU CHAPÉU PANAMÁ AGORA É... PATRIOTA?!”',
    freed: '“VALEU COMPANHEIRO! O AMOR VENCEU O FEITIÇO!”'
  },
  JANERAL: {
    cursed: '“ATENÇÃO!! FEITIÇO URGENTE ATIVADO!!”',
    freed: '“CONTINÊNCIA! ME TIROU DESSA ZICA NA HORA!”'
  },
  NAMASTREZE: {
    cursed: '“MEU CHAKRA... VIROU FAKE NEWS!!”',
    freed: '“NAMASTÊ! A PAZ VOLTOU PRO MEU ESPÍRITO!”'
  },
  PYX_KARAMELO: {
    cursed: '“GRRR!! AU AU... IMPRESSO E AUDITÁVEL!!”',
    freed: '“AU AU!! BORA CORRER LIVRE NA RUA!”'
  },
  MALLIPE: {
    cursed: '“SEM DISCO! SÓ ZAP CORRENTE AGORA!!”',
    freed: '“ARRASOU!! A PISTA ANOS 80 VOLTOU A BRILHAR!”'
  },
  FATIMA: {
    cursed: '“EU SOU A BIBI SIM!! HAHAHAHA!!”',
    freed: '“MY NAME IS FATIMA! I AM NOT BIBI! OBRIGADA!”'
  },
  MILLIPE: {
    cursed: '“VAMOS PINTAR TUDO DE... ZAP VERDE?!”',
    freed: '“VALEU!! AGORA BORA PRA AUTOCARAVANA COM A MARY!”'
  },
  NIKELE: {
    cursed: '“O FEITIÇO ME REJUVENESCEU! ENCAREM A BRUXA!!”',
    freed: '“AI MEU DEUS... ONDE EU TÔ?! CADÊ MEU ANDADOR?!”'
  },
  BIRO: {
    cursed: '“100 QUBITS DE PURA ZICA!! VOCÊ NÃO VAI ZERAR!!”',
    freed: '“IMPOSSÍVEL!! EU QUERO RECONTAGEM QUÂNTICA!!”'
  },
  BONUS_WALL: {
    cursed: '“30 SEGUNDOS!! DETONE O MURO DAS FAKE NEWS!!”',
    freed: '“MURO DESTRUÍDO!! A VERDADE PASSOU POR CIMA!”'
  }
};

export function buildTowerFloors(heroId) {
  const hId = String(heroId || 'GOSTOSO_DA_PAULISTA').toUpperCase();
  const others = PLAYABLE_IDS.filter((id) => id !== hId);
  // Embaralha os rivais possuídos mantendo variedade a cada torre
  for (let i = others.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = others[i];
    others[i] = others[j];
    others[j] = tmp;
  }

  return [
    {
      index: 0,
      label: 'FASE 1',
      stageId: 'RUA_BRASILEIRA',
      kind: 'rival',
      opponentId: others[0] || 'LULY',
      aiTier: 1,
      maxHp: 1750,
      roundSeconds: 90,
      badge: '01'
    },
    {
      index: 1,
      label: 'FASE 2',
      stageId: 'PAULISTA',
      kind: 'rival',
      opponentId: others[1] || 'JANERAL',
      aiTier: 2,
      maxHp: 1900,
      roundSeconds: 90,
      badge: '02'
    },
    {
      index: 2,
      label: 'FASE 3',
      stageId: 'PRAIA_NORDESTE',
      kind: 'rival',
      opponentId: others[2] || 'FATIMA',
      aiTier: 3,
      maxHp: 2050,
      roundSeconds: 90,
      badge: '03'
    },
    {
      index: 3,
      label: 'FASE BÔNUS',
      stageId: 'RUA_BRASILEIRA',
      kind: 'bonus',
      opponentId: 'BONUS_WALL',
      aiTier: 0,
      maxHp: 1600,
      roundSeconds: 30,
      badge: '★'
    },
    {
      index: 4,
      label: 'FASE 4',
      stageId: 'CASCAIS',
      kind: 'rival',
      opponentId: others[3] || 'MILLIPE',
      aiTier: 4,
      maxHp: 2200,
      roundSeconds: 90,
      badge: '04'
    },
    {
      index: 5,
      label: 'FASE 5',
      stageId: 'CABANA',
      kind: 'rival',
      opponentId: others[4] || 'NAMASTREZE',
      aiTier: 5,
      maxHp: 2350,
      roundSeconds: 90,
      badge: '05'
    },
    {
      index: 6,
      label: 'SUB-CHEFE',
      stageId: 'BRASILIA',
      kind: 'subboss',
      opponentId: 'NIKELE',
      aiTier: 6,
      maxHp: 2650,
      roundSeconds: 90,
      badge: 'SUB'
    },
    {
      index: 7,
      label: 'CHEFÃO FINAL',
      stageId: 'QUANTICO_NE',
      kind: 'boss',
      opponentId: 'BIRO',
      aiTier: 7,
      maxHp: 3100,
      roundSeconds: 90,
      badge: 'BOSS'
    }
  ];
}

export const CHARACTER_ENDINGS = {
  GOSTOSO_DA_PAULISTA: {
    title: 'A PAULISTA VOLTOU A SER DO POVO!',
    stageId: 'PAULISTA',
    portrait: './assets/fazol-closeup.webp',
    slides: [
      {
        kicker: 'FINAL • ATO I',
        text: 'COM O BIRO DERROTADO E O VÍRUS EXPURGADO, A AVENIDA PAULISTA INTEIRA ENTRA EM FESTA NO DOMINGO DE SOL!'
      },
      {
        kicker: 'FINAL • ATO II',
        text: '“NÃO TEM FEITIÇO QUE SEGURE A RUA UNIDA! HOJE A CERVEJA NO BARZINHO É POR CONTA DA DEMOCRACIA!”'
      },
      {
        kicker: 'EPÍLOGO • GOSTOSO DA PAULISTA',
        text: 'FAZENDO O L NO ALTO DO PONTO DE ÔNIBUS, ELE JÁ AVISA: “SE VOLTAR ZICA, A GENTE BORA PRA RUA DE NOVO!!”'
      }
    ]
  },
  LULY: {
    title: 'O AMOR VENCEU O FEITIÇO!',
    stageId: 'BRASILIA',
    portrait: './assets/luly-closeup.webp',
    slides: [
      {
        kicker: 'FINAL • ATO I',
        text: 'DE CHAPÉU PANAMÁ E TERNO ALINHADO, LULY SOBE A RAMPA DE BRASÍLIA SOB OS APLAUSOS DA MULTIDÃO.'
      },
      {
        kicker: 'FINAL • ATO II',
        text: '“COMPANHEIRAS E COMPANHEIROS: A URNA CANTOU PILILIM, O VÍRUS ACABOU E O CHURRASQUINHO ESTÁ LIBERADO!”'
      },
      {
        kicker: 'EPÍLOGO • LULY',
        text: 'ATÉ A SENHORINHA DO ANDADOR RECEBEU MEDALHA DE HONRA — E O BIRO CONTINUA ATRÁS DAS GRADES PEDINDO RECONTAGEM.'
      }
    ]
  },
  JANERAL: {
    title: 'PLANTÃO URGENTE: VITÓRIA TOTAL!',
    stageId: 'BRASILIA',
    portrait: './assets/janeral-closeup.webp',
    slides: [
      {
        kicker: 'FINAL • ATO I',
        text: 'EM EDIÇÃO EXTRAORDINÁRIA AO VIVO, JANERAL AJUSTA A FARDA DE GENERAL E ENCARA AS CÂMERAS DO PAÍS INTEIRO.'
      },
      {
        kicker: 'FINAL • ATO II',
        text: '“ATENÇÃO, BRASIL!! MURO DAS FAKE NEWS DEMOLIDO, FEITIÇO QUÂNTICO EXPLODIDO — CONTINÊNCIA PRO POVO!”'
      },
      {
        kicker: 'EPÍLOGO • JANERAL',
        text: 'A SELFIE DA VITÓRIA BATEU RECORDE NACIONAL DE COMPARTILHAMENTOS ANTES MESMO DO PLANTÃO TERMINAR!'
      }
    ]
  },
  NAMASTREZE: {
    title: 'EQUILÍBRIO E PAZ EM TODO O TERRITÓRIO',
    stageId: 'PRAIA_NORDESTE',
    portrait: './assets/namastreze-closeup.webp',
    slides: [
      {
        kicker: 'FINAL • ATO I',
        text: 'FLUTUANDO SERENO SOBRE AS ONDAS DO NORDESTE, NAMASTREZE DISSIPA AS ÚLTIMAS CINZAS DO FEITIÇO NO VENTO.'
      },
      {
        kicker: 'FINAL • ATO II',
        text: '“QUANDO O CORAÇÃO ESTÁ EM LÓTUS, NENHUM VÍRUS ENTRA. RESPIRE FUNDO... NAMASTÊ, COMPANHEIRO.”'
      },
      {
        kicker: 'EPÍLOGO • NAMASTREZE',
        text: 'SEU STAND AZUL DESCANSA EM PAZ ENQUANTO O INCENSO MÍSTICO PERFUMA A PRAIA INTEIRA AO PÔR DO SOL.'
      }
    ]
  },
  PYX_KARAMELO: {
    title: 'OS CÃES MAIS AMADOS DO BRASIL!',
    stageId: 'RUA_BRASILEIRA',
    portrait: './assets/pyx-karamelo-closeup.webp',
    slides: [
      {
        kicker: 'FINAL • ATO I',
        text: 'PYX E KARAMELO RETORNAM AO BARZINHO COMO HERÓIS NACIONAIS — RECEBIDOS COM CHUVA DE PETISCOS E BOLINHOS!'
      },
      {
        kicker: 'FINAL • ATO II',
        text: '“AU! AU!! (TRADUÇÃO OFICIAL: QUEM MANDA NA CALÇADA É A DUPLA CANINA — E O PIX TÁ NA CONTA!!)”'
      },
      {
        kicker: 'EPÍLOGO • PYX & KARAMELO',
        text: 'O MEGAZORD CANINO FOI ESTACIONADO NA PRAÇA E OS DOIS TIRAM A SONECA MAIS MERECIDA DA HISTÓRIA.'
      }
    ]
  },
  MALLIPE: {
    title: 'A PISTA ANOS 80 BRILHA SEM PARAR!',
    stageId: 'PAULISTA',
    portrait: './assets/mallipe-closeup.webp',
    slides: [
      {
        kicker: 'FINAL • ATO I',
        text: 'GLOBOS ESPELHADOS DESCEM DO CÉU E A PAULISTA INTEIRA VIRA UMA PISTA DE PATINAÇÃO NEON EM FESTA!'
      },
      {
        kicker: 'FINAL • ATO II',
        text: '“ARRASA!! SEM ÓDIO, SEM FEITIÇO, SÓ AMOR, SYNTHWAVE E MUITO BRILHO NA PISTA ATÉ AMANHECER!”'
      },
      {
        kicker: 'EPÍLOGO • MALLIPE',
        text: 'COM UM BEIJO NEON SOB OS HOLOFOTES, A DUPLA ENCERRAM A NOITE NO TOPO DO PÓDIO DE GALA!'
      }
    ]
  },
  FATIMA: {
    title: 'LIVRE, FORTE E INABALÁVEL!',
    stageId: 'PRAIA_NORDESTE',
    portrait: './assets/fatima-closeup.webp',
    slides: [
      {
        kicker: 'FINAL • ATO I',
        text: 'SEM AMARRAS E COM O VENTO NO ROSTO, FÁTIMA CAMINHA SERENA COM UM SORRISO VITORIOSO E INCONFUNDÍVEL.'
      },
      {
        kicker: 'FINAL • ATO II',
        text: '“MY NAME IS FATIMA. I AM NOT BIBI — E NENHUM AUTORITÁRIO VAI CALAR A NOSSA VOZ EM LUGAR NENHUM!”'
      },
      {
        kicker: 'EPÍLOGO • FATIMA',
        text: 'A MARCHA DA LIBERDADE ECOA PELO MUNDO INTEIRO ENQUANTO ELA SEGUE PARA SUA PRÓXIMA JORNADA.'
      }
    ]
  },
  MILLIPE: {
    title: 'AUTOCARAVANA RUMO AO HORIZONTE!',
    stageId: 'CASCAIS',
    portrait: './assets/milipe-closeup.webp',
    slides: [
      {
        kicker: 'FINAL • ATO I',
        text: 'DE CASCAIS À CABANA NA FLORESTA, FILIPE TOCA VIOLÃO, MIGUEL PINTA A PAISAGEM E MARY ABRE O CHAMPANHE!'
      },
      {
        kicker: 'FINAL • ATO II',
        text: '“LEVO-TE COMIGO PRA ONDE EU FOR!! COM O FEITIÇO DERROTADO, A ESTRADA E O PIQUENIQUE SÃO NOSSOS!”'
      },
      {
        kicker: 'EPÍLOGO • MILLIPE & MARY',
        text: 'A AUTOCARAVANA PARTE AO SOM DE ACORDES FELIZES — E COM A BANDEIRA DE PORTUGAL TREMULANDO NA BRISA.'
      }
    ]
  }
};

export function createArcadeState() {
  return {
    active: false, // true = Modo Torre (Fases); false = Luta Livre / Treino
    mode: 'conquest', // 'conquest' (Melhor de 3 rounds + Final exclusivo) | 'quick' (1 round, sem final)
    heroId: 'GOSTOSO_DA_PAULISTA',
    floors: [],
    floorIndex: 0,
    p1Rounds: 0,
    p2Rounds: 0,
    roundNumber: 1,
    roundsToWin: 2,
    totalScore: 0,
    maxCombo: 0,
    startedAt: 0,
    elapsedSec: 0,
    towerOverlayOpen: false,
    endingActive: false,
    endingSlide: 0,
    endingTimer: 0,
    quickCompleteActive: false,
    quickCompleteTimer: 0,
    creditsActive: false,
    creditsScrollY: 0,
    cleared: false
  };
}

export function saveTowerProgress(arcade, totalSaves = 0) {
  try {
    if (!arcade.active || arcade.cleared) {
      localStorage.removeItem(STORAGE_RUN_KEY);
      return;
    }
    const payload = {
      heroId: arcade.heroId,
      mode: arcade.mode || 'conquest',
      floorIndex: arcade.floorIndex,
      floors: arcade.floors.map((f) => f.opponentId),
      totalScore: arcade.totalScore,
      maxCombo: arcade.maxCombo,
      totalSaves,
      elapsedSec: arcade.elapsedSec
    };
    localStorage.setItem(STORAGE_RUN_KEY, JSON.stringify(payload));
  } catch (_) {}
}

export function loadTowerProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_RUN_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw);
    if (!data || !data.heroId || typeof data.floorIndex !== 'number') return null;
    return data;
  } catch (_) {
    return null;
  }
}

export function clearTowerProgress() {
  try { localStorage.removeItem(STORAGE_RUN_KEY); } catch (_) {}
}

export function recordTowerCrown(heroId) {
  try {
    const raw = localStorage.getItem(STORAGE_CROWNS_KEY);
    const map = raw ? JSON.parse(raw) : {};
    map[String(heroId || '').toUpperCase()] = true;
    localStorage.setItem(STORAGE_CROWNS_KEY, JSON.stringify(map));
    return map;
  } catch (_) {
    return {};
  }
}

export function loadTowerCrowns() {
  try {
    const raw = localStorage.getItem(STORAGE_CROWNS_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (_) {
    return {};
  }
}
