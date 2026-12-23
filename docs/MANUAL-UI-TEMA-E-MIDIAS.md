# Manual Rápido de UI, Tema & Mídias Internas — Bora Pra Rua

> Guia prático e obrigatório para qualquer tela, componente em código ou arte raster exibida **dentro da tela do jogo**. Complementa [`docs/BIBLIA-IDENTIDADE-UI.md`](BIBLIA-IDENTIDADE-UI.md) e atua lado a lado com [`docs/prompts/UI-BANNERS-ISOMETRICOS.md`](prompts/UI-BANNERS-ISOMETRICOS.md).

---

## 1. Tema Derivado do Logo (Blocos Isométricos 3D)

Toda a interface interna nasce diretamente da linguagem visual de `assets/logo-bora-pra-rua.webp`:

- **Geometria:** blocos retangulares em **cor chapada pura** com **3 faces 3D extrudadas** (**Frente** + **Direita** mais escura + **Base** ainda mais escura), inclinação ascendente sutil (`skewY(-3deg)` a `-5deg` em menus/botões; `-6deg` a `-10deg` em tags, barras e selos; `slope = -0.04` a `-0.10` no Canvas) e cantos retos (`border-radius: 0`).
- **Tipografia:** `"Barlow Condensed", "Impact", "Arial Narrow", system-ui, sans-serif`, peso `900` em cabeçalhos, botões, placares e tags, **sempre vertical reta** (`font-style: normal`, nunca itálico). Usar `system-ui` apenas em notas legais, placeholders ou textos corridos pequenos.
- **Zero gradientes, zero brilhos borrados (`shadowBlur`/`glow`), zero `#000000` e zero `#ffffff` absolutos.**

| Cor | Frente | Direita 3D | Base 3D | Uso principal |
|---|---|---|---|---|
| **Vermelho** | `#FD0002` | `#D70101` | `#BE0000` | CTA principal, P1 HP, alerta |
| **Amarelo** | `#FED501` | `#F1B600` | `#DF9A00` | Destaque, seleção ativa, timer `90`, P2 HP |
| **Verde** | `#01B51E` | `#009A1F` | `#007F16` | Confirmação, título de seção, barra `★` |
| **Azul** | `#0034D0` | `#002EB2` | `#002497` | Navegação, apoio, cards de informação |
| **Off-White** | `#F6F7F2` | `#E2E5DE` | `#C4C9BF` | Superfície clara, texto de contraste (substitui `#ffffff`) |
| **Tinta Marinho** | `#0A142E` | `#0E1838` | `rgba(10,20,46,0.86)` | Fundo neutro, scrim, sombra seca 3D (substitui `#000000`) |

### Aplicação Direta em Código (DOM & Canvas)

- **DOM/CSS:** aplicar `border: none; border-radius: 0;` + `box-shadow` em degraus sólidos (`1px..4px` usando as faces `-r` e `-b` do próprio bloco) + `transform: skewY(...)`. Ao pressionar botões, afundar na direção da extrusão.
- **Canvas:** desenhar placas, barras de vida/Rajadão, tags e bubbles via `_drawBpr3D(ctx, x, y, w, h, dx, dy, front, right, bot, slope)` com faces puras e sem `strokeRect`.
- **Card de Lutadores (`ESCOLHA SEU LUTADOR`):** usa exatamente os mesmos blocos isométricos em 3 faces sem moldura/contorno externo (`src/explode-card.js` + `#roster-modal`).

---

## 2. Política de Ausência de Contorno na UI

- **Regra geral na UI interna:** **PROIBIDO** usar `border`, `outline`, `strokeRect`, `strokeText`, anéis (`box-shadow: 0 0 0 Npx`), pílulas (`border-radius: 999px`) ou balões redondos com contorno preto/amarelo/branco em menus, cards, botões, HUD, floats, bubbles e avisos codificados.
- **Leitura sem contorno:** o contraste vem da própria face chapada do bloco 3D ou de deslocamento seco de `1–3px` em `#0A142E` / `#BE0000` (nunca `strokeText` grosso).
- **Única exceção permitida:** indicação **intencional** de foco ou seleção ativa — ex.: bloco selecionado em `ESCOLHA SEU LUTADOR` muda para `#FED501` + `translate(-2px, -2px)` + selo `P1`, ou cantoneiras discretas (`::before`/`::after`) em `:focus-visible` no teclado. Nunca espalhar bordas em cards ou listas inteiras.
- **Exceção de hardware:** os indicadores circulares dos LEDs externos no Editor de HUD/Pausa (`.led-swatch`, `.pause-led-dot`) são réplicas do console físico, não peças de UI interna.
- **Separação de fronteira (Sprites de Combate):** esta política vale apenas para **UI, cards, ícones e banners internos**. Os lutadores principais (jogáveis + Biro) preservam integralmente a **Lei Permanente do Contorno** preto grosso de HQ definida em [`docs/BIBLIA-SPRITES-ANIMACAO.md`](BIBLIA-SPRITES-ANIMACAO.md).

---

## 3. Controle de Densidade Visual

1. **Uma informação primária por bloco:** evite repetir modo, nível e nome do lutador em três faixas empilhadas (ex.: manter a barra de resumo oculta no Passo 3 quando o showcase já mostra o lutador).
2. **Menos ruído decorativo:** proibido fundo com listras diagonais, retículas *halftone*, *sunbursts*, raios elétricos soltos em volta de letreiros, cantos arredondados em cascata ou ícones circulares contornados.
3. **Respiro real em cena:** banners e floats (`QUEBRA TUDO`, tags de combo, chamadas de ajuda) devem durar pouco (`<= 1.8s`), ficar fora do centro do palco quando contínuos e sumir antes de `roundBreak`, `finishWindow`, `explode` e vitória SF2.
4. **Texto protegido contra corte:** toda `fillText` em cards/faixas de Canvas deve usar `maxWidth` travado dentro da largura útil do bloco 3D.

---

## 4. Áreas Nobres nos 3 Formatos

Toda peça de interface precisa respeitar a fronteira entre **palco**, **HUD**, **carcaça externa** e **controles**:

| Área Nobre | Desktop (`1280×720`) | Mobile Paisagem (`844×390`) | Mobile Retrato (`390×844`) |
|---|---|---|---|
| **Palco & Piso (`STAGE.floorY = 398`)** | Centro livre `y = 20%..90%` | Centro livre `y = 20%..90%` | Visor compacto no terço superior; pés dos lutadores visíveis |
| **HUD Superior** | Topo `0..19%` do canvas | Topo `0..19%` do canvas | Topo `0..19%`; combo e ajuda ancorados à esquerda (`x <= 36%`) |
| **Overlays In-Match** | Contidos em `#arena-viewport` | Contidos em `#arena-viewport` | Compactos no visor, sem colidir com `#victory-actions-bar` nem cabeças |
| **Carcaça, Botões & Capinhas** | Margens laterais intocadas | Margens laterais intocadas | Barra topo + visor + zona inferior de dedos (`y >= 68%`) intocados |

- **Responsividade por Orientação (`Horizontal vs Vertical`, zero rolagem desnecessária):** a arquitetura de layout nasce da **orientação da tela**, não de "PC vs Celular":
  - **Horizontal (`@media (orientation: landscape)`):** menus, pausas e seleções expandem lateralmente em colunas paralelas (ex.: Pausa em 3 colunas `PARTIDA | JOGADOR | SISTEMA & APP`), aproveitando a largura livre para eliminar barras de rolagem verticais em desktop, tablet e celular deitado (`max-height: 520px`).
  - **Vertical (`@media (orientation: portrait)`):** organiza em blocos empilhados compactos (2 colunas internas quando útil) respeitando `--app-vh` para caber sem rolagem desnecessária.
- **Regra mobile obrigatória:** modais de tela cheia usam `var(--app-vh, 100dvh)` (nunca `100vh` ou `100dvh` fixo) para o Chrome Android não cortar botões inferiores; `.controls-layer` e `.hud-control` permanecem em `position: absolute` dentro de `.app-shell`.
- **Fronteira intocável:** não alterar sprites de combate (`assets/sprites/**`), closeups/retratos, cenários, carcaça do Game Boy, direcional/botões externos nem capinhas sazonais (`src/shell-skins.js`).

---

## 5. Checklist de Recebimento de Novas Mídias Internas

Antes de integrar qualquer novo `.webp` de banner, ícone, float ou HUD no repositório:

1. **Formato & Transparência Limpa:** arquivo `.webp` em modo `RGBA` com canal alpha real — **zero** fundo branco, preto, gradiente ou padrão xadrez falso; se vier em fundo branco sólido, recortar antes e limpar halo/bolsões.
2. **Coerência com o Logo:** banners e ícones de UI usam blocos 3D isométricos chapados sem contorno preto/branco (padrão de `assets/logo-bora-pra-rua.webp` e `assets/ui/arrow-*.webp`), substituindo estilos HQ contornados ou com gradientes.
3. **Zero Poluição & Zero Marca Terceira:** sem excesso de raios elétricos, *starbursts*, *halftones* ou logotipos comerciais (ex.: calçados sempre sem *swoosh* ou marca registrada).
4. **Grade & Proporção Exatas:** número de colunas × linhas, ordem dos quadros e proporção de célula idênticos ao que o código consome (`4×3`, `4×4`, `7×2` ou `4×10`).
5. **Auditoria Visual Obrigatória antes do Commit:**
   - Inspecionar o asset sobre fundo escuro `#123c42` (zero serrilhado, zero contorno fantasma, zero fragmento vazando para célula vizinha);
   - Validar em execução nos 3 viewports (`1280×720`, `844×390`, `390×844`) sem sobreposição de áreas nobres nem `scrollWidth > innerWidth`;
   - Atualizar `CACHE_NAME` / `?v=` e listas de cache em `sw.js` e `index.html` ao publicar novos arquivos ou versões, e rodar `for f in src/*.js sw.js; do node --check "$f" || exit 1; done`.

---

## 6. Resumo Rápido de Aprovação (Sim / Não)

| Pergunta de Revisão | Obrigatório |
|---|---|
| Usa blocos 3D chapados em 3 faces sem gradientes, sem `#000000` e sem `#ffffff`? | **Sim** |
| Menus, cards, botões, HUD, floats e bubbles estão sem contornos generalizados? | **Sim** |
| Respeita `STAGE.floorY`, HUD, `#arena-viewport` e carcaça nos 3 viewports? | **Sim** |
| Nova mídia `.webp` RGBA está limpa em `#123c42`, na grade exata e sem raios/marcas? | **Sim** |
