# Fila Autônoma de Sprites — Elenco Completo do Bora Pra Rua

> **Diretrizes obrigatórias em toda geração:**
> - Seguir [`docs/BIBLIA-SPRITES-ANIMACAO.md`](../BIBLIA-SPRITES-ANIMACAO.md) (padrão Capcom/ASK: 3 estados `Startup → Extreme → Follow-through`, caminhada 4 fases, *overlapping action*, `ref_h` único da Folha 1 nas Folhas 2 e 3, **nunca** escrever `"Tatsumaki"`).
> - **Lei Permanente do Contorno:** TODOS os lutadores principais (jogáveis + Biro) têm **contorno preto grosso de HQ** em volta do personagem; especiais, NPCs de especiais e cenários seguem Fiona **sem** contorno grosso.
> - **Publicação incremental:** assim que um personagem fecha todas as suas folhas e passa na inspeção do preview escuro (`#123c42`), integrar no jogo (`src/sprite-sheet.js` / `src/main.js` / `sw.js` / `index.html`), validar com `node --check`, commitar e dar push na `main` imediatamente!
> - **Respeito rigoroso às cotas:** se o `image-generator` retornar `429 RESOURCE_EXHAUSTED` com tempo de reset `XhYmZs`, NÃO insistir em retry imediato — salvar e commitar qualquer folha pronta já recortada, atualizar esta fila e agendar o próximo ciclo com `schedule` para `reset + 180s` (3 min de margem) até completar 100% da fila.

---

## Placar da Fila

| # | Lutador | Padrão | Referência Visual | Status | Versão |
|---|---|---|---|---|---|
| 0 | **BIRO** | **64 poses (`ask64` com *Smear Frames*, punho elástico e chutes 4q)** | `biro-sheet-1..4.webp` (`ref_h=196.5`, `foot_y=299/320`) | **DONE (64 POSES NO AR)** | `v0.51.6` |
| 1 | **LULY** | **Ato 1 `ask64` (64p Boné Vermelho & Camisa Azul)** → **1º Especial `★` REVEAL → Ato 2 `ask64` (64p Terno & Chapéu Panamá)** = **128 poses!** | `luly-sheet-1..4.webp` + `luly-reveal-sheet-1..4.webp` (`ref_h=304.5`) | **DONE (128 POSES + REVEAL NO AR)** | `v0.39.0` |
| 2 | **JANERAL** | **Ato 1 `ask64` (64p Camisa do Brasil + Tanquinho)** → **1º Especial `★` REVEAL → Ato 2 `ask64` (64p Farda de General)** = **128 poses!** | `janeral-sheet-1..4.webp` + `janeral-farda-sheet-1..4.webp` (`ref_h=302.5`) | **DONE (128 POSES + REVEAL NO AR)** | `v0.40.0` |
| 3 | **GOSTOSO DA PAULISTA** | **64 poses (`ask64` único, sem Reveal, Muay Thai + Smears)** | `gostoso-sheet-1..4.webp` (`ref_h=287.5`) | **DONE (64 POSES NO AR)** | `v0.36.0` |
| 4 | **FATIMA** (*My name is Fatima. I am not Bibi*) | **Ato 1 `ask64` (64 poses Burca Fechada)** → **1º Especial `★` REVEAL → Ato 2 `ask64` (64 poses Livre + Vitória NY)** = **128 poses!** | `fatima-burca-sheet-1..4.webp` + `fatima-sheet-1..4.webp` (`ref_h=284` / `198.5`) | **DONE (128 POSES + REVEAL NO AR)** | `v0.51.4` |
| 5 | **NAMASTREZE** | **64 poses (`ask64` Monge em Lótus + Stand Guerreiro Azul estilo JoJo, sem Reveal)** | `namastreze-sheet-1..4.webp` (`ref_h=296.0`) | **DONE (64 POSES NO AR — 8/8 ELENCO 100%!)** | `v0.38.0` |
| 6 | **PYX & KARAMELO** | **64 poses (`ask64` dupla canina cartoon coreografada, sem Reveal)** | `pyx-karamelo-sheet-1..4.webp` (`ref_h=220.5`) | **DONE (64 POSES NO AR)** | `v0.37.0` |
| 7 | **MALLIPE** | **Ato 1 `ask64` (64 poses Salão de Gala)** → **1º Especial `★ BEIJO NEON` REVEAL → Ato 2 `ask64` (64 poses Anos 80 Patins Neon)** = **128 poses!** | `mallipe-salao-sheet-1..4.webp` + `mallipe-80s-sheet-1..4.webp` (`ref_h=260.5`) | **DONE (128 POSES + REVEAL NO AR)** | `v0.34.0` |

---

## Notas Técnicas por Personagem Pendente

1. **LULY (CONCLUÍDO — 128 POSES `ask64 × 2` COM REVEAL — `v0.39.0`):**
   - 8 folhas `4×4` (`docs/prompts/LULY-ATO1-64.md` + `docs/prompts/LULY-ATO2-64.md`, `ref_h=304.5` travado nos dois atos): Ato 1 Campanha de Rua (boné vermelho + camisa azul-marinho) → 1º Especial `★` troca ao vivo para Ato 2 Presidente (terno azul-marinho + gravata azul + Chapéu Panamá)!

2. **JANERAL (CONCLUÍDO — 128 POSES `ask64 × 2` COM REVEAL — `v0.40.0`):**
   - 8 folhas `4×4` (`docs/prompts/JANERAL-ATO1-64.md` + `docs/prompts/JANERAL-ATO2-64.md`, `ref_h=302.5` travado nos dois atos): Ato 1 Camisa do Brasil com tanquinho nos combos → 1º Especial `★ PESSOAL, EXPLODE!` troca ao vivo (`hero.outfit = 'farda'`) para Ato 2 Farda de General do Exército do Luly!

3. **GOSTOSO DA PAULISTA (CONCLUÍDO — `v0.36.0`):**
   - 4 folhas `4×4` (`ask64`, 64 poses Muay Thai + *Smear Frames*) recortadas com `--protect-white`, `ref_h=287.5`, limpeza cirúrgica de bolsões brancos internos, auditadas no preview `#123c42` e publicadas em `assets/sprites/gostoso-sheet-1..4.webp`!

4. **FATIMA:**
   - Ler `assets/fatima-closeup.webp` e `CHARACTER_SKINS.FATIMA` em `src/character-rig.js`.
   - Burca azul-celeste plissada com *overlapping action* dramático nas dobras/véu, contorno preto grosso HQ; `SP` gesto de arremessar manto (sem desenhar manto solto no ar); Especial `NÃO NOS CALARÃO!!` punho erguido; Vitória em **traje moderno novaiorquino** (trench coat/calça/cabelo solto com sorriso confiante)!

5. **NAMASTREZE (CONCLUÍDO — `v0.38.0` — 100% DO ELENCO FECHADO!):**
   - 4 folhas `4×4` (`ask64`, 64 poses estilo JoJo Stand em `docs/prompts/NAMASTREZE-SPRITES-64.md`) recortadas com `--protect-white`, `ref_h=296.0`, limpeza cirúrgica dos bolsões neutros dentro dos laços do colar japamala e membros do Stand, auditadas no preview `#123c42` e publicadas em `assets/sprites/namastreze-sheet-1..4.webp`!

6. **PYX & KARAMELO (CONCLUÍDO — `v0.37.0`):**
   - 4 folhas `4×4` (`ask64`, 64 poses de dupla canina cartoon coreografada em `docs/prompts/PYX-KARAMELO-SPRITES-64.md`) recortadas com `--protect-white`, `ref_h=220.5`, auditadas no preview `#123c42` (incluindo restauração cirúrgica do Pyx no quique de queda) e publicadas em `assets/sprites/pyx-karamelo-sheet-1..4.webp`!

7. **MALLIPE:**
   - Ler `assets/mallipe-closeup.webp` e `CHARACTER_SKINS.MALLIPE_RED` / `MALLIPE_WHITE` em `src/character-rig.js`.
   - Dupla anos 80 de patins neon: Parceiro 1 (jaqueta vermelha aberta sem cruz) e Parceiro 2 (polo branca), ambos de shorts, meias listradas anos 80 e patins neon rosa/ciano — integrar em `_drawMallipeArticulatedDuo` em `src/renderer.js` com contorno preto grosso HQ e fallback automático!
