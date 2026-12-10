// Rellik Fight v0.4 — AudioManager Profissional Zero-GC (Especificação Acústica Completa)
// - 29 samples reais CC0 Mono (44.1kHz OGG Vorbis) pré-decodificados 1 única vez em AudioBuffer
// - Pool fixo de 12 canais (GainNode + StereoPannerNode) pré-alocados -> ZERO alocação de nós na luta
// - Barramento Master calibrado: SFX (0.75) + BGM (0.45) -> DynamicsCompressorNode (Limiter) -> Destination
// - Micro-variação contínua de Pitch (0.93–1.07) e Volume (0.90–1.00) + Panning espacial pela posição X
// - Audio Ducking automático no canal BGM durante Hyper Flash, Hit Heavy e K.O.
// - Slots de Vozes e Locução mapeados prontos para receber as gravações do autor (docs/ROTEIRO-VOZES.md)

import { STAGE } from './constants.js';

const SFX_MASTER_GAIN = 0.94;
const BGM_MASTER_GAIN = 0.28;
const CHANNEL_POOL_SIZE = 20;
const VOICE_POOL_SIZE = 6;

function makeArcadeSoftClipCurve(samples = 2048) {
  const curve = new Float32Array(samples);
  const knee = 0.70;
  const maxOut = 0.96;
  const range = maxOut - knee;
  for (let i = 0; i < samples; i++) {
    const x = (i * 2) / (samples - 1) - 1;
    const ax = Math.abs(x);
    if (ax <= knee) {
      curve[i] = x;
    } else {
      const over = (ax - knee) / range;
      const shaped = knee + range * Math.tanh(over);
      curve[i] = x < 0 ? -shaped : shaped;
    }
  }
  return curve;
}

export const BGM_TRACKS = [
  {
    id: 'rage_against_it_all',
    title: 'Rua Brasileira • Rage Against It All',
    url: './assets/bgm/rage-against-it-all.mp3',
    stageId: 'RUA_BRASILEIRA',
    mainPool: true
  },
  {
    id: 'rage_against_it_all_2',
    title: 'Rua Brasileira • Rage Against It All 2.0',
    url: './assets/bgm/rage-against-it-all-2.mp3',
    stageId: 'RUA_BRASILEIRA',
    mainPool: true
  },
  {
    id: 'stage_paulista',
    title: 'Av. Paulista • 8-Bit Rush',
    url: './assets/bgm/stage-paulista.mp3',
    stageId: 'PAULISTA',
    mainPool: false
  },
  {
    id: 'stage_brasilia',
    title: 'Brasília • A Rampa 8-Bit',
    url: './assets/bgm/stage-brasilia.mp3',
    stageId: 'BRASILIA',
    mainPool: false
  },
  {
    id: 'stage_praia_nordeste',
    title: 'Praia do Nordeste • Sol 8-Bit',
    url: './assets/bgm/stage-praia-nordeste.mp3',
    stageId: 'PRAIA_NORDESTE',
    mainPool: false
  },
  {
    id: 'stage_quantico_boss',
    title: 'Boss Stage • Quântico PB (100 Qubits)',
    url: './assets/bgm/stage-quantico-boss.mp3',
    stageId: 'QUANTICO_NE',
    mainPool: false
  }
];

export const SFX_MANIFEST = {
  // Movimentação
  movement_step_01: './assets/sfx/movement_step_01.ogg',
  movement_step_02: './assets/sfx/movement_step_02.ogg',
  movement_dash_forward: './assets/sfx/movement_dash_forward.ogg',
  movement_dash_back: './assets/sfx/movement_dash_back.ogg',
  movement_jump: './assets/sfx/movement_jump.ogg',
  movement_land: './assets/sfx/movement_land.ogg',
  movement_knockdown: './assets/sfx/movement_knockdown.ogg',
  movement_getup: './assets/sfx/movement_getup.ogg',

  // Whooshes (Camada 1 — Frame 1 do Startup)
  whoosh_light: './assets/sfx/whoosh_light.ogg',
  whoosh_medium: './assets/sfx/whoosh_medium.ogg',
  whoosh_heavy: './assets/sfx/whoosh_heavy.ogg',
  whoosh_special: './assets/sfx/whoosh_special.ogg',

  // Impactos (Camada 2 — Frame exato de Colisão / Hitstop + Camada Snap CPS-2!)
  hit_light: './assets/sfx/hit_light.ogg',
  hit_medium: './assets/sfx/hit_medium.ogg',
  hit_heavy: './assets/sfx/hit_heavy.ogg',
  hit_snap_light: './assets/sfx/hit_snap_light.ogg',
  hit_snap_heavy: './assets/sfx/hit_snap_heavy.ogg',
  hit_counter: './assets/sfx/hit_counter.ogg',
  hit_sweep: './assets/sfx/hit_sweep.ogg',
  hit_launcher: './assets/sfx/hit_launcher.ogg',
  hit_ground_slam: './assets/sfx/hit_ground_slam.ogg',

  // Defesa
  guard_light: './assets/sfx/guard_light.ogg',
  guard_heavy: './assets/sfx/guard_heavy.ogg',
  guard_crush: './assets/sfx/guard_crush.ogg',

  // Especiais
  special_fireball_cast: './assets/sfx/special_fireball_cast.ogg',
  special_fireball_hit: './assets/sfx/special_fireball_hit.ogg',
  special_clash: './assets/sfx/special_clash.ogg',
  special_super_flash: './assets/sfx/special_super_flash.ogg',
  special_optic_beam: './assets/sfx/special_optic_beam.ogg',
  special_beam_tick: './assets/sfx/special_beam_tick.ogg',
  special_hyper_finish: './assets/sfx/special_hyper_finish.ogg',
  special_fazol_call: './assets/sfx/special_fazol_call.ogg',
  special_fazol_brasil: './assets/sfx/special_fazol_brasil.ogg',
  special_urna_pililim: './assets/sfx/special_urna_pililim.ogg',
  special_luly_ole: './assets/sfx/special_luly_ole.ogg',
  special_luly_olhala: './assets/sfx/special_luly_olhala.ogg',
  special_luly_trump: './assets/sfx/special_luly_trump.ogg',
  special_dogs_theme: './assets/sfx/special_dogs_theme.ogg',
  special_dogs_orig: './assets/sfx/special_dogs_orig.ogg',
  special_fatima_march: './assets/sfx/special_fatima_march.ogg',
  special_fatima_speech: './assets/sfx/special_fatima_speech.ogg',
  special_mallipe_80s: './assets/sfx/special_mallipe_80s.ogg',
  special_mallipe_explode: './assets/sfx/special_mallipe_explode.ogg',
  special_namastreze_zen: './assets/sfx/special_namastreze_zen.ogg',
  special_janeral_urgente: './assets/sfx/special_janeral_urgente.ogg',
  janeral_boom: './assets/sfx/janeral_boom.ogg',
  explode_universal: './assets/sfx/explode_universal.ogg',
  victory_crowd: './assets/sfx/victory_crowd.ogg',

  // Interface & Cenários Especiais
  tesla_zap: './assets/sfx/tesla_zap.ogg',
  splash_thunder: './assets/sfx/splash_thunder.ogg',
  ui_cursor: './assets/sfx/ui_cursor.ogg',
  ui_confirm: './assets/sfx/ui_confirm.ogg',
  ui_time_over: './assets/sfx/ui_time_over.ogg'
};

// Vozes de combate CC0 (masculinas, femininas p/ Fátima, latidos p/ Pyx & Karamelo, K.O. & Locução)
export const VOICE_MANIFEST = {
  voice_attack_light: './assets/sfx/voice_attack_light.ogg',
  voice_attack_light_02: './assets/sfx/voice_attack_light_02.ogg',
  voice_attack_light_03: './assets/sfx/voice_attack_light_03.ogg',
  voice_attack_heavy: './assets/sfx/voice_attack_heavy.ogg',
  voice_attack_heavy_02: './assets/sfx/voice_attack_heavy_02.ogg',
  voice_hurt_light: './assets/sfx/voice_hurt_light.ogg',
  voice_hurt_light_02: './assets/sfx/voice_hurt_light_02.ogg',
  voice_hurt_light_03: './assets/sfx/voice_hurt_light_03.ogg',
  voice_hurt_heavy: './assets/sfx/voice_hurt_heavy.ogg',
  voice_hurt_heavy_02: './assets/sfx/voice_hurt_heavy_02.ogg',
  voice_hurt_heavy_03: './assets/sfx/voice_hurt_heavy_03.ogg',
  voice_female_attack_light: './assets/sfx/voice_female_attack_light.ogg',
  voice_female_attack_light_02: './assets/sfx/voice_female_attack_light_02.ogg',
  voice_female_attack_light_03: './assets/sfx/voice_female_attack_light_03.ogg',
  voice_female_attack_heavy: './assets/sfx/voice_female_attack_heavy.ogg',
  voice_female_attack_heavy_02: './assets/sfx/voice_female_attack_heavy_02.ogg',
  voice_female_hurt_light: './assets/sfx/voice_female_hurt_light.ogg',
  voice_female_hurt_light_02: './assets/sfx/voice_female_hurt_light_02.ogg',
  voice_female_hurt_heavy: './assets/sfx/voice_female_hurt_heavy.ogg',
  voice_female_special: './assets/sfx/voice_female_special.ogg',
  voice_dog_attack_light: './assets/sfx/voice_dog_attack_light.ogg',
  voice_dog_attack_heavy: './assets/sfx/voice_dog_attack_heavy.ogg',
  voice_ko: './assets/sfx/voice_ko.ogg',
  voice_special_fireball: './assets/sfx/voice_special_fireball.ogg',
  voice_super_start: './assets/sfx/voice_super_start.ogg',
  announcer_round1: './assets/sfx/announcer_round1.ogg'
};

const AVAILABLE_VOICE_SLOTS = Object.keys(VOICE_MANIFEST);

const VOICE_VARIANTS = {
  voice_attack_light: ['voice_attack_light', 'voice_attack_light_02', 'voice_attack_light_03'],
  voice_attack_heavy: ['voice_attack_heavy', 'voice_attack_heavy_02'],
  voice_hurt_light: ['voice_hurt_light', 'voice_hurt_light_02', 'voice_hurt_light_03'],
  voice_hurt_heavy: ['voice_hurt_heavy', 'voice_hurt_heavy_02', 'voice_hurt_heavy_03'],
  voice_female_attack_light: ['voice_female_attack_light', 'voice_female_attack_light_02', 'voice_female_attack_light_03'],
  voice_female_attack_heavy: ['voice_female_attack_heavy', 'voice_female_attack_heavy_02'],
  voice_female_hurt_light: ['voice_female_hurt_light', 'voice_female_hurt_light_02'],
  voice_female_hurt_heavy: ['voice_female_hurt_heavy'],
  voice_dog_attack_light: ['voice_dog_attack_light'],
  voice_dog_attack_heavy: ['voice_dog_attack_heavy']
};

function clamp(v, min, max) {
  return v < min ? min : v > max ? max : v;
}

function randomRange(min, max) {
  return min + Math.random() * (max - min);
}

export class AudioManager {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this._recordDest = null;
    this.limiter = null;
    this.sfxBus = null;
    this.bgmBus = null;
    this._duckUntil = 0;
    this._duckRatio = 1;

    this.buffers = Object.create(null);
    this._decoding = Object.create(null);
    this._voiceReadyScratch = [];
    this._lastBeamTickAt = 0;
    this._lastWhooshChannel = null;
    this.channels = [];
    this.voiceChannels = [];
    this.bgmSource = null;
    this.bgmBuffer = null;
    const mainTracks = BGM_TRACKS.filter((t) => t.mainPool);
    this.bgmTrack = mainTracks[Math.floor(Math.random() * mainTracks.length)] || BGM_TRACKS[0];
    this.bgmTrackIndex = Math.max(0, BGM_TRACKS.indexOf(this.bgmTrack));
    this.bgmEl = null;
    this.bgmMediaNode = null;
    this.bgmPlaying = false;
    this.bgmStartPending = false;

    this.loadingStarted = false;
    this.enabled = true;
    this.stepToggle = 0;
    this.lastStepAt = 0;
    this.lastAttackVoiceAt = 0;
    this.lastHurtVoiceAt = 0;
    this.lastVoicePick = Object.create(null);
    this.activeSpecialNodes = [];
    this.activeVictoryNodes = [];
    this.missingVoicesLogged = false;
    this.pendingRoundIntro = false;
    this.rawPreloadCache = Object.create(null);
    this._prefetchPromises = Object.create(null);

    // Inicia imediatamente o pré-download em paralelo de TODOS os SFX e vozes ativas!
    this._allAudioReadyPromise = this.prefetchAllAudio();
  }

  _prefetchRaw(key, url) {
    if (!url || typeof fetch !== 'function') return Promise.resolve(false);
    if (this.rawPreloadCache[key]) return Promise.resolve(true);
    if (this._prefetchPromises[key]) return this._prefetchPromises[key];
    const p = fetch(url)
      .then((res) => (res.ok ? res.arrayBuffer() : null))
      .then((arr) => {
        if (!arr) return false;
        this.rawPreloadCache[key] = arr;
        if (this.ctx && !this.buffers[key]) {
          this._decodeArrayBuffer(key, arr.slice(0));
        }
        return true;
      })
      .catch(() => false);
    this._prefetchPromises[key] = p;
    return p;
  }

  /**
   * Pré-carrega 100% dos SFX e vozes ativas em RAM antes de liberar o jogo (zero lag de som!).
   */
  prefetchAllAudio(onProgress) {
    const entries = [];
    for (let i = 0; i < AVAILABLE_VOICE_SLOTS.length; i++) {
      const k = AVAILABLE_VOICE_SLOTS[i];
      if (VOICE_MANIFEST[k]) entries.push([k, VOICE_MANIFEST[k]]);
    }
    const sfxKeys = Object.keys(SFX_MANIFEST);
    for (let i = 0; i < sfxKeys.length; i++) {
      const k = sfxKeys[i];
      if (SFX_MANIFEST[k]) entries.push([k, SFX_MANIFEST[k]]);
    }
    const total = entries.length || 1;
    let done = 0;
    const report = () => {
      done++;
      if (typeof onProgress === 'function') onProgress(done, total);
    };
    // Também aquece o elemento <audio> da BGM sem tocar ainda
    try {
      if (this.bgmEl && this.bgmEl.readyState < 1) {
        this.bgmEl.preload = 'auto';
        this.bgmEl.load();
      }
    } catch (_) {}

    const concurrency = 8;
    let cursor = 0;
    const workers = [];
    for (let w = 0; w < concurrency; w++) {
      workers.push((async () => {
        while (cursor < entries.length) {
          const idx = cursor++;
          const [k, url] = entries[idx];
          await this._prefetchRaw(k, url);
          report();
        }
      })());
    }
    return Promise.all(workers).then(() => true);
  }

  _decodeArrayBuffer(key, arr) {
    if (!this.ctx || !arr || this.buffers[key] || this._decoding[key]) return;
    this._decoding[key] = true;
    this.ctx.decodeAudioData(arr)
      .then((decoded) => {
        this._decoding[key] = false;
        if (decoded) {
          this.buffers[key] = decoded;
          this.rawPreloadCache[key] = null; // Libera OGG bruto da RAM após decode!
          if (key === 'announcer_round1' && this.pendingRoundIntro && this.enabled) {
            this._tryFlushPendingRoundIntro();
          }
        }
      })
      .catch(() => { this._decoding[key] = false; });
  }

  // Tenta destravar automaticamente na carga (funciona em PWA instalado / desktop com MEI alto!)
  tryAutoUnlock() {
    if (!this.enabled) return;
    this.unlock({ startBgm: false });
  }

  _tryFlushPendingRoundIntro() {
    if (!this.pendingRoundIntro || !this.enabled || !this.ctx) return false;
    if (this.ctx.state !== 'running') return false;
    if (!this.buffers.announcer_round1) return false;
    this.pendingRoundIntro = false;
    return this._playRoundIntroVoice(0);
  }

  unlock(opts) {
    if (!this.enabled) return;
    const allowBgm = !opts || opts.startBgm !== false;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;

      try {
        this.ctx = new AudioCtx({ latencyHint: 'interactive' });
      } catch (_) {
        this.ctx = new AudioCtx();
      }

      // Barramento Master estilo CPS-2: Punch EQ (2.8kHz) + Soft-Clipper tanh + Safety Limiter (-1.2dB)!
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.enabled ? 1.0 : 0;

      this.limiter = this.ctx.createDynamicsCompressor();
      this.limiter.threshold.value = -1.2;
      this.limiter.knee.value = 2;
      this.limiter.ratio.value = 20;
      this.limiter.attack.value = 0.0015;
      this.limiter.release.value = 0.05;

      this.sfxBus = this.ctx.createGain();
      this.sfxBus.gain.value = SFX_MASTER_GAIN;

      this.sfxPunchEq = this.ctx.createBiquadFilter();
      this.sfxPunchEq.type = 'peaking';
      this.sfxPunchEq.frequency.value = 2800;
      this.sfxPunchEq.Q.value = 0.9;
      this.sfxPunchEq.gain.value = 2.4;

      this.sfxShaper = this.ctx.createWaveShaper();
      this.sfxShaper.curve = makeArcadeSoftClipCurve(2048);
      this.sfxShaper.oversample = 'none';

      this.bgmBus = this.ctx.createGain();
      this.bgmBus.gain.value = BGM_MASTER_GAIN;

      this.sfxBus.connect(this.sfxPunchEq);
      this.sfxPunchEq.connect(this.sfxShaper);
      this.sfxShaper.connect(this.limiter);
      this.bgmBus.connect(this.limiter);
      this.limiter.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);

      if (this.bgmEl && !this.bgmMediaNode && typeof this.ctx.createMediaElementSource === 'function') {
        try {
          this.bgmMediaNode = this.ctx.createMediaElementSource(this.bgmEl);
          this.bgmMediaNode.connect(this.bgmBus);
          this.bgmEl.volume = 1.0;
        } catch (_) {}
      }

      // Pool fixo de canais pré-alocados (GainNode + StereoPannerNode + onEnded reutilizável) — Zero-GC!
      const hasStereoPanner = typeof this.ctx.createStereoPanner === 'function';
      const makeChannel = () => {
        const gain = this.ctx.createGain();
        const panner = hasStereoPanner ? this.ctx.createStereoPanner() : null;
        if (panner) {
          gain.connect(panner);
          panner.connect(this.sfxBus);
        } else {
          gain.connect(this.sfxBus);
        }
        const ch = {
          gain,
          panner,
          busy: false,
          startTime: 0,
          source: null,
          onEnded: null
        };
        ch.onEnded = (ev) => {
          const endedSrc = ev ? ev.target : null;
          if (ch.source === endedSrc) {
            ch.busy = false;
            ch.source = null;
          }
          if (endedSrc) {
            try { endedSrc.disconnect(); } catch (_) {}
          }
        };
        return ch;
      };
      for (let i = 0; i < CHANNEL_POOL_SIZE; i++) {
        this.channels.push(makeChannel());
      }
      for (let i = 0; i < VOICE_POOL_SIZE; i++) {
        this.voiceChannels.push(makeChannel());
      }
    }

    if (this.ctx.state === 'suspended') {
      this.ctx.resume()
        .then(() => {
          this._tryFlushPendingRoundIntro();
        })
        .catch(() => {});
    }

    if (!this.loadingStarted) {
      this.loadingStarted = true;
      this._preloadAll();
    }

    if (allowBgm && this.enabled && !this.bgmPlaying && !this.bgmStartPending) {
      this.startBgm();
    }

    this._tryFlushPendingRoundIntro();
  }

  _preloadAll() {
    if (!this.ctx) return;

    // Prioridade máxima: vozes de abertura (ex.: announcer_round1 "Bora pra rua!")
    for (let i = 0; i < AVAILABLE_VOICE_SLOTS.length; i++) {
      const key = AVAILABLE_VOICE_SLOTS[i];
      if (VOICE_MANIFEST[key]) {
        if (this.rawPreloadCache[key]) {
          this._decodeArrayBuffer(key, this.rawPreloadCache[key].slice(0));
        } else {
          this._loadBuffer(key, VOICE_MANIFEST[key]);
        }
      }
    }

    const sfxKeys = Object.keys(SFX_MANIFEST);
    for (let i = 0; i < sfxKeys.length; i++) {
      const key = sfxKeys[i];
      if (this.rawPreloadCache[key]) {
        this._decodeArrayBuffer(key, this.rawPreloadCache[key].slice(0));
      } else {
        this._loadBuffer(key, SFX_MANIFEST[key]);
      }
    }

    if (!this.missingVoicesLogged) {
      this.missingVoicesLogged = true;
      const pending = Object.keys(VOICE_MANIFEST).filter((k) => !AVAILABLE_VOICE_SLOTS.includes(k));
      if (pending.length > 0 && typeof console !== 'undefined' && console.info) {
        console.info(
          '[Rellik Audio] 29 SFX CC0 carregados. Slots de voz/locução aguardando gravação (docs/ROTEIRO-VOZES.md):',
          pending.map((k) => `${k}.ogg`).join(', ')
        );
      }
    }
  }

  _loadBuffer(key, url) {
    if (!this.ctx) return;
    fetch(url)
      .then((res) => (res.ok ? res.arrayBuffer() : null))
      .then((arr) => {
        if (arr && this.ctx) this._decodeArrayBuffer(key, arr);
      })
      .catch(() => {
        // Offline antes do cache ou formato não suportado: degrada silenciosamente
      });
  }

  getRecordAudioStream() {
    this.unlock();
    if (!this.ctx || !this.masterGain || typeof this.ctx.createMediaStreamDestination !== 'function') {
      return null;
    }
    if (!this._recordDest) {
      this._recordDest = this.ctx.createMediaStreamDestination();
      this.masterGain.connect(this._recordDest);
    }
    return this._recordDest.stream;
  }

  setEnabled(value) {
    this.enabled = Boolean(value);
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setValueAtTime(this.enabled ? 1.0 : 0, this.ctx.currentTime);
    }
    if (!this.enabled) {
      this.stopAllCinemaAudio(0.02);
      this.pauseBgm();
    } else if (this.ctx) {
      this.resumeBgm();
    }
  }

  // Converte posição horizontal da arena (0..STAGE.width) em pan sutil (-0.42..+0.42)
  _xToPan(x) {
    if (typeof x !== 'number' || Number.isNaN(x)) return 0;
    const norm = (x / STAGE.width) * 2 - 1;
    return clamp(norm * 0.42, -0.42, 0.42);
  }

  // Seleciona um canal livre do pool (ou recicla o mais antigo sem alocar memória)
  // priority: true usa o pool dedicado de vozes/falas longas para nunca serem cortadas em combos multi-hit!
  _acquireChannel(priority = false) {
    const pool = priority && this.voiceChannels.length > 0 ? this.voiceChannels : this.channels;
    let oldest = pool[0];
    for (let i = 0; i < pool.length; i++) {
      const ch = pool[i];
      if (!ch.busy) return ch;
      if (ch.startTime < oldest.startTime) oldest = ch;
    }
    if (oldest && oldest.source) {
      try {
        oldest.source.onended = null;
        oldest.source.stop();
        oldest.source.disconnect();
      } catch (_) {}
      oldest.source = null;
      oldest.busy = false;
    }
    return oldest;
  }

  /**
   * Dispara um sample pré-decodificado via Pool de Canais (Polifonia real sem truncar caudas).
   * Por padrão aplica variação contínua de pitch (0.93–1.07) e volume (0.90–1.00).
   */
  _playSample(key, opts) {
    if (!this.enabled || !this.ctx || !this.sfxBus) return false;
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    const buf = this.buffers[key];
    if (!buf) return false;

    const volume = opts && opts.volume !== undefined ? opts.volume : 0.85;
    const baseRate = opts && opts.rate !== undefined ? opts.rate : 1.0;
    const pitchMin = opts && opts.pitchMin !== undefined ? opts.pitchMin : 0.93;
    const pitchMax = opts && opts.pitchMax !== undefined ? opts.pitchMax : 1.07;
    const volMin = opts && opts.volMin !== undefined ? opts.volMin : 0.90;
    const volMax = opts && opts.volMax !== undefined ? opts.volMax : 1.00;
    const delay = opts && opts.delay ? opts.delay : 0;
    const pan = opts && opts.x !== undefined ? this._xToPan(opts.x) : 0;
    const trackAs = opts && opts.trackAs ? opts.trackAs : null;

    const now = this.ctx.currentTime;
    const startAt = delay > 0 ? now + delay : now;
    const offset = opts && opts.offset ? Math.max(0, opts.offset) : 0;

    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    const rateMul = pitchMin === pitchMax ? pitchMin : randomRange(pitchMin, pitchMax);
    src.playbackRate.setValueAtTime(clamp(baseRate * rateMul, 0.5, 2.0), startAt);

    const volMul = volMin === volMax ? volMin : randomRange(volMin, volMax);
    const targetGain = clamp(volume * volMul, 0, 1.35);

    if (trackAs) {
      // Trilhas/áudios de Especial ou Vitória usam envelope dedicado para fade-out limpo sem ocupar o pool
      const envGain = this.ctx.createGain();
      envGain.gain.setValueAtTime(targetGain, startAt);
      const panner = typeof this.ctx.createStereoPanner === 'function' ? this.ctx.createStereoPanner() : null;
      if (panner) {
        panner.pan.setValueAtTime(pan, startAt);
        src.connect(envGain);
        envGain.connect(panner);
        panner.connect(this.sfxBus);
      } else {
        src.connect(envGain);
        envGain.connect(this.sfxBus);
      }

      const list = trackAs === 'victory' ? this.activeVictoryNodes : this.activeSpecialNodes;
      const entry = { src, envGain, panner, kind: trackAs, startAt, stopped: false };
      list.push(entry);

      src.onended = () => {
        entry.stopped = true;
        const idx = list.indexOf(entry);
        if (idx !== -1) list.splice(idx, 1);
        try { src.disconnect(); } catch (_) {}
        try { envGain.disconnect(); } catch (_) {}
        if (panner) {
          try { panner.disconnect(); } catch (_) {}
        }
      };

      if (offset > 0) {
        src.start(startAt, offset);
      } else {
        src.start(startAt);
      }
      return true;
    }

    const isPriority = Boolean(opts && opts.priority);
    const ch = this._acquireChannel(isPriority);
    if (!ch) return false;

    ch.gain.gain.cancelScheduledValues(now);
    ch.gain.gain.setValueAtTime(targetGain, startAt);
    if (ch.panner) {
      ch.panner.pan.cancelScheduledValues(now);
      ch.panner.pan.setValueAtTime(pan, startAt);
    }

    src.connect(ch.gain);
    ch.busy = true;
    ch.startTime = startAt;
    ch.source = src;
    src.onended = ch.onEnded;

    if (opts && opts.isWhoosh) {
      this._lastWhooshChannel = ch;
    }

    if (offset > 0) {
      src.start(startAt, offset);
    } else {
      src.start(startAt);
    }
    return true;
  }

  _chokeWhoosh() {
    const ch = this._lastWhooshChannel;
    this._lastWhooshChannel = null;
    if (!ch || !ch.busy || !this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      this._holdGain(ch.gain.gain, now);
      ch.gain.gain.linearRampToValueAtTime(0.0001, now + 0.02);
    } catch (_) {}
  }

  _holdGain(g, now) {
    if (typeof g.cancelAndHoldAtTime === 'function') {
      g.cancelAndHoldAtTime(now);
    } else {
      g.cancelScheduledValues(now);
      g.setValueAtTime(g.value, now);
    }
  }

  _fadeAndStopList(list, fadeSec = 0.09) {
    if (!list || list.length === 0) return;
    const now = this.ctx ? this.ctx.currentTime : 0;
    const items = list.splice(0, list.length);
    for (let i = 0; i < items.length; i++) {
      const entry = items[i];
      if (!entry || entry.stopped) continue;
      entry.stopped = true;
      try {
        if (this.ctx && entry.envGain && fadeSec > 0 && this.ctx.state === 'running') {
          const g = entry.envGain.gain;
          g.cancelScheduledValues(now);
          g.setValueAtTime(Math.max(0.0001, g.value), now);
          g.linearRampToValueAtTime(0.0001, now + fadeSec);
          const stopAt = Math.max(now + fadeSec + 0.02, (entry.startAt || now) + 0.01);
          entry.src.stop(stopAt);
        } else {
          entry.src.stop();
        }
      } catch (_) {}
    }
  }

  stopSpecialAudio(fadeSec = 0.09, restoreBgm = true) {
    const hadActive = this.activeSpecialNodes.length > 0;
    this._fadeAndStopList(this.activeSpecialNodes, fadeSec);
    if (restoreBgm && (hadActive || this._duckUntil > 0)) {
      this.unduckBgm(0.24);
    }
  }

  stopVictoryAudio(fadeSec = 0.08, restoreBgm = false) {
    const hadActive = this.activeVictoryNodes.length > 0;
    this._fadeAndStopList(this.activeVictoryNodes, fadeSec);
    if (restoreBgm && (hadActive || this._duckUntil > 0)) {
      this.unduckBgm(0.24);
    }
  }

  stopAllCinemaAudio(fadeSec = 0.08) {
    this._fadeAndStopList(this.activeSpecialNodes, fadeSec);
    this._fadeAndStopList(this.activeVictoryNodes, fadeSec);
    this.unduckBgm(0.22);
  }

  unduckBgm(fadeSec = 0.24) {
    this._duckUntil = 0;
    this._duckRatio = 1;
    if (!this.ctx || !this.bgmBus) return;
    const now = this.ctx.currentTime;
    const g = this.bgmBus.gain;
    this._holdGain(g, now);
    g.linearRampToValueAtTime(BGM_MASTER_GAIN, now + Math.max(0.04, fadeSec));
  }

  duckBgm(holdSec = 1.0, ratio = 0.30, attackSec = 0.025, releaseSec = 0.28) {
    if (!this.ctx || !this.bgmBus) return;
    const now = this.ctx.currentTime;
    const until = Math.max(this._duckUntil, now + holdSec);
    const effRatio = now < this._duckUntil ? Math.min(this._duckRatio, ratio) : ratio;
    this._duckUntil = until;
    this._duckRatio = effRatio;
    const target = BGM_MASTER_GAIN * clamp(effRatio, 0.1, 1.0);
    const g = this.bgmBus.gain;
    this._holdGain(g, now);
    g.linearRampToValueAtTime(target, now + attackSec);
    g.setValueAtTime(target, until);
    g.linearRampToValueAtTime(BGM_MASTER_GAIN, until + releaseSec);
  }

  _ensureBgmElement() {
    if (this.bgmEl || typeof Audio === 'undefined') return this.bgmEl;
    const el = new Audio();
    el.loop = true;
    el.preload = 'auto';
    el.src = this.bgmTrack ? this.bgmTrack.url : BGM_TRACKS[0].url;
    this.bgmEl = el;

    if (this.ctx && this.bgmBus && typeof this.ctx.createMediaElementSource === 'function') {
      try {
        this.bgmMediaNode = this.ctx.createMediaElementSource(el);
        this.bgmMediaNode.connect(this.bgmBus);
        el.volume = 1.0;
      } catch (_) {
        el.volume = BGM_MASTER_GAIN;
      }
    } else {
      el.volume = BGM_MASTER_GAIN;
    }
    return el;
  }

  // Inicia a música sorteada para esta sessão via streaming leve (sem estourar RAM no mobile!)
  startBgm() {
    if (!this.enabled || !this.bgmTrack) return false;
    if (typeof document !== 'undefined' && document.hidden) return false;
    const el = this._ensureBgmElement();
    if (!el) return false;
    if (!el.paused) {
      this.bgmPlaying = true;
      return true;
    }
    if (this.bgmStartPending) return false;

    this.bgmStartPending = true;
    const playPromise = el.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          this.bgmStartPending = false;
          this.bgmPlaying = !el.paused;
        })
        .catch(() => {
          this.bgmStartPending = false;
          this.bgmPlaying = false;
        });
    } else {
      this.bgmStartPending = false;
      this.bgmPlaying = !el.paused;
    }
    return true;
  }

  pauseBgm() {
    this.bgmStartPending = false;
    this.bgmPlaying = false;
    if (this.bgmEl && !this.bgmEl.paused) {
      try {
        this.bgmEl.pause();
      } catch (_) {}
    }
  }

  resumeBgm() {
    if (!this.enabled) return;
    if (typeof document !== 'undefined' && document.hidden) return;
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    this.startBgm();
  }

  // Permite trocar manualmente para uma URL de BGM específica, mantendo streaming leve
  async playBgm(url) {
    const el = this._ensureBgmElement();
    if (!el) return false;
    try {
      this.pauseBgm();
      el.src = url;
      el.currentTime = 0;
      return this.startBgm();
    } catch (_) {
      return false;
    }
  }

  getBgmTitle() {
    return this.bgmTrack ? this.bgmTrack.title : 'Trilha';
  }

  cycleBgm() {
    this.bgmTrackIndex = (this.bgmTrackIndex + 1) % BGM_TRACKS.length;
    this.bgmTrack = BGM_TRACKS[this.bgmTrackIndex];
    if (this.enabled) {
      this.playBgm(this.bgmTrack.url);
    } else if (this.bgmEl) {
      this.bgmEl.src = this.bgmTrack.url;
    }
    return this.bgmTrack;
  }

  /**
   * Seleciona automaticamente a trilha temática do cenário ativo (5 cenários do Brasil!).
   */
  setBgmForStage(stageId) {
    const matches = BGM_TRACKS.filter((t) => t.stageId === stageId);
    if (matches.length === 0) return this.bgmTrack;
    const chosen = matches.length > 1
      ? matches[Math.floor(Math.random() * matches.length)]
      : matches[0];
    if (this.bgmTrack && this.bgmTrack.id === chosen.id) return this.bgmTrack;
    this.bgmTrack = chosen;
    this.bgmTrackIndex = Math.max(0, BGM_TRACKS.indexOf(chosen));
    if (this.enabled && (this.bgmPlaying || this.ctx)) {
      this.playBgm(chosen.url);
    } else if (this.bgmEl) {
      this.bgmEl.src = chosen.url;
    }
    return this.bgmTrack;
  }

  playTeslaZap(x, volume = 0.62) {
    this._playSample('tesla_zap', {
      volume,
      pitchMin: 0.92,
      pitchMax: 1.14,
      x
    });
  }

  playSplashThunder(volume = 0.42) {
    this._playSample('splash_thunder', {
      volume,
      pitchMin: 0.94,
      pitchMax: 1.04,
      x: STAGE.width * 0.5
    });
  }

  stopBgm() {
    this.pauseBgm();
    if (this.bgmEl) {
      try {
        this.bgmEl.currentTime = 0;
      } catch (_) {}
    }
    if (this.bgmSource) {
      try {
        this.bgmSource.stop();
        this.bgmSource.disconnect();
      } catch (_) {}
      this.bgmSource = null;
    }
  }

  // =========================================================
  // 1. MOVIMENTAÇÃO (Calçada do Barzinho)
  // =========================================================
  playStep(x) {
    const now = performance.now();
    if (now - this.lastStepAt < 180) return;
    this.lastStepAt = now;
    this.stepToggle = (this.stepToggle + 1) % 2;
    const key = this.stepToggle === 0 ? 'movement_step_01' : 'movement_step_02';
    this._playSample(key, { volume: 0.28, x });
  }

  playDash(forward = true, x) {
    this._playSample(forward ? 'movement_dash_forward' : 'movement_dash_back', {
      volume: 0.56,
      x
    });
  }

  playJump(x) {
    this._playSample('movement_jump', { volume: 0.46, x });
  }

  playSuperJump(x) {
    this._playSample('movement_jump', { volume: 0.62, rate: 1.32, pitchMin: 0.98, pitchMax: 1.03, x });
    this._playSample('whoosh_medium', { volume: 0.56, rate: 1.28, x });
  }

  playTeleport(x) {
    // Teleporte flutuante do Namastreze (zero som de corrida/passo!)
    this._playSample('whoosh_light', { volume: 0.44, rate: 1.48, pitchMin: 0.96, pitchMax: 1.05, x });
    this._playSample('tesla_zap', { volume: 0.16, rate: 1.55, pitchMin: 0.95, pitchMax: 1.08, x });
  }

  playRoll(x) {
    this._playSample('movement_dash_back', { volume: 0.50, rate: 0.86, pitchMin: 0.96, pitchMax: 1.04, x });
  }

  playLand(x, heavy = false) {
    this._playSample('movement_land', {
      volume: heavy ? 0.58 : 0.42,
      rate: heavy ? 0.92 : 1.02,
      x
    });
  }

  playKnockdown(x) {
    this._playSample('movement_knockdown', { volume: 0.84, x });
  }

  playGetup(x) {
    this._playSample('movement_getup', { volume: 0.48, x });
  }

  // =========================================================
  // 2. WHOOSHES (Camada 1 — Frame 1 do Startup, diferenciando Soco vs. Chute)
  // =========================================================
  playWhiff(tier = 'light', x, limb = 'punch') {
    const level = tier === true ? 'heavy' : tier === false ? 'light' : tier;
    const limbRate = limb === 'kick' ? 0.87 : 1.05;
    if (level === 'special') {
      this._playSample('whoosh_special', { volume: 0.52, rate: limbRate, isWhoosh: true, x });
    } else if (level === 'heavy') {
      this._playSample('whoosh_heavy', { volume: 0.48, rate: limbRate, isWhoosh: true, x });
    } else if (level === 'medium') {
      this._playSample('whoosh_medium', { volume: 0.42, rate: limbRate, isWhoosh: true, x });
    } else {
      this._playSample('whoosh_light', { volume: 0.36, rate: limbRate, isWhoosh: true, x });
    }
  }

  // =========================================================
  // 3. IMPACTOS CPS-2 (2 Camadas: Corpo + Snap Estalado + Soco/Chute + Combo Pitch!)
  // =========================================================
  playHit(strength = 'light', x, comboHits = 0, meta = null) {
    this._chokeWhoosh();
    const tier = strength === true ? 'heavy' : strength === false ? 'light' : strength;
    const limb = meta && meta.limb === 'kick' ? 'kick' : 'punch';
    const airborne = Boolean(meta && meta.airborne);
    const isSlam = Boolean(meta && meta.isSlam);

    const limbRate = limb === 'kick' ? 0.88 : 1.06;
    const airRate = airborne ? 1.06 : 1.0;
    const comboBoost = comboHits > 1 ? Math.min(0.20, (comboHits - 1) * 0.011) : 0;
    const baseRate = limbRate * airRate + comboBoost * 0.65;

    if (tier === 'counter') {
      this._playSample('hit_counter', { volume: 1.16, rate: 0.98 * limbRate, volMin: 0.98, volMax: 1.0, x });
      this._playSample('hit_snap_heavy', { volume: 1.06, rate: 1.14, volMin: 0.98, volMax: 1.0, x });
      this.duckBgm(0.20, 0.38, 0.012, 0.22);
    } else if (tier === 'sweep') {
      this._playSample('hit_sweep', { volume: 1.02, rate: 0.92 + comboBoost * 0.4, volMin: 0.96, volMax: 1.0, x });
      this._playSample('hit_snap_heavy', { volume: 0.78, rate: 0.94, volMin: 0.96, volMax: 1.0, x });
      this.duckBgm(0.14, 0.46, 0.012, 0.18);
    } else if (tier === 'heavy') {
      this._playSample('hit_heavy', { volume: 1.12, rate: 0.96 * limbRate * airRate + comboBoost * 0.5, volMin: 0.96, volMax: 1.0, x });
      this._playSample('hit_snap_heavy', { volume: 0.98, rate: (limb === 'kick' ? 0.95 : 1.10) + comboBoost * 0.4, volMin: 0.96, volMax: 1.0, x });
      if (isSlam) {
        this._playSample('hit_ground_slam', { volume: 0.64, rate: 1.08, delay: 0.016, volMin: 0.96, volMax: 1.0, x });
      }
      this.duckBgm(0.18, 0.42, 0.012, 0.20);
    } else if (tier === 'medium') {
      this._playSample('hit_medium', { volume: 1.02, rate: baseRate, volMin: 0.95, volMax: 1.0, x });
      this._playSample('hit_snap_light', { volume: 0.88, rate: (limb === 'kick' ? 0.94 : 1.08) + comboBoost * 0.5, volMin: 0.95, volMax: 1.0, x });
      this.duckBgm(0.10, 0.76, 0.012, 0.12);
    } else {
      this._playSample('hit_light', { volume: 0.94, rate: baseRate, volMin: 0.94, volMax: 1.0, x });
      this._playSample('hit_snap_light', { volume: 0.76, rate: (limb === 'kick' ? 0.96 : 1.12) + comboBoost * 0.6, volMin: 0.94, volMax: 1.0, x });
    }
  }

  playLauncher(x, limb = 'punch') {
    this._chokeWhoosh();
    const lr = limb === 'kick' ? 0.90 : 1.06;
    this._playSample('hit_heavy', { volume: 1.04, rate: 1.02 * lr, volMin: 0.96, volMax: 1.0, x });
    this._playSample('hit_launcher', { volume: 0.94, rate: 1.14 * lr, volMin: 0.96, volMax: 1.0, x });
    this._playSample('hit_snap_heavy', { volume: 0.96, rate: 1.18, delay: 0.012, volMin: 0.96, volMax: 1.0, x });
    this.duckBgm(0.24, 0.38, 0.012, 0.24);
  }

  playGroundSlam(x) {
    this._playSample('hit_ground_slam', { volume: 1.06, rate: 0.95, volMin: 0.96, volMax: 1.0, x });
    this._playSample('movement_knockdown', { volume: 0.68, rate: 0.88, x });
    this.duckBgm(0.26, 0.40, 0.012, 0.24);
  }

  // =========================================================
  // 4. DEFESA (3 Tiers: light / medium / heavy + choke do whoosh)
  // =========================================================
  playBlock(tier = 'light', x) {
    this._chokeWhoosh();
    const lv = tier === true ? 'heavy' : tier === false ? 'light' : tier;
    if (lv === 'heavy') {
      this._playSample('guard_heavy', { volume: 0.94, rate: 0.96, x });
      this._playSample('hit_snap_light', { volume: 0.42, rate: 1.38, x });
    } else if (lv === 'medium') {
      this._playSample('guard_light', { volume: 0.86, rate: 0.90, x });
    } else {
      this._playSample('guard_light', { volume: 0.78, rate: 1.08, x });
    }
  }

  playGuardCrush(x) {
    this._playSample('guard_crush', { volume: 1.02, x });
    this.duckBgm(0.55, 0.32);
  }

  // =========================================================
  // 5. ESPECIAIS (ASSINATURA SONORA ÚNICA POR LUTADOR!) & HYPER
  // =========================================================
  playSpCast(fighterId, x) {
    const id = String(fighterId || '').toUpperCase();
    if (id === 'LULY') {
      this._playSample('whoosh_special', { volume: 0.82, rate: 1.38, x });
      this._playSample('whoosh_light', { volume: 0.60, rate: 1.50, delay: 0.045, x });
      this.playVoice('voice_attack_heavy', x, id);
    } else if (id === 'JANERAL') {
      this._playSample('whoosh_medium', { volume: 0.70, rate: 1.28, x });
      this._playSample('ui_cursor', { volume: 0.72, rate: 1.36, delay: 0.02, x });
      this.playVoice('voice_attack_heavy', x, id);
    } else if (id === 'MALLIPE') {
      this._playSample('whoosh_light', { volume: 0.64, rate: 1.46, x });
      this._playSample('ui_confirm', { volume: 0.56, rate: 1.48, delay: 0.015, x });
      this.playVoice('voice_attack_light', x, id);
    } else if (id === 'FATIMA') {
      this._playSample('whoosh_special', { volume: 0.86, rate: 0.78, x });
      this.playVoice('voice_special_fireball', x, id);
    } else if (id === 'PYX_KARAMELO') {
      this._playSample('whoosh_heavy', { volume: 0.78, rate: 0.90, x });
      this.playVoice('voice_special_fireball', x, id);
    } else if (id === 'NAMASTREZE') {
      this._playSample('whoosh_special', { volume: 0.76, rate: 0.84, x });
      this._playSample('tesla_zap', { volume: 0.28, rate: 1.38, delay: 0.02, x });
      this.playVoice('voice_attack_heavy', x, id);
    } else {
      this._playSample('special_fireball_cast', { volume: 1.08, pitchMin: 0.96, pitchMax: 1.04, x });
      this.playVoice('voice_special_fireball', x, id);
    }
    this.duckBgm(0.18, 0.66);
  }

  playSpImpact(kind, x, comboHits = 0) {
    this._chokeWhoosh();
    if (kind === 'hat') {
      this._playSample('hit_medium', { volume: 1.02, rate: 1.24, x });
      this._playSample('hit_snap_light', { volume: 0.90, rate: 1.30, x });
    } else if (kind === 'bubble') {
      this._playSample('hit_medium', { volume: 0.96, rate: 1.18, x });
      this._playSample('ui_cursor', { volume: 0.64, rate: 1.52, x });
    } else if (kind === 'disco') {
      this._playSample('hit_medium', { volume: 0.98, rate: 1.28, x });
      this._playSample('hit_snap_light', { volume: 0.86, rate: 1.44, x });
    } else if (kind === 'burka') {
      this._playSample('guard_light', { volume: 0.88, rate: 0.76, x });
      this._playSample('whoosh_heavy', { volume: 0.72, rate: 0.74, x });
    } else if (kind === 'eagle') {
      this._playSample('hit_heavy', { volume: 1.06, rate: 0.92, x });
      this._playSample('hit_snap_heavy', { volume: 0.88, rate: 1.02, x });
    } else if (kind === 'incense') {
      this._playSample('special_fireball_hit', { volume: 0.94, rate: 1.14, x });
    } else {
      this._playSample('special_fireball_hit', { volume: 1.08, x });
      this._playSample('hit_snap_heavy', { volume: 0.76, rate: 1.10, x });
    }
  }

  playHadouken(x, fighterId = '') {
    this.playSpCast(fighterId, x);
  }

  playBombExplode(x) {
    this._playSample('special_fireball_hit', { volume: 1.04, rate: 0.90, pitchMin: 0.97, pitchMax: 1.03, x });
    this._playSample('hit_ground_slam', { volume: 0.82, rate: 0.84, x });
    this.duckBgm(0.45, 0.34);
  }

  playShoryuken(x, fighterId = 'GOSTOSO_DA_PAULISTA') {
    this._playSample('whoosh_special', { volume: 0.82, rate: 1.24, pitchMin: 0.98, pitchMax: 1.04, x });
    this._playSample('hit_snap_heavy', { volume: 0.78, rate: 1.22, x });
    this.playVoice('voice_attack_heavy', x, fighterId);
  }

  playTatsumakiSpin(x, fighterId = 'GOSTOSO_DA_PAULISTA') {
    this._playSample('whoosh_heavy', { volume: 0.76, rate: 1.18, pitchMin: 0.94, pitchMax: 1.12, x });
    this.playVoice('voice_attack_heavy', x, fighterId);
  }

  playFireballHit(x) {
    this._playSample('special_fireball_hit', { volume: 1.08, x });
  }

  playProjectileClash(x) {
    this._playSample('special_clash', { volume: 0.88, x });
  }

  playSuperCrowdHit(pid, x, comboHits = 0) {
    const id = String(pid || '').toUpperCase();
    const boost = Math.min(0.24, comboHits * 0.012);
    if (id === 'PYX_KARAMELO') {
      this.playBeamTick(x, comboHits);
    } else if (id === 'NAMASTREZE') {
      this._playSample('whoosh_special', { volume: 0.56, rate: 0.74 + boost * 0.5, x });
      this._playSample('hit_light', { volume: 0.74, rate: 0.86 + boost, x });
    } else if (id === 'JANERAL') {
      this._playSample('hit_medium', { volume: 0.88, rate: 1.06 + boost, x });
      this._playSample('ui_cursor', { volume: 0.52, rate: 1.42 + boost * 0.5, x });
    } else if (id === 'MALLIPE') {
      this._playSample('hit_heavy', { volume: 1.02, rate: 1.02 + boost, x });
      this._playSample('hit_snap_heavy', { volume: 0.92, rate: 1.14, x });
    } else {
      const key = comboHits % 3 === 0 ? 'hit_medium' : 'hit_light';
      this._playSample(key, { volume: 0.86, rate: 0.96 + boost, x });
      this._playSample('hit_snap_light', { volume: 0.72, rate: 1.04 + boost, x });
    }
  }

  playRevealChime(pid, x) {
    const id = String(pid || '').toUpperCase();
    if (id === 'FATIMA') {
      this._playSample('whoosh_special', { volume: 0.82, rate: 0.86, x });
      this._playSample('special_super_flash', { volume: 0.66, rate: 1.18, x });
    } else if (id === 'MALLIPE') {
      this._playSample('special_super_flash', { volume: 0.72, rate: 1.28, x });
      this._playSample('ui_confirm', { volume: 0.62, rate: 1.44, delay: 0.04, x });
    } else {
      this._playSample('special_super_flash', { volume: 0.72, rate: 1.12, x });
      this._playSample('whoosh_light', { volume: 0.56, rate: 1.32, x });
    }
  }

  playLockSnap(x) {
    this._playSample('guard_heavy', { volume: 0.96, rate: 1.26, x });
    this._playSample('hit_snap_heavy', { volume: 0.72, rate: 1.48, delay: 0.02, x });
  }

  playPixChime(x) {
    this._playSample('special_urna_pililim', { volume: 0.82, rate: 1.24, x });
    this.playVoice('voice_attack_heavy', x, 'PYX_KARAMELO');
  }

  playHyperDrama(x) {
    this._playSample('special_super_flash', { volume: 0.92, pitchMin: 0.99, pitchMax: 1.01, x });
    this.duckBgm(2.6, 0.25);
    this.playVoice('voice_super_start', x);
  }

  playFazOLStart(x) {
    this.stopSpecialAudio(0.06, false);
    this._playSample('special_super_flash', { volume: 0.86, pitchMin: 0.99, pitchMax: 1.01, x });
    this._playSample('special_fazol_call', {
      volume: 1.05,
      pitchMin: 1.0,
      pitchMax: 1.0,
      volMin: 1.0,
      volMax: 1.0,
      delay: 0.05,
      priority: true,
      trackAs: 'special',
      x: STAGE.width * 0.5
    });
    this.duckBgm(3.9, 0.16);
  }

  playFazOLCrowd(x) {
    this.stopSpecialAudio(0.14, false);
    this._playSample('whoosh_special', { volume: 0.68, rate: 0.86, x });
    this._playSample('special_fazol_brasil', {
      volume: 1.05,
      pitchMin: 1.0,
      pitchMax: 1.0,
      volMin: 1.0,
      volMax: 1.0,
      delay: 0.06,
      priority: true,
      trackAs: 'special',
      x: STAGE.width * 0.5
    });
    this.duckBgm(3.1, 0.16);
  }

  // Som oficial "pililililim" da Urna Eletrônica (sample real normalizado no canal do Especial + fallback sintetizado!)
  playUrnaPililim() {
    if (this._playSample('special_urna_pililim', {
      volume: 1.12,
      pitchMin: 1.0,
      pitchMax: 1.0,
      volMin: 1.0,
      volMax: 1.0,
      priority: true,
      trackAs: 'specialAccent',
      x: STAGE.width * 0.5
    })) {
      this.duckBgm(1.1, 0.24);
      return;
    }
    if (!this.enabled || !this.ctx || !this.sfxBus) return;
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    const now = this.ctx.currentTime + 0.02;
    const notes = [
      { f: 1318.5, t: 0.00, d: 0.075 },
      { f: 1568.0, t: 0.08, d: 0.075 },
      { f: 1318.5, t: 0.16, d: 0.075 },
      { f: 1760.0, t: 0.24, d: 0.26 }
    ];
    for (let i = 0; i < notes.length; i++) {
      const n = notes[i];
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(n.f, now + n.t);
      gain.gain.setValueAtTime(0.0001, now + n.t);
      gain.gain.linearRampToValueAtTime(0.42, now + n.t + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + n.t + n.d);
      osc.connect(gain);
      gain.connect(this.sfxBus);
      osc.start(now + n.t);
      osc.stop(now + n.t + n.d + 0.02);
    }
    this.duckBgm(0.9, 0.28);
  }

  // Som de clique/flash de câmera de selfie (Especial 3 do Luly — Lula nas Redes!)
  playCameraShutter(x) {
    this._playSample('ui_confirm', { volume: 0.9, rate: 1.55, pitchMin: 1.0, pitchMax: 1.0, x });
    this._playSample('whoosh_light', { volume: 0.65, rate: 1.75, pitchMin: 1.0, pitchMax: 1.0, delay: 0.04, x });
  }

  playOpticBeam(x) {
    this._playSample('special_optic_beam', {
      volume: 0.92,
      pitchMin: 0.99,
      pitchMax: 1.01,
      volMin: 1.0,
      volMax: 1.0,
      trackAs: 'specialAccent',
      x
    });
    this.duckBgm(2.2, 0.25);
  }

  playBeamTick(x, comboHits = 0) {
    const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
    if (now - this._lastBeamTickAt < 42) return;
    this._lastBeamTickAt = now;
    const rate = 0.96 + Math.min(0.32, comboHits * 0.012);
    this._playSample('special_beam_tick', { volume: 0.54, rate, pitchMin: 0.97, pitchMax: 1.03, x });
  }

  playHyperFinish(x) {
    this._playSample('special_hyper_finish', { volume: 0.96, pitchMin: 0.99, pitchMax: 1.01, x });
    this.duckBgm(1.2, 0.30);
    this.playAnnouncer('announcer_hyper_finish');
  }

  _playProtectedTheme(key, duckSec = 4.6, volume = 1.04, delay = 0.05, trackAs = 'special', offset = 0) {
    if (trackAs === 'victory') {
      this.stopSpecialAudio(0.10, false);
      this.stopVictoryAudio(0.06, false);
    } else {
      this.stopSpecialAudio(0.06, false);
    }
    const played = this._playSample(key, {
      volume,
      pitchMin: 1.0,
      pitchMax: 1.0,
      volMin: 1.0,
      volMax: 1.0,
      delay,
      offset,
      priority: true,
      trackAs,
      x: STAGE.width * 0.5
    });
    if (played) {
      this.duckBgm(duckSec, 0.16);
    }
    return played;
  }

  playLulySpecial(kind, x) {
    this.stopSpecialAudio(0.06, false);
    this._playSample('special_super_flash', { volume: 0.86, pitchMin: 0.99, pitchMax: 1.01, x });
    if (kind === 1) {
      // Especial 1 (Luly 4 — Urna): coro de estádio "OLÊ, OLÊ, OLÊ, OLÁ, LULA!" + pililililim!
      this._playProtectedTheme('special_luly_ole', 5.2, 1.08, 0.04, 'special');
    } else if (kind === 2) {
      // Especial 2 (Arma Secreta — Vovó na Cabine): fanfarra de metais animada + pililililim!
      this._playProtectedTheme('special_luly_olhala', 4.4, 1.06, 0.04, 'special');
    } else {
      // Especial 3 (Lula nas Redes): trilha exclusiva!
      this._playProtectedTheme('special_luly_trump', 5.0, 1.08, 0.05, 'special');
    }
  }

  playRosterSpecial(pid, x) {
    this.stopSpecialAudio(0.06, false);
    this._playSample('special_super_flash', { volume: 0.86, pitchMin: 0.99, pitchMax: 1.01, x });
    if (pid === 'PYX_KARAMELO') {
      this._playProtectedTheme('special_dogs_orig', 5.2, 1.12, 0.03, 'special', 0.45);
    } else if (pid === 'FATIMA') {
      this._playProtectedTheme('special_fatima_march', 4.1, 1.10, 0.03, 'special');
    } else if (pid === 'JANERAL') {
      this._playProtectedTheme('special_janeral_urgente', 8.9, 1.12, 0.02, 'special');
    } else if (pid === 'NAMASTREZE') {
      this._playProtectedTheme('special_namastreze_zen', 4.3, 1.08, 0.04, 'special');
    } else if (pid === 'MALLIPE') {
      this._playProtectedTheme('special_mallipe_80s', 4.5, 1.08, 0.04, 'special');
    } else {
      this.duckBgm(2.6, 0.25);
      this.playVoice('voice_super_start', x);
    }
  }

  playExplodeCallout(x) {
    // Chamada em tela cheia "EXPLODE!" (antes do botão pequeno): toca o grito oficial "EXPLODE!!" do meme!
    this.stopSpecialAudio(0.05, false);
    this._playProtectedTheme('explode_universal', 2.35, 1.16, 0.01, 'special');
  }

  playExplodeTheme(pid, x) {
    this.stopSpecialAudio(0.06, false);
    if (pid === 'MALLIPE') {
      this._playProtectedTheme('special_mallipe_explode', 4.9, 1.08, 0.04, 'special');
    } else if (pid === 'PYX_KARAMELO') {
      this._playProtectedTheme('special_dogs_theme', 4.6, 1.06, 0.04, 'special');
    } else if (pid === 'FATIMA') {
      this._playProtectedTheme('special_fatima_speech', 4.6, 1.08, 0.04, 'special');
    } else {
      this.duckBgm(3.2, 0.24);
    }
  }

  playRosterBomb() {
    this.stopSpecialAudio(0.04, true);
    this._playSample('janeral_boom', { volume: 0.96, pitchMin: 0.95, pitchMax: 1.0, volMin: 1, volMax: 1 });
    this._playSample('hit_ground_slam', { volume: 0.72, pitchMin: 0.85, pitchMax: 0.92, volMin: 1, volMax: 1 });
  }

  playJaneralBoom(x) {
    this._playSample('janeral_boom', {
      volume: 0.96,
      pitchMin: 0.99,
      pitchMax: 1.01,
      volMin: 1.0,
      volMax: 1.0,
      trackAs: 'specialAccent',
      x
    });
  }

  playBurnIgnite(x) {
    this._playSample('whoosh_special', { volume: 0.62, rate: 1.24, pitchMin: 0.96, pitchMax: 1.06, x });
  }

  playVictoryCrowd() {
    this._playProtectedTheme('victory_crowd', 7.4, 1.04, 0.04, 'victory');
  }

  // =========================================================
  // 6. VOZES DE COMBATE (Ataque, Dor, K.O.) & LOCUÇÃO — Zero-GC + Pool Dedicado!
  // =========================================================
  _pickVoiceVariant(key) {
    const variants = VOICE_VARIANTS[key];
    if (!variants || variants.length === 0) return key;
    const ready = this._voiceReadyScratch;
    ready.length = 0;
    for (let i = 0; i < variants.length; i++) {
      if (this.buffers[variants[i]]) ready.push(variants[i]);
    }
    if (ready.length === 0) return key;
    if (ready.length === 1) return ready[0];
    const prev = this.lastVoicePick[key];
    let idx = Math.floor(Math.random() * ready.length);
    if (ready[idx] === prev) idx = (idx + 1) % ready.length;
    const pick = ready[idx];
    this.lastVoicePick[key] = pick;
    return pick;
  }

  _resolveFighterVoiceKey(key, fighterId) {
    const id = String(fighterId || '').toUpperCase();
    if (id === 'FATIMA') {
      if (key === 'voice_attack_light') return 'voice_female_attack_light';
      if (key === 'voice_attack_heavy') return 'voice_female_attack_heavy';
      if (key === 'voice_hurt_light') return 'voice_female_hurt_light';
      if (key === 'voice_hurt_heavy' || key === 'voice_ko') return 'voice_female_hurt_heavy';
      if (key === 'voice_special_fireball' || key === 'voice_super_start') return 'voice_female_special';
    } else if (id === 'PYX_KARAMELO') {
      if (key === 'voice_attack_light' || key === 'voice_hurt_light') return 'voice_dog_attack_light';
      if (key === 'voice_attack_heavy' || key === 'voice_special_fireball' || key === 'voice_super_start' || key === 'voice_hurt_heavy' || key === 'voice_ko') {
        return 'voice_dog_attack_heavy';
      }
    }
    return key;
  }

  playVoice(key, x, fighterId = '', duoTurn = 0) {
    const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
    const isAttack = key === 'voice_attack_light' || key === 'voice_attack_heavy';
    const isHurt = key === 'voice_hurt_light' || key === 'voice_hurt_heavy';
    if (isAttack) {
      if (now - this.lastAttackVoiceAt < 155) return false;
      this.lastAttackVoiceAt = now;
    } else if (isHurt) {
      if (now - this.lastHurtVoiceAt < 140) return false;
      this.lastHurtVoiceAt = now;
    }

    const mappedKey = this._resolveFighterVoiceKey(key, fighterId);
    const chosen = this._pickVoiceVariant(mappedKey);
    if (!this.buffers[chosen]) return false;

    const vol =
      key === 'voice_ko' ? 0.96 :
      key === 'voice_super_start' ? 0.84 :
      key === 'voice_special_fireball' ? 0.96 :
      key === 'voice_hurt_heavy' ? 0.80 :
      key === 'voice_hurt_light' ? 0.70 :
      key === 'voice_attack_heavy' ? 0.76 :
      0.64;

    const id = String(fighterId || '').toUpperCase();
    const baseRate =
      id === 'BIRO' ? 0.84 :
      id === 'LULY' ? 0.91 :
      id === 'NAMASTREZE' ? 0.96 :
      id === 'GOSTOSO_DA_PAULISTA' ? 1.02 :
      id === 'JANERAL' ? 1.09 :
      id === 'MALLIPE' ? (duoTurn % 2 === 0 ? 1.12 : 1.03) :
      id === 'PYX_KARAMELO' ? (duoTurn % 2 === 0 ? 1.16 : 0.88) :
      1.0;

    return this._playSample(chosen, {
      volume: vol,
      rate: baseRate,
      pitchMin: 0.98,
      pitchMax: 1.02,
      volMin: 0.94,
      volMax: 1.00,
      priority: true,
      x
    });
  }

  playAnnouncer(key) {
    if (!VOICE_MANIFEST[key] || !this.buffers[key]) return false;
    if (key === 'announcer_ko' || key === 'announcer_hyper_finish') {
      this.duckBgm(1.1, 0.30);
    }
    return this._playSample(key, {
      volume: 0.96,
      pitchMin: 1.0,
      pitchMax: 1.0,
      volMin: 1.0,
      volMax: 1.0,
      priority: true,
      x: STAGE.width * 0.5
    });
  }

  // =========================================================
  // 7. INTERFACE / UI
  // =========================================================
  playUiCursor() {
    this._playSample('ui_cursor', { volume: 0.42, pitchMin: 0.98, pitchMax: 1.02, volMin: 0.96, volMax: 1.0 });
  }

  playUiConfirm() {
    this._playSample('ui_confirm', { volume: 0.54, pitchMin: 0.99, pitchMax: 1.01, volMin: 0.98, volMax: 1.0 });
  }

  playToggle(on) {
    if (on) {
      this.playUiConfirm();
    } else {
      this.playUiCursor();
    }
  }

  playTimerTick() {
    this._playSample('ui_cursor', {
      volume: 0.34,
      rate: 1.18,
      pitchMin: 1.0,
      pitchMax: 1.0,
      volMin: 1.0,
      volMax: 1.0
    });
  }

  // Barulhinho clássico de contagem de pontos Street Fighter II (chip CPS-1: bip seco e cristalino)
  playScoreTick(rowIdx = 0) {
    if (!this.enabled || !this.ctx || !this.sfxBus) return;
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const baseFreq = rowIdx === 0 ? 1046.5 : 1318.5; // C6 (TIME) / E6 (VITAL)
    osc.type = 'square';
    osc.frequency.setValueAtTime(baseFreq, now);
    osc.frequency.setValueAtTime(baseFreq * 1.12, now + 0.012);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.095, now + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.032);

    osc.connect(gain);
    gain.connect(this.sfxBus);
    osc.start(now);
    osc.stop(now + 0.036);
  }

  // Chime arcade ao encerrar cada linha (TIME/VITAL) e fanfarra curta no BONUS final
  playScoreChime(isFinal = false) {
    if (!this.enabled || !this.ctx || !this.sfxBus) return;
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    const now = this.ctx.currentTime;
    const notes = isFinal
      ? [1046.5, 1318.5, 1567.98, 2093.0] // C6 -> E6 -> G6 -> C7
      : [1318.5, 1760.0]; // E6 -> A6
    const step = isFinal ? 0.052 : 0.045;
    for (let i = 0; i < notes.length; i++) {
      const t0 = now + i * step;
      const dur = i === notes.length - 1 ? (isFinal ? 0.22 : 0.11) : 0.06;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = i === notes.length - 1 ? 'triangle' : 'square';
      osc.frequency.setValueAtTime(notes[i], t0);
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.linearRampToValueAtTime(isFinal ? 0.13 : 0.095, t0 + 0.006);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      osc.connect(gain);
      gain.connect(this.sfxBus);
      osc.start(t0);
      osc.stop(t0 + dur + 0.01);
    }
  }

  playTimeOver() {
    this._playSample('ui_time_over', {
      volume: 0.88,
      pitchMin: 1.0,
      pitchMax: 1.0,
      volMin: 1.0,
      volMax: 1.0
    });
    this.duckBgm(1.5, 0.28);
  }

  _playRoundIntroVoice(delay = 0.06) {
    if (!this.ctx || this.ctx.state !== 'running') return false;
    const played = this._playSample('announcer_round1', {
      volume: 1.24,
      pitchMin: 1.0,
      pitchMax: 1.0,
      volMin: 1.0,
      volMax: 1.0,
      delay,
      priority: true,
      x: STAGE.width * 0.5
    });
    if (played) {
      this.duckBgm(1.4, 0.22);
    }
    return played;
  }

  clearPendingRoundIntro() {
    this.pendingRoundIntro = false;
  }

  playIntroSlash() {
    this._playSample('whoosh_special', {
      volume: 0.52,
      rate: 1.12,
      pitchMin: 1.0,
      pitchMax: 1.0,
      volMin: 1.0,
      volMax: 1.0
    });
    this._playSample('ui_cursor', {
      volume: 0.34,
      rate: 0.95,
      pitchMin: 1.0,
      pitchMax: 1.0,
      volMin: 1.0,
      volMax: 1.0
    });
    if (!this.enabled) {
      this.pendingRoundIntro = false;
      return;
    }
    if (this._playRoundIntroVoice(0.06)) {
      this.pendingRoundIntro = false;
    } else {
      // Se o AudioContext ainda está suspenso (autoplay) ou decodificando, dispara assim que liberar dentro da abertura
      this.pendingRoundIntro = true;
    }
  }

  playFightCall() {
    if (!this.playAnnouncer('announcer_fight')) {
      this._playSample('special_clash', {
        volume: 0.80,
        rate: 1.06,
        pitchMin: 1.0,
        pitchMax: 1.0,
        volMin: 1.0,
        volMax: 1.0
      });
      this._playSample('ui_confirm', {
        volume: 0.62,
        rate: 1.12,
        pitchMin: 1.0,
        pitchMax: 1.0,
        volMin: 1.0,
        volMax: 1.0
      });
    }
    this.duckBgm(0.75, 0.38);
  }
}

// Mantém compatibilidade com importações existentes
export const SoundFX = AudioManager;
