# Kit Oficial de Prompts 48 Poses — FATIMA (*My name is Fatima. I am not Bibi*)

> **Referência Facial & Traje:** `assets/fatima-explode.webp` (anexar na Folha 1!)  
> **Referência de Escala & Contorno HQ:** `assets/sprites/biro-sheet-1.webp` (opcional na Folha 1; obrigatório anexar a **Folha 1 gerada** ao gerar as Folhas 2 e 3!)  
> **Etnia & Identidade:** Mulher jovem **afegã** autêntica (pele oliva-dourada quente, feições da Ásia Central/Afeganistão, olhos amendoados expressivos, cabelo castanho escuro ondulado, brincos dourados afegãos).  
> **Estilo de Luta Exclusivo:** **Acrobático & Fluido de Longo Alcance** (inspirado em **Chun-Li / Rose de *Street Fighter Alpha* × Silat / Wushu**): postura felina ágil, giros amplos de quadril, chutes altos em arco elegantes, golpes rápidos de palma aberta e rasteiras fluidas com apoio de mão, usando o **véu azul-celeste e a saia carmim bordada** em amplos arcos de *overlapping action* (*The Animator's Survival Kit*, Richard Williams).  
> **Corte & Integração após gerar:** `python3 tools/build_sprite_sheet.py <arquivo> assets/sprites/fatima-sheet-<1|2|3>.webp --layout ask<1|2|3> --protect-white`

---

## Prompt 1 — Folha 1 (Base, Caminhada 4 Fases, Defesas, Dashes, Pulo 3 Estados & Vitória NY)

> **Anexar:** `assets/fatima-explode.webp` (obrigatório) e `assets/sprites/biro-sheet-1.webp` (opcional, para igualar espessura do contorno preto HQ e proporções de arcade).

```text
Create a crisp 4x4 2D fighting game sprite sheet (16 distinct full-body poses arranged cleanly in 4 rows by 4 columns) of the Afghan woman fighter shown in the attached reference illustration ("Fatima").

CHARACTER IDENTITY & ETHNICITY (STRICT FIDELITY TO REFERENCE):
- Authentic young Afghan woman (Central/South Asian features): warm golden-olive skin, expressive dark almond eyes with bold comic eyelashes, strong natural arched dark eyebrows, wavy dark brown hair framing her face, ornate gold drop earrings.
- Keep her EXACT face, proportions, outfit, and colors consistent across all 16 cells.
- Classic Capcom / Street Fighter Alpha / Marvel vs. Capcom 2 arcade fighter proportions: charismatic comic head, athletic agile silhouette, expressive readable hands and boots, same character height in every cell.

OUTFIT & COLORS (MATCH REFERENCE):
- Rich crimson-red traditional Afghan dress with intricate gold-and-emerald geometric embroidery on the V-neckline bodice, golden waist belt, flared pleated skirt hem, and cuffs.
- Luminous airy sky-blue veil/shawl (#72cbf4 with #ace9ff highlights and #3a96d1 shadows) draped gracefully over her hair crown and flowing behind her shoulders (open around her face so her eyes, hair waves, and gold earrings remain clearly visible).
- Dark navy athletic leggings peeking below the skirt for agile footwork, sturdy dark brown/black ankle fighting boots.

FIGHTING STYLE & ANIMATION PRINCIPLES ("The Animator's Survival Kit" x Capcom — ZERO STIFFNESS):
- Her fighting style is fluid, acrobatic, and graceful (inspired by Chun-Li / Rose from Street Fighter Alpha mixed with Silat & Wushu): feline weight transfer, dynamic hip rotation, crisp open-palm and curved martial arts guards, strong C/S lines of action — NEVER stiff, NEVER generic boxy boxing poses.
- Strong overlapping action & fabric drag: her flowing sky-blue veil and flared embroidered crimson skirt ALWAYS trail one beat behind her motion in sweeping comic S-curves.
- ART STYLE: Fiona Staples comic-book cel-shading mixed with classic Capcom 2D arcade sprites. Bold clean dark comic-book outer outline wrapping smoothly around the entire character silhouette, vibrant 2-tone flat cel-shading, crisp readable silhouettes.
- EVERY SINGLE POSE faces RIGHT, shows FULL BODY head-to-boots with generous empty margin inside its invisible grid cell.
- Pure flat solid #FFFFFF white background. NO grid lines, NO borders, NO frames, NO floor shadows, NO ground ovals, NO text, NO numbers, NO letters, NO motion arrows, NO special effects.

EXACT 4x4 GRID LAYOUT (left to right, top to bottom):
Row 1 (3-State Fluid Idle Breathing + Agile Crouch):
1. IDLE HIGH: Agile martial-arts cat stance facing right, chest lifted inhaling, front hand in poised open-palm/tiger guard, rear fist tucked near ribs, knees lightly bent, sky-blue veil draped softly behind.
2. IDLE MID: Mid-breath breakdown, center of gravity dipping smoothly, elbows shifting gracefully, skirt and veil swaying gently.
3. IDLE LOW: Deep coiled martial stance, knees bent lower absorbing weight, flowing veil and skirt settling one beat behind.
4. CROUCH: Compact agile low crouch on bent knees, torso leaning lightly forward, martial guard tucked tight, pleated skirt gathered naturally around knees.

Row 2 (Richard Williams 4-Phase Walk Cycle — clear head rise & fall, fluid grace):
5. WALK CONTACT: Front heel strikes forward in an athletic stride, back leg pushing off behind, arms swinging gracefully in opposition, veil trailing back.
6. WALK DOWN: Front knee bends absorbing weight (lowest head position of the walk), skirt and veil dipping with momentum.
7. WALK PASSING: Standing leg tall and straight under hips, opposite leg crossing smoothly bent at the knee, poised upright martial posture.
8. WALK UP: Back foot pushing off on toes (highest head position of the walk), front knee driving forward with agile bounce, veil lifting behind.

Row 3 (Guards & Acrobatic Dashes):
9. STANDING GUARD: Braced martial defense, forearms crossed cleanly shielding face and chest, leaning slightly back absorbing impact, veil swept backward.
10. CROUCHING GUARD: Low compact crouch with forearms crossed tightly protecting head and torso.
11. FORWARD DASH: Fast athletic sprint leaning sharply forward in a sleek S-curve, back leg driving hard, sky-blue veil streaming almost horizontally straight behind her!
12. BACKDASH: Graceful acrobatic evasive hop leaning backward mid-air, front knee tucked high, arms balanced, veil billowing forward with lag.

Row 4 (3-State Jump + Signature New York Victory):
13. JUMP ANTICIPATION / LANDING SQUASH: Deep coiled spring crouch with knees bent deeply, arms swept back ready to launch upward, fabric compressed low.
14. SPIN JUMP BALL: Tightly tucked compact acrobatic somersault ball mid-air (knees hugged tightly to chest, chin tucked, round compact silhouette of crimson skirt and sky-blue veil designed to rotate 360 degrees cleanly).
15. AIRBORNE JUMP APEX: Graceful mid-air martial arts pose with knees tucked cleanly off the ground, torso upright and poised to strike, veil trailing below.
16. VICTORY POSE (MODERN NEW YORK OUTFIT): Same exact Afghan woman's face, gold earrings, and flowing uncovered dark brown wavy hair, now wearing a chic camel-tan belted trench coat over dark modern trousers and ankle boots, standing proudly with one hand on hip and the other fist raised joyfully with a radiant warm smile!
```

---

## Prompt 2 — Folha 2 (Golpes de Chão com Plasticidade, *Smear Frames* / Vultos & Exagero Elástico *O Máskara* × *Darkstalkers*)

> **OBRIGATÓRIO:** Anexar a **Folha 1 gerada (`/home/codespace/Downloads/Folhas de poses da Fatima guerreira.png`)** como imagem de referência!

```text
Create SHEET 2 (a matching 4x4 2D fighting game sprite sheet with 16 full-body ground attack poses) for the EXACT SAME Afghan woman fighter from the attached Sheet 1 reference (identical face, Afghan features, crimson gold-embroidered Afghan dress, luminous sky-blue veil, navy leggings, ankle boots, proportions, and bold dark comic outline Capcom / Fiona Staples style).

PLASTICITY, SMEAR FRAMES & ELASTIC CARTOON EXAGGERATION ("The Animator's Survival Kit" x Darkstalkers x Skullgirls x The Mask — ZERO STIFFNESS!):
- DO NOT make stiff realistic martial arts poses! Infuse every strike with gorgeous, stylish, elastic 2D cartoon plasticity inspired by Capcom's Darkstalkers, Skullgirls, Street Fighter III, and the elastic snap of The Mask:
  * EXAGGERATED SQUASH & STRETCH: Anticipation frames coil tightly like a spring; Extreme frames stretch dynamically with sweeping C/S lines of action and exaggerated foreshortening (the striking boot or open palm/fist bursts 1.5x larger toward the impact point!).
  * HAND-DRAWN 2D SMEAR FRAMES ("MOTION VULTO"): On fast motion frames (Cells 2, 3, 6, 7, 11, 14, 16), warp the swinging arm or kicking leg into a BEAUTIFUL, CLEAN, HAND-INKED CURVED SMEAR ARC / KINETIC STREAK (solid cel-shaded curved blur/stretched multiple-limb echo of her crimson sleeve, navy leg, or boot sweeping in a bold graceful arc — crisp inked comic shapes connected to her body, NEVER blurry airbrush fog!).
  * DRAMATIC WHIPPING FABRIC: Her luminous sky-blue veil and flared gold-embroidered crimson skirt whip and stretch in huge elastic S-curves trailing every strike!
- EVERY SINGLE POSE faces RIGHT, full body with generous white padding inside its invisible cell, exact same character scale as Sheet 1.
- Pure flat solid #FFFFFF white background. NO grid lines, NO borders, NO floor shadows, NO text, NO numbers, NO floating fireballs/energy beams/detached cloaks/sparks.

EXACT 4x4 GRID LAYOUT (left to right, top to bottom):
Row 1 (Elastic Palm & Whip Strikes — Squash -> Smear Vulto -> Stretched Extreme -> Whip Recoil):
1. STRIKE ANTICIPATION (SQUASH COIL): Tightly compressed spring-like hip wind-up, torso twisted back like an elastic bow, rear arm pulled far back ready to snap forward, veil coiling behind.
2. LIGHT PALM SMEAR (VULTO DE MOVIMENTO): Explosive mid-swing 2D SMEAR FRAME — her front arm and open palm stretch into a sleek, hand-inked curved elastic smear-streak whipping forward-right (multiple-hand motion echo in crisp cel-shading!), capturing blistering speed!
3. HEAVY STRIKE EXTREME (ELASTIC LUNGE): Massive elastic forward lunge with her striking arm stretched dramatically long and an oversized foreshortened fierce palm/fist exploding far right, torso curved like a whip, sky-blue veil snapping straight back in an exaggerated S-curve!
4. STRIKE FOLLOW-THROUGH: Elastic deceleration recoil twisting gracefully back as her stretched arm relaxes and skirt/veil swing past her hips with secondary momentum.

Row 2 (Acrobatic Arc Kicks — Coiled Chamber -> Curved Leg Smear Vulto -> Sky-High Elastic Kick -> Snap Recovery):
5. KICK CHAMBER (SPRING COIL): Compressed poised stance on one boot with her striking knee snapped ultra-high and tight against her chest like a loaded catapult, skirt bunched dynamically.
6. MID KICK SMEAR (PERNA EM VULTO): Iconic Darkstalkers / Skullgirls 2D SMEAR FRAME — her kicking leg sweeps upward-forward from the floor in a gorgeous curved, stretched hand-inked motion-smear arc (boot and navy leg blurred into a clean sweeping crescent shape with crisp dark outlines!), pure kinetic plasticity!
7. HIGH ARC KICK EXTREME (ELASTIC CRESCENT): Spectacular elastic high crescent kick stretched high into the upper-right air (Chun-Li x Skullgirls elegance!), kicking boot dramatically enlarged in foreshortening, torso arched far back in an exaggerated graceful curve, skirt flaring wide and veil whipping in a giant arc!
8. KICK FOLLOW-THROUGH: Fluid springy recovery swinging the leg down with bouncy knee absorb while her dress and veil settle one beat behind.

Row 3 (Low Martial Attacks & Elastic Sweep):
9. CROUCHING PALM SMEAR: Snappy low crouching strike with her front arm stretched elastically forward-right in a crisp inked speed-smear close to the ground!
10. SWEEP ANTICIPATION (LOW COIL): Ultra-low coiled crouch planting one palm firmly toward the floor, hips wound tightly back like a spinning top ready to whip out.
11. SWEEP EXTREME (ELASTIC GROUND SMEAR): Explosive low leg sweep skimming the ground far to the right with a sweeping curved 2D motion-smear trailing behind her stretched boot, torso leaned back elastically on one braced hand, veil whipping high!
12. SWEEP FOLLOW-THROUGH: Bouncy elastic snap pulling her sweeping leg cleanly back under her skirt into a poised crouch.

Row 4 (Elastic Rising Launcher & Veil-Whip SP):
13. LAUNCHER ANTICIPATION (DEEP SPRING SQUASH): Squashed ultra-low spiral crouch coiled tightly downward, shoulders twisted deep like a compressed spring about to explode skyward.
14. RISING LAUNCHER EXTREME (STRETCHED SKY-UPPERCUT): Spectacular elastic upward stretch — body elongated vertically soaring upward, front knee driven high and striking fist/arm stretched dramatically skyward with a crisp inked vertical motion-smear trailing her rising fist, veil streaming straight down!
15. SP CHARGE (WHIP WIND-UP): Elastic coiled wind-up pulling both arms tightly across her chest, leaning back intensely with fierce determined comic expression.
16. SP RELEASE (ELASTIC DOUBLE-ARM WHIP THROW): Explosive lunging forward whip-throw stretching both arms dramatically far right with crisp curved motion-smears on both forearms, COMPLETELY EMPTY WHITE AIR in front of her hands (NO detached cloak, NO energy orb, NO sparks!).
```

---

## Prompt 3 — Folha 3 (Combos Aéreos Elásticos com *Smear Frames*, Especial `NÃO NOS CALARÃO!!` & Reações Cômicas *O Máskara*)

> **OBRIGATÓRIO:** Anexar a **Folha 1 gerada (`/home/codespace/Downloads/Folhas de poses da Fatima guerreira.png`)** como imagem de referência!

```text
Create SHEET 3 (a matching 4x4 2D fighting game sprite sheet with 16 full-body aerial attacks, heroic super pose, and expressive elastic hit/knockdown reactions) for the EXACT SAME Afghan woman fighter from the attached Sheet 1 reference (identical face, Afghan features, crimson gold-embroidered Afghan dress, luminous sky-blue veil, navy leggings, ankle boots, proportions, and bold dark comic outline Capcom / Fiona Staples style).

PLASTICITY, SMEAR FRAMES & ELASTIC CARTOON EXAGGERATION ("The Animator's Survival Kit" x Darkstalkers x Skullgirls x The Mask — ZERO STIFFNESS!):
- Every mid-air attack uses gorgeous hand-drawn 2D smear arcs (curved stretched limbs in clean inked cel-shading!), oversized foreshortened boots/fists at impact, sweeping S-curve body lines, and dramatic billowing sky-blue veil trails!
- Hit reactions and knockdowns embrace expressive cartoon squash-and-stretch elasticity (body snapping into dramatic comic arcs, big expressive comic faces like Darkstalkers / Capcom / The Mask — charming and stylish!).
- EVERY SINGLE POSE faces RIGHT, full body with generous white padding inside its invisible cell, exact same character scale as Sheet 1.
- Pure flat solid #FFFFFF white background. NO grid lines, NO borders, NO floor shadows, NO text, NO numbers, NO floating fire, NO sparks, NO speed lines detached from the body, NO extra objects.

EXACT 4x4 GRID LAYOUT (left to right, top to bottom):
Row 1 (Elastic Aerial Strikes — Squash -> Smear -> Hammer Impact):
1. AIR STRIKE ANTICIPATION: Coiled mid-air pose with knees tucked tightly, torso twisted back elastically cocking her arm like a slingshot.
2. AIR PALM / PUNCH SMEAR (VULTO AÉREO): Blistering mid-air horizontal strike stretched far right with a crisp hand-inked 2D smear-streak along her whipping arm and oversized impact hand!
3. AIR DOUBLE-FIST SLAM ANTICIPATION: Dramatic mid-air backward C-arch stretching both fists high overhead like a giant cartoon mallet ready to crash down, veil billowing upward.
4. AIR DOUBLE-FIST SLAM IMPACT (SMEAR ARC): Explosive downward double-fist hammer slam — both arms whipping downward in a gorgeous curved inked 2D smear-arc, torso crunched forward elastically, veil flying straight up behind!

Row 2 (Acrobatic Aerial Kicks with Motion Smears):
5. AIR KICK CHAMBER: Tightly coiled mid-air spring pose tucking her kicking knee high against her chest.
6. FLYING SIDE KICK (ELASTIC STRETCH): Iconic Capcom / Skullgirls extended horizontal flying kick — kicking leg stretched dramatically long to the right with an oversized foreshortened boot and a sleek horizontal smear trailing her heel, veil streaming straight back!
7. ACROBATIC DIVE KICK (STRETCHED DIAGONAL): Razor-sharp diagonal downward-right diving kick with body stretched sleekly like an arrow toward the lower-right corner, oversized leading boot, veil trailing straight up-left!
8. AIR SPINNING HURRICANE KICK (SMEAR SWIRL): Spectacular mid-air horizontal spinning kick where her legs and swirling crimson skirt/sky-blue veil blur into a clean hand-inked circular 2D motion-smear swirl around her spinning torso!

Row 3 (Air SP, Heroic Super & Elastic Cartoon Hit Reactions):
9. AIR SP RELEASE: Elastic mid-air forward double-arm whipping throw with curved forearm smears and COMPLETELY EMPTY WHITE AIR in front of her hands.
10. HEROIC SUPER POSE ("NÃO NOS CALARÃO!!"): Grounded heroic comic rallying pose — body stretched triumphantly tall in a dynamic S-curve, raising one clenched fist high to the sky with fierce inspiring rallying shout, her luminous sky-blue veil billowing into a gigantic majestic wave behind her!
11. HIT HIGH (ELASTIC HEAD SNAP): Dramatic Darkstalkers-style recoil from an uppercut — head and torso snapped far backward in an exaggerated elastic C-curve, eyes wide shocked comic expression, arms and veil flung wide!
12. HIT LOW (BOOMERANG GUT CRUNCH): Expressive cartoon body-blow reaction — torso folded sharply forward like an elastic boomerang clutching her stomach, squeezed "> <" pained grimace, knees buckling!

Row 4 (Elastic Juggle, Flat Knockdown, Cartoon Bounce & Springy Getup):
13. AIR HIT LAUNCHED (ELASTIC JUGGLE): Tumbled backward mid-air in an exaggerated arched noodle-like juggle curve, boots and arms flung out helplessly, shocked comic face, veil trailing wildly.
14. KNOCKDOWN FLAT (SQUASHED ON GROUND): Lying completely flat and squashed on her back along the bottom line, dazed dizzy comic expression, skirt and sky-blue veil splayed out flat along the ground.
15. KNOCKDOWN BOUNCE (ELASTIC REBOUND): Bouncing slightly up off the ground from the impact — back arched off the floor, head and bent knees popping upward in a lively cartoon rebound jolt!
16. GETUP RISE (SPRINGY RECOVERY): Pushing dynamically off the ground with one palm and coiled legs springing back up into her agile martial stance, fierce determined smile/gaze, veil sweeping behind!
```
