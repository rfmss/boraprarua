# Kit Oficial `ask64` — LULY ATO 1 (Campanha na Rua: Boné Vermelho & Camisa Azul, 64 Poses)

> **Storytelling 128 Poses (`ask64 × 2`):**
> - **Ato 1 (Início do Round — este kit):** Luly na passeata/campanha de rua vestindo **boné vermelho**, **camisa jeans azul-marinho de botão** (mangas levemente dobradas), **calça preta** e **tênis esportivo preto com solado branco**, silhueta carismática chubby com barriguinha, barba grisalha e sorrisão confiante!
> - **Virada ao vivo no 1º Especial `★` → Ato 2 (`LULY-ATO2-64.md`):** Luly vira **Presidente de Terno Azul-Marinho, Gravata Azul & Chapéu Panamá de Palha**!
> **Estilo de Luta:** Ginga / Capoeira Popular Brasileira + Boxe Elástico Cartoon (*The Animator's Survival Kit × Darkstalkers × O Máskara × Street Fighter*).
> **Referência Visual Obrigatória na Folha 1:** anexar `assets/luly-closeup.webp` + a foto de referência da roupa de campanha (boné vermelho + camisa azul-marinho + calça preta).
> **Referência Visual Obrigatória nas Folhas 2, 3 e 4:** anexar a **Folha 1 (`luly-ato1-sheet-1`)** gerada abaixo!
> **Recorte oficial (`--protect-white` obrigatório por causa da barba branca, dentes e solado branco dos tênis):**
> `python3 tools/slice_clean_sheet.py <arquivo> assets/sprites/luly-sheet-<1|2|3|4>.webp --layout ask1|ask2p|ask3k|ask4 [--ref-h <REF_H>] --protect-white`

---

## Prompt 1 — Folha 1 (`ask1`: Base Ginga, Caminhada 4 Fases, Defesas, Dashes, Pulo 3 Estados & Vitória Hang Loose)

*(Anexe **`assets/luly-closeup.webp`** + foto do Luly de boné vermelho e camisa azul! Proporção **1:1 quadrada**)*

```text
Create SHEET 1 (a crisp 4x4 2D fighting game sprite sheet — 16 distinct full-body poses arranged cleanly in 4 rows by 4 columns) of the charismatic bearded Brazilian elder street-fighter ("Luly", Act 1 Street Rally Outfit) matching the attached reference images!

CHARACTER IDENTITY & EXACT ACT 1 OUTFIT (IDENTICAL ACROSS ALL 16 CELLS):
- Charismatic stocky/chubby older Brazilian man with a friendly stout belly, neatly trimmed silver-white beard and mustache, warm expressive eyes, and a bold mischievous street-fighter grin matching assets/luly-closeup.webp.
- HEAD: Bright crimson-RED baseball cap (#d41e2a) worn forward (no readable logo/text on cap).
- UPPER BODY: Deep navy-blue denim/cotton button-up long-sleeve shirt (#1f427a) with collar slightly open and cuffs lightly rolled at the forearms.
- LOWER BODY & FEET: Solid black casual trousers (#1a1c24) and sleek black athletic sneakers with crisp white rubber soles.

ART STYLE & ANIMATION PRINCIPLES ("The Animator's Survival Kit" x Fiona Staples / Capcom / Darkstalkers / Looney Tunes):
- Crisp comic-book ink & vibrant 2-tone cel-shading in the style of Fiona Staples mixed with classic Marvel vs. Capcom 2 / Street Fighter Alpha / Darkstalkers 2D arcade sprites.
- BOLD CLEAN DARK COMIC OUTER CONTOUR OUTLINES around the entire character silhouette (never thin sketchy lines), vivid cel colors, clean readable shapes.
- Strictly follow Richard Williams' "The Animator's Survival Kit": rhythmic Brazilian street ginga bounce, expressive cartoon squash-and-stretch on his stocky belly, clear C/S lines of action, and lively overlapping action on his red cap brim and shirt folds!
- EVERY SINGLE POSE faces RIGHT, full body cap-to-sneakers with generous empty white padding inside each invisible grid cell so neighboring poses NEVER touch or clip.
- Pure flat solid #FFFFFF white background. NO grid lines, NO borders, NO frames, NO floor shadows, NO ground ovals, NO text, NO numbers, NO flags, NO sparks, NO energy effects.

EXACT 4x4 GRID LAYOUT (left to right, top to bottom):
Row 1 (3-State Brazilian Street Ginga Idle Bounce + Low Crouch):
1. IDLE HIGH: Alert charismatic fighting stance facing right — fists raised in upbeat street-boxing guard, knees bouncing lightly, confident warm grin.
2. IDLE MID: Mid-breath ginga bounce breakdown — shoulders swaying slightly lower, weight shifting smoothly between both sneakers.
3. IDLE LOW: Coiled low street-fighter stance — knees bent deeper, fists tucked tightly near chin ready to spring.
4. CROUCH: Compact low street-fighter crouch facing right — knees deeply bent close to the ground, fists tucked low in front, mischievous focus.

Row 2 (Richard Williams 4-Phase Jaunty Street Walk Cycle — clear head rise & fall):
5. WALK CONTACT: Confident forward stride facing right — front sneaker striking heel-first, rear heel lifting cleanly off the ground, guard up.
6. WALK DOWN: Weight-absorption step — front knee bending lower (lowest head height of the walk), chest dipping forward with lively ginga rhythm.
7. WALK PASSING: Tall upbeat passing stride — supporting leg straight under hips while opposite knee swings briskly forward.
8. WALK UP: Pushing off sharply on rear toes (highest head height of the walk), chest puffed proudly forward-right.

Row 3 (Street Guards & Explosive Dashes):
9. STANDING GUARD: Tight high boxing shell guard — navy-sleeved forearms crossed firmly shielding his beard and face, leaning slightly back absorbing impact.
10. CROUCHING GUARD: Compact low defensive shell — crouched close to the ground with forearms tightly shielding face and belly.
11. FORWARD DASH: Explosive forward street-fighter sprint leaning sharply forward-right in a sleek S-curve, back foot kicking up behind, red cap firmly on!
12. BACKDASH: Agile cartoon hop-back evasion — springing explosively backward while keeping guard up and front knee raised defensively.

Row 4 (3-State Acrobatic Jump + Iconic Hang Loose Victory):
13. JUMP ANTICIPATION / LANDING SQUASH: Deeply coiled pre-jump squash crouch — knees bent deep, fists pulled down beside hips ready to rocket skyward!
14. SPIN JUMP BALL: Tightly tucked compact round mid-air somersault ball — knees pulled tightly to chest curled into ONE clean round spinning silhouette (designed to rotate 360 degrees!).
15. AIRBORNE JUMP APEX: Classic energetic mid-air jump apex facing right — knees tucked neatly off the ground, fists poised mid-air ready to strike.
16. VICTORY POSE ("HANG LOOSE!!"): Joyful grounded victory stance facing forward-right with a huge beaming smile, raising his right hand high making a bold "Hang Loose" shaka sign (thumb and pinky extended!), left hand resting proudly on his hip!
```

---

## Prompt 2 — Folha 2 (`ask2p`: SOCOS ELÁSTICOS `LP ≠ MP ≠ HP` + Agachados + Uppercut + `SP` Chapéu + Aéreo Médio — com *Smear Frames*!)

*(OBRIGATÓRIO: Anexar a **Folha 1 (`luly-ato1-sheet-1`)** gerada acima! Proporção **1:1 quadrada**)*

```text
Create SHEET 2 (a matching 4x4 2D fighting game sprite sheet — 16 full-body CARTOON STREET-BOXING PUNCH & SLAP poses) for the EXACT SAME charismatic bearded Brazilian elder fighter ("Luly", Act 1: crimson-red baseball cap, navy-blue button-up shirt, black trousers, black sneakers with white soles, stocky belly, silver-white beard) from the attached Sheet 1 reference (identical proportions, colors, bold dark comic outlines, and Fiona Staples / Capcom / Darkstalkers cel-shaded style).

PLASTICITY & HAND-INKED 2D SMEAR FRAMES ("The Animator's Survival Kit" x Darkstalkers x The Mask):
- STRICTLY SEPARATE LP vs MP vs HP silhouettes!
  * LP (Light Punch): Crisp lightning-fast street jab!
  * MP (Medium Punch): Wide sweeping cartoon backhand / open-palm slap with curved 2D inked motion-smear arc!
  * HP (Heavy Punch): MASSIVE Darkstalkers / The Mask elastic overhand haymaker stretching forward with an OVERSIZED foreshortened fist (1.6x larger!) and dramatic inked smear trail!
- Full body cap-to-sneakers in EVERY cell, facing RIGHT, generous empty white padding inside each invisible cell, exact same character scale as Sheet 1.
- Pure flat solid #FFFFFF white background. NO grid lines, NO borders, NO floor shadows, NO text, NO numbers, NO thrown hat, NO projectiles, NO sparks or energy beams!

EXACT 4x4 GRID LAYOUT (left to right, top to bottom):
Row 1 (LIGHT PUNCH LP — Fast Street Jab + Crouching LP):
1. LP ANTICIPATION: Coiled boxing stance pulling lead left shoulder slightly back, fist cocked near chin.
2. LP SMEAR (FAST LEAD JAB): Blistering straight horizontal lead jab darting forward-right with a tight crisp hand-inked motion-smear streak!
3. LP FOLLOW-THROUGH: Snappy recoil pulling punching arm briskly back into tight guard.
4. CROUCHING LP (FAST LOW JAB): Compact low crouch snapping a quick horizontal low jab straight right with a crisp short motion-smear.

Row 2 (MEDIUM PUNCH MP — Wide Cartoon Backhand Slap + Crouching HP):
5. MP ANTICIPATION: Torso twisting dynamically back, loading wide open hand high behind shoulder for a sweeping strike.
6. MP SMEAR (SWEEPING BACKHAND / HOOK): Explosive mid-range horizontal sweeping slap/hook slashing across forward-right with a bold curved 2D inked motion-smear arc!
7. MP FOLLOW-THROUGH: Athletic rotational deceleration finishing cleanly back into balance.
8. CROUCHING HP (HEAVY LOW UPPERCUT): Deeply crouched heavy lunging low strike driving an oversized fist diagonally upward-right with a crisp curved inked smear arc!

Row 3 (HEAVY PUNCH HP — Giant Elastic Haymaker + Launcher Anticipation):
9. HP ANTICIPATION (SLINGSHOT WIND-UP): Deeply coiled spring wind-up — body leaning far back onto rear leg, massive rear right fist pulled far behind back ready to launch!
10. HP EXTREME (GIANT ELASTIC HAYMAKER!): Spectacular Darkstalkers / The Mask impact extreme — lunging heavily forward-right with punching arm stretched dramatically long into an OVERSIZED foreshortened fist (1.6x larger!) and thick inked smear trail!
11. HP FOLLOW-THROUGH: Weighty forward recovery leaning smoothly back over front knee into stance.
12. LAUNCHER ANTICIPATION (UPPERCUT SQUASH): Deep compressed crouch — torso coiled low near knees, rear fist cocked down by hip ready to rocket skyward!

Row 4 (Skyrocketing Uppercut + Empty-Air SP Throw + Air MP):
13. LAUNCHER EXTREME (SKYROCKETING UPPERCUT): Explosive rising vertical uppercut leaping slightly upward with arm stretched straight up and an oversized fist + crisp vertical inked motion-smear!
14. SP CHARGE (FRISBEE THROW WIND-UP): Leaning dynamically back pulling right hand across chest ready to flick-throw forward-right!
15. SP RELEASE (EMPTY-AIR FLICK THROW): Dramatic forward flick-throw extending right arm forward-right with crisp arm motion-smears and COMPLETELY EMPTY WHITE AIR in front of his hand (NO hat in hand, NO projectile, NO glow — his red cap stays on his head!).
16. AIR MP SMEAR (MID-AIR DOWNWARD HOOK): Mid-air tucked jump pose driving a sweeping diagonal downward-right punch with a bold curved 2D inked smear arc!
```

---

## Prompt 3 — Folha 3 (`ask3k`: CHUTES DE CAPOEIRA & MALANDRAGEM `LK ≠ MK ≠ HK` em 4 Quadros + Rasteira 3 Estados + Chute Voador — com *Smear Frames*!)

*(OBRIGATÓRIO: Anexar a **Folha 1 (`luly-ato1-sheet-1`)** gerada acima! Proporção **1:1 quadrada**)*

```text
Create SHEET 3 (a matching 4x4 2D fighting game sprite sheet — 16 full-body BRAZILIAN CAPOEIRA & CARTOON KICK / SWEEP poses) for the EXACT SAME charismatic bearded Brazilian elder fighter ("Luly", Act 1: crimson-red baseball cap, navy-blue button-up shirt, black trousers, black sneakers with white soles, stocky belly, silver-white beard) from the attached Sheet 1 reference (identical proportions, colors, bold dark comic outlines, and Fiona Staples / Capcom / Darkstalkers cel-shaded style).

STRICT CAPOEIRA KICK SEPARATION & 2D SMEAR FRAMES:
- STRICTLY SEPARATE LK vs MK vs HK silhouettes!
  * LK (Light Kick): Fast low shin snap kick!
  * MK (Medium Kick): Sharp horizontal chest-height side kick / ginga push kick with curved motion-smear!
  * HK (Heavy Kick — 4-Frame Showcase!): Spectacular rising Capoeira crescent high-kick with a dedicated intermediate upward leg SMEAR FRAME and an OVERSIZED foreshortened sneaker (1.6x larger!) at impact!
  * LOW SWEEP (3 States): Deep extended Capoeira floor sweep (rasteira) with one hand planted on the floor and wide horizontal smear!
- Full body cap-to-sneakers in EVERY cell, facing RIGHT, generous empty white padding inside each invisible cell, exact same character scale as Sheet 1.
- Pure flat solid #FFFFFF white background. NO grid lines, NO borders, NO floor shadows, NO text, NO numbers, NO sparks, NO energy effects!

EXACT 4x4 GRID LAYOUT (left to right, top to bottom):
Row 1 (LIGHT KICK LK — Fast Low Shin Kick + Crouching LK):
1. LK CHAMBER (LOW KNEE LIFT): Compact check — front knee raised low, hands tight in boxing guard.
2. LK SMEAR (FAST LOW SHIN KICK): Snappy horizontal low kick striking shin height forward-right with a short crisp inked smear trailing the sneaker!
3. LK FOLLOW-THROUGH: Brisk step-down snapping leg cleanly back to stance.
4. CROUCHING LK (LOW FOOT POKE): Compact low crouch extending a quick low sneaker poke skimming just above the ground with a short crisp smear.

Row 2 (MEDIUM KICK MK — Sharp Side Kick + Distinct Air MK):
5. MK CHAMBER (HIGH CHAMBER): Pivoting cleanly on supporting foot, lifting kicking knee high near chest with guard locked.
6. MK SMEAR (CHEST-HEIGHT SIDE KICK): Explosive chest-height kick whipping horizontally forward-right with a bold curved 2D inked motion-smear sweeping behind the sneaker!
7. MK FOLLOW-THROUGH: Balanced recoil swinging the leg cleanly back down.
8. AIR MK SMEAR (MID-AIR HORIZONTAL CRESCENT KICK): Mid-air tucked jump pose whipping a sweeping crescent kick forward-right with a crisp curved inked smear arc!

Row 3 (HEAVY KICK HK — 4-Frame Darkstalkers Rising Capoeira High Kick Showcase!):
9. HK ANTICIPATION (DEEP PIVOT COIL): Deep athletic wind-up pivoting hips back, loading kicking leg low behind ready to whip skyward!
10. HK SMEAR (RISING LEG IN PURE 2D VULTO!): Dynamic intermediate SMEAR FRAME — kicking leg sweeping diagonally upward from the floor in a huge curved hand-inked motion-smear arc with bold comic outlines!
11. HK EXTREME (OVERSIZED SKY-HIGH CAPOEIRA KICK!): Spectacular elastic climax — leaning back on planted foot while blasting his kicking leg diagonally sky-high toward the upper-right with an OVERSIZED foreshortened sneaker (1.6x larger!) and joyful fierce grin!
12. HK FOLLOW-THROUGH: Athletic landing step recovering cleanly into tight stance.

Row 4 (Elastic Capoeira Low Sweep in 3 States + Flying Capoeira Knee):
13. SWEEP ANTICIPATION (CAPOEIRA LOW COIL): Ultra-low coiled crouch planting one hand firmly on the ground while loading the sweeping leg back.
14. SWEEP EXTREME (EXTENDED CAPOEIRA RASTEIRA): Explosive low extended floor-sweep sliding leg far right along the ground line with an oversized sneaker and wide horizontal inked 2D smear!
15. SWEEP FOLLOW-THROUGH: Springy pull-back snapping cleanly into a compact low crouch.
16. FLYING KNEE STRIKE: Explosive lunging forward-right flying knee strike — front knee driven high forward like a ram, both fists pulled tight, big fearless grin!
```

---

## Prompt 4 — Folha 4 (`ask4`: Combos Aéreos, Pose Épica do Especial `★`, Dor & Queda/Levantar Cartoon)

*(OBRIGATÓRIO: Anexar a **Folha 1 (`luly-ato1-sheet-1`)** gerada acima! Proporção **1:1 quadrada**)*

```text
Create SHEET 4 (a matching 4x4 2D fighting game sprite sheet — 16 full-body AERIAL COMBOS, heroic Super Pose, and hilarious elastic cartoon hit/knockdown reactions) for the EXACT SAME charismatic bearded Brazilian elder fighter ("Luly", Act 1: crimson-red baseball cap, navy-blue button-up shirt, black trousers, black sneakers with white soles, stocky belly, silver-white beard) from the attached Sheet 1 reference (identical proportions, colors, bold dark comic outlines, and Fiona Staples / Capcom / Darkstalkers cel-shaded style).

PLASTICITY, SMEAR FRAMES & CARTOON EXAGGERATION ("The Animator's Survival Kit" x Darkstalkers x Looney Tunes):
- Sweeping hand-inked 2D smear arcs on aerial strikes/kicks, oversized foreshortened sneakers/fists, and expressive elastic squash-and-stretch cartoon reactions when hit or knocked down!
- Full body cap-to-sneakers in EVERY cell, facing RIGHT (except grounded knockdown naturally along the bottom ground line), generous empty white padding inside each invisible cell, exact same character scale as Sheet 1.
- Pure flat solid #FFFFFF white background. NO grid lines, NO borders, NO floor shadows, NO text, NO numbers, NO flags, NO ballot box, NO sparks, NO energy beams!

EXACT 4x4 GRID LAYOUT (left to right, top to bottom):
Row 1 (Aerial Punches — Air LP -> Double Hammer Slam):
1. AIR PUNCH ANTICIPATION: Tightly tucked mid-air jump pose cocking lead fist back near chin.
2. AIR LP SMEAR (MID-AIR FAST JAB): Blistering mid-air horizontal jab stretched forward-right with a crisp hand-inked 2D smear streak!
3. AIR SLAM ANTICIPATION (DOUBLE-FIST OVERHEAD ARCH): Dramatic mid-air backward C-arch raising BOTH fists clasped high overhead ready to smash down!
4. AIR SLAM IMPACT (EXPLOSIVE DOUBLE-FIST HAMMER): Explosive downward double-fist hammer smash with a bold curved inked 2D smear arc sweeping downward!

Row 2 (Aerial Kicks with Smears):
5. AIR KICK CHAMBER: Tightly coiled mid-air tuck raising kicking knee high ready to snap.
6. FLYING SIDE KICK (MID-AIR EXTENDED VOADORA): Iconic Capcom extended horizontal flying side kick stretched far right with an OVERSIZED foreshortened sneaker and sleek horizontal smear trailing his heel!
7. ACROBATIC DIVE KICK: Sleek stretched diagonal downward-right diving kick aimed toward the lower-right corner with oversized leading sneaker and bold motion lines!
8. AIR SPINNING HURRICANE KICK: Spectacular mid-air horizontal spinning vortex kick — body rotating horizontally in mid-air with one leg extended and a clean circular hand-inked 2D motion-smear vortex around the kick!

Row 3 (Air SP, Heroic Super Pose & Elastic Cartoon Hit Reactions):
9. AIR SP RELEASE: Mid-air flick-throw extending right arm forward-right with crisp motion-smears and COMPLETELY EMPTY WHITE AIR in front of his hand (NO hat, NO fireball!).
10. SUPER POSE ("RUMO À VITÓRIA!!"): Heroic triumphant grounded stance facing forward-right — chest puffed proudly, beaming confident smile, raising his right hand high pointing triumphantly skyward (or making a bold "L" sign!) while his left hand clenches fiercely by his side! (Clean pure white background — NO flags, NO props!)
11. HIT HIGH (ELASTIC SNAP BACK): Hilarious Darkstalkers/Looney Tunes head-snap recoil snapped far backward in an exaggerated elastic C-curve, red cap lifting slightly off his head in shock, wide startled eyes!
12. HIT LOW (BOOMERANG GUT CRUNCH): Expressive cartoon body-blow reaction folded sharply forward clutching his belly with scrunched > < eyes!

Row 4 (Elastic Juggle, Flat Knockdown, Cartoon Bounce & Springy Getup):
13. AIR HIT LAUNCHED (ELASTIC JUGGLE): Tumbled backward mid-air in an exaggerated arched juggle curve, limbs and sneakers flung upward helplessly!
14. KNOCKDOWN FLAT: Lying completely flat and squashed on his back cleanly along the bottom ground line, belly and sneakers resting horizontally.
15. KNOCKDOWN BOUNCE: Bouncing slightly up off the ground in a lively cartoon rebound jolt, back arched upward and heels popping off the floor!
16. GETUP RISE: Springing dynamically back up from the floor off one hand adjusting his red cap with a fearless grin into fighting guard!
```
