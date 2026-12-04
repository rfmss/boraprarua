# Continuidade — Bora Pra Rua

Guia rápido de retomada para qualquer nova sessão de trabalho no repositório **`rfmss/boraprarua`** (`/workspaces/boraprarua`).

- **Site publicado (GitHub Pages):** `https://rafa.pro.br/boraprarua/`
- **Laboratório do Personagem:** `https://rafa.pro.br/boraprarua/teste-anatomia.html`
- **Push para `rfmss/boraprarua` dentro deste Codespace:** o `GITHUB_TOKEN` padrão do container pertence ao repo `escrevaral`; usar a credencial OAuth do `gh` via:
  ```bash
  GIT_TERMINAL_PROMPT=0 git -C /workspaces/boraprarua -c credential.helper= -c credential.helper='!env -u GITHUB_TOKEN gh auth git-credential' push origin main
  ```

## Estado Fechado e Aprovado (04/12/2026 — `v0.9.6`)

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

4. **Lutadores Portados para a Arena (`v0.9.6` — `src/character-rig.js`):**
   - **Motor Mo.co (~6 cabeças) × Postura MK (`CharacterRigRenderer`, Zero-GC):** 3 buffers offscreen pré-alocados, contorno externo único (`#22121f`), zero strokes internos (`source-atop`), IK de 2 ossos e poses completas (guarda MK, andar, agachar, dash/backdash, roll KOF, pulo/super jump, guarda alta/baixa, hitstun, knockdown, Magic Series chão/ar, rasteira, uppercut Launcher, Hadouken e **RAJADÃO** disparando direto dos óculos escuros estilo Ciclope!).
   - **`GOSTOSO DA PAULISTA` (`hero`):** 100% fiel ao modelo aprovado em `teste-anatomia.html` (pele bronzeada, balaclava vermelha em V, óculos escuros que brilham no RAJADÃO, calça cinza com listra lateral e tênis branco/azul royal).
   - **`BIRO` (`dummy`):** portado para o mesmo manequim padrão Mo.co × MK com skin urbana própria (regata cinza-ardósia com faixa dourada, cabelo curto + faixa esportiva, rosto expressivo que reage ao hitstun/defesa, calça grafite e tênis claro/dourado).

## Próximos Passos ao Retomar

1. **Ajuste fino de poses/alcance em jogo real no VAIO TL10** (conferir silhueta, proporção no palco e sons equalizados no tablet).
2. **Sistema de Finalizações (`EXPLODE`):** projetar e implementar a mecânica de *Fatality* do Bora Pra Rua (já temos os SFX pesados/impactos brutos no ZIP de Downloads prontos para curadoria quando entrar o `EXPLODE`!).
3. **Novos lutadores do elenco (`BIBI` e próximos)** reaproveitando `CHARACTER_SKINS` em `src/character-rig.js`.
