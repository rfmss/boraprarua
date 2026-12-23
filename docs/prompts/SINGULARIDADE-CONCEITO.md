# SINGULARIDADE — Documento de Conceito, Direção de Arte & Arquitetura (Protótipo de Ponta)

> **Status:** Conceito aprovado em deliberação (22/12/2026) + **Bíblia Mestre anexada** ([`docs/BIBLIA-MESTRE-PERSONAGENS-ANIMACAO-v1.pdf`](../BIBLIA-MESTRE-PERSONAGENS-ANIMACAO-v1.pdf), 10 páginas com referências visuais, anatomia *action figure*, 6 pilares de animação e protocolo *Dimensional Break*).
> **Papel no Projeto:** Personagem-laboratório (*vanguard fighter*) do **Bora Pra Rua**. Sempre que o jogo receber uma evolução de motor, animação ou mecânica, o **Singularidade** será o primeiro a receber e demonstrar a novidade.

## 0. Documento Fundacional & 5 Folhas `4×4` Já Arquivadas (Prontas para Integrar!)

- **Bíblia Mestre Oficial:** [`docs/BIBLIA-MESTRE-PERSONAGENS-ANIMACAO-v1.pdf`](../BIBLIA-MESTRE-PERSONAGENS-ANIMACAO-v1.pdf)
- **Visual Definido (Materializado nas 5 folhas RGBA):** entidade cósmica escultórica em obsidiana/metal líquido com **núcleo de buraco negro no peito** (anel de acreção lilás/dourado), veios luminosos ciano/violeta/laranja e silhueta *action figure* (mãos/pés enfatizados, zero contorno preto grosso dominante).
- **5 Folhas `4×4` RGBA Brutas Arquivadas em `docs/prompts/singularidade-raw/`:**
  1. [`01-base-idle-dash-punches-4x4.webp`](singularidade-raw/01-base-idle-dash-punches-4x4.webp) (`1448×1086`, RGBA) — Idle respiração cósmica, guarda, caminhada/dash com rastro roxo e socos diretos.
  2. [`02-kicks-sweep-jumpkick-4x4.webp`](singularidade-raw/02-kicks-sweep-jumpkick-4x4.webp) (`1448×1086`, RGBA) — Chute médio, chute alto, rasteira agachada e chute aéreo com *smear* lilás.
  3. [`03-hurt-knockdown-getup-4x4.webp`](singularidade-raw/03-hurt-knockdown-getup-4x4.webp) (`1536×1024`, RGBA) — Hitstun, voo pra trás, queda no chão, agachado e levantamento completo.
  4. [`04-special-blackhole-blast-4x4.webp`](singularidade-raw/04-special-blackhole-blast-4x4.webp) (`1448×1086`, RGBA) — Especial/SP de Buraco Negro (concentração de esfera gravitacional → disparo de portal/onda roxa → dissipação).
  5. [`05-backflip-dimension-break-4x4.webp`](singularidade-raw/05-backflip-dimension-break-4x4.webp) (`1448×1088`, RGBA) — **BACKFLIP / DIMENSION BREAK STRIKE** completo com giro 360° e **sola do pé em *foreshortening* extremo invadindo a câmera (quadros 11–12)** quebrando o plano 2D!
- **Hierarquia de Contexto:** 1) Bíblia Mestre (renderização 3D tátil, rosto escultórico, mãos +5–10% / pés +5–8%, antecipação → aceleração → breakdowns → smear → impacto → recuperação) → 2) Ficha Individual do Singularidade → 3) Especificação da grade (`4×4` / `6×4` / `8×4`, RGBA real).
- **Nota Técnica para Integração (Amanhã):** auditar e normalizar `footRatio` / `--ref-h` nas 5 folhas (lembrando que os pixels `alpha=0` vêm com RGB residual invisível — zerar RGB onde `alpha=0` ao salvar os WebPs finais e auditar no `#123c42`!), acoplar o clipe `BACKFLIP_3D` em `src/sprite-sheet.js` e adicionar o Slot 09 no elenco.

---

## 1. Identidade & Direção de Arte

- **Nome:** **SINGULARIDADE** (Lutador 09 — Protótipo de Ponta)
- **Conceito Central:** Uma **estátua grega antiga** (simbolizando a perfeição escultórica do corpo masculino clássico — Davi / Apolo / Discóbolo) fundida com **cyberpunk futurista**, esculpida inteira em **mármore de metal líquido (mercúrio / cromo polido)**.
- **Paleta & Leitura em 192px (Mobile + Desktop):**
  - Corpo metálico de **alto contraste** (brilhos branco-azulados especulares + sombras azul-índigo profundas — nunca cinza chapado morto).
  - **Veios luminosos estilo *kintsugi* cyberpunk** (linhas finas de circuito **ciano elétrico `#22e6ff`** e **ouro olímpico `#fed501`**) correndo pelas fendas do mármore-mercúrio, olhos e articulações.
  - **Traje anti-filtro (seguro para IAs de imagem/vídeo + icônico):** tronco esculpido exposto (como o Gostoso da Paulista), combinado com **drapeado/saia-armadura grega curta (*chlamys* + cinturão olímpico)**, braceletes e grevas cibernéticas com circuitos luminosos.

---

## 2. A Sacada Estratégica: "Quebra Deliberada do 2D para o 3D"

Em vez de criar 200+ frames fluidos em todos os golpes (o que estouraria VRAM em celulares e atrasaria meses a produção), o **Singularidade** transforma a própria técnica em **superpoder narrativo e mecânico**:

1. **Combate Base (`ask64` — 4 folhas `4×4` = 64 poses):**
   - Contorno preto grosso de HQ + cel-shading chapado, 100% integrado visualmente aos outros 8 lutadores (~26 MB VRAM).
   - Movimentação com pegada acrobática / capoeira (ginga estilizada, chutes circulares, postura fluida).
2. **Poder Dimensional ("Salto do 2D pro 3D" — 1 folha extra `4×4` ou `6×4` = 16–24 frames):**
   - Em seu movimento-assinatura (**Mortal pra Trás** — e futuramente no Especial `★` / `EXPLODE`), ele **passa deliberadamente do 2D HQ para o 3D hiper-fluido** (truque clássico de 3D renderizado/printado em sprite sheet 2D)!
   - **Quebra estética proposital (efeito *Aranhaverso*):**
     - Nos 16–24 frames do golpe dimensional, ele abandona o traço 2D chapado e ganha **rotação volumétrica 3D real**, reflexos especulares de metal líquido/mercúrio rodando a **24–30fps lisos**, *afterimages* cromados e uma **grade de perspectiva 3D wireframe ciano** piscando no piso (`STAGE.floorY`) sob os pés!
   - **Custo técnico mínimo:** apenas **+1 folha extra (~6 MB de VRAM)** carregada sob demanda pelo nosso `ensureCharacterLoaded()` — zero impacto no boot e roda liso em qualquer celular!

---

## 3. Ideias de Gameplay & Evolução do Motor

- **Mortal pra Trás 3D (Golpe Assinatura):**
  - Recomendação principal: funcionar como ***Flash Kick / Folha Seca de Capoeira*** no comando `SM` (ou `←/↑ + SM`) — **esquiva acrobática de longe** + **chute anti-aéreo cortante com arco crescente de mercúrio de perto** (jogando pro combo aéreo!).
- **Ideias de Capoeira / Fluxo (para expandir após o 1º protótipo):**
  - Ginga viva no idle, transições suaves Em Pé ↔ Negativa (hurtbox dinâmica esquivando projéteis altos), Dash em Aú, e mecânica de ritmo/cancelamento alternando Alto ↔ Baixo.
- **Suporte no Motor ([`src/sprite-sheet.js`](../../src/sprite-sheet.js)):**
  - Adicionar suporte a **clipes dedicados de alta cadência** (ex: `specialClips: { BACKFLIP_3D: { sheet, cols, rows, frames, fps } }`) acopláveis a qualquer `ask64`, sem quebrar nenhum dos 8 lutadores atuais.
  - Manter *startup* rápido (4–7 frames) para resposta imediata de fliperama, concentrando a riqueza de 16–24 frames no giro aéreo 360°, arco de mercúrio e aterrissagem.

---

## 4. Riscos Já Mapeados & Antídotos

| Risco | Antídoto Planejado |
|---|---|
| Estouro de VRAM no celular | Apenas 4 folhas `ask64` + 1 folha extra (`16–24` frames, `256×256` ou `320×320`) carregadas sob demanda |
| Bloqueio de filtro IA por nudez clássica | Saia-armadura/drapeado grego curto + braceletes/grevas cibernéticas com tronco esculpido |
| Prata/cromo virar "cinza morto" em sprite pequeno | Alto contraste (branco-azulado + índigo profundo) + veios luminosos ciano `#22e6ff` e ouro `#fed501` |
| Golpe fluido demais ficar lento pra jogar | *Startup* ágil + *hitstop* no impacto; a fluidez de 16–24 frames vai no giro 360°, arco e aterrissagem |
| Mortal só defensivo cair em desuso | Dupla função: esquiva estilosa de longe + anti-aéreo cortante (Flash Kick / Folha Seca) de perto |

---

## 5. 3 Decisões Abertas para Retomar na Próxima Sessão

1. **Traje / Visual final:** confirmar tronco esculpido em mármore-mercúrio + saia-armadura/drapeado grego curto (*chlamys*) + braceletes/grevas com circuitos ciano e ouro.
2. **Função do Mortal pra Trás 3D:** **A)** *Flash Kick / Folha Seca* (esquiva de longe + chute anti-aéreo cortante de perto) ou **B)** esquiva/finta acrobática pura.
3. **Pipeline dos 16–24 frames 3D do Mortal:** **A)** clipe 3D gerado no Google Flow (fundo verde/preto → recorte e alinhamento dos 16–24 frames via `ffmpeg`/Python, mais rápido pro 1º protótipo) ou **B)** Blender 3D Toon/Chrome com script Python de render ortográfico direto pra sprite sheet.
