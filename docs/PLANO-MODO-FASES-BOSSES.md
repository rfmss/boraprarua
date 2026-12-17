# Plano de Arquitetura — Modo Torre (Fases), Fase Bônus & Boss Final (`Bora Pra Rua`)

> **Status:** Em deliberação final para aprovação (`14/12/2026`, trabalho 100% local até autorização).
> **Regra Máxima deste Modo:** **Economia máxima de trabalho e de peso no projeto** — ser *truqueiro, inteligente e bonito* usando a identidade visual **Bíblia 3D Extrudada em código**, reutilizando 100% dos sprites existentes e adicionando **apenas 1 único sprite VFX universal** (feitiço de possessão).

---

## 1. A Torre nos Blocos 3D Extrudados (100% Código)

- Construída com os **mesmos blocos 3D extrudados** do logo e do botão `LUTAR` (Bíblia 3D em CSS/Canvas, peso ~0 KB).
- **Andares ocultos:** bloco fechado com **`?`** + **silhueta/sombra padrão** em SVG/código (zero PNG!).
- **Andar do Topo (Boss Final):** bloco destacado com **silhueta de Chefão** em SVG/código (**ombreiras maiores, chapéu/silhueta ameaçadora, aura roxa/elétrica e selo `BOSS`**).
- **Progressão visual:** ao vencer cada fase, o bloco destrava com efeito de purificação, revela o rosto do lutador libertado (`LIBERTADO!`) e a câmera/foco sobe para o próximo andar.

---

## 2. Escada da Torre (7 Lutas + Fase Bônus no Meio)

| Andar | Cenário | Oponente | Destaque |
|---|---|---|---|
| **Andar 1** | `01 — RUA BRASILEIRA` | Lutador #1 *(Possuído)* | IA leve (aquecimento) |
| **Andar 2** | `02 — AV. PAULISTA` | Lutador #2 *(Possuído)* | IA intermediária (usa médios + `SP`) |
| **Andar 3** | `04 — PRAIA DO NORDESTE` | Lutador #3 *(Possuído)* | IA tática (defende + dash) |
| **★ BÔNUS** | `01 — RUA BRASILEIRA` | **MURO DAS FAKE NEWS** *(reaproveitando `assets/explode/janeral-explode-muro.webp` — 0 KB extra!)* | **30 segundos!** Espancar o muro com combos livres, `SP` e `RAJADÃO` pelos estágios de destruição até explodir! |
| **Andar 4** | `05 — CASCAIS` | Lutador #4 *(Possuído)* | IA comboira (`LP→MP→HP` + zoneamento) |
| **Andar 5** | `06 — CABANA NA FLORESTA` | Lutador #5 *(Possuído)* | IA pressão alta |
| **Andar 6 (Sub-Boss)** | `03 — BRASÍLIA • A RAMPA` | **NIKELE** *(A Bruxa Vermelha — Velhinha → Gata de Vestido Vermelho → Velhinha!)* | Começa como a velhinha de vestido vermelho; o Biro toca nela com feitiço roxo e ela se rejuvenesce na **Nikele**; ao perder, volta a ser velhinha! |
| **Andar 7 (BOSS FINAL)** | `BOSS — QUÂNTICO PB (100 QUBITS)` | **MEGA BIRO QUÂNTICO** | 3 fases de HP (100%→66%→33%), escala `1.28×`, clones *afterimage* em código, teleporte (`tesla_zap`), ataques telegrafados para **Parry**! |

---

## 3. Possessão & Purificação (ZERO Sprites de Lutadores Modificados!)

- **Nenhum lutador ganha sprite novo.** Todos usam seus `ask64` originais.
- **Introdução da Luta (1 único sprite VFX universal `4×4`):** sobe do chão um **círculo mágico / pentagrama roxo com chamas arcanas** envolvendo o oponente no início da luta (indicando que está sob o feitiço do Biro).
- **Durante a Luta (truques leves em código):** aura roxa sutil nos pés/borda, partículas subindo, tag `[NOME] • POSSUÍDO` no HUD e 1 frase cômica de possesso na tela **VS** (ex.: Fátima: *"EU SOU A BIBI SIM!!"*, Luly: *"MEU CHAPÉU AGORA É PATRIOTA?!"*).
- **No K.O. (Purificação):** flash branco-dourado quebra o feitiço e liberta o lutador!

---

## 4. A Piada Meta: "Vitória Garantida" = Ajudas do Elenco (Cameos MvC!)

O jogador **nunca perde** — quando o HP cai (ou no `TIME OVER!` atrás), um **lutador do elenco que NÃO está em tela** entra rapidinho no canto usando sua **pose de Especial já existente** (0 KB de sprite de lutador!) e joga uma ajuda absurda:

| Aliado (fora de tela) | Item / Ajuda (1 única folha `4×2`) | Efeito Cômico |
|---|---|---|
| **Pyx & Karamelo** | **PIX dos Cachorros** | Barra `★ RAJADÃO` +100% + `playPixChime`! |
| **Namastreze** | **Mantra Zen** | Cura `+35% HP` + aura de escudo temporário! |
| **Luly** | **Chuva de Votos** | Cura `+35% HP` + `+50%` barra `★` (e no `TIME OVER!` dispara `"RECONTAGEM DOS VOTOS!!"`!). |
| **Janeral** | **Granadas de Vida** | Granadas verdes com cruz médica quicando e explodindo em `+40% HP`! |
| **Fátima** | **Luz do Sol** | Feixe solar dourado do céu: `+35% HP` + atordoa o rival! |
| **Gostoso da Paulista** | **Pack de Ajuda Humanitária** | Caixa com paraquedas caindo na arena: `+40% HP`! |
| **Mallipe** | **Pizza Quentinha** | Pizza fumegante voando pro herói: `+35% HP`! |
| **Millipe** | **Xícara de Chá da Mary** | Xícara de porcelana fumegante: `+35% HP` + calma zen! |

- **Rejogabilidade:** contador `assistSaves` → quem zera sem ajuda ganha o selo dourado **`★ VITÓRIA RAIZ (0 AJUDAS!)`**; quem aciona ganha **`🤝 SALVO PELO BONDE!`**.

### Tarefa Extra de Limpeza Visual (Antes do Marco 1):
- Remover cirurgicamente o texto `"JUSTIÇA ELEITORAL"` e o brasão das 4 cabines na linha 3 de `assets/sprites/luly-vovo-sheet.webp` (preservando 100% da velhinha, cortinas e confetes).

---

## 5. Correção de Áudio: Música dos Créditos Finais (`ending-theme.mp3`)

- **Hoje:** `ending-theme.mp3` (*Miles Under an Open Sky*) dispara em fins de round (`sessionWins >= 7` / `isBossWin`).
- **Mudança obrigatória:**
  - Remover `ending-theme.mp3` de **todos** os fins de round normais (usar os `outro-stage-*.mp3` + `victory_crowd`/stinger curto na `RUA_BRASILEIRA`).
  - Reservar **`ending-theme.mp3` 100% exclusivamente para a Tela de Zeramento & Subida de Créditos** ao vencer o Boss Final da Torre!

---

## 6. Melhorias Extras Propostas (0 KB de Asset!)

1. **Salvamento de Progresso (`localStorage`):** `CONTINUAR TORRE (ANDAR X/8)` + selo de **Coroa/Zerado** no card do lutador na Seleção de Elenco para quem zerar com ele.
2. **Créditos Finais Clássicos (Capcom/SNK):** sobem ao som de `ending-theme.mp3` com o lutador fazendo pose de vitória ao lado, elenco libertado, **Dona Zeli Games™**, estatísticas da run e botão `PRINT` (`#BoraPraRuaOGame`).
3. **Frases Curtas de Possessão / Libertação:** 1 linha de humor na tela VS e na vitória (zero asset, 100% texto em código).

---

## 7. Marcos Executáveis (100% Local até Autorização)

1. **Marco 1:** Limpar logo da Justiça Eleitoral em `luly-vovo-sheet.webp` + reservar `ending-theme.mp3` pros créditos + Oponente Dinâmico (qualquer um dos 8 lutadores) + IA escalável (`src/ai.js`).
2. **Marco 2:** Visual "Possuído" (com o sprite `4×4` do Pentagrama/Chama Roxa) + Sistema de Ajudas do Elenco (cameos + folha `4×2` de itens em `src/anti-defeat.js`).
3. **Marco 3:** Torre em Blocos 3D Extrudados (`src/arcade.js`), seletor no menu, tela **VS**, salvamento `localStorage` e Créditos Finais com `ending-theme.mp3`.
4. **Marco 4:** Sub-Boss **NIKELE** (transição Velhinha ↔ Gata de Vestido Vermelho + luta) + Boss Final **Mega Biro Quântico** (`src/boss.js`) em 3 fases.
5. **Marco 5:** Fase Bônus de 30s reaproveitando `assets/explode/janeral-explode-muro.webp` (Muro das Fake News).
