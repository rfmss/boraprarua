# Auditoria & Deliberação Multiplayer (VS 2 Jogadores) — *Bora Pra Rua* (`2026-12-18`)

- **Data:** 18/12/2026
- **Documento:** Auditoria #2 — Arquitetura de Conexão, Mercado Brasileiro, Netcode & UX Zero-Atrito para o Modo `VS AMIGO (2P)`
- **Base de código analisada:** `rfmss/boraprarua` · branch `beta-torre` (`v0.55.4`)
- **Banca reunida (4 especialistas):**
  1. **Especialista em Redes, Protocolos & Hardware Mobile** (Wi-Fi Direct, WebRTC, CGNAT Brasil, TURN, iOS Safari)
  2. **Arquiteto de Netcode para Jogos de Luta** (auditoria direta de `src/main.js`, `fighter.js`, `input.js`, `constants.js`, `roster-fx.js`)
  3. **Estrategista de Produto & Mercado Brasileiro** (fatia Android × iOS no Brasil, par cruzado, funil WhatsApp, celulares de entrada)
  4. **Designer de UX de Conexão Zero-Atrito** (fluxo em 10s, QR Code, código falável PT-BR, WebView, P1/P2, revanche e reconexão)

---

## 1. Resumo Executivo da Deliberação (Veredito Unânime da Banca)

1. **Podemos usar Wi-Fi Direct? NÃO — descartado por unanimidade.**
   - **Na Web / PWA (`boraprarua.games`): impossível.** Nenhum navegador (nem Chrome no Android) expõe a API nativa `WifiP2pManager` por motivos de segurança.
   - **Mesmo em App Nativo/Capacitor: o iOS NÃO suporta Wi-Fi Direct padrão.** A Apple usa o protocolo fechado **AWDL / `MultipeerConnectivity`**, que **nunca conversa com Android**.
   - **Atrito mortal no Brasil:** exigir app nativo/APK destrói o maior superpoder do *Bora Pra Rua* (*"clicou no link no Zap, já está lutando"*), barra quem está com celular de 64 GB lotado, assusta com avisos de "arquivo nocivo" no APK e pede permissões intrusivas de GPS/Localização no Android.
   - **Web Bluetooth também é inviável:** bloqueado no iOS Safari e limitado a GATT Client (impossível conectar navegador ↔ navegador).

2. **Qual a maneira mais democrática no Brasil (Android + iOS + PC/Mac, R$ 0/mês)?**
   - **WebRTC DataChannel (`ordered: false, maxRetransmits: 0`)** rodando direto no navegador atual (`boraprarua.games` estático no GitHub Pages) + **1 microsserviço mínimo gratuito de sinalização** (~100 linhas em **Cloudflare Worker + Durable Object Free**) + **Cloudflare Realtime TURN Free (1 TB/mês grátis)**.
   - **Uma única solução resolve Lado a Lado e À Distância ao mesmo tempo:**
     - **Lado a lado no mesmo Wi-Fi ou no Roteador/Hotspot do celular de 1 amigo:** o ICE do WebRTC escolhe automaticamente rota **LAN direta (2–8 ms)** — *zero* banda gasta no servidor TURN!
     - **À distância no 4G/5G brasileiro (CGNAT Vivo/Claro/TIM) ou Wi-Fi de escola/empresa:** onde P2P puro falha em **25%–45%** (e >60% em Wi-Fi escolar), o fallback automático **TURN via TLS/443** garante conexão em **99%+** dos casos, com **1 TB grátis sustentando ~23.000 a 50.000 horas de partidas (R$ 0/mês)**.
   - **Complemento 100% offline (avião / sítio / sala de TV):** **VS Local no Mesmo Aparelho** (teclado dividido ou 2 controles Bluetooth/USB no PC/Notebook/Tablet — 0 ms, custo zero).

3. **Como jogar de 2 sem dor e sem atrito (Regra dos 10 Segundos):**
   - **Zero conta, zero login, zero app, zero IP, zero jargão técnico.**
   - P1 toca **`VS AMIGO`** → **`CRIAR SALA`** → aparece na hora:
     - **QR Code grande e reto (`0deg`, nunca inclinado!)** para o amigo do lado apontar a câmera e entrar em **~3s**;
     - **Código falável de 4 letras em português** (`BORA`, `FOGO`, `CAFE`, `PIPA`, `GATO` — sem acento e sem ambiguidade `0/O`, `1/I`) para gritar do outro lado da mesa;
     - **Botão gigante verde `MANDAR NO WHATSAPP`** com link direto (`https://boraprarua.games/?vs=BORA`) que abre no **Portão Express de 1 toque** do amigo.

4. **Qual Netcode usar no código real do *Bora Pra Rua*?**
   - **Achado animador no código:** removendo IA, `updateDummy`, `anti-defeat` e o breaker RNG do bot (`src/main.js:1624`), **a física, hitboxes, frame data e dano do PvP já têm ZERO `Math.random()`** (apenas 5 sorteios cosméticos em `spawnProjectileFromPool`).
   - **Recomendação em 3 fases:** **(Fase 1)** Simetria P1↔P2 + VS Local (mesmo aparelho) → **(Fase 2)** WebRTC **Delay-Based Lockstep Determinístico** (`InputFrame` de 2 bytes + redundância dos últimos 4 frames = **< 4 kbps**, 1–2f simétrico no Wi-Fi/Hotspot e 3–5f justo no 4G) → **(Fase 3)** Rollback Netcode (GGPO-lite) reaproveitando 100% da Fase 2 se o online explodir.

---

## 2. Mercado Brasileiro: Fatia Android × iOS e a Matemática do Par Cruzado

Dados consolidados de mercado no Brasil (StatCounter 2025–2026):
- **Android:** **~78% a 88%** do parque mobile brasileiro (predomínio de Samsung Galaxy A e Motorola Moto G de entrada/intermediários com 3–4 GB RAM e 64 GB).
- **iOS (iPhone):** **~12% a 22%** no Brasil geral — subindo para **25% a 40%** em públicos urbanos, universitários e no **X/Twitter** (principal canal orgânico de `@xrafamass`).

### A armadilha do "Par Cruzado" ($1 - (1-p)^2$)
Em um jogo 1P, ignorar 20% de iOS custa 20% do público. Em um jogo **de 2 pessoas**, basta **um dos dois amigos** ter iPhone para a partida não acontecer:

| Participação de iOS no grupo | % de duplas onde pelo menos 1 tem iPhone | Resultado se usar solução "só Android" (Wi-Fi Direct) |
|---|---:|---|
| **15%** (piso nacional) | **27,8%** | Mais de 1 em cada 4 duplas travada |
| **20%** (média Brasil) | **36,0%** | Mais de 1 em cada 3 duplas travada |
| **35%** (público X/Twitter / urbano) | **57,8%** | **Mais da metade das duplas impossibilitada!** |

Na prática social brasileira, quando 1 pessoa da roda tem iPhone e fica de fora, a turma não exclui o amigo — **a turma abandona o jogo**. Por isso, **cross-play nativo Android ↔ iPhone ↔ PC no navegador é inegociável** para ser democrático no Brasil.

### Trava nº 1 de produto no Brasil (antes de abrir o link do WhatsApp)
Hoje o jogo carrega ~94 MB no repo / ~44 MB bloqueantes no boot (conforme `docs/AUDITORIA-BANCA-2026-12-18.md`). No 4G/pré-pago brasileiro e em celulares de 3–4 GB RAM, **se o amigo clicar no link do Zap e ficar preso baixando dezenas de MB, 70%–85% abandonam antes do Round 1**. O **lazy load** (shell inicial `< 8–12 MB`, baixando só os 2 lutadores + 1 arena escolhidos) é obrigatório para o funil viral do VS funcionar.

---

## 3. Comparativo Técnico de Tecnologias de Conexão (2026)

| Tecnologia | Latência LAN / Hotspot | Latência 4G/5G (BR) | Android / iOS / PC | Precisa App? | Precisa Internet? | Custo/mês | Veredito |
|---|---|---|---|---|---|---|---|
| **WebRTC DataChannel + Signaling mínimo + TURN** | **2–8 ms** (rota LAN automática via ICE) | **30–65 ms** (P2P) / **40–85 ms** (TURN BR) | **Sim / Sim / Sim** | **Não** | Só handshake (~5 KB) + TURN se redes distintas | **R$ 0** (até ~5–10k jogos/dia e 1 TB TURN) | **ESCOLHIDA (Principal)** |
| **Mesmo aparelho (Teclado / 2 Gamepads)** | **0 ms** | N/A | **Sim / Sim / Sim** | **Não** | **Não** | **R$ 0** | **ESCOLHIDA (Fase 1 + Offline)** |
| **WebRTC + QR Duplo Offline (SDP no QR)** | **2–8 ms** (no Hotspot) | N/A | Sim / Sim / Sim | Não | **Não** | R$ 0 | **Apenas experimental** (2 leituras de QR denso = UX ruim) |
| **WebSocket Relay Centralizado** | 15–80 ms | 35–100 ms (+ HoL blocking TCP) | Sim / Sim / Sim | Não | Sim (100%) | R$ 25–60 | Pior latência em LAN e TCP sofre stutter no 4G |
| **Web Bluetooth** | 30–100 ms | N/A | Android (só Client) / **NÃO iOS** | Não | Não | R$ 0 | **Inviável** (iOS bloqueia + sem modo Peripheral) |
| **Wi-Fi Direct / Nearby / Multipeer (App Nativo)** | 3–12 ms | N/A | **Fragmentado** (nunca cruza Android ↔ iOS) | **Sim** (App Store + Play) | Não | ~R$ 50+ (taxa Apple) | **Descartada** (quebra cross-play e mata link web) |

### Arquitetura R$ 0/mês Compatível com GitHub Pages (`boraprarua.games`)
- **Frontend:** continua 100% estático no GitHub Pages.
- **Sinalização (`signal.boraprarua.games`):** **Cloudflare Worker + Durable Object (Workers Free, ~100 linhas TS)** usando **WebSocket Hibernation API** (`ctx.acceptWebSocket`). Um código de 4 letras = 1 instância do DO; trafega apenas ~6–10 mensagens de handshake/ICE por partida (zero pacotes de gameplay) → aguenta **~5.000 a 10.000 partidas/dia a R$ 0/mês** (e escala para US$ 5/mês sem mudar 1 linha se estourar).
- **STUN + TURN (CGNAT brasileiro):** **Cloudflare Realtime TURN Free (1 TB/mês grátis)** com PoPs no Brasil (SP, RJ, Fortaleza, Recife, BH, POA, Curitiba) e suporte a **`turns:` sobre TLS/443** (atravessa até Wi-Fi escolar/corporativo que bloqueia UDP). O Worker gera credenciais efêmeras (TTL 1h) sem expor segredos no frontend.
- **Canais WebRTC:**
  - `game`: `{ ordered: false, maxRetransmits: 0 }` (UDP-like, zero Head-of-Line blocking).
  - `ctrl`: `{ ordered: true }` (pronto, escolha de lutador, `matchSeed`, revanche, pausa).

### A Pegadinha Crítica do iOS Safari ↔ WhatsApp (e a Blindagem)
Quando o Criador abre o WhatsApp para mandar o link, o iOS suspende a aba do Safari e mata WebSockets/`RTCPeerConnection` ativos. **Blindagem obrigatória em 4 regras:**
1. **Lazy WebRTC:** nunca criar `RTCPeerConnection` ao criar a sala! Criar sala via `POST /rooms` → salvar `{ code, role, hostToken }` em `sessionStorage` + `history.replaceState('?vs=BORA&role=host')`. Só disparar `Offer`/`Answer` quando o Durable Object avisar `ready_to_negotiate` (ambos ativos no foreground).
2. **Reconexão automática em `visibilitychange` + `pageshow`:** sala fica viva por **120s de carência** no servidor enquanto o Host passeia no WhatsApp.
3. **Recuperação de queda em jogo:** manter a sala hibernada por 30s após o handshake para suportar `pc.restartIce()` caso entre notificação/ligação.
4. **Screen Wake Lock (`navigator.wakeLock.request('screen')`)** ativo durante a sala/luta para a tela não apagar.

---

## 4. Fluxo UX Zero-Atrito — A Regra dos 10 Segundos

### Linguagem & Identidade Visual (Bíblia 3D Extrudada)
- **Zero termos técnicos na tela:** nunca mostrar `IP`, `WebRTC`, `Host`, `Peer`, `STUN`, `NAT`, `Ping 48ms`, `Desync` ou `Timeout`. Usar `VS AMIGO`, `CRIAR SALA`, `ENTRAR COM CÓDIGO`, `MANDAR NO WHATSAPP`, `SINAL`, `REVANCHE`, `PLACAR`.
- **Exceção obrigatória de usabilidade:** o **QR Code** (mín. `180×180px`, margem quieta `16px` sobre `#FFFFFF`) e as **4 caixas de código** ficam **sempre retos (`transform: none`)** para leitura instantânea em qualquer câmera.
- **Cores fixas 2P:** P1 = Azul (`--bpr-blue`), P2 = Vermelho (`--bpr-red`), WhatsApp / Sinal Bom = Verde (`--bpr-green`), Destaque `"VOCÊ"` = Amarelo (`--bpr-yellow`).

### Fluxo Completo
1. **Capa (`#title-modal`):** botão `VS AMIGO (2P)` logo abaixo de `MODO TORRE` (`2 CELULARES • MESMO PC • SEM CONTA`).
2. **P1 (Criador — 2 toques, < 4s):** `VS AMIGO` → `CRIAR SALA` → tela instantânea com:
   - **QR Code grande e reto** (para quem está do lado na mesa);
   - **Código falável de 4 letras PT-BR** de dicionário curado (~250 palavras curtas sem acento/ambiguidade/palavrão: `BORA`, `FOGO`, `CAFE`, `PIPA`, `GATO`, `CASA`, `BOLA`...);
   - **Botão gigante verde `MANDAR NO WHATSAPP`** (`?vs=BORA`) + **`COPIAR LINK`** (`✓ LINK COPIADO!`).
3. **P2 (Convidado — 1 ação):**
   - **QR ou Link do WhatsApp:** abre `?vs=BORA` direto no **Portão Express de 1 toque** (`SALA BORA PRONTA! → [▶ TOQUE PARA ENTRAR NA SALA]`), desbloqueando WebAudio e caindo já conectado na **Seleção Simultânea 2P**.
   - **Código falado:** 4 caixinhas grandes estilo Wordle (`[B][O][R][A]`) com auto-entrada na 4ª letra (aceita até colar o link inteiro extraindo o código automaticamente!).
4. **Os 5 Atritos Ocultos Neutralizados:**
   - **WebView hostil (Instagram / TikTok / X):** não bloquear WhatsApp (Chrome Custom Tabs / SFSafariViewController); só mostrar guia visual com seta apontando pros `⋮` / `•••` (*"Abrir no Chrome/Safari"*) + `COPIAR LINK` + `TENTAR AQUI MESMO` quando o WebView for hostil ou `RTCPeerConnection` falhar. Também garantir `safe-area` lateral + `overscroll-behavior: none` contra swipe-back acidental.
   - **Lado P1 vs P2:** **Arena Canônica Compartilhada** (P1 esquerda, P2 direita — **nunca** espelhar a tela do P2, pois `fighter.js` já inverte `facing` dinamicamente e cenários/faixas ficariam invertidos). Matar confusão com selo amarelo **`VOCÊ`** na barra do jogador local + seta flutuante **`▼ VOCÊ`** sobre a cabeça por `2,5s` no Round 1 + dica *"Defesa: puxe pra trás (longe do rival) ou 2 dedos"*.
   - **Seleção Simultânea & Revanche em 1 Toque:** dois cursores (`P1` azul, `P2` vermelho, permitindo Mirror Match com contorno/tom alternativo no P2); contagem rápida de `1,5s` quando ambos clicam `PRONTO!`; placar vivo da sessão (`P1 2 × 1 P2`); pós-luta sobre a pose limpa SF2 com `↻ REVANCHE` (`< 0,8s` sem voltar pro elenco) e `★ TROCAR LUTADOR` mantendo a sala aberta + badge pulsante `"AMIGO PEDIU REVANCHE!"`.
   - **Sinal discreto:** 3 barrinhas estilo celular (verde `<60ms` · amarelo `60–140ms` · vermelho `>140ms`), sem números técnicos na arena.
   - **Pausa Cooperativa & Reconexão 15s:** pausar congela ambos mostrando `"SEU AMIGO PAUSOU A LUTA"` (libera `"CHAMAR AMIGO"` após 10s); queda de sinal congela o combate após 2s por até **15s** (`"AGUARDANDO VOLTAR..."` sem ninguém apanhar de graça) e, ao voltar, dá contagem **`3... 2... 1... LUTEM!`**.
   - **Sem Internet (`!navigator.onLine`):** promove automaticamente **`2 JOGADORES NO MESMO APARELHO`** (Teclado dividido no PC ou 2 controles Bluetooth/USB no PC/TV/Tablet; em celular pequeno sem controle, explica honestamente sem prometer split-touch apertado).

---

## 5. Auditoria do Motor Real & Arquitetura de Netcode (`src/`)

### 5.1. O Que Hoje Bloqueia P2 Humano no Código Atual
O motor atual (`src/main.js` 6.815 linhas) é acoplado a `hero` (protagonista) vs `dummy` (alvo/IA):
- **Instância & Estados:** `hero` tem `1000 HP / 100 meter` + `updateHero()` (`fighter.js:595`), enquanto `dummy` tem `2400 HP / 0 meter` + `updateDummy()` (`fighter.js:936`).
- **Colisão & Dano assimétricos:** `registerHitOnDummy` (`main.js:1488`) chama `dummy.receiveHit()` completo; já `applyDamageToHero` (`main.js:1909`) não chama `hero.receiveHit()`, trava HP em `Math.max(1, ...)` (`1932` — imortalidade!), dá auto-parry sem blockstun/low-high (`1924-1931`) e só testa hitbox inimigo dentro do bloco da IA (`2476-2486`).
- **Singletons P1-Only:** `state.projectiles` ignora `p.owner` (`main.js:3348`); `delayedProj`, `opticBeam`, `crowdRush`, `lulySuper`, `rosterSuper`, `burkaTrap`, `burn`, `combo`, `maryActive`/`maryExit` e `explode` são singletons assumindo `hero` atacante e `dummy` vítima; HUD (`renderer.js:4833, 4895`) só desenha barra de Super e combo counter para P1.
- **`SAI QUEBRANDO!!` e `anti-defeat`:** `breaker.p2` roda por `Math.random()` (`main.js:1624`) com cura 30% vs 50% de P1; `anti-defeat` (`1932, 1960, 2398`) precisa ser desligado em `mode === 'versus'`.
- **`src/input.js`:** P1 consome simultaneamente WASD **e** Setas (`195-198`), o Gamepad captura apenas o 1º controle conectado (`602`) num `rAF` paralelo (`655`), e `KeyT` da Mary fica fora do `InputController` (`main.js:6807`).

### 5.2. Auditoria de Determinismo (`127` chamadas de `Math.random()` no `src/`)
- **Excelente notícia:** fora IA (`42`), `updateDummy` (`2`), `anti-defeat` (`1`), `arcade` (`1`) e partículas/áudio puramente visuais (~`76`), **toda a física, hitboxes, frame data e dano do PvP já têm ZERO `Math.random()`**.
- Os únicos **5 pontos** que tocam estado em `stepSimulation` são `main.js:1624` (breaker RNG do bot — desligado no VS) e `main.js:1142, 1151, 1156-1162` (sorteio de variante de projétil em `spawnProjectileFromPool` — trivial de trocar por PRNG `mulberry32` seeded com `matchSeed`).

### 5.3. Escolha do Netcode: Delay-Based Lockstep Determinístico → Rollback (Fase 3)

| Opção | Pacote / Banda | Wi-Fi / Hotspot (5–15ms) | 4G BR (50–120ms) | Esforço neste codebase | Veredito |
|---|---|---|---|---|---|
| **A. Host-Authoritative + Snapshot** | ~180–280 B/f + event ring (~120 kbps) | P1 0f · P2 2–3f | **P1 0f · P2 5–10f (injusto!)** | Alto e **descartável** (serializar 4 motores de Super + `EXPLODE!` + áudio/VFX) | **Não recomendada** |
| **B. Delay-Based Lockstep Determinístico** | **4–12 B/f** com redundância 4f (**< 4 kbps**) | **1–2f simétrico (sensação local!)** | 3–5f simétrico (justo entre amigos) | **Menor custo líquido pós-simetria** · 100% reaproveitado no Rollback | **ESCOLHIDA para v1 do VS** |
| **C. Rollback (GGPO-lite)** | 8–16 B/f (< 8 kbps) | 0–1f | **1–2f + rollback visual** | Muito alto na v1 (exige desacoplar 100% áudio/VFX/DOM de `stepSimulation`) | **Fase 3 (evolução limpa da B)** |

---

## 6. Roadmap Pragmático em 3 Fases + Os 5 Pré-Requisitos de Código

### Os 5 Pré-Requisitos Obrigatórios no Código (Antes de Abrir Rede)
1. **Simetria P1↔P2 no combate:** unificar `updateHero`/`updateDummy` em `updateFighter(inputFrame, opponent, simFrame, callbacks)` (1000 HP iguais, sem recarga passiva de barra no VS); substituir `registerHitOnDummy` + `applyDamageToHero` por um único `resolveHit(attacker, defender, ...)` com trade simultâneo, defesa high/low simétrica, `ROLL` simétrico em `resolvePushboxes()` (`main.js:1850`), `SAI QUEBRANDO!!` simétrico por input e `anti-defeat` desligado no VS.
2. **Eliminar Singletons P1-Only:** respeitar `p.owner` em `main.js:3348`; mover `delayedProj`, `burkaTrap`, `burn`, `combo`, `hatThrown`, `burkaThrown`, `maryActive`/`maryExit` para cada lutador; adicionar `attackerIdx`/`defenderIdx` nos 4 motores de Super, `EXPLODE!` e vitória (com placar MD3 `rounds: [0, 0]` e HUD de Super/Combo para P2 em `renderer.js:4833, 4895`).
3. **`InputFrame` de 16 bits (`Uint16`) + `src/input.js` Multi-Player:** bitmask (`U,D,L,R, LP,HP,LK,HK,SP,SUPER, GUARD,ROLL, DASH_L,DASH_R, MARY_TAG, AUTO_CHAIN`), separar P1 (`WASD + UIOJKL` + Gamepad 0 + Touch) e P2 (`Setas + Numpad/N,M,.,;` + Gamepad 1), mover poll de Gamepad para o tick da simulação e incluir `MARY_TAG` / `EXPLODE` no `InputFrame`.
4. **Determinismo Estrito + Teste de Replay:** substituir os 5 `Math.random()` de `spawnProjectileFromPool` por `mulberry32(matchSeed)`; tirar toda escrita de DOM (`maryDockEl`, `explodePrompt`, `updateSuperReadyUI`) de dentro de `stepSimulation()` para `syncHudDOM(state)` pós-tick; adicionar `computeSimChecksum(state)` (FNV-1a) e teste Node de 2.000 frames exigindo **checksum 100% idêntico** entre duas instâncias.
5. **Isolar Fronteira `stepSimulation(inP1, inP2)` + Lazy Load de Assets:** agrupar estado de simulação em `simState` separado de UI/partículas e quebrar o boot de 94 MB em carregamento sob demanda (`< 8–12 MB` na abertura) para o convite de WhatsApp converter no 4G brasileiro.

### Fases de Entrega
- **Fase 1 — Simetria + VS Local no Mesmo Aparelho (Teclado dividido + 2 Controles Bluetooth/USB):** entrega imediata com custo zero de servidor, valida 100% do gameplay 2P (balanceamento, Supers espelhados, Mary, `EXPLODE!`, `QUEBRA TUDO!!`, revanches) sem misturar bugs de rede com bugs de luta.
- **Fase 2 — `VS AMIGO` Online/Wi-Fi Unificado (WebRTC Lockstep + Cloudflare Worker/DO Free + TURN 1 TB Free + UX QR/Código 4 letras/WhatsApp):** resolve lado a lado (2–8 ms em Wi-Fi/Hotspot) e à distância (99%+ no 4G/CGNAT brasileiro) num único botão, unindo Android + iPhone + PC sem app e ativando o motor viral orgânico no WhatsApp/X.
- **Fase 3 (Pós-validação) — Rollback Netcode (GGPO-lite) + Modo "Rei da Mesa" (3+ amigos no mesmo link):** evolução direta sobre a mesma base da Fase 2 para partidas competitivas no 4G e jogatinas de grupo no churrasco/WhatsApp.
