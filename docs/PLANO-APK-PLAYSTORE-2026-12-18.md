# Plano Técnico & Operacional — APK Verificável + Google Play Store (*Bora Pra Rua* · 2026)

- **Data:** 18/12/2026
- **Documento:** Auditoria #3 — Preparação do *Bora Pra Rua* para **APK Instalável Verificável contra Vírus** e **Google Play Store (`.aab`, Android 16 / API 36)**
- **Base analisada:** `rfmss/boraprarua` · branch `beta-torre` (`v0.55.4`)

---

## 1. Diagnóstico do que Já Temos vs. o que Foi Montado Agora

### O que o repo já trazia pronto
- **Bundle 100% estático** (HTML + Vanilla ES Modules + CSS + WebP + áudio local), zero dependências de runtime e zero servidor obrigatório.
- **Peso enxuto:** `90,55 MB` no repo → **`87,25 MB` no bundle Android limpo** (bem abaixo do teto de `200 MB` do módulo base de um `.aab` na Google Play; cai para ~`75 MB` se padronizar BGMs em 112 kbps).
- **Base visual & controles:** `manifest.webmanifest`, ícones do Chapéu Panamá (`192` e `512`), tela cheia responsiva, D-Pad + 6 botões + Gamepad Bluetooth/USB.

### O que foi montado e entregue neste commit (sem alterar o site estático!)
1. **`privacidade.html`** (`https://boraprarua.games/privacidade.html`): Política de Privacidade pública em PT-BR exigida pela Google Play (separando Versão Web e Versão Android Bunker com coleta zero).
2. **`android-app/`** (wrapper **Capacitor 7** 100% isolado — não cria `node_modules` nem `package.json` na raiz do site):
   - `android-app/package.json` & `android-app/capacitor.config.json` (`appId: games.boraprarua.app`, `androidScheme: https`, `webContentsDebuggingEnabled: false`).
   - `android-app/prepare-web.mjs`: monta `android-app/www/` 100% offline removendo 4 arquivos mortos/órfãos (`poster-bora-pra-rua.png`, `logo-bora-pra-rua.svg`, `special_coringa_*`), removendo Google Fonts e GoatCounter (zero tráfego externo / zero rastreadores), desativando registro redundante de Service Worker dentro do WebView nativo e, no canal `--channel=playstore`, **removendo completamente o bloco PIX** para conformidade estrita com o *Google Play Billing*.
   - `android-app/patch-android.mjs`: aplica hardening automático sobre o projeto Gradle gerado:
     - **`targetSdkVersion = 36` (Android 16 — obrigatório Google Play a partir de 31/08/2026)**, `compileSdk = 36`, `minSdk = 24` (Android 7+, cobre 99%+ do Brasil).
     - **Dieta Zero de Permissões no `AndroidManifest.xml`:** remove `INTERNET` por padrão (Bunker 100% offline!) e mantém **apenas `VIBRATE`** (zero `REQUEST_INSTALL_PACKAGES`, zero `LOCATION`, zero `SMS`, zero `CAMERA`, zero `CONTACTS`).
     - **Sem ofuscadores/packers heurísticos** (`minifyEnabled false` no glue nativo) + `noCompress` em WebP/MP3/OGG/M4A (carregamento instantâneo!).
     - **Ícone Adaptativo** do Chapéu Panamá + **Tela Cheia Imersiva** (`MainActivity.java`) + assinatura **v1/v2/v3**.
3. **`.github/workflows/android-release.yml`**: pipeline público e auditável no **GitHub Actions** que compila `.apk` + `.aab` na nuvem, valida assinatura com `apksigner verify --print-certs`, gera `SHA256SUMS.txt` + `VERIFICACAO.txt`, gera link direto do **VirusTotal**, emite **Atestado SLSA de Proveniência do GitHub** (`actions/attest-build-provenance@v2`) e publica como Artefato ou GitHub Release.

---

## 2. Por que Capacitor (e NÃO TWA / Bubblewrap)?

| Critério | **Capacitor (Escolhido)** | TWA / Bubblewrap |
|---|---|---|
| **Bunker 100% offline desde o 1º segundo** | **Sim** (todos os 87 MB já nascem dentro do APK) | **Não** (depende de internet na 1ª abertura + SW do Chrome) |
| **APK direto (sideload) sem barra de URL** | **Sim**, nativo | **Não** (exige `/.well-known/assetlinks.json` no domínio) |
| **Gera APK + AAB Play Store no mesmo projeto** | **Sim** (`assembleRelease` + `bundleRelease`) | Sim |
| **Futuro "Fliperama Ambulante" (`:8080`) no Bunker 2P** | **Sim** (basta 1 plugin Kotlin local no mesmo projeto) | **Impossível** (Chrome não abre servidor HTTP/WS) |

---

## 3. Como Gerar um APK Instalável & 100% Verificável Contra Vírus

### Passo A — Testar o pipeline AGORA (sem nem criar chave ainda!)
1. No GitHub (`rfmss/boraprarua`), vá na aba **Actions** → **Android APK & Play Store AAB (Build Verificavel)** → **Run workflow** (na branch `beta-torre`).
2. Sem Secrets configurados, ele gera automaticamente um **`bora-pra-rua-v0.55.4-apk-debug.apk`** + `SHA256SUMS.txt` + `VERIFICACAO.txt` + Atestado SLSA para você baixar e instalar no seu Android em 5 minutos!

### Passo B — Criar sua Chave Oficial de Assinatura (`release.jks`) — FAZER 1 ÚNICA VEZ
Rode no seu PC (`Minilinux` ou qualquer máquina com JDK instalado — **NUNCA commite o arquivo `.jks` no git!**):

```bash
keytool -genkeypair -v \
  -keystore bora-pra-rua-release.jks \
  -alias boraprarua \
  -keyalg RSA -keysize 2048 -validity 10000
```

> [!CAUTION]
> **Guarde `bora-pra-rua-release.jks` e as senhas em 2 backups offline seguros** (pendrive / gerenciador de senhas). Se perder essa chave, você nunca mais consegue atualizar o mesmo aplicativo para quem instalou o APK direto!

Converta a chave para Base64 (para colocar no GitHub Secrets):
```bash
base64 -w 0 bora-pra-rua-release.jks > keystore.b64.txt
```

Cadastre em **GitHub → Settings → Secrets and variables → Actions → New repository secret**:
- `BPR_KEYSTORE_BASE64`: conteúdo inteiro de `keystore.b64.txt` *(apague o `.txt` depois!)*
- `BPR_KEYSTORE_PASSWORD`: senha da keystore
- `BPR_KEY_ALIAS`: `boraprarua`
- `BPR_KEY_PASSWORD`: senha da chave
- *(Opcional)* `VIRUSTOTAL_API_KEY`: chave gratuita de `virustotal.com` para o workflow enviar o APK automaticamente e já publicar o scan `0/65` pronto!

### Passo C — Como Qualquer Pessoa Verifica que o APK Não Tem Vírus (5 Camadas)
1. **Código-fonte 100% público + Build no GitHub Actions:** o binário não sai do PC de ninguém — qualquer auditor confere o log público da compilação e o **Atestado SLSA** na página da Release.
2. **Conferência de integridade (`SHA-256`):**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
3. **Conferência da assinatura criptográfica:**
   ```bash
   apksigner verify --verbose --print-certs bora-pra-rua-v0.55.4-apk.apk
   ```
4. **Escaneamento independente no VirusTotal (~65 antivírus):** link público `https://www.virustotal.com/gui/file/<SHA256>` publicado direto na Release (mesmo sem `VIRUSTOTAL_API_KEY`, basta arrastar o APK uma vez em `virustotal.com` e o link já ativa para todo mundo!).
5. **Transparência sobre o Google Play Protect (sideload):**
   - Por ser uma chave nova fora da Play Store, o Android pode exibir nos primeiros dias *"App de desenvolvedor não verificado — Enviar para análise"* mesmo com `0/65` no VirusTotal (heurística de baixo volume).
   - **Como limpar:** (a) nunca adicionar auto-updater interno que baixa APK; (b) manter apenas a permissão `VIBRATE` (Dieta Zero já aplicada); (c) enviar o APK assinado no formulário oficial de revisão de falso positivo do Google Play Protect; (d) **publicar na Google Play Store**, que zera 100% dos alertas no Android.

---

## 4. Roteiro Completo para Publicar na Google Play Store (Regras 2026)

### Pré-requisitos de Código Antes de Enviar o `.aab` (Recomendado Fechar)
1. **Fechar os P0s de gameplay da Auditoria #1 (`docs/AUDITORIA-BANCA-2026-12-18.md`):** crash da Mary (`src/main.js:6764`), Super infinito (`0 || 8`), avanço da vitória na Torre e cortes de texto em Mobile Paisagem/Retrato.
2. **Auto-hospedar `Barlow Condensed` (`.woff2`) em `assets/fonts/`:** como `prepare-web.mjs` remove o link online do Google Fonts para manter o APK 100% offline, ter os `.woff2` locais garante tipografia 100% idêntica à Web!
3. **Limpar compliance de áudio (`docs/CREDITOS-AUDIO.md`):** os 2 órfãos `special_coringa_*` já são excluídos automaticamente pelo `prepare-web.mjs`; revisar/substituir os 8 `.ogg` com tags de vídeo/CapCut para evitar risco de denúncia de copyright na Play Store.
4. **Publicar `privacidade.html` em `main`:** garantir que `https://boraprarua.games/privacidade.html` responda `200 OK` antes de preencher o Play Console.

### Gerar o `.aab` da Play Store (1 Clique)
No GitHub Actions → **Run workflow**:
- `channel`: **`playstore`** *(remove PIX/doação e rastreadores)*
- `version_name`: ex. `1.0.0`
- `version_code`: ex. `10000` *(sempre inteiro crescente a cada upload!)*
- Baixe **`bora-pra-rua-v1.0.0-playstore.aab`** dos artefatos.

### Checklist do Google Play Console (2026)
- [ ] **Conta Google Play Console** ativa (taxa única US$ 25; verificação de identidade D-U-N-S se empresa ou RG/CPF se pessoal).
- [ ] **Formato & API:** enviar `.aab` assinado (`targetSdk = 36` / Android 16 — já travado em `patch-android.mjs`!). Ativar **Play App Signing** (o Google gerencia a chave final de distribuição e usa sua keystore como *Upload Key*).
- [ ] **Política de Privacidade:** informar `https://boraprarua.games/privacidade.html`.
- [ ] **Formulário *Data Safety* (Segurança dos Dados):** responder **"Não, o app não coleta nem compartilha dados de usuários"** *(100% verdadeiro na build Android, pois GoatCounter e permissão `INTERNET` foram removidos!)*.
- [ ] **Questionário *IARC* (Classificação Indicativa):** categoria *Jogo de Luta Cartunesco / Sátira*, violência fantasiosa/cartoon sem sangue realista, sem interação online (na v1), sem compras no app, sem anúncios.
- [ ] **Acesso ao App:** livre, sem login.
- [ ] **Declaração de Anúncios:** "Não, meu app não contém anúncios."
- [ ] **Peças Gráficas da Ficha da Loja:**
  - Ícone `512×512` PNG (32-bit, já temos `assets/icon-512.png`).
  - *Feature Graphic* `1024×500` PNG/JPEG (sem texto cortado nas bordas — montar a partir do pôster oficial!).
  - 4 a 8 screenshots limpos em **Paisagem e Retrato** (celular + tablet 7"/10").
- [ ] **Regra de Conta Pessoal Nova (Teste Fechado Obrigatório):**
  - Se sua conta Play Console foi criada após nov/2023 como conta pessoal: publicar primeiro na faixa **Teste Fechado**, inscrever **pelo menos 12 testadores** (use a própria turma do Beta Fechado!), manter os 12 inscritos e testando por **14 dias consecutivos** e então solicitar acesso à **Produção**.

---

## 5. Comandos Locais Úteis (Se Quiser Compilar no Seu PC com Android Studio)

```bash
cd android-app
npm install
npm run prepare:apk        # ou: npm run prepare:playstore
npx cap add android        # so na 1a vez
npx cap sync android
node patch-android.mjs --channel=apk --version-name=0.55.4 --version-code=554
npx cap open android       # abre direto no Android Studio para rodar no celular via USB!
```
