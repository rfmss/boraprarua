// Bora Pra Rua — Sistema Modular de Capinhas & Adesivos Sazonais + 27 Capitais do Brasil (2026/2027+)
// - Troca automática por data (MM-DD, funciona em 2026, 2027 e todos os anos seguintes!)
// - Prioridade: Aniversário de Capital / Evento do dia (`ready: true`) > Natal (`12-10`–`12-30`) > Clássico
// - Troca manual via botão secreto CAPINHA (destravado pela bolinha verde BATT junto com ● REC e PRINT)
// - Capinhas com `ready: false` já estão 100% agendadas no calendário e entram no ar assim que os 6 adesivos chegarem!

const STORAGE_KEY = 'bpr_shell_skin_v1';

const SKIN_ASSET_VER = '0.58.0';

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

export const SHELL_SKINS = [
  { id: 'classic', label: 'CLÁSSICO', ready: true, dateRange: null, eduFact: '', stickers: null },

  // === EVENTOS SAZONAIS ===
  {
    id: 'natal',
    label: 'NATAL',
    ready: true,
    dateRange: ['12-10', '12-30'],
    eduFact: '25 DEZ • Boas Festas e Feliz Natal!',
    stickers: buildStickerPaths('natal')
  },
  { id: 'ano_novo',  label: 'ANO NOVO',  ready: false, dateRange: ['12-31', '01-06'], eduFact: '31 DEZ • Virada de Ano — Feliz Ano Novo!', stickers: null },
  { id: 'iemanja',   label: 'IEMANJÁ',   ready: false, dateRange: ['02-01', '02-03'], eduFact: '02 FEV • Dia de Iemanjá — Rainha do Mar', stickers: null },
  { id: 'copa_fem',  label: 'COPA FEM.', ready: false, dateRange: ['06-24', '07-25'], eduFact: 'Futebol Feminino no Brasil — Craques em Campo!', stickers: null },
  { id: 'aparecida', label: 'APARECIDA', ready: false, dateRange: ['10-10', '10-13'], eduFact: '12 OUT • Dia de Nossa Senhora Aparecida', stickers: null },
  { id: 'halloween', label: 'HALLOWEEN', ready: false, dateRange: ['10-25', '11-02'], eduFact: '31 OUT • Halloween — Doces ou Golpes!', stickers: null },

  // === ANIVERSÁRIOS OFICIAIS DAS 26 CAPITAIS DO BRASIL + DISTRITO FEDERAL (PROGRAMADO PARA 2027+) ===
  { id: 'cap_belem',          label: 'BELÉM (PA)',          ready: false, dateRange: ['01-12', '01-12'], eduFact: '12/01 • Belém (PA) — Mercado Ver-o-Peso e cultura amazônica', stickers: null },
  { id: 'cap_sao_paulo',      label: 'SÃO PAULO (SP)',      ready: false, dateRange: ['01-25', '01-25'], eduFact: '25/01 • São Paulo (SP) — MASP de Lina Bo Bardi na Av. Paulista', stickers: null },
  { id: 'cap_macapa',         label: 'MACAPÁ (AP)',         ready: false, dateRange: ['02-04', '02-04'], eduFact: '04/02 • Macapá (AP) — Marco Zero da Linha do Equador', stickers: null },
  { id: 'cap_rio',            label: 'RIO (RJ)',            ready: false, dateRange: ['03-01', '03-01'], eduFact: '01/03 • Rio de Janeiro (RJ) — Pão de Açúcar, Baía de Guanabara e samba', stickers: null },
  { id: 'cap_recife',         label: 'RECIFE (PE)',         ready: false, dateRange: ['03-12', '03-12'], eduFact: '12/03 • Recife (PE) — Frevo Patrimônio da Humanidade e pontes do Capibaribe', stickers: null },
  { id: 'cap_aracaju',        label: 'ARACAJU (SE)',        ready: false, dateRange: ['03-17', '03-17'], eduFact: '17/03 • Aracaju (SE) — Primeira capital planejada do Brasil e Orla de Atalaia', stickers: null },
  { id: 'cap_florianopolis',  label: 'FLORIPA (SC)',        ready: false, dateRange: ['03-23', '03-23'], eduFact: '23/03 • Florianópolis (SC) — Ponte Hercílio Luz e renda de bilro', stickers: null },
  { id: 'cap_porto_alegre',   label: 'PORTO ALEGRE (RS)',   ready: false, dateRange: ['03-26', '03-26'], eduFact: '26/03 • Porto Alegre (RS) — Usina do Gasômetro e pôr do sol no Guaíba', stickers: null },
  { id: 'cap_curitiba',       label: 'CURITIBA (PR)',       ready: false, dateRange: ['03-29', '03-29'], eduFact: '29/03 • Curitiba (PR) — Estufa do Jardim Botânico e araucárias', stickers: null },
  { id: 'cap_salvador',       label: 'SALVADOR (BA)',       ready: false, dateRange: ['03-29', '03-29'], eduFact: '29/03 • Salvador (BA) — Primeira capital do Brasil, Pelourinho e Elevador Lacerda', stickers: null },
  { id: 'cap_cuiaba',         label: 'CUIABÁ (MT)',         ready: false, dateRange: ['04-08', '04-08'], eduFact: '08/04 • Cuiabá (MT) — Centro Geodésico da América do Sul e viola de cocho', stickers: null },
  { id: 'cap_fortaleza',      label: 'FORTALEZA (CE)',      ready: false, dateRange: ['04-13', '04-13'], eduFact: '13/04 • Fortaleza (CE) — Terra da Luz, jangadas e Theatro José de Alencar', stickers: null },
  { id: 'cap_brasilia',       label: 'BRASÍLIA (DF)',       ready: false, dateRange: ['04-21', '04-21'], eduFact: '21/04 • Brasília (DF) — Plano Piloto de Lúcio Costa e obras de Niemeyer', stickers: null },
  { id: 'cap_palmas',         label: 'PALMAS (TO)',         ready: false, dateRange: ['05-20', '05-20'], eduFact: '20/05 • Palmas (TO) — Capital mais jovem do Brasil, cerrado e capim-dourado', stickers: null },
  { id: 'cap_boa_vista',      label: 'BOA VISTA (RR)',      ready: false, dateRange: ['07-09', '07-09'], eduFact: '09/07 • Boa Vista (RR) — Traçado radial em leque e horizonte do lavrado', stickers: null },
  { id: 'cap_joao_pessoa',    label: 'JOÃO PESSOA (PB)',    ready: false, dateRange: ['08-05', '08-05'], eduFact: '05/08 • João Pessoa (PB) — Ponta do Seixas, onde o sol nasce primeiro nas Américas', stickers: null },
  { id: 'cap_teresina',       label: 'TERESINA (PI)',       ready: false, dateRange: ['08-16', '08-16'], eduFact: '16/08 • Teresina (PI) — Encontro dos rios Poti e Parnaíba e cajuína', stickers: null },
  { id: 'cap_campo_grande',   label: 'CAMPO GRANDE (MS)',   ready: false, dateRange: ['08-26', '08-26'], eduFact: '26/08 • Campo Grande (MS) — Cidade Morena, araras-azuis e tereré', stickers: null },
  { id: 'cap_sao_luis',       label: 'SÃO LUÍS (MA)',       ready: false, dateRange: ['09-08', '09-08'], eduFact: '08/09 • São Luís (MA) — Azulejaria histórica, reggae e Bumba Meu Boi', stickers: null },
  { id: 'cap_vitoria',        label: 'VITÓRIA (ES)',        ready: false, dateRange: ['09-08', '09-08'], eduFact: '08/09 • Vitória (ES) — Ilha capital, Terceira Ponte e panelas de barro das paneleiras', stickers: null },
  { id: 'cap_porto_velho',    label: 'PORTO VELHO (RO)',    ready: false, dateRange: ['10-02', '10-02'], eduFact: '02/10 • Porto Velho (RO) — Estrada de Ferro Madeira-Mamoré e Três Caixas d\'Água', stickers: null },
  { id: 'cap_goiania',        label: 'GOIÂNIA (GO)',        ready: false, dateRange: ['10-24', '10-24'], eduFact: '24/10 • Goiânia (GO) — Maior acervo Art Déco do Brasil e culinária do pequi', stickers: null },
  { id: 'cap_manaus',         label: 'MANAUS (AM)',         ready: false, dateRange: ['10-24', '10-24'], eduFact: '24/10 • Manaus (AM) — Teatro Amazonas e Encontro das Águas', stickers: null },
  { id: 'cap_maceio',         label: 'MACEIÓ (AL)',         ready: false, dateRange: ['12-05', '12-05'], eduFact: '05/12 • Maceió (AL) — Piscinas naturais de Pajuçara e bordado filé', stickers: null },
  { id: 'cap_belo_horizonte', label: 'BH (MG)',             ready: false, dateRange: ['12-12', '12-12'], eduFact: '12/12 • Belo Horizonte (MG) — Igrejinha da Pampulha (Niemeyer & azulejos de Portinari)', stickers: null },
  { id: 'cap_natal_rn',       label: 'NATAL (RN)',          ready: false, dateRange: ['12-25', '12-25'], eduFact: '25/12 • Natal (RN) — Forte dos Reis Magos e maior cajueiro do mundo', stickers: null },
  { id: 'cap_rio_branco',     label: 'RIO BRANCO (AC)',     ready: false, dateRange: ['12-28', '12-28'], eduFact: '28/12 • Rio Branco (AC) — Passarela Joaquim Macedo e história seringueira', stickers: null }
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
  // Prioridade 1: Datas exatas de 1 dia (ex.: Aniversário de Capital!) têm prioridade sobre faixas longas como Dezembro!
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

export function initShellSkins({ appShell, screenWell, btnSecretSkin, skinLabel, onChange } = {}) {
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

  let activeId = 'classic';

  function applySkin(skinId, save = true) {
    const sk = findSkin(skinId);
    activeId = sk.id;
    const isClassic = !sk.stickers;

    if (appShell) {
      if (isClassic) delete appShell.dataset.shellSkin;
      else appShell.dataset.shellSkin = sk.id;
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

    if (skinLabel) {
      skinLabel.textContent = isClassic ? 'CAPA' : sk.label;
    }
    if (btnSecretSkin) {
      btnSecretSkin.classList.toggle('is-skin-active', !isClassic);
      btnSecretSkin.title = sk.eduFact
        ? `Capinha ativa: ${sk.eduFact} (clique para alternar)`
        : 'Alternar capinha / adesivo sazonal do console';
    }
    if (save) {
      try { localStorage.setItem(STORAGE_KEY, activeId); } catch (_) {}
    }
    if (typeof onChange === 'function') onChange(sk);
    return sk;
  }

  // Inicialização: se houver evento/aniversário obrigatório HOJE (e o usuário não desativou manualmente hoje), ativa automaticamente!
  const autoId = resolveCalendarSkin(new Date());
  let initial = autoId;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && readySkins.some((s) => s.id === saved)) {
      initial = saved;
    }
  } catch (_) {}
  applySkin(initial, false);

  function cycleSkin() {
    const idx = readySkins.findIndex((s) => s.id === activeId);
    const next = readySkins[(idx + 1) % readySkins.length];
    return applySkin(next.id, true);
  }

  if (btnSecretSkin) {
    btnSecretSkin.addEventListener('click', () => {
      cycleSkin();
    });
  }

  return {
    getActive: () => activeId,
    applySkin,
    cycleSkin
  };
}
