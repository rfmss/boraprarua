# Bíblia Visual de Identidade & Comunicação — Bora Pra Rua

> **Regra Permanente e Obrigatória:** TODA comunicação visual dentro do jogo (botões, telas, menus, selos, títulos, barras de carregamento, avisos, HUD de combate, banners, callouts e contadores) deve seguir **100% esta combinação exata de cores chapadas, contrastes e geometria modular**, variando os encaixes por componente sem jamais sair desta paleta ou usar gradientes/brilhos borrados.
> *(Arte dos lutadores/sprites, cenários e a carcaça física fosca do Game Boy permanecem preservados.)*

---

## 1. Paleta Exata (100% Chapada — Zero Gradientes)

| Token CSS | Hex | Papel |
|---|---|---|
| `--bib-red` | `#FA0404` | Vermelho Principal (CTAs, títulos principais, foco) |
| `--bib-yellow` | `#FBD401` | Amarelo Ouro (números, `13`, badges de impacto, ações secundárias) |
| `--bib-green` | `#02B824` | Verde Bandeira (faixas superiores, categorias, status/tags) |
| `--bib-blue` | `#0034D0` | Azul Cobalto (faixas inferiores, instruções, controles, apoio) |
| `--bib-white` | `#FFFFFF` | Branco Puro (texto sobre vermelho/verde/azul) |
| `--bib-offwhite` | `#F5F5F5` | Off-White (selo da estrela vermelha, fundos claros) |
| `--bib-dark` | `#0E111B` | Preto/Nanquim estrutural (apenas fundos de modal/sombra seca quando necessário) |

## 2. Pares de Contraste Obrigatórios

- **Branco `#FFFFFF` sobre Vermelho `#FA0404`** → destaque principal / CTAs / títulos fortes (`CLIQUE`, `BORA PRA RUA`, `LUTAR!`, `EXPLODE!`).
- **Vermelho `#FA0404` sobre Amarelo `#FBD401`** → números, `13`, relógio `90`, badges de impacto, ações secundárias fortes.
- **Branco `#FFFFFF` sobre Verde `#02B824`** → faixas superiores, kickers e categorias (`EDIÇÃO 13`, `ARCADE`, status).
- **Branco `#FFFFFF` sobre Azul `#0034D0`** → faixas inferiores, instruções, controles e informações de apoio.
- **Estrela Vermelha `#FA0404` sobre Off-White `#F5F5F5`** → selo/assinatura gráfica e Especial `★`.

## 3. Geometria, Inclinação & Tipografia

- **Zero gradientes**, **zero glows neon borrados**, **zero botão pílula/arredondado** (`border-radius: 999px` proibido em elementos de comunicação).
- **Blocos poligonais chanfrados** (`clip-path: polygon(...)` cortando cantos em diagonal) **inclinados subindo da esquerda para a direita** (`rotate(-4deg)` a `-8deg` / `skewX(-8deg)`), encaixados em mosaico modular.
- **Tipografia:** caixa alta condensada ultra-pesada para palavras principais + caixa alta condensada leve/regular para prefixos de apoio (ex.: `VICE` fino antes de `ALCKMIN` grosso).
