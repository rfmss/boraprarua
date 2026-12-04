# Continuidade — Bora Pra Rua

Guia rápido de retomada para qualquer nova sessão de trabalho no repositório **`rfmss/boraprarua`** (`/workspaces/boraprarua`).

- **Site publicado (GitHub Pages):** `https://rafa.pro.br/boraprarua/`
- **Laboratório do Personagem:** `https://rafa.pro.br/boraprarua/teste-anatomia.html`
- **Push para `rfmss/boraprarua` dentro deste Codespace:** o `GITHUB_TOKEN` padrão do container pertence ao repo `escrevaral`; usar a credencial OAuth do `gh` via:
  ```bash
  GIT_TERMINAL_PROMPT=0 git -C /workspaces/boraprarua -c credential.helper= -c credential.helper='!env -u GITHUB_TOKEN gh auth git-credential' push origin main
  ```

## Estado Fechado e Aprovado (04/12/2026 — `v0.9.8`)

1. **Identidade & Migração:**
   - Jogo rebatizado para **Bora Pra Rua** e migrado de `rellikfight` para `rfmss/boraprarua`.
   - **Tempo de Round:** **90s** (`ROUND_TIME_SECONDS = 90` em `src/constants.js`), placar central com alerta nos últimos 10s, `TIME OVER!` e botão `↻ 90s`.
   - **Abertura de Round (estilo *Street Fighter Alpha 3*):** `< 3s` (`2.6s`) letreiro diagonal **`BORA`** / **`pra`** *(menor, no meio)* / **`RUA`** → `2.0s` call to action **`LUTAR!`** liberando a arena e o relógio de `90s`.
   - **Nomenclatura Oficial:**
     - Especiais: **`RAJADÃO`**
     - Finalizações (*Fatalities*): **`EXPLODE`**
     - Escala oficial de Hits (`getComboTitle` em `src/main.js`):
       - `1`: **TOMA** | `2`: **MELHORE** | `3`: **TRIPLO** | `4`: **QUATRÃO** | `5`: **COMBO** | `6`: **6 É TRUCO** | `7`: **MORRE DESGRAÇA** | `8`: **INFERNO** | `9+`: **BRUTAL**

2. **Carcaça Física Game Boy Horizontal & Editor Livre (`v0.9.5`):**
   - **Zero tela preta, zero `#000000` e zero `#ffffff` absolutos** (neurociência visual calibrada pelo contraste suave do E-Ink do Escrevaral).
   - **Toggle `☀ DIA` ↔ `🌙 NOITE`** salvo em `localStorage` (`bpr_gb_theme`): Cinza-Sálvia Lavado (`#c5cac1`) ↔ Grafite-Sálvia Noturno Opaco (`#262b29`).
   - **Telinha central ampliada no Tablet VAIO TL10 (`5:3` / `16:10`):** `@media (max-aspect-ratio: 18/10) and (min-width: 820px)` sobe para `width: 70%` e `height: min(calc(100dvh - 20px), 52vw)` (+27% de área visível no tablet, preservando celular 20:9 em 65%/44vw e câmera à prova de corte).
   - **Editor Livre Blindado (`src/hud-editor.js`):** fluxo transacional com snapshot ao abrir, botão **`CANCELAR`** (e `Escape` / fechar `EDITAR` sem sobrescrever), **`SALVAR PADRÃO`** que fixa o estado atual como padrão persistente por preset (`customByPreset`), proteção contra reset ao clicar no preset ativo e **`RESETAR` em 2 toques** (`CONFIRMAR RESET?`), além do modo agrupado **`6 BOTÕES`**.

3. **Áudio & Trilha Sonora (`v0.9.5`):**
   - **BGM Aleatória por entrada:** `assets/bgm/rage-against-it-all.mp3` e `assets/bgm/rage-against-it-all-2.mp3` em streaming leve (`HTMLAudioElement` → `bgmBus` com *Audio Ducking* e pausa automática ao ocultar aba/desligar `SOM`).
   - **32 SFX reais equalizados e normalizados** (OGG Vorbis 44.1kHz Mono, `highpass=45Hz`, RMS padronizado por categoria e true-peak limiter `-1.5 dB` — zero clipping, zero sobressalto): novos sons cinematográficos de Poder (`SP`/Hadouken), Especial (`★`/Rajadão com laser + trovão), socos, chutes, defesa, queda e `ui_time_over.ogg`.

4. **Lutadores & Especial `FAZ O L` (`v0.9.7` — `src/character-rig.js`, `src/renderer.js`):**
   - **Molde Base "Funko Pop" (meio-termo Mo.co × Mega Man — `CharacterRigRenderer`, Zero-GC):** 3 buffers offscreen pré-alocados, contorno externo único (`#22121f`), zero strokes internos (`source-atop`), pulo em bolinha giratória estilo MK, agachar plástico em mola e **exagero elástico estilo Mega Man nos combos** (mãos/tapão e pés/chutão crescendo dinamicamente com o combo!).
   - **`GOSTOSO DA PAULISTA` (`hero`) & `BIRO` (`dummy`):** mesma biologia base estilo Funko Pop trocando apenas a ficha declarativa de skin/roupas/acessórios (`CHARACTER_SKINS`).
   - **Especial `FAZ O L` (estilo Tron Bonne *Lunch Rush* + Ponto de Ônibus da Paulista):** entra o Ponto de Ônibus moderno no fundo, Gostoso da Paulista sobe na marquise erguendo o sinal de **"L"** numa mão e tremulando a **Bandeira da Palestina** na outra, com narração estilo WWE (`special_fazol_wwe.ogg`) + coro (`special_fazol_crowd.ogg`) + balões `"FREE PALESTINE!"`, enquanto a multidão (1 sprite único pré-renderizado `crowdStripBuf` + 3 corredores animados ao vivo na ponta/meio/final + 3 bandeiras tremulando = ultra leve em RAM!) atravessa atropelando o oponente em até 24 hits; ao terminar, ele desce de volta à calçada.
   - **Especial antigo (`SUPER_OPTIC_BLAST` / Mega Optic Blast):** preservado integralmente em `src/constants.js`, `src/main.js`, `src/renderer.js` e `assets/sfx/special_optic_beam.ogg` para uso em outro personagem futuro.
   - **4 Especiais no Botão `SP` (Rajada — `v0.9.8`):** Neutro+`SP` (Hadouken), `↓+SP` (**Granada/Bomba** explodindo em área nos 2 lados), `→+SP` (**Shoryuken** anti-aéreo com chama no punho) e `←+SP` (**Tatsumaki Senpu-kyaku** giratório 3-hits com redemoinho de vento), todos canceláveis a partir dos normais e canceláveis para o `★ FAZ O L`.

## Próximos Passos ao Retomar

1. **Ajuste fino de poses/alcance em jogo real no VAIO TL10** (conferir silhueta, proporção no palco e sons equalizados no tablet).
2. **Sistema de Finalizações (`EXPLODE`):** projetar e implementar a mecânica de *Fatality* do Bora Pra Rua (já temos os SFX pesados/impactos brutos no ZIP de Downloads prontos para curadoria quando entrar o `EXPLODE`!).
3. **Novos lutadores do elenco (`BIBI` e próximos)** reaproveitando `CHARACTER_SKINS` em `src/character-rig.js`.
