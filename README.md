<div align="center">

<img src="./assets/logo-bora-pra-rua.webp" width="380" alt="Bora Pra Rua — Jogo de Luta 2D Brasileiro" />

### Fliperama arcade 2D brasileiro — abra no navegador e jogue de graça, sem instalar nada.

[**▶ Jogar agora no navegador ↗**](https://boraprarua.games/?ref=github) · [APK Android verificável](https://github.com/rfmss/boraprarua/releases/latest) · [English](#english)

<br />

<img src="./assets/og-bora-pra-rua.jpg" width="100%" alt="Bora Pra Rua — Captura oficial do elenco e arena" />

</div>

---

## Como jogar em menos de 1 minuto

1. Abra **[boraprarua.games](https://boraprarua.games/?ref=github)** no celular (em pé ou deitado) ou no PC.
2. Escolha **Modo Torre** ou **Luta Livre / Treino**, selecione seu lutador e comece.
3. Gratuito, sem cadastro, sem anúncios e funciona offline após o primeiro carregamento — com opção de instalar como **PWA** (ícone curto `Bora`) ou baixar o **[APK Android verificável](https://github.com/rfmss/boraprarua/releases/latest)** (compilado no GitHub Actions com Atestado SLSA, SHA-256 e link VirusTotal).

## Principais recursos

- **8 lutadores jogáveis (64 poses cada) + Mary Tag-In:** Gostoso da Paulista, Luly, Janeral, Namastreze, Pyx & Karamelo, Mallipe, Fátima e Millipe — golpes exclusivos, projéteis, **RAJADÃO** e finalização **EXPLODE!**.
- **Modo Torre (Conquista & Rápida):** 8 andares, Fase Bônus (*Muro das Fake News*), Sub-Chefe, Chefão Final e finais dedicados.
- **7 cenários vivos em 60 Hz:** Rua Brasileira, Av. Paulista, Brasília, Praia do Nordeste, Cascais, Cabana na Floresta e Arena Quântica PB.
- **Combate arcade:** rounds de `90s`, combos de chão e aéreos, **QUEBRA TUDO!!**, defesa e rolamento.
- **Controles:** D-pad 3D + 6 botões + **Editor Livre de HUD** no celular; teclado (`WASD`/Setas + `U/I/O/J/K/L`, `Espaço` defesa, `Shift` rolar, `Enter`/`Esc` pausa) e suporte nativo à **Gamepad API** no PC/Bluetooth.
- **Áudio e captura:** trilha 8-bit por cenário, narrador brasileiro opcional, efeitos em MP3 44,1 kHz (créditos em [docs/CREDITOS-AUDIO.md](docs/CREDITOS-AUDIO.md)), captura de tela (`PRINT`) e gravador de vídeo (`● REC`).

## Autoria e processo

Criado e dirigido por **[Rafa Mass](https://rafa.pro.br)** (*Creative Technologist | LLM-Native Builder*), usando IA na programação e nos testes. Obra artística independente, gratuita e satírica, sem coleta de dados pessoais nem anúncios.

- **Site oficial:** [boraprarua.games](https://boraprarua.games/?ref=github)
- **Política de Privacidade:** [boraprarua.games/privacidade.html](https://boraprarua.games/privacidade.html)
- **Portfólio e outros projetos:** [rafa.pro.br](https://rafa.pro.br)

<details>
<summary><strong>Rodar localmente</strong></summary>

Não há etapa de build obrigatória — sirva a raiz com qualquer servidor HTTP estático:

```bash
python3 -m http.server 8080
# Abra http://127.0.0.1:8080/
```

</details>

---

<a id="english"></a>

## English

**Bora pra Rua** is a free, satirical 2D Brazilian arcade fighting game playable directly in the browser (mobile and desktop, offline-first PWA + verifiable Android APK) — no install, no account, no ads.

*Note on language: menus and satirical cultural references are in Brazilian Portuguese.*

- **[▶ Play in browser ↗](https://boraprarua.games/?ref=github)** — 8 fighters, 7 stages, 8-floor Tower Mode, touch HUD editor, keyboard and gamepad support.
- Created and directed by **[Rafa Mass](https://rafa.pro.br)** (*Creative Technologist | LLM-Native Builder*), built with AI assistance.

## Licença

Código-fonte original sob licença **[MIT](LICENSE)**. Artes, sprites, textos criativos e bibliotecas de áudio em `assets/` possuem regimes próprios e **não** estão cobertos pela licença MIT — consulte [docs/CREDITOS-AUDIO.md](docs/CREDITOS-AUDIO.md).
