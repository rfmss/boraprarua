# Kit Oficial `ask64` — MALLIPE ATO 1 (Gala de Dança de Salão, Pré-Reveal!)

> **Arco de Storytelling:** Mallipe entra na arena como um **par de dança de salão de gala** (`MALLIPE` — Ato 1), lutando como **UM SÓ lutador coreografado** (os dois parceiros desenhados juntos em cada célula, alternando ataques sem repetir em passos de tango, valsa, salsa e levantadas acrobáticas). Ao disparar o **1º Especial `★ BEIJO NEON`**, acontece o **REVEAL** (`hero.outfit = 'reveal'`) e eles trocam instantaneamente para o **Ato 2 (`MALLIPE_80S`)** — visual oficial **Anos 80 de Patins Neon**!
> **Coreografia de Alternância (Zero Repetição nos Combos):**
> - **Socos (`LP → MP → HP`):** **Moreno (`LP`)** → **Loiro (`MP`)** → **Moreno impulsionado pelo Loiro (`HP`)**
> - **Chutes (`LK → MK → HK`):** **Loiro (`LK`)** → **Moreno (`MK`)** → **Loiro erguido/girado pelo Moreno (`HK`)**
> - **Agachados & Especiais:** `CROUCH LP` (Moreno) / `CROUCH HP` (Loiro); `CROUCH LK` (Loiro) / `SWEEP` (Moreno deslizando sustentado pelo Loiro); `LAUNCHER` (Loiro ergue Moreno num *lift* clássico de salão!); `AIR LP` (Moreno) / `AIR MP` (Loiro) / `AIR HP` (Dupla!); `AIR LK` (Loiro) / `AIR MK` (Moreno) / `AIR HK` (Giro aéreo da dupla!).
> **Anexo Obrigatório na Folha 1:** anexar `assets/mallipe-closeup.webp` para travar exatamente os rostos, cabelos, tons de pele e expressões dos dois!
> **Anexo Obrigatório nas Folhas 2, 3 e 4:** anexar a **Folha 1 do Mallipe Salão** gerada abaixo!
> **Recorte oficial (`--protect-white` obrigatório por causa das camisas/meias/detalhes brancos):**
> `python3 tools/slice_clean_sheet.py <arquivo> assets/sprites/mallipe-salao-sheet-<1|2|3|4>.webp --layout ask1|ask2p|ask3k|ask4 [--ref-h <REF_H>] --protect-white`

---

## Prompt 1 — Folha 1 (`ask1`: Base, Caminhada 4 Fases, Defesas, Dashes, Pulo 3 Estados & Vitória)

*(Anexe **`assets/mallipe-closeup.webp`** para travar os rostos, cabelos e expressões dos dois! Proporção **1:1 quadrada**)*

```text
Create SHEET 1 (a crisp 4x4 2D fighting game sprite sheet — 16 distinct full-body poses arranged cleanly in 4 rows by 4 columns) of a SINGLE UNIFIED BALLROOM DANCE FIGHTING COUPLE ("Mallipe") composed of the EXACT TWO young men from the attached reference portrait (keeping their identical faces, hairstyles, skin tones, and charming confident expressions), now dressed in their ACT 1 CLASSIC BALLROOM DANCE GALA OUTFITS!

COUPLE IDENTITY & ACT 1 BALLROOM GALA OUTFITS (BOTH PARTNERS TOGETHER IN EVERY SINGLE CELL!):
- PARTNER A (Left man in reference — "Brunette"): Handsome charismatic tanned young Brazilian man with wavy jet-black hair (NO headband in Act 1!), expressive eyebrows, radiant wide smile. Wearing a sleek fitted CRIMSON-RED ballroom waistcoat/vest (#c81d35) over a crisp white dress shirt with sleeves neatly rolled to forearms, tailored black ballroom trousers, and glossy black-and-white ballroom dance shoes.
- PARTNER B (Right man in reference — "Blonde"): Handsome charismatic fair-skinned young man with stylish wavy light-brown/dirty-blonde pompadour hair, confident charming smile. Wearing a crisp tailored WHITE ballroom dress shirt with a sleek NAVY-BLUE formal waistcoat/vest (#1c2f5c) and open collar, tailored navy-blue ballroom trousers, and glossy black-and-white ballroom dance shoes.
- CRITICAL DUO COMPOSITION: BOTH men appear TOGETHER as ONE tight, cohesive, intertwined ballroom dance unit in EVERY cell — connected by graceful tango/waltz hand-holds, waist-holds, counterbalances, and synchronized footwork! Keep the couple compactly grouped inside each invisible grid cell with generous empty white padding so neighboring poses NEVER touch.

ART STYLE & ANIMATION PRINCIPLES ("The Animator's Survival Kit" x Capcom / Fiona Staples / Darkstalkers):
- Crisp comic-book ink & vibrant 2-tone cel-shading in the style of Fiona Staples mixed with classic Capcom / Marvel vs. Capcom 2 / Darkstalkers 2D arcade fighting sprites.
- BOLD CLEAN DARK COMIC OUTER CONTOUR OUTLINES around the couple (never thin sketchy lines), vivid flat cel colors, crisp readable silhouettes.
- Strictly follow Richard Williams' "The Animator's Survival Kit": graceful weight transfer, fluid ballroom C/S lines of action, natural torso twist, and lively overlapping action on vest tails, shirt hems, and wavy hair!
- EVERY SINGLE POSE faces RIGHT, full bodies head-to-shoes with generous empty white padding inside each invisible grid cell, identical proportions and outfits across all 16 cells.
- Pure flat solid #FFFFFF white background. NO grid lines, NO borders, NO frames, NO floor shadows, NO ground contact ovals, NO text, NO numbers, NO sparkles, NO hearts, NO special effects.

EXACT 4x4 GRID LAYOUT (left to right, top to bottom):
Row 1 (3-State Graceful Ballroom Idle Breathing + Tango Crouch):
1. IDLE HIGH: Poised charismatic ballroom fighting stance facing right — Brunette (red vest) slightly forward in sleek dance-guard, Blonde (navy vest) close beside/behind in classic connected tango frame, hands linked, chests lifted, radiant confident smiles.
2. IDLE MID: Mid-breath rhythmic ballroom sway breakdown, knees softening gracefully, vest tails swaying gently.
3. IDLE LOW: Coiled low tango-ready stance, knees bent deeper in athletic rhythm, connected arms poised low.
4. CROUCH: Compact low synchronized tango crouch facing right, both partners crouched tightly together close to the ground in sleek dance balance.

Row 2 (Richard Williams 4-Phase Ballroom Glide Walk Cycle — clear head rise & fall):
5. WALK CONTACT: Synchronized forward ballroom stride facing right — front dance shoes striking heel-first in unison, rear feet pushing off gracefully, connected elegant frame.
6. WALK DOWN: Both knees bending smoothly absorbing weight (lowest head position of the walk), sleek forward tango lean.
7. WALK PASSING: Tall upright waltz glide, standing legs straight under hips, opposite legs brushing gracefully past each other.
8. WALK UP: Pushing off on toes in elegant ballroom rise (highest head position of the walk), chests lifted proudly, leading knees driving forward.

Row 3 (Ballroom Guards & Sweeping Dashes):
9. STANDING GUARD: Synchronized protective stance — both partners braced tightly back-to-chest facing right, forearms crossed sharply shielding faces and chests.
10. CROUCHING GUARD: Compact low protective crouch together, arms crossed tightly shielding heads and torsos.
11. FORWARD DASH: Explosive sweeping tango glide lunging sharply forward-right in a dramatic S-curve, Brunette leading low while Blonde glides seamlessly hand-in-hand behind, vest tails and hair streaming straight back!
12. BACKDASH: Graceful acrobatic waltz hop leaping backward together in synchronized counterbalance, front knees tucked stylishly.

Row 4 (3-State Ballroom Jump + Iconic Romantic Victory):
13. JUMP ANTICIPATION / LANDING SQUASH: Deep coiled synchronized pre-jump crouch together, knees deeply bent and hands gripped tightly ready to spring into an acrobatic dance leap.
14. SPIN JUMP BALL: Tightly tucked compact round acrobatic mid-air somersault ball — both partners curled tightly together into ONE clean round spinning silhouette (designed to rotate 360 degrees!).
15. AIRBORNE JUMP APEX: Graceful mid-air ballroom leap together with knees neatly tucked cleanly off the ground, poised in synchronized mid-air dance frame ready to attack.
16. VICTORY POSE (BALLROOM FINALE): Iconic romantic triumphant ballroom finale grounded on stage — both partners leaning gently together with FOREHEADS TOUCHING, holding hands warmly in a dramatic final tango dip/embrace, beaming radiant joyful smiles!
```

---

## Prompt 2 — Folha 2 (`ask2p`: SOCOS Coreografados Alternados `LP(Moreno) → MP(Loiro) → HP(Moreno+Lift)` + Agachados + Launcher Lift + `SP` + Aéreo Médio — com *Smear Frames*!)

*(OBRIGATÓRIO: Anexar a **Folha 1 do Mallipe Salão** gerada acima! Proporção **1:1 quadrada**)*

```text
Create SHEET 2 (a matching 4x4 2D fighting game sprite sheet — 16 full-body CHOREOGRAPHED BALLROOM PUNCH & HAND ATTACK poses) for the EXACT SAME ballroom dance couple ("Mallipe": Brunette in crimson-red vest + white rolled-sleeve shirt + black trousers, Blonde in navy-blue vest + white shirt + navy trousers) from the attached Sheet 1 reference (identical faces, hairstyles, proportions, outfits, colors, bold dark comic outlines, and Fiona Staples / Capcom cel-shaded style).

CHOREOGRAPHED ALTERNATING COMBO RULE (CRITICAL — ZERO REPETITION!):
- They fight as ONE seamless ballroom dance pair where partners ALTERNATE strikes like a gorgeous tango/salsa choreography while the other partner pivots, counterbalances, or launches them:
  * LIGHT PUNCH (LP): BRUNETTE (red vest) leads and strikes fast while Blonde (navy vest) holds the pivot behind!
  * MEDIUM PUNCH (MP): BLONDE (navy vest) spins smoothly to the front and delivers a sweeping mid-range strike while Brunette (red vest) anchors/counterbalances!
  * HEAVY PUNCH (HP): BLONDE (navy vest) whips/propels BRUNETTE (red vest) forward into a massive elastic lunging ballroom strike!
- Use crisp HAND-DRAWN 2D SMEAR FRAMES (curved inked motion-vulto arcs of striking arms/hands) and oversized foreshortened impact hands on heavy strikes (Darkstalkers / Skullgirls / The Mask plasticity)!
- BOTH partners appear TOGETHER in EVERY cell, facing RIGHT, full bodies inside generous invisible cell padding, exact same character scale as Sheet 1.
- Pure flat solid #FFFFFF white background. NO grid lines, NO borders, NO floor shadows, NO text, NO numbers, NO floating disco balls, NO sparkles, NO hearts, NO energy effects.

EXACT 4x4 GRID LAYOUT (left to right, top to bottom):
Row 1 (LIGHT PUNCH LP — Brunette Leads Fast Jab + Crouching LP):
1. LP ANTICIPATION: Tight ballroom coil — Brunette (red vest) pulls his front shoulder back ready to snap, Blonde (navy vest) steadying his back hand-in-hand.
2. LP SMEAR (BRUNETTE FAST JAB): Brunette (red vest) snaps a blistering quick short front-hand jab/chop straight right with a tight crisp hand-inked motion-smear echo, while Blonde (navy vest) pivots gracefully behind holding the dance frame!
3. LP FOLLOW-THROUGH: Brunette recoils briskly back into connected ballroom stance as Blonde glides smoothly into position.
4. CROUCHING LP (BRUNETTE LOW JAB): Compact low ballroom crouch — Brunette (red vest) darts a fast low horizontal jab right with a crisp short motion-smear while Blonde braces low beside him.

Row 2 (MEDIUM PUNCH MP — Blonde Spins Forward Sweeping Strike + Crouching HP):
5. MP ANTICIPATION: Dynamic partner-switch wind-up — Brunette (red vest) spins Blonde (navy vest) forward as Blonde coils his torso like a whip!
6. MP SMEAR (BLONDE SWEEPING BACKHAND/PALM): Blonde (navy vest) steps smoothly in front slashing a wide horizontal mid-range sweeping strike forward-right with a bold curved 2D inked motion-smear arc, while Brunette anchors behind in stylish tango counterbalance!
7. MP FOLLOW-THROUGH: Graceful spinning deceleration as Blonde finishes the sweep and both settle back into connected frame.
8. CROUCHING HP (BLONDE HEAVY LOW STRIKE): Deep dramatic low tango dip — Blonde (navy vest) lunges low driving a heavy sweeping upper-palm/hook forward-right with a wide curved smear arc while Brunette holds his waist in low counterbalance!

Row 3 (HEAVY PUNCH HP — Whipped Elastic Ballroom Lunge + Launcher Lift Anticipation):
9. HP ANTICIPATION (PARTNER WHIP COIL): Deeply compressed slingshot wind-up — Blonde (navy vest) leans back gripping Brunette's hand, coiling Brunette (red vest) tight like a loaded dance spring!
10. HP EXTREME (GIANT ELASTIC WHIP-PUNCH): Spectacular Darkstalkers / Skullgirls ballroom climax — Blonde (navy vest) whips Brunette (red vest) horizontally forward in a gigantic elastic lunge, Brunette's punching arm stretched dramatically right with an OVERSIZED foreshortened fist/palm 1.6x larger at impact and a sweeping inked smear trail!
11. HP FOLLOW-THROUGH: Elastic recovery lean as Blonde catches Brunette back into a stylish balanced tango stance, vest tails settling forward.
12. LAUNCHER ANTICIPATION (BALLROOM LIFT SQUASH): Deep synchronized crouch — Blonde (navy vest) bends low bracing hands at Brunette's waist, Brunette (red vest) coiled tightly ready to be lifted straight into the sky!

Row 4 (Ballroom Lift Launcher Extreme + Disco-Ball SP Throw + Air Medium Punch):
13. LAUNCHER EXTREME (ACROBATIC BALLROOM LIFT UPPERCUT): Spectacular vertical ballroom dance lift — Blonde (navy vest) hoists Brunette (red vest) soaring high overhead as Brunette drives a skyrocketing uppercut straight up with a crisp vertical inked motion-smear!
14. SP CHARGE (BALLROOM PRESENTATION WIND-UP): Charismatic synchronized theatrical wind-up — both partners coiled together pointing/cradling hands back ready to flourish-throw forward.
15. SP RELEASE (THEATRICAL FLOURISH THROW): Dramatic forward ballroom flourish-throw with crisp curved arm motion-smears, COMPLETELY EMPTY WHITE AIR in front of their hands (NO disco ball, NO sparkles, NO beams!).
16. AIR MP SMEAR (BLONDE MID-AIR SWEEPING STRIKE): Mid-air synchronized dance pose with knees tucked cleanly — Blonde (navy vest) leads a diagonal downward-forward sweeping strike with a bold curved 2D smear arc while Brunette counterbalances mid-air behind!
```

---

## Prompt 3 — Folha 3 (`ask3k`: CHUTES Coreografados Alternados `LK(Loiro) → MK(Moreno) → HK(Loiro em Lift 4-Frames!)` + Rasteira Tango 3 Estados + Aéreo Médio — com *Smear Frames*!)

*(OBRIGATÓRIO: Anexar a **Folha 1 do Mallipe Salão** gerada acima! Proporção **1:1 quadrada**)*

```text
Create SHEET 3 (a matching 4x4 2D fighting game sprite sheet — 16 full-body CHOREOGRAPHED BALLROOM KICK & SWEEP poses) for the EXACT SAME ballroom dance couple ("Mallipe": Brunette in crimson-red vest + white rolled-sleeve shirt + black trousers, Blonde in navy-blue vest + white shirt + navy trousers) from the attached Sheet 1 reference (identical faces, hairstyles, proportions, outfits, colors, bold dark comic outlines, and Fiona Staples / Capcom cel-shaded style).

CHOREOGRAPHED ALTERNATING KICK RULE (CRITICAL — OPPOSITE STARTER FROM PUNCHES!):
- Because Brunette started Light Punch (LP), BLONDE starts Light Kick (LK) so punch-to-kick combos alternate seamlessly without repeating!
  * LIGHT KICK (LK): BLONDE (navy vest) delivers a crisp low tango flick-kick while Brunette (red vest) holds the dance axis!
  * MEDIUM KICK (MK): BRUNETTE (red vest) steps through with a sharp chest-height tango whip-kick while Blonde (navy vest) counterbalances!
  * HEAVY KICK (HK — 4-Frame Showcase!): BRUNETTE (red vest) spins and hoists BLONDE (navy vest) into a breathtaking sky-high elastic crescent dance kick with a rising leg smear frame and oversized foreshortened dance shoe!
  * LOW SWEEP (3 States): BLONDE anchors hand-in-hand while BRUNETTE slides along the floor in a dramatic sweeping tango leg-sweep!
- Use gorgeous HAND-DRAWN 2D SMEAR ARCS (solid inked motion-vulto of sweeping dance shoes and tailored trouser legs) and Darkstalkers / Skullgirls elasticity!
- BOTH partners appear TOGETHER in EVERY cell, facing RIGHT, full bodies inside generous invisible cell padding, exact same character scale as Sheet 1.
- Pure flat solid #FFFFFF white background. NO grid lines, NO borders, NO floor shadows, NO text, NO numbers, NO sparks, NO hearts, NO energy effects.

EXACT 4x4 GRID LAYOUT (left to right, top to bottom):
Row 1 (LIGHT KICK LK — Blonde Leads Tango Low Flick + Crouching LK):
1. LK CHAMBER (BLONDE LOW COIL): Graceful ballroom poise — Blonde (navy vest) lifts his knee compactly low while Brunette (red vest) holds his hand steadily behind.
2. LK SMEAR (BLONDE FAST TANGO SHIN KICK): Blonde (navy vest) snaps a quick crisp low tango flick-kick forward-right at shin height with a short curved inked smear trailing his dance shoe, Brunette anchoring the frame smoothly!
3. LK FOLLOW-THROUGH: Brisk elegant step-down returning smoothly into rhythmic dance posture.
4. CROUCHING LK (BLONDE LOW POKE): Compact low crouch — Blonde (navy vest) flicks a fast low dance-shoe poke skimming just above the floor with a crisp short smear while Brunette crouches in support.

Row 2 (MEDIUM KICK MK — Brunette Tango Whip Kick + Distinct Air Medium Kick):
5. MK CHAMBER (BRUNETTE HIGH CHAMBER): Smooth partner switch — Brunette (red vest) pivots forward raising his kicking knee high in classic chamber while Blonde (navy vest) leans back holding his wrist.
6. MK SMEAR (BRUNETTE CHEST-HEIGHT WHIP KICK): Brunette (red vest) whips a crisp horizontal tango snap-kick forward-right at chest height with a bold curved 2D inked motion-smear sweeping from knee to dance shoe, Blonde counterbalancing cleanly behind!
7. MK FOLLOW-THROUGH: Agile rhythmic recovery swinging Brunette's leg down back into tango frame.
8. AIR MK SMEAR (BRUNETTE MID-AIR CRESCENT KICK): Mid-air synchronized dance pose — Brunette (red vest) leads a sweeping downward-crescent kick with a crisp curved dance-shoe smear arc while Blonde counterbalances mid-air!

Row 3 (HEAVY KICK HK — 4-Frame Darkstalkers Ballroom Lift Kick Showcase: Coil -> Rising Smear -> Sky-High Extreme -> Recovery!):
9. HK ANTICIPATION (DEEP TANGO COIL): Deep athletic ballroom wind-up — Brunette (red vest) braces low gripping Blonde's waist/hand as Blonde (navy vest) coils tightly back loading massive leg momentum!
10. HK SMEAR (BLONDE'S LEG SWEEPING UP IN VULTO!): Pure Darkstalkers / Skullgirls intermediate 2D SMEAR FRAME — Brunette swings Blonde upward and Blonde's kicking leg & dance shoe sweep upward from the floor in a gigantic curved hand-inked crescent motion-smear blur with crisp comic outlines!
11. HK EXTREME (GIANT SKY-HIGH BALLROOM CRESCENT KICK): Spectacular elastic ballroom finale kick — Brunette supports Blonde in a dramatic arched lean as Blonde stretches his leg diagonally sky-high to the upper-right with an OVERSIZED foreshortened dance shoe (1.6x larger!) and flowing vest tails!
12. HK FOLLOW-THROUGH: Graceful elastic landing recovery lowering Blonde smoothly back to the floor into connected ballroom poise.

Row 4 (Elastic Ballroom Low Sweep in 3 States + Acrobatic Tango Knee):
13. SWEEP ANTICIPATION (LOW TANGO DIP COIL): Ultra-low coiled tango dip — Blonde (navy vest) grips Brunette's hand tightly as Brunette (red vest) drops low coiling his leg to sweep!
14. SWEEP EXTREME (BRUNETTE SLIDING FLOOR SWEEP): Explosive low extended ballroom floor-sweep — Blonde leans back holding Brunette's outstretched hand in dramatic counterbalance while Brunette stretches his sweeping leg far right along the floor with an oversized dance shoe and wide horizontal inked smear!
15. SWEEP FOLLOW-THROUGH: Springy coordinated pull-up snapping Brunette cleanly back into a tight crouch beside Blonde.
16. ACROBATIC TANGO FLYING KNEE: Dynamic synchronized lunging forward knee strike — Brunette and Blonde surge forward-right together in sleek dance momentum with vest tails streaming sharply behind!
```

---

## Prompt 4 — Folha 4 (`ask4`: Combos Aéreos da Dupla, Pose Pré-Reveal do Especial `★ BEIJO NEON`, Dor & Queda/Levantar em 3 Estados)

*(OBRIGATÓRIO: Anexar a **Folha 1 do Mallipe Salão** gerada acima! Proporção **1:1 quadrada**)*

```text
Create SHEET 4 (a matching 4x4 2D fighting game sprite sheet — 16 full-body CHOREOGRAPHED AERIAL ATTACKS, dramatic pre-reveal Super Pose, and elastic comic hit/knockdown reactions) for the EXACT SAME ballroom dance couple ("Mallipe": Brunette in crimson-red vest + white rolled-sleeve shirt + black trousers, Blonde in navy-blue vest + white shirt + navy trousers) from the attached Sheet 1 reference (identical faces, hairstyles, proportions, outfits, colors, bold dark comic outlines, and Fiona Staples / Capcom cel-shaded style).

PLASTICITY, SMEAR FRAMES & ELASTIC CARTOON EXAGGERATION ("The Animator's Survival Kit" x Darkstalkers x Skullgirls x The Mask):
- Sweeping hand-inked 2D smear arcs on aerial ballroom strikes/kicks, oversized foreshortened impact shoes/fists, and hilarious/expressive cartoon squash-and-stretch elasticity when the couple gets hit or knocked down together!
- BOTH partners appear TOGETHER in EVERY cell, facing RIGHT (except grounded knockdown/getup naturally oriented along the bottom), full bodies inside generous invisible cell padding, exact same character scale as Sheet 1.
- Pure flat solid #FFFFFF white background. NO grid lines, NO borders, NO floor shadows, NO text, NO numbers, NO floating disco balls, NO hearts, NO sparkles, NO beams.

EXACT 4x4 GRID LAYOUT (left to right, top to bottom):
Row 1 (Aerial Choreographed Punches — Brunette Air LP -> Double Ballroom Slam):
1. AIR PUNCH ANTICIPATION: Coiled mid-air synchronized dance pose with knees tucked tightly, Brunette (red vest) cocking his arm back while Blonde balances beside him.
2. AIR LP SMEAR (BRUNETTE MID-AIR JAB): Blistering mid-air horizontal strike by Brunette stretched far right with a crisp hand-inked 2D smear-streak, Blonde tucked cleanly in synchronized mid-air frame.
3. AIR DOUBLE-SLAM ANTICIPATION: Dramatic mid-air backward C-arch — both Brunette and Blonde raising their linked clasped fists high overhead in unison ready to smash down!
4. AIR DOUBLE-SLAM IMPACT: Explosive synchronized downward double-fist hammer slam by BOTH partners together with a bold curved inked 2D smear-arc sweeping downward, vest tails and hair flying straight up behind!

Row 2 (Aerial Acrobatic Ballroom Kicks with Smears):
5. AIR KICK CHAMBER: Tightly coiled mid-air spring pose tucking knees high in dance synchronization, Blonde preparing to strike.
6. FLYING SIDE KICK (BLONDE MID-AIR FLYING KICK): Iconic Capcom extended horizontal flying kick — Blonde (navy vest) stretched far right with oversized foreshortened dance shoe and sleek horizontal smear trailing his heel while Brunette glides in mid-air counterbalance!
7. ACROBATIC DIVE KICK: Sleek stretched diagonal downward-right diving ballroom kick aimed toward the lower-right corner with oversized leading dance shoe and both partners aligned in a dynamic diagonal dive!
8. AIR SPINNING HURRICANE KICK: Spectacular mid-air horizontal spinning waltz-vortex kick — both partners whirling horizontally hand-in-hand with legs extended and a clean hand-inked circular 2D motion-smear vortex!

Row 3 (Air SP, Pre-Reveal Super Pose & Elastic Comic Hit Reactions):
9. AIR SP RELEASE: Mid-air theatrical double flourish-throw forward with crisp curved arm smears and COMPLETELY EMPTY WHITE AIR in front of their hands (NO disco ball, NO sparkles!).
10. SUPER POSE ("BEIJO NEON!!" — MOMENTO DO REVEAL): Grounded breathtaking dramatic ballroom climax pose — Blonde (navy vest) sweeping Brunette (red vest) into a deep romantic dramatic tango dip, eyes locked and faces leaning close together ready for the iconic kiss, one free arm flourished heroically upward!
11. HIT HIGH (ELASTIC SNAP BACK): Dramatic Darkstalkers-style recoil — both partners snapped far backward together in an exaggerated elastic C-curve with wide comic shocked expressions!
12. HIT LOW (BOOMERANG GUT CRUNCH): Expressive cartoon body-blow reaction — both partners folded sharply forward together like an elastic boomerang clutching their midsections, knees buckling!

Row 4 (Elastic Juggle, Flat Knockdown, Cartoon Bounce & Springy Getup):
13. AIR HIT LAUNCHED (ELASTIC JUGGLE): Both partners tumbled backward mid-air together in an exaggerated arched juggle curve, dance shoes flung up helplessly, comedic dizzy expressions!
14. KNOCKDOWN FLAT: Both partners lying completely flat and squashed on their backs side-by-side/overlapping cleanly along the bottom ground line.
15. KNOCKDOWN BOUNCE: Both partners bouncing slightly up off the ground together in a lively cartoon rebound jolt, backs arched and dance shoes popping upward!
16. GETUP RISE: Both partners helping each other spring dynamically off the ground hand-in-hand back into their poised ballroom stance, vest tails sweeping behind!
```
