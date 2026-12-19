#!/usr/bin/env node
/**
 * Prepara o bundle web estatico (android-app/www/) para empacotamento Android via Capacitor.
 *
 * Modos:
 *   node prepare-web.mjs --channel=apk        (APK instalavel direto, 100% offline, zero rastreadores)
 *   node prepare-web.mjs --channel=playstore  (AAB Google Play: 100% offline, zero rastreadores, sem PIX/doacao)
 */
import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const appDir = path.dirname(new URL(import.meta.url).pathname);
const repoRoot = path.resolve(appDir, '..');
const wwwDir = path.join(appDir, 'www');

function getArg(name, fallback = '') {
  const prefix = `--${name}=`;
  const hit = process.argv.find((a) => a.startsWith(prefix));
  return hit ? hit.slice(prefix.length) : fallback;
}

const channel = getArg('channel', process.env.BPR_CHANNEL || 'apk').toLowerCase();
if (channel !== 'apk' && channel !== 'playstore') {
  console.error(`[prepare-web] Canal invalido: "${channel}". Use --channel=apk ou --channel=playstore.`);
  process.exit(1);
}

const versionName = getArg('version-name', process.env.BPR_VERSION_NAME || '0.57.0');
const versionCode = Number(getArg('version-code', process.env.BPR_VERSION_CODE || '570'));

// Arquivos mortos/orfaos que nao devem inflar o APK/AAB
const EXCLUDED_REL_PATHS = new Set([
  'assets/poster-bora-pra-rua.png',
  'assets/logo-bora-pra-rua.svg',
  'assets/sfx/special_coringa_hino.mp3',
  'assets/sfx/special_coringa_trabalhador.mp3'
]);

let copiedFiles = 0;
let copiedBytes = 0;

function copyTree(srcDir, dstDir) {
  fs.mkdirSync(dstDir, { recursive: true });
  for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
    const srcPath = path.join(srcDir, entry.name);
    const rel = path.relative(repoRoot, srcPath).replace(/\\/g, '/');
    if (EXCLUDED_REL_PATHS.has(rel)) {
      console.log(`[prepare-web] Omitido (morto/orfao): ${rel}`);
      continue;
    }
    const dstPath = path.join(dstDir, entry.name);
    if (entry.isDirectory()) {
      copyTree(srcPath, dstPath);
    } else {
      fs.copyFileSync(srcPath, dstPath);
      copiedFiles++;
      copiedBytes += fs.statSync(dstPath).size;
    }
  }
}

console.log(`[prepare-web] Limpando ${wwwDir} ...`);
fs.rmSync(wwwDir, { recursive: true, force: true });
fs.mkdirSync(wwwDir, { recursive: true });

for (const dir of ['src', 'styles', 'assets']) {
  copyTree(path.join(repoRoot, dir), path.join(wwwDir, dir));
}

for (const file of ['manifest.webmanifest', 'favicon.ico']) {
  const src = path.join(repoRoot, file);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, path.join(wwwDir, file));
    copiedFiles++;
    copiedBytes += fs.statSync(src).size;
  }
}

// Sanitiza index.html para execucao 100% offline dentro do WebView nativo
let html = fs.readFileSync(path.join(repoRoot, 'index.html'), 'utf8');

// 1) Remove Google Fonts externos (evita timeout offline no Bunker / zero conexao externa)
html = html.replace(/<link[^>]*fonts\.(googleapis|gstatic)\.com[^>]*>\s*/gi, '');

// 2) Remove script GoatCounter (zero telemetria/rastreadores no APK -> Google Play Data Safety = 0 dados coletados)
html = html.replace(/<script[^>]*goatcounter[^>]*>[\s\S]*?<\/script>\s*/gi, '');

// 3) No canal Play Store, remove o bloco de doacao PIX do HTML para conformidade estrita com Google Play Billing
if (channel === 'playstore') {
  html = html.replace(/<div class="suggest-pix-bar"[\s\S]*?<\/div>\s*<\/div>\s*<\/div>/, '');
}

// 4) Injeta bootstrap nativo minimalista (desativa registro de SW redundante no Capacitor e esconde botoes PWA/oficina offline)
const hideSelectors = [
  '#btn-title-install',
  '#btn-pause-install',
  '#btn-title-suggest',
  '#btn-pause-feedback',
  '.suggest-pix-bar'
];

const nativeBootstrap = `
  <style id="bpr-native-overrides">
    ${hideSelectors.join(', ')} { display: none !important; }
  </style>
  <script>
    (function () {
      window.__BPR_NATIVE_ANDROID__ = true;
      window.__BPR_NATIVE_CHANNEL__ = ${JSON.stringify(channel)};
      window.__BPR_NATIVE_VERSION__ = ${JSON.stringify(versionName)};
      document.documentElement.dataset.bprNative = ${JSON.stringify(channel)};
      // Capacitor ja serve todos os arquivos localmente de dentro do APK: evita registro duplicado de Service Worker.
      if ('serviceWorker' in navigator) {
        try {
          Object.defineProperty(navigator, 'serviceWorker', {
            configurable: true,
            value: {
              register: function () { return Promise.resolve({ update: function () {} }); },
              getRegistrations: function () { return Promise.resolve([]); },
              ready: new Promise(function () {}),
              addEventListener: function () {},
              removeEventListener: function () {}
            }
          });
        } catch (_) {}
      }
    })();
  </script>
`;

html = html.replace('</head>', `${nativeBootstrap}</head>`);
fs.writeFileSync(path.join(wwwDir, 'index.html'), html, 'utf8');
copiedFiles++;
copiedBytes += Buffer.byteLength(html, 'utf8');

let commitSha = 'unknown';
try {
  commitSha = execSync('git rev-parse --short HEAD', { cwd: repoRoot, encoding: 'utf8' }).trim();
} catch (_) {}

const meta = {
  app: 'Bora Pra Rua',
  appId: 'games.boraprarua.app',
  channel,
  versionName,
  versionCode,
  commitSha,
  offlineOnly: true,
  trackersRemoved: true,
  pixRemoved: channel === 'playstore',
  files: copiedFiles,
  totalMB: +(copiedBytes / (1024 * 1024)).toFixed(2)
};
fs.writeFileSync(path.join(wwwDir, 'build-meta.json'), JSON.stringify(meta, null, 2) + '\n', 'utf8');

console.log(`[prepare-web] OK! Canal=${channel} | Arquivos=${copiedFiles} | Peso=${meta.totalMB} MB | Commit=${commitSha}`);
