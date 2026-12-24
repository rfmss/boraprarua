// Rellik Fight v0.2 — Motor 60Hz Zero-GC (Object Pooling, Visibility Pause, Air Rave MvC2, Hyper Drama e Editor de HUD)

import {
  CHARACTERS,
  DEFAULT_STAGE_ID,
  DUMMY_MODES,
  FPS,
  INTRO_FIGHT_FRAMES,
  INTRO_FIGHT_LOCK_FRAMES,
  INTRO_TITLE_FRAMES,
  MOVES,
  PALETTE,
  ROSTER,
  ROUND_TIME_FRAMES,
  ROUND_TIME_SECONDS,
  STAGE,
  STAGES,
  STAGE_BY_ID,
  STEP
} from './constants.js';
import { SoundFX } from './audio.js';
import { InputController, BINDABLE_ACTIONS, formatGamepadButtonLabel, formatKeyLabel } from './input.js';
import { HudEditor } from './hud-editor.js';
import { initShellSkins } from './shell-skins.js';
import { Fighter, rectsOverlap } from './fighter.js';
import { GameRenderer } from './renderer.js';
import { hasExplode, explodeDuration, explodeTick, getExplodeAftermath, resolveExplodeId, preloadExplodeAssets, drawExplodeNukeOutro, initExplodeIntro, stopExplodeIntro } from './explode-director.js';
import { warmHeroCardAssets, drawHeroPresentationCard } from './explode-card.js';
import { createAiState, resetAiForFloor, updateArcadeAi, notifyNikeleHit, notifyVirusPop, triggerVirusCureBurst, getDifficultyProfile, saveDifficulty } from './ai.js';
import { createAssistState, resetAssistForRound, triggerAntiDefeatAssist, updateAssistState } from './anti-defeat.js';
import { createArcadeState, buildTowerFloors, POSSESSED_QUOTES, CHARACTER_ENDINGS, saveTowerProgress, loadTowerProgress, clearTowerProgress, recordTowerCrown } from './arcade.js';
import { focusPrimaryInModal, bindKeyboardMenuNav } from './menu-nav.js';

const appShell = document.getElementById('app');
const canvas = document.getElementById('game-canvas');
const arenaViewport = document.getElementById('arena-viewport');
const controlsLayer = document.getElementById('controls-layer');
const dpadZone = document.getElementById('dpad-zone');
const twoFingerBadge = document.getElementById('two-finger-badge');
const hudEditorPanel = document.getElementById('hud-editor-panel');

const btnDummyMode = document.getElementById('btn-dummy-mode');
const dummyModeLabel = document.getElementById('dummy-mode-label');
const btnInfiniteLife = document.getElementById('btn-infinite-life');
const infiniteLifeLabel = document.getElementById('infinite-life-label');
const btnAutoChain = document.getElementById('btn-auto-chain');
const btnRoundReset = document.getElementById('btn-round-reset');
const btnRoster = document.getElementById('btn-roster');
const splashModal = document.getElementById('splash-modal');
const splashCanvas = document.getElementById('splash-canvas');
const btnSplashGate = document.getElementById('btn-splash-gate');
const splashGateLabel = document.getElementById('splash-gate-label');
const splashCtaWrap = document.getElementById('splash-cta-wrap');
const btnSplashStart = document.getElementById('btn-splash-start');
const splashStartLabel = document.getElementById('splash-start-label');
const splashStartSub = document.getElementById('splash-start-sub');
const splashFlash = document.getElementById('splash-flash');
const splashTransitionCanvas = document.getElementById('splash-transition-canvas');
const titleModal = document.getElementById('title-modal');
const btnTitleRoster = document.getElementById('btn-title-roster');
const btnTitleTower = document.getElementById('btn-title-tower');
const btnTitleVersus = document.getElementById('btn-title-versus');
const btnTitleControls = document.getElementById('btn-title-controls');
const titleControlsSub = document.getElementById('title-controls-sub');
const btnTitleResetTower = document.getElementById('btn-title-reset-tower');
const titleTowerLabel = document.getElementById('title-tower-label');
const titleTowerSub = document.getElementById('title-tower-sub');
const towerModal = document.getElementById('tower-modal');
const towerStack = document.getElementById('tower-stack');
const towerHeroImg = document.getElementById('tower-hero-img');
const towerHeroName = document.getElementById('tower-hero-name');
const towerPips = document.getElementById('tower-pips');
const towerChargeBar = document.getElementById('tower-charge-bar');
const btnTowerClose = document.getElementById('btn-tower-close');
const btnTowerAbandon = document.getElementById('btn-tower-abandon');
const btnVictoryNextFloor = document.getElementById('btn-victory-next-floor');
const towerSetupBar = document.getElementById('tower-setup-bar');
const btnTmodeConquest = document.getElementById('btn-tmode-conquest');
const btnTmodeQuick = document.getElementById('btn-tmode-quick');
const matchLoaderEl = document.getElementById('match-loader');
const matchLoaderTitle = document.getElementById('match-loader-title');
const matchLoaderFill = document.getElementById('match-loader-fill');
const matchLoaderSub = document.getElementById('match-loader-sub');
const btnPauseDifficulty = document.getElementById('btn-pause-difficulty');
const pauseDifficultyLabel = document.getElementById('pause-difficulty-label');
const continueModal = document.getElementById('continue-modal');
const continueCard = continueModal ? continueModal.querySelector('.continue-card') : null;
const continueKicker = document.getElementById('continue-kicker');
const continueTitle = document.getElementById('continue-title');
const continueCountdownEl = document.getElementById('continue-countdown');
const continueSub = document.getElementById('continue-sub');
const continueActions = document.getElementById('continue-actions');
const btnContinueYes = document.getElementById('btn-continue-yes');
const btnContinueSwap = document.getElementById('btn-continue-swap');
const btnContinueQuit = document.getElementById('btn-continue-quit');
const btnTitleSuggest = document.getElementById('btn-title-suggest');
const suggestModal = document.getElementById('suggest-modal');
const suggestForm = document.getElementById('suggest-form');
const suggestInput = document.getElementById('suggest-input');
const suggestChips = document.getElementById('suggest-chips');
const suggestNote = document.getElementById('suggest-note');
const suggestStatus = document.getElementById('suggest-status');
const suggestHp = document.getElementById('suggest-hp');
const btnSuggestCancel = document.getElementById('btn-suggest-cancel');
const btnSuggestSend = document.getElementById('btn-suggest-send');
const btnCopyPix = document.getElementById('btn-copy-pix');
const btnRosterStage = document.getElementById('btn-roster-stage');
const btnRosterControls = document.getElementById('btn-roster-controls');
const rosterStageLabel = document.getElementById('roster-stage-label');
const versusPickBar = document.getElementById('versus-pick-bar');
const versusP1Card = document.getElementById('versus-p1-card');
const versusP2Card = document.getElementById('versus-p2-card');
const versusP1Img = document.getElementById('versus-p1-img');
const versusP2Img = document.getElementById('versus-p2-img');
const versusP1Name = document.getElementById('versus-p1-name');
const versusP2Name = document.getElementById('versus-p2-name');
const versusP1Ctrl = document.getElementById('versus-p1-ctrl');
const versusP2Ctrl = document.getElementById('versus-p2-ctrl');
const versusMirrorTag = document.getElementById('versus-mirror-tag');
const btnVersusRepickP1 = document.getElementById('btn-versus-repick-p1');
const btnVersusRepickP2 = document.getElementById('btn-versus-repick-p2');
const btnPauseStage = document.getElementById('btn-pause-stage');
const pauseStageLabel = document.getElementById('pause-stage-label');
const btnPauseFeedback = document.getElementById('btn-pause-feedback');
const btnTitleQuick = document.getElementById('btn-title-quick');
const btnTitleGuide = document.getElementById('btn-title-guide');
const btnTitleFullscreen = document.getElementById('btn-title-fullscreen');
const titleFullscreenLabel = document.getElementById('title-fullscreen-label');
const titleFullscreenSub = document.getElementById('title-fullscreen-sub');
const btnRosterBack = document.getElementById('btn-roster-back');
const rosterKicker = document.getElementById('roster-kicker');
const rosterBombCanvas = document.getElementById('roster-bomb-canvas');
const rosterModal = document.getElementById('roster-modal');
const wizardTimerBadge = document.getElementById('wizard-timer-badge');
const wizardTimerNum = document.getElementById('wizard-timer-num');
const wizardStepper = document.getElementById('wizard-stepper');
const wizardStepMode = document.getElementById('wizard-step-mode');
const wizardStepLevel = document.getElementById('wizard-step-level');
const wizardStepFighter = document.getElementById('wizard-step-fighter');
const wizardModeSummary = document.getElementById('wizard-mode-summary');
const wizardSummaryBar = document.getElementById('wizard-summary-bar');
const wizardSummaryMode = document.getElementById('wizard-summary-mode');
const wizardSummaryLevel = document.getElementById('wizard-summary-level');
const wizardFighterPrompt = document.getElementById('wizard-fighter-prompt');
const rosterGrid = document.getElementById('roster-grid');
const rosterHeroShowcase = document.getElementById('roster-hero-showcase');
const rosterHeroCardCanvas = document.getElementById('roster-hero-card-canvas');
const rosterSelName = document.getElementById('roster-sel-name');
const rosterSelStatus = document.getElementById('roster-sel-status');
const rosterSelSp = document.getElementById('roster-sel-sp');
const rosterSelSuper = document.getElementById('roster-sel-super');
const rosterSelVictory = document.getElementById('roster-sel-victory');
const btnRosterSwap = document.getElementById('btn-roster-swap');
const btnRosterStart = document.getElementById('btn-roster-start');

const victoryActionsBar = document.getElementById('victory-actions-bar');
const btnVictoryRematch = document.getElementById('btn-victory-rematch');
const btnVictoryRoster = document.getElementById('btn-victory-roster');
const btnVictoryTitle = document.getElementById('btn-victory-title');
const explodePrompt = document.getElementById('explode-prompt');
const btnExplodeNow = document.getElementById('btn-explode-now');
const btnSuperSub = document.querySelector('#btn-super .btn-sub');
const btnTheme = document.getElementById('btn-theme');
const themeIcon = document.getElementById('theme-icon');
const themeLabel = document.getElementById('theme-label');
const metaThemeColor = document.getElementById('meta-theme-color');
const btnEditHud = document.getElementById('btn-edit-hud');
const btnEditHudTop = document.getElementById('btn-edit-hud-top');
const btnTitleInstall = document.getElementById('btn-title-install');
const titleInstallSub = document.getElementById('title-install-sub');
const btnPauseInstall = document.getElementById('btn-pause-install');
const installTipToast = document.getElementById('install-tip-toast');
const installTipBody = document.getElementById('install-tip-body');
const btnInstallTipClose = document.getElementById('btn-install-tip-close');
const btnInstallPwa = document.getElementById('btn-install-pwa');
const installPwaSub = document.getElementById('install-pwa-sub');
const btnInstallApk = document.getElementById('btn-install-apk');
const copyPixLabel = document.getElementById('copy-pix-label');
const btnPause = document.getElementById('btn-pause');
const pauseModal = document.getElementById('pause-modal');
const pauseFighterName = document.getElementById('pause-fighter-name');
const btnPauseResume = document.getElementById('btn-pause-resume');
const btnPauseRoster = document.getElementById('btn-pause-roster');
const btnPauseGuide = document.getElementById('btn-pause-guide');
const btnPauseControls = document.getElementById('btn-pause-controls');
const btnPauseTitle = document.getElementById('btn-pause-title');
const controlsModal = document.getElementById('controls-modal');
const btnControlsClose = document.getElementById('btn-controls-close');
const btnControlsReset = document.getElementById('btn-controls-reset');
const btnCtrlP1Source = document.getElementById('btn-ctrl-p1-source');
const btnCtrlP2Source = document.getElementById('btn-ctrl-p2-source');
const ctrlP1SourceVal = document.getElementById('ctrl-p1-source-val');
const ctrlP2SourceVal = document.getElementById('ctrl-p2-source-val');
const ctrlP1DeviceLabel = document.getElementById('ctrl-p1-device-label');
const ctrlP2DeviceLabel = document.getElementById('ctrl-p2-device-label');
const btnCtrlSwap = document.getElementById('btn-ctrl-swap');
const ctrlPadsSummary = document.getElementById('ctrl-pads-summary');
const ctrlLiveTest = document.getElementById('ctrl-live-test');
const ctrlMoveSummary = document.getElementById('ctrl-move-summary');
const ctrlRebindStatus = document.getElementById('ctrl-rebind-status');
const ctrlBindingsGrid = document.getElementById('ctrl-bindings-grid');
const btnPauseAbandonTower = document.getElementById('btn-pause-abandon-tower');
const btnPauseAnnouncer = document.getElementById('btn-pause-announcer');
const pauseAnnouncerLabel = document.getElementById('pause-announcer-label');
const btnPauseSplash = document.getElementById('btn-pause-splash');
const titleLogoTrigger = document.querySelector('#title-modal .title-svg-logo');
const btnReduceFlash = document.getElementById('btn-reduce-flash');
const btnHitbox = document.getElementById('btn-hitbox');
const btnVibrate = document.getElementById('btn-vibrate');
const vibrateModeLabel = document.getElementById('vibrate-mode-label');
const btnVibAll = document.getElementById('btn-vib-all');
const btnVibDpad = document.getElementById('btn-vib-dpad');
const btnVibButtons = document.getElementById('btn-vib-buttons');
const btnSound = document.getElementById('btn-sound');
const btnBgmNext = document.getElementById('btn-bgm-next');
const bgmTrackLabel = document.getElementById('bgm-track-label');
const btnSpriteModeSheet = document.getElementById('btn-sprite-mode-sheet');
const btnSpriteModeVector = document.getElementById('btn-sprite-mode-vector');
const btnFullscreen = document.getElementById('btn-fullscreen');
const fullscreenLabel = document.getElementById('fullscreen-label');
const btnGuide = document.getElementById('btn-guide');
const guideModal = document.getElementById('guide-modal');
const btnGuideClose = document.getElementById('btn-guide-close');
const guideFighterTitle = document.getElementById('guide-fighter-title');
const guideSpName = document.getElementById('guide-sp-name');
const guideSpDesc = document.getElementById('guide-sp-desc');
const guideSuperName = document.getElementById('guide-super-name');
const guideSuperDesc = document.getElementById('guide-super-desc');
const portraitGuard = document.getElementById('portrait-guard');
const btnDismissPortrait = document.getElementById('btn-dismiss-portrait');

const sound = new SoundFX();
sound.tryAutoUnlock();
const renderer = new GameRenderer(canvas);

const hero = new Fighter({ id: 'hero', name: CHARACTERS.GOSTOSO_DA_PAULISTA.name, x: 280, facing: 1, isDummy: false });
hero.profile = CHARACTERS.GOSTOSO_DA_PAULISTA;
const dummy = new Fighter({ id: 'dummy', name: CHARACTERS.BIRO.name, x: 560, facing: -1, isDummy: true });
dummy.profile = CHARACTERS.BIRO;

// =========================================================
// OBJECT POOLS PRÉ-ALOCADOS (CARREGA TUDO E REUTILIZA!)
// Zero .push() / .splice() durante a luta -> Chrome Android ultra estável!
// =========================================================
const PARTICLE_POOL_SIZE = 48;
const particles = [];
for (let i = 0; i < PARTICLE_POOL_SIZE; i++) {
  particles.push({ active: false, kind: 'spark', x: 0, y: 0, vx: 0, vy: 0, size: 8, rot: 0, color: '#fff', life: 0, maxLife: 1 });
}
let particleCursor = 0;

const PROJECTILE_POOL_SIZE = 8;
const projectiles = [];
for (let i = 0; i < PROJECTILE_POOL_SIZE; i++) {
  projectiles.push({
    active: false, kind: 'star', label: '', owner: '', facing: 1, x: 0, y: 0, vx: 0, vy: 0, radius: 20,
    damage: 0, chip: 0, hitstun: 0, blockstun: 0, hitstop: 0, pushback: 0, launchY: 0,
    colorOuter: '#ffbe2e', colorInner: '#fff', hitsLeft: 0, hitCooldown: 0, isSuper: false
  });
}

// Retângulo reutilizável para colisão de projétil (Zero-GC)
const projRect = { x: 0, y: 0, w: 0, h: 0 };

const APP_VERSION = 'v0.58.20';

// Mantém --app-vh cravado na altura visível real do Chrome/Safari mobile (evita barra inferior comer o jogo!)
function syncMobileViewportHeight() {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  const vv = window.visualViewport;
  const h = Math.max(240, Math.floor(vv && vv.height ? vv.height : window.innerHeight));
  document.documentElement.style.setProperty('--app-vh', `${h}px`);
}
syncMobileViewportHeight();
if (typeof window !== 'undefined') {
  window.addEventListener('resize', syncMobileViewportHeight, { passive: true });
  window.addEventListener('orientationchange', () => setTimeout(syncMobileViewportHeight, 120), { passive: true });
  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', syncMobileViewportHeight, { passive: true });
  }
}
const BOOT_OPENED_AT = Date.now();

const state = {
  tick: 0,
  simFrame: 0,
  paused: false,
  sessionWins: 0,
  stageId: DEFAULT_STAGE_ID,
  reduceFlash: false,
  superBannerMax: 110,
  hyperFinishMax: 96,
  spCallout: { active: false, text: '', timer: 0, maxTimer: 84 },
  combatTags: Array.from({ length: 4 }, () => ({
    active: false, text: '', baseText: '', count: 1, lane: 0, fg: '#f2ede2', bg: '#151824', x: 0, y: 0, timer: 0, maxTimer: 54
  })),
  combatTagLastFrame: Object.create(null),
  hero,
  dummy,
  arcade: createArcadeState(),
  ai: createAiState(),
  assist: createAssistState(),
  infiniteLife: false,
  // Mecânica Core Global: SAI QUEBRANDO!! (Combo Breaker 2 tempos Soco/Chute + Anti-Mash, Zero-GC!)
  breaker: {
    active: false,
    timer: 0,
    maxTimer: 66,
    who: 'p1', // 'p1' | 'p2'
    healAmount: 0,
    x: 400,
    y: 300,
    lockFxTimer: 0,
    lockFxOk: true,
    lockFxX: 0,
    lockFxY: 0,
    p1: {
      comboHits: 0,
      comboDamage: 0,
      lastFamily: '',
      lastHitFrame: -999,
      hitConsumed: false,
      stage: 0,
      lockoutFrames: 0,
      cooldownFrames: 0
    },
    p2: {
      comboHits: 0,
      comboDamage: 0,
      lastFamily: '',
      lastHitFrame: -999,
      hitConsumed: false,
      stage: 0,
      lockoutFrames: 0,
      cooldownFrames: 0
    }
  },
  projectiles,
  particles,
  hitstop: 0,
  superFreeze: 0,
  hyperBgTimer: 0,
  superBannerTimer: 0,
  hyperFinishTimer: 0,
  launcherHintTimer: 0,
  shakeFrames: 0,
  shakeStrength: 0,
  tableShake: 0,
  tableShakeStrength: 0,
  opticBeam: {
    active: false,
    phase: 'off', // 'charge' | 'fire' | 'retract'
    progress: 0,
    x: 0,
    y: 0,
    facing: 1,
    halfHeight: 72
  },
  crowdRush: {
    active: false,
    phase: 'off', // 'ascend' | 'rush' | 'descend'
    progress: 0,
    busRise: 0,
    busX: 280,
    roofOffsetY: -168,
    crowdX: -620,
    stripWidth: 520,
    facing: 1,
    closeupTimer: 0,
    closeupMax: 34,
    comboLinked: false
  },
  bombBlast: {
    active: false,
    x: 0,
    y: 0,
    timer: 0,
    maxTimer: 26
  },
  lulySuper: {
    active: false,
    kind: 0, // 1: Luly 4 (Urna) | 2: Arma Secreta (Vovó + Cabine) | 3: Lula nas Redes (Selfie + Jovens)
    frame: 0,
    totalFrames: 1,
    targetX: 560,
    facing: 1,
    urnaY: -220,
    urnaBounce: 0,
    boothY: -260,
    boothShake: 0,
    boothExplode: 0,
    vovoX: 160,
    vovoDir: 1,
    vovoInside: false,
    pililimTimer: 0,
    crowdX: -620,
    shutterFlash: 0,
    outfitSwapped: false,
    nextOutfit: 'base',
    closeupTimer: 0,
    closeupMax: 32,
    banner: 'LULY 4!!',
    finishBanner: 'CONFIRMA 13!!',
    hitsDealt: 0,
    hitCooldown: 0,
    comboLinked: false
  },
  rosterSuper: {
    active: false,
    pid: '',
    frame: 0,
    totalFrames: 1,
    targetX: 560,
    heroX: 280,
    facing: 1,
    waveX: -520,
    shutterFlash: 0,
    outfitSwapped: false,
    closeupTimer: 0,
    closeupMax: 32,
    banner: '',
    finishBanner: '',
    hitsDealt: 0,
    hitCooldown: 0,
    comboLinked: false
  },
  burkaTrap: {
    active: false,
    timer: 0,
    maxTimer: 58
  },
  burn: {
    timer: 0
  },
  roundBreak: {
    active: false,
    winner: 'p1', // 'p1' | 'p2'
    timer: 0,
    banner: 'K.O.!!'
  },
  finishWindow: {
    active: false,
    timer: 0,
    introDur: 66
  },
  comboAcid: {
    active: false,
    frame: 0
  },
  easterArcade: {
    active: false,
    x: -140,
    dir: 1,
    vx: 3.1,
    frame: 0,
    lastImpactIdx: -1,
    scheduledFrame: -1,
    standoffTicks: 0,
    triggeredThisMatch: false
  },
  explode: {
    active: false,
    pid: '',
    aftermathPid: '',
    timer: 0,
    maxTimer: 98,
    quote: 'EXPLODE!!'
  },
  showHitboxes: false,
  fps: 60,
  combo: {
    hits: 0,
    damage: 0,
    displayHits: 0,
    displayDamage: 0,
    callout: '',
    displayTimer: 0,
    popScale: 0
  },
  comboP2: {
    hits: 0,
    damage: 0,
    displayHits: 0,
    displayDamage: 0,
    callout: '',
    displayTimer: 0,
    popScale: 0
  },
  versus: {
    active: false,
    p1Id: 'GOSTOSO_DA_PAULISTA',
    p2Id: 'LULY',
    mirrorMatch: false,
    p1Rounds: 0,
    p2Rounds: 0,
    roundsToWin: 2,
    roundNumber: 1,
    winner: '',
    p1WinsTotal: 0,
    p2WinsTotal: 0,
    superOwner: 'p1',
    superBanner: ''
  },
  timer: {
    seconds: ROUND_TIME_SECONDS,
    framesLeft: ROUND_TIME_FRAMES,
    timeOver: false,
    timeOverTimer: 0,
    winnerText: '',
    urgentPulse: 0
  },
  intro: {
    phase: 'title', // 'title' (<3s: BORA pra RUA) | 'fight' (2s: TACA-LHE PAU! / MACETA! / VALENDO!) | 'done'
    frame: 0,
    controlsLocked: true,
    lutaKind: 1 // 1 ('Primeira Luta') | 2 ('Segunda Luta') | 'final' ('Luta Final')
  },
  matchCount: 0,
  victory: {
    active: false,
    timer: 0,
    phase: 'pose', // 'pose' | 'time' | 'timePause' | 'vital' | 'done'
    phaseFrame: 0,
    actionsShown: false,
    banner: 'VITÓRIA!!',
    timeTarget: 0,
    timeShown: 0,
    vitalTarget: 0,
    vitalShown: 0,
    totalShown: 0,
    perfect: false,
    maxCombo: 0,
    totalDamage: 0,
    pendingKo: false
  }
};

let input = null;
let splashOpen = true;
let titleOpen = false;
let rosterOpen = false;
let hasStartedFirstMatch = false;
let selectedRosterId = 'GOSTOSO_DA_PAULISTA';
let guideOpen = false;
let pauseOpen = false;
let controlsOpen = false;
let suggestOpen = false;
let continueOpen = false;
let continueTimerId = 0;
let continueSeconds = 9;
let continueIsGameOver = false;
let selectedTowerMode = 'conquest'; // 'conquest' (3 rounds + Final) | 'quick' (1 round)
let towerSwapHeroPending = false;

const FREE_PLAY_AI_FLOOR = {
  kind: 'free',
  opponentId: 'BIRO',
  aiTier: 3,
  maxHp: 2400,
  roundSeconds: ROUND_TIME_SECONDS
};

function syncInfiniteLifeUI() {
  const on = Boolean(state.infiniteLife && !(state.arcade && state.arcade.active) && !(state.versus && state.versus.active));
  if (infiniteLifeLabel) infiniteLifeLabel.textContent = on ? 'ON (∞)' : 'OFF';
  if (btnInfiniteLife) btnInfiniteLife.setAttribute('aria-pressed', String(on));
}

function isInfiniteTrainingActive() {
  return Boolean(state.infiniteLife && !(state.arcade && state.arcade.active) && !(state.versus && state.versus.active));
}

function isBiroFreeCpuActive() {
  return Boolean(!(state.arcade && state.arcade.active) && !(state.versus && state.versus.active) && dummy && dummy.dummyMode === 'CPU');
}

function isBiroGuaranteedWin() {
  if (state.versus && state.versus.active) return false; // No Modo Versus nunca existe Vitória Garantida!
  if (!state.arcade || !state.arcade.active) return true; // Luta Livre contra o Biro sempre mantém Vitória Garantida
  const fl = state.arcade.floors[state.arcade.floorIndex];
  return Boolean(fl && fl.kind === 'boss'); // Na Torre, SOMENTE contra o Chefão Final Biro!
}

function syncDifficultyUI() {
  const diff = getDifficultyProfile(state.ai && state.ai.difficulty);
  if (pauseDifficultyLabel) pauseDifficultyLabel.textContent = diff.label;
  document.querySelectorAll('.tsb-diff').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.diff === diff.id);
  });
}

function setGameDifficulty(diffId) {
  const clean = saveDifficulty(diffId);
  if (state.ai) state.ai.difficulty = clean;
  syncDifficultyUI();
}

function syncTowerModeUI() {
  if (btnTmodeConquest) btnTmodeConquest.classList.toggle('active', selectedTowerMode === 'conquest');
  if (btnTmodeQuick) btnTmodeQuick.classList.toggle('active', selectedTowerMode === 'quick');
}

function clearContinueTimer() {
  if (continueTimerId) {
    window.clearInterval(continueTimerId);
    continueTimerId = 0;
  }
}

function closeContinueModal() {
  clearContinueTimer();
  continueOpen = false;
  continueIsGameOver = false;
  if (continueModal) continueModal.hidden = true;
  if (continueCard) continueCard.classList.remove('is-gameover');
  if (continueActions) continueActions.hidden = false;
  syncPausedState();
}

function triggerTowerGameOver() {
  clearContinueTimer();
  clearTowerProgress();
  continueIsGameOver = true;
  if (continueCard) continueCard.classList.add('is-gameover');
  if (continueTitle) continueTitle.textContent = 'GAME OVER';
  if (continueCountdownEl) continueCountdownEl.textContent = '0';
  if (continueSub) continueSub.textContent = 'TORRE ZERADA! VOLTE MAIS FORTE E ESCOLHA SEU LUTADOR!';
  if (continueActions) continueActions.hidden = true;
  if (typeof sound.playWweCall === 'function') {
    sound.playWweCall('announcer_game_over_wwe', { volume: 0.96, priority: true });
  }
  window.setTimeout(() => {
    closeContinueModal();
    abandonTowerRun({ goToTitle: true });
  }, 2400);
}

function openContinueModal() {
  clearContinueTimer();
  continueOpen = true;
  continueIsGameOver = false;
  continueSeconds = 9;
  const arc = state.arcade;
  const modeLabel = arc && arc.mode === 'quick' ? 'TORRE RÁPIDA' : 'MODO CONQUISTA';
  const flNum = arc ? arc.floorIndex + 1 : 1;
  if (continueKicker) continueKicker.textContent = `${modeLabel} • ANDAR ${flNum} / 8`;
  if (continueCard) continueCard.classList.remove('is-gameover');
  if (continueTitle) continueTitle.textContent = 'CONTINUE?';
  if (continueCountdownEl) continueCountdownEl.textContent = String(continueSeconds);
  if (continueSub) continueSub.textContent = 'APERTE CONTINUAR OU ENTER PRA TENTAR ESTE ANDAR DE NOVO!';
  if (continueActions) continueActions.hidden = false;
  if (continueModal) continueModal.hidden = false;
  sound.duckBgm(10, 0.28);
  syncPausedState();
  requestAnimationFrame(() => focusPrimaryInModal(continueModal));

  continueTimerId = window.setInterval(() => {
    if (!continueOpen || continueIsGameOver) {
      clearContinueTimer();
      return;
    }
    continueSeconds--;
    if (continueSeconds <= 0) {
      triggerTowerGameOver();
    } else {
      if (continueCountdownEl) continueCountdownEl.textContent = String(continueSeconds);
      sound.playTimerTick();
    }
  }, 1000);
}

function triggerRoundBreak(winner, bannerText) {
  if (state.roundBreak.active || state.victory.active || state.finishWindow.active) return;
  // Restaura a BGM caso o golpe final tenha acontecido durante um Especial (nunca deixa a musica presa em 0.16!)
  sound.stopSpecialAudio(0.08, true);
  const maryDockEl = document.getElementById('mary-call-dock');
  if (maryDockEl) maryDockEl.hidden = true;
  state.comboAcid.active = false;
  state.comboAcid.frame = 0;
  // Limpa contador de combo, projéteis voando e overlays pra tela de K.O. ficar 100% limpa!
  state.combo.hits = 0;
  state.combo.displayHits = 0;
  state.combo.displayTimer = 0;
  state.combo.callout = '';
  state.spCallout.active = false;
  state.spCallout.timer = 0;
  state.launcherHintTimer = 0;
  state.superBannerTimer = 0;
  state.hyperFinishTimer = 0;
  state.delayedProj = null;
  for (let i = 0; i < PROJECTILE_POOL_SIZE; i++) {
    projectiles[i].active = false;
  }
  if (state.ai && state.ai.enemyProjs) {
    for (let i = 0; i < state.ai.enemyProjs.length; i++) {
      state.ai.enemyProjs[i].active = false;
    }
  }
  clearRoundCombatOverlays();
  state.roundBreak.active = true;
  state.roundBreak.winner = winner;
  state.roundBreak.timer = 0;
  state.roundBreak.banner = bannerText || (winner === 'p1' ? 'K.O.!!' : (state.versus && state.versus.active ? 'P2 K.O.!!' : 'VOCÊ CAIU!'));
  if (state.versus && state.versus.active) {
    if (winner === 'p1') state.versus.p1Rounds++;
    else if (winner === 'p2') state.versus.p2Rounds++;
    else if (winner === 'draw') {
      if (state.versus.p1Rounds + 1 < state.versus.roundsToWin) state.versus.p1Rounds++;
      if (state.versus.p2Rounds + 1 < state.versus.roundsToWin) state.versus.p2Rounds++;
    }
  } else if (state.arcade && state.arcade.active) {
    if (winner === 'p1') state.arcade.p1Rounds++;
    else state.arcade.p2Rounds++;
  }
  if (winner === 'p1') {
    dummy.koLocked = true;
    dummy.state = 'KNOCKDOWN';
    dummy.vx = hero.facing * 4.5;
    if (hero.y >= STAGE.floorY - 1) {
      hero.startVictory();
    } else {
      hero.currentMove = null;
      hero.state = 'JUMP';
    }
    const oppId = dummy.profile ? dummy.profile.id : 'BIRO';
    if (typeof sound.playKoImpact === 'function') {
      sound.playKoImpact(dummy.x, { keepRhythm: true, withCrowd: true });
    }
    if (oppId !== 'BONUS_WALL') {
      sound.playVoice('voice_ko', dummy.x, oppId);
    }
    sound.playKnockdown(dummy.x);
    if (input && typeof input.triggerImpactRumble === 'function') {
      input.triggerImpactRumble([60, 30, 120], 0.95, 0.75, 260);
    }
    if (typeof sound.playWweCall === 'function') {
      sound.playWweCall('announcer_ko_wwe', { volume: 1.0, priority: true, delay: 0.04, duckRatio: 0.56 });
    }
  } else if (winner === 'draw') {
    hero.koLocked = true;
    hero.state = 'KNOCKDOWN';
    dummy.koLocked = true;
    dummy.state = 'KNOCKDOWN';
    if (typeof sound.playKoImpact === 'function') {
      sound.playKoImpact(STAGE.width * 0.5, { keepRhythm: true, withCrowd: true });
    }
  } else {
    hero.koLocked = true;
    hero.state = 'KNOCKDOWN';
    hero.vx = dummy.facing * 4.5;
    if (state.versus && state.versus.active && dummy.y >= STAGE.floorY - 1) {
      dummy.startVictory();
    } else {
      dummy.state = 'IDLE';
      dummy.currentMove = null;
      dummy.moveFrame = 0;
      dummy.vx = 0;
      dummy.vy = 0;
    }
    if (typeof sound.playKoImpact === 'function') {
      sound.playKoImpact(hero.x, { keepRhythm: true, withCrowd: Boolean(state.versus && state.versus.active) });
    }
    if (input && typeof input.triggerImpactRumble === 'function') {
      input.triggerImpactRumble([80, 40, 140], 1.0, 0.80, 300);
    }
    sound.playVoice('voice_ko', hero.x, hero.profile ? hero.profile.id : '');
    sound.playKnockdown(hero.x);
    if (state.versus && state.versus.active && typeof sound.playWweCall === 'function') {
      sound.playWweCall('announcer_ko_wwe', { volume: 1.0, priority: true, delay: 0.04, duckRatio: 0.56 });
    }
  }
  state.shakeFrames = Math.max(state.shakeFrames, 14);
  state.shakeStrength = Math.max(state.shakeStrength, 9);
}

function syncBgmContext(forceReselect = false) {
  if (splashOpen || typeof sound.setBgmContext !== 'function') return;
  if (rosterOpen) {
    sound.setBgmContext('roster');
  } else if (titleOpen || pauseOpen || guideOpen || suggestOpen) {
    sound.setBgmContext('menu');
  } else if (state.arcade && (state.arcade.creditsActive || state.arcade.endingActive || state.arcade.quickCompleteActive)) {
    sound.setBgmContext('ending');
  } else if (state.victory && state.victory.active) {
    // Na vitória normal, toca APENAS o outro do cenário (ending-theme.mp3 é reservada 100% pros Créditos Finais da Torre!)
    if (sound._bgmContext !== 'outro' && sound._bgmContext !== 'ending') {
      if (!sound.playStageOutro(state.stageId)) {
        sound.setBgmContext('stage', state.stageId, false);
      }
    }
  } else {
    sound.setBgmContext('stage', state.stageId, forceReselect);
  }
  if (bgmTrackLabel) bgmTrackLabel.textContent = sound.getBgmTitle();
}

function syncPausedState() {
  state.paused = Boolean(splashOpen || titleOpen || rosterOpen || guideOpen || pauseOpen || controlsOpen || suggestOpen || continueOpen || (state.arcade && state.arcade.towerOverlayOpen) || (hudEditor && hudEditor.editing));
  syncBgmContext(false);
}

function setPauseOpen(open) {
  pauseOpen = Boolean(open);
  if (pauseOpen) {
    if (hudEditor && hudEditor.editing) hudEditor.cancel();
    const inTower = Boolean(state.arcade && state.arcade.active);
    const inVersus = Boolean(state.versus && state.versus.active);
    const pauseCardEl = pauseModal ? pauseModal.querySelector('.pause-card') : null;
    if (pauseCardEl) pauseCardEl.classList.toggle('is-tower', inTower);
    if (pauseFighterName) {
      const heroName = hero.profile ? hero.profile.shortName : 'GOSTOSO';
      const oppName = inVersus
        ? (dummy && dummy.profile ? dummy.profile.shortName : 'P2')
        : inTower
          ? (dummy && dummy.name ? dummy.name : 'TORRE')
          : 'BIRO';
      pauseFighterName.textContent = inVersus
        ? `VERSUS 2P • P1 ${heroName} (${state.versus.p1Rounds}) × (${state.versus.p2Rounds}) P2 ${oppName}`
        : `${heroName} VS ${oppName}`;
    }
    if (btnDummyMode) btnDummyMode.hidden = inTower || inVersus;
    if (btnInfiniteLife) btnInfiniteLife.hidden = inTower || inVersus;
    if (btnPauseDifficulty) btnPauseDifficulty.hidden = inVersus;
    if (btnPauseStage) btnPauseStage.hidden = inTower;
    if (btnPauseAbandonTower) btnPauseAbandonTower.hidden = !inTower;
    syncInfiniteLifeUI();
  }
  if (pauseModal) pauseModal.hidden = !pauseOpen;
  if (btnPause) btnPause.classList.toggle('active', pauseOpen);
  syncPausedState();
  if (pauseOpen) requestAnimationFrame(() => focusPrimaryInModal(pauseModal));
}

// Editor livre de posição, tamanho e 2 presets (Arcade MvC2 / KOF Allstar)
const hudEditor = new HudEditor({
  appShell,
  panel: hudEditorPanel,
  controlsLayer,
  onEditingChange: () => {
    syncPausedState();
  },
  onPresetChange: (preset) => {
    if (input) input.setPreset(preset);
  },
  onUiSound: (kind) => {
    sound.unlock();
    if (kind === 'confirm') sound.playUiConfirm();
    else sound.playUiCursor();
  }
});

input = new InputController({
  dpadZone,
  controlsLayer,
  arenaViewport,
  twoFingerBadge,
  sound,
  isEditing: () => hudEditor.editing,
  isUiBlocked: () => state.paused,
  onPauseToggle: () => {
    if (!titleOpen && !rosterOpen && !guideOpen && !controlsOpen && !suggestOpen && !hudEditor.editing) {
      setPauseOpen(!pauseOpen);
      sound.playUiCursor();
    }
  }
});
input.setPreset(hudEditor.preset);

input.onAction = (action) => {
  if (state.arcade && state.arcade.active && (state.arcade.endingActive || state.arcade.quickCompleteActive || state.arcade.creditsActive)) {
    advanceEndingOrExit();
    return;
  }
  if (state.roundBreak && state.roundBreak.active) return;
  if (state.victory.active && !rosterOpen) {
    // Arcade SF2: durante a contagem de pontos, qualquer botão pula para o total; após concluída, inicia revanche!
    const v = state.victory;
    if (v.phase === 'time' || v.phase === 'timePause' || v.phase === 'vital') {
      v.timeShown = v.timeTarget;
      v.vitalShown = v.vitalTarget;
      v.totalShown = v.timeTarget + v.vitalTarget;
      v.phase = 'done';
      v.phaseFrame = 0;
      sound.playScoreChime(true);
    } else if (v.phase === 'done' && v.phaseFrame >= 24) {
      sound.playUiConfirm();
      if (state.arcade && state.arcade.active) {
        advanceTowerAfterVictory();
      } else if (state.versus && state.versus.active) {
        startVersusMatch(state.versus.p1Id, state.versus.p2Id, false);
      } else {
        resetRound();
      }
    }
    return;
  }
  if (state.timer.timeOver || state.victory.active || state.explode.active || rosterOpen) return;
  // Permite pular a abertura "BORA pra RUA" após 0.6s apertando qualquer golpe (fluidez de arcade!)
  if (state.intro.phase !== 'done' && state.intro.controlsLocked) {
    if (hero) {
      hero.singPortalPhase = '';
      hero.singPortalProgress = 0;
    }
    if (state.intro.phase === 'title' && state.intro.frame >= 18) {
      sound.clearPendingRoundIntro();
      // Garante que qualquer lutador aterrissa limpo no chão ao pular a intro!
      hero.x = 280;
      hero.y = STAGE.floorY;
      hero.vx = 0;
      hero.vy = 0;
      hero.state = 'IDLE';
      hero.stateFrame = 0;
      hero.facing = 1;
      state.intro.phase = 'fight';
      state.intro.frame = INTRO_FIGHT_LOCK_FRAMES;
      state.intro.controlsLocked = false;
      sound.playFightCall();
    }
    return;
  }
  // Enquanto aguarda todos aterrissarem no chão após o K.O., trava novos ataques pra ninguém subir de novo
  if (state.victory && state.victory.pendingKo) {
    return;
  }
  // Pausa de fim de round: primeiro roda "EXPLODE!" em tela cheia, depois o botão pequeno espera ★ ou toque!
  if (state.finishWindow.active) {
    if (action === 'SUPER' && state.finishWindow.timer >= 16) {
      triggerExplodeFinisher();
    }
    return;
  }
  input.enqueueAction(action, state.simFrame);
};

// Entrada do Jogador 2 no Modo Versus (mesma fluidez arcade do P1!)
input.p2.onAction = (action) => {
  if (!state.versus || !state.versus.active) return;
  if (state.roundBreak && state.roundBreak.active) return;
  if (state.victory.active && !rosterOpen) {
    const v = state.victory;
    if (v.phase === 'time' || v.phase === 'timePause' || v.phase === 'vital') {
      v.timeShown = v.timeTarget;
      v.vitalShown = v.vitalTarget;
      v.totalShown = v.timeTarget + v.vitalTarget;
      v.phase = 'done';
      v.phaseFrame = 0;
      sound.playScoreChime(true);
    } else if (v.phase === 'done' && v.phaseFrame >= 24) {
      sound.playUiConfirm();
      startVersusMatch(state.versus.p1Id, state.versus.p2Id, false);
    }
    return;
  }
  if (state.timer.timeOver || state.victory.active || state.explode.active || rosterOpen) return;
  if (state.intro.phase !== 'done' && state.intro.controlsLocked) {
    if (state.intro.phase === 'title' && state.intro.frame >= 18) {
      sound.clearPendingRoundIntro();
      hero.x = 280; hero.y = STAGE.floorY; hero.vx = 0; hero.vy = 0; hero.state = 'IDLE'; hero.facing = 1;
      dummy.x = 560; dummy.y = STAGE.floorY; dummy.vx = 0; dummy.vy = 0; dummy.state = 'IDLE'; dummy.facing = -1;
      state.intro.phase = 'fight';
      state.intro.frame = INTRO_FIGHT_LOCK_FRAMES;
      state.intro.controlsLocked = false;
      sound.playFightCall();
    }
    return;
  }
  input.p2.enqueueAction(action, state.simFrame);
};

function everyoneGrounded() {
  return hero.y >= STAGE.floorY - 1 && dummy.y >= STAGE.floorY - 1 && hero.vy >= 0 && dummy.vy >= 0;
}

function queueOrOpenFinishWindow() {
  const isBonusWall = Boolean(dummy.profile && dummy.profile.id === 'BONUS_WALL');
  const superCinemaRunning =
    (state.crowdRush && state.crowdRush.active) ||
    (state.lulySuper && state.lulySuper.active) ||
    (state.rosterSuper && state.rosterSuper.active) ||
    (state.opticBeam && state.opticBeam.active);

  // Modo Conquista (Melhor de 3): em round NÃO decisivo, dispara K.O.!! IMEDIATAMENTE no golpe final (zero silêncio esperando aterrissar!)
  if (!isBonusWall && !superCinemaRunning && state.arcade && state.arcade.active && state.arcade.mode === 'conquest') {
    const fl = state.arcade.floors[state.arcade.floorIndex];
    const needed = (fl && fl.kind === 'bonus') ? 1 : (state.arcade.roundsToWin || 2);
    if (state.arcade.p1Rounds + 1 < needed) {
      triggerRoundBreak('p1', 'K.O.!!');
      return;
    }
  }

  // Dispara IMEDIATAMENTE no último golpe de um combo (2+ hits): Explosão Ácida + Chuva Ácida em loop atrás dos lutadores até o EXPLODE!
  if (!isBonusWall && state.combo && state.combo.hits >= 2 && !state.comboAcid.active) {
    state.comboAcid.active = true;
    state.comboAcid.frame = 0;
    sound.playBombExplode(dummy.x);
    if (typeof sound.playRainVictory === 'function') sound.playRainVictory();
  }
  if (superCinemaRunning || !everyoneGrounded()) {
    if (!state.victory.pendingKo && !superCinemaRunning && typeof sound.playKoImpact === 'function') {
      sound.playKoImpact(dummy.x, { keepRhythm: true, withCrowd: false });
    }
    state.victory.pendingKo = true;
    if (input && input.buffer) input.buffer.length = 0;
  } else {
    openFinishWindow();
  }
}

function openFinishWindow() {
  // Fase Bônus (Muro das Fake News): nunca abre EXPLODE! — vence a fase direto!
  if (dummy.profile && dummy.profile.id === 'BONUS_WALL') {
    dummy.koLocked = true;
    dummy.stateFrame = 0;
    state.shakeFrames = Math.max(state.shakeFrames, 14);
    state.shakeStrength = Math.max(state.shakeStrength, 8);
    if (typeof sound.playWallBreak === 'function') sound.playWallBreak(dummy.x);
    sound.playSplashThunder(0.75);
    triggerVictory('MURO DETONADO!!');
    return;
  }
  // Modo Conquista (Melhor de 3 rounds): se ainda NÃO for o round decisivo, fecha o round limpo e vai pro próximo!
  if (state.arcade && state.arcade.active && state.arcade.mode === 'conquest') {
    const fl = state.arcade.floors[state.arcade.floorIndex];
    const needed = (fl && fl.kind === 'bonus') ? 1 : (state.arcade.roundsToWin || 2);
    if (state.arcade.p1Rounds + 1 < needed) {
      triggerRoundBreak('p1', 'K.O.!!');
      return;
    }
    state.arcade.p1Rounds = needed;
  }
  sound.stopSpecialAudio(0.08, false);
  const maryDockEl = document.getElementById('mary-call-dock');
  if (maryDockEl) maryDockEl.hidden = true;
  state.finishWindow.active = true;
  state.finishWindow.timer = 0;
  state.finishWindow.introDur = 66;
  hero.superMeter = 100;
  hero.y = STAGE.floorY;
  hero.vx = 0;
  hero.vy = 0;
  hero.crouching = false;
  hero.isSuperJumping = false;
  hero.currentMove = null;
  hero.state = 'IDLE';
  hero.stateFrame = 0;
  hero.singPortalPhase = 'emerging';
  hero.singPortalProgress = 0.05;
  hero.singInvadePortalFrames = 26;
  dummy.koLocked = false;
  dummy.state = 'HITSTUN';
  dummy.stunFrames = 999;
  dummy.crouching = false;
  dummy.y = STAGE.floorY;
  dummy.vx = 0;
  dummy.vy = 0;
  if (input && input.buffer) input.buffer.length = 0;
  input.updateSuperReadyUI(true);
  syncSuperButtonLabel();
  // O botão pequeno só aparece DEPOIS que a chamada "EXPLODE!" em tela cheia termina de bater!
  if (explodePrompt) explodePrompt.hidden = true;
  sound.playExplodeCallout(hero.x);
}

function hideFinishWindow() {
  state.finishWindow.active = false;
  state.finishWindow.timer = 0;
  state.comboAcid.active = false;
  state.comboAcid.frame = 0;
  if (explodePrompt) explodePrompt.hidden = true;
  const superBtn = document.getElementById('btn-super');
  if (superBtn) superBtn.classList.remove('is-finish-mash');
}

if (explodePrompt) {
  explodePrompt.addEventListener('click', () => {
    if (!state.finishWindow.active) return;
    sound.unlock();
    triggerExplodeFinisher();
  });
}

if (btnExplodeNow) {
  btnExplodeNow.addEventListener('click', (e) => {
    e.stopPropagation();
    if (!state.finishWindow.active) return;
    sound.unlock();
    triggerExplodeFinisher();
  });
}

function hideVictoryActions() {
  if (victoryActionsBar) victoryActionsBar.hidden = true;
  state.victory.actionsShown = false;
}

let towerAutoAdvanceTimer = 0;

function showVictoryActions() {
  state.victory.actionsShown = true;
  // MODO TORRE: fluxo 100% automático de fliperama — zero cliques de burocracia!
  if (state.arcade && state.arcade.active && !state.arcade.creditsActive) {
    if (victoryActionsBar) victoryActionsBar.hidden = true;
    if (towerAutoAdvanceTimer) clearTimeout(towerAutoAdvanceTimer);
    towerAutoAdvanceTimer = window.setTimeout(() => {
      towerAutoAdvanceTimer = 0;
      if (state.arcade && state.arcade.active && state.victory && state.victory.active && !state.arcade.creditsActive) {
        advanceTowerAfterVictory();
      }
    }, 1500);
    return;
  }
  if (victoryActionsBar) victoryActionsBar.hidden = false;
  if (btnVictoryNextFloor) btnVictoryNextFloor.hidden = true;
  if (btnVictoryTitle) btnVictoryTitle.hidden = !(state.versus && state.versus.active);
  if (btnVictoryRoster) {
    btnVictoryRoster.textContent = (state.versus && state.versus.active) ? '★ TROCAR LUTADORES' : '★ ELENCO';
  }
  requestAnimationFrame(() => focusPrimaryInModal(victoryActionsBar));
}

function syncSuperButtonLabel() {
  if (!btnSuperSub) return;
  if (state.finishWindow && state.finishWindow.active) {
    btnSuperSub.textContent = 'EXPLODE!!';
    return;
  }
  const pid = hero.profile ? hero.profile.id : 'GOSTOSO_DA_PAULISTA';
  if (pid === 'LULY') {
    const labels = ['LULY 4', 'VOVÓ', 'REDES'];
    btnSuperSub.textContent = labels[hero.lulySpecialIndex % 3];
  } else if (pid === 'GOSTOSO_DA_PAULISTA') {
    btnSuperSub.textContent = 'FAZ O L';
  } else if (pid === 'JANERAL') {
    btnSuperSub.textContent = 'EXPLODE!';
  } else if (pid === 'NAMASTREZE') {
    btnSuperSub.textContent = 'SIGILO';
  } else if (pid === 'PYX_KARAMELO') {
    btnSuperSub.textContent = 'MEGA DOG';
  } else if (pid === 'MALLIPE') {
    btnSuperSub.textContent = 'BEIJO 80';
  } else if (pid === 'FATIMA') {
    btnSuperSub.textContent = 'LIBERDADE';
  } else if (pid === 'MILLIPE') {
    btnSuperSub.textContent = 'CARAVANA';
  } else if (pid === 'SINGULARIDADE') {
    btnSuperSub.textContent = 'COLAPSO';
  } else {
    btnSuperSub.textContent = 'RAJADÃO';
  }
}

function triggerMaryExitAnim() {
  state.maryExit = {
    active: true,
    x: hero ? hero.x : 260,
    frame: 0,
    total: 96
  };
}

function stepMaryExit() {
  if (!state.maryExit || !state.maryExit.active) return;
  const me = state.maryExit;
  me.frame++;
  // Quadros 0..7 (frames 0..15): reação/giro; a partir do frame 16, corre/pula até sair 100% pela borda esquerda!
  if (me.frame >= 16) {
    me.x -= 18;
  } else if (me.frame >= 8) {
    me.x -= 4.5;
  }
  if (me.x < -140 || me.frame >= me.total) {
    me.active = false;
  }
}

let millipeExplodeUseAbraco = true;

function triggerExplodeFinisher() {
  hideFinishWindow();
  // Garante que nenhuma abertura/intro pendente impeça o EXPLODE ou o preview ?card= de rodar!
  if (state.intro) {
    state.intro.active = false;
    state.intro.controlsLocked = false;
  }
  // Limpa quaisquer projéteis voando ou 2º projétil atrasado do Millipe pra nunca congelarem em cima do EXPLODE!
  state.delayedProj = null;
  for (let i = 0; i < PROJECTILE_POOL_SIZE; i++) {
    projectiles[i].active = false;
  }
  const maryDockEl = document.getElementById('mary-call-dock');
  if (maryDockEl) maryDockEl.hidden = true;
  // Se a Mary estiver em campo na hora do EXPLODE, ela sai correndo animada (16 frames) devolvendo pros Millipe!
  if (hero && hero.maryActive) {
    hero.maryActive = false;
    triggerMaryExitAnim();
  }
  const prof = hero.profile || CHARACTERS.GOSTOSO_DA_PAULISTA;
  // Mesma gravidade e mesmo chão fixo (STAGE.floorY) para herói e Biro no início de todo EXPLODE!
  hero.y = STAGE.floorY;
  hero.vy = 0;
  hero.vx = 0;
  hero.crouching = false;
  hero.isSuperJumping = false;
  hero.currentMove = null;
  hero.state = 'IDLE';
  hero.stateFrame = 0;
  hero.singPortalPhase = 'emerging';
  hero.singPortalProgress = 0.05;
  hero.singInvadePortalFrames = 26;
  dummy.y = STAGE.floorY;
  dummy.vy = 0;
  dummy.vx = 0;
  dummy.crouching = false;
  dummy.x = Math.max(STAGE.leftWall + 100, Math.min(STAGE.rightWall - 100, dummy.x));
  // Separação cênica garantida para TODOS os EXPLODEs (PIX, jaula, escombros, bandeira, burca e cinzas
  // nunca ficam em cima ou colados no Herói — sempre coerentes lado a lado na arena!)
  const minSep = prof.id === 'PYX_KARAMELO' ? 260 : prof.id === 'NAMASTREZE' ? 215 : 235;
  if (Math.abs(dummy.x - hero.x) < minSep) {
    const preferLeft = hero.x <= dummy.x;
    const leftPos = dummy.x - minSep;
    const rightPos = dummy.x + minSep;
    const minHeroX = STAGE.leftWall + 34;
    const maxHeroX = STAGE.rightWall - 34;
    if (preferLeft && leftPos >= minHeroX) hero.x = leftPos;
    else if (!preferLeft && rightPos <= maxHeroX) hero.x = rightPos;
    else if (leftPos >= minHeroX) hero.x = leftPos;
    else hero.x = Math.min(maxHeroX, rightPos);
  }
  hero.facing = hero.x <= dummy.x ? 1 : -1;
  dummy.facing = -hero.facing;

  let explodePid = prof.id;
  if (prof.id === 'MILLIPE') {
    // Alterna automaticamente entre o novo "ABRAÇO BONITÃO!!" e "CLIMÃO EM CASCAIS!!" (começa pelo novo!)
    explodePid = millipeExplodeUseAbraco ? 'MILLIPE_ABRACO' : 'MILLIPE';
    millipeExplodeUseAbraco = !millipeExplodeUseAbraco;
    if (explodePid === 'MILLIPE_ABRACO') {
      // Posiciona o oponente no centro do palco para levar o chicote da camisa azul entre os dois!
      dummy.x = STAGE.width * 0.5;
    }
  }

  state.explode.active = true;
  state.explode.pid = explodePid;
  state.explode.aftermathPid = '';
  state.explode.timer = 0;
  state.explode.maxTimer = hasExplode(explodePid) ? explodeDuration(explodePid) : 168;
  state.explode.flash = 0;
  state.explode.camFocus = 'mid';
  state.explode.camZoom = 1;
  state.explode.hitstop = 0;
  state.explode.quote = explodePid === 'MILLIPE_ABRACO' ? 'ABRAÇO BONITÃO!!' : (prof.explodeQuote || 'EXPLODE!!');
  initExplodeIntro(state.explode);
  if (typeof sound.warmExplodeCutinSfx === 'function') sound.warmExplodeCutinSfx(explodePid);
  state.shakeFrames = 10;
  state.shakeStrength = 6;
  sound.playExplodeTheme(prof.id, hero.x);
  syncSuperButtonLabel();
}

function triggerVersusVictory(winner, bannerText = 'K.O.!!') {
  if (state.victory.active) return;
  state.delayedProj = null;
  for (let i = 0; i < PROJECTILE_POOL_SIZE; i++) {
    projectiles[i].active = false;
  }
  const winFighter = winner === 'p2' ? dummy : hero;
  const loseFighter = winner === 'p2' ? hero : dummy;
  state.versus.winner = winner;
  if (winner === 'p1') state.versus.p1WinsTotal++;
  else if (winner === 'p2') state.versus.p2WinsTotal++;

  state.victory.active = true;
  state.victory.timer = 0;
  state.victory.phase = 'pose';
  state.victory.phaseFrame = 0;
  state.victory.actionsShown = false;
  state.victory.banner = bannerText;
  state.victory.timeTarget = Math.max(0, state.timer.seconds) * 100;
  state.victory.timeShown = 0;
  state.victory.vitalTarget = Math.max(0, Math.round((winFighter.hp / Math.max(1, winFighter.maxHp)) * 100)) * 100;
  state.victory.vitalShown = 0;
  state.victory.totalShown = 0;
  state.victory.perfect = Boolean(winFighter.hp >= winFighter.maxHp * 0.99);
  state.victory.pendingKo = false;
  hideVictoryActions();

  if (typeof sound.playKoImpact === 'function') {
    sound.playKoImpact(loseFighter.x);
  }
  if (typeof sound.playWweVictory === 'function') {
    sound.playWweVictory({
      timeOver: String(bannerText || '').toUpperCase().includes('TEMPO'),
      perfect: state.victory.perfect,
      isBoss: false
    });
  }
  if (typeof sound.playStageOutro === 'function' && sound.playStageOutro(state.stageId)) {
    // Outro do cenário tocando!
  } else if (typeof sound.playVictoryCrowd === 'function') {
    sound.playVictoryCrowd();
  }

  state.roundBreak.active = false;
  state.roundBreak.timer = 0;
  state.combo.hits = 0;
  state.combo.displayHits = 0;
  state.combo.displayTimer = 0;
  state.combo.callout = '';
  state.comboP2.hits = 0;
  state.comboP2.displayHits = 0;
  state.comboP2.displayTimer = 0;
  state.comboP2.callout = '';
  clearRoundCombatOverlays();

  loseFighter.hp = 0;
  loseFighter.koLocked = true;
  loseFighter.state = 'KNOCKDOWN';
  loseFighter.guardActive = false;
  loseFighter.guardCrouching = false;

  if (winFighter.state !== 'VICTORY') {
    winFighter.startVictory();
  }
  winFighter.facing = winner === 'p2' ? -1 : 1;
  winFighter.vx = 0;
  winFighter.vy = 0;
  winFighter.y = STAGE.floorY;

  state.hyperBgTimer = 0;
  state.superBannerTimer = 0;
  state.hyperFinishTimer = 0;
  state.launcherHintTimer = 0;
  state.spCallout.active = false;
  state.spCallout.timer = 0;
  if (input && input.buffer) input.buffer.length = 0;
  if (input && input.p2 && input.p2.buffer) input.p2.buffer.length = 0;
  state.shakeFrames = Math.max(state.shakeFrames, 12);
  state.shakeStrength = Math.max(state.shakeStrength, 8);
  sound.stopSpecialAudio(0.10, false);
  sound.playHyperFinish(winFighter.x);
}

function triggerVictory(bannerText = 'K.O.!!') {
  if (state.victory.active) return;
  state.delayedProj = null;
  for (let i = 0; i < PROJECTILE_POOL_SIZE; i++) {
    projectiles[i].active = false;
  }
  const maryDockEl = document.getElementById('mary-call-dock');
  if (maryDockEl) maryDockEl.hidden = true;
  if (hero && hero.maryActive) {
    hero.maryActive = false;
    triggerMaryExitAnim();
  }
  state.sessionWins++;
  const winCharSlug = (hero.profile?.id || 'gostoso').toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const winStageSlug = (state.stageId || DEFAULT_STAGE_ID).toLowerCase().replace(/[^a-z0-9]+/g, '-');
  trackPlayOnce('finish', `play/finish/${winCharSlug}/${winStageSlug}`, `Finish: ${hero.profile?.shortName || winCharSlug} @ ${winStageSlug}`);
  state.victory.active = true;
  state.victory.timer = 0;
  state.victory.phase = 'pose';
  state.victory.phaseFrame = 0;
  state.victory.actionsShown = false;
  state.victory.banner = bannerText;
  state.victory.timeTarget = Math.max(0, state.timer.seconds) * 100;
  const isTimeOverWin = String(bannerText || '').toUpperCase().includes('TEMPO') || String(bannerText || '').toUpperCase().includes('TIME');
  const usedAntiDefeat = Boolean(state.assist && state.assist.roundSaves > 0);
  const isPerfectWin = Boolean(hero && hero.hp >= hero.maxHp * 0.99 && !usedAntiDefeat);
  const isBossWin = state.stageId === 'QUANTICO_NE';
  // 0. Impacto K.O. / Fechamento de round (sempre toca, mesmo se o Narrador estiver OFF!)
  if (typeof sound.playKoImpact === 'function') {
    sound.playKoImpact(dummy ? dummy.x : STAGE.width * 0.5);
  }
  // 1. Locutor WWE anuncia o fim de round!
  if (typeof sound.playWweVictory === 'function') {
    sound.playWweVictory({ timeOver: isTimeOverWin, perfect: isPerfectWin, isBoss: isBossWin });
  }
  // 2. Final de finalização da música do cenário (outro-stage-*.mp3) — ending-theme.mp3 reservada 100% pros Créditos Finais!
  if (typeof sound.playStageOutro === 'function' && sound.playStageOutro(state.stageId)) {
    // Outro do cenário tocando limpo sem loop!
  } else if (typeof sound.playVictoryCrowd === 'function') {
    sound.playVictoryCrowd();
  }
  state.victory.timeShown = 0;
  state.victory.vitalTarget = Math.max(0, Math.round((hero.hp / Math.max(1, hero.maxHp)) * 100)) * 100;
  state.victory.vitalShown = 0;
  state.victory.totalShown = 0;
  state.victory.perfect = Boolean(hero.hp >= hero.maxHp && !usedAntiDefeat);
  state.victory.pendingKo = false;
  hideVictoryActions();

  if (state.arcade && state.arcade.active) {
    state.arcade.totalScore += Math.max(0, state.victory.timeTarget + state.victory.vitalTarget);
    if (state.combo.best > state.arcade.maxCombo) state.arcade.maxCombo = state.combo.best;
  }

  // Limpa poluição visual de combo, floats e overlays de ajuda assim que o round termina
  state.roundBreak.active = false;
  state.roundBreak.timer = 0;
  state.combo.hits = 0;
  state.combo.displayHits = 0;
  state.combo.displayTimer = 0;
  state.combo.callout = '';
  clearRoundCombatOverlays();
  if (dummy.infectedVisual) {
    // Mantém o personagem roxo até o fim (não revela cores originais da Nikele!), só evapora chama + burst de vírus!
    if (state.ai) {
      state.ai.flameEvapDone = true;
      state.ai.flameEvapTimer = 26;
      state.ai.flameBurstTimer = 0;
    }
    triggerVirusCureBurst(state.ai, dummy);
    if (typeof sound.playVirusGlitch === 'function') sound.playVirusGlitch(dummy.x, 0.72);
  }

  const exAftermath = getExplodeAftermath(state.explode.aftermathPid);
  dummy.hp = 0;
  if (exAftermath && exAftermath.keepBiroStanding) {
    // Biro permanece em pé e encurralado atrás das grades trancadas da jaula do Luly!
    dummy.koLocked = false;
    dummy.state = 'HITSTUN';
    dummy.stunFrames = 999;
    dummy.vx = 0;
    dummy.vy = 0;
    dummy.y = STAGE.floorY;
  } else {
    dummy.koLocked = true;
    dummy.state = 'KNOCKDOWN';
  }
  dummy.guardActive = false;
  dummy.guardCrouching = false;

  if (hero.state !== 'VICTORY') {
    hero.startVictory();
  } else {
    hero.facing = 1;
    hero.vx = 0;
    hero.vy = 0;
    hero.y = STAGE.floorY;
  }

  state.opticBeam.active = false;
  state.opticBeam.phase = 'off';
  state.crowdRush.active = false;
  state.crowdRush.phase = 'off';
  state.crowdRush.busRise = 0;
  state.crowdRush.closeupTimer = 0;
  state.lulySuper.active = false;
  state.lulySuper.kind = 0;

  const ea = state.easterArcade;
  if (ea) {
    ea.active = false;
    ea.frame = 0;
    ea.lastImpactIdx = -1;
    ea.standoffTicks = 0;
    ea.triggeredThisMatch = false;
    ea.scheduledFrame = Math.random() < 0.065
      ? 720 + Math.floor(Math.random() * 1680)
      : -1;
  }
  state.lulySuper.closeupTimer = 0;
  state.lulySuper.shutterFlash = 0;
  state.rosterSuper.active = false;
  state.rosterSuper.pid = '';
  state.rosterSuper.closeupTimer = 0;
  state.burkaTrap.active = false;
  state.burkaTrap.timer = 0;
  state.burn.timer = 0;
  state.delayedProj = null;
  state.breaker.active = false;
  state.breaker.timer = 0;
  state.breaker.lockFxTimer = 0;
  state.breaker.p1.stage = 0;
  state.breaker.p1.comboHits = 0;
  state.breaker.p1.comboDamage = 0;
  state.breaker.p1.lockoutFrames = 0;
  state.breaker.p1.cooldownFrames = 0;
  state.breaker.p1.hitConsumed = false;
  state.breaker.p1.lastFamily = '';
  state.breaker.p2.stage = 0;
  state.breaker.p2.comboHits = 0;
  state.breaker.p2.comboDamage = 0;
  state.breaker.p2.lockoutFrames = 0;
  state.breaker.p2.cooldownFrames = 0;
  state.breaker.p2.hitConsumed = false;
  state.breaker.p2.lastFamily = '';
  hideFinishWindow();
  stopExplodeIntro(state.explode);
  state.explode.active = false;
  state.hyperBgTimer = 0;
  state.superBannerTimer = 0;
  state.hyperFinishTimer = 0;
  state.launcherHintTimer = 0;
  state.spCallout.active = false;
  state.spCallout.timer = 0;

  for (let i = 0; i < PROJECTILE_POOL_SIZE; i++) {
    projectiles[i].active = false;
  }
  if (input && input.buffer) {
    input.buffer.length = 0;
  }

  state.shakeFrames = Math.max(state.shakeFrames, 12);
  state.shakeStrength = Math.max(state.shakeStrength, 8);
  sound.stopSpecialAudio(0.10, false);
  if (bannerText !== 'EXPLODE!!') {
    sound.playHyperFinish(hero.x);
  }
}

function startRoundIntro() {
  state.intro.phase = 'title';
  state.intro.frame = 0;
  state.intro.controlsLocked = true;
  if (hero.profile && hero.profile.id === 'MALLIPE') {
    hero.x = 64;
    hero.y = STAGE.floorY - 12;
    hero.state = 'JUMP';
    hero.stateFrame = 4;
    hero.facing = 1;
  }
}

function spawnEasterArcade(force = false) {
  const ea = state.easterArcade;
  if (!ea || ea.active) return;
  if (state.explode.active || state.hyperBgTimer > 0 || state.victory.active || state.finishWindow.active) return;
  if (!force) {
    if (state.roundBreak && state.roundBreak.active) return;
    if (state.intro && state.intro.phase !== 'done') return;
    if (dummy.profile && dummy.profile.id === 'BONUS_WALL') return;
    if (state.crowdRush.active || state.lulySuper.active || state.rosterSuper.active) return;
    ea.triggeredThisMatch = true;
  }
  const dir = Math.random() < 0.5 ? 1 : -1;
  ea.dir = dir;
  ea.x = dir > 0 ? -130 : STAGE.width + 130;
  ea.vx = dir * 3.1;
  ea.frame = 0;
  ea.lastImpactIdx = -1;
  ea.standoffTicks = 0;
  ea.scheduledFrame = -1;
  ea.active = true;
}

function updateEasterArcade() {
  const ea = state.easterArcade;
  if (!ea) return;
  if (ea.active) {
    // Pausa enquanto Especial ★ ou EXPLODE toma a tela (reaparece/segue limpo depois)
    if (state.hyperBgTimer > 0 || state.explode.active) return;
    const isUprightPause = ea.frame >= 12;
    ea.frame += isUprightPause ? 0.145 : 0.215;
    ea.x += isUprightPause ? ea.vx * 0.42 : ea.vx;
    if (ea.frame >= 16) {
      ea.frame -= 16;
      ea.lastImpactIdx = -1;
    }
    const fi = Math.floor(ea.frame);
    if ((fi === 2 || fi === 5 || fi === 8 || fi === 11) && fi !== ea.lastImpactIdx) {
      ea.lastImpactIdx = fi;
      if (ea.x > 0 && ea.x < STAGE.width && typeof sound.playArcadeBounce === 'function') {
        sound.playArcadeBounce(ea.x);
      }
    }
    if ((ea.dir > 0 && ea.x > STAGE.width + 160) || (ea.dir < 0 && ea.x < -160)) {
      ea.active = false;
    }
    return;
  }

  // Gatilhos naturais raros durante a luta ativa (nunca em intro, K.O. ou especiais)
  if (
    state.intro.phase !== 'done' ||
    state.hyperBgTimer > 0 ||
    state.explode.active ||
    state.victory.active ||
    state.finishWindow.active ||
    (state.roundBreak && state.roundBreak.active)
  ) {
    ea.standoffTicks = 0;
    return;
  }

  if (ea.scheduledFrame > 0 && state.simFrame >= ea.scheduledFrame) {
    ea.scheduledFrame = -1;
    spawnEasterArcade(false);
    return;
  }

  // Bônus "faroeste": se ambos ficarem parados longe um do outro por 3s (180 frames), chance rara de 18%
  if (!ea.triggeredThisMatch && hero.state === 'IDLE' && dummy.state === 'IDLE' && Math.abs(hero.x - dummy.x) > 210) {
    ea.standoffTicks++;
    if (ea.standoffTicks >= 180) {
      ea.standoffTicks = 0;
      if (Math.random() < 0.18) {
        spawnEasterArcade(false);
      }
    }
  } else {
    ea.standoffTicks = 0;
  }
}

// =========================================================
// EASTER EGG "TÁ FERRADO!" (ESTILO "TOASTY!" DE DAN FORDEN — MORTAL KOMBAT)
// =========================================================
const taFerradoPopEl = document.getElementById('ta-ferrado-pop');
let taFerradoTimer = 0;
let taFerradoLastMs = 0;
let taFerradoRoundCount = 0;
let taFerradoTotalCount = 0;

function triggerTaFerrado(force = false) {
  if (!taFerradoPopEl) return false;
  const now = performance.now();
  if (!force) {
    if (taFerradoRoundCount >= 1) return false;
    if (taFerradoLastMs > 0 && now - taFerradoLastMs < 45000) return false;
  }
  taFerradoLastMs = now;
  taFerradoRoundCount += 1;
  taFerradoTotalCount += 1;
  if (taFerradoTimer) {
    window.clearTimeout(taFerradoTimer);
    taFerradoTimer = 0;
  }
  taFerradoPopEl.hidden = false;
  taFerradoPopEl.classList.remove('is-showing');
  void taFerradoPopEl.offsetWidth;
  taFerradoPopEl.classList.add('is-showing');
  if (sound && typeof sound.playTaFerrado === 'function') {
    sound.playTaFerrado();
  }
  taFerradoTimer = window.setTimeout(() => {
    taFerradoTimer = 0;
    taFerradoPopEl.classList.remove('is-showing');
    taFerradoPopEl.hidden = true;
  }, 1300);
  return true;
}
window.__bprTriggerTaFerrado = () => triggerTaFerrado(true);

function resetRound(playIntro = true) {
  taFerradoRoundCount = 0;
  state.delayedProj = null;
  sound.stopAllCinemaAudio(0.08);
  syncSecretSingularidadeBtn();
  const prevP1Meter = hero.superMeter;
  const prevP2Meter = dummy.superMeter;
  hero.resetForRound(280, 1);
  dummy.resetForRound(560, -1);
  resetAssistForRound(state.assist);
  const inVersus = Boolean(state.versus && state.versus.active);
  if (input && typeof input.setVersusMode === 'function') {
    input.setVersusMode(inVersus);
  }
  if (inVersus) {
    const p1Prof = CHARACTERS[state.versus.p1Id] || CHARACTERS.GOSTOSO_DA_PAULISTA;
    const p2Prof = CHARACTERS[state.versus.p2Id] || CHARACTERS.LULY;
    const isMirror = p1Prof.id === p2Prof.id;
    const MIRROR_ALT_OUTFIT = {
      LULY: 'reveal',
      JANERAL: 'farda',
      FATIMA: 'reveal',
      MALLIPE: 'reveal',
      MILLIPE: 'reveal'
    };
    const p2AltOutfit = isMirror ? (MIRROR_ALT_OUTFIT[p2Prof.id] || '') : '';
    state.versus.mirrorMatch = isMirror;
    hero.profile = p1Prof;
    hero.name = p1Prof.name;
    hero.outfit = 'base';
    hero.maxHp = 1000;
    hero.hp = 1000;
    hero.displayHp = 1000;
    hero.superLocked = false;
    hero.isMirrorP2 = false;
    hero.allowPassiveMeterRegen = false;
    // Tradição arcade (SF / KOF / KI): Round 1 começa em 0% e a barra construída carrega pro Round 2/Final!
    hero.superMeter = state.versus.roundNumber > 1 ? prevP1Meter : 0;

    dummy.profile = p2Prof;
    dummy.name = p2Prof.name;
    dummy.outfit = p2AltOutfit || 'base';
    dummy.infectedVisual = false;
    dummy.maxHp = 1000;
    dummy.hp = 1000;
    dummy.displayHp = 1000;
    dummy.bossScaleMult = 1;
    dummy.nikeleIntroFrame = -1;
    dummy.autoRegen = false;
    dummy.superLocked = false;
    // Se o lutador tem Roupa 2 oficial (Luly Terno, Janeral Farda, Fatima Livre, Mallipe 80s, Millipe Ato 2),
    // usa os 64 sprites originais da Roupa 2! Nos outros 4, usa o Palette Swap Cirúrgico HSL (pele 100% intacta)!
    dummy.isMirrorP2 = Boolean(isMirror && !p2AltOutfit);
    dummy.allowPassiveMeterRegen = false;
    dummy.superMeter = state.versus.roundNumber > 1 ? prevP2Meter : 0;
    if (p2AltOutfit && renderer && renderer.spriteSheets) {
      renderer.spriteSheets.warmCharacter(p2Prof.id);
    }
    state.ai.active = false;
    state.timer.framesLeft = ROUND_TIME_FRAMES;
    state.timer.seconds = ROUND_TIME_SECONDS;
  } else if (state.arcade && state.arcade.active && state.arcade.floors[state.arcade.floorIndex]) {
    hero.superLocked = false;
    hero.isMirrorP2 = false;
    dummy.superLocked = false;
    dummy.isMirrorP2 = false;
    const fl = state.arcade.floors[state.arcade.floorIndex];
    const oppProfile = CHARACTERS[fl.opponentId] || CHARACTERS.BIRO;
    dummy.profile = oppProfile;
    dummy.name = fl.kind === 'rival' ? `${oppProfile.shortName} • INFECTADO` : oppProfile.name;
    dummy.infectedVisual = Boolean(fl.kind === 'rival' || fl.kind === 'subboss');
    dummy.maxHp = fl.maxHp || 2200;
    dummy.hp = dummy.maxHp;
    dummy.displayHp = dummy.maxHp;
    dummy.bossScaleMult = fl.kind === 'boss' ? 1.24 : 1;
    dummy.nikeleIntroFrame = fl.kind === 'subboss' ? 0 : -1;
    dummy.autoRegen = false;
    hero.allowPassiveMeterRegen = false;
    hero.superMeter = fl.kind === 'bonus' ? 100 : 40;
    resetAiForFloor(state.ai, fl, dummy);
    state.timer.framesLeft = (fl.roundSeconds || ROUND_TIME_SECONDS) * FPS;
    state.timer.seconds = fl.roundSeconds || ROUND_TIME_SECONDS;
  } else {
    hero.superLocked = false;
    hero.isMirrorP2 = false;
    dummy.superLocked = false;
    dummy.isMirrorP2 = false;
    dummy.profile = CHARACTERS.BIRO;
    dummy.name = CHARACTERS.BIRO.name;
    dummy.infectedVisual = false;
    dummy.maxHp = 2400;
    dummy.hp = dummy.maxHp;
    dummy.displayHp = dummy.maxHp;
    dummy.bossScaleMult = 1;
    dummy.nikeleIntroFrame = -1;
    dummy.autoRegen = Boolean(state.infiniteLife);
    hero.allowPassiveMeterRegen = true;
    hero.superMeter = 100;
    if (dummy.dummyMode === 'CPU') {
      resetAiForFloor(state.ai, FREE_PLAY_AI_FLOOR, dummy);
    } else {
      state.ai.active = false;
    }
  }

  for (let i = 0; i < PROJECTILE_POOL_SIZE; i++) {
    projectiles[i].active = false;
  }
  for (let i = 0; i < PARTICLE_POOL_SIZE; i++) {
    particles[i].active = false;
  }
  for (let i = 0; i < state.combatTags.length; i++) {
    state.combatTags[i].active = false;
  }

  state.hitstop = 0;
  state.superFreeze = 0;
  state.hyperBgTimer = 0;
  state.superBannerTimer = 0;
  state.hyperFinishTimer = 0;
  state.launcherHintTimer = 0;
  state.spCallout.active = false;
  state.spCallout.timer = 0;
  state.simFrame = 0;
  state.shakeFrames = 0;
  state.shakeStrength = 0;
  state.tableShake = 0;
  state.tableShakeStrength = 0;
  state.opticBeam.active = false;
  state.opticBeam.phase = 'off';
  state.opticBeam.progress = 0;

  state.crowdRush.active = false;
  state.crowdRush.phase = 'off';
  state.crowdRush.progress = 0;
  state.crowdRush.busRise = 0;
  state.crowdRush.closeupTimer = 0;

  state.bombBlast.active = false;
  state.bombBlast.timer = 0;

  state.lulySuper.active = false;
  state.lulySuper.kind = 0;

  // Easter Egg Fliperama Feno: raro (~6,5% por round) — reseta ciclo e agenda se sorteado
  const ea = state.easterArcade;
  if (ea) {
    ea.active = false;
    ea.frame = 0;
    ea.lastImpactIdx = -1;
    ea.standoffTicks = 0;
    ea.scheduledFrame = (!ea.triggeredThisMatch && Math.random() < 0.065)
      ? 720 + Math.floor(Math.random() * 1680)
      : -1;
  }
  state.lulySuper.frame = 0;
  state.lulySuper.closeupTimer = 0;
  state.lulySuper.shutterFlash = 0;
  state.lulySuper.pililimTimer = 0;
  state.lulySuper.outfitSwapped = false;
  state.lulySuper.hitsDealt = 0;
  state.lulySuper.hitCooldown = 0;

  state.rosterSuper.active = false;
  state.rosterSuper.pid = '';
  state.rosterSuper.frame = 0;
  state.rosterSuper.closeupTimer = 0;
  state.rosterSuper.shutterFlash = 0;
  state.rosterSuper.outfitSwapped = false;
  state.rosterSuper.hitsDealt = 0;
  state.rosterSuper.hitCooldown = 0;
  state.rosterSuper.heroJumpY = 0;
  state.rosterSuper.vanMounted = false;
  hero.maryActive = false;
  hero.maryUsedThisRound = false;
  hero.maryRingPlayed = false;
  state._nikeleTransformSounded = false;

  state.burkaTrap.active = false;
  state.burkaTrap.timer = 0;
  state.burn.timer = 0;
  state.delayedProj = null;
  state.breaker.active = false;
  state.breaker.timer = 0;
  state.breaker.lockFxTimer = 0;
  state.breaker.p1.stage = 0;
  state.breaker.p1.comboHits = 0;
  state.breaker.p1.comboDamage = 0;
  state.breaker.p1.lockoutFrames = 0;
  state.breaker.p1.cooldownFrames = 0;
  state.breaker.p1.hitConsumed = false;
  state.breaker.p1.lastFamily = '';
  state.breaker.p2.stage = 0;
  state.breaker.p2.comboHits = 0;
  state.breaker.p2.comboDamage = 0;
  state.breaker.p2.lockoutFrames = 0;
  state.breaker.p2.cooldownFrames = 0;
  state.breaker.p2.hitConsumed = false;
  state.breaker.p2.lastFamily = '';
  hideFinishWindow();
  if (hero && hero.profile && hero.profile.id) {
    const warmId = hero.profile.id === 'MILLIPE' && millipeExplodeUseAbraco ? 'MILLIPE_ABRACO' : hero.profile.id;
    warmHeroCardAssets(warmId);
    if (typeof sound.warmExplodeCutinSfx === 'function') sound.warmExplodeCutinSfx(warmId);
  }
  stopExplodeIntro(state.explode);
  state.explode.active = false;
  state.explode.aftermathPid = '';
  state.explode.timer = 0;

  state.roundBreak.active = false;
  state.roundBreak.timer = 0;
  state.combo.hits = 0;
  state.combo.damage = 0;
  state.combo.displayHits = 0;
  state.combo.displayDamage = 0;
  state.combo.callout = '';
  state.combo.displayTimer = 0;
  state.combo.popScale = 0;
  state.comboP2.hits = 0;
  state.comboP2.damage = 0;
  state.comboP2.displayHits = 0;
  state.comboP2.displayDamage = 0;
  state.comboP2.callout = '';
  state.comboP2.displayTimer = 0;
  state.comboP2.popScale = 0;

  const activeFloorSec = (state.arcade && state.arcade.active && state.arcade.floors[state.arcade.floorIndex] && state.arcade.floors[state.arcade.floorIndex].roundSeconds)
    ? state.arcade.floors[state.arcade.floorIndex].roundSeconds
    : ROUND_TIME_SECONDS;
  state.timer.seconds = activeFloorSec;
  state.timer.framesLeft = activeFloorSec * FPS;
  state.timer.timeOver = false;
  state.timer.timeOverTimer = 0;
  state.timer.winnerText = '';
  state.timer.urgentPulse = 0;

  state.victory.active = false;
  state.victory.timer = 0;
  state.victory.phase = 'pose';
  state.victory.phaseFrame = 0;
  state.victory.actionsShown = false;
  state.victory.banner = 'VITÓRIA!!';
  state.victory.timeTarget = 0;
  state.victory.timeShown = 0;
  state.victory.vitalTarget = 0;
  state.victory.vitalShown = 0;
  state.victory.totalShown = 0;
  state.victory.perfect = false;
  state.victory.maxCombo = 0;
  state.victory.totalDamage = 0;
  state.victory.pendingKo = false;
  hideVictoryActions();

  if (playIntro) {
    // Determina a chamada de Luta (fim do "Round"!):
    // - Modo Conquista (Melhor de 3): Round 1 -> Primeira Luta | Round 2 -> Segunda Luta | Round 3 -> Luta Final!
    // - Torre Rápida (1 round): Fases comuns -> Primeira Luta | Sub-Chefe -> Segunda Luta | Boss -> Luta Final!
    let lutaKind = 1;
    if (state.versus && state.versus.active) {
      const rn = state.versus.roundNumber || 1;
      lutaKind = (rn >= 3 || (state.versus.p1Rounds >= 1 && state.versus.p2Rounds >= 1)) ? 'final' : (rn === 2 ? 2 : 1);
    } else if (state.arcade && state.arcade.active && state.arcade.floors && state.arcade.floors[state.arcade.floorIndex]) {
      const fl = state.arcade.floors[state.arcade.floorIndex];
      if (state.arcade.mode === 'conquest' && fl.kind !== 'bonus') {
        const rn = state.arcade.roundNumber || 1;
        lutaKind = rn >= 3 ? 'final' : rn === 2 ? 2 : 1;
      } else {
        const isLastFloor = state.arcade.floorIndex >= state.arcade.floors.length - 1;
        if (fl.kind === 'boss' || isLastFloor || state.stageId === 'QUANTICO_NE') {
          lutaKind = 'final';
        } else if (fl.kind === 'subboss') {
          lutaKind = 2;
        } else {
          lutaKind = 1;
        }
      }
    } else if (!titleOpen && !rosterOpen && !splashOpen) {
      if (state.stageId === 'QUANTICO_NE') {
        lutaKind = 'final';
      } else {
        state.matchCount = (state.matchCount || 0) + 1;
        const cycle = ((state.matchCount - 1) % 3) + 1;
        lutaKind = cycle === 3 ? 'final' : cycle;
      }
    }
    state.intro.lutaKind = lutaKind;
    startRoundIntro();
    if (!titleOpen && !rosterOpen && !splashOpen && typeof sound.playWweStageIntro === 'function') {
      sound.playWweStageIntro(state.stageId, lutaKind);
    }
  } else {
    state.intro.phase = 'done';
    state.intro.frame = 0;
    state.intro.controlsLocked = false;
  }
  syncBgmContext(false);

  if (input && input.buffer) {
    input.buffer.length = 0;
  }
  input.updateSuperReadyUI(hero.superMeter >= 100);
  syncSuperButtonLabel();
}

// =========================================================
// FUNÇÕES DE POOL DE PARTÍCULAS E PROJÉTEIS (ZERO ALOCAÇÃO)
// =========================================================
function spawnParticle(kind, x, y, vx, vy, size, rot, color, life) {
  const pt = particles[particleCursor];
  particleCursor = (particleCursor + 1) % PARTICLE_POOL_SIZE;
  pt.active = true;
  pt.kind = kind;
  pt.x = x;
  pt.y = y;
  pt.vx = vx;
  pt.vy = vy;
  pt.size = size;
  pt.rot = rot;
  pt.color = color;
  pt.life = life;
  pt.maxLife = life;
}

const HITSPARK_THEMES = {
  GOSTOSO_DA_PAULISTA: { ring: '#e52432', core: '#d91c2b', star: '#ffffff', alt: '#ff3844' },
  LULY:                { ring: '#e52432', core: '#f7c33c', star: '#ffffff', alt: '#ff4d5a' },
  JANERAL:             { ring: '#169646', core: '#f4d026', star: '#fff9cc', alt: '#27c460' },
  NAMASTREZE:          { ring: '#1d66f2', core: '#75d6ff', star: '#eef8ff', alt: '#3ea4ff' },
  PYX_KARAMELO:        { ring: '#4cc94c', core: '#f5b83d', star: '#fff8d6', alt: '#6fe067' },
  MALLIPE:             { ring: '#ff48b0', core: '#38e4ff', star: '#ffffff', alt: '#ff7be2' },
  FATIMA:              { ring: '#4784e0', core: '#f7c33c', star: '#fff8d6', alt: '#7bb2ff' },
  MILLIPE:             { ring: '#d62839', core: '#ffd166', star: '#fff8d6', alt: '#ff4d6d' },
  SINGULARIDADE:       { ring: '#9d4edd', core: '#22e6ff', star: '#f6f7f2', alt: '#fed501' }
};

function spawnImpact(x, y, blocked, heavy) {
  if (blocked) {
    spawnParticle('vfxParry', x, y, 0, 0, heavy ? 156 : 124, 0, '#ffd166', 22);
    sound.playParry(x);
    if (typeof sound.playWweParry === 'function') sound.playWweParry();
    if (hero) hero.superMeter = Math.min(100, (hero.superMeter || 0) + 4);
    spawnParticle('ring', x, y, 0, 0, heavy ? 38 : 24, 0, PALETTE.blockSpark, 12);
    for (let i = 0; i < (heavy ? 8 : 5); i++) {
      const angle = (Math.PI * 2 * i) / (heavy ? 8 : 5) + (Math.random() - 0.5) * 0.3;
      const speed = (heavy ? 5.2 : 3.6) + Math.random() * 3.5;
      spawnParticle('petal', x, y, Math.cos(angle) * speed, Math.sin(angle) * speed, heavy ? 10 : 7.5, angle, i % 2 === 0 ? PALETTE.blockSpark : '#ffffff', 12);
    }
    return;
  }

  const pid = hero.profile ? hero.profile.id : 'GOSTOSO_DA_PAULISTA';
  const theme = HITSPARK_THEMES[pid] || HITSPARK_THEMES.GOSTOSO_DA_PAULISTA;

  // Impactos Arcade 4x4 + Cósmico APENAS no cenário do Computador Quântico!
  spawnParticle(heavy ? 'vfxArcadeSlash' : 'vfxArcadeSpark', x, y, hero.facing * 0.1, 0, heavy ? 148 : 108, 0, theme.ring, 14);
  if (heavy && state.stageId === 'QUANTICO_NE') {
    spawnParticle('vfxCosmic', x, y, 0, 0, 210, 0, '#9d4edd', 26);
  }

  if (pid === 'MILLIPE' && !hero.maryActive) {
    const mvId = hero.currentMove ? hero.currentMove.id : '';
    const isBrushMove = mvId === 'LP' || mvId === 'CROUCH_LP' || mvId === 'HP' || mvId === 'LAUNCHER' || mvId === 'AIR_LP' || mvId === 'AIR_MP';
    const isGuitarMove = mvId === 'MP' || mvId === 'CROUCH_HP' || mvId === 'HP' || mvId === 'LAUNCHER' || mvId === 'AIR_HP';
    if (isBrushMove) {
      spawnParticle('millipePaintSplatter', x, y, 0, 0, heavy ? 168 : 124, (Math.random() - 0.5) * 0.5, '#d62839', 18);
    }
    if (isGuitarMove && heavy) {
      spawnParticle('millipeNotesBurst', x, y - 10, 0, 0, 152, 0, '#ffd166', 20);
    }
  }

  spawnParticle('ring', x, y, 0, 0, heavy ? 44 : 26, 0, theme.ring, 13);
  spawnParticle('dot', x, y, 0, 0, heavy ? 34 : 20, 0, theme.core, 10);
  spawnParticle('star5', x, y, 0, 0, heavy ? 22 : 13, 0, theme.star, heavy ? 14 : 11);

  const count = heavy ? 10 : 6;
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
    const speed = (heavy ? 6.0 : 4.0) + Math.random() * 4.4;
    const kind = i % 3 === 0 ? 'star5' : 'petal';
    const c = kind === 'star5' ? theme.star : i % 2 === 0 ? theme.ring : theme.alt;
    spawnParticle(kind, x, y, Math.cos(angle) * speed, Math.sin(angle) * speed, heavy ? 11 : 8, angle, c, 14);
  }
}

function spawnProjectileFromPool(fighter, move) {
  const spec = move.projectile;
  let slot = null;
  for (let i = 0; i < PROJECTILE_POOL_SIZE; i++) {
    if (!projectiles[i].active) {
      slot = projectiles[i];
      break;
    }
  }
  if (!slot) slot = projectiles[0];

  slot.active = true;
  slot.kind = spec.kind || 'star';
  if (slot.kind === 'millipeDuo') {
    const guitarFirst = Math.random() < 0.5;
    slot.kind = guitarFirst ? 'millipeGuitar' : 'millipeBrush';
    state.delayedProj = {
      timer: 11,
      fighter,
      move,
      facing: fighter.facing,
      x: fighter.x + fighter.facing * spec.offsetX,
      y: fighter.y + spec.offsetY - 6,
      kind: guitarFirst ? 'millipeBrush' : 'millipeGuitar'
    };
  } else if (slot.kind === 'maryTea') {
    slot.kind = Math.random() < 0.5 ? 'maryTeacup' : 'maryChampagne';
  }
  slot.setsFire = Boolean(spec.setsFire);
  if (slot.kind === 'janeralBubble') {
    // Aleatório entre: 0=Coração, 1=Like, 2=Balãozinho de fala, 3=Compartilhar, 4=Salvar!
    slot.socialKind = Math.floor(Math.random() * 5);
    slot.socialSeed = Math.floor(Math.random() * 999);
    const words = ['VAGABUNDO!', 'FAKE NEWS!', 'BANDIDO!'];
    slot.label = slot.socialKind === 2 ? words[Math.floor(Math.random() * words.length)] : '';
  } else if (slot.kind === 'discoBall') {
    // Mallipe SP: sorteia Livros (0 = Loiro) e Rosas vermelhas (1 = Moreno)!
    slot.mallipeKind = Math.random() < 0.5 ? 0 : 1;
    slot.socialKind = 0;
    slot.socialSeed = 0;
    slot.label = '';
  } else {
    slot.socialKind = 0;
    slot.socialSeed = 0;
    slot.label = '';
  }
  slot.owner = fighter.id;
  slot.facing = fighter.facing;
  slot.x = fighter.x + fighter.facing * spec.offsetX;
  slot.y = fighter.y + spec.offsetY;
  slot.vx = fighter.facing * spec.speed;
  slot.vy = spec.vy || 0;
  slot.radius = spec.radius;
  slot.damage = spec.damage;
  slot.chip = spec.chip;
  slot.hitstun = spec.hitstun;
  slot.blockstun = spec.blockstun;
  slot.hitstop = spec.hitstop;
  slot.pushback = spec.pushback;
  slot.launchY = spec.launchY || 0;
  slot.colorOuter = spec.colorOuter;
  slot.colorInner = spec.colorInner;
  slot.hitsLeft = spec.hits || 1;
  slot.hitCooldown = 0;
  slot.isSuper = Boolean(spec.isSuper);
}

function triggerTableShake(strength = 0.85, frames = 16) {
  state.tableShake = Math.max(state.tableShake, frames);
  state.tableShakeStrength = Math.max(state.tableShakeStrength, strength);
}

const COMBO_TITLES = [
  '',
  'TOMA',
  'MELHORE',
  'TRIPLO',
  'QUATRÃO',
  'COMBO',
  'SIX',
  'SEVEN',
  'INFERNO',
  'BRUTAL',
  'AMASSOU',
  'JANTOU',
  'LACROU',
  'CARAI?',
  'MATOU',
  'DESTRUIU',
  'AGORA MORREU',
  'TÁ VIVO AINDA?',
  'FOI DE ARRASTA',
  'SÓ O CORPO',
  'CPF CANCELADO',
  'VIROU SAUDADE',
  'MORRE DIABO',
  'FOI',
  'COM',
  'DEUS',
  'JAMAIS',
  'TOLERAREI'
];

function getComboTitle(hits) {
  if (hits > 50) return 'SENTE O RAJADÃO';
  if (hits >= 28) return 'ULTRA COMBO';
  if (hits >= 1 && hits < COMBO_TITLES.length) return COMBO_TITLES[hits];
  return '';
}

function clearRoundCombatOverlays() {
  for (let i = 0; i < state.combatTags.length; i++) {
    state.combatTags[i].active = false;
  }
  state.assist.active = false;
  state.assist.timer = 0;
  state.assist.shieldFrames = 0;
  state.assist.flashFrames = 0;
  state.breaker.active = false;
  state.breaker.timer = 0;
  state.breaker.lockFxTimer = 0;
  state.breaker.p1.stage = 0;
  state.breaker.p1.comboHits = 0;
  state.breaker.p1.comboDamage = 0;
  state.breaker.p1.lockoutFrames = 0;
  state.breaker.p2.stage = 0;
  state.breaker.p2.comboHits = 0;
  state.breaker.p2.comboDamage = 0;
  state.breaker.p2.lockoutFrames = 0;
  state.breaker.p2.hitConsumed = false;
  state.breaker.p2.lastFamily = '';
  if (state.ai) {
    state.ai.bossBannerTimer = 0;
    if (state.ai.wig) state.ai.wig.bannerTimer = 0;
  }
}

function getMoveFamily(move) {
  if (!move) return 'punch';
  const id = String(move.id || move.tag || '').toUpperCase();
  const pose = String(move.pose || '').toLowerCase();
  if (
    id.includes('K') ||
    id.includes('SWEEP') ||
    id.includes('TATSU') ||
    pose.includes('kick') ||
    pose === 'sweep'
  ) {
    return 'kick';
  }
  return 'punch';
}

function getActionFamily(action) {
  if (action === 'LP' || action === 'HP') return 'punch';
  if (action === 'LK' || action === 'HK') return 'kick';
  return '';
}

function triggerSaiQuebrando(defender, attacker, who, comboDamageTaken) {
  const b = state.breaker;
  const isVersus = Boolean(state.versus && state.versus.active);
  b.active = true;
  b.timer = b.maxTimer;
  b.who = who;
  b.x = defender.x;
  b.y = defender.y - 96;

  // Recuperação de vida: 50% para ambos os jogadores humanos no Versus (e P1 no 1P); 30% pro bot no 1P!
  const healRatio = (who === 'p1' || isVersus) ? 0.50 : 0.30;
  const heal = Math.max(0, Math.round(comboDamageTaken * healRatio));
  b.healAmount = heal;
  if (heal > 0 && !defender.koLocked) {
    defender.hp = Math.min(defender.maxHp, defender.hp + heal);
  }
  if (who === 'p1') {
    defender.superMeter = Math.min(100, defender.superMeter + 15);
    b.p1.stage = 0;
    b.p1.comboHits = 0;
    b.p1.comboDamage = 0;
    b.p1.lockoutFrames = 0;
    b.p1.cooldownFrames = 180;
    if (isVersus) {
      state.comboP2.hits = 0;
      state.comboP2.damage = 0;
      state.comboP2.displayTimer = Math.min(state.comboP2.displayTimer, 40);
    }
  } else {
    if (isVersus) {
      defender.superMeter = Math.min(100, defender.superMeter + 15);
    }
    b.p2.stage = 0;
    b.p2.comboHits = 0;
    b.p2.comboDamage = 0;
    b.p2.lockoutFrames = 0;
    b.p2.cooldownFrames = isVersus ? 180 : 420; // 3s simétrico no Versus; ~7s pro bot no 1P
    state.combo.hits = 0;
    state.combo.damage = 0;
    state.combo.displayTimer = Math.min(state.combo.displayTimer, 40);
  }

  // Liberta o defensor imediatamente (no chão ou no ar)!
  defender.state = defender.grounded ? 'IDLE' : 'JUMP';
  defender.stunFrames = 0;
  defender.airSuspendFrames = 0;
  defender.currentMove = null;
  defender.moveFrame = 0;
  defender.vx = 0;
  defender.vy = defender.grounded ? 0 : -4.5;
  defender.hitFlash = 0;
  defender.triggerSquash(1.22, 0.84);

  // Joga o atacante longe em Knockdown limpo + zera fila de combo!
  const pushDir = attacker.x >= defender.x ? 1 : -1;
  attacker.state = 'KNOCKDOWN';
  attacker.currentMove = null;
  attacker.moveFrame = 0;
  attacker.moveHasHit = false;
  attacker.moveHitConnected = false;
  attacker.stunFrames = 34;
  attacker.vx = pushDir * 10.5;
  attacker.vy = -7.2;
  attacker.hitFlash = 10;
  if (who === 'p1' && !isVersus && state.ai) {
    state.ai.comboIndex = 0;
    state.ai.comboLen = 0;
    state.ai.attackCooldown = 48;
  }

  // Impacto cinema AAA dobrado no QUEBRA TUDO!! (Hit-stop + tremor 2x + vibração forte + onda de choque + cacos + som KI!)
  state.hitstop = Math.max(state.hitstop, 18);
  state.shakeFrames = Math.max(state.shakeFrames, 32);
  state.shakeStrength = Math.max(state.shakeStrength, 20);
  state.tableShake = Math.max(state.tableShake, 30);
  state.tableShakeStrength = Math.max(state.tableShakeStrength, 2.3);
  input.triggerImpactRumble([75, 30, 115, 35, 145], 1.0, 0.92, 380);
  sound.playSaiQuebrando(defender.x);

  spawnParticle('ring', defender.x, defender.y - 88, 0, 0, 88, 0, '#FED501', 18);
  for (let i = 0; i < 12; i++) {
    const ang = (i / 12) * Math.PI * 2;
    const spd = 5.5 + (i % 3) * 2.4;
    const col = i % 3 === 0 ? '#FD0002' : i % 3 === 1 ? '#FED501' : '#FFFFFF';
    spawnParticle('star5', defender.x, defender.y - 88, Math.cos(ang) * spd, Math.sin(ang) * spd - 1.5, 13, 0, col, 24);
  }
}

function stepComboBreakerFor(defender, attacker, bp, playerInput, who) {
  if (bp.lockoutFrames > 0) bp.lockoutFrames--;
  if (bp.cooldownFrames > 0) bp.cooldownFrames--;

  if (defender.state !== 'HITSTUN' && state.simFrame - bp.lastHitFrame > 38) {
    bp.comboHits = 0;
    bp.comboDamage = 0;
    bp.stage = 0;
    bp.lastFamily = '';
    return;
  }

  // Nunca quebra durante Especial cinematográfico (igual Killer Instinct!)
  const inSuperCinema = Boolean(
    state.crowdRush.active ||
    state.lulySuper.active ||
    state.rosterSuper.active ||
    state.opticBeam.active
  );
  if (inSuperCinema) return;

  const inComboWindow = defender.state === 'HITSTUN';
  if (!inComboWindow || bp.comboHits <= 0 || bp.cooldownFrames > 0 || bp.lockoutFrames > 0) return;
  if (!playerInput || !playerInput.buffer || playerInput.buffer.length === 0) return;

  let matchedIdx = -1;
  let pressedFam = '';
  for (let i = playerInput.buffer.length - 1; i >= 0; i--) {
    const ev = playerInput.buffer[i];
    if (state.simFrame - ev.frame <= 10) {
      const fam = getActionFamily(ev.action);
      if (fam) {
        matchedIdx = i;
        pressedFam = fam;
        break;
      }
    }
  }
  if (matchedIdx < 0) return;
  playerInput.buffer.splice(matchedIdx, 1);

  if (bp.hitConsumed) {
    bp.lockoutFrames = 28;
    bp.stage = 0;
    state.breaker.lockFxTimer = 18;
    state.breaker.lockFxOk = false;
    state.breaker.lockFxX = defender.x;
    state.breaker.lockFxY = defender.y - 102;
    sound.playBreakerLock(false, defender.x);
    return;
  }

  if (pressedFam === bp.lastFamily) {
    bp.hitConsumed = true;
    bp.stage++;
    // 1 acerto limpo a partir do 2º hit do combo inimigo (ou 2 acertos em sequência) já dispara QUEBRA TUDO!!
    if (bp.stage >= 2 || bp.comboHits >= 2) {
      triggerSaiQuebrando(defender, attacker, who, bp.comboDamage);
    } else {
      state.breaker.lockFxTimer = 22;
      state.breaker.lockFxOk = true;
      state.breaker.lockFxX = defender.x;
      state.breaker.lockFxY = defender.y - 102;
      sound.playBreakerLock(true, defender.x);
      spawnParticle('ring', defender.x, defender.y - 94, 0, 0, 42, 0, '#FED501', 12);
    }
  } else {
    bp.lockoutFrames = 28;
    bp.stage = 0;
    state.breaker.lockFxTimer = 18;
    state.breaker.lockFxOk = false;
    state.breaker.lockFxX = defender.x;
    state.breaker.lockFxY = defender.y - 102;
    sound.playBreakerLock(false, defender.x);
  }
}

function stepPlayerComboBreakerInput() {
  if (state.breaker.lockFxTimer > 0) state.breaker.lockFxTimer--;
  stepComboBreakerFor(hero, dummy, state.breaker.p1, input, 'p1');
  if (state.versus && state.versus.active) {
    stepComboBreakerFor(dummy, hero, state.breaker.p2, input.p2, 'p2');
  }
}

function spawnCombatTag(text, x, y, fg, bg) {
  if (
    (state.victory && (state.victory.active || state.victory.pendingKo)) ||
    (state.timer && state.timer.timeOver) ||
    (state.explode && state.explode.active)
  ) {
    return;
  }

  // Deduplicação ativa: evita empilhar o mesmo texto (ex: ESCUDO ZEN!) no mesmo pixel
  for (let i = 0; i < state.combatTags.length; i++) {
    const t = state.combatTags[i];
    if (t.active && t.baseText === text && Math.abs(t.x - x) < 160) {
      t.timer = t.maxTimer;
      t.x = (t.x + x) * 0.5;
      t.count = Math.min(9, (t.count || 1) + 1);
      t.text = t.count > 1 ? `${text} ×${t.count}` : text;
      state.combatTagLastFrame[text] = state.simFrame;
      return;
    }
  }

  // Cooldown curto para texto repetido
  const lastF = state.combatTagLastFrame[text];
  if (typeof lastF === 'number' && state.simFrame - lastF < 22) {
    return;
  }

  // Escalonamento vertical (Lanes 0..3) para nunca amontoar floats
  let usedMask = 0;
  for (let i = 0; i < state.combatTags.length; i++) {
    const o = state.combatTags[i];
    if (o.active && Math.abs(o.x - x) < 155) {
      usedMask |= 1 << (o.lane || 0);
    }
  }
  let lane = 0;
  while (lane < 3 && (usedMask & (1 << lane))) lane++;

  let slot = state.combatTags[0];
  for (let i = 0; i < state.combatTags.length; i++) {
    const t = state.combatTags[i];
    if (!t.active) { slot = t; break; }
    if (t.timer < slot.timer) slot = t;
  }
  slot.active = true;
  slot.baseText = text;
  slot.text = text;
  slot.count = 1;
  slot.lane = lane;
  slot.x = x;
  slot.y = y - lane * 28;
  slot.fg = fg;
  slot.bg = bg;
  slot.timer = 46;
  slot.maxTimer = 46;
  state.combatTagLastFrame[text] = state.simFrame;
}

function showSpCallout(text) {
  state.spCallout.active = true;
  state.spCallout.text = String(text || 'RAJADA');
  state.spCallout.timer = 84;
  state.spCallout.maxTimer = 84;
}

function registerHitOnDummy(hitSpec, impactX, impactY, moveTag) {
  const dummyWasAttacking = dummy.state === 'ATTACK';
  const comboHitsNow = state.combo.hits;
  let effectiveSpec = hitSpec;
  if (comboHitsNow >= 3 && hitSpec && typeof hitSpec.damage === 'number' && hitSpec.damage > 0) {
    const scale = hitSpec.isSuper
      ? Math.max(0.55, 1 - (comboHitsNow - 2) * 0.03)
      : Math.max(0.38, 1 - (comboHitsNow - 2) * 0.065);
    effectiveSpec = Object.assign({}, hitSpec, {
      damage: Math.max(4, Math.round(hitSpec.damage * scale))
    });
  }
  const result = dummy.receiveHit(effectiveSpec, hero.facing);
  const heavy = (hitSpec.damage || 0) >= 80 || Boolean(hitSpec.isSuper) || Boolean(hitSpec.isLauncher);
  const medium = (hitSpec.damage || 0) >= 48;

  if (hitSpec.hitstop !== 0) {
    state.hitstop = Math.max(state.hitstop, hitSpec.hitstop || 4);
  }
  state.shakeFrames = Math.max(state.shakeFrames, heavy ? 10 : 5);
  state.shakeStrength = Math.max(state.shakeStrength, result.blocked ? 3.5 : heavy ? 10 : 4.8);

  if (heavy || hitSpec.isHyperFinish) {
    triggerTableShake(hitSpec.isHyperFinish ? 1.45 : 1.0, hitSpec.isHyperFinish ? 28 : 16);
  } else if (medium) {
    triggerTableShake(0.55, 10);
  }

  spawnImpact(impactX, impactY, result.blocked, heavy);

  if (result.blocked) {
    if (!hitSpec.quietAudio) {
      const bTier = (heavy || Boolean(hitSpec.isProjectile)) ? 'heavy' : medium ? 'medium' : 'light';
      sound.playBlock(bTier, impactX);
    }
    hero.superMeter = Math.min(100, hero.superMeter + (hitSpec.isSuper ? 0 : (hitSpec.meterGain ?? 6) * 0.45));
  } else {
    const nextCombo = state.combo.hits + 1;
    if (state.arcade && state.arcade.active && nextCombo > state.arcade.maxCombo) {
      state.arcade.maxCombo = nextCombo;
    }
    if (state.ai && state.ai.active) {
      if (dummy.infectedVisual) {
        notifyVirusPop(state.ai, dummy, heavy);
      }
      if (state.ai.wig && state.ai.wig.enabled) {
        notifyNikeleHit(state.ai, dummy, heavy, {
          onWigDrop: (opp) => {
            sound.playParry(opp.x);
            spawnCombatTag('A PERUCA CAIU!!', opp.x, opp.y - 165, '#fef08a', '#db2777');
          }
        });
      }
    }
    const mid = String(hitSpec.id || '');
    const hitBtn = hitSpec.isSuper ? 'SUPER'
      : (mid.startsWith('SP') || hitSpec.isProjectile) ? 'SP'
      : mid.includes('HK') ? 'HK'
      : mid.includes('HP') ? 'HP'
      : (mid.includes('LK') || mid.includes('MK') || hitSpec.pose === 'sweep') ? 'LK'
      : 'LP';
    input.flashButtonGlow(hitBtn, hitSpec.isSuper ? 260 : 185);
    const limb = (mid.includes('K') || hitSpec.pose === 'sweep' || mid === 'SP_TATSUMAKI') ? 'kick' : 'punch';
    const airborne = Boolean(!hero.grounded || mid.startsWith('AIR_'));
    const isSlam = Boolean(hitSpec.slamY && airborne);

    const isWallHit = Boolean(dummy.profile && dummy.profile.id === 'BONUS_WALL');
    const oppVoiceId = dummy.profile ? dummy.profile.id : 'BIRO';
    // Counter real capturado ANTES de dummy.receiveHit() mudar o estado para HITSTUN!
    const isTrueCounter = Boolean(heavy && dummyWasAttacking);
    if (hitSpec.isLauncher) {
      spawnCombatTag('ARREMESSO!', impactX, impactY - 48, '#151824', '#f5c138');
      sound.playLauncher(impactX, limb);
      if (isWallHit && typeof sound.playWallHit === 'function') sound.playWallHit(impactX, 'heavy');
      if (state.stageId === 'QUANTICO_NE') sound.playTeslaZap(impactX);
      if (!isWallHit) sound.playVoice('voice_hurt_heavy', impactX, oppVoiceId);
      hero.canSuperJumpCancel = true;
      hero.canSuperJumpCancelTimer = 34;
      state.launcherHintTimer = 78;
    } else if (hitSpec.isHyperFinish) {
      sound.playHyperFinish(impactX);
      if (isWallHit && typeof sound.playWallHit === 'function') sound.playWallHit(impactX, 'heavy');
      if (state.stageId === 'QUANTICO_NE') sound.playTeslaZap(impactX);
      if (!isWallHit) sound.playVoice('voice_hurt_heavy', impactX, oppVoiceId);
    } else if (hitSpec.superCrowdPid) {
      if (!hitSpec.quietAudio) {
        sound.playSuperCrowdHit(hitSpec.superCrowdPid, impactX, nextCombo);
        if (isWallHit && typeof sound.playWallHit === 'function') sound.playWallHit(impactX, 'medium');
      }
    } else if (hitSpec.isBeamTick) {
      if (!hitSpec.quietAudio) {
        sound.playBeamTick(impactX, nextCombo);
      }
    } else if (hitSpec.isProjectile && !hitSpec.isSuper) {
      sound.playSpImpact(hitSpec.projKind || 'star', impactX, nextCombo);
      if (isWallHit && typeof sound.playWallHit === 'function') sound.playWallHit(impactX, 'medium');
      if (!isWallHit) sound.playVoice('voice_hurt_heavy', impactX, oppVoiceId);
    } else if (hitSpec.id === 'CROUCH_HK' || hitSpec.pose === 'sweep') {
      sound.playHit('sweep', impactX, nextCombo, { limb: 'kick', airborne });
      if (isWallHit && typeof sound.playWallHit === 'function') sound.playWallHit(impactX, 'heavy');
      if (!isWallHit) sound.playVoice('voice_hurt_heavy', impactX, oppVoiceId);
    } else {
      const dmg = hitSpec.damage || 0;
      const tier = heavy ? 'heavy' : dmg >= 48 ? 'medium' : 'light';
      if (isTrueCounter) {
        spawnCombatTag('TÁTICO!', impactX, impactY - 48, '#f5c138', '#d62234');
      }
      const activeFid = hero.maryActive ? 'MARY' : (hero.profile ? hero.profile.id : '');
      const isMillipeBrush = activeFid === 'MILLIPE' && (mid === 'LP' || mid === 'CROUCH_LP' || mid === 'HP' || mid === 'LAUNCHER' || mid === 'AIR_LP' || mid === 'AIR_MP');
      const isMillipeGuitar = activeFid === 'MILLIPE' && (mid === 'MP' || mid === 'CROUCH_HP' || mid === 'HP' || mid === 'LAUNCHER' || mid === 'AIR_HP');
      const isWallTarget = Boolean(dummy.profile && dummy.profile.id === 'BONUS_WALL');
      sound.playHit(isTrueCounter ? 'counter' : tier, impactX, nextCombo, {
        limb,
        airborne,
        isSlam,
        fighterId: activeFid,
        isGuitarMove: isMillipeGuitar,
        isBrushMove: isMillipeBrush
      });
      if (isWallTarget && typeof sound.playWallHit === 'function') {
        sound.playWallHit(impactX, isTrueCounter ? 'counter' : tier);
      }
      if (heavy && state.stageId === 'QUANTICO_NE') sound.playTeslaZap(impactX);
      if (!isWallTarget) {
        sound.playVoice(tier === 'heavy' ? 'voice_hurt_heavy' : 'voice_hurt_light', impactX, oppVoiceId);
      }
    }

    // No ar, mantemos o Herói flutuando APENAS se o Dummy também estiver no ar (Air Rave real!)
    // Em jump-in contra oponente no chão, o herói pousa naturalmente para emendar o combo de chão!
    if (hitSpec.heroFloat && !hero.grounded && !dummy.grounded && hero.airFloatCount < 7) {
      const decay = 1 - Math.max(0, hero.airFloatCount - 2) * 0.08;
      hero.vy = Math.min(hero.vy, hitSpec.heroFloat * decay);
      hero.airFloatCount++;
    }

    hero.superMeter = Math.min(100, hero.superMeter + (hitSpec.isSuper ? 0 : (hitSpec.meterGain ?? 8)));
    state.combo.hits += 1;
    state.combo.damage += result.damage;
    state.combo.displayHits = state.combo.hits;
    state.combo.displayDamage = state.combo.damage;
    state.combo.callout = getComboTitle(state.combo.hits, moveTag);
    if (typeof sound.playWweComboCall === 'function') {
      sound.playWweComboCall(state.combo.hits);
    }
    state.combo.displayTimer = 140;
    state.combo.popScale = 1;

    state.victory.maxCombo = Math.max(state.victory.maxCombo, state.combo.hits);
    state.victory.totalDamage += result.damage;

    // Easter Egg "TÁ FERRADO!" (homenagem ao clássico "Toasty!" de Dan Forden no Mortal Kombat)
    if (
      !state.victory.active &&
      !state.finishWindow.active &&
      !(dummy.profile && dummy.profile.id === 'BONUS_WALL')
    ) {
      const midHit = hitSpec.id || '';
      const isUppercut =
        Boolean(hitSpec.isLauncher) ||
        midHit === 'LAUNCHER' ||
        midHit === 'CROUCH_HP' ||
        midHit === 'SP_SHORYUKEN' ||
        (typeof hitSpec.launchY === 'number' && hitSpec.launchY <= -9.5);
      const isMilestoneCombo = state.combo.hits === 7 || state.combo.hits === 10 || state.combo.hits === 14;
      const isCounterHeavy = Boolean(isTrueCounter && heavy);
      const isBrutalStrike = Boolean(hitSpec.isHyperFinish || (hitSpec.isSuper && result.damage >= 150));
      if (isMilestoneCombo && Math.random() < 0.18) {
        triggerTaFerrado();
      } else if (isCounterHeavy && Math.random() < 0.15) {
        triggerTaFerrado();
      } else if (isUppercut && Math.random() < 0.12) {
        triggerTaFerrado();
      } else if (isBrutalStrike && Math.random() < 0.16) {
        triggerTaFerrado();
      }
    }

    // Mecânica Core Global: Bots também podem dar SAI QUEBRANDO!! em combos longos (5+ hits, nunca em Especial/EXPLODE/Muro)!
    const bp2 = state.breaker.p2;
    const isBonusWall = Boolean(dummy.profile && dummy.profile.id === 'BONUS_WALL');
    const inCinemaSuper = Boolean(
      hitSpec.isSuper ||
      hitSpec.isHyperFinish ||
      (state.crowdRush && state.crowdRush.active) ||
      (state.lulySuper && state.lulySuper.active) ||
      (state.rosterSuper && state.rosterSuper.active) ||
      (state.explode && state.explode.active)
    );
    if (!isBonusWall && !inCinemaSuper && dummy.hp > 180 && !dummy.koLocked) {
      bp2.comboDamage = state.combo.hits <= 1 ? result.damage : (bp2.comboDamage + result.damage);
      if (state.combo.hits >= 5 && bp2.cooldownFrames <= 0) {
        const aiTier = (state.arcade && state.arcade.active && state.ai) ? state.ai.tier : 2;
        const diff = getDifficultyProfile(state.ai && state.ai.difficulty);
        const chance = Math.min(0.10, (0.02 + aiTier * 0.01) * diff.breakerMult);
        if (Math.random() < chance) {
          triggerSaiQuebrando(dummy, hero, 'p2', bp2.comboDamage);
          return result;
        }
      }
    }
  }

  // Modo Treino (Vida Infinita): Biro nunca morre e regenera ao fim do combo!
  if (isInfiniteTrainingActive() && dummy.hp <= 0) {
    dummy.hp = 1;
  }
  // Vitória Garantida + Janela EXPLODE: só abre quando todos estiverem no chão (nunca no ar!)
  if (!isInfiniteTrainingActive() && dummy.hp <= 0 && !state.victory.active && !state.finishWindow.active && !state.explode.active) {
    dummy.koLocked = true;
    queueOrOpenFinishWindow();
  }
  return result;
}

function resolveVersusHit(attacker, defender, hitSpec, impactX, impactY, moveTag) {
  const isP1Attacker = attacker === hero;
  const comboObj = isP1Attacker ? state.combo : state.comboP2;
  const defenderWasAttacking = defender.state === 'ATTACK';
  const comboHitsNow = comboObj.hits;

  let effectiveSpec = hitSpec;
  if (hitSpec && typeof hitSpec.damage === 'number' && hitSpec.damage > 0) {
    let dmg = hitSpec.damage;
    if (hitSpec.isSuper) {
      // Balanceamento Versus (1000 HP): especiais reais tiram ~32-36% da vida (nunca 1-hit kill!)
      dmg = Math.max(4, Math.round(dmg * 0.50));
      const superCap = 360;
      if (comboObj.damage >= superCap) {
        dmg = hitSpec.isHyperFinish ? Math.min(18, dmg) : 3;
      } else if (comboObj.damage + dmg > superCap) {
        dmg = Math.max(4, superCap - comboObj.damage);
      }
    } else if (comboHitsNow >= 3) {
      const scale = Math.max(0.42, 1 - (comboHitsNow - 2) * 0.065);
      dmg = Math.max(6, Math.round(dmg * scale));
    }
    effectiveSpec = Object.assign({}, hitSpec, { damage: dmg });
  }

  // Rolamento KOF tem invulnerabilidade limpa pros 2 jogadores no Versus!
  if (defender.state === 'ROLL') {
    return { blocked: false, damage: 0, whiffed: true };
  }

  const result = defender.receiveHit(effectiveSpec, attacker.facing);
  const heavy = (hitSpec.damage || 0) >= 80 || Boolean(hitSpec.isSuper) || Boolean(hitSpec.isLauncher);
  const medium = (hitSpec.damage || 0) >= 48;

  if (hitSpec.hitstop !== 0) {
    state.hitstop = Math.max(state.hitstop, hitSpec.hitstop || 4);
  }
  state.shakeFrames = Math.max(state.shakeFrames, heavy ? 9 : 4);
  state.shakeStrength = Math.max(state.shakeStrength, result.blocked ? 3.2 : heavy ? 8.5 : 4.4);
  if (heavy || hitSpec.isHyperFinish) {
    triggerTableShake(hitSpec.isHyperFinish ? 1.3 : 0.9, hitSpec.isHyperFinish ? 22 : 14);
  }

  spawnImpact(impactX, impactY, result.blocked, heavy);

  if (result.blocked) {
    const bTier = (heavy || Boolean(hitSpec.isProjectile)) ? 'heavy' : medium ? 'medium' : 'light';
    sound.playBlock(bTier, impactX);
    attacker.superMeter = Math.min(100, attacker.superMeter + (hitSpec.isSuper ? 0 : (hitSpec.meterGain ?? 6) * 0.45));
    defender.superMeter = Math.min(100, defender.superMeter + 4);
  } else {
    const nextCombo = comboObj.hits + 1;
    const mid = String(hitSpec.id || '');
    const limb = (mid.includes('K') || hitSpec.pose === 'sweep' || mid === 'SP_TATSUMAKI') ? 'kick' : 'punch';
    const airborne = Boolean(!attacker.grounded || mid.startsWith('AIR_'));
    const isSlam = Boolean(hitSpec.slamY && airborne);
    const defVoiceId = defender.profile ? defender.profile.id : 'BIRO';
    const isTrueCounter = Boolean(heavy && defenderWasAttacking);

    if (hitSpec.isLauncher) {
      spawnCombatTag('ARREMESSO!', impactX, impactY - 48, '#151824', '#f5c138');
      sound.playLauncher(impactX, limb);
      sound.playVoice('voice_hurt_heavy', impactX, defVoiceId);
      attacker.canSuperJumpCancel = true;
      attacker.canSuperJumpCancelTimer = 34;
    } else if (hitSpec.isHyperFinish) {
      sound.playHyperFinish(impactX);
      sound.playVoice('voice_hurt_heavy', impactX, defVoiceId);
    } else if (hitSpec.isProjectile && !hitSpec.isSuper) {
      sound.playSpImpact(hitSpec.projKind || 'star', impactX, nextCombo);
      sound.playVoice('voice_hurt_heavy', impactX, defVoiceId);
    } else if (hitSpec.id === 'CROUCH_HK' || hitSpec.pose === 'sweep') {
      sound.playHit('sweep', impactX, nextCombo, { limb: 'kick', airborne });
      sound.playVoice('voice_hurt_heavy', impactX, defVoiceId);
    } else {
      const dmg = hitSpec.damage || 0;
      const tier = heavy ? 'heavy' : dmg >= 48 ? 'medium' : 'light';
      if (isTrueCounter) {
        spawnCombatTag('TÁTICO!', impactX, impactY - 48, '#f5c138', '#d62234');
      }
      sound.playHit(isTrueCounter ? 'counter' : tier, impactX, nextCombo, {
        limb,
        airborne,
        isSlam,
        fighterId: attacker.profile ? attacker.profile.id : ''
      });
      sound.playVoice(tier === 'heavy' ? 'voice_hurt_heavy' : 'voice_hurt_light', impactX, defVoiceId);
    }

    if (hitSpec.heroFloat && !attacker.grounded && !defender.grounded && attacker.airFloatCount < 7) {
      const decay = 1 - Math.max(0, attacker.airFloatCount - 2) * 0.08;
      attacker.vy = Math.min(attacker.vy, hitSpec.heroFloat * decay);
      attacker.airFloatCount++;
    }

    attacker.superMeter = Math.min(100, attacker.superMeter + (hitSpec.isSuper ? 0 : (hitSpec.meterGain ?? 9)));
    defender.superMeter = Math.min(100, defender.superMeter + (hitSpec.isSuper ? 4 : 6));
    comboObj.hits += 1;
    comboObj.damage += result.damage;
    comboObj.displayHits = comboObj.hits;
    comboObj.displayDamage = comboObj.damage;
    comboObj.callout = getComboTitle(comboObj.hits, moveTag);
    if (typeof sound.playWweComboCall === 'function') {
      sound.playWweComboCall(comboObj.hits);
    }
    comboObj.displayTimer = 140;
    comboObj.popScale = 1;

    // Registra golpe recebido pro sistema QUEBRA TUDO!! (Combo Breaker simétrico pros 2 jogadores!)
    if (!hitSpec.isSuper && !hitSpec.isHyperFinish) {
      const defBp = isP1Attacker ? state.breaker.p2 : state.breaker.p1;
      if (state.simFrame - defBp.lastHitFrame > 42) {
        defBp.comboHits = 0;
        defBp.comboDamage = 0;
        defBp.stage = 0;
      }
      defBp.comboHits++;
      defBp.comboDamage += result.damage;
      defBp.lastFamily = getMoveFamily(hitSpec);
      defBp.lastHitFrame = state.simFrame;
      defBp.hitConsumed = false;
    }
  }

  return result;
}

const fighterCallbacks = {
  onStep: (fighter) => sound.playStep(fighter.x),
  onDash: (fighter, forward) => {
    sound.playDash(forward, fighter.x);
    // Poeirinha na calçada ao dar Dash!
    for (let i = 0; i < 4; i++) {
      spawnParticle(
        'dot',
        fighter.x - fighter.dashDir * (14 + i * 8),
        STAGE.floorY - 4 - Math.random() * 8,
        -fighter.dashDir * (1.8 + Math.random() * 2.2),
        -0.8 - Math.random() * 1.4,
        6 + Math.random() * 3,
        0,
        '#f5e0b8',
        12
      );
    }
  },
  onJump: (fighter) => sound.playJump(fighter.x),
  onLand: (fighter, heavy) => sound.playLand(fighter.x, heavy),
  onTeleport: (fighter) => sound.playTeleport(fighter.x),
  onRoll: (fighter) => sound.playRoll(fighter.x),
  onKnockdown: (fighter) => {
    sound.playKnockdown(fighter.x);
    triggerTableShake(0.95, 16);
  },
  onGetup: (fighter) => sound.playGetup(fighter.x),
  onWhiff: (tier, fighter, move) => {
    const x = fighter ? fighter.x : STAGE.width * 0.5;
    const fid = fighter ? (fighter.maryActive ? 'MARY' : (fighter.profile ? fighter.profile.id : '')) : '';
    const duoTurn = fighter ? (fighter.duoTurn || 0) : 0;
    const mid = move && move.id ? String(move.id) : '';
    const limb = (mid.includes('K') || mid === 'SP_TATSUMAKI') ? 'kick' : 'punch';
    sound.playWhiff(tier, x, limb);
    if (tier === 'heavy') {
      sound.playVoice('voice_attack_heavy', x, fid, duoTurn);
    } else if ((tier === 'light' || tier === 'medium') && Math.random() < 0.52) {
      sound.playVoice('voice_attack_light', x, fid, duoTurn);
    }
  },
  onSuperJump: (fighter) => {
    sound.playSuperJump(fighter.x);
    state.launcherHintTimer = 0;
    for (let i = 0; i < 6; i++) {
      spawnParticle('spark', fighter.x + (i - 2.5) * 14, STAGE.floorY - 6, (i - 2.5) * 1.4, -3.5 - Math.random() * 3, 9, -Math.PI * 0.5, '#28e7ff', 14);
    }
  },
  onSuperStart: (fighter, move) => {
    const isVersusNow = Boolean(state.versus && state.versus.active);
    const superAtk = fighter || hero;
    const superDef = (isVersusNow && superAtk === dummy) ? hero : dummy;
    const ownerTag = (isVersusNow && superAtk === dummy) ? 'p2' : 'p1';
    const atkCombo = ownerTag === 'p2' ? state.comboP2 : state.combo;

    state.superFreeze = move.superFreeze || 26;
    state.hyperBgTimer = move.hyperBgDuration || 174;
    state.superBannerTimer = 110;
    state.superBannerMax = 110;
    state.shakeFrames = 18;
    state.shakeStrength = 9;
    if (isVersusNow) {
      state.versus.superOwner = ownerTag;
      state.versus.superBanner = (move && move.banner) || (superAtk.profile && superAtk.profile.rageBanner) || 'RAJADÃO!!';
    }
    // REGRA DE OURO: se o Especial for acionado no meio de um combo, congela/segura o oponente
    // em Hitstun (sem guarda e sem levantar!) até o especial conectar e somar TODOS os hits!
    const inCombo =
      atkCombo.hits > 0 ||
      superDef.state === 'HITSTUN' ||
      superDef.state === 'KNOCKDOWN' ||
      !superDef.grounded;
    if (inCombo) {
      superDef.state = 'HITSTUN';
      superDef.guardActive = false;
      superDef.guardCrouching = false;
      superDef.pendingGroundBounce = false;
      superDef.stunFrames = Math.max(superDef.stunFrames, 120);
      superDef.vx *= 0.15;
      if (!superDef.grounded) {
        superDef.airSuspendFrames = (move.startup || 24) + 32;
        superDef.vy = 0;
      }
      atkCombo.displayTimer = Math.max(atkCombo.displayTimer, 220);
    }
    triggerTableShake(1.15, 24);
    syncSuperButtonLabel();
    if (move && move.lulySpecial) {
      const ls = state.lulySuper;
      ls.active = true;
      ls.owner = ownerTag;
      ls.kind = move.lulySpecial;
      ls.frame = 0;
      ls.totalFrames = (move.startup || 16) + (move.active || 72) + (move.recovery || 20);
      ls.targetX = Math.max(STAGE.leftWall + 64, Math.min(STAGE.rightWall - 64, superDef.x));
      ls.facing = superAtk ? superAtk.facing : 1;
      ls.urnaY = -220;
      ls.urnaBounce = 0;
      ls.boothY = -260;
      ls.boothShake = 0;
      ls.boothExplode = 0;
      ls.vovoDir = ls.targetX >= STAGE.width * 0.45 ? 1 : -1;
      ls.vovoX = ls.targetX - ls.vovoDir * 255;
      ls.vovoInside = false;
      ls.pililimTimer = 0;
      ls.crowdX = ls.facing === 1 ? -620 : STAGE.width + 620;
      ls.shutterFlash = 0;
      ls.outfitSwapped = false;
      ls.nextOutfit = move.nextOutfit || 'base';
      ls.closeupMax = move.superFreeze || 32;
      ls.closeupTimer = ls.closeupMax;
      ls.banner = move.banner || 'LULY 4!!';
      ls.finishBanner = move.finishBanner || 'CONFIRMA 13!!';
      ls.hitsDealt = 0;
      ls.hitCooldown = 0;
      ls.comboLinked = inCombo;
      sound.playLulySpecial(ls.kind, superAtk ? superAtk.x : STAGE.width * 0.5);
    } else if (move && move.rosterSuper) {
      const rs = state.rosterSuper;
      rs.active = true;
      rs.owner = ownerTag;
      rs.pid = move.rosterSuper;
      rs.frame = 0;
      rs.totalFrames = (move.startup || 14) + (move.active || 100) + (move.recovery || 20);
      rs.targetX = Math.max(STAGE.leftWall + 64, Math.min(STAGE.rightWall - 64, superDef.x));
      rs.heroX = superAtk ? superAtk.x : 260;
      rs.facing = superAtk ? superAtk.facing : 1;
      rs.waveX = rs.facing === 1 ? -540 : STAGE.width + 540;
      rs.shutterFlash = 0;
      rs.outfitSwapped = false;
      rs.closeupMax = move.superFreeze || 32;
      rs.closeupTimer = rs.closeupMax;
      rs.banner = move.banner || 'RAJADÃO!!';
      rs.finishBanner = move.finishBanner || 'EXPLODE!!';
      rs.hitsDealt = 0;
      rs.hitCooldown = 0;
      rs.comboLinked = inCombo;
      sound.playRosterSpecial(rs.pid, superAtk ? superAtk.x : STAGE.width * 0.5);
    } else if (move && move.crowdRush) {
      state.crowdRush.active = true;
      state.crowdRush.owner = ownerTag;
      state.crowdRush.phase = 'ascend';
      state.crowdRush.progress = 0;
      state.crowdRush.busRise = 0.08;
      state.crowdRush.busX = superAtk ? superAtk.x : STAGE.width * 0.35;
      state.crowdRush.roofOffsetY = move.crowdRush.roofOffsetY || -180;
      state.crowdRush.stripWidth = move.crowdRush.stripWidth || 520;
      state.crowdRush.facing = superAtk ? superAtk.facing : 1;
      state.crowdRush.crowdX = state.crowdRush.facing === 1 ? -640 : STAGE.width + 640;
      state.crowdRush.closeupMax = move.superFreeze || 34;
      state.crowdRush.closeupTimer = state.crowdRush.closeupMax;
      state.crowdRush.comboLinked = inCombo;
      sound.playFazOLStart(superAtk ? superAtk.x : STAGE.width * 0.5);
    } else {
      sound.playHyperDrama(superAtk ? superAtk.x : STAGE.width * 0.5);
    }
  },
  onCrowdRushFire: (fighter) => {
    sound.playFazOLCrowd(fighter ? fighter.x : STAGE.width * 0.5);
    triggerTableShake(1.1, 26);
  },
  onBombExplode: (fighter) => {
    sound.playBombExplode(fighter.x);
    showSpCallout((fighter.currentMove && fighter.currentMove.name) || 'GRANADA ESTRELA!');
    state.bombBlast.active = true;
    state.bombBlast.x = fighter.x;
    state.bombBlast.y = fighter.y - 42;
    state.bombBlast.timer = state.bombBlast.maxTimer;
    state.shakeFrames = Math.max(state.shakeFrames, 14);
    state.shakeStrength = Math.max(state.shakeStrength, 10);
    triggerTableShake(1.35, 22);
    for (let i = 0; i < 14; i++) {
      const a = (Math.PI * 2 * i) / 14 + (Math.random() - 0.5) * 0.25;
      const spd = 5.5 + Math.random() * 6.5;
      const isStar = i % 2 === 0;
      spawnParticle(isStar ? 'star5' : 'petal', fighter.x, fighter.y - 48, Math.cos(a) * spd, Math.sin(a) * spd - 2.2, isStar ? 12 : 13, a, isStar ? '#ffffff' : '#e52432', 18);
    }
  },
  onShoryukenRise: (fighter) => {
    sound.playShoryuken(fighter.x, fighter.profile ? fighter.profile.id : 'GOSTOSO_DA_PAULISTA');
    state.shakeFrames = Math.max(state.shakeFrames, 6);
    state.shakeStrength = Math.max(state.shakeStrength, 5);
    for (let i = 0; i < 9; i++) {
      const isStar = i % 2 === 0;
      spawnParticle(isStar ? 'star5' : 'petal', fighter.x + fighter.facing * 24, fighter.y - 36 - i * 12, fighter.facing * (2 + Math.random() * 3), -4 - Math.random() * 5, 11, -Math.PI * 0.45, isStar ? '#ffffff' : '#e52432', 15);
    }
  },
  onTatsumakiSpin: (fighter) => {
    sound.playTatsumakiSpin(fighter.x, fighter.profile ? fighter.profile.id : 'GOSTOSO_DA_PAULISTA');
    for (let i = 0; i < 6; i++) {
      const isStar = i % 2 === 0;
      spawnParticle(isStar ? 'star5' : 'petal', fighter.x + (Math.random() - 0.5) * 64, fighter.y - 68 + (Math.random() - 0.5) * 32, -fighter.facing * (3.5 + Math.random() * 3), (Math.random() - 0.5) * 2, 9, 0, isStar ? '#ffffff' : '#e52432', 12);
    }
  },
  onBeamFire: (fighter) => {
    sound.playOpticBeam(fighter ? fighter.x : STAGE.width * 0.5);
    triggerTableShake(1.1, 24);
  },
  onSpawnProjectile: (fighter, move) => {
    spawnProjectileFromPool(fighter, move);
    if (!move.projectile.isSuper) {
      sound.playHadouken(fighter.x, fighter.maryActive ? 'MARY' : (fighter.profile ? fighter.profile.id : ''));
      showSpCallout(move.banner || move.name || (fighter.profile && fighter.profile.specialTag) || 'RAJADA');
    }
  },
  onGroundBounce: (fighter) => {
    sound.playGroundSlam(fighter.x);
    state.shakeFrames = 11;
    state.shakeStrength = 9;
    triggerTableShake(1.25, 22);
    spawnImpact(fighter.x, STAGE.floorY - 12, false, true);
    spawnParticle('vfxArcadeGround', fighter.x, STAGE.floorY - 24, 0, 0, 176, 0, '#ffd166', 18);
    spawnParticle('vfxMagicDark', fighter.x, STAGE.floorY - 20, 0, 0, 138, 0, '#444444', 18);
  },
  onDummyRecover: () => {
    state.combo.hits = 0;
    state.combo.damage = 0;
    // Mantém o placar final visível por ~1.2s após o Biro levantar para o jogador ver o total de hits!
    state.combo.displayTimer = Math.min(state.combo.displayTimer, 72);
  }
};

function resolvePushboxes() {
  if (hero.state === 'ROLL' || dummy.state === 'ROLL') return; // Rolamento KOF atravessa sem travar pros 2 lados!
  const a = hero.pushbox;
  const b = dummy.pushbox;
  if (!rectsOverlap(a, b)) return;

  const overlapX = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x);
  if (overlapX <= 0) return;

  const isBonusWall = Boolean(dummy.profile && dummy.profile.id === 'BONUS_WALL');
  const pushDir = Math.abs(hero.x - dummy.x) < 1 ? -hero.facing : (hero.x < dummy.x ? -1 : 1);

  if (isBonusWall) {
    // Muro das Fake News é imóvel: 100% do empurrão vai pro herói
    hero.x = Math.max(STAGE.leftWall, Math.min(STAGE.rightWall, hero.x + pushDir * overlapX));
    return;
  }

  // 1ª passada: divide 50/50
  const half = overlapX * 0.5;
  hero.x = Math.max(STAGE.leftWall, Math.min(STAGE.rightWall, hero.x + pushDir * half));
  dummy.x = Math.max(STAGE.leftWall, Math.min(STAGE.rightWall, dummy.x - pushDir * half));

  // 2ª passada (canto da tela): se um bateu na parede, empurra o OUTRO pelo restante!
  const a2 = hero.pushbox;
  const b2 = dummy.pushbox;
  const rem = Math.min(a2.x + a2.w, b2.x + b2.w) - Math.max(a2.x, b2.x);
  if (rem > 0.25) {
    const heroAtWall = hero.x <= STAGE.leftWall + 1 || hero.x >= STAGE.rightWall - 1;
    const dummyAtWall = dummy.x <= STAGE.leftWall + 1 || dummy.x >= STAGE.rightWall - 1;
    if (dummyAtWall && !heroAtWall) {
      hero.x = Math.max(STAGE.leftWall, Math.min(STAGE.rightWall, hero.x + pushDir * rem));
    } else if (heroAtWall && !dummyAtWall) {
      dummy.x = Math.max(STAGE.leftWall, Math.min(STAGE.rightWall, dummy.x - pushDir * rem));
    }
  }
}

// Callbacks pré-alocados (Zero-GC no loop 60 Hz!)
const assistCallbacks = {
  onDashIn(x, y, dir, color) {
    sound.playLand(x);
    spawnParticle('vfxDashDust', x, y, dir * 1.4, 0, 148, 0, color, 18);
  },
  onItemImpact(x, y, color) {
    spawnParticle('ring', x, y, 0, 0, 52, 0, color, 14);
    for (let i = 0; i < 6; i++) {
      const ang = (i / 6) * Math.PI * 2;
      spawnParticle('star5', x, y, Math.cos(ang) * 4.5, Math.sin(ang) * 4.5 - 1.5, 11, 0, color, 20);
    }
    sound.playParry(x);
    state.shakeFrames = Math.max(state.shakeFrames, 6);
    state.shakeStrength = Math.max(state.shakeStrength, 4.5);
  },
  onDashOut(x, y, dir, color) {
    spawnParticle('vfxDashDust', x, y, dir * 1.4, 0, 140, 0, color, 16);
    sound.playDash(false, x);
  }
};

function applyDamageToHero(dmg, moveFamily = 'punch') {
  // Invulnerabilidade limpa durante Rolamento KOF ou Super Cinema!
  if (
    hero.state === 'ROLL' ||
    (state.crowdRush && state.crowdRush.active) ||
    (state.lulySuper && state.lulySuper.active) ||
    (state.rosterSuper && state.rosterSuper.active) ||
    (state.explode && state.explode.active)
  ) {
    return false;
  }
  if (state.assist.shieldFrames > 0) {
    sound.playBlock('light', hero.x);
    return false;
  }
  const inp = input.getState();
  const holdingBack = (hero.facing === 1 && inp.left) || (hero.facing === -1 && inp.right);
  if ((holdingBack || hero.guardActive) && hero.grounded && hero.state !== 'ATTACK') {
    sound.playParry(hero.x);
    hero.superMeter = Math.min(100, hero.superMeter + 8);
    hero.vx = -hero.facing * 2.5;
    return false;
  }
  const diff = getDifficultyProfile(state.ai && state.ai.difficulty);
  const scaledDmg = Math.max(12, Math.round(dmg * diff.dmgMult));
  const guaranteedWin = isBiroGuaranteedWin();
  hero.hp = guaranteedWin ? Math.max(1, hero.hp - scaledDmg) : Math.max(0, hero.hp - scaledDmg);
  hero.hitFlash = 8;

  // Registra o golpe recebido pro sistema SAI QUEBRANDO!! (2 tempos por família Soco/Chute)
  const bp = state.breaker.p1;
  if (state.simFrame - bp.lastHitFrame > 42) {
    bp.comboHits = 0;
    bp.comboDamage = 0;
    bp.stage = 0;
  }
  bp.comboHits++;
  bp.comboDamage += scaledDmg;
  bp.lastFamily = moveFamily || 'punch';
  bp.lastHitFrame = state.simFrame;
  bp.hitConsumed = false;

  // Hitstun curto e justo pra combos da IA terem peso sem travar o jogador
  if (hero.grounded && !hero.koLocked) {
    hero.state = 'HITSTUN';
    hero.stunFrames = hero.stunFrames > 0 ? 11 : 13;
    hero.currentMove = null;
    hero.moveFrame = 0;
    hero.vx = dummy.facing * 4.2;
  }
  sound.playHit('medium', hero.x, bp.comboHits);
  state.shakeFrames = Math.max(state.shakeFrames, 6);
  state.shakeStrength = Math.max(state.shakeStrength, 5);

  if (guaranteedWin) {
    // PIADA META EXCLUSIVA DO BIRO: Vitória Garantida — Aliado do Elenco entra com momentum pra salvar!
    if ((hero.hp <= hero.maxHp * 0.24 && state.assist.cooldownFrames <= 0) || hero.hp <= 1) {
      const spec = triggerAntiDefeatAssist(state.assist, hero, dummy);
      state.hitstop = Math.max(state.hitstop, 9);
      state.shakeFrames = Math.max(state.shakeFrames, 12);
      state.shakeStrength = Math.max(state.shakeStrength, 7.5);
      state.tableShake = Math.max(state.tableShake, 14);
      state.tableShakeStrength = Math.max(state.tableShakeStrength, 0.75);
      sound.playDash(true, state.assist.allyStopX);
      sound.playRevealChime(spec.fighterId, hero.x);
      sound.playVoice('voice_special_fireball', state.assist.allyStopX, spec.fighterId);
      sound.playPixChime(hero.x);
    }
  } else if (hero.hp <= 0) {
    // Nos andares 1–7 da Torre (rivais + Nikele), o jogador PODE PERDER o round!
    triggerRoundBreak('p2', 'VOCÊ CAIU!');
  }
  return true;
}

const arcadeAiCallbacks = {
  ...fighterCallbacks,
  onEnemyProjectileCast(opp, kind) {
    if (kind === 'boss') sound.playTeslaZap(opp.x, 0.72);
    else if (kind === 'subboss' && typeof sound.playNikeleCast === 'function') sound.playNikeleCast(opp.x);
    else sound.playBurnIgnite(opp.x);
  },
  onEnemyProjectileHit(proj) {
    applyDamageToHero(proj.damage || 75);
  },
  onBossTeleport(opp) {
    sound.playTeslaZap(opp.x, 0.80);
  },
  onBossPhaseShift() {
    sound.playSplashThunder(0.75);
    if (typeof sound.playTowerBossBraam === 'function') sound.playTowerBossBraam(0.74);
    state.shakeFrames = 14;
    state.shakeStrength = 8;
  }
};

function stepSimulation() {
  state.tick++;

  if (state.shakeFrames > 0) state.shakeFrames--;
  if (state.tableShake > 0) {
    state.tableShake--;
    if (state.tableShake <= 0) state.tableShakeStrength = 0;
  } else {
    state.tableShakeStrength *= 0.85;
  }
  const closeupRunning =
    (state.crowdRush && state.crowdRush.closeupTimer > 0) ||
    (state.lulySuper && state.lulySuper.closeupTimer > 0) ||
    (state.rosterSuper && state.rosterSuper.closeupTimer > 0);
  if (state.hyperBgTimer > 0) state.hyperBgTimer--;
  if (state.superBannerTimer > 0 && !closeupRunning) state.superBannerTimer--;
  if (state.hyperFinishTimer > 0) state.hyperFinishTimer--;
  if (state.launcherHintTimer > 0) state.launcherHintTimer--;
  if (state.spCallout.active) {
    state.spCallout.timer--;
    if (state.spCallout.timer <= 0) state.spCallout.active = false;
  }
  if (state.combo.displayTimer > 0) state.combo.displayTimer--;
  if (state.comboP2.displayTimer > 0) state.comboP2.displayTimer--;
  if (state.timer.urgentPulse > 0) state.timer.urgentPulse--;
  state.combo.popScale *= 0.82;
  state.comboP2.popScale *= 0.82;

  for (let i = 0; i < PARTICLE_POOL_SIZE; i++) {
    const pt = particles[i];
    if (!pt.active) continue;
    pt.x += pt.vx;
    pt.y += pt.vy;
    pt.vx *= 0.92;
    pt.vy *= 0.92;
    pt.life--;
    if (pt.life <= 0) pt.active = false;
  }

  // Abertura estilo Street Fighter Alpha 3:
  // 1) <3s: letreiro "BORA / pra / RUA" (controles travados, relógio em 90s)
  // Timer curto de portal ao invadir no meio do round com o Singularidade
  if (hero && hero.singInvadePortalFrames > 0) {
    hero.singInvadePortalFrames--;
    hero.singPortalPhase = hero.singInvadePortalFrames > 0 ? 'emerging' : '';
    hero.singPortalProgress = hero.singInvadePortalFrames > 0 ? (1 - hero.singInvadePortalFrames / 26) : 0;
  }

  // 2) 2s: call to action "LUTAR!" -> libera a tela pro jogo começar!
  if (state.intro.phase !== 'done') {
    state.intro.frame++;
    if (state.intro.phase === 'title') {
      if (state.intro.frame === 2) {
        sound.playIntroSlash();
      }
      // TODOS os personagens entram pulando na arena (Mallipe completa com beijo + corações;
      // SINGULARIDADE entra no 1º round se materializando de uma formação de Buraco Negro!)
      const f = state.intro.frame;
      const isMallipe = Boolean(hero.profile && hero.profile.id === 'MALLIPE');
      const isSing = Boolean(hero.profile && hero.profile.id === 'SINGULARIDADE');
      if (isSing) {
        hero.x = 280;
        hero.vx = 0;
        hero.vy = 0;
        hero.facing = 1;
        if (f <= 30) {
          // Fase 1: Formação do Buraco Negro no ar puxando luz, prótons e asfalto quente!
          if (f === 4) {
            sound.playTeslaZap(hero.x, 0.65);
          }
          hero.y = STAGE.floorY;
          hero.state = 'IDLE';
          hero.stateFrame = 0;
          hero.singPortalPhase = 'forming';
          hero.singPortalProgress = f / 30;
        } else if (f <= 50) {
          // Fase 2: Ruptura cósmica -> Singularidade emerge de dentro do Buraco Negro e aterrissa!
          if (f === 31) {
            sound.playRevealChime('SINGULARIDADE', hero.x);
            state.shakeFrames = Math.max(state.shakeFrames, 11);
            state.shakeStrength = Math.max(state.shakeStrength, 7);
            spawnParticle('vfxCosmic', hero.x, STAGE.floorY - 104, 0, 0, 220, 0, '#9d4edd', 24);
          }
          const ep = (f - 30) / 20; // 0 -> 1
          if (f === 41) {
            sound.playLand(hero.x);
            spawnParticle('vfxDashDust', hero.x, STAGE.floorY - 14, 0, 0, 128, 0, '#22e6ff', 16);
          }
          hero.y = f < 41 ? STAGE.floorY - Math.pow(1 - (f - 30) / 11, 2) * 28 : STAGE.floorY;
          hero.state = f < 44 ? 'CROUCH' : 'IDLE';
          hero.stateFrame = f - 30;
          hero.singPortalPhase = 'emerging';
          hero.singPortalProgress = ep;
        } else {
          hero.y = STAGE.floorY;
          hero.state = 'IDLE';
          hero.stateFrame = f - 50;
          hero.singPortalPhase = '';
          hero.singPortalProgress = 0;
        }
      } else if (f <= 34) {
        const p = f / 34;
        hero.x = 64 + (280 - 64) * p;
        hero.y = STAGE.floorY - Math.sin(p * Math.PI) * 148;
        hero.vx = 0;
        hero.vy = 0;
        hero.state = 'JUMP';
        hero.stateFrame = f + 4;
        hero.facing = 1;
      } else if (f <= 43) {
        if (f === 35) {
          sound.playLand(hero.x);
          spawnParticle('vfxDashDust', hero.x, STAGE.floorY - 14, 0, 0, 128, 0, '#FED501', 16);
        }
        hero.x = 280;
        hero.y = STAGE.floorY;
        hero.vx = 0;
        hero.vy = 0;
        hero.state = 'CROUCH';
        hero.stateFrame = f - 34;
        hero.facing = 1;
      } else if (isMallipe && f <= 122) {
        hero.x = 280;
        hero.y = STAGE.floorY;
        hero.vx = 0;
        hero.vy = 0;
        hero.state = 'VICTORY';
        hero.stateFrame = f - 43;
        hero.facing = 1;
        if (f === 46 || f === 58 || f === 70 || f === 84 || f === 98 || f === 110) {
          const side = (f % 4 === 0 ? 1 : -1) * (8 + (f % 7) * 3);
          const hColor = f % 4 === 0 ? '#ff48b0' : '#ff7be2';
          spawnParticle('heart', hero.x + side, STAGE.floorY - 152, side * 0.08, -1.9, 10, 0, hColor, 26);
        }
      } else {
        hero.x = 280;
        hero.y = STAGE.floorY;
        hero.vx = 0;
        hero.vy = 0;
        hero.state = 'IDLE';
        hero.stateFrame = f - (isMallipe ? 122 : 43);
        hero.facing = 1;
      }
      if (state.intro.frame >= INTRO_TITLE_FRAMES) {
        hero.singPortalPhase = '';
        hero.singPortalProgress = 0;
        sound.clearPendingRoundIntro();
        state.intro.phase = 'fight';
        state.intro.frame = 0;
        state.intro.controlsLocked = true;
        state.shakeFrames = Math.max(state.shakeFrames, 10);
        state.shakeStrength = Math.max(state.shakeStrength, 6);
        sound.playFightCall();
      }
    } else if (state.intro.phase === 'fight') {
      // Sem segundo pulo! O lutador já entrou pulando na abertura ('title') e está pronto pra luta!
      if (state.intro.frame >= INTRO_FIGHT_LOCK_FRAMES) {
        state.intro.controlsLocked = false;
      }
      if (state.intro.frame >= INTRO_FIGHT_FRAMES) {
        state.intro.phase = 'done';
        state.intro.controlsLocked = false;
      }
    }

    if (state.intro.controlsLocked) {
      if (input && input.buffer && input.buffer.length > 0) {
        input.buffer.length = 0;
      }
      input.updateSuperReadyUI(hero.superMeter >= 100);
      return;
    }
  }

  // Animação de saída da Mary (Tag-Out ou EXPLODE) roda sempre até ela sair 100% pela borda esquerda!
  stepMaryExit();

  // Finalização EXPLODE cinematográfica -> Cartela AFK + Mini-Vídeo 3s (quando houver) -> último frame do Biro derrotado + Vitória SF2!
  if (state.explode.active) {
    if (state.explode.hitstop > 0) {
      state.explode.hitstop--;
      return;
    }
    const inExplodeIntro = state.explode.introPhase === 'card' || state.explode.introPhase === 'video' || state.explode.introPhase === 'videoWait';
    if (!inExplodeIntro) {
      state.explode.timer++;
      if (hero.state === 'VICTORY') hero.stateFrame++;
    }
    if (hasExplode(state.explode.pid)) {
      explodeTick(state.explode, (e) => {
        if (e.ev === 'cutinSfx') {
          sound.playExplodeCutinSfx(e.pid);
        } else if (e.ev === 'shake') {
          state.shakeFrames = 14;
          state.shakeStrength = 12;
          triggerTableShake(1.2, 20);
        } else if (e.ev === 'biroDown') {
          dummy.state = 'KNOCKDOWN';
          dummy.koLocked = true;
          dummy.vx = 0;
          dummy.vy = 0;
        } else if (e.ev === 'heroReveal') {
          hero.outfit = 'reveal';
          sound.playRevealChime(state.explode.pid, hero.x);
        } else if (e.ev === 'heroVictory') {
          hero.state = 'VICTORY';
          hero.stateFrame = 0;
          hero.currentMove = null;
          hero.vx = 0;
          hero.vy = 0;
        } else if (e.ev === 'sfx') {
          const sx = dummy.x;
          switch (e.id) {
            case 'whooshSpecial': sound.playWhiff('special', hero.x); break;
            case 'whooshHeavy': sound.playWhiff('heavy', hero.x); break;
            case 'whooshLight': sound.playWhiff('light', hero.x); break;
            case 'groundSlam': sound.playGroundSlam(sx); break;
            case 'janeralBoom': sound.playJaneralBoom(sx); break;
            case 'bomb': sound.playBombExplode(sx); break;
            case 'fireballHit': sound.playFireballHit(sx); break;
            case 'guardCrush': sound.playGuardCrush(sx); break;
            case 'hitHeavy': sound.playHit('heavy', sx); break;
            case 'lockSnap': sound.playLockSnap(sx); break;
            case 'pixChime': sound.playPixChime(sx); break;
            case 'teslaZap': sound.playTeslaZap(sx); break;
            case 'voiceHurtLight': {
              const oppId = dummy.profile ? dummy.profile.id : 'BIRO';
              if (oppId !== 'BONUS_WALL') sound.playVoice('voice_hurt_light', sx, oppId);
              break;
            }
            case 'voiceKo': {
              const oppId = dummy.profile ? dummy.profile.id : 'BIRO';
              if (oppId !== 'BONUS_WALL') sound.playVoice('voice_ko', sx, oppId);
              break;
            }
            case 'uiConfirm': sound.playUiConfirm(); break;
            case 'maryTagYell': sound.playMaryTagYell(hero.x); break;
            case 'millipeSparkle': sound.playMillipeExplodeSparkle(hero.x); break;
            case 'millipePop': sound.playMillipeExplodePop(hero.x); break;
            case 'millipeBlast': sound.playMillipeExplodeBlast(sx); break;
            case 'millipeHappy': sound.playMillipeExplodeHappy(hero.x); break;
            default: break;
          }
        }
      });
    }
    const stillInIntro = state.explode.introPhase === 'card' || state.explode.introPhase === 'video' || state.explode.introPhase === 'videoWait';
    if (!stillInIntro && state.explode.timer >= state.explode.maxTimer) {
      stopExplodeIntro(state.explode);
      state.explode.active = false;
      state.explode.aftermathPid = hasExplode(state.explode.pid) ? state.explode.pid : '';
      triggerVictory('EXPLODE!!');
    }
    return;
  }

  // Transição entre rounds (Melhor de 3 no Modo Conquista, Modo Versus 2P ou derrota -> Continue!)
  if (state.roundBreak && state.roundBreak.active) {
    state.roundBreak.timer++;
    if (state.roundBreak.winner === 'p1') {
      dummy.updateDummy(hero, fighterCallbacks);
      if (hero.y < STAGE.floorY || hero.vy < 0) {
        hero.vy += STAGE.gravity;
        hero.y += hero.vy;
        hero.x = Math.max(STAGE.leftWall, Math.min(STAGE.rightWall, hero.x + hero.vx * 0.45));
        hero.vx *= 0.88;
        if (hero.y >= STAGE.floorY) {
          hero.y = STAGE.floorY;
          hero.vy = 0;
          hero.vx = 0;
          hero.startVictory();
        }
      }
    } else if (state.roundBreak.winner === 'draw') {
      hero.updateDummy(dummy, fighterCallbacks);
      dummy.updateDummy(hero, fighterCallbacks);
    } else {
      hero.updateDummy(dummy, fighterCallbacks);
      if (state.versus && state.versus.active && (dummy.y < STAGE.floorY || dummy.vy < 0)) {
        dummy.vy += STAGE.gravity;
        dummy.y += dummy.vy;
        dummy.x = Math.max(STAGE.leftWall, Math.min(STAGE.rightWall, dummy.x + dummy.vx * 0.45));
        dummy.vx *= 0.88;
        if (dummy.y >= STAGE.floorY) {
          dummy.y = STAGE.floorY;
          dummy.vy = 0;
          dummy.vx = 0;
          dummy.startVictory();
        }
      }
    }
    if (state.roundBreak.timer >= 110) {
      const winner = state.roundBreak.winner;
      state.roundBreak.active = false;
      state.roundBreak.timer = 0;
      if (state.versus && state.versus.active) {
        const needed = state.versus.roundsToWin || 2;
        if (state.versus.p1Rounds >= needed) {
          triggerVersusVictory('p1', 'P1 VENCEU!!');
        } else if (state.versus.p2Rounds >= needed) {
          triggerVersusVictory('p2', 'P2 VENCEU!!');
        } else {
          state.versus.roundNumber = (state.versus.roundNumber || 1) + 1;
          resetRound(true);
        }
        return;
      }
      const arc = state.arcade;
      const needed = (arc && arc.active && arc.mode === 'conquest') ? (arc.roundsToWin || 2) : 1;
      if (winner === 'p2' && arc && arc.active && arc.p2Rounds >= needed) {
        openContinueModal();
      } else {
        if (arc && arc.active) arc.roundNumber = (arc.roundNumber || 1) + 1;
        resetRound(true);
      }
    }
    return;
  }

  // Animação contínua da Explosão + Chuva Ácida em fim de round no meio de combo (até dar EXPLODE!)
  if (state.comboAcid && state.comboAcid.active) {
    state.comboAcid.frame++;
  }

  updateEasterArcade();

  // Pausa dramática de fim de round: chamada "EXPLODE!" em tela cheia -> cenário escuro + botão ★ frenético!
  if (state.finishWindow.active) {
    state.finishWindow.timer++;
    dummy.displayHp += (0 - dummy.displayHp) * 0.25;
    if (state.finishWindow.timer >= (state.finishWindow.introDur || 66) - 8 && explodePrompt && explodePrompt.hidden) {
      explodePrompt.hidden = false;
      const superBtn = document.getElementById('btn-super');
      if (superBtn) superBtn.classList.add('is-finish-mash');
    }
    dummy.state = 'HITSTUN';
    dummy.stunFrames = 20;
    dummy.vx = 0;
    return;
  }

  // Vitória estilo Street Fighter II: Pose de Vitória 100% visível + contagem de pontos (TIME / VITAL / BONUS) sem fundo!
  if (state.victory.active) {
    const v = state.victory;
    v.timer++;
    v.phaseFrame++;
    if (state.ai) {
      if (state.ai.flameEvapTimer > 0) state.ai.flameEvapTimer--;
      if (state.ai.virusPops) {
        for (let i = 0; i < state.ai.virusPops.length; i++) {
          const vp = state.ai.virusPops[i];
          if (!vp.active) continue;
          vp.x += vp.vx;
          vp.y += vp.vy;
          vp.vy += 0.14;
          vp.vx *= 0.96;
          vp.timer--;
          if (vp.timer <= 0) vp.active = false;
        }
      }
    }
    if (state.versus && state.versus.active) {
      if (state.versus.winner === 'p2') {
        dummy.updateHero(input.p2, hero, state.tick, fighterCallbacks);
        hero.updateDummy(dummy, fighterCallbacks);
      } else {
        hero.updateHero(input, dummy, state.tick, fighterCallbacks);
        dummy.updateDummy(hero, fighterCallbacks);
      }
    } else {
      hero.updateHero(input, dummy, state.tick, fighterCallbacks);
      const exAftermath = getExplodeAftermath(state.explode.aftermathPid);
      if (exAftermath && exAftermath.keepBiroStanding) {
        dummy.state = 'HITSTUN';
        dummy.stunFrames = 20;
        dummy.vx = 0;
        dummy.vy = 0;
        dummy.y = STAGE.floorY;
      } else {
        dummy.updateDummy(hero, fighterCallbacks);
      }
    }

    if (v.phase === 'pose') {
      if (v.phaseFrame >= 34) {
        v.phase = 'time';
        v.phaseFrame = 0;
      }
    } else if (v.phase === 'time') {
      if (v.timeTarget <= 0) {
        v.phase = 'vital';
        v.phaseFrame = 0;
      } else if (v.phaseFrame % 3 === 1) {
        const step = Math.max(200, Math.ceil(v.timeTarget / 14 / 100) * 100);
        v.timeShown = Math.min(v.timeTarget, v.timeShown + step);
        v.totalShown = v.timeShown + v.vitalShown;
        sound.playScoreTick(0);
        if (v.timeShown >= v.timeTarget) {
          sound.playScoreChime(false);
          v.phase = 'timePause';
          v.phaseFrame = 0;
        }
      }
    } else if (v.phase === 'timePause') {
      if (v.phaseFrame >= 12) {
        v.phase = 'vital';
        v.phaseFrame = 0;
      }
    } else if (v.phase === 'vital') {
      if (v.vitalTarget <= 0) {
        sound.playScoreChime(true);
        v.phase = 'done';
        v.phaseFrame = 0;
      } else if (v.phaseFrame % 3 === 1) {
        const step = Math.max(200, Math.ceil(v.vitalTarget / 14 / 100) * 100);
        v.vitalShown = Math.min(v.vitalTarget, v.vitalShown + step);
        v.totalShown = v.timeShown + v.vitalShown;
        sound.playScoreTick(1);
        if (v.vitalShown >= v.vitalTarget) {
          sound.playScoreChime(true);
          v.phase = 'done';
          v.phaseFrame = 0;
        }
      }
    } else if (v.phase === 'done') {
      if (v.phaseFrame === 18 && !v.actionsShown) {
        showVictoryActions();
      }
    }
    return;
  }

  // Rede de segurança: se a barra do Biro zerou por qualquer via, garante abertura da janela EXPLODE!
  if (state.versus && state.versus.active) {
    // Versus trata K.O. / Double K.O. diretamente no loop simétrico abaixo!
  } else if (isInfiniteTrainingActive()) {
    if (dummy.hp < 1) dummy.hp = 1;
    if (hero.hp < 1) hero.hp = 1;
    if (hero.state !== 'HITSTUN' && hero.state !== 'KNOCKDOWN' && hero.hp < hero.maxHp) {
      hero.hp = Math.min(hero.maxHp, hero.hp + 12);
    }
    if (hero.superMeter < 100) {
      hero.superMeter = Math.min(100, hero.superMeter + 0.35);
    }
  } else if (
    dummy.hp <= 0 &&
    !state.victory.active &&
    !state.finishWindow.active &&
    !state.explode.active &&
    !state.victory.pendingKo
  ) {
    dummy.koLocked = true;
    queueOrOpenFinishWindow();
  }

  // Se o Biro zerou durante Especial ou com alguém no ar, espera todos aterrissarem no chão antes de abrir ★ EXPLODE!!
  if (
    state.victory.pendingKo &&
    !state.crowdRush.active &&
    !state.lulySuper.active &&
    !state.rosterSuper.active &&
    !state.opticBeam.active
  ) {
    state.victory.pendingKoFrames = (state.victory.pendingKoFrames || 0) + 1;
    if (everyoneGrounded() || state.victory.pendingKoFrames >= 75) {
      state.victory.pendingKo = false;
      state.victory.pendingKoFrames = 0;
      openFinishWindow();
      return;
    }
    // Gravidade puxa herói e Biro até STAGE.floorY sem permitir novo pulo ou ataque no meio da queda
    if (hero.y < STAGE.floorY || hero.vy < 0) {
      hero.vy += STAGE.gravity;
      hero.y += hero.vy;
      hero.x = Math.max(STAGE.leftWall, Math.min(STAGE.rightWall, hero.x + hero.vx * 0.4));
      hero.vx *= 0.88;
      if (hero.y >= STAGE.floorY) {
        hero.y = STAGE.floorY;
        hero.vy = 0;
        hero.vx = 0;
        hero.crouching = false;
        hero.isSuperJumping = false;
        hero.currentMove = null;
        hero.state = 'IDLE';
        hero.stateFrame = 0;
      }
    } else {
      hero.y = STAGE.floorY;
      hero.vy = 0;
      hero.vx *= 0.72;
      hero.crouching = false;
      hero.isSuperJumping = false;
      hero.currentMove = null;
      hero.state = 'IDLE';
    }
    dummy.updateDummy(hero, fighterCallbacks);
    return;
  }

  // Fim de tempo (TIME OVER!): no Versus vence quem tem mais vida (ou empate); no Biro/Luta Livre é Vitória Garantida!
  if (state.timer.timeOver) {
    state.timer.timeOverTimer--;
    if (state.timer.timeOverTimer <= 0) {
      if (state.versus && state.versus.active) {
        state.timer.timeOver = false;
        const p1Pct = hero.hp / Math.max(1, hero.maxHp);
        const p2Pct = dummy.hp / Math.max(1, dummy.maxHp);
        if (Math.abs(p1Pct - p2Pct) < 0.005) {
          triggerRoundBreak('draw', 'EMPATE!!');
        } else if (p1Pct > p2Pct) {
          triggerRoundBreak('p1', 'P1 LEVOU NO TEMPO!');
        } else {
          triggerRoundBreak('p2', 'P2 LEVOU NO TEMPO!');
        }
        return;
      }
      const fl = (state.arcade && state.arcade.active) ? state.arcade.floors[state.arcade.floorIndex] : null;
      const heroPct = hero.hp / Math.max(1, hero.maxHp);
      const dummyPct = dummy.hp / Math.max(1, dummy.maxHp);
      if (!isBiroGuaranteedWin() && fl && fl.kind !== 'bonus' && heroPct < dummyPct) {
        state.timer.timeOver = false;
        triggerRoundBreak('p2', 'SEM TEMPO!');
      } else if (state.arcade && state.arcade.active && state.arcade.mode === 'conquest' && fl && fl.kind !== 'bonus' && (state.arcade.p1Rounds + 1) < (state.arcade.roundsToWin || 2)) {
        state.timer.timeOver = false;
        triggerRoundBreak('p1', 'ROUND SEU!');
      } else {
        if (state.arcade && state.arcade.active) state.arcade.p1Rounds = state.arcade.roundsToWin || 1;
        triggerVictory('VITÓRIA!!');
      }
    }
    return;
  }

  for (let i = 0; i < state.combatTags.length; i++) {
    const t = state.combatTags[i];
    if (!t.active) continue;
    t.timer--;
    t.y -= 0.35;
    if (t.timer <= 0) t.active = false;
  }

  if (state.superFreeze > 0) {
    state.superFreeze--;
    if (state.crowdRush.closeupTimer > 0) state.crowdRush.closeupTimer--;
    if (state.lulySuper.closeupTimer > 0) state.lulySuper.closeupTimer--;
    if (state.rosterSuper.closeupTimer > 0) state.rosterSuper.closeupTimer--;
    return;
  }

  // Cronômetro oficial de 90s (60Hz fixos; pausa durante abertura, Super Freeze e Cinemáticas de Especial!)
  const superCinemaBlockingClock = Boolean(
    state.opticBeam.active ||
    state.crowdRush.active ||
    state.lulySuper.active ||
    state.rosterSuper.active
  );
  if (state.timer.framesLeft > 0 && !superCinemaBlockingClock && !isInfiniteTrainingActive()) {
    state.timer.framesLeft--;
    const nextSec = Math.ceil(state.timer.framesLeft / FPS);
    if (nextSec !== state.timer.seconds) {
      state.timer.seconds = nextSec;
      if (nextSec > 0 && nextSec <= 10) {
        state.timer.urgentPulse = 14;
      }
      if (nextSec > 0 && nextSec <= 5) {
        sound.playTimerTick();
      }
      if (nextSec <= 0) {
        if (state.versus && state.versus.active) {
          const p1Pct = hero.hp / Math.max(1, hero.maxHp);
          const p2Pct = dummy.hp / Math.max(1, dummy.maxHp);
          state.timer.timeOver = true;
          state.timer.timeOverTimer = 42;
          state.timer.winnerText = Math.abs(p1Pct - p2Pct) < 0.005
            ? 'EMPATE NO TEMPO!'
            : (p1Pct > p2Pct ? `P1 • ${hero.profile.shortName} LEVOU!` : `P2 • ${dummy.profile.shortName} LEVOU!`);
          for (let i = 0; i < PROJECTILE_POOL_SIZE; i++) projectiles[i].active = false;
          sound.stopSpecialAudio(0.10, false);
          state.shakeFrames = Math.max(state.shakeFrames, 8);
          state.shakeStrength = Math.max(state.shakeStrength, 5);
          sound.playTimeOver();
          return;
        }
        // Vitória Garantida + Recontagem dos Votos EXCLUSIVA contra o Chefão Biro (ou Luta Livre)!
        const guaranteed = isBiroGuaranteedWin();
        const fl = (state.arcade && state.arcade.active) ? state.arcade.floors[state.arcade.floorIndex] : null;
        clearRoundCombatOverlays();
        if (guaranteed && fl && fl.kind === 'boss' && (hero.hp / Math.max(1, hero.maxHp)) <= (dummy.hp / Math.max(1, dummy.maxHp))) {
          triggerAntiDefeatAssist(state.assist, hero, dummy, { timeOverRecount: true });
          sound.playPixChime(hero.x);
        }
        const heroLostByTime = Boolean(!guaranteed && fl && fl.kind !== 'bonus' && (hero.hp / Math.max(1, hero.maxHp)) < (dummy.hp / Math.max(1, dummy.maxHp)));
        state.timer.timeOver = true;
        state.timer.timeOverTimer = 42;
        state.timer.winnerText = heroLostByTime ? `${dummy.name} LEVOU O ROUND!` : `${hero.name} VENCEU!`;
        state.opticBeam.active = false;
        state.opticBeam.phase = 'off';
        state.crowdRush.active = false;
        state.crowdRush.phase = 'off';
        state.crowdRush.busRise = 0;
        state.lulySuper.active = false;
        state.lulySuper.kind = 0;
        state.rosterSuper.active = false;
        state.rosterSuper.pid = '';
        state.burkaTrap.active = false;
        state.burkaTrap.timer = 0;
        for (let i = 0; i < PROJECTILE_POOL_SIZE; i++) {
          projectiles[i].active = false;
        }
        sound.stopSpecialAudio(0.10, false);
        state.shakeFrames = Math.max(state.shakeFrames, 8);
        state.shakeStrength = Math.max(state.shakeStrength, 5);
        sound.playTimeOver();
        return;
      }
    }
  }

  if (state.breaker.timer > 0) {
    state.breaker.timer--;
    if (state.breaker.timer <= 0) state.breaker.active = false;
  }
  if (!(state.versus && state.versus.active) && state.breaker.p2.cooldownFrames > 0) {
    state.breaker.p2.cooldownFrames--;
  }

  if (state.hitstop > 0) {
    state.hitstop--;
    return;
  }

  if (state.arcade && state.arcade.active) {
    if (state.arcade.endingActive) {
      state.arcade.endingTimer++;
      if (state.arcade.endingTimer >= 270) {
        advanceEndingOrExit();
      }
      return;
    }
    if (state.arcade.quickCompleteActive) {
      state.arcade.quickCompleteTimer++;
      return;
    }
    if (state.arcade.creditsActive) {
      state.arcade.creditsScrollY += 0.85;
      if (state.arcade.creditsScrollY > 1150) {
        state.arcade.creditsScrollY = 0;
      }
      return;
    }
  }

  state.simFrame++;
  const isVersusFight = Boolean(state.versus && state.versus.active);
  if (isVersusFight) {
    stepPlayerComboBreakerInput();
    const p1WasStun = hero.state === 'HITSTUN' || hero.state === 'KNOCKDOWN';
    const p2WasStun = dummy.state === 'HITSTUN' || dummy.state === 'KNOCKDOWN';
    hero.updateHero(input, dummy, state.simFrame, fighterCallbacks);
    dummy.updateHero(input.p2, hero, state.simFrame, fighterCallbacks);
    resolvePushboxes();
    input.updateSuperReadyUI(hero.superMeter >= 100);

    // Limpa combo quando o defensor sai do stun (igual arcade!)
    if (p2WasStun && dummy.state !== 'HITSTUN' && dummy.state !== 'KNOCKDOWN') {
      state.combo.hits = 0;
      state.combo.damage = 0;
      state.combo.displayTimer = Math.min(state.combo.displayTimer, 72);
    }
    if (p1WasStun && hero.state !== 'HITSTUN' && hero.state !== 'KNOCKDOWN') {
      state.comboP2.hits = 0;
      state.comboP2.damage = 0;
      state.comboP2.displayTimer = Math.min(state.comboP2.displayTimer, 72);
    }

    // Colisão corpo-a-corpo SIMÉTRICA (suporta Trade simultâneo!)
    const hb1 = hero.getActiveHitbox();
    const hb2 = dummy.getActiveHitbox();
    const p1HitsP2 = Boolean(hb1 && rectsOverlap(hb1, dummy.hurtbox));
    const p2HitsP1 = Boolean(hb2 && rectsOverlap(hb2, hero.hurtbox));

    if (p1HitsP2) {
      hero.moveHasHit = true;
      hero.moveHitConnected = true;
      const ix = (Math.max(hb1.x, dummy.hurtbox.x) + Math.min(hb1.x + hb1.w, dummy.hurtbox.x + dummy.hurtbox.w)) * 0.5;
      const iy = (Math.max(hb1.y, dummy.hurtbox.y) + Math.min(hb1.y + hb1.h, dummy.hurtbox.y + dummy.hurtbox.h)) * 0.5;
      const m = hero.currentMove;
      const hitSpec = (m.isTatsumaki && hero.moveFrame >= m.startup + m.active - m.multiHitInterval)
        ? { ...m, pushback: m.finalPushback, launchY: m.finalLaunchY, knockdown: true, hitstop: 8 }
        : m;
      resolveVersusHit(hero, dummy, hitSpec, ix, iy, m.tag);
    }
    if (p2HitsP1) {
      dummy.moveHasHit = true;
      dummy.moveHitConnected = true;
      const ix = (Math.max(hb2.x, hero.hurtbox.x) + Math.min(hb2.x + hb2.w, hero.hurtbox.x + hero.hurtbox.w)) * 0.5;
      const iy = (Math.max(hb2.y, hero.hurtbox.y) + Math.min(hb2.y + hb2.h, hero.hurtbox.y + hero.hurtbox.h)) * 0.5;
      const m = dummy.currentMove;
      const hitSpec = (m.isTatsumaki && dummy.moveFrame >= m.startup + m.active - m.multiHitInterval)
        ? { ...m, pushback: m.finalPushback, launchY: m.finalLaunchY, knockdown: true, hitstop: 8 }
        : m;
      resolveVersusHit(dummy, hero, hitSpec, ix, iy, m.tag);
    }
  } else {
    stepPlayerComboBreakerInput();
    hero.updateHero(input, dummy, state.simFrame, fighterCallbacks);
    const freeCpuActive = isBiroFreeCpuActive();
    if (((state.arcade && state.arcade.active) || freeCpuActive) && state.ai && state.ai.active) {
      const fl = (state.arcade && state.arcade.active)
        ? state.arcade.floors[state.arcade.floorIndex]
        : FREE_PLAY_AI_FLOOR;
      updateAssistState(state.assist, hero, assistCallbacks);
      // Animação de transformação da Nikele na intro (Velhinha -> Bruxa Vermelha!)
      if (fl && fl.kind === 'subboss') {
        if (state.ai.curseIntroTimer > 0) {
          if (!state._nikeleTransformSounded) {
            state._nikeleTransformSounded = true;
            if (typeof sound.playNikeleTransform === 'function') sound.playNikeleTransform(dummy.x);
          }
          const p = 1 - state.ai.curseIntroTimer / Math.max(1, state.ai.curseIntroMax);
          dummy.nikeleIntroFrame = Math.min(7, Math.floor(p * 8));
        } else {
          dummy.nikeleIntroFrame = -1;
        }
      }
      if (dummy.koLocked || dummy.state === 'HITSTUN' || dummy.state === 'BLOCKSTUN' || dummy.state === 'KNOCKDOWN') {
        dummy.updateDummy(hero, fighterCallbacks);
      } else {
        dummy.stateFrame++;
        dummy.hitFlash = Math.max(0, dummy.hitFlash - 1);
        if (dummy.teleportFlash > 0) dummy.teleportFlash--;
        dummy.scaleX += (1 - dummy.scaleX) * 0.22;
        dummy.scaleY += (1 - dummy.scaleY) * 0.22;
        dummy.displayHp += (dummy.hp - dummy.displayHp) * 0.12;
        if (dummy.autoRegen && dummy.hp < dummy.maxHp) {
          dummy.hp = Math.min(dummy.maxHp, dummy.hp + 18);
        }
        dummy.updateAfterimages();
        dummy.faceOpponent(hero);
      }
      updateArcadeAi(state.ai, dummy, hero, fl, arcadeAiCallbacks);
      if (fl && fl.kind !== 'bonus' && state.ai.curseIntroTimer <= 0) {
        const enemyHitbox = dummy.getActiveHitbox();
        if (enemyHitbox && !dummy.moveHasHit && rectsOverlap(enemyHitbox, hero.hurtbox)) {
          dummy.moveHasHit = true;
          const dmg = Math.round((dummy.currentMove && dummy.currentMove.damage ? dummy.currentMove.damage : 55) * 0.85);
          const fam = getMoveFamily(dummy.currentMove);
          const connected = applyDamageToHero(dmg, fam);
          // Dar Parry ou Escudo interrompe o combo encadeado da IA!
          dummy.moveHitConnected = Boolean(connected);
        }
      }
    } else {
      dummy.updateDummy(hero, fighterCallbacks);
    }
    resolvePushboxes();

    input.updateSuperReadyUI(hero.superMeter >= 100);

    // Colisão corpo-a-corpo
    const activeHitbox = hero.getActiveHitbox();
    if (activeHitbox && rectsOverlap(activeHitbox, dummy.hurtbox)) {
      hero.moveHasHit = true;
      hero.moveHitConnected = true;
      const impactX = (Math.max(activeHitbox.x, dummy.hurtbox.x) + Math.min(activeHitbox.x + activeHitbox.w, dummy.hurtbox.x + dummy.hurtbox.w)) * 0.5;
      const impactY = (Math.max(activeHitbox.y, dummy.hurtbox.y) + Math.min(activeHitbox.y + activeHitbox.h, dummy.hurtbox.y + dummy.hurtbox.h)) * 0.5;
      const m = hero.currentMove;
      if (m.isTatsumaki && hero.moveFrame >= m.startup + m.active - m.multiHitInterval) {
        // Último chute do Tatsumaki joga o Biro longe com Knockdown!
        registerHitOnDummy(
          {
            ...m,
            pushback: m.finalPushback,
            launchY: m.finalLaunchY,
            knockdown: true,
            hitstop: 8
          },
          impactX,
          impactY,
          m.tag
        );
      } else {
        registerHitOnDummy(m, impactX, impactY, m.tag);
      }
    }
  }

  if (state.bombBlast.active) {
    state.bombBlast.timer--;
    if (state.bombBlast.timer <= 0) state.bombBlast.active = false;
  }

  // MEGA OPTIC BLAST (Feixe contínuo estilo Ciclope — 48 HITS + metamorfose!)
  const wasSuperCinemaActive = Boolean(
    state.opticBeam.active ||
    state.crowdRush.active ||
    state.lulySuper.active ||
    state.rosterSuper.active
  );
  const beamState = state.opticBeam;
  if (hero.state === 'ATTACK' && hero.currentMove && hero.currentMove.beam) {
    const m = hero.currentMove;
    const b = m.beam;
    beamState.active = true;
    beamState.x = hero.x + hero.facing * b.offsetX;
    beamState.y = hero.y + b.offsetY;
    beamState.facing = hero.facing;
    beamState.halfHeight = b.halfHeight;

    if (hero.moveFrame < m.startup) {
      beamState.phase = 'charge';
      beamState.progress = hero.moveFrame / m.startup;
      // Vórtice de sucção já na carga: puxa o Biro suavemente pra frente e alinha a altura no ar!
      const pullTargetX = Math.max(STAGE.leftWall, Math.min(STAGE.rightWall, hero.x + hero.facing * b.pullDist));
      dummy.x += (pullTargetX - dummy.x) * 0.14;
      if (!hero.grounded || !dummy.grounded) {
        const pullTargetY = Math.min(STAGE.floorY, hero.y - 4);
        dummy.y += (pullTargetY - dummy.y) * 0.18;
        dummy.vy = 0;
      }
      if (state.tick % 2 === 0) {
        const ang = Math.random() * Math.PI * 2;
        spawnParticle('star4', beamState.x + Math.cos(ang) * 76, beamState.y + Math.sin(ang) * 56, -Math.cos(ang) * 7, -Math.sin(ang) * 5, 9, ang, '#f7c33c', 10);
      }
    } else if (hero.moveFrame < m.startup + m.active) {
      beamState.phase = 'fire';
      beamState.progress = (hero.moveFrame - m.startup) / m.active;
      state.shakeFrames = Math.max(state.shakeFrames, 4);
      state.shakeStrength = Math.max(state.shakeStrength, 5.5);
      triggerTableShake(0.95, 10);

      // Sucção contínua durante o feixe (antes do 48º hit final): puxa o Biro pro coração do raio!
      const idealPullX = Math.max(STAGE.leftWall, Math.min(STAGE.rightWall, hero.x + hero.facing * b.pullDist));
      if (hero.beamHitsDealt < b.totalHits) {
        dummy.x += (idealPullX - dummy.x) * 0.08;
      }

      // Estrelas luminosas correndo pelo feixe
      if (state.tick % 2 === 0) {
        const sparkX = beamState.x + beamState.facing * (36 + Math.random() * 540);
        const sparkY = beamState.y + (Math.random() - 0.5) * b.halfHeight * 1.4;
        spawnParticle(state.tick % 4 === 0 ? 'star4' : 'petal', sparkX, sparkY, beamState.facing * 14, (Math.random() - 0.5) * 3, 12, 0, state.tick % 4 === 0 ? '#fff2b0' : '#f7c33c', 9);
      }

      if (hero.beamHitCooldown > 0) hero.beamHitCooldown--;
      if (hero.beamHitsDealt < b.totalHits && hero.beamHitCooldown <= 0) {
        // Verifica se o Biro está à frente (ou colado!) dentro da faixa vertical do feixe
        const dBox = dummy.hurtbox;
        const beamLeft = beamState.facing === 1 ? hero.x - 24 : -180;
        const beamRight = beamState.facing === 1 ? STAGE.width + 180 : hero.x + 24;
        projRect.x = beamLeft;
        projRect.y = beamState.y - b.halfHeight;
        projRect.w = beamRight - beamLeft;
        projRect.h = b.halfHeight * 2;

        if (rectsOverlap(projRect, dBox)) {
          hero.moveHitConnected = true;
          hero.beamHitsDealt++;
          hero.beamHitCooldown = b.hitInterval;
          const isFinalHit = hero.beamHitsDealt >= b.totalHits;

          registerHitOnDummy(
            {
              damage: isFinalHit ? b.finalDamage : b.damage,
              chip: b.chip,
              hitstun: b.hitstun,
              blockstun: b.blockstun,
              hitstop: isFinalHit ? 14 : 0,
              pushback: isFinalHit ? b.finalPushback : 0,
              pullToX: isFinalHit ? undefined : idealPullX,
              pullToY: isFinalHit ? undefined : Math.min(STAGE.floorY, hero.y - 4),
              launchY: isFinalHit ? b.launchY : 0,
              knockdown: isFinalHit,
              meterGain: 0,
              hitHeight: 'mid',
              isSuper: true,
              isBeamTick: !isFinalHit,
              isHyperFinish: isFinalHit,
              quietAudio: !isFinalHit && (hero.beamHitsDealt % 3 !== 1)
            },
            dummy.x - beamState.facing * 10,
            Math.max(dBox.y + 18, Math.min(dBox.y + dBox.h - 18, beamState.y + (Math.random() - 0.5) * 44)),
            isFinalHit ? hero.profile.rageFinish : hero.profile.rageBanner
          );

          if (isFinalHit) {
            state.hyperFinishTimer = 96;
            state.hyperFinishMax = 96;
            state.hyperBgTimer = Math.max(state.hyperBgTimer, 98);
          }
        }
      }
    } else {
      beamState.phase = 'retract';
      beamState.progress = Math.min(1, (hero.moveFrame - m.startup - m.active) / m.recovery);
    }
  } else {
    beamState.active = false;
    beamState.phase = 'off';
  }

  // ESPECIAL FAZ O L (Ponto de Ônibus da Paulista + Multidão — funciona pra P1 e P2 no Versus!)
  const crState = state.crowdRush;
  const crAtk = (isVersusFight && dummy.state === 'ATTACK' && dummy.currentMove && dummy.currentMove.crowdRush)
    ? dummy
    : ((hero.state === 'ATTACK' && hero.currentMove && hero.currentMove.crowdRush) ? hero : null);
  if (crAtk) {
    const crDef = crAtk === hero ? dummy : hero;
    const crCombo = crAtk === hero ? state.combo : state.comboP2;
    const m = crAtk.currentMove;
    const c = m.crowdRush;
    crState.active = true;
    crState.owner = crAtk === dummy ? 'p2' : 'p1';
    crState.roofOffsetY = c.roofOffsetY;
    crState.stripWidth = c.stripWidth;
    crState.facing = crAtk.facing;
    crState.busX = crAtk.x;

    if (crAtk.moveFrame < m.startup) {
      crState.phase = 'ascend';
      crState.progress = crAtk.moveFrame / Math.max(1, m.startup);
      crState.busRise = Math.min(1, crState.progress * 1.35);
      crState.crowdX = crState.facing === 1 ? -c.stripWidth - 140 : STAGE.width + c.stripWidth + 140;
      if (crState.comboLinked) {
        crDef.state = 'HITSTUN';
        crDef.guardActive = false;
        crDef.guardCrouching = false;
        crDef.stunFrames = Math.max(crDef.stunFrames, 42);
        crDef.vx *= 0.78;
        if (!crDef.grounded) {
          crDef.airSuspendFrames = Math.max(crDef.airSuspendFrames, 6);
          crDef.vy = 0;
        }
        crCombo.displayTimer = Math.max(crCombo.displayTimer, 160);
      }
    } else if (crAtk.moveFrame < m.startup + m.active) {
      crState.phase = 'rush';
      crState.progress = (crAtk.moveFrame - m.startup) / Math.max(1, m.active);
      crState.busRise = 1;
      if (crState.comboLinked && crAtk.beamHitsDealt === 0) {
        crDef.state = 'HITSTUN';
        crDef.guardActive = false;
        crDef.guardCrouching = false;
        crDef.stunFrames = Math.max(crDef.stunFrames, 36);
        crDef.vx *= 0.8;
        if (!crDef.grounded) {
          crDef.airSuspendFrames = Math.max(crDef.airSuspendFrames, 4);
          crDef.vy = 0;
        }
        crCombo.displayTimer = Math.max(crCombo.displayTimer, 160);
      }

      const startX = crState.facing === 1 ? -c.stripWidth - 60 : STAGE.width + 60;
      const endX = crState.facing === 1 ? STAGE.width + 160 : -c.stripWidth - 160;
      crState.crowdX = startX + (endX - startX) * crState.progress;

      state.shakeFrames = Math.max(state.shakeFrames, 2);
      state.shakeStrength = Math.max(state.shakeStrength, 4.2);
      triggerTableShake(0.85, 8);

      if (crState.comboLinked && crAtk.beamHitsDealt === 0 && crDef.y < STAGE.floorY - 72) {
        crDef.y += (STAGE.floorY - 64 - crDef.y) * 0.16;
      }

      if (crAtk.beamHitCooldown > 0) crAtk.beamHitCooldown--;
      if (crAtk.beamHitsDealt < c.totalHits && crAtk.beamHitCooldown <= 0) {
        const dBox = crDef.hurtbox;
        projRect.x = crState.crowdX - 18;
        projRect.y = STAGE.floorY - 220;
        projRect.w = c.stripWidth + 36;
        projRect.h = 224;

        if (rectsOverlap(projRect, dBox)) {
          crAtk.moveHitConnected = true;
          crAtk.beamHitsDealt++;
          crAtk.beamHitCooldown = c.hitInterval;

          const tailLeavingDummy =
            crState.facing === 1
              ? crState.crowdX > crDef.x - 52
              : crState.crowdX + c.stripWidth < crDef.x + 52;
          const isFinalHit = crAtk.beamHitsDealt >= c.totalHits || tailLeavingDummy || crState.progress > 0.84;
          if (isFinalHit) crAtk.beamHitsDealt = c.totalHits;

          const hitSpec = {
            damage: isFinalHit ? c.finalDamage : c.damage,
            chip: c.chip,
            hitstun: c.hitstun,
            blockstun: c.blockstun,
            hitstop: isFinalHit ? 14 : 0,
            pushback: isFinalHit ? c.finalPushback : c.pushback,
            pullToY: isFinalHit ? undefined : STAGE.floorY,
            launchY: isFinalHit ? c.launchY : 0,
            knockdown: isFinalHit,
            meterGain: 0,
            hitHeight: 'mid',
            isSuper: true,
            superCrowdPid: !isFinalHit ? 'GOSTOSO_DA_PAULISTA' : '',
            isHyperFinish: isFinalHit,
            quietAudio: !isFinalHit && (crAtk.beamHitsDealt % 2 === 0)
          };
          const hx = crDef.x + (Math.random() - 0.5) * 26;
          const hy = STAGE.floorY - 38 - Math.random() * 68;
          const hTag = isFinalHit ? crAtk.profile.rageFinish : crAtk.profile.rageBanner;
          if (isVersusFight) resolveVersusHit(crAtk, crDef, hitSpec, hx, hy, hTag);
          else registerHitOnDummy(hitSpec, hx, hy, hTag);

          if (isFinalHit) {
            state.hyperFinishTimer = 96;
            state.hyperFinishMax = 96;
            state.hyperBgTimer = Math.max(state.hyperBgTimer, 98);
          }
        }
      }
    } else {
      crState.phase = 'descend';
      crState.progress = Math.min(1, (crAtk.moveFrame - m.startup - m.active) / Math.max(1, m.recovery));
      crState.busRise = Math.max(0, 1 - crState.progress * 1.15);
    }
  } else {
    crState.active = false;
    crState.phase = 'off';
    crState.busRise = 0;
  }

  // OS 3 ESPECIAIS DO LULY (no Versus: 100% os especiais reais, SEM trocar de roupa pra manter o marcador P1/P2!)
  const ls = state.lulySuper;
  const lsAtk = (isVersusFight && dummy.state === 'ATTACK' && dummy.currentMove && dummy.currentMove.lulySpecial)
    ? dummy
    : ((hero.state === 'ATTACK' && hero.currentMove && hero.currentMove.lulySpecial) ? hero : null);
  if (lsAtk) {
    const lsDef = lsAtk === hero ? dummy : hero;
    const m = lsAtk.currentMove;
    ls.active = true;
    ls.owner = lsAtk === dummy ? 'p2' : 'p1';
    ls.frame = lsAtk.moveFrame;
    if (ls.pililimTimer > 0) ls.pililimTimer--;
    if (ls.shutterFlash > 0) ls.shutterFlash--;

    const swapOutfitNow = () => {
      if (ls.outfitSwapped) return;
      ls.outfitSwapped = true;
      // No Modo Versus NÃO troca de roupa — a roupa é o marcador de lado P1/P2!
      if (!isVersusFight) {
        lsAtk.outfit = ls.nextOutfit;
      }
      sound.playRevealChime('LULY', lsAtk.x);
      for (let i = 0; i < 12; i++) {
        const a = (Math.PI * 2 * i) / 12;
        spawnParticle('star5', lsAtk.x, lsAtk.y - 78, Math.cos(a) * 5.2, Math.sin(a) * 5.2 - 1.2, 11, a, i % 2 === 0 ? '#f7c33c' : '#ffffff', 20);
      }
    };

    const applyLsHit = (spec, hx, hy, tag) => {
      if (isVersusFight) resolveVersusHit(lsAtk, lsDef, spec, hx, hy, tag);
      else registerHitOnDummy(spec, hx, hy, tag);
    };

    const holdDummyAtTarget = () => {
      lsDef.x += (ls.targetX - lsDef.x) * 0.24;
      lsDef.y += (STAGE.floorY - lsDef.y) * 0.25;
      lsDef.vy = 0;
      lsDef.guardActive = false;
      lsDef.guardCrouching = false;
    };

    if (ls.kind === 1) {
      const dropEnd = m.startup + 12;
      if (ls.frame < dropEnd) {
        const p = Math.min(1, ls.frame / Math.max(1, dropEnd));
        ls.urnaY = -220 + (STAGE.floorY - -220) * (p * p);
        if (ls.comboLinked) holdDummyAtTarget();
      } else {
        ls.urnaY = STAGE.floorY;
        const sinceImpact = ls.frame - dropEnd;
        ls.urnaBounce = Math.abs(Math.sin(sinceImpact * 0.34)) * Math.max(0, 1 - sinceImpact / 44) * 28;
        const hitFrames = [0, 8, 16, 24, 34, 44];
        const hitIdx = hitFrames.indexOf(sinceImpact);
        if (hitIdx !== -1) {
          const isFinal = hitIdx === hitFrames.length - 1;
          lsAtk.moveHitConnected = true;
          applyLsHit(
            {
              damage: isFinal ? 95 : 46,
              chip: 8,
              hitstun: 34,
              blockstun: 16,
              hitstop: isFinal ? 12 : 4,
              pushback: isFinal ? 14 : 0.8,
              pullToX: isFinal ? undefined : ls.targetX,
              pullToY: isFinal ? undefined : STAGE.floorY,
              launchY: isFinal ? -15.5 : 0,
              knockdown: isFinal,
              meterGain: 0,
              hitHeight: 'mid',
              isSuper: true,
              isHyperFinish: isFinal
            },
            ls.targetX,
            STAGE.floorY - 62,
            isFinal ? ls.finishBanner : ls.banner
          );
          if (hitIdx === 0) {
            sound.playGroundSlam(ls.targetX);
            triggerTableShake(1.4, 24);
          }
          if (hitIdx === 4) {
            sound.playUrnaPililim();
            ls.pililimTimer = 38;
          }
          if (isFinal) {
            swapOutfitNow();
            state.hyperFinishTimer = 96;
            state.hyperFinishMax = 96;
            state.hyperBgTimer = Math.max(state.hyperBgTimer, 98);
          }
        }
      }
    } else if (ls.kind === 2) {
      const dropEnd = m.startup + 10;
      const walkEnd = dropEnd + 46;
      const rumbleEnd = walkEnd + 44;

      if (ls.frame < dropEnd) {
        const p = Math.min(1, ls.frame / Math.max(1, dropEnd));
        ls.boothY = -260 + (STAGE.floorY - -260) * (p * p);
        holdDummyAtTarget();
        if (ls.frame === dropEnd - 1) {
          sound.playGroundSlam(ls.targetX);
          triggerTableShake(1.2, 18);
          applyLsHit(
            { damage: 40, chip: 6, hitstun: 52, blockstun: 16, hitstop: 4, pushback: 0, pullToX: ls.targetX, pullToY: STAGE.floorY, meterGain: 0, hitHeight: 'mid', isSuper: true },
            ls.targetX, STAGE.floorY - 72, ls.banner
          );
        }
      } else if (ls.frame < walkEnd) {
        ls.boothY = STAGE.floorY;
        const p = (ls.frame - dropEnd) / Math.max(1, walkEnd - dropEnd);
        const startX = ls.targetX - ls.vovoDir * 255;
        ls.vovoX = startX + (ls.targetX - startX) * p;
        ls.vovoInside = p > 0.88;
        holdDummyAtTarget();
        lsDef.state = 'HITSTUN';
        lsDef.stunFrames = Math.max(lsDef.stunFrames, 30);
      } else if (ls.frame < rumbleEnd) {
        ls.boothY = STAGE.floorY;
        ls.vovoInside = true;
        ls.boothShake = Math.sin(ls.frame * 1.9) * 8;
        holdDummyAtTarget();
        const rFrame = ls.frame - walkEnd;
        if (rFrame % 6 === 2 && rFrame < 38) {
          lsAtk.moveHitConnected = true;
          applyLsHit(
            { damage: 34, chip: 5, hitstun: 36, blockstun: 14, hitstop: 0, pushback: 0, pullToX: ls.targetX, pullToY: STAGE.floorY, meterGain: 0, hitHeight: 'mid', isSuper: true },
            ls.targetX + (Math.random() - 0.5) * 44,
            STAGE.floorY - 56 - Math.random() * 54,
            ls.banner
          );
          spawnParticle('star5', ls.targetX + (Math.random() - 0.5) * 68, STAGE.floorY - 96 - Math.random() * 44, (Math.random() - 0.5) * 6, -3.5, 11, 0, '#f7c33c', 16);
        }
        if (rFrame === 36) {
          sound.playUrnaPililim();
          ls.pililimTimer = 46;
        }
      } else {
        const eFrame = ls.frame - rumbleEnd;
        ls.boothShake = 0;
        ls.boothExplode = Math.min(1, eFrame / 18);
        if (eFrame === 0) {
          lsAtk.moveHitConnected = true;
          applyLsHit(
            {
              damage: 98,
              chip: 12,
              hitstun: 38,
              blockstun: 16,
              hitstop: 12,
              pushback: 14.5,
              launchY: -16.5,
              knockdown: true,
              meterGain: 0,
              hitHeight: 'mid',
              isSuper: true,
              isHyperFinish: true
            },
            ls.targetX,
            STAGE.floorY - 70,
            ls.finishBanner
          );
          swapOutfitNow();
          state.hyperFinishTimer = 96;
          state.hyperFinishMax = 96;
          state.hyperBgTimer = Math.max(state.hyperBgTimer, 98);
        }
      }
    } else if (ls.kind === 3) {
      const rushStart = m.startup;
      const rushEnd = m.startup + m.active;
      if (ls.frame < rushStart) {
        ls.crowdX = ls.facing === 1 ? -620 : STAGE.width + 620;
        if (ls.comboLinked) holdDummyAtTarget();
      } else if (ls.frame < rushEnd) {
        const p = (ls.frame - rushStart) / Math.max(1, m.active);
        const startX = ls.facing === 1 ? -560 : STAGE.width + 60;
        const endX = ls.facing === 1 ? STAGE.width + 160 : -560;
        ls.crowdX = startX + (endX - startX) * p;
        state.shakeFrames = Math.max(state.shakeFrames, 2);
        state.shakeStrength = Math.max(state.shakeStrength, 3.6);
        triggerTableShake(0.75, 6);

        if (ls.hitCooldown > 0) ls.hitCooldown--;
        if (ls.hitsDealt < 18 && ls.hitCooldown <= 0) {
          const dBox = lsDef.hurtbox;
          projRect.x = ls.crowdX - 18;
          projRect.y = STAGE.floorY - 220;
          projRect.w = 556;
          projRect.h = 224;
          const tailLeavingDummy =
            (ls.facing === 1 && projRect.x + projRect.w >= dBox.x + dBox.w) ||
            (ls.facing === -1 && projRect.x <= dBox.x);
          if (rectsOverlap(projRect, dBox) || (ls.hitsDealt > 0 && tailLeavingDummy)) {
            lsAtk.moveHitConnected = true;
            ls.hitsDealt++;
            ls.hitCooldown = 2;
            const isFinal = ls.hitsDealt >= 18 || p > 0.84 || tailLeavingDummy;
            if (isFinal) ls.hitsDealt = 18;
            applyLsHit(
              {
                damage: isFinal ? 76 : 16,
                chip: 2,
                hitstun: 30,
                blockstun: 14,
                hitstop: isFinal ? 12 : 0,
                pushback: isFinal ? 14.5 : 0.6,
                pullToY: isFinal ? undefined : STAGE.floorY,
                launchY: isFinal ? -16.0 : 0,
                knockdown: isFinal,
                meterGain: 0,
                hitHeight: 'mid',
                isSuper: true,
                isBeamTick: !isFinal,
                isHyperFinish: isFinal,
                quietAudio: !isFinal && (ls.hitsDealt % 2 === 0)
              },
              lsDef.x + (Math.random() - 0.5) * 26,
              STAGE.floorY - 42 - Math.random() * 64,
              isFinal ? ls.finishBanner : ls.banner
            );
            if (isFinal) {
              ls.shutterFlash = 16;
              sound.playCameraShutter(lsAtk.x);
              swapOutfitNow();
              state.hyperFinishTimer = 96;
              state.hyperFinishMax = 96;
              state.hyperBgTimer = Math.max(state.hyperBgTimer, 98);
            }
          }
        }
      } else {
        if (!ls.outfitSwapped) {
          ls.shutterFlash = 14;
          sound.playCameraShutter(lsAtk.x);
          swapOutfitNow();
        }
      }
    }
  } else {
    ls.active = false;
    ls.kind = 0;
  }

  // === ESPECIAIS DO ELENCO (JANERAL, NAMASTREZE, PYX & KARAMELO, MALLIPE, FATIMA, MILLIPE, SINGULARIDADE!) ===
  // No Modo Versus: funcionam 100% pros dois lados, SEM trocar de roupa (mantendo o marcador P1/P2)!
  const rs = state.rosterSuper;
  const rsAtk = (isVersusFight && dummy.state === 'ATTACK' && dummy.currentMove && dummy.currentMove.rosterSuper)
    ? dummy
    : ((hero.state === 'ATTACK' && hero.currentMove && hero.currentMove.rosterSuper) ? hero : null);
  if (rsAtk) {
    const rsDef = rsAtk === hero ? dummy : hero;
    const m = rsAtk.currentMove;
    rs.active = true;
    rs.owner = rsAtk === dummy ? 'p2' : 'p1';
    rs.frame = rsAtk.moveFrame;
    if (rs.shutterFlash > 0) rs.shutterFlash--;

    const dealSuperTick = (dmg, isFinal, hitX, hitY) => {
      rsAtk.moveHitConnected = true;
      rs.hitsDealt++;
      const spec = {
        damage: dmg,
        chip: 4,
        hitstun: 34,
        blockstun: 15,
        hitstop: isFinal ? 12 : 0,
        pushback: isFinal ? 14.5 : 0.6,
        pullToX: isFinal ? undefined : rs.targetX,
        pullToY: isFinal ? undefined : STAGE.floorY,
        launchY: isFinal ? -16.0 : 0,
        knockdown: isFinal,
        meterGain: 0,
        hitHeight: 'mid',
        isSuper: true,
        superCrowdPid: !isFinal ? rs.pid : '',
        isHyperFinish: isFinal,
        quietAudio: !isFinal && rs.pid !== 'MALLIPE' && (rs.hitsDealt % 2 === 0)
      };
      const tag = isFinal ? rs.finishBanner : rs.banner;
      if (isVersusFight) resolveVersusHit(rsAtk, rsDef, spec, hitX, hitY, tag);
      else registerHitOnDummy(spec, hitX, hitY, tag);
      if (isFinal) {
        state.hyperFinishTimer = 96;
        state.hyperFinishMax = 96;
        state.hyperBgTimer = Math.max(state.hyperBgTimer, 98);
      }
    };

    if (rs.pid === 'JANERAL') {
      if (rs.frame >= 20 && rs.frame <= 308 && (rs.frame - 20) % 24 === 0) {
        dealSuperTick(22, false, rs.targetX + (Math.random() - 0.5) * 44, STAGE.floorY - 56);
      } else if (rs.frame === 314) {
        dealSuperTick(100, true, rs.targetX, STAGE.floorY - 64);
        sound.playJaneralBoom(rsAtk.x);
        state.shakeFrames = Math.max(state.shakeFrames, 26);
        state.shakeStrength = Math.max(state.shakeStrength, 12);
        triggerTableShake(1.6, 30);
        if (!rs.outfitSwapped) {
          rs.outfitSwapped = true;
          if (!isVersusFight) rsAtk.outfit = 'farda';
          rs.shutterFlash = 18;
        }
      } else if (rs.frame === 322) {
        sound.playCameraShutter(rsAtk.x);
      }
    } else if (rs.pid === 'NAMASTREZE') {
      if (rs.frame >= 16 && rs.frame <= 94 && rs.frame % 7 === 2) {
        const isFinal = rs.frame === 93;
        dealSuperTick(isFinal ? 90 : 28, isFinal, rs.targetX + (Math.random() - 0.5) * 34, STAGE.floorY - 78);
      }
    } else if (rs.pid === 'PYX_KARAMELO') {
      if (rs.frame === 16) sound.playOpticBeam(rsAtk.x);
      if (rs.frame >= 18 && rs.frame <= 117 && rs.frame % 3 === 0) {
        const isFinal = rs.frame === 117;
        state.shakeFrames = Math.max(state.shakeFrames, 3);
        state.shakeStrength = Math.max(state.shakeStrength, 5.2);
        dealSuperTick(isFinal ? 68 : 10, isFinal, rsDef.x, STAGE.floorY - 96 + (Math.random() - 0.5) * 30);
      }
    } else if (rs.pid === 'MALLIPE') {
      if (rs.frame === 16 || rs.frame === 28 || rs.frame === 40) {
        rsAtk.x = Math.max(STAGE.leftWall + 24, Math.min(STAGE.rightWall - 24, rs.targetX - rs.facing * (76 - (rs.frame - 16) * 0.6)));
        rs.heroX = rsAtk.x;
        dealSuperTick(55, false, rs.targetX, STAGE.floorY - 76);
      }
      if (rs.frame >= 40 && rs.frame < 78) {
        rsDef.stunFrames = Math.max(rsDef.stunFrames, 14);
      }
      if (!rs.outfitSwapped && rs.frame >= 44) {
        rs.outfitSwapped = true;
        if (!isVersusFight) rsAtk.outfit = 'reveal';
        rs.shutterFlash = 16;
        state.shakeFrames = Math.max(state.shakeFrames, 10);
        state.shakeStrength = Math.max(state.shakeStrength, 7);
        sound.playRevealChime('MALLIPE', rsAtk.x);
      }
      if (rs.frame >= 46) {
        rsAtk.x = Math.max(STAGE.leftWall + 64, Math.min(STAGE.rightWall - 64, (rs.heroX + rs.targetX) * 0.5 - rs.facing * 26));
        rs.heroX = rsAtk.x;
      }
      if (rs.frame === 78) {
        dealSuperTick(200, true, rs.targetX, STAGE.floorY - 84);
      }
    } else if (rs.pid === 'FATIMA') {
      if (!rs.outfitSwapped && rs.frame >= m.startup + 12) {
        rs.outfitSwapped = true;
        if (!isVersusFight) rsAtk.outfit = 'reveal';
        rs.shutterFlash = 16;
        state.shakeFrames = Math.max(state.shakeFrames, 10);
        state.shakeStrength = Math.max(state.shakeStrength, 7);
        sound.playRevealChime('FATIMA', rsAtk.x);
      }
      const p = Math.min(1, Math.max(0, (rs.frame - m.startup) / Math.max(1, m.active)));
      const startX = rs.facing === 1 ? -520 : STAGE.width + 80;
      const endX = rs.facing === 1 ? STAGE.width + 140 : -520;
      rs.waveX = startX + (endX - startX) * p;
      if (rs.frame >= m.startup && rs.frame <= m.startup + m.active - 8 && rs.frame % 6 === 0) {
        const isFinal = rs.frame >= m.startup + m.active - 14;
        dealSuperTick(isFinal ? 84 : 20, isFinal, rsDef.x, STAGE.floorY - 76);
      }
    } else if (rs.pid === 'MILLIPE') {
      const p = Math.min(1, Math.max(0, (rs.frame - m.startup) / Math.max(1, m.active)));
      if (rs.frame === m.startup) {
        rs.vanMounted = false;
        rs.vanCrashPlayed = false;
        rs.vanExitSkidPlayed = false;
        rs.heroJumpY = 0;
        sound.playVanHorn(rsAtk.x, rs.facing);
      }
      const startX = rs.facing === 1 ? -240 : STAGE.width + 240;
      const endX = rs.facing === 1 ? STAGE.width + 240 : -240;
      rs.waveX = startX + (endX - startX) * p;
      if (p >= 0.24 && p < 0.42) {
        const jp = (p - 0.24) / 0.18;
        rs.heroJumpY = Math.sin(jp * Math.PI) * 168;
        rsAtk.x = Math.max(STAGE.leftWall + 36, Math.min(STAGE.rightWall - 36, rsAtk.x + (rs.waveX - rsAtk.x) * 0.25));
        if (!rs.outfitSwapped && p >= 0.31) {
          rs.outfitSwapped = true;
          rsAtk.maryActive = false;
          if (!isVersusFight) rsAtk.outfit = 'reveal';
          rs.shutterFlash = 16;
          state.shakeFrames = Math.max(state.shakeFrames, 10);
          state.shakeStrength = Math.max(state.shakeStrength, 7);
          sound.playRevealChime('MILLIPE', rsAtk.x);
        }
      } else if (p >= 0.42) {
        if (!rs.outfitSwapped) {
          rs.outfitSwapped = true;
          rsAtk.maryActive = false;
          if (!isVersusFight) rsAtk.outfit = 'reveal';
          sound.playRevealChime('MILLIPE', rsAtk.x);
        }
        rs.heroJumpY = 0;
        rs.vanMounted = true;
      }
      if (p >= 0.42 && rs.frame <= m.startup + m.active - 8 && rs.frame % 7 === 0) {
        const isFinal = rs.frame >= m.startup + m.active - 15;
        const oppVoiceVan = rsDef.profile ? rsDef.profile.id : 'BIRO';
        if (!rs.vanCrashPlayed) {
          rs.vanCrashPlayed = true;
          sound.playVanCrash(rsDef.x);
          if (oppVoiceVan !== 'BONUS_WALL') sound.playVoice('voice_hurt_heavy', rsDef.x, oppVoiceVan);
        } else if (isFinal) {
          sound.playVanCrash(rsDef.x);
          if (oppVoiceVan !== 'BONUS_WALL') sound.playVoice('voice_ko', rsDef.x, oppVoiceVan);
          if (!rs.vanExitSkidPlayed) {
            rs.vanExitSkidPlayed = true;
            sound.playVanSkid(rsDef.x);
          }
        }
        dealSuperTick(isFinal ? 92 : 24, isFinal, rsDef.x, STAGE.floorY - 78);
        spawnParticle(rs.hitsDealt % 2 === 0 ? 'millipeNotesBurst' : 'millipePaintSplatter', rsDef.x, STAGE.floorY - 82, 0, 0, 148, 0, '#ffd166', 18);
      }
    } else if (rs.pid === 'SINGULARIDADE') {
      const rf = rs.frame;
      const targetHoldX = Math.max(STAGE.leftWall + 96, Math.min(STAGE.rightWall - 96, rsAtk.x + rsAtk.facing * 235));
      if (rf >= 14 && rf < 58) {
        rsDef.x += (targetHoldX - rsDef.x) * 0.12;
        const liftTarget = STAGE.floorY - 72 + Math.sin(rf * 0.25) * 6;
        rsDef.y += (liftTarget - rsDef.y) * 0.16;
        rsDef.vy = 0;
        rsDef.airSuspendFrames = 14;
        if (rf % 9 === 5) {
          dealSuperTick(18, false, rsDef.x, rsDef.y - 80);
          spawnParticle('vfxCosmic', rsDef.x, rsDef.y - 84, 0, 0, 165, 0, '#9d4edd', 20);
        }
      } else if (rf >= 58 && rf < 104) {
        rsDef.x += (targetHoldX - rsDef.x) * 0.14;
        rsDef.y += (STAGE.floorY - 76 - rsDef.y) * 0.16;
        rsDef.vy = 0;
        rsDef.airSuspendFrames = 12;
        if (rf === 58) {
          state.shakeFrames = Math.max(state.shakeFrames, 14);
          state.shakeStrength = Math.max(state.shakeStrength, 8);
          sound.playTeslaZap(rsAtk.x, 0.78);
        }
        if (rf % 6 === 0) {
          dealSuperTick(22, false, rsDef.x, rsDef.y - 84);
          spawnParticle('vfxCosmic', rsDef.x, rsDef.y - 86, 0, 0, 195, 0, '#22e6ff', 18);
        }
      } else if (rf >= 104 && rf < 118) {
        rsDef.vy = 0;
        rsDef.airSuspendFrames = 8;
        const approachX = rsDef.x - rsAtk.facing * 124;
        rsAtk.x += (Math.max(STAGE.leftWall + 56, Math.min(STAGE.rightWall - 56, approachX)) - rsAtk.x) * 0.20;
      } else if (rf === 118) {
        rs.shutterFlash = 16;
        state.hitstop = Math.max(state.hitstop, 8);
        state.shakeFrames = Math.max(state.shakeFrames, 20);
        state.shakeStrength = Math.max(state.shakeStrength, 13);
        sound.playRevealChime('SINGULARIDADE', rsAtk.x);
        dealSuperTick(145, true, rsDef.x, rsDef.y - 86);
        spawnParticle('vfxCosmic', rsDef.x, rsDef.y - 86, 0, 0, 285, 0, '#22e6ff', 30);
      }
    }
  } else {
    if (rs.active) {
      rs.heroJumpY = 0;
      if (rs.outfitSwapped && !isVersusFight) {
        state.cosmicAfterTimer = 360;
      }
    }
    rs.active = false;
    rs.pid = '';
    rs.vanMounted = false;
    rs.heroJumpY = 0;
  }

  // Acabou o Especial -> encerra imediatamente o áudio do Especial (zero acúmulo!) e devolve a BGM!
  const isSuperCinemaActive = Boolean(
    state.opticBeam.active ||
    state.crowdRush.active ||
    state.lulySuper.active ||
    state.rosterSuper.active
  );
  hero.superLocked = isSuperCinemaActive;
  dummy.superLocked = isSuperCinemaActive;
  if (wasSuperCinemaActive && !isSuperCinemaActive) {
    sound.stopSpecialAudio(0.10, true);
  }

  // Burca da Fatima sufocando o Biro estilo Capa do Doutor Estranho (enquanto ela luta em traje afegão!)
  if (state.burkaTrap.active) {
    state.burkaTrap.timer--;
    dummy.guardActive = false;
    dummy.guardCrouching = false;
    dummy.vx *= 0.4;
    if (state.burkaTrap.timer > 0 && state.burkaTrap.timer % 14 === 2) {
      registerHitOnDummy(
        { damage: 16, chip: 2, hitstun: 24, blockstun: 10, hitstop: 0, pushback: 0.4, meterGain: 2, hitHeight: 'mid' },
        dummy.x, dummy.y - 84, 'BURCA!'
      );
    }
    if (state.burkaTrap.timer <= 0) {
      state.burkaTrap.active = false;
      registerHitOnDummy(
        { damage: 28, chip: 4, hitstun: 32, blockstun: 12, hitstop: 6, pushback: 5.5, launchY: -8.5, knockdown: true, meterGain: 4, hitHeight: 'mid' },
        dummy.x, dummy.y - 68, 'SEM AR!'
      );
    }
  }

  // Biro pegando fogo (incenso aceso do Namastreze — chamas cel-shaded + faíscas + dano leve contínuo!)
  if (state.burn.timer > 0) {
    state.burn.timer--;
    if (state.tick % 4 === 0) {
      spawnParticle(
        'dot',
        dummy.x + (Math.random() - 0.5) * 44,
        dummy.y - 30 - Math.random() * 84,
        (Math.random() - 0.5) * 1.4,
        -2.4 - Math.random() * 2.2,
        5 + Math.random() * 4,
        0,
        Math.random() < 0.5 ? '#ff7b1c' : '#ffe85c',
        12
      );
    }
    if (state.burn.timer > 0 && state.burn.timer % 30 === 0 && dummy.hp > 0 && !state.victory.active && !state.finishWindow.active) {
      dummy.hp = Math.max(isInfiniteTrainingActive() ? 1 : 0, dummy.hp - 8);
      dummy.hitFlash = Math.max(dummy.hitFlash, 3);
      state.victory.totalDamage += 8;
      if (!isInfiniteTrainingActive() && dummy.hp <= 0) {
        dummy.koLocked = true;
        queueOrOpenFinishWindow();
      }
    }
  }

  // === 2º PROJÉTIL ATRASADO DO MILLIPE (VIOLÃO <-> PINCEL) + BOTÃO TAG-IN DA MARY ===
  if (state.delayedProj) {
    const dp = state.delayedProj;
    const cancelDelayed = Boolean(
      state.explode.active ||
      state.victory.active ||
      state.roundBreak.active ||
      state.finishWindow.active ||
      !dp.fighter ||
      dp.fighter.state === 'HITSTUN' ||
      dp.fighter.state === 'KNOCKDOWN' ||
      dp.fighter.hp <= 0
    );
    if (cancelDelayed) {
      state.delayedProj = null;
    } else {
      dp.timer--;
      if (dp.timer <= 0) {
        state.delayedProj = null;
        const spec = dp.move.projectile;
        let slot = null;
        for (let pi = 0; pi < PROJECTILE_POOL_SIZE; pi++) {
          if (!projectiles[pi].active) { slot = projectiles[pi]; break; }
        }
        if (!slot) slot = projectiles[0];
        slot.active = true;
        slot.kind = dp.kind;
        slot.setsFire = false;
        slot.socialKind = 0;
        slot.socialSeed = 0;
        slot.label = '';
        slot.owner = dp.fighter.id;
        slot.facing = dp.facing;
        slot.x = dp.x;
        slot.y = dp.y;
        // Cadência limpa (0.94x) para o 2º projétil nunca alcançar nem embolar em cima do 1º!
        slot.vx = dp.facing * (spec.speed * 0.94);
        slot.vy = spec.vy || 0;
        slot.radius = spec.radius;
        slot.damage = spec.damage;
        slot.chip = spec.chip;
        slot.hitstun = spec.hitstun;
        slot.blockstun = spec.blockstun;
        slot.hitstop = spec.hitstop;
        slot.pushback = spec.pushback;
        slot.launchY = spec.launchY || 0;
        slot.colorOuter = spec.colorOuter;
        slot.colorInner = spec.colorInner;
        slot.hitsLeft = spec.hits || 1;
        slot.hitCooldown = 0;
        slot.isSuper = false;
      }
    }
  }
  const maryDockEl = document.getElementById('mary-call-dock');
  const btnMaryEl = document.getElementById('btn-mary-tag');
  if (maryDockEl && btnMaryEl) {
    const explodePromptEl = document.getElementById('explode-prompt');
    const explodeBtnVisible = Boolean(explodePromptEl && !explodePromptEl.hidden);
    const canShowMary = Boolean(
      !(state.versus && state.versus.active) &&
      hero.profile &&
      hero.profile.id === 'MILLIPE' &&
      !titleOpen &&
      !rosterOpen &&
      !continueOpen &&
      state.intro.phase === 'done' &&
      !state.roundBreak.active &&
      !state.victory.active &&
      !state.explode.active &&
      !state.finishWindow.active &&
      !explodeBtnVisible &&
      hero.hp > 0 && !hero.koLocked &&
      dummy && dummy.hp > 0 && !dummy.koLocked &&
      (!hero.maryUsedThisRound || hero.maryActive)
    );
    const wasMaryHidden = maryDockEl.hidden;
    maryDockEl.hidden = !canShowMary;
    if (canShowMary && wasMaryHidden && !hero.maryActive && !hero.maryRingPlayed && !state.paused && state.simFrame > 20) {
      hero.maryRingPlayed = true;
      if (typeof sound.playMaryPhoneRing === 'function') sound.playMaryPhoneRing();
    }
    maryDockEl.classList.toggle('is-active', Boolean(hero.maryActive));
    btnMaryEl.classList.toggle('is-active', Boolean(hero.maryActive));
    btnMaryEl.setAttribute('aria-label', hero.maryActive ? 'Voltar pro Millipe' : 'Atender Mary');
    const lbl = btnMaryEl.querySelector('.mary-tag-label');
    if (lbl) lbl.textContent = hero.maryActive ? 'VOLTAR MILLIPE' : 'ATENDER MARY';
    const imgEl = document.getElementById('mary-tag-img');
    if (imgEl && hero.maryActive && imgEl.getAttribute('src') !== './assets/milipe-closeup.webp') {
      imgEl.setAttribute('src', './assets/milipe-closeup.webp');
    }
  }
  if (state.maryTagCooldown > 0) state.maryTagCooldown--;
  if (state.cosmicAfterTimer > 0) state.cosmicAfterTimer--;
  if (state.meteorFxTimer > 0) state.meteorFxTimer--;
  if (state.combo.hits >= 15 && state.meteorFxTimer <= 0 && !state.victory.active && !state.explode.active) {
    state.meteorFxTimer = 96;
    state.meteorFxMax = 96;
    state.shakeFrames = Math.max(state.shakeFrames, 14);
    state.shakeStrength = Math.max(state.shakeStrength, 8);
    sound.playMeteorRumble(dummy.x);
  }
  if (state.victory && state.victory.active && !state._rainPlayedThisRound) {
    state._rainPlayedThisRound = true;
    state.victoryWeather = '';
  } else if (!state.victory || !state.victory.active) {
    state._rainPlayedThisRound = false;
  }
  if (hero.state === 'DASH' && hero.stateFrame === 1) {
    spawnParticle('vfxDashDust', hero.x - hero.facing * 26, STAGE.floorY - 38, hero.facing * 0.2, 0, 152, 0, '#38e4ff', 22);
  }

  // Esconde o chapéu do Luly enquanto o chapéu voa; ativa traje tradicional afegão da Fatima enquanto a burca está fora!
  let hatFlyingP1 = false;
  let burkaFlyingP1 = state.burkaTrap.active;
  let hatFlyingP2 = false;
  let burkaFlyingP2 = false;
  for (let i = 0; i < PROJECTILE_POOL_SIZE; i++) {
    const pr = projectiles[i];
    if (!pr.active) continue;
    if (pr.owner === dummy.id) {
      if (pr.kind === 'panamaHat') hatFlyingP2 = true;
      if (pr.kind === 'burkaCloak') burkaFlyingP2 = true;
    } else {
      if (pr.kind === 'panamaHat') hatFlyingP1 = true;
      if (pr.kind === 'burkaCloak') burkaFlyingP1 = true;
    }
  }
  hero.hatThrown = hatFlyingP1;
  hero.burkaThrown = burkaFlyingP1;
  if (state.versus && state.versus.active) {
    dummy.hatThrown = hatFlyingP2;
    dummy.burkaThrown = burkaFlyingP2;
  }

  // Clash de projéteis (P1 × P2 no Modo Versus!)
  if (state.versus && state.versus.active) {
    for (let i = 0; i < PROJECTILE_POOL_SIZE; i++) {
      const a = projectiles[i];
      if (!a.active) continue;
      for (let j = i + 1; j < PROJECTILE_POOL_SIZE; j++) {
        const b = projectiles[j];
        if (!b.active || a.owner === b.owner) continue;
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist <= (a.radius + b.radius) * 0.78) {
          const cx = (a.x + b.x) * 0.5;
          const cy = (a.y + b.y) * 0.5;
          spawnImpact(cx, cy, true, a.isSuper || b.isSuper);
          sound.playParry(cx);
          a.hitsLeft--;
          b.hitsLeft--;
          if (a.hitsLeft <= 0) a.active = false;
          if (b.hitsLeft <= 0) b.active = false;
        }
      }
    }
  }

  // Projéteis (Pool fixo — respeita p.owner para funcionar 100% pros dois lados no Versus!)
  for (let i = 0; i < PROJECTILE_POOL_SIZE; i++) {
    const p = projectiles[i];
    if (!p.active) continue;

    p.x += p.vx;
    p.y += p.vy;
    if (p.hitCooldown > 0) p.hitCooldown--;

    if (state.tick % 2 === 0) {
      spawnParticle('dot', p.x - p.facing * p.radius * 0.55, p.y + (Math.random() - 0.5) * p.radius, -p.facing * 1.6, 0, p.isSuper ? 10 : 6, 0, p.colorInner, 9);
    }

    projRect.x = p.x - p.radius;
    projRect.y = p.y - p.radius;
    projRect.w = p.radius * 2;
    projRect.h = p.radius * 2;

    const projOwnerIsP2 = Boolean(state.versus && state.versus.active && p.owner === dummy.id);
    const projAttacker = projOwnerIsP2 ? dummy : hero;
    const projTarget = projOwnerIsP2 ? hero : dummy;

    if (p.hitCooldown <= 0 && rectsOverlap(projRect, projTarget.hurtbox)) {
      projAttacker.moveHitConnected = true;
      const isLastHyperHit = p.isSuper && p.hitsLeft === 1;
      const projHitSpec = {
        damage: p.damage,
        chip: p.chip,
        hitstun: p.hitstun,
        blockstun: p.blockstun,
        hitstop: isLastHyperHit ? 10 : p.hitstop,
        pushback: isLastHyperHit ? 14 : p.pushback,
        launchY: isLastHyperHit ? p.launchY : 0,
        knockdown: isLastHyperHit,
        meterGain: p.isSuper ? 0 : 8,
        hitHeight: 'mid',
        isProjectile: true,
        projKind: p.kind,
        isSuper: p.isSuper,
        isHyperFinish: isLastHyperHit
      };
      const projTag = isLastHyperHit ? projAttacker.profile.rageFinish : p.isSuper ? 'RAJADÃO!!' : projAttacker.profile.specialTag;
      const hitRes = (state.versus && state.versus.active)
        ? resolveVersusHit(projAttacker, projTarget, projHitSpec, p.x, p.y, projTag)
        : registerHitOnDummy(projHitSpec, p.x, p.y, projTag);

      if (isLastHyperHit && !(state.versus && state.versus.active)) {
        state.hyperFinishTimer = 96;
        state.hyperFinishMax = 96;
        state.hyperBgTimer = Math.max(state.hyperBgTimer, 98);
      }

      if (!(state.versus && state.versus.active) && p.kind === 'burkaCloak' && !state.burkaTrap.active && hitRes && !hitRes.blocked) {
        // Burca envolve o Biro inteiro estilo Capa do Doutor Estranho e aperta até cair sem ar!
        state.burkaTrap.active = true;
        state.burkaTrap.timer = state.burkaTrap.maxTimer;
      }

      if (p.setsFire && hitRes && !hitRes.blocked) {
        if (!(state.versus && state.versus.active)) state.burn.timer = 110;
        sound.playBurnIgnite(projTarget.x);
        for (let fi = 0; fi < 10; fi++) {
          const ang = (Math.PI * 2 * fi) / 10 + Math.random() * 0.3;
          spawnParticle('dot', projTarget.x, projTarget.y - 70, Math.cos(ang) * 4.5, Math.sin(ang) * 4.5 - 2.2, 8, 0, fi % 2 === 0 ? '#ff6a1a' : '#ffe85c', 16);
        }
      }

      p.hitsLeft--;
      p.hitCooldown = 4;
      if (p.hitsLeft <= 0) {
        if (p.kind === 'millipeBrush') {
          spawnParticle('millipePaintSplatter', p.x, p.y, 0, 0, 164, 0, '#d62839', 20);
        } else if (p.kind === 'millipeGuitar') {
          spawnParticle('millipeNotesBurst', p.x, p.y, 0, 0, 168, 0, '#ffd166', 22);
        } else if (p.kind === 'maryTeacup') {
          spawnParticle('maryTeaShatter', p.x, p.y, 0, 0, 164, 0, '#f7c33c', 20);
        } else if (p.kind === 'maryChampagne') {
          spawnParticle('maryChampagneBurst', p.x, p.y, 0, 0, 174, 0, '#fff8d6', 22);
        } else if (p.kind === 'burkaCloak' || p.kind === 'janeralBubble') {
          spawnParticle('vfxMagicBlue', p.x, p.y, 0, 0, 156, 0, '#4784e0', 20);
        } else if (p.kind === 'discoBall') {
          spawnParticle('vfxMagicPurple', p.x, p.y, 0, 0, 162, 0, '#9d4edd', 20);
        } else if (p.setsFire || p.kind === 'star') {
          spawnParticle('vfxMagicFire', p.x, p.y, 0, 0, 158, 0, '#ff6a1a', 20);
        } else {
          // Dissipação clássica Capcom em anel de nuvens vermelhas com contorno escuro ao bater no Biro!
          spawnParticle('starBurst', p.x, p.y, 0, 0, p.isSuper ? 1.35 : 1.08, 0, '#e52432', 22);
        }
        p.active = false;
        continue;
      }
    }

    if (p.y > STAGE.floorY - 6) {
      // Estrela aérea / Violão / Pincel aéreo se dissipam no chão com seu VFX próprio!
      if (p.kind === 'millipeBrush') {
        spawnParticle('millipePaintSplatter', p.x, STAGE.floorY - 18, 0, 0, 148, 0, '#d62839', 18);
      } else if (p.kind === 'millipeGuitar') {
        spawnParticle('millipeNotesBurst', p.x, STAGE.floorY - 18, 0, 0, 152, 0, '#ffd166', 18);
      } else {
        spawnParticle('starBurst', p.x, STAGE.floorY - 14, 0, 0, 0.86, 0, '#e52432', 18);
      }
      p.active = false;
    } else if (p.x < -90 || p.x > STAGE.width + 90) {
      p.active = false;
    }
  }

  // Checagem de K.O. / Double K.O. do Modo Versus 2P (Melhor de 3!)
  if (state.versus && state.versus.active && !state.roundBreak.active && !state.victory.active) {
    const p1Dead = hero.hp <= 0;
    const p2Dead = dummy.hp <= 0;
    if (p1Dead && p2Dead) {
      triggerRoundBreak('draw', 'DOUBLE K.O.!!');
    } else if (p2Dead) {
      triggerRoundBreak('p1', `P1 • ${hero.profile ? hero.profile.shortName : 'P1'} K.O.!!`);
    } else if (p1Dead) {
      triggerRoundBreak('p2', `P2 • ${dummy.profile ? dummy.profile.shortName : 'P2'} K.O.!!`);
    }
  }
}

// =========================================================
// LOOP PRINCIPAL COM VISIBILITY PAUSE (ZERO CONSUMO EM BACKGROUND)
// =========================================================
let rafId = null;
let lastTime = performance.now();
let accumulator = 0;
let fpsFrames = 0;
let fpsTimer = performance.now();
let recBlitFrameFn = null;

function loop(now) {
  rafId = requestAnimationFrame(loop);
  if (document.hidden) return;

  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;

  if (!state.paused) {
    accumulator += dt;
    while (accumulator >= STEP) {
      stepSimulation();
      accumulator -= STEP;
    }
  } else {
    accumulator = 0;
  }

  renderer.render(state);
  if (recBlitFrameFn) recBlitFrameFn(now);

  fpsFrames++;
  if (now - fpsTimer >= 500) {
    state.fps = Math.round((fpsFrames * 1000) / (now - fpsTimer));
    fpsFrames = 0;
    fpsTimer = now;
  }
}

document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    sound.pauseBgm();
    if (splashAudio && !splashAudio.paused) {
      try { splashAudio.pause(); } catch (_) {}
    }
  } else {
    lastTime = performance.now();
    accumulator = 0;
    if (splashOpen && splashStage === 'playing' && splashAudio && sound.enabled && !splashAudio.ended) {
      try { const p = splashAudio.play(); if (p && p.catch) p.catch(() => {}); } catch (_) {}
    } else if (sound.ctx && sound.enabled && !splashOpen) {
      sound.resumeBgm();
    }
  }
});

// Garante destravar AudioContext + BGM aleatória + voz de abertura no primeiro toque/tecla
const unlockOnFirstGesture = () => {
  if (sound.enabled) sound.unlock({ startBgm: !splashOpen });
};
window.addEventListener('pointerdown', unlockOnFirstGesture, { passive: true });
window.addEventListener('touchstart', unlockOnFirstGesture, { passive: true });
window.addEventListener('keydown', unlockOnFirstGesture, { passive: true });

// Detecta onde o jogo abriu: mouse/teclado (desktop) mostra a dica de teclado; celular/tablet touch não.
(function setupInputHint() {
  const root = document.documentElement;
  const desktop = window.matchMedia('(hover: hover) and (pointer: fine)').matches && !(navigator.maxTouchPoints > 1 && window.matchMedia('(pointer: coarse)').matches);
  root.classList.toggle('is-desktop-input', desktop);
  const status = document.getElementById('ih-pad-status');
  const statusLive = document.getElementById('ih-pad-status-live');
  const setStatus = (detail) => {
    const count = detail && typeof detail.count === 'number'
      ? detail.count
      : (detail && detail.connected ? 1 : 0);
    const id = detail && detail.id ? String(detail.id).split('(')[0].trim() : '';
    const msg = count >= 2
      ? `✔ ${count} CONTROLES PLUGADOS! P1 = Controle 1 • P2 = Controle 2`
      : count === 1
        ? `✔ 1 CONTROLE (${id || 'Gamepad'}) • Versus: P1 Teclado + P2 Controle!`
        : 'Plugue 1 ou 2 controles USB/Bluetooth e aperte qualquer botão.';
    if (status) status.textContent = msg;
    if (statusLive) statusLive.textContent = msg;
    if (titleControlsSub) {
      titleControlsSub.textContent = count >= 2
        ? `${count} CONTROLES PRONTOS • REMAPEAR BOTÕES P1/P2`
        : count === 1
          ? '1 CONTROLE DETECTADO • P1 TECLADO + P2 CONTROLE'
          : 'VER BOTÕES P1/P2 • CONFIGURAR GAMEPAD E TECLADO';
    }
  };
  window.addEventListener('bpr-gamepad', (e) => {
    setStatus(e.detail || {});
    if (typeof renderControlsModal === 'function' && controlsOpen) renderControlsModal();
    if (typeof syncVersusPickBarUI === 'function' && rosterOpen && versusPick.active) syncVersusPickBarUI();
    if (typeof updateSplashPromptCopy === 'function') updateSplashPromptCopy();
  });
  if (input && typeof input.getConnectedGamepads === 'function') {
    const pads = input.getConnectedGamepads();
    if (pads.length > 0) {
      root.classList.add('has-gamepad');
      setStatus({ connected: true, count: pads.length, id: pads[0].id });
    }
  }
})();

// =========================================================
// MODAL CONTROLES & GAMEPAD (MESMO PC • 1P / 2P • REMAPEÁVEL)
// =========================================================
const controlsUiState = {
  player: 'p1', // 'p1' | 'p2'
  device: 'gamepad', // 'gamepad' | 'keyboard'
  listeningAction: ''
};
let ctrlLiveClearTimer = 0;

function formatSourceLabel(src) {
  if (src === 'kb_left') return 'TECLADO ESQ';
  if (src === 'kb_right') return 'TECLADO DIR';
  if (src === 'gp0') return 'CONTROLE 1';
  if (src === 'gp1') return 'CONTROLE 2';
  return 'AUTO';
}

function renderControlsModal() {
  if (!controlsModal || !input) return;
  const cfg = input.getControlsConfig();
  const assign = input.getActiveAssignment(true);

  if (ctrlP1SourceVal) ctrlP1SourceVal.textContent = formatSourceLabel(cfg.p1Source);
  if (ctrlP2SourceVal) ctrlP2SourceVal.textContent = formatSourceLabel(cfg.p2Source);
  if (ctrlP1DeviceLabel) ctrlP1DeviceLabel.textContent = assign.p1Summary;
  if (ctrlP2DeviceLabel) ctrlP2DeviceLabel.textContent = assign.p2Summary;

  if (ctrlPadsSummary) {
    const n = assign.connectedPads.length;
    if (n === 0) {
      ctrlPadsSummary.textContent = '0 CONTROLES PLUGADOS • APERTE UM BOTÃO NO GAMEPAD PRA ATIVAR';
    } else {
      const names = assign.connectedPads.map((p, idx) => `C${idx + 1}: ${p.shortName}`).join(' • ');
      ctrlPadsSummary.textContent = `${n} CONTROLE${n > 1 ? 'S' : ''} ATIVO${n > 1 ? 'S' : ''} — ${names}`;
    }
  }

  controlsModal.querySelectorAll('[data-ctrl-player]').forEach((btn) => {
    const on = btn.dataset.ctrlPlayer === controlsUiState.player;
    btn.classList.toggle('is-active', on);
    btn.setAttribute('aria-selected', String(on));
  });
  controlsModal.querySelectorAll('[data-ctrl-dev]').forEach((btn) => {
    const on = btn.dataset.ctrlDev === controlsUiState.device;
    btn.classList.toggle('is-active', on);
    btn.setAttribute('aria-selected', String(on));
  });

  if (ctrlMoveSummary) {
    if (controlsUiState.device === 'gamepad') {
      ctrlMoveSummary.innerHTML = '<strong>MOVER (GAMEPAD):</strong> <span>D-PAD ou ANALÓGICO ESQ (← → ↑ ↓) · 2× →/← CORRIDA · START PAUSA</span>';
    } else if (controlsUiState.player === 'p1') {
      ctrlMoveSummary.innerHTML = '<strong>MOVER (P1 TECLADO):</strong> <span>W A S D (↑ ← ↓ →) · 2× A/D CORRIDA · Y MARY</span>';
    } else {
      ctrlMoveSummary.innerHTML = '<strong>MOVER (P2 TECLADO):</strong> <span>SETAS (↑ ← ↓ →) · 2× ←/→ CORRIDA · NOTEBOOK SEM NUMPAD: N M , / H B . /</span>';
    }
  }

  if (ctrlRebindStatus) {
    if (controlsUiState.listeningAction) {
      const actMeta = BINDABLE_ACTIONS.find((a) => a.id === controlsUiState.listeningAction);
      const devWord = controlsUiState.device === 'gamepad' ? 'BOTÃO NO GAMEPAD' : 'TECLA NO TECLADO';
      ctrlRebindStatus.textContent = `APERTE O NOVO ${devWord} PARA "${actMeta ? actMeta.name : controlsUiState.listeningAction}" (ESC CANCELA)`;
      ctrlRebindStatus.hidden = false;
    } else {
      ctrlRebindStatus.hidden = true;
    }
  }

  if (ctrlBindingsGrid) {
    ctrlBindingsGrid.innerHTML = '';
    const map = cfg[controlsUiState.player][controlsUiState.device];
    for (let i = 0; i < BINDABLE_ACTIONS.length; i++) {
      const act = BINDABLE_ACTIONS[i];
      const val = map[act.id];
      const isListening = controlsUiState.listeningAction === act.id;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `ctrl-bind-btn${isListening ? ' is-listening' : ''}`;
      const keyLabel = isListening
        ? 'APERTE...'
        : (controlsUiState.device === 'gamepad' ? formatGamepadButtonLabel(val) : formatKeyLabel(val));
      btn.innerHTML = `<span class="ctrl-bind-action">${act.name}</span><span class="ctrl-bind-desc">${act.desc}</span><span class="ctrl-bind-key">${keyLabel}</span>`;
      btn.addEventListener('click', () => {
        sound.unlock();
        if (input.isRebinding()) input.cancelRebind();
        controlsUiState.listeningAction = act.id;
        renderControlsModal();
        sound.playUiCursor();
        input.startRebind(controlsUiState.player, controlsUiState.device, act.id, () => {
          controlsUiState.listeningAction = '';
          renderControlsModal();
          if (rosterOpen && versusPick.active) syncVersusPickBarUI();
        });
      });
      ctrlBindingsGrid.appendChild(btn);
    }
  }
}

function setControlsOpen(open) {
  controlsOpen = Boolean(open);
  if (!controlsOpen && input && input.isRebinding()) {
    input.cancelRebind();
    controlsUiState.listeningAction = '';
  }
  if (controlsModal) controlsModal.hidden = !controlsOpen;
  if (controlsOpen) {
    if (hudEditor && hudEditor.editing) hudEditor.cancel();
    // Se tiver gamepad conectado, abre na aba GAMEPAD; senão, na aba TECLADO!
    const pads = input ? input.getConnectedGamepads() : [];
    controlsUiState.device = pads.length > 0 ? 'gamepad' : 'keyboard';
    renderControlsModal();
  }
  syncPausedState();
  if (controlsOpen) requestAnimationFrame(() => focusPrimaryInModal(controlsModal));
}

if (input) {
  input.onLiveInput = ({ player, label }) => {
    if (!controlsOpen || !ctrlLiveTest) return;
    ctrlLiveTest.textContent = `${player.toUpperCase()} ATIVO: ${label}`;
    ctrlLiveTest.classList.add('is-flash');
    if (ctrlLiveClearTimer) window.clearTimeout(ctrlLiveClearTimer);
    ctrlLiveClearTimer = window.setTimeout(() => {
      if (ctrlLiveTest) ctrlLiveTest.classList.remove('is-flash');
    }, 360);
  };
}

if (controlsModal) {
  controlsModal.querySelectorAll('[data-ctrl-player]').forEach((btn) => {
    btn.addEventListener('click', () => {
      sound.unlock();
      if (input.isRebinding()) input.cancelRebind();
      controlsUiState.listeningAction = '';
      controlsUiState.player = btn.dataset.ctrlPlayer === 'p2' ? 'p2' : 'p1';
      sound.playUiCursor();
      renderControlsModal();
    });
  });
  controlsModal.querySelectorAll('[data-ctrl-dev]').forEach((btn) => {
    btn.addEventListener('click', () => {
      sound.unlock();
      if (input.isRebinding()) input.cancelRebind();
      controlsUiState.listeningAction = '';
      controlsUiState.device = btn.dataset.ctrlDev === 'keyboard' ? 'keyboard' : 'gamepad';
      sound.playUiCursor();
      renderControlsModal();
    });
  });
  controlsModal.addEventListener('click', (e) => {
    if (e.target === controlsModal) {
      sound.playUiCursor();
      setControlsOpen(false);
    }
  });
}
if (btnCtrlP1Source) {
  btnCtrlP1Source.addEventListener('click', () => {
    sound.unlock();
    input.cyclePlayerSource('p1');
    sound.playUiCursor();
    renderControlsModal();
    if (rosterOpen && versusPick.active) syncVersusPickBarUI();
  });
}
if (btnCtrlP2Source) {
  btnCtrlP2Source.addEventListener('click', () => {
    sound.unlock();
    input.cyclePlayerSource('p2');
    sound.playUiCursor();
    renderControlsModal();
    if (rosterOpen && versusPick.active) syncVersusPickBarUI();
  });
}
if (btnCtrlSwap) {
  btnCtrlSwap.addEventListener('click', () => {
    sound.unlock();
    input.swapPlayers();
    sound.playUiConfirm();
    renderControlsModal();
    if (rosterOpen && versusPick.active) syncVersusPickBarUI();
  });
}
if (btnControlsReset) {
  btnControlsReset.addEventListener('click', () => {
    sound.unlock();
    if (input.isRebinding()) input.cancelRebind();
    controlsUiState.listeningAction = '';
    input.resetControlsConfig();
    sound.playUiConfirm();
    renderControlsModal();
    if (rosterOpen && versusPick.active) syncVersusPickBarUI();
  });
}
if (btnControlsClose) {
  btnControlsClose.addEventListener('click', () => {
    sound.unlock();
    sound.playUiConfirm();
    setControlsOpen(false);
  });
}
if (btnTitleControls) {
  btnTitleControls.addEventListener('click', () => {
    sound.unlock();
    sound.playUiConfirm();
    setControlsOpen(true);
  });
}
if (btnPauseControls) {
  btnPauseControls.addEventListener('click', () => {
    sound.unlock();
    setPauseOpen(false);
    setControlsOpen(true);
    sound.playUiCursor();
  });
}
if (btnRosterControls) {
  btnRosterControls.addEventListener('click', () => {
    sound.unlock();
    setControlsOpen(true);
    sound.playUiCursor();
  });
}

// =========================================================
// TELA INICIAL ARCADE: PORTÃO CLIQUE -> WARP + BOLINHAS + METEOROS + RAIOS THOR
// =========================================================
const SPLASH_AUDIO_OFFSET = 4.05;
const splashLogoSvg = new Image();
splashLogoSvg._ready = false;
splashLogoSvg.onload = () => { splashLogoSvg._ready = true; };
splashLogoSvg.src = './assets/logo-bora-pra-rua.webp?v=0.55.0';

const splashVfxImg = new Image();
splashVfxImg._ready = false;
splashVfxImg.onload = () => { splashVfxImg._ready = true; };
splashVfxImg.src = './assets/sprites/logo-vfx-sheet.webp';

const splashLightningImg = new Image();
splashLightningImg._ready = false;
splashLightningImg.onload = () => { splashLightningImg._ready = true; };
const splashBlueBgImg = new Image();
splashBlueBgImg.src = './assets/vfx/raios-fundo-azul.webp';
const rosterMeteorImg = new Image();
rosterMeteorImg.src = './assets/vfx/meteoros-crateras-4x4.webp';
splashLightningImg.src = './assets/vfx/raios-especial-4x4.webp';
let splashLastZipAt = 0;
let splashThunderPlayed = false;

// Sequência da camada de VFX aditivo (4x4) por cima do Logo SVG estático (clímax 2.42s)
const SPLASH_VFX_INTRO_SEQ = [
  [0.45, 5], [0.65, 6], [0.85, 7], [1.05, 8],
  [1.30, 9], [1.55, 10], [1.80, 11], [2.05, 12],
  [2.20, 0],
  [2.42, 1], [2.56, 2], [2.72, 3]
];
const SPLASH_VFX_LOOP_SEQ = [4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];

// Pools Zero-GC de estrelas warp, bolinhas P&B, meteoros e raios estilo Thor
const SPLASH_STAR_COLORS = ['#F6F7F2', '#7ce8ff', '#ffe89e', '#b9d6ff'];
const splashStars = Array.from({ length: 72 }, (_, i) => ({
  angle: ((i * 2.399963) % (Math.PI * 2)),
  dist: 0.05 + ((i * 17) % 100) / 100,
  prevDist: 0.05,
  speed: 0.65 + (i % 7) * 0.14,
  w: 1 + (i % 3) * 0.7,
  col: SPLASH_STAR_COLORS[i % SPLASH_STAR_COLORS.length]
}));
const splashOrbs = Array.from({ length: 44 }, (_, i) => ({
  angle: ((i * 2.399963 + 0.77) % (Math.PI * 2)),
  dist: 0.04 + ((i * 23) % 100) / 100,
  speed: 0.55 + (i % 6) * 0.14,
  isWhite: i % 2 === 0,
  sizeMul: i % 5 === 0 ? 2.15 : (i % 3 === 0 ? 1.35 : 0.75)
}));
const splashMeteors = Array.from({ length: 12 }, (_, i) => ({
  angle: ((i * 2.094 + 0.41) % (Math.PI * 2)),
  dist: 0.08 + (i / 12) * 0.95,
  speed: 0.45 + (i % 5) * 0.12,
  rot: i * 0.8,
  spin: (i % 2 === 0 ? 1 : -1) * (0.04 + (i % 4) * 0.02),
  warm: i % 3 !== 0
}));
const splashBolts = Array.from({ length: 6 }, () => ({
  life: 0,
  maxLife: 12,
  angle: 0,
  len: 180,
  seed: 1,
  color: '#5ce8ff'
}));

let splashStage = 'loading'; // 'loading' -> 'gate' -> 'playing' -> 'done'
let splashAudio = null;
let splashRafId = 0;
let splashClockStart = 0;
let splashPlayedAt = 0;
let splashLastElapsed = 0;
let splashDropFired = false;
let splashClimaxFired = false;
let splashShakeUntil = 0;
let splashShockRing = 0;
let splashBoltTick = 0;
let splashCanvasCssW = 0;
let splashCanvasCssH = 0;

function spawnThorBolt(angle, len, color = '#5ce8ff') {
  for (let i = 0; i < splashBolts.length; i++) {
    const b = splashBolts[i];
    if (b.life <= 0) {
      b.life = 11 + ((Math.random() * 5) | 0);
      b.maxLife = b.life;
      b.angle = angle;
      b.len = len;
      b.seed = Math.random() * 100;
      b.color = color;
      return;
    }
  }
}

function drawThorBolt(ctx, cx, cy, b) {
  const alpha = Math.max(0, b.life / b.maxLife);
  const segs = 7;
  const step = b.len / segs;
  const dx = Math.cos(b.angle);
  const dy = Math.sin(b.angle);
  const nx = -dy;
  const ny = dx;

  const tracePath = (jitterMul) => {
    ctx.beginPath();
    ctx.moveTo(cx + dx * 28, cy + dy * 28);
    let bx = cx;
    let by = cy;
    let branchX = 0;
    let branchY = 0;
    for (let s = 1; s <= segs; s++) {
      const jit = s === segs ? 0 : Math.sin(b.seed * 7.3 + s * 4.1 + b.life * 0.9) * 26 * jitterMul;
      const px = cx + dx * (28 + s * step) + nx * jit;
      const py = cy + dy * (28 + s * step) + ny * jit;
      ctx.lineTo(px, py);
      if (s === 3) {
        branchX = px;
        branchY = py;
      }
      bx = px;
      by = py;
    }
    if (branchX || branchY) {
      const ang2 = b.angle + (b.seed % 2 > 1 ? 0.52 : -0.52);
      ctx.moveTo(branchX, branchY);
      ctx.lineTo(branchX + Math.cos(ang2) * b.len * 0.24, branchY + Math.sin(ang2) * b.len * 0.24);
      ctx.lineTo(branchX + Math.cos(ang2 - 0.25) * b.len * 0.42, branchY + Math.sin(ang2 - 0.25) * b.len * 0.42);
    }
    return { bx, by };
  };

  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.globalAlpha = alpha * 0.62;
  ctx.strokeStyle = b.color;
  ctx.lineWidth = 7.5;
  tracePath(1);
  ctx.stroke();

  ctx.globalAlpha = alpha;
  ctx.strokeStyle = '#F6F7F2';
  ctx.lineWidth = 2.4;
  tracePath(1);
  ctx.stroke();
  ctx.restore();
}

function updateSplashPromptCopy() {
  const isTouch = window.matchMedia('(pointer: coarse)').matches || (navigator.maxTouchPoints || 0) > 0;
  if (splashGateLabel) splashGateLabel.textContent = 'TOQUE';
  if (!splashStartLabel || !splashStartSub) return;
  const hasPad = document.documentElement.classList.contains('has-gamepad');
  if (hasPad) {
    splashStartLabel.textContent = 'APERTE COMEÇAR';
    splashStartSub.textContent = 'CONTROLE DETECTADO • OU APERTE A';
  } else if (isTouch) {
    splashStartLabel.textContent = 'TOQUE NA TELA';
    splashStartSub.textContent = 'PARA CONTINUAR';
  } else {
    splashStartLabel.textContent = 'TOQUE NA TELA';
    splashStartSub.textContent = 'OU APERTE ENTER';
  }
}

function triggerSplashFlash() {
  if (!splashFlash || state.reduceFlash) return;
  splashFlash.classList.add('is-on');
  window.setTimeout(() => {
    if (splashFlash) splashFlash.classList.remove('is-on');
  }, 95);
}

function renderSplashFrame() {
  if (!splashOpen) {
    splashRafId = 0;
    return;
  }
  const now = performance.now();
  const isPlaying = splashStage === 'playing';

  let elapsed = 0;
  if (isPlaying) {
    const audioRunning = Boolean(
      splashAudio && !splashAudio.paused && !splashAudio.ended && splashAudio.currentTime >= SPLASH_AUDIO_OFFSET - 0.15
    );
    if (audioRunning) {
      elapsed = Math.max(0, splashAudio.currentTime - SPLASH_AUDIO_OFFSET);
      splashLastElapsed = elapsed;
    } else {
      elapsed = Math.max(splashLastElapsed, (now - splashClockStart) / 1000);
    }
  }

  let vfxCell = -1;
  let isClimaxPeak = false;
  let isLoopPhase = false;
  if (isPlaying) {
    if (elapsed >= 2.88) {
      isLoopPhase = true;
      const loopIdx = Math.floor((elapsed - 2.88) / 0.105) % SPLASH_VFX_LOOP_SEQ.length;
      vfxCell = SPLASH_VFX_LOOP_SEQ[loopIdx];
    } else {
      for (let i = SPLASH_VFX_INTRO_SEQ.length - 1; i >= 0; i--) {
        if (elapsed >= SPLASH_VFX_INTRO_SEQ[i][0]) {
          vfxCell = SPLASH_VFX_INTRO_SEQ[i][1];
          break;
        }
      }
      isClimaxPeak = elapsed >= 2.42 && elapsed < 2.65;
    }
    if (elapsed >= 0.95 && !splashDropFired) {
      splashDropFired = true;
      splashShakeUntil = now + 180;
      for (let k = 0; k < 3; k++) {
        spawnThorBolt(Math.random() * Math.PI * 2, 240 + Math.random() * 120, k % 2 === 0 ? '#5ce8ff' : '#d678ff');
      }
    }
    if (elapsed >= 2.42 && !splashClimaxFired) {
      splashClimaxFired = true;
      splashShakeUntil = now + 320;
      splashShockRing = 1;
      triggerSplashFlash();
      for (let k = 0; k < 6; k++) {
        spawnThorBolt((k * Math.PI) / 3 + (Math.random() - 0.5) * 0.3, 320 + Math.random() * 140, k % 2 === 0 ? '#5ce8ff' : '#d678ff');
      }
      if (splashCtaWrap) {
        splashCtaWrap.hidden = false;
        splashCtaWrap.classList.add('is-ready');
      }
    }
  }

  if (splashCanvas) {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const cssW = Math.max(1, window.innerWidth || 800);
    const cssH = Math.max(1, window.innerHeight || 600);
    if (cssW !== splashCanvasCssW || cssH !== splashCanvasCssH) {
      splashCanvasCssW = cssW;
      splashCanvasCssH = cssH;
      splashCanvas.width = Math.floor(cssW * dpr);
      splashCanvas.height = Math.floor(cssH * dpr);
    }

    const sctx = splashCanvas.getContext('2d');
    const w = splashCanvas.width;
    const h = splashCanvas.height;
    const cx = w * 0.5;
    const cy = h * (isPlaying ? 0.485 : 0.50);
    const maxR = Math.hypot(w, h) * 0.56;
    const minDim = Math.min(w, h);

    // 1. Antes do clique: fundo estrelado calmo (sem raios/flashes).
    // Após o clique: fundo de raios azuis (~0.084s / ~12fps, metade da velocidade)
    // + camada invertida (flip X/Y + frame defasado) a 50% de transparência para quebrar repetição!
    if (isPlaying && !state.reduceFlash && splashBlueBgImg.complete && splashBlueBgImg.naturalWidth > 0) {
      const bf = Math.floor((now / 84) % 16);
      const bcw = splashBlueBgImg.naturalWidth / 4;
      const bch = splashBlueBgImg.naturalHeight / 4;
      const padX = bcw * 0.06;
      const padY = bch * 0.06;
      const sw = bcw - padX * 2;
      const sh = bch - padY * 2;
      sctx.drawImage(
        splashBlueBgImg,
        (bf % 4) * bcw + padX, ((bf / 4) | 0) * bch + padY,
        sw, sh,
        -w * 0.04, -h * 0.04, w * 1.08, h * 1.08
      );
      const bf2 = (bf + 7) % 16;
      sctx.save();
      sctx.globalCompositeOperation = 'screen';
      sctx.globalAlpha = 0.5;
      sctx.translate(w, h);
      sctx.scale(-1, -1);
      sctx.drawImage(
        splashBlueBgImg,
        (bf2 % 4) * bcw + padX, ((bf2 / 4) | 0) * bch + padY,
        sw, sh,
        -w * 0.04, -h * 0.04, w * 1.08, h * 1.08
      );
      sctx.restore();
    } else {
      const bgGrad = sctx.createRadialGradient(cx, cy, minDim * 0.04, cx, cy, maxR);
      bgGrad.addColorStop(0, isPlaying ? '#1b388c' : '#101d4b');
      bgGrad.addColorStop(0.52, '#09112c');
      bgGrad.addColorStop(1, '#040714');
      sctx.fillStyle = bgGrad;
      sctx.fillRect(0, 0, w, h);
    }

    // 2. Poeira celestial / Estrelas em Velocidade da Luz (Warp Speed!)
    const warp = !isPlaying ? 0.18 : (elapsed < 2.45 ? 2.25 : 1.15);
    for (let i = 0; i < splashStars.length; i++) {
      const st = splashStars[i];
      st.prevDist = st.dist;
      st.dist += (0.011 + st.dist * 0.055) * st.speed * warp;
      if (st.dist > 1.18) {
        st.dist = 0.02 + Math.random() * 0.05;
        st.prevDist = st.dist;
        st.angle = Math.random() * Math.PI * 2;
      }
      const r0 = Math.max(0.01, st.prevDist - (isPlaying ? 0.03 * warp : 0.005)) * maxR;
      const r1 = st.dist * maxR;
      const cosA = Math.cos(st.angle);
      const sinA = Math.sin(st.angle);
      sctx.strokeStyle = st.col;
      sctx.globalAlpha = Math.min(0.95, 0.25 + st.dist * 0.75);
      sctx.lineWidth = st.w * (0.7 + st.dist * 0.9) * dpr;
      sctx.beginPath();
      sctx.moveTo(cx + cosA * r0, cy + sinA * r0);
      sctx.lineTo(cx + cosA * r1, cy + sinA * r1);
      sctx.stroke();
    }
    sctx.globalAlpha = 1;

    // 2b. Bolinhas brancas e pretas (Kirby Krackle) em profundidade radial
    for (let i = 0; i < splashOrbs.length; i++) {
      const orb = splashOrbs[i];
      orb.dist += (0.009 + orb.dist * 0.048) * orb.speed * warp;
      if (orb.dist > 1.22) {
        orb.dist = 0.02 + Math.random() * 0.05;
        orb.angle = Math.random() * Math.PI * 2;
      }
      const or = orb.dist * maxR;
      const ox = cx + Math.cos(orb.angle) * or;
      const oy = cy + Math.sin(orb.angle) * or;
      const radius = (1.6 + orb.dist * orb.dist * 15) * orb.sizeMul * (minDim / 720);
      sctx.globalAlpha = Math.min(0.92, 0.22 + orb.dist * 0.72);
      sctx.beginPath();
      sctx.arc(ox, oy, radius, 0, Math.PI * 2);
      if (orb.isWhite) {
        sctx.fillStyle = '#f5f9ff';
        sctx.fill();
      } else {
        sctx.fillStyle = '#03050d';
        sctx.fill();
        sctx.strokeStyle = 'rgba(140, 215, 255, 0.34)';
        sctx.lineWidth = Math.max(1, 1.3 * dpr);
        sctx.stroke();
      }
    }
    sctx.globalAlpha = 1;

    if (isPlaying) {
      // 3. Pequenos meteoros interestelares crescendo do centro até a borda em tamanho real
      for (let i = 0; i < splashMeteors.length; i++) {
        const m = splashMeteors[i];
        m.dist += (0.008 + m.dist * 0.042) * m.speed * (elapsed < 2.45 ? 1.55 : 1.0);
        m.rot += m.spin;
        if (m.dist > 1.2) {
          m.dist = 0.03 + Math.random() * 0.04;
          m.angle = Math.random() * Math.PI * 2;
        }
        const mr = m.dist * maxR;
        const mx = cx + Math.cos(m.angle) * mr;
        const my = cy + Math.sin(m.angle) * mr;
        const size = (2.2 + m.dist * m.dist * 24) * (minDim / 640);
        const tail = size * (2.6 + m.dist * 2.4);
        const cosA = Math.cos(m.angle);
        const sinA = Math.sin(m.angle);

        // Cauda de plasma apontando para trás (para o centro)
        sctx.save();
        sctx.globalAlpha = Math.min(0.75, 0.2 + m.dist * 0.6);
        sctx.fillStyle = m.warm ? '#ff9436' : '#4ee2ff';
        sctx.beginPath();
        sctx.moveTo(mx - sinA * size * 0.65, my + cosA * size * 0.65);
        sctx.lineTo(mx - cosA * tail, my - sinA * tail);
        sctx.lineTo(mx + sinA * size * 0.65, my - cosA * size * 0.65);
        sctx.closePath();
        sctx.fill();

        // Rocha irregular facetada
        sctx.globalAlpha = Math.min(1, 0.45 + m.dist * 0.6);
        sctx.translate(mx, my);
        sctx.rotate(m.rot);
        sctx.fillStyle = '#332b45';
        sctx.beginPath();
        for (let v = 0; v < 6; v++) {
          const a = (v * Math.PI) / 3;
          const rad = size * (v % 2 === 0 ? 1.05 : 0.74);
          const vx = Math.cos(a) * rad;
          const vy = Math.sin(a) * rad;
          if (v === 0) sctx.moveTo(vx, vy);
          else sctx.lineTo(vx, vy);
        }
        sctx.closePath();
        sctx.fill();
        sctx.fillStyle = m.warm ? '#ffc875' : '#9ceeff';
        sctx.beginPath();
        sctx.arc(-size * 0.25, -size * 0.25, size * 0.34, 0, Math.PI * 2);
        sctx.fill();
        sctx.restore();
      }

      const logoSize = Math.min(w * 0.86, h * 0.62, 560 * dpr);

      // Onda de choque no clímax
      if (splashShockRing > 0) {
        sctx.save();
        sctx.strokeStyle = '#7ce8ff';
        sctx.globalAlpha = Math.max(0, 1 - splashShockRing * 0.04) * 0.8;
        sctx.lineWidth = 6 * dpr;
        sctx.beginPath();
        sctx.arc(cx, cy, logoSize * 0.25 + splashShockRing * 22 * dpr, 0, Math.PI * 2);
        sctx.stroke();
        sctx.restore();
        splashShockRing++;
        if (splashShockRing > 25) splashShockRing = 0;
      }

      // 5. Raios estilo Marvel vs. Street Fighter (folha 4×2 aditiva + trovão leve e zips elétricos!)
      splashBoltTick++;
      if (!state.reduceFlash && splashLightningImg._ready && splashLightningImg.naturalWidth > 0) {
        const lcw = splashLightningImg.naturalWidth / 4;
        const lch = splashLightningImg.naturalHeight / 2;
        const drawMvSfBolt = (col, row, bx, by, bw, bh, rot = 0, alpha = 0.92, flipX = false) => {
          sctx.save();
          sctx.globalCompositeOperation = 'lighter';
          sctx.globalAlpha = alpha;
          sctx.translate(bx, by);
          if (rot) sctx.rotate(rot);
          if (flipX) sctx.scale(-1, 1);
          sctx.drawImage(splashLightningImg, col * lcw, row * lch, lcw, lch, -bw * 0.5, -bh * 0.5, bw, bh);
          sctx.restore();
        };

        const bf = Math.floor(splashBoltTick / 3);
        // Trovão suave no impacto de entrada do logo (1x)
        if (!splashThunderPlayed && elapsed > 0.52) {
          splashThunderPlayed = true;
          sound.playSplashThunder(0.40);
        }

        // Coreografia limpa (ZERO anel girando, ZERO empilhamento!):
        // Apenas 1 descarga elétrica por vez alternando par de frames A->B!
        if (elapsed >= 0.42 && elapsed < 2.38) {
          if (elapsed < 0.82) {
            const p = (elapsed - 0.42) / 0.40;
            const env = Math.sin(p * Math.PI);
            drawMvSfBolt(2 + (bf % 2), 1, cx - logoSize * 0.44, cy - logoSize * 0.24, logoSize * 0.72, logoSize * 0.52, -0.18, 0.86 * env, false);
          } else if (elapsed >= 1.08 && elapsed < 1.48) {
            const p = (elapsed - 1.08) / 0.40;
            const env = Math.sin(p * Math.PI);
            drawMvSfBolt(bf % 2, 0, cx + logoSize * 0.48, cy + logoSize * 0.02, logoSize * 0.86, logoSize * 0.34, 0.06, 0.88 * env, false);
          } else if (elapsed >= 1.72 && elapsed < 2.12) {
            const p = (elapsed - 1.72) / 0.40;
            const env = Math.sin(p * Math.PI);
            drawMvSfBolt(2 + (bf % 2), 1, cx + logoSize * 0.42, cy - logoSize * 0.22, logoSize * 0.70, logoSize * 0.50, 0.16, 0.84 * env, true);
          }
          if (now - splashLastZipAt > 620) {
            splashLastZipAt = now;
            sound.playTeslaZap(STAGE.width * (0.3 + Math.random() * 0.4), 0.24);
          }
        } else if (isClimaxPeak) {
          // Clímax único: 1 surto elétrico radial (sem bordas retas) atrás do logo com decaimento rápido
          const cp = Math.max(0, Math.min(1, (elapsed - 2.42) / 0.23));
          const env = Math.sin(cp * Math.PI);
          const burstSpan = Math.max(w, h) * 0.92;
          drawMvSfBolt(1, 1, cx, cy, burstSpan, burstSpan * 0.76, 0, 0.92 * env, bf % 2 === 1);
        } else if (elapsed >= 2.75) {
          // Loop vivo na tela inicial: 1 descarga elétrica isolada por vez, alternando lados e direções!
          const cycleLen = 84;
          const phase = splashBoltTick % cycleLen;
          const slot = Math.floor(splashBoltTick / cycleLen) % 4;
          if (phase < 12) {
            const env = Math.sin((phase / 12) * Math.PI);
            if (slot === 0) {
              drawMvSfBolt(bf % 2, 0, cx - logoSize * 0.48, cy - logoSize * 0.02, logoSize * 0.84, logoSize * 0.34, -0.08, 0.86 * env, true);
            } else if (slot === 1) {
              drawMvSfBolt(2 + (bf % 2), 1, cx + logoSize * 0.42, cy - logoSize * 0.24, logoSize * 0.68, logoSize * 0.48, 0.14, 0.82 * env, true);
            } else if (slot === 2) {
              drawMvSfBolt(bf % 2, 0, cx + logoSize * 0.48, cy + logoSize * 0.04, logoSize * 0.84, logoSize * 0.34, 0.08, 0.86 * env, false);
            } else {
              drawMvSfBolt(2 + (bf % 2), 1, cx - logoSize * 0.42, cy - logoSize * 0.22, logoSize * 0.68, logoSize * 0.48, -0.14, 0.82 * env, false);
            }
            if (phase === 0 && now - splashLastZipAt > 950) {
              splashLastZipAt = now;
              sound.playTeslaZap(STAGE.width * (slot % 2 === 0 ? 0.28 : 0.72), 0.22);
              if (slot === 0) {
                sound.playSplashThunder(0.22);
              }
            }
          }
        }
      }

      // 6. Logo Vetorial SVG 3D Estático (0px tremor!) + Camada VFX Aditiva 4x4 por cima!
      const logoAspect = 2000 / 1058;
      const logoW = Math.min(w * 0.88, h * 0.56 * logoAspect, 780 * dpr);
      const logoH = logoW / logoAspect;

      let sc = 1.0;
      if (elapsed < 0.62) {
        const p = elapsed / 0.62;
        const c1 = 1.70158;
        const c3 = c1 + 1;
        const easeBack = 1 + c3 * Math.pow(p - 1, 3) + c1 * Math.pow(p - 1, 2);
        sc = 0.18 + easeBack * 0.82;
      } else if (isClimaxPeak) {
        sc = 1.045;
      } else if (isLoopPhase) {
        sc = 1.0;
      }

      let sx = 0;
      let sy = 0;
      if (now < splashShakeUntil && !state.reduceFlash) {
        const mag = (splashShakeUntil - now) / 320;
        sx = (Math.random() - 0.5) * 14 * mag * dpr;
        sy = (Math.random() - 0.5) * 14 * mag * dpr;
      }

      const dw = logoW * sc;
      const dh = logoH * sc;
      const dx = cx - dw * 0.5 + sx;
      const dy = cy - dh * 0.5 + sy;

      if (splashLogoSvg._ready) {
        sctx.drawImage(splashLogoSvg, dx, dy, dw, dh);
      }

      // Layer 2: Folha VFX 4x4 em modo aditivo (screen/lighter) por cima do Logo SVG!
      // Células 1 e 2 (clímax) já têm feather radial na arte e expandem generosamente para zero borda visível!
      if (vfxCell >= 0 && splashVfxImg._ready && splashVfxImg.naturalWidth > 0) {
        const col = vfxCell % 4;
        const row = (vfxCell / 4) | 0;
        const cw = splashVfxImg.naturalWidth / 4;
        const ch = splashVfxImg.naturalHeight / 4;
        const isClimaxVfx = vfxCell === 1 || vfxCell === 2;
        const vfxScale = vfxCell === 1 ? 1.56 : (vfxCell === 2 ? 1.44 : 1.06);
        const vw = dw * vfxScale;
        const vh = dh * vfxScale;
        sctx.save();
        sctx.globalCompositeOperation = vfxCell === 1 ? 'lighter' : 'screen';
        if (isClimaxVfx) {
          const fadeOut = vfxCell === 1
            ? Math.max(0.25, 1 - Math.max(0, elapsed - 2.42) / 0.16 * 0.35)
            : Math.max(0.15, 1 - Math.max(0, elapsed - 2.56) / 0.18 * 0.55);
          sctx.globalAlpha = fadeOut;
        }
        sctx.drawImage(splashVfxImg, col * cw, row * ch, cw, ch, cx - vw * 0.5 + sx, cy - vh * 0.5 + sy, vw, vh);
        sctx.restore();
      }
    }
  }

  splashRafId = requestAnimationFrame(renderSplashFrame);
}

function startSplashGate() {
  if (!splashOpen) return;
  splashStage = 'gate';
  updateSplashPromptCopy();
  if (btnSplashGate) btnSplashGate.hidden = false;
  if (splashCtaWrap) splashCtaWrap.hidden = true;
  if (!splashAudio && typeof Audio !== 'undefined') {
    splashAudio = new Audio('./assets/bgm/logo-intro.mp3');
    splashAudio.preload = 'auto';
    splashAudio.volume = 0.94;
  }
  if (!splashRafId) {
    splashRafId = requestAnimationFrame(renderSplashFrame);
  }
}

function startSplashIntroWithAudio() {
  if (!splashOpen || splashStage !== 'gate') return;
  splashStage = 'playing';
  enterFullscreenOnGesture();
  if (splashModal) splashModal.classList.remove('is-gate');
  if (btnSplashGate) btnSplashGate.hidden = true;
  if (splashCtaWrap) {
    splashCtaWrap.hidden = true;
    splashCtaWrap.classList.remove('is-ready');
  }
  updateSplashPromptCopy();

  sound.unlock({ startBgm: false });
  splashPlayedAt = performance.now();
  splashClockStart = splashPlayedAt;
  splashLastElapsed = 0;
  splashDropFired = false;
  splashClimaxFired = false;
  splashShakeUntil = 0;
  splashShockRing = 0;

  if (!splashAudio && typeof Audio !== 'undefined') {
    splashAudio = new Audio('./assets/bgm/logo-intro.mp3');
    splashAudio.preload = 'auto';
    splashAudio.volume = 0.94;
  }
  if (splashAudio && sound.enabled) {
    try {
      splashAudio.muted = false;
      const seekAndPlay = () => {
        try { splashAudio.currentTime = SPLASH_AUDIO_OFFSET; } catch (_) {}
      };
      if (splashAudio.readyState >= 1) {
        seekAndPlay();
      } else {
        splashAudio.addEventListener('loadedmetadata', seekAndPlay, { once: true });
      }
      const p = splashAudio.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    } catch (_) {}
  }
  if (!splashRafId) {
    splashRafId = requestAnimationFrame(renderSplashFrame);
  }
}

function runSplashToMenuTransition() {
  const hasLightning = splashLightningImg.complete && splashLightningImg.naturalWidth > 0;
  const hasBlueBg = splashBlueBgImg.complete && splashBlueBgImg.naturalWidth > 0;
  if (!splashTransitionCanvas || (!hasLightning && !hasBlueBg)) {
    if (splashModal) splashModal.hidden = true;
    setTitleOpen(true);
    return;
  }
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  const w = Math.max(1, Math.floor((window.innerWidth || 800) * dpr));
  const h = Math.max(1, Math.floor((window.innerHeight || 600) * dpr));
  splashTransitionCanvas.width = w;
  splashTransitionCanvas.height = h;
  splashTransitionCanvas.hidden = false;

  const tctx = splashTransitionCanvas.getContext('2d');
  const totalDur = 640;
  const swapAt = 285; // troca do splash pro menu no pico elétrico dos raios dos especiais!
  const startedAt = performance.now();
  let swapped = false;

  const step = (ts) => {
    const dt = ts - startedAt;
    const p = Math.min(1, dt / totalDur);
    if (!swapped && dt >= swapAt) {
      swapped = true;
      if (splashModal) splashModal.hidden = true;
      setTitleOpen(true);
    }

    // Base elétrica sem moldura quadrada (raios-fundo-azul) + raios dos especiais (raios-especial-4x4)
    drawBlueLightningTransition(tctx, w, h, p, ts, state.reduceFlash);

    if (splashLightningImg.complete && splashLightningImg.naturalWidth > 0) {
      const idx = Math.min(15, Math.floor(p * 16));
      const rcw = splashLightningImg.naturalWidth / 4;
      const rch = splashLightningImg.naturalHeight / 4;
      const padX = rcw * 0.06;
      const padY = rch * 0.06;
      const env = p < 0.25 ? p / 0.25 : p > 0.72 ? Math.max(0, 1 - (p - 0.72) / 0.28) : 1;
      tctx.save();
      tctx.globalCompositeOperation = 'lighter';
      tctx.globalAlpha = (state.reduceFlash ? 0.36 : 0.88) * env;
      tctx.drawImage(
        splashLightningImg,
        (idx % 4) * rcw + padX, ((idx / 4) | 0) * rch + padY,
        rcw - padX * 2, rch - padY * 2,
        -w * 0.04, -h * 0.04, w * 1.08, h * 1.08
      );
      tctx.restore();
    }

    if (p < 1) {
      requestAnimationFrame(step);
    } else {
      tctx.clearRect(0, 0, w, h);
      splashTransitionCanvas.hidden = true;
    }
  };
  requestAnimationFrame(step);
}

function replayAnimatedSplash() {
  sound.unlock({ startBgm: false });
  sound.stopAllCinemaAudio(0.06);
  if (typeof sound.stopBgm === 'function') sound.stopBgm();
  if (pauseOpen) setPauseOpen(false);
  if (guideOpen) setGuideOpen(false);
  if (rosterOpen) setRosterOpen(false);
  if (suggestOpen) setSuggestOpen(false);
  if (titleOpen) setTitleOpen(false);
  if (splashRafId) {
    cancelAnimationFrame(splashRafId);
    splashRafId = 0;
  }
  splashOpen = true;
  state.paused = true;
  splashStage = 'gate';
  if (splashModal) {
    splashModal.hidden = false;
    splashModal.classList.remove('is-gate');
  }
  startSplashIntroWithAudio();
}

function enterFromSplash() {
  if (!splashOpen || splashStage !== 'playing') return;
  splashStage = 'done';
  splashOpen = false;
  if (splashRafId) {
    cancelAnimationFrame(splashRafId);
    splashRafId = 0;
  }
  if (splashAudio) {
    try { splashAudio.pause(); } catch (_) {}
  }
  sound.unlock();
  sound.playSplashToMenuTransition();
  runSplashToMenuTransition();
}

updateSplashPromptCopy();
if (btnSplashGate) {
  btnSplashGate.addEventListener('click', (e) => {
    e.stopPropagation();
    startSplashIntroWithAudio();
  });
}
if (btnSplashStart) {
  btnSplashStart.addEventListener('click', (e) => {
    e.stopPropagation();
    enterFromSplash();
  });
}
if (splashModal) {
  splashModal.addEventListener('click', () => {
    if (splashStage === 'gate') {
      startSplashIntroWithAudio();
    } else if (splashStage === 'playing' && performance.now() - splashPlayedAt > 550) {
      enterFromSplash();
    }
  });
}
window.addEventListener('keydown', (e) => {
  if (!splashOpen) return;
  if (e.key === 'Enter' || e.key === ' ' || e.code === 'Space') {
    e.preventDefault();
    if (splashStage === 'gate') {
      startSplashIntroWithAudio();
    } else if (splashStage === 'playing' && performance.now() - splashPlayedAt > 400) {
      enterFromSplash();
    }
  }
});

// =========================================================
// BARRA SUPERIOR, EDITOR DE HUD, ORIENTAÇÃO E PWA
// =========================================================
let dummyModeIndex = 0;
if (dummy) dummy.dummyMode = DUMMY_MODES[0].id;
if (dummyModeLabel) dummyModeLabel.textContent = DUMMY_MODES[0].label;

if (btnDummyMode) {
  btnDummyMode.addEventListener('click', () => {
    sound.unlock();
    dummyModeIndex = (dummyModeIndex + 1) % DUMMY_MODES.length;
    const mode = DUMMY_MODES[dummyModeIndex];
    dummy.dummyMode = mode.id;
    dummy.dummyBlockTimer = mode.id === 'MISTO' ? 60 : 0;
    if (dummyModeLabel) dummyModeLabel.textContent = mode.label;
    if (!(state.arcade && state.arcade.active)) {
      if (mode.id === 'CPU') {
        resetAiForFloor(state.ai, FREE_PLAY_AI_FLOOR, dummy);
      } else {
        state.ai.active = false;
        if (state.ai && state.ai.enemyProjs) {
          for (let i = 0; i < state.ai.enemyProjs.length; i++) state.ai.enemyProjs[i].active = false;
        }
      }
    }
    sound.playToggle(true);
  });
}

if (btnInfiniteLife) {
  btnInfiniteLife.addEventListener('click', () => {
    sound.unlock();
    state.infiniteLife = !state.infiniteLife;
    dummy.autoRegen = Boolean(state.infiniteLife && !(state.arcade && state.arcade.active));
    if (state.infiniteLife) {
      if (dummy.hp < dummy.maxHp) dummy.hp = dummy.maxHp;
      if (hero.hp < hero.maxHp) hero.hp = hero.maxHp;
    }
    syncInfiniteLifeUI();
    sound.playToggle(state.infiniteLife);
  });
}
syncInfiniteLifeUI();

let autoChainOn = false;
if (btnAutoChain) {
  btnAutoChain.addEventListener('click', () => {
    sound.unlock();
    autoChainOn = !autoChainOn;
    input.setAutoChain(autoChainOn);
    btnAutoChain.classList.toggle('active', autoChainOn);
    btnAutoChain.setAttribute('aria-pressed', String(autoChainOn));
    sound.playToggle(autoChainOn);
  });
}

if (btnRoundReset) {
  btnRoundReset.addEventListener('click', () => {
    sound.unlock();
    if (pauseOpen) setPauseOpen(false);
    if (state.versus && state.versus.active) {
      startVersusMatch(state.versus.p1Id, state.versus.p2Id, false);
    } else {
      resetRound();
    }
    sound.playUiConfirm();
  });
}

// Toggle físico Game Boy: ☀ DIA (Cinza-Sálvia Lavado) ↔ 🌙 NOITE (Grafite-Sálvia Opaco)
const THEME_STORAGE_KEY = 'bpr_gb_theme';
function applyGbTheme(mode, persist = true) {
  const next = mode === 'night' ? 'night' : 'day';
  document.body.dataset.gbTheme = next;
  if (metaThemeColor) {
    metaThemeColor.setAttribute('content', next === 'night' ? '#262b29' : '#c5cac1');
  }
  if (themeIcon) themeIcon.textContent = next === 'night' ? '🌙' : '☀';
  if (themeLabel) themeLabel.textContent = next === 'night' ? 'NOITE' : 'DIA';
  if (btnTheme) {
    btnTheme.classList.toggle('active', next === 'night');
    btnTheme.setAttribute('aria-pressed', String(next === 'night'));
  }
  if (persist) {
    try { localStorage.setItem(THEME_STORAGE_KEY, next); } catch (_) {}
  }
}

let initialGbTheme = 'day';
try {
  const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
  if (savedTheme === 'night' || savedTheme === 'day') initialGbTheme = savedTheme;
} catch (_) {}
applyGbTheme(initialGbTheme, false);

if (btnTheme) {
  btnTheme.addEventListener('click', () => {
    sound.unlock();
    const isNight = document.body.dataset.gbTheme === 'night';
    applyGbTheme(isNight ? 'day' : 'night', true);
    sound.playToggle(!isNight);
  });
}

function syncGuideForActiveFighter() {
  const pid = hero.profile ? hero.profile.id : 'GOSTOSO_DA_PAULISTA';
  const entry = ROSTER.find((r) => r.id === pid) || ROSTER[0];
  if (!entry) return;
  if (guideFighterTitle) guideFighterTitle.textContent = `2. ESPECIAIS — ${entry.shortName}`;
  if (guideSpName) guideSpName.textContent = hero.profile && hero.profile.specialTag ? hero.profile.specialTag : 'RAJADA';
  if (guideSpDesc) guideSpDesc.textContent = entry.rajadao;
  if (guideSuperName) guideSuperName.textContent = `ESPECIAL: ${hero.profile && hero.profile.rageBanner ? hero.profile.rageBanner : 'RAJADÃO!!'}`;
  if (guideSuperDesc) guideSuperDesc.textContent = entry.especial;
  if (guideModal) {
    const isGostoso = pid === 'GOSTOSO_DA_PAULISTA';
    guideModal.querySelectorAll('[data-gostoso-only="1"]').forEach((row) => {
      row.hidden = !isGostoso;
    });
    const maryRow = document.getElementById('guide-mary-row');
    if (maryRow) maryRow.hidden = pid !== 'MILLIPE';
  }
}

function setGuideOpen(open) {
  guideOpen = Boolean(open);
  if (guideOpen) syncGuideForActiveFighter();
  if (guideModal) guideModal.hidden = !guideOpen;
  if (guideOpen && hudEditor.editing) hudEditor.cancel();
  syncPausedState();
  if (btnGuide) btnGuide.classList.toggle('active', guideOpen);
  if (guideOpen) requestAnimationFrame(() => focusPrimaryInModal(guideModal));
}

// =========================================================
// TELA DE SELEÇÃO DE PERSONAGENS (7 SLOTS • GRID VERMELHO) & VITÓRIA 13ORA
// =========================================================
let rosterShowcaseRaf = 0;
let rosterShowcaseFrame = 0;
let rosterShowcasePid = '';

function stopRosterHeroShowcase() {
  if (rosterShowcaseRaf) {
    cancelAnimationFrame(rosterShowcaseRaf);
    rosterShowcaseRaf = 0;
  }
  rosterShowcasePid = '';
  if (rosterHeroShowcase) rosterHeroShowcase.hidden = true;
}

function startRosterHeroShowcase(pid) {
  if (!rosterHeroShowcase || !rosterHeroCardCanvas || !pid) return;
  warmHeroCardAssets(pid);
  if (rosterShowcasePid === pid && rosterShowcaseRaf) {
    rosterHeroShowcase.hidden = false;
    return;
  }
  stopRosterHeroShowcase();
  rosterShowcasePid = pid;
  rosterShowcaseFrame = 0;
  rosterHeroShowcase.hidden = false;

  const ctx = rosterHeroCardCanvas.getContext('2d');
  const tickCard = () => {
    if (!rosterOpen || !wizardState.fighterLocked || rosterShowcasePid !== pid) {
      stopRosterHeroShowcase();
      return;
    }
    rosterShowcaseFrame++;
    const cw = rosterHeroCardCanvas.width || 840;
    const ch = rosterHeroCardCanvas.height || 480;
    drawHeroPresentationCard(ctx, cw, ch, pid, rosterShowcaseFrame, 132, Boolean(state.reduceFlash), true);
    rosterShowcaseRaf = requestAnimationFrame(tickCard);
  };
  rosterShowcaseRaf = requestAnimationFrame(tickCard);
}

function updateRosterPreview(entry) {
  if (!entry) return;
  if (rosterSelName) rosterSelName.textContent = entry.name;
  if (rosterSelStatus) {
    rosterSelStatus.textContent = entry.playable ? 'PRONTO' : entry.eta;
    rosterSelStatus.classList.toggle('ready', entry.playable);
  }
  if (rosterSelSp) rosterSelSp.textContent = entry.rajadao;
  if (rosterSelSuper) rosterSelSuper.textContent = entry.especial;
  if (rosterSelVictory) rosterSelVictory.textContent = entry.vitoria;
  if (btnRosterSwap) {
    btnRosterSwap.hidden = !wizardState.fighterLocked;
  }
  if (btnRosterStart) {
    if (!entry.playable) {
      btnRosterStart.disabled = true;
      btnRosterStart.textContent = `EM BREVE (${entry.eta})`;
    } else if (!wizardState.fighterLocked) {
      btnRosterStart.disabled = true;
      btnRosterStart.textContent = 'ESCOLHA UM LUTADOR';
    } else {
      btnRosterStart.disabled = false;
      btnRosterStart.textContent = '▶ LUTAR!';
    }
  }
  if (wizardStepFighter) {
    wizardStepFighter.classList.toggle('is-fighter-locked', Boolean(wizardState.fighterLocked));
  }
  if (wizardSummaryBar && wizardState.guided && wizardState.step === 3) {
    wizardSummaryBar.hidden = true;
  }
  if (wizardState.fighterLocked && entry.playable && rosterOpen && (!wizardState.guided || wizardState.step === 3)) {
    startRosterHeroShowcase(entry.id);
  } else {
    stopRosterHeroShowcase();
  }
  if (wizardFighterPrompt) {
    wizardFighterPrompt.textContent = wizardState.fighterLocked
      ? `${entry.shortName} • CONFIRME LUTAR OU TROCAR!`
      : 'TOQUE NO SEU LUTADOR';
  }
}

// =========================================================
// ASSISTENTE GUIADO DE SELEÇÃO (1. MODO -> 2. NÍVEL -> 3. LUTADOR • 30s)
// =========================================================
const WIZARD_MODE_LABELS = {
  conquest: '★ TORRE CONQUISTA',
  quick: '▸ TORRE RÁPIDA',
  free: '★ LUTA LIVRE'
};

const WIZARD_SECONDS_TOTAL = 60;

const wizardState = {
  guided: false,
  step: 3, // 1 = Modo, 2 = Nível, 3 = Lutador
  mode: 'conquest',
  preferredMode: 'conquest',
  levelChosen: false,
  fighterLocked: false,
  secondsLeft: WIZARD_SECONDS_TOTAL,
  timerId: 0
};

function clearWizardTimer() {
  if (wizardState.timerId) {
    window.clearInterval(wizardState.timerId);
    wizardState.timerId = 0;
  }
}

function updateWizardTimerUI() {
  if (!wizardTimerBadge || !wizardTimerNum) return;
  wizardTimerBadge.hidden = !wizardState.guided;
  wizardTimerNum.textContent = String(Math.max(0, wizardState.secondsLeft));
  wizardTimerBadge.classList.toggle('is-urgent', wizardState.guided && wizardState.secondsLeft <= 10);
}

function autoFinishWizardOnTimeout() {
  clearWizardTimer();
  if (!rosterOpen || rosterLaunchPending) return;
  // Completa qualquer passo ainda não escolhido automaticamente e inicia a luta!
  if (wizardState.step === 1) {
    wizardState.mode = wizardState.preferredMode || 'conquest';
    if (wizardState.mode === 'free') {
      towerPickPending = false;
    } else {
      selectedTowerMode = wizardState.mode;
      towerPickPending = true;
    }
  }
  if (wizardState.step <= 2 && !wizardState.levelChosen) {
    setGameDifficulty((state.ai && state.ai.difficulty) || 'normal');
    wizardState.levelChosen = true;
  }
  if (!wizardState.fighterLocked) {
    const playableList = ROSTER.filter((r) => r.playable && (!r.secret || secretUnlocked));
    const chosen = playableList[Math.floor(Math.random() * playableList.length)] || ROSTER[0];
    if (chosen) selectedRosterId = chosen.id;
    wizardState.fighterLocked = true;
  }
  wizardState.step = 3;
  renderWizardStep(false);
  confirmRosterSelection();
}

function startWizardTimer() {
  clearWizardTimer();
  wizardState.secondsLeft = WIZARD_SECONDS_TOTAL;
  updateWizardTimerUI();
  if (!wizardState.guided) return;
  wizardState.timerId = window.setInterval(() => {
    if (!rosterOpen || !wizardState.guided || rosterLaunchPending) {
      clearWizardTimer();
      return;
    }
    wizardState.secondsLeft--;
    updateWizardTimerUI();
    if (wizardState.secondsLeft <= 0) {
      autoFinishWizardOnTimeout();
    } else if (wizardState.secondsLeft <= 10) {
      sound.playTimerTick();
    }
  }, 1000);
}

function renderWizardStep(moveFocus = true) {
  const step = wizardState.guided ? wizardState.step : 3;
  const isFree = wizardState.mode === 'free' && !towerPickPending && !towerSwapHeroPending;
  const modeLabel = WIZARD_MODE_LABELS[wizardState.mode] || WIZARD_MODE_LABELS.conquest;
  const diffLabel = getDifficultyProfile(state.ai && state.ai.difficulty).label;

  if (wizardStepper) {
    wizardStepper.hidden = !wizardState.guided;
    wizardStepper.querySelectorAll('.wstep').forEach((el) => {
      const n = Number(el.dataset.wstep || 0);
      const isDone = n < step;
      el.classList.toggle('is-active', n === step);
      el.classList.toggle('is-done', isDone);
      el.classList.toggle('is-locked', n > step);
      el.disabled = !isDone;
      el.title = isDone ? `Voltar para o passo ${n}` : '';
    });
  }

  if (wizardStepMode) wizardStepMode.hidden = step !== 1;
  if (wizardStepLevel) wizardStepLevel.hidden = step !== 2;
  if (wizardStepFighter) wizardStepFighter.hidden = step !== 3;
  if (towerSetupBar) towerSetupBar.hidden = true;

  if (wizardModeSummary) wizardModeSummary.textContent = modeLabel;
  if (wizardSummaryBar) wizardSummaryBar.hidden = true;
  if (wizardSummaryMode) wizardSummaryMode.textContent = modeLabel;
  if (wizardSummaryLevel) wizardSummaryLevel.textContent = `NÍVEL: ${diffLabel}`;

  const rosterTitleEl = document.getElementById('roster-title');
  if (rosterTitleEl && rosterKicker) {
    if (wizardState.guided) {
      if (step === 1) {
        rosterKicker.textContent = 'PASSO 1 DE 3 • ESCOLHA O MODO DE JOGO';
        rosterTitleEl.textContent = 'ESCOLHA O MODO';
      } else if (step === 2) {
        rosterKicker.textContent = 'PASSO 2 DE 3 • ESCOLHA A DIFICULDADE';
        rosterTitleEl.textContent = 'ESCOLHA O NÍVEL';
      } else {
        const modeShort = wizardState.mode === 'free' ? 'LUTA LIVRE' : (wizardState.mode === 'quick' ? 'TORRE RÁPIDA' : 'TORRE CONQUISTA');
        rosterKicker.textContent = `PASSO 3 DE 3 • ${modeShort} • ${diffLabel}`;
        rosterTitleEl.textContent = 'ESCOLHA SEU LUTADOR';
      }
    } else if (towerSwapHeroPending && state.arcade && state.arcade.active) {
      rosterKicker.textContent = `MODO TORRE • ANDAR ${state.arcade.floorIndex + 1} DE 8`;
      rosterTitleEl.textContent = `TROCAR LUTADOR • ANDAR ${state.arcade.floorIndex + 1} / 8`;
    } else {
      rosterKicker.textContent = 'ELENCO OFICIAL • 8 LUTADORES • 7 CENÁRIOS';
      rosterTitleEl.textContent = 'ESCOLHA SEU LUTADOR';
    }
  }

  if (btnRosterBack) {
    if (wizardState.guided && step === 2) btnRosterBack.textContent = '← MODO';
    else if (wizardState.guided && step === 3) btnRosterBack.textContent = '← NÍVEL';
    else if (hasStartedFirstMatch && !wizardState.guided) btnRosterBack.textContent = '← VOLTAR';
    else btnRosterBack.textContent = '← CAPA';
  }

  const vsPill = rosterModal ? rosterModal.querySelector('.roster-vs-pill') : null;
  if (vsPill) vsPill.hidden = wizardState.guided || !(step === 3 && isFree);
  if (btnRosterStage) btnRosterStage.hidden = !(step === 3 && isFree);

  updateWizardTimerUI();
  if (step === 3) {
    renderRosterGrid();
  }
  if (moveFocus && rosterModal && !rosterModal.hidden) {
    requestAnimationFrame(() => {
      if (step === 1) {
        const prefBtn = rosterModal.querySelector(`[data-wmode="${wizardState.preferredMode || 'conquest'}"]`);
        if (prefBtn) { try { prefBtn.focus(); return; } catch (_) {} }
      } else if (step === 2) {
        const curDiff = (state.ai && state.ai.difficulty) || 'normal';
        const diffBtn = rosterModal.querySelector(`[data-wdiff="${curDiff}"]`);
        if (diffBtn) { try { diffBtn.focus(); return; } catch (_) {} }
      } else if (step === 3 && wizardState.fighterLocked && btnRosterStart && !btnRosterStart.disabled) {
        try { btnRosterStart.focus(); return; } catch (_) {}
      }
      focusPrimaryInModal(rosterModal);
    });
  }
}

function handleWizardModeSelect(mode) {
  sound.unlock();
  sound.playUiConfirm();
  wizardState.mode = mode === 'free' ? 'free' : (mode === 'quick' ? 'quick' : 'conquest');
  if (wizardState.mode === 'free') {
    towerPickPending = false;
  } else {
    selectedTowerMode = wizardState.mode;
    towerPickPending = true;
    syncTowerModeUI();
  }
  wizardState.step = 2;
  renderWizardStep(true);
}

function handleWizardLevelSelect(diffId) {
  sound.unlock();
  sound.playUiConfirm();
  setGameDifficulty(diffId || 'normal');
  wizardState.levelChosen = true;
  wizardState.fighterLocked = false;
  wizardState.step = 3;
  if (typeof sound.playWweRosterOpen === 'function') sound.playWweRosterOpen();
  renderWizardStep(true);
}

document.querySelectorAll('[data-wmode]').forEach((btn) => {
  btn.addEventListener('click', () => {
    handleWizardModeSelect(btn.dataset.wmode || 'conquest');
  });
});

document.querySelectorAll('[data-wdiff]').forEach((btn) => {
  btn.addEventListener('click', () => {
    handleWizardLevelSelect(btn.dataset.wdiff || 'normal');
  });
});

// Clicar num passo concluído do stepper (ex.: 1 MODO ou 2 NÍVEL) volta para aquele passo (nunca pula pra frente!)
if (wizardStepper) {
  wizardStepper.querySelectorAll('.wstep').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetStep = Number(btn.dataset.wstep || 0);
      if (!wizardState.guided || targetStep <= 0 || targetStep >= wizardState.step) return;
      sound.unlock();
      sound.playUiCursor();
      wizardState.fighterLocked = false;
      stopRosterHeroShowcase();
      wizardState.step = targetStep;
      renderWizardStep(true);
    });
  });
}

const btnWstepBackMode = document.getElementById('btn-wstep-back-mode');
if (btnWstepBackMode) {
  btnWstepBackMode.addEventListener('click', () => {
    if (!wizardState.guided || wizardState.step !== 2) return;
    sound.unlock();
    sound.playUiCursor();
    wizardState.step = 1;
    renderWizardStep(true);
  });
}

if (btnRosterSwap) {
  btnRosterSwap.addEventListener('click', () => {
    sound.unlock();
    sound.playUiCursor();
    if (versusPick.active) {
      if (versusPick.p2Locked) {
        versusPick.p2Locked = false;
        versusPick.turn = 'p2';
      } else {
        versusPick.p1Locked = false;
        versusPick.turn = 'p1';
      }
      renderRosterGrid();
      syncVersusPickBarUI();
      return;
    }
    wizardState.fighterLocked = false;
    const activeEntry = ROSTER.find((r) => r.id === selectedRosterId) || ROSTER[0];
    updateRosterPreview(activeEntry);
    const selSlot = rosterGrid ? rosterGrid.querySelector('.roster-slot.selected') : null;
    if (selSlot) {
      try { selSlot.focus(); } catch (_) {}
    }
  });
}

let secretUnlocked = false;

function getVisibleRoster() {
  const regulars = ROSTER.filter((r) => !r.secret);
  if (!secretUnlocked) return regulars;
  const secrets = ROSTER.filter((r) => r.secret);
  // Personagem secreto aparece à esquerda antes do Gostoso!
  return [...secrets, ...regulars];
}

function syncSecretSingularidadeBtn() {
  const btn = document.getElementById('btn-secret-singularidade');
  if (!btn) return;
  const inActiveMatch = !titleOpen && !rosterOpen && hasStartedFirstMatch;
  const alreadySingularidade = Boolean(hero && hero.profile && hero.profile.id === 'SINGULARIDADE');
  const canInvade = Boolean(
    secretUnlocked &&
    inActiveMatch &&
    !alreadySingularidade &&
    !state.singularidadeInvaded
  );
  btn.hidden = !canInvade;
}

function invadeWithSingularidade() {
  if (!secretUnlocked || state.singularidadeInvaded) return;
  if (titleOpen || rosterOpen || !hero || !hero.profile) return;
  if (hero.profile.id === 'SINGULARIDADE') return;
  if ((state.explode && state.explode.active) || (state.arcade && state.arcade.creditsActive)) return;

  sound.unlock();
  const inheritedHp = hero.hp;
  const inheritedMeter = hero.superMeter;
  const inheritedX = hero.x;
  const inheritedFacing = hero.facing;

  // Se Mary estava ativa, devolve o controle e esconde o dock dela
  if (hero.maryActive) {
    hero.maryActive = false;
  }
  const maryDockEl = document.getElementById('mary-call-dock');
  if (maryDockEl) maryDockEl.hidden = true;

  // Entrada definitiva (uma única vez — permanece em todos os rounds e andares seguintes!)
  const singProf = CHARACTERS.SINGULARIDADE;
  hero.profile = singProf;
  hero.name = singProf.name;
  hero.outfit = 'base';
  hero.hp = inheritedHp;
  hero.superMeter = inheritedMeter;
  hero.x = inheritedX;
  hero.facing = inheritedFacing;
  hero.currentMove = null;
  hero.state = 'IDLE';
  hero.stateFrame = 0;
  hero.singPortalPhase = 'emerging';
  hero.singPortalProgress = 0.05;
  hero.singInvadePortalFrames = 26;

  selectedRosterId = 'SINGULARIDADE';
  state.singularidadeInvaded = true;
  if (state.arcade && state.arcade.active) {
    state.arcade.heroId = 'SINGULARIDADE';
    saveTowerProgress(state.arcade, state.assist.totalCampaignSaves);
  }
  if (renderer && renderer.spriteSheets) {
    renderer.spriteSheets.ensureCharacterLoaded('SINGULARIDADE', { includeVariants: false });
  }

  state.shakeFrames = Math.max(state.shakeFrames, 14);
  state.shakeStrength = Math.max(state.shakeStrength, 9);
  spawnParticle('vfxCosmic', hero.x, hero.y - 96, 0, 0, 240, 0, '#9d4edd', 28);
  spawnParticle('ring', hero.x, hero.y - 96, 0, 0, 88, 0, '#22e6ff', 18);
  sound.playRevealChime('SINGULARIDADE', hero.x);
  showSpCallout('SINGULARIDADE INVADIU!!');
  syncSuperButtonLabel();
  syncSecretSingularidadeBtn();
}

const versusPick = {
  active: false,
  turn: 'p1', // 'p1' | 'p2' | 'ready'
  p1Id: 'GOSTOSO_DA_PAULISTA',
  p2Id: 'LULY',
  p1Locked: false,
  p2Locked: false
};

function syncVersusPickBarUI() {
  if (!versusPickBar) return;
  versusPickBar.hidden = !versusPick.active;
  if (!versusPick.active) return;

  const p1Entry = ROSTER.find((r) => r.id === versusPick.p1Id) || ROSTER[0];
  const p2Entry = ROSTER.find((r) => r.id === versusPick.p2Id) || ROSTER[1] || ROSTER[0];
  const isMirror = Boolean(versusPick.p1Locked && versusPick.p1Id === versusPick.p2Id);
  const assign = input ? input.getActiveAssignment(true) : { p1Summary: 'WASD + UIOJKL', p2Summary: 'SETAS + NUM/CONTROLE' };

  if (versusP1Card) {
    versusP1Card.classList.toggle('is-picking', versusPick.turn === 'p1');
    versusP1Card.classList.toggle('is-locked', versusPick.p1Locked);
  }
  if (versusP2Card) {
    versusP2Card.classList.toggle('is-picking', versusPick.turn === 'p2');
    versusP2Card.classList.toggle('is-locked', versusPick.p2Locked);
  }
  if (versusP1Img && p1Entry && p1Entry.portrait) versusP1Img.src = p1Entry.portrait;
  if (versusP2Img && p2Entry && p2Entry.portrait) {
    versusP2Img.src = p2Entry.portrait;
    versusP2Img.classList.remove('is-mirror-tint');
  }
  if (versusMirrorTag) {
    const hasAlt = ['LULY', 'JANERAL', 'FATIMA', 'MALLIPE', 'MILLIPE'].includes(versusPick.p2Id);
    versusMirrorTag.textContent = hasAlt ? 'ROUPA 2!' : 'COR P2!';
    versusMirrorTag.hidden = !isMirror;
  }
  if (versusP1Name) {
    versusP1Name.textContent = versusPick.p1Locked ? `${p1Entry.shortName} ✓` : `P1: ${p1Entry.shortName}`;
  }
  if (versusP2Name) {
    versusP2Name.textContent = versusPick.p2Locked
      ? `${p2Entry.shortName} ✓`
      : versusPick.turn === 'p2'
        ? `P2: ${p2Entry.shortName}`
        : 'AGUARDANDO P1...';
  }
  if (versusP1Ctrl) versusP1Ctrl.textContent = assign.p1Summary;
  if (versusP2Ctrl) versusP2Ctrl.textContent = assign.p2Summary;
  if (btnVersusRepickP1) btnVersusRepickP1.hidden = !versusPick.p1Locked;
  if (btnVersusRepickP2) btnVersusRepickP2.hidden = !versusPick.p2Locked;

  if (btnRosterSwap) btnRosterSwap.hidden = !(versusPick.p1Locked || versusPick.p2Locked);
  if (btnRosterStart) {
    if (versusPick.turn === 'ready' && versusPick.p1Locked && versusPick.p2Locked) {
      btnRosterStart.disabled = false;
      btnRosterStart.textContent = '▶ LUTAR VERSUS!';
    } else if (versusPick.turn === 'p1') {
      btnRosterStart.disabled = true;
      btnRosterStart.textContent = 'P1 ESCOLHA SEU LUTADOR';
    } else {
      btnRosterStart.disabled = true;
      btnRosterStart.textContent = 'P2 ESCOLHA SEU LUTADOR';
    }
  }
  const rosterTitleEl = document.getElementById('roster-title');
  if (rosterTitleEl && rosterKicker) {
    rosterKicker.textContent = 'MODO VERSUS 2P • MELHOR DE 3 • SEM BIRO';
    rosterTitleEl.textContent = versusPick.turn === 'p1'
      ? 'JOGADOR 1 (P1) — ESCOLHA!'
      : versusPick.turn === 'p2'
        ? 'JOGADOR 2 (P2) — ESCOLHA!'
        : 'PRONTOS! APERTE LUTAR!';
  }
}

function startVersusMatch(p1Id, p2Id, resetSession = false) {
  state.arcade.active = false;
  state.arcade.endingActive = false;
  state.arcade.quickCompleteActive = false;
  state.arcade.creditsActive = false;
  state.versus.active = true;
  state.versus.p1Id = p1Id || 'GOSTOSO_DA_PAULISTA';
  state.versus.p2Id = p2Id || 'LULY';
  state.versus.mirrorMatch = state.versus.p1Id === state.versus.p2Id;
  state.versus.p1Rounds = 0;
  state.versus.p2Rounds = 0;
  state.versus.roundsToWin = 2;
  state.versus.roundNumber = 1;
  state.versus.winner = '';
  if (resetSession) {
    state.versus.p1WinsTotal = 0;
    state.versus.p2WinsTotal = 0;
  }

  pickMatchStageId();
  syncStageSelectorUI();
  if (typeof sound.setBgmForStage === 'function') {
    sound.setBgmForStage(state.stageId, true);
    if (bgmTrackLabel) bgmTrackLabel.textContent = sound.getBgmTitle();
  }
  hasStartedFirstMatch = true;
  setTitleOpen(false);
  setRosterOpen(false);

  const mirrorAltKeyMap = {
    LULY: 'LULY_REVEAL',
    JANERAL: 'JANERAL_FARDA',
    FATIMA: 'FATIMA_REVEAL',
    MALLIPE: 'MALLIPE_REVEAL',
    MILLIPE: 'MILLIPE_REVEAL'
  };
  const preloadOppKey = state.versus.mirrorMatch && mirrorAltKeyMap[state.versus.p2Id]
    ? mirrorAltKeyMap[state.versus.p2Id]
    : state.versus.p2Id;
  prepareAndRunMatch(state.versus.p1Id, preloadOppKey, state.stageId, () => {
    resetRound(true);
  });
}

if (btnVersusRepickP1) {
  btnVersusRepickP1.addEventListener('click', () => {
    if (!versusPick.active) return;
    sound.unlock();
    sound.playUiCursor();
    versusPick.p1Locked = false;
    versusPick.p2Locked = false;
    versusPick.turn = 'p1';
    renderRosterGrid();
    syncVersusPickBarUI();
  });
}
if (btnVersusRepickP2) {
  btnVersusRepickP2.addEventListener('click', () => {
    if (!versusPick.active) return;
    sound.unlock();
    sound.playUiCursor();
    versusPick.p2Locked = false;
    versusPick.turn = 'p2';
    renderRosterGrid();
    syncVersusPickBarUI();
  });
}

function renderRosterGrid() {
  if (!rosterGrid) return;
  rosterGrid.innerHTML = '';
  const visibleRoster = getVisibleRoster();
  rosterGrid.classList.toggle('has-secret-fighter', secretUnlocked);
  if (!secretUnlocked && selectedRosterId === 'SINGULARIDADE') {
    selectedRosterId = 'GOSTOSO_DA_PAULISTA';
  }
  for (let i = 0; i < visibleRoster.length; i++) {
    const entry = visibleRoster[i];
    const isVersus = versusPick.active;
    const isP1Sel = isVersus && versusPick.p1Id === entry.id;
    const isP2Sel = isVersus && (versusPick.p1Locked || versusPick.p2Locked) && versusPick.p2Id === entry.id;
    const btn = document.createElement('button');
    btn.type = 'button';
    let selClass = '';
    if (isVersus) {
      if (isP1Sel && isP2Sel) selClass = ' is-both-selected';
      else if (isP1Sel) selClass = ' selected';
      else if (isP2Sel) selClass = ' is-p2-selected';
    } else if (entry.id === selectedRosterId) {
      selClass = ' selected';
    }
    btn.className = `roster-slot${entry.playable ? '' : ' locked'}${entry.secret ? ' is-secret' : ''}${selClass}`;
    btn.setAttribute('role', 'option');
    btn.setAttribute('aria-selected', String(Boolean(selClass)));

    const thumb = document.createElement('span');
    thumb.className = 'slot-thumb';
    if (entry.portrait) {
      const img = document.createElement('img');
      img.src = entry.portrait;
      img.alt = entry.name;
      img.decoding = 'async';
      thumb.appendChild(img);
    } else {
      const em = document.createElement('span');
      em.className = 'slot-emblem';
      em.textContent = entry.badge;
      thumb.appendChild(em);
    }

    const eta = document.createElement('span');
    eta.className = `slot-eta${entry.playable ? ' ready' : ''}`;
    eta.textContent = entry.eta;

    const label = document.createElement('span');
    label.className = 'slot-name';
    label.textContent = entry.shortName;

    if (isVersus && (isP1Sel || isP2Sel)) {
      const tags = document.createElement('span');
      tags.className = 'slot-versus-tags';
      if (isP1Sel) {
        const t1 = document.createElement('span');
        t1.className = 'slot-vtag is-p1';
        t1.textContent = 'P1';
        tags.appendChild(t1);
      }
      if (isP2Sel) {
        const t2 = document.createElement('span');
        t2.className = 'slot-vtag is-p2';
        t2.textContent = 'P2';
        tags.appendChild(t2);
      }
      btn.appendChild(tags);
    }

    if (!entry.playable) {
      btn.appendChild(eta);
    }
    btn.appendChild(thumb);
    btn.appendChild(label);

    const selectSlotPreview = () => {
      if (rosterLaunchPending || !entry.playable) return;
      if (versusPick.active) {
        if (versusPick.turn === 'ready') return;
        if (renderer && renderer.spriteSheets) renderer.spriteSheets.warmCharacter(entry.id);
        if (versusPick.turn === 'p1' && versusPick.p1Id !== entry.id) {
          versusPick.p1Id = entry.id;
          updateRosterPreview(entry);
          syncVersusPickBarUI();
        } else if (versusPick.turn === 'p2' && versusPick.p2Id !== entry.id) {
          versusPick.p2Id = entry.id;
          updateRosterPreview(entry);
          syncVersusPickBarUI();
        }
        return;
      }
      if (wizardState.fighterLocked) return;
      if (renderer && renderer.spriteSheets) {
        renderer.spriteSheets.warmCharacter(entry.id);
        renderer.spriteSheets.warmCharacter('BIRO');
      }
      if (selectedRosterId !== entry.id) {
        selectedRosterId = entry.id;
        const slots = rosterGrid.querySelectorAll('.roster-slot');
        for (let k = 0; k < slots.length; k++) {
          const isSel = k === i;
          slots[k].classList.toggle('selected', isSel);
          slots[k].setAttribute('aria-selected', String(isSel));
        }
        updateRosterPreview(entry);
      }
      sound.unlock();
      if (typeof sound.playWweFighterPick === 'function') {
        sound.playWweFighterPick(entry.id);
      }
    };

    btn.addEventListener('mouseenter', selectSlotPreview);
    btn.addEventListener('focus', selectSlotPreview);

    btn.addEventListener('click', () => {
      if (rosterLaunchPending) return;
      sound.unlock();
      if (!entry.playable) {
        sound.playUiCursor();
        return;
      }
      if (versusPick.active) {
        if (renderer && renderer.spriteSheets) renderer.spriteSheets.warmCharacter(entry.id);
        if (versusPick.turn === 'p1') {
          versusPick.p1Id = entry.id;
          versusPick.p1Locked = true;
          versusPick.turn = 'p2';
          if (typeof sound.playWweFighterPick === 'function') sound.playWweFighterPick(entry.id);
          else sound.playUiConfirm();
          renderRosterGrid();
          syncVersusPickBarUI();
          return;
        }
        if (versusPick.turn === 'p2' || versusPick.turn === 'ready') {
          versusPick.p2Id = entry.id;
          versusPick.p2Locked = true;
          versusPick.turn = 'ready';
          if (typeof sound.playWweFighterPick === 'function') sound.playWweFighterPick(entry.id);
          else sound.playUiConfirm();
          renderRosterGrid();
          syncVersusPickBarUI();
          if (btnRosterStart && !btnRosterStart.disabled) {
            try { btnRosterStart.focus(); } catch (_) {}
          }
          return;
        }
      }
      selectedRosterId = entry.id;
      wizardState.fighterLocked = true;
      if (renderer && renderer.spriteSheets) {
        renderer.spriteSheets.warmCharacter(entry.id);
        renderer.spriteSheets.warmCharacter('BIRO');
      }
      const slots = rosterGrid.querySelectorAll('.roster-slot');
      for (let k = 0; k < slots.length; k++) {
        const isSel = k === i;
        slots[k].classList.toggle('selected', isSel);
        slots[k].setAttribute('aria-selected', String(isSel));
      }
      updateRosterPreview(entry);
      if (typeof sound.playWweFighterPick === 'function') {
        sound.playWweFighterPick(entry.id);
      } else {
        sound.playUiConfirm();
      }
      if (btnRosterStart && !btnRosterStart.disabled) {
        try { btnRosterStart.focus(); } catch (_) {}
      }
    });

    rosterGrid.appendChild(btn);
  }

  const activeId = versusPick.active ? (versusPick.turn === 'p2' ? versusPick.p2Id : versusPick.p1Id) : selectedRosterId;
  const activeEntry = ROSTER.find((r) => r.id === activeId) || ROSTER[0];
  updateRosterPreview(activeEntry);
  if (versusPick.active) syncVersusPickBarUI();
}

function setTitleOpen(open) {
  titleOpen = Boolean(open);
  if (titleModal) titleModal.hidden = !titleOpen;
  if (titleOpen) {
    state.singularidadeInvaded = false;
    hideVictoryActions();
    if (rosterOpen) {
      rosterOpen = false;
      if (rosterModal) rosterModal.hidden = true;
    }
    if (hudEditor.editing) hudEditor.cancel();
  }
  syncPausedState();
  syncSecretSingularidadeBtn();
  if (titleOpen) {
    window.dispatchEvent(new CustomEvent('bpr-title-opened'));
    requestAnimationFrame(() => focusPrimaryInModal(titleModal));
  }
}

function setRosterOpen(open, opts = {}) {
  rosterOpen = Boolean(open);
  if (rosterModal) rosterModal.hidden = !rosterOpen;
  if (!rosterOpen) {
    clearWizardTimer();
    stopRosterHeroShowcase();
    wizardState.guided = false;
    wizardState.fighterLocked = false;
    versusPick.active = false;
    if (versusPickBar) versusPickBar.hidden = true;
    if (btnRosterControls) btnRosterControls.hidden = true;
  } else {
    if (titleOpen) {
      titleOpen = false;
      if (titleModal) titleModal.hidden = true;
    }
    hideVictoryActions();
    if (guideOpen) setGuideOpen(false);
    if (controlsOpen) setControlsOpen(false);
    if (hudEditor.editing) hudEditor.cancel();

    const isVersusPick = Boolean(opts.versus);
    versusPick.active = isVersusPick;
    if (isVersusPick) {
      versusPick.turn = 'p1';
      versusPick.p1Locked = false;
      versusPick.p2Locked = false;
      versusPick.p1Id = state.versus.p1Id || 'GOSTOSO_DA_PAULISTA';
      versusPick.p2Id = state.versus.p2Id || 'LULY';
      wizardState.guided = false;
      wizardState.fighterLocked = false;
      wizardState.mode = 'free';
      wizardState.step = 3;
      clearWizardTimer();
      if (btnRosterControls) btnRosterControls.hidden = false;
      if (typeof sound.playWweRosterOpen === 'function') sound.playWweRosterOpen();
    } else {
      if (versusPickBar) versusPickBar.hidden = true;
      if (btnRosterControls) btnRosterControls.hidden = true;
      const useGuided = Boolean(opts.guided);
      wizardState.guided = useGuided;
      wizardState.fighterLocked = false;
      wizardState.levelChosen = false;
      if (useGuided) {
        wizardState.preferredMode = opts.preferredMode || (towerPickPending ? selectedTowerMode : 'free');
        wizardState.mode = wizardState.preferredMode;
        wizardState.step = opts.startStep || 1;
        startWizardTimer();
      } else {
        clearWizardTimer();
        wizardState.mode = (towerPickPending || towerSwapHeroPending) ? selectedTowerMode : 'free';
        wizardState.step = 3;
        if (typeof sound.playWweRosterOpen === 'function') sound.playWweRosterOpen();
      }
    }
    syncTowerModeUI();
    syncDifficultyUI();
    renderWizardStep(true);
    if (isVersusPick) {
      const vsPill = rosterModal ? rosterModal.querySelector('.roster-vs-pill') : null;
      if (vsPill) vsPill.hidden = true;
      if (btnRosterStage) btnRosterStage.hidden = false;
      syncVersusPickBarUI();
    }
  }
  syncPausedState();
  syncSecretSingularidadeBtn();
  if (btnRoster) btnRoster.classList.toggle('active', rosterOpen);
}

// =========================================================
// SELETOR DOS 5 CENÁRIOS DO BRASIL + TELEMETRIA LEVE (3 EVENTOS/SESSÃO)
// =========================================================
const STAGE_PREF_KEY = 'bpr_stage_pref_v1';
let stagePref = 'RANDOM';
let lastRandomStageId = '';

try {
  const savedPref = localStorage.getItem(STAGE_PREF_KEY);
  if (savedPref === 'RANDOM' || STAGE_BY_ID[savedPref]) {
    stagePref = savedPref;
  }
} catch (_) {}

function resolveStageParam(raw) {
  if (!raw) return null;
  const k = String(raw).trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  if (k.includes('quantico') || k.includes('boss') || k.includes('pb') || k.includes('joao')) return 'QUANTICO_NE';
  if (k.includes('paulista') || k.includes('masp') || k.includes('sp')) return 'PAULISTA';
  if (k.includes('brasilia') || k.includes('rampa') || k.includes('planalto')) return 'BRASILIA';
  if (k.includes('praia') || k.includes('nordeste')) return 'PRAIA_NORDESTE';
  if (k.includes('rua') || k.includes('bar')) return 'RUA_BRASILEIRA';
  return STAGE_BY_ID[raw.toUpperCase()] ? raw.toUpperCase() : null;
}

const urlStageOverride = resolveStageParam(new URLSearchParams(location.search).get('stage'));
if (urlStageOverride) {
  stagePref = urlStageOverride;
  state.stageId = urlStageOverride;
}

function pickMatchStageId() {
  if (stagePref !== 'RANDOM' && STAGE_BY_ID[stagePref]) {
    state.stageId = stagePref;
    return state.stageId;
  }
  const pool = STAGES.filter((s) => s.id !== lastRandomStageId);
  const chosen = pool[Math.floor(Math.random() * pool.length)] || STAGES[0];
  lastRandomStageId = chosen.id;
  state.stageId = chosen.id;
  return state.stageId;
}

function syncStageSelectorUI() {
  if (rosterStageLabel) {
    if (stagePref === 'RANDOM') {
      rosterStageLabel.textContent = `↻ ALEATÓRIO (${STAGES.length})`;
    } else {
      const cfg = STAGE_BY_ID[stagePref] || STAGES[0];
      rosterStageLabel.textContent = `${cfg.badge} • ${cfg.shortName}`;
    }
  }
  if (pauseStageLabel) {
    const activeCfg = STAGE_BY_ID[state.stageId] || STAGES[0];
    pauseStageLabel.textContent = `${activeCfg.badge} • ${activeCfg.shortName}`;
  }
}

function cycleStagePref(liveSwitch = false) {
  if (liveSwitch) {
    const curIdx = STAGES.findIndex((s) => s.id === state.stageId);
    const nextCfg = STAGES[(curIdx + 1) % STAGES.length];
    stagePref = nextCfg.id;
    state.stageId = nextCfg.id;
    if (typeof sound.setBgmForStage === 'function') {
      sound.setBgmForStage(state.stageId);
      if (bgmTrackLabel) bgmTrackLabel.textContent = sound.getBgmTitle();
    }
  } else {
    const order = ['RANDOM', ...STAGES.map((s) => s.id)];
    const idx = order.indexOf(stagePref);
    stagePref = order[(idx + 1) % order.length];
    if (stagePref !== 'RANDOM') state.stageId = stagePref;
  }
  try { localStorage.setItem(STAGE_PREF_KEY, stagePref); } catch (_) {}
  syncStageSelectorUI();
}

syncStageSelectorUI();

if (btnRosterStage) {
  btnRosterStage.addEventListener('click', () => {
    sound.unlock();
    sound.playUiCursor();
    cycleStagePref(false);
  });
}

if (btnPauseStage) {
  btnPauseStage.addEventListener('click', () => {
    sound.unlock();
    sound.playUiCursor();
    cycleStagePref(true);
  });
}

// Transporte GET corrigido pro GoatCounter (sem sendBeacon POST!)
function sendGoatCounterEvent(eventPath, eventTitle) {
  if (typeof navigator !== 'undefined' && navigator.onLine === false) return;
  try {
    if (window.goatcounter && typeof window.goatcounter.count === 'function') {
      window.goatcounter.count({ path: eventPath, title: eventTitle, event: true });
      return;
    }
    const q = `p=${encodeURIComponent(eventPath)}&t=${encodeURIComponent(eventTitle)}&e=true&rnd=${Math.random()}`;
    const url = `https://boraprarua.goatcounter.com/count?${q}`;
    if (typeof fetch === 'function') {
      fetch(url, { mode: 'no-cors', keepalive: true }).catch(() => {
        const ping = new Image();
        ping.src = url;
      });
    } else {
      const ping = new Image();
      ping.src = url;
    }
  } catch (_) {}
}

function detectDeviceCode() {
  const w = Math.round(window.innerWidth || 0);
  const h = Math.round(window.innerHeight || 0);
  const orient = w >= h ? 'l' : 'p';
  const form = Math.min(w, h) < 520 ? 'mob' : Math.min(w, h) < 900 ? 'tab' : 'desk';
  const pwa = window.matchMedia && window.matchMedia('(display-mode: standalone)').matches ? 'pwa' : 'web';
  return `${form}-${orient}:${pwa}`;
}

function trackPlayOnce(sessionKey, path, title) {
  try {
    const k = `bpr_gc_${sessionKey}`;
    if (sessionStorage.getItem(k) === '1') return;
    sessionStorage.setItem(k, '1');
  } catch (_) {}
  sendGoatCounterEvent(path, title);
}

// Barreira de Pré-Carregamento: NUNCA inicia luta com bonecos em vetor ou cenário vazio!
let matchLoadToken = 0;
function prepareAndRunMatch(heroId, oppId, stageId, launchFn) {
  const token = ++matchLoadToken;
  if (!renderer || typeof renderer.ensureMatchAssetsReady !== 'function' || renderer.isMatchAssetsReady(heroId, oppId, stageId)) {
    if (matchLoaderEl) matchLoaderEl.hidden = true;
    launchFn();
    return;
  }
  if (matchLoaderEl) {
    if (matchLoaderTitle) matchLoaderTitle.textContent = 'CARREGANDO ARENA...';
    if (matchLoaderSub) matchLoaderSub.textContent = 'PREPARANDO SPRITES & CENÁRIO';
    if (matchLoaderFill) matchLoaderFill.style.width = '18%';
    matchLoaderEl.hidden = false;
  }
  state.paused = true;
  renderer.ensureMatchAssetsReady(heroId, oppId, stageId, {
    timeoutMs: 6500,
    onProgress: (ratio) => {
      if (token !== matchLoadToken) return;
      if (matchLoaderFill) {
        matchLoaderFill.style.width = `${Math.max(18, Math.min(100, Math.round(ratio * 100)))}%`;
      }
    }
  }).then(() => {
    if (token !== matchLoadToken) return;
    if (matchLoaderEl) matchLoaderEl.hidden = true;
    syncPausedState();
    launchFn();
  });
}

let rosterLaunchPending = false;
function confirmRosterSelection() {
  if (rosterLaunchPending) return;
  if (versusPick.active) {
    if (!versusPick.p1Locked || !versusPick.p2Locked) return;
    sound.unlock();
    sound.playUiConfirm();
    startVersusMatch(versusPick.p1Id, versusPick.p2Id, true);
    return;
  }
  const entry = ROSTER.find((r) => r.id === selectedRosterId);
  if (!entry || !entry.playable) return;
  clearWizardTimer();
  sound.unlock();
  state.versus.active = false;
  const profile = CHARACTERS[entry.id] || CHARACTERS.GOSTOSO_DA_PAULISTA;
  sound.playUiConfirm();
  if (renderer && renderer.spriteSheets) {
    renderer.spriteSheets.warmCharacter(profile.id);
    renderer.spriteSheets.warmCharacter('BIRO');
  }

  // Respeita o áudio do jogador: toca (se ainda não estava tocando) e só inicia a luta quando terminar!
  const remainingMs = typeof sound.playWweFighterPick === 'function'
    ? sound.playWweFighterPick(profile.id)
    : 0;
  const waitMs = Math.min(2800, Math.max(0, remainingMs));

  const launchNow = () => {
    rosterLaunchPending = false;
    hero.profile = profile;
    hero.name = profile.name;
    pickMatchStageId();
    syncStageSelectorUI();
    if (typeof sound.setBgmForStage === 'function') {
      sound.setBgmForStage(state.stageId, true);
      if (bgmTrackLabel) bgmTrackLabel.textContent = sound.getBgmTitle();
    }
    hasStartedFirstMatch = true;

    const isPwa = window.matchMedia && window.matchMedia('(display-mode: standalone)').matches;
    const sessionMode = isPwa ? 'pwa' : (('ontouchstart' in window || navigator.maxTouchPoints > 0) ? 'touch' : 'key');
    trackPlayOnce('session', `play/session/${sessionMode}`, `Session: ${sessionMode}`);
    const charSlug = profile.id.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    trackPlayOnce(`pick_${charSlug}`, `play/pick/${charSlug}`, `Pick: ${profile.shortName}`);

    setTitleOpen(false);
    setRosterOpen(false);
    if (towerSwapHeroPending) {
      towerSwapHeroPending = false;
      state.arcade.heroId = profile.id;
      saveTowerProgress(state.arcade, state.assist.totalCampaignSaves);
      launchCurrentTowerFloor();
      return;
    }
    if (towerPickPending) {
      towerPickPending = false;
      startNewTowerRun(profile.id, selectedTowerMode);
      return;
    }
    state.arcade.active = false;
    state.arcade.endingActive = false;
    state.arcade.quickCompleteActive = false;
    state.arcade.creditsActive = false;
    prepareAndRunMatch(profile.id, 'BIRO', state.stageId, () => {
      resetRound();
    });
  };

  if (waitMs > 60) {
    rosterLaunchPending = true;
    if (btnRosterStart) btnRosterStart.disabled = true;
    window.setTimeout(launchNow, waitMs + 40);
  } else {
    launchNow();
  }
}

let rosterBombRaf = 0;
const ROSTER_TRANSITIONS = ['nuke', 'meteors', 'blueLightning'];
let rosterTransitionIdx = Math.floor(Math.random() * ROSTER_TRANSITIONS.length);

function drawMeteorTransition(rctx, w, h, p, reduceFlash) {
  rctx.clearRect(0, 0, w, h);
  // Véu quente de impacto cobrindo a troca de tela no clímax dos meteoros (p ~ 0.44)
  const distPeak = Math.abs(p - 0.44) / 0.28;
  if (distPeak < 1) {
    const k = (1 - distPeak) * (1 - distPeak);
    rctx.fillStyle = reduceFlash
      ? `rgba(28, 16, 12, ${(k * 0.68).toFixed(3)})`
      : `rgba(255, 138, 36, ${(k * 0.72).toFixed(3)})`;
    rctx.fillRect(0, 0, w, h);
  }
  if (!rosterMeteorImg.complete || rosterMeteorImg.naturalWidth <= 0) return;
  // Quadros 1..15 (pula o quadro 0 vazio para ação imediata!)
  const idx = 1 + Math.min(14, Math.floor(p * 15));
  const cw = rosterMeteorImg.naturalWidth / 4;
  const ch = rosterMeteorImg.naturalHeight / 4;
  const col = idx % 4;
  const row = (idx / 4) | 0;
  const fade = p > 0.78 ? Math.max(0, 1 - (p - 0.78) / 0.22) : 1;
  rctx.save();
  rctx.globalAlpha = fade;
  rctx.drawImage(
    rosterMeteorImg,
    col * cw, row * ch, cw, ch,
    -w * 0.03, -h * 0.03, w * 1.06, h * 1.06
  );
  rctx.restore();
}

function drawBlueLightningTransition(rctx, w, h, p, now, reduceFlash) {
  rctx.clearRect(0, 0, w, h);
  // Só os raios azuis (normal + invertido 50% a ~0.084s), sem moldura quadrada!
  const bgEnv = p < 0.45 ? Math.min(1, p / 0.25) : Math.max(0, 1 - (p - 0.45) / 0.55);
  if (bgEnv > 0.01 && splashBlueBgImg.complete && splashBlueBgImg.naturalWidth > 0) {
    const bf = Math.floor((now / 84) % 16);
    const bcw = splashBlueBgImg.naturalWidth / 4;
    const bch = splashBlueBgImg.naturalHeight / 4;
    const padX = bcw * 0.06;
    const padY = bch * 0.06;
    const sw = bcw - padX * 2;
    const sh = bch - padY * 2;
    rctx.save();
    rctx.globalAlpha = reduceFlash ? bgEnv * 0.55 : bgEnv;
    rctx.drawImage(
      splashBlueBgImg,
      (bf % 4) * bcw + padX, ((bf / 4) | 0) * bch + padY,
      sw, sh,
      -w * 0.04, -h * 0.04, w * 1.08, h * 1.08
    );
    const bf2 = (bf + 7) % 16;
    rctx.globalCompositeOperation = 'screen';
    rctx.globalAlpha = (reduceFlash ? bgEnv * 0.28 : bgEnv * 0.5);
    rctx.translate(w, h);
    rctx.scale(-1, -1);
    rctx.drawImage(
      splashBlueBgImg,
      (bf2 % 4) * bcw + padX, ((bf2 / 4) | 0) * bch + padY,
      sw, sh,
      -w * 0.04, -h * 0.04, w * 1.08, h * 1.08
    );
    rctx.restore();
  }
}

function openRosterWithBomb(opts = {}) {
  if (!rosterBombCanvas) {
    setRosterOpen(true, opts);
    return;
  }
  preloadExplodeAssets();
  if (rosterBombRaf) {
    cancelAnimationFrame(rosterBombRaf);
    rosterBombRaf = 0;
  }
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  const w = Math.max(1, Math.floor((window.innerWidth || 800) * dpr));
  const h = Math.max(1, Math.floor((window.innerHeight || 600) * dpr));
  if (rosterBombCanvas.width !== w || rosterBombCanvas.height !== h) {
    rosterBombCanvas.width = w;
    rosterBombCanvas.height = h;
  }
  const rctx = rosterBombCanvas.getContext('2d');
  rosterBombCanvas.hidden = false;

  // Alterna entre Bomba Atômica, Meteoros & Crateras e Tela Azul de Raios (nunca repete em seguida!)
  const mode = ROSTER_TRANSITIONS[rosterTransitionIdx % ROSTER_TRANSITIONS.length];
  rosterTransitionIdx = (rosterTransitionIdx + 1) % ROSTER_TRANSITIONS.length;

  let DURATION_MS = 680;
  if (mode === 'meteors') {
    DURATION_MS = 780;
    sound.playMeteorRumble(STAGE.width * 0.5);
    triggerTableShake(1.0, 16);
  } else if (mode === 'blueLightning') {
    DURATION_MS = 680;
    sound.playSplashToMenuTransition();
  } else {
    sound.playRosterBomb();
  }

  const startAt = performance.now();
  let opened = false;
  let meteorImpactPlayed = false;

  const tickBomb = (now) => {
    const p = (now - startAt) / DURATION_MS;
    if (mode === 'meteors' && !meteorImpactPlayed && p >= 0.34) {
      meteorImpactPlayed = true;
      sound.playGroundSlam(STAGE.width * 0.5);
    }
    if (!opened && p >= 0.44) {
      opened = true;
      setRosterOpen(true, opts);
    }
    if (p >= 1) {
      if (!opened) setRosterOpen(true, opts);
      rctx.clearRect(0, 0, w, h);
      rosterBombCanvas.hidden = true;
      rosterBombRaf = 0;
      return;
    }
    if (mode === 'meteors') {
      drawMeteorTransition(rctx, w, h, p, state.reduceFlash);
    } else if (mode === 'blueLightning') {
      drawBlueLightningTransition(rctx, w, h, p, now, state.reduceFlash);
    } else {
      drawExplodeNukeOutro(rctx, w, h, p, state.reduceFlash);
    }
    rosterBombRaf = requestAnimationFrame(tickBomb);
  };
  rosterBombRaf = requestAnimationFrame(tickBomb);
}

if (btnTitleVersus) {
  btnTitleVersus.addEventListener('click', () => {
    sound.unlock();
    sound.playUiConfirm();
    towerPickPending = false;
    towerSwapHeroPending = false;
    state.arcade.active = false;
    openRosterWithBomb({ versus: true });
  });
}

if (btnTitleRoster) {
  btnTitleRoster.addEventListener('click', () => {
    sound.unlock();
    towerPickPending = false;
    towerSwapHeroPending = false;
    state.arcade.active = false;
    state.versus.active = false;
    openRosterWithBomb({ guided: true, preferredMode: 'free', startStep: 2 });
  });
}

// =========================================================
// MODO TORRE — CARTAZ 3D EXTRUDADO FULL-SCREEN & ESCALADA AUTOMÁTICA
// =========================================================
let towerPickPending = false;
let towerAutoLaunchTimer = 0;
let towerRevealSfxTimer = 0;

const TOWER_PORTRAITS = {
  GOSTOSO_DA_PAULISTA: './assets/fazol-closeup.webp',
  LULY: './assets/luly-closeup.webp',
  JANERAL: './assets/janeral-closeup.webp',
  NAMASTREZE: './assets/namastreze-closeup.webp',
  PYX_KARAMELO: './assets/pyx-karamelo-closeup.webp',
  MALLIPE: './assets/mallipe-closeup.webp',
  FATIMA: './assets/fatima-closeup.webp',
  MILLIPE: './assets/milipe-closeup.webp',
  SINGULARIDADE: './assets/singularidade-closeup.webp?v=0.58.16',
  NIKELE: './assets/arma-secreta-vovo.webp',
  BONUS_WALL: './assets/sprites/bonus-wall-4x4.webp?v=0.55.10'
};

const TOWER_SILHOUETTES = {
  GOSTOSO_DA_PAULISTA: { url: './assets/sprites/gostoso-sheet-1.webp', pos: '0% 0%', size: 94 },
  LULY:                { url: './assets/sprites/luly-sheet-1.webp', pos: '0% 0%', size: 92 },
  JANERAL:             { url: './assets/sprites/janeral-sheet-1.webp', pos: '0% 0%', size: 94 },
  NAMASTREZE:          { url: './assets/sprites/namastreze-sheet-1.webp', pos: '0% 0%', size: 96 },
  PYX_KARAMELO:        { url: './assets/sprites/pyx-karamelo-sheet-1.webp', pos: '0% 0%', size: 102 },
  MALLIPE:             { url: './assets/sprites/mallipe-salao-sheet-1.webp', pos: '0% 0%', size: 104 },
  FATIMA:              { url: './assets/sprites/fatima-burca-sheet-1.webp', pos: '0% 0%', size: 94 },
  MILLIPE:             { url: './assets/sprites/milipe-sheet-1.webp', pos: '0% 0%', size: 104 },
  SINGULARIDADE:       { url: './assets/sprites/singularidade-sheet-1.webp?v=0.58.16', pos: '0% 0%', size: 104 },
  NIKELE:              { url: './assets/sprites/nikele-transform-4x4.webp', pos: '100% 33.33%', size: 104 },
  BIRO:                { url: './assets/sprites/biro-sheet-1.webp', pos: '0% 0%', size: 112 },
  BONUS_WALL:          { url: './assets/sprites/bonus-wall-4x4.webp?v=0.55.10', pos: '0% 0%', size: 84 }
};

function clearTowerTimers() {
  if (towerAutoLaunchTimer) { clearTimeout(towerAutoLaunchTimer); towerAutoLaunchTimer = 0; }
  if (towerRevealSfxTimer) { clearTimeout(towerRevealSfxTimer); towerRevealSfxTimer = 0; }
  if (towerAutoAdvanceTimer) { clearTimeout(towerAutoAdvanceTimer); towerAutoAdvanceTimer = 0; }
}

function syncTowerTitleButton() {
  const saved = loadTowerProgress();
  const hasSaved = Boolean(saved && saved.floorIndex > 0 && saved.floorIndex < 8);
  if (titleTowerLabel && titleTowerSub) {
    if (hasSaved) {
      titleTowerLabel.textContent = `CONTINUAR TORRE`;
      titleTowerSub.textContent = `ANDAR ${saved.floorIndex + 1} / 8`;
    } else {
      titleTowerLabel.textContent = 'MODO TORRE';
      titleTowerSub.textContent = 'ESCALADA ARCADE • 8 ANDARES';
    }
  }
  if (btnTitleResetTower) {
    btnTitleResetTower.hidden = !hasSaved;
  }
}

// Desiste e sai da Torre completamente, ZERANDO todo o progresso salvo e em memória!
function abandonTowerRun({ goToTitle = true } = {}) {
  clearTowerTimers();
  clearContinueTimer();
  clearWizardTimer();
  sound.stopAllCinemaAudio(0.08);
  clearTowerProgress();
  hideVictoryActions();
  hideFinishWindow();
  stopExplodeIntro(state.explode);
  state.explode.active = false;
  state.explode.aftermathPid = '';
  state.arcade.active = false;
  state.arcade.floors = [];
  state.arcade.floorIndex = 0;
  state.arcade.p1Rounds = 0;
  state.arcade.p2Rounds = 0;
  state.arcade.roundNumber = 1;
  state.arcade.totalScore = 0;
  state.arcade.maxCombo = 0;
  state.arcade.cleared = false;
  state.arcade.endingActive = false;
  state.arcade.endingSlide = 0;
  state.arcade.endingTimer = 0;
  state.arcade.quickCompleteActive = false;
  state.arcade.quickCompleteTimer = 0;
  state.arcade.creditsActive = false;
  state.arcade.creditsScrollY = 0;
  state.arcade.towerOverlayOpen = false;
  state.assist.totalCampaignSaves = 0;
  state.combo.hits = 0;
  state.combo.maxHits = 0;
  hero.meter = 0;
  dummy.meter = 0;
  towerPickPending = false;
  towerSwapHeroPending = false;
  if (towerModal) towerModal.hidden = true;
  if (pauseOpen) setPauseOpen(false);
  if (continueOpen) closeContinueModal();
  if (rosterOpen) setRosterOpen(false);
  syncTowerTitleButton();
  if (goToTitle) {
    setTitleOpen(true);
  } else {
    syncPausedState();
  }
}

function setTowerOverlayOpen(open, justClearedIdx = -1) {
  clearTowerTimers();
  state.arcade.towerOverlayOpen = Boolean(open);
  if (towerModal) towerModal.hidden = !open;
  if (open) {
    renderTowerModal(justClearedIdx);
    // Coreografia sonora + entrada automática na luta!
    if (justClearedIdx >= 0) {
      sound.playGroundSlam(STAGE.width * 0.5);
    }
    const curFl = state.arcade.floors[state.arcade.floorIndex];
    towerRevealSfxTimer = window.setTimeout(() => {
      towerRevealSfxTimer = 0;
      if (!state.arcade.towerOverlayOpen) return;
      if (typeof sound.playTowerCardFlip === 'function') sound.playTowerCardFlip();
      if (curFl && curFl.kind === 'boss') {
        sound.playSplashThunder(0.82);
        sound.playTeslaZap(STAGE.width * 0.5, 0.76);
        if (typeof sound.playTowerBossBraam === 'function') sound.playTowerBossBraam(0.86);
      } else if (curFl && curFl.kind === 'subboss') {
        if (typeof sound.playNikeleTransform === 'function') sound.playNikeleTransform(STAGE.width * 0.5);
        else sound.playRevealChime('FATIMA', STAGE.width * 0.5);
      } else {
        sound.playRevealChime(state.arcade.heroId, STAGE.width * 0.5);
      }
      const activeCard = towerStack && towerStack.querySelector('.tcard.current');
      if (activeCard) activeCard.classList.add('reveal-pop');
      if (towerChargeBar) {
        towerChargeBar.classList.remove('charging');
        void towerChargeBar.offsetWidth;
        towerChargeBar.classList.add('charging');
      }
    }, justClearedIdx >= 0 ? 440 : 120);

    towerAutoLaunchTimer = window.setTimeout(() => {
      towerAutoLaunchTimer = 0;
      if (state.arcade && state.arcade.towerOverlayOpen) {
        launchCurrentTowerFloor();
      }
    }, justClearedIdx >= 0 ? 3100 : 2750);
  }
  syncPausedState();
}

function renderTowerModal(justClearedIdx = -1) {
  if (!towerStack || !state.arcade.floors.length) return;
  const arc = state.arcade;
  const heroProf = CHARACTERS[arc.heroId] || CHARACTERS.GOSTOSO_DA_PAULISTA;
  const curFloor = arc.floors[arc.floorIndex] || arc.floors[0];

  if (towerModal) towerModal.dataset.tier = curFloor.kind || 'rival';
  if (towerHeroImg) towerHeroImg.src = TOWER_PORTRAITS[arc.heroId] || './assets/fazol-closeup.webp';
  if (towerHeroName) towerHeroName.textContent = heroProf.shortName;

  if (towerPips) {
    towerPips.innerHTML = '';
    for (let i = 0; i < arc.floors.length; i++) {
      const pip = document.createElement('span');
      pip.className = 'tower-pip' + (i < arc.floorIndex ? ' done' : i === arc.floorIndex ? ' now' : i === arc.floors.length - 1 ? ' boss' : '');
      towerPips.appendChild(pip);
    }
  }

  towerStack.innerHTML = '';
  for (let i = arc.floors.length - 1; i >= 0; i--) {
    const fl = arc.floors[i];
    const isCleared = i < arc.floorIndex;
    const isCurrent = i === arc.floorIndex;
    const isLocked = i > arc.floorIndex;

    const el = document.createElement('div');
    el.className = 'tcard' +
      (isCleared ? ' cleared' : isCurrent ? ' current' : ' locked') +
      (fl.kind === 'boss' ? ' is-boss' : fl.kind === 'subboss' ? ' is-subboss' : fl.kind === 'bonus' ? ' is-bonus' : '');

    const portrait = TOWER_PORTRAITS[fl.opponentId];
    const silSpec = TOWER_SILHOUETTES[fl.opponentId] || TOWER_SILHOUETTES.BIRO;

    const oppProf = CHARACTERS[fl.opponentId] || CHARACTERS.BIRO;
    const shortLabel =
      fl.kind === 'bonus' ? '★ BÔNUS' :
      fl.kind === 'boss' ? (isCleared ? oppProf.shortName : 'BIRO') :
      fl.kind === 'subboss' ? (isCleared ? oppProf.shortName : 'SURPRESA!') :
      oppProf.shortName;

    // Só revela retrato colorido no andar atual ou vencido; bloqueados mostram '?' limpo (sem pino de boliche!)
    const showArt = (isCurrent || isCleared) && portrait && fl.kind !== 'boss';
    const artHtml = showArt
      ? (fl.kind === 'bonus'
          ? `<div class="tcard-wall-thumb${isCleared ? ' smashed' : ''}" style="background-image:url('${portrait}')"></div>`
          : `<img src="${portrait}" alt="" />`)
      : (fl.kind === 'boss' && isCurrent
          ? `<div class="tcard-sprite-sil in-box" style="background-image:url('${silSpec.url}');background-position:${silSpec.pos}"></div>`
          : `<span class="tcard-art-mark">${fl.kind === 'bonus' ? '★' : '?'}</span>`);

    let statusHtml = '';
    if (isCurrent && (fl.kind === 'rival' || fl.kind === 'subboss')) {
      statusHtml = `<span class="tcard-status is-infected">INFECTADO</span>`;
    } else if (isCurrent && fl.kind === 'boss') {
      statusHtml = `<span class="tcard-status is-boss-tag">ORIGEM DO VÍRUS!</span>`;
    } else if (isCleared && (fl.kind === 'rival' || fl.kind === 'subboss')) {
      statusHtml = `<span class="tcard-status is-cured">CURADO DO BIROLISMO</span>`;
    } else if (isCleared && fl.kind === 'bonus') {
      statusHtml = `<span class="tcard-status is-cured">MURO DETONADO!</span>`;
    }

    const mainHtml = isLocked
      ? `<span class="tcard-q">${fl.kind === 'bonus' ? 'FASE BÔNUS' : fl.kind === 'boss' ? 'CHEFÃO FINAL' : fl.kind === 'subboss' ? 'SUB-CHEFE' : '???'}</span>`
      : `<div class="tcard-name-group"><span class="tcard-title">${shortLabel}</span>${statusHtml}</div>`;

    const stampHtml = isCleared
      ? `<span class="tcard-stamp${i === justClearedIdx ? ' just-stamped' : ''}">${fl.kind === 'bonus' ? '★' : 'K.O.'}</span>`
      : '';

    // Vírus do Birolismo animado rindo na lateral do card atual (infectados & Boss)!
    const virusBadgeHtml = (isCurrent && fl.kind !== 'bonus')
      ? `<span class="tcard-virus-anim" aria-hidden="true"></span>`
      : '';

    // SILHUETA REAL DO SPRITE DO PERSONAGEM saltando PRA CIMA das barras bloqueadas em escadinha!
    const popOffsets = [68, 76, 82, 74, 66, 74, 82, 74];
    let popSilHtml = '';
    if (isLocked && silSpec) {
      const leftPct = popOffsets[i] || 74;
      const sz = silSpec.size || 96;
      const isWall = fl.kind === 'bonus';
      popSilHtml = `<div class="tcard-pop-sil${fl.kind === 'boss' ? ' is-boss' : ''}${isWall ? ' is-wall' : ''}" style="left:${leftPct}%;width:${sz}px;height:${sz}px;background-image:url('${silSpec.url}');background-position:${silSpec.pos}" aria-hidden="true"></div>`;
    }

    el.innerHTML = `
      <div class="tcard-art">${artHtml}</div>
      <div class="tcard-main">${mainHtml}</div>
      ${virusBadgeHtml}
      ${popSilHtml}
      ${stampHtml}
    `;
    towerStack.appendChild(el);
  }
}

function startNewTowerRun(heroId, mode = selectedTowerMode) {
  clearTowerTimers();
  clearContinueTimer();
  clearTowerProgress();
  const hId = String(heroId || 'GOSTOSO_DA_PAULISTA').toUpperCase();
  const cleanMode = mode === 'quick' ? 'quick' : 'conquest';
  state.arcade.active = true;
  state.arcade.mode = cleanMode;
  state.arcade.heroId = hId;
  state.arcade.floors = buildTowerFloors(hId);
  state.arcade.floorIndex = 0;
  state.arcade.p1Rounds = 0;
  state.arcade.p2Rounds = 0;
  state.arcade.roundNumber = 1;
  state.arcade.roundsToWin = cleanMode === 'conquest' ? 2 : 1;
  state.arcade.totalScore = 0;
  state.arcade.maxCombo = 0;
  state.arcade.cleared = false;
  state.arcade.endingActive = false;
  state.arcade.endingSlide = 0;
  state.arcade.endingTimer = 0;
  state.arcade.quickCompleteActive = false;
  state.arcade.quickCompleteTimer = 0;
  state.arcade.creditsActive = false;
  state.arcade.creditsScrollY = 0;
  state.assist.totalCampaignSaves = 0;
  state.combo.hits = 0;
  state.combo.maxHits = 0;
  hero.meter = 0;
  dummy.meter = 0;
  saveTowerProgress(state.arcade, 0);
  syncTowerTitleButton();
  if (renderer && renderer.spriteSheets) {
    renderer.spriteSheets.warmCharacter(hId);
    const firstOpp = state.arcade.floors[0] && state.arcade.floors[0].opponentId;
    if (firstOpp && firstOpp !== 'BONUS_WALL') renderer.spriteSheets.warmCharacter(firstOpp);
  }
  setTowerOverlayOpen(true, -1);
}

function launchCurrentTowerFloor() {
  clearTowerTimers();
  const arc = state.arcade;
  const fl = arc.floors[arc.floorIndex];
  if (!fl) return;
  arc.p1Rounds = 0;
  arc.p2Rounds = 0;
  arc.roundNumber = 1;
  arc.roundsToWin = (arc.mode === 'conquest' && fl.kind !== 'bonus') ? 2 : 1;
  const heroProf = CHARACTERS[arc.heroId] || CHARACTERS.GOSTOSO_DA_PAULISTA;
  hero.profile = heroProf;
  hero.name = heroProf.name;
  state.stageId = fl.stageId;
  syncStageSelectorUI();
  setTitleOpen(false);
  setRosterOpen(false);
  setTowerOverlayOpen(false);
  if (typeof sound.setBgmForStage === 'function') {
    sound.setBgmForStage(state.stageId, true);
    if (bgmTrackLabel) bgmTrackLabel.textContent = sound.getBgmTitle();
  }
  prepareAndRunMatch(heroProf.id, fl.opponentId || 'BIRO', state.stageId, () => {
    resetRound();
  });
}

function advanceTowerAfterVictory() {
  clearTowerTimers();
  const arc = state.arcade;
  if (!arc.active) return;
  const clearedIdx = arc.floorIndex;
  if (arc.floorIndex >= arc.floors.length - 1) {
    arc.cleared = true;
    hideVictoryActions();
    clearTowerProgress();
    syncTowerTitleButton();
    sound.stopAllCinemaAudio(0.10);
    sound.setBgmContext('ending');
    if (bgmTrackLabel) bgmTrackLabel.textContent = sound.getBgmTitle();
    if (arc.mode === 'conquest') {
      // MODO CONQUISTA: grava Coroa e dispara o Final exclusivo estilo Street Fighter II do lutador!
      recordTowerCrown(arc.heroId);
      arc.endingActive = true;
      arc.endingSlide = 0;
      arc.endingTimer = 0;
      arc.quickCompleteActive = false;
      arc.creditsActive = false;
    } else {
      // TORRE RÁPIDA: tela enxuta de conclusão (sem final completo — convida pro Modo Conquista!)
      arc.endingActive = false;
      arc.quickCompleteActive = true;
      arc.quickCompleteTimer = 0;
      arc.creditsActive = false;
    }
    return;
  }
  arc.floorIndex++;
  saveTowerProgress(arc, state.assist.totalCampaignSaves);
  syncTowerTitleButton();
  hideVictoryActions();
  setTowerOverlayOpen(true, clearedIdx);
}

function advanceEndingOrExit() {
  const arc = state.arcade;
  if (!arc || !arc.active) return;
  if (arc.endingActive) {
    const ending = CHARACTER_ENDINGS[arc.heroId] || CHARACTER_ENDINGS.GOSTOSO_DA_PAULISTA;
    const totalSlides = ending && ending.slides ? ending.slides.length : 3;
    if (arc.endingSlide + 1 < totalSlides) {
      arc.endingSlide++;
      arc.endingTimer = 0;
      sound.playUiCursor();
      return;
    }
    arc.endingActive = false;
    arc.creditsActive = true;
    arc.creditsScrollY = 0;
    sound.playUiConfirm();
    return;
  }
  if (arc.quickCompleteActive) {
    arc.quickCompleteActive = false;
    arc.active = false;
    sound.playUiConfirm();
    setTitleOpen(true);
    syncTowerTitleButton();
    return;
  }
  if (arc.creditsActive) {
    exitTowerCreditsToMenu();
  }
}

if (btnTitleTower) {
  btnTitleTower.addEventListener('click', () => {
    sound.unlock();
    sound.playUiConfirm();
    state.versus.active = false;
    if (input) input.setVersusMode(false);
    const saved = loadTowerProgress();
    if (saved && saved.floorIndex > 0 && saved.floorIndex < 8) {
      state.arcade.active = true;
      state.arcade.mode = saved.mode === 'quick' ? 'quick' : 'conquest';
      state.arcade.heroId = saved.heroId;
      state.arcade.floors = buildTowerFloors(saved.heroId);
      if (Array.isArray(saved.floors) && saved.floors.length === state.arcade.floors.length) {
        for (let i = 0; i < saved.floors.length; i++) {
          state.arcade.floors[i].opponentId = saved.floors[i];
        }
      }
      state.arcade.floorIndex = saved.floorIndex;
      state.arcade.roundsToWin = state.arcade.mode === 'conquest' ? 2 : 1;
      state.arcade.totalScore = saved.totalScore || 0;
      state.arcade.maxCombo = saved.maxCombo || 0;
      state.assist.totalCampaignSaves = saved.totalSaves || 0;
      state.arcade.cleared = false;
      state.arcade.endingActive = false;
      state.arcade.quickCompleteActive = false;
      state.arcade.creditsActive = false;
      setTitleOpen(false);
      setTowerOverlayOpen(true, -1);
    } else {
      towerPickPending = true;
      towerSwapHeroPending = false;
      openRosterWithBomb({ guided: true, preferredMode: 'conquest' });
    }
  });
}

if (btnTitleResetTower) {
  btnTitleResetTower.addEventListener('click', () => {
    sound.unlock();
    sound.playUiConfirm();
    abandonTowerRun({ goToTitle: true });
  });
}

// Seletor Modo Torre (CONQUISTA vs RÁPIDA) + Dificuldade (MOLEZA / NORMAL / PESADÃO)
if (btnTmodeConquest) {
  btnTmodeConquest.addEventListener('click', () => {
    sound.unlock();
    sound.playUiCursor();
    selectedTowerMode = 'conquest';
    syncTowerModeUI();
  });
}
if (btnTmodeQuick) {
  btnTmodeQuick.addEventListener('click', () => {
    sound.unlock();
    sound.playUiCursor();
    selectedTowerMode = 'quick';
    syncTowerModeUI();
  });
}
document.querySelectorAll('.tsb-diff').forEach((btn) => {
  btn.addEventListener('click', () => {
    sound.unlock();
    sound.playUiCursor();
    setGameDifficulty(btn.dataset.diff || 'normal');
  });
});
if (btnPauseDifficulty) {
  btnPauseDifficulty.addEventListener('click', () => {
    sound.unlock();
    sound.playUiCursor();
    const order = ['easy', 'normal', 'hard'];
    const cur = (state.ai && state.ai.difficulty) || 'normal';
    const next = order[(order.indexOf(cur) + 1) % order.length];
    setGameDifficulty(next);
  });
}
if (btnContinueYes) {
  btnContinueYes.addEventListener('click', () => {
    if (!continueOpen || continueIsGameOver) return;
    sound.unlock();
    sound.playUiConfirm();
    closeContinueModal();
    launchCurrentTowerFloor();
  });
}
if (btnContinueSwap) {
  btnContinueSwap.addEventListener('click', () => {
    if (!continueOpen || continueIsGameOver) return;
    sound.unlock();
    sound.playUiConfirm();
    closeContinueModal();
    towerSwapHeroPending = true;
    setRosterOpen(true);
  });
}
if (btnContinueQuit) {
  btnContinueQuit.addEventListener('click', () => {
    if (!continueOpen || continueIsGameOver) return;
    sound.unlock();
    triggerTowerGameOver();
  });
}

// Toque/clique em qualquer lugar da Torre pula a espera e já joga na luta!
if (towerModal) {
  towerModal.addEventListener('pointerdown', (e) => {
    if (btnTowerClose && (e.target === btnTowerClose || btnTowerClose.contains(e.target))) return;
    if (btnTowerAbandon && (e.target === btnTowerAbandon || btnTowerAbandon.contains(e.target))) return;
    if (state.arcade && state.arcade.towerOverlayOpen) {
      sound.unlock();
      sound.playUiConfirm();
      launchCurrentTowerFloor();
    }
  });
}

if (btnTowerAbandon) {
  btnTowerAbandon.addEventListener('click', (e) => {
    e.stopPropagation();
    sound.unlock();
    sound.playUiConfirm();
    abandonTowerRun({ goToTitle: true });
  });
}

if (btnTowerClose) {
  btnTowerClose.addEventListener('click', (e) => {
    e.stopPropagation();
    clearTowerTimers();
    sound.playUiCursor();
    setTowerOverlayOpen(false);
    setTitleOpen(true);
    syncTowerTitleButton();
  });
}

function exitTowerCreditsToMenu() {
  if (!state.arcade || !state.arcade.creditsActive) return;
  state.arcade.creditsActive = false;
  state.arcade.endingActive = false;
  state.arcade.quickCompleteActive = false;
  state.arcade.active = false;
  sound.playUiConfirm();
  setTitleOpen(true);
  syncTowerTitleButton();
}
if (canvas) {
  canvas.addEventListener('pointerdown', () => {
    if (state.arcade && (state.arcade.endingActive || state.arcade.quickCompleteActive || state.arcade.creditsActive)) {
      advanceEndingOrExit();
    }
  });
}
  window.addEventListener('keydown', (e) => {
    if (continueOpen && !continueIsGameOver) {
      if (e.code === 'Enter' || e.code === 'Space') {
        const active = document.activeElement;
        if (active && continueModal && continueModal.contains(active) && active.id !== 'btn-continue-yes') {
          return; // deixa menu-nav clicar no botão focado (ex: Trocar Lutador / Desistir)
        }
        e.preventDefault();
        sound.unlock();
        sound.playUiConfirm();
        closeContinueModal();
        launchCurrentTowerFloor();
        return;
      }
    }
    if (state.arcade && state.arcade.towerOverlayOpen && (e.code === 'Enter' || e.code === 'Space')) {
      e.preventDefault();
      sound.unlock();
      sound.playUiConfirm();
      launchCurrentTowerFloor();
      return;
    }
    if (state.arcade && (state.arcade.endingActive || state.arcade.quickCompleteActive || state.arcade.creditsActive) && (e.code === 'Enter' || e.code === 'Space')) {
      e.preventDefault();
      advanceEndingOrExit();
    }
  });

syncDifficultyUI();
syncTowerModeUI();
syncTowerTitleButton();

// =========================================================
// OFICINA DO BETA (Ideias / Lutadores / Cenários / Bugs / Nota)
// Revisada por pares: 1 campo + chips, anti-PII, anti-flood e retorno à origem!
// =========================================================
const CHIP_SVG_PATHS = {
  char: 'M8 1l2.1 4.4L15 6l-3.6 3.3.9 4.7L8 11.7 3.7 14l.9-4.7L1 6l4.9-.6L8 1z',
  stage: 'M8 1.5A4.7 4.7 0 003.3 6.2C3.3 9.7 8 14.6 8 14.6s4.7-4.9 4.7-8.4A4.7 4.7 0 008 1.5zm0 6.4a1.7 1.7 0 110-3.4 1.7 1.7 0 010 3.4z',
  idea: 'M8 1.4a4.6 4.6 0 00-2.6 8.4V12h5.2V9.8A4.6 4.6 0 008 1.4zM5.8 13h4.4v1.6H5.8V13z',
  controles: 'M3 4.5h10a2.5 2.5 0 012.5 2.5v3.2a2.3 2.3 0 01-3.9 1.6L10.3 10.5H5.7l-1.3 1.3A2.3 2.3 0 01.5 10.2V7A2.5 2.5 0 013 4.5z',
  som: 'M2 5.8h3.1L9 2.5v11L5.1 10.2H2V5.8zm9.2-1.4a5 5 0 010 7.2l-1.2-1.2a3.3 3.3 0 000-4.8l1.2-1.2z',
  visual: 'M2 3h12v10H2V3zm2 7.5h8l-2.6-3.4-2 2.5-1.3-1.6L4 10.5z',
  travou: 'M8 1.6L14.8 13.5H1.2L8 1.6zm-.9 4.3v3.8h1.8V5.9H7.1zm0 5v1.6h1.8v-1.6H7.1z',
  amei: 'M8 14.2l-1-.9C3.4 10.1 1.2 8 1.2 5.4A3.6 3.6 0 014.8 1.8c1.3 0 2.5.6 3.2 1.6.7-1 1.9-1.6 3.2-1.6a3.6 3.6 0 013.6 3.6c0 2.6-2.2 4.7-5.8 7.9l-1 .9z',
  bom: 'M2.5 7.8L6.2 11.5 13.6 4.1 12.2 2.7 6.2 8.7 3.9 6.4 2.5 7.8z',
  polir: 'M13.5 3.6l-2.3 2.3-1.1-1.1 2.3-2.3a3.6 3.6 0 00-4.9 4.5L2.3 12.2a1.3 1.3 0 101.8 1.8l5.2-5.2a3.6 3.6 0 004.2-5.2z'
};

const FB_TABS = {
  idea: {
    chips: [
      { id: 'char', label: 'Lutador', placeholder: 'Ex.: Capivara Ninja, Tia do Zap, Sambista...', max: 60 },
      { id: 'stage', label: 'Cenário', placeholder: 'Ex.: Feira de Rua, Maracanã, Pelourinho...', max: 60 },
      { id: 'idea', label: 'Golpe / Ideia', placeholder: 'O que deixaria esse arcade ainda melhor?', max: 80 }
    ],
    required: true,
    note: 'Desenvolvido por @xrafamass no tempo livre • leio tudo no ritmo da oficina.'
  },
  bug: {
    chips: [
      { id: 'controles', label: 'Controles', placeholder: 'O que aconteceu? (ex.: botão SP travou no Android)', max: 90 },
      { id: 'som', label: 'Som', placeholder: 'O que aconteceu? (ex.: áudio cortou no especial)', max: 90 },
      { id: 'visual', label: 'Visual', placeholder: 'O que aconteceu? (ex.: sprite cortou na tela)', max: 90 },
      { id: 'travou', label: 'Travou', placeholder: 'Em qual golpe, cenário ou momento travou?', max: 90 }
    ],
    required: true,
    note: 'Enviamos só versão, lutador, cenário e formato da tela (zero dados pessoais).'
  },
  pulse: {
    chips: [
      { id: 'amei', label: 'Amei', placeholder: 'Quer deixar um recado rápido pro Beta? (opcional)', max: 80 },
      { id: 'bom', label: 'Bom', placeholder: 'O que você mais curtiu ou ajustaria? (opcional)', max: 80 },
      { id: 'polir', label: 'Falta polir', placeholder: 'Conta rapidinho o que dá pra melhorar (opcional)', max: 80 }
    ],
    required: false,
    note: 'Sua nota ajuda a guiar as melhorias de 2027 • desenvolvido por @xrafamass.'
  }
};

let suggestOrigin = 'title';
let activeFbTab = 'idea';
let activeFbChip = 'char';
let lastFbSentAt = 0;

function showSuggestStatus(msg, isError = false) {
  if (!suggestStatus) return;
  suggestStatus.textContent = msg;
  suggestStatus.classList.toggle('is-error', Boolean(isError));
  suggestStatus.hidden = false;
}

function clearSuggestStatus() {
  if (!suggestStatus) return;
  suggestStatus.hidden = true;
  suggestStatus.textContent = '';
  suggestStatus.classList.remove('is-error');
}

function renderSuggestTabState() {
  const cfg = FB_TABS[activeFbTab] || FB_TABS.idea;
  if (!cfg.chips.some((c) => c.id === activeFbChip)) {
    activeFbChip = cfg.chips[0].id;
  }
  const chipCfg = cfg.chips.find((c) => c.id === activeFbChip) || cfg.chips[0];

  const tabBtns = document.querySelectorAll('.suggest-tab');
  for (let i = 0; i < tabBtns.length; i++) {
    const isAct = tabBtns[i].dataset.fbTab === activeFbTab;
    tabBtns[i].classList.toggle('is-active', isAct);
    tabBtns[i].setAttribute('aria-selected', String(isAct));
  }

  if (suggestChips) {
    suggestChips.innerHTML = '';
    for (let i = 0; i < cfg.chips.length; i++) {
      const c = cfg.chips[i];
      const b = document.createElement('button');
      b.type = 'button';
      b.className = `suggest-chip${c.id === activeFbChip ? ' is-active' : ''}`;
      const icoPath = CHIP_SVG_PATHS[c.id];
      if (icoPath) {
        b.innerHTML = `<svg class="ui-ico" viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="${icoPath}"/></svg><span>${c.label}</span>`;
      } else {
        b.textContent = c.label;
      }
      b.setAttribute('role', 'radio');
      b.setAttribute('aria-checked', String(c.id === activeFbChip));
      b.addEventListener('click', () => {
        sound.playUiCursor();
        activeFbChip = c.id;
        clearSuggestStatus();
        renderSuggestTabState();
      });
      suggestChips.appendChild(b);
    }
  }

  if (suggestInput) {
    suggestInput.maxLength = chipCfg.max;
    suggestInput.placeholder = chipCfg.placeholder;
    suggestInput.required = Boolean(cfg.required);
  }
  if (suggestNote) {
    suggestNote.textContent = cfg.note;
  }
}

document.querySelectorAll('.suggest-tab').forEach((btn) => {
  btn.addEventListener('click', () => {
    sound.playUiCursor();
    activeFbTab = btn.dataset.fbTab || 'idea';
    activeFbChip = FB_TABS[activeFbTab].chips[0].id;
    clearSuggestStatus();
    renderSuggestTabState();
    if (suggestInput) {
      try { suggestInput.focus(); } catch (_) {}
    }
  });
});

function setSuggestOpen(open, opts = {}) {
  suggestOpen = Boolean(open);
  if (suggestOpen) {
    suggestOrigin = opts.origin || (pauseOpen ? 'pause' : 'title');
    activeFbTab = opts.tab || (suggestOrigin === 'pause' ? 'bug' : 'idea');
    activeFbChip = FB_TABS[activeFbTab].chips[0].id;
    clearSuggestStatus();
    renderSuggestTabState();
    if (suggestInput) suggestInput.value = '';
    if (suggestHp) suggestHp.value = '';
    if (btnSuggestSend) {
      btnSuggestSend.disabled = false;
      btnSuggestSend.textContent = 'ENVIAR ▶';
    }
  }
  if (suggestModal) suggestModal.hidden = !suggestOpen;
  if (suggestOpen && suggestInput) {
    window.setTimeout(() => {
      try { suggestInput.focus(); } catch (_) {}
    }, 30);
  }
  syncPausedState();
}

function makeSlug(raw, maxLen = 36) {
  return String(raw || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/^(o|a|os|as|um|uma|quero|coloca|bota|poe)\s+/i, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, maxLen) || 'outro';
}

function shortId3() {
  return (Date.now().toString(36).slice(-2) + Math.random().toString(36).slice(2, 3)).toLowerCase();
}

function containsBlockedPiiOrLink(text) {
  if (!text) return false;
  if (/(https?:\/\/|www\.|\.[a-z]{2,3}(\/|$)|@)/i.test(text)) return true;
  if (/\d{8,}/.test(text.replace(/[\s.-]/g, ''))) return true;
  return false;
}

function submitBetaFeedback(rawText) {
  // Honeypot anti-bot
  if (suggestHp && suggestHp.value.trim() !== '') {
    return { ok: true, msg: '★ ANOTADO NA OFICINA! VALEU!' };
  }

  const cfg = FB_TABS[activeFbTab] || FB_TABS.idea;
  const clean = String(rawText || '').replace(/\s+/g, ' ').trim().slice(0, 90);

  if (cfg.required && clean.length < 3) {
    return { ok: false, msg: 'Escreve pelo menos 3 letrinhas pra gente entender!' };
  }
  if (activeFbTab === 'bug' && clean.length < 6) {
    return { ok: false, msg: 'Conta rapidinho o que aconteceu (mínimo 6 caracteres).' };
  }
  if (clean && /^(.)\1{3,}$/.test(clean.replace(/\s+/g, ''))) {
    return { ok: false, msg: 'Capricha um pouquinho mais na mensagem!' };
  }
  if (containsBlockedPiiOrLink(clean)) {
    return { ok: false, msg: 'Sem links, @ ou telefones, por favor!' };
  }

  const now = Date.now();
  if (now - BOOT_OPENED_AT < 8000) {
    return { ok: false, msg: 'Joga uns segundinhos antes de enviar sua ficha!' };
  }
  if (now - lastFbSentAt < 25000) {
    return { ok: false, msg: 'Aguarde alguns segundos antes de enviar outra ficha.' };
  }

  // Cota diária suave (3 envios/dia por aba) + deduplicação local
  const today = new Date().toISOString().slice(0, 10);
  const dedupKey = `${today}:${activeFbTab}:${activeFbChip}:${makeSlug(clean, 24)}`;
  let hist = [];
  try {
    hist = JSON.parse(localStorage.getItem('bpr_fb_history_v1') || '[]');
    if (!Array.isArray(hist)) hist = [];
  } catch (_) {
    hist = [];
  }
  const sameDayTabCount = hist.filter((h) => h && h.day === today && h.tab === activeFbTab).length;
  if (sameDayTabCount >= 3) {
    return { ok: false, msg: 'Limite diário dessa aba atingido — valeu pela força! Volta amanhã.' };
  }
  if (hist.some((h) => h && h.key === dedupKey)) {
    return { ok: true, msg: '★ JÁ ANOTAMOS ESSA HOJE! VALEU!' };
  }

  let eventPath = '';
  let eventTitle = '';
  const verCompact = APP_VERSION.replace(/\./g, '');
  const charTag = (hero.profile?.shortName || 'NONE').slice(0, 12);
  const stageTag = (STAGE_BY_ID[state.stageId]?.shortName || 'RUA').slice(0, 12);
  const devTag = detectDeviceCode();

  if (activeFbTab === 'idea') {
    if (activeFbChip === 'char') {
      eventPath = `fb/char/${makeSlug(clean, 36)}`;
      eventTitle = `Ideia Lutador: ${clean}`;
    } else if (activeFbChip === 'stage') {
      eventPath = `fb/stage/${makeSlug(clean, 36)}`;
      eventTitle = `Ideia Cenário: ${clean}`;
    } else {
      eventPath = `fb/idea/${makeSlug(clean, 18)}-${shortId3()}`;
      eventTitle = `Ideia: ${clean}`;
    }
  } else if (activeFbTab === 'bug') {
    eventPath = `fb/bug/${activeFbChip}/${verCompact}-${shortId3()}`;
    eventTitle = `[${APP_VERSION}|${charTag}|${stageTag}|${devTag}] ${clean}`.slice(0, 130);
  } else {
    if (clean) {
      eventPath = `fb/pulse/${activeFbChip}/${shortId3()}`;
      eventTitle = `Beta (${activeFbChip}): ${clean}`.slice(0, 120);
    } else {
      eventPath = `fb/pulse/${activeFbChip}`;
      eventTitle = `Beta Pulse: ${activeFbChip}`;
    }
  }

  sendGoatCounterEvent(eventPath, eventTitle);
  lastFbSentAt = now;

  try {
    hist.push({ key: dedupKey, day: today, tab: activeFbTab, chip: activeFbChip, text: clean, at: new Date().toISOString() });
    localStorage.setItem('bpr_fb_history_v1', JSON.stringify(hist.slice(-40)));
  } catch (_) {}

  return { ok: true, msg: '★ ANOTADO NA OFICINA! VALEU!' };
}

function restartPyxMascotAnim() {
  const el = document.getElementById('pyx-pix-mascot');
  if (!el) return;
  el.classList.remove('is-animating');
  void el.offsetWidth;
  el.classList.add('is-animating');
}

const pyxPixMascotEl = document.getElementById('pyx-pix-mascot');
if (pyxPixMascotEl) {
  pyxPixMascotEl.addEventListener('click', restartPyxMascotAnim);
}

if (btnTitleSuggest) {
  btnTitleSuggest.addEventListener('click', () => {
    sound.unlock();
    sound.playUiCursor();
    setSuggestOpen(true, { origin: 'title', tab: 'idea' });
    restartPyxMascotAnim();
  });
}

if (btnPauseFeedback) {
  btnPauseFeedback.addEventListener('click', () => {
    sound.unlock();
    sound.playUiCursor();
    setSuggestOpen(true, { origin: 'pause', tab: 'bug' });
    restartPyxMascotAnim();
  });
}

if (btnSuggestCancel) {
  btnSuggestCancel.addEventListener('click', () => {
    sound.playUiCursor();
    setSuggestOpen(false);
  });
}

if (btnCopyPix) {
  const PIX_KEY = 'rafamass@proton.me';
  btnCopyPix.addEventListener('click', () => {
    sound.unlock();
    sound.playUiConfirm();
    const doneCopy = () => {
      if (copyPixLabel) copyPixLabel.textContent = '✓ COPIADO!';
      else btnCopyPix.textContent = '✓ PIX COPIADO!';
      showSuggestStatus(`★ CHAVE PIX COPIADA: ${PIX_KEY} (PIX FIXO R$ 13)`, false);
      window.setTimeout(() => {
        if (copyPixLabel) copyPixLabel.textContent = 'COPIAR PIX';
        else btnCopyPix.textContent = 'COPIAR PIX';
      }, 2200);
    };
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(PIX_KEY).then(doneCopy, doneCopy);
    } else {
      try {
        const tmp = document.createElement('textarea');
        tmp.value = PIX_KEY;
        tmp.style.position = 'fixed';
        tmp.style.left = '-9999px';
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand('copy');
        document.body.removeChild(tmp);
      } catch (_) {}
      doneCopy();
    }
  });
}

if (suggestModal) {
  suggestModal.addEventListener('click', (e) => {
    if (e.target === suggestModal) {
      sound.playUiCursor();
      setSuggestOpen(false);
    }
  });
}

if (suggestForm) {
  suggestForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!suggestInput) return;
    const res = submitBetaFeedback(suggestInput.value);
    if (!res.ok) {
      sound.playUiCursor();
      showSuggestStatus(res.msg, true);
      suggestInput.focus();
      return;
    }
    sound.unlock();
    sound.playUiConfirm();
    showSuggestStatus(res.msg, false);
    if (btnSuggestSend) {
      btnSuggestSend.disabled = true;
      btnSuggestSend.textContent = '✓ ENVIADO!';
    }
    window.setTimeout(() => {
      setSuggestOpen(false);
    }, 1050);
  });
}

if (btnTitleQuick) {
  btnTitleQuick.addEventListener('click', () => {
    confirmRosterSelection();
  });
}

if (btnTitleGuide) {
  btnTitleGuide.addEventListener('click', () => {
    sound.unlock();
    sound.playUiCursor();
    setGuideOpen(true);
  });
}

if (btnRosterBack) {
  btnRosterBack.addEventListener('click', () => {
    sound.unlock();
    sound.playUiCursor();
    if (versusPick.active) {
      if (versusPick.p2Locked) {
        versusPick.p2Locked = false;
        versusPick.turn = 'p2';
        renderRosterGrid();
        syncVersusPickBarUI();
        return;
      }
      if (versusPick.p1Locked) {
        versusPick.p1Locked = false;
        versusPick.turn = 'p1';
        renderRosterGrid();
        syncVersusPickBarUI();
        return;
      }
      versusPick.active = false;
      setTitleOpen(true);
      return;
    }
    if (wizardState.step === 3 && wizardState.fighterLocked) {
      wizardState.fighterLocked = false;
      stopRosterHeroShowcase();
      const activeEntry = ROSTER.find((r) => r.id === selectedRosterId) || ROSTER[0];
      updateRosterPreview(activeEntry);
      return;
    }
    if (wizardState.guided && wizardState.step === 3) {
      wizardState.fighterLocked = false;
      stopRosterHeroShowcase();
      wizardState.step = 2;
      renderWizardStep(true);
      return;
    }
    if (wizardState.guided && wizardState.step === 2) {
      wizardState.step = 1;
      renderWizardStep(true);
      return;
    }
    towerPickPending = false;
    towerSwapHeroPending = false;
    if (hasStartedFirstMatch && !wizardState.guided) {
      setRosterOpen(false);
    } else {
      setTitleOpen(true);
    }
  });
}

if (btnRoster) {
  btnRoster.addEventListener('click', () => {
    sound.unlock();
    if (rosterOpen) {
      towerSwapHeroPending = false;
      setRosterOpen(false);
      sound.playToggle(false);
    } else {
      if (state.versus && state.versus.active) {
        openRosterWithBomb({ versus: true });
        return;
      }
      if (state.arcade && state.arcade.active) {
        towerSwapHeroPending = true;
      }
      openRosterWithBomb();
    }
  });
}

if (btnRosterStart) {
  btnRosterStart.addEventListener('click', () => {
    confirmRosterSelection();
  });
}

if (rosterModal) {
  rosterModal.addEventListener('click', (e) => {
    if (wizardState.guided) return; // No fluxo guiado de 3 passos, use o botão VOLTAR/CAPA pra não perder o passo por toque acidental!
    const clickedBackdrop = e.target === rosterModal || !e.target.closest('.roster-slot, button, a, input, select, .roster-footer, .roster-tower-bar, .roster-header, .wizard-panel, .wizard-stepper, .wizard-summary-bar');
    if (clickedBackdrop) {
      sound.playUiCursor();
      if (hasStartedFirstMatch && !towerPickPending && !towerSwapHeroPending) {
        setRosterOpen(false);
      } else {
        towerPickPending = false;
        towerSwapHeroPending = false;
        setTitleOpen(true);
      }
    }
  });
}

if (btnVictoryRematch) {
  btnVictoryRematch.addEventListener('click', () => {
    sound.unlock();
    sound.playUiConfirm();
    if (state.versus && state.versus.active) {
      startVersusMatch(state.versus.p1Id, state.versus.p2Id, false);
    } else {
      resetRound();
    }
  });
}

if (btnVictoryRoster) {
  btnVictoryRoster.addEventListener('click', () => {
    sound.unlock();
    sound.stopVictoryAudio(0.10, true);
    if (state.versus && state.versus.active) {
      openRosterWithBomb({ versus: true });
    } else {
      openRosterWithBomb();
    }
  });
}

if (btnVictoryTitle) {
  btnVictoryTitle.addEventListener('click', () => {
    sound.unlock();
    sound.stopVictoryAudio(0.10, true);
    state.versus.active = false;
    if (input) input.setVersusMode(false);
    setTitleOpen(true);
    sound.playUiCursor();
  });
}

renderRosterGrid();
setTitleOpen(false);

if (btnGuide) {
  btnGuide.addEventListener('click', () => {
    sound.unlock();
    setGuideOpen(!guideOpen);
    sound.playToggle(guideOpen);
  });
}

if (btnGuideClose) {
  btnGuideClose.addEventListener('click', () => {
    sound.unlock();
    setGuideOpen(false);
    sound.playUiConfirm();
  });
}

if (guideModal) {
  guideModal.addEventListener('click', (e) => {
    if (e.target === guideModal) {
      setGuideOpen(false);
      sound.playUiCursor();
    }
  });
}

// Navegação 100% Teclado + Pilha Única de Escape (zero conflitos entre modais!)
bindKeyboardMenuNav({
  sound,
  isHudEditing: () => Boolean(hudEditor && hudEditor.editing),
  isSplashOpen: () => Boolean(splashOpen),
  onToggleStage: () => {
    if (btnRosterStage && !btnRosterStage.hidden) btnRosterStage.click();
  },
  onEscape: (e) => {
    if (splashOpen) return;
    if (controlsOpen) {
      e.preventDefault();
      if (input && input.isRebinding()) {
        input.cancelRebind();
        controlsUiState.listeningAction = '';
        renderControlsModal();
      } else {
        setControlsOpen(false);
      }
      sound.playUiCursor();
    } else if (suggestOpen) {
      e.preventDefault();
      setSuggestOpen(false);
      sound.playUiCursor();
    } else if (guideOpen) {
      e.preventDefault();
      setGuideOpen(false);
      sound.playUiCursor();
    } else if (hudEditor && hudEditor.editing) {
      e.preventDefault();
      hudEditor.cancel();
      sound.playUiCursor();
    } else if (continueOpen) {
      e.preventDefault();
      if (!continueIsGameOver) triggerTowerGameOver();
    } else if (pauseOpen) {
      e.preventDefault();
      setPauseOpen(false);
      sound.playUiCursor();
    } else if (state.arcade && state.arcade.towerOverlayOpen) {
      e.preventDefault();
      clearTowerTimers();
      setTowerOverlayOpen(false);
      setTitleOpen(true);
      syncTowerTitleButton();
      sound.playUiCursor();
    } else if (state.arcade && (state.arcade.endingActive || state.arcade.quickCompleteActive || state.arcade.creditsActive)) {
      e.preventDefault();
      advanceEndingOrExit();
    } else if (rosterOpen) {
      e.preventDefault();
      if (wizardState.guided && wizardState.step === 3 && wizardState.fighterLocked) {
        wizardState.fighterLocked = false;
        const activeEntry = ROSTER.find((r) => r.id === selectedRosterId) || ROSTER[0];
        updateRosterPreview(activeEntry);
        sound.playUiCursor();
        return;
      }
      if (wizardState.guided && wizardState.step > 1) {
        wizardState.fighterLocked = false;
        wizardState.step--;
        renderWizardStep(true);
        sound.playUiCursor();
        return;
      }
      if (hasStartedFirstMatch && !towerPickPending && !towerSwapHeroPending && !wizardState.guided) {
        setRosterOpen(false);
      } else {
        towerPickPending = false;
        towerSwapHeroPending = false;
        setTitleOpen(true);
      }
      sound.playUiCursor();
    } else if (!titleOpen) {
      e.preventDefault();
      setPauseOpen(true);
      sound.playUiCursor();
    }
  }
});

if (btnPause) {
  btnPause.addEventListener('click', () => {
    sound.unlock();
    if (guideOpen) setGuideOpen(false);
    setPauseOpen(!pauseOpen);
    sound.playUiCursor();
  });
}
if (btnPauseResume) {
  btnPauseResume.addEventListener('click', () => {
    sound.unlock();
    setPauseOpen(false);
    sound.playUiConfirm();
  });
}
if (btnPauseRoster) {
  btnPauseRoster.addEventListener('click', () => {
    sound.unlock();
    setPauseOpen(false);
    if (state.versus && state.versus.active) {
      openRosterWithBomb({ versus: true });
      return;
    }
    if (state.arcade && state.arcade.active) {
      towerSwapHeroPending = true;
    }
    openRosterWithBomb();
  });
}
if (btnPauseGuide) {
  btnPauseGuide.addEventListener('click', () => {
    sound.unlock();
    setPauseOpen(false);
    setGuideOpen(true);
    sound.playUiCursor();
  });
}
if (btnPauseAbandonTower) {
  btnPauseAbandonTower.addEventListener('click', () => {
    sound.unlock();
    sound.playUiConfirm();
    abandonTowerRun({ goToTitle: true });
  });
}
if (btnPauseTitle) {
  btnPauseTitle.addEventListener('click', () => {
    sound.unlock();
    sound.stopAllCinemaAudio(0.08);
    setPauseOpen(false);
    setTitleOpen(true);
    syncTowerTitleButton();
    sound.playUiCursor();
  });
}
function syncAnnouncerUI() {
  const on = sound.isAnnouncerEnabled();
  if (pauseAnnouncerLabel) pauseAnnouncerLabel.textContent = on ? 'ON' : 'OFF';
  if (btnPauseAnnouncer) {
    btnPauseAnnouncer.setAttribute('aria-pressed', String(on));
    btnPauseAnnouncer.classList.toggle('is-muted', !on);
  }
}
syncAnnouncerUI();
if (btnPauseAnnouncer) {
  btnPauseAnnouncer.addEventListener('click', () => {
    sound.unlock();
    const next = !sound.isAnnouncerEnabled();
    sound.setAnnouncerEnabled(next);
    syncAnnouncerUI();
    sound.playToggle(next);
  });
}
if (btnPauseSplash) {
  btnPauseSplash.addEventListener('click', () => {
    replayAnimatedSplash();
  });
}
if (titleLogoTrigger) {
  titleLogoTrigger.style.cursor = 'pointer';
  titleLogoTrigger.title = 'Clique para rever a abertura animada';
  titleLogoTrigger.addEventListener('click', () => {
    replayAnimatedSplash();
  });
}
if (pauseModal) {
  pauseModal.addEventListener('click', (e) => {
    if (e.target === pauseModal || !e.target.closest('button, a, input, select, textarea')) {
      setPauseOpen(false);
      sound.playUiCursor();
    }
  });
}

function syncReduceFlashUI() {
  const on = Boolean(state.reduceFlash);
  if (btnReduceFlash) {
    btnReduceFlash.classList.toggle('active', on);
    btnReduceFlash.setAttribute('aria-pressed', String(on));
    btnReduceFlash.textContent = on ? 'FLASH: SUAVE' : 'FLASH: NORMAL';
  }
}
try {
  const savedFlash = localStorage.getItem('bpr_reduce_flash');
  if (savedFlash === '1' || savedFlash === '0') {
    state.reduceFlash = savedFlash === '1';
  } else if (typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    state.reduceFlash = true;
  }
} catch (_) {
  state.reduceFlash = false;
}
syncReduceFlashUI();
if (btnReduceFlash) {
  btnReduceFlash.addEventListener('click', () => {
    sound.unlock();
    state.reduceFlash = !state.reduceFlash;
    try { localStorage.setItem('bpr_reduce_flash', state.reduceFlash ? '1' : '0'); } catch (_) {}
    syncReduceFlashUI();
    sound.playToggle(state.reduceFlash);
  });
}

// Seletor de cor do LED do direcional (6 cores: rosa, azul, verde, amarelo, vermelho, branco)
const DPAD_LED_COLORS = [
  { id: 'rosa', label: 'ROSA' },
  { id: 'azul', label: 'AZUL' },
  { id: 'verde', label: 'VERDE' },
  { id: 'amarelo', label: 'AMARELO' },
  { id: 'vermelho', label: 'VERMELHO' },
  { id: 'branco', label: 'BRANCO' }
];
const DPAD_LED_KEY = 'bpr_dpad_led_v1';
let currentDpadLed = 'rosa';
let dpadLedPreviewTimer = 0;
const dpadLedSwatches = Array.from(document.querySelectorAll('[data-dpad-led-opt]'));
const btnPauseDpadLed = document.getElementById('btn-pause-dpad-led');
const pauseDpadLedDot = document.getElementById('pause-dpad-led-dot');
const pauseDpadLedLabel = document.getElementById('pause-dpad-led-label');

function applyDpadLedColor(colorId, { save = true, preview = false } = {}) {
  const found = DPAD_LED_COLORS.find((c) => c.id === colorId) || DPAD_LED_COLORS[0];
  currentDpadLed = found.id;
  if (dpadZone) {
    if (found.id === 'rosa') delete dpadZone.dataset.dpadLed;
    else dpadZone.dataset.dpadLed = found.id;
  }
  for (let i = 0; i < dpadLedSwatches.length; i++) {
    const sw = dpadLedSwatches[i];
    const active = sw.dataset.dpadLedOpt === found.id;
    sw.classList.toggle('active', active);
    sw.setAttribute('aria-checked', String(active));
  }
  if (pauseDpadLedLabel) pauseDpadLedLabel.textContent = found.label;
  if (pauseDpadLedDot) {
    pauseDpadLedDot.className = `pause-led-dot is-${found.id}`;
  }
  if (save) {
    try { localStorage.setItem(DPAD_LED_KEY, found.id); } catch (_) {}
  }
  if (preview && dpadZone) {
    if (dpadLedPreviewTimer) clearTimeout(dpadLedPreviewTimer);
    dpadZone.dataset.dpadState = 'UL';
    dpadLedPreviewTimer = window.setTimeout(() => {
      dpadLedPreviewTimer = 0;
      if (input && typeof input._syncDpadVisual === 'function') {
        input._lastDpadVisual = '';
        input._syncDpadVisual();
      } else if (dpadZone) {
        dpadZone.dataset.dpadState = 'N';
      }
    }, 900);
  }
}

try {
  const savedLed = localStorage.getItem(DPAD_LED_KEY);
  if (savedLed) applyDpadLedColor(savedLed, { save: false, preview: false });
  else applyDpadLedColor('rosa', { save: false, preview: false });
} catch (_) {
  applyDpadLedColor('rosa', { save: false, preview: false });
}

for (let i = 0; i < dpadLedSwatches.length; i++) {
  const sw = dpadLedSwatches[i];
  sw.addEventListener('click', () => {
    sound.unlock();
    applyDpadLedColor(sw.dataset.dpadLedOpt, { save: true, preview: true });
    sound.playUiConfirm();
  });
}

if (btnPauseDpadLed) {
  btnPauseDpadLed.addEventListener('click', () => {
    sound.unlock();
    const idx = DPAD_LED_COLORS.findIndex((c) => c.id === currentDpadLed);
    const next = DPAD_LED_COLORS[(idx + 1) % DPAD_LED_COLORS.length];
    applyDpadLedColor(next.id, { save: true, preview: false });
    sound.playUiConfirm();
  });
}

function toggleHudEditorDirect() {
  sound.unlock();
  if (guideOpen) setGuideOpen(false);
  if (pauseOpen) setPauseOpen(false);
  if (hudEditor.editing) hudEditor.cancel();
  else hudEditor.open();
  sound.playToggle(hudEditor.editing);
}

btnEditHud.addEventListener('click', toggleHudEditorDirect);
if (btnEditHudTop) {
  btnEditHudTop.addEventListener('click', toggleHudEditorDirect);
}

// =========================================================
// INSTALAÇÃO OFFLINE (PWA) — 1 TOQUE NO ANDROID/CHROME + DICA NO IOS
// =========================================================
let deferredInstallPrompt = null;

function isAppInstalledStandalone() {
  try {
    return (
      window.matchMedia('(display-mode: standalone)').matches ||
      window.matchMedia('(display-mode: fullscreen)').matches ||
      window.navigator.standalone === true
    );
  } catch (_) {
    return false;
  }
}

function syncInstallButtonsUI() {
  const installed = isAppInstalledStandalone();
  if (btnTitleInstall) btnTitleInstall.hidden = installed;
  if (btnPauseInstall) btnPauseInstall.hidden = installed;
  if (titleInstallSub && !installed) {
    titleInstallSub.textContent = 'PWA NO NAVEGADOR OU APK ANDROID (ANTIVÍRUS)';
  }
  if (installPwaSub) {
    installPwaSub.textContent = deferredInstallPrompt
      ? 'Toque aqui para instalar direto no aparelho (100% offline)'
      : 'iPhone, Android e PC • leve, 100% offline e atualiza sozinho';
  }
}

function showInstallTipToast(text = '') {
  if (!installTipToast) return;
  if (installTipBody) {
    installTipBody.textContent = text;
    installTipBody.hidden = !text;
  }
  installTipToast.hidden = false;
}

function openInstallChooser() {
  sound.unlock();
  sound.playUiConfirm();
  syncInstallButtonsUI();
  showInstallTipToast('');
}

async function triggerPwaInstall() {
  sound.unlock();
  sound.playUiConfirm();
  if (deferredInstallPrompt) {
    try {
      deferredInstallPrompt.prompt();
      const choice = await deferredInstallPrompt.userChoice;
      if (choice && choice.outcome === 'accepted') {
        deferredInstallPrompt = null;
        if (btnTitleInstall) btnTitleInstall.hidden = true;
        if (btnPauseInstall) btnPauseInstall.hidden = true;
        if (installTipToast) installTipToast.hidden = true;
      }
      return;
    } catch (_) {}
  }
  const ua = navigator.userAgent || '';
  const isIOS = /iPad|iPhone|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  if (isIOS) {
    showInstallTipToast('No iPhone/iPad (Safari): toque em Compartilhar (↑) na barra inferior e escolha "Adicionar à Tela de Início" para jogar offline!');
  } else {
    showInstallTipToast('Para instalar pelo navegador: abra o menu (⋮ ou ícone de instalar na barra de endereço) e toque em "Instalar Bora Pra Rua".');
  }
}

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredInstallPrompt = e;
  syncInstallButtonsUI();
});

window.addEventListener('appinstalled', () => {
  deferredInstallPrompt = null;
  if (btnTitleInstall) btnTitleInstall.hidden = true;
  if (btnPauseInstall) btnPauseInstall.hidden = true;
  if (installTipToast) installTipToast.hidden = true;
});

if (btnTitleInstall) btnTitleInstall.addEventListener('click', openInstallChooser);
if (btnPauseInstall) {
  btnPauseInstall.addEventListener('click', () => {
    setPauseOpen(false);
    openInstallChooser();
  });
}
if (btnInstallPwa) btnInstallPwa.addEventListener('click', triggerPwaInstall);
if (btnInstallApk) {
  btnInstallApk.addEventListener('click', () => {
    sound.unlock();
    sound.playUiConfirm();
    sendGoatCounterEvent('install/apk-click', `APK Download Click (${APP_VERSION})`);
  });
}
if (btnInstallTipClose) {
  btnInstallTipClose.addEventListener('click', () => {
    sound.playUiCursor();
    if (installTipToast) installTipToast.hidden = true;
  });
}
if (installTipToast) {
  installTipToast.addEventListener('click', (e) => {
    if (e.target === installTipToast) {
      sound.playUiCursor();
      installTipToast.hidden = true;
    }
  });
}
syncInstallButtonsUI();

if (btnHitbox) {
  btnHitbox.addEventListener('click', () => {
    sound.unlock();
    state.showHitboxes = !state.showHitboxes;
    btnHitbox.classList.toggle('active', state.showHitboxes);
    btnHitbox.setAttribute('aria-pressed', String(state.showHitboxes));
    sound.playToggle(state.showHitboxes);
  });
}

// Controles independentes de Vibração: Tudo ON/OFF, só Direcional e só Botões (salvo em localStorage!)
function syncHapticsUI(pulsePreview = false) {
  const h = input.getHaptics();
  const anyOn = h.dpad || h.buttons;
  const allOn = h.dpad && h.buttons;

  if (vibrateModeLabel) {
    vibrateModeLabel.textContent = allOn ? 'TUDO' : h.buttons ? 'BOT' : h.dpad ? 'DIR' : 'OFF';
  }
  if (btnVibrate) {
    btnVibrate.classList.toggle('active', anyOn);
    btnVibrate.setAttribute('aria-pressed', String(anyOn));
  }
  if (btnVibAll) {
    btnVibAll.classList.toggle('active', allOn);
    btnVibAll.setAttribute('aria-pressed', String(allOn));
  }
  if (btnVibDpad) {
    btnVibDpad.classList.toggle('active', h.dpad);
    btnVibDpad.setAttribute('aria-pressed', String(h.dpad));
  }
  if (btnVibButtons) {
    btnVibButtons.classList.toggle('active', h.buttons);
    btnVibButtons.setAttribute('aria-pressed', String(h.buttons));
  }

  if (pulsePreview && anyOn && typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
    try { navigator.vibrate([26, 24, 42]); } catch (_) {}
  }
}

if (btnVibrate) {
  btnVibrate.addEventListener('click', () => {
    sound.unlock();
    const h = input.getHaptics();
    // Cicla: TUDO -> SÓ BOTÕES -> SÓ DIRECIONAL -> OFF -> TUDO
    if (h.dpad && h.buttons) input.setHaptics({ dpad: false, buttons: true });
    else if (!h.dpad && h.buttons) input.setHaptics({ dpad: true, buttons: false });
    else if (h.dpad && !h.buttons) input.setHaptics({ dpad: false, buttons: false });
    else input.setHaptics({ dpad: true, buttons: true });
    const next = input.getHaptics();
    sound.playToggle(next.dpad || next.buttons);
    syncHapticsUI(true);
  });
}

if (btnVibAll) {
  btnVibAll.addEventListener('click', () => {
    sound.unlock();
    const h = input.getHaptics();
    const nextAll = !(h.dpad && h.buttons);
    input.setHaptics({ dpad: nextAll, buttons: nextAll });
    sound.playToggle(nextAll);
    syncHapticsUI(nextAll);
  });
}

if (btnVibDpad) {
  btnVibDpad.addEventListener('click', () => {
    sound.unlock();
    const h = input.getHaptics();
    input.setHaptics({ dpad: !h.dpad });
    sound.playToggle(!h.dpad);
    syncHapticsUI(!h.dpad);
  });
}

if (btnVibButtons) {
  btnVibButtons.addEventListener('click', () => {
    sound.unlock();
    const h = input.getHaptics();
    input.setHaptics({ buttons: !h.buttons });
    sound.playToggle(!h.buttons);
    syncHapticsUI(!h.buttons);
  });
}

syncHapticsUI(false);

btnSound.addEventListener('click', () => {
  const next = !sound.enabled;
  sound.setEnabled(next);
  if (splashAudio) {
    try {
      splashAudio.muted = !next;
      if (!next) splashAudio.pause();
    } catch (_) {}
  }
  if (next) sound.unlock({ startBgm: !splashOpen });
  btnSound.classList.toggle('active', next);
  btnSound.setAttribute('aria-pressed', String(next));
  if (next) sound.playToggle(true);
});

function syncBgmLabel() {
  if (bgmTrackLabel) {
    bgmTrackLabel.textContent = sound.getBgmTitle().toUpperCase();
  }
}

syncBgmLabel();

if (btnBgmNext) {
  btnBgmNext.addEventListener('click', () => {
    sound.unlock();
    sound.cycleBgm();
    syncBgmLabel();
    sound.playUiConfirm();
  });
}

function syncSpriteModeUI() {
  const on = Boolean(renderer && renderer.spriteSheets && renderer.spriteSheets.enabled);
  if (btnSpriteModeSheet) {
    btnSpriteModeSheet.classList.toggle('active', on);
    btnSpriteModeSheet.setAttribute('aria-pressed', String(on));
  }
  if (btnSpriteModeVector) {
    btnSpriteModeVector.classList.toggle('active', !on);
    btnSpriteModeVector.setAttribute('aria-pressed', String(!on));
  }
}
syncSpriteModeUI();

if (btnSpriteModeSheet) {
  btnSpriteModeSheet.addEventListener('click', () => {
    sound.unlock();
    if (renderer && renderer.spriteSheets) renderer.spriteSheets.setEnabled(true);
    syncSpriteModeUI();
    sound.playUiConfirm();
  });
}
if (btnSpriteModeVector) {
  btnSpriteModeVector.addEventListener('click', () => {
    sound.unlock();
    if (renderer && renderer.spriteSheets) renderer.spriteSheets.setEnabled(false);
    syncSpriteModeUI();
    sound.playUiConfirm();
  });
}

function isFullscreenActive() {
  return Boolean(document.fullscreenElement || document.webkitFullscreenElement);
}

function syncFullscreenUI() {
  const active = isFullscreenActive();
  if (btnFullscreen) {
    btnFullscreen.classList.toggle('active', active);
    btnFullscreen.setAttribute('aria-pressed', String(active));
  }
  if (fullscreenLabel) {
    fullscreenLabel.textContent = active ? '⤡ JANELA' : '⤢ TELA';
  }
  if (btnTitleFullscreen) {
    btnTitleFullscreen.classList.toggle('active', active);
    btnTitleFullscreen.setAttribute('aria-pressed', String(active));
  }
  if (titleFullscreenLabel) {
    titleFullscreenLabel.textContent = active ? 'SAIR DA TELA CHEIA' : 'TELA CHEIA';
  }
  if (titleFullscreenSub) {
    titleFullscreenSub.textContent = active ? 'VOLTAR AO MODO JANELA' : 'MODO ARCADE SEM BORDAS';
  }
}

function releaseFullscreenOrientationLock() {
  try {
    if (screen && screen.orientation) {
      if (typeof screen.orientation.lock === 'function') {
        screen.orientation.lock('any').catch(() => {
          try { if (typeof screen.orientation.unlock === 'function') screen.orientation.unlock(); } catch (_) {}
        });
      } else if (typeof screen.orientation.unlock === 'function') {
        screen.orientation.unlock();
      }
    }
  } catch (_) {}
}

function scheduleFullscreenReflow() {
  applyOrientationAndResize();
  window.setTimeout(applyOrientationAndResize, 120);
  window.setTimeout(applyOrientationAndResize, 380);
}

function enterFullscreenOnGesture() {
  try {
    if (isFullscreenActive()) return;
    const root = document.documentElement;
    if (root.requestFullscreen) {
      root.requestFullscreen({ navigationUI: 'hide' }).catch(() => root.requestFullscreen().catch(() => {}));
    } else if (root.webkitRequestFullscreen) {
      root.webkitRequestFullscreen();
    }
    releaseFullscreenOrientationLock();
    syncFullscreenUI();
    scheduleFullscreenReflow();
  } catch (_) {}
}

async function toggleFullscreen() {
  sound.unlock();
  try {
    const root = document.documentElement;
    if (!isFullscreenActive()) {
      if (root.requestFullscreen) {
        await root.requestFullscreen({ navigationUI: 'hide' }).catch(() => root.requestFullscreen());
      } else if (root.webkitRequestFullscreen) {
        root.webkitRequestFullscreen();
      }
      // Destrava orientação no Android Chrome para NUNCA travar em vertical ao girar em tela cheia!
      releaseFullscreenOrientationLock();
    } else {
      if (document.exitFullscreen) {
        await document.exitFullscreen();
      } else if (document.webkitExitFullscreen) {
        document.webkitExitFullscreen();
      }
      releaseFullscreenOrientationLock();
    }
    sound.playToggle(!isFullscreenActive());
  } catch (_) {}
  syncFullscreenUI();
  scheduleFullscreenReflow();
}

if (btnFullscreen) {
  btnFullscreen.addEventListener('click', toggleFullscreen);
}
if (btnTitleFullscreen) {
  btnTitleFullscreen.addEventListener('click', toggleFullscreen);
}

document.addEventListener('fullscreenchange', () => {
  if (isFullscreenActive()) releaseFullscreenOrientationLock();
  syncFullscreenUI();
  scheduleFullscreenReflow();
});
document.addEventListener('webkitfullscreenchange', () => {
  if (isFullscreenActive()) releaseFullscreenOrientationLock();
  syncFullscreenUI();
  scheduleFullscreenReflow();
});
if (screen && screen.orientation && typeof screen.orientation.addEventListener === 'function') {
  screen.orientation.addEventListener('change', scheduleFullscreenReflow);
}
syncFullscreenUI();

let resizeTimer = null;
function applyOrientationAndResize() {
  const isPortrait = window.innerHeight > window.innerWidth * 1.05;
  document.body.classList.toggle('portrait-mode', isPortrait);
  if (portraitGuard) portraitGuard.hidden = true;
  hudEditor.setOrientation(isPortrait ? 'portrait' : 'landscape');
  syncSuperButtonLabel();
  renderer.resize();
}

function scheduleResize() {
  if (resizeTimer) window.clearTimeout(resizeTimer);
  resizeTimer = window.setTimeout(applyOrientationAndResize, 120);
}

if (btnDismissPortrait) {
  btnDismissPortrait.addEventListener('click', () => {
    if (portraitGuard) portraitGuard.hidden = true;
    renderer.resize();
  });
}

window.addEventListener('resize', scheduleResize);
window.addEventListener('orientationchange', scheduleResize);
if (typeof ResizeObserver === 'function' && arenaViewport) {
  const ro = new ResizeObserver(() => renderer.resize());
  ro.observe(arenaViewport);
}

// Remove foco residual dos botões da barra superior após clique para teclado (Espaço/Setas) nunca disparar botão sem querer!
document.querySelectorAll('.top-utility-bar .util-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    if (typeof btn.blur === 'function') btn.blur();
  });
});

if ('serviceWorker' in navigator && navigator.serviceWorker) {
  const hadController = Boolean(navigator.serviceWorker.controller);
  let swReloading = false;
  let swReloadDeferred = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!hadController || swReloading) return;
    // Nunca recarrega no meio de uma luta ativa! Adia até voltar à capa ou reabrir.
    if (splashOpen || titleOpen) {
      swReloading = true;
      window.location.reload();
    } else {
      swReloadDeferred = true;
    }
  });
  window.addEventListener('bpr-title-opened', () => {
    if (swReloadDeferred && !swReloading) {
      swReloading = true;
      window.location.reload();
    }
  });
  const registerSw = () => {
    navigator.serviceWorker
      .register('./sw.js', { updateViaCache: 'none' })
      .then((reg) => {
        if (!reg) return;
        if (reg.waiting) reg.waiting.postMessage({ type: 'SKIP_WAITING' });
        if (typeof reg.update === 'function') reg.update().catch(() => {});
        document.addEventListener('visibilitychange', () => {
          if (document.visibilityState === 'visible' && typeof reg.update === 'function') {
            reg.update().catch(() => {});
          }
        });
      })
      .catch(() => {});
  };
  if (document.readyState === 'complete') {
    registerSw();
  } else {
    window.addEventListener('load', registerSw, { once: true });
  }
}

applyOrientationAndResize();
rafId = requestAnimationFrame(loop);

// Modo debug: ?explode=<lutador> (ou ?card=<lutador> pra inspecionar a Cartela AFK fixa!) — pula direto pro EXPLODE.
(function bootExplodeDebug() {
  const qs = new URLSearchParams(location.search);
  const cardParam = qs.get('card');
  const explodeParam = qs.get('explode');
  const id = resolveExplodeId(cardParam || explodeParam);
  if (!id) return;
  preloadExplodeAssets();
  warmHeroCardAssets(id);
  const charId = id === 'MILLIPE_ABRACO' ? 'MILLIPE' : id;
  if (renderer && renderer.spriteSheets) {
    renderer.spriteSheets.warmCharacter(charId);
    renderer.spriteSheets.warmCharacter('BIRO');
  }
  if (id === 'MILLIPE_ABRACO') millipeExplodeUseAbraco = true;
  else if (id === 'MILLIPE') millipeExplodeUseAbraco = false;
  hero.profile = CHARACTERS[charId];
  hero.name = hero.profile.name;
  hasStartedFirstMatch = true;
  splashOpen = false;
  splashStage = 'done';
  if (splashModal) splashModal.hidden = true;
  const bootEl = document.getElementById('boot-loader');
  if (bootEl) bootEl.hidden = true;
  setTitleOpen(false);
  setRosterOpen(false);
  syncPausedState();
  resetRound();
  setTimeout(() => {
    dummy.hp = 0;
    state.finishWindow.active = true;
    dummy.state = 'HITSTUN';
    dummy.stunFrames = 999;
    triggerExplodeFinisher();
    if (cardParam) {
      initExplodeIntro(state.explode, { cardOnly: true });
    }
  }, cardParam ? 600 : 1200);
})();

// Proteção leve de UX: bloqueia menu de contexto acidental no canvas durante combos mobile/desktop
if (canvas) {
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());
}

// =========================================================
// TELA DE CARREGANDO INICIAL — BOOT ULTRA-RÁPIDO (<2 MB) + WARMUP SOB DEMANDA!
// =========================================================
(function runBootLoader() {
  const loaderEl = document.getElementById('boot-loader');
  if (!loaderEl) return;
  const fillEl = document.getElementById('boot-bar-fill');
  const quipEl = document.getElementById('boot-quip');

  // Inicia o fundo espacial imediatamente por trás da barra diagonal
  if (splashOpen && !splashRafId) {
    splashRafId = requestAnimationFrame(renderSplashFrame);
  }

  // Essencial para Splash + Capa + TODOS os Cards de Personagens + TODOS os 7 Cenários + UI (~2,6 MB)!
  // Evita cards piscando, cenários vazios ou bonecos vetoriais na abertura da luta.
  const criticalUrls = [
    './assets/logo-bora-pra-rua.webp?v=0.55.0',
    './assets/logo-bone.webp',
    './assets/vfx/raios-fundo-azul.webp',
    './assets/vfx/raios-especial-4x4.webp',
    './assets/fazol-closeup.webp',
    './assets/luly-closeup.webp',
    './assets/janeral-closeup.webp',
    './assets/namastreze-closeup.webp',
    './assets/pyx-karamelo-closeup.webp',
    './assets/mallipe-closeup.webp',
    './assets/fatima-closeup.webp',
    './assets/milipe-closeup.webp',
    './assets/arma-secreta-vovo.webp',
    './assets/mary-icon.webp',
    './assets/sprites/bonus-wall-4x4.webp?v=0.55.10',
    './assets/stage-barzinho.webp',
    './assets/stage-paulista.webp',
    './assets/stage-brasilia.webp',
    './assets/stage-praia-nordeste.webp',
    './assets/stage-quantico-ne.webp',
    './assets/stage-cascais.webp',
    './assets/stage-cabana-noite.webp',
    './assets/ui/arrow-right.webp',
    './assets/ui/arrow-left.webp',
    './assets/ui/arrow-down.webp',
    './assets/ui/arrow-up.webp',
    './assets/ui/arrow-chain.webp',
    './assets/explode/explode-word-sheet.webp?v=0.58.15',
    './assets/explode/singularidade-explode-word-4x4.webp?v=0.58.16',
    './assets/vfx/ko-word-4x4.webp?v=0.58.12',
    './assets/vfx/quebra-tudo-4x3.webp?v=0.58.14',
    './assets/vfx/singularidade-quebra-tudo-4x4.webp?v=0.58.16',
    './assets/vfx/singularidade-super-fx-4x4.webp?v=0.58.16',
    './assets/vfx/combo-acid-rain-4x4.webp?v=0.55.10'
  ];

  let imgDone = 0;
  let closed = false;

  const updateProgressUI = () => {
    const imgRatio = imgDone / criticalUrls.length;
    const totalPct = Math.max(12, Math.min(100, Math.round(imgRatio * 100)));
    if (fillEl) fillEl.style.width = `${totalPct}%`;
    if (quipEl) {
      quipEl.textContent = totalPct >= 100
        ? 'Tudo pronto — abrindo o fliperama!'
        : `Carregando cenários e lutadores... (${totalPct}%)`;
    }
  };

  const finishBoot = () => {
    if (closed) return;
    closed = true;
    imgDone = criticalUrls.length;
    updateProgressUI();
    startSplashGate();
    window.setTimeout(() => {
      loaderEl.classList.add('is-done');
      window.setTimeout(() => {
        loaderEl.hidden = true;
        if (loaderEl.parentNode) loaderEl.parentNode.removeChild(loaderEl);
      }, 240);
    }, 100);
    // Aquece suavemente todas as folhas de sprite + explodes em segundo plano (sem entupir o boot!)
    window.setTimeout(() => {
      try {
        if (renderer && renderer.spriteSheets) renderer.spriteSheets.preloadAllInBackground();
      } catch (_) {}
    }, 350);
    window.setTimeout(() => {
      try { preloadExplodeAssets(); } catch (_) {}
    }, 1200);
  };

  const loadOneImage = (url) => new Promise((resolve) => {
    const img = new Image();
    img.decoding = 'async';
    let settled = false;
    const done = () => {
      if (settled) return;
      settled = true;
      imgDone++;
      updateProgressUI();
      resolve();
    };
    img.onload = () => {
      if (typeof img.decode === 'function') {
        img.decode().then(done).catch(done);
      } else {
        done();
      }
    };
    img.onerror = done;
    img.src = url;
  });

  let imgCursor = 0;
  const imgWorkers = [];
  for (let w = 0; w < 6; w++) {
    imgWorkers.push((async () => {
      while (imgCursor < criticalUrls.length) {
        const idx = imgCursor++;
        await loadOneImage(criticalUrls[idx]);
      }
    })());
  }

  updateProgressUI();
  Promise.all(imgWorkers).then(finishBoot);

  // Trava de segurança para rede lenta/offline (8s)
  window.setTimeout(finishBoot, 8000);
})();

// =========================================================
// GRAVADOR SECRETO 60FPS + ÁUDIO MASTER (CÓDIGO: R-E-C OU 5 TOQUES NA MOLDURA!)
// Totalmente oculto para jogadores comuns — zero impacto no layout e fora do canvas gravado!
// =========================================================
(() => {
  const btnRec = document.getElementById('btn-secret-rec');
  const recLabel = document.getElementById('secret-rec-label');
  const btnPrint = document.getElementById('btn-secret-print');
  const printLabel = document.getElementById('secret-print-label');
  const btnSecretSkin = document.getElementById('btn-secret-skin');
  const secretSkinLabel = document.getElementById('secret-skin-label');
  const btnPauseSkin = document.getElementById('btn-pause-skin');
  const pauseSkinLabel = document.getElementById('pause-skin-label');
  const mediaToast = document.getElementById('media-save-toast');
  const mediaToastText = document.getElementById('media-save-text');
  const lensBar = document.querySelector('.gb-bezel-header');
  const battToggle = document.getElementById('gb-battery-toggle');

  let mediaToastTimer = 0;
  const showMediaToast = (text = 'SALVO NA GALERIA', isWarn = false) => {
    if (!mediaToast || !mediaToastText) return;
    if (mediaToastTimer) {
      window.clearTimeout(mediaToastTimer);
      mediaToastTimer = 0;
    }
    mediaToastText.textContent = text;
    mediaToast.classList.toggle('is-warn', Boolean(isWarn));
    const dot = mediaToast.querySelector('.media-save-dot');
    if (dot) dot.textContent = isWarn ? '!' : '✓';
    mediaToast.hidden = true;
    void mediaToast.offsetWidth;
    mediaToast.hidden = false;
    mediaToastTimer = window.setTimeout(() => {
      mediaToastTimer = 0;
      mediaToast.hidden = true;
    }, 2650);
  };

  window.__bprShellSkins = initShellSkins({
    appShell,
    screenWell: document.querySelector('.gb-screen-well'),
    btnSecretSkin,
    skinLabel: secretSkinLabel,
    btnPauseSkin,
    pauseSkinLabel,
    onChange: (sk, mode) => {
      if (sound && sound.ctx) sound.playUiConfirm();
      if (mode === 'off') {
        showMediaToast('CAPINHA DESLIGADA • CLÁSSICO');
      } else if (sk && sk.eduFact) {
        showMediaToast(sk.eduFact);
      } else if (mode === 'auto') {
        showMediaToast('CAPINHA AUTOMÁTICA DO CALENDÁRIO ATIVA');
      }
    }
  });
  if (!btnRec || !recLabel || !canvas) return;

  const SECRET_SEQ = ['r', 'e', 'c'];
  let seqIdx = 0;
  let seqLastAt = 0;
  let tapCount = 0;
  let tapLastAt = 0;

  let recorder = null;
  let recordedChunks = [];
  let recordTimerId = 0;
  let recordStartAt = 0;
  let isRecording = false;
  let recMime = 'video/mp4';
  let activeVideoStream = null;
  let recCanvas = null;
  let recCtx = null;
  let lastRecBlitAt = 0;
  let autoSaveDirHandle = null;

  const isTouchDevice = () => ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);

  // Salvamento 100% silencioso (ZERO janela invasiva navigator.share no Android!):
  // 1) Se o navegador suportar File System Access e houver pasta autorizada, grava direto nela sem popup.
  // 2) Caso contrário (Android Chrome/Firefox/iOS/Desktop), dispara download direto (vai pra Downloads / Galeria sem travar a luta).
  const saveBlobSilently = async (blob, filename) => {
    if (autoSaveDirHandle) {
      try {
        const fileHandle = await autoSaveDirHandle.getFileHandle(filename, { create: true });
        const writable = await fileHandle.createWritable();
        await writable.write(blob);
        await writable.close();
        return true;
      } catch (_) {
        autoSaveDirHandle = null;
      }
    }
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.rel = 'noopener';
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 90000);
    return true;
  };

  // Prioridade 1: .MP4 (H.264/AAC — Chrome, Safari, Edge -> Instagram/TikTok/WhatsApp/Shorts)
  // Prioridade 2 (fallback Firefox): .WebM (VP9/VP8 + Opus -> TikTok Web, YouTube Shorts, Desktop)
  const getRecordMimeCandidates = () => {
    const ordered = [
      'video/mp4;codecs=avc1.42E01E,mp4a.40.2',
      'video/mp4;codecs=avc1.4d002a,mp4a.40.2',
      'video/mp4;codecs=avc1.640028,mp4a.40.2',
      'video/mp4;codecs=avc1,mp4a.40.2',
      'video/mp4;codecs=h264,aac',
      'video/mp4;codecs=avc1.42E01E,opus',
      'video/mp4;codecs=avc1,opus',
      'video/mp4;codecs=h264',
      'video/mp4;codecs=avc1',
      'video/mp4',
      'video/webm;codecs=vp9,opus',
      'video/webm;codecs=vp8,opus',
      'video/webm;codecs=vp9',
      'video/webm;codecs=vp8',
      'video/webm'
    ];
    if (typeof MediaRecorder === 'undefined' || typeof MediaRecorder.isTypeSupported !== 'function') return [];
    return ordered.filter((m) => MediaRecorder.isTypeSupported(m));
  };

  const formatDuration = (ms) => {
    const totalSec = Math.max(0, Math.floor(ms / 1000));
    const mm = String(Math.floor(totalSec / 60)).padStart(2, '0');
    const ss = String(totalSec % 60).padStart(2, '0');
    return `${mm}:${ss}`;
  };

  const releaseVideoTracks = () => {
    recBlitFrameFn = null;
    if (activeVideoStream) {
      try {
        const vt = activeVideoStream.getTracks();
        for (let i = 0; i < vt.length; i++) vt[i].stop();
      } catch (_) {}
      activeVideoStream = null;
    }
  };

  const stopRecording = () => {
    if (!isRecording) return;
    isRecording = false;
    if (recordTimerId) {
      window.clearInterval(recordTimerId);
      recordTimerId = 0;
    }
    btnRec.classList.remove('is-recording');
    btnRec.setAttribute('aria-pressed', 'false');
    recLabel.textContent = 'SALVANDO...';
    try {
      if (recorder && recorder.state === 'recording') {
        recorder.stop();
      } else {
        releaseVideoTracks();
        recLabel.textContent = '● REC';
      }
    } catch (_) {
      releaseVideoTracks();
      recLabel.textContent = '● REC';
    }
  };

  const startRecording = () => {
    if (isRecording) return;
    if (typeof HTMLCanvasElement === 'undefined' || typeof canvas.captureStream !== 'function' || typeof MediaRecorder === 'undefined') {
      recLabel.textContent = 'SEM REC';
      window.setTimeout(() => { if (!isRecording) recLabel.textContent = '● REC'; }, 1600);
      return;
    }
    try {
      const candidates = getRecordMimeCandidates();
      if (!candidates.length) {
        showMediaToast('NAVEGADOR SEM GRAVAÇÃO DE VÍDEO', true);
        return;
      }
      // Qualidade balanceada (nítida e leve pra subir rápido no Reels/TikTok/Shorts/WhatsApp)
      const mobile = isTouchDevice();
      const targetW = mobile ? 960 : 1280;
      const targetH = mobile ? 540 : 720;
      const targetFps = mobile ? 30 : 60;
      const targetBps = mobile ? 2200000 : 3500000;
      const minFrameMs = mobile ? 31 : 15;

      // Canvas dedicado 16:9 com dimensões sempre PARES e fixas:
      // nunca muda de tamanho mesmo se a barra do Android subir/descer ou entrar em tela cheia!
      if (!recCanvas) {
        recCanvas = document.createElement('canvas');
        recCtx = recCanvas.getContext('2d', { alpha: false });
      }
      recCanvas.width = targetW;
      recCanvas.height = targetH;

      const blitOnce = () => {
        if (!recCtx || !canvas || canvas.width < 2 || canvas.height < 2) return;
        const cw = canvas.width;
        const ch = canvas.height;
        const scale = Math.min(targetW / cw, targetH / ch);
        const dw = Math.round(cw * scale);
        const dh = Math.round(ch * scale);
        const dx = ((targetW - dw) >> 1);
        const dy = ((targetH - dh) >> 1);
        if (dx > 0 || dy > 0) {
          recCtx.fillStyle = '#0e1422';
          recCtx.fillRect(0, 0, targetW, targetH);
        }
        recCtx.drawImage(canvas, 0, 0, cw, ch, dx, dy, dw, dh);
      };
      blitOnce();
      lastRecBlitAt = performance.now();
      recBlitFrameFn = (now) => {
        if (now - lastRecBlitAt < minFrameMs) return;
        lastRecBlitAt = now;
        blitOnce();
      };

      const videoStream = recCanvas.captureStream(targetFps);
      activeVideoStream = videoStream;
      const tracks = [...videoStream.getVideoTracks()];
      const audioStream = sound && typeof sound.getRecordAudioStream === 'function' ? sound.getRecordAudioStream() : null;
      if (audioStream) {
        const aTracks = audioStream.getAudioTracks();
        for (let i = 0; i < aTracks.length; i++) {
          if (aTracks[i] && aTracks[i].readyState === 'live') tracks.push(aTracks[i]);
        }
      }
      const combined = new MediaStream(tracks);
      recorder = null;
      recMime = 'video/mp4';
      for (let i = 0; i < candidates.length; i++) {
        const cand = candidates[i];
        try {
          const opts = { mimeType: cand, videoBitsPerSecond: targetBps, audioBitsPerSecond: 128000 };
          recorder = new MediaRecorder(combined, opts);
          const actualMime = (recorder.mimeType || cand || '').toLowerCase();
          if (actualMime.includes('mp4') || actualMime.includes('webm')) {
            recMime = actualMime;
            break;
          }
          recorder = null;
        } catch (_) {
          recorder = null;
        }
      }
      if (!recorder) {
        releaseVideoTracks();
        showMediaToast('NAVEGADOR SEM GRAVAÇÃO DE VÍDEO', true);
        return;
      }
      recordedChunks = [];
      recorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) recordedChunks.push(ev.data);
      };
      recorder.onerror = () => {
        isRecording = false;
        if (recordTimerId) {
          window.clearInterval(recordTimerId);
          recordTimerId = 0;
        }
        releaseVideoTracks();
        btnRec.classList.remove('is-recording');
        btnRec.setAttribute('aria-pressed', 'false');
        recLabel.textContent = 'ERRO REC';
        window.setTimeout(() => { if (!isRecording) recLabel.textContent = '● REC'; }, 1800);
      };
      recorder.onstop = () => {
        releaseVideoTracks();
        if (typeof sound.releaseRecordAudioStream === 'function') sound.releaseRecordAudioStream();
        if (!recordedChunks.length) {
          recLabel.textContent = '● REC';
          return;
        }
        const isMp4 = recMime.includes('mp4');
        const blob = new Blob(recordedChunks, { type: isMp4 ? 'video/mp4' : 'video/webm' });
        recordedChunks = [];
        const charSlug = (hero && hero.profile ? hero.profile.id : 'luta').toLowerCase().replace(/[^a-z0-9]+/g, '-');
        const stageSlug = (state && state.stageId ? state.stageId : 'arena').toLowerCase().replace(/[^a-z0-9]+/g, '-');
        const stamp = new Date().toISOString().slice(11, 19).replace(/:/g, '');
        const ext = isMp4 ? 'mp4' : 'webm';
        const filename = `bora-pra-rua-${charSlug}-${stageSlug}-${stamp}.${ext}`;
        recLabel.textContent = '● REC';
        saveBlobSilently(blob, filename).then(() => {
          showMediaToast(isMp4 ? 'SALVO EM MP4 NA GALERIA' : 'SALVO EM WEBM (TIKTOK/SHORTS)');
        });
      };
      // Sem timeslice de 1000ms: grava contêiner contínuo com cabeçalho de duração real completa (fim do bug de 1s!)
      recorder.start();
      isRecording = true;
      recordStartAt = performance.now();
      btnRec.classList.add('is-recording');
      btnRec.setAttribute('aria-pressed', 'true');
      recLabel.textContent = '■ 00:00';
      recordTimerId = window.setInterval(() => {
        if (isRecording) recLabel.textContent = `■ ${formatDuration(performance.now() - recordStartAt)}`;
      }, 500);
    } catch (_) {
      releaseVideoTracks();
      if (typeof sound.releaseRecordAudioStream === 'function') sound.releaseRecordAudioStream();
      isRecording = false;
      btnRec.classList.remove('is-recording');
      btnRec.setAttribute('aria-pressed', 'false');
      recLabel.textContent = 'ERRO REC';
      window.setTimeout(() => { if (!isRecording) recLabel.textContent = '● REC'; }, 1600);
    }
  };

  const takeWatermarkedPrint = () => {
    try {
      sound.unlock();
      sound.playCameraShutter();
      const out = document.createElement('canvas');
      out.width = canvas.width;
      out.height = canvas.height;
      const octx = out.getContext('2d');
      octx.drawImage(canvas, 0, 0);
      // Marca d'água centralizada estilizada para redes sociais: #BoraPraRuaOGame
      octx.save();
      const fontSize = Math.max(20, Math.round(out.width * 0.042));
      octx.font = `900 ${fontSize}px 'Barlow Condensed', 'Impact', sans-serif`;
      octx.textAlign = 'center';
      octx.textBaseline = 'middle';
      octx.globalAlpha = 0.42;
      octx.lineWidth = Math.max(3, Math.round(fontSize * 0.11));
      octx.strokeStyle = '#18141e';
      octx.fillStyle = '#fff8e6';
      octx.strokeText('#BoraPraRuaOGame', out.width * 0.5, out.height * 0.5);
      octx.fillText('#BoraPraRuaOGame', out.width * 0.5, out.height * 0.5);
      octx.restore();

      const charSlug = (hero && hero.profile ? hero.profile.id : 'luta').toLowerCase().replace(/[^a-z0-9]+/g, '-');
      const stageSlug = (state && state.stageId ? state.stageId : 'arena').toLowerCase().replace(/[^a-z0-9]+/g, '-');
      const stamp = new Date().toISOString().slice(11, 19).replace(/:/g, '');
      const filename = `bora-pra-rua-${charSlug}-${stageSlug}-${stamp}.png`;

      // Print ESTRITAMENTE em .PNG (nunca WebP!)
      out.toBlob((blob) => {
        if (!blob) return;
        saveBlobSilently(blob, filename).then(() => {
          showMediaToast('SALVO NA GALERIA');
        });
      }, 'image/png');

      if (printLabel) {
        printLabel.textContent = 'PRINT';
      }
    } catch (_) {}
  };

  if (btnPrint) {
    btnPrint.addEventListener('click', () => takeWatermarkedPrint());
  }

  const btnSecretSingularidade = document.getElementById('btn-secret-singularidade');
  if (btnSecretSingularidade) {
    btnSecretSingularidade.addEventListener('click', () => invadeWithSingularidade());
  }

  const toggleSecretButton = (silent = false) => {
    const willShow = btnRec.hidden;
    if (!willShow && isRecording) stopRecording();
    btnRec.hidden = !willShow;
    if (btnPrint) btnPrint.hidden = !willShow;
    if (btnSecretSkin) btnSecretSkin.hidden = !willShow;
    secretUnlocked = willShow;
    if (battToggle) battToggle.classList.toggle('is-rec-unlocked', willShow);
    renderRosterGrid();
    syncSecretSingularidadeBtn();
    if (!silent) {
      sound.unlock();
      sound.playUiConfirm();
    }
  };

  // 0) Já começa com ● REC e PRINT abertos para criação de conteúdo; bolinha BATT continua alternando!
  if (battToggle) {
    battToggle.classList.toggle('is-rec-unlocked', !btnRec.hidden);
    battToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleSecretButton(true);
    });
  }

  btnRec.addEventListener('click', () => {
    sound.unlock();
    if (isRecording) stopRecording();
    else startRecording();
  });

  // 1) Código secreto no teclado: digitar R -> E -> C em sequência (até 2,2s); F9 inicia/para quando visível
  window.addEventListener('keydown', (e) => {
    const tag = e.target && e.target.tagName ? e.target.tagName.toUpperCase() : '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || (e.target && e.target.isContentEditable)) return;
    if (e.key === 'F8' && btnPrint && !btnPrint.hidden) {
      e.preventDefault();
      takeWatermarkedPrint();
      return;
    }
    if (e.key === 'F9' && !btnRec.hidden) {
      e.preventDefault();
      if (isRecording) stopRecording();
      else startRecording();
      return;
    }
    const k = String(e.key || '').toLowerCase();
    const now = performance.now();
    if (now - seqLastAt > 2200) seqIdx = 0;
    if (k === SECRET_SEQ[seqIdx]) {
      seqIdx++;
      seqLastAt = now;
      if (seqIdx >= SECRET_SEQ.length) {
        seqIdx = 0;
        toggleSecretButton();
      }
    } else if (k === SECRET_SEQ[0]) {
      seqIdx = 1;
      seqLastAt = now;
    } else {
      seqIdx = 0;
    }
  });

  // 2) Código secreto no toque/mobile: 5 toques rápidos na plaquinha do topo da moldura Game Boy
  if (lensBar) {
    lensBar.addEventListener('pointerdown', () => {
      const now = performance.now();
      if (now - tapLastAt > 2200) tapCount = 0;
      tapCount++;
      tapLastAt = now;
      if (tapCount >= 5) {
        tapCount = 0;
        toggleSecretButton();
      }
    });
  }
})();

// === TAG-IN JOGÁVEL DA MARY (MILLIPE) — 1x por round, herda vida, sem Especial/EXPLODE! ===
(function initMaryTagIn() {
  function triggerMaryTag() {
    if (!hero || !hero.profile || hero.profile.id !== 'MILLIPE') return;
    if (titleOpen || rosterOpen || state.paused || state.victory.active || state.explode.active || state.finishWindow.active) return;
    if (state.maryTagCooldown > 0) return;
    if (!hero.maryActive && hero.maryUsedThisRound) return;
    state.maryTagCooldown = 28;
    sound.unlock();
    if (!hero.maryActive) {
      hero.maryActive = true;
      hero.maryUsedThisRound = true;
      if (typeof sound.playMaryPhoneAccept === 'function') sound.playMaryPhoneAccept(hero.x);
      sound.playMaryTagYell(hero.x);
      hero.y = Math.min(hero.y, STAGE.floorY - 6);
      hero.vy = -8.5;
      hero.vx = hero.facing * 12.5;
      hero.state = 'ATTACK';
      hero.currentMove = MOVES.AIR_HK || MOVES.AIR_MK;
      hero.moveFrame = 0;
      hero.moveHasHit = false;
      hero.moveHitConnected = false;
      showSpCallout('MARY ENTROU!!');
      if (typeof sound.playWweCall === 'function') {
        sound.playWweCall('announcer_mary_in', { volume: 0.94, priority: true, delay: 0.14 });
      }
    } else {
      hero.maryActive = false;
      triggerMaryExitAnim();
      if (typeof sound.playMaryPhoneDecline === 'function') sound.playMaryPhoneDecline(hero.x);
      sound.playRevealChime('MILLIPE', hero.x);
      showSpCallout('MILLIPE DE VOLTA!!');
      if (typeof sound.playWweCall === 'function') sound.playWweCall('announcer_millipe_back', { volume: 0.94, priority: true });
    }
    for (let i = 0; i < 8; i++) {
      const ang = (Math.PI * 2 * i) / 8;
      spawnParticle('star5', hero.x, hero.y - 72, Math.cos(ang) * 5, Math.sin(ang) * 5, 11, 0, i % 2 === 0 ? '#ff4d6d' : '#ffd166', 16);
    }
  }
  function declineMaryCall() {
    if (!hero || !hero.profile || hero.profile.id !== 'MILLIPE') return;
    if (hero.maryActive || hero.maryUsedThisRound) return;
    hero.maryUsedThisRound = true;
    const dock = document.getElementById('mary-call-dock');
    if (dock) dock.hidden = true;
    sound.unlock();
    if (typeof sound.playMaryPhoneDecline === 'function') sound.playMaryPhoneDecline(hero.x);
    else if (typeof sound.playUiCursor === 'function') sound.playUiCursor();
  }
  const bindTap = (el, fn) => {
    if (!el) return;
    el.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      e.stopPropagation();
      fn();
    });
    el.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      fn();
    });
  };
  bindTap(document.getElementById('btn-mary-tag'), triggerMaryTag);
  bindTap(document.getElementById('btn-mary-accept'), triggerMaryTag);
  bindTap(document.getElementById('btn-mary-decline'), declineMaryCall);
  window.addEventListener('keydown', (e) => {
    if ((e.code === 'KeyY' || e.code === 'KeyT') && !e.repeat) {
      triggerMaryTag();
    }
  });
})();
