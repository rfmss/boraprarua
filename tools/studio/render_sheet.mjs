#!/usr/bin/env node
// Bora Pra Rua — Fotógrafo Headless 3D→2D (Playwright + Chrome WebGL)
// Renderiza todas as 48 poses em supersampling 2x (640x640 RGBA puro) + turntable de inspeção.

import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const require = createRequire(import.meta.url);
const { chromium } = require('/workspaces/escrevaral/node_modules/playwright');

const args = process.argv.slice(2);
const getArg = (flag, fallback) => {
  const i = args.indexOf(flag);
  return i !== -1 && args[i + 1] ? args[i + 1] : fallback;
};

const outDir = path.resolve(getArg('--out', '/tmp/bpr-studio-fatima'));
const outfit = getArg('--outfit', 'auto'); // auto | burka | afghan | ny
const size = Number(getArg('--size', '640'));

fs.mkdirSync(outDir, { recursive: true });

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.png': 'image/png',
  '.webp': 'image/webp'
};

const server = http.createServer((req, res) => {
  const cleanUrl = (req.url || '/').split('?')[0];
  if (cleanUrl === '/favicon.ico') {
    res.writeHead(204);
    res.end();
    return;
  }
  const rel = cleanUrl === '/' ? 'index.html' : cleanUrl.replace(/^\/+/, '');
  const filePath = path.join(__dirname, rel);
  if (!filePath.startsWith(__dirname) || !fs.existsSync(filePath)) {
    res.writeHead(404);
    res.end('Not found');
    return;
  }
  const ext = path.extname(filePath);
  res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
  fs.createReadStream(filePath).pipe(res);
});

await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const { port } = server.address();
const url = `http://127.0.0.1:${port}/index.html?capture=1&size=${size}`;

const browser = await chromium.launch({
  executablePath: '/usr/bin/google-chrome',
  args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist']
});

const page = await browser.newPage({ viewport: { width: size, height: size } });
const consoleErrors = [];
page.on('console', (msg) => {
  if (msg.type() === 'error') consoleErrors.push(msg.text());
});
page.on('pageerror', (err) => consoleErrors.push(String(err)));

await page.goto(url, { waitUntil: 'networkidle' });
await page.waitForFunction(() => window.__STUDIO_READY__ === true, { timeout: 15000 });

const count = await page.evaluate(() => window.__STUDIO__.count);
console.log(`Capturando ${count} poses (${size}x${size} RGBA, outfit=${outfit})...`);

for (let i = 0; i < count; i++) {
  const dataUrl = await page.evaluate(({ idx, outMode }) => {
    window.__STUDIO__.setPose(idx, { outfit: outMode === 'auto' ? null : outMode, yaw: 0 });
    return window.__STUDIO__.getDataURL();
  }, { idx: i, outMode: outfit });

  const b64 = dataUrl.replace(/^data:image\/png;base64,/, '');
  const fname = `pose_${String(i).padStart(2, '0')}.png`;
  fs.writeFileSync(path.join(outDir, fname), Buffer.from(b64, 'base64'));
}

// Captura extra: showcase dos 3 figurinos (Burca, Vestido Afegão pós-SP, Trench Coat NY) + ângulo frontal
const showcaseSpecs = [
  { name: 'showcase_burka_idle.png', idx: 0, outfit: 'burka', yaw: -0.55 },
  { name: 'showcase_burka_super.png', idx: 41, outfit: 'burka', yaw: 0 },
  { name: 'showcase_afghan_kick.png', idx: 22, outfit: 'afghan', yaw: 0 },
  { name: 'showcase_ny_victory.png', idx: 15, outfit: 'ny', yaw: -0.25 }
];
for (const sc of showcaseSpecs) {
  const dataUrl = await page.evaluate((s) => {
    window.__STUDIO__.setPose(s.idx, { outfit: s.outfit, yaw: s.yaw });
    return window.__STUDIO__.getDataURL();
  }, sc);
  const b64 = dataUrl.replace(/^data:image\/png;base64,/, '');
  fs.writeFileSync(path.join(outDir, sc.name), Buffer.from(b64, 'base64'));
}

await browser.close();
server.close();

if (consoleErrors.length) {
  console.error('Erros no navegador:', consoleErrors);
  process.exit(1);
}
console.log(`Concluído! 48 poses + 4 showcases salvos em ${outDir}`);
