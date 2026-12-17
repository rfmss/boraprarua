# Bora Pra Rua — Guia de Continuidade & Regras Ativas

Repositório: **`rfmss/boraprarua`** (branch `main`, publicação direta em `https://boraprarua.games/`).

## Protocolo da Palavra-Chave `bora pra rua`

Quando o autor disser **`bora pra rua`** (mesmo sem contexto extra, em qualquer máquina ou chat):
1. Rode `git pull --ff-only origin main`.
2. Leia [`HANDOFF.md`](HANDOFF.md) e [`docs/prompts/FILA-SPRITES-ELENCO.md`](docs/prompts/FILA-SPRITES-ELENCO.md).
3. Mostre um resumo de 5–6 linhas do estado atual e dos 3 próximos passos naturais, perguntando qual puxar (ou execute direto se o autor já trouxe uma folha/pedido).

## Regras Vivas do Projeto (Nunca Quebrar)

1. **Identidade & Nomenclatura:** Round de `90s` (`ROUND_TIME_SECONDS = 90`), Vitória Garantida contra o Biro (o Biro nunca vence, inclusive no `TIME OVER!`), Especiais = **`RAJADÃO`**, Finalizações = **`EXPLODE`**, escala oficial de hits em `getComboTitle()` (`src/main.js`).
2. **Estética & Contraste:** Carcaça física Game Boy (`☀ DIA` / `🌙 NOITE`, paisagem + retrato vertical jogável) sem `#000000` nem `#ffffff` absolutos. Menus na **Bíblia 3D Extrudada** (sem modais escuros tampando a cena). **Vitória limpa estilo SF2** desenhada direto no canvas (nunca recolocar `#victory-modal` opaco).
3. **Sprites & Animação ([`docs/BIBLIA-SPRITES-ANIMACAO.md`](docs/BIBLIA-SPRITES-ANIMACAO.md)):**
   - Padrão ouro **`ask64`** (4 folhas `4×4` = 64 poses, `LP ≠ MP ≠ HP` e `LK ≠ MK ≠ HK`, *smear frames* elásticos, `--ref-h` travado da Folha 1 nas Folhas 2–4 e entre atos de Reveal).
   - **Lei Permanente do Contorno:** lutadores principais (jogáveis + Biro) sempre têm **contorno preto grosso de HQ**; projéteis, objetos, especiais, NPCs e cenários seguem estilo pictórico **Fiona Staples sem contorno grosso**.
   - **Lei Permanente da Linha de Piso Gravitacional Única (`STAGE.floorY`):** TODOS os cenários, lutadores, NPCs, sombras e objetos pousados (ex: Muro das Fake News, aliados em Ajudas) devem encostar exatamente na mesma linha de piso gravitacional `STAGE.floorY` usando `footRatio` medido do bbox opaco real (nunca deixar objeto/sprite flutuando acima da sombra!).
   - **Nunca** usar a palavra `"Tatsumaki"` em prompts de geração de imagem.
   - Recortar sempre via `tools/slice_clean_sheet.py` e auditar visualmente o preview escuro (`#123c42`) antes de publicar.
4. **Áudio & Performance:** Zero-GC no loop 60 Hz; BGM normal nas faixas 8-bit do Suno com *ducking* durante Especiais/EXPLODE; corte limpo com fade-out ao trocar/terminar especial (zero sobreposição); **nunca** usar faixas com direitos autorais comerciais.
5. **PWA, Cache & Telemetria:** Ao alterar `index.html`, `styles/main.css`, `src/*.js` ou adicionar assets, sempre atualizar `CACHE_NAME` e `?v=` em `sw.js` e `index.html`, adicionar novos arquivos em `CORE_ASSETS`/`MEDIA_ASSETS` e validar sintaxe com `for f in src/*.js sw.js; do node --check "$f" || exit 1; done`. Eventos in-game usam **GoatCounter** (`https://boraprarua.goatcounter.com/count`) sem backend.

## Gotchas & Referências

- **Push em Codespace com `GITHUB_TOKEN` de outro repo:**
  ```bash
  GIT_TERMINAL_PROMPT=0 git -c credential.helper= -c credential.helper='!env -u GITHUB_TOKEN gh auth git-credential' push origin main
  ```
- **Decisões encerradas (não repetir):** boneco 3D Three.js, puppet 2D cutout, `tools/build_sprite_sheet.py` em folhas com *smears*, modal de vitória escuro.
- **Docs detalhados:** [`HANDOFF.md`](HANDOFF.md) (snapshot atual), [`docs/BIBLIA-SPRITES-ANIMACAO.md`](docs/BIBLIA-SPRITES-ANIMACAO.md), [`docs/prompts/FILA-SPRITES-ELENCO.md`](docs/prompts/FILA-SPRITES-ELENCO.md), [`docs/CHANGELOG.md`](docs/CHANGELOG.md) (histórico completo `v0.9`–`v0.49`).
