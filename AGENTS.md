# Continuidade — Bora Pra Rua

Guia rápido de retomada para qualquer nova sessão de trabalho no repositório **`rfmss/boraprarua`** (`/workspaces/boraprarua`).

- **Site publicado (GitHub Pages):** `https://rafa.pro.br/boraprarua/`
- **Laboratório do Personagem:** `https://rafa.pro.br/boraprarua/teste-anatomia.html`
- **Push para `rfmss/boraprarua` dentro deste Codespace:** o `GITHUB_TOKEN` padrão do container pertence ao repo `escrevaral`; usar a credencial OAuth do `gh` via:
  ```bash
  GIT_TERMINAL_PROMPT=0 git -C /workspaces/boraprarua -c credential.helper= -c credential.helper='!env -u GITHUB_TOKEN gh auth git-credential' push origin main
  ```

## Estado Fechado e Aprovado (04/12/2026 — `v0.9.4`)

1. **Identidade & Migração:**
   - Jogo rebatizado para **Bora Pra Rua** e migrado de `rellikfight` para `rfmss/boraprarua`.
   - **Tempo de Round:** **90s** (`ROUND_TIME_SECONDS = 90` em `src/constants.js`), placar central com alerta nos últimos 10s, `TIME OVER!` e botão `↻ 90s`.
   - **Abertura de Round (estilo *Street Fighter Alpha 3*):** `< 3s` (`2.6s`) letreiro diagonal **`BORA`** / **`pra`** *(menor, no meio)* / **`RUA`** → `2.0s` call to action **`LUTAR!`** liberando a arena e o relógio de `90s`.
   - **Nomenclatura Oficial:**
     - Especiais: **`RAJADÃO`**
     - Finalizações (*Fatalities*): **`EXPLODE`**
     - Escala oficial de Hits (`getComboTitle` em `src/main.js`):
       - `1`: **TOMA** | `2`: **MELHORE** | `3`: **TRIPLO** | `4`: **QUATRÃO** | `5`: **COMBO** | `6`: **6 É TRUCO** | `7`: **MORRE DESGRAÇA** | `8`: **INFERNO** | `9+`: **BRUTAL**

2. **Carcaça Física Game Boy Horizontal (APROVADA E FECHADA — `v0.9.4`):**
   - **Zero tela preta, zero `#000000` e zero `#ffffff` absolutos** (neurociência visual calibrada pelo contraste suave do E-Ink do Escrevaral).
   - **Toggle `☀ DIA` ↔ `🌙 NOITE`** salvo em `localStorage` (`bpr_gb_theme`): Cinza-Sálvia Lavado (`#c5cac1`) ↔ Grafite-Sálvia Noturno Opaco (`#262b29`).
   - **Telinha central `65%`** (`17.5%` de carcaça de cada lado) com chanfro físico para dentro, bezel chumbo DMG, listras vinho/marinho, LED `BATT` e fendas do alto-falante.
   - **Controles "impressos no plástico":** D-Pad grafite fosco Nintendo + 6 botões coloridos em tom pastel fosco realista, cada um com sua própria cova/alojamento na cor da carcaça; teclas superiores em borracha estilo `SELECT / START` (zero cara de SaaS).
   - **Responsividade Tablet (padrão VAIO TL10 `2000×1200` / `1600×960`, 5:3):** câmera à prova de corte (`src/renderer.js`), telinha panorâmica (`height: min(calc(100dvh - 16px), 44vw)`), controles em `clamp()` e `ResizeObserver`.
   - **Editor Livre (`src/hud-editor.js`):** modo agrupado **`6 BOTÕES`** (redimensiona e move toda a grade dos 6 botões junta, mantendo o D-Pad da esquerda independente).

3. **Áudio & Trilha Sonora:**
   - **BGM Aleatória por entrada:** `assets/bgm/rage-against-it-all.mp3` e `assets/bgm/rage-against-it-all-2.mp3` em streaming leve (`HTMLAudioElement` → `bgmBus` com *Audio Ducking* e pausa automática ao ocultar aba/desligar `SOM`).
   - 31 SFX reais CC0 em pool Zero-GC de 12 canais (`src/audio.js`).

4. **Boneco Padrão & Primeiro Lutador (APROVADOS em `teste-anatomia.html`):**
   - **Manequim Padrão:** proporções *mo.co* (~6 cabeças, ref. `docs/refs/ref-moco-manequim-trio.jpg` e `docs/refs/ref-moco-proporcoes.jpg`) em postura 3/4 *Mortal Kombat* (tronco aberto pra câmera + rosto de lado pro oponente), pernas longas firmes sem abrir pros lados, mãos angulares e pés/tênis marcados, **bolas de sinuca dentro de um balão com contorno externo único e zero strokes internos** (`source-atop` em buffers pré-alocados; cada `ellipse()` sempre em `beginPath()` isolado).
   - **Primeiro Lutador Personalizado:** **`GOSTOSO DA PAULISTA`** (ref. `docs/refs/ref-personagem-brasil-mascarado.jpg`) — balaclava vermelha com ponta caindo em V no peito + óculos escuros + tronco sem camisa bronzeado (definição sutil só por sombra cel-shaded) + calça cinza com faixa lateral + tênis branco com recorte azul royal.

## Próximos Passos ao Retomar

1. **Portar o corpo do `GOSTOSO DA PAULISTA` (manequim Mo.co × MK) para dentro da arena (`src/renderer.js`):** substituir o boneco antigo adaptando todas as poses de movimentação e combate (guarda MK, andar, agachar, dash, pulo, Magic Series chão/ar, Launcher, Rajadão e Explode), mantendo Zero-GC e zero strokes internos.
2. **Aplicar o mesmo manequim padrão ao `BIRO`** (com paleta/skin própria) e começar novos lutadores do elenco.
3. **Sistema de Finalizações (`EXPLODE`):** projetar e implementar a mecânica de *Fatality* do Bora Pra Rua.
