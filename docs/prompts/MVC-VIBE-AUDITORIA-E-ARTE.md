# Vibração *Marvel vs. Capcom* — Prompt de Auditoria + Kit de Arte (*Bora Pra Rua*)

> Princípio: **a tela nunca fica parada.** Todo momento tem movimento + som + um estímulo visual dominante. O EXPLODE segue essa mesma linguagem (corte, flash, zoom, linhas de velocidade, explosão, texto gigante).
> Estilo herdado dos nossos kits: *Smear Frames* + plasticidade elástica (*O Máskara × Darkstalkers × Skullgirls*), Fiona Staples para efeitos/objetos **sem contorno preto grosso**.

---

## PARTE A — Prompt de Auditoria (colar no `agy`)

```text
Aja como uma banca sênior de 5 pessoas avaliando o "Bora Pra Rua" contra a linguagem visual de Marvel vs. Capcom 2/3, Street Fighter Alpha 3 e Marvel Tōkon:
(1) Diretor de Arte de jogo de luta arcade, (2) Animador de FX 2D (smear, impact frames, hitstop), (3) Sound Designer de arcade, (4) Designer de UX de HUD de luta, (5) Engenheiro de performance mobile (60 fps).

Regra de ouro: a tela nunca fica parada. Em cada estado — capa, seleção, abertura de round, luta, especial, EXPLODE, vitória — procure o que está ESTÁTICO, SILENCIOSO ou SEM HIERARQUIA.

Para cada estado, responda numa tabela: `elemento · está em movimento? · tem som? · estímulo dominante · falta o quê (1 linha) · severidade P0/P1/P2`.
Cheque obrigatoriamente:
- Fundo: parallax, multidão, partículas, flashes, linhas de velocidade em golpes fortes.
- Impacto: hitstop (2–6 frames), impact frame (1 frame branco/negativo), screen shake proporcional, hitspark grande, número de combo pulsando.
- Transições: cortes diagonais, wipes com linhas de velocidade, flash — nunca fade seco.
- Especiais: cut-in do rosto, zoom, escurecimento com silhueta, texto gigante, explosão no fim.
- HUD: barras com pulso, medidor de Super piscando quando pronto, retratos reagindo à dor, alertas animados.
- Capa/seleção: personagem em pose animada, raios, texto entrando em diagonal, música + voz do locutor ("Bora pra rua!").
- Som: todo evento visual relevante tem SFX; camadas (impacto + voz + crowd); ducking da BGM nos especiais.
- Performance: nada novo pode alocar por frame (Zero-GC), sem libs novas, 60 fps no tablet VAIO TL10.

Entregue: (a) top 10 achados priorizados, (b) lista de efeitos feitos em CÓDIGO (barato, sem arte nova) vs. efeitos que exigem ARTE nova, (c) plano em lotes pequenos. NÃO altere código ainda.
```

---

## PARTE B — Prompts de Arte (estilo *smear + plasticidade*)

> Todos: proporção **1:1 quadrada**, grade `4×4` (16 quadros ordem esquerda→direita, cima→baixo), fundo `#FFFFFF` chapado, sem texto/numeração/grade. Para recorte usar flood-fill nas bordas (cremes `#F5EFE0` nos brilhos). Efeitos = Fiona Staples **sem contorno preto grosso**; personagens = contorno preto grosso de HQ.

### B1 — Folha de FX de Impacto *Marvel vs. Capcom* (hitsparks + impact frames)

```text
Create a crisp 4x4 2D fighting game impact-effects sprite sheet (16 isolated animation frames in 4 rows by 4 columns), vibrant painterly comic-book style (Fiona Staples cel-shaded colors, NO thick black outlines, hand-drawn smear frames and elastic squash-and-stretch energy like The Mask x Darkstalkers x Skullgirls), pure flat solid #FFFFFF background, NO grid, NO text, NO numbers, NO characters.
Row 1 (LIGHT HIT): 1-4 small star-shaped white-and-red hitspark growing then fading with 4 thin speed lines.
Row 2 (HEAVY HIT): 5-8 huge jagged starburst, cream #F5EFE0 core, red-orange rim, radial smear shards stretching outward, frame 6 peak, frame 8 dissipating.
Row 3 (COUNTER / CRUSH): 9-12 blue-cyan electric shockwave ring with cracked-glass shards flying out, with chromatic white-red-cyan split edges.
Row 4 (IMPACT FRAME & SPEED LINES): 13 pure radial black-ink speed lines on white (impact frame), 14 inverted-feel high-contrast red burst, 15 diagonal speed-line wipe left-to-right, 16 dissipating dust ring.
```

### B2 — Cut-in de Especial (faixa diagonal + linhas de velocidade + silhueta)

```text
Create a crisp 4x4 2D fighting game "hyper combo cut-in" overlay sheet (16 frames, 4 rows by 4 columns), Marvel vs. Capcom style, painterly comic-book (Fiona Staples colors, NO thick outlines on effects), pure flat solid #FFFFFF background, NO text, NO characters.
Row 1 (DIAGONAL BAND WIPE): 1-4 a bold red diagonal band sweeping in from the left with cream speed lines trailing, frame 4 band fully covering.
Row 2 (BAND HOLD / PULSE): 5-8 same band pulsing with halftone dots and electric blue edge glow, lines streaking right.
Row 3 (BAND EXIT): 9-12 band slicing out to the right with smear shards and a white flash.
Row 4 (RADIAL BURST BACKGROUND): 13-16 full-frame radial sunburst of red and yellow rays rotating slightly each frame, cream center #F5EFE0, halftone texture.
```

### B3 — Fundo dinâmico de "Super" (silhueta azul sobre vermelho, estilo *AFK Journey* / MvC)

```text
Create a crisp 4x4 2D fighting game special-move background sheet (16 frames, 4 rows by 4 columns), painterly comic-book style (Fiona Staples), pure flat solid #FFFFFF around each cell border only, NO text, NO characters.
Each frame is a FULL-CELL background: high-contrast red #b82630 radial burst with black ink speed lines and cream #F5EFE0 halftone dots; frames progress dynamically: 1-4 burst growing from center, 5-8 rays rotating with shake offset, 9-12 deep blue #2259b8 silhouette-shaped energy aura rising from the bottom edge (no character, just empty aura shape), 13-16 flash to white-cream then settling into dim red embers with falling sparks.
```

### B4 — Tela de Entrada / Capa *Marvel vs. Capcom* (logo estourando)

```text
Illustrate a single key-art splash for a Brazilian street-fighting arcade game title screen, 16:10 landscape, painterly comic-book style (Fiona Staples colors with bold ink-like speed lines), pure explosive composition: a huge diagonal lightning-and-starburst background in red, yellow and cyan, radial speed lines converging to the center, silhouettes of 7 fighters (muscular Muay Thai fighter, chubby older politician in suit, general in uniform, lotus-position monk with blue spirit-fist stand, two cartoon dogs, a pair of 80s roller-skating dancers, a woman in a flowing sky-blue burka) arranged in dynamic diagonal poses with elastic smear-stretched limbs, crowd silhouettes with waving flags at the bottom, empty clean space in the upper center for the blue-cap logo "BORA PRA RUA" (leave blank). NO small readable text.
```

### B5 — Letreiros animados de combo (substituir texto seco por arte)

```text
Create a crisp 4x4 2D fighting game combo-word impact sheet (16 frames, 4 rows by 4 columns), comic-book style with thick 3D extruded letters in red with yellow extrusion and cream highlights, hand-drawn smear frames (letters stretched then snapping back, squash-and-stretch), speed lines behind, pure flat #FFFFFF background.
Row 1: the word "TOMA" slamming in from huge to normal size (4 frames, frame 4 settled with dust).
Row 2: the word "COMBO" same animation, blue-cyan variant.
Row 3: the word "INFERNO" with flames licking letters, 4 frames.
Row 4: the word "ULTRA COMBO" with electric sparks and a final white flash, 4 frames.
```

---

## PARTE C — O que fazer em CÓDIGO (barato, sem arte nova)

1. **Hitstop** 3–6 frames em golpe forte, 8–12 no último hit do combo.
2. **Impact frame**: 1 frame invertido/branco no pico do golpe pesado.
3. **Screen shake** proporcional (nunca no HUD).
4. **Wipes diagonais** com linhas de velocidade em toda transição de tela (capa → seleção → luta).
5. **Parallax + multidão pulando** a cada hit grande; faíscas/poeira flutuando no fundo.
6. **Medidor de Super pulsando** e brilho no botão `★` quando pronto.
7. **Cada evento com som em camadas:** impacto + voz + eco da multidão; BGM em *ducking* nos especiais.
8. **EXPLODE** = abertura com hitstop + tela escurece + silhueta, depois corte para a cena com explosão + texto gigante (usa B1/B2/B3).
9. **Segurança:** modo "reduzir flash/tremor" nas opções (acessibilidade).
