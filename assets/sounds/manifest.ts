/**
 * Sound Assets Manifest
 * Lists all sound effects used in the game
 *
 * Note: Placeholder file. Actual MP3/WAV files should be added to assets/sounds/
 *
 * To add sounds:
 * 1. Convert audio to MP3 format (44.1kHz, mono)
 * 2. Place in assets/sounds/
 * 3. System will automatically load them
 *
 * Required sound files:
 */

export const SOUND_MANIFEST = {
  // Card actions
  card_play: "Card play sound effect",
  card_draw: "Card draw sound effect",

  // Special cards
  hold_on: "Hold On (1) - Short beep",
  pick_two: "Pick Two (2) - Double beep",
  pick_three: "Pick Three (5) - Triple beep",
  suspend: "Suspension (8) - Whoosh sound",
  general_market: "General Market (14) - Coin drop",
  whot_card: "Whot wildcard - Special sound",

  // Game states
  game_start: "Game started - Fanfare",
  round_win: "Round winner - Celebration",
  checkup: "Checkup phase - Bell ding",
  elimination: "Player eliminated - Buzzer",
  game_win: "Game winner - Victory theme",

  // UI
  ui_click: "UI button click - Soft beep",
  tick: "Counting tick - Quick beep",
};

/**
 * Fallback to system sounds if files not found
 */
export const FALLBACK_SOUNDS = {
  beep: true,
  notification: true,
  success: true,
};
