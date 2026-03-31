/**
 * Multiplayer Store - Zustand for managing multiplayer game state
 */

import { create } from "zustand";

export interface RemotePlayer {
  id: string;
  name: string;
  avatar: string;
  ipAddress?: string;
  connected: boolean;
}

export interface MultiplayerGameState {
  isHost: boolean;
  hostId?: string;
  roomCode?: string;
  players: RemotePlayer[];
  gameStarted: boolean;
  isConnecting: boolean;
}

interface MultiplayerStoreState {
  // Connection
  multiplayerGame: MultiplayerGameState;

  // Actions
  createRoom: (roomCode: string) => void;
  joinRoom: (hostId: string, roomCode: string) => void;
  addPlayer: (player: RemotePlayer) => void;
  removePlayer: (playerId: string) => void;
  updatePlayerStatus: (playerId: string, connected: boolean) => void;
  startGame: () => void;
  endMultiplayerGame: () => void;

  // Getters
  getConnectedPlayersCount: () => number;
  getRemotePlayers: () => RemotePlayer[];
  isReady: () => boolean;
}

const defaultMultiplayerState: MultiplayerGameState = {
  isHost: false,
  players: [],
  gameStarted: false,
  isConnecting: false,
};

export const useMultiplayerStore = create<MultiplayerStoreState>(
  (set, get) => ({
    multiplayerGame: defaultMultiplayerState,

    createRoom: (roomCode) => {
      set((state) => ({
        multiplayerGame: {
          ...state.multiplayerGame,
          isHost: true,
          roomCode,
        },
      }));
    },

    joinRoom: (hostId, roomCode) => {
      set((state) => ({
        multiplayerGame: {
          ...state.multiplayerGame,
          hostId,
          roomCode,
          isConnecting: true,
        },
      }));
    },

    addPlayer: (player) => {
      set((state) => ({
        multiplayerGame: {
          ...state.multiplayerGame,
          players: [...state.multiplayerGame.players, player],
        },
      }));
    },

    removePlayer: (playerId) => {
      set((state) => ({
        multiplayerGame: {
          ...state.multiplayerGame,
          players: state.multiplayerGame.players.filter(
            (p) => p.id !== playerId,
          ),
        },
      }));
    },

    updatePlayerStatus: (playerId, connected) => {
      set((state) => ({
        multiplayerGame: {
          ...state.multiplayerGame,
          players: state.multiplayerGame.players.map((p) =>
            p.id === playerId ? { ...p, connected } : p,
          ),
        },
      }));
    },

    startGame: () => {
      set((state) => ({
        multiplayerGame: {
          ...state.multiplayerGame,
          gameStarted: true,
          isConnecting: false,
        },
      }));
    },

    endMultiplayerGame: () => {
      set({ multiplayerGame: defaultMultiplayerState });
    },

    getConnectedPlayersCount: () => {
      return get().multiplayerGame.players.filter((p) => p.connected).length;
    },

    getRemotePlayers: () => {
      return get().multiplayerGame.players;
    },

    isReady: () => {
      const { multiplayerGame } = get();
      return (
        multiplayerGame.players.length >= 2 &&
        multiplayerGame.players.every((p) => p.connected)
      );
    },
  }),
);
