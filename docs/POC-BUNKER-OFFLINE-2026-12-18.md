# Guia da Bancada de Teste — Modo Bunker 100% Offline (`tools/bunker-poc/`)

- **Data:** 18/12/2026
- **Branch:** `beta-torre`
- **Arquivos criados (100% isolados, zero alteração no jogo principal):**
  - `tools/bunker-poc/index.html` — Página interativa do teste ("Cabo Link Sem Fio" + Benchmark 60 Hz + Teste Tátil + Laudo copiável).
  - `tools/bunker-poc/sdp-codec.js` — Compactador binário de SDP DataChannel-only + codificação **Base45 (RFC 9285)**. Comprime um SDP de ~2.000 bytes para **~71–87 bytes binários (~107–131 chars Base45 = QR Versão 5–6 super gordo)**, legível em `< 0,3s`.
  - `tools/bunker-poc/sw.js` — Service Worker **Cache-First estrito** (escopo isolado em `/tools/bunker-poc/`) para abrir em **Modo Avião / Hotspot sem internet** sem pendurar tentando DNS.
  - `tools/bunker-poc/vendor/qrcode.min.js` (MIT, 21 KB) + `tools/bunker-poc/vendor/jsQR.min.js` (Apache-2.0, 128 KB) — **zero CDN**, funciona offline no **iPhone Safari** (que não tem `BarcodeDetector`) e no **Android Chrome**.

---

## 1. Objetivo deste Teste de 10 Minutos

Provar **em hardware real** (seus celulares em **Modo Avião + Hotspot**, sem internet e sem servidor externo) qual das duas arquiteturas de Bunker 2P devemos integrar no *Bora Pra Rua*:

- **Caminho A — PWA "Cabo Link Sem Fio" (2 QRs Base45 + WebRTC DataChannel UDP `iceServers: []`):** zero app, zero loja, 100% navegador.
- **Caminho B — APK Android "Fliperama Ambulante" (Host na porta `:8080` + WebSocket `TCP_NODELAY` + 1 único QR):** só 1 Android precisa do APK; qualquer amigo (iPhone ou Android, mesmo sem ter o jogo!) entra no Hotspot, lê 1 QR na câmera nativa e joga direto no Safari/Chrome.

---

## 2. Como Preparar os 2 Celulares (Antes de Entrar no "Bunker")

> [!IMPORTANT]
> **Por que carregar 1 vez via HTTPS antes de desligar a internet?**
> Chrome e Safari só liberam a **câmera (`getUserMedia`)** e o **Service Worker offline** em páginas **HTTPS** (ou `localhost`). Em `http://192.168.x.x`, o celular bloqueia a câmera por segurança.
> **Como abrir via HTTPS facilmente:**
> - **Opção 1 (mais fácil):** depois de dar push na `main` (ou numa branch de Pages), abrir **`https://boraprarua.games/tools/bunker-poc/`** 1 vez nos dois celulares.
> - **Opção 2 (da sua máquina local com túnel HTTPS rápido):** subir `python3 -m http.server 8080` na raiz do repo + abrir um túnel temporário (`cloudflared tunnel --url http://127.0.0.1:8080` ou `ngrok http 8080`) **apenas 1 vez** para os dois celulares carregarem a página e gravarem o cache offline. Depois pode matar o túnel e desligar o Wi-Fi/4G!

### Checklist Pré-Voo (2 minutos)
1. Abra `.../tools/bunker-poc/` no **Celular A (Android)** e no **Celular B (Android ou iPhone)**.
2. Confirme nos dois que o selo do topo ficou verde: **`CACHE BUNKER: PRONTO (5 ARQS)`** *(se aparecer "RECARREGUE 1X", dê 1 reload)*.
3. **No iPhone (opcional mas recomendado para o Teste 4):** toque em *Compartilhar → Adicionar à Tela de Início*.
4. **Agora desligue o mundo (entre no Bunker!):**
   - **Celular A (Android — Host):** ligue o **Modo Avião** → em seguida ligue o **Roteador Wi-Fi (Hotspot / Ponto de Acesso)** *(Android liga o Hotspot mesmo em Modo Avião e sem chip!)*.
   - **Celular B (Android ou iPhone — Convidado):** ligue o **Modo Avião** → ligue só o **Wi-Fi** → conecte no Hotspot do Celular A → se aparecer *"Esta rede não tem acesso à internet"*, toque em **MANTER CONEXÃO / USAR SEM INTERNET**.
5. Abra a página em cache nos dois celulares (o selo do topo deve mostrar **`REDE: OFFLINE (MODO AVIÃO)`**).

---

## 3. Como Executar o Ritual do "Cabo Link Sem Fio"

1. **Celular A (Host):** toque em **`1 · CRIAR ARENA (P1)`**.
   - Aceite a permissão da câmera *(o teste mantém a câmera ativa durante o ICE gathering de propósito — é o truque da spec W3C que faz Chrome e Safari revelarem o IPv4 real `192.168.x.x` em vez de mascarar como `.local`)*.
   - Em ~1 segundo aparece o **QR AZUL gordo** (Versão 5–6) + o diagnóstico de candidatos (`192.168.x.1:porta` e tamanho em bytes).
2. **Celular B (Convidado):** toque em **`2 · ENTRAR (P2)`**.
   - Aceite a câmera → aponte para o **QR AZUL** do Celular A.
   - Em `< 0,5s` o Celular B dá um **BIP!** alto, vibra e vira automaticamente para o **QR AMARELO** *(não precisa apertar mais nada no P2!)*.
3. **Celular A (Host):** ao ouvir o **BIP!** do amigo, toque no botão amarelo **`📷 AMIGO BIPOU? LER QR AMARELO DO P2 →`** e aponte para o **QR AMARELO** do Celular B.
4. Em ~0,5s os dois celulares tocam o **sino arcade** e entram juntos na tela **`★ CABO LINK CONECTADO (ZERO INTERNET)!`**.
5. **Teste Tátil + Benchmark 60 Hz:**
   - Aperte **`👊 SOCO`** e **`🦶 CHUTE`** para sentir o tempo de resposta na mão.
   - Toque em **`⚡ TESTE 10s (600 PKT)`** (ou **`⚡ ESTRESSE 60s`**) — dispara pacotes binários de **14 bytes** a cada **16,67 ms** (idêntico ao `InputFrame` do *Bora Pra Rua*) e gera o veredito automático + botão **`📋 COPIAR LAUDO`**.

---

## 4. Os 5 Testes Físicos (10 Minutos) & Ficha de Resultado

Preencha abaixo conforme for rodando na bancada:

| Teste | Cenário (Tudo em Modo Avião, exceto T3) | O que observar | Passou? | `p50 / p95 / p99` (ms) | Perda (%) | Candidato (`IPv4` ou `.local`) |
|---|---|---|---|---|---|---|
| **T1** | **Android (Hotspot) ↔ Android** | Offer gera `192.168.x.1`? Conecta em `<3s`? | `[ ]` | | | |
| **T2** | **Android (Hotspot) ↔ iPhone Safari** *(decisivo!)* | iPhone lê QR Azul via `jsQR`, revela IPv4 e abre DataChannel? | `[ ]` | | | |
| **T3** | **T1 ou T2 com 4G LIGADO no Guest** | Android/iOS mantém o DataChannel no Wi-Fi sem sequestrar pro 4G? | `[ ]` | | | |
| **T4** | **iPhone pela Tela de Início (PWA Standalone)** | Câmera e permissão "Rede Local" funcionam fora da aba do Safari? | `[ ]` | | | |
| **T5** | **Plano B (`:8080`) no Android Host** *(Termux `python3 -m http.server 8080`)* | Celular B abre `http://192.168.x.1:8080` em `<200ms`? | `[ ]` | *(N/A)* | *(N/A)* | *(HTTP LAN)* |

> **Nota sobre T1/T2 — Se o botão "Candidatos Host" mostrar `NENHUM CANDIDATO!` ou `SÓ mDNS (.local)`:**
> Isso significa que aquela ROM Android ocultou a interface `ap0`/`swlan0` do navegador ou bloqueou o IPv4 no Hotspot — exatamente a descoberta de ouro que economiza semanas de trabalho! Se isso acontecer e **T5 passar**, o **Caminho B (APK Fliperama Ambulante :8080)** é imediatamente o vencedor.

---

## 5. Critério Objetivo de Decisão (O Que Fazer Com o Resultado)

- **🟢 VERDE (`T1` e `T2` com `p95 ≤ 16 ms`, `p99 ≤ 28 ms`, perda `< 1%`):**
  - Construímos o **Caminho A (Cabo Link Sem Fio 2 QRs Base45 + Lockstep 1–2f)** direto na PWA do *Bora Pra Rua*!
- **🟡 AMARELO (`p95` entre `16–28 ms` ou falha só em T3 com 4G ligado):**
  - Funciona muito bem em Lockstep `2f`, com aviso claro na UI (*"Desligue os Dados Móveis ou toque em Manter Wi-Fi"*).
- **🔴 VERMELHO (`T1` ou `T2` não conecta por bloqueio de Hotspot/OEM/mDNS, ou `p95 > 28 ms`, mas `T5` passa liso):**
  - Pulamos o WebRTC QR e vamos direto para o **Caminho B (APK Android "Fliperama Ambulante" :8080 + 1 único QR)** — que ainda entrega a mágica de qualquer amigo de iPhone jogar sem internet e sem nunca ter baixado o jogo!

---

## 6. Validação Prévia Automatizada (Antes do Teste nos Seus Celulares)

Antes de publicar esta PoC na `beta-torre`, rodamos uma verificação automatizada em Google Chrome real (2 abas independentes P1 ↔ P2 com `iceServers: []`, leitura pixel-a-pixel dos dois QRs gerados via `jsQR`, teste tátil e benchmark real de 600 pacotes × 14 bytes a 60 Hz):
- **QR Azul (Offer):** `71 bytes` binários → `107 caracteres` Base45 (**QR Versão 5**, decodificado 100% exato por `jsQR`).
- **QR Amarelo (Answer):** `71 bytes` binários → `107 caracteres` Base45 (**QR Versão 5**, decodificado 100% exato por `jsQR`).
- **Conexão & Cache Offline:** `IPv4 LAN Direto` aberto 100% sem servidor (`iceServers: []`), `CACHE BUNKER: PRONTO (5 ARQS)`, **0 erros JS** e **0 requisições externas**.
- **Benchmark 60 Hz (600 pacotes de 14 B):** `p50 = 0,7 ms` · `p95 = 3,8 ms` · `p99 = 8,5 ms` · `jitter = 1,0 ms` · **`0,00%` perda** · soco tátil confirmado (`🟢 VERDE`).
- **Próximo passo:** rodar a ficha **T1–T5** nos seus aparelhos físicos (onde entram rádio Wi-Fi real, Hotspot OEM Android e iOS Safari de verdade) e copiar o laudo pelo botão **`📋 COPIAR LAUDO`**!
