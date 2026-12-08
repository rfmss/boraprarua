# Bíblia Visual 3D Extrudada — Bora Pra Rua (Identidade Definitiva)

> **Regra Permanente e Absoluta:** **Esqueça Marvel Tōkon, caixões retangulares, bordas pretas, sombras pretas, beges e gradientes.**
> TODA comunicação do jogo (logo, telas, botões, menus, floats, avisos, HUD, relógio, combos e abertura) usa exclusivamente **blocos 3D extrudados em cor chapada pura** (3 faces sólidas: Frente + Direita 3D + Base 3D) com laterais verticais (`90°`), subida diagonal (`skewY(-11deg)` em emblemas/CTAs e `-4deg`/`0deg` em grids densos) e tipografia condensada **vertical reta** (`font-style: normal`).
> *(Sprites dos lutadores, cenários, Vitória SF2 transparente e carcaça física fosca do Game Boy permanecem preservados.)*

---

## 1. Paleta 3D de 3 Faces Chapadas (Medidas Exatas)

| Bloco | Frente | Direita 3D | Base 3D | Texto / Símbolo | Papel |
|---|---|---|---|---|---|
| **Vermelho** | `#FD0002` | `#D70101` | `#BE0000` | `#FFFFFF` | Ação principal, CTAs, bloco dominante |
| **Amarelo** | `#FED501` | `#F1B600` | `#DF9A00` | `#FD0002` | Destaque, números, `90`, cubo Chapéu Panamá |
| **Verde** | `#01B51E` | `#009A1F` | `#007F16` | `#FFFFFF` | Topo, categorias, selos, bandeira |
| **Azul** | `#0034D0` | `#002EB2` | `#002497` | `#FFFFFF` | Apoio, instruções, subtítulos, controles |
| **Branco** | `#FFFFFF` | `#E5E7E6` | `#C7CBCA` | `#FD0002` | Cubo da estrela `★`, superfícies limpas |

## 2. Leis Inquebráveis

1. **Zero preto estrutural na UI:** nenhuma `border: ... solid black`, nenhum `box-shadow` preto, nenhum contorno preto em texto de botão/menu/HUD. A profundidade vem **exclusivamente das faces 3D mais escuras da própria cor do bloco**.
2. **Zero gradientes, zero glows borrados, zero botões pílula (`border-radius: 0`).**
3. **Tipografia vertical condensada (`Barlow Condensed`, fallback `Impact` / `Arial Narrow`):**
   - `font-style: normal` sempre (nunca `italic`);
   - Pesos `300` (prefixo fino de apoio, ex.: `JOGO DE`) + `900` (palavra de impacto, ex.: `LUTA`, `PRA RUA`, `CLIQUE`).
4. **Feedback tátil 3D:** ao pressionar qualquer botão 3D, ele **afunda fisicamente** na direção da extrusão (`translate(+dx, +dy)` reduzindo a profundidade 3D).
5. **Logo Oficial Modular:** [assets/logo-bora-pra-rua.svg](../assets/logo-bora-pra-rua.svg) (6 blocos `<g>` independentes + Chapéu Panamá embutido no cubo amarelo) + camada de FX aditiva (`screen`/`lighter`) [assets/sprites/logo-vfx-sheet.webp](../assets/sprites/logo-vfx-sheet.webp) por cima.
