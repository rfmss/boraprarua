# Kit Oficial `ask64` — MALLIPE ATO 2 (Anos 80 de Patins Neon, Pós-Reveal!)

> **Arco de Storytelling:** Ao disparar o **1º Especial `★ BEIJO NEON`**, acontece o flash neon rosa/ciano e o casal **Mallipe** troca instantaneamente no mesmo pixel do Ato 1 (Dança de Salão de Gala) para o **Ato 2 (`MALLIPE_80S`, `outfit: 'reveal'`)** — visual oficial **Anos 80 de Patins Quad** fiel ao vídeo de referência e a `assets/mallipe-closeup.webp`, mantendo a mesma coreografia de dança de salão alternada agora **deslizando sobre patins**!
> **Coreografia de Alternância (Zero Repetição nos Combos):**
> - **Socos (`LP → MP → HP`):** **Moreno (`LP`)** → **Loiro (`MP`)** → **Moreno impulsionado nos patins pelo Loiro (`HP`)**
> - **Chutes (`LK → MK → HK`):** **Loiro (`LK`)** → **Moreno (`MK`)** → **Loiro erguido/girado nos patins pelo Moreno (`HK`)**
> **Anexo Obrigatório na Folha 1 do Ato 2:** anexar a **Folha 1 do Mallipe Salão** *(trava 100% a mesma altura, proporção e traço para o Reveal casar pixel a pixel!)* **+ `assets/mallipe-closeup.webp`** *(trava a jaqueta vermelha + faixa branca + polo branca!)*.
> **Anexo Obrigatório nas Folhas 2, 3 e 4 do Ato 2:** anexar a **Folha 1 do Mallipe Anos 80** gerada abaixo!
> **Recorte oficial (`--protect-white` obrigatório + mesmo `--ref-h` do Ato 1!):**
> `python3 tools/slice_clean_sheet.py <arquivo> assets/sprites/mallipe-80s-sheet-<1|2|3|4>.webp --layout ask1|ask2p|ask3k|ask4 --ref-h <REF_H_ATO1> --protect-white`

---

## Prompt 1 — Folha 1 (`ask1`: Base de Patins, Patinação 4 Fases, Defesas, Dashes, Pulo 3 Estados & Vitória Romântica Anos 80)

*(Anexe a **Folha 1 do Mallipe Salão** + **`assets/mallipe-closeup.webp`**! Proporção **1:1 quadrada**)*

```text
Create SHEET 1 (a crisp 4x4 2D fighting game sprite sheet — 16 distinct full-body poses arranged cleanly in 4 rows by 4 columns) of the EXACT SAME ballroom dance fighting couple ("Mallipe") from the attached Sheet 1 reference (KEEPING IDENTICAL character height, proportions, faces, hairstyles, bold dark comic outer contour outlines, and Fiona Staples / Capcom cel-shaded art style so the mid-fight outfit swap matches 1-to-1) — EXCEPT NOW they are in their ACT 2 POST-REVEAL 1980s ROLLER-DISCO OUTFITS wearing classic quad roller skates!

COUPLE IDENTITY & ACT 2 1980s ROLLER-DISCO OUTFITS (BOTH PARTNERS TOGETHER IN EVERY SINGLE CELL!):
- PARTNER A ("Brunette" — red/white 80s tracksuit): Same handsome tanned young Brazilian man with wavy jet-black hair and radiant wide smile, NOW wearing a crisp WHITE retro athletic headband on his forehead, a retro RED 1980s tracksuit jacket (#d92234, NO cross or emblem!) worn slightly open/zipped partway over a white undershirt with white collar and white stripes along the sleeves, white wristbands, matching RED retro athletic short-shorts with white side trim, high white crew socks with red stripes, and classic BLACK 4-wheel quad roller skates with bright HOT-PINK NEON wheels (#ff4898)!
- PARTNER B ("Blonde" — white polo & blue shorts): Same handsome fair-skinned young man with stylish wavy light-brown/dirty-blonde 80s pompadour and confident charming smile, NOW wearing a crisp WHITE 1980s polo shirt (#f2f5fa) with navy-blue collar/sleeve trim, retro BLUE athletic short-shorts with white trim, high white crew socks with blue/red stripes, and classic BLACK 4-wheel quad roller skates with bright CYAN NEON wheels (#38e4ff)!
- CRITICAL DUO COMPOSITION: BOTH men appear TOGETHER as ONE tight, cohesive, intertwined roller-disco ballroom dance couple in EVERY cell — gliding gracefully on their quad roller skates connected by hand-holds, waist-holds, counterbalances, and synchronized roller-dance footwork! Keep the couple compactly grouped inside each invisible grid cell with generous empty white padding so neighboring poses NEVER touch.

ART STYLE & ANIMATION PRINCIPLES ("The Animator's Survival Kit" x Capcom / Fiona Staples / Darkstalkers):
- BOLD CLEAN DARK COMIC OUTER CONTOUR OUTLINES around the couple, vibrant flat 2-tone cel-shading, crisp readable silhouettes.
- Strictly follow Richard Williams' "The Animator's Survival Kit": smooth roller-skating weight transfer, dynamic C/S lines of action, and lively overlapping action on the open red tracksuit jacket flaps, wavy hair, and roller-skate momentum!
- EVERY SINGLE POSE faces RIGHT, full bodies head-to-roller-skates with generous empty white padding inside each invisible grid cell, identical proportions and outfits across all 16 cells.
- Pure flat solid #FFFFFF white background. NO grid lines, NO borders, NO frames, NO floor shadows, NO ground contact ovals, NO text, NO numbers, NO sparkles, NO hearts, NO disco balls, NO special effects.

EXACT 4x4 GRID LAYOUT (left to right, top to bottom):
Row 1 (3-State 80s Roller-Dance Idle Breathing + Low Skate Crouch):
1. IDLE HIGH: Poised charismatic 80s roller-disco fighting stance facing right — Brunette (red tracksuit + headband + pink-wheel skates) slightly forward in sleek dance-guard, Blonde (white polo + blue shorts + cyan-wheel skates) close beside/behind in connected roller-dance frame, hands linked, beaming smiles.
2. IDLE MID: Mid-breath rhythmic roller-skate sway breakdown, knees softening smoothly over their wheels, red jacket flaps swaying gently.
3. IDLE LOW: Coiled low roller-dance stance, knees bent deeper rolling softly in rhythm, connected arms poised low.
4. CROUCH: Compact low synchronized roller-skate crouch facing right, both partners tucked tightly together low on their quad skates.

Row 2 (Richard Williams 4-Phase Synchronized Roller-Skating Glide Cycle — clear head rise & fall):
5. WALK CONTACT: Synchronized forward roller-skating push-off facing right — front skates gliding smoothly forward, rear skates pushing off cleanly in connected dance frame.
6. WALK DOWN: Both knees bending smoothly into a deep athletic roller-skate carve (lowest head position), leaning sleekly forward.
7. WALK PASSING: Tall upright graceful roller-glide, supporting skates straight under hips, opposite skates lifting/crossing smoothly past each other.
8. WALK UP: Rising proudly on roller-skate toe-stops in buoyant disco glide (highest head position), chests lifted, leading knees driving forward.

Row 3 (Roller-Skate Guards & Sweeping 80s Dashes):
9. STANDING GUARD: Synchronized protective stance braced firmly on roller skates facing right, both partners close back-to-chest with forearms crossed shielding faces and chests.
10. CROUCHING GUARD: Compact low protective crouch together on skates, arms crossed tightly shielding heads and torsos.
11. FORWARD DASH: Explosive sweeping roller-disco speed glide lunging sharply forward-right in a dramatic S-curve, Brunette leaning low slicing forward while Blonde glides seamlessly hand-in-hand behind, red jacket flaps and hair streaming straight back!
12. BACKDASH: Graceful acrobatic backward roller-skate hop/glide leaping back together in synchronized counterbalance, front skates tucked stylishly.

Row 4 (3-State Acrobatic Skate Jump + Iconic Romantic 80s Victory):
13. JUMP ANTICIPATION / LANDING SQUASH: Deep coiled synchronized pre-jump crouch on quad skates, knees deeply bent and hands gripped tightly ready to launch off their wheels.
14. SPIN JUMP BALL: Tightly tucked compact round acrobatic mid-air somersault ball — both partners curled tightly together with quad skates tucked in into ONE clean round spinning silhouette (designed to rotate 360 degrees!).
15. AIRBORNE JUMP APEX: Graceful mid-air roller-disco leap together with skates neatly tucked cleanly off the ground, poised in synchronized mid-air dance frame.
16. VICTORY POSE (80s ROLLER-DISCO FINALE): Iconic romantic triumphant finale balanced gracefully on their quad roller skates — both partners leaning gently together with FOREHEADS TOUCHING, holding hands warmly in a joyful radiant 80s roller-disco embrace!
```

---

## Prompt 2 — Folha 2 (`ask2p`: SOCOS Coreografados Alternados nos Patins `LP(Moreno) → MP(Loiro) → HP(Moreno+Whip)` + Agachados + Launcher Lift + `SP` + Aéreo Médio — com *Smear Frames*!)

*(OBRIGATÓRIO: Anexar a **Folha 1 do Mallipe Anos 80** gerada acima! Proporção **1:1 quadrada**)*

```text
Create SHEET 2 (a matching 4x4 2D fighting game sprite sheet — 16 full-body CHOREOGRAPHED 1980s ROLLER-DISCO PUNCH & HAND ATTACK poses) for the EXACT SAME roller-skating dance couple ("Mallipe 80s": Brunette in white headband + red tracksuit jacket with white sleeve stripes + red shorts + pink-wheel black quad skates, Blonde in white polo + blue shorts + cyan-wheel black quad skates) from the attached Sheet 1 reference (identical faces, hairstyles, proportions, outfits, colors, bold dark comic outlines, and Fiona Staples / Capcom cel-shaded style).

CHOREOGRAPHED ALTERNATING COMBO RULE (CRITICAL — ZERO REPETITION!):
- They fight as ONE seamless 80s roller-dance pair alternating strikes effortlessly on skates:
  * LIGHT PUNCH (LP): BRUNETTE (red tracksuit) leads and strikes fast while Blonde (white polo) holds the skate pivot behind!
  * MEDIUM PUNCH (MP): BLONDE (white polo) spins smoothly to the front on his skates and delivers a sweeping mid-range strike while Brunette anchors/counterbalances!
  * HEAVY PUNCH (HP): BLONDE (white polo) whips/slingshots BRUNETTE (red tracksuit) forward on his roller skates into a massive elastic lunging disco strike!
- Use crisp HAND-DRAWN 2D SMEAR FRAMES (curved inked motion-vulto arcs of striking arms/hands) and oversized foreshortened impact hands on heavy strikes (Darkstalkers / Skullgirls / The Mask plasticity)!
- BOTH partners appear TOGETHER on their quad roller skates in EVERY cell, facing RIGHT, full bodies inside generous invisible cell padding, exact same character scale as Sheet 1.
- Pure flat solid #FFFFFF white background. NO grid lines, NO borders, NO floor shadows, NO text, NO numbers, NO floating disco balls, NO sparkles, NO hearts, NO energy effects.

EXACT 4x4 GRID LAYOUT (left to right, top to bottom):
Row 1 (LIGHT PUNCH LP — Brunette Leads Fast Jab + Crouching LP):
1. LP ANTICIPATION: Tight roller-skate coil — Brunette (red tracksuit) pulls his front shoulder back ready to snap, Blonde (white polo) steadying him hand-in-hand on skates.
2. LP SMEAR (BRUNETTE FAST JAB): Brunette (red tracksuit) snaps a blistering quick short front-hand jab straight right with a tight crisp hand-inked motion-smear echo, while Blonde (white polo) pivots gracefully behind on his quad skates!
3. LP FOLLOW-THROUGH: Brunette recoils briskly back into connected roller-dance stance as Blonde glides smoothly into position.
4. CROUCHING LP (BRUNETTE LOW JAB): Compact low skate crouch — Brunette (red tracksuit) darts a fast low horizontal jab right with a crisp short motion-smear while Blonde braces low beside him.

Row 2 (MEDIUM PUNCH MP — Blonde Spins Forward Sweeping Strike + Crouching HP):
5. MP ANTICIPATION: Dynamic roller-skate partner-switch wind-up — Brunette spins Blonde (white polo) forward on his wheels as Blonde coils his torso like a whip!
6. MP SMEAR (BLONDE SWEEPING BACKHAND/PALM): Blonde (white polo) glides smoothly in front slashing a wide horizontal mid-range sweeping strike forward-right with a bold curved 2D inked motion-smear arc, while Brunette anchors behind on skates in stylish counterbalance!
7. MP FOLLOW-THROUGH: Graceful spinning skate deceleration as Blonde finishes the sweep and both settle back into connected frame.
8. CROUCHING HP (BLONDE HEAVY LOW STRIKE): Deep dramatic low roller-disco dip — Blonde (white polo) lunges low driving a heavy sweeping upper-palm/hook forward-right with a wide curved smear arc while Brunette holds his waist in low counterbalance!

Row 3 (HEAVY PUNCH HP — Roller-Whipped Elastic Lunge + Launcher Lift Anticipation):
9. HP ANTICIPATION (PARTNER SKATE WHIP COIL): Deeply compressed slingshot wind-up — Blonde (white polo) leans back braced on his skate toe-stops gripping Brunette's hand, coiling Brunette (red tracksuit) tight like a loaded spring!
10. HP EXTREME (GIANT ELASTIC ROLLER WHIP-PUNCH): Spectacular Darkstalkers / Skullgirls roller-disco climax — Blonde whips Brunette horizontally forward gliding hard on skates in a gigantic elastic lunge, Brunette's punching arm stretched dramatically right with an OVERSIZED foreshortened fist/palm 1.6x larger at impact and a sweeping inked smear trail!
11. HP FOLLOW-THROUGH: Elastic recovery lean as Blonde catches Brunette back into a stylish balanced roller stance, red jacket flaps settling forward.
12. LAUNCHER ANTICIPATION (ROLLER-DANCE LIFT SQUASH): Deep synchronized crouch on skates — Blonde bends low bracing hands at Brunette's waist, Brunette coiled tightly ready to be hoisted straight into the sky!

Row 4 (Roller-Dance Lift Launcher Extreme + Disco-Ball SP Throw + Air Medium Punch):
13. LAUNCHER EXTREME (ACROBATIC ROLLER LIFT UPPERCUT): Spectacular vertical roller-disco lift — Blonde (white polo) hoists Brunette (red tracksuit, pink-wheel skates dangling off the ground!) soaring high overhead as Brunette drives a skyrocketing uppercut straight up with a crisp vertical inked motion-smear!
14. SP CHARGE (DISCO FLOURISH WIND-UP): Charismatic synchronized 80s disco wind-up on skates — both partners coiled together pointing/cradling hands back ready to flourish-throw forward.
15. SP RELEASE (DISCO FLOURISH THROW): Dramatic forward 80s disco flourish-throw with crisp curved arm motion-smears, COMPLETELY EMPTY WHITE AIR in front of their hands (NO disco ball, NO sparkles, NO beams!).
16. AIR MP SMEAR (BLONDE MID-AIR SWEEPING STRIKE): Mid-air synchronized roller-leap with skates tucked cleanly — Blonde (white polo) leads a diagonal downward-forward sweeping strike with a bold curved 2D smear arc while Brunette counterbalances mid-air behind!
```

---

## Prompt 3 — Folha 3 (`ask3k`: CHUTES Coreografados Alternados nos Patins `LK(Loiro) → MK(Moreno) → HK(Loiro em Lift 4-Frames com Patim Ciano Gigante!)` + Rasteira Deslizando 3 Estados + Aéreo Médio — com *Smear Frames*!)

*(OBRIGATÓRIO: Anexar a **Folha 1 do Mallipe Anos 80** gerada acima! Proporção **1:1 quadrada**)*

```text
Create SHEET 3 (a matching 4x4 2D fighting game sprite sheet — 16 full-body CHOREOGRAPHED 1980s ROLLER-DISCO KICK & SWEEP poses) for the EXACT SAME roller-skating dance couple ("Mallipe 80s": Brunette in white headband + red tracksuit jacket + red shorts + pink-wheel black quad skates, Blonde in white polo + blue shorts + cyan-wheel black quad skates) from the attached Sheet 1 reference (identical faces, hairstyles, proportions, outfits, colors, bold dark comic outlines, and Fiona Staples / Capcom cel-shaded style).

CHOREOGRAPHED ALTERNATING KICK RULE (CRITICAL — OPPOSITE STARTER FROM PUNCHES!):
- Because Brunette started Light Punch (LP), BLONDE starts Light Kick (LK) so punch-to-kick combos alternate seamlessly without repeating!
  * LIGHT KICK (LK): BLONDE (white polo + cyan-wheel skates) delivers a crisp low roller-skate flick-kick while Brunette (red tracksuit) holds the axis!
  * MEDIUM KICK (MK): BRUNETTE (red tracksuit + pink-wheel skates) glides through with a sharp chest-height whip-kick showing off his neon pink wheels while Blonde counterbalances!
  * HEAVY KICK (HK — 4-Frame Showcase!): BRUNETTE spins and hoists BLONDE into a breathtaking sky-high elastic crescent roller-skate kick with a rising leg smear frame and OVERSIZED foreshortened black quad skate with bright cyan neon wheels!
  * LOW SWEEP (3 States): BLONDE anchors hand-in-hand while BRUNETTE slides along the floor in a dramatic sweeping roller-skate leg-sweep!
- Use gorgeous HAND-DRAWN 2D SMEAR ARCS (solid inked motion-vulto of sweeping quad roller skates and legs) and Darkstalkers / Skullgirls elasticity!
- BOTH partners appear TOGETHER on their quad roller skates in EVERY cell, facing RIGHT, full bodies inside generous invisible cell padding, exact same character scale as Sheet 1.
- Pure flat solid #FFFFFF white background. NO grid lines, NO borders, NO floor shadows, NO text, NO numbers, NO sparks, NO hearts, NO energy effects.

EXACT 4x4 GRID LAYOUT (left to right, top to bottom):
Row 1 (LIGHT KICK LK — Blonde Leads Low Skate Flick + Crouching LK):
1. LK CHAMBER (BLONDE LOW COIL): Graceful roller-dance poise — Blonde (white polo) lifts his skate knee compactly low while Brunette (red tracksuit) holds his hand steadily behind.
2. LK SMEAR (BLONDE FAST LOW SKATE KICK): Blonde (white polo) snaps a quick crisp low roller-skate flick-kick forward-right at shin height with a short curved inked smear trailing his cyan-wheel quad skate, Brunette anchoring smoothly!
3. LK FOLLOW-THROUGH: Brisk elegant step-down onto wheels returning smoothly into rhythmic dance posture.
4. CROUCHING LK (BLONDE LOW SKATE POKE): Compact low skate crouch — Blonde flicks a fast low quad-skate poke skimming just above the floor with a crisp short smear while Brunette crouches in support.

Row 2 (MEDIUM KICK MK — Brunette Roller Whip Kick + Distinct Air Medium Kick):
5. MK CHAMBER (BRUNETTE HIGH CHAMBER): Smooth partner switch — Brunette (red tracksuit) pivots forward on one skate raising his kicking knee high in classic chamber while Blonde leans back holding his wrist.
6. MK SMEAR (BRUNETTE CHEST-HEIGHT WHIP KICK): Brunette (red tracksuit) whips a crisp horizontal snap-kick forward-right at chest height flashing his pink-wheel quad skate with a bold curved 2D inked motion-smear, Blonde counterbalancing cleanly behind!
7. MK FOLLOW-THROUGH: Agile rhythmic recovery swinging Brunette's skate down back into connected roller frame.
8. AIR MK SMEAR (BRUNETTE MID-AIR CRESCENT SKATE KICK): Mid-air synchronized roller-leap — Brunette leads a sweeping downward-crescent kick with a crisp curved quad-skate smear arc while Blonde counterbalances mid-air!

Row 3 (HEAVY KICK HK — 4-Frame Darkstalkers Roller-Lift Kick Showcase: Coil -> Rising Smear -> Sky-High Giant Skate Extreme -> Recovery!):
9. HK ANTICIPATION (DEEP ROLLER COIL): Deep athletic roller-dance wind-up — Brunette (red tracksuit) braces low gripping Blonde's waist/hand as Blonde (white polo) coils tightly back loading massive leg momentum!
10. HK SMEAR (BLONDE'S SKATE LEG SWEEPING UP IN VULTO!): Pure Darkstalkers / Skullgirls intermediate 2D SMEAR FRAME — Brunette swings Blonde upward and Blonde's kicking leg & cyan-wheel quad skate sweep upward from the floor in a gigantic curved hand-inked crescent motion-smear blur with crisp comic outlines!
11. HK EXTREME (GIANT SKY-HIGH ROLLER CRESCENT KICK): Spectacular elastic roller-disco finale kick — Brunette supports Blonde in a dramatic arched lean as Blonde stretches his leg diagonally sky-high to the upper-right with an OVERSIZED foreshortened black quad roller skate & glowing cyan wheels (1.6x larger!) and flowing jacket flaps!
12. HK FOLLOW-THROUGH: Graceful elastic landing recovery lowering Blonde smoothly back onto his wheels into connected poise.

Row 4 (Elastic Roller-Skate Low Sweep in 3 States + Acrobatic Roller Flying Knee):
13. SWEEP ANTICIPATION (LOW ROLLER DIP COIL): Ultra-low coiled roller-dip — Blonde (white polo) grips Brunette's hand tightly as Brunette (red tracksuit) drops low coiling his skate leg to sweep!
14. SWEEP EXTREME (BRUNETTE SLIDING ROLLER FLOOR SWEEP): Explosive low extended floor-sweep — Blonde leans back braced on skates holding Brunette's outstretched hand in dramatic counterbalance while Brunette stretches his sweeping leg far right along the floor with an oversized pink-wheel quad skate and wide horizontal inked smear!
15. SWEEP FOLLOW-THROUGH: Springy coordinated pull-up snapping Brunette cleanly back into a tight roller crouch beside Blonde.
16. ACROBATIC ROLLER FLYING KNEE: Dynamic synchronized lunging forward knee strike soaring off their wheels — Brunette and Blonde surge forward-right together in sleek 80s momentum with red jacket flaps streaming sharply behind!
```

---

## Prompt 4 — Folha 4 (`ask4`: Combos Aéreos de Patins, Pose do Especial `★ BEIJO NEON`, Dor & Queda/Levantar em 3 Estados)

*(OBRIGATÓRIO: Anexar a **Folha 1 do Mallipe Anos 80** gerada acima! Proporção **1:1 quadrada**)*

```text
Create SHEET 4 (a matching 4x4 2D fighting game sprite sheet — 16 full-body CHOREOGRAPHED 1980s ROLLER-DISCO AERIAL ATTACKS, iconic Super Pose, and elastic comic hit/knockdown reactions) for the EXACT SAME roller-skating dance couple ("Mallipe 80s": Brunette in white headband + red tracksuit jacket + red shorts + pink-wheel black quad skates, Blonde in white polo + blue shorts + cyan-wheel black quad skates) from the attached Sheet 1 reference (identical faces, hairstyles, proportions, outfits, colors, bold dark comic outlines, and Fiona Staples / Capcom cel-shaded style).

PLASTICITY, SMEAR FRAMES & ELASTIC CARTOON EXAGGERATION ("The Animator's Survival Kit" x Darkstalkers x Skullgirls x The Mask):
- Sweeping hand-inked 2D smear arcs on aerial roller-disco strikes/kicks, oversized foreshortened impact quad skates/fists, and hilarious/expressive cartoon squash-and-stretch elasticity when the couple tumbles on roller skates!
- BOTH partners appear TOGETHER on their quad roller skates in EVERY cell, facing RIGHT (except grounded knockdown/getup naturally oriented along the bottom), full bodies inside generous invisible cell padding, exact same character scale as Sheet 1.
- Pure flat solid #FFFFFF white background. NO grid lines, NO borders, NO floor shadows, NO text, NO numbers, NO floating disco balls, NO hearts, NO sparkles, NO beams.

EXACT 4x4 GRID LAYOUT (left to right, top to bottom):
Row 1 (Aerial Choreographed Punches — Brunette Air LP -> Double Disco Slam):
1. AIR PUNCH ANTICIPATION: Coiled mid-air synchronized roller-leap with skates tucked tightly, Brunette (red tracksuit) cocking his arm back while Blonde balances beside him.
2. AIR LP SMEAR (BRUNETTE MID-AIR JAB): Blistering mid-air horizontal strike by Brunette stretched far right with a crisp hand-inked 2D smear-streak, Blonde tucked cleanly in synchronized mid-air frame.
3. AIR DOUBLE-SLAM ANTICIPATION: Dramatic mid-air backward C-arch — both Brunette and Blonde raising their linked clasped fists high overhead in unison ready to smash down!
4. AIR DOUBLE-SLAM IMPACT: Explosive synchronized downward double-fist hammer slam by BOTH partners together with a bold curved inked 2D smear-arc sweeping downward, red jacket flaps and hair flying straight up behind!

Row 2 (Aerial Acrobatic Roller-Skate Kicks with Smears):
5. AIR KICK CHAMBER: Tightly coiled mid-air spring pose tucking quad skates high in dance synchronization, Blonde preparing to strike.
6. FLYING SIDE KICK (BLONDE MID-AIR ROLLER FLYING KICK): Iconic Capcom extended horizontal flying kick — Blonde (white polo) stretched far right with oversized foreshortened cyan-wheel quad skate and sleek horizontal smear trailing his heel while Brunette glides in mid-air counterbalance!
7. ACROBATIC ROLLER DIVE KICK: Sleek stretched diagonal downward-right diving roller kick aimed toward the lower-right corner with oversized leading quad skate and both partners aligned in a dynamic diagonal dive!
8. AIR SPINNING HURRICANE SKATE KICK: Spectacular mid-air horizontal spinning roller-vortex kick — both partners whirling horizontally hand-in-hand with skates extended and a clean hand-inked circular 2D motion-smear vortex!

Row 3 (Air SP, Iconic 80s Super Pose & Elastic Comic Hit Reactions):
9. AIR SP RELEASE: Mid-air theatrical double 80s disco flourish-throw forward with crisp curved arm smears and COMPLETELY EMPTY WHITE AIR in front of their hands (NO disco ball, NO sparkles!).
10. SUPER POSE ("BEIJO NEON!!" — CLÍMAX ANOS 80): Grounded breathtaking romantic 80s roller-disco climax pose balanced on quad skates — Blonde (white polo) sweeping Brunette (red tracksuit) into a deep dramatic tango dip, faces leaning close together ready for the iconic kiss, one free arm pointed heroically up in Saturday Night Fever disco style!
11. HIT HIGH (ELASTIC ROLLER SNAP BACK): Dramatic Darkstalkers-style recoil — both partners snapped far backward together off balance on their skates in an exaggerated elastic C-curve with wide comic shocked expressions!
12. HIT LOW (BOOMERANG GUT CRUNCH): Expressive cartoon body-blow reaction — both partners folded sharply forward together on skates like an elastic boomerang clutching their midsections!

Row 4 (Elastic Juggle, Flat Knockdown, Cartoon Bounce & Springy Skate Getup):
13. AIR HIT LAUNCHED (ELASTIC JUGGLE): Both partners tumbled backward mid-air together in an exaggerated arched juggle curve, quad roller skates spinning wildly in the air, comedic dizzy expressions!
14. KNOCKDOWN FLAT: Both partners lying completely flat and squashed on their backs side-by-side/overlapping cleanly along the bottom ground line, quad skates tipped sideways.
15. KNOCKDOWN BOUNCE: Both partners bouncing slightly up off the ground together in a lively cartoon rebound jolt, backs arched and quad roller skates popping upward!
16. GETUP RISE: Both partners helping each other spring dynamically off the ground hand-in-hand back onto their quad roller skates in poised 80s stance!
```
