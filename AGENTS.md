# Bora Pra Rua — Guia de Continuidade & Regras Ativas

Repositório: **`rfmss/boraprarua`** (branch `main`, publicação direta em `https://boraprarua.games/`).

## Protocolo da Palavra-Chave `bora pra rua`

Quando o autor disser **`bora pra rua`** (mesmo sem contexto extra, em qualquer máquina ou chat):
1. Rode `git pull --ff-only origin main`.
2. Leia [`HANDOFF.md`](HANDOFF.md) e [`docs/prompts/FILA-SPRITES-ELENCO.md`](docs/prompts/FILA-SPRITES-ELENCO.md).
3. Mostre um resumo de 5–6 linhas do estado atual e dos 3 próximos passos naturais, incluindo sempre o lembrete do **Painel de Opiniões** (`https://boraprarua.games/painel-dev.html` / [`docs/PAINEL-OPINIOES.md`](docs/PAINEL-OPINIOES.md)) pra conferir pedidos e bugs da Oficina do Beta, perguntando qual puxar (ou execute direto se o autor já trouxe uma folha/pedido).

## Regras Vivas do Projeto (Nunca Quebrar)

1. **Identidade & Nomenclatura:** Round de `90s` (`ROUND_TIME_SECONDS = 90`), Vitória Garantida contra o Biro (o Biro nunca vence, inclusive no `TIME OVER!`), Especiais = **`RAJADÃO`**, Finalizações = **`EXPLODE`**, escala oficial de hits em `getComboTitle()` (`src/main.js`).
2. **Estética & Contraste:** Carcaça física Game Boy (`☀ DIA` / `🌙 NOITE`, paisagem + retrato vertical jogável) sem `#000000` nem `#ffffff` absolutos. Menus, cards, HUD, floats e bubbles na **Bíblia 3D Extrudada** sem contorno generalizado (sem modais escuros tampando a cena), seguindo obrigatoriamente [`docs/MANUAL-UI-TEMA-E-MIDIAS.md`](docs/MANUAL-UI-TEMA-E-MIDIAS.md) e os prompts de mídias internas em [`docs/prompts/UI-BANNERS-ISOMETRICOS.md`](docs/prompts/UI-BANNERS-ISOMETRICOS.md). **Vitória limpa estilo SF2** desenhada direto no canvas (nunca recolocar `#victory-modal` opaco). Altura real mobile sempre via `--app-vh` (`window.visualViewport.height`) e `.controls-layer`/`.hud-control` em `position: absolute` dentro de `.app-shell` (nunca `position: fixed` com `%` nos controles, senão o Chrome Android corta a base).
3. **Ícone, Direcional & Capinhas Sazonais (Cânone `v0.57.3`–`v0.57.8`):**
   - **Instalação Android/PWA/iOS:** ícone arcade full-bleed (`assets/icon-192/512.png`) + zona segura adaptive/maskable (`assets/icon-maskable-192/512.png`), título curto **`Bora`** (`short_name` / `appName` / `apple-mobile-web-app-title`, zero reticências na home).
   - **Direcional 3D com 4 LEDs Diagonais (6 cores):** `assets/ui/dpad-states{,-azul,-verde,-amarelo,-vermelho,-branco}.webp` (`2560×256`, recorte elíptico 0px de wobble), calibrado com zona morta `11,5%`/`8,8%` e histerese angular `±5°` (`src/input.js`), seletor no Editor de HUD e na Pausa. Atalho visível **`[Y]`** para chamar/voltar a Mary (`KeyY` + fallback `KeyT`).
   - **Capinhas Grafite em Metal de Metrô & 27 Capitais do Brasil (2027+):** motor modular em `src/shell-skins.js` com 2 camadas `pointer-events: none` (carcaça com textura de **chapa metálica escovada de metrô** + **grafites/tags/estêncis de tinta spray profissional aplicados direto no metal**, sem borda branca de adesivo e sem sombra flutuante, ancorados nas 4 Zonas Nobres com zero conflito em Desktop/Retrato/Paisagem; assets entregues em `.webp` com fundo transparente), calendário automático `MM-DD` (prioridade para aniversários oficiais de 1 dia das 26 capitais + DF sobre faixas sazonais como Natal `10/12–30/12` → Ano Novo `31/12–06/01`), e alternância manual no menu secreto da bolinha verde `BATT` (botão na barra esquerda junto com `● REC` e `PRINT`). Calendário e 33 prompts oficiais de grafite/spray em [`docs/prompts/CAPINHAS-SAZONAIS-E-CAPITAIS-BR.md`](docs/prompts/CAPINHAS-SAZONAIS-E-CAPITAIS-BR.md).
4. **Sprites & Animação ([`docs/BIBLIA-SPRITES-ANIMACAO.md`](docs/BIBLIA-SPRITES-ANIMACAO.md)):**
   - Padrão ouro **`ask64`** (4 folhas `4×4` = 64 poses, `LP ≠ MP ≠ HP` e `LK ≠ MK ≠ HK`, *smear frames* elásticos, `--ref-h` travado da Folha 1 nas Folhas 2–4 e entre atos de Reveal).
   - **Lei Permanente do Contorno:** lutadores principais (jogáveis + Biro) sempre têm **contorno preto grosso de HQ**; projéteis, objetos, especiais, NPCs e cenários seguem estilo pictórico **Fiona Staples sem contorno grosso**.
   - **Lei Permanente da Linha de Piso Gravitacional Única (`STAGE.floorY`):** TODOS os cenários, lutadores, NPCs, sombras e objetos pousados (ex: Muro das Fake News, aliados em Ajudas) devem encostar exatamente na mesma linha de piso gravitacional `STAGE.floorY` usando `footRatio` medido do bbox opaco real (nunca deixar objeto/sprite flutuando acima da sombra!).
   - **Nunca** usar a palavra `"Tatsumaki"` em prompts de geração de imagem.
   - Recortar sempre via `tools/slice_clean_sheet.py` e auditar visualmente o preview escuro (`#123c42`) antes de publicar.
5. **Áudio & Performance:** Zero-GC no loop 60 Hz; BGM normal nas faixas 8-bit do Suno com *ducking* durante Especiais/EXPLODE; corte limpo com fade-out ao trocar/terminar especial (zero sobreposição); K.O. no 1º round sempre com impacto instantâneo (`ko_impact_boom` 1 & 2 direto no `masterGain`) + torcida (`ko_crowd_cheer`) + BGM mantida viva entre rounds; **nunca** usar faixas com direitos autorais comerciais.
6. **PWA, Cache & Telemetria:** Ao alterar `index.html`, `styles/main.css`, `src/*.js` ou adicionar assets, sempre atualizar `CACHE_NAME` e `?v=` em `sw.js` e `index.html`, adicionar novos arquivos em `CORE_ASSETS`/`MEDIA_ASSETS` e validar sintaxe com `for f in src/*.js sw.js; do node --check "$f" || exit 1; done`. Eventos in-game usam **GoatCounter** (`https://boraprarua.goatcounter.com/count`) sem backend.

## Gotchas & Referências

- **Push em Codespace com `GITHUB_TOKEN` de outro repo:**
  ```bash
  GIT_TERMINAL_PROMPT=0 git -c credential.helper= -c credential.helper='!env -u GITHUB_TOKEN gh auth git-credential' push origin main
  ```
- **Decisões encerradas (não repetir):** boneco 3D Three.js, puppet 2D cutout, `tools/build_sprite_sheet.py` em folhas com *smears*, modal de vitória escuro.
- **Docs detalhados:** [`HANDOFF.md`](HANDOFF.md) (snapshot atual), [`docs/MANUAL-UI-TEMA-E-MIDIAS.md`](docs/MANUAL-UI-TEMA-E-MIDIAS.md) (tema do logo, ausência de contorno na UI, responsividade Horizontal vs Vertical, áreas nobres & checklist de mídias), [`docs/prompts/UI-BANNERS-ISOMETRICOS.md`](docs/prompts/UI-BANNERS-ISOMETRICOS.md) (prompts para banners/ícones raster internos), [`docs/BIBLIA-SPRITES-ANIMACAO.md`](docs/BIBLIA-SPRITES-ANIMACAO.md), [`docs/BIBLIA-MESTRE-PERSONAGENS-ANIMACAO-v1.pdf`](docs/BIBLIA-MESTRE-PERSONAGENS-ANIMACAO-v1.pdf) + [`docs/prompts/SINGULARIDADE-CONCEITO.md`](docs/prompts/SINGULARIDADE-CONCEITO.md) (Bíblia Mestre & conceito do Lutador 09 Singularidade), [`docs/prompts/FILA-SPRITES-ELENCO.md`](docs/prompts/FILA-SPRITES-ELENCO.md), [`docs/CHANGELOG.md`](docs/CHANGELOG.md) (histórico completo `v0.9`–`v0.49`).
