# HANDOFF — Bora Pra Rua (Retomada Imediata em Qualquer Máquina)

> [!IMPORTANT]
> **VERSÃO PRONTA PARA O LANÇAMENTO (`v0.58.3` — 19/12/2026, publicada em `main` = `beta-torre` → `https://boraprarua.games/` + Release Android `android-v0.58.3-apk`):**
> - **Novo EXPLODE do Millipe — `"ABRAÇO BONITÃO!!"`** ([`assets/sprites/milipe-abraco-bonitao.webp`](assets/sprites/milipe-abraco-bonitao.webp), 16 frames 4×4 widescreen `2048×1152`): camisa azul-petróleo viva estilo Venom laça o Filipe andando embora, passa na cara do oponente e puxa pro abraço fiel à foto; **alterna automaticamente** (`1-2-1-2`) com `CLIMÃO EM CASCAIS!!` (e preview direto via `?explode=abraco`).
> - **APK Direto ("Confio no Dev") + Painel do Criador de Opiniões:** botão verde **`2. CONFIO NO DEV — BAIXAR APK DIRETO`** apontando para o link fixo `releases/latest/download/bora-pra-rua-latest.apk` (gerado em toda release) + opção 3 de auditoria no GitHub/SHA-256/VirusTotal; página privada [`painel-dev.html`](painel-dev.html) (`https://boraprarua.games/painel-dev.html`) + [`docs/PAINEL-OPINIOES.md`](docs/PAINEL-OPINIOES.md) com 6 botões filtrados do GoatCounter (`fb/`).
> - **Polimento final de jogo:** removido o segredo `5× para cima → Fliperama Feno`, corrigido o encavalamento do badge central atrás do letreiro `GANHOU` na vitória SF2, e ajustada a altura dos adesivos de topo/rodapé das capinhas em tablets.
> - **TODAS as 33 Capinhas Grafite em Metal de Metrô ativas & agendadas para 2026/2027+ (`198 WebPs`, 7,17 MB total)** em [`src/shell-skins.js`](src/shell-skins.js): **6 eventos sazonais** (Natal `10/12–30/12`, Ano Novo `31/12–06/01`, Iemanjá `01/02–03/02`, Copa Feminina autoral `24/06–25/07`, Aparecida `10/10–13/10`, Halloween `25/10–02/11`) + **todas as 26 capitais do Brasil + DF** em seus aniversários oficiais (com prioridade de 1 dia sobre faixas longas, rotação por hora em datas compartilhadas e paleta de chapa de metal escovado dinâmica para cada cidade). Opção fácil de ligar/desligar com 1 toque no Menu de Pausa (`CAPINHA: AUTO / DESLIGADA`), além do explorador secreto de todas as 33 capinhas na bolinha verde `BATT` (`CAPA`) com curiosidade educativa no toast.
> - **Easter Egg clássico estilo *"Toasty!"* (Dan Forden / Mortal Kombat) → `"TÁ FERRADO!"`:** retrato HQ transparente do autor ([`assets/ui/ta-ferrado-pop.webp`](assets/ui/ta-ferrado-pop.webp)) + áudio real cortado do segundo 26 ([`assets/sfx/ta_ferrado.mp3`](assets/sfx/ta_ferrado.mp3), 44,1 kHz) disparando no canto inferior direito da arena em uppercuts pesados, combos 5/8/12 hits, contra-golpes e finalizações épicas (com cooldown anti-spam de 14s e máx. 2× por round).
> - **Ícone arcade full-bleed + maskable (zona segura Android/PWA) e título curto `"Bora"`** (zero reticências na tela inicial do Android/iOS).
> - **K.O. no 1º round corrigido + Engenharia Sonniss GDC 2026 (`+29 SFX`, 318 efeitos MP3 44,1 kHz):** impacto K.O. instantâneo (`ko_impact_boom` 1 & 2) + torcida instantânea (`ko_crowd_cheer`) + BGM preservada entre rounds + `outro-stage-paulista.mp3` sem silêncio inicial + 8 variações de golpes, snaps reais de Havaiana, 7 whooshes, violãozada/tinta/porcelana/latidos e vozes exclusivas da Mary.
> - **Direcional 3D com 4 LEDs diagonais em 6 cores** (`rosa`, `azul`, `verde`, `amarelo`, `vermelho`, `branco` — `2560×256`, 0px wobble, histerese angular `±5°`, seletor no Editor de HUD e na Pausa), **atalho `[Y]` visível na Mary** e **fix definitivo de altura no Chrome mobile** (`--app-vh` via `visualViewport` + `.hud-control` em `position: absolute`).
> - **Auditoria pré-lançamento 100% verde:** 0 erros de console/runtime, 0 arquivos 404, 0 overflow (Desktop, Mobile Retrato e Paisagem), 40/40 datas 2026/2027+ validadas, PWA offline (`711 MEDIA_ASSETS`), APK Android verificável (`android-v0.58.3-apk` + `bora-pra-rua-latest.apk`, SLSA + SHA-256 + VirusTotal) e kit de divulgação atualizado em [`docs/PLANO-LANCAMENTO-BETA.md`](docs/PLANO-LANCAMENTO-BETA.md).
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
