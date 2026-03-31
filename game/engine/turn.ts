/**
 * Turn Manager for Game Flow
 * Handles turn sequence, card plays, and game progression
 */

import { AIEngine } from "./ai";
import { DeckEngine } from "./deck";
import { RuleEngine } from "./rules";
import type { Card, GameState, GameStatus, Player } from "./types";

export interface PlayCardResult {
  gameState: GameState;
  animations: string[];
  soundEffect: string;
  hapticFeedback: boolean;
  gameStatusUpdate: GameStatus;
}

export interface DrawCardResult {
  gameState: GameState;
  cardsDrawn: number;
  nextAction: "play" | "pass";
}

export class TurnManager {
  /**
   * Initialize game state
   */
  static initializeGame(
    players: Player[],
    enablePickThree: boolean = false,
  ): GameState {
    const deck = DeckEngine.createDeck();
    const { deck: remainingDeck, players: playersWithHands } =
      DeckEngine.dealInitialHands(deck, players, 3);

    return {
      gameId: this.generateGameId(),
      roundNumber: 1,
      currentPlayerIndex: 0,
      players: playersWithHands,
      deck: remainingDeck,
      discardPile: [],
      topCard: null,
      lastPlayedCard: null,
      gameStatus: "init",
      turnSequence: Array.from({ length: players.length }, (_, i) => i),
      directionClockwise: true,
    };
  }

  /**
   * Play a card
   */
  static playCard(
    gameState: GameState,
    playerIndex: number,
    card: Card,
    chosenShape?: string,
  ): PlayCardResult {
    const topCard = gameState.topCard;
    const animations: string[] = [];
    let soundEffect = "card_play";
    let hapticFeedback = true;

    // Validate move
    if (topCard && !DeckEngine.canPlayCard(card, topCard)) {
      throw new Error("Invalid card play");
    }

    // Remove card from hand
    const playerHand = gameState.players[playerIndex].hand;
    const cardIndex = playerHand.findIndex((c) => c.id === card.id);
    if (cardIndex === -1) {
      throw new Error("Card not in hand");
    }

    playerHand.splice(cardIndex, 1);

    // Update game state
    gameState.discardPile.push(card);
    gameState.topCard = card;
    gameState.lastPlayedCard = card;

    animations.push("card_play_animation");

    // Check for special card effects
    let gameStatus: GameStatus = "playing";

    if (card.number === 1) {
      soundEffect = "hold_on";
      animations.push("pulse_animation");
      // Player plays again - stay with same player
    } else if (card.number === 2) {
      soundEffect = "pick_two";
      animations.push("glow_animation");
      gameState = RuleEngine.applyCardEffect(gameState, playerIndex, card);
    } else if (card.number === 5) {
      soundEffect = "pick_three";
      animations.push("glow_animation");
      gameState = RuleEngine.applyCardEffect(gameState, playerIndex, card);
    } else if (card.number === 8) {
      soundEffect = "suspend";
      animations.push("glow_animation");
      gameState = RuleEngine.applyCardEffect(gameState, playerIndex, card);
    } else if (card.number === 14) {
      soundEffect = "general_market";
      animations.push("spread_animation");
      gameState = RuleEngine.applyCardEffect(gameState, playerIndex, card);
    } else if (card.number === 20 && card.isWhot) {
      soundEffect = "whot_card";
      animations.push("whot_animation");
      // Shape selection handled in UI
      if (chosenShape) {
        gameState.topCard.shape = chosenShape as any;
      }
    } else {
      // Regular card - move to next player
      gameState = RuleEngine.getNextPlayer(gameState, playerIndex);
    }

    // Check for round winner
    const winner = RuleEngine.checkWinner(gameState);
    if (winner !== null) {
      gameStatus = "checkup";
      gameState.players[winner].position = 1;
    }

    return {
      gameState,
      animations,
      soundEffect,
      hapticFeedback,
      gameStatusUpdate: gameStatus,
    };
  }

  /**
   * Draw cards when no playable card
   */
  static drawCards(
    gameState: GameState,
    playerIndex: number,
    count: number = 1,
  ): DrawCardResult {
    const maxAttempts = 4;
    let drawnCount = 0;

    for (let i = 0; i < maxAttempts && drawnCount < count; i++) {
      const result = DeckEngine.drawCard(gameState.deck, gameState.discardPile);
      gameState.deck = result.deck;
      gameState.players[playerIndex].hand.push(result.card);
      drawnCount++;

      // Check if drawn card is playable
      if (
        gameState.topCard &&
        DeckEngine.canPlayCard(result.card, gameState.topCard)
      ) {
        return {
          gameState,
          cardsDrawn: drawnCount,
          nextAction: "play",
        };
      }
    }

    // Couldn't draw playable card or exhausted draws
    gameState = RuleEngine.getNextPlayer(gameState, playerIndex);

    return {
      gameState,
      cardsDrawn: drawnCount,
      nextAction: "pass",
    };
  }

  /**
   * Start checkup phase (player emptied hand)
   */
  static startCheckup(gameState: GameState): GameState {
    gameState.gameStatus = "counting";

    // Calculate scores for remaining players
    const scores = RuleEngine.calculateScores(gameState);
    const maxScore = Math.max(...Array.from(scores.values()));

    // Mark eliminated players
    scores.forEach((score, playerId) => {
      if (score === maxScore) {
        const player = gameState.players.find((p) => p.id === playerId);
        if (player) {
          player.eliminated = true;
        }
      }
    });

    return gameState;
  }

  /**
   * Start new round
   */
  static startNewRound(gameState: GameState): GameState {
    // Check if game can continue
    if (!RuleEngine.canContinueGame(gameState)) {
      const winner = RuleEngine.getGameWinner(gameState);
      gameState.gameStatus = "finalWinner";
      return gameState;
    }

    // Prepare new round
    const alivePlayers = gameState.players.filter((p) => !p.eliminated);
    const freshDeck = DeckEngine.createDeck();
    const { deck, players } = DeckEngine.dealInitialHands(
      freshDeck,
      alivePlayers,
      3,
    );

    gameState.roundNumber++;
    gameState.players = players.map((p) => ({
      ...p,
      position: undefined,
    }));
    gameState.deck = deck;
    gameState.discardPile = [];
    gameState.topCard = null;
    gameState.lastPlayedCard = null;
    gameState.currentPlayerIndex = 0;
    gameState.gameStatus = "playing";

    return gameState;
  }

  /**
   * Get current player
   */
  static getCurrentPlayer(gameState: GameState): Player {
    return gameState.players[gameState.currentPlayerIndex];
  }

  /**
   * Get alive players count
   */
  static getAlivePlayersCount(gameState: GameState): number {
    return gameState.players.filter((p) => !p.eliminated).length;
  }

  /**
   * Get handValue of a player
   */
  static getPlayerHandValue(player: Player): number {
    return player.hand.reduce((sum, card) => sum + card.value, 0);
  }

  /**
   * Process AI turn
   */
  static processAITurn(gameState: GameState): PlayCardResult | DrawCardResult {
    const currentPlayer = this.getCurrentPlayer(gameState);

    if (!currentPlayer.isAI) {
      throw new Error("Not an AI player");
    }

    // Get AI move
    const cardToPlay = AIEngine.getAIMove(currentPlayer, gameState);

    if (cardToPlay === null) {
      // AI must draw
      return this.drawCards(gameState, gameState.currentPlayerIndex, 1);
    } else {
      // AI plays card
      return this.playCard(
        gameState,
        gameState.currentPlayerIndex,
        cardToPlay,
        cardToPlay.isWhot ? AIEngine.selectShape(currentPlayer) : undefined,
      );
    }
  }

  /**
   * Generate unique game ID
   */
  private static generateGameId(): string {
    return `game_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }
}
