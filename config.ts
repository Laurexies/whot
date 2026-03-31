/**
 * App Configuration
 * Environment and feature flags
 */

export const APP_CONFIG = {
  // Game settings
  GAME: {
    MAX_PLAYERS: 6,
    MIN_PLAYERS: 2,
    DEFAULT_PLAYER_COUNT: 4,
    INITIAL_HAND_SIZE: 3,
    MAX_DISPLAY_NAME_LENGTH: 8,
  },

  // Animation settings
  ANIMATION: {
    CARD_PLAY_DURATION: 300,
    CARD_DEAL_DURATION: 200,
    CARD_FLIP_DURATION: 400,
    ELIMINATION_DURATION: 500,
    CONFETTI_DURATION: 3000,
  },

  // Game rules
  RULES: {
    ENABLE_PICK_THREE_BY_DEFAULT: true,
    ALLOW_STACKING_ON_PICK_CARDS: true,
    ALLOW_DEFENSE: true,
  },

  // Network
  NETWORK: {
    BROADCAST_PORT: 5555,
    CONNECTION_TIMEOUT: 5000,
    SYNC_INTERVAL: 100,
  },

  // Storage
  STORAGE: {
    PROFILE_KEY: "whot_profile",
    STATS_KEY: "whot_stats",
    SETTINGS_KEY: "whot_settings",
  },

  // Debugging
  DEBUG: {
    ENABLED: false,
    LOG_GAME_STATE: false,
    LOG_NETWORK: false,
  },
};

/**
 * Feature flags
 */
export const FEATURES = {
  MULTIPLAYER: false, // Disable until testing is complete
  SOUND_ENABLED: true,
  HAPTICS_ENABLED: true,
  ANIMATIONS_ENABLED: true,
  AUTO_SAVE: true,
};
