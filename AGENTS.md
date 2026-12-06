# Continuidade — Bora Pra Rua

Guia rápido de retomada para qualquer nova sessão de trabalho no repositório **`rfmss/boraprarua`** (`/workspaces/boraprarua`).

- **Site publicado (GitHub Pages):** `https://rafa.pro.br/boraprarua/`
- **Laboratório do Personagem:** `https://rafa.pro.br/boraprarua/teste-anatomia.html`
- **Push para `rfmss/boraprarua` dentro deste Codespace:** o `GITHUB_TOKEN` padrão do container pertence ao repo `escrevaral`; usar a credencial OAuth do `gh` via:
  ```bash
  GIT_TERMINAL_PROMPT=0 git -C /workspaces/boraprarua -c credential.helper= -c credential.helper='!env -u GITHUB_TOKEN gh auth git-credential' push origin main
  ```

## Estado Fechado e Aprovado (05/12/2026 — `v0.9.29`)

1. **Identidade & Migração:**
   - Jogo rebatizado para **Bora Pra Rua** e migrado de `rellikfight` para `rfmss/boraprarua`.
   - **Tempo de Round:** **90s** (`ROUND_TIME_SECONDS = 90` em `src/constants.js`), placar central com alerta nos últimos 10s, `TIME OVER!` e botão `↻ 90s`.
   - **Abertura de Round (estilo *Street Fighter Alpha 3*):** `< 3s` (`2.6s`) letreiro diagonal **`BORA`** / **`pra`** *(menor, no meio)* / **`RUA`** → `2.0s` call to action **`LUTAR!`** liberando a arena e o relógio de `90s`.
   - **Nomenclatura Oficial:**
     - Especiais: **`RAJADÃO`**
     - Finalizações (*Fatalities*): **`EXPLODE`**
     - Escala oficial de Hits (`getComboTitle` em `src/main.js`, `v0.9.19`):
       - `1`: **TOMA** | `2`: **MELHORE** | `3`: **TRIPLO** | `4`: **QUATRÃO** | `5`: **COMBO** | `6`: **SIX** | `7`: **SEVEN** | `8`: **INFERNO** | `9`: **BRUTAL** | `10`: **AMASSOU** | `11`: **JANTOU** | `12`: **LACROU** | `13`: **CARAI?** | `14`: **MATOU** | `15`: **DESTRUIU** | `16`: **AGORA MORREU** | `17`: **TÁ VIVO AINDA?** | `18`: **FOI DE ARRASTA** | `19`: **SÓ O CORPO** | `20`: **CPF CANCELADO** | `21`: **VIROU SAUDADE** | `22`: **MORRE DIABO** | `23`: **FOI** | `24`: **COM** | `25`: **DEUS** | `26`: **JAMAIS** | `27`: **TOLERAREI** | `28–50`: **ULTRA COMBO** | `51+`: **SENTE O RAJADÃO**

2. **Carcaça Física Game Boy Horizontal & Editor Livre (`v0.9.5`):**
   - **Zero tela preta, zero `#000000` e zero `#ffffff` absolutos** (neurociência visual calibrada pelo contraste suave do E-Ink do Escrevaral).
   - **Toggle `☀ DIA` ↔ `🌙 NOITE`** salvo em `localStorage` (`bpr_gb_theme`): Cinza-Sálvia Lavado (`#c5cac1`) ↔ Grafite-Sálvia Noturno Opaco (`#262b29`).
   - **Telinha central ampliada no Tablet VAIO TL10 (`5:3` / `16:10`):** `@media (max-aspect-ratio: 18/10) and (min-width: 820px)` sobe para `width: 70%` e `height: min(calc(100dvh - 20px), 52vw)` (+27% de área visível no tablet, preservando celular 20:9 em 65%/44vw e câmera à prova de corte).
   - **Modo Game Boy Clássico em Pé (Retrato — `v0.9.10`):** removido o aviso de girar o celular; no modo retrato (`@media (orientation: portrait)`), a carcaça vira um Game Boy DMG-01 vertical jogável (barra superior compacta + telinha `92vw` na metade superior + D-Pad e 6 botões em 2×3 na metade inferior, com slot independente `bpr_hud_layout_portrait_v1` no `HudEditor`).
   - **PWA Auto-Update sem cache preso (`v0.9.28`):** `sw.js` reinstala com `cache: 'reload'`, revalida HTML/JS/CSS com `cache: 'no-cache'` (mantendo fallback offline intacto) e `src/main.js` registra com `updateViaCache: 'none'` recarregando automaticamente uma vez no `controllerchange` quando sai versão nova.
   - **Editor Livre Blindado (`src/hud-editor.js`):** fluxo transacional com snapshot ao abrir, botão **`CANCELAR`** (e `Escape` / fechar `EDITAR` sem sobrescrever), **`SALVAR PADRÃO`** que fixa o estado atual como padrão persistente por preset (`customByPreset`) e por orientação (retrato/paisagem separados), proteção contra reset ao clicar no preset ativo e **`RESETAR` em 2 toques** (`CONFIRMAR RESET?`), além do modo agrupado **`6 BOTÕES`**.

3. **Áudio & Trilha Sonora (`v0.9.5`):**
   - **BGM Aleatória por entrada:** `assets/bgm/rage-against-it-all.mp3` e `assets/bgm/rage-against-it-all-2.mp3` em streaming leve (`HTMLAudioElement` → `bgmBus` com *Audio Ducking* e pausa automática ao ocultar aba/desligar `SOM`).
   - **34 SFX/Vozes reais equalizados e normalizados** (OGG Vorbis 44.1kHz Mono, `highpass=45–80Hz`, RMS padronizado por categoria e true-peak limiter `-1.2 dB` a `-2.3 dB` — zero clipping, zero sobressalto):
     - **`announcer_round1.ogg` (`v0.9.17` + fix `v0.9.20`):** trecho limpo `"Bora pra rua!"` (0,94s) pré-baixado imediatamente no boot, com auto-unlock no carregamento, verificação de `ctx.state === 'running'` (sem descartar `pendingRoundIntro` enquanto suspenso) e disparo garantido no `resume()` / `↻ 90s` junto do letreiro `BORA / pra / RUA`.
     - **`special_fazol_call.ogg` (`v0.9.18`):** substituído o áudio teste `"Palestina livre!"` pelo primeiro coro da multidão `"FREE, FREE PALESTINE!"` (`1.59s`–`3.65s`, 2,06s) de `PegarOPrimeiroFreePalestineDaMultidao.mp3`, entrando no começo do Especial `FAZ O L`.
     - **`special_fazol_brasil.ogg` (`v0.9.17`):** faixa `"Eu também quero ir pro Brasil!"` (2,82s) adicionada como nova camada de áudio no Especial `FAZ O L` do Gostoso da Paulista, entrando na arrancada da passeata (`onCrowdRushFire`) logo após `special_fazol_call.ogg` com BGM em *ducking*.

4. **Lutadores, Hadouken & Especial `FAZ O L` Cinematográfico (`v0.9.9` — `src/character-rig.js`, `src/renderer.js`):**
   - **Molde Base "Funko Pop" (corpo sempre íntegro — zero `squashX/Y` afinando/achatando o boneco em `src/renderer.js` `_drawFighter`, zero braços/pernas Dhalsim):** elasticidade controlada **apenas** nas mãos (punhos/tapão) e pés (tênis/chutão) nos combos, pulo em bolinha giratória estilo MK, agachar plástico, **poses aéreas uniformes (`v0.9.27`)** (socos aéreos `AIR_LP/MP/HP` e estrela aérea `AIR_SP` com tronco firme na vertical e perninhas recolhidas no ar; chutes aéreos preservados) e **6 poses dramáticas de `HITSTUN` para o Biro** com **expressões faciais de dor reais** (olhos arregalados `hurtWide`/`hurtScream`, careta `hurtWince` `> <` com braços escancarados/cara virada) + **queda rente à calçada (`KNOCKDOWN` corrigido em `v0.9.26` sem flutuar)** e levantamento (`onGetup`) garantidos após qualquer combo aéreo. **Biro (`v0.9.20`)** vestido sobre esse mesmo molde oficial com terno escuro, camisa branca em V, gravata azul royal com balanço, lapela com pin dourado/verde, punho branco + relógio prateado, sapato social polido e cabelo curto grisalho com entradas. *(Nota: experimento geométrico isolado em `teste-anatomia.html` foi reprovado pelo autor — manter o molde oficial de `src/character-rig.js`.)*
   - **Identidade visual Estrela Branca + Vermelho (`v0.9.11` + `v0.9.23`):** todos os golpes, impactos (hitsparks), Hadouken (estrela reta na labareda vermelha, com **dissipação em anel oval de puffs de fogo estilo Capcom** ao acertar o Biro ou tocar a calçada no `AIR_SP`), Granada/Bomba (estrela branca crescendo e sumindo sobre explosão vermelha), Shoryuken e Tatsumaki unificados na estrela branca de 5 pontas com fundo vermelho.
   - **Guia Ilustrado de Golpes, Combos & Aviso Legal (`? GOLPES` — `v0.9.15`):** encarte estilo manual de Game Boy mostrando os 6 botões coloridos, os 4 especiais do `SP` + `★ FAZ O L`, receitas visuais de combo de chão/ar/especial e aviso jurídico completo de paródia/sátira cultural (art. 5º, IV e IX da CF e art. 47 da Lei 9.610/98).
   - **Barra Superior Enxuta, `⛶ TELA` Fullscreen & Painel `⚙ OPÇÕES` (`v0.9.13`):** botão `⛶ TELA` / `⛶ SAIR` funcionando tanto em pé quanto deitado (sem travar orientação); barra superior só com o essencial (`90s`, `BIRO`, `? GOLPES`, `DIA/NOITE`, `SOM`, `⛶ TELA`, `⚙ OPÇÕES`); painel `⚙ OPÇÕES` organizado em 4 seções limpas; pulsos hápticos reforçados (`22–30ms` / `[30,26,48]` no Super).
   - **Regra de Ouro de Combo → Especial Blindada (`v0.9.14` + `v0.9.16`):** acionar `★` durante qualquer combo (chão, `SP`, Launcher ou Air Rave) cancela com buffer estendido (`+10` frames), impede bloqueio em `HITSTUN`/`KNOCKDOWN`, congela/puxa o oponente para dentro da passeata (`pullToY`), dispara sempre o hit final na cauda da multidão e mantém o total de hits (`displayHits`) visível por ~1,2s após o fim do combo.
   - **Especial `FAZ O L` — Cinemática em 4 atos com Artes Fiona Staples:**
     1. **Close-up de 0.55s (`assets/fazol-closeup.webp`):** faixa diagonal anime dando zoom no rosto furioso do Gostoso da Paulista (sem letreiro por cima do rosto) + coro real da multidão `"FREE, FREE PALESTINE!"` (`special_fazol_call.ogg`).
     2. **Rajadão Palestina atrás de tudo + Ponto de Ônibus em contra-plongée (`assets/fazol-bus-stop.webp`, recorte e marquise reparados em `v0.9.29` sem halo branco nem buraco no teto):** feixe monumental nas cores da bandeira da Palestina rasgando o fundo; Gostoso da Paulista sobe na marquise com a **mãozona simples estilo Fiona Staples / luva de estádio fazendo `"L"` (`assets/fazol-hand-l.webp`, `v0.9.29`, limpa sem borda branca nem acessórios)** presa ao pulso e a outra tremulando a bandeira da Palestina (sem balões de texto).
     3. **Passeata Fiona Staples (`assets/fazol-passeata.webp`):** arte única arrastando tremendo pela calçada com **bandeiras do Brasil e da Palestina tremulando ao vivo**, faixa `"Eu também quero ir pro Brasil!"` (`special_fazol_brasil.ogg`) em paralelo aos FX de impacto (BGM em *ducking*).
     4. **Descida:** ao terminar a passeata, ele salta de volta pra calçada.
   - **Especial antigo (`SUPER_OPTIC_BLAST` / Mega Optic Blast):** preservado integralmente para uso em outro personagem futuro.
   - **4 Especiais no Botão `SP` (Rajada):** Neutro+`SP` (Hadouken Estrela), `↓+SP` (**Granada/Bomba**), `→+SP` (**Shoryuken** com corpo firme) e `←+SP` (**Tatsumaki Senpu-kyaku** giratório 3-hits).

## Próximos Passos ao Retomar (05/12/2026 — Plano de Elenco em `docs/PLANO-ELENCO.md`)

- **Etapa 1 concluída (`v0.10.0`):** Plano oficial fechado em `docs/PLANO-ELENCO.md`; Logo Boné azul **`BORA PRA RUA`** (`assets/logo-bone.webp` + `assets/icon.svg`); **Tela de Seleção** em grid vermelho com os 7 slots jogáveis sempre contra o Biro (`#roster-modal` + botão `★ ELENCO`); **Vitória Garantida** (vida do Biro chega a 0 sem auto-regen, Biro nunca vence mesmo no `TIME OVER!`, Pose de Vitória do Gostoso fazendo `"L"` + bandeira, e Tela de Vitória estilo **`13ORA`** `#victory-modal`); **Caramelo removido do cenário do Barzinho**; e **Upgrade do Especial `FAZ O L`** com ilustração gigante em cores chapadas estilo Fiona Staples (`assets/fazol-sling-bg.webp`) atrás e efeito de luz reduzido.
- **Etapas 1 a 8 100% concluídas e publicadas (`v0.17.0` — todo o Plano de Elenco em `docs/PLANO-ELENCO.md` entregue!):**
  - **7 Slots Jogáveis (9 personagens) todos contra o Biro (Vitória Garantida):**
    1. **Gostoso da Paulista:** Especial `FAZ O L` com ilustração gigante Fiona Staples ([fazol-sling-bg.webp](assets/fazol-sling-bg.webp)) + áudio protegido no pool `voiceChannels` + Pose de Vitória `"L"` + bandeira.
    2. **Luly:** Silhueta chubby com barriguinha, 4 looks persistentes em ciclo `1→2→3` (*Luly 4* Urna → Terno; *Arma Secreta* Vovó + Cabine + `special_urna_pililim.ogg` → Chapéu; *Lula nas Redes* Selfie tela cheia + Jovens → Óculos estrela + camisa branca), `SP` Chapéu Panamá e Vitória **Hang Loose**.
    3. **Janeral:** Camisa verde-amarela genérica → farda do Exército do Luly no Especial **`PESSOAL, EXPLODE!`** (avalanche de likes/chat/hashtags/compartilhar + selfie com Luly de óculos estrelinha [janeral-selfie-fg.webp](assets/janeral-selfie-fg.webp)), `SP` balões aleatórios (`VAGABUNDO!`/`FAKE NEWS!`/`BANDIDO!`) e Vitória **Continência**.
    4. **Namastreze:** Pose única em **lótus** + movimentação por **teleporte** + **Aura/Busto Azul** batendo por ele, `SP` **`ATÉ TEU PAI!`**, Especial **`ABRE O SIGILO`** (cenário escuro + fantasmas) e Vitória **`LULYSTÊ!`**.
    5. **Pyx & Karamelo:** Dupla canina simultânea alternando golpe a golpe no combo, `SP` **Águia Morta**, Especial **Mega Cachorro de Metal + Rajadão Verde e Amarelo**, Vitória **em cima da Águia Morta** (e Caramelo removido do cenário do Barzinho).
    6. **Mallipe:** Dupla anos 80 **de patins** alternando golpe a golpe, `SP` **Globo Espelhado**, Especial **Globo Espelhado + Patinação + Beijo Neon**, Vitória **testas coladas iluminadas**.
    7. **My name is Fatima. I am not Bibi:** Burca azul-celeste plissada → no `SP` arremessa a própria burca que envolve e sufoca o Biro (estilo Capa do Dr. Estranho) revelando o **traje típico tradicional afegão**; Especial **`NÃO NOS CALARÃO!!`** (marcha + onda); Vitória em **traje moderno novaiorquino**.
  - **Finalizações `EXPLODE` (Etapa 8):** Ao zerar a vida do Biro abre janela de `2.2s` **`EXPLODE ELE!! (APERTE ★)`** (grátis!) disparando finalizações em tela cheia na estética alto contraste vermelho/preto/ciano + balão roxo (**Lula Maromba** [lula-maromba-explode.webp](assets/lula-maromba-explode.webp) pro Luly, **cama de motel → blackout `"CENSURA NUNCA MAIS"`** pro Mallipe e finalizações próprias para os demais!).
- **Upgrade Visual de Qualidade Unificada (`v0.18.0` — validado no Chrome com capturas de todo o elenco!):**
  - **Mallipe & Fatima portados para o motor oficial articulado (`CharacterRigRenderer` em `src/character-rig.js`):** Mallipe agora luta com os **dois** patinadores articulados com IK de 2 ossos, patins com rodinhas neon rosa/ciano, shorts, meias listradas anos 80, jaqueta vermelha aberta (sem cruz) + polo branca e pose de vitória de testas coladas; Fatima tem burca azul-celeste fluida articulada (zero linhas internas), vestido típico afegão ricamente bordado ao arremessar a burca, trench coat novaiorquino na vitória e **capa da burca orgânica** sufocando o Biro (`drawBurkaTrapOnBiro`).
  - **Namastreze & Stand Guerreiro Azul (`src/roster-fx.js`):** escalado ~1.24× em silhueta externa única sem strokes internos, com busto espiritual azul musculoso esculpido e braço/punho gigante contínuo (sem emenda no ombro).
  - **Pyx & Karamelo (`src/roster-fx.js`):** escalados ~1.30× em 2-pass silhouette cel-shaded sem linhas internas, perninhas animadas, bolinha giratória de pulo/roll, patada elástica e plaquinha `PIX` 100% legível.
  - **Luly & Janeral (`src/character-rig.js`):** barba orgânica do Luly deixando bochechas/nariz livres + camisa sem mancha rosa na barriga; mangas curtas amarelas com punho verde, gola V verde e cabelo cacheado na silhueta do Janeral.
  - **Acabamento global (`src/main.js`):** hitsparks personalizados nas cores de cada lutador + 8º card **`🎲 ALEATÓRIO`** completando o grid 4×2 vermelho da tela de seleção.
- **Refino Geral dos Especiais e Finalizações `EXPLODE` (`v0.19.0` — todos jogados e validados no Chrome!):**
  - **Luly (`src/renderer.js`):** **Urna Eletrônica 3D** em perspectiva com LCD `PRESIDENTE [1][3]`, teclado completo `1–9` + `BRANCO`/`CORRIGE`/`CONFIRMA` e ondas do `PILILIM!`; **Cabine de Votação 3D** com varão metálico, cortina azul plissada balançando quando a Vovó vota e `ZONA 13 • SEÇÃO DO POVO`.
  - **Janeral (`src/roster-fx.js`):** avalanche real de **corações 3D**, **botões de like 👍**, **balões de chat com pontinha**, **botões verdes de compartilhar** e tags `#13`/`#EXPLODE`/`#BORA!!`.
  - **Namastreze (`src/roster-fx.js`, `src/renderer.js`):** backdrop noturno desenhado atrás (mantendo Namastreze iluminado com aura zen), **mandala geométrica giratória** de estrela de 6 pontas sob o Biro e **7 espectros etéreos alongados** (zero Pac-Man).
  - **Pyx & Karamelo (`src/roster-fx.js`):** **Super-Robô Mecha-Dog** cel-shaded com cabeça canina blindada, orelha dourada, visor verde-laser, mandíbula com presas de aço, ombreira e reator **`PIX`**, disparando **Rajadão Verde-Amarelo** pulsante com anéis de energia e raios.
  - **Mallipe (`src/roster-fx.js`, `src/renderer.js`):** **globo espelhado facetado real** girando com reflexos estrelados, **pista synthwave neon anos 80** em perspectiva no chão e a dupla realmente se unindo frente a frente no clímax do **`♥ BEIJO NEON!! ♥`** com corações cel-shaded.
  - **Fatima (`src/roster-fx.js`):** **Marcha das Mulheres** em 2 fileiras de profundidade com figuras articuladas de burcas plissadas esvoaçantes, mastros de madeira reais (`FATIMA!`, `DIREITOS!`, `LIBERDADE!`, `NÃO NOS CALARÃO!`) e faixas diagonais dourada/azul.
  - **Finalizações `EXPLODE` em Xilogravura 3-Cores (`src/roster-fx.js`):** eliminado o fallback geométrico esquisito — todos os lutadores agora exibem **pôsteres de alto contraste em xilogravura 3-cores** (`#b82630` vermelho, `#100e18` preto, `#56c4e8` ciano via cache offscreen Zero-GC sobre os retratos HD oficiais) + balão poligonal roxo; e a cena do **Mallipe** traz o quarto de motel em xilogravura 3-cores com cone de luz do abajur clicando `*CLICK!*` → blackout neon **`CENSURA NUNCA MAIS`**.
- **Mini Teatrinhos de `EXPLODE`, 3 Closes do Mallipe, Megazord da Fiona & Pacote de Novos Áudios (`v0.21.0` — 06/12/2026 — 100% FECHADO!):**
  - **Todas as 9 artes pendentes da Fiona entregues, convertidas em WebP otimizado e integradas (`src/renderer.js`, `src/roster-fx.js`, `sw.js`):**
    - `assets/fatima-closeup.webp` (**REFEITA**: bandeira de Israel substituída cirurgicamente pela **bandeira da Palestina**, mantendo todo o resto intacto!).
    - `assets/megazord-dog.webp` (sprite recortado sem fundo do Super-Robô Megazord de Metal com reator `PIX` alinhado ao Rajadão Verde e Amarelo!).
    - `assets/gostoso-explode.webp`, `assets/janeral-explode.webp`, `assets/namastreze-explode.webp`, `assets/fatima-explode.webp` (com bandeiras do Brasil e da Palestina, zero bandeira de Israel!), completando 100% dos `EXPLODE` de todo o elenco junto de `lula-maromba-explode.webp`, `mallipe-explode.webp` e `pyx-karamelo-explode.webp`.
    - **3 closes do Especial (`★`) do Mallipe:** `assets/mallipe-sp-close1-beijo.webp`, `assets/mallipe-sp-close2-dorso.webp`, `assets/mallipe-sp-close3-costas.webp` (28 frames cada + clique de câmera nas transições).
  - **11 novos áudios normalizados (`loudnorm` + `alimiter`) e integrados (`src/audio.js`, `src/main.js`, `index.html`):**
    - **Especiais & `EXPLODE` (OGG Vorbis 44.1kHz Mono em `assets/sfx/` no pool protegido + BGM ducking):**
      - `special_luly_anunciacao.ogg` (`EspecialdoLula.mp3` — *Luly 4* e `EXPLODE` Lula Maromba)
      - `special_luly_trump.ogg` (`OutrosspecialdoLulaTrump.mp3` — *Lula nas Redes*)
      - `special_dogs_theme.ogg` (`MusicadospecialDogs.mp3` — Especial Megazord Pyx & Karamelo)
      - `special_dogs_orig.ogg` (`VideoOriginaldosdogs_coringa.mp3` — `EXPLODE` Pyx & Karamelo)
      - `special_fatima_march.ogg` (`primeirosSegundosAntesdeComecarOInstrumental_especialFatima.mp3`, `0.00s–3.82s` exatos antes do piano — Especial Fátima)
      - `special_fatima_speech.ogg` (`KamalaEspecialFatima.mp3` — *"This is not culture. It is not religion."* no `EXPLODE` da Fátima)
      - `special_coringa_trabalhador.ogg` (`MusicaCoringaTrabalhador.mp3` — Especial e `EXPLODE` Janeral)
      - `special_coringa_hino.ogg` (`MusicaCoringaHinoNacional.mp3` — `EXPLODE` Gostoso & Namastreze)
      - `victory_crowd.ogg` (`QuandoORoundTerminaMusicadaVitoria.mp3` — ovação da multidão ao finalizar o round!)
    - **BGMs em streaming leve (`assets/bgm/`) + seletor `🎵 TROCAR` em `⚙ OPÇÕES`:**
      - Pool principal sorteado no boot: `Rage Against It All`, `Rage Against It All 2.0`, `Olha Lá` (`olha-la.mp3`) e `Free Free Palestine` (`free-free-palestine.mp3`), mais os 3 coringas selecionáveis no menu (`trabalhador-coringa.mp3`, `hino-nacional-coringa.mp3`, `dogs-original-coringa.mp3`).
