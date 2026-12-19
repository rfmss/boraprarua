<div align="center">

<img src="./assets/logo-bora-pra-rua.webp" width="380" alt="Bora Pra Rua — Jogo de Luta 2D Brasileiro" />

### Fliperama arcade 2D brasileiro — gratuito, leve e 100% offline no navegador.

[![Jogar Agora](https://img.shields.io/badge/JOGAR_AGORA-BORAPRARUA.GAMES-FD0002?style=for-the-badge&labelColor=0A1638)](https://boraprarua.games/)
[![PWA Offline](https://img.shields.io/badge/PWA-100%25_OFFLINE-00A859?style=for-the-badge&labelColor=0A1638)](https://boraprarua.games/)
[![APK Android](https://img.shields.io/badge/APK_ANDROID-VERIFICADO_SHA--256-0076D6?style=for-the-badge&labelColor=0A1638)](https://github.com/rfmss/boraprarua/releases/latest)
[![Stack](https://img.shields.io/badge/VANILLA_JS-HTML5_CANVAS_60HZ-FED501?style=for-the-badge&labelColor=0A1638)](https://boraprarua.games/)

<br />

<img src="./assets/og-bora-pra-rua.jpg" width="100%" alt="Bora Pra Rua — Captura oficial do elenco e arena" />

</div>

---

## Sobre o jogo

**Bora Pra Rua** é um jogo de luta arcade 2D independente, satírico e gratuito criado por **Rafa Mass (`@xrafamass`)**. Feito em **HTML5 Canvas + Vanilla JavaScript + Web Audio API** sem frameworks externos, roda direto no celular (em pé ou deitado) e no PC — e pode ser instalado como aplicativo **PWA 100% offline**.

### Principais recursos

- **8 lutadores jogáveis (64 poses cada) + Mary Tag-In:** Gostoso da Paulista, Luly, Janeral, Namastreze, Pyx & Karamelo, Mallipe, Fátima e Millipe — cada um com golpes exclusivos, projéteis, **RAJADÃO** (especiais cinematográficos) e finalização **EXPLODE!**.
- **Modo Torre (Conquista & Rápida):** escalada arcade de 8 andares com infectados pelo Vírus do Birolismo, Fase Bônus (*Muro das Fake News*), Sub-Chefe, Chefão Final e finais dedicados.
- **7 cenários vivos em 60 Hz:** Rua Brasileira, Av. Paulista, Brasília, Praia do Nordeste, Cascais, Cabana na Floresta e Arena Quântica PB.
- **Combate arcade responsivo:** rounds de `90s`, combos de chão e aéreos, **QUEBRA TUDO!!** (combo breaker com recuperação de vida), defesa e rolamento.
- **Controles para qualquer dispositivo:**
  - **Celular (vertical e horizontal):** D-pad 3D ilustrado + 6 botões arcade + **Editor Livre de HUD** (arraste, redimensione e ajuste opacidade e vibração).
  - **PC & Controle Bluetooth/USB:** navegação 100% por teclado (`WASD`/Setas + `U/I/O/J/K/L`, `Espaço` defesa, `Shift` rolar, `Enter`/`Esc` pausa) e suporte nativo à Gamepad API com vibração.
- **Áudio espacial & compatibilidade universal:** trilha 8-bit por cenário, narrador brasileiro (com opção de desligar na Pausa), impacto K.O. + torcida em camadas e 317 efeitos em MP3 44,1 kHz (compatível com iOS Safari, Android e Desktop). Créditos completos em [docs/CREDITOS-AUDIO.md](docs/CREDITOS-AUDIO.md).
- **Instalação 100% offline:** direto pelo navegador (**PWA** — ícone curto **`Bora`**) ou via **[APK Android verificável](https://github.com/rfmss/boraprarua/releases/latest)** compilado na nuvem pelo GitHub Actions com Atestado SLSA, hash SHA-256 e link VirusTotal.
- **Ferramentas integradas:** captura de print com marca d'água (`PRINT`) e gravador de vídeo in-game (`● REC` em MP4/WebM).

---

## Rodar localmente

Não há etapa de build obrigatória — basta servir a raiz com qualquer servidor HTTP estático:

```bash
python3 -m http.server 8080
```

Depois abra `http://127.0.0.1:8080/` no navegador.

## Privacidade & Isenção

- **Site oficial:** [boraprarua.games](https://boraprarua.games/)
- **Política de Privacidade:** [boraprarua.games/privacidade.html](https://boraprarua.games/privacidade.html)
- Obra artística independente, gratuita e satírica, sem coleta de dados pessoais nem anúncios.

---

<div align="center">

Desenvolvido por **[Rafa Mass](https://rafa.pro.br)** · [@xrafamass](https://x.com/xrafamass)

</div>
