# Kit de Produção de Sprites 48 Poses — BIRO (3 Folhas `4×4`)

> **Padrão Oficial:** [`docs/BIBLIA-SPRITES-ANIMACAO.md`](../BIBLIA-SPRITES-ANIMACAO.md) (*The Animator's Survival Kit* × Capcom/MvC2, 3 Folhas `4×4` = 48 poses).  
> **Por que começar pelo Biro:** ele é o oponente fixo em **100% das lutas**! Dar 3 folhas de 48 poses ao Biro (especialmente com expressões cômicas de dor, juggle, bounce e levantamento na Folha 3) eleva o visual de todos os 7 lutadores ao mesmo tempo.

---

## Bloco Fixo do Personagem (`[CHARACTER_BLOCK]` — já embutido nos 3 prompts abaixo)

```text
CHARACTER IDENTITY: Biro, a satirical comic-book caricatured Brazilian politician in his late 60s, medium-stocky middle-aged build (not muscular, slightly stiff posture), expressive comic face with high forehead, short cropped salt-and-pepper grey-brown hair with receding hairline and silver temples, thick dark eyebrows, light stubble shadow, and highly exaggerated slapstick comic facial expressions (smug/grumpy in idle, terrified wide-eyed slapstick pain when hit).
PROPORTIONS: Classic 2D Capcom / Marvel vs. Capcom 2 / Street Fighter Alpha arcade fighter proportions (expressive comic head, strong clear silhouette, chunky readable hands and footwear, consistent height in every cell).
OUTFIT & COLORS: Dark charcoal-navy tailored business suit jacket (#232630) worn unbuttoned so the flaps move dynamically, crisp white dress shirt (#eef1f6) with white cuff edges visible at the wrists, bright royal blue necktie (#2e58c7), tiny gold-and-green lapel pin on the left lapel, silver wristwatch with dark strap on the left wrist, matching dark charcoal-navy dress trousers (#232630), and polished black dress shoes (#1f2129). Keep exact colors and details identical across every cell.
SECONDARY MOTION ELEMENTS (OVERLAPPING ACTION): Bright royal blue necktie and unbuttoned dark suit jacket tails/flaps trailing and whipping one beat behind every body movement.
SIGNATURE SP ACTION (Row 4 Col 3-4 of Sheet 2): Emphatic two-handed forward palm shove / podium push gesture (NO fire, NO energy, NO projectile).
SIGNATURE SUPER POSE (Row 3 Col 2 of Sheet 3): Dramatic pompous podium stance with chest puffed out, one fist clenched at chest and the other hand pointing sharply forward-upward, tie and suit flaps fluttering.
SIGNATURE VICTORY POSE (Row 4 Col 4 of Sheet 1): Smug chest-puffed stance with hands on hips or one index finger wagging arrogantly, tie settled neatly, full body grounded.
```

---

## Prompt 1 — Folha 1 do Biro (`biro-sheet-1.webp`)
> **Base, Respiração 3 Estados, Caminhada 4 Fases, Defesas, Dashes, Pulo 3 Estados & Vitória**  
> **Dica:** pode gerar direto (ou anexar um print do Gostoso Folha 1 só como referência de estilo Fiona Staples / espessura de traço, deixando claro que o personagem é o Biro!).

```text
Create a clean 4x4 2D fighting game sprite sheet (16 distinct full-body poses arranged in 4 rows by 4 columns) of the following character:

CHARACTER IDENTITY: Biro, a satirical comic-book caricatured Brazilian politician in his late 60s, medium-stocky middle-aged build (not muscular, slightly stiff posture), expressive comic face with high forehead, short cropped salt-and-pepper grey-brown hair with receding hairline and silver temples, thick dark eyebrows, light stubble shadow, and highly exaggerated slapstick comic facial expressions (smug/grumpy in idle, terrified wide-eyed slapstick pain when hit).
PROPORTIONS: Classic 2D Capcom / Marvel vs. Capcom 2 / Street Fighter Alpha arcade fighter proportions (expressive comic head, strong clear silhouette, chunky readable hands and footwear, consistent height in every cell).
OUTFIT & COLORS: Dark charcoal-navy tailored business suit jacket (#232630) worn unbuttoned so the flaps move dynamically, crisp white dress shirt (#eef1f6) with white cuff edges visible at the wrists, bright royal blue necktie (#2e58c7), tiny gold-and-green lapel pin on the left lapel, silver wristwatch with dark strap on the left wrist, matching dark charcoal-navy dress trousers (#232630), and polished black dress shoes (#1f2129). Keep exact colors and details identical across every cell.
SECONDARY MOTION ELEMENTS (OVERLAPPING ACTION): Bright royal blue necktie and unbuttoned dark suit jacket tails/flaps trailing and whipping one beat behind every body movement.

ART STYLE & ANIMATION PRINCIPLES:
- Illustrated in the crisp comic-book ink & cel-shaded style of Fiona Staples mixed with classic Capcom / Marvel vs. Capcom 2 / Street Fighter Alpha 2D arcade fighting sprites.
- Bold clean dark comic outlines, vibrant flat cel-shading with 2-tone shadows, crisp readable silhouettes.
- Strictly follow Richard Williams' "The Animator's Survival Kit" principles: clear weight transfer, dynamic C/S lines of action, natural torso twist, and realistic overlapping action / cloth drag on the royal blue necktie and unbuttoned suit jacket flaps trailing behind the motion.
- EVERY SINGLE POSE must face RIGHT, show the FULL BODY from head to black dress shoes with comfortable empty padding inside its invisible grid cell, and keep IDENTICAL character proportions, face, suit, tie, and colors across all 16 poses.
- Pure flat solid #FFFFFF white background. NO grid lines, NO borders, NO frames, NO floor shadows, NO ground contact ovals, NO text, NO numbers, NO letters, NO motion arrows, NO special effects.

EXACT 4x4 GRID LAYOUT (left to right, top to bottom):
Row 1 (3-State Idle Breathing + Crouch):
1. IDLE HIGH: Ready fighting stance in business suit, chest up inhaling, grumpy determined face, fists raised awkwardly, knees slightly bent.
2. IDLE MID: Mid-breath fighting stance breakdown, shoulders dropping slightly, fists shifting gently, blue tie resting naturally.
3. IDLE LOW: Low-breath fighting stance, knees bent deeper, elbows tucked, suit jacket flaps and blue tie settling slightly behind.
4. CROUCH: Compact low crouch on bent knees, torso leaning slightly forward, hands raised low guarding chest, jacket tails pooling behind knees.

Row 2 (Richard Williams 4-Phase Walk Cycle — clear height rise & fall):
5. WALK CONTACT: Front dress shoe heel strikes forward, back leg pushes off behind, arms swinging in opposition, blue tie swinging slightly back.
6. WALK DOWN: Front knee bends absorbing weight (lowest head position of the walk), torso leaning forward slightly, suit jacket dipping with weight.
7. WALK PASSING: Standing leg straight under hips, other leg bent passing closely past the knee, arms crossing close to torso.
8. WALK UP: Back foot pushing off on toes (highest head position of the walk), front knee driving forward for the next step, jacket tails trailing.

Row 3 (Guards & Dashes):
9. STANDING GUARD: Defensive braced stance, both suit-sleeved forearms crossed tightly shielding face and chest, leaning slightly back nervously, wincing eyes.
10. CROUCHING GUARD: Low crouched defensive pose, forearms crossed tightly protecting face and torso, hunched down defensively.
11. FORWARD DASH: Explosive sprint leaning sharply forward, legs pumping in a strong stride, royal blue necktie and suit jacket tails streaming straight behind.
12. BACKDASH: Quick evasive hop leaning backward away from danger, front knee raised, arms balanced frantically, necktie flipping forward.

Row 4 (3-State Jump + Victory):
13. JUMP ANTICIPATION / LANDING SQUASH: Deep coiled pre-jump crouch with knees deeply bent, arms pulled back ready to spring upward, suit jacket bunched.
14. SPIN JUMP BALL: Tightly tucked compact somersault ball mid-air (knees hugged tightly to chest, chin tucked, round compact silhouette in dark suit and fluttering blue tie designed to rotate 360 degrees).
15. AIRBORNE JUMP APEX: Mid-air fighting pose with both knees bent and tucked cleanly off the ground, torso upright, fists ready, tie floating slightly upward.
16. VICTORY POSE: Smug chest-puffed stance pointing one index finger arrogantly upward-right, other hand on hip, triumphant smirk, full body grounded.
```

---

## Prompt 2 — Folha 2 do Biro (`biro-sheet-2.webp`)
> **Golpes de Chão em 3 Estados: Antecipação → Extremo → Follow-through**  
> **REGRA OBRIGATÓRIA:** **Anexar a Folha 1 do Biro gerada acima como imagem de referência!**

```text
Create SHEET 2 (a matching 4x4 2D fighting game sprite sheet with 16 full-body ground attack poses) for the EXACT SAME character from the attached reference sprite sheet (identical face, salt-and-pepper receding hair, body proportions, dark charcoal-navy unbuttoned suit #232630, white dress shirt, royal blue necktie #2e58c7, lapel pin, wristwatch, black dress shoes, ink line weight, and Fiona Staples / Capcom cel-shaded comic art style).

ANIMATION PRINCIPLES ("The Animator's Survival Kit" — 3-State Action):
- Every attack sequence shows true Capcom / Marvel vs. Capcom 2 three-state animation: Anticipation (coiled weight & hip wind-up) -> Extreme Impact (maximum silhouette extension & line of action) -> Follow-through/Recovery (momentum settling & royal blue necktie / suit jacket flap drag).
- EVERY SINGLE POSE must face RIGHT, show the FULL BODY inside its invisible grid cell with clean padding, and match the exact character scale of the reference sheet.
- Pure flat solid #FFFFFF white background. NO grid lines, NO borders, NO floor shadows, NO text, NO numbers, NO floating fireballs, NO energy beams, NO lightning, NO impact sparks.

EXACT 4x4 GRID LAYOUT (left to right, top to bottom):
Row 1 (Standing Punches — 3 States + Light/Heavy):
1. PUNCH ANTICIPATION: Coiled wind-up stance, rear shoulder and fist pulled far back, hips twisted loading power, blue tie trailing behind.
2. LIGHT JAB (INTERMEDIATE): Snappy straight front-hand jab extended forward, rear hand guarding chin, white shirt cuff peeking at wrist.
3. HEAVY CROSS EXTREME: Full-power heavy straight/cross punch stretched far right, hips and back foot pivoted aggressively, unbuttoned jacket flying open, strong forward line of action.
4. PUNCH FOLLOW-THROUGH: Natural post-punch recovery, striking arm relaxing downward/back as torso rotates back and royal blue tie swings forward.

Row 2 (Standing Kicks — 3 States + Chamber):
5. KICK CHAMBER (ANTICIPATION): Classic martial-arts chamber in business suit, standing leg planted, kicking knee raised high and tightly folded ready to snap.
6. MID KICK (INTERMEDIATE): Crisp horizontal side/front kick extended straight at waist/chest height with black dress shoe thrust forward, torso leaning back for counterbalance.
7. HIGH ROUNDHOUSE EXTREME: Dramatic high full-extension kick aimed upward-right, standing leg pivoted, suit jacket flying wide, dynamic arc.
8. KICK FOLLOW-THROUGH: Kicking leg bending and lowering back toward the ground, arms balancing weight recovery, tie settling.

Row 3 (Crouching Attacks & 3-State Low Sweep):
9. CROUCHING LOW PUNCH: Crouched low throwing a fast horizontal jab forward at knee height.
10. SWEEP ANTICIPATION: Deep low crouch planting one hand on the ground, twisting hips to coil a low sweep kick.
11. LOW SWEEP EXTREME: Full classic fighting-game low sweeping kick, one hand braced on the floor, kicking leg in dark trousers and black dress shoe fully stretched horizontally along the ground.
12. SWEEP RECOVERY: Pulling the swept leg back inward while rising smoothly back into a crouch.

Row 4 (Launcher Uppercut & Signature Special — NO projectiles drawn!):
13. UPPERCUT ANTICIPATION: Deep coiled twisting crouch, fist tucked low near hip looking upward ready to launch.
14. RISING UPPERCUT EXTREME: Explosive rising arcade uppercut, one fist thrust high overhead, one knee lifted high off the ground, jacket flaps flaring wide, full vertical line of action.
15. SPECIAL CHARGE: Coiled preparation stance with both open hands pulled back near waist/chest gathering momentum for an emphatic two-handed shove.
16. SPECIAL RELEASE EXTREME: Full forward two-handed open-palm thrust / podium shove pose, jacket swept back, COMPLETELY EMPTY AIR in front of the hands — DO NOT draw fire, beams, projectiles, or glowing effects.
```

---

## Prompt 3 — Folha 3 do Biro (`biro-sheet-3.webp`) — A MAIS IMPORTANTE DO BIRO!
> **Combos Aéreos, Especial & Dor/Juggle/Queda/Quique/Levantar em 3 Estados**  
> **REGRA OBRIGATÓRIA:** **Anexar a Folha 1 do Biro como imagem de referência!**

```text
Create SHEET 3 (a matching 4x4 2D fighting game sprite sheet with 16 full-body aerial attacks, dramatic pose, and ultra-expressive 3-state hit/juggle/knockdown/getup poses) for the EXACT SAME character from the attached reference sprite sheet (identical face, salt-and-pepper receding hair, body proportions, dark charcoal-navy unbuttoned suit #232630, white dress shirt, royal blue necktie #2e58c7, lapel pin, wristwatch, black dress shoes, ink line weight, and Fiona Staples / Capcom cel-shaded comic art style).

CRITICAL RULES:
- For ALL aerial poses (Rows 1, 2 and Cell 9), the character is clearly AIRBORNE with knees bent/tucked or legs extended in mid-air (NEVER standing flat on invisible ground!).
- Follow "The Animator's Survival Kit": strong anticipation, clear airborne arcs, ULTRA-EXPRESSIVE slapstick comic pain reactions on Rows 3 and 4 (bugged-out wide white eyes, open yelling mouth, squeezed pain wince, royal blue tie flipping wildly in the air, unbuttoned suit flaps flying).
- EVERY SINGLE POSE must face RIGHT (except knockdown/getup naturally oriented along the ground), show the FULL BODY with clean padding, and match the exact character scale of the reference sheet.
- Pure flat solid #FFFFFF white background. NO grid lines, NO borders, NO floor shadows, NO text, NO letters, NO numbers, NO energy effects, NO speed-line text, NO other characters.

EXACT 4x4 GRID LAYOUT (left to right, top to bottom):
Row 1 (Aerial Punches — 3 States & Heavy Slam):
1. AIR PUNCH ANTICIPATION: Mid-air with knees tucked, torso coiled back preparing an aerial strike, tie flying up.
2. AIR LIGHT PUNCH: Mid-air crisp forward/downward-angled jab with legs neatly folded underneath.
3. AIR HEAVY SLAM ANTICIPATION: Mid-air with both fists clasped high overhead, spine arched back loading a heavy downward slam.
4. AIR HEAVY SLAM IMPACT: Mid-air smashing both fists powerfully downward-right, body curved in a dynamic strike arc.

Row 2 (Aerial Kicks & Spinning Flying Kick):
5. AIR KICK CHAMBER: Mid-air with kicking knee tightly folded against chest preparing a flying kick.
6. AIR FLYING SIDE KICK: Classic arcade airborne flying kick — front leg stretched diagonally right showing black dress shoe sole, other knee bent tightly underneath, torso leaned back.
7. AIR DIVING KICK: Steep diagonal downward-right plunging kick mid-air, body angled aggressively toward the floor.
8. HORIZONTAL AIRBORNE SPINNING FLYING KICK: Classic martial-arts horizontal airborne helicopter kick with one leg stretched straight horizontally right, other knee bent, arms tucked near chest (EXACT SAME older man in dark suit and blue tie from reference sheet — do NOT change the character's head, face, hair, or outfit!).

Row 3 (Air Special, Signature Dramatic Pose & Standing Hit Reactions):
9. AIR SPECIAL RELEASE: Mid-air two-handed open-palm forward shove with knees folded off the ground, NO projectile or energy drawn.
10. SIGNATURE SUPER POSE: Dramatic pompous podium stance grounded on both feet, chest puffed out, one fist clenched at chest and other hand pointing sharply forward-upward, blue tie and suit flaps fluttering dramatically.
11. STANDING HEAD HIT RECOIL: Snapped violently backward from a high punch to the face, head flung far back, huge bugged-out wide white cartoon eyes and wide-open screaming mouth, arms flailing upward, royal blue tie whipping straight up into the air, weight knocked onto back heel.
12. STANDING GUT CRUNCH HIT: Doubled over sharply in a C-curve from a heavy stomach punch, face squeezed in an exaggerated tight pain grimace (> <), clutching gut as arms curl inward, knees buckling, jacket flaps flaring behind.

Row 4 (3-State Launch Juggle, Knockdown Flat, Ground Bounce & Getup):
13. AIRBORNE LAUNCHED JUGGLE: Knocked flying horizontally backward in mid-air from an uppercut/combo, arched back, arms and legs flailing helplessly in panic, bugged-out wide eyes and screaming mouth, blue necktie and suit jacket floating upward around torso.
14. KNOCKDOWN FLAT ON GROUND: Lying completely flat on his back stretched horizontally on the ground, dazed/knocked-out grimace, arms sprawled out, black dress shoes flopped sideways, blue tie draped crooked across chest.
15. KNOCKDOWN GROUND BOUNCE: Just bouncing slightly off the floor on heavy impact, back arched slightly upward, head, hands and dress shoes popping slightly off the ground in mid-bounce, pained wince face, tie flipping up.
16. GETUP RISING: Pushing himself up off the ground on one hand and one bent knee, grumpy determined scowl, suit jacket rumpled, rising back toward fighting stance.
```

---

## Comandos Prontos de Recorte (assim que você mandar as 3 imagens!)

> **Atenção:** o Biro veste **camisa social branca** — usar sempre **`--protect-white`** para o recortador preservar 100% da camisa, gola e punhos sem abrir buracos!

```bash
# 1. Processar Folha 1 (anote o ref_h=NNN impresso no terminal!)
python3 tools/build_sprite_sheet.py biro_f1.jpg assets/sprites/biro-sheet-1.webp --layout ask1 --protect-white --preview /tmp/biro-f1-preview.png

# 2. Processar Folha 2 e Folha 3 travando EXATAMENTE o mesmo ref_h da Folha 1:
python3 tools/build_sprite_sheet.py biro_f2.jpg assets/sprites/biro-sheet-2.webp --layout ask2 --ref-h <REF_H> --protect-white --preview /tmp/biro-f2-preview.png
python3 tools/build_sprite_sheet.py biro_f3.jpg assets/sprites/biro-sheet-3.webp --layout ask3 --ref-h <REF_H> --protect-white --preview /tmp/biro-f3-preview.png
```

Depois disso, basta descomentar o bloco `BIRO` em [`src/sprite-sheet.js`](../../src/sprite-sheet.js), adicionar os 3 WebPs em [`sw.js`](../../sw.js) + `criticalUrls` em [`src/main.js`](../../src/main.js) e testar ao vivo!
