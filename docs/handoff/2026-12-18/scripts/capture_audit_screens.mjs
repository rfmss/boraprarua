import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const CHROME = '/home/rafamass/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome';
const OUT_DIR = '/home/rafamass/.gemini/antigravity-cli/brain/484c496e-fa90-41e4-ba8b-f12beb5aa7a0/scratch/audit-screens';
const PROFILE_DIR = '/tmp/bpr-audit-chrome-' + Date.now();
fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(PROFILE_DIR, { recursive: true });

const PORT = 9229;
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
    if (r.exceptionDetails) {
      throw new Error(r.exceptionDetails.text + ' ' + JSON.stringify(r.exceptionDetails.exception || ''));
    }
    return r.result ? r.result.value : undefined;
  }
  async snap(name) {
    const { data } = await this.send('Page.captureScreenshot', { format: 'png' });
    const file = path.join(OUT_DIR, name);
    fs.writeFileSync(file, Buffer.from(data, 'base64'));
    console.log('CAPTURED:', name);
  }
  close() {
    try { this.ws.close(); } catch (_) {}
  }
}

try {
  const wsUrl = await waitForWs();
  const cdp = new CDP(wsUrl);
  await cdp.ready();
  await cdp.send('Page.enable');
  await cdp.send('Runtime.enable');
  await cdp.send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 720, deviceScaleFactor: 1, mobile: false });

  await cdp.send('Page.navigate', { url: 'http://127.0.0.1:8080/' });
  // Wait for boot loader to finish + splash gate
  for (let i = 0; i < 40; i++) {
    const done = await cdp.eval(`Boolean(!document.getElementById('boot-loader') || document.getElementById('boot-loader').hidden)`);
    if (done) break;
    await sleep(250);
  }
  await sleep(400);

  // Skip splash -> open title
  await cdp.eval(`
    document.getElementById('btn-splash-gate')?.click();
  `);
  await sleep(300);
  await cdp.eval(`
    document.getElementById('btn-splash-start')?.click();
    const sm = document.getElementById('splash-modal');
    if (sm && !sm.hidden) {
      sm.hidden = true;
      const tm = document.getElementById('title-modal');
      if (tm) tm.hidden = false;
    }
  `);
  await sleep(900);
  await cdp.snap('01-title.png');

  // Open Modo Torre -> Roster with tower-setup-bar
  await cdp.eval(`document.getElementById('btn-title-tower')?.click();`);
  await sleep(800);
  // Select Millipe + Hard difficulty so we see the exact setup
  await cdp.eval(`
    document.getElementById('btn-diff-hard')?.click();
    const slots = document.querySelectorAll('.roster-slot');
    slots[7]?.click(); // 1st click selects Millipe!
  `);
  await sleep(300);
  await cdp.snap('02-roster-tower.png');

  // Start Tower -> launch floor 1 immediately
  await cdp.eval(`document.getElementById('btn-roster-start')?.click();`);
  await sleep(1000);
  // Click tower modal to jump straight into fight!
  await cdp.eval(`
    const tm = document.getElementById('tower-modal');
    if (tm && !tm.hidden) {
      tm.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
    }
  `);
  await sleep(2300); // Wait for 'BORA PRA RUA' -> 'TACA-LHE PAU!'
  await cdp.snap('03-intro-fight.png');

  // Open Pause in Tower mode
  await cdp.eval(`document.getElementById('btn-pause')?.click();`);
  await sleep(300);
  await cdp.snap('04-pause-tower.png');
  await cdp.eval(`document.getElementById('btn-pause-resume')?.click();`);
  await sleep(200);

  // Show Continue modal visually (DOM modal audit!)
  await cdp.eval(`
    const cm = document.getElementById('continue-modal');
    if (cm) cm.hidden = false;
  `);
  await sleep(250);
  await cdp.snap('05-continue-modal.png');
  await cdp.eval(`
    const cm = document.getElementById('continue-modal');
    if (cm) cm.hidden = true;
  `);

  // Render exact Canvas overlays directly using the LIVE GameRenderer module so we audit pixel-for-pixel:
  // 06-ko-conquest.png, 07-defeat-cpu-hits.png, 08-ending-screen.png, 09-quick-complete.png
  await cdp.eval(`(async () => {
    const { GameRenderer } = await import('./src/renderer.js?v=0.56.2');
    const { CHARACTERS } = await import('./src/constants.js');
    const { createArcadeState, buildTowerFloors } = await import('./src/arcade.js');
    const canvas = document.getElementById('game-canvas');
    const r = new GameRenderer(canvas);
    window.__auditRenderer = r;
    window.__auditChars = CHARACTERS;
    window.__auditArcade = { createArcadeState, buildTowerFloors };
    // Preload portraits & stages
    await new Promise(res => setTimeout(res, 700));
  })()`);

  // Helper to pause game loop cleanly via pause flag? Better: render directly on canvas right before snap!
  await cdp.eval(`
    document.getElementById('btn-pause')?.click();
    const pm = document.getElementById('pause-modal');
    if (pm) pm.hidden = true;
  `);
  await sleep(150);

  // 06: K.O.!! Conquest (P1 1 x 0 CPU) + HUD pips + CONQUISTA • PESADÃO
  await cdp.eval(`(() => {
    const r = window.__auditRenderer;
    const C = window.__auditChars;
    const canvas = document.getElementById('game-canvas');
    const ctx = canvas.getContext('2d');
    const cw = canvas.width, ch = canvas.height;
    const arc = window.__auditArcade.createArcadeState();
    arc.active = true; arc.mode = 'conquest'; arc.heroId = 'MILLIPE';
    arc.floors = window.__auditArcade.buildTowerFloors('MILLIPE');
    arc.floorIndex = 0; arc.p1Rounds = 1; arc.p2Rounds = 0; arc.roundsToWin = 2;
    const st = {
      tick: 240, simFrame: 240, stageId: 'PAULISTA', paused: false,
      hero: { profile: C.MILLIPE, name: C.MILLIPE.name, hp: 920, maxHp: 1200, displayHp: 920, superMeter: 56, x: 560, y: 468, facing: -1, state: 'VICTORY', stateFrame: 20, grounded: true, afterimages: [], outfit: 'default', maryActive: false },
      dummy: { profile: C.GOSTOSO_DA_PAULISTA, name: 'GOSTOSO • INFECTADO', hp: 0, maxHp: 2200, displayHp: 0, x: 260, y: 468, facing: 1, state: 'KNOCKDOWN', stateFrame: 30, grounded: true, koLocked: true, infectedVisual: true, afterimages: [], outfit: 'default' },
      timer: { seconds: 69, urgentPulse: 0, timeOver: false },
      combo: { hits: 0, displayHits: 0, displayTimer: 0, damage: 0, callout: '', popScale: 0 },
      breaker: { active: false, p1: { comboHits: 0, lastHitFrame: 0 }, p2: {} },
      ai: { active: true, difficulty: 'hard', tier: 1, enemyProjs: [], virusSpots: [], virusPops: [], virusMascot: { active: false } },
      arcade: arc,
      roundBreak: { active: true, winner: 'p1', timer: 30, banner: 'K.O.!!' },
      victory: { active: false }, finishWindow: { active: false }, explode: { active: false },
      intro: { phase: 'done', frame: 0 }, spCallout: { active: false }, assist: { active: false },
      comboAcid: { active: false }, crowdRush: { active: false }, lulySuper: { active: false }, rosterSuper: { active: false },
      opticBeam: { active: false }, bombBlast: { active: false }, burkaTrap: { active: false }, burn: { timer: 0 },
      projectiles: [], particles: [], combatTags: [], sessionWins: 0, hyperBgTimer: 0, superFreeze: 0, hyperFinishTimer: 0, superBannerTimer: 0, launcherHintTimer: 0
    };
    r.render(st);
  })()`);
  await cdp.snap('06-ko-conquest.png');

  // 07: VOCÊ CAIU! + ROUNDS P1 1 x 2 CPU + CPU 4 HITS!
  await cdp.eval(`(() => {
    const r = window.__auditRenderer;
    const C = window.__auditChars;
    const arc = window.__auditArcade.createArcadeState();
    arc.active = true; arc.mode = 'conquest'; arc.heroId = 'FATIMA';
    arc.floors = window.__auditArcade.buildTowerFloors('FATIMA');
    arc.floorIndex = 2; arc.p1Rounds = 1; arc.p2Rounds = 2; arc.roundsToWin = 2;
    const st = {
      tick: 260, simFrame: 260, stageId: 'CASCAIS', paused: false,
      hero: { profile: C.FATIMA, name: C.FATIMA.name, hp: 0, maxHp: 1200, displayHp: 0, superMeter: 18, x: 260, y: 468, facing: 1, state: 'KNOCKDOWN', stateFrame: 25, grounded: true, koLocked: true, afterimages: [], outfit: 'default' },
      dummy: { profile: C.NAMASTREZE, name: 'NAMASTREZE • INFECTADO', hp: 1650, maxHp: 2200, displayHp: 1650, x: 520, y: 468, facing: -1, state: 'IDLE', stateFrame: 12, grounded: true, infectedVisual: true, afterimages: [], outfit: 'default' },
      timer: { seconds: 74, urgentPulse: 0, timeOver: false },
      combo: { hits: 0, displayHits: 0, displayTimer: 0, damage: 0, callout: '', popScale: 0 },
      breaker: { active: false, p1: { comboHits: 4, lastHitFrame: 250 }, p2: {} },
      ai: { active: true, difficulty: 'hard', tier: 3, enemyProjs: [], virusSpots: [], virusPops: [], virusMascot: { active: false } },
      arcade: arc,
      roundBreak: { active: true, winner: 'p2', timer: 30, banner: 'VOCÊ CAIU!' },
      victory: { active: false }, finishWindow: { active: false }, explode: { active: false },
      intro: { phase: 'done', frame: 0 }, spCallout: { active: false }, assist: { active: false },
      comboAcid: { active: false }, crowdRush: { active: false }, lulySuper: { active: false }, rosterSuper: { active: false },
      opticBeam: { active: false }, bombBlast: { active: false }, burkaTrap: { active: false }, burn: { timer: 0 },
      projectiles: [], particles: [], combatTags: [], sessionWins: 0, hyperBgTimer: 0, superFreeze: 0, hyperFinishTimer: 0, superBannerTimer: 0, launcherHintTimer: 0
    };
    r.render(st);
  })()`);
  await cdp.snap('07-defeat-cpu-hits.png');

  // 08: Tela de Final Exclusivo (Modo Conquista — Millipe)
  await cdp.eval(`(() => {
    const r = window.__auditRenderer;
    const C = window.__auditChars;
    const arc = window.__auditArcade.createArcadeState();
    arc.active = true; arc.mode = 'conquest'; arc.heroId = 'MILLIPE';
    arc.endingActive = true; arc.endingSlide = 0;
    const st = {
      tick: 12, simFrame: 12, stageId: 'CASCAIS', paused: false,
      hero: { profile: C.MILLIPE, name: C.MILLIPE.name, hp: 1200, maxHp: 1200, superMeter: 0, afterimages: [] },
      dummy: { profile: C.BIRO, name: 'BIRO', hp: 0, maxHp: 2200, afterimages: [] },
      arcade: arc, ai: { difficulty: 'hard' },
      victory: { active: false }, finishWindow: { active: false }, explode: { active: false },
      intro: { phase: 'done', frame: 0 }, roundBreak: { active: false },
      projectiles: [], particles: [], combatTags: []
    };
    r.render(st);
  })()`);
  await cdp.snap('08-ending-screen.png');

  // 09: Tela de Torre Rápida Concluída (Fatima — nome comprido!)
  await cdp.eval(`(() => {
    const r = window.__auditRenderer;
    const C = window.__auditChars;
    const arc = window.__auditArcade.createArcadeState();
    arc.active = true; arc.mode = 'quick'; arc.heroId = 'FATIMA';
    arc.quickCompleteActive = true; arc.totalScore = 93200; arc.maxCombo = 36;
    const st = {
      tick: 12, simFrame: 12, stageId: 'QUANTICO_NE', paused: false,
      hero: { profile: C.FATIMA, name: C.FATIMA.name, hp: 1200, maxHp: 1200, superMeter: 0, afterimages: [] },
      dummy: { profile: C.BIRO, name: 'BIRO', hp: 0, maxHp: 2200, afterimages: [] },
      arcade: arc, ai: { difficulty: 'hard' },
      victory: { active: false }, finishWindow: { active: false }, explode: { active: false },
      intro: { phase: 'done', frame: 0 }, roundBreak: { active: false },
      projectiles: [], particles: [], combatTags: []
    };
    r.render(st);
  })()`);
  await cdp.snap('09-quick-complete.png');

  cdp.close();
} finally {
  chrome.kill();
  fs.rmSync(PROFILE_DIR, { recursive: true, force: true });
}
