# Histórico de Versões — Bora Pra Rua

Arquivo de referência histórica extraído de `AGENTS.md` para manter as regras ativas do projeto enxutas e sem truncamento de contexto.

---

## v0.9.5 → v0.9.29 (05/12/2026) — Base Jogável, Carcaça Game Boy & Especial FAZ O L

- **Identidade & Migração:** Jogo rebatizado para **Bora Pra Rua** (`rfmss/boraprarua`). Round de 90s (`ROUND_TIME_SECONDS = 90`), abertura diagonal estilo *Street Fighter Alpha 3* (`BORA / pra / RUA` → `LUTAR!`), nomenclatura oficial (`RAJADÃO`, `EXPLODE` e escala oficial de hits `1..51+`).
- **Carcaça Física Game Boy Horizontal + Retrato (`v0.9.5`–`v0.9.28`):** Zero `#000000`/`#ffffff` absolutos, toggle `☀ DIA ↔ 🌙 NOITE`, modo retrato vertical jogável (`bpr_hud_layout_portrait_v1`), PWA auto-update sem cache preso (`sw.js` + `updateViaCache: 'none'`), Editor Livre transacional (`src/hud-editor.js`).
- **Áudio & Trilha (`v0.9.5`–`v0.9.20`):** BGM aleatória (`rage-against-it-all.mp3` e `rage-against-it-all-2.mp3`), 34 SFX/vozes normalizados (`announcer_round1.ogg`, `special_fazol_call.ogg`, `special_fazol_brasil.ogg`).
- **Combate & Especial `FAZ O L` (`v0.9.9`–`v0.9.29`):** Molde Funko Pop base, identidade Estrela Branca + Vermelho, Guia `? GOLPES` + aviso legal, barra superior enxuta + fullscreen + painel de opções, combo→especial blindado, cinemática 4 atos `FAZ O L` com artes Fiona Staples e 4 especiais no `SP` (Hadouken, Granada, Shoryuken, Tatsumaki).

## v0.10.0 → v0.19.0 (05/12/2026) — Plano de Elenco Completo (7 Slots Jogáveis)

- **Etapas 1–8 entregues (`v0.10.0`–`v0.17.0`):** Logo Boné azul, Tela de Seleção em grid vermelho (7 slots + `🎲 ALEATÓRIO` sempre contra o Biro com Vitória Garantida), todos os 7 slots jogáveis (Gostoso da Paulista, Luly, Janeral, Namastreze, Pyx & Karamelo, Mallipe, Fatima) com especiais e finalizações `EXPLODE`.
- **Upgrade Visual & Refino de Especiais (`v0.18.0`–`v0.19.0`):** Mallipe e Fatima portados para rig articulado, Namastreze/Pyx & Karamelo refinados, Urna Eletrônica 3D, Cabine 3D, avalanche social do Janeral, Megazord Mecha-Dog, pista neon/globo espelhado do Mallipe, Marcha das Mulheres da Fatima e pôsteres `EXPLODE` em xilogravura 3-cores.

## v0.21.0 → v0.24.2 (06/12/2026) — Artes Fiona, Áudio Limpo & Motor Sprite Sheet

- **`v0.21.0`:** 9 artes Fiona integradas (`fatima-closeup.webp` corrigida com bandeira da Palestina, `megazord-dog.webp`, 4 artes `EXPLODE`, 3 closes do Mallipe) + 11 novos áudios normalizados.
- **`v0.22.0`:** Envelope limpo de especiais com fade-out sem sobreposição, BGM de volta às 2 faixas 8-bit do Suno, 14 FX vocais CC0 de combate normalizados, auditoria de jogabilidade (bloqueio de rolagem no teclado, *jump-in → crouch*, cronômetro pausado durante especiais).
- **`v0.23.0`–`v0.23.5`:** Remoção de áudio com direitos autorais (*Anunciação*), zero especial mudo (`special_mallipe_80s.ogg`, `special_namastreze_zen.ogg`), tela de loading `#boot-loader`, áudio universal `explode_universal.ogg`, explosão em sprite sheet do Janeral, fullscreen livre no Android Chrome.
- **`v0.24.2`:** Piloto oficial do motor de Sprite Sheets `4×4` (`src/sprite-sheet.js`) e criação da `docs/BIBLIA-SPRITES-ANIMACAO.md`.

## v0.25.0 → v0.40.0 (06–07/12/2026) — Identidade HQ + Nova Leva `ask64` com *Smear Frames*

- **`v0.25.0`–`v0.26.0`:** Motor 3 Folhas / 48 Poses (`ask48`) publicado para Biro (`ref_h=224`), Luly e Janeral.
- **`v0.27.0`–`v0.28.0`:** Identidade Visual HQ / Marvel Tōkon em todas as telas e HUD, validada em 3 resoluções.
- **`v0.31.0`–`v0.33.1`:** 6º Mandamento (*Smear Frames* & plasticidade elástica), motor Padrão Ouro `ask64` (4 folhas = 64 poses com `LP ≠ MP ≠ HP` e `LK ≠ MK ≠ HK`), folha oficial de 16 projéteis Fiona (`projectiles-sheet.webp`), Storytelling Completo da **Fatima** (112 poses, Burca → Reveal → Vitória NY) e **Vitória Limpa estilo Street Fighter II** (placar transparente direto no canvas).
- **`v0.34.0`–`v0.40.0`:** Fechamento 7/7 do elenco jogável no padrão `ask64` + *Smears*: **Mallipe** (128p Salão → Patins Anos 80), **Gostoso da Paulista** (64p Muay Thai), **Pyx & Karamelo** (64p dupla canina), **Namastreze** (64p Monge em Lótus + Stand Azul), **Luly** (128p Campanha → Presidente) e **Janeral** (128p Brasil → Farda de General).

## v0.41.0 → v0.49.8 (08/12/2026) — Abertura Arcade, Bíblia 3D Extrudada & Diretor de `EXPLODE`

- Abertura arcade interativa (`#splash-modal`) + logo SVG vetorial 3D extrudado (`assets/logo-bora-pra-rua.svg`) + menus e modais na Bíblia Visual 3D Extrudada + suporte a Controle Bluetooth + modal de sugestão via GoatCounter (`#suggest-modal`).
- **`v0.49.6`–`v0.49.8`:** Diretor cinemático dos 7 `EXPLODE`s (`src/explode-director.js`, `src/explode-data.js`) com consequência permanente na vitória (jaula trancada, escombros do muro, Biro enrolado na bandeira/burca, cratera PIX, cinzas+sapatos, quarto anos 80), Z-order `Biro → Efeito → Herói`, separação cênica garantida e assinatura do bezel `Bora Pra Rua • dev @xrafamass`.
