# Prompts de Mídias Raster Internas — Tema Isométrico 3D Sem Contorno

> Auditoria completa das artes raster internas exibidas dentro da tela do jogo e prompts em inglês prontos para copiar e colar.  
> Segue integralmente o [`docs/MANUAL-UI-TEMA-E-MIDIAS.md`](../MANUAL-UI-TEMA-E-MIDIAS.md) e a linguagem visual de `assets/logo-bora-pra-rua.webp` + `assets/ui/arrow-right.webp`.

---

## 1. Regras Obrigatórias para Todas as Gerações

- **Identidade Única (Logo 3D Isométrico Chapado):** blocos 3D extrudados em **3 faces sólidas sem contorno** (`Front` / `Right` / `Bottom`), tipografia condensada **vertical reta** (`Barlow Condensed` 900, sem itálico), zero gradientes, zero brilhos borrados e zero `#000000` / `#ffffff` absolutos:
  - **Vermelho:** `#FD0002` / `#D70101` / `#BE0000`
  - **Amarelo:** `#FED501` / `#F1B600` / `#DF9A00`
  - **Verde:** `#01B51E` / `#009A1F` / `#007F16`
  - **Azul:** `#0034D0` / `#002EB2` / `#002497`
  - **Off-White:** `#F6F7F2` / `#E2E5DE` / `#C4C9BF`
  - **Marinho (sombras/detalhes escuros apenas onde necessário):** `#0A142E`
- **Proibições Absolutas:** zero contorno preto/branco de HQ ao redor de letras, balões, placas ou ícones; zero raios elétricos, *starbursts*, *halftones* ou poluição luminosa; zero logotipos/marcas comerciais (tênis sem *swoosh*!).
- **Fundo & Auditoria Pós-Geração:** gerar com **fundo transparente real (RGBA)** (ou fundo sólido puro `#FFFFFF` limpo apenas se a ferramenta não exportar alpha, para recorte posterior sem xadrez). Antes de subir no repo, salvar em `.webp` RGBA e auditar visualmente cada célula sobre fundo `#123c42` garantindo zero serrilhado e zero vazamento entre células.

---

## 2. Resultado da Auditoria das Mídias Internas

| Asset | Grade / Tamanho Atual | Status | Diagnóstico |
|---|---|---|---|
| `assets/vfx/quebra-tudo-4x3.webp` | `4×3` (`1280×720`) | **REFAZER** | Letras com contorno preto HQ, degradê amarelo-laranja e muitos raios elétricos amarelos. |
| `assets/vfx/ko-word-4x4.webp` | `4×4` (`1536×1152`) | **SIMPLIFICAR** | Já usa os blocos 3D do logo, mas está poluído com *starburst* radial e raios ciano excessivos. |
| `assets/explode/explode-word-sheet.webp` | `4×4` (`1600×900`) | **REFAZER** | Tipografia HQ inclinada com contorno escuro, degradê e tempestade de raios azuis/ciano. |
| `assets/ui/mary-phone-7x2.webp` | `7×2` (`1344×384`) | **REFAZER** | Celular com contorno preto HQ + nuvem denteada `"POP!"` + balão preto grosso na Mary. |
| `assets/ui/guide-icons-sheet.webp` | `4×10` (`576×960`) | **REFAZER** | Mistura ícones HQ com contorno escuro + tênis com *swoosh* estilo Nike + raios/faíscas pesadas. |
| `assets/ui/ico-*.webp` (17 arquivos) | Ícones soltos (`~128px`) | **REFAZER** | Família fora do padrão limpo de `assets/ui/arrow-{up,down,left,right,chain}.webp`. |
| `assets/logo-bora-pra-rua.webp`, `assets/ui/arrow-*.webp`, `assets/ui/ta-ferrado-pop.webp`, `assets/ui/pyx-lie-4x4.webp` | — | **PRESERVAR** | Já seguem o cânone ou são personagens/elementos preservados. |

---

## 3. Prompts Prontos para Copiar e Colar

### 3.1 `assets/vfx/quebra-tudo-4x3.webp` — Banner **"QUEBRA TUDO!!"** (`4×3`, `1280×720`)

- **Destino:** `assets/vfx/quebra-tudo-4x3.webp`
- **Grade / Dimensão:** `4 colunas × 3 linhas` (`12` quadros), `1280×720` (`16:9`, cada célula `320×240`).
- **Uso no código (`src/renderer.js`):** quadros `0..4` = impacto firme com micro-tremor; quadros `5..11` = blocos quebrando e estilhaçando em cubos geométricos limpos.

> ```text
> A high-impact brutalist 4x3 arcade sprite sheet (4 columns, 3 rows, 12 equal grid cells, total size 1280x720, 16:9 aspect ratio, 320x240 per cell) on a pure transparent RGBA background (NO checkerboard, NO solid background, NO grid lines) for the violent fighting-game combo-breaker callout "QUEBRA TUDO!!" evolved from the flat 3D extruded geometric DNA of the Bora Pra Rua logo — pushed to aggressive architectural brutality (Persona 5 x Constructivist x Killer Instinct energy, NOT cute toy blocks!).
>
> VISUAL STYLE & GEOMETRY:
> - Extreme aggressive architectural 3D geometry: deep dramatic perspective extrusion (3x deeper beveled monolith depth plunging into deep navy #0A142E shadow planes), hard razor-sharp 15-degree upward slash tilt, sharp acute angles, sheared diagonal fault lines, and kinetic triangular shock-blades.
> - Strict flat-shaded solid planes (ZERO black comic outlines, ZERO gradients, ZERO blurry glow, ZERO lightning bolts, ZERO rounded toy-like edges).
> - High-contrast brutalist palette from the Bora Pra Rua logo: Razor Crimson Red (#FD0002 / #D70101 / #BE0000), Toxic Arcade Green (#01B51E / #009A1F / #007F16), Flash Gold (#FED501 / #F1B600 / #DF9A00), Deep Abyssal Navy (#0A142E for razor-sharp structural crevices and cast shadow wedges), and Crisp Off-White (#F6F7F2).
> - Typography: Ultra-heavy, razor-sharp upright condensed sans-serif ("QUEBRA" carved into a jagged green monolith slab slammed tightly above an oversized crimson "TUDO!!" slab), brutal tight kerning, aggressive wedge cuts across the slab corners — zero childish bounce, pure lethal fighting-game impact.
> - Every cell stays strictly inside its 320x240 slot with clean transparent margin and zero bleed into neighbor cells (verified clean against dark #123c42 background).
>
> FRAME-BY-FRAME VIOLENT SHATTER ANIMATION (left-to-right, top-to-bottom):
> - Frames 0-1 (Row 1 Col 1-2): Colossal foreshortened "QUEBRA TUDO!!" monolith SLAMS forward into the camera with extreme 3D depth extrusion and razor-sharp golden/off-white diagonal impact wedges shooting off the corners.
> - Frames 2-4 (Row 1 Col 3-4, Row 2 Col 1): Violent tectonic fault-line shear — jagged razor-sharp diagonal cracks in #0A142E and #FED501 slice cleanly through both slabs as the two halves violently offset and torque apart along a slashing diagonal plane!
> - Frames 5-7 (Row 2 Col 2-4): LETHAL GEOMETRIC SHATTER — instead of cute little cubes, the slabs violently rip apart into razor-sharp dagger-shaped 3D shards, needle-like triangular monolith splinters, sheared letter fragments, and slashing golden/crimson geometric wedges tearing outward at supersonic velocity!
> - Frames 8-11 (Row 3 Col 1-4): Sharp razor-thin triangular splinters and angular velocity shards streak violently outward toward the cell corners and snap out of existence by Frame 11.
> ```

---

### 3.2 `assets/vfx/ko-word-4x4.webp` — Banner **"K.O.!!"** (`4×4`, `1536×1152`)

- **Destino:** `assets/vfx/ko-word-4x4.webp`
- **Grade / Dimensão:** `4 colunas × 4 linhas` (`16` quadros em loop contínuo), `1536×1152` (`4:3`, cada célula `384×288`).
- **Uso no código (`src/renderer.js`):** loop contínuo `0..15` mantendo os blocos 3D do logo legíveis em todos os quadros, sem poluição de raios.

> ```text
> A clean 4x4 looping sprite sheet (4 columns, 4 rows, 16 equal grid cells, total size 1536x1152, 4:3 aspect ratio, 384x288 per cell) on a pure transparent RGBA background (NO checkerboard, NO solid background, NO grid lines) for the arcade victory callout "K.O.!!" in the exact flat 3D extruded isometric block style of the Bora Pra Rua logo.
>
> VISUAL STYLE:
> - Exact logo-derived 3D extruded isometric block cluster: thin green top block (#01B51E/#009A1F/#007F16), off-white star cube (#F6F7F2/#E2E5DE/#C4C9BF) with a flat red 5-point star, dominant red main block (#FD0002/#D70101/#BE0000) reading "K.O.!!" in bold upright condensed sans-serif off-white #F6F7F2 (NOT italic), yellow right cube (#FED501/#F1B600/#DF9A00) holding a crisp flat-illustrated Panama hat, bottom blue bar (#0034D0/#002EB2/#002497), and small green Brazil flag cube.
> - STRICTLY ZERO black ink outlines, ZERO radial starburst spikes, ZERO cyan/orange lightning bolts, ZERO fiery streaks, ZERO blurry glow.
> - Keep every frame crisp, centered inside its 384x288 cell with clear transparent padding and zero edge clipping (audited cleanly on dark #123c42 background).
>
> FRAME-BY-FRAME ANIMATION (smooth 16-frame seamless loop):
> - Frames 0-3: Crisp 3D block cluster settles with a subtle clean isometric depth pulse and a tiny flat geometric 4-point off-white glint sliding neatly across the red front face.
> - Frames 4-11: Gentle rhythmic 3D block micro-bounce (+3%/-2% scale) with small flat geometric yellow and off-white isometric diamond/square accent particles popping cleanly near the corners (no rays, no smoke, no lightning).
> - Frames 12-15: Smooth return to Frame 0 neutral isometric lock for a seamless loop.
> ```

---

### 3.3 `assets/explode/explode-word-sheet.webp` — Abertura **"EXPLODE!"** (`4×4`, `1600×900`)

- **Destino:** `assets/explode/explode-word-sheet.webp`
- **Grade / Dimensão:** `4 colunas × 4 linhas` (`16` quadros), `1600×900` (`16:9`, cada célula `400×225`).
- **Uso no código (`src/explode-director.js`):** quadros `0..2` = entrada/abertura; quadros `3..9` = **"EXPLODE!"** legível em destaque; quadros `10..15` = dissipação geométrica.

> ```text
> A high-impact brutalist 4x4 fighting-game finisher sprite sheet (4 columns, 4 rows, 16 equal grid cells, total size 1600x900, 16:9 aspect ratio, 400x225 per cell) on a pure transparent RGBA background (NO checkerboard, NO solid background, NO grid lines) for the lethal finisher callout "EXPLODE!" — pushing the flat 3D extruded geometric DNA of the Bora Pra Rua logo to extreme architectural violence (Persona 5 x Constructivist x Killer Instinct intensity, NOT playful toy blocks!).
>
> VISUAL STYLE & GEOMETRY:
> - Violent brutalist 3D geometry: razor-sharp acute angles, massive foreshortened architectural slabs with dramatic deep 3D perspective extrusion plunging into #0A142E deep-navy void planes, aggressive -14 degree diagonal thrust, jagged overlapping trapezoid armor plates, and knife-sharp geometric shock-wedges radiating from behind the text!
> - Strict flat-shaded solid color planes (ZERO black comic ink outlines, ZERO gradients, ZERO blurry neon glow, ZERO electric lightning squiggles, ZERO soft/rounded toy shapes).
> - Canonical Bora Pra Rua palette pushed to maximum lethal contrast: Dominant Crimson Red (#FD0002 / #D70101 / #BE0000), Piercing Gold (#FED501 / #F1B600 / #DF9A00), Deep Cobalt (#0034D0 / #002EB2 / #002497), Sharp Green (#01B51E / #009A1F / #007F16), Abyssal Navy (#0A142E structural shadow cuts), and Blinding Off-White (#F6F7F2).
> - Typography: Monumental, ultra-heavy condensed upright sans-serif "EXPLODE!" (Barlow Condensed 900 style, straight vertical letters, NOT italic) locked inside a brutalist angled crimson monolith flanked by colliding razor-sharp gold, blue, and green geometric prism blades.
> - Every frame stays strictly inside its 400x225 grid cell with clean transparent margin and zero edge clipping (verified clean on #123c42 background).
>
> FRAME-BY-FRAME VIOLENT DETONATION ANIMATION:
> - Frames 0-2 (Brutal Slam-In): Sharp triangular red, gold, blue, and green 3D monolith blades CRASH inward from opposite diagonals like hydraulic jaws with extreme perspective foreshortening, locking together in an explosive shock-diamond burst!
> - Frames 3-9 (Lethal Impact Hold): Colossal "EXPLODE!" crimson 3D monolith thrusting violently toward the camera at -14 degrees, framed by pulsating knife-sharp triangular geometric shock-blades, angled trapezoid shards, and razor #0A142E shadow slashes tearing behind it — aggressive micro-recoil and kinetic geometric spikes bursting from the core (zero lightning, zero smoke, pure lethal flat-3D geometry!).
> - Frames 10-15 (Supernova Geometric Detonation): Core fractures along brutal razor diagonal faults — the monolith violently blasts outward into dagger-sharp triangular 3D shards, sheared crimson/gold prism blades, and needle-thin kinetic splinters whipping outward to vanish cleanly by Frame 15!
> ```

---

### 3.4 `assets/ui/mary-phone-7x2.webp` — Chamada da Mary (`7×2`, `1344×384`)

- **Destino:** `assets/ui/mary-phone-7x2.webp`
- **Grade / Dimensão:** `7 colunas × 2 linhas` (`14` células quadradas), `1344×384` (cada célula `192×192`, `1:1`).
- **Uso no código (`styles/main.css` `.mary-phone-sprite`):**
  - **Linha 0 (`y = 0`), Cols `0..5`:** celular vibrando em loop rápido (6 quadros); **Col `6` vazia/transparente**.
  - **Linha 1 (`y = 192`), Cols `0..6`:** abertura limpa da chamada com o rosto da Mary em bloco isométrico sem contorno preto grosso nem nuvem denteada `"POP!"` (7 quadros).

> ```text
> A clean 7x2 UI sprite sheet (7 columns, 2 rows, 14 square cells of 192x192 each, total size 1344x384) on a pure transparent RGBA background (NO checkerboard, NO solid background, NO grid lines) in flat 3D isometric borderless UI style matching the Bora Pra Rua design language.
>
> VISUAL STYLE:
> - Clean flat-shaded 3D isometric UI smartphone (deep navy #0A142E / #0E1838 body, blue #0034D0/#002EB2 edge extrusion, bright cyan-off-white #F6F7F2 flat screen) and borderless 3D isometric call badge (#FED501/#F1B600/#DF9A00 or #01B51E/#009A1F/#007F16 flat extruded panel) showing a friendly stylized smiling young Brazilian woman with wavy brown hair and red-trim white shirt (Mary).
> - STRICTLY ZERO heavy black comic ink outlines around the phone or badge, ZERO jagged comic "POP!" burst cloud, ZERO round speech-bubble black ring, ZERO gradients, ZERO tiny noise speckles.
> - Each sprite centered inside its 192x192 cell with generous transparent margin and zero bleed across cells (clean against #123c42 background).
>
> EXACT ROW & COLUMN MAP:
> - Row 0, Cols 0 to 5 (6 ringing frames): Isometric flat-3D smartphone tilting/vibrating left-right-up with clean, minimal flat 3D curved signal bars in yellow #FED501 and green #01B51E beside the phone.
> - Row 0, Col 6: Completely empty transparent cell.
> - Row 1, Cols 0 to 6 (7 reveal frames):
>   - Col 0: Tilted smartphone with a small green #01B51E flat 3D square call icon popping cleanly above the screen.
>   - Col 1: Green/yellow flat 3D isometric rectangular badge unfolding smoothly above the phone (NO jagged cloud, NO "POP!" text).
>   - Col 2: Isometric badge expands cleanly to 75% size as Mary's clean borderless portrait fades/slides in.
>   - Cols 3-6: Full crisp flat-3D extruded yellow/green isometric badge above the tilted phone displaying Mary smiling brightly (subtle cheerful blink/nod frames 4-6), completely borderless with flat 3D right/bottom extrusion faces.
> ```

---

### 3.5 `assets/ui/guide-icons-sheet.webp` — Folha Animada do Guia (`4×10`, `576×960`)

- **Destino:** `assets/ui/guide-icons-sheet.webp`
- **Grade / Dimensão:** `4 colunas × 10 linhas` (`40` células), `576×960` (cada célula `144×96`, proporção `3:2`).
- **Uso no código (`styles/main.css` `.guide-anim-ico` + `index.html`):** cada linha é uma animação de 4 passos (`steps(4)`). **Deve combinar 100% com a estética limpa de `assets/ui/arrow-right.webp`.**

> ```text
> A clean 4x10 UI icon sprite sheet (4 columns, 10 rows, 40 equal cells of 144x96 each, aspect 3:2, total size 576x960) on a pure transparent RGBA background (NO checkerboard, NO solid background, NO grid lines) in unified flat 3D extruded isometric UI style matching Bora Pra Rua's arrow-right.webp and logo blocks.
>
> VISUAL STYLE:
> - Flat 3D extruded geometric vector-like UI icons with clean solid color faces (Front / darker Right / darkest Bottom): Red #FD0002/#D70101/#BE0000, Yellow #FED501/#F1B600/#DF9A00, Green #01B51E/#009A1F/#007F16, Blue #0034D0/#002EB2/#002497, Off-White #F6F7F2/#E2E5DE/#C4C9BF, and Deep Navy #0A142E.
> - STRICTLY ZERO black ink outlines, ZERO gradients, ZERO comic starbursts/lightning clutter, ZERO Nike swoosh or any third-party sneaker brand logos (all sneakers must be completely unbranded clean flat 3D arcade high-tops!).
> - Every icon strictly centered in its 144x96 cell with clean padding (verified on #123c42).
>
> EXACT 10-ROW MAP (4 animation steps per row, left to right):
> - Row 0 (Light Punch SB): Compact flat-3D stylized blue/off-white boxing/arcade fist icon — ready, quick jab extend, small crisp flat geometric yellow diamond impact, retract.
> - Row 1 (Med Punch): Flat-3D blue/yellow gloved fist — wind-up, firm straight punch with clean flat geometric speed stripe, crisp square impact, retract.
> - Row 2 (Heavy Punch SA): Bold flat-3D red/off-white power fist — pull back, heavy rising hook/uppercut, crisp flat yellow geometric burst, follow-through.
> - Row 3 (Light Kick CB): Unbranded flat-3D red/off-white high-top sneaker (NO swoosh, NO brand emblem) — chamber, quick low snap kick, small crisp yellow diamond hit, retract.
> - Row 4 (Med Kick): Unbranded flat-3D red/blue high-top sneaker (NO swoosh) — knee lift, straight mid kick, clean flat geometric impact bar, retract.
> - Row 5 (Heavy Kick CA): Unbranded flat-3D red/yellow high-top sneaker (NO swoosh) — crouch tilt, high launching kick upward, bold flat yellow geometric wedge burst, land.
> - Row 6 (Directions): 4 crisp flat-3D extruded isometric arrows matching arrow-right.webp in Red/Yellow — Col 0 UP, Col 1 DOWN, Col 2 RIGHT, Col 3 LEFT.
> - Row 7 (Movement & Finisher): Col 0 Dash Forward (double flat-3D yellow/red chevrons right), Col 1 Dash Back (double flat-3D blue chevrons left), Col 2 Jump Arc (clean curved flat-3D green arrow upward), Col 3 Explode Finisher Icon (clean flat-3D red/yellow geometric isometric star-cube burst, zero lightning).
> - Row 8 (Rajada SM): Clean flat-3D blue/off-white open-palm energy push — Col 0 palm charge cube, Col 1 palm push with flat geometric cyan-blue wedge, Col 2 crisp flat-3D yellow/red energy projectile sphere+trail, Col 3 clean flat geometric burst.
> - Row 9 (Especial ★): Clean flat-3D extruded red arcade push-button (#FD0002/#D70101/#BE0000 on navy #0A142E base, NO outlines) — Col 0 resting up, Col 1 pressing down, Col 2 fully pressed with crisp flat yellow ★ star icon above, Col 3 glowing flat-3D yellow star-cube accent.
> ```

---

### 3.6 Família Completa de Ícones Individuais (`assets/ui/ico-*.webp`)

Todos os 17 arquivos individuais em `assets/ui/ico-*.webp` usados em `index.html` (`Golpes & Combos`) devem compartilhar **exatamente a mesma linguagem** de `assets/ui/arrow-right.webp` e `assets/ui/guide-icons-sheet.webp`: **geometria 3D isométrica chapada, zero contorno escuro, zero gradiente, zero raios elétricos, zero marca comercial, RGBA transparente limpo.**

> **Dica de produção:** se preferir, gere como uma **folha única `6×3` (`18` células quadradas `128×128` = `768×384`)** usando o prompt master abaixo e depois recorte cada ícone individualmente para o arquivo correspondente (mantendo as dimensões alvo abaixo), **ou** gere um a um substituindo `[ICON_SUBJECT]`.

#### Prompt Master para a Família Completa (`6×3`, `768×384` ou individual `128×128`)

> ```text
> A clean 6x3 UI icon sheet (6 columns, 3 rows, 18 square cells of 128x128 each, total size 768x384) on a pure transparent RGBA background (NO checkerboard, NO solid background, NO grid lines) containing unified flat 3D extruded isometric UI icons matching assets/ui/arrow-right.webp and the Bora Pra Rua logo.
>
> GLOBAL STYLE RULES FOR ALL 18 SLOTS:
> - Flat 3D extruded isometric shapes with 3 solid flat faces (Front / darker Right / darkest Bottom), slight isometric tilt, zero black/dark outlines, zero gradients, zero drop-shadow blur, zero comic lightning bolts, zero brand logos/swooshes.
> - Palette strictly limited to: Red (#FD0002/#D70101/#BE0000), Yellow (#FED501/#F1B600/#DF9A00), Green (#01B51E/#009A1F/#007F16), Blue (#0034D0/#002EB2/#002497), Off-White (#F6F7F2/#E2E5DE/#C4C9BF), Deep Navy (#0A142E).
>
> EXACT 18-CELL INVENTORY (aligned 1:1 to assets/ui/ico-*.webp):
> - Row 0, Col 0 -> ico-up.webp (target ~77x87): Flat 3D isometric UP arrow in Red (#FD0002/#D70101/#BE0000), exact sibling of arrow-up.webp.
> - Row 0, Col 1 -> ico-down.webp (target ~92x88): Flat 3D isometric DOWN arrow in Yellow (#FED501/#F1B600/#DF9A00), zero grey lightning marks underneath, exact sibling of arrow-down.webp.
> - Row 0, Col 2 -> ico-left.webp (target ~93x73): Flat 3D isometric LEFT arrow in Blue (#0034D0/#002EB2/#002497), exact sibling of arrow-left.webp.
> - Row 0, Col 3 -> ico-right.webp (target ~128x80): Flat 3D isometric RIGHT arrow in Red (#FD0002/#D70101/#BE0000), exact sibling of arrow-right.webp.
> - Row 0, Col 4 -> ico-jump.webp (target ~128x84): Flat 3D isometric curved upward JUMP arrow in Green (#01B51E/#009A1F/#007F16) with a clean flat-3D off-white #F6F7F2 launch bar at the base (zero grey dust spikes).
> - Row 0, Col 5 -> ico-dash-fwd.webp (target ~128x65): Double flat 3D isometric forward chevrons/arrows pointing RIGHT in Yellow (#FED501/#F1B600/#DF9A00) with crisp flat geometric speed bars.
>
> - Row 1, Col 0 -> ico-dash-back.webp (target ~128x65): Double flat 3D isometric retreat chevrons/arrows pointing LEFT in Blue (#0034D0/#002EB2/#002497) with crisp flat geometric speed bars.
> - Row 1, Col 1 -> ico-punch-light.webp (target ~128x53): Compact flat 3D isometric gloved fist punching RIGHT in Blue (#0034D0) & Off-White (#F6F7F2) with a clean flat yellow geometric strike wedge (zero black outlines).
> - Row 1, Col 2 -> ico-punch-med.webp (target ~128x49): Extended flat 3D isometric gloved fist punching RIGHT in Green (#01B51E) & Off-White (#F6F7F2) with two crisp flat speed bars.
> - Row 1, Col 3 -> ico-punch-heavy.webp (target ~128x71): Heavy rising flat 3D isometric uppercut fist in Red (#FD0002) & Yellow (#FED501) with a crisp flat 4-point geometric impact diamond.
> - Row 1, Col 4 -> ico-kick-light.webp (target ~128x73): Unbranded flat 3D isometric arcade sneaker kicking RIGHT in Red (#FD0002) & Off-White (#F6F7F2) — STRICTLY NO Nike swoosh or brand logo — with a crisp small flat yellow strike diamond.
> - Row 1, Col 5 -> ico-kick-med.webp (target ~128x59): Unbranded flat 3D isometric arcade sneaker kicking RIGHT in Blue (#0034D0) & Off-White (#F6F7F2) — NO swoosh — with a crisp flat geometric motion arc.
>
> - Row 2, Col 0 -> ico-kick-heavy.webp (target ~128x70): Unbranded flat 3D isometric high-kick arcade sneaker angled upward-right in Red (#FD0002) & Yellow (#FED501) — NO swoosh — with a bold flat geometric impact wedge.
> - Row 2, Col 1 -> ico-power.webp (target ~128x69): Flat 3D isometric open palm firing a clean flat geometric blue/off-white (#0034D0/#F6F7F2) energy wave burst (zero dark ink outline).
> - Row 2, Col 2 -> ico-fireball.webp (target ~128x66): Clean flat 3D isometric geometric projectile comet/star-orb flying RIGHT in Red (#FD0002), Yellow (#FED501), and Off-White (#F6F7F2) with crisp angular ribbon tails.
> - Row 2, Col 3 -> ico-btn-super.webp (target ~128x90): Clean flat 3D isometric red arcade push-button (#FD0002/#D70101/#BE0000) mounted on a dark navy (#0A142E) block with a crisp off-white #F6F7F2 star emblem on top (zero glare/spikes).
> - Row 2, Col 4 -> ico-explode.webp (target ~128x78): Clean flat 3D isometric geometric burst emblem — layered red (#FD0002), yellow (#FED501), green (#01B51E), and off-white (#F6F7F2) angular cubes/starburst polygons (STRICTLY ZERO comic fire smoke, ZERO blue lightning bolts, ZERO black outlines).
> - Row 2, Col 5 -> Empty transparent spare cell (for clean 6x3 grid alignment).
> ```

#### Nota de Coerência para `ico-{up,down,left,right}.webp` vs `arrow-*.webp`
- O diretório `assets/ui/` já possui `arrow-up.webp`, `arrow-down.webp`, `arrow-left.webp`, `arrow-right.webp` e `arrow-chain.webp` (`128×128`) em **3D isométrico chapado sem contorno**.
- Ao integrar os novos `ico-up.webp`, `ico-down.webp`, `ico-left.webp` e `ico-right.webp`, manter o mesmo ângulo e espessura de extrusão da família `arrow-*.webp` (podendo inclusive derivar direto deles se desejar coerência instantânea em `index.html`).
