import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const CHROME = '/home/rafamass/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome';
const OUT_DIR = '/home/rafamass/.gemini/antigravity-cli/brain/484c496e-fa90-41e4-ba8b-f12beb5aa7a0/scratch/audit-screens';
const PROFILE_DIR = '/tmp/bpr-audit-guide-' + Date.now();
fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(PROFILE_DIR, { recursive: true });

const PORT = 9232;
const chrome = spawn(CHROME, [
  `--remote-debugging-port=${PORT}`,
  `--user-data-dir=${PROFILE_DIR}`,
  '--headless=new',
  '--disable-gpu',
  '--no-sandbox',
  '--window-size=1280,720',
  '--autoplay-policy=no-user-gesture-required',
  'about:blank'
], { stdio: 'ignore' });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function waitForWs() {
  for (let i = 0; i < 40; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${PORT}/json`);
      const targets = await res.json();
      const page = targets.find((t) => t.type === 'page');
      if (page && page.webSocketDebuggerUrl) return page.webSocketDebuggerUrl;
    } catch (_) {}
    await sleep(200);
  }
  throw new Error('Chrome CDP not ready');
}

class CDP {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.id = 0;
    this.pending = new Map();
    this.ws.addEventListener('message', (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(msg.error.message));
        else resolve(msg.result);
      }
    });
  }
  ready() {
    return new Promise((resolve, reject) => {
      if (this.ws.readyState === WebSocket.OPEN) return resolve();
      this.ws.addEventListener('open', resolve, { once: true });
      this.ws.addEventListener('error', reject, { once: true });
    });
  }
  send(method, params = {}) {
    const id = ++this.id;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
  async eval(expression) {
    const r = await this.send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.text);
    return r.result ? r.result.value : undefined;
  }
  async snap(name) {
    const { data } = await this.send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(OUT_DIR, name), Buffer.from(data, 'base64'));
    console.log('CAPTURED:', name);
  }
  close() { try { this.ws.close(); } catch (_) {} }
}

try {
  const wsUrl = await waitForWs();
  const cdp = new CDP(wsUrl);
  await cdp.ready();
  await cdp.send('Page.enable');
  await cdp.send('Runtime.enable');
  await cdp.send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 720, deviceScaleFactor: 1, mobile: false });

  await cdp.send('Page.navigate', { url: 'http://127.0.0.1:8080/' });
  for (let i = 0; i < 40; i++) {
    const done = await cdp.eval(`!document.getElementById('boot-loader')`);
    if (done) break;
    await sleep(250);
  }
  await sleep(300);

  // 15: Capa oficial com hierarquia cromática nos selos
  await cdp.eval(`
    document.getElementById('splash-modal').hidden = true;
    document.getElementById('title-modal').hidden = false;
    if (document.activeElement) document.activeElement.blur();
  `);
  await sleep(300);
  await cdp.snap('15-title-v3.png');

  // 16: Manual ? GOLPES & COMBOS (topo: 1. Os 6 Botões + 2. Especiais)
  await cdp.eval(`
    document.getElementById('btn-title-guide').click();
    if (document.activeElement) document.activeElement.blur();
  `);
  await sleep(500);
  await cdp.snap('16-guide-top.png');

  // 17: Manual ? GOLPES & COMBOS (rolado: 3. Receitas de Combo + Chips de Defesa/Corrida/Teclado)
  await cdp.eval(`
    const sc = document.querySelector('#guide-modal .guide-scroll');
    if (sc) sc.scrollTop = sc.scrollHeight;
  `);
  await sleep(350);
  await cdp.snap('17-guide-combos.png');

  cdp.close();
} finally {
  chrome.kill();
  await sleep(400);
  try { fs.rmSync(PROFILE_DIR, { recursive: true, force: true }); } catch (_) {}
}
