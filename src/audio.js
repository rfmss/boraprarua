// Bora Pra Rua — AudioManager Hi-Fi Espacial 8D Zero-GC
// - BGM & trilhas especiais 100% limpas direto no masterGain (zero distorção, zero pumping)
// - SFX de combate com foley real (CGEffex CC-BY 3.0 + CC0 Swishes/Hits), De-Box EQ (360Hz),
//   Air Shelf (7.2kHz) e Early-Reflections Stereo 8D para combos que dançam nos ouvidos!

import { STAGE } from './constants.js';

const SFX_MASTER_GAIN = 0.88;
const BGM_MASTER_GAIN = 0.34;
const CHANNEL_POOL_SIZE = 20;
const VOICE_POOL_SIZE = 6;

function createStudioRoomImpulse(ctx, durationSec = 0.115) {
  const sr = ctx.sampleRate || 44100;
  const len = Math.max(256, Math.floor(sr * durationSec));
  const buf = ctx.createBuffer(2, len, sr);
  // Reflexões curtas estéreo descorrelacionadas (atmosfera aberta sem embaralhar graves!)
  const tapsL = [[0.008, 0.55], [0.017, -0.38], [0.029, 0.28], [0.044, -0.20], [0.067, 0.12]];
  const tapsR = [[0.011, 0.52], [0.021, 0.36], [0.034, -0.26], [0.052, 0.18], [0.078, -0.11]];
  const chL = buf.getChannelData(0);
  const chR = buf.getChannelData(1);
  let seed = 133791;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return (seed / 0xffffffff) * 2 - 1;
  };
  for (let i = 0; i < tapsL.length; i++) {
    const idxL = Math.min(len - 1, Math.floor(tapsL[i][0] * sr));
    const idxR = Math.min(len - 1, Math.floor(tapsR[i][0] * sr));
    chL[idxL] += tapsL[i][1];
    chR[idxR] += tapsR[i][1];
  }
  for (let i = Math.floor(0.014 * sr); i < len; i++) {
    const t = i / len;
    const env = Math.pow(1 - t, 2.8) * 0.16;
    chL[i] += rand() * env;
    chR[i] += rand() * env;
  }
  return buf;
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
    title: 'Av. Paulista • Cosmic Tournament',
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
    title: 'Boss Stage • Before The First Strike',
    url: './assets/bgm/stage-quantico-boss.mp3',
    stageId: 'QUANTICO_NE',
    mainPool: false
  },
  {
    id: 'stage_cascais',
    title: 'Cascais • Costa Atlântica',
    url: './assets/bgm/stage-cascais.mp3',
    stageId: 'CASCAIS',
    mainPool: false
  },
  {
    id: 'stage_cabana',
    title: 'Cabana na Floresta • Retiro',
    url: './assets/bgm/stage-cabana.mp3',
    stageId: 'CABANA',
    mainPool: false
  },
  {
    id: 'menu_lobby',
    title: 'Menu & Lobby • Second Hand Standoff',
    url: './assets/bgm/menu-lobby.mp3',
    context: 'menu',
    mainPool: false
  },
  {
    id: 'roster_select',
    title: 'Seleção • Select Your Fate',
    url: './assets/bgm/roster-select.mp3',
    context: 'roster',
    randomPool: true,
    mainPool: false
  },
  {
    id: 'ending_theme',
    title: 'Final • Miles Under an Open Sky',
    url: './assets/bgm/ending-theme.mp3',
    context: 'ending',
    mainPool: false
  }
];

export const STAGE_OUTRO_MAP = {
  RUA_BRASILEIRA: './assets/bgm/outro-stage-paulista.mp3',
  CABANA: './assets/bgm/outro-stage-cabana.mp3',
  PAULISTA: './assets/bgm/outro-stage-paulista.mp3',
  PRAIA_NORDESTE: './assets/bgm/outro-stage-praia-nordeste.mp3',
  QUANTICO_NE: './assets/bgm/outro-stage-quantico-ne.mp3',
  CASCAIS: './assets/bgm/outro-stage-cascais.mp3',
  BRASILIA: './assets/bgm/outro-stage-brasilia.mp3'
};

export const SFX_MANIFEST = {
  // Movimentação
  movement_step_01: './assets/sfx/movement_step_01.mp3',
  movement_step_02: './assets/sfx/movement_step_02.mp3',
  movement_step_03: './assets/sfx/movement_step_03.mp3',
  movement_step_04: './assets/sfx/movement_step_04.mp3',
  movement_step_05: './assets/sfx/movement_step_05.mp3',
  movement_step_06: './assets/sfx/movement_step_06.mp3',
  movement_step_07: './assets/sfx/movement_step_07.mp3',
  movement_step_08: './assets/sfx/movement_step_08.mp3',
  movement_dash_forward: './assets/sfx/movement_dash_forward.mp3',
  movement_dash_forward_02: './assets/sfx/movement_dash_forward_02.mp3',
  movement_dash_forward_03: './assets/sfx/movement_dash_forward_03.mp3',
  movement_dash_back: './assets/sfx/movement_dash_back.mp3',
  movement_dash_back_02: './assets/sfx/movement_dash_back_02.mp3',
  movement_dash_back_03: './assets/sfx/movement_dash_back_03.mp3',
  movement_jump: './assets/sfx/movement_jump.mp3',
  movement_jump_02: './assets/sfx/movement_jump_02.mp3',
  movement_jump_03: './assets/sfx/movement_jump_03.mp3',
  movement_land: './assets/sfx/movement_land.mp3',
  movement_land_02: './assets/sfx/movement_land_02.mp3',
  movement_land_03: './assets/sfx/movement_land_03.mp3',
  movement_knockdown: './assets/sfx/movement_knockdown.mp3',
  movement_knockdown_02: './assets/sfx/movement_knockdown_02.mp3',
  movement_knockdown_03: './assets/sfx/movement_knockdown_03.mp3',
  movement_knockdown_04: './assets/sfx/movement_knockdown_04.mp3',
  movement_getup: './assets/sfx/movement_getup.mp3',
  movement_getup_02: './assets/sfx/movement_getup_02.mp3',

  // Whooshes (Camada 1 — Frame 1 do Startup)
  whoosh_light: './assets/sfx/whoosh_light.mp3',
  whoosh_light_02: './assets/sfx/whoosh_light_02.mp3',
  whoosh_light_03: './assets/sfx/whoosh_light_03.mp3',
  whoosh_light_04: './assets/sfx/whoosh_light_04.mp3',
  whoosh_light_05: './assets/sfx/whoosh_light_05.mp3',
  whoosh_light_06: './assets/sfx/whoosh_light_06.mp3',
  whoosh_light_07: './assets/sfx/whoosh_light_07.mp3',
  whoosh_medium: './assets/sfx/whoosh_medium.mp3',
  whoosh_medium_02: './assets/sfx/whoosh_medium_02.mp3',
  whoosh_medium_03: './assets/sfx/whoosh_medium_03.mp3',
  whoosh_medium_04: './assets/sfx/whoosh_medium_04.mp3',
  whoosh_medium_05: './assets/sfx/whoosh_medium_05.mp3',
  whoosh_medium_06: './assets/sfx/whoosh_medium_06.mp3',
  whoosh_medium_07: './assets/sfx/whoosh_medium_07.mp3',
  whoosh_heavy: './assets/sfx/whoosh_heavy.mp3',
  whoosh_heavy_02: './assets/sfx/whoosh_heavy_02.mp3',
  whoosh_heavy_03: './assets/sfx/whoosh_heavy_03.mp3',
  whoosh_heavy_04: './assets/sfx/whoosh_heavy_04.mp3',
  whoosh_heavy_05: './assets/sfx/whoosh_heavy_05.mp3',
  whoosh_heavy_06: './assets/sfx/whoosh_heavy_06.mp3',
  whoosh_heavy_07: './assets/sfx/whoosh_heavy_07.mp3',
  whoosh_special: './assets/sfx/whoosh_special.mp3',
  whoosh_special_02: './assets/sfx/whoosh_special_02.mp3',
  whoosh_special_03: './assets/sfx/whoosh_special_03.mp3',

  // Impactos (Camada 2 — Frame exato de Colisão / Hitstop + Camada Snap CPS-2 + Variações Sonniss!)
  hit_light: './assets/sfx/hit_light.mp3',
  hit_light_02: './assets/sfx/hit_light_02.mp3',
  hit_light_03: './assets/sfx/hit_light_03.mp3',
  hit_light_04: './assets/sfx/hit_light_04.mp3',
  hit_light_05: './assets/sfx/hit_light_05.mp3',
  hit_light_06: './assets/sfx/hit_light_06.mp3',
  hit_light_07: './assets/sfx/hit_light_07.mp3',
  hit_light_08: './assets/sfx/hit_light_08.mp3',
  hit_medium: './assets/sfx/hit_medium.mp3',
  hit_medium_02: './assets/sfx/hit_medium_02.mp3',
  hit_medium_03: './assets/sfx/hit_medium_03.mp3',
  hit_medium_04: './assets/sfx/hit_medium_04.mp3',
  hit_medium_05: './assets/sfx/hit_medium_05.mp3',
  hit_medium_06: './assets/sfx/hit_medium_06.mp3',
  hit_medium_07: './assets/sfx/hit_medium_07.mp3',
  hit_medium_08: './assets/sfx/hit_medium_08.mp3',
  hit_heavy: './assets/sfx/hit_heavy.mp3',
  hit_heavy_02: './assets/sfx/hit_heavy_02.mp3',
  hit_heavy_03: './assets/sfx/hit_heavy_03.mp3',
  hit_heavy_04: './assets/sfx/hit_heavy_04.mp3',
  hit_heavy_05: './assets/sfx/hit_heavy_05.mp3',
  hit_heavy_06: './assets/sfx/hit_heavy_06.mp3',
  hit_heavy_07: './assets/sfx/hit_heavy_07.mp3',
  hit_heavy_08: './assets/sfx/hit_heavy_08.mp3',
  hit_snap_light: './assets/sfx/hit_snap_light.mp3',
  hit_snap_light_02: './assets/sfx/hit_snap_light_02.mp3',
  hit_snap_light_03: './assets/sfx/hit_snap_light_03.mp3',
  hit_snap_light_04: './assets/sfx/hit_snap_light_04.mp3',
  hit_snap_light_05: './assets/sfx/hit_snap_light_05.mp3',
  hit_snap_light_06: './assets/sfx/hit_snap_light_06.mp3',
  hit_snap_heavy: './assets/sfx/hit_snap_heavy.mp3',
  hit_snap_heavy_02: './assets/sfx/hit_snap_heavy_02.mp3',
  hit_snap_heavy_03: './assets/sfx/hit_snap_heavy_03.mp3',
  hit_snap_heavy_04: './assets/sfx/hit_snap_heavy_04.mp3',
  hit_snap_heavy_05: './assets/sfx/hit_snap_heavy_05.mp3',
  hit_snap_heavy_06: './assets/sfx/hit_snap_heavy_06.mp3',
  hit_counter: './assets/sfx/hit_counter.mp3',
  hit_counter_02: './assets/sfx/hit_counter_02.mp3',
  hit_counter_03: './assets/sfx/hit_counter_03.mp3',
  hit_sweep: './assets/sfx/hit_sweep.mp3',
  hit_sweep_02: './assets/sfx/hit_sweep_02.mp3',
  hit_sweep_03: './assets/sfx/hit_sweep_03.mp3',
  hit_launcher: './assets/sfx/hit_launcher.mp3',
  hit_launcher_02: './assets/sfx/hit_launcher_02.mp3',
  hit_launcher_03: './assets/sfx/hit_launcher_03.mp3',
  hit_ground_slam: './assets/sfx/hit_ground_slam.mp3',
  hit_ground_slam_02: './assets/sfx/hit_ground_slam_02.mp3',
  hit_ground_slam_03: './assets/sfx/hit_ground_slam_03.mp3',

  // Assinaturas Millipe (Violãozada + Pincel/Tinta), Mary (Porcelana + Champanhe + Celular) & Foley Real dos 6 SPs
  millipe_guitar_hit: './assets/sfx/millipe_guitar_hit.mp3',
  millipe_guitar_hit_02: './assets/sfx/millipe_guitar_hit_02.mp3',
  millipe_guitar_hit_03: './assets/sfx/millipe_guitar_hit_03.mp3',
  millipe_guitar_hit_04: './assets/sfx/millipe_guitar_hit_04.mp3',
  millipe_guitar_hit_05: './assets/sfx/millipe_guitar_hit_05.mp3',
  millipe_guitar_cast: './assets/sfx/millipe_guitar_cast.mp3',
  millipe_paint_hit: './assets/sfx/millipe_paint_hit.mp3',
  millipe_paint_hit_02: './assets/sfx/millipe_paint_hit_02.mp3',
  millipe_paint_hit_03: './assets/sfx/millipe_paint_hit_03.mp3',
  millipe_paint_hit_04: './assets/sfx/millipe_paint_hit_04.mp3',
  millipe_paint_cast: './assets/sfx/millipe_paint_cast.mp3',
  mary_teacup_hit: './assets/sfx/mary_teacup_hit.mp3',
  mary_teacup_hit_02: './assets/sfx/mary_teacup_hit_02.mp3',
  mary_teacup_hit_03: './assets/sfx/mary_teacup_hit_03.mp3',
  mary_champagne_pop: './assets/sfx/mary_champagne_pop.mp3',
  mary_champagne_fizz: './assets/sfx/mary_champagne_fizz.mp3',
  mary_phone_ring: './assets/sfx/mary_phone_ring.mp3',
  mary_phone_accept: './assets/sfx/mary_phone_accept.mp3',
  mary_phone_decline: './assets/sfx/mary_phone_decline.mp3',

  // Modo Torre (Muro das Fake News, Nikele Bruxa, Boss Braam, Card Flip, Vírus do Birolismo)
  wall_hit_01: './assets/sfx/wall_hit_01.mp3',
  wall_hit_02: './assets/sfx/wall_hit_02.mp3',
  wall_hit_03: './assets/sfx/wall_hit_03.mp3',
  wall_break: './assets/sfx/wall_break.mp3',
  nikele_transform: './assets/sfx/nikele_transform.mp3',
  nikele_cast: './assets/sfx/nikele_cast.mp3',
  tower_boss_braam: './assets/sfx/tower_boss_braam.mp3',
  tower_card_flip: './assets/sfx/tower_card_flip.mp3',
  virus_glitch_01: './assets/sfx/virus_glitch_01.mp3',
  virus_glitch_02: './assets/sfx/virus_glitch_02.mp3',
  sp_luly_hat_cast: './assets/sfx/sp_luly_hat_cast.mp3',
  sp_luly_hat_hit: './assets/sfx/sp_luly_hat_hit.mp3',
  sp_janeral_bubble_cast: './assets/sfx/sp_janeral_bubble_cast.mp3',
  sp_janeral_bubble_hit: './assets/sfx/sp_janeral_bubble_hit.mp3',
  sp_mallipe_disco_cast: './assets/sfx/sp_mallipe_disco_cast.mp3',
  sp_mallipe_disco_hit: './assets/sfx/sp_mallipe_disco_hit.mp3',
  sp_fatima_cloak_cast: './assets/sfx/sp_fatima_cloak_cast.mp3',
  sp_fatima_cloak_hit: './assets/sfx/sp_fatima_cloak_hit.mp3',
  sp_pyx_eagle_cast: './assets/sfx/sp_pyx_eagle_cast.mp3',
  sp_pyx_eagle_hit: './assets/sfx/sp_pyx_eagle_hit.mp3',
  sp_namastreze_incense_cast: './assets/sfx/sp_namastreze_incense_cast.mp3',
  sp_namastreze_incense_hit: './assets/sfx/sp_namastreze_incense_hit.mp3',

  // Defesa
  guard_light: './assets/sfx/guard_light.mp3',
  guard_light_02: './assets/sfx/guard_light_02.mp3',
  guard_light_03: './assets/sfx/guard_light_03.mp3',
  guard_heavy: './assets/sfx/guard_heavy.mp3',
  guard_heavy_02: './assets/sfx/guard_heavy_02.mp3',
  guard_heavy_03: './assets/sfx/guard_heavy_03.mp3',
  guard_crush: './assets/sfx/guard_crush.mp3',
  guard_crush_02: './assets/sfx/guard_crush_02.mp3',

  // Especiais
  special_fireball_cast: './assets/sfx/special_fireball_cast.mp3',
  special_fireball_cast_02: './assets/sfx/special_fireball_cast_02.mp3',
  special_fireball_hit: './assets/sfx/special_fireball_hit.mp3',
  special_fireball_hit_02: './assets/sfx/special_fireball_hit_02.mp3',
  special_clash: './assets/sfx/special_clash.mp3',
  special_clash_02: './assets/sfx/special_clash_02.mp3',
  special_super_flash: './assets/sfx/special_super_flash.mp3',
  special_super_flash_02: './assets/sfx/special_super_flash_02.mp3',
  special_optic_beam: './assets/sfx/special_optic_beam.mp3',
  special_beam_tick: './assets/sfx/special_beam_tick.mp3',
  special_hyper_finish: './assets/sfx/special_hyper_finish.mp3',
  special_hyper_finish_02: './assets/sfx/special_hyper_finish_02.mp3',
  lock_snap: './assets/sfx/lock_snap.mp3',
  ko_impact_boom: './assets/sfx/ko_impact_boom.mp3',
  ko_impact_boom_02: './assets/sfx/ko_impact_boom_02.mp3',
  ko_crowd_cheer: './assets/sfx/ko_crowd_cheer.mp3',
  quebra_tudo: './assets/sfx/quebra_tudo.mp3',
  burn_ignite: './assets/sfx/burn_ignite.mp3',
  special_fazol_call: './assets/sfx/special_fazol_call.mp3',
  special_fazol_brasil: './assets/sfx/special_fazol_brasil.mp3',
  special_urna_pililim: './assets/sfx/special_urna_pililim.mp3',
  special_luly_ole: './assets/sfx/special_luly_ole.mp3',
  special_luly_olhala: './assets/sfx/special_luly_olhala.mp3',
  special_luly_trump: './assets/sfx/special_luly_trump.mp3',
  special_dogs_theme: './assets/sfx/special_dogs_theme.mp3',
  special_dogs_orig: './assets/sfx/special_dogs_orig.mp3',
  special_fatima_march: './assets/sfx/special_fatima_march.mp3',
  special_fatima_speech: './assets/sfx/special_fatima_speech.mp3',
  special_mallipe_80s: './assets/sfx/special_mallipe_80s.mp3',
  special_mallipe_explode: './assets/sfx/special_mallipe_explode.mp3',
  special_millipe_explode: './assets/sfx/special_millipe_explode.mp3',
  special_millipe_autocaravana: './assets/sfx/special_millipe_autocaravana.mp3',
  parry_perfect: './assets/sfx/parry_perfect.mp3',
  parry_perfect_02: './assets/sfx/parry_perfect_02.mp3',
  rain_victory: './assets/sfx/rain_victory.mp3',
  meteor_rumble: './assets/sfx/meteor_rumble.mp3',
  camera_shutter: './assets/sfx/camera_shutter.mp3',
  van_horn: './assets/sfx/van_horn.mp3',
  van_skid: './assets/sfx/van_skid.mp3',
  van_engine_passby: './assets/sfx/van_engine_passby.mp3',
  van_crash_hit: './assets/sfx/van_crash_hit.mp3',
  explode_millipe_sparkle: './assets/sfx/explode_millipe_sparkle.mp3',
  explode_millipe_pop: './assets/sfx/explode_millipe_pop.mp3',
  explode_millipe_blast: './assets/sfx/explode_millipe_blast.mp3',
  explode_millipe_happy: './assets/sfx/explode_millipe_happy.mp3',
  mary_tag_yell: './assets/sfx/mary_tag_yell.mp3',
  special_namastreze_zen: './assets/sfx/special_namastreze_zen.mp3',
  special_janeral_urgente: './assets/sfx/special_janeral_urgente.mp3',
  janeral_boom: './assets/sfx/janeral_boom.mp3',
  explode_universal: './assets/sfx/explode_universal.mp3',
  victory_crowd: './assets/sfx/victory_crowd.mp3',

  // Interface & Cenários Especiais
  tesla_zap: './assets/sfx/tesla_zap.mp3',
  tesla_zap_02: './assets/sfx/tesla_zap_02.mp3',
  tesla_zap_03: './assets/sfx/tesla_zap_03.mp3',
  splash_thunder: './assets/sfx/splash_thunder.mp3',
  splash_thunder_02: './assets/sfx/splash_thunder_02.mp3',
  ui_cursor: './assets/sfx/ui_cursor.mp3',
  ui_cursor_02: './assets/sfx/ui_cursor_02.mp3',
  ui_confirm: './assets/sfx/ui_confirm.mp3',
  ui_confirm_02: './assets/sfx/ui_confirm_02.mp3',
  ui_time_over: './assets/sfx/ui_time_over.mp3'
};

// Vozes de combate CC0 + Sonniss GDC 2026 (masculinas, femininas p/ Fátima, anime p/ Mary, latidos reais p/ Pyx & Karamelo)
export const VOICE_MANIFEST = {
  voice_attack_light: './assets/sfx/voice_attack_light.mp3',
  voice_attack_light_02: './assets/sfx/voice_attack_light_02.mp3',
  voice_attack_light_03: './assets/sfx/voice_attack_light_03.mp3',
  voice_attack_light_04: './assets/sfx/voice_attack_light_04.mp3',
  voice_attack_heavy: './assets/sfx/voice_attack_heavy.mp3',
  voice_attack_heavy_02: './assets/sfx/voice_attack_heavy_02.mp3',
  voice_attack_heavy_03: './assets/sfx/voice_attack_heavy_03.mp3',
  voice_attack_heavy_04: './assets/sfx/voice_attack_heavy_04.mp3',
  voice_hurt_light: './assets/sfx/voice_hurt_light.mp3',
  voice_hurt_light_02: './assets/sfx/voice_hurt_light_02.mp3',
  voice_hurt_light_03: './assets/sfx/voice_hurt_light_03.mp3',
  voice_hurt_light_04: './assets/sfx/voice_hurt_light_04.mp3',
  voice_hurt_heavy: './assets/sfx/voice_hurt_heavy.mp3',
  voice_hurt_heavy_02: './assets/sfx/voice_hurt_heavy_02.mp3',
  voice_hurt_heavy_03: './assets/sfx/voice_hurt_heavy_03.mp3',
  voice_female_attack_light: './assets/sfx/voice_female_attack_light.mp3',
  voice_female_attack_light_02: './assets/sfx/voice_female_attack_light_02.mp3',
  voice_female_attack_light_03: './assets/sfx/voice_female_attack_light_03.mp3',
  voice_female_attack_heavy: './assets/sfx/voice_female_attack_heavy.mp3',
  voice_female_attack_heavy_02: './assets/sfx/voice_female_attack_heavy_02.mp3',
  voice_female_hurt_light: './assets/sfx/voice_female_hurt_light.mp3',
  voice_female_hurt_light_02: './assets/sfx/voice_female_hurt_light_02.mp3',
  voice_female_hurt_heavy: './assets/sfx/voice_female_hurt_heavy.mp3',
  voice_female_hurt_heavy_02: './assets/sfx/voice_female_hurt_heavy_02.mp3',
  voice_female_special: './assets/sfx/voice_female_special.mp3',
  voice_female_special_02: './assets/sfx/voice_female_special_02.mp3',
  voice_mary_attack_light_01: './assets/sfx/voice_mary_attack_light_01.mp3',
  voice_mary_attack_light_02: './assets/sfx/voice_mary_attack_light_02.mp3',
  voice_mary_attack_heavy_01: './assets/sfx/voice_mary_attack_heavy_01.mp3',
  voice_mary_attack_heavy_02: './assets/sfx/voice_mary_attack_heavy_02.mp3',
  voice_mary_hurt_01: './assets/sfx/voice_mary_hurt_01.mp3',
  voice_mary_hurt_02: './assets/sfx/voice_mary_hurt_02.mp3',
  voice_dog_attack_light: './assets/sfx/voice_dog_attack_light.mp3',
  voice_dog_attack_light_02: './assets/sfx/voice_dog_attack_light_02.mp3',
  voice_dog_attack_light_03: './assets/sfx/voice_dog_attack_light_03.mp3',
  voice_dog_attack_light_04: './assets/sfx/voice_dog_attack_light_04.mp3',
  voice_dog_attack_light_05: './assets/sfx/voice_dog_attack_light_05.mp3',
  voice_dog_attack_light_06: './assets/sfx/voice_dog_attack_light_06.mp3',
  voice_dog_attack_heavy: './assets/sfx/voice_dog_attack_heavy.mp3',
  voice_dog_attack_heavy_02: './assets/sfx/voice_dog_attack_heavy_02.mp3',
  voice_dog_attack_heavy_03: './assets/sfx/voice_dog_attack_heavy_03.mp3',
  voice_dog_attack_heavy_04: './assets/sfx/voice_dog_attack_heavy_04.mp3',
  voice_dog_hurt_01: './assets/sfx/voice_dog_hurt_01.mp3',
  voice_dog_hurt_02: './assets/sfx/voice_dog_hurt_02.mp3',
  voice_ko: './assets/sfx/voice_ko.mp3',
  voice_ko_02: './assets/sfx/voice_ko_02.mp3',
  voice_ko_03: './assets/sfx/voice_ko_03.mp3',
  voice_female_ko: './assets/sfx/voice_female_ko.mp3',
  voice_special_fireball: './assets/sfx/voice_special_fireball.mp3',
  voice_special_fireball_02: './assets/sfx/voice_special_fireball_02.mp3',
  voice_special_fireball_03: './assets/sfx/voice_special_fireball_03.mp3',
  voice_super_start: './assets/sfx/voice_super_start.mp3',
  voice_super_start_02: './assets/sfx/voice_super_start_02.mp3',
  announcer_round1: './assets/sfx/announcer_round1.mp3',
  // Narrador de Arena estilo WWE x Killer Instinct (falas masterizadas!)
  announcer_bora_pra_rua: './assets/sfx/announcer_bora_pra_rua.mp3',
  announcer_luta1: './assets/sfx/announcer_luta1.mp3',
  announcer_luta2: './assets/sfx/announcer_luta2.mp3',
  announcer_luta_final: './assets/sfx/announcer_luta_final.mp3',
  announcer_round1_lutar: './assets/sfx/announcer_round1_lutar.mp3',
  announcer_choose_fighter: './assets/sfx/announcer_choose_fighter.mp3',
  announcer_stage_rua: './assets/sfx/announcer_stage_rua.mp3',
  announcer_stage_paulista: './assets/sfx/announcer_stage_paulista.mp3',
  announcer_stage_brasilia: './assets/sfx/announcer_stage_brasilia.mp3',
  announcer_stage_praia: './assets/sfx/announcer_stage_praia.mp3',
  announcer_stage_quantico: './assets/sfx/announcer_stage_quantico.mp3',
  announcer_stage_cascais: './assets/sfx/announcer_stage_cascais.mp3',
  announcer_stage_cabana: './assets/sfx/announcer_stage_cabana.mp3',
  announcer_rajadao: './assets/sfx/announcer_rajadao.mp3',
  announcer_arremesso: './assets/sfx/announcer_arremesso.mp3',
  announcer_parry: './assets/sfx/announcer_parry.mp3',
  announcer_granada: './assets/sfx/announcer_granada.mp3',
  announcer_gancho: './assets/sfx/announcer_gancho.mp3',
  announcer_furacao: './assets/sfx/announcer_furacao.mp3',
  announcer_explode_now: './assets/sfx/announcer_explode_now.mp3',
  announcer_gostoso: './assets/sfx/announcer_gostoso.mp3',
  announcer_luly: './assets/sfx/announcer_luly.mp3',
  announcer_janeral: './assets/sfx/announcer_janeral.mp3',
  announcer_namastreze: './assets/sfx/announcer_namastreze.mp3',
  announcer_pyx: './assets/sfx/announcer_pyx.mp3',
  announcer_mallipe: './assets/sfx/announcer_mallipe.mp3',
  announcer_fatima: './assets/sfx/announcer_fatima.mp3',
  announcer_millipe: './assets/sfx/announcer_millipe.mp3',
  announcer_mary_in: './assets/sfx/announcer_mary_in.mp3',
  announcer_millipe_back: './assets/sfx/announcer_millipe_back.mp3',
  announcer_biro: './assets/sfx/announcer_biro.mp3',
  announcer_combo_03: './assets/sfx/announcer_combo_03.mp3',
  announcer_combo_04: './assets/sfx/announcer_combo_04.mp3',
  announcer_combo_05: './assets/sfx/announcer_combo_05.mp3',
  announcer_combo_08: './assets/sfx/announcer_combo_08.mp3',
  announcer_combo_09: './assets/sfx/announcer_combo_09.mp3',
  announcer_combo_10: './assets/sfx/announcer_combo_10.mp3',
  announcer_combo_11: './assets/sfx/announcer_combo_11.mp3',
  announcer_combo_12: './assets/sfx/announcer_combo_12.mp3',
  announcer_combo_14: './assets/sfx/announcer_combo_14.mp3',
  announcer_combo_15: './assets/sfx/announcer_combo_15.mp3',
  announcer_combo_16: './assets/sfx/announcer_combo_16.mp3',
  announcer_combo_17: './assets/sfx/announcer_combo_17.mp3',
  announcer_combo_18: './assets/sfx/announcer_combo_18.mp3',
  announcer_combo_19: './assets/sfx/announcer_combo_19.mp3',
  announcer_combo_20: './assets/sfx/announcer_combo_20.mp3',
  announcer_combo_21: './assets/sfx/announcer_combo_21.mp3',
  announcer_combo_22: './assets/sfx/announcer_combo_22.mp3',
  announcer_combo_28: './assets/sfx/announcer_combo_28.mp3',
  announcer_combo_50: './assets/sfx/announcer_combo_50.mp3',
  announcer_ko_wwe: './assets/sfx/announcer_ko_wwe.mp3',
  announcer_time_over_wwe: './assets/sfx/announcer_time_over_wwe.mp3',
  announcer_perfect_wwe: './assets/sfx/announcer_perfect_wwe.mp3',
  announcer_victory_wwe: './assets/sfx/announcer_victory_wwe.mp3',
  announcer_game_over_wwe: './assets/sfx/announcer_game_over_wwe.mp3',
  ta_ferrado: './assets/sfx/ta_ferrado.mp3',
  gostoso_explode_cutin: './assets/sfx/gostoso_explode_cutin.mp3',
  fatima_explode_cutin: './assets/sfx/fatima_explode_cutin.mp3',
  luly_explode_cutin: './assets/sfx/luly_explode_cutin.mp3',
  janeral_explode_cutin: './assets/sfx/janeral_explode_cutin.mp3',
  namastreze_explode_cutin: './assets/sfx/namastreze_explode_cutin.mp3',
  pyx_explode_cutin: './assets/sfx/pyx_explode_cutin.mp3',
  mallipe_explode_cutin: './assets/sfx/mallipe_explode_cutin.mp3',
  millipe_explode_cutin: './assets/sfx/millipe_explode_cutin.mp3',
  singularidade_explode_cutin: './assets/sfx/singularidade_explode_cutin.mp3'
};

const AVAILABLE_VOICE_SLOTS = Object.keys(VOICE_MANIFEST);

const SFX_VARIANTS = {
  ko_impact_boom: ['ko_impact_boom', 'ko_impact_boom_02'],
  hit_light: ['hit_light', 'hit_light_02', 'hit_light_03', 'hit_light_04', 'hit_light_05', 'hit_light_06', 'hit_light_07', 'hit_light_08'],
  hit_medium: ['hit_medium', 'hit_medium_02', 'hit_medium_03', 'hit_medium_04', 'hit_medium_05', 'hit_medium_06', 'hit_medium_07', 'hit_medium_08'],
  hit_heavy: ['hit_heavy', 'hit_heavy_02', 'hit_heavy_03', 'hit_heavy_04', 'hit_heavy_05', 'hit_heavy_06', 'hit_heavy_07', 'hit_heavy_08'],
  hit_snap_light: ['hit_snap_light', 'hit_snap_light_02', 'hit_snap_light_03', 'hit_snap_light_04', 'hit_snap_light_05', 'hit_snap_light_06'],
  hit_snap_heavy: ['hit_snap_heavy', 'hit_snap_heavy_02', 'hit_snap_heavy_03', 'hit_snap_heavy_04', 'hit_snap_heavy_05', 'hit_snap_heavy_06'],
  hit_counter: ['hit_counter', 'hit_counter_02', 'hit_counter_03'],
  hit_sweep: ['hit_sweep', 'hit_sweep_02', 'hit_sweep_03'],
  hit_launcher: ['hit_launcher', 'hit_launcher_02', 'hit_launcher_03'],
  hit_ground_slam: ['hit_ground_slam', 'hit_ground_slam_02', 'hit_ground_slam_03'],
  millipe_guitar_hit: ['millipe_guitar_hit', 'millipe_guitar_hit_02', 'millipe_guitar_hit_03', 'millipe_guitar_hit_04', 'millipe_guitar_hit_05'],
  millipe_paint_hit: ['millipe_paint_hit', 'millipe_paint_hit_02', 'millipe_paint_hit_03', 'millipe_paint_hit_04'],
  mary_teacup_hit: ['mary_teacup_hit', 'mary_teacup_hit_02', 'mary_teacup_hit_03'],
  wall_hit: ['wall_hit_01', 'wall_hit_02', 'wall_hit_03'],
  virus_glitch: ['virus_glitch_01', 'virus_glitch_02'],
  parry_perfect: ['parry_perfect', 'parry_perfect_02'],
  whoosh_light: ['whoosh_light', 'whoosh_light_02', 'whoosh_light_03', 'whoosh_light_04', 'whoosh_light_05', 'whoosh_light_06', 'whoosh_light_07'],
  whoosh_medium: ['whoosh_medium', 'whoosh_medium_02', 'whoosh_medium_03', 'whoosh_medium_04', 'whoosh_medium_05', 'whoosh_medium_06', 'whoosh_medium_07'],
  whoosh_heavy: ['whoosh_heavy', 'whoosh_heavy_02', 'whoosh_heavy_03', 'whoosh_heavy_04', 'whoosh_heavy_05', 'whoosh_heavy_06', 'whoosh_heavy_07'],
  whoosh_special: ['whoosh_special', 'whoosh_special_02', 'whoosh_special_03'],
  guard_light: ['guard_light', 'guard_light_02', 'guard_light_03'],
  guard_heavy: ['guard_heavy', 'guard_heavy_02', 'guard_heavy_03'],
  guard_crush: ['guard_crush', 'guard_crush_02'],
  special_fireball_cast: ['special_fireball_cast', 'special_fireball_cast_02'],
  special_fireball_hit: ['special_fireball_hit', 'special_fireball_hit_02'],
  special_clash: ['special_clash', 'special_clash_02'],
  special_super_flash: ['special_super_flash', 'special_super_flash_02'],
  special_hyper_finish: ['special_hyper_finish', 'special_hyper_finish_02'],
  tesla_zap: ['tesla_zap', 'tesla_zap_02', 'tesla_zap_03'],
  splash_thunder: ['splash_thunder', 'splash_thunder_02'],
  ui_cursor: ['ui_cursor', 'ui_cursor_02'],
  ui_confirm: ['ui_confirm', 'ui_confirm_02'],
  movement_step: ['movement_step_01', 'movement_step_02', 'movement_step_03', 'movement_step_04', 'movement_step_05', 'movement_step_06', 'movement_step_07', 'movement_step_08'],
  movement_jump: ['movement_jump', 'movement_jump_02', 'movement_jump_03'],
  movement_land: ['movement_land', 'movement_land_02', 'movement_land_03'],
  movement_knockdown: ['movement_knockdown', 'movement_knockdown_02', 'movement_knockdown_03', 'movement_knockdown_04'],
  movement_getup: ['movement_getup', 'movement_getup_02'],
  movement_dash_forward: ['movement_dash_forward', 'movement_dash_forward_02', 'movement_dash_forward_03'],
  movement_dash_back: ['movement_dash_back', 'movement_dash_back_02', 'movement_dash_back_03']
};

const VOICE_VARIANTS = {
  voice_attack_light: ['voice_attack_light', 'voice_attack_light_02', 'voice_attack_light_03', 'voice_attack_light_04'],
  voice_attack_heavy: ['voice_attack_heavy', 'voice_attack_heavy_02', 'voice_attack_heavy_03', 'voice_attack_heavy_04'],
  voice_hurt_light: ['voice_hurt_light', 'voice_hurt_light_02', 'voice_hurt_light_03', 'voice_hurt_light_04'],
  voice_hurt_heavy: ['voice_hurt_heavy', 'voice_hurt_heavy_02', 'voice_hurt_heavy_03'],
  voice_female_attack_light: ['voice_female_attack_light', 'voice_female_attack_light_02', 'voice_female_attack_light_03'],
  voice_female_attack_heavy: ['voice_female_attack_heavy', 'voice_female_attack_heavy_02'],
  voice_female_hurt_light: ['voice_female_hurt_light', 'voice_female_hurt_light_02'],
  voice_female_hurt_heavy: ['voice_female_hurt_heavy', 'voice_female_hurt_heavy_02'],
  voice_female_ko: ['voice_female_ko', 'voice_female_hurt_heavy'],
  voice_female_special: ['voice_female_special', 'voice_female_special_02'],
  voice_mary_attack_light: ['voice_mary_attack_light_01', 'voice_mary_attack_light_02'],
  voice_mary_attack_heavy: ['voice_mary_attack_heavy_01', 'voice_mary_attack_heavy_02'],
  voice_mary_hurt: ['voice_mary_hurt_01', 'voice_mary_hurt_02'],
  voice_dog_attack_light: ['voice_dog_attack_light', 'voice_dog_attack_light_02', 'voice_dog_attack_light_03', 'voice_dog_attack_light_04', 'voice_dog_attack_light_05', 'voice_dog_attack_light_06'],
  voice_dog_attack_heavy: ['voice_dog_attack_heavy', 'voice_dog_attack_heavy_02', 'voice_dog_attack_heavy_03', 'voice_dog_attack_heavy_04'],
  voice_dog_hurt: ['voice_dog_hurt_01', 'voice_dog_hurt_02'],
  voice_special_fireball: ['voice_special_fireball', 'voice_special_fireball_02', 'voice_special_fireball_03'],
  voice_super_start: ['voice_super_start', 'voice_super_start_02'],
  voice_ko: ['voice_ko', 'voice_ko_02', 'voice_ko_03']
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
    this._sfxReadyScratch = [];
    this.lastSfxPick = Object.create(null);
    this.announcerEnabled = true;
    try {
      if (typeof localStorage !== 'undefined' && localStorage.getItem('bpr_announcer_v1') === '0') {
        this.announcerEnabled = false;
      }
    } catch (_) {}
    this.prevSfxPick = Object.create(null);
    this._lastBeamTickAt = 0;
    this._lastWhooshChannel = null;
    this.channels = [];
    this.voiceChannels = [];
    this.bgmSource = null;
    this.bgmBuffer = null;
    const menuTrack = BGM_TRACKS.find((t) => t.id === 'menu_lobby');
    const mainTracks = BGM_TRACKS.filter((t) => t.mainPool);
    this.bgmTrack = menuTrack || mainTracks[Math.floor(Math.random() * mainTracks.length)] || BGM_TRACKS[0];
    this.bgmTrackIndex = Math.max(0, BGM_TRACKS.indexOf(this.bgmTrack));
    this._bgmContext = 'menu';
    this._bgmFadeTimer = 0;
    this._stageTrackCache = Object.create(null);
    this._activeWweVoice = null;
    this._activeWweKey = '';
    this._activeWweEndAt = 0;
    this._lastWweCallAt = 0;
    this._lastWweComboAt = 0;
    this._lastWweRosterAt = 0;
    this._lastWweParryAt = 0;
    this._wweRoundIntroCount = 0;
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
        this.bgmEl.preload = 'metadata';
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

      // Barramento Master Hi-Fi Espacial 8D:
      // - BGM e trilhas especiais vão 100% LIMPAS direto pro masterGain (zero distorção / zero pumping!)
      // - SFX passa por De-Box EQ (tira som de caixa de sapato), Air Shelf (brilho aberto) e sala 8D estéreo!
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.enabled ? 1.0 : 0;

      this.limiter = this.ctx.createDynamicsCompressor();
      this.limiter.threshold.value = -2.0;
      this.limiter.knee.value = 8;
      this.limiter.ratio.value = 5;
      this.limiter.attack.value = 0.010;
      this.limiter.release.value = 0.09;

      this.sfxBus = this.ctx.createGain();
      this.sfxBus.gain.value = SFX_MASTER_GAIN;

      this.sfxDeboxEq = this.ctx.createBiquadFilter();
      this.sfxDeboxEq.type = 'peaking';
      this.sfxDeboxEq.frequency.value = 360;
      this.sfxDeboxEq.Q.value = 1.0;
      this.sfxDeboxEq.gain.value = -2.2;

      this.sfxAirShelf = this.ctx.createBiquadFilter();
      this.sfxAirShelf.type = 'highshelf';
      this.sfxAirShelf.frequency.value = 7200;
      this.sfxAirShelf.gain.value = 2.2;

      this.bgmBus = this.ctx.createGain();
      this.bgmBus.gain.value = BGM_MASTER_GAIN;

      // Cadeia SFX principal (seca, limpa e aberta)
      this.sfxBus.connect(this.sfxDeboxEq);
      this.sfxDeboxEq.connect(this.sfxAirShelf);
      this.sfxAirShelf.connect(this.limiter);
      this.limiter.connect(this.masterGain);

      // Envio paralelo de Sala Estéreo 8D (reflexões precoces > 650Hz, 15% wet — atmosfera viva!)
      try {
        if (typeof this.ctx.createConvolver === 'function') {
          this.sfxRoomHp = this.ctx.createBiquadFilter();
          this.sfxRoomHp.type = 'highpass';
          this.sfxRoomHp.frequency.value = 650;
          this.sfxRoomConvolver = this.ctx.createConvolver();
          this.sfxRoomConvolver.buffer = createStudioRoomImpulse(this.ctx, 0.115);
          this.sfxRoomSend = this.ctx.createGain();
          this.sfxRoomSend.gain.value = 0.15;
          this.sfxAirShelf.connect(this.sfxRoomHp);
          this.sfxRoomHp.connect(this.sfxRoomConvolver);
          this.sfxRoomConvolver.connect(this.sfxRoomSend);
          this.sfxRoomSend.connect(this.masterGain);
        }
      } catch (_) {}

      // BGM 100% isolada e cristalina direto no masterGain (zero distorção!),
      // com safety limiter transparente em -0.6 dBFS no estágio final contra picos de Especiais/EXPLODE
      this.masterSafetyLimiter = this.ctx.createDynamicsCompressor();
      this.masterSafetyLimiter.threshold.value = -0.6;
      this.masterSafetyLimiter.knee.value = 2;
      this.masterSafetyLimiter.ratio.value = 16;
      this.masterSafetyLimiter.attack.value = 0.002;
      this.masterSafetyLimiter.release.value = 0.06;

      this.bgmBus.connect(this.masterGain);
      this.masterGain.connect(this.masterSafetyLimiter);
      this.masterSafetyLimiter.connect(this.ctx.destination);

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

    // Prioridade máxima imediata: vozes de abertura e UI essenciais (sem travar main thread!)
    const immediateVoiceKeys = new Set([
      'announcer_round1', 'announcer_luta1', 'announcer_luta2', 'announcer_luta_final',
      'announcer_choose_fighter', 'announcer_ko_wwe', 'announcer_victory_wwe',
      'announcer_perfect_wwe', 'announcer_game_over_wwe', 'announcer_time_over_wwe',
      'quebra_tudo', 'ta_ferrado', 'gostoso_explode_cutin'
    ]);
    const queue = [];
    for (let i = 0; i < AVAILABLE_VOICE_SLOTS.length; i++) {
      const key = AVAILABLE_VOICE_SLOTS[i];
      const url = VOICE_MANIFEST[key];
      if (!url) continue;
      if (immediateVoiceKeys.has(key)) {
        if (this.rawPreloadCache[key]) {
          this._decodeArrayBuffer(key, this.rawPreloadCache[key].slice(0));
        } else {
          this._loadBuffer(key, url);
        }
      } else {
        queue.push([key, url]);
      }
    }

    const sfxKeys = Object.keys(SFX_MANIFEST);
    for (let i = 0; i < sfxKeys.length; i++) {
      const key = sfxKeys[i];
      const url = SFX_MANIFEST[key];
      if (key.startsWith('ui_') || key.startsWith('hit_') || key.startsWith('whoosh_') || key === 'quebra_tudo' || key.startsWith('ko_')) {
        if (this.rawPreloadCache[key]) {
          this._decodeArrayBuffer(key, this.rawPreloadCache[key].slice(0));
        } else {
          this._loadBuffer(key, url);
        }
      } else {
        queue.push([key, url]);
      }
    }

    // Decodificação em lotes leves (6 arquivos / 24ms) para eliminar hitches de 50ms no Desktop/Mobile
    let idx = 0;
    const pumpQueue = () => {
      if (!this.ctx || idx >= queue.length) return;
      const end = Math.min(idx + 6, queue.length);
      for (; idx < end; idx++) {
        const [key, url] = queue[idx];
        if (this.buffers[key]) continue;
        if (this.rawPreloadCache[key]) {
          this._decodeArrayBuffer(key, this.rawPreloadCache[key].slice(0));
        } else {
          this._loadBuffer(key, url);
        }
      }
      if (idx < queue.length) {
        setTimeout(pumpQueue, 24);
      }
    };
    if (queue.length > 0) setTimeout(pumpQueue, 32);

    if (!this.missingVoicesLogged) {
      this.missingVoicesLogged = true;
      const pending = Object.keys(VOICE_MANIFEST).filter((k) => !AVAILABLE_VOICE_SLOTS.includes(k));
      if (pending.length > 0 && typeof console !== 'undefined' && console.info) {
        console.info(
          '[Rellik Audio] SFX carregados (MP3 universal 44.1 kHz). Slots aguardando gravação:',
          pending.map((k) => `${k}.mp3`).join(', ')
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
      (this.masterSafetyLimiter || this.masterGain).connect(this._recordDest);
      // Keep-alive silencioso (-100 dB) garante pacotes PCM contínuos para o muxer do MediaRecorder
      // (evita travamento em ~1s no Chrome/Android quando BGM está pausada ou entre SFX!)
      try {
        const osc = this.ctx.createOscillator();
        const tiny = this.ctx.createGain();
        osc.frequency.value = 30;
        tiny.gain.value = 0.00001;
        osc.connect(tiny);
        tiny.connect(this._recordDest);
        osc.start();
        this._recordKeepAliveOsc = osc;
      } catch (_) {}
    }
    return this._recordDest.stream;
  }

  releaseRecordAudioStream() {
    if (this._recordKeepAliveOsc) {
      try {
        this._recordKeepAliveOsc.stop();
        this._recordKeepAliveOsc.disconnect();
      } catch (_) {}
      this._recordKeepAliveOsc = null;
    }
    if (this._recordDest) {
      try {
        (this.masterSafetyLimiter || this.masterGain)?.disconnect(this._recordDest);
      } catch (_) {}
      this._recordDest = null;
    }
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
    const basePan = opts && opts.x !== undefined ? this._xToPan(opts.x) : 0;
    const panOffset = opts && opts.panOffset ? opts.panOffset : 0;
    const pan = clamp(basePan + panOffset, -0.85, 0.85);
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
      const cinemaDest = this.masterGain || this.sfxBus;
      if (panner) {
        panner.pan.setValueAtTime(pan, startAt);
        src.connect(envGain);
        envGain.connect(panner);
        panner.connect(cinemaDest);
      } else {
        src.connect(envGain);
        envGain.connect(cinemaDest);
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
    el.preload = 'metadata';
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

  _switchBgmTrack(track, fadeOutMs = 130, fadeInMs = 240) {
    if (!track) return this.bgmTrack;
    if (this.bgmTrack && this.bgmTrack.id === track.id) {
      if (this.enabled && !this.bgmPlaying && this.ctx) this.startBgm();
      return this.bgmTrack;
    }
    this.bgmTrack = track;
    this.bgmTrackIndex = Math.max(0, BGM_TRACKS.indexOf(track));
    if (this._bgmFadeTimer) {
      clearTimeout(this._bgmFadeTimer);
      this._bgmFadeTimer = 0;
    }

    const applySwap = () => {
      this._bgmFadeTimer = 0;
      if (this.bgmEl) {
        this.bgmEl.onended = null;
        this.bgmEl.loop = true;
      }
      if (this.enabled && (this.bgmPlaying || this.ctx)) {
        this.playBgm(track.url);
        if (this.ctx && this.bgmBus) {
          const now = this.ctx.currentTime;
          const g = this.bgmBus.gain;
          g.cancelScheduledValues(now);
          g.setValueAtTime(0.001, now);
          g.linearRampToValueAtTime(BGM_MASTER_GAIN, now + fadeInMs / 1000);
        }
      } else if (this.bgmEl) {
        this.bgmEl.src = track.url;
      }
    };

    if (this.enabled && this.bgmPlaying && this.ctx && this.bgmBus && fadeOutMs > 0) {
      const now = this.ctx.currentTime;
      const g = this.bgmBus.gain;
      g.cancelScheduledValues(now);
      g.setValueAtTime(Math.max(0.001, g.value), now);
      g.linearRampToValueAtTime(0.001, now + fadeOutMs / 1000);
      this._bgmFadeTimer = setTimeout(applySwap, fadeOutMs);
    } else {
      applySwap();
    }
    return this.bgmTrack;
  }

  /**
   * Sound Design de Estados de BGM (Killer Instinct x Natalie Holt):
   * - 'menu': Second Hand Standoff (Capa, Pausa, Oficina, Guia, Editor)
   * - 'roster': Select Your Fate (Seleção de Elenco)
   * - 'ending': Miles Under an Open Sky (Zerar o game / Vitória no Boss Quântico PB)
   * - 'stage': Faixa dedicada do cenário (+ chance aleatória de Select Your Fate em lutas!)
   */
  setBgmContext(context, stageId = '', forceReselect = false) {
    this._bgmContext = context;
    if (context === 'menu') {
      const t = BGM_TRACKS.find((x) => x.id === 'menu_lobby') || BGM_TRACKS[0];
      return this._switchBgmTrack(t);
    }
    if (context === 'roster') {
      const t = BGM_TRACKS.find((x) => x.id === 'roster_select') || BGM_TRACKS[0];
      return this._switchBgmTrack(t);
    }
    if (context === 'ending') {
      const t = BGM_TRACKS.find((x) => x.id === 'ending_theme') || BGM_TRACKS[0];
      return this._switchBgmTrack(t, 180, 420);
    }
    return this.setBgmForStage(stageId, forceReselect);
  }

  /**
   * Seleciona automaticamente a trilha temática do cenário ativo (com pool aleatório de Select Your Fate!).
   */
  setBgmForStage(stageId, forceReselect = false) {
    if (!forceReselect && this._stageTrackCache && this._stageTrackCache[stageId]) {
      return this._switchBgmTrack(this._stageTrackCache[stageId]);
    }
    const matches = BGM_TRACKS.filter((t) => t.stageId === stageId);
    const randomFate = BGM_TRACKS.find((t) => t.id === 'roster_select');
    let chosen = null;
    if (matches.length === 0) {
      // Cenário sem trilha exclusiva (ex.: Cabana) puxa Select Your Fate ou pool principal
      chosen = randomFate || BGM_TRACKS[0];
    } else if (stageId !== 'QUANTICO_NE' && stageId !== 'PAULISTA' && randomFate && Math.random() < 0.22) {
      // Usa Select Your Fate aleatoriamente durante lutas (sem substituir as faixas exclusivas de Paulista/Boss!)
      chosen = randomFate;
    } else {
      chosen = matches.length > 1
        ? matches[Math.floor(Math.random() * matches.length)]
        : matches[0];
    }
    if (this._stageTrackCache) this._stageTrackCache[stageId] = chosen;
    return this._switchBgmTrack(chosen);
  }

  /**
   * Toca o final de finalização (outro-stage-*.mp3) sem loop ao encerrar o round!
   */
  playStageOutro(stageId) {
    const outroUrl = STAGE_OUTRO_MAP[stageId];
    if (!outroUrl || !this.enabled) return false;
    this._bgmContext = 'outro';
    this.bgmTrack = { id: `outro_${stageId}`, title: 'Finalização de Round', url: outroUrl };
    if (this._bgmFadeTimer) {
      clearTimeout(this._bgmFadeTimer);
      this._bgmFadeTimer = 0;
    }
    const fireOutro = () => {
      this._bgmFadeTimer = 0;
      const el = this._ensureBgmElement();
      if (!el) return;
      try {
        this.pauseBgm();
        this.bgmStartPending = false;
        el.loop = false;
        el.onended = () => {
          el.onended = null;
          // Se o jogador continuar admirando a tela de vitória após o final do cenário, entra Miles Under an Open Sky em loop!
          if (this._bgmContext === 'outro' && this.enabled) {
            this.setBgmContext('ending');
          }
        };
        el.src = outroUrl;
        try { el.load(); } catch (_) {}
        el.currentTime = 0;
        this.startBgm();
        if (this.ctx && this.bgmBus) {
          const now = this.ctx.currentTime;
          const g = this.bgmBus.gain;
          g.cancelScheduledValues(now);
          g.setValueAtTime(0.001, now);
          g.linearRampToValueAtTime(BGM_MASTER_GAIN * 1.08, now + 0.16);
        }
      } catch (_) {}
    };
    if (this.bgmPlaying && this.ctx && this.bgmBus) {
      const now = this.ctx.currentTime;
      const g = this.bgmBus.gain;
      g.cancelScheduledValues(now);
      g.setValueAtTime(Math.max(0.001, g.value), now);
      g.linearRampToValueAtTime(0.001, now + 0.11);
      this._bgmFadeTimer = setTimeout(fireOutro, 115);
    } else {
      fireOutro();
    }
    return true;
  }

  isAnnouncerEnabled() {
    return this.announcerEnabled !== false;
  }

  setAnnouncerEnabled(enabled) {
    this.announcerEnabled = Boolean(enabled);
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem('bpr_announcer_v1', this.announcerEnabled ? '1' : '0');
      }
    } catch (_) {}
    if (!this.announcerEnabled && this._activeWweVoice) {
      try {
        const prev = this._activeWweVoice;
        const t = this.ctx ? this.ctx.currentTime : 0;
        prev.gain.gain.cancelScheduledValues(t);
        prev.gain.gain.setValueAtTime(0.0001, t);
        prev.src.stop(t + 0.01);
      } catch (_) {}
      this._activeWweVoice = null;
      this._activeWweKey = '';
      this._activeWweEndAt = 0;
    }
    return this.announcerEnabled;
  }

  /**
   * Canal Exclusivo de Narrador WWE (zero sobreposição + ducking inteligente da BGM!).
   */
  playWweCall(key, { volume = 0.94, priority = false, cooldownMs = 650, delay = 0, duckRatio = 0.42 } = {}) {
    if (!this.announcerEnabled || !this.enabled || !this.ctx || !this.masterGain) return false;
    const buf = this.buffers[key];
    if (!buf) {
      const url = VOICE_MANIFEST[key] || SFX_MANIFEST[key];
      if (url) this._loadBuffer(key, url);
      return false;
    }
    const nowMs = typeof performance !== 'undefined' ? performance.now() : Date.now();
    if (!priority && nowMs - this._lastWweCallAt < cooldownMs) return false;
    this._lastWweCallAt = nowMs;

    // Interrompe fala anterior do narrador com fade-out ultrarrápido (25ms) — truque arcade de auto-cancelamento!
    if (this._activeWweVoice) {
      try {
        const prev = this._activeWweVoice;
        const t = this.ctx.currentTime;
        prev.gain.gain.cancelScheduledValues(t);
        prev.gain.gain.setValueAtTime(Math.max(0.001, prev.gain.gain.value), t);
        prev.gain.gain.linearRampToValueAtTime(0.0001, t + 0.025);
        prev.src.stop(t + 0.030);
      } catch (_) {}
      this._activeWweVoice = null;
    this._activeWweKey = '';
    this._activeWweEndAt = 0;
    }

    try {
      const src = this.ctx.createBufferSource();
      src.buffer = buf;
      const gain = this.ctx.createGain();
      const startAt = this.ctx.currentTime + Math.max(0, delay);
      gain.gain.setValueAtTime(volume, startAt);
      src.connect(gain);
      gain.connect(this.masterGain);
      const handle = { src, gain };
      this._activeWweVoice = handle;
      this._activeWweKey = key;
      this._activeWweEndAt = nowMs + Math.max(0, delay) * 1000 + buf.duration * 1000;
      src.onended = () => {
        if (this._activeWweVoice === handle) {
          this._activeWweVoice = null;
          this._activeWweKey = '';
          this._activeWweEndAt = 0;
        }
        try { src.disconnect(); gain.disconnect(); } catch (_) {}
      };
      src.start(startAt);
      this.duckBgm(Math.min(4.2, buf.duration + 0.15), duckRatio);
      return true;
    } catch (_) {
      return false;
    }
  }

  playWweComboCall(hits) {
    const map = {
      3: 'announcer_combo_03',
      4: 'announcer_combo_04',
      5: 'announcer_combo_05',
      8: 'announcer_combo_08',
      9: 'announcer_combo_09',
      10: 'announcer_combo_10',
      11: 'announcer_combo_11',
      12: 'announcer_combo_12',
      14: 'announcer_combo_14',
      15: 'announcer_combo_15',
      16: 'announcer_combo_16',
      17: 'announcer_combo_17',
      18: 'announcer_combo_18',
      19: 'announcer_combo_19',
      20: 'announcer_combo_20',
      21: 'announcer_combo_21',
      22: 'announcer_combo_22',
      28: 'announcer_combo_28',
      50: 'announcer_combo_50'
    };
    const key = map[hits];
    if (!key) return false;
    const isEpic = hits >= 15 || hits === 10 || hits === 8;
    // Auto-cancelamento dinâmico: cada novo marco interrompe imediatamente o anterior e o último toca inteiro!
    return this.playWweCall(key, { volume: isEpic ? 0.98 : 0.88, priority: true, cooldownMs: 0 });
  }

  getWweRemainingMs() {
    if (!this._activeWweVoice || !this._activeWweEndAt) return 0;
    const nowMs = typeof performance !== 'undefined' ? performance.now() : Date.now();
    return Math.max(0, Math.round(this._activeWweEndAt - nowMs));
  }

  playWweFighterPick(fighterId) {
    const id = String(fighterId || '').toUpperCase();
    const map = {
      GOSTOSO_DA_PAULISTA: 'announcer_gostoso',
      LULY: 'announcer_luly',
      JANERAL: 'announcer_janeral',
      NAMASTREZE: 'announcer_namastreze',
      PYX_KARAMELO: 'announcer_pyx',
      MALLIPE: 'announcer_mallipe',
      FATIMA: 'announcer_fatima',
      MILLIPE: 'announcer_millipe',
      BIRO: 'announcer_biro'
    };
    const key = map[id];
    if (!key) return 0;
    if (this._activeWweVoice && this._activeWweKey === key) {
      return this.getWweRemainingMs();
    }
    if (this.playWweCall(key, { volume: 0.68, priority: true, cooldownMs: 0, duckRatio: 0.72 })) {
      return this.getWweRemainingMs();
    }
    return 0;
  }

  playWweStageIntro(stageId, lutaKind = 1) {
    // Novos anúncios brasileiros de Luta (fim do "Round"!):
    // 1 -> "Primeira Luta! Taca-Lhe Pau!" | 2 -> "Segunda Luta! Maceta!" | 'final' / Boss -> "Luta Final! Valendo!"
    let key = 'announcer_luta1';
    if (lutaKind === 'final' || stageId === 'QUANTICO_NE') {
      key = 'announcer_luta_final';
    } else if (lutaKind === 2) {
      key = 'announcer_luta2';
    }
    if (!this.buffers[key] && VOICE_MANIFEST[key]) {
      this._loadBuffer(key, VOICE_MANIFEST[key]);
    }
    return this.playWweCall(key, { volume: 0.94, priority: true, delay: 0.55 });
  }

  playWweRosterOpen() {
    const nowMs = typeof performance !== 'undefined' ? performance.now() : Date.now();
    if (nowMs - this._lastWweRosterAt < 7000) return false;
    this._lastWweRosterAt = nowMs;
    return this.playWweCall('announcer_choose_fighter', { volume: 0.70, priority: true, delay: 0.18, duckRatio: 0.72 });
  }

  playWweParry() {
    const nowMs = typeof performance !== 'undefined' ? performance.now() : Date.now();
    if (nowMs - this._lastWweParryAt < 3500) return false;
    this._lastWweParryAt = nowMs;
    return this.playWweCall('announcer_parry', { volume: 0.88, priority: false, cooldownMs: 1200 });
  }

  _playDirectMasterSample(key, { volume = 1.0, delay = 0, rate = 1.0 } = {}) {
    if (!this.enabled || !this.ctx || !this.masterGain) return false;
    const buf = this.buffers[key];
    if (!buf) return false;
    try {
      const now = this.ctx.currentTime;
      const startAt = now + Math.max(0, delay);
      const src = this.ctx.createBufferSource();
      src.buffer = buf;
      src.playbackRate.setValueAtTime(clamp(rate, 0.5, 2.0), startAt);
      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(clamp(volume, 0, 1.35), startAt);
      src.connect(gain);
      gain.connect(this.masterGain);
      src.onended = () => {
        try { src.disconnect(); gain.disconnect(); } catch (_) {}
      };
      src.start(startAt);
      return true;
    } catch (_) {
      return false;
    }
  }

  _playSynthKoSubPunch() {
    if (!this.enabled || !this.ctx || !this.masterGain) return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(118, now);
      osc.frequency.exponentialRampToValueAtTime(34, now + 0.36);
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(0.62, now + 0.008);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.42);
      osc.connect(g);
      g.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.44);
    } catch (_) {}
  }

  playKoImpact(x = STAGE.width * 0.5, { keepRhythm = false, withCrowd = true } = {}) {
    if (!this.enabled || !this.ctx || !this.masterGain) return false;
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    // Em transicao de round (Round 1 -> Round 2), mantem o ritmo da trilha vivo (duck suave 0.56 em vez de silencio)!
    this.duckBgm(keepRhythm ? 1.25 : 1.55, keepRhythm ? 0.56 : 0.40);
    const boomKey = this._pickSfxVariant('ko_impact_boom');
    const ok = this._playDirectMasterSample(boomKey, {
      volume: 1.06,
      rate: randomRange(0.98, 1.02)
    });
    if (!ok) {
      this._playSample(this._pickSfxVariant('hit_heavy'), { volume: 1.05, rate: 0.88, priority: true, x });
      this._playSample(this._pickSfxVariant('hit_ground_slam'), { volume: 0.96, rate: 0.80, priority: true, x });
      this._playSynthKoSubPunch();
    }
    // Torcida explode logo atras do impacto pra nunca ficar vacuo silencioso entre rounds ou na troca pro outro!
    if (withCrowd) {
      this._playDirectMasterSample('ko_crowd_cheer', {
        volume: keepRhythm ? 0.52 : 0.60,
        delay: 0.07,
        rate: randomRange(0.98, 1.03)
      });
    }
    return true;
  }

  playWweVictory({ timeOver = false, perfect = false, isBoss = false } = {}) {
    if (timeOver) return this.playWweCall('announcer_time_over_wwe', { volume: 0.96, priority: true, delay: 0.03 });
    if (isBoss) return this.playWweCall('announcer_game_over_wwe', { volume: 0.98, priority: true, delay: 0.08 });
    if (perfect) return this.playWweCall('announcer_perfect_wwe', { volume: 0.96, priority: true, delay: 0.06 });
    const key = Math.random() < 0.55 ? 'announcer_ko_wwe' : 'announcer_victory_wwe';
    return this.playWweCall(key, { volume: 0.98, priority: true, delay: 0.05 });
  }

  playTaFerrado() {
    if (!this.enabled || !this.ctx || !this.masterGain) return false;
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    // Micro-ducking rápido igual o "Toasty!" furando a música arcade
    this.duckBgm(0.95, 0.62);
    const ok = this._playDirectMasterSample('ta_ferrado', {
      volume: 1.06,
      rate: randomRange(0.99, 1.02)
    });
    if (!ok) {
      this._loadBuffer('ta_ferrado', VOICE_MANIFEST.ta_ferrado);
    }
    return ok;
  }

  _resolveCutinSfxKey(pid) {
    switch (pid) {
      case 'GOSTOSO_DA_PAULISTA': return 'gostoso_explode_cutin';
      case 'FATIMA': return 'fatima_explode_cutin';
      case 'LULY': return 'luly_explode_cutin';
      case 'JANERAL': return 'janeral_explode_cutin';
      case 'NAMASTREZE': return 'namastreze_explode_cutin';
      case 'PYX_KARAMELO': return 'pyx_explode_cutin';
      case 'MALLIPE': return 'mallipe_explode_cutin';
      case 'MILLIPE':
      case 'MILLIPE_ABRACO': return 'millipe_explode_cutin';
      case 'SINGULARIDADE': return 'singularidade_explode_cutin';
      default: return '';
    }
  }

  warmExplodeCutinSfx(pid) {
    const key = this._resolveCutinSfxKey(pid);
    if (!key || !VOICE_MANIFEST[key]) return;
    if (!this.buffers || !this.buffers[key]) {
      this._loadBuffer(key, VOICE_MANIFEST[key]);
    }
  }

  playExplodeCutinSfx(pid) {
    if (!this.enabled || !this.ctx || !this.masterGain) return false;
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    const key = this._resolveCutinSfxKey(pid);
    if (!key || !VOICE_MANIFEST[key]) return false;
    this.duckBgm(3.2, 0.25);
    const ok = this._playDirectMasterSample(key, {
      volume: 1.08,
      rate: 1.0
    });
    if (!ok) {
      this._loadBuffer(key, VOICE_MANIFEST[key]);
    }
    return ok;
  }

  playTeslaZap(x, volume = 0.62) {
    this._playSample(this._pickSfxVariant('tesla_zap'), {
      volume,
      pitchMin: 0.92,
      pitchMax: 1.14,
      x
    });
  }

  playSplashThunder(volume = 0.42) {
    this._playSample(this._pickSfxVariant('splash_thunder'), {
      volume,
      pitchMin: 0.94,
      pitchMax: 1.04,
      x: STAGE.width * 0.5
    });
  }

  playBreakerLock(matched = true, x = STAGE.width * 0.5) {
    if (matched) {
      if (this.buffers.lock_snap) {
        this._playSample('lock_snap', { volume: 0.72, pitchMin: 1.18, pitchMax: 1.28, x });
      } else {
        this.playParry(x);
      }
    } else {
      this._playSample(this._pickSfxVariant('guard_light'), {
        volume: 0.50,
        pitchMin: 0.58,
        pitchMax: 0.66,
        x
      });
    }
  }

  playSaiQuebrando(x = STAGE.width * 0.5) {
    if (this.buffers.quebra_tudo) {
      // Roteado pelo canal WWE exclusivo: auto-cancela announcer_combo_* ativo e aplica ducking limpo da BGM!
      this.playWweCall('quebra_tudo', { volume: 0.96, priority: true, cooldownMs: 0, duckRatio: 0.36 });
      this._playSample(this._pickSfxVariant('special_clash'), { volume: 0.42, pitchMin: 0.96, pitchMax: 1.04, x });
      return;
    }
    this._playSample(this._pickSfxVariant('special_clash'), { volume: 0.82, pitchMin: 0.92, pitchMax: 1.04, x });
    this._playSample(this._pickSfxVariant('special_super_flash'), { volume: 0.76, pitchMin: 1.04, pitchMax: 1.12, x });
    this.playSplashThunder(0.58);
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

  // Seleciona variação de SFX com anti-repetição de janela-2 (evita repetir os 2 últimos em pools >= 4, Zero-GC!)
  _pickSfxVariant(key) {
    const variants = SFX_VARIANTS[key];
    if (!variants || variants.length === 0) return key;
    const ready = this._sfxReadyScratch;
    ready.length = 0;
    for (let i = 0; i < variants.length; i++) {
      if (this.buffers[variants[i]]) ready.push(variants[i]);
    }
    if (ready.length === 0) return key;
    if (ready.length === 1) return ready[0];
    const last = this.lastSfxPick[key];
    const prev = ready.length >= 4 ? this.prevSfxPick[key] : null;
    let idx = Math.floor(Math.random() * ready.length);
    for (let tries = 0; tries < ready.length; tries++) {
      const cand = ready[idx];
      if (cand !== last && cand !== prev) break;
      idx = (idx + 1) % ready.length;
    }
    const pick = ready[idx];
    this.prevSfxPick[key] = last;
    this.lastSfxPick[key] = pick;
    return pick;
  }

  // =========================================================
  // 1. MOVIMENTAÇÃO (Calçada do Barzinho + Chinelo/Havaiana + Concreto)
  // =========================================================
  playStep(x) {
    const now = performance.now();
    if (now - this.lastStepAt < 180) return;
    this.lastStepAt = now;
    this.stepToggle = this.stepToggle ? 0 : 1;
    const key = this._pickSfxVariant('movement_step');
    this._playSample(key, { volume: 0.30, panOffset: this.stepToggle ? 0.08 : -0.08, x });
  }

  playDash(forward = true, x) {
    const key = this._pickSfxVariant(forward ? 'movement_dash_forward' : 'movement_dash_back');
    this._playSample(key, {
      volume: 0.56,
      x
    });
  }

  playJump(x) {
    this._playSample(this._pickSfxVariant('movement_jump'), { volume: 0.46, x });
  }

  playSuperJump(x) {
    // Subida poderosa de ar grave/aberto (zero agudo de formiguinha!)
    this._playSample(this._pickSfxVariant('movement_jump'), { volume: 0.66, rate: 0.94, pitchMin: 0.96, pitchMax: 1.03, panOffset: -0.14, x });
    this._playSample(this._pickSfxVariant('whoosh_heavy'), { volume: 0.56, rate: 0.88, pitchMin: 0.96, pitchMax: 1.04, panOffset: 0.16, delay: 0.014, x });
  }

  playTeleport(x) {
    // Teleporte flutuante do Namastreze (suave e espacial, zero grito agudo!)
    this._playSample(this._pickSfxVariant('whoosh_light'), { volume: 0.44, rate: 1.04, pitchMin: 0.96, pitchMax: 1.04, panOffset: -0.22, x });
    this._playSample(this._pickSfxVariant('tesla_zap'), { volume: 0.14, rate: 1.06, pitchMin: 0.96, pitchMax: 1.05, panOffset: 0.22, x });
  }

  playRoll(x) {
    this._playSample(this._pickSfxVariant('movement_dash_back'), { volume: 0.50, rate: 0.86, pitchMin: 0.96, pitchMax: 1.04, x });
  }

  playLand(x, heavy = false) {
    const key = heavy && this.buffers.movement_land_02
      ? 'movement_land_02'
      : this._pickSfxVariant('movement_land');
    this._playSample(key, {
      volume: heavy ? 0.58 : 0.42,
      rate: heavy ? 0.92 : 1.02,
      x
    });
  }

  playArcadeBounce(x) {
    this._playSample(this._pickSfxVariant('movement_land'), {
      volume: 0.24,
      rate: 0.84,
      pitchMin: 0.92,
      pitchMax: 1.08,
      x
    });
  }

  playKnockdown(x) {
    this._playSample(this._pickSfxVariant('movement_knockdown'), { volume: 0.84, x });
  }

  playGetup(x) {
    this._playSample(this._pickSfxVariant('movement_getup'), { volume: 0.48, x });
  }

  // =========================================================
  // 2. WHOOSHES (Camada 1 — Frame 1 do Startup, diferenciando Soco vs. Chute)
  // =========================================================
  playWhiff(tier = 'light', x, limb = 'punch') {
    const level = tier === true ? 'heavy' : tier === false ? 'light' : tier;
    const limbRate = limb === 'kick' ? 0.87 : 1.05;
    if (level === 'special') {
      this._playSample(this._pickSfxVariant('whoosh_special'), { volume: 0.52, rate: limbRate, isWhoosh: true, x });
    } else if (level === 'heavy') {
      this._playSample(this._pickSfxVariant('whoosh_heavy'), { volume: 0.48, rate: limbRate, isWhoosh: true, x });
    } else if (level === 'medium') {
      this._playSample(this._pickSfxVariant('whoosh_medium'), { volume: 0.42, rate: limbRate, isWhoosh: true, x });
    } else {
      this._playSample(this._pickSfxVariant('whoosh_light'), { volume: 0.36, rate: limbRate, isWhoosh: true, x });
    }
  }

  // =========================================================
  // 3. IMPACTOS EM CAMADAS 8D (Lapada Seca de Havaiana + Variações Sonniss + Dança Estéreo!)
  // =========================================================
  playHit(strength = 'light', x, comboHits = 0, meta = null) {
    this._chokeWhoosh();
    const tier = strength === true ? 'heavy' : strength === false ? 'light' : strength;
    const limb = meta && meta.limb === 'kick' ? 'kick' : 'punch';
    const airborne = Boolean(meta && meta.airborne);
    const isSlam = Boolean(meta && meta.isSlam);
    const fighterId = meta && meta.fighterId ? String(meta.fighterId).toUpperCase() : '';

    // Pitch natural e encorpado (capado em +10% pra nunca virar voz/som de formiguinha!)
    const limbRate = limb === 'kick' ? 0.92 : 1.01;
    const airRate = airborne ? 1.03 : 1.0;
    const comboBoost = comboHits > 1 ? Math.min(0.10, (comboHits - 1) * 0.012) : 0;
    const baseRate = limbRate * airRate + comboBoost;

    // Dança estéreo 8D: cada hit do combo alterna levemente entre os ouvidos com camadas abertas!
    const danceSign = comboHits % 2 === 0 ? 1 : -1;
    const danceAmt = Math.min(0.26, 0.11 + comboHits * 0.02);
    const bodyPan = danceSign * danceAmt * 0.55;
    const slapPan = -danceSign * danceAmt;

    if (tier === 'counter') {
      this._playSample(this._pickSfxVariant('hit_counter'), { volume: 1.04, rate: 0.96 * limbRate, panOffset: bodyPan, volMin: 0.97, volMax: 1.0, x });
      this._playSample(this._pickSfxVariant('hit_snap_heavy'), { volume: 0.86, rate: 1.02, panOffset: slapPan, delay: 0.005, volMin: 0.97, volMax: 1.0, x });
    } else if (tier === 'sweep') {
      this._playSample(this._pickSfxVariant('hit_sweep'), { volume: 0.96, rate: 0.93 + comboBoost * 0.5, panOffset: bodyPan, volMin: 0.96, volMax: 1.0, x });
      this._playSample(this._pickSfxVariant('hit_snap_heavy'), { volume: 0.68, rate: 0.95, panOffset: slapPan, delay: 0.005, volMin: 0.96, volMax: 1.0, x });
    } else if (tier === 'heavy') {
      this._playSample(this._pickSfxVariant('hit_heavy'), { volume: 1.02, rate: 0.96 * limbRate + comboBoost * 0.5, panOffset: bodyPan, volMin: 0.96, volMax: 1.0, x });
      this._playSample(this._pickSfxVariant('hit_snap_heavy'), { volume: 0.84, rate: (limb === 'kick' ? 0.94 : 1.02) + comboBoost * 0.4, panOffset: slapPan, delay: 0.005, volMin: 0.96, volMax: 1.0, x });
      if (isSlam) {
        this._playSample(this._pickSfxVariant('hit_ground_slam'), { volume: 0.68, rate: 0.96, delay: 0.018, panOffset: 0, volMin: 0.96, volMax: 1.0, x });
      }
    } else if (tier === 'medium') {
      this._playSample(this._pickSfxVariant('hit_medium'), { volume: 0.94, rate: baseRate, panOffset: bodyPan, volMin: 0.95, volMax: 1.0, x });
      this._playSample(this._pickSfxVariant('hit_snap_light'), { volume: 0.72, rate: (limb === 'kick' ? 0.95 : 1.03) + comboBoost * 0.4, panOffset: slapPan, delay: 0.004, volMin: 0.95, volMax: 1.0, x });
    } else {
      this._playSample(this._pickSfxVariant('hit_light'), { volume: 0.88, rate: baseRate, panOffset: bodyPan, volMin: 0.94, volMax: 1.0, x });
      this._playSample(this._pickSfxVariant('hit_snap_light'), { volume: 0.64, rate: (limb === 'kick' ? 0.96 : 1.04) + comboBoost * 0.4, panOffset: slapPan, delay: 0.004, volMin: 0.94, volMax: 1.0, x });
    }

    // Assinatura orgânica do MILLIPE nos golpes de violãozada (madeira) e pincelada (tinta)!
    if (fighterId === 'MILLIPE') {
      if (meta && meta.isGuitarMove) {
        this._playSample(this._pickSfxVariant('millipe_guitar_hit'), { volume: tier === 'heavy' ? 0.56 : 0.42, rate: 0.98 + comboBoost * 0.3, panOffset: slapPan * 0.8, delay: 0.004, x });
      } else if (meta && meta.isBrushMove) {
        this._playSample(this._pickSfxVariant('millipe_paint_hit'), { volume: tier === 'heavy' ? 0.52 : 0.38, rate: 1.02 + comboBoost * 0.3, panOffset: bodyPan * 0.8, delay: 0.006, x });
      }
    }
  }

  playLauncher(x, limb = 'punch') {
    // Lapada de Havaiana pesada + empuxo grave pro alto em 8D estéreo (ZERO formiguinha!)
    this._chokeWhoosh();
    const lr = limb === 'kick' ? 0.92 : 0.98;
    this._playSample(this._pickSfxVariant('hit_launcher'), { volume: 1.02, rate: lr, pitchMin: 0.97, pitchMax: 1.02, panOffset: -0.18, volMin: 0.97, volMax: 1.0, x });
    this._playSample(this._pickSfxVariant('hit_snap_heavy'), { volume: 0.88, rate: 0.98, pitchMin: 0.97, pitchMax: 1.03, panOffset: 0.24, delay: 0.006, volMin: 0.97, volMax: 1.0, x });
    this._playSample(this._pickSfxVariant('whoosh_heavy'), { volume: 0.54, rate: 0.88, pitchMin: 0.96, pitchMax: 1.02, panOffset: 0.0, delay: 0.022, x });
  }

  playGroundSlam(x) {
    this._playSample(this._pickSfxVariant('hit_ground_slam'), { volume: 1.00, rate: 0.92, panOffset: -0.12, volMin: 0.96, volMax: 1.0, x });
    this._playSample(this._pickSfxVariant('movement_knockdown'), { volume: 0.66, rate: 0.88, panOffset: 0.14, delay: 0.008, x });
  }

  // =========================================================
  // 4. DEFESA (3 Tiers: light / medium / heavy + choke do whoosh)
  // =========================================================
  playBlock(tier = 'light', x) {
    this._chokeWhoosh();
    const lv = tier === true ? 'heavy' : tier === false ? 'light' : tier;
    if (lv === 'heavy') {
      this._playSample(this._pickSfxVariant('guard_heavy'), { volume: 0.94, rate: 0.96, x });
      this._playSample(this._pickSfxVariant('hit_snap_light'), { volume: 0.42, rate: 1.38, x });
    } else if (lv === 'medium') {
      this._playSample(this._pickSfxVariant('guard_light'), { volume: 0.86, rate: 0.90, x });
    } else {
      this._playSample(this._pickSfxVariant('guard_light'), { volume: 0.78, rate: 1.08, x });
    }
  }

  playGuardCrush(x) {
    this._playSample(this._pickSfxVariant('guard_crush'), { volume: 1.02, x });
    this.duckBgm(0.55, 0.32);
  }

  // =========================================================
  // 5. ESPECIAIS (ASSINATURA SONORA ÚNICA POR LUTADOR!) & HYPER
  // =========================================================
  playSpCast(fighterId, x) {
    const id = String(fighterId || '').toUpperCase();
    if (id === 'LULY') {
      this._playSample('sp_luly_hat_cast', { volume: 0.84, panOffset: -0.12, x });
      this._playSample(this._pickSfxVariant('whoosh_medium'), { volume: 0.44, rate: 1.06, delay: 0.035, panOffset: 0.14, x });
      this.playVoice('voice_attack_heavy', x, id);
    } else if (id === 'JANERAL') {
      this._playSample('sp_janeral_bubble_cast', { volume: 0.84, panOffset: -0.10, x });
      this._playSample(this._pickSfxVariant('whoosh_light'), { volume: 0.48, rate: 1.12, delay: 0.015, panOffset: 0.12, x });
      this.playVoice('voice_attack_heavy', x, id);
    } else if (id === 'MALLIPE') {
      this._playSample('sp_mallipe_disco_cast', { volume: 0.82, panOffset: -0.12, x });
      this.playVoice('voice_attack_light', x, id);
    } else if (id === 'FATIMA') {
      this._playSample('sp_fatima_cloak_cast', { volume: 0.92, panOffset: -0.10, x });
      this._playSample(this._pickSfxVariant('whoosh_special'), { volume: 0.48, rate: 0.84, delay: 0.02, panOffset: 0.12, x });
      this.playVoice('voice_special_fireball', x, id);
    } else if (id === 'PYX_KARAMELO') {
      this._playSample('sp_pyx_eagle_cast', { volume: 0.88, panOffset: -0.10, x });
      this.playVoice('voice_special_fireball', x, id);
    } else if (id === 'NAMASTREZE') {
      this._playSample('sp_namastreze_incense_cast', { volume: 0.84, panOffset: -0.10, x });
      this.playVoice('voice_attack_heavy', x, id);
    } else if (id === 'MILLIPE') {
      this._playSample('millipe_guitar_cast', { volume: 0.72, panOffset: -0.16, x });
      this._playSample('millipe_paint_cast', { volume: 0.64, delay: 0.11, panOffset: 0.16, x });
      this.playVoice('voice_attack_heavy', x, id);
    } else if (id === 'MARY') {
      this._playSample('mary_champagne_pop', { volume: 0.76, rate: 1.08, panOffset: -0.10, x });
      this._playSample(this._pickSfxVariant('whoosh_light'), { volume: 0.52, rate: 1.16, delay: 0.02, panOffset: 0.12, x });
      this.playVoice('voice_attack_heavy', x, 'MARY');
    } else {
      this._playSample(this._pickSfxVariant('special_fireball_cast'), { volume: 1.04, pitchMin: 0.96, pitchMax: 1.04, x });
      this.playVoice('voice_special_fireball', x, id);
    }
    this.duckBgm(0.18, 0.66);
  }

  playSpImpact(kind, x, comboHits = 0) {
    this._chokeWhoosh();
    if (kind === 'millipeGuitar') {
      this._playSample(this._pickSfxVariant('millipe_guitar_hit'), { volume: 0.94, panOffset: -0.14, x });
      this._playSample(this._pickSfxVariant('hit_heavy'), { volume: 0.82, rate: 0.98, panOffset: 0.14, delay: 0.005, x });
    } else if (kind === 'millipeBrush') {
      this._playSample(this._pickSfxVariant('millipe_paint_hit'), { volume: 0.92, panOffset: 0.14, x });
      this._playSample(this._pickSfxVariant('hit_medium'), { volume: 0.74, rate: 1.06, panOffset: -0.14, delay: 0.005, x });
    } else if (kind === 'maryTeacup') {
      this._playSample(this._pickSfxVariant('mary_teacup_hit'), { volume: 0.92, panOffset: -0.12, x });
      this._playSample(this._pickSfxVariant('hit_snap_light'), { volume: 0.74, rate: 1.18, panOffset: 0.14, delay: 0.004, x });
    } else if (kind === 'maryChampagne') {
      this._playSample('mary_champagne_pop', { volume: 0.96, panOffset: -0.12, x });
      this._playSample('mary_champagne_fizz', { volume: 0.76, delay: 0.025, panOffset: 0.16, x });
    } else if (kind === 'panamaHat' || kind === 'hat') {
      this._playSample('sp_luly_hat_hit', { volume: 0.96, panOffset: -0.14, x });
      this._playSample(this._pickSfxVariant('hit_snap_light'), { volume: 0.78, rate: 1.12, panOffset: 0.14, delay: 0.004, x });
    } else if (kind === 'janeralBubble' || kind === 'bubble') {
      this._playSample('sp_janeral_bubble_hit', { volume: 0.94, panOffset: -0.12, x });
      this._playSample(this._pickSfxVariant('hit_medium'), { volume: 0.74, rate: 1.08, panOffset: 0.14, delay: 0.005, x });
    } else if (kind === 'discoBall' || kind === 'disco') {
      this._playSample('sp_mallipe_disco_hit', { volume: 0.92, panOffset: -0.12, x });
      this._playSample(this._pickSfxVariant('hit_medium'), { volume: 0.76, rate: 1.10, panOffset: 0.14, delay: 0.004, x });
    } else if (kind === 'burkaCloak' || kind === 'burka') {
      this._playSample('sp_fatima_cloak_hit', { volume: 0.96, panOffset: -0.12, x });
      this._playSample('sp_fatima_cloak_cast', { volume: 0.62, rate: 0.88, panOffset: 0.14, delay: 0.012, x });
    } else if (kind === 'deadEagle' || kind === 'eagle') {
      this._playSample('sp_pyx_eagle_hit', { volume: 0.96, panOffset: -0.12, x });
      this._playSample(this._pickSfxVariant('hit_heavy'), { volume: 0.82, rate: 0.95, panOffset: 0.14, delay: 0.005, x });
    } else if (kind === 'incense') {
      this._playSample('sp_namastreze_incense_hit', { volume: 0.92, panOffset: -0.12, x });
      this._playSample('special_fireball_hit', { volume: 0.58, rate: 1.04, panOffset: 0.14, delay: 0.008, x });
    } else {
      this._playSample(this._pickSfxVariant('special_fireball_hit'), { volume: 1.06, x });
      this._playSample(this._pickSfxVariant('hit_snap_heavy'), { volume: 0.76, rate: 1.10, x });
    }
  }

  playHadouken(x, fighterId = '') {
    this.playSpCast(fighterId, x);
  }

  playBombExplode(x) {
    this._playSample(this._pickSfxVariant('special_fireball_hit'), { volume: 1.04, rate: 0.90, pitchMin: 0.97, pitchMax: 1.03, x });
    this._playSample(this._pickSfxVariant('hit_ground_slam'), { volume: 0.82, rate: 0.84, x });
    this.duckBgm(0.45, 0.34);
  }

  playShoryuken(x, fighterId = 'GOSTOSO_DA_PAULISTA') {
    this._playSample(this._pickSfxVariant('whoosh_special'), { volume: 0.82, rate: 1.24, pitchMin: 0.98, pitchMax: 1.04, x });
    this._playSample(this._pickSfxVariant('hit_snap_heavy'), { volume: 0.78, rate: 1.22, x });
    this.playVoice('voice_attack_heavy', x, fighterId);
  }

  playTatsumakiSpin(x, fighterId = 'GOSTOSO_DA_PAULISTA') {
    this._playSample(this._pickSfxVariant('whoosh_heavy'), { volume: 0.76, rate: 1.18, pitchMin: 0.94, pitchMax: 1.12, x });
    this.playVoice('voice_attack_heavy', x, fighterId);
  }

  playFireballHit(x) {
    this._playSample(this._pickSfxVariant('special_fireball_hit'), { volume: 1.06, x });
  }

  playProjectileClash(x) {
    this._playSample(this._pickSfxVariant('special_clash'), { volume: 0.90, x });
  }

  playSuperCrowdHit(pid, x, comboHits = 0) {
    const id = String(pid || '').toUpperCase();
    const boost = Math.min(0.24, comboHits * 0.012);
    if (id === 'PYX_KARAMELO') {
      this.playBeamTick(x, comboHits);
    } else if (id === 'NAMASTREZE') {
      this._playSample(this._pickSfxVariant('whoosh_special'), { volume: 0.56, rate: 0.74 + boost * 0.5, x });
      this._playSample(this._pickSfxVariant('hit_light'), { volume: 0.74, rate: 0.86 + boost, x });
    } else if (id === 'JANERAL') {
      this._playSample(this._pickSfxVariant('hit_medium'), { volume: 0.88, rate: 1.06 + boost, x });
      this._playSample('sp_janeral_bubble_cast', { volume: 0.62, rate: 1.08 + boost * 0.4, x });
    } else if (id === 'MALLIPE') {
      this._playSample(this._pickSfxVariant('hit_heavy'), { volume: 1.02, rate: 1.02 + boost, x });
      this._playSample(this._pickSfxVariant('hit_snap_heavy'), { volume: 0.92, rate: 1.14, x });
    } else {
      const key = comboHits % 3 === 0 ? 'hit_medium' : 'hit_light';
      this._playSample(this._pickSfxVariant(key), { volume: 0.86, rate: 0.96 + boost, x });
      this._playSample(this._pickSfxVariant('hit_snap_light'), { volume: 0.72, rate: 1.04 + boost, x });
    }
  }

  playRevealChime(pid, x) {
    const id = String(pid || '').toUpperCase();
    if (id === 'FATIMA') {
      this._playSample(this._pickSfxVariant('whoosh_special'), { volume: 0.82, rate: 0.86, x });
      this._playSample(this._pickSfxVariant('special_super_flash'), { volume: 0.66, rate: 1.18, x });
    } else if (id === 'MALLIPE') {
      this._playSample(this._pickSfxVariant('special_super_flash'), { volume: 0.72, rate: 1.28, x });
      this._playSample('ui_confirm', { volume: 0.62, rate: 1.44, delay: 0.04, x });
    } else {
      this._playSample(this._pickSfxVariant('special_super_flash'), { volume: 0.72, rate: 1.12, x });
      this._playSample(this._pickSfxVariant('whoosh_light'), { volume: 0.56, rate: 1.32, x });
    }
  }

  playLockSnap(x) {
    if (this.buffers.lock_snap) {
      this._playSample('lock_snap', { volume: 1.00, pitchMin: 0.97, pitchMax: 1.03, x });
      this._playSample(this._pickSfxVariant('hit_snap_heavy'), { volume: 0.46, rate: 1.34, delay: 0.015, x });
      return;
    }
    this._playSample(this._pickSfxVariant('guard_heavy'), { volume: 0.96, rate: 1.26, x });
    this._playSample(this._pickSfxVariant('hit_snap_heavy'), { volume: 0.72, rate: 1.48, delay: 0.02, x });
  }

  playParry(x) {
    this._playSample(this._pickSfxVariant('parry_perfect'), { volume: 0.96, pitchMin: 0.97, pitchMax: 1.05, x });
    this._playSample('ui_confirm', { volume: 0.45, rate: 1.48, delay: 0.02, x });
  }

  playRainVictory() {
    this._playSample('rain_victory', { volume: 0.42, pitchMin: 0.98, pitchMax: 1.02, volMin: 1, volMax: 1 });
  }

  playMeteorRumble(x) {
    this._playSample('meteor_rumble', { volume: 0.92, pitchMin: 0.94, pitchMax: 1.04, x });
  }

  playCameraShutter(x) {
    this._playSample('camera_shutter', { volume: 0.86, pitchMin: 0.98, pitchMax: 1.02, volMin: 1, volMax: 1, x });
  }

  playVanHorn(x, facing = 1) {
    // Buzina com efeito Doppler real: entra baixa de um lado -> fica alta no centro -> cai o tom e some indo embora!
    if (!this.enabled || !this.ctx || !this.sfxBus) return;
    const buf = this.buffers.van_horn;
    if (!buf) {
      this._playSample('van_horn', { volume: 0.68, x });
      return;
    }
    try {
      const now = this.ctx.currentTime;
      const dur = Math.min(2.2, Math.max(1.1, buf.duration));
      const src = this.ctx.createBufferSource();
      src.buffer = buf;
      // Pitch Doppler: mais agudo se aproximando (1.10) -> cai ao passar pelo centro -> mais grave indo embora (0.85)
      src.playbackRate.setValueAtTime(1.10, now);
      src.playbackRate.exponentialRampToValueAtTime(1.02, now + dur * 0.42);
      src.playbackRate.exponentialRampToValueAtTime(0.85, now + dur);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.14, now);
      gain.gain.linearRampToValueAtTime(0.92, now + dur * 0.42);
      gain.gain.exponentialRampToValueAtTime(0.04, now + dur);

      const dir = facing >= 0 ? 1 : -1;
      if (typeof this.ctx.createStereoPanner === 'function') {
        const panner = this.ctx.createStereoPanner();
        panner.pan.setValueAtTime(-0.88 * dir, now);
        panner.pan.linearRampToValueAtTime(0.0, now + dur * 0.45);
        panner.pan.linearRampToValueAtTime(0.88 * dir, now + dur);
        src.connect(gain);
        gain.connect(panner);
        panner.connect(this.sfxBus);
        src.onended = () => { try { src.disconnect(); gain.disconnect(); panner.disconnect(); } catch (_) {} };
      } else {
        src.connect(gain);
        gain.connect(this.sfxBus);
        src.onended = () => { try { src.disconnect(); gain.disconnect(); } catch (_) {} };
      }
      src.start(now);
    } catch (_) {
      this._playSample('van_horn', { volume: 0.68, x });
    }
  }

  playVanSkid(x) {
    this._playSample('van_skid', { volume: 0.48, pitchMin: 0.96, pitchMax: 1.04, x });
  }

  playVanEngine(x) {
    this._playSample('van_engine_passby', {
      volume: 0.42,
      pitchMin: 0.98,
      pitchMax: 1.02,
      volMin: 1,
      volMax: 1,
      trackAs: 'specialAccent',
      x
    });
  }

  playVanCrash(x) {
    this._playSample('van_crash_hit', { volume: 0.88, pitchMin: 0.97, pitchMax: 1.03, priority: true, x });
  }

  playMillipeExplodeSparkle(x) {
    this._playSample('explode_millipe_sparkle', { volume: 0.56, pitchMin: 0.98, pitchMax: 1.02, x });
  }

  playMillipeExplodePop(x) {
    this._playSample('explode_millipe_pop', { volume: 0.88, pitchMin: 0.98, pitchMax: 1.04, x });
  }

  playMillipeExplodeBlast(x) {
    this._playSample('explode_millipe_blast', { volume: 0.96, pitchMin: 0.96, pitchMax: 1.03, x });
  }

  playMillipeExplodeHappy(x) {
    this._playSample('explode_millipe_happy', { volume: 0.66, pitchMin: 0.99, pitchMax: 1.02, x });
  }

  playMaryTagYell(x) {
    this._playSample('mary_tag_yell', { volume: 0.92, pitchMin: 0.98, pitchMax: 1.04, x });
  }

  playMaryPhoneRing() {
    this._playSample('mary_phone_ring', { volume: 0.56, pitchMin: 0.99, pitchMax: 1.01, volMin: 1, volMax: 1 });
  }

  playMaryPhoneAccept(x = STAGE.width * 0.5) {
    this._playSample('mary_phone_accept', { volume: 0.72, pitchMin: 0.98, pitchMax: 1.02, volMin: 1, volMax: 1, x });
  }

  playMaryPhoneDecline(x = STAGE.width * 0.5) {
    this._playSample('mary_phone_decline', { volume: 0.68, pitchMin: 0.98, pitchMax: 1.02, volMin: 1, volMax: 1, x });
  }

  playWallHit(x, tier = 'medium') {
    const vol = tier === 'heavy' || tier === 'counter' ? 0.92 : tier === 'medium' ? 0.80 : 0.68;
    const rate = tier === 'heavy' ? 0.94 : tier === 'light' ? 1.08 : 1.0;
    this._playSample(this._pickSfxVariant('wall_hit'), { volume: vol, rate, panOffset: -0.10, x });
  }

  playWallBreak(x = STAGE.width * 0.65) {
    this._playSample('wall_break', { volume: 1.00, pitchMin: 0.98, pitchMax: 1.02, priority: true, x });
    this._playSample(this._pickSfxVariant('hit_ground_slam'), { volume: 0.78, rate: 0.88, delay: 0.02, x });
    this.duckBgm(0.65, 0.30);
  }

  playNikeleTransform(x = STAGE.width * 0.65) {
    this._playSample('nikele_transform', { volume: 0.94, pitchMin: 0.99, pitchMax: 1.01, priority: true, x });
    this.duckBgm(1.2, 0.36);
  }

  playNikeleCast(x = STAGE.width * 0.65) {
    this._playSample('nikele_cast', { volume: 0.84, pitchMin: 0.95, pitchMax: 1.06, x });
  }

  playTowerBossBraam(volume = 0.86) {
    this._playSample('tower_boss_braam', {
      volume,
      pitchMin: 0.99,
      pitchMax: 1.01,
      volMin: 1,
      volMax: 1,
      priority: true,
      x: STAGE.width * 0.5
    });
    this.duckBgm(1.6, 0.28);
  }

  playTowerCardFlip() {
    this._playSample('tower_card_flip', { volume: 0.56, pitchMin: 0.96, pitchMax: 1.06 });
  }

  playVirusGlitch(x = STAGE.width * 0.65, volume = 0.66) {
    this._playSample(this._pickSfxVariant('virus_glitch'), { volume, pitchMin: 0.94, pitchMax: 1.08, x });
  }

  playPixChime(x) {
    this._playSample('special_urna_pililim', { volume: 0.82, rate: 1.24, x });
  }

  playHyperDrama(x) {
    this._playSample(this._pickSfxVariant('special_super_flash'), { volume: 0.92, pitchMin: 0.99, pitchMax: 1.01, x });
    this.duckBgm(2.6, 0.25);
    this.playVoice('voice_super_start', x);
  }

  playFazOLStart(x) {
    this.stopSpecialAudio(0.06, false);
    this._playSample(this._pickSfxVariant('special_super_flash'), { volume: 0.86, pitchMin: 0.99, pitchMax: 1.01, x });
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
    this._playSample(this._pickSfxVariant('whoosh_special'), { volume: 0.68, rate: 0.86, x });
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
    this._playSample(this._pickSfxVariant('special_hyper_finish'), { volume: 0.96, pitchMin: 0.99, pitchMax: 1.01, x });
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
    this._playSample(this._pickSfxVariant('special_super_flash'), { volume: 0.86, pitchMin: 0.99, pitchMax: 1.01, x });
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
    this._playSample(this._pickSfxVariant('special_super_flash'), { volume: 0.86, pitchMin: 0.99, pitchMax: 1.01, x });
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
    } else if (pid === 'MILLIPE') {
      // Aguardando nova trilha instrumental da Autocaravana (sem canto do rapaz e sem motor industrial!)
      this.duckBgm(3.2, 0.30);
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
    } else if (pid === 'MILLIPE') {
      this._playProtectedTheme('special_millipe_explode', 5.4, 1.24, 0.04, 'special');
    } else {
      this.duckBgm(3.2, 0.24);
    }
  }

  playRosterBomb() {
    this.stopSpecialAudio(0.04, false);
    this._playSample('janeral_boom', { volume: 0.96, pitchMin: 0.95, pitchMax: 1.0, volMin: 1, volMax: 1 });
    this._playSample(this._pickSfxVariant('hit_ground_slam'), { volume: 0.72, pitchMin: 0.85, pitchMax: 0.92, volMin: 1, volMax: 1 });
    this.duckBgm(0.65, 0.30);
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
    if (this.buffers.burn_ignite) {
      this._playSample('burn_ignite', { volume: 0.78, pitchMin: 0.95, pitchMax: 1.05, x });
      return;
    }
    this._playSample(this._pickSfxVariant('whoosh_special'), { volume: 0.62, rate: 1.24, pitchMin: 0.96, pitchMax: 1.06, x });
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
      if (key === 'voice_hurt_heavy') return 'voice_female_hurt_heavy';
      if (key === 'voice_ko') return 'voice_female_ko';
      if (key === 'voice_special_fireball' || key === 'voice_super_start') return 'voice_female_special';
    } else if (id === 'MARY') {
      // Voz dedicada da Mary (anime enérgica + K.O. feminino!)
      if (key === 'voice_attack_light') return 'voice_mary_attack_light';
      if (key === 'voice_attack_heavy' || key === 'voice_special_fireball' || key === 'voice_super_start') return 'voice_mary_attack_heavy';
      if (key === 'voice_hurt_light' || key === 'voice_hurt_heavy') return 'voice_mary_hurt';
      if (key === 'voice_ko') return 'voice_female_ko';
    } else if (id === 'NIKELE') {
      // Voz feminina (Nikele Bruxa)
      if (key === 'voice_attack_light') return 'voice_female_attack_light';
      if (key === 'voice_attack_heavy' || key === 'voice_special_fireball' || key === 'voice_super_start') return 'voice_female_attack_heavy';
      if (key === 'voice_hurt_light') return 'voice_female_hurt_light';
      if (key === 'voice_hurt_heavy') return 'voice_female_hurt_heavy';
      if (key === 'voice_ko') return 'voice_female_ko';
    } else if (id === 'PYX_KARAMELO') {
      if (key === 'voice_attack_light') return 'voice_dog_attack_light';
      if (key === 'voice_attack_heavy' || key === 'voice_special_fireball' || key === 'voice_super_start') {
        return 'voice_dog_attack_heavy';
      }
      if (key === 'voice_hurt_light' || key === 'voice_hurt_heavy' || key === 'voice_ko') {
        return 'voice_dog_hurt';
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
      id === 'LULY' ? 0.83 :
      id === 'NAMASTREZE' ? 0.94 :
      id === 'GOSTOSO_DA_PAULISTA' ? 1.00 :
      id === 'JANERAL' ? 1.04 :
      id === 'BIRO' ? 1.08 :
      id === 'MALLIPE' ? (duoTurn % 2 === 0 ? 1.08 : 1.01) :
      id === 'MILLIPE' ? (duoTurn % 2 === 0 ? 0.96 : 1.04) :
      id === 'MARY' ? 1.02 :
      id === 'PYX_KARAMELO' ? (duoTurn % 2 === 0 ? 1.12 : 0.88) :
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
    if (!this.announcerEnabled || !VOICE_MANIFEST[key] || !this.buffers[key]) return false;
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
    this._playSample(this._pickSfxVariant('ui_cursor'), { volume: 0.42, pitchMin: 0.98, pitchMax: 1.02, volMin: 0.96, volMax: 1.0 });
  }

  playUiConfirm() {
    this._playSample(this._pickSfxVariant('ui_confirm'), { volume: 0.54, pitchMin: 0.99, pitchMax: 1.01, volMin: 0.98, volMax: 1.0 });
  }

  playSplashToMenuTransition() {
    // Transição elétrica da tela de abertura -> menu principal (faíscas nos cantos -> arco fechando -> estalo revelando o menu!)
    this._playSample(this._pickSfxVariant('tesla_zap'), { volume: 0.58, rate: 1.12, panOffset: -0.22, pitchMin: 0.98, pitchMax: 1.03 });
    this._playSample(this._pickSfxVariant('whoosh_special'), { volume: 0.52, rate: 1.18, delay: 0.02, panOffset: 0.08 });
    this._playSample(this._pickSfxVariant('tesla_zap'), { volume: 0.50, rate: 1.36, delay: 0.14, panOffset: 0.22, pitchMin: 0.98, pitchMax: 1.04 });
    this._playSample(this._pickSfxVariant('special_super_flash'), { volume: 0.54, rate: 1.24, delay: 0.26 });
    this._playSample(this._pickSfxVariant('ui_confirm'), { volume: 0.68, rate: 1.06, delay: 0.27, volMin: 1, volMax: 1 });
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
    // Se os novos anúncios de Luta (Primeira/Segunda/Final) já estão carregados ou tocando, evita sobreposição com o antigo Round 1!
    if (
      this.buffers.announcer_luta1 ||
      this.buffers.announcer_luta2 ||
      this.buffers.announcer_luta_final ||
      this.buffers.announcer_round1_lutar ||
      this._activeWweVoice
    ) {
      return true;
    }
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
    this._playSample(this._pickSfxVariant('whoosh_special'), {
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
    // Os novos áudios de Luta já gritam "TACA-LHE PAU!" / "MACETA!" / "VALENDO!":
    // toca apenas o sting percussivo de impacto, sem sobrepor outra voz "LUTAR!".
    const hasNewLutaVoice = Boolean(
      this.buffers.announcer_luta1 ||
      this.buffers.announcer_luta2 ||
      this.buffers.announcer_luta_final ||
      this._activeWweVoice
    );
    if (hasNewLutaVoice || !this.playAnnouncer('announcer_fight')) {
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
