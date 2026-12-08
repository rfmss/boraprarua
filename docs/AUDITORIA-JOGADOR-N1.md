# Auditoria "Jogador Nº 1" — Pré-lançamento (08/12/2026)

> Status: **só planejamento, nenhum código alterado.** Retomada após limite de cota dos modelos.
> Princípio: **design como guia do usuário** — o olho bate e vai direto no que importa. Sem frase boba, sem área nobre desperdiçada, com storytelling e fortíssimo.

## 1. Como fazer a visita (a "banca")

Cada especialista olha **o mesmo build** (celular retrato, celular paisagem, tablet 16:10) por **5 minutos cronometrados**, sem manual, e anota só o que **tropeça**. Cada um entrega no máx. 5 achados, ordenados por severidade (P0 bloqueia lançamento · P1 incomoda · P2 polimento).

| # | Persona | Posição que só ela ocupa | Pergunta-guia |
|---|---|---|---|
| 1 | **Diretor de UX de jogo de luta** (ex-Capcom/NRS) | HUD de combate | Em 1s dá pra saber: quem sou eu, quanta vida, quanto tempo, quantos rounds? |
| 2 | **Game Designer de onboarding** | Primeiros 30s | Alguém que nunca viu o jogo sabe o que apertar sem abrir `? GOLPES`? |
| 3 | **Diretor de Arte / Cor** | Hierarquia visual | Qual é o elemento mais forte da tela? É o certo? Há competição de contraste? |
| 4 | **Especialista em Mobile Touch / Acessibilidade** | Controles | Polegar alcança tudo? Alvos ≥ 48px? Daltonismo (vermelho × azul dos lados)? |
| 5 | **Redator / Narrative Designer** | Texto na tela | Cada frase diz **o quê** e **o porquê**? Cortar toda frase decorativa. |
| 6 | **Diretor de Áudio** | Feedback | Todo evento importante tem som? Nada sobrepõe voz do locutor? |
| 7 | **Jurídico/Sátira** | Aviso e marcas | Aviso de paródia visível? Nada de áudio/arte com direitos? |
| 8 | **QA de performance** | 60 fps em tablet VAIO | Especiais e EXPLODE seguram frame rate? |

**Método:** (a) captura de tela por estado (capa → seleção → abertura → luta → especial → EXPLODE → vitória → opções); (b) "teste dos 3 segundos" por tela; (c) tabela única de achados `tela · problema · severidade · correção de 1 linha`; (d) só depois ajustamos, em lotes pequenos, o que for P0/P1.

**Telas a cobrir:** capa/título · seleção de elenco · abertura `BORA pra RUA` · HUD de luta · barra superior · `⚙ OPÇÕES` · `? GOLPES` · cinemática de Especial · `EXPLODE ELE!!` · vitória SF2 · pausa.

## 2. Anotação do autor (prioridade de design)

- **Rostinhos (retratos) devem ficar junto da barra de vida**, encostados na ponta da barra (P1 à esquerda, Biro à direita), como em SF/KOF/MvC. Hoje `_drawHealthBar` em [renderer.js](../src/renderer.js#L3539) só desenha etiqueta de nome + barra — **sem retrato**.
  - Proposta: retrato quadrado chanfrado (~1.6× a altura da barra) na extremidade externa, moldura amarela (P1) / azul (Biro), com estado: normal → **dor** quando vida < 30% → **piscando** em dano forte. Reaproveitar os retratos HD já existentes (`assets/*-portrait*`/cards do elenco).
  - Para duplas (Mallipe, Pyx & Karamelo): retrato duplo sobreposto.

## 3. Básico de interface dos jogos populares que **ainda não usamos**

Checklist comparando com SF6, MvC, KOF, Brawlhalla, Smash, Mortal Kombat e mobile (Brawl Stars, Mobile Legends):

**HUD de luta (P0/P1)**
1. **Retrato junto da barra de vida** (item 2 acima).
2. **Medidor de Super/Rajadão visível** (barra de energia em segmentos) — hoje o jogador não vê quando `★` está pronto. *Essencial.*
3. **Indicador de rounds ganhos** (pips/estrelas ao lado do relógio).
4. **Contador de combo com dano/% e "hits"** colado no lado de quem apanha (já existe títulos; falta posição fixa e dano).
5. **Aviso de "Super pronto"** (brilho/pulso na barra + botão `★` acendendo).
6. **Barra de vida com dano "fantasma"** — já temos (`displayHp`) ✔.

**Fluxo e menus (P1)**
7. **Botão de Pausa real** (`II`) com menu: Continuar · Reiniciar · Trocar lutador · Opções · Sair. Hoje só reinicia (`↻ 90s`).
8. **Lista de movimentos acessível na pausa** (como Training Mode) — reaproveitar `? GOLPES`.
9. **Tutorial/Treino guiado de 30s** na 1ª partida (mostrar D-Pad → LP → SP → ★), com dica contextual de botão.
10. **Dicas rotativas na tela de carregamento** (curtas, úteis — nada de frase vazia).
11. **Modo Treino** com Biro: contador de dano, reset de posição, mostrar inputs.
12. **Volume separado** (Música / Efeitos / Vozes) e opção de **legendas** para locutor.
13. **Estatísticas pós-luta discretas** (maior combo, hits, tempo) *sem* cartela pesada — respeitando a Lei do SF2 Limpo.

**Feedback e clareza (P1/P2)**
14. **Indicador visual de hit/block/counter** ("BLOCK", "COUNTER!") junto ao hitspark.
15. **Marcador de distância/edge-of-screen** quando o jogador sai de quadro no pulo.
16. **Acessibilidade**: modo daltônico (formas além de cor), opção de reduzir tremor/flash (epilepsia — importante para os flashes de Especial!), aumento de texto.
17. **Vibração configurável por evento** (já temos por grupo ✔).
18. **Tela de seleção com preview animado + stats rápidos** (já planejado, Fase 2 item 8).
19. **Cartela de personagem** com ícones simples: Velocidade · Força · Alcance.
20. **Créditos / Sobre / Dona Zeli Games** acessíveis do menu principal (+ link do aviso legal).
21. **Persistência**: último lutador escolhido, continuar de onde parou.
22. **Instalar PWA** (prompt amigável "Adicionar à tela inicial").

## 4. Regra de ouro de texto (Redator)

Toda legenda/botão responde **O QUÊ** + **PRA QUÊ**. Exemplos: `? GOLPES` → ok; "AQUECENDO A PAULISTA..." só vale se mostrar % real. Cortar textos que não digam ação ou estado.

## 5. Status de Execução (`v0.42.0` — 08/12/2026)

1. **Lote A (`v0.41.2`) — Concluído:** estabilização técnica (zero 404 de áudio, Gamepad corrigido, `ExplodeDirector` otimizado, ~6,9 MB de assets mortos removidos) + Fase 1 do Roadmap (botões maiores, escalas unificadas, Gostoso atrás do ponto, especiais no chão sem linha).
2. **Lote B (`v0.42.0`) — Concluído:** retratos na barra de vida (com dor no Biro), pips de vitórias seguidas, Pausa real (`II`) com barra superior enxuta (5 botões), limpeza de texto/capa/boot/opções, callouts `BLOCK!`/`COUNTER!`/`AIR LAUNCH!` e opção `REDUZIR FLASH`.
3. **Próximo (Lote C — Vibração *Marvel vs. Capcom*):**
   - Efeito vermelho + silhueta azul nos Especiais e splash *Dona Zeli Games™*.
   - Golpe Secreto *Shun Goku Satsu* do Luly (13 Hits + Farda de Marechal).
