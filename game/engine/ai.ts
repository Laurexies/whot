/**
 * AI Engine for Whot Card Game
 * Implements beginner and hard difficulty AI players
 */

import { DeckEngine } from "./deck";
import { RuleEngine } from "./rules";
import type { Card, GameState, Player } from "./types";

export class AIEngine {
  /**
   * Get AI player move
   */
  static getAIMove(player: Player, gameState: GameState): Card | null {
    if (player.difficulty === "hard") {
      return this.getHardAIMove(player, gameState);
    } else {
      return this.getBeginnerAIMove(player, gameState);
    }
  }

  /**
   * Beginner AI: Random move with basic rule matching
   */
  private static getBeginnerAIMove(
    player: Player,
    gameState: GameState,
  ): Card | null {
    if (!gameState.topCard) {
      // First move of round, play random card
      return player.hand.length > 0
        ? player.hand[Math.floor(Math.random() * player.hand.length)]
        : null;
    }

    // Get playable cards
    const playableCards = DeckEngine.getPlayableCards(
      player.hand,
      gameState.topCard,
    );

    if (playableCards.length === 0) {
      return null; // Must draw
    }

    // Random selection from playable cards
    return playableCards[Math.floor(Math.random() * playableCards.length)];
  }

  /**
   * Hard AI: Strategic decision making
   */
  private static getHardAIMove(
    player: Player,
    gameState: GameState,
  ): Card | null {
    if (!gameState.topCard) {
      // First move: prefer special cards
      return this.selectFirstCard(player.hand);
    }

    const playableCards = DeckEngine.getPlayableCards(
      player.hand,
      gameState.topCard,
    );

    if (playableCards.length === 0) {
      return null; // Must draw
    }

    // Strategic selection
    return this.selectBestCard(playableCards, player, gameState);
  }

  /**
   * Select first card strategically
   */
  private static selectFirstCard(hand: Card[]): Card {
    // Prefer special cards: 20, 14, 8, 5, 2, 1
    const specialPriority = [20, 14, 8, 5, 2, 1];

    for (const priority of specialPriority) {
      const card = hand.find((c) => c.number === priority);
      if (card) return card;
    }

    // If no special cards, play lowest value card to preserve options
    return hand.reduce((min, card) => (card.value < min.value ? card : min));
  }

  /**
   * Select best card based on strategy
   */
  private static selectBestCard(
    playableCards: Card[],
    player: Player,
    gameState: GameState,
  ): Card {
    const topCard = gameState.topCard!;

    // Priority 1: Play Whot card strategically when hand is large
    if (player.hand.length > 4) {
      const whotCard = playableCards.find((c) => c.isWhot);
      if (whotCard) {
        return whotCard;
      }
    }

    // Priority 2: Play special cards to control flow
    const specialCards = playableCards.filter((card) =>
      [1, 2, 5, 8, 14, 20].includes(card.number),
    );

    if (specialCards.length > 0) {
      return this.selectFromSpecial(specialCards, player, gameState);
    }

    // Priority 3: Play highest-value non-special cards to reduce hand
    const highValueCards = playableCards.filter((c) => c.value >= 8);
    if (highValueCards.length > 0) {
      return highValueCards[Math.floor(Math.random() * highValueCards.length)];
    }

    // Priority 4: Play random from remaining playable
    return playableCards[Math.floor(Math.random() * playableCards.length)];
  }

  /**
   * Select from special cards
   */
  private static selectFromSpecial(
    specialCards: Card[],
    player: Player,
    gameState: GameState,
  ): Card {
    // If hand is small (almost won), play finishing card
    if (player.hand.length <= 2) {
      return specialCards[Math.floor(Math.random() * specialCards.length)];
    }

    // If hand is large and have Pick cards, play them
    const pickCards = specialCards.filter((c) => [2, 5].includes(c.number));
    if (pickCards.length > 0) {
      return pickCards[0];
    }

    // Play Hold On to extend turn
    const holdOn = specialCards.find((c) => c.number === 1);
    if (holdOn) {
      return holdOn;
    }

    // default to random special
    return specialCards[Math.floor(Math.random() * specialCards.length)];
  }

  /**
   * Decide whether to defend against Pick 2/5
   */
  static shouldDefend(player: Player, attackCard: Card): boolean {
    // Defend if have matching cards
    const defendCards = player.hand.filter(
      (card) =>
        card.number === attackCard.number ||
        (attackCard.number === 2 && card.number === 2) ||
        (attackCard.number === 5 && (card.number === 5 || card.number === 2)),
    );

    if (defendCards.length === 0) {
      return false; // Can't defend
    }

    // Hard AI: defend if have good cards or large hand
    if (player.difficulty === "hard") {
      return player.hand.length > 2 || defendCards.length > 1;
    }

    // Beginner AI: defend 50% of time
    return Math.random() > 0.5;
  }

  /**
   * Get defense card
   */
  static getDefenseCard(player: Player, attackCard: Card): Card | null {
    const defendCards = player.hand.filter((card) =>
      RuleEngine.isValidDefense(attackCard, card),
    );

    if (defendCards.length === 0) {
      return null;
    }

    if (player.difficulty === "hard") {
      // Hard AI: prefer same number
      return (
        defendCards.find((c) => c.number === attackCard.number) ||
        defendCards[0]
      );
    }

    // Beginner: random
    return defendCards[Math.floor(Math.random() * defendCards.length)];
  }

  /**
   * Select shape for Whot card (20)
   */
  static selectShape(player: Player): string {
    const shapes = ["spade", "club", "heart", "diamond"];

    if (player.difficulty === "hard") {
      // Hard AI: select shape that has most cards in hand
      const shapeCount = new Map<string, number>();

      player.hand.forEach((card) => {
        const count = shapeCount.get(card.shape) || 0;
        shapeCount.set(card.shape, count + 1);
      });

      let bestShape = shapes[0];
      let maxCount = 0;

      shapeCount.forEach((count, shape) => {
        if (count > maxCount) {
          maxCount = count;
          bestShape = shape;
        }
      });

      return bestShape;
    }

    // Beginner: random shape
    return shapes[Math.floor(Math.random() * shapes.length)];
  }

  /**
   * Calculate hand strength (1-10)
   */
  static evaluateHandStrength(hand: Card[]): number {
    if (hand.length === 0) return 10; // Won!
    if (hand.length === 1) return 9;
    if (hand.length === 2) return 8;
    if (hand.length >= 10) return 1; // Very weak

    // Consider special cards
    const specialCount = hand.filter((c) =>
      [1, 2, 5, 8, 14, 20].includes(c.number),
    ).length;

    const baseScore = Math.max(1, 10 - Math.floor(hand.length / 2));
    const specialBonus = specialCount * 0.5;

    return Math.min(10, Math.max(1, baseScore + specialBonus));
  }
}
