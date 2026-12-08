# Kit Oficial `ask64` — NAMASTREZE (Monge Zen em Lótus + Stand Guerreiro Azul estilo JoJo, 64 Poses)

> **Identidade & Estilo de Luta:** Estilo **JoJo Stand na mesma célula** (`ask64` — 64 poses, sem Reveal):
> - **NAMASTREZE (corpo físico, sempre em posição de Lótus levitando!):** jovem brasileiro barbudo com coque samurai (*man bun*), pele bronzeada, expressão zen serena (olhos fechados ou sorriso calmo), camiseta **amarela com gola verde**, **manto/túnica vermelha** drapada sobre o ombro esquerdo e calça vermelha dobrada em lótus, **colar de contas de madeira (japamala)** no pescoço, mãos juntas em **Namastê**.
> - **STAND GUERREIRO AZUL (espírito astral estilo *JoJo's Bizarre Adventure* / *Star Platinum*):** guerreiro espiritual musculoso **azul-ciano brilhante (`#38b6ff` / `#0d4a8a`)** com a mesma barba, coque samurai, contas astrais e olhos brancos brilhantes ferozes, emergindo das costas do Namastreze para desferir TODOS os socos, chutes, bloqueios e *smear frames* enquanto o Namastreze permanece sereno em Lótus!
> **Referência Visual Obrigatória na Folha 1:** anexar `assets/namastreze-closeup.webp` e `assets/namastreze-explode.webp`.
> **Referência Visual Obrigatória nas Folhas 2, 3 e 4:** anexar a **Folha 1 (`namastreze-sheet-1`)** gerada abaixo para travar altura, proporções, cores e traço 100% idênticos!
> **Recorte oficial (`--protect-white` obrigatório por causa dos olhos brancos e reflexos ciano):**
> `python3 tools/slice_clean_sheet.py <arquivo> assets/sprites/namastreze-sheet-<1|2|3|4>.webp --layout ask1|ask2p|ask3k|ask4 [--ref-h <REF_H>] --protect-white`

---

## Prompt 1 — Folha 1 (`ask1`: Base Levitando em Lótus, Deslize 4 Fases, Defesas com Stand, Dashes, Pulo 3 Estados & Vitória `LULYSTÊ!`)

*(Anexe **`assets/namastreze-closeup.webp`** e **`assets/namastreze-explode.webp`**! Proporção **1:1 quadrada**)*

```text
Create SHEET 1 (a crisp 4x4 2D fighting game sprite sheet — 16 distinct full-body poses arranged cleanly in 4 rows by 4 columns) of the EXACT Brazilian zen-monk fighter ("Namastreze") and his glowing cyan-blue astral Stand warrior from the attached reference images!

CHARACTER IDENTITY & EXACT OUTFIT (IDENTICAL ACROSS ALL 16 CELLS):
- NAMASTREZE (physical body, ALWAYS floating/levitating in crossed-leg LOTUS meditation pose!): Bearded Brazilian man with dark hair tied in a topknot man-bun, serene peaceful expression (calm smile or closed meditating eyes), bright YELLOW t-shirt with GREEN collar trim, crimson-RED monk robe draped over his left shoulder and matching red lotus trousers, brown wooden prayer bead necklace (japamala), bare feet tucked in lotus pose, hands pressed together in Namaste prayer.
- ASTRAL BLUE STAND WARRIOR (appears behind him on guards and Victory, and attacks for him on combat sheets): Muscular translucent-looking cyan-blue spirit warrior (#38b6ff / #0d4a8a) with the same beard and topknot man-bun, glowing white eyes, fierce heroic expression, bold comic ink outlines.

ART STYLE & ANIMATION PRINCIPLES ("The Animator's Survival Kit" x Fiona Staples / JoJo's Bizarre Adventure / Capcom / Darkstalkers):
- Crisp comic-book ink & vibrant 2-tone cel-shading in the style of Fiona Staples mixed with classic Capcom / Darkstalkers / JoJo Heritage for the Future 2D arcade sprites.
- BOLD CLEAN DARK COMIC OUTER CONTOUR OUTLINES around the entire character silhouette (never thin sketchy lines), vivid cel colors, clean readable shapes.
- Strictly follow Richard Williams' "The Animator's Survival Kit": smooth meditative levitation rise-and-fall, clear C/S lines of action, and lively overlapping action on the draped red robe folds and wooden bead necklace!
- EVERY SINGLE POSE faces RIGHT, full body with generous empty white padding inside each invisible grid cell so neighboring poses NEVER touch or clip.
- Pure flat solid #FFFFFF white background. NO grid lines, NO borders, NO frames, NO floor shadows, NO ground ovals, NO text, NO numbers, NO floating ghosts, NO sparks, NO glowing background auras!

EXACT 4x4 GRID LAYOUT (left to right, top to bottom):
Row 1 (3-State Zen Lotus Levitation Idle + Low Lotus Crouch):
1. IDLE HIGH: Namastreze levitating peacefully upright in lotus pose facing right — hands in Namaste prayer, calm zen smile, robe folds gently drifting.
2. IDLE MID: Mid-breath levitation breakdown — floating slightly lower, shoulders relaxed, wooden beads swaying softly.
3. IDLE LOW: Lowest zen levitation dip — centered and poised in lotus pose, red robe settling softly around knees.
4. CROUCH: Low grounded lotus meditation — Namastreze sitting/hovering very close to the ground in compact lotus pose, hands folded low in serene focus.

Row 2 (Richard Williams 4-Phase Zen Levitation Glide Cycle — clear rhythmic bob):
5. WALK CONTACT: Gliding forward-right in lotus pose leaning slightly forward, red robe and prayer beads trailing behind.
6. WALK DOWN: Smooth levitation glide dipping slightly lower while drifting forward-right, eyes serenely half-closed.
7. WALK PASSING: Upright floating glide passing forward-right, robe billowing gently behind.
8. WALK UP: Rising lightly at the peak of the zen glide, chest lifted peacefully forward-right.

Row 3 (Stand Warrior Guards & Mystic Levitation Dashes):
9. STANDING GUARD: Namastreze stays completely calm in lotus pose while his CYAN-BLUE ASTRAL STAND WARRIOR manifests directly in front/around him crossing massive muscular blue forearms like a protective shield!
10. CROUCHING GUARD: Namastreze tucked low in lotus pose while his CYAN-BLUE ASTRAL STAND WARRIOR crouches closely around him shielding him with giant crossed blue forearms!
11. FORWARD DASH: Explosive forward-right mystic levitation zoom! Namastreze tilted sharply forward in lotus pose streaking right with his red robe and prayer beads whipping straight back!
12. BACKDASH: Agile mystic glide backward — Namastreze leaning back smoothly in lotus pose retreating left while keeping calm Namaste hands facing right.

Row 4 (3-State Mystic Jump + Iconic "LULYSTÊ!" Victory):
13. JUMP ANTICIPATION / LANDING SQUASH: Compact coiled low lotus pose compressing downward with robe bunched up ready to launch skyward.
14. SPIN JUMP BALL: Tightly tucked compact round mid-air lotus meditation sphere — Namastreze curled cleanly into ONE compact spinning round silhouette wrapped in his red robe (designed to rotate 360 degrees!).
15. AIRBORNE JUMP APEX: Classic serene mid-air lotus apex facing right — floating effortlessly high with hands in Namaste prayer.
16. VICTORY POSE ("LULYSTÊ!"): Serene triumphant victory stance facing forward-right — Namastreze floating peacefully in lotus pose with a warm beaming zen smile and hands pressed in Namaste, while his CYAN-BLUE ASTRAL STAND WARRIOR towers proudly behind him smiling and raising his right hand making a bold "L" sign!
```

---

## Prompt 2 — Folha 2 (`ask2p`: SOCOS DO STAND GUERREIRO AZUL `LP ≠ MP ≠ HP` + Agachados + Uppercut Astral + `SP` + Aéreo Médio — com *Smear Frames*!)

*(OBRIGATÓRIO: Anexar a **Folha 1 (`namastreze-sheet-1`)** gerada acima! Proporção **1:1 quadrada**)*

```text
Create SHEET 2 (a matching 4x4 2D fighting game sprite sheet — 16 full-body JOJO-STYLE ASTRAL STAND PUNCH poses) for the EXACT SAME zen monk ("Namastreze": bearded Brazilian man with topknot man-bun, yellow t-shirt with green collar, red robe, wooden prayer beads, ALWAYS floating calmly in lotus pose) AND his muscular CYAN-BLUE ASTRAL STAND WARRIOR (#38b6ff / #0d4a8a, same beard/topknot, glowing white eyes) from the attached Sheet 1 reference (identical proportions, colors, bold dark comic outlines, and Fiona Staples / Capcom / JoJo cel-shaded style).

JOJO STAND COMBAT & HAND-INKED 2D SMEAR FRAMES ("The Animator's Survival Kit" x JoJo x Darkstalkers):
- In EVERY attack cell, NAMASTREZE stays serenely floating in lotus pose (calmly shifting his hands or tilting his head) while his CYAN-BLUE ASTRAL STAND WARRIOR bursts out from behind his back to throw ALL the punches!
- STRICTLY SEPARATE LP vs MP vs HP silhouettes!
  * LP (Light Punch): Stand Warrior snaps a lightning-fast astral jab!
  * MP (Medium Punch): Stand Warrior whips a wide sweeping astral hook / backfist with a curved 2D inked cyan-and-black motion-smear arc!
  * HP (Heavy Punch): MASSIVE JoJo / Darkstalkers elastic astral straight punch stretching far forward with an OVERSIZED foreshortened cyan-blue fist (1.6x larger!) and dramatic inked smear trail!
- Full body in EVERY cell, facing RIGHT, generous empty white padding inside each invisible cell, exact same character scale as Sheet 1.
- Pure flat solid #FFFFFF white background. NO grid lines, NO borders, NO floor shadows, NO text, NO numbers, NO incense sticks, NO fire, NO ghosts, NO energy balls!

EXACT 4x4 GRID LAYOUT (left to right, top to bottom):
Row 1 (LIGHT PUNCH LP — Stand Fast Astral Jab + Crouching LP):
1. LP ANTICIPATION: Namastreze calm in lotus pose; Blue Stand Warrior emerging behind him cocking its lead blue fist near its chin.
2. LP SMEAR (STAND FAST JAB): Blue Stand Warrior snapping a blistering straight horizontal astral jab forward-right with a crisp hand-inked motion-smear streak while Namastreze meditates calmly!
3. LP FOLLOW-THROUGH: Blue Stand Warrior snapping its fist cleanly back into tight guard behind lotus Namastreze.
4. CROUCHING LP (LOW ASTRAL JAB): Namastreze hovering low in lotus pose while his Blue Stand Warrior leans low throwing a quick horizontal low jab right with a crisp smear.

Row 2 (MEDIUM PUNCH MP — Stand Sweeping Astral Hook + Crouching HP):
5. MP ANTICIPATION: Blue Stand Warrior twisting its muscular cyan torso back behind lotus Namastreze, loading a heavy right hook.
6. MP SMEAR (STAND SWEEPING HOOK): Blue Stand Warrior slashing a wide horizontal astral hook forward-right with a bold curved 2D inked motion-smear arc!
7. MP FOLLOW-THROUGH: Blue Stand Warrior finishing its rotational follow-through cleanly behind serene lotus Namastreze.
8. CROUCHING HP (LOW RISING ASTRAL UPPER): Namastreze hovering low in lotus pose while his Blue Stand Warrior drives an oversized upward-right astral uppercut fist with a crisp curved inked smear arc!

Row 3 (HEAVY PUNCH HP — Giant JoJo Elastic Astral Smash + Launcher Anticipation):
9. HP ANTICIPATION (SLINGSHOT WIND-UP): Blue Stand Warrior coiling far back behind Namastreze, pulling a massive cyan fist far behind its back ready to launch!
10. HP EXTREME (GIANT ELASTIC ASTRAL CROSS!): Spectacular JoJo / Darkstalkers impact extreme — Blue Stand Warrior lunging forward past calm lotus Namastreze with arm stretched dramatically long into an OVERSIZED foreshortened cyan-blue fist (1.6x larger!) and thick inked smear trail!
11. HP FOLLOW-THROUGH: Blue Stand Warrior recoiling smoothly back behind balanced lotus Namastreze.
12. LAUNCHER ANTICIPATION (COILED STAND SQUASH): Namastreze dipping low in lotus pose while his Blue Stand Warrior crouches deep behind him cocking a massive blue fist low near the floor ready to rocket skyward!

Row 4 (Skyrocketing Astral Uppercut + Empty-Air SP Zen Palm Thrust + Air MP):
13. LAUNCHER EXTREME (SKYROCKETING ASTRAL UPPERCUT): Blue Stand Warrior erupting vertically upward behind lotus Namastreze with an oversized cyan fist punching straight up to the sky + crisp vertical inked motion-smear!
14. SP CHARGE (ZEN PALM COIL): Namastreze drawing both open palms calmly back near his chest in lotus pose while his Blue Stand Warrior coils its palms behind him.
15. SP RELEASE (EMPTY-AIR ZEN PALM THRUST): Namastreze calmly extending one open palm forward-right while his Blue Stand Warrior thrusts both open palms forward-right with crisp motion-smears and COMPLETELY EMPTY WHITE AIR in front of them (NO incense, NO fire, NO fireball, NO glow!).
16. AIR MP SMEAR (MID-AIR DOWNWARD ASTRAL HOOK): Namastreze floating calmly mid-air in lotus pose while his Blue Stand Warrior slashes a fierce diagonal downward-right punch with a bold curved 2D inked smear arc!
```

---

## Prompt 3 — Folha 3 (`ask3k`: CHUTES DO STAND GUERREIRO AZUL `LK ≠ MK ≠ HK` em 4 Quadros + Rasteira 3 Estados + Joelhada Astral — com *Smear Frames*!)

*(OBRIGATÓRIO: Anexar a **Folha 1 (`namastreze-sheet-1`)** gerada acima! Proporção **1:1 quadrada**)*

```text
Create SHEET 3 (a matching 4x4 2D fighting game sprite sheet — 16 full-body JOJO-STYLE ASTRAL STAND KICK & SWEEP poses) for the EXACT SAME zen monk ("Namastreze": bearded Brazilian man with topknot, yellow t-shirt with green collar, red robe, wooden prayer beads, ALWAYS floating calmly in lotus pose) AND his muscular CYAN-BLUE ASTRAL STAND WARRIOR (#38b6ff / #0d4a8a, same beard/topknot, glowing white eyes) from the attached Sheet 1 reference (identical proportions, colors, bold dark comic outlines, and Fiona Staples / Capcom / JoJo cel-shaded style).

STRICT STAND KICK SEPARATION & 2D SMEAR FRAMES:
- In EVERY cell, NAMASTREZE stays serenely floating in lotus pose while his CYAN-BLUE ASTRAL STAND WARRIOR manifests full spectral legs to deliver ALL the kicks and sweeps!
- STRICTLY SEPARATE LK vs MK vs HK silhouettes!
  * LK (Light Kick): Stand Warrior snaps a fast low shin kick!
  * MK (Medium Kick): Stand Warrior whips a sharp chest-height astral roundhouse kick with curved motion-smear!
  * HK (Heavy Kick — 4-Frame Showcase!): Spectacular Stand Warrior rising high kick with a dedicated upward leg SMEAR FRAME and an OVERSIZED foreshortened cyan-blue foot (1.6x larger!) at impact!
  * LOW SWEEP (3 States): Stand Warrior sliding an extended spectral sweep along the floor with wide horizontal smear!
- Full body in EVERY cell, facing RIGHT, generous empty white padding inside each invisible cell, exact same character scale as Sheet 1.
- Pure flat solid #FFFFFF white background. NO grid lines, NO borders, NO floor shadows, NO text, NO numbers, NO sparks, NO energy effects!

EXACT 4x4 GRID LAYOUT (left to right, top to bottom):
Row 1 (LIGHT KICK LK — Stand Fast Low Kick + Crouching LK):
1. LK CHAMBER: Namastreze serene in lotus pose; Blue Stand Warrior rising beside/behind him lifting its front knee low.
2. LK SMEAR (STAND FAST LOW KICK): Blue Stand Warrior snapping a quick low kick forward-right at shin height with a short crisp inked smear!
3. LK FOLLOW-THROUGH: Blue Stand Warrior stepping smoothly back behind calm lotus Namastreze.
4. CROUCHING LK (LOW ASTRAL FOOT POKE): Namastreze hovering low in lotus pose while his Blue Stand Warrior extends a quick low foot poke skimming just above the ground with a crisp smear.

Row 2 (MEDIUM KICK MK — Stand Astral Roundhouse + Distinct Air MK):
5. MK CHAMBER: Blue Stand Warrior pivoting cleanly behind lotus Namastreze, lifting its kicking knee high near chest.
6. MK SMEAR (STAND CHEST-HEIGHT ROUNDHOUSE): Blue Stand Warrior whipping a fierce chest-height horizontal kick forward-right with a bold curved 2D inked motion-smear!
7. MK FOLLOW-THROUGH: Blue Stand Warrior swinging its leg cleanly back down behind calm lotus Namastreze.
8. AIR MK SMEAR (MID-AIR ASTRAL CRESCENT KICK): Namastreze floating calmly mid-air in lotus pose while his Blue Stand Warrior whips a sweeping crescent kick forward-right with a crisp curved inked smear arc!

Row 3 (HEAVY KICK HK — 4-Frame Darkstalkers/JoJo Giant Rising Astral Kick!):
9. HK ANTICIPATION (DEEP COIL): Blue Stand Warrior pivoting hips far back behind lotus Namastreze, loading its kicking leg low ready to whip skyward!
10. HK SMEAR (RISING ASTRAL LEG IN PURE 2D VULTO!): Dynamic intermediate SMEAR FRAME — Blue Stand Warrior's kicking leg sweeping diagonally upward from the floor in a huge curved hand-inked cyan-and-black motion-smear arc!
11. HK EXTREME (OVERSIZED SKY-HIGH ASTRAL KICK!): Spectacular elastic climax — Blue Stand Warrior blasting its kicking leg diagonally sky-high toward the upper-right with an OVERSIZED foreshortened cyan foot (1.6x larger!) while Namastreze meditates calmly below!
12. HK FOLLOW-THROUGH: Blue Stand Warrior landing smoothly back behind serene lotus Namastreze.

Row 4 (Elastic Stand Low Sweep in 3 States + Flying Astral Knee):
13. SWEEP ANTICIPATION (LOW COIL): Namastreze hovering ultra-low in lotus pose while his Blue Stand Warrior coils low behind him ready to sweep.
14. SWEEP EXTREME (EXTENDED ASTRAL FLOOR SWEEP): Explosive low extended floor-sweep — Blue Stand Warrior sliding its spectral leg far right along the ground line with an oversized cyan foot and wide horizontal inked 2D smear!
15. SWEEP FOLLOW-THROUGH: Springy pull-back snapping the Blue Stand Warrior cleanly back behind low lotus Namastreze.
16. FLYING ASTRAL KNEE: Explosive lunging forward-right flying knee strike — Namastreze gliding calmly in lotus pose while his Blue Stand Warrior rockets forward driving an oversized cyan knee like a ram!
```

---

## Prompt 4 — Folha 4 (`ask4`: Combos Aéreos do Stand, Pose Épica `★ ABRE O SIGILO`, Dor, Juggle & Queda/Levantar)

*(OBRIGATÓRIO: Anexar a **Folha 1 (`namastreze-sheet-1`)** gerada acima! Proporção **1:1 quadrada**)*

```text
Create SHEET 4 (a matching 4x4 2D fighting game sprite sheet — 16 full-body AERIAL STAND COMBOS, heroic "ABRE O SIGILO!!" Super Pose, and hilarious elastic hit/knockdown reactions) for the EXACT SAME zen monk ("Namastreze": bearded Brazilian man with topknot, yellow t-shirt with green collar, red robe, wooden prayer beads, lotus pose) AND his muscular CYAN-BLUE ASTRAL STAND WARRIOR (#38b6ff / #0d4a8a, same beard/topknot, glowing white eyes) from the attached Sheet 1 reference (identical proportions, colors, bold dark comic outlines, and Fiona Staples / Capcom / JoJo cel-shaded style).

PLASTICITY, SMEAR FRAMES & CARTOON CONTRAST ("The Animator's Survival Kit" x JoJo x Darkstalkers):
- On aerial attacks, Namastreze stays hilariously calm in lotus pose while his Blue Stand Warrior unleashes fierce smeared strikes!
- On HIT / KNOCKDOWN reactions, Namastreze finally loses his zen composure with hilarious expressive cartoon shock (Stand vanishes when hit)!
- Full body in EVERY cell, facing RIGHT (except grounded knockdown naturally along the bottom ground line), generous empty white padding inside each invisible cell, exact same character scale as Sheet 1.
- Pure flat solid #FFFFFF white background. NO grid lines, NO borders, NO floor shadows, NO text, NO numbers, NO floating ghosts, NO sparks, NO energy beams!

EXACT 4x4 GRID LAYOUT (left to right, top to bottom):
Row 1 (Aerial Stand Punches — Air LP -> Double Astral Hammer Slam):
1. AIR PUNCH ANTICIPATION: Namastreze floating calmly mid-air in lotus pose; Blue Stand Warrior behind him cocking its fist ready to jab.
2. AIR LP SMEAR (MID-AIR STAND JAB): Blue Stand Warrior snapping a blistering horizontal mid-air jab forward-right with a crisp hand-inked 2D smear!
3. AIR SLAM ANTICIPATION (DOUBLE-FIST OVERHEAD ARCH): Blue Stand Warrior arching dramatically backward above lotus Namastreze raising BOTH massive cyan fists clasped high overhead!
4. AIR SLAM IMPACT (DOUBLE ASTRAL HAMMER SLAM): Explosive downward double-fist smash by the Blue Stand Warrior sweeping downward with a bold curved inked 2D smear arc!

Row 2 (Aerial Stand Kicks with Smears):
5. AIR KICK CHAMBER: Namastreze calm mid-air in lotus pose while his Blue Stand Warrior tucks its legs ready to kick.
6. FLYING SIDE KICK (ASTRAL EXTENDED VOADORA): Iconic Capcom extended horizontal flying side kick — Blue Stand Warrior stretching far right past lotus Namastreze with an OVERSIZED foreshortened cyan foot and sleek horizontal smear!
7. ACROBATIC DIVE KICK: Sleek stretched diagonal downward-right diving kick by the Blue Stand Warrior aimed toward the lower-right corner with oversized leading cyan foot and bold motion lines!
8. AIR SPINNING HURRICANE KICK: Spectacular mid-air horizontal spinning vortex — Namastreze spinning serenely in lotus pose while his Blue Stand Warrior kicks horizontally around him in a clean circular hand-inked 2D motion-smear vortex!

Row 3 (Air SP, Heroic Super Pose "ABRE O SIGILO!!" & Cartoon Hit Reactions):
9. AIR SP RELEASE: Mid-air zen palm thrust — Namastreze extending his open palm while his Blue Stand Warrior thrusts both palms forward-right with crisp motion-smears and COMPLETELY EMPTY WHITE AIR in front (NO incense, NO fire!).
10. SUPER POSE ("ABRE O SIGILO!!" AWAKENING): Heroic dramatic grounded/levitating stance facing forward-right — Namastreze floating high in lotus pose with glowing white-cyan eyes and hands pressed in Namaste, while his GIANT CYAN-BLUE ASTRAL STAND WARRIOR towers fiercely behind him roaring with fists clenched! (Pure solid white background — NO ghosts, NO lightning!)
11. HIT HIGH (ZEN BROKEN SNAP BACK): Hilarious cartoon recoil — Namastreze jolted far backward in an exaggerated elastic C-curve with wide startled eyes and mouth open, still half-crossed in lotus pose, prayer beads flying forward! (NO Stand!)
12. HIT LOW (BOOMERANG GUT CRUNCH): Expressive cartoon body-blow reaction — Namastreze folded sharply forward clutching his stomach with scrunched > < eyes! (NO Stand!)

Row 4 (Elastic Juggle, Flat Knockdown, Cartoon Bounce & Zen Getup):
13. AIR HIT LAUNCHED (CARTOON JUGGLE): Namastreze tumbled backward upside-down mid-air in an exaggerated arched juggle curve, bare feet and arms flung upward helplessly! (NO Stand!)
14. KNOCKDOWN FLAT: Namastreze lying completely flat and squashed on his back cleanly along the bottom ground line, topknot and bare feet resting horizontally! (NO Stand!)
15. KNOCKDOWN BOUNCE: Namastreze bouncing slightly up off the ground in a lively cartoon rebound jolt, back arched upward and heels popping off the floor! (NO Stand!)
16. GETUP RISE: Namastreze springing gracefully back up off the floor, effortlessly folding his legs back into floating lotus pose with a serene smile and Namaste hands!
```
