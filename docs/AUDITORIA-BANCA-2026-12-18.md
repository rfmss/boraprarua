# Auditoria da Banca Especialista — *Bora Pra Rua* (`beta-torre` `v0.55.4`)

- **Data:** 18/12/2026
- **Repositório / Branch / Commit:** `rfmss/boraprarua` · `beta-torre` · `3c7c69f` (`v0.55.4`)
- **Meta de lançamento:** Domingo, 20 de Dezembro de 2026
- **Metodologia:**
  1. **Playtest real automatizado em Google Chrome (Playwright)** nos 3 formatos críticos:
     - **Desktop (`1280×720`)** — boot, splash, capa, Oficina do Beta/PIX, Guia de Golpes, Modo Torre (Totem + Andar 1 com Millipe vs Gostoso Infectado), combos de chão/aéreos, projétil SP, ligação da Mary, Especial `★ Autocaravana`, Pausa, Editor de HUD, troca de elenco/cenário e LED BATT (`● REC`/`PRINT`).
     - **Mobile Retrato (`390×844`, touch, DPR 2)** — splash, capa, elenco, combate, guia, pausa, FPS e geometria exata de todos os controles.
     - **Mobile Paisagem (`844×390`, touch, DPR 2)** — capa, elenco, torre, combate, FPS e geometria de controles.
  2. **Inspeção visual direta das 30 capturas de tela** + telemetria de console, `pageerror`, rede, FPS (`p50`/`p95`/`p99`/hitches) e caixas delimitadoras (*bounding boxes*) de botões.
  3. **Auditoria de código, ativos, `sw.js` e binária de áudio (`ffprobe` + `volumedetect`)** pelos 6 especialistas da banca.

---

## Veredito Consolidado para Domingo (20/12): **NO-GO no estado atual → GO sólido após 4 lotes cirúrgicos**

> O núcleo jogável do *Bora Pra Rua* já entrega nível **8,5+/10** (combos *Magic Series* + *Air Rave* estilo MvC2 gostosíssimos na mão, estética HQ 3D marcante, humor brasileiro afiado e **59,0–59,2 FPS estáveis no mobile com 0 hitches**).
> Porém, a sessão ao vivo revelou **8 bloqueadores reais (P0)** — vários deles invisíveis testando apenas no Chrome do desktop, mas críticos na estreia pública (destaque para **iOS/Safari 100% mudo em SFX e Locutor**, **crash garantido ao atender a Mary**, **loop de Super infinito por `0 || 8`**, **vitória da Torre reiniciando o andar** e **boot de 16,6s / 626 MB RGBA em RAM**).
> A boa notícia: quase todos os P0s e P1s são cirúrgicos e bem localizados.

---

## 1. Composição da Banca (Cargos Mais Adequados) & Notas

Para auditar um **jogo de luta arcade 2D Web/PWA (Desktop + Mobile)** às vésperas de lançamento público, a banca foi montada com **1 líder de campo (jogador especialista)** + **5 auditores sem sobreposição**:

| # | Cargo na Banca | Escopo Exclusivo | Nota | Veredito |
|---:|---|---|---:|---|
| 1 | **Jogador Beta Tester Especialista em Jogos de Luta (FGC Analyst)** | *Game feel*, neutral, hitstop, combos/aéreos, *QUEBRA TUDO!!*, ritmo da Torre, diversão real sem manual. | **7,4 / 10** | GO c/ ressalvas |
| 2 | **Auditor de Sistemas de Combate, Balanceamento & Frame Data** | Hitboxes/hurtboxes, frame data, loops infinitos, economia de barra `★`, `anti-defeat`, IA dos 8 andares e softlocks. | **5,2 / 10** | **NO-GO** |
| 3 | **Auditor de UX, Onboarding, Copy PT-BR & Mobile Touch** | Primeiros 60s, HUD, ergonomia nos 3 viewports, alvos de toque, teclado/gamepad, acessibilidade e copy PT-BR. | **6,0 / 10** | **NO-GO** |
| 4 | **Auditor de Direção de Arte, Animação & VFX** | Capturas reais contra as Leis da Bíblia (contorno HQ vs Fiona, piso único, Vírus roxo, Cascais, *Reveal*, *EXPLODE!*). | **8,2 / 10** | GO c/ ressalvas |
| 5 | **Auditor de Áudio, Sound Design & Mixagem** | Codecs WebKit/iOS, `ffprobe`/pico/clipping, mix 8D, colisões BGM/SFX/WWE, `QUEBRA TUDO!!`, Mary e compliance de licenças. | **5,5 / 10** | **NO-GO** |
| 6 | **Auditor de Engenharia Web, Performance, PWA & Release** | Crashes JS, tempo de boot em 4G, RAM RGBA, `sw.js` offline, `● REC`/`PRINT`, SEO/OG e merge `beta-torre → main`. | **5,8 / 10** | **NO-GO** |
| — | **Consolidado Geral** | **Núcleo de gameplay/arte ~8,2/10 · Regras, entrega e release ~5,6/10** | **6,4 / 10** | **NO-GO (virável)** |

---

## 2. Telemetria Real Capturada no Chrome

| Métrica | Desktop (`1280×720`) | Mobile Retrato (`390×844`) | Mobile Paisagem (`844×390`) |
|---|---:|---:|---:|
| **Boot até liberar tela (`bootDoneMs`)** | **16.621 ms** (localhost!) | — | — |
| **Requisições HTTP locais na 1ª visita** | **786** | **775** | **780** |
| **Erros 404 locais em runtime** | `0` | `0` | `0` |
| **Exceções JS (`pageerror`)** | **1 fatal** (`triggerMaryTag`) | `0` | `0` |
| **FPS médio em combate** | `56,2 fps` (`p95: 16,8ms`, **3 hitches de 50ms**) | `59,0 fps` (`0 hitches`) | `59,2 fps` (`0 hitches`) |
| **Overlaps entre controles de luta** | `0` | `0` | `0` |
| **Tamanho dos 6 botões de luta** | `73–78 px` | `53–55 px` | `55–58 px` |
| **Altura dos botões do topo (`PAUSA`/`SOM`/etc.)** | `28 px` | **`24–25 px`** ⚠️ | **`20–21 px`** ⚠️ |
| **Tamanho do pacote no repo / SW** | ~94,7 MB total (`bgm` 36,8 MB · `sprites` 22,8 MB · `explode` 9,3 MB · `vfx` 6,7 MB · `sfx` 4,5 MB) · 134 WebPs = **626,3 MB RGBA** descomprimidos |

---

## 3. Pontos Fortes Comprovados (Preservar!)

1. **Magic Series + Air Rave + Ground Bounce de verdade (`src/constants.js`, `src/fighter.js`):** auto-escalada `SB → CB → SB (Médio) → CB (Médio) → SA → CA → ↑ → Air Rave → Ground Bounce`, *hitstop* preservando o buffer de 10 frames (`state.simFrame` congela), *jump-direction forgiveness* de 3 frames, e `Super Jump` travado pós-Launcher (zero pulo acidental no neutro).
2. **Cancelamento em `★` somando todos os hits:** acionar Especial no meio de qualquer combo (chão ou ar) congela o oponente e entrega dopamina pura de *Hyper Combo Finish*.
3. **Disciplina Zero-GC no loop 60 Hz:** pools pré-alocados em `fighter.js`, `ai.js`, `anti-defeat.js`, `explode-director.js` e `audio.js` (20 canais SFX + 6 Voz), garantindo 59 FPS lisos no mobile.
4. **Identidade artística coesa & fiel à Bíblia (`8,2/10`):** lutadores em contorno preto HQ (`ask64`), cenários/projéteis novos em estilo pictórico Fiona Staples sem contorno grosso, piso único consistente, infecção roxa do Vírus do Birolismo com catapora estourando em tempo real (`notifyVirusPop`), celular animado da Mary (`mary-phone-7x2.webp`) e Totem da Torre memorável.
5. **Vitória Garantida como humor jogável (`src/anti-defeat.js`) + Game Boy vertical real em Retrato + Editor Livre de Controles** (perfis independentes por orientação, snapshot/cancelar e reset duplo).
6. **Cadeia de áudio Hi-Fi 8D limpa:** BGM 100% isolada do `WaveShaperNode`, EQ De-Box (`-2,2 dB @ 360 Hz`) + Air Shelf (`+2,2 dB @ 7,2 kHz`), pan espacial 8D e Doppler real na buzina da Autocaravana.
7. **Verificação de `assets/aguia-morta.webp`:** é apenas um comentário em `src/roster-fx.js:665` — zero 404 em runtime.

---

## 4. Achados P0 — Bloqueadores de Lançamento (Corrigir ANTES de Domingo 20/12)

### [P0-1] Crash fatal `TypeError` ao atender a ligação da Mary (`triggerMaryTag`)
- **Onde:** `src/main.js:6764-6770` × `src/fighter.js:160-162`
- **Evidência:** Capturado no playtest (`TypeError: Cannot set property grounded of #<Fighter> which has only a getter`). `Fighter.prototype.grounded` é somente getter. Como `hero.maryActive = true` já foi alterado antes da linha `6764`, o crash aborta a função no meio: Mary entra parada levando golpe, sem salto voador (`AIR_HK`), sem `MARY ENTROU!!`, sem `announcer_mary_in` e sem partículas. Além disso, a linha `6770` usa o campo inexistente `hero.hitConnected = false` (os campos reais são `moveHasHit` e `moveHitConnected`).
- **Correção:** Remover `hero.grounded = false;`, elevar `hero.y = Math.min(hero.y, STAGE.floorY - 6);` antes de `hero.vy = -8.5;`, e substituir `hero.hitConnected = false` por `hero.moveHasHit = false; hero.moveHitConnected = false;`.

### [P0-2] Loop de Super Infinito (`0 || 8` recarrega +8% de barra em cada hit do próprio Especial)
- **Onde:** `src/main.js:1512, 1593`, `src/fighter.js:20, 99, 627-629`
- **Evidência:** Em JS, `(hitSpec.meterGain || 8)` avalia `0 || 8` como **`8`**. No playtest com Millipe, a barra saiu de `0%` (`17-desktop-special-autocaravana.png`) para `64%` (`18`) e `72%` (`19`) **durante o próprio Super**. Um *Faz o L* de 24 hits devolve 100% da barra antes de acabar. Somado a iniciar todo round em `100%` e à recarga passiva ociosa (`+0.45/f`) ativa também na Torre, o jogador fica invulnerável spammando `★ → ★ → ★`.
- **Correção:** Trocar `(hitSpec.meterGain || 8)` por `(hitSpec.isSuper ? 0 : (hitSpec.meterGain ?? 8))` (linhas `1512` e `1593`); na Torre (`state.arcade.active`), desligar a recarga passiva ociosa (`src/fighter.js:627`) e iniciar com `superMeter` < 100 (ex.: `0` ou `50`, mantendo `100` só no Treino/Luta Livre).

### [P0-3] Apertar botão na tela de Vitória da Torre REINICIA o andar em vez de avançar
- **Onde:** `src/main.js:483-486` vs `src/main.js:605-618`
- **Evidência:** Na Torre, `showVictoryActions()` agenda `advanceTowerAfterVictory()` em 1,5s. Porém, em `input.onAction` (`483-486`), qualquer botão pressionado a partir de `phaseFrame >= 24` (~0,4s) chama **`resetRound()`** incondicionalmente — cancelando o avanço e reiniciando o mesmo andar (além de permitir farm infinito de `totalScore`).
- **Correção:** Em `src/main.js:483-486`, trocar `resetRound()` por `if (state.arcade && state.arcade.active) advanceTowerAfterVictory(); else resetRound();`.

### [P0-4] 100% dos 249 SFX & 56 falas do Locutor mudos no iOS/iPadOS/macOS Safari (+ 63 Theora + 4 em 192 kHz)
- **Onde:** `assets/sfx/*.ogg` (249 arquivos), `src/audio.js:132-398, 592-607, 1447-1449`
- **Evidência:** Auditoria binária (`ffprobe`) confirmou **249/249 arquivos em Ogg Vorbis** — **63 deles com stream de vídeo `\x80theora` embutido** e **4 novos (`announcer_luta1.ogg`, `announcer_luta2.ogg`, `announcer_luta_final.ogg`, `quebra_tudo.ogg`) exportados em `192.000 Hz` estéreo** (fora da faixa obrigatória `[8k–96k] Hz` da spec WebAudio e consumindo sozinhos **20,3 MB** dos 74,2 MB de RAM PCM!). O WebKit (todo navegador de iPhone/iPad + Safari) não decodifica Ogg Vorbis em `AudioContext.decodeAudioData()`, e `audio.js:606` engole o erro silenciosamente. Adicionalmente, `playWweStageIntro()` (`audio.js:1447`) procura chaves em `SFX_MANIFEST` em vez de `VOICE_MANIFEST`.
- **Correção:** Transcodificar `assets/sfx/*` para **MP3 ou M4A/AAC (44,1 kHz mono, 64–96 kbps)** removendo Theora e reamostrando os 4 arquivos de 192 kHz → 44,1 kHz (ou servir `.m4a` via detecção `canPlayType`), e corrigir `SFX_MANIFEST` → `VOICE_MANIFEST` em `audio.js:1447-1448`.

### [P0-5] Boot de 16,6s em `localhost` (estoura 24s no 4G) + ~780 requests + 626,3 MB RGBA em RAM
- **Onde:** `src/main.js:6152-6366` (`runBootLoader`), `sw.js:456-484` (`install`/`activate`), `src/audio.js:769-793`
- **Evidência:** Na 1ª carga competem simultaneamente: (a) `runBootLoader` bloqueando em 134 WebPs (39,8 MB comprimidos = **626,3 MB RGBA descomprimidos via `img.decode()`** — risco sério de crash OOM/Jetsam em iPhone e WebView do X) + 247 OGGs; (b) `SpriteSheetManager`/`Renderer`/`ExplodeDirector`; (c) `sw.js activate` disparando `Promise.allSettled(MEDIA_ASSETS.map(cache.add))` com **412 arquivos (85,04 MB, sendo 36,81 MB de BGMs) sem limite de concorrência**. Total = ~780 requisições e ~130 MB brigando na rede. Em 4G real, estoura o failsafe de 24s (`src/main.js:6366`) e queima a franquia móvel na 1ª abertura.
- **Correção:** Reduzir `criticalUrls` do boot apenas para Splash + Capa + HUD (`~15–20` assets, `<3 MB`), carregando sprites/explodes/cenários sob demanda por lutador/arena selecionados (boot em `<1,5s`); remover o precache em rajada dos 85 MB do `activate` no `sw.js` e usar Cache-First on-demand (ou download offline explícito/throttled).

### [P0-6] Compliance de áudio (`CREDITOS-AUDIO.md`) + Colisão quádrupla na Vitória + Áudio duplo no Splash
- **Onde:** `src/main.js:756-764, 858, 3469-3487, 4073-4122`, `src/audio.js:1293-1299`, `docs/CREDITOS-AUDIO.md`
- **Evidência:**
  1. **Licenças:** `ffprobe` revelou tags de vídeo CapCut/TikTok (`TEEditor`, `com.apple.quicktime.copyright`, `isomiso2avc1mp41`) em 8 `.ogg` (incluindo os 2 órfãos `special_coringa_hino.ogg` e `special_coringa_trabalhador.ogg`), ausentes de `docs/CREDITOS-AUDIO.md`, além de falta de links CC-BY 3.0 do CGEffex e registro das faixas Suno.
  2. **Vitória:** `triggerVictory()` chama `playVictoryCrowd()` incondicionalmente na linha `858`, ativando `duckBgm(7.4, 0.16)` e esmagando `outro-stage-*.mp3` para 16% enquanto empilha 4 faixas no limiter; além disso, `RUA_BRASILEIRA` falta em `STAGE_OUTRO_MAP` e `audio.js:1296` troca para `ending-theme.mp3` ao fim do outro.
  3. **Splash:** `unlockOnFirstGesture` (`main.js:3485`) inicia `menu-lobby.mp3` por cima de `logo-intro.mp3`, e `splashAudio` fica fora do `AudioManager` (ignora mute `SOM` e troca de aba).
- **Correção:** Remover a linha `858` (deixar `playVictoryCrowd` só no fallback), passar `{ startBgm: !splashOpen }` no unlock, rotear `splashAudio` pelo `AudioManager`, apagar os 2 órfãos `special_coringa_*` e revisar/substituir os clipes ripados + completar `CREDITOS-AUDIO.md`.

### [P0-7] Cortes graves em modais + Botões de topo minúsculos (`20–25px`) + `PRINT` impossível de ocultar
- **Onde:** `index.html:230-235`, `styles/main.css:581-623, 694-707, 2467-2479, 2622-2648, 3113-3175`, `src/main.js:6378, 6687-6694`
- **Evidência:**
  - **Mobile Paisagem (`844×390`):** os nomes dos 4 lutadores da fileira inferior (`PYX & KARAMELO`, `MALLIPE`, `FATIMA`, `MILLIPE`) ficam 100% cortados sob o rodapé do Elenco.
  - **Mobile Retrato (`390×844`):** `ESCOLHA SEU LUTADOR` corta para `ESCOLHA SEU`; em Desktop (`1280×720`) o `R` vaza da placa verde.
  - **Pausa & Editor:** `01 • RUA BRASILEIR` (Desktop), `06 • CABA` (Retrato) e `COMB` (no topo do Editor de HUD) cortam na borda direita.
  - **Botões de topo & `REC`/`PRINT`:** altura de `20–21px` em Paisagem e `24–25px` em Retrato (metade do mínimo tátil de `44px`); `#btn-secret-rec` e `#btn-secret-print` nascem sem `hidden`, e clicar no LED BATT oculta `REC` mas **nunca oculta `PRINT`** porque `.util-btn { display: inline-flex }` sobrescreve `[hidden]` e só `.rec-btn[hidden]` tem `!important`. Adicionalmente, `.gb-lens-bar` (`main.js:6378`) não existe no DOM (classe real: `.gb-bezel-header`).
- **Correção:** Adicionar `hidden` em `REC`/`PRINT`; trocar `.util-btn.rec-btn[hidden]` por `.util-btn[hidden] { display: none !important; }`; subir `.util-btn` para `min-height: 36–40px` no mobile; adicionar `flex-wrap: wrap` em `.pause-btn` e `.editor-header`; ajustar `.slot-thumb { aspect-ratio: 16 / 6.2; }` em `max-height: 500px` e `clamp()` em `.roster-header h1`.

### [P0-8] Selos "BETA TESTE FECHADO" + SEO desatualizado + Offline quebrado em Cascais + Contexto da Torre na Pausa
- **Onde:** `index.html:10-44, 59-64, 396-397, 432, 569, 576`, `sw.js:6-507`, `src/main.js:427-430, 4248-4256, 4827`, `sitemap.xml`
- **Evidência:**
  - `index.html` ainda mostra `BETA TESTE FECHADO • SEM MODO VS (SÓ OS LUTADORES)` + `LANÇAMENTO: DOMINGO, 20 DE DEZEMBRO` na abertura, capa e elenco; `<title>` diz *"Beta Aberto"* e OG/Twitter/Schema anunciam **"7 lutadores, 5 cenários"** (real: **8 lutadores, 7 cenários + Modo Torre**).
  - **`assets/stage-cascais.webp` está ausente do `sw.js`** (offline, o Cenário 05 fica sem fundo!), há mismatches de `?v=` (`biro-sheet-1.webp`, ícones `?v=0.53.0`) com `ignoreSearch: false`, e `sw.js:493` usa **Network-First** para 412 assets estáticos (baixando da rede toda vez que está online e nunca cacheando BGMs em `206 Partial Content`).
  - Na Pausa dentro da Torre (lutando contra `GOSTOSO • INFECTADO`), o cabeçalho mostra `MILLIPE VS BIRO`, botão `BIRO: PARADO` e troca de cenário; ao abrir o Elenco via `MODO TORRE`, ainda mostra `VS BIRO` e `CENÁRIO ALEATÓRIO`.
- **Correção:** Atualizar copy/SEO/OG/JSON-LD/`?v=`/`sitemap.xml` para o lançamento oficial; adicionar `stage-cascais.webp` + Cache-First com `ignoreSearch: true` para `/assets/` no `sw.js`; adaptar `setPauseOpen()` e `setRosterOpen()` ao estado `state.arcade.active` / `towerPickPending`.

---

## 5. Achados P1 — Alta Prioridade (Combate, UX, Arte, Áudio & Engenharia)

### Combate & Regras
1. **`SUPER_LULY_3` (`LULA NAS REDES`) só dá 1 hit (16 de dano):** `src/main.js:2931-2945` seta `ls.hitCooldown = 2`, mas nunca decrementa (`ls.hitCooldown--`).
2. **Fase Bônus (Muro das Fake News) roda com 90s em vez de 30s:** `src/main.js:892-893` seta `30s` e `981-982` sobrescreve com `90s`; ainda chama `triggerVictory(true)` (`551`, booleano em vez de string `'MURO DESTRUÍDO!!'`).
3. **Recontagem dos Votos (Time Over do Luly) apagada no mesmo frame + `PERFECT` falso:** `clearRoundCombatOverlays()` (`src/main.js:2419`) desativa `state.assist` no mesmo frame de `triggerAntiDefeatAssist` (`2399`). Além disso, ficar AFK 90s dá `100% HP` → selo **`PERFECT`** e `10.000 pts` (`753, 769`); sem penalidade ou teto de `roundSaves`, o sistema `anti-defeat` zera a tensão da Torre.
4. **Counter Hit (`TÁTICO!`) é 100% código morto:** `dummy.receiveHit()` (`src/main.js:1489`) muda `dummy.state` para `HITSTUN` antes do check `dummy.state === 'ATTACK'` (`1566`). Capturar `const wasAttacking = dummy.state === 'ATTACK';` antes da linha `1489`.
5. **Defesa = Auto-Parry infinito + Armadura aérea infinita:** segurar pra trás defende até rasteira em pé com `0` blockstun, `0` chip, `+8%` barra e interrompe a string da IA (`src/main.js:1924-1931`); golpes recebidos no ar não aplicam `HITSTUN` (`1949-1955`), anulando os anti-aéreos da IA.
6. **Sem proração de dano (*damage scaling*) + loops infinitos no canto:** todos os normais são `+5` a `+7` on hit com startup `4–7f` (`src/constants.js:429-635`), permitindo `HP → HP` infinito no canto e combos de ~`1.372 dmg` (80% da vida do Andar 1).
7. **`QUEBRA TUDO!!` desalinhado da IA + roubo de input + vazamento entre rounds:** (a) Tiers 1–2 encadeiam 2 hits com 5–6f (~83 ms), tornando 2 acertos em hits distintos humanamente impraticável sem sorte; (b) `inComboWindow` (14f) ultrapassa o hitstun (11–13f) e consome botões do neutro dando trava `✕` (`src/main.js:1367, 1385`); (c) `state.breaker` não é resetado em `resetRound()`; (d) RNG do bot (até 14% *por hit* no Boss = ~70% de chance de quebra aleatória em combo de 12 hits); (e) `LAUNCHER` (`↓+SA`) é classificado como `'kick'` em `getMoveFamily` (`1263`); (f) no preset `kofas`, `LK` vira `DEF/ROLAR`.
8. **1º clique no card do Elenco já inicia a luta e trava `#btn-roster-start`:** impede ler o moveset no touch ou escolher cenário antes de lutar (`src/main.js:4417, 4644` — cortou o ciclo de cenários do playtest em `04 • PRAIA NORDESTE` e deixou `btnRosterStart.disabled = true`).
9. **Banner `TACA-LHE PAU!` cega os 2 primeiros segundos + teleporte na Torre:** `INTRO_FIGHT_FRAMES = 120` cobre os personagens já lutando (`12`, `13`), e entre os frames 16 e 23 a intro da Torre ainda força `hero.x = 280` com controles já liberados (`src/main.js:2097-2124`).

### Direção de Arte, VFX & Ergonomia
10. **`raios-especial-4x4.webp` 100% invisível nos Especiais `★`:** desenhado dentro de `_drawStage()` (`src/renderer.js:2111-2128`), mas `render()` pula `_drawStage()` quando `state.hyperBgTimer > 0` (`997-1006`). Mover para logo após `_drawHyperBackground`.
11. **Millipe & Autocaravana somem no clímax + sombra órfã no chão:** `_drawShadow(ctx, state.hero)` (`src/renderer.js:1038`) continua desenhando com `vanMounted = true`, e a van sai da tela antes do fim de `dealSuperTick` (`src/main.js:3116-3143`).
12. **Bandeira de Portugal em Cascais pisca ponteira dourada:** em `assets/sprites/portugal-flag-4x4.webp`, os frames `0, 4, 8, 12` (coluna 0) ainda têm a bolinha dourada no topo esquerdo enquanto os outros 12 frames não têm (mais sobras nos frames 5 e 14).
13. **Botões `SB`/`CB` invadindo a arena em Desktop/Paisagem + `290px` vazios em Retrato:** em `1280×720`, `LP` (`x=1006`) e `LK` (`x=1010`) invadem `31px` da arena (`x+w=1037`); em `390×844`, a arena fica em `331×207px` com `134px` vazios acima e `156px` abaixo (`styles/main.css:1275, 1321`, `src/hud-editor.js:73-78`).
14. **Navegação Teclado/Gamepad & Acessibilidade:** `Space`/setas disparam `e.preventDefault()` **antes** de `isUiBlocked()` (`src/input.js:530`); `Esc` no `tower-modal` abre Pausa por cima (`src/main.js:5612`); `_gamepadMenu()` ignora `tower-modal`, `suggest-modal` e `hud-editor-panel` (`src/input.js:662`); `reduceFlash` ignora `prefers-reduced-motion` e não tem botão direto no Splash antes dos flashes (`index.html:402`); `user-scalable=no` bloqueia zoom; faltam estilos `:focus-visible`.

### Áudio & Engenharia
15. **Editor de HUD troca música para `Menu & Lobby • Second Hand Standoff` durante a luta e descarta `♪ TROCAR` ao fechar** (`src/main.js:401, 5889-5904`).
16. **Muro, Nikele, Fátima e Pyx gritam com voz masculina do Biro** (`playVoice(..., 'BIRO')` hardcoded em `src/main.js:1540-1582, 2181`) **+ latido do Pyx vazando em toda Vitória Garantida** (`playPixChime` chama `voice_attack_heavy` do `PYX_KARAMELO` em `src/audio.js:1980-1983`).
17. **Mixagem & Sobreposição:** `QUEBRA TUDO!!` roda fora do canal WWE (sem `priority` nem `duckBgm`, atropelando `announcer_combo_*`, `src/audio.js:1510`); entrada da Mary empilha 3 áudios em `t=0` (`main.js:6759`); **101/249 SFX batem `0.0 dBFS`** com ganhos até `1.24` direto no limiter sem lookahead (`audio.js:2125-2173`).
18. **Reload forçado no meio da luta via SW (`skipWaiting` + `controllerchange`)** (`sw.js:462`, `src/main.js:6083-6099`): hotfixes no domingo recarregam a página no meio da partida ao trocar de aba.
19. **Hitches de 50ms no Desktop:** burst síncrono de 247 `decodeAudioData()` no 1º toque (`src/audio.js:769-793`) + queries/escritas DOM 60×/seg em `stepSimulation()` (`src/main.js:3279-3298`).
20. **`tools/build_release.mjs` esquece `CNAME` e `favicon.ico`:** se usado para deploy, derruba o domínio `boraprarua.games` e quebra `cache.addAll(CORE_ASSETS)` do SW (`tools/build_release.mjs:75`).
21. **`● REC` em iOS/RAM & `PRINT`:** `recorder.start()` sem `timeslice` acumula vídeo inteiro em RAM; `_recordKeepAliveOsc` nunca é desconectado (`src/audio.js:829`); `PRINT` usa fonte `'Bangers'` inexistente (`src/main.js:6643`, trocar para `'Barlow Condensed'`).

---

## 6. Achados P2 — Polimento Recomendado

- **Balanceamento & Identidade do Elenco:** igualar `SP_FATIMA_BURKA` (`140 dmg` + trap 58f → ~`85 dmg`), dar recovery/cooldown ao teleporte 0f do `NAMASTREZE` (`src/fighter.js:439-448`), subir `SUPER_MILLIPE` (`284 dmg` → ~`365`), encurtar `SUPER_JANERAL` (~9s → ~4s), e dar vantagem mecânica real à `MARY` (hoje `44 dmg` no SP, sem alcance duo e sem Super).
- **HUD da Mary:** trocar nameplate para `P1 • MARY` e desabilitar/esmaecer o brilho de `★` enquanto `maryActive` (ou fazer apertar `★` com 100% devolver pro Millipe disparando a Autocaravana!). Aumentar `.mary-call-action` de `36px` para `44px` em `<=720px`.
- **Manual `? GOLPES` fiel ao lutador:** ocultar `↓+SM GRANADA`, `→+SM GANCHO` e `←+SM FURACÃO` quando o lutador não for o Gostoso (`index.html:665-676`, `src/main.js:4314`).
- **Copy PT-BR:** padronizar `SB/SA/SM/CB/CA/★` entre Capa e Manual; trocar `✕ SAIR` (fullscreen) por `⤡ JANELA` (`src/main.js:5947`); traduzir `DASH → CORRIDA`, `HITS → GOLPES`, `Tag-In → Troca`, `BOSS → CHEFE`; usar `R$&nbsp;13` no PIX (`index.html:545`); limpar `towerPickPending = false` no `← CAPA` (`src/main.js:5521`).
- **Acabamento visual:** *despill* verde-ciano na peruca da Nikele (`assets/sprites/nikele-wig.webp`); limpar 4px de espuma vazada em `mary-projectiles.webp`; reduzir silhuetas do Totem da Torre de `96px` para `74–82px` (não colidir entre degraus) e diferenciar silhueta da Fase Bônus; remover `assets/poster-bora-pra-rua.png` (3,07 MB morto).
- **Higiene Web & Áudio:** auto-hospedar `Barlow Condensed` (`.woff2`, ~45 KB) para 100% offline; eliminar envio duplicado no GoatCounter (`src/main.js:4559-4577`) e trocar `//gc.zgo.at/count.js` por `https://`; evitar `net::ERR_ABORTED` de BGMs fazendo batch de `syncBgmContext()` + `preload='metadata'`; remover 22 áudios nunca tocados da carga inicial + 2 chaves ausentes (`announcer_hyper_finish`, `announcer_fight`); adicionar sting mágico na entrada da Nikele e sliders básicos de volume BGM vs SFX; adicionar timeout de ~6s no `finishWindow` do `EXPLODE` e limpar `state.delayedProj` em `resetRound()`; chamar `dummy.applyPhysics()` antes do `return` em `src/ai.js:808` e ignorar projétil inimigo durante `ROLL` (`ai.js:608`).

---

## 7. Plano de Ataque em 4 Lotes para Virar **GO** até Domingo (20/12)

1. **Lote 1 — Estabilidade & Combate Crítico (~30 min):**
   - P0-1 (`triggerMaryTag` sem `hero.grounded = false` + `moveHasHit`/`moveHitConnected`)
   - P0-2 (Super infinito `0 || 8` + economia de barra na Torre)
   - P0-3 (avanço de andar ao apertar botão na vitória da Torre)
   - P1s instantâneos: `SUPER_LULY_3` (`hitCooldown--`), Fase Bônus 30s (`981-982`), Counter `wasAttacking` (`1489`), Recontagem Time Over (`2399`/`2419` + `PERFECT`), `state.breaker` no `resetRound()` e ajuste de `QUEBRA TUDO!!` (somente em `HITSTUN`, 1 leitura limpa no 2º+ hit).
2. **Lote 2 — Áudio Multiplataforma & Mixagem (~1h):**
   - P0-4 (reencodar `assets/sfx/*` para MP3/M4A 44,1 kHz mono — destravando iPhone/iPad/Safari e derrubando 192 kHz/Theora)
   - P0-6 (remover `playVictoryCrowd()` da linha `858`, corrigir `unlockOnFirstGesture` no Splash, remover órfãos `special_coringa_*` e regularizar `CREDITOS-AUDIO.md`)
   - P1s: vozes por oponente (parar de usar `'BIRO'` para Muro/Nikele/Fátima/Pyx), tirar latido do `playPixChime`, rotear `QUEBRA TUDO!!` no canal WWE, corrigir Editor de HUD na música (`main.js:401`) e normalizar true-peak `-1,5 dBFS`.
3. **Lote 3 — Boot Rápido, PWA & Copy de Lançamento (~1h):**
   - P0-5 (boot `<3 MB` só com Splash/Capa/HUD + carga sob demanda + remover rajada de 85 MB do `sw.js activate`)
   - P0-8 (remover banners `BETA TESTE FECHADO`, atualizar SEO/OG/JSON-LD/`?v=`/`sitemap.xml`, adicionar `stage-cascais.webp` + Cache-First com `ignoreSearch: true` no `sw.js`, adiar `reload()` do SW fora de combate)
   - P1: corrigir `CNAME`/`favicon.ico` em `tools/build_release.mjs`, remover `poster-bora-pra-rua.png` (3,07 MB) e auto-hospedar `Barlow Condensed`.
4. **Lote 4 — UX/Mobile & VFX Visíveis (~45 min):**
   - P0-7 (`hidden` em `REC`/`PRINT`, `.util-btn[hidden]`, altura dos botões de topo no mobile, corrigir cortes `COMB`/`RUA BRASILEIR`/`06 • CABA`/`ESCOLHA SEU LUTADOR` e os 4 nomes no Elenco Paisagem, adaptar Pausa/Elenco ao Modo Torre)
   - P1s: mover `raios-especial-4x4.webp` para `_drawHyperBackground`, esconder sombra órfã da van do Millipe, limpar coluna 0 da bandeira de Cascais (`portugal-flag-4x4.webp`), ajustar `TACA-LHE PAU!` (`~50f`), não auto-confirmar luta no 1º clique do card do Elenco e corrigir `Space`/`Esc`/gamepad/acessibilidade `reduceFlash`.

---

## 8. Checklist Final GO / NO-GO Pós-Correções

- [ ] Zero `pageerror` no playtest completo (especialmente atender/voltar/desligar Mary).
- [ ] Áudio SFX + Locutor WWE + BGM tocando limpos em **iPhone/Safari** e **Android/Chrome** (sem sobreposição na Vitória nem no Splash).
- [ ] Boot em 4G simulado `< 6s` (localhost `< 2s`), sem precache em rajada de 85 MB no `activate`.
- [ ] Modo Torre completo testado do Andar 1 ao Chefão: vitória avança andar com botão, Fase Bônus roda em 30s, `SUPER_LULY_3` conecta multi-hit, barra `★` não auto-recarrega.
- [ ] Zero corte de texto em Desktop (`1280×720`), Mobile Retrato (`390×844`) e Paisagem (`844×390`); `REC`/`PRINT` obedecendo ao LED; selos de Beta Fechado removidos e SEO/OG atualizados (`8 lutadores, 7 cenários, Modo Torre`).
- [ ] `stage-cascais.webp` funcionando offline; `node --check` verde em todos os `src/*.js` e `sw.js`; *fast-forward merge* `beta-torre → main` validado em `https://boraprarua.games/`.
