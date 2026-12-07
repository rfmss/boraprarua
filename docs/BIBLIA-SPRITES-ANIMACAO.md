# Bíblia de Sprites & Animação 2D — Bora Pra Rua

> **Documento permanente de direção de arte, animação e produção de Sprite Sheets.**  
> Toda vez que um personagem novo (ou upgrade de personagem existente) entrar na linha de produção de sprites do **Bora Pra Rua**, este é o manual obrigatório e o **Template Master de Prompts**.

---

## 1. Filosofia de Animação: *The Animator's Survival Kit* × Capcom/Marvel vs. Mortal Kombat

Por que os sprites de **Marvel vs. Capcom / Street Fighter Alpha / Darkstalkers** parecem vivos, fluidos e pesados mesmo rodando com poucos quadros, enquanto os de **Mortal Kombat 1** parecem rígidos?

- **Mortal Kombat 1 (Digitalizado / Salto seco):** pula direto da pose neutra para o golpe esticado (`Parado → Esticado → Parado`). Falta **antecipação** (carregar o peso), falta **intermediário/breakdown** (mostrar o arco do corpo e o atraso da roupa) e o centro de massa quase não transfere peso.
- **Capcom / Marvel (Princípios do *The Animator's Survival Kit*, Richard Williams):** usa o **truque dos 3 estados por ação** — **Estático/Antecipação → Intermediário/Breakdown → Extremo/Impacto (+ Follow-through)**. O cérebro humano preenche o resto automaticamente quando as 3 silhuetas têm **peso, arco e arrasto de vestimenta**.

### Os 5 Mandamentos de Richard Williams no Bora Pra Rua

1. **O Truque dos 3 Estados (Key → Breakdown → Extreme/Follow-through):**
   - **Estado 1 — Antecipação (Startup):** o corpo se enrola na direção *oposta* ao golpe (ombro recolhe, joelho sobe no *chamber*, tronco torce, quadril carrega energia). Dura ~30–40% do `startup`.
   - **Estado 2 — Extremo / Impacto (Active + Hitstop):** silhueta máxima de impacto com linha de ação limpa em `C` ou `S`, quadril girado à frente, músculo/roupa esticada. Fica congelada no *hitstop* (2–5 frames), dando sensação real de pancada.
   - **Estado 3 — Intermediário / Follow-through (Recovery):** o golpe passa ligeiramente do ponto e desacelera antes de voltar à guarda, enquanto roupas, gravatas, cabelos ou faixas terminam o movimento depois do corpo.
2. **Caminhada em 4 Fases (Capítulo *Walks* do *Animator's Survival Kit*):**
   - Nunca usar apenas 2 pernas abrindo e fechando. A caminhada oficial tem **4 fases** que criam peso real na calçada:
     1. **`CONTACT` (Contato):** calcanhar da frente toca o chão, perna de trás empurra.
     2. **`DOWN` (Peso descendo):** joelho da frente absorve o peso — cabeça fica no ponto **mais baixo**.
     3. **`PASSING` (Passagem):** perna de apoio reta, outra perna cruza dobrada junto ao joelho.
     4. **`UP` (Impulso):** pé de apoio empurra na ponta — cabeça fica no ponto **mais alto**.
3. **Respiração Idle em 3 Estados (Ping-Pong `A → B → C → B`):**
   - Em vez de piscar entre 2 quadros (`A → B`), 3 quadros (`Alto → Médio → Baixo → Médio`) dão respiração orgânica de lutador arcade (ombros, joelhos e tecido subindo e descendo em onda).
4. **Ação Sobreposta & Arrasto de Roupa/Cabelo (*Overlapping Action & Drag*):**
   - Bandana/pontas da máscara (Gostoso), gravata e abas do paletó (Biro), barba/chapéu (Luly), manto (Namastreze), orelhas/rabo (Pyx & Karamelo), jaqueta aberta/cabelo (Mallipe) e dobras da burca/véu (Fatima) **sempre atrasam 1 estado** em relação ao tronco. Quando o lutador avança, a roupa voa para trás; quando ele trava no extremo, a roupa ainda balança para frente.
5. **Leitura de Silhueta Instantânea (*Silhouette Readability*) & Lei do Contorno:**
   - Se pintarmos qualquer célula inteira de preto chapado, o jogador precisa reconhecer em 1/60s se é soco, chute, rasteira, defesa ou pulo em bolinha. Braços e pernas nunca ficam "colados" escondidos na frente do tronco durante ataques.
   - **Lei Permanente do Contorno (DNA do Jogo):** **TODOS os personagens principais** (lutadores jogáveis + Biro) têm **contorno preto/escuro grosso e limpo em volta de todo o personagem** (estilo HQ cel-shaded Capcom × Fiona Staples). Já **golpes especiais, NPCs que aparecem neles, projéteis cinematográficos, cenários e tudo que NÃO é nossos chars** seguem a estética Fiona Staples **SEM esse contorno grosso**, mantendo separação instantânea entre lutador e fundo/efeitos!
6. **Plasticidade, *Smear Frames* (Vultos de Movimento) & Exagero Elástico (*O Máskara* × *Darkstalkers* × *Skullgirls* — 07/12/2026):**
   - **Proibido animação engessada/fotográfica!** Em golpes rápidos e impactos, o corpo **deforma plasticamente com elegância** (squash & stretch cartoon bonito, nunca grotesco):
     - **Antecipação comprimida (*Squash*):** o lutador encolhe como uma mola prestes a disparar.
     - **Vulto intermediário / Impacto elástico (*Hand-Drawn Smear Frame*):** o braço ou a perna em alta velocidade se estica em um **vulto curvo desenhado à mão** (arco de movimento em nanquim limpo com rastro do membro ou eco de múltiplas posições varrendo o trajeto — estilo *Darkstalkers*, *Skullgirls*, *Street Fighter III* e *O Máskara*!), com a mão ou bota **1,4×–1,8× maior em perspectiva exagerada** no extremo do impacto, enquanto roupa/véu/cabelo chicoteiam em arcos largos.
     - **Reações cômicas elásticas:** em `HIT_HEAD`, `HIT_GUT` e `KNOCKDOWN_BOUNCE`, o corpo dobra como bumerangue/mola com expressões cartunescas exageradas.
   - **Regra de recorte limpa:** todo *smear* deve ser **desenhado em tinta/cel-shading sólido contornado** e conectado ao membro (nunca fumaça solta, nunca *motion blur* fotográfico embaçado que suja o recorte branco).

---

## 2. Padrão Oficial de Produção: 3 Folhas `4×4` = 48 Poses (~500 KB WebP)

| Nível | Folhas | Poses | Peso WebP (`1280×1280`) | Qualidade |
|---|---|---|---|---|
| Protótipo rápido | 1 folha `4×4` | 16 poses | ~180 KB | Estilo MK1 (mínimo viável) |
| Piloto jogável (`v0.24.2` Gostoso) | 2 folhas `4×4` | 32 poses | ~360 KB | Bom — cobre chão, rasteira, bolinha, especial e ar |
| **Padrão Oficial Capcom/ASK** | **3 folhas `4×4`** | **48 poses** | **~500–540 KB** | **Fluidez Capcom/MvC2 com 3 estados + caminhada 4 fases** |

> **Regra de ouro de consistência:** cada folha é sempre uma grade `4×4` quadrada (`1:1`), gerada com **o mesmo personagem virado para a DIREITA** (o motor espelha automaticamente para a esquerda). **SEMPRE anexar a Folha 1 como imagem de referência ao gerar a Folha 2 e a Folha 3** para travar rosto, proporção corporal, espessura de linha e paleta!

### Mapa Oficial das 48 Células

#### Folha 1 (`assets/sprites/<id>-sheet-1.webp` — Base, Caminhada 4 Fases, Defesas, Pulo 3 Estados & Vitória)

| Linha | Col 1 | Col 2 | Col 3 | Col 4 |
|---|---|---|---|---|
| **L1** | `00` **`IDLE_HIGH`** — Guarda de luta firme, postura alta/respiração inspirando | `01` **`IDLE_MID`** — Intermediário de guarda, joelhos levemente flexionados | `02` **`IDLE_LOW`** — Guarda abaixada, peso nos joelhos, roupa acompanhando | `03` **`CROUCH`** — Agachado compacto, peso baixo pronto pra defender/atacar |
| **L2** | `04` **`WALK_CONTACT`** — Caminhada Fase 1: calcanhar dianteiro toca o chão | `05` **`WALK_DOWN`** — Caminhada Fase 2: joelho absorve peso (ponto mais baixo) | `06` **`WALK_PASSING`** — Caminhada Fase 3: perna de apoio reta, outra cruza dobrada | `07` **`WALK_UP`** — Caminhada Fase 4: impulso na ponta do pé (ponto mais alto) |
| **L3** | `08` **`GUARD_STAND`** — Defesa em pé (antebraços cruzados no rosto, corpo recuado) | `09` **`GUARD_CROUCH`** — Defesa agachado (braços cruzados protegendo tronco/cabeça) | `10` **`DASH_FWD`** — Arrancada/Corrida pra frente inclinada, roupa arrastando atrás | `11` **`DASH_BACK`** — Salto/Recuo defensivo pra trás inclinado |
| **L4** | `12` **`JUMP_ANTICIP`** — Agachamento de impulso / aterrissagem (*squash* de pulo) | `13` **`JUMP_SPIN_BALL`** — Bolinha giratória compacta (o motor gira 360°!) | `14` **`JUMP_APEX`** — No ar com joelhos recolhidos pronto pra golpe aéreo | `15` **`VICTORY`** — Pose oficial de vitória do personagem |

#### Folha 2 (`assets/sprites/<id>-sheet-2.webp` — Golpes de Chão em 3 Estados)

| Linha | Col 1 | Col 2 | Col 3 | Col 4 |
|---|---|---|---|---|
| **L1 (Socos)** | `16` **`PUNCH_ANTICIP`** — Ombro e punho recolhidos, quadril torcido preparando soco | `17` **`PUNCH_LIGHT`** — Jab rápido de mão da frente (intermediário / golpe leve) | `18` **`PUNCH_HEAVY`** — Cruzado/Direto extremo, ombro avançado, linha de ação agressiva | `19` **`PUNCH_FOLLOW`** — Follow-through / retorno do braço com arrasto de roupa |
| **L2 (Chutes)** | `20` **`KICK_CHAMBER`** — *Chamber* clássico Capcom: joelho alto recolhido antes do chute | `21` **`KICK_MID`** — Chute médio reto na altura da cintura/peito | `22` **`KICK_HIGH`** — Chutão alto extremo inclinado, perna esticada em arco | `23` **`KICK_FOLLOW`** — Recuperação do chute baixando a perna com equilíbrio |
| **L3 (Baixos)** | `24` **`CROUCH_PUNCH`** — Soco baixo agachado rápido à frente | `25` **`SWEEP_ANTICIP`** — Mão apoiada no chão torcendo o quadril pra rasteira | `26` **`SWEEP_EXTREME`** — Rasteira longa estendida rente ao chão | `27` **`SWEEP_FOLLOW`** — Recolhendo a perna da rasteira voltando ao agachado |
| **L4 (Especiais Chão)** | `28` **`LAUNCHER_ANTICIP`** — Agachado enrolado torcendo ombro pronto pro uppercut | `29` **`LAUNCHER_EXTREME`** — Uppercut/Shoryuken subindo com punho erguido no ar | `30` **`SP_CHARGE`** — Mãos na cintura carregando energia / sacando objeto do `SP` | `31` **`SP_RELEASE`** — Empurrão/arremesso extremo do `SP` (**SEM projétil/fogo!**) |

#### Folha 3 (`assets/sprites/<id>-sheet-3.webp` — Combos Aéreos, Especial Cinemático & Dor/Queda em 3 Estados)

| Linha | Col 1 | Col 2 | Col 3 | Col 4 |
|---|---|---|---|---|
| **L1 (Socos Ar)** | `32` **`AIR_PUNCH_ANTICIP`** — No ar armando soco, joelhos dobrados | `33` **`AIR_PUNCH_LIGHT`** — Soco aéreo horizontal/diagonal firme no ar | `34` **`AIR_SLAM_ANTICIP`** — No ar com os dois punhos erguidos acima da cabeça | `35` **`AIR_SLAM_IMPACT`** — Martelada aérea com os dois punhos descendo |
| **L2 (Chutes Ar)** | `36` **`AIR_KICK_CHAMBER`** — No ar com joelho dobrado carregando voadora | `37` **`AIR_KICK_FLYING`** — Voadora clássica lateral estendida no ar | `38` **`AIR_KICK_DIVE`** — Chute diagonal descendo em mergulho (*dive kick*) | `39` **`AIR_SPIN_KICK`** — Chute voador horizontal giratório (**nunca escrever "Tatsumaki"!**) |
| **L3 (Especial + Dor)** | `40` **`AIR_SP_RELEASE`** — Arremesso/disparo de `SP` no ar com pernas dobradas | `41` **`SUPER_POSE`** — Pose icônica do Especial `★` do personagem | `42` **`HIT_HEAD`** — Cabeça jogada pra trás levando pancada alta (careta de dor) | `43` **`HIT_GUT`** — Tronco dobrado pra frente levando golpe no estômago |
| **L4 (Queda + Levantar)** | `44` **`AIR_HIT_LAUNCHED`** — Voando de costas em arco no ar (*juggle*) | `45` **`KNOCKDOWN_FLAT`** — Caído chapado de costas na calçada | `46` **`KNOCKDOWN_BOUNCE`** — Quique no chão com cabeça e membros levantando levemente | `47` **`GETUP_RISE`** — Apoiando mão e joelho no chão se levantando pra guarda |

---

## 3. Template Master de Prompts (Pronto para Copiar e Colar)

### Passo 0 — Preencher a Ficha do Personagem (bloco reutilizável)

Antes de gerar as 3 folhas, preencha os campos entre colchetes `[...]` abaixo e cole esse bloco no lugar de **`[CHARACTER_BLOCK]`** nos 3 prompts:

```text
CHARACTER IDENTITY: [Nome e aparência exata — idade, tipo físico, cabelo/barba, expressão marcante]
PROPORTIONS: Classic 2D Capcom / Marvel vs. Capcom 2 / Street Fighter Alpha arcade fighter proportions (expressive comic head, strong clear silhouette, chunky readable hands and footwear, consistent height in every cell).
OUTFIT & COLORS: [Descrever roupas, cores exatas, estampas, calçados e acessórios — sem alterar nada entre as células]
SECONDARY MOTION ELEMENTS (OVERLAPPING ACTION): [Listar o que balança com atraso — ex.: red mask ties, blue necktie and suit jacket tails, bandana, scarf, burka fabric folds, jacket flaps, dog ears/tail]
SIGNATURE SP ACTION (Row 4 Col 3-4 of Sheet 2): [Ex.: Hadouken palm thrust / throwing Panama hat / throwing incense sticks / throwing burka]
SIGNATURE SUPER POSE (Row 3 Col 2 of Sheet 3): [Ex.: holding Palestinian flag pole in one hand and raising the other hand making an "L" shape]
SIGNATURE VICTORY POSE (Row 4 Col 4 of Sheet 1): [Ex.: wide smile making an "L" hand sign / Hang Loose / military salute / lotus namaste]
```

---

### Prompt Master 1 — Folha 1 (Base, Caminhada 4 Fases, Defesas, Pulo 3 Estados & Vitória)

> **Anexar:** foto/ilustração oficial do personagem como referência visual.

```text
Create a clean 4x4 2D fighting game sprite sheet (16 distinct full-body poses arranged in 4 rows by 4 columns) of the following character:

[CHARACTER_BLOCK]

ART STYLE & ANIMATION PRINCIPLES:
- Illustrated in the crisp comic-book ink & cel-shaded style of Fiona Staples mixed with classic Capcom / Marvel vs. Capcom 2 / Street Fighter Alpha 2D arcade fighting sprites.
- Bold clean dark comic outlines, vibrant flat cel-shading with 2-tone shadows, crisp readable silhouettes.
- Strictly follow Richard Williams' "The Animator's Survival Kit" principles: clear weight transfer, dynamic C/S lines of action, natural torso twist, and realistic overlapping action / cloth drag on [SECONDARY MOTION ELEMENTS] trailing behind the motion.
- EVERY SINGLE POSE must face RIGHT, show the FULL BODY from head to shoes with comfortable empty padding inside its invisible grid cell, and keep IDENTICAL character proportions, face, outfit, and colors across all 16 poses.
- Pure flat solid #FFFFFF white background. NO grid lines, NO borders, NO frames, NO floor shadows, NO ground contact ovals, NO text, NO numbers, NO letters, NO motion arrows, NO special effects.

EXACT 4x4 GRID LAYOUT (left to right, top to bottom):
Row 1 (3-State Idle Breathing + Crouch):
1. IDLE HIGH: Ready fighting stance, chest up inhaling, fists raised, knees slightly bent, relaxed weight.
2. IDLE MID: Mid-breath fighting stance breakdown, shoulders dropping slightly, fists shifting gently.
3. IDLE LOW: Low-breath fighting stance, knees bent deeper, elbows tucked, secondary cloth/accessories settling slightly behind.
4. CROUCH: Compact low crouch on bent knees, torso leaning slightly forward, hands ready low.

Row 2 (Richard Williams 4-Phase Walk Cycle — clear height rise & fall):
5. WALK CONTACT: Front heel strikes forward, back leg pushes off behind, arms swinging in opposition.
6. WALK DOWN: Front knee bends absorbing weight (lowest head position of the walk), torso leaning forward slightly.
7. WALK PASSING: Standing leg straight under hips, other leg bent passing closely past the knee, arms crossing close to torso.
8. WALK UP: Back foot pushing off on toes (highest head position of the walk), front knee driving forward for the next step.

Row 3 (Guards & Dashes):
9. STANDING GUARD: Defensive braced stance, both forearms crossed tightly shielding face and chest, leaning slightly back.
10. CROUCHING GUARD: Low crouched defensive pose, forearms crossed protecting face and torso.
11. FORWARD DASH: Explosive sprint leaning sharply forward, legs pumping in a strong stride, cloth/accessories streaming straight behind.
12. BACKDASH: Quick evasive hop leaning backward away from danger, front knee raised, arms balanced.

Row 4 (3-State Jump + Victory):
13. JUMP ANTICIPATION / LANDING SQUASH: Deep coiled pre-jump crouch with knees deeply bent, arms pulled back ready to explode upward.
14. SPIN JUMP BALL: Tightly tucked compact somersault ball mid-air (knees hugged tightly to chest, chin tucked, round compact silhouette designed to rotate 360 degrees).
15. AIRBORNE JUMP APEX: Mid-air fighting pose with both knees bent and tucked cleanly off the ground, torso upright and fists ready.
16. VICTORY POSE: [SIGNATURE VICTORY POSE], triumphant charismatic expression, full body grounded.
```

---

### Prompt Master 2 — Folha 2 (Golpes de Chão em 3 Estados: Antecipação → Extremo → Follow-through)

> **REGRA OBRIGATÓRIA:** **Anexar a Folha 1 gerada acima como imagem de referência!** Isso trava 100% o rosto, altura, traço e cores.

```text
Create SHEET 2 (a matching 4x4 2D fighting game sprite sheet with 16 full-body ground attack poses) for the EXACT SAME character from the attached reference sprite sheet (identical face, hairstyle, body proportions, outfit, colors, ink line weight, and Fiona Staples / Capcom cel-shaded comic art style).

[CHARACTER_BLOCK]

ANIMATION PRINCIPLES ("The Animator's Survival Kit" — 3-State Action):
- Every attack sequence shows true Capcom / Marvel vs. Capcom 2 three-state animation: Anticipation (coiled weight & hip wind-up) -> Extreme Impact (maximum silhouette extension & line of action) -> Follow-through/Recovery (momentum settling & cloth drag).
- EVERY SINGLE POSE must face RIGHT, show the FULL BODY inside its invisible grid cell with clean padding, and match the exact character scale of the reference sheet.
- Pure flat solid #FFFFFF white background. NO grid lines, NO borders, NO floor shadows, NO text, NO numbers, NO floating fireballs, NO energy beams, NO lightning, NO impact sparks.

EXACT 4x4 GRID LAYOUT (left to right, top to bottom):
Row 1 (Standing Punches — 3 States + Light/Heavy):
1. PUNCH ANTICIPATION: Coiled wind-up stance, rear shoulder and fist pulled far back, hips twisted loading power.
2. LIGHT JAB (INTERMEDIATE): Snappy straight front-hand jab extended forward, rear hand guarding chin.
3. HEAVY CROSS EXTREME: Full-power heavy straight/cross punch stretched far right, hips and back foot pivoted aggressively, strong forward line of action.
4. PUNCH FOLLOW-THROUGH: Natural post-punch recovery, striking arm relaxing downward/back as torso rotates back and cloth trails forward.

Row 2 (Standing Kicks — 3 States + Chamber):
5. KICK CHAMBER (ANTICIPATION): Classic martial-arts chamber, standing leg planted, kicking knee raised high and tightly folded ready to snap.
6. MID KICK (INTERMEDIATE): Crisp horizontal side/front kick extended straight at waist/chest height, torso leaning back for counterbalance.
7. HIGH ROUNDHOUSE EXTREME: Dramatic high full-extension kick aimed upward-right, standing leg pivoted, dynamic arc.
8. KICK FOLLOW-THROUGH: Kicking leg bending and lowering back toward the ground, arms balancing weight recovery.

Row 3 (Crouching Attacks & 3-State Low Sweep):
9. CROUCHING LOW PUNCH: Crouched low throwing a fast horizontal jab forward at knee height.
10. SWEEP ANTICIPATION: Deep low crouch planting one hand on the ground, twisting hips to coil a low sweep kick.
11. LOW SWEEP EXTREME: Full classic fighting-game low sweeping kick, one hand braced on the floor, kicking leg fully stretched horizontally along the ground.
12. SWEEP RECOVERY: Pulling the swept leg back inward while rising smoothly back into a crouch.

Row 4 (Launcher Uppercut & Signature Special — NO projectiles drawn!):
13. UPPERCUT ANTICIPATION: Deep coiled twisting crouch, fist tucked low near hip looking upward ready to launch.
14. RISING UPPERCUT EXTREME: Explosive rising arcade uppercut (Shoryuken-style), one fist thrust high overhead, one knee lifted high off the ground, full vertical line of action.
15. SPECIAL CHARGE: Coiled preparation stance for [SIGNATURE SP ACTION], hands pulled back near waist/shoulder gathering momentum.
16. SPECIAL RELEASE EXTREME: Full forward release pose for [SIGNATURE SP ACTION] (open palms thrust forward or full throwing follow-through), COMPLETELY EMPTY AIR in front of the hands — DO NOT draw fire, beams, projectiles, or glowing effects.
```

---

### Prompt Master 3 — Folha 3 (Combos Aéreos, Especial Cinemático & Dor/Queda em 3 Estados)

> **REGRA OBRIGATÓRIA:** **Anexar a Folha 1 como imagem de referência!**

```text
Create SHEET 3 (a matching 4x4 2D fighting game sprite sheet with 16 full-body aerial attacks, signature super pose, and 3-state hit/knockdown poses) for the EXACT SAME character from the attached reference sprite sheet (identical face, hairstyle, body proportions, outfit, colors, ink line weight, and Fiona Staples / Capcom cel-shaded comic art style).

[CHARACTER_BLOCK]

CRITICAL RULES:
- For ALL aerial poses (Rows 1, 2 and Cell 9), the character is clearly AIRBORNE with knees bent/tucked or legs extended in mid-air (NEVER standing flat on invisible ground!).
- Follow "The Animator's Survival Kit": strong anticipation, clear airborne arcs, expressive comic pain reactions, heavy knockdown impact, and secondary cloth/hair drag.
- EVERY SINGLE POSE must face RIGHT (except knockdown/getup naturally oriented along the ground), show the FULL BODY with clean padding, and match the exact character scale of the reference sheet.
- Pure flat solid #FFFFFF white background. NO grid lines, NO borders, NO floor shadows, NO text, NO letters, NO numbers, NO energy effects, NO speed-line text, NO other characters.

EXACT 4x4 GRID LAYOUT (left to right, top to bottom):
Row 1 (Aerial Punches — 3 States & Heavy Slam):
1. AIR PUNCH ANTICIPATION: Mid-air with knees tucked, torso coiled back preparing an aerial strike.
2. AIR LIGHT PUNCH: Mid-air crisp forward/downward-angled jab with legs neatly folded underneath.
3. AIR HEAVY SLAM ANTICIPATION: Mid-air with both fists clasped high overhead, spine arched back loading a heavy downward slam.
4. AIR HEAVY SLAM IMPACT: Mid-air smashing both fists powerfully downward-right, body curved in a dynamic strike arc.

Row 2 (Aerial Kicks & Spinning Flying Kick):
5. AIR KICK CHAMBER: Mid-air with kicking knee tightly folded against chest preparing a flying kick.
6. AIR FLYING SIDE KICK: Classic arcade airborne flying kick — front leg stretched diagonally right, other knee bent tightly underneath, torso leaned back.
7. AIR DIVING KICK: Steep diagonal downward-right plunging kick mid-air, body angled aggressively toward the floor.
8. HORIZONTAL AIRBORNE SPINNING FLYING KICK: Classic martial-arts horizontal airborne helicopter kick with one leg stretched straight horizontally right, other knee bent, arms tucked near chest (SAME character from reference sheet — do NOT change the character's head, face, hair, or outfit!).

Row 3 (Air Special, Signature Super Pose & Standing Hit Reactions):
9. AIR SPECIAL RELEASE: Mid-air version of [SIGNATURE SP ACTION] with knees folded off the ground, NO projectile or energy drawn.
10. SIGNATURE SUPER POSE: [SIGNATURE SUPER POSE], dramatic heroic full-body grounded pose.
11. STANDING HEAD HIT RECOIL: Snapped backward from a high punch, head flung back, expressive comic wince/pain face, arms flailing, weight knocked onto back heel.
12. STANDING GUT CRUNCH HIT: Doubled over clutching/curving inward from a heavy stomach hit, head tucked forward in pain, knees buckling.

Row 4 (3-State Launch, Knockdown & Getup):
13. AIRBORNE LAUNCHED JUGGLE: Knocked flying horizontally backward in mid-air, arched back, arms and legs flailing helplessly, grimacing expression.
14. KNOCKDOWN FLAT ON GROUND: Lying completely flat on their back on the ground, head resting right or left, limbs relaxed/spread out knocked out.
15. KNOCKDOWN GROUND BOUNCE: Just bouncing slightly off the floor on impact, back arched, head and limbs popping slightly upward off the ground.
16. GETUP RISING: Pushing up from the ground on one hand and one bent knee, determined look, rising back into fighting stance.
```

---

### Lista Negra de Prompt (Armadilhas já descobertas na prática)

| Proibido escrever no prompt | Por que dá ruim | Substituir por |
|---|---|---|
| `"Tatsumaki"` | A IA desenha a personagem **Tatsumaki** (cabelo verde de *One-Punch Man*) no corpo do lutador! | `"horizontal airborne spinning flying martial-arts kick"` |
| `"Hadouken fireball"` / `"energy blast"` | A IA desenha bola de fogo/fumaça presa na célula, sujando o recorte | `"open palms thrust forward, completely empty air in front of hands, NO fire or energy"` |
| `"pixel art"` | Mistura estética 16-bit serrilhada com o traço liso Fiona Staples | `"crisp comic-book ink & cel-shaded style of Fiona Staples mixed with Capcom 2D arcade sprites"` |
| Esquecer de anexar a Folha 1 | Folhas 2 e 3 saem com rosto diferente, cor de tênis trocada ou altura maior | **Sempre anexar a Folha 1** como referência ao gerar Folhas 2 e 3 |
| Deixar sombra cinza no chão | O script de recorte preserva parte da sombra embaixo do tênis e duplica a sombra do motor | `"pure flat solid #FFFFFF white background, NO floor shadow, NO ground oval"` |

---

## 4. Pipeline Técnico de Processamento & Integração

### Passo 1 — Inspecionar antes de recortar
1. Conferir todas as 16 células: rosto consistente, zero personagem alienígena infiltrado, todos olhando pra direita, zero texto/grade.
2. Se 1 célula vier errada (ex.: erro de mão ou rosto), é possível regenerar só a célula ou reaproveitar uma célula limpa compatível antes de exportar.

### Passo 2 — Recorte, Escala Uniforme e Ancoragem (`tools/build_sprite_sheet.py`)
```bash
python3 tools/build_sprite_sheet.py entrada_sheet1.jpg assets/sprites/<id>-sheet-1.webp
```
**Regras matemáticas obrigatórias (para 1:1 perfeito entre Folha 1, Folha 2 e Folha 3):**
1. **Escala Única (`ref_h` travado da Folha 1):** medir a altura mediana das poses em pé na Folha 1 (ex.: `ref_h = 444px` num arquivo `2000×2000`) e usar **esse mesmo `base_scale`** ao processar a Folha 2 e a Folha 3 — caso contrário, um chute agachado ou pose com bandeira muda o tamanho do boneco!
2. **Ancoragem X nas pernas/quadril (`compute_lower_body_center_x`):** usa os 40% inferiores do sprite para manter os pés cravados na calçada enquanto socos e chutes projetam pra frente (em poses aéreas/bolinha/queda, centraliza no centro da célula).
3. **Ancoragem Y no pé (`footRatio = 0.935`):** todas as poses de chão encostam exatamente na mesma linha de calçada.
4. **Proteção de áreas brancas legítimas:** se o personagem tiver **camisa branca** (Luly looks 3, Biro, Mallipe polo), **faixa branca de bandeira** (Gostoso Palestina) ou **dentes/tênis**, desativar/restringir o limpador de bolsões brancos fechados nessas regiões (usar apenas flood-fill a partir das bordas da célula + proteção por região/Y).
5. **Teste visual obrigatório de recorte:** renderizar um preview sobre fundo escuro contrastante (`#123c42`) e conferir que não há halo branco nem buraco transparente dentro da roupa/bandeira.

### Passo 3 — Como o Motor (`src/sprite-sheet.js`) toca os 3 Estados
Quando o personagem usa o padrão oficial **3 folhas (48 poses)**, o motor seleciona a pose de acordo com o relógio real do golpe (`fighter.moveFrame` vs `m.startup / m.active / m.recovery`):
- **Startup (`moveFrame < m.startup`):** toca **`*_ANTICIP`** (ou `KICK_CHAMBER` / `SWEEP_ANTICIP` / `SP_CHARGE`).
- **Active (`m.startup <= moveFrame < m.startup + m.active`):** trava no **`*_EXTREME`** (com *hitstop* no impacto!).
- **Recovery (`moveFrame >= m.startup + m.active`):** passa pelo **`*_FOLLOW`** nos primeiros ~60% do recovery e suaviza de volta pro `IDLE` / `CROUCH`.
- **Walk (`state === 'WALK'`):** percorre o ciclo oficial de 4 fases `[WALK_CONTACT, WALK_DOWN, WALK_PASSING, WALK_UP]` (~5 frames por fase).
- **Idle (`state === 'IDLE'`):** ping-pong `[IDLE_HIGH, IDLE_MID, IDLE_LOW, IDLE_MID]` (~10 frames por fase).
- **Jump (`state === 'JUMP'`):** `JUMP_ANTICIP` nos 2 primeiros frames → `JUMP_SPIN_BALL` girando 360° no ar → `JUMP_APEX` ao cancelar em golpe aéreo → `JUMP_ANTICIP` (squash de 3 frames) ao aterrissar.

### Passo 4 — Registro, Preload e Cache
1. Registrar os WebPs em `SPRITE_SHEET_REGISTRY` em [`src/sprite-sheet.js`](../src/sprite-sheet.js).
2. Adicionar os caminhos dos `.webp` em `MEDIA_ASSETS` no [`sw.js`](../sw.js) (e incrementar `CACHE_NAME` + `?v=` em [`index.html`](../index.html)).
3. Validar ao vivo no Chrome (idle, andar, agachar, rasteira, pulo bolinha, combo chão, combo aéreo, `SP`, Especial `★`, Vitória e zero erro de console).

---

## 5. Guia Rápido do Elenco — Escala & Particularidades

- **Escala padrão de referência:** todos os humanos adultos devem ter altura visual equivalente ao **Biro** e ao **Gostoso da Paulista** (`drawHeight = 192`, cabeça com proporção uniforme).
- **Ordem sugerida de produção de sprites:**
  1. **Biro (Oponente Fixo)** — aparece em **100% das lutas**! Dar 3 folhas de 48 poses pro Biro eleva o jogo inteiro instantaneamente (atenção especial à Row 3/4 da Folha 3: muitas expressões cômicas de dor, juggle e queda!).
  2. **Gostoso da Paulista** — já tem Folha 1 + Folha 2 (`32 poses` no ar em `v0.24.2`); pode receber a Folha 3 (ou upgrade para o layout 48 poses) quando quisermos nivelar todo o elenco.
  3. **Janeral** — 2 skins (Camisa Verde-Amarela + Farda Exército do Luly; dá pra começar pela skin principal e gerar recolor/variação da Farda mantendo a Folha 1 de referência).
  4. **Luly** — 4 looks (começar pelo look base Camisa Vermelha sem chapéu; looks alternativos podem herdar poses ou gerar Folha 1 dedicada).
  5. **My name is Fatima. I am not Bibi** — atenção especial ao *overlapping action* das dobras da burca azul-celeste plissada (e traje tradicional afegão no `SP` + traje novaiorquino na `VICTORY`).
  6. **Namastreze** — exceção econômica! Ele **não precisa de 48 poses de perna**: basta **1 única folha `4×4`** com 4 estados de meditação/lótus flutuando + teleporte + Vitória `LULYSTÊ` + **1 folha `4×4` só do Stand Guerreiro Azul** (socos, chutes, uppercut e dor).
  7. **Pyx & Karamelo** e **Mallipe** — duplas simultâneas: cada integrante da dupla usa sua própria folha (ou 2 folhas enxutas por integrante, mantendo cada dupla leve e legível).

---

## 6. Padrão Ouro Oficial (`ask64` — 4 Folhas `4×4` = 64 Poses) & Folha de Objetos/Projéteis (07/12/2026)

> **Decisão fechada com o autor:** o padrão de 3 folhas (`ask48`) deixava Soco Médio/Forte e Chute Fraco/Médio repetidos. A partir de **`v0.32.0`**, o motor [sprite-sheet.js](../src/sprite-sheet.js) suporta nativamente o **Padrão Ouro `ask64` (4 Folhas `4×4` = 64 Poses)** com **Fraco ≠ Médio ≠ Forte** reais, preservando 100% os 3 estados + *Smear Frames* (*O Máskara × Darkstalkers × Skullgirls*) e a retrocompatibilidade com `ask48`.

### Mapa das 64 Células (`SPRITE_CELLS_64`)
- **Folha 1 (`00..15` — Base, Caminhada 4 Fases, Defesas, Dashes, Pulo 3 Estados & Vitória):** *100% idêntica à Folha 1 do `ask48` (reaproveitável sem refazer!).*
- **Folha 2 (`16..31` — SOCOS Completos: `LP ≠ MP ≠ HP` + Agachados + Launcher + `SP` + Aéreo Médio):**
  - **L1 (`LP`):** `16 LP_ANTICIP` | `17 LP_SMEAR` (golpe rápido curto) | `18 LP_FOLLOW` | `19 CROUCH_LP`
  - **L2 (`MP`):** `20 MP_ANTICIP` | `21 MP_SMEAR` (golpe médio distinto com vulto curvo) | `22 MP_FOLLOW` | `23 CROUCH_HP`
  - **L3 (`HP`):** `24 HP_ANTICIP` (squash mola) | `25 HP_EXTREME` (mão/punho gigante 1,6× + vulto) | `26 HP_FOLLOW` | `27 LAUNCHER_ANTICIP`
  - **L4 (`Launcher/SP`):** `28 LAUNCHER_EXTREME` | `29 SP_CHARGE` | `30 SP_RELEASE` (ar vazio à frente!) | `31 AIR_MP_SMEAR`
- **Folha 3 (`32..47` — CHUTES Completos: `LK ≠ MK ≠ HK` + Rasteira 3 Estados + Aéreo Médio):**
  - **L1 (`LK`):** `32 LK_CHAMBER` | `33 LK_SMEAR` (chute baixo rápido na canela) | `34 LK_FOLLOW` | `35 CROUCH_LK`
  - **L2 (`MK`):** `36 MK_CHAMBER` | `37 MK_SMEAR` (chute médio no peito com vulto curvo) | `38 MK_FOLLOW` | `39 AIR_MK_SMEAR`
  - **L3 (`HK` — 4 quadros!):** `40 HK_ANTICIP` | `41 HK_SMEAR` (perna subindo em vulto!) | `42 HK_EXTREME` (chutão alto/giratório com bota gigante!) | `43 HK_FOLLOW`
  - **L4 (`Rasteira`):** `44 SWEEP_ANTICIP` | `45 SWEEP_EXTREME` (vulto rasgando o chão) | `46 SWEEP_FOLLOW` | `47 SPECIAL_KICK_ALT`
- **Folha 4 (`48..63` — Combos Aéreos, Especial `★`, Dor & Queda/Levantar):** *100% idêntica à Folha 3 do `ask48` (reaproveitável sem refazer!).*

### Regra de Etnia & Estilo de Luta Próprio
Todo novo kit de prompts em `docs/prompts/` deve declarar explicitamente:
1. **Etnia & traços autênticos do personagem** (zero rosto genérico ocidentalizado).
2. **Estilo de luta próprio** (ex.: Fatima = acrobático fluido *Chun-Li/Rose × Silat*; Gostoso = briga de rua/muay thai pesado; Namastreze = meditação/teleporte + Stand espiritual; Mallipe = patinação acrobática anos 80; Pyx & Karamelo = dupla canina cartunesca).
3. **Recorte oficial:** `python3 tools/slice_clean_sheet.py <entrada> <saida.webp> --layout ask1|ask2p|ask3k|ask4 --ref-h <altura_F1> --protect-white` (preserva 100% os traços de *smear*).

### Regra dos Objetos & Projéteis (`assets/sprites/projectiles-sheet.webp`)
- Nenhum projétil principal (burca da Fatima, chapéu do Luly, águia morta, incensos, globo espelhado, ícones do Janeral, estrela/granada do Gostoso) deve permanecer em polígono vetorial tosco.
- Produzir em **Folha `4×4` oficial de Objetos & Projéteis** no estilo **Fiona Staples SEM contorno preto grosso** (**Lei Permanente do Contorno**), recortada com `--layout projectiles`.

### Lei do Storytelling — Transformação Simbólica no 1º Especial (`★`) (07/12/2026)
> *"É assim que se conta história com jogo de luta."* — Todo personagem tem um arco visual dentro do próprio round: **começa no visual inicial (`outfit: 'base'`) e, ao disparar o 1º Especial (`★`), realiza o *REVEAL* simbólico mudando definitivamente de roupa até o fim do round!**
- **FATIMA (piloto oficial do storytelling):**
  1. **Ato 1 (`FATIMA` — início do round):** luta de **Burca Azul-Celeste Plissada Fechada** (cobrindo cabeça e corpo inteiro, gradezinha tradicional nos olhos, botas de combate e silhueta acrobática elástica!).
  2. **Ato 2 (`FATIMA_REVEAL` — após o 1º Especial `★ NÃO NOS CALARÃO!!`):** **REVEAL simbólico** — a burca cai/se abre e ela passa a lutar com o visual livre já aprovado (rosto/cabelo livres, vestido tradicional afegão carmim bordado e véu azul-celeste esvoaçante)!
  3. **Ato 3 (`VICTORY`):** **Nova York** em trench coat caramelo e sorriso radiante!
- **Demais personagens:** seguem a mesma filosofia (ex.: Janeral camisa genérica → Farda do Exército do Luly; Luly camisa vermelha → Terno/Chapéu/Óculos; e arcos próprios para Gostoso, Namastreze, Pyx & Karamelo e Mallipe).
