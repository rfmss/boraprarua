# Bora Pra Rua — Plano Mestre do Elenco & Expansão (05/12/2026)

Documento oficial fechado com o autor contendo todas as decisões de elenco, identidade visual, mecânicas, golpes e ordem de entrega passo a passo.

---

## Regras Permanentes do Jogo

1. **O Bem Sempre Vence o Mal:** o oponente fixo é sempre o **BIRO** (o de terno). Ele apanha, pode bloquear conforme o modo de treino/luta, **mas nunca vence**. Ao zerar a barra de vida do Biro (ou ao fim do tempo, sempre com vitória do jogador), dispara a **Vitória Garantida** com a pose oficial do personagem escolhido e a tela de vitória estilizada.
2. **Close-up de Especial Obrigatório:** todos os lutadores jogáveis têm seu **close-up dramático** na ativação do Especial (`★`).
3. **Nomenclatura Oficial:**
   - Especiais (`SP` / `★`): **`RAJADÃO`**
   - Finalizações (*Fatalities*): **`EXPLODE`**
4. **Identidade Visual & Telas:**
   - **Logo principal:** Boné azul-royal com bandeirinha do Brasil na lateral e texto **`BORA PRA RUA`**.
   - **Seleção de Personagens:** Grid vermelho estilo arcade (inspirado em tela de seleção 3×3 / cartões vermelhos) mostrando o elenco completo contra o Biro.
   - **Tela de Vitória:** Estética gráfica estilo **`13ORA`** (fundo verde vibrante, tipografia pesada em contraste + duotone/retrato vitorioso do lutador + botões `REVANCHE` e `TROCAR LUTADOR`).
   - **Cenário do Barzinho:** **Caramelo removido do cenário** (ele agora é lutador jogável ao lado do Pyx!).
   - **Motor:** 60 Hz fixos, Zero-GC, molde base Funko Pop em `src/character-rig.js`, cores 100% chapadas / cel-shaded / Fiona Staples.

---

## Elenco Completo (7 Slots Jogáveis · 9 Personagens · Todos vs. Biro)

### 1. GOSTOSO DA PAULISTA *(Implementado — Upgrade na Etapa 1)*
- **Visual:** Balaclava vermelha + óculos escuros + sem camisa bronzeado + calça cinza com faixa + tênis branco/azul.
- **Rajadão (`SP`):** Estrela vermelha (`SP` / `AIR_SP`), Granada (`↓+SP`), Shoryuken (`→+SP`), Tatsumaki (`←+SP`).
- **Close-up (`★`):** `assets/fazol-closeup.webp` + `"FREE, FREE PALESTINE!"`.
- **Especial (`★` — `FAZ O L`):** Ponto de ônibus + mãozona `"L"` + passeata (`assets/fazol-passeata.webp`) + **Upgrade Etapa 1:** ilustração gigante em cores chapadas estilo Fiona Staples (inspirada na foto do manifestante na fumaça empunhando bandeira e girando funda) atrás do especial, com o efeito de luz reduzido.
- **Pose de Vitória:** Fazendo o **`"L"`** com a mãozona + bandeira no ombro.
- **`EXPLODE` (Mini Teatrinho Fiona Staples):** Cena estática ilustrada pela Fiona em alto contraste (vermelho `#b82630`, preto `#100e18`, ciano `#56c4e8`) do Gostoso da Paulista triunfante fazendo o `"L"` gigante com a bandeira sobre o Biro nocauteado na calçada (`assets/gostoso-explode.webp`) + firula de flash, estrela branca e balão **`FAZ O L!!`**.

### 2. LULY *(Etapa 2)*
- **Visual inicial:** Camisa vermelha, **sem chapéu**, calça escura.
- **Troca de roupa persistente:** Cada vez que executa um Especial (`★`), veste o look daquele Especial e **permanece com ele até o próximo Especial** (se não soltar Especial, não troca de roupa).
- **Acionamento dos 3 Especiais:** Ciclo automático a cada aperto de `★` (**1 → 2 → 3 → 1**):
  1. **Especial 1 — `LULY 4`:** Cai uma **Urna Eletrônica** sobre o Biro → Luly passa a usar o **Terno (Luly 4)**.
  2. **Especial 2 — `ARMA SECRETA`:** Entra a **senhorinha de vestido vermelho e andador**, uma **cabine de votação** cai sobre o Biro, ela entra na cabine e toca o ***pililim* da urna** → Luly passa a usar o **look da foto (camisa vermelha + chapéu Panamá)**.
  3. **Especial 3 — `LULA NAS REDES`:** A tela inteira vira ele segurando o celular tirando uma **selfie**, e lá atrás no cenário os **jovens passam por cima (atropelam) o Biro** → Luly passa a usar **óculos de estrela vermelhos + camisa branca**.
- **Rajadão (`SP`):** Arremessa o **chapéu Panamá** como projétil/bumerangue (saca o chapéu mesmo antes do Especial 2).
- **Close-up (`★`):** Close-up dramático do Luly adaptado ao especial/look.
- **Pose de Vitória:** Fazendo o **Hang Loose** (mantendo a roupa atual).
- **`EXPLODE` (Etapa 8):** **Lula Maromba** (macacão vermelho de luta olímpica + luvas, estética alto contraste vermelho/preto/ciano).

### 3. JANERAL *(Etapa 3)*
- **Visual inicial:** Camisa **verde-amarela genérica** (sem escudo/marca da CBF).
- **Transformação:** Ao soltar o Especial, passa a vestir a **farda verde-oliva do Exército do Luly**.
- **Rajadão (`SP`):** Dispara aleatoriamente balões de texto que batem no Biro: **`VAGABUNDO`**, **`FAKE NEWS`**, **`BANDIDO`**.
- **Close-up (`★`):** Close-up feroz estilo quadrinhos gritando **`PESSOAL, EXPLODE!`**.
- **Especial (`★` — `PESSOAL, EXPLODE!`):** Avalanche de **likes, corações, balõezinhos de chat/comentários, hashtags e botão de compartilhar** soterrando o Biro → Janeral (já de farda do Exército do Luly) + **Luly de óculos de estrelinha** tiram uma **selfie** na frente com o Biro soterrado atrás.
- **Pose de Vitória:** Batendo **continência**.
- **`EXPLODE` (Mini Teatrinho Fiona Staples):** Cena estática ilustrada pela Fiona do Janeral de farda do Exército do Luly gritando no megafone/celular enquanto uma avalanche de likes e notificações explode soterrando o Biro atrás (`assets/janeral-explode.webp`) + firula de tremor, notificações pulando e balão **`PESSOAL, EXPLODE!!`**.

### 4. NAMASTREZE *(Etapa 4)*
- **Visual & Postura Única:** Fica **o tempo inteiro numa única pose sentado em lótus** (camiseta amarela gola verde, manto vermelho com franjas, coque alto, barba, colar de contas de madeira).
- **Movimentação:** Muda de lugar pelo cenário **se teletransportando**.
- **Combate Normal:** Uma **Aura / Busto Azul** (azul vibrante estilo duotone da referência) sai de trás dele e golpeia o Biro em todos os ataques/combos enquanto o Namastreze permanece super calmo na frente.
- **Rajadão (`SP`):** **`ATÉ TEU PAI`**.
- **Close-up (`★`):** Close-up zen de mãos unidas em namastê.
- **Especial (`★` — `ABRE O SIGILO`):** O oponente é puxado para meditar ouvindo o mantra *"Abre o sigilo"*, o cenário fica **todo escuro** e **fantasmas aterrorizam o Biro**.
- **Pose de Vitória:** Pose de **meditação** com a frase **`LULYSTÊ`**.
- **`EXPLODE` (Mini Teatrinho Fiona Staples):** Cena estática ilustrada pela Fiona do Namastreze em lótus super calmo na frente enquanto sua Aura Azul gigante + fantasmas do *"Abre o Sigilo"* apavoram o Biro em pânico atrás (`assets/namastreze-explode.webp`) + firula de escuridão pulsante, olhos brilhando e balão **`ABRE O SIGILO!!`**.

### 5. PYX & KARAMELO *(Etapa 5)*
- **Visual & Mecânica de Dupla:** **Dois cachorros jogáveis ao mesmo tempo** — **Pyx** (doguinho verde bravo com coleira/plaquinha `PIX`) e **Karamelo** (vira-lata caramelo brasileiro). Alternam golpe a golpe na ordem do combo (`LP` = Pyx, `LK` = Karamelo, `MP` = Pyx, `MK` = Karamelo...).
- **Rajadão (`SP`):** Arremessam uma **águia morta** estilizada no Biro.
- **Close-up (`★`):** Close-up invocado dos dois cachorros juntos.
- **Especial (`★`):** Os dois se fundem/transformam num **Mega Cachorro de Metal Gigante (Megazord)** ilustrado pela Fiona (`assets/megazord-dog.webp`) e disparam um **Rajadão Verde e Amarelo** (feixe monumental animado em Canvas) no Biro!
- **Pose de Vitória:** Os dois **em cima da águia morta**.
- **`EXPLODE` (Mini Teatrinho Fiona Staples):** Cena estática ilustrada pela Fiona de Pyx (verde bravo) e Karamelo triunfantes em cima da águia e do Biro derrotados (`assets/pyx-karamelo-explode.webp`) + firula de faíscas verde-amarelas e balão **`AU AU PIX!!`**.

### 6. MALLIPE *(Etapa 6)*
- **Visual & Mecânica de Dupla:** **Dupla jogável simultânea** (mesmo motor de alternância de golpes do Pyx & Karamelo), vestidos no visual **festa anos 80** e lutando **de patins pretos** deslizando na arena:
  - Um de jaqueta esportiva vermelha com faixas brancas, camiseta branca, shortinho vermelho com debrum branco, faixa branca na cabeça e munhequeiras;
  - Outro de polo branca com friso na manga e shortinho azul-petróleo com debrum branco;
  - Ambos de meias listradas anos 80 e patins pretos.
- **Rajadão (`SP`):** Giro sincronizado de patins / arremesso de **globo espelhado anos 80**.
- **Close-up (`★`):** Close-up dos dois sob luzes de pista neon anos 80.
- **Especial (`★`):** Desce o **globo espelhado**, luzes de pista anos 80 e patinação ao redor do Biro, disparando uma sequência cinematográfica de **3 closes/quadros ilustrados pela Fiona** (arte de quadrinho respeitosa, sem vulgaridade, celebrando afeto e anatomia artística):
  1. **Close 1 (`assets/mallipe-sp-close1-beijo.webp`):** close romântico do **beijo na boca** entre os dois;
  2. **Close 2 (`assets/mallipe-sp-close2-dorso.webp`):** close artístico respeitoso dos dois **se tocando com o dorso desnudo** (luz quente/neon anos 80);
  3. **Close 3 (`assets/mallipe-sp-close3-costas.webp`):** quadro artístico bem-humorado dos dois **de costas**, com **adesivo/emoji de pêssego 🍑** cobrindo o bumbum (humor pop respeitoso, sem desrespeito).
- **Pose de Vitória:** Pose/close iluminado de **testas coladas**.
- **`EXPLODE` (Mini Teatrinho Fiona Staples):** Cena estática ilustrada pela Fiona dos dois deitados juntos na cama de um quarto de motel anos 80 com abajur aceso (`assets/mallipe-explode.webp`) → firula de luz piscando, `*CLICK!*`, blackout total e texto neon **`CENSURA NUNCA MAIS`**.

### 7. MY NAME IS FATIMA. I AM NOT BIBI *(Etapa 7)*
- **Nome Oficial:** **`MY NAME IS FATIMA. I AM NOT BIBI`** (curto na barra de vida: `FATIMA (NOT BIBI)`).
- **Visual em Luta:** Burca **azul-celeste plissada** com telinha nos olhos.
- **Rajadão (`SP`):** Ela arremessa a **própria burca**, que voa e envolve o Biro inteiro apertando-o até ele cair sem ar no chão (estilo Capa do Doutor Estranho). Enquanto a burca está no Biro, ela fica usando um **traje típico tradicional afegão** (anterior à obrigatoriedade da burca, ricamente bordado) até a burca retornar.
- **Close-up (`★`):** Close-up firme erguendo o véu azul cercada por mulheres diversas (**bandeira do Brasil + bandeira da Palestina** — **sem bandeira de Israel** em nenhum desenho da Fátima!).
- **Especial (`★` — `NÃO NOS CALARÃO`):** Marcha das mulheres de burca azul + ela erguendo o véu azul cercada por mulheres diversas (incluindo a bandeira do Brasil e a **bandeira da Palestina**, sem bandeira de Israel) enquanto uma onda luminosa varre o Biro.
- **Pose de Vitória:** Ela vestindo um **traje lindo de mulher moderna novaiorquina**, com a frase **`MY NAME IS FATIMA. I AM NOT BIBI`**.
- **`EXPLODE` (Mini Teatrinho Fiona Staples):** Cena épica ilustrada pela Fiona dela arrancando/erguendo o véu azul em liberdade cercada por luz e mulheres diversas (**bandeira do Brasil + bandeira da Palestina**, sem bandeira de Israel), com o Biro caído envolto pela burca ao fundo (`assets/fatima-explode.webp`) + firula de clarão dourado e frase **`MY NAME IS FATIMA. I AM NOT BIBI`**.

---

## Cronograma Passo a Passo (1 entrega jogável e publicada por vez)

1. **Etapa 1 (`v0.10.0`):** Logo Boné **`BORA PRA RUA`** + **Tela de Seleção** (grid vermelho com os 7 slots) + **Vitória Garantida** (barra do Biro zera → Pose de Vitória do Gostoso + Tela estilo **`13ORA`**) + **Remoção do Caramelo do cenário** + **Upgrade do Especial `FAZ O L`** (ilustração gigante estilo Fiona Staples da foto da funda atrás, luz reduzida).
2. **Etapa 2 (`v0.11.0`):** **`LULY`** completo (4 looks persistentes em ciclo 1→2→3, `SP` chapéu, 3 Especiais, Hang Loose).
3. **Etapa 3 (`v0.12.0`):** **`JANERAL`** completo (2 looks, `SP` balões aleatórios, `PESSOAL, EXPLODE!` + selfie com Luly, Continência).
4. **Etapa 4 (`v0.13.0`):** **`NAMASTREZE`** completo (lótus + teleporte + Aura Azul + `ATÉ TEU PAI` + `ABRE O SIGILO` + `LULYSTÊ`).
5. **Etapa 5 (`v0.14.0`):** Motor de Duplas Simultâneas + **`PYX & KARAMELO`** (`SP` águia morta, `★` Mega Cachorro de Metal + Rajadão Verde e Amarelo, Vitória em cima da águia morta).
6. **Etapa 6 (`v0.15.0`):** **`MALLIPE`** (dupla de patins anos 80, globo espelhado, beijo demorado neon, testas coladas).
7. **Etapa 7 (`v0.16.0`):** **`MY NAME IS FATIMA. I AM NOT BIBI`** (burca + traje tradicional afegão no `SP` sufocante, `NÃO NOS CALARÃO`, traje moderno novaiorquino na Vitória).
8. **Etapa 8 (`v0.17.0`):** Sistema de Finalizações **`EXPLODE`** (estética alto contraste vermelho/preto/ciano, **Lula Maromba**, **`CENSURA NUNCA MAIS`** do Mallipe e finalizações dos demais).
