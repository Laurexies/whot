/**
 * User Store - Zustand state management for user profile and stats
 */

import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export interface UserProfile {
  id: string;
  displayName: string;
  avatar: string; // emoji or image URI
  createdAt: number;
}

export interface UserStats {
  totalGamesPlayed: number;
  singleplayerWins: number;
  singleplayerLosses: number;
  multiplayerWins: number;
  multiplayerGamesPlayed: number;
  totalRoundsWon: number;
  totalRoundsEliminated: number;
  bestElimination: number; // position (1=winner, 2=2nd, etc)
}

interface UserStoreState {
  // Profile
  profile: UserProfile | null;
  stats: UserStats;
  isFirstLaunch: boolean;

  // Actions
  createProfile: (displayName: string, avatar: string) => void;
  updateProfile: (displayName: string, avatar: string) => void;
  getProfile: () => UserProfile | null;

  // Stats
  recordGameResult: (
    gameType: "singleplayer" | "multiplayer",
    isWin: boolean,
  ) => void;
  recordRoundResult: (eliminatedAt: number) => void;
  getStats: () => UserStats;
  resetStats: () => void;

  // App state
  setFirstLaunchComplete: () => void;
  clearProfile: () => void;
}

const defaultStats: UserStats = {
  totalGamesPlayed: 0,
  singleplayerWins: 0,
  singleplayerLosses: 0,
  multiplayerWins: 0,
  multiplayerGamesPlayed: 0,
  totalRoundsWon: 0,
  totalRoundsEliminated: 0,
  bestElimination: 999,
};

export const useUserStore = create<UserStoreState>()(
  persist(
    (set, get) => ({
      profile: null,
      stats: defaultStats,
      isFirstLaunch: true,

      createProfile: (displayName: string, avatar: string) => {
        const profile: UserProfile = {
          id: `user_${Date.now()}`,
          displayName,
          avatar,
          createdAt: Date.now(),
        };

        set({ profile, isFirstLaunch: false });
      },

      updateProfile: (displayName: string, avatar: string) => {
        set((state: UserStoreState) => ({
          profile: state.profile
            ? { ...state.profile, displayName, avatar }
            : null,
        }));
      },

      getProfile: () => {
        return get().profile;
      },

      recordGameResult: (gameType: string, isWin: boolean) => {
        set((state: UserStoreState) => {
          const newStats = { ...state.stats };
          newStats.totalGamesPlayed++;

          if (gameType === "singleplayer") {
            if (isWin) {
              newStats.singleplayerWins++;
            } else {
              newStats.singleplayerLosses++;
            }
          } else {
            newStats.multiplayerGamesPlayed++;
            if (isWin) {
              newStats.multiplayerWins++;
            }
          }

          return { stats: newStats };
        });
      },

      recordRoundResult: (eliminatedAt: number) => {
        set((state: UserStoreState) => {
          const newStats = { ...state.stats };

          if (eliminatedAt === 1) {
            newStats.totalRoundsWon++;
          }

          newStats.totalRoundsEliminated++;
          if (eliminatedAt < newStats.bestElimination) {
            newStats.bestElimination = eliminatedAt;
          }

          return { stats: newStats };
        });
      },

      getStats: () => {
        return get().stats;
      },

      resetStats: () => {
        set({ stats: defaultStats });
      },

      setFirstLaunchComplete: () => {
        set({ isFirstLaunch: false });
      },

      clearProfile: () => {
        set({
          profile: null,
          stats: defaultStats,
          isFirstLaunch: true,
        });
      },
    }),
    {
      name: "whot_user_store",
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
