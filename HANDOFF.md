# HANDOFF — Bora Pra Rua (Retomada Imediata em Qualquer Máquina)

> **Palavra-chave de retomada:** quando o autor ligar o `agy` e disser **`bora pra rua`** (mesmo sem contexto extra), siga imediatamente o protocolo abaixo:
> 1. Leia este arquivo (`HANDOFF.md`) + `docs/prompts/FILA-SPRITES-ELENCO.md`.
> 2. Rode `git pull --ff-only origin main` para garantir que está na versão mais recente publicada.
> 3. Mostre em 5–6 linhas o estado atual (`v0.49.8`), os 3 próximos passos naturais e pergunte por qual lutador/ajuste o autor quer começar — ou já execute direto se ele tiver enviado uma folha/imagem ou pedido específico.

---

## 1. Snapshot Atual (10/12/2026)

- **Repositório:** `rfmss/boraprarua` (branch `main`, trabalhar direto na `main`)
- **Site ao vivo (GitHub Pages):** `https://rafa.pro.br/boraprarua/`
- **Versão atual:** **`v0.50.0`** (**Lançamento Beta Aberto Completo — 5 Cenários Vivos + Arremate Final de Sound Engineering + Oficina do Beta + SEO + Pôster + Clipes MP4!**
  - **5 Cenários Brasileiros animados em 60fps** (`src/constants.js`, `src/renderer.js`): *Rua Brasileira* (`stage-barzinho.webp`), *Avenida Paulista* (`stage-paulista.webp` com MASP/semáforos/trânsito), *Brasília — A Rampa* (`stage-brasilia.webp` com espelho d'água/bandeira), *Praia do Nordeste* (`stage-praia-nordeste.webp` com ondas/gaivotas) e **Boss Stage Quântico PB — 100 Qubits (`stage-quantico-ne.webp` com show exagerado de Bobina de Tesla reativo aos impactos!)**, com seletor na Seleção (`🎲 ALEATÓRIO (5)` ou fixo) e troca ao vivo na Pausa.
  - **Sound Engineering Final (CC0 reais normalizados):** impactos estalados em camadas estilo *MvC1*, vozes femininas reais para Fátima (`voice_female_*`), latidos para Pyx & Karamelo (`voice_dog_*`), estalo elétrico `tesla_zap.ogg` no Boss Stage e trilhas 8-bit dedicadas para os 5 cenários (`stage-paulista.mp3`, `stage-brasilia.mp3`, `stage-praia-nordeste.mp3`, `stage-quantico-boss.mp3` + Suno na Rua Brasileira).
  - **Boot Loader Rápido & 100% Completo:** barra e frase única no mesmo ângulo `-6deg` esperando 100% das imagens (`img.decode()`) + 100% dos SFX em RAM antes de liberar o jogo (zero pop-in e zero lag de som).
  - **`OFICINA DO BETA` (revisada por pares):** abas `★ IDEIAS` (Lutador/Cenário/Golpe), `🐞 BUG` (com metadados técnicos sem PII) e `💬 NOTA` + transporte GET corrigido no GoatCounter + anti-PII/anti-spam + botão 1-clique **`📋 COPIAR PIX`** (`rafamass@proton.me`, PIX fixo R$ 13 com prestação de contas aberta) + `desenvolvido por @xrafamass` padronizado em tudo.
  - **SEO, Proteção & Kit de Lançamento:** Open Graph (`assets/og-bora-pra-rua.jpg`), Twitter Card, JSON-LD `VideoGame`, `robots.txt`, `sitemap.xml`, `tools/build_release.mjs` (bundle minificado/ofuscado), Pôster Oficial (`assets/poster-bora-pra-rua.png`/`.webp`), 4 clipes reais de combos (`media/combos/*.mp4`) e Minimanual completo em `docs/PLANO-LANCAMENTO-BETA.md`.)
- **Pendentes na fila `ask64` + *Smears*:** apenas **`BIRO`** (`ask48`) e **`FATIMA_REVEAL`** (Ato 2, `ask48`) — todos os outros 10 conjuntos já estão no padrão `ask64`.
- **Fila de Arte / Próxima Cota Agendada:**
  - Upgrade `ask64` de `BIRO` e `FATIMA_REVEAL` (Ato 2);
  - Pôster Promocional *MSHvSF* + futura tela pré-luta no mesmo estilo (`docs/prompts/POSTER-PROMO-MSHVSF.md`).
- **Push dentro do Codespace `escrevaral`** (caso `GITHUB_TOKEN` seja do outro repo):
  ```bash
  GIT_TERMINAL_PROMPT=0 git -c credential.helper= -c credential.helper='!env -u GITHUB_TOKEN gh auth git-credential' push origin main
  ```
  *(Em outra máquina autenticada direto no GitHub/SSH/gh, um `git push origin main` normal funciona direto.)*

---

## 2. O Que Já Está Publicado e Aprovado (v0.31.0 → v0.40.0)

- **JANERAL — Storytelling Completo em 128 Poses (`ask64 × 2`, `v0.40.0`):**
  - **Ato 1 (`JANERAL`, 64 poses):** Camisa do Brasil (amarela com gola V e punhos verdes) + físico atlético com **tanquinho aparecendo nos combos** (`assets/sprites/janeral-sheet-1..4.webp`, `ref_h=302.5`).
  - **Virada ao vivo no 1º Especial `★ PESSOAL, EXPLODE!` (`hero.outfit = 'farda'`) → Ato 2 (`JANERAL_FARDA`, 64 poses):** **Farda de General do Exército do Luly** com estrelinhas douradas, coturno preto e tanquinho nos combos (`assets/sprites/janeral-farda-sheet-1..4.webp`, mesmo `ref_h=302.5`)!
- **LULY — Storytelling Completo em 128 Poses (`ask64 × 2`, `v0.39.0` → `v0.39.1`):**
  - **Ato 1 (`LULY`, 64 poses):** Campanha na Rua — boné vermelho + camisa azul-marinho + calça preta + tênis preto/branco (`assets/sprites/luly-sheet-1..4.webp`, `ref_h=304.5`) com ginga/capoeira popular, punho gigante elástico, *smear frames* e Vitória Hang Loose.
  - **Virada ao vivo no 1º Especial `★` → Ato 2 (`LULY_REVEAL`, 64 poses):** Presidente — terno azul-marinho + gravata azul estampada + Chapéu Panamá de palha bege (`assets/sprites/luly-reveal-sheet-1..4.webp`, mesmo `ref_h=304.5`)!
- **NAMASTREZE — Padrão Ouro `ask64` (64 Poses Monge em Lótus + Stand Guerreiro Azul estilo JoJo, `v0.38.0`):**
  - 4 folhas `4×4` (`assets/sprites/namastreze-sheet-1..4.webp`, `ref_h=296.0`, `drawHeight: 224`, sem Reveal): Namastreze sempre sereno em Lótus enquanto o Stand Guerreiro Azul desfere todos os socos (`LP ≠ MP ≠ HP` com punho astral 1.6×), chutes (`LK ≠ MK ≠ HK` 4 quadros), guardas e combos aéreos; Vitória `LULYSTÊ!` com Stand fazendo `"L"`, Especial `★ ABRE O SIGILO` com olhos brilhando e reações cartoon quando quebra o zen!
- **PYX & KARAMELO — Padrão Ouro `ask64` (64 Poses Dupla Canina Cartoon Coreografada, `v0.37.0`):**
  - Dupla coreografada na mesma célula (`assets/sprites/pyx-karamelo-sheet-1..4.webp`, `ref_h=220.5`, sem Reveal): Pyx (verde-oliva, coleira amarela + plaquinha) & Karamelo (vira-lata caramelo) alternando golpes (`LP` Pyx → `MP` Karamelo → `HP` catapulta com mordida gigante elástica; `LK` Karamelo → `MK` coice Pyx → `HK` coice gigante 4 quadros), bolinha yin-yang giratória, uivo sincronizado no Especial `★ MEGA DOG` e Vitória sobre a Águia Morta!
0. **GOSTOSO DA PAULISTA — Padrão Ouro `ask64` (64 Poses Muay Thai + *Smear Frames*, `v0.36.0` → `v0.36.1`):**
   - Refeito do zero em 4 folhas `4×4` (`assets/sprites/gostoso-sheet-1..4.webp`, `ref_h=287.5`, `--protect-white` + limpeza cirúrgica de bolsões): `LP ≠ MP ≠ HP` (com punho elástico Darkstalkers 1.6× no `HP`), `LK ≠ MK ≠ HK` (4 quadros com vulto ascendente + tênis gigante + Joelhada Voadora), combos aéreos completos e pose épica `★ FAZ O L!` com bandeira da Palestina. Som e cinemática do Especial preservados.

1. **MALLIPE — Storytelling Completo em 128 Poses (`v0.34.0` → `v0.35.2`) — DUPLA COREOGRAFADA DE DANÇA DE SALÃO:**
   - **Ato 1 (`MALLIPE`, `layout: 'ask64'`, 64 poses):** par de dança de salão de gala (`assets/sprites/mallipe-salao-sheet-1..4.webp`, `ref_h=260.5`) lutando como **UM SÓ lutador coreografado** com alternância exata sem repetir (`LP` Moreno → `MP` Loiro → `HP` Moreno impulsionado; `LK` Loiro → `MK` Moreno → `HK` Loiro em lift 4-frames!).
   - **Virada ao vivo no 1º Especial (`★ BEIJO NEON`):** flash neon + tremor e troca `hero.outfit = 'reveal'` no mesmo pixel (`ref_h=260.5`).
   - **Ato 2 (`MALLIPE_REVEAL`, `layout: 'ask64'`, 64 poses):** visual oficial **Anos 80 de Patins Quad Neon** (`assets/sprites/mallipe-80s-sheet-1..4.webp`), **Entrada acrobática pulando girando**, **`SP` sorteando Livros (Loiro) e Rosas (Moreno)** (`assets/sprites/mallipe-fx-sheet.webp`), **Especial `★ BEIJO NEON`** com 3 golpes + Globo Espelhado + Confetes + **cena do Beijo na Pista em 3 frames** (`assets/sprites/mallipe-kiss-strip.webp`) + explosão do Coração Neon, e **`EXPLODE` ("CENSURA NUNCA MAIS!")** em 3 quadros na cama (`assets/mallipe-explode-1..3.webp`) → `*CLICK!*` blackout → **a luz acende no Close do Beijão** (`assets/mallipe-sp-close1-beijo.webp`) com áudio `assets/sfx/special_mallipe_explode.ogg` (`4.80s`).
2. **FATIMA — Storytelling Completo em 112 Poses (`v0.33.0`) — MODELO DE REFERÊNCIA DO JOGO:**
   - **Ato 1 (`FATIMA`, `layout: 'ask64'`, 64 poses):** começa todo round de **burca azul-celeste plissada fechada** (`assets/sprites/fatima-burca-sheet-1..4.webp`, `ref_h=284.0`) com `LP ≠ MP ≠ HP`, `LK ≠ MK ≠ HK`, chute forte `HK` em 4 frames + vulto ascendente, agachados e aéreos próprios e *Smear Frames*.
   - **Virada ao vivo no 1º Especial (`★ NÃO NOS CALARÃO!!`):** segura 12 frames na pose rasgando/abrindo a burca, dispara flash + tremor (`src/main.js`) e troca `hero.outfit = 'reveal'` no mesmo pixel (`ref_h=284.0`).
   - **Ato 2 (`FATIMA_REVEAL`, `layout: 'ask48'`, 48 poses):** veste seu **vestido afegão tradicional + rosto/cabelo ondulado/brincos livres + véu esvoaçante** (`assets/sprites/fatima-sheet-1..3.webp`).
   - **Ato 3 (Vitória):** se vencer pós-Reveal, comemora no **sobretudo caramelo de Nova York** (célula 15 de `FATIMA_REVEAL`); se vencer antes do Especial, comemora de burca com punho erguido (célula 15 de `FATIMA`).
2. **Folha Oficial de 16 Objetos & Projéteis Fiona Staples (`v0.32.1`):**
   - `assets/sprites/projectiles-sheet.webp` (371 KB, **sem** contorno preto grosso de personagem): 3 quadros do véu/burca azul voando + burca enrolada no Biro, Chapéu Panamá (2 quadros), Urna Eletrônica, Redes Sociais do Janeral, Incensos acesos (2 quadros), Águia Morta (2 quadros), Globo Espelhado anos 80 (2 quadros), Hadouken Estrela e Granada Estrela — tudo plugado em `src/roster-fx.js`.
3. **Motor Padrão Ouro `ask64` (`v0.32.0`):**
   - `SPRITE_CELLS_64` + `resolveCell64()` + `isAsk64AirCenteredCell()` em `src/sprite-sheet.js` (4 folhas `4×4` = 64 poses, 100% retrocompatível com `ask48`, `legacy32` e `compact16`).
4. **Tela de Vitória Limpa Estilo *Street Fighter II* (`v0.33.1`):**
   - Removida a cartela opaca `#victory-modal` que tampava a pose de vitória; HUD de combate (Rajadão, combo counter, avisos) some automaticamente ao vencer.
   - Placar transparente direto no canvas (`_drawSf2VictoryOverlay` em `src/renderer.js`): `{NOME} WINS` + `PERFECT!` + `TIME` / `VITAL` / `BONUS` **sem fundo nem caixa**, com bips e chimes CPS-1 (`playScoreTick` / `playScoreChime` em `src/audio.js`).
   - Qualquer botão pula a contagem ou inicia revanche; após o chime final aparecem só 2 micro-botões discretos (`↻ REVANCHE` / `★ ELENCO`) no rodapé da arena.
5. **Único restante da leva anterior `ask48`:**
   - **BIRO:** 48 poses (`ask48`, `biro-sheet-1..3.webp`, `ref_h=224`, `v0.25.0`) — oponente/saco de pancadas.

---

## 3. As 5 Leis Sagradas do Projeto (Nunca Quebrar)

Leia sempre `docs/BIBLIA-SPRITES-ANIMACAO.md` antes de criar novos prompts:

1. **Padrão Ouro `ask64` (4 folhas `4×4` = 64 poses):** separar 100% `LP ≠ MP ≠ HP`, `LK ≠ MK ≠ HK`, agachados e aéreos. Regra dos 3 estados (*The Animator's Survival Kit*: `Startup/Squash → Extreme/Smear → Follow-through`), caminhada em 4 fases (`Contact → Down → Passing → Up`) e *overlapping action*. **NUNCA** escrever a palavra `"Tatsumaki"` em prompts de imagem. Travar sempre o `--ref-h` da Folha 1 nas Folhas 2–4 (e nos dois atos do Reveal!).
2. **6º Mandamento — *Smear Frames* & Plasticidade Elástica:** vultos desenhados à mão (motion arcs/smears) + exagero elástico estilo *O Máskara × Darkstalkers × Skullgirls* + fidelidade à **etnia** e **arte marcial / estilo de luta próprio** de cada lutador.
3. **Lei Permanente do Contorno:**
   - **Lutadores principais (jogáveis + Biro):** SEMPRE com **contorno preto grosso de HQ**.
   - **Projéteis, objetos, especiais, NPCs e cenários:** estilo pictórico **Fiona Staples SEM contorno preto grosso**.
4. **Lei do Storytelling (Reveal Simbólico no 1º Especial `★`):** mundo ideal = todo lutador começa no Ato 1 (`outfit: 'base'`) e, ao soltar seu **1º Especial `★`**, muda visualmente de roupa/estado (`hero.outfit = 'reveal'`, etc.) contando sua história jogando!
5. **Vitória Limpa (SF2):** nunca voltar com cartela modal pesada ou fundo escuro cobrindo a pose de vitória.

---

## 4. Pipeline Oficial de Recorte e Publicação de Sprites

O autor gera as folhas `4×4` em geradores web (Gemini / ChatGPT / AI Studio) usando nossos kits em `docs/prompts/` (sempre anexando a Folha 1 como referência) e envia os PNGs para nós recortarmos e integrarmos.

1. **Recorte inteligente com preservação de *smear frames* (`tools/slice_clean_sheet.py`):**
   ```bash
   # Folha 1 (descobrir o ref_h base — ex.: imprime ref_h=284.0)
   python3 tools/slice_clean_sheet.py "<input-f1.png>" assets/sprites/<char>-sheet-1.webp \
     --layout ask1 --preview /tmp/<char>-1-preview.png

   # Folhas 2 (Socos), 3 (Chutes), 4 (Aéreos/Reações) — travando o MESMO --ref-h!
   python3 tools/slice_clean_sheet.py "<input-f2.png>" assets/sprites/<char>-sheet-2.webp \
     --layout ask2p --ref-h <REF_H> --preview /tmp/<char>-2-preview.png
   python3 tools/slice_clean_sheet.py "<input-f3.png>" assets/sprites/<char>-sheet-3.webp \
     --layout ask3k --ref-h <REF_H> --preview /tmp/<char>-3-preview.png
   python3 tools/slice_clean_sheet.py "<input-f4.png>" assets/sprites/<char>-sheet-4.webp \
     --layout ask4 --ref-h <REF_H> --preview /tmp/<char>-4-preview.png
   ```
   *(Se o personagem tiver partes brancas fechadas na roupa/olhos que não devam ser furadas, usar `--protect-white` ou revisar o preview.)*
2. **Auditoria visual obrigatória:** abrir `/tmp/<char>-*-preview.png` (fundo `#123c42`) com `read_file` e conferir: 16/16 poses presentes, zero halo branco, zero bolso branco vazado, zero corte de pé/smear, escala idêntica entre folhas.
3. **Integração & Publicação:**
   - Registrar em `src/sprite-sheet.js` (`SPRITE_SHEET_REGISTRY`), adicionar ao preload em `src/main.js`, adicionar ao `MEDIA_ASSETS` e bumpar `CACHE_NAME`/`?v=` em `sw.js` e `index.html`.
   - Validar sintaxe: `for f in src/*.js sw.js; do node --check "$f" || exit 1; done`.
   - Atualizar `docs/prompts/FILA-SPRITES-ELENCO.md`, `AGENTS.md` e este `HANDOFF.md`, commitar e dar `push` na `main`.

---

## 5. O Que NÃO Repetir (Decisões Encerradas)

- **NÃO** usar boneco 3D procedural Three.js (`tools/studio/humanoid-rig.js`) — descartado pelo autor.
- **NÃO** usar puppet 2D cutout (`tools/studio/cutout-engine.js`) — o padrão aprovado são as folhas `4×4` desenhadas à mão com *Smear Frames*.
- **NÃO** usar `tools/build_sprite_sheet.py` (corte rígido de grade) para folhas dinâmicas com *smear frames* — usar sempre `tools/slice_clean_sheet.py`.
- **NÃO** recolocar o modal de vitória com estatísticas/fundo escuro (`#victory-modal`).

---

## 6. Próximos Passos Naturais ao Retomar

1. **TODOS os 7 lutadores jogáveis já estão na nova leva `ask64` + *Smear Frames*! Próximos passos planejados com o autor:**
   - **Próximo passo imediato — Golpe Secreto *Shun Goku Satsu* do Luly (13 Hits + Farda de Marechal):** Luly anda serenamente pelo cenário → tela fica toda escura → 13 hits explodem no adversário → Luly posa de **Farda de Marechal do Exército do Luly** (fechando o arco com o Janeral!).
   - **Opção B — Remake do BIRO (`ask48 → ask64`)** para reações de dor/juggle/queda ultra-cartoon *Looney Tunes*.
   - **Opção C — Upgrade `FATIMA_REVEAL` (`ask48 → ask64`)** para que a Fátima Livre pós-Reveal também tenha `LP ≠ MP ≠ HP` e `LK ≠ MK ≠ HK` separados.**
2. **Deliberar antes de gerar prompts novos:** sempre alinhar com o autor o **estilo de luta, a etnia/identidade e a virada simbólica do 1º Especial** antes de escrever o kit de 4 folhas `ask64`.
