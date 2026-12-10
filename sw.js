const CACHE_NAME = 'bora-pra-rua-v0.51.6';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './favicon.ico',
  './assets/favicon-32.png',
  './assets/favicon-48.png',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/apple-touch-icon.png',
  './assets/icon.svg',
  './assets/logo-bora-pra-rua.svg',
  './assets/panama-hat.webp',
  './assets/sprites/logo-vfx-sheet.webp',
  './assets/logo-bone.webp',
  './styles/main.css?v=0.51.6',
  './src/main.js?v=0.51.6',
  './src/constants.js',
  './src/audio.js',
  './src/hud-editor.js',
  './src/input.js',
  './src/fighter.js',
  './src/character-rig.js',
  './src/sprite-sheet.js',
  './src/roster-fx.js',
  './src/explode-data.js',
  './src/explode-director.js',
  './src/renderer.js'
];

const MEDIA_ASSETS = [
  './assets/explode/fx-explosao.webp',
  './assets/explode/fx-impacto.webp',
  './assets/explode/explode-word-sheet.webp',
  './assets/explode/explode-nuke-sheet.webp',
  './assets/explode/luly-explode-jaula.webp',
  './assets/explode/janeral-explode-muro.webp',
  './assets/explode/gostoso-explode-bandeira.webp',
  './assets/explode/fatima-explode-burca.webp',
  './assets/explode/dogs-explode-pix.webp',
  './assets/explode/mallipe-explode-cama.webp',
  './assets/explode/namastreze-explode-cinzas.webp',
  './assets/stage-barzinho.webp',
  './assets/stage-paulista.webp',
  './assets/stage-brasilia.webp',
  './assets/stage-praia-nordeste.webp',
  './assets/stage-quantico-ne.webp',
  './assets/sprites/stage-props-sheet.webp',
  './assets/sprites/tesla-lightning-sheet.webp',
  './assets/crowd-left.webp',
  './assets/crowd-left-arm.webp',
  './assets/crowd-right.webp',
  './assets/crowd-right-arm.webp',
  './assets/bar-table.webp',
  './assets/fazol-closeup.webp',
  './assets/fazol-bus-stop.webp',
  './assets/fazol-passeata.webp',
  './assets/fazol-hand-l.webp',
  './assets/fazol-sling-bg.webp',
  './assets/luly-closeup.webp',
  './assets/arma-secreta-vovo.webp',
  './assets/luly-selfie-fg.webp',
  './assets/janeral-closeup.webp',
  './assets/janeral-selfie-fg.webp',
  './assets/namastreze-closeup.webp',
  './assets/pyx-karamelo-closeup.webp',
  './assets/mallipe-closeup.webp',
  './assets/fatima-closeup.webp',
  './assets/megazord-dog.webp',
  './assets/mallipe-sp-close1-beijo.webp',
  './assets/mallipe-sp-close2-dorso.webp',
  './assets/mallipe-sp-close3-costas.webp',
  './assets/janeral-explode-sheet.webp',
  './assets/sprites/gostoso-sheet-1.webp',
  './assets/sprites/gostoso-sheet-2.webp',
  './assets/sprites/gostoso-sheet-3.webp',
  './assets/sprites/gostoso-sheet-4.webp',
  './assets/sprites/biro-sheet-1.webp?v=0.51.6',
  './assets/sprites/biro-sheet-2.webp?v=0.51.6',
  './assets/sprites/biro-sheet-3.webp?v=0.51.6',
  './assets/sprites/biro-sheet-4.webp?v=0.51.6',
  './assets/sprites/luly-sheet-1.webp',
  './assets/sprites/luly-sheet-2.webp',
  './assets/sprites/luly-sheet-3.webp',
  './assets/sprites/luly-sheet-4.webp',
  './assets/sprites/luly-reveal-sheet-1.webp',
  './assets/sprites/luly-reveal-sheet-2.webp',
  './assets/sprites/luly-reveal-sheet-3.webp',
  './assets/sprites/luly-reveal-sheet-4.webp',
  './assets/sprites/janeral-sheet-1.webp',
  './assets/sprites/janeral-sheet-2.webp',
  './assets/sprites/janeral-sheet-3.webp',
  './assets/sprites/janeral-sheet-4.webp',
  './assets/sprites/janeral-farda-sheet-1.webp',
  './assets/sprites/janeral-farda-sheet-2.webp',
  './assets/sprites/janeral-farda-sheet-3.webp',
  './assets/sprites/janeral-farda-sheet-4.webp',
  './assets/sprites/fatima-burca-sheet-1.webp',
  './assets/sprites/fatima-burca-sheet-2.webp',
  './assets/sprites/fatima-burca-sheet-3.webp',
  './assets/sprites/fatima-burca-sheet-4.webp',
  './assets/sprites/fatima-sheet-1.webp?v=0.51.4',
  './assets/sprites/fatima-sheet-2.webp?v=0.51.4',
  './assets/sprites/fatima-sheet-3.webp?v=0.51.4',
  './assets/sprites/fatima-sheet-4.webp?v=0.51.4',
  './assets/sprites/mallipe-salao-sheet-1.webp',
  './assets/sprites/mallipe-salao-sheet-2.webp',
  './assets/sprites/mallipe-salao-sheet-3.webp',
  './assets/sprites/mallipe-salao-sheet-4.webp',
  './assets/sprites/mallipe-80s-sheet-1.webp',
  './assets/sprites/mallipe-80s-sheet-2.webp',
  './assets/sprites/mallipe-80s-sheet-3.webp',
  './assets/sprites/mallipe-80s-sheet-4.webp',
  './assets/sprites/pyx-karamelo-sheet-1.webp',
  './assets/sprites/pyx-karamelo-sheet-2.webp',
  './assets/sprites/pyx-karamelo-sheet-3.webp',
  './assets/sprites/pyx-karamelo-sheet-4.webp',
  './assets/sprites/namastreze-sheet-1.webp',
  './assets/sprites/namastreze-sheet-2.webp',
  './assets/sprites/namastreze-sheet-3.webp',
  './assets/sprites/namastreze-sheet-4.webp',
  './assets/sprites/mallipe-kiss-strip.webp',
  './assets/sprites/mallipe-fx-sheet.webp',
  './assets/sprites/projectiles-sheet.webp',
  './assets/sprites/passeata-run-sheet.webp',
  './assets/sprites/fatima-march-sheet.webp',
  './assets/sprites/namastreze-fx-sheet.webp',
  './assets/sprites/luly-vovo-sheet.webp',
  './assets/bgm/logo-intro.mp3',
  './assets/sfx/announcer_round1.ogg',
  './assets/sfx/guard_crush.ogg',
  './assets/sfx/guard_heavy.ogg',
  './assets/sfx/guard_light.ogg',
  './assets/sfx/hit_counter.ogg',
  './assets/sfx/hit_ground_slam.ogg',
  './assets/sfx/hit_heavy.ogg',
  './assets/sfx/hit_launcher.ogg',
  './assets/sfx/hit_light.ogg',
  './assets/sfx/hit_medium.ogg',
  './assets/sfx/hit_sweep.ogg',
  './assets/sfx/movement_dash_back.ogg',
  './assets/sfx/movement_dash_forward.ogg',
  './assets/sfx/movement_getup.ogg',
  './assets/sfx/movement_jump.ogg',
  './assets/sfx/movement_knockdown.ogg',
  './assets/sfx/movement_land.ogg',
  './assets/sfx/movement_step_01.ogg',
  './assets/sfx/movement_step_02.ogg',
  './assets/sfx/special_clash.ogg',
  './assets/sfx/special_fireball_cast.ogg',
  './assets/sfx/special_fireball_hit.ogg',
  './assets/sfx/special_hyper_finish.ogg',
  './assets/sfx/special_optic_beam.ogg',
  './assets/sfx/special_beam_tick.ogg',
  './assets/sfx/special_super_flash.ogg',
  './assets/sfx/special_fazol_call.ogg',
  './assets/sfx/special_fazol_brasil.ogg',
  './assets/sfx/special_urna_pililim.ogg',
  './assets/sfx/special_luly_ole.ogg',
  './assets/sfx/special_luly_olhala.ogg',
  './assets/sfx/special_luly_trump.ogg',
  './assets/sfx/special_dogs_theme.ogg',
  './assets/sfx/special_dogs_orig.ogg',
  './assets/sfx/special_fatima_march.ogg',
  './assets/sfx/special_fatima_speech.ogg',
  './assets/sfx/special_coringa_trabalhador.ogg',
  './assets/sfx/special_coringa_hino.ogg',
  './assets/sfx/special_mallipe_80s.ogg',
  './assets/sfx/special_mallipe_explode.ogg',
  './assets/sfx/special_namastreze_zen.ogg',
  './assets/sfx/special_janeral_urgente.ogg',
  './assets/sfx/janeral_boom.ogg',
  './assets/sfx/explode_universal.ogg',
  './assets/sfx/victory_crowd.ogg',
  './assets/sfx/voice_attack_light.ogg',
  './assets/sfx/voice_attack_light_02.ogg',
  './assets/sfx/voice_attack_light_03.ogg',
  './assets/sfx/voice_attack_heavy.ogg',
  './assets/sfx/voice_attack_heavy_02.ogg',
  './assets/sfx/voice_hurt_light.ogg',
  './assets/sfx/voice_hurt_light_02.ogg',
  './assets/sfx/voice_hurt_light_03.ogg',
  './assets/sfx/voice_hurt_heavy.ogg',
  './assets/sfx/voice_hurt_heavy_02.ogg',
  './assets/sfx/voice_hurt_heavy_03.ogg',
  './assets/sfx/voice_ko.ogg',
  './assets/sfx/voice_special_fireball.ogg',
  './assets/sfx/voice_super_start.ogg',
  './assets/sfx/voice_female_attack_light.ogg',
  './assets/sfx/voice_female_attack_light_02.ogg',
  './assets/sfx/voice_female_attack_light_03.ogg',
  './assets/sfx/voice_female_attack_heavy.ogg',
  './assets/sfx/voice_female_attack_heavy_02.ogg',
  './assets/sfx/voice_female_hurt_light.ogg',
  './assets/sfx/voice_female_hurt_light_02.ogg',
  './assets/sfx/voice_female_hurt_heavy.ogg',
  './assets/sfx/voice_female_special.ogg',
  './assets/sfx/voice_dog_attack_light.ogg',
  './assets/sfx/voice_dog_attack_heavy.ogg',
  './assets/sfx/tesla_zap.ogg',
  './assets/sfx/splash_thunder.ogg',
  './assets/sfx/ui_confirm.ogg',
  './assets/sfx/ui_cursor.ogg',
  './assets/sfx/ui_time_over.ogg',
  './assets/sfx/whoosh_heavy.ogg',
  './assets/sfx/whoosh_light.ogg',
  './assets/sfx/whoosh_medium.ogg',
  './assets/sfx/whoosh_special.ogg',
  './assets/bgm/stage-paulista.mp3',
  './assets/bgm/stage-brasilia.mp3',
  './assets/bgm/stage-praia-nordeste.mp3',
  './assets/bgm/stage-quantico-boss.mp3',
  './assets/poster-bora-pra-rua.webp',
  './assets/og-bora-pra-rua.jpg'
];

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) =>
        cache.addAll(CORE_ASSETS.map((url) => new Request(url, { cache: 'reload' })))
      )
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
      )
      .then(() => self.clients.claim())
      .then(() => {
        // Aquece mídia em segundo plano sem jamais bloquear a ativação da nova versão
        caches.open(CACHE_NAME).then((cache) => {
          Promise.allSettled(
            MEDIA_ASSETS.map((url) =>
              cache.match(url).then((hit) => hit || cache.add(url))
            )
          ).catch(() => {});
        }).catch(() => {});
      })
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const reqUrl = new URL(event.request.url);
  if (reqUrl.origin !== self.location.origin) return;
  const isCode =
    event.request.mode === 'navigate' || /\.(html|js|css)$/.test(reqUrl.pathname);

  const networkPromise = isCode
    ? fetch(event.request.url, { cache: 'no-cache' })
    : fetch(event.request);

  event.respondWith(
    networkPromise
      .then((response) => {
        if (response && response.status === 200) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return response;
      })
      .catch(() => caches.match(event.request, { ignoreSearch: isCode }))
  );
});
