#!/usr/bin/env node
/**
 * Build de Produção & Proteção de Código — Bora Pra Rua (desenvolvido por @xrafamass)
 *
 * Gera uma pasta `dist/` enxuta pronta para deploy (GitHub Pages via Actions, Cloudflare Pages, Netlify ou Vercel):
 * - Junta e minifica todos os módulos ES de `src/*.js` em um único bundle ofuscado (`dist/app.min.js`)
 * - Minifica `styles/main.css` em `dist/styles/main.css`
 * - Copia apenas `index.html` (reescrito para o bundle), `sw.js` (limpo), `manifest.webmanifest`, `robots.txt`, `sitemap.xml` e `assets/`
 * - Exclui `src/`, `docs/`, `tools/`, `AGENTS.md` e `HANDOFF.md` da pasta publicada!
 *
 * Uso:
 *   node tools/build_release.mjs
 *
 * Requisitos opcionais (baixados sob demanda via npx): `esbuild` e (opcionalmente `--obfuscate`) `javascript-obfuscator`.
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const root = process.cwd();
const distDir = path.join(root, 'dist');
const useObfuscator = process.argv.includes('--obfuscate');

function copyDir(src, dst) {
  fs.mkdirSync(dst, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dst, entry.name);
    if (entry.isDirectory()) copyDir(s, d);
    else fs.copyFileSync(s, d);
  }
}

console.log('[build] Limpando dist/ ...');
fs.rmSync(distDir, { recursive: true, force: true });
fs.mkdirSync(path.join(distDir, 'styles'), { recursive: true });

console.log('[build] Bundlando e minificando src/main.js -> dist/app.min.js ...');
execFileSync('npx', [
  '--yes', 'esbuild',
  'src/main.js',
  '--bundle',
  '--format=iife',
  '--minify',
  '--drop:console',
  '--drop:debugger',
  '--legal-comments=none',
  '--outfile=dist/app.min.js'
], { stdio: 'inherit', cwd: root });

if (useObfuscator) {
  console.log('[build] Aplicando ofuscação extra em dist/app.min.js ...');
  execFileSync('npx', [
    '--yes', 'javascript-obfuscator',
    'dist/app.min.js',
    '--output', 'dist/app.min.js',
    '--compact', 'true',
    '--identifier-names-generator', 'hexadecimal',
    '--string-array', 'true',
    '--string-array-encoding', 'base64',
    '--self-defending', 'false'
  ], { stdio: 'inherit', cwd: root });
}

console.log('[build] Minificando styles/main.css -> dist/styles/main.css ...');
execFileSync('npx', [
  '--yes', 'esbuild',
  'styles/main.css',
  '--minify',
  '--outfile=dist/styles/main.css'
], { stdio: 'inherit', cwd: root });

console.log('[build] Copiando assets/ e arquivos públicos ...');
copyDir(path.join(root, 'assets'), path.join(distDir, 'assets'));
for (const f of ['CNAME', 'favicon.ico', 'privacidade.html', 'manifest.webmanifest', 'robots.txt', 'sitemap.xml']) {
  if (fs.existsSync(path.join(root, f))) {
    fs.copyFileSync(path.join(root, f), path.join(distDir, f));
  }
}

// Reescreve index.html para carregar o bundle único sem expor ./src/*.js
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8')
  .replace(/<script\s+type="module"\s+src="\.\/src\/main\.js(\?v=[^"]+)?"><\/script>/, '<script defer src="./app.min.js$1"></script>');
fs.writeFileSync(path.join(distDir, 'index.html'), html, 'utf8');

// Atualiza sw.js no dist para cachear app.min.js em vez dos módulos individuais de src/
const sw = fs.readFileSync(path.join(root, 'sw.js'), 'utf8')
  .replace(/'\.\/src\/main\.js(\?v=[^']+)?',[\s\S]*?'\.\/src\/renderer\.js'/, "'./app.min.js$1'");
fs.writeFileSync(path.join(distDir, 'sw.js'), sw, 'utf8');

console.log('[build] Concluído! Pasta dist/ pronta para publicação sem expor src/, docs/ ou tools/.');
