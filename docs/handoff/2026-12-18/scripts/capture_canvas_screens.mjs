import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const CHROME = '/home/rafamass/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome';
const OUT_DIR = '/home/rafamass/.gemini/antigravity-cli/brain/484c496e-fa90-41e4-ba8b-f12beb5aa7a0/scratch/audit-screens';
const PROFILE_DIR = '/tmp/bpr-audit-chrome2-' + Date.now();
fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(PROFILE_DIR, { recursive: true });

const PORT = 9230;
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
    const done = await cdp.eval(`Boolean(!document.getElementById('boot-loader') || document.getElementById('boot-loader').hidden)`);
    if (done) break;
    await sleep(250);
  }
  await sleep(400);

  // Pause main loop by hiding modals cleanly, then instantiate real GameRenderer on #game-canvas
  await cdp.eval(`(() => {
    ['splash-modal', 'title-modal', 'roster-modal', 'pause-modal', 'continue-modal', 'tower-modal'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.hidden = true;
    });
  })()`);

  // Wait for GameRenderer assets to finish loading
  await cdp.eval(`(async () => {
    const { GameRenderer } = await import('./src/renderer.js');
    const { CHARACTERS } = await import('./src/constants.js');
    const { createArcadeState, buildTowerFloors } = await import('./src/arcade.js');
    const { Fighter } = await import('./src/fighter.js');
    const canvas = document.getElementById('game-canvas');
    const r = new GameRenderer(canvas);
    window.__R = r;
    window.__C = CHARACTERS;
    window.__A = { createArcadeState, buildTowerFloors };
    window.__F = Fighter;
    // Trigger loading of portraits & stages
    r._getFighterCloseupImg('MILLIPE');
    r._getFighterCloseupImg('FATIMA');
    r._getFighterCloseupImg('GOSTOSO_DA_PAULISTA');
    r._getFighterCloseupImg('NAMASTREZE');
    await new Promise(res => setTimeout(res, 1100));
  })()`);

  // Freeze main RAF by overriding requestAnimationFrame temporarily so our test frame stays on canvas during screenshot
  await cdp.eval(`(() => {
    window.__origRaf = window.requestAnimationFrame;
    window.requestAnimationFrame = () => 0;
  })()`);
  await sleep(100);

  const makeBaseState = `
    function mkState(opts) {
      const C = window.__C;
      const F = window.__F;
      const hero = new F(C[opts.heroId], false);
      hero.x = opts.heroX ?? 540; hero.y = 468; hero.facing = opts.heroFacing ?? -1;
      hero.hp = opts.heroHp ?? 920; hero.displayHp = hero.hp; hero.superMeter = opts.superMeter ?? 56;
      hero.state = opts.heroState ?? 'VICTORY'; hero.stateFrame = 20;
      const dummy = new F(C[opts.dummyId], true);
      dummy.name = opts.dummyName ?? C[opts.dummyId].name;
      dummy.x = opts.dummyX ?? 280; dummy.y = 468; dummy.facing = opts.dummyFacing ?? 1;
      dummy.hp = opts.dummyHp ?? 0; dummy.displayHp = dummy.hp;
      dummy.state = opts.dummyState ?? 'KNOCKDOWN'; dummy.stateFrame = 25;
      dummy.infectedVisual = Boolean(opts.infected);
      const arc = window.__A.createArcadeState();
      arc.active = true; arc.mode = opts.mode || 'conquest'; arc.heroId = opts.heroId;
      arc.floors = window.__A.buildTowerFloors(opts.heroId);
      arc.floorIndex = opts.floorIndex ?? 0;
      arc.p1Rounds = opts.p1Rounds ?? 1; arc.p2Rounds = opts.p2Rounds ?? 0; arc.roundsToWin = 2;
      arc.endingActive = Boolean(opts.endingActive); arc.endingSlide = opts.endingSlide ?? 0;
      arc.quickCompleteActive = Boolean(opts.quickCompleteActive);
      arc.totalScore = opts.totalScore ?? 93200; arc.maxCombo = opts.maxCombo ?? 36;
      return {
        tick: 12, simFrame: 260, stageId: opts.stageId || 'PAULISTA', paused: false,
        hero, dummy, arcade: arc,
        timer: { seconds: opts.sec ?? 69, urgentPulse: 0, timeOver: false },
        combo: { hits: 0, displayHits: 0, displayTimer: 0, damage: 0, callout: '', popScale: 0 },
        breaker: { active: false, timer: 0, maxTimer: 50, p1: { comboHits: opts.cpuHits ?? 0, lastHitFrame: opts.cpuHits ? 250 : 0 }, p2: {} },
        ai: { active: true, difficulty: 'hard', tier: 2, enemyProjs: [], virusSpots: [], virusPops: [], virusMascot: { active: false }, wig: { enabled: false, bannerTimer: 0 }, bossBannerTimer: 0 },
        roundBreak: opts.roundBreak || { active: false, winner: 'p1', timer: 30, banner: '' },
        victory: { active: false }, finishWindow: { active: false }, explode: { active: false, dim: 0 },
        intro: opts.intro || { phase: 'done', frame: 0, lutaKind: 1 },
        spCallout: { active: false }, assist: { active: false, timer: 0 },
        comboAcid: { active: false }, crowdRush: { active: false }, lulySuper: { active: false }, rosterSuper: { active: false },
        opticBeam: { active: false }, bombBlast: { active: false }, burkaTrap: { active: false }, burn: { timer: 0 },
        projectiles: [], particles: [], combatTags: [], sessionWins: 0, hyperBgTimer: 0, superFreeze: 0, hyperFinishTimer: 0, superBannerTimer: 0, launcherHintTimer: 0,
        shakeFrames: 0, shakeStrength: 0, tableShake: 0, tableShakeStrength: 0
      };
    }
  `;

  // 06: K.O.!! Conquest
  await cdp.eval(`(() => { ${makeBaseState}
    window.__R.render(mkState({ heroId: 'MILLIPE', dummyId: 'GOSTOSO_DA_PAULISTA', dummyName: 'GOSTOSO • INFECTADO', infected: true, stageId: 'PAULISTA', p1Rounds: 1, p2Rounds: 0, roundBreak: { active: true, winner: 'p1', timer: 30, banner: 'K.O.!!' } }));
  })()`);
  await cdp.snap('06-ko-conquest.png');

  // 07: VOCÊ CAIU! + CPU 4 HITS! + ROUNDS P1 1 x 2 CPU
  await cdp.eval(`(() => { ${makeBaseState}
    window.__R.render(mkState({ heroId: 'FATIMA', heroHp: 0, heroState: 'KNOCKDOWN', heroX: 280, heroFacing: 1, dummyId: 'NAMASTREZE', dummyName: 'NAMASTREZE • INFECTADO', dummyHp: 1650, dummyState: 'IDLE', dummyX: 520, dummyFacing: -1, infected: true, stageId: 'CASCAIS', p1Rounds: 1, p2Rounds: 2, cpuHits: 4, roundBreak: { active: true, winner: 'p2', timer: 30, banner: 'VOCÊ CAIU!' } }));
  })()`);
  await cdp.snap('07-defeat-cpu-hits.png');

  // 08: Ending Screen (Millipe — Autocaravana Rumo ao Horizonte!)
  await cdp.eval(`(() => { ${makeBaseState}
    window.__R.render(mkState({ heroId: 'MILLIPE', dummyId: 'BIRO', stageId: 'CASCAIS', endingActive: true, endingSlide: 0 }));
  })()`);
  await cdp.snap('08-ending-screen.png');

  // 09: Quick Complete Screen (Fatima — long name!)
  await cdp.eval(`(() => { ${makeBaseState}
    window.__R.render(mkState({ heroId: 'FATIMA', dummyId: 'BIRO', mode: 'quick', stageId: 'QUANTICO_NE', quickCompleteActive: true }));
  })()`);
  await cdp.snap('09-quick-complete.png');

  // 10: TACA-LHE PAU! Intro Fight banner height check
  await cdp.eval(`(() => { ${makeBaseState}
    window.__R.render(mkState({ heroId: 'MILLIPE', heroHp: 1200, heroState: 'IDLE', heroX: 280, heroFacing: 1, superMeter: 40, dummyId: 'GOSTOSO_DA_PAULISTA', dummyName: 'GOSTOSO • INFECTADO', dummyHp: 2200, dummyState: 'IDLE', dummyX: 560, dummyFacing: -1, infected: true, stageId: 'PAULISTA', sec: 90, p1Rounds: 0, p2Rounds: 0, intro: { phase: 'fight', frame: 20, lutaKind: 1 } }));
  })()`);
  await cdp.snap('10-taca-lhe-pau.png');

  cdp.close();
} finally {
  chrome.kill();
  await sleep(400);
  try { fs.rmSync(PROFILE_DIR, { recursive: true, force: true }); } catch (_) {}
}
