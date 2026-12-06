# Kit de Produção de Sprites — MALLIPE (Dupla Anos 80 de Patins — 2 Folhas `4×4` `compact16`)

> **Referência Visual OBRIGATÓRIA:** `assets/mallipe-closeup.webp` + `CHARACTER_SKINS.MALLIPE_RED` / `MALLIPE_WHITE` em `src/character-rig.js`
> - **Parceiro 1 (`MALLIPE_RED` → `assets/sprites/mallipe-red-sheet.webp`):** jovem moreno sorridente de cabelo preto ondulado com **faixa esportiva branca na testa**, **jaqueta esportiva vermelha aberta** (`#d92234`, SEM cruz/símbolo!) com gola branca sobre camiseta branca, shorts vermelhos com listra branca, meias altas brancas com listras vermelhas e **patins clássicos anos 80 com rodinhas rosa neon** (`#ff4898`)!
> - **Parceiro 2 (`MALLIPE_WHITE` → `assets/sprites/mallipe-white-sheet.webp`):** jovem castanho-claro/loiro bonito de topete anos 80, sorriso confiante, **camisa polo branca** (`#f0f3f8`) com gola e detalhes azul-marinho, shorts azul-marinho com listra branca, meias altas brancas com listras azuis e **patins clássicos anos 80 com rodinhas ciano neon** (`#38e4ff`)!
> - Ambos têm **contorno preto grosso de HQ** ao redor de todo o corpo (Lei Permanente do Contorno!), `--protect-white` obrigatório (faixa/camiseta/polo/meias brancas!), `drawHeight: 192`, fundo `#FFFFFF` puro.

## Mapa `compact16` (4×4) para CADA integrante (`MALLIPE_RED` e `MALLIPE_WHITE`)
- `00 IDLE_1` Em guarda de luta equilibrado nos patins (respiração alta)
- `01 IDLE_2` Guarda de luta joelhos levemente flexionados nos patins
- `02 WALK_1` Patinação deslizando à frente (perna direita impulsionando)
- `03 WALK_2` Patinação deslizando à frente (perna esquerda deslizando, jaqueta/cabelo arrastando)
- `04 CROUCH_GUARD` Agachado nos patins com antebraços cruzados em defesa
- `05 SPIN_DASH` Bolinha giratória compacta no ar com patins recolhidos (para pulo/roll 360°!)
- `06 PUNCH_ANTICIP` Recolhendo ombro e punho nos patins preparando soco
- `07 PUNCH_EXTREME` Socão cruzado extremo esticado à frente deslizando nos patins
- `08 KICK_CHAMBER` Joelho dobrado alto equilibrando num patim preparando chute
- `09 KICK_EXTREME` Chutão alto/voadora mostrando o patim neon esticado à frente
- `10 LOW_SWEEP` Rasteira baixa deslizando de patins rente ao chão
- `11 UPPERCUT` Uppercut subindo no ar com punho pro céu e patins erguidos
- `12 SP_RELEASE` Pose disco apontando/lançando para frente (SEM globo espelhado no ar!)
- `13 SUPER_POSE` Pose glamourosa disco anos 80 braço apontando pro céu, sorriso radiante
- `14 HIT_DOWN` Cambaleando/voando pra trás levando golpe com patins no ar
- `15 VICTORY` Pose romântica/triunfante inclinada sorrindo olhando pro parceiro!
