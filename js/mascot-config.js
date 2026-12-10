/**
 * Mascot configuration — Autonomous living NPCs with calm, unhurried frequency
 * and pixel-accurate Echo portal cursor ambush.
 * Sebas (ISTJ Head Butler), Diablo (ENTP Loyal Demon), Echo (ENFP Glasses Kid).
 */
window.MASCOT_CONFIG = {
  FRAME_WIDTH: 64,
  FRAME_HEIGHT: 64,
  SCALE_DESKTOP: 3,
  SCALE_TABLET: 2,
  SCALE_MOBILE: 2,
  SPRITE_HEIGHT_DESKTOP: 148,
  SPRITE_HEIGHT_TABLET: 118,
  SPRITE_HEIGHT_MOBILE: 100,

  // Calm, non-spammy cooldowns
  GLOBAL_COOLDOWN_MS: 10000,
  CHAR_COOLDOWN_MS: 24000,
  TYPE_SPEED_MS: 34,
  BUBBLE_HOLD_MS: 3400,
  IDLE_TIMEOUT_MS: 25000,
  BANTER_TIMEOUT_MS: 55000,
  FAST_SCROLL_PX_PER_MS: 3.0,
  CARD_HOVER_DWELL_MS: 1100,
  XO2_MIN_VIEW_MS: 2500,

  // Autonomous NPC life cycle (occasional, surprising visits — never frequent)
  NPC_MIN_STAY_MS: 7500,
  NPC_MAX_STAY_MS: 12000,
  DIRECTOR_MIN_GAP_MS: 35000,
  DIRECTOR_MAX_GAP_MS: 60000,

  // Echo Portal Cursor Ambush Event (opens portal directly beside resting cursor)
  CURSOR_HUNT_DWELL_MS: 2500,        // Cursor stays still/slow within radius for 2.5s
  CURSOR_HUNT_STILL_RADIUS_PX: 36,   // Max movement to still count as lingering
  CURSOR_HUNT_COOLDOWN_MS: 60000,    // At most once per 60s
  CURSOR_HUNT_CATCH_RADIUS_PX: 75,   // Distance at impact frame (05) for catch vs. dodge
  CURSOR_PORTAL_WIDTH_DESKTOP: 172,
  CURSOR_PORTAL_HEIGHT_DESKTOP: 185,
  CURSOR_PORTAL_WIDTH_MOBILE: 132,
  CURSOR_PORTAL_HEIGHT_MOBILE: 142,

  // Diablo-steals-Echo's-glasses cross-screen chase
  CHASE_DURATION_MS: 6800,
  CHASE_FRAME_MS: 145,

  BP_MOBILE: 768,
  BP_TABLET: 1280,
  STORAGE_KEY: "mascots-dismissed",

  characters: {
    butler: {
      name: "เซบาส",
      initial: "S",
      slot: "left",
      color: "#8A6220",
      defaultState: "idle",
      defaultXRatio: 0.08,
      xRange: [0.04, 0.18],
      states: {
        idle:     { framesDir: "assets/sprites/poses",         frames: 15, frameRange: [1, 1], fps: 1,   loop: true,  breathe: true },
        bow:      { framesDir: "assets/sprites/sebas-bow",     frames: 9,  fps: 5,   loop: false, hold: 1200 },
        point:    { framesDir: "assets/sprites/sebas-present", frames: 12, fps: 5.5, loop: false, hold: 1400 },
        angry:    { framesDir: "assets/sprites/poses",         frames: 15, frameRange: [4, 4], fps: 1,   loop: false, hold: 1800, fx: "shake" },
        facepalm: { framesDir: "assets/sprites/poses",         frames: 15, frameRange: [5, 5], fps: 1,   loop: false, hold: 1800 }
      }
    },
    demon: {
      name: "เดียโบ",
      initial: "D",
      slot: "right-outer",
      color: "#8E1B1B",
      defaultState: "present",
      defaultXRatio: 0.88,
      xRange: [0.74, 0.92],
      states: {
        present:      { framesDir: "assets/sprites/poses",      frames: 15, frameRange: [6, 6],   fps: 1, loop: true,  breathe: true },
        dramatic_bow: { framesDir: "assets/sprites/poses",      frames: 15, frameRange: [7, 7],   fps: 1, loop: false, hold: 1400 },
        hype:         { framesDir: "assets/sprites/poses",      frames: 15, frameRange: [8, 8],   fps: 1, loop: false, hold: 1400, fx: "jump" },
        sulk:         { framesDir: "assets/sprites/poses",      frames: 15, frameRange: [9, 9],   fps: 1, loop: true,  breathe: true },
        panic:        { framesDir: "assets/sprites/poses",      frames: 15, frameRange: [10, 10], fps: 1, loop: false, hold: 1800, fx: "shake" },
        run:          { framesDir: "assets/sprites/diablo-run", frames: 6,  fps: 7, loop: true }
      }
    },
    coolgirl: {
      name: "เอคโค่",
      initial: "E",
      slot: "right-inner",
      color: "#5F6B2E",
      defaultState: "idle",
      defaultXRatio: 0.72,
      xRange: [0.18, 0.82],
      states: {
        idle:           { framesDir: "assets/sprites/poses",      frames: 15, frameRange: [11, 11], fps: 1,   loop: true,  breathe: true },
        wave:           { framesDir: "assets/sprites/echo-hi",    frames: 12, fps: 4.5, loop: false, hold: 0, edgePeek: true, retreatAfter: true },
        adjust_glasses: { framesDir: "assets/sprites/poses",      frames: 15, frameRange: [12, 12], fps: 1,   loop: false, hold: 1200 },
        point:          { framesDir: "assets/sprites/poses",      frames: 15, frameRange: [13, 13], fps: 1,   loop: false, hold: 1400 },
        cheer:          { framesDir: "assets/sprites/poses",      frames: 15, frameRange: [14, 14], fps: 1,   loop: false, hold: 1300, fx: "jump" },
        sit_idle:       { framesDir: "assets/sprites/poses",      frames: 15, frameRange: [15, 15], fps: 1,   loop: true,  breathe: true },
        eat_cursor:     { framesDir: "assets/sprites/echo-eat",   frames: 10, fps: 4.5, loop: false, hold: 0 },
        chase:          { framesDir: "assets/sprites/echo-chase", frames: 6,  fps: 7,   loop: true }
      }
    }
  }
};
