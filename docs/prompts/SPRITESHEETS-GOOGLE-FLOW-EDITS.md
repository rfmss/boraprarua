# Guia de Prompts: Spritesheets (`ask64`) + Edits Cinematográficos no Google Flow

> **Desenvolvido por `@xrafamass`** • Baseado na [`BIBLIA-SPRITES-ANIMACAO.md`](../BIBLIA-SPRITES-ANIMACAO.md)  
> **Objetivo:** gerar novas folhas de sprites 100% fiéis ao padrão ouro `ask64` do *Bora Pra Rua* e transformar personagens, cenários e o logo animado em **edits cinematográficos de 6–15s no Google Flow (Veo / Imagen / Ingredients-to-Video)**!

---

## Parte 1 — Prompt Master de Spritesheets (`ask64` • 4 Folhas `4×4` = 64 Poses)

> **Regras Sagradas (nunca quebrar):**
> 1. **Lutadores principais:** SEMPRE com **contorno preto grosso de HQ** (*bold black comic ink outline*).
> 2. **Projéteis, objetos, especiais, NPCs e cenários:** estilo pictórico **Fiona Staples SEM contorno preto grosso**.
> 3. **NUNCA** escrever a palavra `"Tatsumaki"` no prompt (use *"spinning hurricane kick"*).
> 4. **Fundo branco puro (`#FFFFFF`)** uniforme, zero grade visível, zero texto/rótulo, **sempre anexar a Folha 1 como referência visual** ao gerar as Folhas 2, 3 e 4 (e nos dois atos do Reveal!).
> 5. Recortar sempre via `tools/slice_clean_sheet.py` travando o mesmo `--ref-h` da Folha 1 nas Folhas 2–4.

### Folha 1 — Base, Caminhada 4 Fases, Pulo, Especial & Vitória (`--layout ask1`)
```text
Clean 4x4 2D fighting game sprite sheet (16 evenly spaced poses, 4 columns x 4 rows) on a PURE FLAT SOLID WHITE #FFFFFF BACKGROUND with NO grid lines, NO borders, NO text, NO numbers, NO ground shadows.

Character: [DESCREVA AQUI O LUTADOR — etnia, idade, físico, rosto, roupa icônica, estilo marcial / personalidade brasileira].
Art Style: Vibrant 1990s Capcom arcade fighting game × Darkstalkers × Fiona Staples comic book art, BOLD CRISP BLACK INK OUTLINE around the entire character silhouette, lively cel-shading, expressive cartoon elasticity and dynamic hand-drawn motion smear arcs. Consistent character height and proportions across all 16 poses, facing RIGHT.

Row 1 (Idle breathing 3-frame loop + Crouch):
1. Neutral fighting stance idle (relaxed guard, knees slightly bent)
2. Idle breath inhale (chest lifted, fists slightly raised, subtle cloth/hair overlap)
3. Idle breath exhale (weight settled lower, dynamic ready bounce)
4. Deep compact crouch guard ready pose

Row 2 (4-phase Walk Cycle — Animator's Survival Kit):
5. Walk Contact (front heel touching, back toe pushing, arms swinging opposite)
6. Walk Down (weight absorbing low, front knee bent)
7. Walk Passing (back leg passing forward under body, torso tall)
8. Walk Up (push-off peak, high energy bounce)

Row 3 (Movement & Defense):
9. Forward dash sprint leaning sharply forward with speed smear lines
10. Backdash evasive hop leaning back
11. Standing block guard (arms crossed shielding face, firm stance)
12. Crouching block guard (compact tucked shield)

Row 4 (Jump, Special Pose, Reveal/Signature & Victory):
13. Rising jump tuck pose (knees bent upward, energetic lift)
14. Spinning aerial roll ball/tuck pose with circular motion smear arc
15. Epic signature Special activation pose (power aura / dramatic gesture facing viewer/right)
16. Charismatic Victory celebration pose (big triumphant smile and iconic gesture)
```

### Folha 2 — Socos (`LP ≠ MP ≠ HP` + Agachados + `SP` • `--layout ask2p`)
*(Sempre anexar a **Folha 1** como referência!)*
```text
Using the EXACT same character design, proportions, outfit, colors, and bold black comic ink outline from the attached reference sprite sheet, generate Sheet 2 (Punches & Special Cast): clean 4x4 grid (16 poses) on PURE SOLID WHITE #FFFFFF BACKGROUND, NO grid lines, NO text, NO shadows, facing RIGHT. Include hand-drawn comic motion smear frames and elastic Fist exaggeration on extreme impact frames:

Row 1 (Light Punch LP & Medium Punch MP):
1. LP startup anticipation (lead shoulder coiled)
2. LP active fast straight jab with crisp small smear
3. MP startup wind-up (rear fist pulled back with torso twist)
4. MP active snappy cross punch with medium arc smear

Row 2 (Heavy Punch HP — 3 states + Crouch LP):
5. HP deep squash wind-up anticipation
6. HP EXTREME IMPACT punch with huge elastic 1.5x fist and dramatic comic smear arc
7. HP follow-through recoil with cloth/hair trailing overlap
8. Crouching Light Punch (fast low jab)

Row 3 (Crouching MP / HP Uppercut Launcher):
9. Crouching Medium Punch (snappy low hook)
10. Crouching Heavy Uppercut startup (coiled low)
11. Crouching Heavy Uppercut EXTREME soaring fist with upward vertical smear trail
12. Crouching Heavy Uppercut follow-through landing balance

Row 4 (Signature SP Cast & Follow-Through):
13. Special Projectile SP charge anticipation (hands drawn back — DO NOT draw floating projectile)
14. Special Projectile SP release thrust (hands pushed forward, wind/coat flaring — empty air ahead)
15. Rising anti-air dragon uppercut soaring high with fiery upward smear
16. Spinning hurricane attack mid-spin dynamic blur smear
```

### Folha 3 — Chutes (`LK ≠ MK ≠ HK` + Rasteira + 4-Frame `HK` • `--layout ask3k`)
*(Sempre anexar a **Folha 1** como referência!)*
```text
Using the EXACT same character design, proportions, outfit, colors, and bold black comic ink outline from the attached reference sprite sheet, generate Sheet 3 (Kicks): clean 4x4 grid (16 poses) on PURE SOLID WHITE #FFFFFF BACKGROUND, NO grid lines, NO text, NO shadows, facing RIGHT. Emphasize elastic shoe/leg exaggeration and crisp curved comic smear arcs:

Row 1 (Light Kick LK & Medium Kick MK):
1. LK startup knee lift
2. LK active snappy low shin kick
3. MK startup hip chamber
4. MK active crisp mid-height roundhouse kick with curved smear arc

Row 2 (Heavy Launcher Kick HK — 4 full frames!):
5. HK deep coiled low anticipation
6. HK explosive rising arc launch kick (huge sweeping upward smear crescent)
7. HK apex stretched elastic high kick with giant sneaker/foot exaggeration
8. HK stylish follow-through recoil

Row 3 (Crouching Kicks & Low Sweep):
9. Crouching Light Kick (quick low ankle poke)
10. Crouching Medium Kick (extended low slide kick)
11. Crouching Heavy Sweep wind-up low spin
12. Crouching Heavy Sweep EXTREME wide spinning floor sweep with sweeping circular dust/smear arc

Row 4 (Aerial / Dynamic Kicks):
13. Jumping Light Kick (compact angled air knee/kick)
14. Jumping Medium Kick (extended horizontal flying side kick)
15. Jumping Heavy Kick EXTREME downward dive kick with bold smear streak
16. Spinning hurricane kick mid-air extended leg blur
```

### Folha 4 — Aéreos, Reações de Dor Cartoon & Quedas (`--layout ask4`)
*(Sempre anexar a **Folha 1** como referência!)*
```text
Using the EXACT same character design, proportions, outfit, colors, and bold black comic ink outline from the attached reference sprite sheet, generate Sheet 4 (Aerial Punches, Hit Reactions & Knockdowns): clean 4x4 grid (16 poses) on PURE SOLID WHITE #FFFFFF BACKGROUND, NO grid lines, NO text, NO shadows, facing RIGHT:

Row 1 (Aerial Punches & Air SP):
1. Jumping Light Punch (fast angled air jab)
2. Jumping Medium Punch (downward air hook with smear)
3. Jumping Heavy Punch EXTREME slamming double-fist or elastic downward smash with bold smear
4. Mid-air Special SP cast thrust (empty air ahead, no projectile)

Row 2 (Landing, Guard Recoil & Light Hit Reactions):
5. Heavy landing squash crouch absorption
6. Guard impact recoil sliding slightly back
7. Hit in head reaction (head snapped back, wide surprised comic eyes)
8. Hit in gut reaction (doubled over clutching stomach, expressive wince)

Row 3 (Juggle, Knockdown & Cartoon Bounce):
9. Launched spinning upward in air juggle (limbs flailing cartoon style)
10. Tumbling backward mid-air knockout arc
11. Hard floor impact bounce (classic cartoon squash slam on ground)
12. Flat knocked-down pose resting on back on floor

Row 4 (Getup & Extra Expressions):
13. Rising getup push-off from one knee
14. Dizzy/stunned comic wobble pose (swirling expression)
15. Dramatic Reveal transformation flash pose (breaking stance / clothes flaring dynamically)
16. Taunt / cheeky confident arcade pose
```

---

## Parte 2 — Fluxo Profissional no **Google Flow** (Veo / Ingredients-to-Video) para Criar Edits

O **Google Flow** brilha quando você sobe nossos **assets reais já prontos como "Ingredients" (Ingredientes)** ou como **Start/End Frames**, garantindo que os personagens, cenários e o logo saiam 100% fiéis ao jogo!

### Passo a Passo Rápido no Google Flow
1. Abra o **Google Flow** e crie um projeto `Bora Pra Rua — Edits Beta`.
2. Escolha a proporção **9:16 (Vertical — Reels/TikTok/Shorts)** ou **16:9 (X/YouTube)**.
3. Suba nos **Ingredients / Reference Frames**:
   - **Logo:** `assets/logo-bora-pra-rua.svg` (ou o PNG/GIF `media/logo-bora-pra-rua-animado.gif`)
   - **Personagens:** `assets/luly-closeup.webp`, `assets/fazol-closeup.webp`, `assets/fatima-closeup.webp`, `assets/mallipe-closeup.webp`, `assets/pyx-karamelo-closeup.webp`
   - **Cenários oficiais:** `assets/stage-paulista.webp`, `assets/stage-brasilia.webp`, `assets/stage-praia-nordeste.webp`, `assets/stage-quantico-ne.webp`, `assets/stage-barzinho.webp`
4. Use **Scene Builder** para encadear 2–3 planos de 4–6 segundos e finalize no CapCut/Flow misturando com nossos clipes reais em `media/combos/*.mp4` + áudio 8-bit (`assets/bgm/*.mp3`).

---

### 5 Prompts Prontos para Google Flow (Copiar e Colar)

#### Edit 1 — Abertura "Presente de Natal no Fliperama" (Ingredients: `assets/poster-bora-pra-rua.png` + `assets/stage-paulista.webp`)
> `Dynamic 2D comic-book and painterly animation matching the attached arcade poster style. Warm Brazilian living room at night lit by golden holiday string lights. A red gift box with a yellow ribbon trembles with cyan arcade sparks, bursts open in slow motion, and launches a glowing retro handheld console straight toward the camera. Seamless whip-zoom into the glowing screen transitioning into a vibrant sunset Avenida Paulista arcade arena. Bold ink outlines on foreground elements, crisp cel-shading, snappy 24fps anime pacing, zero text.`

#### Edit 2 — Boss Stage Quântico PB com Bobina de Tesla (Start Frame: `assets/stage-quantico-ne.webp` + Ingredient: `assets/luly-closeup.webp`)
> `High-energy 1990s Capcom anime arcade trailer shot inside the exact attached Brazilian quantum laboratory stage ("NORDESTE • BRASIL", "JOÃO PESSOA - PB", "100 QUBITS"). The central golden superconducting quantum chandelier powers up violently, unleashing exaggerated blazing cyan and golden Tesla coil lightning arcs snapping across the glass chamber and side pillars. Dramatic camera push-in with electric particles and comic speedlines swirling as the heroic bearded fighter steps into frame with a glowing triumphant aura. Crisp black comic ink outline on character, painterly sci-fi background, electric atmosphere.`

#### Edit 3 — Transformação Ao Vivo (Reveal) da Fátima na Praia do Nordeste (Ingredients: `assets/fatima-closeup.webp` + `assets/stage-praia-nordeste.webp`)
> `Cinematic 2D hand-drawn fighting game anime cut-in on the attached sunlit Northeastern Brazilian beach stage with emerald ocean, palm trees, and colorful jangadas. Close-up dramatic impact flash: the defiant Afghan woman in her flowing sky-blue cloak bursts outward in a swirl of glowing cyan wind ribbons, revealing her richly embroidered traditional dress and flowing dark hair catching the ocean breeze. Dynamic camera orbit from low angle, Fiona Staples painterly light with crisp black comic ink outlines, heroic joyful empowerment, zero text.`

#### Edit 4 — Dupla Mallipe + Megazord do PIX em Clipe Pop Anos 80 (Ingredients: `assets/mallipe-closeup.webp` + `assets/megazord-dog.webp` + `assets/stage-paulista.webp`)
> `Vibrant 1980s neon synthwave arcade anime sizzle shot over the attached sunset Avenida Paulista stage. A radiant retro couple on glowing pink-and-cyan roller skates spins under a shimmering disco ball scattering petals and neon sparkles, cutting rapidly to an emerald-and-gold robotic dog mecha landing heroically on a rooftop against fiery golden clouds. Crisp 1997 arcade cel-shading, bold black ink outlines, electric halftone flash transitions, pure pop-culture fun, no text.`

#### Edit 5 — Transição de Encerramento com o Logo Animado (End Frame: `assets/og-bora-pra-rua.jpg`)
> `Snappy 3-second retro arcade outro animation. Explosive radial burst of golden stars, emerald sparks, and cyan comic speedlines converging from the edges of the frame to slam dynamically into the exact attached Bora Pra Rua arcade title card, with subtle electric lightning crackling along the red frame and a heroic flash glint across the logo. Clean 1997 Capcom arcade polish.`

---

### Dica de Edição Rápida (Edit Completo de 12–15s que Converte Muito!)
1. **0s–3s (Google Flow):** Edit 1 ou Edit 2 (gancho visual absurdo + Bobina de Tesla!).
2. **3s–11s (Gameplay Real):** cortes de 2s dos nossos arquivos em `media/combos/`:
   - `01-gostoso-paulista-fazol.mp4` (MASP + Especial `FAZ O L!!`)
   - `02-luly-brasilia-rampa.mp4` (Rampa de Brasília + Urna)
   - `03-fatima-praia-nordeste.mp4` (Praia do Nordeste + Reveal)
   - `04-boss-quantico-pb-tesla.mp4` (Quântico PB + Mallipe)
3. **11s–14s (Logo + CTA):** `media/logo-bora-pra-rua-animado.gif` ou `assets/poster-bora-pra-rua.png` + texto em tela **`GRÁTIS NO NAVEGADOR • RAFA.PRO.BR/BORAPRARUA • @XRAFAMASS`**.
