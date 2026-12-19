#!/usr/bin/env node
/**
 * Aplica hardening Android 2026 (Play Store API 36 + Dieta Zero de Permissoes + Assinatura v2/v3 + Fullscreen + Icones)
 * sobre o projeto Gradle gerado por `npx cap add android` em android-app/android/.
 */
import fs from 'node:fs';
import path from 'node:path';

const appDir = path.dirname(new URL(import.meta.url).pathname);
const repoRoot = path.resolve(appDir, '..');
const androidDir = path.join(appDir, 'android');

if (!fs.existsSync(androidDir)) {
  console.error('[patch-android] Pasta android-app/android/ nao encontrada. Rode `npx cap add android` primeiro.');
  process.exit(1);
}

function getArg(name, fallback = '') {
  const prefix = `--${name}=`;
  const hit = process.argv.find((a) => a.startsWith(prefix));
  return hit ? hit.slice(prefix.length) : fallback;
}

const channel = getArg('channel', process.env.BPR_CHANNEL || 'apk').toLowerCase();
const versionName = getArg('version-name', process.env.BPR_VERSION_NAME || '0.55.4');
const versionCode = Number(getArg('version-code', process.env.BPR_VERSION_CODE || '554'));
const withInternet = process.argv.includes('--with-internet');

// 1) variables.gradle -> targetSdkVersion 36 (Android 16 — obrigatorio Google Play 2026)
const varsPath = path.join(androidDir, 'variables.gradle');
if (fs.existsSync(varsPath)) {
  let vars = fs.readFileSync(varsPath, 'utf8');
  vars = vars
    .replace(/minSdkVersion\s*=\s*\d+/, 'minSdkVersion = 24')
    .replace(/compileSdkVersion\s*=\s*\d+/, 'compileSdkVersion = 36')
    .replace(/targetSdkVersion\s*=\s*\d+/, 'targetSdkVersion = 36');
  fs.writeFileSync(varsPath, vars, 'utf8');
  console.log('[patch-android] variables.gradle -> minSdk=24, compileSdk=36, targetSdk=36');
}

// 2) app/build.gradle -> versionCode/versionName + signingConfigs.release via env vars (sem senhas no repo!)
const appGradlePath = path.join(androidDir, 'app', 'build.gradle');
let gradle = fs.readFileSync(appGradlePath, 'utf8');

gradle = gradle
  .replace(/versionCode\s+\d+/, `versionCode ${versionCode}`)
  .replace(/versionName\s+"[^"]+"/, `versionName "${versionName}"`);

function replaceGradleBlock(src, blockName, replacement) {
  const re = new RegExp(`\\b${blockName}\\s*\\{`);
  const m = re.exec(src);
  if (!m) return src;
  const start = m.index;
  const openIdx = src.indexOf('{', start);
  let depth = 0;
  let end = -1;
  for (let i = openIdx; i < src.length; i++) {
    if (src[i] === '{') depth++;
    else if (src[i] === '}') {
      depth--;
      if (depth === 0) {
        end = i + 1;
        break;
      }
    }
  }
  if (end < 0) return src;
  return src.slice(0, start) + replacement + src.slice(end);
}

if (!gradle.includes('BPR_KEYSTORE_PATH')) {
  const signingBlock = `
    signingConfigs {
        release {
            def ksPath = System.getenv("BPR_KEYSTORE_PATH")
            if (ksPath != null && !ksPath.isEmpty()) {
                storeFile file(ksPath)
                storePassword System.getenv("BPR_KEYSTORE_PASS")
                keyAlias System.getenv("BPR_KEY_ALIAS")
                keyPassword System.getenv("BPR_KEY_PASS")
                enableV1Signing true
                enableV2Signing true
                enableV3Signing true
            }
        }
    }
    buildTypes {
        release {
            def ksPath = System.getenv("BPR_KEYSTORE_PATH")
            if (ksPath != null && !ksPath.isEmpty()) {
                signingConfig signingConfigs.release
            }
            minifyEnabled false
            shrinkResources false
            proguardFiles getDefaultProguardFile('proguard-android.txt'), 'proguard-rules.pro'
        }
    }`;
  gradle = replaceGradleBlock(gradle, 'buildTypes', signingBlock.trim());
}

// Evita compressao dupla de WebP/MP3/OGG/M4A (carregamento mais rapido no celular!)
if (!gradle.includes('noCompress')) {
  gradle = gradle.replace(
    /android\s*\{/,
    `android {\n    androidResources {\n        noCompress 'webp', 'mp3', 'ogg', 'm4a', 'woff2'\n    }`
  );
}

fs.writeFileSync(appGradlePath, gradle, 'utf8');
console.log(`[patch-android] app/build.gradle -> versionName=${versionName}, versionCode=${versionCode}, signing v2/v3 pronto`);

// 3) AndroidManifest.xml -> "Dieta Zero" de permissoes + hardwareAccelerated + cleartext=false
const manifestPath = path.join(androidDir, 'app', 'src', 'main', 'AndroidManifest.xml');
let manifest = fs.readFileSync(manifestPath, 'utf8');

// Remove INTERNET por padrao no modo Bunker 100% offline (zero trafego = zero falso positivo + Data Safety 0 dados)
if (!withInternet) {
  manifest = manifest.replace(/\s*<uses-permission\s+android:name="android\.permission\.INTERNET"\s*\/>/g, '');
}

// Garante VIBRATE (unica permissao real necessaria para retorno tatil dos botoes)
if (!manifest.includes('android.permission.VIBRATE')) {
  manifest = manifest.replace(
    '</manifest>',
    '    <uses-permission android:name="android.permission.VIBRATE" />\n</manifest>'
  );
}

// Garante cleartext desabilitado e aceleracao por hardware na tag <application>
if (!manifest.includes('android:usesCleartextTraffic')) {
  manifest = manifest.replace(
    '<application',
    '<application\n        android:usesCleartextTraffic="false"\n        android:hardwareAccelerated="true"'
  );
}

fs.writeFileSync(manifestPath, manifest, 'utf8');
console.log(`[patch-android] AndroidManifest.xml -> Dieta Zero aplicada (INTERNET=${withInternet ? 'SIM' : 'REMOVIDA'}, VIBRATE=SIM)`);

// 4) Icones Fliperama Arcade (Adaptive Icon com zona segura + Legacy mipmaps) e titulo curto "Bora"
const icon512 = path.join(repoRoot, 'assets', 'icon-512.png');
const icon192 = path.join(repoRoot, 'assets', 'icon-192.png');
const iconMask512 = path.join(repoRoot, 'assets', 'icon-maskable-512.png');
const iconMask192 = path.join(repoRoot, 'assets', 'icon-maskable-192.png');
const resDir = path.join(androidDir, 'app', 'src', 'main', 'res');

const valuesDir = path.join(resDir, 'values');
fs.mkdirSync(valuesDir, { recursive: true });
const stringsXmlPath = path.join(valuesDir, 'strings.xml');
if (fs.existsSync(stringsXmlPath)) {
  let stringsXml = fs.readFileSync(stringsXmlPath, 'utf8');
  stringsXml = stringsXml
    .replace(/(<string name="app_name">)[^<]*(<\/string>)/, '$1Bora$2')
    .replace(/(<string name="title_activity_main">)[^<]*(<\/string>)/, '$1Bora$2');
  fs.writeFileSync(stringsXmlPath, stringsXml, 'utf8');
  console.log('[patch-android] strings.xml -> app_name="Bora" (sem reticencias na home Android).');
}

if (fs.existsSync(icon512)) {
  const mipmapDirs = ['mipmap-mdpi', 'mipmap-hdpi', 'mipmap-xhdpi', 'mipmap-xxhdpi', 'mipmap-xxxhdpi'];
  for (const d of mipmapDirs) {
    const dirPath = path.join(resDir, d);
    fs.mkdirSync(dirPath, { recursive: true });
    const useSmall = (d === 'mipmap-mdpi' || d === 'mipmap-hdpi');
    const legacySrc = useSmall && fs.existsSync(icon192) ? icon192 : icon512;
    const fgSrc = useSmall && fs.existsSync(iconMask192)
      ? iconMask192
      : (fs.existsSync(iconMask512) ? iconMask512 : legacySrc);
    fs.copyFileSync(legacySrc, path.join(dirPath, 'ic_launcher.png'));
    fs.copyFileSync(legacySrc, path.join(dirPath, 'ic_launcher_round.png'));
    fs.copyFileSync(fgSrc, path.join(dirPath, 'ic_launcher_foreground.png'));
  }

  fs.writeFileSync(
    path.join(valuesDir, 'ic_launcher_background.xml'),
    `<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="ic_launcher_background">#0C6EC5</color>\n</resources>\n`,
    'utf8'
  );

  const anydpiDir = path.join(resDir, 'mipmap-anydpi-v26');
  fs.mkdirSync(anydpiDir, { recursive: true });
  const adaptiveXml = `<?xml version="1.0" encoding="utf-8"?>
<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
    <background android:drawable="@color/ic_launcher_background"/>
    <foreground android:drawable="@mipmap/ic_launcher_foreground"/>
</adaptive-icon>
`;
  fs.writeFileSync(path.join(anydpiDir, 'ic_launcher.xml'), adaptiveXml, 'utf8');
  fs.writeFileSync(path.join(anydpiDir, 'ic_launcher_round.xml'), adaptiveXml, 'utf8');
  console.log('[patch-android] Icones Fliperama Arcade (Adaptive + Legacy) aplicados.');
}

// 5) MainActivity.java -> Tela cheia imersiva (esconde barra de status/navegacao durante a luta)
const mainActPath = path.join(androidDir, 'app', 'src', 'main', 'java', 'games', 'boraprarua', 'app', 'MainActivity.java');
if (fs.existsSync(mainActPath)) {
  const immersiveJava = `package games.boraprarua.app;

import android.os.Bundle;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        hideSystemBars();
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) {
            hideSystemBars();
        }
    }

    private void hideSystemBars() {
        WindowCompat.setDecorFitsSystemWindows(getWindow(), false);
        WindowInsetsControllerCompat controller = WindowCompat.getInsetsController(getWindow(), getWindow().getDecorView());
        if (controller != null) {
            controller.setSystemBarsBehavior(WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
            controller.hide(WindowInsetsCompat.Type.systemBars());
        }
    }
}
`;
  fs.writeFileSync(mainActPath, immersiveJava, 'utf8');
  console.log('[patch-android] MainActivity.java -> modo tela cheia imersiva configurado.');
}

console.log(`[patch-android] Hardening concluido (canal=${channel}).`);
