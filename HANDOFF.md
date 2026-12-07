# HANDOFF — Bora Pra Rua (Retomada Imediata em Qualquer Máquina)

> **Palavra-chave de retomada:** quando o autor ligar o `agy` e disser **`bora pra rua`** (mesmo sem contexto extra), siga imediatamente o protocolo abaixo:
> 1. Leia este arquivo (`HANDOFF.md`) + `docs/prompts/FILA-SPRITES-ELENCO.md`.
> 2. Rode `git pull --ff-only origin main` para garantir que está na versão mais recente publicada.
> 3. Mostre em 5–6 linhas o estado atual (`v0.35.2`), os 3 próximos passos naturais e pergunte por qual lutador/ajuste o autor quer começar — ou já execute direto se ele tiver enviado uma folha/imagem ou pedido específico.

---

## 1. Snapshot Atual (07/12/2026)

- **Repositório:** `rfmss/boraprarua` (branch `main`, trabalhar direto na `main`)
- **Site ao vivo (GitHub Pages):** `https://rafa.pro.br/boraprarua/`
- **Versão publicada:** **`v0.35.2`** (Mallipe 100% Completo: 128 poses Salão → Patins 80s + entrada pulando 360° + beijo com corações + início da luta sem trava + SP Livros/Rosas + Especial Beijo na Pista 3 frames + EXPLODE 3 quadros na cama → Blackout "CENSURA NUNCA MAIS" → Luz acende no Beijão + áudio `special_mallipe_explode.ogg`!)
- **Push dentro do Codespace `escrevaral`** (caso `GITHUB_TOKEN` seja do outro repo):
  ```bash
  GIT_TERMINAL_PROMPT=0 git -c credential.helper= -c credential.helper='!env -u GITHUB_TOKEN gh auth git-credential' push origin main
  ```
  *(Em outra máquina autenticada direto no GitHub/SSH/gh, um `git push origin main` normal funciona direto.)*

---

## 2. O Que Já Está Publicado e Aprovado (v0.31.0 → v0.35.2)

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
5. **Restante do elenco já no ar:**
   - **BIRO:** 48 poses (`ask48`, `biro-sheet-1..3.webp`, `ref_h=224`, `v0.25.0`)
   - **LULY:** 48 poses (`ask48`, `luly-sheet-1..3.webp`, `ref_h=243`, `v0.25.1`)
   - **JANERAL:** 48 poses (`ask48`, `janeral-sheet-1..3.webp`, `ref_h=246`, `v0.26.0`)
   - **GOSTOSO DA PAULISTA:** 32 poses legadas (`legacy32`, `gostoso-sheet.webp` + `gostoso-sheet-2.webp`) — aguardando upgrade.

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

1. **Em andamento ao retomar no notebook — GOSTOSO DA PAULISTA (`ask64`, 64 poses sem Reveal):**
   - **Decisão fechada com o autor (`07/12/2026`):** sem troca de roupa/Reveal; manter identidade visual clássica (`assets/sprites/gostoso-sheet.webp` + `assets/fazol-closeup.webp`), som e timing do Especial `★ FAZ O L` intactos, evoluindo apenas a qualidade visual das folhas para **`ask64`** (Muay Thai de rua + *Smear Frames*).
   - **Kit oficial pronto:** [`docs/prompts/GOSTOSO-SPRITES-64.md`](docs/prompts/GOSTOSO-SPRITES-64.md) (Folha 1 `ask1` + Folha 2 `ask2p` + Folha 3 `ask3k` + Folha 4 `ask4` com `--protect-white`).
   - **Próximo passo no notebook:** gerar as 4 folhas `4×4` (cota do `image-generator` do celular bateu `429` por ~95h26m em `07/12/2026`), recortar com `tools/slice_clean_sheet.py` travando o mesmo `--ref-h`, revisar os previews `#123c42` e atualizar `GOSTOSO_DA_PAULISTA` em `src/sprite-sheet.js` (`legacy32` → `ask64`), `src/main.js`, `sw.js` e `index.html`.
2. **Próximos lutadores da fila depois do Gostoso (`ask64` + *Smear Frames*):**
   - **Opção A — Namastreze** (lótus flutuante + Stand Guerreiro Azul com *smears* + Reveal místico no `★ ABRE O SIGILO`).
   - **Opção B — Pyx & Karamelo** (dupla caramelo com *smears* cartoon + Reveal no `★ MEGA DOG`).
   - **Opção C — Upgrade `FATIMA_REVEAL` (`ask48 → ask64`)** para que a Fátima Livre pós-Reveal também tenha `LP ≠ MP ≠ HP` e `LK ≠ MK ≠ HK` separados (igual ao Ato 1 da Burca).
3. **Deliberar antes de gerar prompts novos:** sempre alinhar com o autor o **estilo de luta, a etnia/identidade e a virada simbólica do 1º Especial** antes de escrever o kit de 4 folhas `ask64`.
