# Auditoria de Navegação por Teclado, Controle & Clareza de Comandos — *Bora Pra Rua* (`2026-12-18`)

- **Data:** 18/12/2026
- **Documento:** Auditoria #4 — Navegação 100% Teclado (sem mouse), Controle Bluetooth/USB, Foco Visual e Clareza pro Jogador
- **Base auditada:** `rfmss/boraprarua` · branch `beta-torre` (`v0.55.4`)
- **Metodologia:** Inspeção integral de `src/input.js`, `src/main.js`, `src/hud-editor.js`, `index.html` e `styles/main.css` + **teste automatizado 100% teclado (zero cliques de mouse) no Google Chrome** atravessando Splash → Capa → Elenco → Torre → Luta → Pausa → Guia.

---

## 1. Resumo Executivo & Notas

| Dimensão | Nota | Veredito |
|---|---:|---|
| **Navegação por Teclado nos Menus (sem mouse)** | **3,2 / 10** | **NO-GO para experiência arcade no PC** |
| **Navegação por Controle Bluetooth/USB (Gamepad)** | **6,8 / 10** | Parcial (funciona na Capa/Elenco/Pausa, mas sem destaque visual claro e sem Torre/Oficina) |
| **Clareza dos Comandos na Tela pro Jogador** | **5,0 / 10** | Falta explicar menus, Pausa, Start/Enter, Mary (`T`) e alinhar nomes dos botões |

> **Diagnóstico direto:** Hoje o jogador de PC consegue passar da **Abertura (Splash)** apertando `Enter`, mas **trava imediatamente na Capa (`#title-modal`)** e é obrigado a pegar o mouse. **Setas e WASD não navegam em nenhum menu do jogo**, `Enter` não inicia a luta na Capa nem no Elenco nem pausa o jogo, `Space` está bloqueado globalmente até para ativar botões focados e rolar o Guia, apertar `Tab` na Capa foca botões escondidos atrás do modal (`#btn-pause`, `#btn-roster`...), e apertar **`P`** em combate achando que vai pausar **dispara o Especial `★` sem querer**!
> A excelente notícia: o motor já tem um navegador espacial 2D pronto em `_gamepadMenu()` (`src/input.js:661-722`) — basta **unificá-lo para Teclado + Controle** e corrigir 4 travas pontuais (~90 linhas no total) para o jogo inteiro virar um fliperama jogável **100% sem encostar no mouse**.

---

## 2. Matriz Real Tela × Ação (Testado ao Vivo no Chrome)

| Tela / Estado | Setas / WASD (Navegar) | `Enter` / `Espaço` (Confirmar / Start) | `Esc` / `P` (Voltar / Pausar) | Gamepad (`D-Pad` / `A` / `B` / `Start`) | Foco Visual (`:focus-visible`) |
|---|---|---|---|---|---|
| **1. Splash Gate & Intro** (`#splash-modal`) | N/A | **OK** (`Enter` e `Espaço` avançam, `main.js:4234`) | Ignorado | **OK** (`Start` e `A` avançam) | **OK** (`.splash-gate-btn:focus-visible`) |
| **2. Capa / Menu Inicial** (`#title-modal`) | **NÃO FUNCIONA** (`activeEl` fica em `BODY`) | **NÃO FUNCIONA** (`Enter` não inicia; `Space` bloqueado em `input.js:531` até com botão focado!) | Ignorado | D-Pad + `A` OK; **BUG:** `Start` abre *Luta Livre* em vez de *Modo Torre* (`input.js:718`) | **OK** (`.comic-menu-btn:focus-visible`) |
| **3. Seleção de Elenco** (`#roster-modal`) | **NÃO FUNCIONA** (não move entre os 8 lutadores) | **NÃO FUNCIONA** (`Enter` não confirma luta; 1º clique já auto-lança) | **FALHA na 1ª entrada** (`main.js:5608` exige `hasStartedFirstMatch` — não volta à Capa!) | D-Pad + `A`/`B`/`Start` OK | **AUSENTE** (`.roster-slot` não tem `:focus-visible`!) |
| **4. Totem da Torre** (`#tower-modal`) | N/A | **OK** (`Enter` e `Espaço` iniciam luta, `main.js:5114`) | **BUG:** abre **Pausa por cima da Torre** em vez de sair (`main.js:5612`) | **IGNORADO** (`tower-modal` fora de `_gamepadMenu`) | **AUSENTE** |
| **5. Combate (Luta)** | **OK** (WASD e Setas movem) | `Enter` não faz nada; `Espaço` = Defesa | `Esc` **PAUSA**; **ARMADILHA:** `P` dispara **Especial `★`** (`input.js:512`)! | **OK** (`Start` pausa/despausa, `input.js:627`) | N/A |
| **6. Ligação da Mary** (`#mary-call-dock`) | N/A | `T` atende/volta (`main.js:6811`) | **Sem tecla pra desligar** (só mouse/toque) | **SEM BOTÃO** no controle | **INVISÍVEL pro jogador** (tecla `T` não aparece na UI nem no Guia!) |
| **7. Janela `EXPLODE!`** (`#explode-prompt`) | N/A | `L`/`P` dispara (como `★`); `Enter` não dispara | `Esc` pausa | `RT` (`★`) dispara | **AUSENTE** |
| **8. Tela de Vitória SF2** (`#victory-actions-bar`) | **NÃO FUNCIONA** | `Enter`/`Espaço` **não avançam**; golpes avançam mas **BUG P0 na Torre:** reiniciam o andar (`main.js:483`)! | `Esc` abre Pausa | Golpes pulam (mesmo bug da Torre) | **AUSENTE** (`.victory-arcade-btn`) |
| **9. Pausa** (`#pause-modal`) | **NÃO FUNCIONA** (`activeEl` fica em `BODY`) | **NÃO FUNCIONA** (`#btn-pause-resume` não recebe foco) | `Esc` despausa (`main.js:5604`) | D-Pad + `A`/`B`/`Start` OK | **AUSENTE** (`.pause-btn` sem `:focus-visible`!) |
| **10. Guia `? GOLPES`** (`#guide-modal`) | **TRAVADO!** (`scrollTop` fica em `0` — `input.js:531` dá `preventDefault()` nas setas e `Space`!) | `Space` não rola nem ativa | `Esc` fecha (`main.js:5600`) | `B` fecha, mas não rola o conteúdo | **AUSENTE** (`.guide-nav-chip`) |
| **11. Oficina do Beta** (`#suggest-modal`) | `Tab` funciona só nos inputs | `Enter` envia formulário | `Esc` fecha (`main.js:5498`), mas 2º listener (`5597`) também executa! | **IGNORADO** (`suggest-modal` fora de `_gamepadMenu`) | Só `.suggest-input:focus` |
| **12. Editor de HUD** (`#hud-editor-panel`) | **NÃO FUNCIONA** (só mouse/toque) | **NÃO FUNCIONA** | `Esc` cancela (`hud-editor.js:672`) | **IGNORADO** | **AUSENTE** |
| **13. Créditos da Torre** | N/A | **OK** (`Enter`/`Espaço` saem, `main.js:5121`) | **OK** (`Esc` sai) | Sem handler dedicado | N/A |

---

## 3. Os 8 Achados Críticos (Evidência de Código + Chrome ao Vivo)

### 🔴 P0 — Bloqueiam jogar no Teclado sem mouse

1. **Zero navegação por Setas / WASD em todos os menus no Teclado**
   - **Onde:** `src/input.js:504-547` (não há handler de menu para teclado; só existe `_gamepadMenu` para controle na linha `661`).
   - **Evidência ao vivo:** na Capa, no Elenco e na Pausa, `ArrowDown`/`ArrowRight` mantiveram `document.activeElement === BODY` e não moveram nenhuma seleção.
   - **Correção:** Extrair a lógica espacial de `_gamepadMenu()` para um `navigateActiveModal(dx, dy)` compartilhado por **Teclado (`Arrow*` e `WASD` quando modal aberto)** e **Gamepad**.

2. **`e.preventDefault()` global em `src/input.js:530-532` mata `Space`, Setas e rolagem nos modais**
   - **Onde:** `src/input.js:528-535`.
   - **Causa raiz:** o `keydown` chama `e.preventDefault()` para `Space`, `ArrowUp/Down/Left/Right` e todas as teclas de 1 caractere **ANTES** de verificar `if (this.isUiBlocked && this.isUiBlocked()) return;` (linha `535`).
   - **Evidência ao vivo:** com `#btn-title-tower` explicitamente focado, apertar `Space` retornou `spaceActivatedTowerBtn: false`; dentro de `? GOLPES`, apertar `ArrowDown` e `Space` manteve `scrollTop: 0 → 0`.
   - **Correção:** Mover `if (this.isEditing() || (this.isUiBlocked && this.isUiBlocked())) return;` para **antes** do `e.preventDefault()` (mantendo `isFindShortcut` apenas se quiser bloquear `Ctrl+F`), e tratar teclas de menu no módulo unificado de navegação de modais.

3. **Zero foco inicial ao abrir modais + `Tab` vaza para os 14 botões escondidos atrás do modal**
   - **Onde:** `index.html:211-389` (14 botões no DOM antes dos modais `416+`) e `src/main.js` (`setTitleOpen`, `setRosterOpen`, `setPauseOpen`, `setGuideOpen`).
   - **Evidência ao vivo:** na Capa (`#title-modal`), apertar `Tab` 4 vezes focou `BUTTON#btn-pause` → `BUTTON#btn-roster` → `BUTTON#btn-guide` → `BUTTON#btn-sound` (**atrás do modal**!). Por isso, apertar `Enter` na Capa não inicia o jogo (`titleStillOpenAfterEnter: true`).
   - **Correção:** (a) Ao abrir qualquer modal, chamar `.focus()` imediatamente no botão primário (`#btn-title-tower`, card selecionado do Elenco, `#btn-pause-resume`, `#btn-guide-close`, `#suggest-input`); (b) aplicar **focus trap** (ou atributo nativo `inert` no fundo `#app` / controles quando um modal estiver aberto).

4. **`KeyP` dispara Especial `★` em vez de Pausar + `Enter` não atua como `START`**
   - **Onde:** `src/input.js:511-512` (`KeyL: 'SUPER'`, `KeyP: 'SUPER'`) e `src/main.js:5597-5617` (só `Escape` pausa).
   - **Impacto:** todo jogador de PC que aperta `Enter` (padrão "Start" em emuladores/fliperamas) ou `P` (padrão "Pause") durante a luta não pausa — e com **`P` queima a barra inteira de `★` sem querer**!
   - **Correção:** Mapear **`Enter`** (e `Escape`) como **`START / PAUSA`** durante a luta e **`CONFIRMAR`** em todos os menus (Capa, Elenco, Vitória, EXPLODE, Pausa); remover `KeyP` de `SUPER` (deixando `L` como `★`, alinhado com a fileira `U I O` / `J K L`!) ou usar `P` como Pausa alternativa.

### 🟠 P1 — Quebras de fluxo e foco invisível

5. **Foco visual (`:focus-visible`) ausente em quase todos os modais**
   - **Onde:** `styles/main.css` (só `.splash-gate-btn`, `.comic-menu-btn` e `.suggest-input` possuem `:focus-visible`!).
   - **Impacto:** mesmo usando Controle Bluetooth ou `Tab`, o jogador fica **cego** na Seleção de Elenco (`.roster-slot`), na Pausa (`.pause-btn`), nos botões pós-vitória (`.victory-arcade-btn`), no Guia (`.guide-nav-chip`) e na Oficina (`.suggest-tab`/`.suggest-btn`).
   - **Correção:** Adicionar regra global fiel à Bíblia 3D para todos os botões/slots interativos: destaque Amarelo `#FED501` (`outline: 4px solid #FED501; outline-offset: 2px; transform: translateY(-2px);`) + som `playUiCursor()` ao mover foco por teclado!

6. **`Esc` quebrado no Elenco (1ª vez), no Totem da Torre e duplicado na Oficina**
   - **Onde:** `src/main.js:5497-5502` e `5597-5617`.
   - **Evidência:** (a) No Elenco antes da 1ª luta, `Esc` não faz nada (`hasStartedFirstMatch === false` em `5608` — deveria voltar para a Capa!); (b) no Totem da Torre, `Esc` cai no `else if` (`5612`) e abre Pausa por cima da Torre em vez de sair da Torre (`exitTowerToTitle`); (c) na Oficina (`suggestOpen`), `5498` fecha e `5597` ainda dispara no mesmo evento se não houver `stopImmediatePropagation` ou um único despachante central de `Esc`.
   - **Correção:** Centralizar o `Escape` num único listener ordenado por prioridade de pilha: `suggestOpen → guideOpen → hudEditor.editing → pauseOpen → towerOverlayOpen → rosterOpen (volta à Capa se !hasStartedFirstMatch, fecha se já lutou) → combate (abre Pausa)`.

7. **Inconsistências do Controle Bluetooth (`_gamepadMenu`)**
   - **Onde:** `src/input.js:661-722`.
   - **Evidência:** (a) na Capa (`718`), apertar `Start` busca `#btn-title-roster` (Luta Livre) em vez de `#btn-title-tower` (Modo Torre, botão principal!); (b) `tower-modal`, `suggest-modal` e `hud-editor-panel` ficam fora da lista de modais da linha `662`; (c) no Elenco, navegar com D-Pad foca o card mas não atualiza a prévia do rodapé se não disparar preview no `focus`; (d) no Guia, D-Pad não rola o `.guide-scroll`.
   - **Correção:** Priorizar `#btn-title-tower` no `Start` (`718`), incluir `tower-modal`, `suggest-modal` e `victory-actions-bar` no menu unificado, atualizar prévia do lutador no `focus` de cada `.roster-slot` e rolar `.guide-scroll` com `Up`/`Down` quando o Guia estiver aberto.

### 🟡 P2 — Clareza pro Jogador na Interface

8. **A tela NÃO explica ao jogador de teclado como navegar menus, pausar ou chamar a Mary**
   - **Onde:** `index.html:468-500` (`#input-hint`), `index.html:754-757` (Guia `? GOLPES`), `index.html:190-202` (`#mary-call-dock`).
   - **Evidência:**
     - Na Capa, o bloco **CONTROLE BLUETOOTH** explica `MENUS: D-Pad move · A ok · B volta · Start jogar`, mas o bloco **TECLADO** (`ih-desktop`) **omite completamente menus, `Enter`, `Esc` (Pausa) e `T` (Mary)**!
     - Os nomes na Capa (`soco fraco/forte`, `SP`, `Rajadão`) divergem dos botões e do Guia (`SB/SA/SM/CB/CA/★`).
     - Quando a Mary liga no combate, não há selo `[T]` visível no celular dela (o jogador de teclado não tem como adivinhar que `T` atende).
     - Na Vitória SF2 e no Totem da Torre, não há micro-dica de tecla (`ENTER / ESPAÇO`).
   - **Correção:**
     - Adicionar 1 linha clara no `#input-hint` do desktop: **`MENUS: Setas/WASD movem · Enter ok · Esc volta/pausa`**.
     - Padronizar a legenda de golpes com os nomes dos botões: **`U/I/O` (SB/SA/SM) · `J/K/L` (CB/CA/★) · `Espaço` Defesa · `Shift` Rolar · `Esc/Enter` Pausa**.
     - Colocar badge discreto **`[T]`** junto ao celular da Mary (em desktop) e mencionar `T · Chamar Mary` no `? GOLPES` quando Millipe estiver ativo.

---

## 4. Especificação Pronta — Padrão Arcade Unificado (Teclado + Controle)

### Mapa Definitivo de Teclas (Zero Conflito)

| Contexto | Mover / Rolar | Confirmar / Start | Voltar / Pausa | Ações Especiais |
|---|---|---|---|---|
| **Splash (Abertura)** | — | `Enter` / `Espaço` / `A` / `Start` | — | — |
| **Capa / Pausa / Vitória** | `↑ ↓ ← →` ou `W A S D` ou `D-Pad` | `Enter` / `Espaço` / `A` / `Start` | `Esc` / `Backspace` / `B` | `Esc`/`Start` na Pausa = retomar luta |
| **Seleção de Elenco** | `↑ ↓ ← →` ou `W A S D` (atualiza prévia ao mover!) | `Enter` / `A` / `Start` = **LUTAR!** | `Esc` / `B` = **volta à Capa** (ou fecha se mid-match) | `C` / `Y` = trocar cenário (na Luta Livre) |
| **Totem da Torre** | — | `Enter` / `Espaço` / `A` / `Start` = pular carga | `Esc` / `B` = sair pro Menu | — |
| **Guia `? GOLPES`** | `↑ ↓` / `PgUp` / `PgDn` = **rolar guia** | `Enter` / `Esc` / `B` = fechar e jogar | `Esc` / `B` | `1` / `2` / `3` = pular seção |
| **Combate (Luta)** | `W A S D` ou `↑ ↓ ← →` | **`Esc` ou `Enter` ou `P` = PAUSA** (`Start` no controle) | `Espaço` / `LB` = Defesa · `Shift` / `LT` = Rolar | `U I O` (`SB SA SM`) · `J K L` (`CB CA ★`) · `T` (Mary) · `F8` (Print) · `F9` (Rec) |

### Esqueleto Técnico Mínimo para Implementar (~1–2h)
1. **Criar `src/menu-nav.js` (~80 linhas)** com `getTopActiveModal()`, `focusPrimaryInModal(modal)`, `moveFocus2D(modal, dx, dy)` (reaproveitando o algoritmo de pontuação geométrica já pronto em `src/input.js:683-699`!) e 1 único listener `keydown` de menus que roda **apenas quando há modal aberto** (ou `victory-actions-bar` visível) e **nunca** quando foco está em `<input>`/`<textarea>`.
2. **Corrigir `src/input.js`:**
   - Mover o check `isUiBlocked()` para **antes** do `e.preventDefault()` na linha `530`.
   - Remover `KeyP: 'SUPER'` (linha `512`) e deixar `KeyL: 'SUPER'`; ligar `Enter`/`KeyP` ao `onPauseToggle()` durante o combate.
   - Fazer `_gamepadMenu()` chamar o mesmo `moveFocus2D()` de `src/menu-nav.js` e trocar `#btn-title-roster` por `#btn-title-tower` no `Start` (`718`).
3. **Corrigir `src/main.js`:**
   - Unificar os 3 listeners de `Escape` (`5121`, `5497`, `5597`) numa única pilha de prioridade incluindo `towerOverlayOpen` e `rosterOpen` pré-1ª luta.
   - Chamar `focusPrimaryInModal()` em `setTitleOpen`, `setRosterOpen`, `setPauseOpen`, `setGuideOpen` e `showVictoryActions`.
   - No Elenco, separar **selecionar** (foco/hover/1º clique mostra prévia) de **confirmar** (`Enter` / `▶ LUTAR!` / 2º clique no mesmo card).
4. **Atualizar `styles/main.css` e `index.html`:**
   - Adicionar `:focus-visible` amarelo 3D (`#FED501`) em `.roster-slot`, `.pause-btn`, `.victory-arcade-btn`, `.guide-nav-chip`, `.suggest-tab`, `.suggest-btn`, `.util-btn` e `.preset-btn`.
   - Atualizar `#input-hint` (Capa) com a linha de **MENUS** e badge `[T]` no dock da Mary.
