# Kit Oficial `ask64` — GOSTOSO DA PAULISTA (Muay Thai de Rua, 64 Poses)

> **Identidade & Estilo de Luta:** Muay Thai de rua / Kickboxing da Avenida Paulista — jabs rápidos, cruzado médio, diretaço/cotovelada elástica pesada (`LP ≠ MP ≠ HP`), *teep* frontal, *low/roundhouse kick* e *high kick* em 4 quadros (`LK ≠ MK ≠ HK`), joelhada voadora, *smear frames* estilo *O Máskara × Darkstalkers × Skullgirls* e fitas da balaclava vermelha em *overlapping action*!
> **Referência Visual Obrigatória na Folha 1:** anexar `assets/sprites/gostoso-sheet.webp` e `assets/fazol-closeup.webp` para travar exatamente a balaclava vermelha com duas fitas esvoaçantes, os óculos escuros esportivos pretos, o tronco musculoso bronzeado sem camisa, as bandagens vermelhas de Muay Thai nas mãos, a calça moletom cinza-mescla com faixa lateral vermelha e os tênis branco-e-vermelhos.
> **Referência Visual Obrigatória nas Folhas 2, 3 e 4:** anexar a **Folha 1 (`gostoso-sheet-1`)** gerada abaixo para manter altura, proporções, cores e traço 100% idênticos!
> **Recorte oficial (`--protect-white` obrigatório por causa dos tênis/faixas/olhos brancos):**
> `python3 tools/slice_clean_sheet.py <arquivo> assets/sprites/gostoso-sheet-<1|2|3|4>.webp --layout ask1|ask2p|ask3k|ask4 [--ref-h <REF_H>] --protect-white`

---

## Prompt 1 — Folha 1 (`ask1`: Base, Caminhada 4 Fases, Defesas, Dashes, Pulo 3 Estados & Vitória)

*(Anexe **`assets/sprites/gostoso-sheet.webp`** e **`assets/fazol-closeup.webp`**! Proporção **1:1 quadrada**)*

```text
Create SHEET 1 (a crisp 4x4 2D fighting game sprite sheet — 16 distinct full-body poses arranged cleanly in 4 rows by 4 columns) of the EXACT masked Brazilian Muay Thai street fighter ("Gostoso da Paulista") from the attached reference images.

CHARACTER IDENTITY & EXACT OUTFIT (IDENTICAL ACROSS ALL 16 CELLS):
- Muscular tanned shirtless Brazilian street fighter matching assets/sprites/gostoso-sheet.webp and assets/fazol-closeup.webp.
- HEAD: Full crimson-red cloth balaclava mask (#c91d2b) with TWO long trailing red cloth ribbons/ties fluttering behind his head, sleek black wrap-around sports sunglasses, expressive brows/smile when celebrating (mouth covered by mask during combat; confident beaming smile peeking on Victory pose like the bottom-right cell of gostoso-sheet.webp).
- HANDS & UPPER BODY: Shirtless defined muscular torso, crimson-red Muay Thai hand wraps around both fists and forearms.
- LEGS & FEET: Light heather-grey athletic sweatpants (#c6cbd4) with drawstring waist and crimson-red vertical side stripe down each leg, crisp white-and-crimson high-top sneakers.

ART STYLE & ANIMATION PRINCIPLES ("The Animator's Survival Kit" x Fiona Staples / Capcom / Darkstalkers):
- Crisp comic-book ink & vibrant 2-tone cel-shading in the style of Fiona Staples mixed with classic Marvel vs. Capcom 2 / Street Fighter Alpha / Darkstalkers 2D arcade sprites.
- BOLD CLEAN DARK COMIC OUTER CONTOUR OUTLINES around the entire character silhouette (never thin sketchy lines), vivid cel colors, clean readable shapes.
- Strictly follow Richard Williams' "The Animator's Survival Kit": rhythmic Muay Thai weight shift, clear C/S lines of action, and lively overlapping action on the two red balaclava ribbons and sweatpants folds!
- EVERY SINGLE POSE faces RIGHT, full body head-to-sneakers with generous empty white padding inside each invisible grid cell so neighboring poses NEVER touch or clip.
- Pure flat solid #FFFFFF white background. NO grid lines, NO borders, NO frames, NO floor shadows, NO ground ovals, NO text, NO numbers, NO sparks, NO energy effects.

EXACT 4x4 GRID LAYOUT (left to right, top to bottom):
Row 1 (3-State Muay Thai Rhythm Idle Breathing + Low Crouch):
1. IDLE HIGH: Alert upright Muay Thai fighting stance facing right — fists raised in tight boxing guard, knees bouncing lightly, red mask ribbons fluttering slightly back.
2. IDLE MID: Mid-breath Muay Thai bounce breakdown — shoulders relaxed slightly lower, rhythmic weight balanced cleanly between both sneakers.
3. IDLE LOW: Coiled low fighting stance — knees bent deeper, fists tucked tightly near chin ready to explode.
4. CROUCH: Compact low street-fighter crouch facing right — knees deeply bent close to the ground, wrapped fists tucked low in front.

Row 2 (Richard Williams 4-Phase Muay Thai Walk Cycle — clear head rise & fall):
5. WALK CONTACT: Forward stride facing right — front white-and-red sneaker striking heel-first, rear heel lifting cleanly off the ground, tight boxing guard up.
6. WALK DOWN: Weight-absorption step — front knee bending lower (lowest head height of the walk), shoulders dipping forward in athletic Muay Thai cadence.
7. WALK PASSING: Tall upright passing stride — supporting leg straight under hips while opposite knee swings briskly forward, mask ribbons trailing back.
8. WALK UP: Pushing off sharply on rear toes (highest head height of the walk), chest lifted proudly, leading knee driving forward.

Row 3 (Muay Thai Guards & Explosive Street Dashes):
9. STANDING GUARD: Tight high Muay Thai shell guard — wrapped forearms crossed firmly shielding sunglasses and ribs, leaning slightly back absorbing impact.
10. CROUCHING GUARD: Compact low defensive shell — crouched close to the ground with wrapped forearms tightly shielding face and chest.
11. FORWARD DASH: Explosive forward street-fighter lunge leaning sharply forward-right in a sleek S-curve, back foot kicking up behind, red mask ribbons whipping straight back!
12. BACKDASH: Agile Muay Thai hop-back evasion — pushing explosively backward while keeping guard up and front knee raised defensively.

Row 4 (3-State Acrobatic Jump + Iconic "L" Victory):
13. JUMP ANTICIPATION / LANDING SQUASH: Deeply coiled pre-jump squash crouch — knees bent deep, wrapped fists pulled down beside hips ready to launch skyward.
14. SPIN JUMP BALL: Tightly tucked compact round mid-air somersault ball — knees pulled tightly to chest with red mask ribbons curling around ONE clean round spinning silhouette (designed to rotate 360 degrees!).
15. AIRBORNE JUMP APEX: Classic athletic mid-air jump apex facing right — knees tucked neatly off the ground, Muay Thai guard poised mid-air ready to strike.
16. VICTORY POSE ("FAZ O L!"): Confident grounded victory stance facing forward-right with a wide beaming smile peeking through the mask, raising his right hand high making a bold "L" hand sign (thumb straight out left, index finger straight up!), left hand resting confidently on his hip, red mask ribbons fluttering triumphantly!
```

---

## Prompt 2 — Folha 2 (`ask2p`: SOCOS Muay Thai `LP ≠ MP ≠ HP` em 3 Estados + Agachados + Launcher Uppercut + `SP` Hadouken + Aéreo Médio — com *Smear Frames*!)

*(OBRIGATÓRIO: Anexar a **Folha 1 (`gostoso-sheet-1`)** gerada acima! Proporção **1:1 quadrada**)*

```text
Create SHEET 2 (a matching 4x4 2D fighting game sprite sheet — 16 full-body MUAY THAI PUNCH, ELBOW & HAND STRIKE poses) for the EXACT SAME masked Brazilian Muay Thai fighter ("Gostoso da Paulista": crimson balaclava with two ribbons, black sunglasses, shirtless muscular torso, crimson Muay Thai hand wraps, grey sweatpants with red stripe, white-and-red sneakers) from the attached Sheet 1 reference (identical proportions, colors, bold dark comic outlines, and Fiona Staples / Capcom cel-shaded style).

PLASTICITY & HAND-INKED 2D SMEAR FRAMES ("The Animator's Survival Kit" x Darkstalkers x Skullgirls x The Mask):
- STRICTLY SEPARATE LP vs MP vs HP silhouettes!
  * LP (Light Punch): Crisp lightning-fast lead Muay Thai jab!
  * MP (Medium Punch): Rotating horizontal hook / spinning elbow-forearm slash with curved 2D inked motion-smear arc!
  * HP (Heavy Punch): Massive Darkstalkers / The Mask elastic overhand cross punch stretching forward with an OVERSIZED foreshortened crimson-wrapped fist (1.6x larger at impact!) and dramatic inked smear trail!
- Full body head-to-sneakers in EVERY cell, facing RIGHT, generous empty white padding inside each invisible cell, exact same character scale as Sheet 1.
- Pure flat solid #FFFFFF white background. NO grid lines, NO borders, NO floor shadows, NO text, NO numbers, NO red stars, NO fireballs, NO energy beams or sparks!

EXACT 4x4 GRID LAYOUT (left to right, top to bottom):
Row 1 (LIGHT PUNCH LP — Fast Muay Thai Lead Jab + Crouching LP):
1. LP ANTICIPATION: Coiled Muay Thai stance pulling lead left shoulder slightly back, wrapped fist cocked near chin.
2. LP SMEAR (FAST LEAD JAB): Blistering straight horizontal lead jab darting forward-right with a tight crisp hand-inked motion-smear streak along the extending forearm, rear fist glued to chin!
3. LP FOLLOW-THROUGH: Snappy recoil pulling punching arm briskly back into tight guard.
4. CROUCHING LP (FAST LOW JAB): Compact low crouch snapping a quick horizontal low jab straight right with a crisp short motion-smear.

Row 2 (MEDIUM PUNCH MP — Muay Thai Spinning Hook / Forearm Slash + Crouching HP):
5. MP ANTICIPATION: Torso twisting dynamically back, loading rear shoulder and elbow high for a wide sweeping mid-range strike.
6. MP SMEAR (SWEEPING HOOK / ELBOW SLASH): Explosive mid-range horizontal Muay Thai hook/backfist slashing across forward-right with a bold curved 2D inked motion-smear arc tracing the fist's sweep!
7. MP FOLLOW-THROUGH: Athletic rotational deceleration finishing the torso follow-through cleanly back into balance.
8. CROUCHING HP (HEAVY LOW HOOK / UPPER): Deeply crouched heavy lunging low strike driving an oversized wrapped fist diagonally upward-right with a crisp curved inked smear arc!

Row 3 (HEAVY PUNCH HP — Elastic Darkstalkers Overhand Smash + Launcher Anticipation):
9. HP ANTICIPATION (SLINGSHOT WIND-UP): Deeply coiled spring wind-up — body leaning back onto rear leg, massive rear right fist pulled far behind back ready to launch!
10. HP EXTREME (GIANT ELASTIC OVERHAND CROSS): Spectacular Darkstalkers / Skullgirls impact extreme — lunging heavily forward-right with punching arm stretched dramatically long into an OVERSIZED foreshortened crimson-wrapped fist (1.6x larger!) and thick inked smear trail, mask ribbons whipping violently behind!
11. HP FOLLOW-THROUGH: Weighty forward recovery leaning smoothly back over front knee into Muay Thai stance.
12. LAUNCHER ANTICIPATION (UPPERCUT SQUASH): Deep compressed crouch — torso coiled low near knees, rear wrapped fist cocked down by hip ready to rocket skyward!

Row 4 (Skyrocketing Uppercut + Empty-Air SP Hadouken Palm Thrust + Air MP):
13. LAUNCHER EXTREME (SKYROCKETING MUAY THAI UPPERCUT): Explosive rising vertical uppercut leaping slightly upward with arm stretched straight up and an oversized wrapped fist + crisp vertical inked motion-smear!
14. SP CHARGE (TWO-HANDED PALM COIL): Classic street-fighter double-palm pullback — both open wrapped hands pulled tightly back beside waist, knees deeply braced.
15. SP RELEASE (TWO-HANDED PALM THRUST): Dramatic forward double-palm push thrusting both hands forward-right with crisp arm motion-smears and COMPLETELY EMPTY WHITE AIR in front of his palms (NO fireball, NO red star, NO glow!).
16. AIR MP SMEAR (MID-AIR DOWNWARD HOOK): Mid-air tucked jump pose driving a sweeping diagonal downward-right punch/elbow with a bold curved 2D inked smear arc!
```

---

## Prompt 3 — Folha 3 (`ask3k`: CHUTES Muay Thai `LK ≠ MK ≠ HK` com Vulto em 4 Quadros + Rasteira 3 Estados + Aéreo Médio — com *Smear Frames*!)

*(OBRIGATÓRIO: Anexar a **Folha 1 (`gostoso-sheet-1`)** gerada acima! Proporção **1:1 quadrada**)*

```text
Create SHEET 3 (a matching 4x4 2D fighting game sprite sheet — 16 full-body MUAY THAI KICK & SWEEP poses) for the EXACT SAME masked Brazilian Muay Thai fighter ("Gostoso da Paulista": crimson balaclava with two ribbons, black sunglasses, shirtless muscular torso, crimson Muay Thai hand wraps, grey sweatpants with red stripe, white-and-red sneakers) from the attached Sheet 1 reference (identical proportions, colors, bold dark comic outlines, and Fiona Staples / Capcom cel-shaded style).

STRICT MUAY THAI KICK SEPARATION & 2D SMEAR FRAMES:
- STRICTLY SEPARATE LK vs MK vs HK silhouettes!
  * LK (Light Kick): Fast low shin/calf snap kick!
  * MK (Medium Kick): Sharp Muay Thai horizontal push-kick / mid roundhouse kick at chest height with curved motion-smear!
  * HK (Heavy Kick — 4-Frame Showcase!): Spectacular rising crescent/high-kick with a dedicated intermediate upward leg SMEAR FRAME and an OVERSIZED foreshortened sneaker at impact!
  * LOW SWEEP (3 States): Deep extended floor-sweeping leg kick with wide horizontal smear!
- Full body head-to-sneakers in EVERY cell, facing RIGHT, generous empty white padding inside each invisible cell, exact same character scale as Sheet 1.
- Pure flat solid #FFFFFF white background. NO grid lines, NO borders, NO floor shadows, NO text, NO numbers, NO sparks, NO energy effects!

EXACT 4x4 GRID LAYOUT (left to right, top to bottom):
Row 1 (LIGHT KICK LK — Fast Low Shin Kick + Crouching LK):
1. LK CHAMBER (LOW KNEE LIFT): Compact Muay Thai check — front knee raised low, hands tight in boxing guard.
2. LK SMEAR (FAST LOW SHIN KICK): Snappy horizontal low kick striking shin height forward-right with a short crisp inked smear trailing the sneaker!
3. LK FOLLOW-THROUGH: Brisk step-down snapping leg cleanly back to stance.
4. CROUCHING LK (LOW FOOT POKE): Compact low crouch extending a quick low sneaker poke skimming just above the ground with a short crisp smear.

Row 2 (MEDIUM KICK MK — Muay Thai Teep / Roundhouse + Distinct Air MK):
5. MK CHAMBER (HIGH MUAY THAI CHAMBER): Pivoting cleanly on supporting foot, lifting kicking knee high near chest with guard locked.
6. MK SMEAR (CHEST-HEIGHT MUAY THAI ROUNDHOUSE / PUSH KICK): Explosive chest-height kick whipping horizontally forward-right with a bold curved 2D inked motion-smear sweeping behind the sneaker!
7. MK FOLLOW-THROUGH: Balanced Muay Thai recoil swinging the leg cleanly back down.
8. AIR MK SMEAR (MID-AIR HORIZONTAL CRESCENT KICK): Mid-air tucked jump pose whipping a sweeping crescent kick forward-right with a crisp curved inked smear arc!

Row 3 (HEAVY KICK HK — 4-Frame Darkstalkers Rising High Kick Showcase!):
9. HK ANTICIPATION (DEEP PIVOT COIL): Deep athletic wind-up pivoting hips back, loading kicking leg low behind ready to whip skyward!
10. HK SMEAR (RISING LEG IN PURE 2D VULTO!): Dynamic intermediate SMEAR FRAME — kicking leg and sweatpants sweeping diagonally upward from the floor in a huge curved hand-inked motion-smear arc with bold comic outlines!
11. HK EXTREME (OVERSIZED SKY-HIGH MUAY THAI HIGH KICK): Spectacular elastic climax — leaning far back on planted foot while blasting his kicking leg diagonally sky-high toward the upper-right with an OVERSIZED foreshortened sneaker (1.6x larger!), mask ribbons whipping back!
12. HK FOLLOW-THROUGH: Athletic landing step recovering cleanly into tight Muay Thai stance.

Row 4 (Elastic Low Sweep in 3 States + Flying Muay Thai Knee):
13. SWEEP ANTICIPATION (LOW COIL): Ultra-low coiled crouch dropping one wrapped hand near the floor while loading the sweeping leg back.
14. SWEEP EXTREME (EXTENDED FLOOR SWEEP): Explosive low extended floor-sweep sliding leg far right along the ground line with an oversized sneaker and wide horizontal inked 2D smear!
15. SWEEP FOLLOW-THROUGH: Springy pull-back snapping cleanly into a compact low crouch.
16. FLYING MUAY THAI KNEE: Explosive lunging forward-right flying knee strike — front knee driven high forward like a ram, both wrapped fists pulled tight, mask ribbons streaming sharply behind!
```

---

## Prompt 4 — Folha 4 (`ask4`: Combos Aéreos, Pose Épica do Especial `★ FAZ O L!`, Dor & Queda/Levantar em 3 Estados)

*(OBRIGATÓRIO: Anexar a **Folha 1 (`gostoso-sheet-1`)** gerada acima! Proporção **1:1 quadrada**)*

```text
Create SHEET 4 (a matching 4x4 2D fighting game sprite sheet — 16 full-body AERIAL COMBOS, heroic "FAZ O L!" Super Pose, and elastic cartoon hit/knockdown reactions) for the EXACT SAME masked Brazilian Muay Thai fighter ("Gostoso da Paulista": crimson balaclava with two ribbons, black sunglasses, shirtless muscular torso, crimson Muay Thai hand wraps, grey sweatpants with red stripe, white-and-red sneakers) from the attached Sheet 1 reference (identical proportions, colors, bold dark comic outlines, and Fiona Staples / Capcom cel-shaded style).

PLASTICITY, SMEAR FRAMES & ELASTIC CARTOON EXAGGERATION ("The Animator's Survival Kit" x Darkstalkers x Skullgirls x The Mask):
- Sweeping hand-inked 2D smear arcs on aerial Muay Thai strikes/kicks, oversized foreshortened sneakers/fists, and expressive elastic squash-and-stretch cartoon reactions when taking hits or getting knocked down!
- Full body head-to-sneakers in EVERY cell, facing RIGHT (except grounded knockdown naturally along the bottom ground line), generous empty white padding inside each invisible cell, exact same character scale as Sheet 1.
- Pure flat solid #FFFFFF white background. NO grid lines, NO borders, NO floor shadows, NO text, NO numbers, NO sparks, NO energy beams!

EXACT 4x4 GRID LAYOUT (left to right, top to bottom):
Row 1 (Aerial Muay Thai Punches — Air LP -> Double Hammer Slam):
1. AIR PUNCH ANTICIPATION: Tightly tucked mid-air jump pose cocking lead wrapped fist back near chin.
2. AIR LP SMEAR (MID-AIR FAST JAB): Blistering mid-air horizontal jab stretched forward-right with a crisp hand-inked 2D smear streak!
3. AIR SLAM ANTICIPATION (DOUBLE-FIST OVERHEAD ARCH): Dramatic mid-air backward C-arch raising BOTH crimson-wrapped fists clasped high overhead ready to smash down!
4. AIR SLAM IMPACT (EXPLOSIVE DOUBLE-FIST HAMMER): Explosive downward double-fist hammer smash with a bold curved inked 2D smear arc sweeping downward, red mask ribbons flying straight up behind!

Row 2 (Aerial Muay Thai Kicks with Smears):
5. AIR KICK CHAMBER: Tightly coiled mid-air tuck raising kicking knee high ready to snap.
6. FLYING SIDE KICK (MID-AIR EXTENDED VOADORA): Iconic Capcom extended horizontal flying side kick stretched far right with an OVERSIZED foreshortened sneaker and sleek horizontal smear trailing his heel!
7. ACROBATIC DIVE KICK: Sleek stretched diagonal downward-right diving kick aimed toward the lower-right corner with oversized leading sneaker and bold motion lines!
8. AIR SPINNING HURRICANE KICK: Spectacular mid-air horizontal spinning vortex kick — body rotating horizontally in mid-air with one leg extended and a clean circular hand-inked 2D motion-smear vortex around the kick!

Row 3 (Air SP, Heroic Super Pose "FAZ O L!" & Elastic Hit Reactions):
9. AIR SP RELEASE: Mid-air two-handed palm thrust pushing both hands forward-right with crisp arm motion-smears and COMPLETELY EMPTY WHITE AIR in front of his palms (NO fireball, NO red star!).
10. SUPER POSE ("FAZ O L!!" WITH PALESTINIAN FLAG): Heroic triumphant grounded stance facing forward-right — holding a wooden flagpole with a waving Palestinian flag (black, white, green horizontal stripes and red triangle on the hoist side) in his left hand while raising his right hand high making a bold "L" sign (thumb and index finger extended), red mask ribbons fluttering heroically!
11. HIT HIGH (ELASTIC SNAP BACK): Dramatic Darkstalkers-style head/upper-body recoil snapped far backward in an exaggerated elastic C-curve, sunglasses tilting slightly up, red mask ribbons flying forward!
12. HIT LOW (BOOMERANG GUT CRUNCH): Expressive cartoon body-blow reaction folded sharply forward like an elastic boomerang clutching his stomach, knees buckling!

Row 4 (Elastic Juggle, Flat Knockdown, Cartoon Bounce & Springy Getup):
13. AIR HIT LAUNCHED (ELASTIC JUGGLE): Tumbled backward mid-air in an exaggerated arched juggle curve, limbs and sneakers flung upward helplessly!
14. KNOCKDOWN FLAT: Lying completely flat and squashed on his back cleanly along the bottom ground line, chest and sneakers resting horizontally.
15. KNOCKDOWN BOUNCE: Bouncing slightly up off the ground in a lively cartoon rebound jolt, back arched upward and heels popping off the floor!
16. GETUP RISE: Springing dynamically back up from the floor off one hand into Muay Thai guard, red mask ribbons sweeping briskly behind!
```
