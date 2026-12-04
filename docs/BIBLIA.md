# Bora Pra Rua — Bíblia Viva do Projeto (v0.9.4)

## 1. Visão Geral e Engenharia Zero-GC (Anti-Crash Mobile)
- **Nome:** **Bora Pra Rua** (`https://rafa.pro.br/boraprarua/`).
- **Filosofia:** Fluidez absoluta a 60 Hz, visual 100% chapado (*cel-shaded / Game Boy / Arcade*, zero gradientes), conforto ocular calibrado por neurociência visual (zero `#000000` e zero `#ffffff` absolutos) e arquitetura **carrega tudo e reutiliza** (*Object Pooling* de partículas/projéteis, samples reais CC0 decodificados uma única vez em `AudioBuffer`, BGM em streaming leve, cenário estático WebP de 71 KB com micro-animações leves, zero `ctx.clip()` por frame, DPR limitado e pausa automática em aba oculta).

## 1.0 Identidade Oficial de Combate & Console — Bora Pra Rua (04/12/2026)
- **Carcaça Física Game Boy Horizontal (Aprovada e Fechada — `v0.9.4`):**
  - Telinha central `65%` com chanfro físico para dentro (`17.5%` de carcaça de cada lado), bezel chumbo DMG com listras vinho/marinho, LED `BATT` e fendas de alto-falante.
  - **Toggle `☀ DIA` (Cinza-Sálvia Lavado `#c5cac1`) ↔ `🌙 NOITE` (Grafite-Sálvia Opaco `#262b29`)** salvo em `localStorage`.
  - **Controles "impressos no plástico":** D-Pad Nintendo grafite fosco + 6 botões coloridos em tom pastel fosco realista com cova na cor da carcaça; teclas superiores físicas de borracha estilo `SELECT / START` (zero cara de SaaS).
  - **Responsividade Tablet (padrão VAIO TL10 `2000×1200` / `1600×960`, 5:3):** câmera à prova de corte enquadrando sempre os dois lutadores + telinha panorâmica (`height: min(calc(100dvh - 16px), 44vw)`) + controles em `clamp()`.
  - **Editor Livre:** modo agrupado **`6 BOTÕES`** para escalar e mover toda a grade de botões junta mantendo o D-Pad independente.
- **Tempo de Round:** **90 segundos** (`90`→`00`, 60 Hz fixos; pausa durante abertura e Super Freeze).
- **Abertura de Round (estilo *Street Fighter Alpha 3*):**
  1. Em `< 3s` (`2.6s`): entra o letreiro cortante **`BORA`** / **`pra`** *(menor, no meio)* / **`RUA`**.
  2. Logo em seguida (`2.0s`): explode a call to action **`LUTAR!`** liberando os controles e iniciando o relógio de `90s`.
- **Trilha Sonora BGM Aleatória:** `rage-against-it-all.mp3` e `rage-against-it-all-2.mp3` sorteadas a cada entrada via streaming leve com *Audio Ducking* automático.
- **Vocabulário Oficial do Jogo:**
  - **Especiais:** **`RAJADÃO`**
  - **Finalizações (*Fatalities*):** **`EXPLODE`**
  - **Escala oficial de Hits:**
    - `1 hit`: **TOMA**
    - `2 hits`: **MELHORE**
    - `3 hits`: **TRIPLO**
    - `4 hits`: **QUATRÃO**
    - `5 hits`: **COMBO**
    - `6 hits`: **6 É TRUCO**
    - `7 hits`: **MORRE DESGRAÇA**
    - `8 hits`: **INFERNO**
    - `9+ hits`: **BRUTAL**
- **Boneco Padrão / Manequim Base (Aprovado em `teste-anatomia.html`):** proporções *mo.co* (~6 cabeças, pernas longas firmes sem abrir pros lados, mãos angulares e pés/tênis marcados) em postura 3/4 *Mortal Kombat* (tronco aberto pra câmera + rosto virado de lado), lógica de bolas de sinuca no balão com **contorno externo único** e **zero strokes internos**.
- **Primeiro Lutador Personalizado:** **Gostoso da Paulista** (balaclava vermelha com ponta em V + óculos escuros + tronco sem camisa bronzeado + calça cinza com faixa lateral + tênis branco com recorte azul royal). Próximo passo: portar este corpo e suas poses para dentro de `src/renderer.js`.

## 1.1 Cenário Brazilcore, Camada Acetato (Fiona Staples) & Áudio Real de Luta (v0.6)
- **Cenário "Barzinho de Esquina" (`assets/stage-barzinho.webp`, 71 KB) + Camada Acetato (`139 KB` no total):**
  - Torcida esquerda (seleção verde/amarela) e direita (vermelha com estrela branca) e **cachorro caramelo brasileiro** no estilo Fiona Staples (*Saga*), firmes no chão sem pular nas colisões (apenas respiração e 1 braço/rabo articulado).
  - **Mesa de Bar (`assets/bar-table.webp`, 16 KB)** com garrafa de cerveja 600ml, dois copos americanos e pratinho de bolinhos de feijoada — **chacoalha, trepida e espirra espuma** a cada golpe pesado, *Ground Slam* e *Optic Blast*!
- **Elenco & Sistema de Templates `RAGE` (100% autoral, zero plágio):**
  - **TRAL** (lutador padrão vermelho no balão): Especial **`RAGE AGAINST IT ALL!!`** → **`MEGA RAGE FINISH!!`** (48 hits + sucção + metamorfose).
  - **BIRO** (oponente de treino cinza-ardósia).
  - **BIBI** *(planejada para o elenco — lutadora de burca)*: Especial **`RAGE AGAINST MEN!!`** → **`MEGA RAGE FINISH!!`**.
- **Hero TRAL — Fall Guy Autoral no Estilo Balão (estética AFK Journey + Supercell, stroke só por fora):**
  - Corpo de feijão gordinho contínuo sem linhas pretas internas colidindo, rostinho autoral simpático (olhos arregalados no RAGE!), **mão fechada morfa** e **pé morfo** que **crescem conforme a potência (Fraco → Médio → Forte gigante!)**, sem traços coloridos de smear por cima dos golpes.
- **Áudio Real de Luta CC0 (`assets/sfx/`, 31 `.ogg` Mono 44.1 kHz, ~216 KB):**
  - Socos e pancadas reais (`37 hits/punches` by Independent.nu — OpenGameArt CC0), cortes marciais (`Swishes Sound Pack` & `Battle Sound Effects` CC0), raio contínuo do *Optic Blast* (`Laser Beam` CC0), explosões e efeitos (`50 CC0 Sci-Fi/Retro SFX`) + passos/UI Kenney CC0.
- **Motor `AudioManager` Zero-GC (`src/audio.js`):**
  - **29 SFX reais CC0 1.0 Public Domain em `.ogg` Mono 44.1 kHz (~180 KB no total)** provenientes dos pacotes **Kenney Impact Sounds, RPG Audio, Sci-Fi Sounds e Interface Sounds (CC0)** — cobrindo movimentação completa (passos, dash/rolamento, pulo, aterrissagem, knockdown, levantar), 4 níveis de *whoosh*, 5 tipos de impacto + *Launcher* e *Ground Slam*, 3 níveis de defesa, especiais e interface.
  - **Pool fixo de 12 canais (`GainNode` + `StereoPannerNode`)** pré-alocados no `unlock()`, com *panning* espacial suave acompanhando a posição `x` dos lutadores na arena.
  - **Barramento Master calibrado:** `sfxBus (0.75)` + `bgmBus (0.45)` passando por `DynamicsCompressorNode` (Limiter anti-clipping) + **Audio Ducking automático** no canal BGM durante `Hyper Flash`, impactos pesados e `K.O.`.
  - **Micro-variação algorítmica:** pitch contínuo (`0.93–1.07`) + volume (`0.90–1.00`) para combos naturais sem fadiga auditiva.
  - **Slots de Vozes & Locução prontos:** mapeados para gravações autorais seguindo [docs/ROTEIRO-VOZES.md](ROTEIRO-VOZES.md).

## 2. Controles Realistas SNES/Arcade + Editor Livre (2 Presets)
- **Botões físicos 100% chapados (sem gradientes):** D-pad SNES com ranhuras táteis, base 3D sólida e vibração diferenciada (`20ms` cardeais / `8ms` diagonais) + botões estilo Super Famicom/Arcade que afundam fisicamente ao toque.
- **Editor Livre (`EDITAR`):** arraste cada botão individualmente para qualquer ponto da tela, ajuste tamanho (`65%–155%`) e opacidade (`45%–100%`) e salve automaticamente no aparelho (`localStorage`).
- **2 Presets prontos:**
  1. **`ARCADE MvC2`:** 6 botões clássicos (`LP`, `HP`, `SP` / `LK`, `HK`, `★ HYPER` de 1 toque).
  2. **`KOF ALLSTAR`:** botão gigante `ATK` âncora no polegar (cadeia automática até Launcher), 3 Skills em arco (`S1 Hadou`, `S2 Forte`, `S3 Subir`), `DEF/ROLAR` (toque = Rolamento KOF com rastro; segurar = Guarda) e `★ HYPER` no alto.
- **Defesa Híbrida:** segurar para trás no D-pad OU 2 dedos livres na arena (e botão `DEF/ROLAR` no preset KOFAS).

## 3. Sistema de Combos (Nível Marvel vs. Capcom 2)
- **Auto-Escala Fraco → Médio:**
  - `LP` (1º toque = Soco Fraco) → `LP` (2º toque = **Soco Médio `MP`**).
  - `LK` (1º toque = Chute Fraco) → `LK` (2º toque = **Chute Médio `MK`**).
- **Magic Series + Launcher + Air Rave:**
  - Encadeia `LP → MP → LK → MK → HP → Launcher (↓+HP ou HK)`.
  - Ao acertar o **Launcher**, o dummy sobe alto no céu e a câmera acompanha! Aperte **Cima** para **Super Jump** e continue batendo no alto (`AIR_LP → AIR_MP → AIR_LK → AIR_MK → AIR_HP/HK Air Slam` com **Ground Bounce** ou **Air Hadouken / Air Hyper**!).
- **Hyper Combo Drama (`★ HYPER`):** congelamento dramático, **troca total do fundo** para a *Hyper Dimension* cel-shaded giratória com faixas de velocidade, fanfarra arcade, chuva de 6 hits e **HYPER RELLIK FINISH!!**
