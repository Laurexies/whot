/**
 * UI Store - Zustand for managing UI state, alerts, and animations
 */

import { create } from "zustand";

export interface Alert {
  id: string;
  message: string;
  type: "info" | "success" | "error" | "warning";
  duration?: number;
}

interface UIStoreState {
  // Alerts
  alerts: Alert[];
  showAlert: (message: string, type: Alert["type"], duration?: number) => void;
  dismissAlert: (id: string) => void;

  // Modal states
  showGameMenu: boolean;
  showSettings: boolean;
  showStatistics: boolean;
  setShowGameMenu: (show: boolean) => void;
  setShowSettings: (show: boolean) => void;
  setShowStatistics: (show: boolean) => void;

  // Loading state
  isLoading: boolean;
  setLoading: (loading: boolean) => void;

  // Game messages
  lastGameMessage: string;
  setGameMessage: (message: string) => void;
}

export const useUIStore = create<UIStoreState>((set, get) => ({
  // Alerts
  alerts: [],
  showAlert: (message, type, duration = 3000) => {
    const id = `alert_${Date.now()}`;
    const alert: Alert = { id, message, type, duration };

    set((state) => ({
      alerts: [...state.alerts, alert],
    }));

    if (duration > 0) {
      setTimeout(() => get().dismissAlert(id), duration);
    }
  },

  dismissAlert: (id) => {
    set((state) => ({
      alerts: state.alerts.filter((a) => a.id !== id),
    }));
  },

  // Modal states
  showGameMenu: false,
  showSettings: false,
  showStatistics: false,
  setShowGameMenu: (show) => set({ showGameMenu: show }),
  setShowSettings: (show) => set({ showSettings: show }),
  setShowStatistics: (show) => set({ showStatistics: show }),

  // Loading
  isLoading: false,
  setLoading: (loading) => set({ isLoading: loading }),

  // Game messages
  lastGameMessage: "",
  setGameMessage: (message) => set({ lastGameMessage: message }),
}));
