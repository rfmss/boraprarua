# HANDOFF — Bora Pra Rua (Retomada Imediata em Qualquer Máquina)

> [!IMPORTANT]
> **VERSÃO ATUAL (`v0.58.20` — 23/12/2026):**
> - **Menu Clássico estilo *Killer Instinct* na Capa ([`index.html`](index.html), [`styles/main.css`](styles/main.css)):** logo após a abertura, exibe os 5 modos principais em destaque na Bíblia 3D Extrudada sem contorno (`1P MODO TORRE`, `2P MODO VERSUS`, `TR TREINO / LUTA LIVRE`, `CONTROLES & GAMEPAD`, `? GOLPES & COMBOS`) + barra compacta inferior (`TELA CHEIA`, `★ OFICINA`, `APP OFFLINE`), responsivo em Desktop, Mobile Retrato e Paisagem (zero overflow).
> - **Tela `CONTROLES & GAMEPAD` + Entrada 2P Real ([`src/input.js`](src/input.js), [`src/menu-nav.js`](src/menu-nav.js)):** acessível na Capa, Seleção Versus e Pausa; suporta **2 gamepads simultâneos** (automático), **1 gamepad + teclado**, ou **teclado dividido** (P1 `WASD + UIOJKL`, P2 `Setas + Num456/123` + fallback notebook `N M , / H B .`). **Padrão anti-mistura:** com 0–1 controle sem configurar P2, tudo fica no P1; inclui **`⇄ TROCAR P1 ↔ P2`**, **Teste Ao Vivo** e **remapeamento clicável** de todos os 8 botões de Gamepad e Teclado salvo no `localStorage` (`bpr_controls_v1`).
> - **Modo Versus 2P Completo (ZERO Biro! — [`src/main.js`](src/main.js), [`src/fighter.js`](src/fighter.js), [`src/renderer.js`](src/renderer.js), [`src/sprite-sheet.js`](src/sprite-sheet.js)):**
>   - Seleção 2P (`P1` Azul × `P2` Vermelho) apenas com o elenco jogável (8 lutadores + Singularidade se desbloqueado — **Biro fora do Versus**).
>   - **Luta Espelho sem filtro feio:** 5 lutadores usam sua **Roupa 2 oficial de 64 poses** (`Luly Terno`, `Janeral Farda`, `Fatima Livre`, `Mallipe 80s`, `Millipe Ato 2` — selo `ROUPA 2!`), e os outros 4 usam **Palette Swap Cirúrgico HSL** cacheado offscreen preservando 100% pele, olhos, barba, branco e contorno preto HQ (`Gostoso Azul-Royal`, `Namastreze Turquesa`, `Pyx Azul + Karamelo Chocolate`, `Singularidade Dourado/Rubi` — selo `COR P2!`).
>   - **Combate 100% simétrico (Melhor de 3, `1000 HP`, barra `0%` no R1 carregando pro R2/Final):** trade simultâneo, cross-up, clash de projéteis no ar, **Especiais reais de todos os 9 lutadores pros 2 lados SEM Reveal de roupa** (mantendo a roupa/cor como marcador P1/P2, com dano balanceado ~32–36% no Versus), **Combo Breaker (`QUEBRA TUDO!!`) simétrico pros 2 lados** (`+50%` cura + `+15 ★`, cooldown `3s`), HUD 2P completo (barras de Rajadão, combos, pips MD3, tags flutuantes `P1`/`P2`) e **Vitória SF2 limpa** (`P1/P2 • NOME GANHOU` + `PLACAR` + `↻ REVANCHE` / `★ TROCAR LUTADORES` / `← MENU`).
> - **Lutador Secreto `SINGULARIDADE` completo (`v0.58.16`):** 5 folhas `4×4` (`80` poses), buraco negro no pulo/rolamento, backflip 3D, `COLAPSO DIMENSIONAL!!`, `QUEBRA TUDO!!` cósmico e `EXPLODE` com mini-vídeo 3s.
> - **Playtest QA automatizado em Chromium real com 2 personas (Caio P1 × Bia P2):** 0 erros de runtime, 0 `console.error`, 0 assets 404, 0 overflow nos 3 viewports; `node --check` 100% verde; cache PWA atualizado para `bora-pra-rua-v0.58.20` (`sw.js`, `index.html`, `src/main.js`).
>
> **Marco anterior (`v0.58.15` — 23/12/2026):**
> - **Coerência Visual Total na UI Interna (Tema do Logo 3D Isométrico Sem Contorno + Manual Oficial):** toda a UI da tela do jogo pra dentro (menus, cards, botões, HUD, floats, bubbles, ícones sociais do Janeral e tela de card dos personagens em [`src/explode-card.js`](src/explode-card.js)) unificada em blocos 3D extrudados chapados sem contorno generalizado e sem `#000000`/`#ffffff` absolutos. Manual vivo criado em [`docs/MANUAL-UI-TEMA-E-MIDIAS.md`](docs/MANUAL-UI-TEMA-E-MIDIAS.md) e referenciado no [`AGENTS.md`](AGENTS.md).
> - **Responsividade por Orientação (`Horizontal vs Vertical`, zero rolagem / zero corte):** Menu de Pausa (`#pause-modal`) em **3 colunas paralelas** (`PARTIDA | JOGADOR | SISTEMA & APP`) em `orientation: landscape` e grade compacta em `orientation: portrait` (zero rolagem nos 3 formatos); botões `↻ TROCAR` e `▶ LUTAR!` na ficha do lutador com folga garantida (zero corte inferior); `01 LUTA LIVRE / TREINO` na Capa pula direto para o Passo 2 (`ESCOLHA O NÍVEL`).
> - **Artes Raster Internas Refeitas + `QUEBRA TUDO!!` e `EXPLODE!` Brutalistas + Sprite `2 Dedos` (Auditadas no `#123c42`):** [`quebra-tudo-4x3.webp`](assets/vfx/quebra-tudo-4x3.webp) (brutalista `4×3`, centralizado em `ch * 0.48` e `+20%` maior), [`explode-word-sheet.webp`](assets/explode/explode-word-sheet.webp) (brutalista `4×4` RGBA limpo, centralizado na proporção exata `1.00×` no limite da tela sem extrapolar), [`ko-word-4x4.webp`](assets/vfx/ko-word-4x4.webp), [`mary-phone-7x2.webp`](assets/ui/mary-phone-7x2.webp), [`guide-icons-sheet.webp`](assets/ui/guide-icons-sheet.webp), família dos 17 `assets/ui/ico-*.webp` + novo [`guide-two-fingers-2x1.webp`](assets/ui/guide-two-fingers-2x1.webp) animado no chip `DEFESA`. Prompts em [`docs/prompts/UI-BANNERS-ISOMETRICOS.md`](docs/prompts/UI-BANNERS-ISOMETRICOS.md).
> - **Mini-Vídeos 3s do `EXPLODE` Limpos no Celular (Android & iOS) + Bloqueio do Quick Find do Firefox:** MP4s baixados via `fetch()` → `Blob` URL em RAM, exibidos via `<video id="explode-cutin-video">` no DOM em tela cheia limpa (zero linhas vermelha/verde ou tarjas); bloqueio global `keydown`+`keypress` contra Quick Find do Firefox em todas as telas fora de inputs.
> - **Singularidade Pronto para Amanhã (Bíblia Mestre + 5 Folhas `4×4` RGBA Arquivadas):** [`docs/BIBLIA-MESTRE-PERSONAGENS-ANIMACAO-v1.pdf`](docs/BIBLIA-MESTRE-PERSONAGENS-ANIMACAO-v1.pdf) + 5 folhas RGBA em [`docs/prompts/singularidade-raw/`](docs/prompts/singularidade-raw/) (`01-base-idle-dash-punches`, `02-kicks-sweep-jumpkick`, `03-hurt-knockdown-getup`, `04-special-blackhole-blast`, `05-backflip-dimension-break`), tudo documentado em [`docs/prompts/SINGULARIDADE-CONCEITO.md`](docs/prompts/SINGULARIDADE-CONCEITO.md).
> - **Cache PWA atualizado:** `bora-pra-rua-v0.58.15` (`sw.js`, `index.html`, `src/main.js`), `node --check` 100% verde.
>
> **Marco anterior publicado (`v0.58.10` — 22/12/2026):**
> - **8 Fichas estilo AFK Journey na Seleção + 8 Mini-Vídeos 3s Anime no EXPLODE (`assets/explode/videos/*.mp4`, 4,3 MB total + `assets/sfx/*_explode_cutin.mp3`):** ao clicar num lutador no Passo 3 da seleção, abre a **Ficha animada 60fps** ([`src/explode-card.js`](src/explode-card.js)) com botões **`↻ TROCAR`** e **`▶ LUTAR!`**. No fim do round, o EXPLODE entra **direto** no mini-vídeo 3s (848×480 24fps + SFX sincronizado) emendando sem costura no EXPLODE do cenário ([`src/explode-director.js`](src/explode-director.js), [`src/audio.js`](src/audio.js)).
> - **Janela dramática do EXPLODE + Novo `K.O.!!` 3D animado 4×4 (`assets/vfx/ko-word-4x4.webp`):** ao finalizar o round, o cenário escurece com holofote pulsante e exibe o botão real `★` sendo apertado freneticamente + pulso no botão físico da carcaça. O `K.O.!!` agora usa a folha 4×4 (16 frames em loop contínuo com blocos 3D + Chapéu Panamá + Bandeira do Brasil + raios azuis/dourados, centralizado sem encavalar em nenhum aviso).
> - **Fluxo guiado de 60s (`1. MODO → 2. NÍVEL → 3. LUTADOR`) + Sair/Zerar Torre:** seleção obrigatória passo a passo com volta pros passos anteriores, cronômetro de `60s` com auto-escolha se expirar, e botão explícito **`✕ DESISTIR E SAIR DA TORRE (ZERAR TUDO)`** na Pausa, Tela da Torre e Capa (zerando `localStorage` e estado em memória).
> - **Biro com IA na Luta Livre + Modo `VIDA INFINITA (∞)`:** na Luta Livre o Biro agora entra como **`CPU (LUTA)`** obedecendo `MOLEZA / NORMAL / PESADÃO` (mantendo Vitória Garantida!), com alternância na Pausa pra `PARADO / MISTO / BLOQUEIA / AGACHADO` + botão **`VIDA INFINITA: OFF / ON (∞)`** com regeneração de HP/Especial e relógio `∞`.
> - **Pré-carregamento blindado (`src/sprite-sheet.js`, `src/renderer.js`, `src/main.js`):** boot decodifica todos os 8 cards + todos os 7 cenários, sprites carregam sob demanda com prioridade (fim do fallback vetorial acidental e flag legada `'vector'` limpa) e barreira `#match-loader` garante arena + lutadores 100% prontos antes do 1º frame.
> - **Cache PWA atualizado:** `bora-pra-rua-v0.58.10` (`sw.js`, `index.html`, `src/main.js`), `node --check` 100% verde.
> - **Próximo Laboratório Anotado — Lutador 09 `SINGULARIDADE`:** conceito completo salvo em [`docs/prompts/SINGULARIDADE-CONCEITO.md`](docs/prompts/SINGULARIDADE-CONCEITO.md) (deus grego cyberpunk em mármore de metal líquido/mercúrio, base `ask64` 2D HQ + golpe-assinatura **Mortal pra Trás** passando deliberadamente do 2D pro 3D hiper-fluido em 16–24 frames com grade wireframe ciano — 3 decisões abertas prontas pra retomar).
>
> **Marco anterior (`v0.58.7` — 19/12/2026 + Release Android `android-v0.58.7-apk`):**
> - **Torre redonda pro lançamento (`v0.58.7`):** `✕ DESISTIR (ZERAR TORRE)` / Game Over limpa `clearTowerProgress()` (próxima tentativa começa zerada do Andar 1); **PAUSA → `★ TROCAR LUTADOR`** (e `★ ELENCO`) mantêm o jogador **na Torre no mesmo andar** (`TROCAR LUTADOR • ANDAR X / 8`), igual ao Continue!
> - **Playtest QA completo do Jogador Nº 1 (`v0.58.4`–`v0.58.6`):** corrigido crash de escopo `isTrueCounter` que afetava todos os Hadoukens/rasteiras/especiais no impacto, importado `MOVES` em `src/main.js` (corrigindo Tag-In da Mary `[Y]`/celular), limpos projéteis/delayedProj no `EXPLODE`/vitória e cadência dupla limpa do Violão + Pincel do Millipe.
> - **Novo EXPLODE do Millipe — `"ABRAÇO BONITÃO!!"`** ([`assets/sprites/milipe-abraco-bonitao.webp`](assets/sprites/milipe-abraco-bonitao.webp), 16 frames 4×4 widescreen `2048×1152`, escala `1:1` exata `width: 344` com a cabeça do Millipe em luta): camisa azul-petróleo viva estilo Venom laça o Filipe andando embora e puxa pro abraço fiel à foto; **alterna automaticamente** (`1-2-1-2`) com `CLIMÃO EM CASCAIS!!` (`?explode=abraco`).
> - **APK Direto ("Confio no Dev") + QG do Criador & SEO 100% (`#BoraPraRuaOGame`):** botão verde **`2. CONFIO NO DEV — BAIXAR APK DIRETO`** apontando para o link permanente `releases/latest/download/bora-pra-rua-latest.apk` + opção 3 de auditoria no GitHub/SHA-256/VirusTotal; página privada [`painel-dev.html`](painel-dev.html) (`https://boraprarua.games/painel-dev.html`, bloqueada no `robots.txt`) com **Painel de Opiniões GoatCounter (`fb/`)** + **Manual Interativo de Lançamento com 14 passos ticáveis (salvo no `localStorage`)** + botões de copiar legendas/hashtags; SEO completo (`#BoraPraRuaOGame`, JSON-LD `VideoGame` com `offers`, `<h1>` único, `<noscript>`).
> - **TODAS as 33 Capinhas Grafite em Metal de Metrô ativas & agendadas para 2026/2027+ (`198 WebPs`, 7,17 MB total)** em [`src/shell-skins.js`](src/shell-skins.js): **6 eventos sazonais** (Natal `10/12–30/12`, Ano Novo `31/12–06/01`, Iemanjá `01/02–03/02`, Copa Feminina autoral `24/06–25/07`, Aparecida `10/10–13/10`, Halloween `25/10–02/11`) + **todas as 26 capitais do Brasil + DF** em seus aniversários oficiais. Layout generoso com **todas as 6 artes visíveis** no Desktop, Celular em Pé (Retrato) e Celular Deitado (Paisagem). Tanto o Menu de Pausa (`CAPINHA: AUTO / DESLIGADA`) quanto o botão secreto `CAPA` (bolinha verde `BATT`) apenas **ligam/desligam a capinha oficial do dia** (zero spoiler das outras 32; preview dev só via URL `?date=YYYY-MM-DD`).
> - **Easter Egg raro estilo *"Toasty!"* (Dan Forden / Mortal Kombat) → `"TÁ FERRADO!"`:** retrato HQ transparente do autor ([`assets/ui/ta-ferrado-pop.webp`](assets/ui/ta-ferrado-pop.webp)) + áudio real cortado do segundo 26 ([`assets/sfx/ta_ferrado.mp3`](assets/sfx/ta_ferrado.mp3), 44,1 kHz), calibrado raro (`12–18%`, cooldown `45s`, máx. `1×` por luta).
> - **Polimento geral:** removido segredo `5× para cima → Fliperama Feno`, limpo encavalamento do badge central atrás do letreiro `GANHOU` na vitória SF2, ícone full-bleed + maskable com título curto `"Bora"`, K.O. no 1º round + 318 SFX Sonniss GDC 2026, direcional 3D com 6 cores de LED, atalho `[Y]` visível na Mary e `--app-vh` mobile Chrome.
> - **Auditoria pré-lançamento 100% verde:** 0 erros de console/runtime, 0 arquivos 404, 0 overflow (Desktop, Mobile Retrato e Paisagem), 40/40 datas 2026/2027+ validadas, PWA offline (`711 MEDIA_ASSETS`, `bora-pra-rua-v0.58.7`) e APK Android verificável (`android-v0.58.7-apk` + `bora-pra-rua-latest.apk`).
> - Histórico da sessão anterior (`v0.56.5`): [`docs/handoff/2026-12-18/SESSAO-2026-12-18.md`](docs/handoff/2026-12-18/SESSAO-2026-12-18.md).

> [!TIP]
> **VERSÃO PUBLICADA AO VIVO (`v0.53.0`, 13/12/2026) — `https://boraprarua.games/`**
> 8 lutadores jogáveis (`ask64`) + Mary Tag-In, 7 cenários vivos, Sound Design Killer Instinct × Natalie Holt com finais de round dedicados, Narrador WWE em 52 falas masterizadas, transparência cirúrgica (Bíblia v3), tela de Golpes & Combos TDAH-friendly com setas grossas 3D e PWA offline completo (`367 MEDIA_ASSETS`).
> Para testar localmente no PC/celular: `python3 -m http.server 8080 --bind 0.0.0.0` → `http://127.0.0.1:8080/` ou `http://192.168.1.15:8080/`.

---

## 0. Tudo Que Foi Fechado e Publicado Hoje (`v0.53.0` — 13/12/2026)

Tudo abaixo já está **implementado, recortado, auditado no `#123c42` e validado (`node --check` 100% OK)** localmente:

1. **8º Lutador Jogável — `MILLIPE` (128 poses `ask64 × 2` + `MARY` Tag-In 64 poses + 16 frames de saída!):**
   - **Ato 1 (`milipe-sheet-1..4.webp`) & Ato 2 Reveal (`milipe-reveal-sheet-1..4.webp`):** **Filipe** (~12% mais alto) dando **violãozada** + **Miguel** dando **pincelada com tinta vermelha** (com respingos vermelhos e notas musicais no impacto!).
   - **`SP` Duplo (`milipe-projectiles.webp`, estilo Fiona sem contorno grosso):** arremessa **Violão + Pincel Vermelho** um logo atrás do outro, alternando a ordem aleatoriamente!
   - **Especial `★ AUTOCARAVANA` (`"LEVO-TE COMIGO PRA ONDE EU FOR!!"`):** sequência 3 atos (`milipe-van-empty.webp` entra vazia buzinando → meninos pulam com `rs.heroJumpY` trocando de roupa pro Ato 2 Reveal no ar → `milipe-van-anim.webp` 3 frames com os dois no teto atropelando o Biro!) + áudio `special_millipe_autocaravana.ogg` (cortado de `9s` a `13s` de `pegar/milipeExplode.mp3`).
   - **`EXPLODE` (`milipe-explode-sheet.webp` 2×2 + `special_millipe_explode.ogg` clímax `31s`–`36.5s`):** piquenique romântico → Mary se espreme → onda rosa joga o Biro → abraço dos 3 com Biro K.O.!
   - **`MARY` Tag-In Jogável (`mary-sheet-1..4.webp` + `mary-exit-sheet.webp` 16 frames + `mary-icon.webp`):** visual fiel às fotos (`bermuda jeans índigo + sandália marrom + ringer tee`), **botão Bíblia 3D vermelho no rodapé da arena** (`CHAMAR MARY` / tecla `T`, **1× por round**, herda HP/barra, sem Especial/EXPLODE; some automaticamente no `EXPLODE!` e `REVANCHE/ELENCO`; ao sair ou no `EXPLODE`, executa os 16 frames correndo/pulando pra esquerda!). `SP` dela (`mary-projectiles.webp`) alterna **Xícara de Chá** e **Garrafa de Champanhe** com estilhaços/espuma!
2. **2 Cenários Novos (total agora: `8 LUTADORES • 7 CENÁRIOS`):**
   - **`05 — CASCAIS`** (`assets/stage-cascais.webp`) + bandeira portuguesa 4×4 sem mastro duplicado (`portugal-flag-4x4.webp`) alinhada direto no mastro prateado real da varanda!
   - **`06 — CABANA NA FLORESTA`:** troca automática — **`stage-cabana-dia.webp`** (DIA, varanda vazia) quando joga com **MILLIPE**, e **`stage-cabana-noite.webp`** (NOITE, com os dois sentados na varanda assistindo!) com qualquer outro lutador!
3. **VFX Novos Absorvidos de `pegar/` (`assets/vfx/`):**
   - **Raios frenéticos (~55–60fps, full-bleed overscan sem borda!):** `raios-fundo-azul.webp` no fundo da Abertura (sem alterar o resto) e atrás do `explode-word-sheet.webp` no `EXPLODE!`; `raios-especial-4x4.webp` sobre o fundo dos Especiais `★`; `raios-quantico-4x4.webp` no Boss Stage Quântico PB.
   - **Chuva Pós-Round & Meteoros atrás dos lutadores:** `chuva-4x4.webp` em escala fina (3 faixas) alternando aleatoriamente com `meteoros-crateras-4x4.webp` no fim do round (e Meteoros também no combo altíssimo `15+` hits!).
   - **Glow Cósmico (`hit-cosmic-4x4.webp`):** **APENAS** no Boss Stage Quântico PB e por **6s no Herói pós-Reveal** (nunca no Biro!).
   - **Dash Dust (`dash-dust-4x4.webp`), Impactos Arcade (`hit-arcade-4x4.webp`), Explosões Mágicas re-centralizadas (`explosoes-magicas-4x4.webp`, zero corte quadrado!) e Parry (`parry-4x4.webp` + `+4` barra `★`).**
4. **UI, Chapéu Panamá & Print Social:**
   - **Chapéu Panamá refeito** (`chapeu-panama-recorte-fino.webp`) aplicado em `favicon.ico`, `favicon-32/48.png`, `icon-192/512.png`, `apple-touch-icon.png` e `assets/panama-hat.webp`.
   - **Botão `PRINT`** (`F8`, ao lado do `● REC` no LED `BATT`) salvando PNG com marca d'água **`#BoraPraRuaOGame`** + som `camera_shutter.ogg`.
   - **Menu Inicial & Seleção:** alto contraste nos subtítulos, texto `8 LUTADORES • 7 CENÁRIOS`, card `? ALEATÓRIO` removido (grade 4×2 fechadinha!).
5. **Coleção de Áudio AAA Local Disponível (`Sonniss GDC 2026` — 5 ZIPs, 362 WAVs royalty-free):**
   - Localizados em `/home/rafamass/Downloads/Sonniss.com-GDC2026-GameAudioBundle{1..5}of5.zip`.
   - Já extraímos 6 SFX iniciais (`parry_perfect`, `rain_victory`, `meteor_rumble`, `camera_shutter`, `van_horn`, `mary_tag_yell`), e o **PRÓXIMO PASSO PRINCIPAL** é a engenharia de som profunda nos sons básicos!

### Próximos Passos Imediatos na Retomada (SEM PUSH até o autor mandar!):
1. **Engenharia de Som Pesada nos Sons Básicos (Sonniss GDC 2026):** mergulhar nos 5 ZIPs locais pra eliminar intervalos monótonos e elevar absurdamente a qualidade de golpes (variações de `hit_light/medium/heavy`, *whooshes*, madeira/violãozada, respingo de tinta, porcelana/champanhe, passos, pulos, vozes anime da Mary, latidos reais do Pyx & Karamelo, etc.).
2. **Revisão ponto-a-ponto final no teste local** (PC `127.0.0.1:8080` + Celular `192.168.1.15:8080`).
3. **Atualizar `sw.js` / `CACHE_NAME` / `CORE_ASSETS` & publicar** (somente quando o autor autorizar!).

---

## 1. Snapshot Anterior Publicado no GitHub Pages (`v0.52.4`)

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
