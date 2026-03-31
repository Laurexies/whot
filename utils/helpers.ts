/**
 * Utility Functions
 */

import { Card, CardNumber, CardShape } from "@engine/types";

/**
 * Generate unique ID
 */
export function generateId(prefix: string = ""): string {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * Get card display name
 */
export function getCardName(card: Card): string {
  const numberNames: Record<CardNumber, string> = {
    1: "Ace",
    2: "Two",
    3: "Three",
    4: "Four",
    5: "Five",
    6: "Six",
    7: "Seven",
    8: "Eight",
    9: "Nine",
    10: "Ten",
    11: "Jack",
    12: "Queen",
    13: "King",
    14: "Market",
    20: "Whot",
  };

  return numberNames[card.number] || `Card ${card.number}`;
}

/**
 * Get shape emoji
 */
export function getShapeEmoji(shape: CardShape): string {
  const emojiMap: Record<CardShape, string> = {
    spade: "♠️",
    heart: "♥️",
    club: "♣️",
    diamond: "♦️",
    star: "⭐",
  };
  return emojiMap[shape];
}

/**
 * Format time duration
 */
export function formatDuration(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  if (minutes === 0) {
    return `${remainingSeconds}s`;
  }

  return `${minutes}m:${remainingSeconds.toString().padStart(2, "0")}s`;
}

/**
 * Format large numbers
 */
export function formatNumber(num: number): string {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + "M";
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + "K";
  }
  return num.toString();
}

/**
 * Shuffle array
 */
export function shuffle<T>(array: T[]): T[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Get random item from array
 */
export function randomItem<T>(array: T[]): T {
  return array[Math.floor(Math.random() * array.length)];
}

/**
 * Delay promise
 */
export function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Interpolate between values
 */
export function lerp(start: number, end: number, t: number): number {
  return start + (end - start) * t;
}

/**
 * Clamp value between min and max
 */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/**
 * Convert emoji to unicode
 */
export function emojiToUnicode(emoji: string): string {
  return emoji
    .split("")
    .map((char) => {
      const code = char.codePointAt(0);
      return code ? code.toString(16) : "";
    })
    .join("-");
}

/**
 * Check if string contains emoji
 */
export function containsEmoji(str: string): boolean {
  const emojiRegex =
    /(\u00d8[\u00b8-\u00bf]|[\u00f0-\u00f4][\u0080-\u00bf][\u0080-\u00bf][\u0080-\u00bf])/g;
  return emojiRegex.test(str);
}

/**
 * Validate displayName
 */
export function isValidDisplayName(name: string): boolean {
  // Max 8 characters including emojis
  return name.length > 0 && name.length <= 8;
}

/**
 * Create avatar from initial or emoji
 */
export function createAvatar(displayName: string): string {
  // Return first character if emoji, else capitalize first letter
  if (containsEmoji(displayName)) {
    return displayName.charAt(0);
  }
  return displayName.charAt(0).toUpperCase();
}

/**
 * Get initials from name
 */
export function getInitials(name: string): string {
  if (containsEmoji(name)) {
    return name.charAt(0);
  }

  const parts = name.split(" ");
  return (parts[0][0] + (parts[1]?.[0] ?? "")).toUpperCase().substring(0, 2);
}

/**
 * Convert milliseconds to time string
 */
export function msToTime(ms: number): string {
  const seconds = Math.floor(ms / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);

  if (hours > 0) {
    return `${hours}h ${minutes % 60}m`;
  }
  if (minutes > 0) {
    return `${minutes}m ${seconds % 60}s`;
  }
  return `${seconds}s`;
}

/**
 * Get readable position ordinal (1st, 2nd, 3rd, 4th)
 */
export function getOrdinal(num: number): string {
  const suffixes = ["th", "st", "nd", "rd"];
  const value = num % 100;
  return num + (suffixes[(value - 20) % 10] || suffixes[value] || suffixes[0]);
}
