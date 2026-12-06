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
| 0 | **BIRO** | 3 Folhas `4×4` (48 poses) | `biro-sheet-1/2/3.webp` (`ref_h=224`) | **DONE (NO AR)** | `v0.25.0` |
| 1 | **LULY** | 3 Folhas `4×4` (48 poses) | `assets/luly-closeup.webp` + `luly-sheet-1.webp` (`ref_h=243`) | **IN_PROGRESS (F1 ✅, F3 ✅, falta F2)** | `v0.25.1` |
| 2 | **JANERAL** | 3 Folhas `4×4` (48 poses) | `assets/janeral-closeup.webp` (camisa verde-amarela, vitória Continência) | **TODO** | `v0.26.0` |
| 3 | **GOSTOSO DA PAULISTA** | Upgrade 32 → 48 poses (3 Folhas `4×4`) | `assets/sprites/gostoso-sheet.webp` + `assets/fazol-closeup.webp` | **TODO** | `v0.27.0` |
| 4 | **FATIMA** (*My name is Fatima. I am not Bibi*) | 3 Folhas `4×4` (48 poses) | `assets/fatima-closeup.webp` (burca azul-celeste fluida, Vitória NY) | **TODO** | `v0.28.0` |
| 5 | **NAMASTREZE** | 2 Folhas `4×4` (1 Namastreze lótus + 1 Stand Azul) | `assets/namastreze-closeup.webp` | **TODO** | `v0.29.0` |
| 6 | **PYX & KARAMELO** | 2 Folhas `4×4` (1 Pyx `PIX` + 1 Karamelo) | `assets/pyx-karamelo-closeup.webp` | **TODO** | `v0.30.0` |
| 7 | **MALLIPE** | Dupla anos 80 patins (Jaqueta Vermelha + Polo Branca) | `assets/mallipe-closeup.webp` | **TODO** | `v0.31.0` |

---

## Notas Técnicas por Personagem Pendente

1. **LULY (próximo passo imediato):**
   - Já existem recortadas e limpas: `assets/sprites/luly-sheet-1.webp` (`ref_h=243`) e `assets/sprites/luly-sheet-3.webp`.
   - Gerar apenas **Folha 2** usando Prompt 2 de `docs/prompts/LULY-SPRITES-48.md` travado na Folha 1 (`/home/codespace/.gemini/antigravity-cli/brain/603b4e5a-6f4d-43a4-968b-692c5e14ba4a/luly_sheet_1_raw_v3_1796558946673.jpg` ou `assets/sprites/luly-sheet-1.webp`).
   - Recortar com `--layout ask2 --ref-h 243 --protect-white`, limpar bolsões brancos puros fechados, inspecionar preview `#123c42`, registrar `LULY` (`ask48`) em `src/sprite-sheet.js`, preload em `src/main.js`, cache em `sw.js`, subir versão `v0.25.1` e publicar!

2. **JANERAL:**
   - Ler `assets/janeral-closeup.webp` e `CHARACTER_SKINS.JANERAL_BASE` em `src/character-rig.js` antes de gerar.
   - Camisa verde-amarela mangas curtas com punho verde, gola V verde, cabelo escuro cacheado, calça escura, tênis esportivo; `SP` gesto de lançar post/balão sem desenhar projétil; Especial pose dramática `PESSOAL, EXPLODE!`; Vitória **Continência militar**!
   - Usar `biro-sheet-1.webp` / `luly-sheet-1.webp` como referência de escala + contorno preto grosso HQ.

3. **GOSTOSO DA PAULISTA (Upgrade 32 → 48 poses):**
   - Manter identidade exata de `assets/sprites/gostoso-sheet.webp` (balaclava vermelha com fitas esvoaçantes, óculos escuros, sem camisa musculoso, bandagens vermelhas nas mãos, calça moletom cinza com faixa vermelha, tênis branco/vermelho).
   - Gerar 3 folhas `4×4` no layout `ask48` (Folha 1 com 3-state idle + caminhada 4 fases + bolinha + Vitória fazendo "L"; Folha 2 golpes de chão em 3 estados; Folha 3 aéreos + pose do Especial `FAZ O L` com bandeira da Palestina + dor/juggle/quique/levantar). Atualizar `GOSTOSO_DA_PAULISTA` em `src/sprite-sheet.js` de `legacy32` para `ask48`.

4. **FATIMA:**
   - Ler `assets/fatima-closeup.webp` e `CHARACTER_SKINS.FATIMA` em `src/character-rig.js`.
   - Burca azul-celeste plissada com *overlapping action* dramático nas dobras/véu, contorno preto grosso HQ; `SP` gesto de arremessar manto (sem desenhar manto solto no ar); Especial `NÃO NOS CALARÃO!!` punho erguido; Vitória em **traje moderno novaiorquino** (trench coat/calça/cabelo solto com sorriso confiante)!

5. **NAMASTREZE:**
   - Exceção da Bíblia: 1 folha `4×4` do Namastreze flutuando em lótus (idle 3 estados levitando, teleporte, meditação, dor, queda, vitória `LULYSTÊ`) + 1 folha `4×4` só do Stand Guerreiro Azul (socos 3 estados, chutes 3 estados, uppercut, especial) — integrar no `drawNamastrezeFighter` em `src/roster-fx.js` com fallback automático para vetor!

6. **PYX & KARAMELO:**
   - Ler `assets/pyx-karamelo-closeup.webp`. 1 folha `4×4` do Pyx (cachorro caramelo com coleira e plaquinha `PIX` legível) + 1 folha `4×4` do Karamelo (vira-lata parceiro), cobrindo idle/corrida/bolinha/patadas/mordida/salto/dor/vitória — integrar em `drawPyxKarameloDuo` em `src/roster-fx.js` com contorno preto grosso HQ e fallback automático!

7. **MALLIPE:**
   - Ler `assets/mallipe-closeup.webp` e `CHARACTER_SKINS.MALLIPE_RED` / `MALLIPE_WHITE` em `src/character-rig.js`.
   - Dupla anos 80 de patins neon: Parceiro 1 (jaqueta vermelha aberta sem cruz) e Parceiro 2 (polo branca), ambos de shorts, meias listradas anos 80 e patins neon rosa/ciano — integrar em `_drawMallipeArticulatedDuo` em `src/renderer.js` com contorno preto grosso HQ e fallback automático!
