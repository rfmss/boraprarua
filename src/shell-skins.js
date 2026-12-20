// Bora Pra Rua — Sistema Modular de Capinhas Grafite em Metal de Metrô + 27 Capitais do Brasil (2026/2027+)
// - Troca automática por data (MM-DD, funciona em 2026, 2027 e todos os anos seguintes!)
// - Prioridade: Aniversário de Capital (1 dia exato) > Faixa Sazonal (Natal, Ano Novo, Iemanjá, Copa Fem, Aparecida, Halloween) > Clássico
// - Qualquer jogador pode desativar/reativar com 1 toque no Menu de Pausa ("CAPINHA: AUTO / OFF")
// - Botão secreto CAPA (bolinha verde BATT junto com ● REC e PRINT) permite explorar/pré-visualizar todas as 33 capinhas!

const STORAGE_KEY = 'bpr_shell_skin_v2';
const LEGACY_STORAGE_KEY = 'bpr_shell_skin_v1';

const SKIN_ASSET_VER = '0.58.1';

function buildStickerPaths(id) {
  return {
    topBanner: `./assets/skins/${id}/top-banner.webp?v=${SKIN_ASSET_VER}`,
    botLeft: `./assets/skins/${id}/bot-left.webp?v=${SKIN_ASSET_VER}`,
    botRight: `./assets/skins/${id}/bot-right.webp?v=${SKIN_ASSET_VER}`,
    shoulderLeft: `./assets/skins/${id}/shoulder-left.webp?v=${SKIN_ASSET_VER}`,
    shoulderRight: `./assets/skins/${id}/shoulder-right.webp?v=${SKIN_ASSET_VER}`,
    corner: `./assets/skins/${id}/corner.webp?v=${SKIN_ASSET_VER}`
  };
}

function clampByte(n) {
  return Math.max(8, Math.min(244, Math.round(n)));
}

function shiftHex(hex, delta) {
  const clean = String(hex || '#1a4233').replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  const nr = clampByte(delta >= 0 ? r + (255 - r) * delta : r * (1 + delta));
  const ng = clampByte(delta >= 0 ? g + (255 - g) * delta : g * (1 + delta));
  const nb = clampByte(delta >= 0 ? b + (255 - b) * delta : b * (1 + delta));
  return `#${nr.toString(16).padStart(2, '0')}${ng.toString(16).padStart(2, '0')}${nb.toString(16).padStart(2, '0')}`;
}

const METAL_VAR_KEYS = [
  '--gb-shell',
  '--gb-shell-hi',
  '--gb-shell-lo',
  '--gb-recess',
  '--gb-recess-dark',
  '--gb-recess-lip'
];

function applyMetalPalette(appShell, shellHex) {
  if (!appShell) return;
  if (!shellHex) {
    for (let i = 0; i < METAL_VAR_KEYS.length; i++) {
      appShell.style.removeProperty(METAL_VAR_KEYS[i]);
    }
    return;
  }
  appShell.style.setProperty('--gb-shell', shellHex);
  appShell.style.setProperty('--gb-shell-hi', shiftHex(shellHex, 0.14));
  appShell.style.setProperty('--gb-shell-lo', shiftHex(shellHex, -0.34));
  appShell.style.setProperty('--gb-recess', shiftHex(shellHex, -0.18));
  appShell.style.setProperty('--gb-recess-dark', shiftHex(shellHex, -0.44));
  appShell.style.setProperty('--gb-recess-lip', shiftHex(shellHex, 0.16));
}

function makeSkin(id, label, dateRange, shellHex, eduFact) {
  return {
    id,
    label,
    ready: true,
    dateRange,
    shellHex,
    eduFact,
    stickers: buildStickerPaths(id)
  };
}

export const SHELL_SKINS = [
  { id: 'classic', label: 'CLÁSSICO', ready: true, dateRange: null, shellHex: null, eduFact: '', stickers: null },

  // === EVENTOS SAZONAIS ===
  makeSkin('natal',     'NATAL',     ['12-10', '12-30'], '#1a4233', '25 DEZ • Boas Festas e Feliz Natal!'),
  makeSkin('ano_novo',  'ANO NOVO',  ['12-31', '01-06'], '#142347', '31 DEZ • Virada de Ano — Feliz Ano Novo!'),
  makeSkin('iemanja',   'IEMANJÁ',   ['02-01', '02-03'], '#0e4266', '02 FEV • Dia de Iemanjá — Rainha do Mar'),
  makeSkin('copa_fem',  'COPA FEM.', ['06-24', '07-25'], '#164b2c', 'Futebol Feminino no Brasil — Craques em Campo!'),
  makeSkin('aparecida', 'APARECIDA', ['10-10', '10-13'], '#152a61', '12 OUT • Dia de Nossa Senhora Aparecida'),
  makeSkin('halloween', 'HALLOWEEN', ['10-25', '11-02'], '#26163b', '31 OUT • Halloween — Doces ou Golpes!'),

  // === ANIVERSÁRIOS OFICIAIS DAS 26 CAPITAIS DO BRASIL + DISTRITO FEDERAL (PROGRAMADO 2026/2027+) ===
  makeSkin('cap_belem',          'BELÉM (PA)',        ['01-12', '01-12'], '#164535', '12/01 • Belém (PA) — Mercado Ver-o-Peso e cultura amazônica'),
  makeSkin('cap_sao_paulo',      'SÃO PAULO (SP)',    ['01-25', '01-25'], '#262b38', '25/01 • São Paulo (SP) — MASP de Lina Bo Bardi na Av. Paulista'),
  makeSkin('cap_macapa',         'MACAPÁ (AP)',       ['02-04', '02-04'], '#134259', '04/02 • Macapá (AP) — Marco Zero da Linha do Equador'),
  makeSkin('cap_rio',            'RIO (RJ)',          ['03-01', '03-01'], '#124469', '01/03 • Rio de Janeiro (RJ) — Pão de Açúcar, Baía de Guanabara e samba'),
  makeSkin('cap_recife',         'RECIFE (PE)',       ['03-12', '03-12'], '#143f6e', '12/03 • Recife (PE) — Frevo Patrimônio da Humanidade e pontes do Capibaribe'),
  makeSkin('cap_aracaju',        'ARACAJU (SE)',      ['03-17', '03-17'], '#154e59', '17/03 • Aracaju (SE) — Primeira capital planejada do Brasil e Orla de Atalaia'),
  makeSkin('cap_florianopolis',  'FLORIPA (SC)',      ['03-23', '03-23'], '#134961', '23/03 • Florianópolis (SC) — Ponte Hercílio Luz e renda de bilro'),
  makeSkin('cap_porto_alegre',   'PORTO ALEGRE (RS)', ['03-26', '03-26'], '#24344d', '26/03 • Porto Alegre (RS) — Usina do Gasômetro e pôr do sol no Guaíba'),
  makeSkin('cap_curitiba',       'CURITIBA (PR)',     ['03-29', '03-29'], '#1e4236', '29/03 • Curitiba (PR) — Estufa do Jardim Botânico e araucárias'),
  makeSkin('cap_salvador',       'SALVADOR (BA)',     ['03-29', '03-29'], '#173c73', '29/03 • Salvador (BA) — Primeira capital do Brasil, Pelourinho e Elevador Lacerda'),
  makeSkin('cap_cuiaba',         'CUIABÁ (MT)',       ['04-08', '04-08'], '#5e2d15', '08/04 • Cuiabá (MT) — Centro Geodésico da América do Sul e viola de cocho'),
  makeSkin('cap_fortaleza',      'FORTALEZA (CE)',    ['04-13', '04-13'], '#134c69', '13/04 • Fortaleza (CE) — Terra da Luz, jangadas e Theatro José de Alencar'),
  makeSkin('cap_brasilia',       'BRASÍLIA (DF)',     ['04-21', '04-21'], '#163469', '21/04 • Brasília (DF) — Plano Piloto de Lúcio Costa e obras de Niemeyer'),
  makeSkin('cap_palmas',         'PALMAS (TO)',       ['05-20', '05-20'], '#5c3910', '20/05 • Palmas (TO) — Capital mais jovem do Brasil, cerrado e capim-dourado'),
  makeSkin('cap_boa_vista',      'BOA VISTA (RR)',    ['07-09', '07-09'], '#16495e', '09/07 • Boa Vista (RR) — Traçado radial em leque e horizonte do lavrado'),
  makeSkin('cap_joao_pessoa',    'JOÃO PESSOA (PB)',  ['08-05', '08-05'], '#134766', '05/08 • João Pessoa (PB) — Ponta do Seixas, onde o sol nasce primeiro nas Américas'),
  makeSkin('cap_teresina',       'TERESINA (PI)',     ['08-16', '08-16'], '#5e3214', '16/08 • Teresina (PI) — Encontro dos rios Poti e Parnaíba e cajuína'),
  makeSkin('cap_campo_grande',   'CAMPO GRANDE (MS)', ['08-26', '08-26'], '#1b4531', '26/08 • Campo Grande (MS) — Cidade Morena, araras-azuis e tereré'),
  makeSkin('cap_sao_luis',       'SÃO LUÍS (MA)',     ['09-08', '09-08'], '#193c66', '08/09 • São Luís (MA) — Azulejaria histórica, reggae e Bumba Meu Boi'),
  makeSkin('cap_vitoria',        'VITÓRIA (ES)',      ['09-08', '09-08'], '#134169', '08/09 • Vitória (ES) — Ilha capital, Terceira Ponte e panelas de barro das paneleiras'),
  makeSkin('cap_porto_velho',    'PORTO VELHO (RO)',  ['10-02', '10-02'], '#42301d', '02/10 • Porto Velho (RO) — Estrada de Ferro Madeira-Mamoré e Três Caixas d\'Água'),
  makeSkin('cap_goiania',        'GOIÂNIA (GO)',      ['10-24', '10-24'], '#1c4533', '24/10 • Goiânia (GO) — Maior acervo Art Déco do Brasil e culinária do pequi'),
  makeSkin('cap_manaus',         'MANAUS (AM)',       ['10-24', '10-24'], '#134230', '24/10 • Manaus (AM) — Teatro Amazonas e Encontro das Águas'),
  makeSkin('cap_maceio',         'MACEIÓ (AL)',       ['12-05', '12-05'], '#0e5063', '05/12 • Maceió (AL) — Piscinas naturais de Pajuçara e bordado filé'),
  makeSkin('cap_belo_horizonte', 'BH (MG)',           ['12-12', '12-12'], '#253857', '12/12 • Belo Horizonte (MG) — Igrejinha da Pampulha (Niemeyer & azulejos de Portinari)'),
  makeSkin('cap_natal_rn',       'NATAL (RN)',        ['12-25', '12-25'], '#134a69', '25/12 • Natal (RN) — Forte dos Reis Magos e maior cajueiro do mundo'),
  makeSkin('cap_rio_branco',     'RIO BRANCO (AC)',   ['12-28', '12-28'], '#17422d', '28/12 • Rio Branco (AC) — Passarela Joaquim Macedo e história seringueira')
];

function mdToNumber(mmdd) {
  const [m, d] = String(mmdd).split('-').map(Number);
  return m * 100 + d;
}

function isDateInRange(mmddNow, startStr, endStr) {
  const cur = mdToNumber(mmddNow);
  const start = mdToNumber(startStr);
  const end = mdToNumber(endStr);
  if (start <= end) return cur >= start && cur <= end;
  // Virada de ano (ex.: 12-31 até 01-06)
  return cur >= start || cur <= end;
}

export function resolveCalendarSkin(now = new Date()) {
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const today = `${m}-${d}`;
  // Prioridade 1: Datas exatas de 1 dia (Aniversário oficial de Capital / DF) sobrepõem faixas longas!
  const exactHits = SHELL_SKINS.filter(
    (sk) => sk.ready && sk.dateRange && sk.dateRange[0] === sk.dateRange[1] && sk.dateRange[0] === today
  );
  if (exactHits.length > 0) {
    return exactHits[now.getHours() % exactHits.length].id;
  }
  // Prioridade 2: Janelas sazonais (Natal, Ano Novo, Iemanjá, Copa Feminina, Aparecida, Halloween)
  for (let i = 0; i < SHELL_SKINS.length; i++) {
    const sk = SHELL_SKINS[i];
    if (!sk.ready || !sk.dateRange) continue;
    if (isDateInRange(today, sk.dateRange[0], sk.dateRange[1])) {
      return sk.id;
    }
  }
  return 'classic';
}

export function getReadySkins() {
  return SHELL_SKINS.filter((s) => s.ready);
}

function parsePreviewQuery() {
  try {
    const params = new URLSearchParams(window.location.search || '');
    const skinParam = params.get('skin');
    const dateParam = params.get('date'); // formato YYYY-MM-DD ou MM-DD
    return { skinParam, dateParam };
  } catch (_) {
    return { skinParam: null, dateParam: null };
  }
}

function resolveDateForInit(dateParam) {
  if (!dateParam) return new Date();
  const clean = String(dateParam).trim();
  const full = /^(\d{4})-(\d{2})-(\d{2})$/.exec(clean);
  if (full) {
    return new Date(Number(full[1]), Number(full[2]) - 1, Number(full[3]), 12, 0, 0);
  }
  const md = /^(\d{2})-(\d{2})$/.exec(clean);
  if (md) {
    return new Date(2027, Number(md[1]) - 1, Number(md[2]), 12, 0, 0);
  }
  return new Date();
}

export function initShellSkins({
  appShell,
  screenWell,
  btnSecretSkin,
  skinLabel,
  btnPauseSkin,
  pauseSkinLabel,
  onChange
} = {}) {
  const readySkins = getReadySkins();
  const findSkin = (id) => readySkins.find((s) => s.id === id) || readySkins[0];

  let bgLayer = null;
  let screenLayer = null;
  let cornerEls = [];
  let stickerEls = {};

  if (appShell) {
    bgLayer = document.createElement('div');
    bgLayer.className = 'shell-skin-bg';
    bgLayer.setAttribute('aria-hidden', 'true');
    const cornerPos = ['tl', 'tr', 'bl', 'br'];
    for (let i = 0; i < cornerPos.length; i++) {
      const img = document.createElement('img');
      img.className = `skin-corner is-${cornerPos[i]}`;
      img.alt = '';
      img.decoding = 'async';
      bgLayer.appendChild(img);
      cornerEls.push(img);
    }
    const shL = document.createElement('img');
    shL.className = 'skin-sticker skin-sticker-shoulder-l';
    shL.alt = '';
    shL.decoding = 'async';
    bgLayer.appendChild(shL);
    stickerEls.shoulderLeft = shL;

    const shR = document.createElement('img');
    shR.className = 'skin-sticker skin-sticker-shoulder-r';
    shR.alt = '';
    shR.decoding = 'async';
    bgLayer.appendChild(shR);
    stickerEls.shoulderRight = shR;

    appShell.insertBefore(bgLayer, appShell.firstChild);
  }

  if (screenWell) {
    screenLayer = document.createElement('div');
    screenLayer.className = 'shell-skin-screen-decals';
    screenLayer.setAttribute('aria-hidden', 'true');

    const topImg = document.createElement('img');
    topImg.className = 'skin-sticker skin-sticker-top';
    topImg.alt = '';
    topImg.decoding = 'async';
    screenLayer.appendChild(topImg);
    stickerEls.topBanner = topImg;

    const botL = document.createElement('img');
    botL.className = 'skin-sticker skin-sticker-bot-l';
    botL.alt = '';
    botL.decoding = 'async';
    screenLayer.appendChild(botL);
    stickerEls.botLeft = botL;

    const botR = document.createElement('img');
    botR.className = 'skin-sticker skin-sticker-bot-r';
    botR.alt = '';
    botR.decoding = 'async';
    screenLayer.appendChild(botR);
    stickerEls.botRight = botR;

    screenWell.appendChild(screenLayer);
  }

  const { skinParam, dateParam } = parsePreviewQuery();
  const baseDate = resolveDateForInit(dateParam);
  const autoId = resolveCalendarSkin(baseDate);

  // mode: 'auto' (segue calendário 2026/2027+), 'off' (jogador desativou -> clássico), ou id manual via botão secreto
  let mode = 'auto';
  let activeId = 'classic';

  function updateUi(sk) {
    const isClassic = !sk.stickers;
    if (skinLabel) {
      if (mode === 'off') skinLabel.textContent = 'CAPA OFF';
      else if (mode === 'auto' && isClassic) skinLabel.textContent = 'AUTO';
      else skinLabel.textContent = sk.label;
    }
    if (btnSecretSkin) {
      btnSecretSkin.classList.toggle('is-skin-active', !isClassic);
      btnSecretSkin.title = mode === 'off'
        ? 'Ligar capinha comemorativa do dia'
        : (sk.eduFact ? `Capinha ativa: ${sk.eduFact} (clique para desligar)` : 'Ligar/Desligar capinha do dia');
    }
    if (pauseSkinLabel) {
      if (mode === 'off') {
        pauseSkinLabel.textContent = 'DESLIGADA';
      } else if (mode === 'auto') {
        pauseSkinLabel.textContent = isClassic ? 'AUTO (CLÁSSICO)' : `AUTO • ${sk.label}`;
      } else {
        pauseSkinLabel.textContent = sk.label;
      }
    }
    if (btnPauseSkin) {
      btnPauseSkin.setAttribute('aria-pressed', mode !== 'off' ? 'true' : 'false');
      btnPauseSkin.title = mode === 'off'
        ? 'Ativar capinha comemorativa automática do dia'
        : 'Desativar capinha e voltar à carcaça clássica';
    }
  }

  function applyMode(nextMode, save = true, notify = false) {
    let targetId = 'classic';
    if (nextMode === 'auto') {
      mode = 'auto';
      targetId = resolveCalendarSkin(dateParam ? baseDate : new Date());
    } else if (nextMode === 'off' || nextMode === 'classic') {
      mode = 'off';
      targetId = 'classic';
    } else if (readySkins.some((s) => s.id === nextMode)) {
      mode = nextMode;
      targetId = nextMode;
    } else {
      mode = 'auto';
      targetId = resolveCalendarSkin(dateParam ? baseDate : new Date());
    }

    const sk = findSkin(targetId);
    activeId = sk.id;
    const isClassic = !sk.stickers;

    if (appShell) {
      if (isClassic) {
        delete appShell.dataset.shellSkin;
        applyMetalPalette(appShell, null);
      } else {
        appShell.dataset.shellSkin = sk.id;
        applyMetalPalette(appShell, sk.shellHex);
      }
    }
    if (bgLayer) bgLayer.hidden = isClassic;
    if (screenLayer) screenLayer.hidden = isClassic;

    if (!isClassic && sk.stickers) {
      const st = sk.stickers;
      for (let i = 0; i < cornerEls.length; i++) {
        if (st.corner) {
          cornerEls[i].src = st.corner;
          cornerEls[i].hidden = false;
        } else {
          cornerEls[i].hidden = true;
        }
      }
      const keys = ['topBanner', 'botLeft', 'botRight', 'shoulderLeft', 'shoulderRight'];
      for (let i = 0; i < keys.length; i++) {
        const k = keys[i];
        const el = stickerEls[k];
        if (!el) continue;
        if (st[k]) {
          el.src = st[k];
          el.hidden = false;
        } else {
          el.hidden = true;
        }
      }
    }

    updateUi(sk);

    if (save) {
      try { localStorage.setItem(STORAGE_KEY, mode); } catch (_) {}
    }
    if (notify && typeof onChange === 'function') onChange(sk, mode);
    return sk;
  }

  // Inicialização:
  // 1) Se veio ?skin=... ou ?date=... na URL (preview/teste), aplica sem sobrescrever preferência do jogador.
  // 2) Senão lê bpr_shell_skin_v2 ('auto' por padrão -> ativa automaticamente na data oficial em 2026/2027+!).
  //    Migra 'classic' do v1 -> 'off' para respeitar quem já tinha desligado antes.
  let initialMode = 'auto';
  if (skinParam) {
    initialMode = skinParam === 'classic' ? 'off' : skinParam;
  } else if (!dateParam) {
    try {
      const savedV2 = localStorage.getItem(STORAGE_KEY);
      if (savedV2) {
        initialMode = savedV2;
      } else {
        const legacy = localStorage.getItem(LEGACY_STORAGE_KEY);
        if (legacy === 'classic') initialMode = 'off';
      }
    } catch (_) {}
  }

  applyMode(initialMode, false, false);

  // Troca pública de 1 toque no Menu de Pausa: liga (AUTO do dia) ↔ desliga (CLÁSSICO)
  function toggleEnabled() {
    if (mode === 'off') {
      return applyMode('auto', true, true);
    }
    return applyMode('off', true, true);
  }

  // Botão secreto CAPA: percorre AUTO → OFF (CLÁSSICO) → todas as 33 capinhas para explorar/mostrar!
  function cycleSkin() {
    if (mode === 'auto') {
      return applyMode('off', true, true);
    }
    if (mode === 'off') {
      // Começa pela primeira capinha real (pula 'classic' no índice 0)
      const firstId = readySkins.length > 1 ? readySkins[1].id : 'classic';
      return applyMode(firstId, true, true);
    }
    const idx = readySkins.findIndex((s) => s.id === activeId);
    const nextIdx = idx + 1;
    if (nextIdx >= readySkins.length) {
      return applyMode('auto', true, true);
    }
    return applyMode(readySkins[nextIdx].id, true, true);
  }

  // Botão secreto CAPA: apenas liga/desliga a capinha oficial da data atual (as outras ficam agendadas pro dia certo!)
  if (btnSecretSkin) {
    btnSecretSkin.addEventListener('click', () => {
      toggleEnabled();
    });
  }
  if (btnPauseSkin) {
    btnPauseSkin.addEventListener('click', () => {
      toggleEnabled();
    });
  }

  // Se o celular ficar aberto na virada da meia-noite (ex: 30/12 -> 31/12 Ano Novo ou dia de capital!),
  // reavalia automaticamente no modo 'auto' quando o app volta ao foco!
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && mode === 'auto' && !dateParam && !skinParam) {
      const freshId = resolveCalendarSkin(new Date());
      if (freshId !== activeId) {
        applyMode('auto', false, false);
      }
    }
  });

  return {
    getActive: () => activeId,
    getMode: () => mode,
    getAutoToday: () => autoId,
    applySkin: (id, save = true) => applyMode(id, save, true),
    toggleEnabled,
    cycleSkin,
    listSkins: () => readySkins.map((s) => ({ id: s.id, label: s.label, dateRange: s.dateRange, eduFact: s.eduFact }))
  };
}
