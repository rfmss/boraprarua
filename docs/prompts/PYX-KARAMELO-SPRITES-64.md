# Kit Oficial `ask64` — PYX & KARAMELO (Dupla Canina Cartoon Coreografada, 64 Poses)

> **Identidade & Estilo de Luta:** Dupla canina brasileira lutando como **UM SÓ lutador coreografado na mesma célula** (igual ao Mallipe!), em **4 patas + saltos elásticos cartoon** (*Looney Tunes × Darkstalkers × O Máskara × Amaterasu MvC3*).
> - **PYX (cachorro menor, à frente/esquerda):** vira-lata **VERDE-OLIVA** (`#6c9658`) arrepiado/invocadinho, expressão brava/malandra mostrando os dentes, orelhas caídas peludas, topete de pelo, **coleira amarela** (`#f2c53d`) com **plaquinha metálica prateada** no peito (matching `assets/pyx-karamelo-closeup.webp`).
> - **KARAMELO (cachorro maior, ao lado/atrás):** clássico **VIRA-LATA CARAMELO** brasileiro (`#e59a2e`) com focinho e peito creme-branco (`#fff4de`), orelhas dobradas, sobrancelhas expressivas e sorrisão confiante de herói da rua (matching `assets/pyx-karamelo-closeup.webp`).
> - **Sem Reveal (64 poses únicas):** lutam o round inteiro como a dupla Pyx & Karamelo e se fundem no **Megazord Dog** (`assets/megazord-dog.webp`) apenas durante o Especial `★`.
> **Referência Visual Obrigatória na Folha 1:** anexar `assets/pyx-karamelo-closeup.webp`.
> **Referência Visual Obrigatória nas Folhas 2, 3 e 4:** anexar a **Folha 1 (`pyx-karamelo-sheet-1`)** gerada abaixo para travar altura, proporções, cores e traço 100% idênticos!
> **Recorte oficial (`--protect-white` obrigatório por causa dos olhos, dentes e focinho creme):**
> `python3 tools/slice_clean_sheet.py <arquivo> assets/sprites/pyx-karamelo-sheet-<1|2|3|4>.webp --layout ask1|ask2p|ask3k|ask4 [--ref-h <REF_H>] --protect-white`

---

## Prompt 1 — Folha 1 (`ask1`: Base, Corrida 4 Fases, Defesas, Dashes, Pulo 3 Estados & Vitória sobre a Águia)

*(Anexe **`assets/pyx-karamelo-closeup.webp`**! Proporção **1:1 quadrada**)*

```text
Create SHEET 1 (a crisp 4x4 2D fighting game sprite sheet — 16 distinct full-body DUO poses arranged cleanly in 4 rows by 4 columns) of the EXACT cartoon street-dog duo ("Pyx & Karamelo") from the attached reference image, fighting together as ONE choreographed character inside EVERY cell!

CHARACTER IDENTITY & EXACT DESIGN (BOTH DOGS PRESENT IN EVERY SINGLE CELL):
- PYX (slightly smaller, scrappy fierce dog): Olive-green scruffy fur (#6c9658), floppy ears, messy head tuft, fierce mischievous snarl showing white teeth, bright YELLOW collar (#f2c53d) with a shiny silver metal dog tag hanging in front.
- KARAMELO (slightly larger, heroic Brazilian street dog): Warm golden-caramel fur (#e59a2e) with cream-white muzzle and chest, folded ears, expressive dark eyebrows, confident heroic smirk.
- BOTH dogs are quadrupedal (on all fours when grounded, leaping/stretching acrobatically in attacks and jumps) and ALWAYS stay close together as one tight dynamic fighting duo!

ART STYLE & ANIMATION PRINCIPLES ("The Animator's Survival Kit" x Fiona Staples / Darkstalkers / Looney Tunes / Marvel vs. Capcom):
- Crisp comic-book ink & vibrant 2-tone cel-shading in the style of Fiona Staples mixed with classic Capcom / Darkstalkers / Looney Tunes 2D arcade sprites.
- BOLD CLEAN DARK COMIC OUTER CONTOUR OUTLINES around both dogs (never thin sketchy lines), vivid cel colors, clean readable silhouettes.
- Strictly follow Richard Williams' "The Animator's Survival Kit": energetic cartoon squash-and-stretch, rhythmic quadruped weight shift, clear C/S lines of action, and lively overlapping action on floppy ears, tails, and Pyx's silver tag!
- EVERY SINGLE POSE faces RIGHT, full bodies paws-to-ears with generous empty white padding inside each invisible grid cell so neighboring poses NEVER touch or clip.
- Pure flat solid #FFFFFF white background. NO grid lines, NO borders, NO frames, NO floor shadows, NO ground ovals, NO text, NO numbers, NO sparks, NO energy effects.

EXACT 4x4 GRID LAYOUT (left to right, top to bottom):
Row 1 (3-State Fighting Idle Bounce + Low Crouch):
1. IDLE HIGH: Alert upright fighting stance facing right on all fours — Pyx snarling fiercely slightly in front, Karamelo smirking confidently right behind/beside him, tails perked high.
2. IDLE MID: Mid-breath bounce breakdown — both dogs slightly lower in chest and knees, ears bouncing, playful fighting rhythm.
3. IDLE LOW: Coiled low pounce stance — chests pressed lower, paws planted wide ready to spring forward.
4. CROUCH: Compact low street-dog crouch facing right — both dogs flattened low to the ground, ears pinned back, eyes locked forward ready to ambush.

Row 2 (Richard Williams 4-Phase Synchronized Dog Trot/Run Cycle — clear bounce):
5. WALK CONTACT: Forward stride facing right — front paws reaching forward onto the ground, rear paws pushing off in synchronized dog trot.
6. WALK DOWN: Weight-absorption step — chests dipping lowest as front legs absorb weight, ears flopping down.
7. WALK PASSING: Tall upbeat passing stride — bodies lifted cleanly over planted paws while opposite legs swing forward, tails streaming back.
8. WALK UP: Springy push-off on rear toes (highest bounce of the walk), chests lifted eagerly forward-right.

Row 3 (Cartoon Guards & Explosive Street Dashes):
9. STANDING GUARD: Tight defensive huddle — Karamelo bracing firmly in front with paws crossed/shielding while Pyx crouches tight behind him snarling defensively.
10. CROUCHING GUARD: Compact low defensive shell — both dogs tucked tightly together low on the ground shielding their faces with front paws.
11. FORWARD DASH: Explosive forward-right cartoon sprint! Both dogs stretched sleekly horizontal in mid-stride dashing fast right, ears and tails whipping straight back!
12. BACKDASH: Agile cartoon hop-back evasion — both dogs springing backward off their front paws while snarling toward the right.

Row 4 (3-State Acrobatic Jump + Iconic Victory Pose):
13. JUMP ANTICIPATION / LANDING SQUASH: Deeply coiled pre-jump squash — both dogs compressed low like springs ready to rocket skyward!
14. SPIN JUMP BALL: Tightly tucked compact round mid-air cartoon tumble-ball — Pyx and Karamelo curled together into ONE clean round spinning silhouette (designed to rotate 360 degrees!).
15. AIRBORNE JUMP APEX: Classic athletic mid-air jump apex facing right — both dogs suspended neatly in mid-air with paws tucked ready to strike!
16. VICTORY POSE (TRIUMPHANT DUO): Confident joyful victory stance facing forward-right — Karamelo standing proudly on a defeated cartoonish bald eagle lying flat on its back with dizzy X-eyes, while Pyx sits triumphantly on Karamelo's back raising one front paw high with a huge victorious grin!
```

---

## Prompt 2 — Folha 2 (`ask2p`: MORDIDAS, PATADAS & CABEÇADAS `LP ≠ MP ≠ HP` + Agachados + Launcher + `SP` + Aéreo Médio — com *Smear Frames*!)

*(OBRIGATÓRIO: Anexar a **Folha 1 (`pyx-karamelo-sheet-1`)** gerada acima! Proporção **1:1 quadrada**)*

```text
Create SHEET 2 (a matching 4x4 2D fighting game sprite sheet — 16 full-body CARTOON BITE, PAW SWIPE & HEADBUTT poses) for the EXACT SAME street-dog duo ("Pyx & Karamelo": olive-green scrappy dog Pyx with yellow collar/silver tag + golden-caramel dog Karamelo with cream muzzle/chest) from the attached Sheet 1 reference (identical proportions, colors, bold dark comic outlines, and Fiona Staples / Capcom / Looney Tunes cel-shaded style).

CHOREOGRAPHED DUO ALTERNATION & HAND-INKED 2D SMEAR FRAMES ("The Animator's Survival Kit" x Darkstalkers x The Mask):
- STRICTLY SEPARATE LP vs MP vs HP silhouettes, alternating who leads each attack!
  * LP (Light Punch): PYX darts forward with a lightning-fast front paw swipe / quick nip while Karamelo backs him up!
  * MP (Medium Punch): KARAMELO surges forward with a sweeping spinning paw slash / shoulder bash with a curved 2D inked motion-smear arc while Pyx crouches ready!
  * HP (Heavy Punch): DUO ELASTIC FINISHER! Karamelo launches PYX forward into a MASSIVE Darkstalkers / The Mask elastic chomp (OVERSIZED foreshortened green head & snapping jaws 1.6x larger!) with dramatic inked smear trail!
- BOTH dogs appear in EVERY cell, facing RIGHT, generous empty white padding inside each invisible cell, exact same character scale as Sheet 1.
- Pure flat solid #FFFFFF white background. NO grid lines, NO borders, NO floor shadows, NO text, NO numbers, NO eagle, NO projectiles, NO sparks or energy beams!

EXACT 4x4 GRID LAYOUT (left to right, top to bottom):
Row 1 (LIGHT PUNCH LP — Pyx's Fast Paw Jab + Crouching LP):
1. LP ANTICIPATION: Coiled duo stance — Pyx pulling front paw back ready to swat, Karamelo braced right beside him.
2. LP SMEAR (PYX FAST PAW SWIPE): Pyx lunging forward-right snapping a blistering horizontal paw swipe with a short crisp hand-inked motion-smear streak!
3. LP FOLLOW-THROUGH: Snappy recoil pulling Pyx briskly back beside Karamelo into fighting stance.
4. CROUCHING LP (LOW PAW POKE): Both dogs crouched low, Pyx darting a quick low paw jab straight right along the ground with a crisp short smear.

Row 2 (MEDIUM PUNCH MP — Karamelo's Sweeping Paw Slash + Crouching HP):
5. MP ANTICIPATION: Karamelo twisting his torso back loading a heavy front paw high, Pyx crouching low behind him.
6. MP SMEAR (KARAMELO SWEEPING PAW SLASH): Karamelo slashing forward-right with a huge sweeping paw strike and a bold curved 2D inked motion-smear arc!
7. MP FOLLOW-THROUGH: Karamelo finishing his athletic follow-through cleanly back onto four paws beside Pyx.
8. CROUCHING HP (LOW RISING HEADBUTT): Deeply crouched heavy lunging strike — Karamelo driving an oversized upward-right headbutt/bite with a crisp curved inked smear arc while Pyx braces behind!

Row 3 (HEAVY PUNCH HP — Duo Slingshot Giant Bite + Launcher Anticipation):
9. HP ANTICIPATION (DUO SLINGSHOT WIND-UP): Karamelo crouched low bracing his back like a catapult while Pyx coils tightly on top of him jaws wide open ready to launch!
10. HP EXTREME (GIANT ELASTIC PYX CHOMP!): Spectacular Darkstalkers / The Mask climax — Karamelo catapults Pyx forward-right stretching Pyx's body and jaws into a MASSIVE foreshortened snapping chomp (1.6x larger head & teeth!) with thick inked smear trail!
11. HP FOLLOW-THROUGH: Pyx landing smoothly back in front of Karamelo in balanced street-dog stance.
12. LAUNCHER ANTICIPATION (DUO SPRING SQUASH): Both dogs deeply compressed low to the ground like coiled springs ready to rocket straight up!

Row 4 (Skyrocketing Duo Uppercut + Empty-Air SP Spit/Throw + Air MP):
13. LAUNCHER EXTREME (SKYROCKETING DUO HEADBUTT): Both dogs rocketing upward together in a fierce vertical rising leap/uppercut with crisp vertical inked motion-smears!
14. SP CHARGE (COILED THROW WIND-UP): Both dogs leaning far back with cheeks puffed / paws pulled back ready to hurl something forward-right.
15. SP RELEASE (EMPTY-AIR THROW/SPIT): Both dogs lunging forward-right hurling/spitting with crisp motion-smears and COMPLETELY EMPTY WHITE AIR in front of them (NO eagle, NO object, NO fireball, NO glow!).
16. AIR MP SMEAR (MID-AIR DOWNWARD PAW SLASH): Both dogs mid-air, Pyx slashing a fierce diagonal downward-right paw swipe with a bold curved 2D inked smear arc!
```

---

## Prompt 3 — Folha 3 (`ask3k`: COICES, VOADORAS & RASTEIRAS `LK ≠ MK ≠ HK` em 4 Quadros + Rasteira 3 Estados + Investida Dupla — com *Smear Frames*!)

*(OBRIGATÓRIO: Anexar a **Folha 1 (`pyx-karamelo-sheet-1`)** gerada acima! Proporção **1:1 quadrada**)*

```text
Create SHEET 3 (a matching 4x4 2D fighting game sprite sheet — 16 full-body CARTOON KICK, BACK-KICK & SWEEP poses) for the EXACT SAME street-dog duo ("Pyx & Karamelo": olive-green scrappy dog Pyx with yellow collar/silver tag + golden-caramel dog Karamelo with cream muzzle/chest) from the attached Sheet 1 reference (identical proportions, colors, bold dark comic outlines, and Fiona Staples / Capcom / Looney Tunes cel-shaded style).

STRICT KICK SEPARATION & 2D SMEAR FRAMES:
- STRICTLY SEPARATE LK vs MK vs HK silhouettes!
  * LK (Light Kick): KARAMELO quick low front-paw shin kick!
  * MK (Medium Kick): PYX spinning cartoon hind-leg buck kick at chest height with curved motion-smear!
  * HK (Heavy Kick — 4-Frame Showcase!): Spectacular KARAMELO giant rising hind-leg donkey kick with a dedicated upward SMEAR FRAME and an OVERSIZED foreshortened paw at impact while Pyx cheers/braces!
  * LOW SWEEP (3 States): Both dogs sliding low across the floor in a synchronized belly-slide sweep with wide horizontal smear!
- BOTH dogs appear in EVERY cell, facing RIGHT, generous empty white padding inside each invisible cell, exact same character scale as Sheet 1.
- Pure flat solid #FFFFFF white background. NO grid lines, NO borders, NO floor shadows, NO text, NO numbers, NO sparks, NO energy effects!

EXACT 4x4 GRID LAYOUT (left to right, top to bottom):
Row 1 (LIGHT KICK LK — Karamelo's Fast Low Kick + Crouching LK):
1. LK CHAMBER: Karamelo lifting one paw low ready to snap-kick, Pyx alert beside him.
2. LK SMEAR (FAST LOW KICK): Karamelo snapping a quick low kick forward-right at ankle height with a short crisp inked smear!
3. LK FOLLOW-THROUGH: Karamelo stepping briskly back onto four paws beside Pyx.
4. CROUCHING LK (LOW PAW TRIP): Both dogs crouched low, Karamelo flicking a quick low paw trip skimming just above the floor with a crisp smear.

Row 2 (MEDIUM KICK MK — Pyx's Spinning Buck Kick + Distinct Air MK):
5. MK CHAMBER: Pyx pivoting cleanly onto his front paws lifting his hind legs ready to buck-kick right, Karamelo watching back.
6. MK SMEAR (PYX CHEST-HEIGHT BUCK KICK): Pyx blasting a snappy horizontal double hind-leg buck kick forward-right with a bold curved 2D inked motion-smear!
7. MK FOLLOW-THROUGH: Pyx landing smoothly back on four paws beside Karamelo.
8. AIR MK SMEAR (MID-AIR KARAMELO CRESCENT KICK): Both dogs mid-air, Karamelo whipping a sweeping mid-air crescent kick forward-right with a crisp curved inked smear arc!

Row 3 (HEAVY KICK HK — 4-Frame Darkstalkers Giant Rising Kick Showcase!):
9. HK ANTICIPATION (DEEP COIL): Karamelo planting front paws firmly and coiling his hindquarters deep ready to kick skyward, Pyx braced beside him.
10. HK SMEAR (RISING LEG IN PURE 2D VULTO!): Dynamic intermediate SMEAR FRAME — Karamelo's kicking hind legs sweeping diagonally upward from the floor in a huge curved hand-inked motion-smear arc!
11. HK EXTREME (OVERSIZED SKY-HIGH HIND KICK!): Spectacular elastic climax — Karamelo launching a sky-high diagonal kick toward the upper-right with an OVERSIZED foreshortened golden paw (1.6x larger!) while Pyx snarls triumphantly beside him!
12. HK FOLLOW-THROUGH: Karamelo landing cleanly back onto four paws into duo stance.

Row 4 (Elastic Duo Low Sweep in 3 States + Duo Torpedo Charge):
13. SWEEP ANTICIPATION (LOW COIL): Both dogs flattened ultra-low like coiled rockets preparing to slide forward.
14. SWEEP EXTREME (DUO FLOOR SLIDE SWEEP): Explosive low extended floor-sweep — both dogs sliding far right along the ground line paws-first with oversized leading paws and wide horizontal inked 2D smears!
15. SWEEP FOLLOW-THROUGH: Springy pull-back snapping both dogs cleanly into a compact low crouch.
16. DUO ROCKET CHARGE: Explosive mid-air horizontal torpedo charge — both Pyx and Karamelo lunging forward-right side-by-side like twin rockets with ears pinned flat and fierce snarls!
```

---

## Prompt 4 — Folha 4 (`ask4`: Combos Aéreos, Uivo de Fusão `★ MEGA DOG!`, Dor, Juggle & Queda/Levantar Cartoon)

*(OBRIGATÓRIO: Anexar a **Folha 1 (`pyx-karamelo-sheet-1`)** gerada acima! Proporção **1:1 quadrada**)*

```text
Create SHEET 4 (a matching 4x4 2D fighting game sprite sheet — 16 full-body AERIAL COMBOS, heroic "MEGA DOG!!" Howl Super Pose, and hilarious Looney Tunes elastic hit/knockdown reactions) for the EXACT SAME street-dog duo ("Pyx & Karamelo": olive-green scrappy dog Pyx with yellow collar/silver tag + golden-caramel dog Karamelo with cream muzzle/chest) from the attached Sheet 1 reference (identical proportions, colors, bold dark comic outlines, and Fiona Staples / Capcom / Looney Tunes cel-shaded style).

PLASTICITY, SMEAR FRAMES & LOONEY TUNES EXAGGERATION ("The Animator's Survival Kit" x Darkstalkers x Looney Tunes):
- Sweeping hand-inked 2D smear arcs on aerial duo attacks, oversized foreshortened paws/jaws, and hilarious expressive squash-and-stretch cartoon reactions when hit or knocked down!
- BOTH dogs appear in EVERY cell, facing RIGHT (except grounded knockdown naturally along the bottom ground line), generous empty white padding inside each invisible cell, exact same character scale as Sheet 1.
- Pure flat solid #FFFFFF white background. NO grid lines, NO borders, NO floor shadows, NO text, NO numbers, NO sparks, NO energy beams or lightning!

EXACT 4x4 GRID LAYOUT (left to right, top to bottom):
Row 1 (Aerial Duo Strikes — Air LP -> Double Meteor Slam):
1. AIR PUNCH ANTICIPATION: Both dogs tightly tucked in mid-air coiling back ready to swipe.
2. AIR LP SMEAR (MID-AIR FAST BITE/SWIPE): Pyx darting forward-right in mid-air with a fast horizontal bite/paw swipe and crisp hand-inked 2D smear!
3. AIR SLAM ANTICIPATION (OVERHEAD ARCH): Both dogs arching dramatically backward in mid-air raising their front paws high ready to slam down!
4. AIR SLAM IMPACT (DOUBLE PAW METEOR SLAM): Explosive downward double-duo paw smash sweeping downward with a bold curved inked 2D smear arc, ears flying straight up!

Row 2 (Aerial Duo Kicks with Smears):
5. AIR KICK CHAMBER: Both dogs tightly coiled mid-air tucking legs ready to blast forward.
6. FLYING SIDE KICK (DUO EXTENDED VOADORA): Iconic Capcom extended horizontal flying kick stretched far right — Karamelo leading with an OVERSIZED foreshortened paw and sleek horizontal smear while Pyx flies right beside him!
7. ACROBATIC DIVE KICK: Sleek stretched diagonal downward-right diving pounce aimed toward the lower-right corner with oversized leading paws and bold motion lines!
8. AIR SPINNING HURRICANE KICK: Spectacular mid-air horizontal spinning cartoon tornado — Pyx and Karamelo spinning together horizontally in mid-air with legs extended and a clean circular hand-inked 2D motion-smear vortex!

Row 3 (Air SP, Heroic Super Pose "MEGA DOG!!" & Cartoon Hit Reactions):
9. AIR SP RELEASE: Both dogs mid-air lunging forward-right spitting/hurling with crisp motion-smears and COMPLETELY EMPTY WHITE AIR in front of them (NO eagle, NO fireball!).
10. SUPER POSE ("MEGA DOG!!" SYNCHRONIZED HOWL): Heroic triumphant grounded stance facing forward-right — Pyx and Karamelo sitting/standing side-by-side with chests puffed proud and snouts raised straight up to the sky howling in fierce heroic unison! (NO energy aura, NO lightning — pure clean white background!)
11. HIT HIGH (CARTOON SNAP BACK): Hilarious Looney Tunes / Darkstalkers head-snap recoil — both dogs jolted far backward in an exaggerated elastic C-curve with wide startled eyes, ears flying forward, tongues flapping!
12. HIT LOW (BOOMERANG GUT CRUNCH): Expressive cartoon body-blow reaction — both dogs folded sharply forward clutching their bellies with scrunched > < eyes!

Row 4 (Elastic Juggle, Flat Knockdown, Cartoon Bounce & Springy Getup):
13. AIR HIT LAUNCHED (CARTOON JUGGLE): Both dogs tumbled backward mid-air in an exaggerated arched juggle curve, all eight paws flung upward helplessly with dizzy expressions!
14. KNOCKDOWN FLAT: Both dogs lying completely flat and squashed on their backs cleanly along the bottom ground line, paws sticking slightly up and tongues poking out!
15. KNOCKDOWN BOUNCE: Both dogs bouncing slightly up off the ground in a lively cartoon rebound jolt, backs arched and paws popping off the floor!
16. GETUP RISE: Both dogs springing dynamically back up from the floor shaking off dust into fierce fighting stance, ears flapping briskly!
```
