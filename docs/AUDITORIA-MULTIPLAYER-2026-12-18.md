# Auditoria & Deliberação Multiplayer **100% Bunker Offline** (2 Celulares Desconectados do Mundo) — *Bora Pra Rua* (`2026-12-18`)

- **Data:** 18/12/2026
- **Documento:** Auditoria #2 — Arquitetura de Conexão 100% Offline ("Modo Bunker"), Mercado Brasileiro (Android × iOS), Netcode Local & UX "Cabo Link Sem Fio"
- **Premissa inviolável definida pelo autor:**
  > *"A premissa do projeto é jogar offline, usando os dois celulares, como se ambos estivessem em um bunker e só o que sobra é jogar — o celular desconectado do mundo tem que ser suficiente."*
  *(Zero internet, zero nuvem, zero Cloudflare/servidor externo, zero conta.)*
- **Base de código auditada:** `rfmss/boraprarua` · branch `beta-torre` (`v0.55.4`)
- **Banca reunida:** Engenheiro de Redes Offline / P2P em Bunker · Arquiteto de Netcode (em cima de `src/`) · Estrategista de Produto Brasil (Android × iOS) · Designer de UX de Bunker ("Cabo Link Sem Fio") · Arquiteto de PoC & Viabilidade.

---

## 1. Resumo Executivo da Deliberação (Veredito Unânime da Banca)

### 1.1. Wi-Fi Direct e Bluetooth resolvem o Bunker no Brasil? **NÃO — bloqueio físico dos sistemas operacionais.**
- **Wi-Fi Direct (`WifiP2pManager`):**
  - **Não existe na Web / PWA** (nenhum navegador expõe essa API).
  - **Mesmo em App Nativo, o iOS NÃO suporta Wi-Fi Direct padrão:** a Apple usa **AWDL / `MultipeerConnectivity`**, protocolo fechado que **nunca conversa com Android**.
  - **No Brasil (StatCounter 2025–2026):** Android tem **78%–88%** e iOS **12%–22%** (chegando a **25%–40%** no público urbano/X-Twitter). Pela regra do **Par Cruzado** ($1 - (1-p)^2$), **36% das duplas no Brasil geral** e **~58% no público do X/Twitter** têm pelo menos 1 iPhone. Se 1 amigo da dupla tem iPhone e fica de fora, o grupo desiste.
- **Bluetooth Low Energy (BLE):**
  - **Inviável na Web** (Safari bloqueia Web Bluetooth; Chrome Android só faz Central, não Peripheral).
  - **Inviável para jogo de luta 60 Hz mesmo em App Nativo:** o *connection interval* travado pelo iOS (15–30 ms) e Androids médios (15–50 ms) produz **RTT real de 30–100 ms + jitter alto**, quebrando golpes de 4 frames (66,7 ms). Serve no máximo para handshake de texto, nunca para 60 Hz.

### 1.2. Qual É o Rádio Universal e Democrático do Bunker (Android ↔ iPhone ↔ PC, 0% Internet)?
**O Roteador Wi-Fi (Hotspot) embutido no próprio celular** (ou qualquer roteador Wi-Fi desligado da internet):
- Todo **Android** cria Roteador Wi-Fi **mesmo em Modo Avião / sem chip / sem internet**!
- Todo **iPhone** (e Android e PC) conecta nesse Wi-Fi normalmente (**2 a 8 ms de latência direta celular ↔ celular**!).
- **Regra democrática no Brasil:** como ~80% dos brasileiros usam Android, **96% das duplas aleatórias (`1 - 0,20²`) têm pelo menos 1 Android** para ligar o Roteador Wi-Fi.
- **Limite físico assumido com transparência:** **2 iPhones sozinhos em Modo Avião absoluto (sem chip e sem 3º Wi-Fi)** não conseguem criar Hotspot entre si (trava do iOS). Nesse único caso extremo, precisam de um roteador local (mesmo sem internet) ou jogar no mesmo aparelho com controles.

### 1.3. Os 3 Caminhos Reais do Bunker (Todos Sobre o Mesmo Motor 2P)

| Camada | Como Funciona no Bunker (0% Internet) | Android ↔ iPhone? | Amigo SEM o jogo baixado joga? | Atrito Real | Latência |
|---|---|---|---|---|---|
| **Caminho A — PWA 100% Navegador ("Cabo Link Sem Fio" · 2 QRs)** | Ambos abrem o PWA em cache → 1 Android liga Hotspot → trocam **2 QR Codes gordos (~62–87 bytes em Base45 = QR v5–6, lido em <0,3s)** com `getUserMedia` revelando IPv4 real → **WebRTC DataChannel UDP direto (`iceServers: []`)**. | **Sim** (sujeito à PoC de OEM/Hotspot) | **Não** (ambos precisam ter cacheado o PWA antes do bunker) | ~7–12s após ligar Wi-Fi (**2 QRs**: Azul → bip → Amarelo) | **2–8 ms** (UDP) |
| **Caminho B — APK "Fliperama Ambulante" (Host Android :8080 · 1 QR)** | **Só 1 Android** tem um wrapper leve (~1–3 MB sobre o **mesmo HTML/JS do jogo**) com micro-servidor HTTP + WebSocket (`TCP_NODELAY`) na porta `8080`. O amigo (Android ou iPhone) entra no Hotspot, lê **1 único QR** na câmera nativa e abre `http://192.168.x.1:8080` direto no Safari/Chrome! | **Sim — melhor cenário (96% das duplas BR)!** | **SIM! Superpoder exclusivo:** o iPhone baixa e joga pela LAN em <1s sem nunca ter aberto o site antes! | **Mínimo** (~4–8s, **1 único QR**, zero permissão de câmera no web) | **2–6 ms** (LAN) |
| **Caminho C — Mesmo Aparelho (0 Rede)** | PC/Notebook/TV/Tablet com **teclado dividido** ou **2 controles Bluetooth/USB**. | Independe | **Sim** (usa 1 aparelho) | **Zero** (~2s) | **0 ms** |

### 1.4. Por que o Netcode no Bunker Fica **10× Mais Simples e Perfeito** (Lockstep 1–2f, SEM Rollback)
Em 4G (50–120 ms), jogos de luta sofrem e exigem Rollback complexo. **No Bunker (Hotspot/LAN com RTT de 2–8 ms, ida de 1–4 ms — menos de ¼ de um frame de 16,67 ms!):**
- **Delay-Based Lockstep Determinístico de `1 a 2 frames` (`16–33 ms`)** entrega sensação **indistinguível de fliperama físico**, com **zero teleporte**, **zero som duplicado** e **zero necessidade de reescrever `audio.js`/`renderer.js` para Rollback**.
- Pacote por frame: **`InputFrame` de 2 bytes (`Uint16`)** (datagrama de 14 bytes com redundância dos últimos 4 frames = **`< 7 kbps`**).
- **Boa notícia verificada no código real:** desligando IA, `updateDummy`, `anti-defeat` e o breaker RNG do bot (`src/main.js:1624`), **a física, hitboxes, frame data e dano do combate PvP já têm ZERO `Math.random()`** (restam só 5 sorteios cosméticos de projétil em `spawnProjectileFromPool`).
- **Interface única `BunkerTransport` (`send(Uint8Array)`, `onPacket(fn)`):** o motor 2P não precisa saber se embaixo roda Memória Local (Caminho C), WebRTC DataChannel (Caminho A) ou WebSocket LAN (Caminho B) — **tudo reaproveitado 100%**.

---

## 2. Alerta Crítico: O "Bunker 1P" Hoje (`v0.55.4`) Ainda Tem 6 Furos que Quebram Sem Internet

Antes de construir o Bunker 2P, a auditoria direta em `/workspaces/boraprarua` provou que **hoje o jogo NÃO sobrevive intacto num bunker** — especialmente em Hotspot sem internet e no iPhone:

1. **`sw.js` usa Network-First para TUDO (`sw.js:486-506`) — trava 10–30s por arquivo no Hotspot sem internet!**
   - Em Modo Avião puro o `fetch()` falha rápido; mas num **Hotspot sem internet**, o Wi-Fi está ativo e o browser fica tentando DNS/TCP antes de cair no cache.
   - **Correção:** **Cache-First** para todo `assets/` (sprites, BGM, SFX, fontes) e Network-First com timeout curto (`<= 1,5s`) ou Stale-While-Revalidate só para `index.html`, `src/` e `styles/`.
2. **Pré-cache cego de ~91 MB (`428` arquivos) sem fila nem confirmação (`sw.js:472-480`):**
   - `activate` dispara ~400 fetches simultâneos sem `waitUntil` — se fechar a aba antes, o jogador entra no bunker com o jogo pela metade.
   - **Correção:** fila controlada (4–6 downloads por vez), remover sobras (`assets/poster-bora-pra-rua.png` = 3,1 MB, `logo-bora-pra-rua.svg`), chamar `navigator.storage.persist()` e exibir um selo verificável **`BUNKER PRONTO (100% OFFLINE)`** conferindo `cache.keys()`.
3. **Arena de Cascais quebra offline + mismatch de `?v=` (`sw.js:505`):**
   - **`assets/stage-cascais.webp`** (usado em `src/constants.js:93` e `src/main.js:6266`) está **fora do `sw.js`** (também faltam `milipe-van-special.webp`, `special_coringa_hino.ogg`, `special_coringa_trabalhador.ogg`).
   - `ignoreSearch: isCode` (`false` para mídia) faz `manifest.webmanifest?v=0.53.0` e ícones `?v=0.53.0` darem cache miss offline.
   - **Correção:** gerar lista do `sw.js` por script e usar `ignoreSearch: true` no cache fallback.
4. **Fonte `Barlow Condensed` vem do Google Fonts (`index.html:65-67`):** no bunker some e desalinha o HUD 3D. **Correção:** baixar os 3 `.woff2` (~50 KB) para `assets/fonts/` em `CORE_ASSETS`.
5. **249 `.ogg` de SFX e Locutor mudos no iPhone/Safari:** migrar `assets/sfx/` para **1 único formato universal** (`.m4a` AAC-LC 64–96 kbps ou `.mp3` 44,1 kHz mono — sem duplicar o peso no cache!).
6. **GoatCounter dispara requisições sem checar `navigator.onLine` (`index.html:850`, `src/main.js:4559`):** silenciar completamente quando `!navigator.onLine` ou em Modo Bunker.

---

## 3. Engenharia do Caminho A (PWA WebRTC QR Compactado) — Detalhes & Pegadinhas Reais

### 3.1. O Truque Oficial do `getUserMedia` Contra mDNS (`.local`)
Chrome Android e Safari iOS ocultam IPs locais (`192.168.x.x`) atrás de nomes mDNS `uuid.local` que falham em Hotspots sem internet. **Exceção da spec W3C:** quando a página tem permissão ativa de câmera (`getUserMedia({ video: true })`), ambos revelam o **IPv4 real** nos candidatos `host`!
- **Regras obrigatórias de implementação:**
  1. Chamar `getUserMedia({ video: { facingMode: 'environment' } })` **ANTES** de `setLocalDescription()` — inclusive no **Host (P1)** antes de gerar o QR Azul!
  2. **Não chamar `track.stop()`** antes de `iceGatheringState === 'complete'` (ou timeout de ~1.000 ms após receber o candidato IPv4), senão o Safari iOS volta a emitir `.local`.
  3. Incluir decoder QR em JS puro (`jsQR` ~45 KB em cache local), porque o **iOS Safari não implementa `BarcodeDetector`**.

### 3.2. Orçamento Exato do SDP Compactado (DataChannel-only)
Um SDP bruto tem `1.500–2.400 bytes` (QR ilegível). Como ambos rodam o mesmo PWA com template SDP fixo (`UDP/DTLS/SCTP`, `sctp-port:5000`), só o delta dinâmico vai pro QR:

| Campo | Formato Compactado | Bytes |
|---|---|---:|
| Header (versão, offer/answer, setup, nº candidatos) | bitfield | 1 B |
| `ice-ufrag` + `ice-pwd` | tamanho + packed ASCII | 23–34 B |
| `fingerprint sha-256` | **32 bytes binários crus** | 32 B |
| 1–3 candidatos `host` UDP IPv4 (`IP + porta`) | 6 bytes cada | 6–18 B |
| **Total binário** | | **62–87 bytes** |

- Codificado em **Base45** (modo *Alphanumeric* do QR — mesmo padrão do passe europeu): **75 B → 113 chars (QR Versão 5 · 37×37 módulos)** / **87 B → 131 chars (QR Versão 6 · 41×41 módulos)**. Módulos super gordos, leitura em **`< 300 ms`** até em celular barato ou tela trincada!

### 3.3. Pegadinhas Reais de Campo (Por Que Exige Bancada Física Antes de Prometer 100%)
1. **Risco de OEM no Android Host (Samsung / Xiaomi / Motorola):** em algumas ROMs, o Chromium no próprio celular que abriu o Hotspot pode não listar a interface `ap0`/`swlan0` no ICE ou o firewall `INPUT` pode descartar UDP efêmero do cliente para o gateway.
2. **Dados Móveis sequestrando rota:** se o Guest estiver com 4G ligado + Hotspot sem internet, precisa tocar em **"Manter conexão / Usar sem internet"** (senão o SO manda pacotes pro 4G).
3. **Permissão "Rede Local" no iOS 15+ e expurgo de 7 dias do Safari:** se o jogador iOS não adicionar o PWA à **Tela de Início**, o Safari apaga o cache após 7 dias sem abrir (no bunker no 8º dia o jogo não abre).
4. **Por que o Caminho B ("Fliperama Ambulante" APK :8080) mata TODAS essas 4 dores:** código nativo lê `NetworkInterface` direto (`ap0`/`swlan0`), sobe `http://192.168.x.1:8080` + `ws://` com **`TCP_NODELAY = true`**, dispensa SDP/mDNS/câmera no web, funciona com amigo de iPhone que **nunca baixou o jogo** e ignora o expurgo de 7 dias do Safari.

---

## 4. UX de Bunker — O Ritual do "Cabo Link Sem Fio" (Bíblia Visual 3D · 15 a 75 anos)

Mantendo 100% a Bíblia Visual 3D (3 faces chapadas, `border-radius: 0`, zero preto estrutural, `Barlow Condensed`, CTAs em `-11deg`, **QR e câmera sempre em `0deg` absoluto** sobre `#FFFFFF` com margem quieta `20px` e módulos em `#001B6B` / `#6E0000` com contraste >12:1):

### 4.1. Preparo em 1 Tela (Zero Jargão)
- **Faixa de ouro (Amarelo `#FED501` / texto `#FD0002`):** *"★ DICA: SE UM DE VOCÊS TIVER ANDROID, ELE LIGA O ROTEADOR WI-FI! (NÃO GASTA INTERNET)"*
- **Lembrete anti-pânico (Vermelho `#FD0002`):** *"⚠ APARECEU 'SEM INTERNET'? TOQUE EM **[ MANTER CONEXÃO ]**!"*
- 2 botões grandes: **`CRIAR ARENA (P1 · AZUL)`** e **`ENTRAR NA ARENA (P2 · VERMELHO)`** + opção discreta **`JOGAR NO MESMO APARELHO (PC/CONTROLES)`**.

### 4.2. Coreografia dos 2 QRs (~7–10s, estilo Game Boy Link Cable)
1. **PASSO 1 — P1 toca `CRIAR ARENA`:** mostra **QR AZUL gordo (`0deg`)** + instrução `"PASSO 1 DE 2 · MOSTRE PRO SEU AMIGO LER"` + botão Amarelo embaixo **`📷 AMIGO BIPOU? LER O QR AMARELO DELE →`**.
2. **PASSO 2 — P2 toca `ENTRAR NA ARENA`:** abre câmera com mira Azul `0deg` (+ botões **`🔦 LANTERNA`** e **`🔄 VIRAR CÂMERA`**). Leu o QR Azul em `~0,3s` → **vibra + bipe arcade alto** (que serve de sinal natural pro P1!) → tela do P2 **vira automaticamente pro QR AMARELO (`0deg`)** (*"BIPOU! AGORA MOSTRE ESTE QR PRO P1!"*). P2 **não aperta mais nada**.
3. **PASSO 3 — P1 toca no botão Amarelo e aponta:** leu o QR Amarelo em `~0,3s` → ICE LAN fecha em `~0,3s` → **Sino Arcade `★ CONECTADOS! · CABO LINK ATIVO · ZERO INTERNET`** nos dois celulares → **Seleção Simultânea 2P** (`P1` Azul · `P2` Vermelho · Placar `0 × 0`).
4. **Revanches sem ler QR de novo:** `↻ REVANCHE` (`<0,8s`) e `★ TROCAR LUTADOR` preservam o canal e o placar.
5. **Blindagem de queda / tela apagada:** `Screen Wake Lock` ativo + **Pausa Cooperativa** (retomada com `3 · 2 · 1 · LUTEM!`). Se a aba suspender >15s e matar o WebRTC, exibe **`🔗 RELIGAR CABO LINK (MANTÉM PLACAR 2×1)`** — refaz os 2 QRs em 7s sem perder a disputa!
6. **Se usar Caminho B ("Fliperama Ambulante" APK):** o ritual cai de 2 QRs para **1 ÚNICO QR VERDE** lido na câmera nativa do iPhone/Android do amigo → cai direto na Seleção 2P!

---

## 5. Os 5 Pré-Requisitos Exatos no Código para o Motor 2P (`src/`)

*(Independentes do transporte — valem igualmente para Caminho A, B e C)*

1. **Simetria P1↔P2:** unificar `updateHero` (`fighter.js:595`) e `updateDummy` (`936`) em `updateFighter(inputFrame, opponent, simFrame, callbacks)` (1000 HP iguais, sem recarga passiva de barra no VS); substituir `registerHitOnDummy` (`main.js:1488`) + `applyDamageToHero` (`1909`) por um único `resolveHit(attacker, defender, ...)` com trade simultâneo, defesa high/low simétrica, `ROLL` simétrico em `resolvePushboxes` (`1850`), `SAI QUEBRANDO!!` simétrico por input e `anti-defeat` (`1932, 1960, 2398`) desligado em `mode === 'versus'`.
2. **Eliminar Singletons P1-Only:** respeitar `p.owner` em `state.projectiles` (`main.js:3348`); mover `delayedProj`, `burkaTrap`, `burn`, `combo`, `hatThrown`, `burkaThrown`, `maryActive`/`maryExit` para cada lutador (corrigindo o bug `hero.grounded = false` em `6764`); adicionar `attackerIdx`/`defenderIdx` nos 4 motores de Super, `EXPLODE!` e vitória MD3 (`rounds: [0, 0]`) + barra de Super/Combo do P2 no HUD (`renderer.js:4833, 4895`).
3. **`InputFrame` (`Uint16`, 2 bytes) + `src/input.js` Multi-Player:** bitmask de 16 bits (`U,D,L,R, LP,HP,LK,HK,SP,SUPER, GUARD,ROLL, DASH_L,DASH_R, MARY_TAG, AUTO_CHAIN`), separar P1 (`WASD+UIOJKL` + Gamepad 0 + Touch) e P2 (`Setas+Numpad` + Gamepad 1, corrigindo `input.js:195-198, 602`), mover poll de Gamepad para o tick da simulação e incluir `MARY_TAG`/`EXPLODE` no `InputFrame`.
4. **Determinismo Estrito + Teste de Replay:** substituir os 5 `Math.random()` de `spawnProjectileFromPool` (`main.js:1142, 1151, 1156-1162`) por PRNG `mulberry32(matchSeed)`; tirar toda escrita de DOM (`maryDockEl`, `explodePrompt`, `updateSuperReadyUI`) de dentro de `stepSimulation()` para `syncHudDOM(state)` pós-tick; criar `computeSimChecksum(state)` (FNV-1a) e teste Node de 2.000 frames exigindo **checksum 100% idêntico** entre duas instâncias.
5. **Isolar `stepSimulation(inP1, inP2)` + `BunkerTransport`:** separar simulação pura da casca de transporte (`send(Uint8Array)`, `onPacket(fn)`).

---

## 6. Prova de Conceito (PoC) de 10 Minutos na Bancada — ANTES de Escrever Netcode!

**Regra de ouro:** antes de investir semanas no transporte, criar uma única página isolada **`poc-bunker.html`** (~200 linhas, hospedada em HTTPS e cacheada offline) e rodar **5 testes físicos em 10 minutos** com 2 celulares reais (Android + Android e Android + iPhone) em **Modo Avião + Hotspot**:

1. **Teste 1 — Descoberta IPv4 `host` (2 min):** autorizar câmera (`getUserMedia`, **sem `track.stop()`**) e checar se Android Host exibe `192.168.x.1` e Guest exibe `192.168.x.y` na mesma `/24`.
2. **Teste 2 — Handshake ICE + DataChannel UDP (2 min):** trocar Offer/Answer Base45 via 2 QRs (`iceServers: []`) → validar `dc.readyState === 'open'` em `< 3s`. Repetir com **Dados Móveis 4G ligados** no Guest para testar sequestro de rota.
3. **Teste 3 — Estresse 60 Hz (2 min):** trocar 3.600 pacotes (14 B a cada 16,6 ms, `ordered: false, maxRetransmits: 0`) → aprovar se **`p50 ≤ 12 ms`, `p99 ≤ 25 ms`, perda `< 0,5%`**.
4. **Teste 4 — iPhone Safari Aba vs PWA Tela de Início (2 min):** testar abrindo pelo ícone da Tela de Início em Modo Avião + Wi-Fi do Android (valida câmera + permissão *Rede Local*).
5. **Teste 5 — Validação relâmpago do Plano B (`:8080`, 2 min):** no Android Host em Modo Avião + Hotspot, subir `python3 -m http.server 8080` (Termux) e abrir `http://192.168.x.1:8080` no Celular B → se carregar em `< 200 ms`, o **Caminho B ("Fliperama Ambulante")** está 100% provado naquele hardware mesmo que alguma OEM bloqueie WebRTC UDP!

### Critério Objetivo de Decisão (Pós-PoC)
- **VERDE (T1–T4 passam com `p95 ≤ 15 ms`):** implementar **Caminho A (PWA Cabo Link Sem Fio — 2 QRs Base45)** direto no jogo — 100% web, zero loja, zero servidor.
- **VERMELHO (algum Android OEM ou iPhone PWA bloqueia ICE/UDP no Hotspot, mas T5 passa):** ir direto para o **Caminho B (APK Android "Fliperama Ambulante" :8080 — 1 único QR)**, que ainda ganha o superpoder de fazer qualquer amigo com iPhone jogar sem internet e sem nunca ter baixado o jogo.
- **Em ambos os casos:** fechar primeiro o **Bunker 1P Certificado** (os 6 itens da Seção 2) + **Caminho C (Mesmo Aparelho + Simetria 2P)**, pois tudo é 100% aproveitado.
