/**
 * Audio System for Whot Game
 * Handles sound effects and announcements
 */

import { Audio } from "expo-av";
import * as Haptics from "expo-haptics";

export type SoundEffect =
  | "card_play"
  | "hold_on"
  | "pick_two"
  | "pick_three"
  | "suspend"
  | "general_market"
  | "whot_card"
  | "card_draw"
  | "game_start"
  | "round_win"
  | "checkup"
  | "elimination"
  | "game_win"
  | "ui_click"
  | "tick";

export type HapticPattern =
  | "light"
  | "medium"
  | "heavy"
  | "success"
  | "warning"
  | "error"
  | "cardPlay"
  | "cardDraw"
  | "elimination";

export class AudioSystem {
  private static soundFiles: Record<SoundEffect, string> = {
    card_play: "assets/sounds/card_play.mp3",
    hold_on: "assets/sounds/hold_on.mp3",
    pick_two: "assets/sounds/pick_two.mp3",
    pick_three: "assets/sounds/pick_three.mp3",
    suspend: "assets/sounds/suspend.mp3",
    general_market: "assets/sounds/general_market.mp3",
    whot_card: "assets/sounds/whot_card.mp3",
    card_draw: "assets/sounds/card_draw.mp3",
    game_start: "assets/sounds/game_start.mp3",
    round_win: "assets/sounds/round_win.mp3",
    checkup: "assets/sounds/checkup.mp3",
    elimination: "assets/sounds/elimination.mp3",
    game_win: "assets/sounds/game_win.mp3",
    ui_click: "assets/sounds/ui_click.mp3",
    tick: "assets/sounds/tick.mp3",
  };

  private static soundInstances: Map<SoundEffect, Audio.Sound> = new Map();
  private static enabled = true;
  private static isMuted = false;

  /**
   * Initialize audio system
   */
  static async init() {
    try {
      await Audio.setAudioModeAsync({
        playsInSilentModeIOS: true,
        staysActiveInBackground: false,
        shouldDuckAndroid: true,
      });
    } catch (error) {
      console.error("Failed to initialize audio:", error);
    }
  }

  /**
   * Load all sound effects
   */
  static async loadSounds() {
    if (!this.enabled) return;

    try {
      for (const [key, path] of Object.entries(this.soundFiles)) {
        try {
          const { sound } = await Audio.Sound.createAsync(require(path));
          this.soundInstances.set(key as SoundEffect, sound);
        } catch (error) {
          console.log(`Failed to load sound: ${key}`);
          // Continue loading other sounds
        }
      }
    } catch (error) {
      console.error("Error loading sounds:", error);
    }
  }

  /**
   * Play a sound effect
   */
  static async playSound(effect: SoundEffect) {
    if (!this.enabled || this.isMuted) return;

    try {
      const sound = this.soundInstances.get(effect);
      if (sound) {
        // Reset and play
        await sound.setPositionAsync(0);
        await sound.playAsync();
      }
    } catch (error) {
      console.error(`Error playing sound ${effect}:`, error);
    }
  }

  /**
   * Stop all sounds
   */
  static async stopAll() {
    try {
      for (const sound of this.soundInstances.values()) {
        await sound.stopAsync();
      }
    } catch (error) {
      console.error("Error stopping sounds:", error);
    }
  }

  /**
   * Unload all sounds and cleanup
   */
  static async unloadSounds() {
    try {
      for (const sound of this.soundInstances.values()) {
        await sound.unloadAsync();
      }
      this.soundInstances.clear();
    } catch (error) {
      console.error("Error unloading sounds:", error);
    }
  }

  /**
   * Set mute state
   */
  static setMute(muted: boolean) {
    this.isMuted = muted;
  }

  /**
   * Check if audio is enabled
   */
  static isEnabled() {
    return this.enabled && !this.isMuted;
  }

  /**
   * Enable/disable audio
   */
  static setEnabled(enabled: boolean) {
    this.enabled = enabled;
  }
}

/**
 * Haptic Feedback System
 */
export class HapticSystem {
  private static enabled = true;

  /**
   * Trigger haptic feedback
   */
  static async trigger(pattern: HapticPattern) {
    if (!this.enabled) return;

    try {
      switch (pattern) {
        case "light":
          await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
          break;
        case "medium":
          await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
          break;
        case "heavy":
          await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
          break;
        case "success":
          await Haptics.notificationAsync(
            Haptics.NotificationFeedbackType.Success,
          );
          break;
        case "warning":
          await Haptics.notificationAsync(
            Haptics.NotificationFeedbackType.Warning,
          );
          break;
        case "error":
          await Haptics.notificationAsync(
            Haptics.NotificationFeedbackType.Error,
          );
          break;
        case "cardPlay":
          // Double light tap
          await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
          setTimeout(
            () => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light),
            50,
          );
          break;
        case "cardDraw":
          // Single medium
          await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
          break;
        case "elimination":
          // Triple heavy
          await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
          setTimeout(
            () => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy),
            100,
          );
          setTimeout(
            () => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy),
            200,
          );
          break;
      }
    } catch (error) {
      // Silently fail - haptics might not be available
      console.debug("Haptic feedback not available:", error);
    }
  }

  /**
   * Enable/disable haptics
   */
  static setEnabled(enabled: boolean) {
    this.enabled = enabled;
  }

  /**
   * Check if haptics enabled
   */
  static isEnabled() {
    return this.enabled;
  }

  /**
   * Select for UI
   */
  static async select() {
    await this.trigger("light");
  }

  /**
   * Success feedback
   */
  static async success() {
    await this.trigger("success");
  }

  /**
   * Error feedback
   */
  static async error() {
    await this.trigger("error");
  }
}

/**
 * Combined Audio & Haptic Manager
 */
export class GameAudioManager {
  private soundEnabled = true;
  private hapticEnabled = true;

  constructor() {}

  /**
   * Initialize audio/haptic system
   */
  async initialize() {
    await AudioSystem.init();
    await AudioSystem.loadSounds();
  }

  /**
   * Cleanup
   */
  async cleanup() {
    await AudioSystem.stopAll();
    await AudioSystem.unloadSounds();
  }

  /**
   * Play card effect with audio and haptics
   */
  async playCardEffect(cardNumber: number) {
    const soundMap: Record<number, SoundEffect> = {
      1: "hold_on",
      2: "pick_two",
      5: "pick_three",
      8: "suspend",
      14: "general_market",
      20: "whot_card",
    };

    const sound = soundMap[cardNumber];
    if (sound) {
      await AudioSystem.playSound(sound);
      await HapticSystem.trigger("cardPlay");
    }
  }

  /**
   * Play card drawn
   */
  async playCardDraw() {
    await AudioSystem.playSound("card_draw");
    await HapticSystem.trigger("cardDraw");
  }

  /**
   * Play elimination
   */
  async playElimination() {
    await AudioSystem.playSound("elimination");
    await HapticSystem.trigger("elimination");
  }

  /**
   * Play game win
   */
  async playGameWin() {
    await AudioSystem.playSound("game_win");
    await HapticSystem.trigger("success");
  }

  /**
   * Set mute
   */
  setAudioEnabled(enabled: boolean) {
    this.soundEnabled = enabled;
    AudioSystem.setEnabled(enabled);
  }

  /**
   * Set haptic
   */
  setHapticEnabled(enabled: boolean) {
    this.hapticEnabled = enabled;
    HapticSystem.setEnabled(enabled);
  }
}
