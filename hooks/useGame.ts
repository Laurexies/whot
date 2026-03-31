/**
 * Custom React Hooks for Whot Game
 */

import { useGameStore } from "@store/gameStore";
import { useUserStore } from "@store/userStore";
import { GameAudioManager, HapticSystem } from "@utils/audio";
import { useEffect, useRef, useState } from "react";

/**
 * Hook for managing game audio
 */
export function useGameAudio() {
  const audioManagerRef = useRef<GameAudioManager | null>(null);

  useEffect(() => {
    const initAudio = async () => {
      audioManagerRef.current = new GameAudioManager();
      await audioManagerRef.current.initialize();
    };

    initAudio();

    return () => {
      audioManagerRef.current?.cleanup();
    };
  }, []);

  return audioManagerRef.current;
}

/**
 * Hook for managing haptics with game events
 */
export function useGameHaptics() {
  const onCardPlay = async () => {
    await HapticSystem.trigger("cardPlay");
  };

  const onCardDraw = async () => {
    await HapticSystem.trigger("cardDraw");
  };

  const onElimination = async () => {
    await HapticSystem.trigger("elimination");
  };

  const onSuccess = async () => {
    await HapticSystem.trigger("success");
  };

  const onError = async () => {
    await HapticSystem.trigger("error");
  };

  return {
    onCardPlay,
    onCardDraw,
    onElimination,
    onSuccess,
    onError,
  };
}

/**
 * Hook to track game state changes
 */
export function useGameState() {
  const gameState = useGameStore((state) => state.gameState);
  const [roundChanged, setRoundChanged] = useState(false);
  const [playerChanged, setPlayerChanged] = useState(false);
  const [statusChanged, setStatusChanged] = useState(false);

  useEffect(() => {
    if (!gameState) return;

    // Handle round changes
    setRoundChanged((prev) => true);
    setTimeout(() => setRoundChanged(false), 500);
  }, [gameState?.roundNumber]);

  useEffect(() => {
    if (!gameState) return;

    // Handle player turn changes
    setPlayerChanged((prev) => true);
    setTimeout(() => setPlayerChanged(false), 500);
  }, [gameState?.currentPlayerIndex]);

  useEffect(() => {
    if (!gameState) return;

    // Handle status changes
    setStatusChanged((prev) => true);
    setTimeout(() => setStatusChanged(false), 500);
  }, [gameState?.gameStatus]);

  return {
    gameState,
    roundChanged,
    playerChanged,
    statusChanged,
  };
}

/**
 * Hook for user profile
 */
export function useUserProfile() {
  const profile = useUserStore((state) => state.profile);
  const isFirstLaunch = useUserStore((state) => state.isFirstLaunch);
  const createProfile = useUserStore((state) => state.createProfile);
  const updateProfile = useUserStore((state) => state.updateProfile);

  const hasProfile = profile !== null && !isFirstLaunch;

  return {
    profile,
    isFirstLaunch,
    hasProfile,
    createProfile,
    updateProfile,
  };
}

/**
 * Hook for user statistics
 */
export function useUserStats() {
  const stats = useUserStore((state) => state.stats);
  const recordGameResult = useUserStore((state) => state.recordGameResult);
  const recordRoundResult = useUserStore((state) => state.recordRoundResult);

  return {
    stats,
    recordGameResult,
    recordRoundResult,
  };
}

/**
 * Hook for detecting when animations should play
 */
export function useAnimationTrigger(dependency: any) {
  const [shouldAnimate, setShouldAnimate] = useState(false);

  useEffect(() => {
    setShouldAnimate(true);
    const timer = setTimeout(() => setShouldAnimate(false), 600);
    return () => clearTimeout(timer);
  }, [dependency]);

  return shouldAnimate;
}

/**
 * Hook for countdown timer
 */
export function useCountdown(initialSeconds: number, autoStart = false) {
  const [seconds, setSeconds] = useState(initialSeconds);
  const [isActive, setIsActive] = useState(autoStart);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (!isActive) return;

    intervalRef.current = setInterval(() => {
      setSeconds((prev) => {
        if (prev <= 1) {
          setIsActive(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isActive]);

  const start = () => {
    setSeconds(initialSeconds);
    setIsActive(true);
  };

  const stop = () => setIsActive(false);
  const reset = () => {
    setIsActive(false);
    setSeconds(initialSeconds);
  };

  return { seconds, isActive, start, stop, reset };
}

/**
 * Hook for fade in/out animations
 */
export function useFadeIn(shouldFadeIn: boolean = true) {
  const [opacity, setOpacity] = useState(shouldFadeIn ? 0 : 1);

  useEffect(() => {
    const timer = setTimeout(() => setOpacity(shouldFadeIn ? 1 : 0), 10);
    return () => clearTimeout(timer);
  }, [shouldFadeIn]);

  return opacity;
}

/**
 * Hook for debouncing values
 */
export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(handler);
  }, [value, delay]);

  return debouncedValue;
}

/**
 * Hook for previous value
 */
export function usePrevious<T>(value: T): T | undefined {
  const ref = useRef<T>();

  useEffect(() => {
    ref.current = value;
  }, [value]);

  return ref.current;
}
