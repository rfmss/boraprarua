# Kit de Produção de Sprites 48 Poses — LULY (3 Folhas `4×4`)

> **Padrão Oficial:** [`docs/BIBLIA-SPRITES-ANIMACAO.md`](../BIBLIA-SPRITES-ANIMACAO.md) (*The Animator's Survival Kit* × Capcom/MvC2, 3 Folhas `4×4` = 48 poses) + **Lei Permanente do Contorno** (contorno preto grosso HQ ao redor do lutador).
>
> **Status atual:**
> - **Folha 1 (`assets/sprites/luly-sheet-1.webp`, 166 KB):** **PRONTA, RECORTADA E LIMPA** (`ref_h=243.0` travado!).
> - **Folha 3 (`assets/sprites/luly-sheet-3.webp`, 148 KB):** **PRONTA, RECORTADA E LIMPA** (`ref_h=243.0` travado, legendas 100% removidas!).
> - **Folha 2 (`luly-sheet-2.webp` — golpes de chão):** única pendente! Assim que gerada (anexando `luly-sheet-1.webp` como referência) e recortada com `--layout ask2 --ref-h 243 --protect-white`, o Luly 48 poses entra instantaneamente no jogo!

---

## Prompt 2 — Folha 2 do Luly (`luly-sheet-2.webp`)
> **REGRA OBRIGATÓRIA:** **Anexar a Folha 1 do Luly (`assets/sprites/luly-sheet-1.webp` ou a versão em fundo branco) como imagem de referência!**

```text
Create SHEET 2 (a 1:1 square high-resolution 4x4 2D fighting game sprite sheet with 16 full-body ground attack poses) for the EXACT SAME character LULY from the attached reference sprite sheet (identical Brazilian elder face, short combed silver-white hair, full well-trimmed white beard and mustache, stocky chubby-bellied build, vibrant crimson-red collared button-up shirt #d9202e worn untucked with rolled sleeves, dark charcoal trousers #242733, dark shoes #22242d, BOLD crisp dark comic outer contour outline wrapping completely around the character, and clean 2-tone cel shading).

ANIMATION PRINCIPLES ("The Animator's Survival Kit" — 3-State Action):
- Every attack sequence shows true Capcom / Marvel vs. Capcom 2 three-state animation: Anticipation (coiled weight & hip wind-up) -> Extreme Impact (maximum silhouette extension & line of action) -> Follow-through (momentum settling with untucked red shirt hem trailing 1 beat behind).
- Exact 4x4 grid (4 rows, 4 columns, 16 full-body poses) with generous empty white padding inside every invisible cell so poses NEVER touch or overlap neighboring cells.
- EVERY SINGLE POSE must face RIGHT, show the FULL BODY from head to shoes, and match the exact character scale of the reference sheet.
- Pure flat solid #FFFFFF white background. NO grid lines, NO borders, NO floor shadows, NO ground ovals, NO text, NO numbers, NO hats flying, NO fireballs, NO energy beams, NO motion lines, NO impact sparks.

EXACT 4x4 GRID LAYOUT (left to right, top to bottom):
Row 1 (Standing Punches — 3 States + Light/Heavy):
1. PUNCH ANTICIPATION: Coiled wind-up stance, rear shoulder and fist pulled far back, hips twisted loading power, red shirt tail trailing behind.
2. LIGHT JAB (INTERMEDIATE): Snappy straight front-hand jab extended forward, rear hand guarding chin.
3. HEAVY CROSS EXTREME: Full-power heavy straight/cross punch stretched far right, hips and back foot pivoted aggressively, untucked red shirt flowing, strong forward line of action.
4. PUNCH FOLLOW-THROUGH: Natural post-punch recovery, striking arm relaxing downward/back as torso rotates back.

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

Row 4 (Launcher Uppercut & Signature Special Throw — NO hat or projectile drawn!):
13. UPPERCUT ANTICIPATION: Deep coiled twisting crouch, fist tucked low near hip looking upward ready to launch.
14. RISING UPPERCUT EXTREME: Explosive rising arcade uppercut, one fist thrust high overhead, one knee lifted high off the ground, red shirt billowing, full vertical line of action.
15. SPECIAL CHARGE: Coiled side-arm throwing wind-up stance, arm pulled back across chest ready to fling a frisbee/hat forward (EMPTY HANDS — DO NOT draw a hat!).
16. SPECIAL RELEASE EXTREME: Full sweeping forward throwing release pose with arm stretched far right and open hand flicking forward, COMPLETELY EMPTY AIR in front of the hand — DO NOT draw any hat, fire, beam, or projectile.
```

---

## Prompt 3 — Folha 3 do Luly (`luly-sheet-3.webp`)
> **REGRA OBRIGATÓRIA:** **Anexar a Folha 1 do Luly como imagem de referência!**

```text
Create SHEET 3 (a 1:1 square high-resolution 4x4 2D fighting game sprite sheet with 16 full-body aerial attacks, heroic super pose, and 3-state hit/juggle/knockdown/getup poses) for the EXACT SAME character LULY from the attached reference sprite sheet (identical Brazilian elder face, short combed silver-white hair, full well-trimmed white beard and mustache, stocky chubby-bellied build, vibrant crimson-red collared button-up shirt #d9202e worn untucked with rolled sleeves, dark charcoal trousers #242733, dark shoes #22242d, BOLD crisp dark comic outer contour outline wrapping completely around the character, and clean 2-tone cel shading).

CRITICAL RULES:
- For ALL aerial poses (Rows 1, 2 and Cell 9), the character is clearly AIRBORNE with knees bent/tucked or legs extended in mid-air (NEVER standing flat on invisible ground!).
- Follow "The Animator's Survival Kit": strong anticipation, clear airborne arcs, expressive comic pain reactions, heavy knockdown impact, and untucked red shirt hem drag.
- Exact 4x4 grid (4 rows, 4 columns, 16 full-body poses) with generous empty white padding inside every invisible cell so poses NEVER touch or overlap neighboring cells.
- EVERY SINGLE POSE must face RIGHT (except knockdown/getup naturally oriented along the ground), show the FULL BODY, and match the exact character scale of the reference sheet.
- Pure flat solid #FFFFFF white background. NO grid lines, NO borders, NO floor shadows, NO ground ovals, NO text, NO letters, NO numbers, NO hats, NO energy effects, NO impact sparks, NO sweat/speed lines, NO other characters.

EXACT 4x4 GRID LAYOUT (left to right, top to bottom):
Row 1 (Aerial Punches — 3 States & Heavy Slam):
1. AIR PUNCH ANTICIPATION: Mid-air with knees tucked, torso coiled back preparing an aerial strike, red shirt hem fluttering.
2. AIR LIGHT PUNCH: Mid-air crisp forward/downward-angled jab with legs neatly folded underneath.
3. AIR HEAVY SLAM ANTICIPATION: Mid-air with both fists clasped high overhead, spine arched back loading a heavy downward slam.
4. AIR HEAVY SLAM IMPACT: Mid-air smashing both fists powerfully downward-right, body curved in a dynamic strike arc.

Row 2 (Aerial Kicks & Spinning Flying Kick):
5. AIR KICK CHAMBER: Mid-air with kicking knee tightly folded against chest preparing a flying kick.
6. AIR FLYING SIDE KICK: Classic arcade airborne flying kick — front leg stretched diagonally right, other knee bent tightly underneath, torso leaned back.
7. AIR DIVING KICK: Steep diagonal downward-right plunging kick mid-air, body angled aggressively toward the floor.
8. HORIZONTAL AIRBORNE SPINNING FLYING KICK: Classic martial-arts horizontal airborne helicopter kick with front leg stretched straight horizontally RIGHT, other knee bent underneath, arms tucked near chest (EXACT SAME older bearded man in crimson red shirt from reference sheet — do NOT change the character's head, face, hair, or outfit!).

Row 3 (Air Special, Heroic Super Pose & Standing Hit Reactions):
9. AIR SPECIAL RELEASE: Mid-air sweeping forward arm throw release with knees folded off the ground, COMPLETELY EMPTY AIR in front of hand — NO hat or projectile drawn.
10. SIGNATURE SUPER POSE: Heroic charismatic triumphant stance grounded on both feet, raising one arm high making a bold "L" hand sign (thumb and index finger extended) with huge joyful confident grin, other hand clenched at waist, red shirt billowing.
11. STANDING HEAD HIT RECOIL: Snapped backward from a high punch, head flung back, expressive comic wince/shock face, arms flailing, weight knocked onto back heel.
12. STANDING GUT CRUNCH HIT: Doubled over clutching belly from a heavy stomach punch, squeezed pain wince face, knees buckling.

Row 4 (3-State Launch Juggle, Knockdown Flat, Ground Bounce & Getup):
13. AIRBORNE LAUNCHED JUGGLE: Knocked flying horizontally backward in mid-air, arched back, arms and legs flailing, grimacing comic expression.
14. KNOCKDOWN FLAT ON GROUND: Lying completely flat on his back stretched horizontally on the ground, dazed grimace, limbs relaxed.
15. KNOCKDOWN GROUND BOUNCE: Just bouncing slightly off the floor on impact, back arched slightly upward, head and limbs popping slightly off the ground.
16. GETUP RISING: Pushing himself up off the ground on one hand and one bent knee, determined charismatic look, rising back toward fighting stance.
```

---

## Comandos Prontos de Recorte (com `ref_h=243` já travado da Folha 1!)

```bash
python3 tools/build_sprite_sheet.py luly_f2.jpg assets/sprites/luly-sheet-2.webp --layout ask2 --ref-h 243 --protect-white --preview /tmp/luly-f2-preview.png
python3 tools/build_sprite_sheet.py luly_f3.jpg assets/sprites/luly-sheet-3.webp --layout ask3 --ref-h 243 --protect-white --preview /tmp/luly-f3-preview.png
```
