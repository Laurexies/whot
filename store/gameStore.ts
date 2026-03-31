/**
 * Game Store - Zustand state management for game state
 */

import { TurnManager } from "@engine/turn";
import {
    Card,
    GameSettings,
    GameState,
    Player
} from "@engine/types";
import { create } from "zustand";

interface GameStoreState {
  // Game state
  gameState: GameState | null;
  settings: GameSettings;

  // Actions
  initializeGame: (players: Player[], settings: GameSettings) => void;
  playCard: (playerIndex: number, card: Card, chosenShape?: string) => void;
  drawCards: (playerIndex: number, count: number) => void;
  startCheckup: () => void;
  startNewRound: () => void;
  endGame: () => void;
  processAITurn: () => void;

  // Settings
  updateSettings: (settings: Partial<GameSettings>) => void;

  // Getters
  getCurrentPlayer: () => Player | null;
  getAlivePlayersCount: () => number;
  getPlayerHandValue: (playerId: string) => number;
  canPlayCard: (card: Card) => boolean;
}

export const useGameStore = create<GameStoreState>((set, get) => ({
  gameState: null,
  settings: {
    enablePickThree: false,
    aiDifficulty: "hard",
    soundEnabled: true,
    hapticEnabled: true,
    animationSpeed: "normal",
    playerCount: 4,
  },

  initializeGame: (players, settings) => {
    const gameState = TurnManager.initializeGame(
      players,
      settings.enablePickThree,
    );
    set({ gameState, settings });
  },

  playCard: (playerIndex, card, chosenShape) => {
    const { gameState } = get();
    if (!gameState) return;

    try {
      const result = TurnManager.playCard(
        gameState,
        playerIndex,
        card,
        chosenShape,
      );

      set({ gameState: result.gameState });

      // Store animation and sound info for UI to handle
      if (result.animations.length > 0) {
        // Animations will be handled by the game screen component
        console.log("Animations:", result.animations);
      }
    } catch (error) {
      console.error("Error playing card:", error);
    }
  },

  drawCards: (playerIndex, count) => {
    const { gameState } = get();
    if (!gameState) return;

    const result = TurnManager.drawCards(gameState, playerIndex, count);
    set({ gameState: result.gameState });
  },

  startCheckup: () => {
    const { gameState } = get();
    if (!gameState) return;

    const updatedState = TurnManager.startCheckup(gameState);
    set({ gameState: updatedState });
  },

  startNewRound: () => {
    const { gameState } = get();
    if (!gameState) return;

    const updatedState = TurnManager.startNewRound(gameState);
    set({ gameState: updatedState });
  },

  endGame: () => {
    set({ gameState: null });
  },

  processAITurn: () => {
    const { gameState } = get();
    if (!gameState) return;

    try {
      const result = TurnManager.processAITurn(gameState);
      set({ gameState: result.gameState });
    } catch (error) {
      console.error("Error processing AI turn:", error);
    }
  },

  updateSettings: (newSettings) => {
    set((state) => ({
      settings: { ...state.settings, ...newSettings },
    }));
  },

  getCurrentPlayer: () => {
    const { gameState } = get();
    if (!gameState) return null;
    return gameState.players[gameState.currentPlayerIndex];
  },

  getAlivePlayersCount: () => {
    const { gameState } = get();
    if (!gameState) return 0;
    return TurnManager.getAlivePlayersCount(gameState);
  },

  getPlayerHandValue: (playerId) => {
    const { gameState } = get();
    if (!gameState) return 0;

    const player = gameState.players.find((p) => p.id === playerId);
    if (!player) return 0;

    return TurnManager.getPlayerHandValue(player);
  },

  canPlayCard: (card) => {
    const { gameState } = get();
    if (!gameState || !gameState.topCard) return true;

    return true; // Will be validated in playCard
  },
}));
