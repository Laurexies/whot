/**
 * Game Rules Engine
 * Handles special card effects and game rule enforcement
 */

import {
    Card,
    GameState,
    Player
} from "./types";

export class RuleEngine {
  /**
   * Apply special card effects
   */
  static applyCardEffect(
    gameState: GameState,
    playingPlayerIndex: number,
    playedCard: Card,
  ): GameState {
    let updatedState = { ...gameState };

    switch (playedCard.number) {
      case 1: // Hold On - player plays again
        return this.applyHoldOn(updatedState, playingPlayerIndex);

      case 2: // Pick Two
        return this.applyPickTwo(updatedState, playingPlayerIndex);

      case 5: // Pick Three
        return this.applyPickThree(updatedState, playingPlayerIndex);

      case 8: // Suspend
        return this.applySuspend(updatedState, playingPlayerIndex);

      case 14: // General Market
        return this.applyGeneralMarket(updatedState);

      case 20: // Choose Shape (Whot)
        return updatedState; // Shape selection handled in UI

      default:
        return this.getNextPlayer(updatedState, playingPlayerIndex);
    }
  }

  /**
   * 1: Hold On - Current player plays again
   */
  private static applyHoldOn(
    gameState: GameState,
    playerIndex: number,
  ): GameState {
    // Player stays as current player, just apply next turn to them
    return gameState;
  }

  /**
   * 2: Pick Two - Next player picks 2 cards
   * Can be defended by playing same number (stacking allowed)
   */
  private static applyPickTwo(
    gameState: GameState,
    playerIndex: number,
  ): GameState {
    const nextPlayerIndex = this.getNextAlivePlayers(
      gameState,
      playerIndex,
    )?.[0];

    if (nextPlayerIndex !== undefined) {
      const drawResult = this.drawCardsForPlayer(gameState, nextPlayerIndex, 2);
      const updatedState = drawResult.gameState;

      return this.getNextPlayer(updatedState, nextPlayerIndex);
    }

    return gameState;
  }

  /**
   * 5: Pick Three - Next player picks 3 cards
   * Can be defended by playing same number or Pick Two
   */
  private static applyPickThree(
    gameState: GameState,
    playerIndex: number,
  ): GameState {
    const nextPlayerIndex = this.getNextAlivePlayers(
      gameState,
      playerIndex,
    )?.[0];

    if (nextPlayerIndex !== undefined) {
      const drawResult = this.drawCardsForPlayer(gameState, nextPlayerIndex, 3);
      const updatedState = drawResult.gameState;

      return this.getNextPlayer(updatedState, nextPlayerIndex);
    }

    return gameState;
  }

  /**
   * 8: Suspend - Next player is skipped
   */
  private static applySuspend(
    gameState: GameState,
    playerIndex: number,
  ): GameState {
    // Skip next alive player
    const alivePlayers = this.getNextAlivePlayers(gameState, playerIndex);
    if (alivePlayers && alivePlayers.length > 1) {
      // Return the player after the next one (skipping the next)
      return this.setCurrentPlayer(gameState, alivePlayers[1]);
    }

    return gameState;
  }

  /**
   * 14: General Market - All waiting players pick from market
   * This is complex and handled differently
   */
  private static applyGeneralMarket(gameState: GameState): GameState {
    // Mark game for market phase
    return gameState;
  }

  /**
   * Get next alive player indices
   */
  private static getNextAlivePlayers(
    gameState: GameState,
    currentPlayerIndex: number,
  ): number[] {
    const alive: number[] = [];
    let searchIndex = (currentPlayerIndex + 1) % gameState.players.length;
    let checked = 0;

    while (checked < gameState.players.length) {
      if (!gameState.players[searchIndex].eliminated) {
        alive.push(searchIndex);
        if (alive.length === 2) break; // Get next 2 alive players
      }
      searchIndex = (searchIndex + 1) % gameState.players.length;
      checked++;
    }

    return alive;
  }

  /**
   * Get next player in turn order
   */
  static getNextPlayer(
    gameState: GameState,
    currentPlayerIndex: number,
  ): GameState {
    const alivePlayers = this.getNextAlivePlayers(
      gameState,
      currentPlayerIndex,
    );

    if (alivePlayers.length === 0) {
      return gameState; // Game over
    }

    return this.setCurrentPlayer(gameState, alivePlayers[0]);
  }

  /**
   * Set current player
   */
  private static setCurrentPlayer(
    gameState: GameState,
    playerIndex: number,
  ): GameState {
    return {
      ...gameState,
      currentPlayerIndex: playerIndex,
    };
  }

  /**
   * Draw cards for a player
   */
  private static drawCardsForPlayer(
    gameState: GameState,
    playerIndex: number,
    count: number,
  ): { gameState: GameState; cardsDrawn: Card[] } {
    const cardsNeeded = Math.max(0, count - gameState.deck.length);

    if (cardsNeeded > 0 && gameState.discardPile.length > 1) {
      // Reshuffle discard pile
      const shuffledDiscard = gameState.discardPile
        .slice(0, -1)
        .sort(() => Math.random() - 0.5);
      gameState.deck.push(...shuffledDiscard);
      gameState.discardPile = [
        gameState.discardPile[gameState.discardPile.length - 1],
      ];
    }

    const cardsDrawn: Card[] = [];
    for (let i = 0; i < count && gameState.deck.length > 0; i++) {
      cardsDrawn.push(gameState.deck.shift()!);
    }

    // Add drawn cards to player's hand
    gameState.players[playerIndex].hand.push(...cardsDrawn);

    return { gameState, cardsDrawn };
  }

  /**
   * Check if a player has won (emptied hand)
   */
  static checkWinner(gameState: GameState): number | null {
    for (let i = 0; i < gameState.players.length; i++) {
      if (
        gameState.players[i].hand.length === 0 &&
        !gameState.players[i].eliminated
      ) {
        return i;
      }
    }
    return null;
  }

  /**
   * Calculate total score for all remaining players
   */
  static calculateScores(gameState: GameState): Map<string, number> {
    const scores = new Map<string, number>();

    gameState.players.forEach((player) => {
      if (!player.eliminated) {
        const score = player.hand.reduce((sum, card) => sum + card.value, 0);
        scores.set(player.id, score);
      }
    });

    return scores;
  }

  /**
   * Determine eliminated players based on highest score
   */
  static determineEliminated(scores: Map<string, number>): string[] {
    const maxScore = Math.max(...Array.from(scores.values()));
    const eliminated: string[] = [];

    scores.forEach((score, playerId) => {
      if (score === maxScore) {
        eliminated.push(playerId);
      }
    });

    return eliminated;
  }

  /**
   * Check if game can proceed to next round
   */
  static canContinueGame(gameState: GameState): boolean {
    const alivePlayers = gameState.players.filter((p) => !p.eliminated);
    return alivePlayers.length >= 2;
  }

  /**
   * Get game winner
   */
  static getGameWinner(gameState: GameState): Player | null {
    const alivePlayers = gameState.players.filter((p) => !p.eliminated);

    if (alivePlayers.length === 1) {
      return alivePlayers[0];
    }

    return null;
  }

  /**
   * Check if defense is valid (for Pick 2, Pick 5)
   */
  static isValidDefense(playedCard: Card, defenseCard: Card): boolean {
    // Can only defend with same number or another Pick card
    return (
      playedCard.number === defenseCard.number ||
      (playedCard.number === 2 && defenseCard.number === 2) ||
      (playedCard.number === 5 &&
        (defenseCard.number === 5 || defenseCard.number === 2)) ||
      (playedCard.number === 2 && defenseCard.number === 5)
    );
  }
}
