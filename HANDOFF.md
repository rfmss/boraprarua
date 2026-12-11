# HANDOFF — Bora Pra Rua (Retomada Imediata em Qualquer Máquina)

> **Palavra-chave de retomada:** quando o autor ligar o `agy` e disser **`bora pra rua`** (mesmo sem contexto extra), siga imediatamente o protocolo abaixo:
> 1. Rode `git pull --ff-only origin main` para garantir que está na versão mais recente publicada.
> 2. Leia este arquivo (`HANDOFF.md`) + `docs/prompts/FILA-SPRITES-ELENCO.md`.
> 3. Mostre em 5–6 linhas o estado atual (**`v0.52.4`**), os 3 próximos passos naturais e pergunte por qual puxar — ou já execute direto se o autor tiver enviado uma imagem/pedido específico.

---

## 1. Snapshot Atual (10/12/2026 — Pós-maratona de lançamento do Beta)

- **Repositório:** `rfmss/boraprarua` (branch `main`, trabalhar direto na `main`)
- **Site ao vivo (GitHub Pages):** `https://boraprarua.games/`
- **Versão atual:** **`v0.52.4`** (commit `b452637`, **Beta Aberto pronto pra praça — 100% do elenco em `ask64`, 5 cenários brasileiros vivos, áudio Hi-Fi 8D limpo, PWA offline e kit de divulgação!**)
- **Status do Elenco `ask64` (64 poses + *Smears*):** **12/12 conjuntos FECHADOS (100%)!**
  - Todos os 7 jogáveis (**Gostoso da Paulista**, **Luly** + Reveal, **Janeral** + Farda, **Namastreze**, **Pyx & Karamelo**, **Mallipe** + Anos 80, **Fátima** Burca + **Fátima Ato 2 Livre**) **+ Biro** já estão no padrão ouro **`ask64`** (4 folhas `4×4` = 64 poses, `LP ≠ MP ≠ HP`, `LK ≠ MK ≠ HK`, *smear frames*).
- **Push dentro do Codespace `escrevaral`** (caso `GITHUB_TOKEN` seja do outro repo):
  ```bash
  GIT_TERMINAL_PROMPT=0 git -c credential.helper= -c credential.helper='!env -u GITHUB_TOKEN gh auth git-credential' push origin main
  ```
  *(Em outra máquina autenticada direto no GitHub/SSH/gh, um `git push origin main` normal funciona direto.)*

---

## 2. Tudo Que Foi Fechado e Publicado Hoje (`v0.50.0` → `v0.52.4`)

1. **5 Cenários Brasileiros Vivos em 60fps** (`src/constants.js`, `src/renderer.js`, `assets/sprites/stage-props-sheet.webp`):
   - *Rua Brasileira* (multidão verde-amarela aterrada no chão), *Av. Paulista* (MASP + veículos Fiona Staples), *Brasília — A Rampa* (multidão distante animada + bandeira), *Praia do Nordeste* (barquinhos navegando) e **Boss Stage Quântico PB — 100 Qubits** (raios Tesla sequenciais 1 por vez via `tesla-lightning-sheet.webp` reativos às pancadas).
   - Seletor na Seleção de Elenco (`↻ ALEATÓRIO (5)` ou fixo) + troca ao vivo na Pausa + 5 trilhas 8-bit dedicadas.
2. **Áudio Hi-Fi Espacial 8D (`v0.52.4`, `src/audio.js`, `docs/CREDITOS-AUDIO.md`):**
   - **BGM e trilhas especiais 100% isoladas e limpas direto no `masterGain`** (sem `WaveShaperNode`, sem distorção, sem *pumping* durante combos).
   - **Lapadas secas de Havaiana em camadas** usando foley real de estúdio (**CGEffex *Punch, slap, n' kick*** CC-BY 3.0 + **CC0 *37 Hits*** + **CC0 *Swishes***), com transiente em `5 ms`, **De-Box EQ (`-2,2 dB @ 360 Hz`) + Air Shelf (`+2,2 dB @ 7,2 kHz`)**, reflexões curtas estéreo (`115 ms`) e **dança 8D esquerda/direita nos combos**.
   - **Launcher (`playLauncher`) e Super Pulo (`playSuperJump`)** trocados para lapada pesada + corte de ar grave (`swish-4`) sem agudo de "formiguinha".
   - **Voz grave (`rate 0.83`) transferida pro `LULY`**; **`BIRO`** com timbre mais agudo/frenético (`rate 1.08`).
   - Sons distintos para os 7 SPs/projéteis, `lockSnap`/`pixChime`/`teslaZap` nos EXPLODEs e trilhas órfãs (`special_dogs_theme`, `special_fatima_speech`) conectadas.
3. **EXPLODEs, Transição Bomba Atômica & Limpeza Cirúrgica de Sprites (`v0.50.6`–`v0.52.2`):**
   - Transição rápida de **Bomba Atômica** (`680 ms`) ao abrir a Seleção de Elenco; grito `"EXPLODE!!"` no callout em tela cheia proporcional (sem esticar na horizontal!) seguido do botão pequeno `★ EXPLODE! ★` e da finalização preservando o Biro derrotado + placar limpo SF2.
   - Blindagem completa da janela `EXPLODE` (`429d5b1`), `hitstun=32` nos projéteis SP para contar combo e alto contraste na barra de vida do Biro (`6ed8b1f`).
   - **Limpeza de serrilhados e bolsões brancos:** todos os 9 `assets/explode/*.webp`, Luly jaula (quadros `0..3` em `worldSeq` 1:1 sem zoom estourado), Fátima burca POV full-bleed, vitória dos cachorros (`pyx-karamelo-sheet-1..4`), Gostoso (`gostoso-sheet-1..4`) e Mallipe (`mallipe-salao/80s-sheet-1..4` + `mallipe-kiss-strip.webp`).
4. **UI, PWA Offline, Acessibilidade, Sem Risco de Marca & Mobile Vertical (`v0.50.7`–`v0.52.3`):**
   - **Botão `INSTALAR OFFLINE`** na Capa Inicial e na Pausa (`beforeinstallprompt` + dica iOS + ocultação automática em standalone).
   - **Ícone oficial Chapéu Panamá transparente** (`favicon.ico`, `icon-192/512.png`, `apple-touch-icon.png`).
   - **Botão direto `BOTÕES`** ao lado de `SOM` no topo da tela + **layout retrato vertical ergonômico** (2 fileiras de 3 botões no topo, tela centralizada no meio-alto e 2 fileiras de golpes próximas sob os polegares — `bpr_hud_layout_portrait_v3`).
   - **Gravador secreto 60fps + áudio (`● REC`):** liberado por clique silencioso no LED `BATT` (ou `R→E→C` / `F9`), com salvamento compatível para Galeria (`Web Share` + MP4/VP8).
   - **Copy 100% abrasileirada & zero marcas registradas:** sem `Shoryuken`, `Tatsumaki`, `Globo`, `Dr. Estranho`, `Game Boy`, `MvC2`, `KOF` (mantendo **`Mallipe`**); placar/tags/botões em português (`GANHOU`, `ARRASOU`, `SEM TEMPO, IRMÃO!`, `APERTE COMEÇAR`); emojis feios trocados por **ícones SVG geométricos** na Capa, Oficina do Beta, Elenco e Pausa.
   - **Oficina do Beta + PIX + SEO:** envio de ideias/bugs/nota no GoatCounter + PIX fixo R$ 13 (`rafamass@proton.me`) com base legal (CC arts. 538/541) + `@xrafamass` em tudo + Open Graph, Twitter Card, JSON-LD, `robots.txt`, `sitemap.xml` e `media/` (pôster, logo GIF, clipes MP4, manual de publicação em `docs/PLANO-LANCAMENTO-BETA.md`).

---

## 3. Regras Sagradas (Resumo Rápido — Detalhes em `AGENTS.md` e `docs/BIBLIA-SPRITES-ANIMACAO.md`)

1. **Padrão Ouro `ask64`** (4 folhas `4×4`, `LP ≠ MP ≠ HP`, `LK ≠ MK ≠ HK`, *smears*, `--ref-h` travado; **nunca** usar `"Tatsumaki"` em prompts).
2. **Lei Permanente do Contorno:** lutadores principais com **contorno preto grosso de HQ**; projéteis, objetos, especiais, NPCs e cenários estilo pictórico **Fiona Staples sem contorno grosso**.
3. **Vitória Limpa SF2** direto no canvas (nunca recolocar `#victory-modal` opaco); **Zero-GC** no loop 60 Hz; **zero áudio comercial com direitos autorais**; sempre atualizar `CACHE_NAME` / `?v=` em `sw.js` e `index.html` e validar `node --check`.
4. **Decisões encerradas (não repetir):** boneco 3D Three.js, puppet 2D cutout, `tools/build_sprite_sheet.py` em folhas com *smears*, modal de vitória escuro, `WaveShaperNode` na BGM.

---

## 4. Próximos Passos Naturais para a Próxima Sessão

1. **Testar o novo áudio Hi-Fi 8D (`v0.52.4`) ao vivo e fazer ajuste fino (se precisar):** conferir lapadas de Havaiana em combo longo, volume relativo da sala 8D, lançador sem agudo e voz grave do Luly vs. Biro.
2. **Gravar clipes de combo reais com o botão secreto `● REC` (LED `BATT`) + finalizar edições/posts de divulgação do Beta** (usando os combos do próprio autor + peças de `docs/PLANO-LANCAMENTO-BETA.md` e `media/`).
3. **Próximas novidades de gameplay pós-lançamento do Beta:**
   - **Golpe Secreto 13 Hits do Luly** (anda sereno → tela escura → 13 hits → pose de Farda de Marechal);
   - **Tela pré-luta VS** no estilo do pôster promocional (`docs/prompts/POSTER-PROMO-MSHVSF.md`);
   - **Novos lutadores/cenários sugeridos pela comunidade** via *Oficina do Beta* + preparação do **Modo Versus**.
