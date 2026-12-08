# Kit Oficial `ask64` — JANERAL ATO 2 / REVEAL (Farda de General do Exército do Luly + Tanquinho nos Combos, 64 Poses)

> **Storytelling 128 Poses (`ask64 × 2`):**
> - **Ato 2 (Ativado ao vivo no 1º Especial `★ PESSOAL, EXPLODE!`!):** Janeral troca da Camisa do Brasil para a **Farda de General do Exército do Luly** (igual `assets/janeral-closeup.webp` e `assets/janeral-explode.webp`): **camisa militar verde-oliva de botões com mangas arregaçadas nos antebraços, estrelinhas douradas nas dragonas dos ombros e na gola, camiseta branca por baixo (que levanta nos combos/saltos revelando o tanquinho definido!), calça cargo militar verde-oliva escura e coturno preto polido**!
> **Referência Visual Obrigatória na Folha 1 do Ato 2:** anexar a **Folha 1 do Ato 1 (`janeral-sheet-1`)** (para travar a mesma altura e rosto!) + `assets/janeral-closeup.webp`!
> **Referência Visual Obrigatória nas Folhas 2, 3 e 4 do Ato 2:** anexar a **Folha 1 do Ato 2 (`janeral-farda-sheet-1`)** gerada abaixo!
> **Recorte oficial (`--ref-h` travado EXATAMENTE no mesmo valor do Ato 1 + `--protect-white`):**
> `python3 tools/slice_clean_sheet.py <arquivo> assets/sprites/janeral-farda-sheet-<1|2|3|4>.webp --layout ask1|ask2p|ask3k|ask4 --ref-h <REF_H_ATO1> --protect-white`

---

## Prompt 1 — Folha 1 do Ato 2 (`ask1`: Base, Caminhada 4 Fases, Defesas, Dashes, Pulo 3 Estados & Vitória Continência)

*(Anexe a **Folha 1 do Ato 1** + **`assets/janeral-closeup.webp`**! Proporção **1:1 quadrada**)*

```text
Create SHEET 1 of ACT 2 (a crisp 4x4 2D fighting game sprite sheet — 16 distinct full-body poses arranged cleanly in 4 rows by 4 columns) for the EXACT SAME lean muscular Brazilian fighter ("Janeral") from the attached Act 1 Sheet 1 (IDENTICAL height, shredded athletic build with NO belly, curly dark hair, stubble beard, bold dark comic outlines, and Fiona Staples / Capcom / Darkstalkers cel-shaded style), NOW WEARING HIS ICONIC OLIVE-GREEN GENERAL UNIFORM from assets/janeral-closeup.webp!

EXACT ACT 2 UNIFORM (IDENTICAL ACROSS ALL 16 CELLS):
- UPPER BODY: Tailored olive-green military general button-up shirt (#566838) with two chest pockets, GOLD STARS on the shoulder epaulets and collar tips, sleeves rolled up to his muscular forearms, worn open slightly at the neck over a crisp white undershirt (and lifting slightly on dynamic leaps/dashes to flash his defined six-pack abs!).
- LOWER BODY & FEET: Dark olive-charcoal military cargo trousers (#2d3528) with black tactical belt and polished black combat boots.

ART STYLE & ANIMATION PRINCIPLES ("The Animator's Survival Kit" x Fiona Staples / Capcom / Darkstalkers):
- Crisp comic-book ink & vibrant 2-tone cel-shading, BOLD CLEAN DARK COMIC OUTER CONTOUR OUTLINES around the entire silhouette.
- EVERY SINGLE POSE faces RIGHT, full body head-to-boots with generous empty white padding inside each invisible grid cell so neighboring poses NEVER touch or clip.
- Pure flat solid #FFFFFF white background. NO grid lines, NO borders, NO frames, NO floor shadows, NO ground ovals, NO text, NO numbers, NO sparks, NO energy effects.

EXACT 4x4 GRID LAYOUT (left to right, top to bottom):
Row 1 (3-State Military Brawler Idle Bounce + Low Crouch):
1. IDLE HIGH: Alert upright athletic fighting stance facing right in olive general uniform — fists raised in tight fiery guard, lean muscular build, fierce glare.
2. IDLE MID: Mid-breath bounce breakdown — shoulders rolling lower, weight balanced athletically between both combat boots.
3. IDLE LOW: Coiled low fighting stance — knees bent deeper, fists tucked tightly near chin ready to strike.
4. CROUCH: Compact low tactical crouch facing right — knees deeply bent close to the ground, fists tucked low in front.

Row 2 (Richard Williams 4-Phase Marching Athletic Walk Cycle):
5. WALK CONTACT: Confident forward stride facing right — front combat boot striking heel-first, rear heel lifting cleanly off the ground, guard up.
6. WALK DOWN: Weight-absorption step — front knee bending lower (lowest head height of the walk), chest leaning forward intensely.
7. WALK PASSING: Tall upright passing stride — supporting leg straight under hips while opposite knee swings briskly forward.
8. WALK UP: Pushing off sharply on rear toes (highest head height of the walk), chest lifted proudly forward-right.

Row 3 (Military Guards & Explosive Dashes):
9. STANDING GUARD: Tight high boxing shell guard — rolled-sleeve muscular forearms crossed firmly shielding his face, leaning slightly back absorbing impact.
10. CROUCHING GUARD: Compact low defensive shell — crouched close to the ground with forearms tightly shielding face and torso.
11. FORWARD DASH: Explosive forward sprint leaning sharply forward-right in a sleek S-curve, shirt hem lifting slightly flashing his toned six-pack abs!
12. BACKDASH: Agile tactical hop-back evasion — springing explosively backward while keeping guard up and front knee raised defensively.

Row 4 (3-State Acrobatic Jump + Iconic General Salute Victory):
13. JUMP ANTICIPATION / LANDING SQUASH: Deeply coiled pre-jump squash crouch — knees bent deep, fists pulled down beside hips ready to launch skyward!
14. SPIN JUMP BALL: Tightly tucked compact round mid-air somersault ball — knees pulled tightly to chest curled into ONE clean round spinning silhouette (designed to rotate 360 degrees!).
15. AIRBORNE JUMP APEX: Classic athletic mid-air jump apex facing right — knees tucked neatly off the ground, uniform shirt lifting slightly revealing his defined six-pack abs!
16. VICTORY POSE ("CONTINÊNCIA DO GENERAL!!"): Iconic triumphant military victory stance facing forward-right in his olive-green general uniform with a huge proud grin, snapping a crisp sharp military salute with his right hand to his forehead and left hand resting firmly on his hip!
```

---

## Prompt 2 — Folha 2 do Ato 2 (`ask2p`: SOCOS DE GENERAL `LP ≠ MP ≠ HP` + Tanquinho nos Combos + Uppercut + `SP` + Aéreo Médio)

*(OBRIGATÓRIO: Anexar a **Folha 1 do Ato 2 (`janeral-farda-sheet-1`)** gerada acima! Proporção **1:1 quadrada**)*

```text
Create SHEET 2 of ACT 2 (a matching 4x4 2D fighting game sprite sheet — 16 full-body ATHLETIC MILITARY-BRAWLER PUNCH & STRIKE poses) for the EXACT SAME lean muscular Brazilian fighter ("Janeral", Act 2: curly dark hair, stubble beard, olive-green military general shirt with gold stars on epaulets/collar and rolled sleeves, white undershirt, dark olive cargo trousers, black combat boots — NO belly, defined six-pack abs peeking out cleanly when his military shirt rides up during big punches and uppercuts!) from the attached Act 2 Sheet 1 reference (identical proportions, colors, bold dark comic outlines, and Fiona Staples / Capcom / Darkstalkers cel-shaded style).

PLASTICITY, SIX-PACK ABS PEEK & HAND-INKED 2D SMEAR FRAMES ("The Animator's Survival Kit" x Darkstalkers x The Mask):
- STRICTLY SEPARATE LP vs MP vs HP silhouettes!
  * LP (Light Punch): Crisp lightning-fast lead jab!
  * MP (Medium Punch): Rotating horizontal hook / elbow smash with curved 2D inked motion-smear arc!
  * HP (Heavy Punch): MASSIVE Darkstalkers / The Mask elastic overhand cross stretching forward with an OVERSIZED foreshortened fist (1.6x larger!) and dramatic inked smear trail, shirt riding up flashing his six-pack abs!
- Full body head-to-boots in EVERY cell, facing RIGHT, generous empty white padding inside each invisible cell, exact same character scale as Act 2 Sheet 1.
- Pure flat solid #FFFFFF white background. NO grid lines, NO borders, NO floor shadows, NO text, NO speech bubbles, NO megaphone, NO sparks!

EXACT 4x4 GRID LAYOUT (left to right, top to bottom):
Row 1 (LIGHT PUNCH LP — Fast Jab + Crouching LP):
1. LP ANTICIPATION: Coiled boxing stance pulling lead left shoulder slightly back, fist cocked near chin.
2. LP SMEAR (FAST LEAD JAB): Blistering straight horizontal lead jab darting forward-right with a tight crisp hand-inked motion-smear streak!
3. LP FOLLOW-THROUGH: Snappy recoil pulling punching arm briskly back into tight guard.
4. CROUCHING LP (FAST LOW JAB): Compact low crouch snapping a quick horizontal low jab straight right with a crisp short motion-smear.

Row 2 (MEDIUM PUNCH MP — Sweeping Hook + Crouching HP):
5. MP ANTICIPATION: Torso twisting dynamically back, loading rear shoulder high for a sweeping hook.
6. MP SMEAR (SWEEPING HOOK): Explosive mid-range horizontal hook slashing across forward-right with a bold curved 2D inked motion-smear arc, shirt hem lifting slightly showing toned abs!
7. MP FOLLOW-THROUGH: Athletic rotational deceleration finishing cleanly back into balance.
8. CROUCHING HP (HEAVY LOW UPPERCUT): Deeply crouched heavy lunging strike driving an oversized fist diagonally upward-right with a crisp curved inked smear arc!

Row 3 (HEAVY PUNCH HP — Giant Elastic Overhand Smash + Launcher Anticipation):
9. HP ANTICIPATION (SLINGSHOT WIND-UP): Deeply coiled spring wind-up — body leaning far back onto rear leg, massive rear right fist pulled far behind back, uniform shirt lifting up flashing his shredded six-pack abs!
10. HP EXTREME (GIANT ELASTIC OVERHAND CROSS!): Spectacular Darkstalkers / The Mask impact extreme — lunging heavily forward-right with punching arm stretched dramatically long into an OVERSIZED foreshortened fist (1.6x larger!) and thick inked smear trail, defined abs peeking under lifted shirt!
11. HP FOLLOW-THROUGH: Weighty forward recovery leaning smoothly back over front knee into stance.
12. LAUNCHER ANTICIPATION (UPPERCUT SQUASH): Deep compressed crouch — torso coiled low near knees, rear fist cocked down by hip ready to rocket skyward!

Row 4 (Skyrocketing Uppercut + Empty-Air SP Shout/Point + Air MP):
13. LAUNCHER EXTREME (SKYROCKETING UPPERCUT): Explosive rising vertical uppercut leaping upward with arm stretched straight up, oversized fist + vertical inked smear, uniform shirt riding up high showing his defined six-pack abs!
14. SP CHARGE (FIERY SHOUT WIND-UP): Leaning back taking a deep breath with right hand cocked back near shoulder ready to point-shout!
15. SP RELEASE (FIERY ACCUSING POINT & SHOUT): Iconic fierce forward lunge pointing his right index finger sharply forward-right while shouting angrily — COMPLETELY EMPTY WHITE AIR in front of his hand (NO speech bubble, NO text, NO megaphone, NO fireball!).
16. AIR MP SMEAR (MID-AIR DOWNWARD HOOK): Mid-air tucked jump pose driving a sweeping diagonal downward-right punch with a bold curved 2D inked smear arc, shirt lifting slightly showing six-pack abs!
```

---

## Prompt 3 — Folha 3 do Ato 2 (`ask3k`: CHUTES DE GENERAL `LK ≠ MK ≠ HK` em 4 Quadros + Tanquinho + Rasteira + Joelhada)

*(OBRIGATÓRIO: Anexar a **Folha 1 do Ato 2 (`janeral-farda-sheet-1`)** gerada acima! Proporção **1:1 quadrada**)*

```text
Create SHEET 3 of ACT 2 (a matching 4x4 2D fighting game sprite sheet — 16 full-body ATHLETIC MILITARY KICK & SWEEP poses) for the EXACT SAME lean muscular Brazilian fighter ("Janeral", Act 2: curly dark hair, stubble beard, olive-green military general shirt with gold stars on epaulets/collar and rolled sleeves, white undershirt, dark olive cargo trousers, black combat boots — NO belly, shredded six-pack abs peeking out cleanly whenever his shirt rides up during high kicks, sweeps, and leaps!) from the attached Act 2 Sheet 1 reference (identical proportions, colors, bold dark comic outlines, and Fiona Staples / Capcom / Darkstalkers cel-shaded style).

STRICT KICK SEPARATION, SIX-PACK ABS PEEK & 2D SMEAR FRAMES:
- STRICTLY SEPARATE LK vs MK vs HK silhouettes!
  * LK (Light Kick): Fast low boot shin kick!
  * MK (Medium Kick): Sharp horizontal chest-height side kick with curved motion-smear!
  * HK (Heavy Kick — 4-Frame Showcase!): Spectacular rising crescent high-kick with a dedicated upward leg SMEAR FRAME, uniform shirt riding up showing his defined six-pack abs, and an OVERSIZED foreshortened black combat boot (1.6x larger!) at impact!
  * LOW SWEEP (3 States): Deep extended tactical floor sweep with wide horizontal smear!
- Full body head-to-boots in EVERY cell, facing RIGHT, generous empty white padding inside each invisible cell, exact same character scale as Act 2 Sheet 1.
- Pure flat solid #FFFFFF white background. NO grid lines, NO borders, NO floor shadows, NO text, NO numbers, NO sparks!

EXACT 4x4 GRID LAYOUT (left to right, top to bottom):
Row 1 (LIGHT KICK LK — Fast Low Shin Kick + Crouching LK):
1. LK CHAMBER: Compact check — front knee raised low, hands tight in boxing guard.
2. LK SMEAR (FAST LOW SHIN KICK): Snappy horizontal low kick striking shin height forward-right with a short crisp inked smear trailing the combat boot!
3. LK FOLLOW-THROUGH: Brisk step-down snapping leg cleanly back to stance.
4. CROUCHING LK (LOW BOOT POKE): Compact low crouch extending a quick low boot poke skimming just above the ground with a short crisp smear.

Row 2 (MEDIUM KICK MK — Sharp Side Kick + Distinct Air MK):
5. MK CHAMBER: Pivoting cleanly on supporting foot, lifting kicking knee high near chest with guard locked.
6. MK SMEAR (CHEST-HEIGHT ROUNDHOUSE / SIDE KICK): Explosive chest-height kick whipping horizontally forward-right with a bold curved 2D inked motion-smear, shirt riding up slightly flashing toned abs!
7. MK FOLLOW-THROUGH: Balanced recoil swinging the leg cleanly back down.
8. AIR MK SMEAR (MID-AIR HORIZONTAL CRESCENT KICK): Mid-air tucked jump pose whipping a sweeping crescent kick forward-right with a crisp curved inked smear arc!

Row 3 (HEAVY KICK HK — 4-Frame Darkstalkers Rising High Kick Showcase!):
9. HK ANTICIPATION (DEEP PIVOT COIL): Deep athletic wind-up pivoting hips back, loading kicking leg low behind ready to whip skyward!
10. HK SMEAR (RISING LEG IN PURE 2D VULTO!): Dynamic intermediate SMEAR FRAME — kicking leg sweeping diagonally upward from the floor in a huge curved hand-inked motion-smear arc!
11. HK EXTREME (OVERSIZED SKY-HIGH BOOT KICK!): Spectacular elastic climax — leaning far back on planted foot while blasting his kicking leg diagonally sky-high toward the upper-right with an OVERSIZED foreshortened black combat boot (1.6x larger!), uniform shirt riding up clearly showing his shredded six-pack abs!
12. HK FOLLOW-THROUGH: Athletic landing step recovering cleanly into tight stance.

Row 4 (Elastic Low Sweep in 3 States + Flying Knee):
13. SWEEP ANTICIPATION: Ultra-low coiled crouch dropping one hand near the floor while loading the sweeping leg back.
14. SWEEP EXTREME (EXTENDED FLOOR SWEEP): Explosive low extended floor-sweep sliding leg far right along the ground line with an oversized combat boot and wide horizontal inked 2D smear!
15. SWEEP FOLLOW-THROUGH: Springy pull-back snapping cleanly into a compact low crouch.
16. FLYING KNEE STRIKE: Explosive lunging forward-right flying knee strike — front knee driven high forward like a ram, uniform shirt lifting up revealing his defined six-pack abs!
```

---

## Prompt 4 — Folha 4 do Ato 2 (`ask4`: Combos Aéreos de General + Tanquinho, Pose `★ PESSOAL, EXPLODE!`, Dor & Queda/Levantar)

*(OBRIGATÓRIO: Anexar a **Folha 1 do Ato 2 (`janeral-farda-sheet-1`)** gerada acima! Proporção **1:1 quadrada**)*

```text
Create SHEET 4 of ACT 2 (a matching 4x4 2D fighting game sprite sheet — 16 full-body AERIAL COMBOS, heroic "PESSOAL, EXPLODE!!" General Super Pose, and hilarious elastic cartoon hit/knockdown reactions) for the EXACT SAME lean muscular Brazilian fighter ("Janeral", Act 2: curly dark hair, stubble beard, olive-green military general shirt with gold stars on epaulets/collar and rolled sleeves, white undershirt, dark olive cargo trousers, black combat boots — NO belly, shredded six-pack abs peeking out cleanly when his shirt rides up in aerial slams, kicks, and hits!) from the attached Act 2 Sheet 1 reference (identical proportions, colors, bold dark comic outlines, and Fiona Staples / Capcom / Darkstalkers cel-shaded style).

PLASTICITY, SIX-PACK ABS PEEK & CARTOON EXAGGERATION ("The Animator's Survival Kit" x Darkstalkers x Looney Tunes):
- Sweeping hand-inked 2D smear arcs on aerial strikes/kicks, oversized foreshortened boots/fists, toned six-pack abs flashing naturally on big aerial stretches, and expressive cartoon hit/knockdown reactions!
- Full body head-to-boots in EVERY cell, facing RIGHT (except grounded knockdown naturally along the bottom ground line), generous empty white padding inside each invisible cell, exact same character scale as Act 2 Sheet 1.
- Pure flat solid #FFFFFF white background. NO grid lines, NO borders, NO floor shadows, NO text, NO numbers, NO likes/hearts, NO sparks, NO energy beams!

EXACT 4x4 GRID LAYOUT (left to right, top to bottom):
Row 1 (Aerial Punches — Air LP -> Double Hammer Slam):
1. AIR PUNCH ANTICIPATION: Tightly tucked mid-air jump pose cocking lead fist back near chin.
2. AIR LP SMEAR (MID-AIR FAST JAB): Blistering mid-air horizontal jab stretched forward-right with a crisp hand-inked 2D smear streak!
3. AIR SLAM ANTICIPATION (DOUBLE-FIST OVERHEAD ARCH): Dramatic mid-air backward C-arch raising BOTH fists clasped high overhead, military shirt lifting high showing his shredded six-pack abs!
4. AIR SLAM IMPACT (EXPLOSIVE DOUBLE-FIST HAMMER): Explosive downward double-fist hammer smash with a bold curved inked 2D smear arc sweeping downward!

Row 2 (Aerial Kicks with Smears):
5. AIR KICK CHAMBER: Tightly coiled mid-air tuck raising kicking knee high ready to snap.
6. FLYING SIDE KICK (MID-AIR EXTENDED VOADORA): Iconic Capcom extended horizontal flying side kick stretched far right with an OVERSIZED foreshortened black combat boot and sleek horizontal smear!
7. ACROBATIC DIVE KICK: Sleek stretched diagonal downward-right diving kick aimed toward the lower-right corner with oversized leading combat boot and bold motion lines!
8. AIR SPINNING HURRICANE KICK: Spectacular mid-air horizontal spinning vortex kick — body rotating horizontally in mid-air with one leg extended and a clean circular hand-inked 2D motion-smear vortex!

Row 3 (Air SP, Heroic General Super Pose & Cartoon Hit Reactions):
9. AIR SP RELEASE: Mid-air fierce accusing point forward-right shouting intensely with crisp motion-smears and COMPLETELY EMPTY WHITE AIR in front of his hand (NO speech bubble, NO megaphone!).
10. SUPER POSE ("PESSOAL, EXPLODE!!"): Heroic dramatic grounded stance facing forward-right in his olive-green general uniform — chest puffed proudly, shouting with fierce intensity while pointing his right arm dramatically forward-right and raising his left hand holding a smartphone high to the sky! (Pure solid white background — NO icons, NO glow!)
11. HIT HIGH (ELASTIC SNAP BACK): Dramatic Darkstalkers/Looney Tunes head-snap recoil snapped far backward in an exaggerated elastic C-curve, wide startled eyes, uniform shirt lifting slightly flashing his abs!
12. HIT LOW (BOOMERANG GUT CRUNCH): Expressive cartoon body-blow reaction folded sharply forward clutching his toned abs with scrunched > < eyes!

Row 4 (Elastic Juggle, Flat Knockdown, Cartoon Bounce & Springy Getup):
13. AIR HIT LAUNCHED (ELASTIC JUGGLE): Tumbled backward mid-air in an exaggerated arched juggle curve, limbs and combat boots flung upward helplessly!
14. KNOCKDOWN FLAT: Lying completely flat and squashed on his back cleanly along the bottom ground line, chest and boots resting horizontally.
15. KNOCKDOWN BOUNCE: Bouncing slightly up off the ground in a lively cartoon rebound jolt, back arched upward and heels popping off the floor!
16. GETUP RISE: Springing dynamically back up from the floor off one hand with a fierce determined glare into fighting guard!
```
