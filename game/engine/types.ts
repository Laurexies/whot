/**
 * Whot Card Game Type Definitions
 * Nigerian Whot card game rules implementation
 */

export type CardShape = "spade" | "club" | "heart" | "diamond" | "star"; // star = Whot card

export type CardNumber =
  | 1
  | 2
  | 3
  | 4
  | 5
  | 6
  | 7
  | 8
  | 9
  | 10
  | 11
  | 12
  | 13
  | 14
  | 20;

export interface Card {
  id: string; // unique card identifier
  number: CardNumber;
  shape: CardShape;
  value: number; // numeric value for scoring
  isWhot: boolean;
}

export interface Player {
  id: string;
  name: string;
  avatar: string; // emoji or image path
  isAI: boolean;
  difficulty?: "beginner" | "hard";
  hand: Card[];
  eliminated: boolean;
  totalScore: number; // cumulative score across rounds
  roundWins: number;
  position?: number; // 1st, 2nd, 3rd place in round
}

export interface GameState {
  gameId: string;
  roundNumber: number;
  currentPlayerIndex: number;
  players: Player[];
  deck: Card[];
  discardPile: Card[];
  topCard: Card | null;
  lastPlayedCard: Card | null;
  gameStatus: GameStatus;
  turnSequence: number[]; // indices of players in turn order
  directionClockwise: boolean;
}

export type GameStatus =
  | "setup"
  | "init"
  | "playing"
  | "checkup"
  | "counting"
  | "elimination"
  | "roundEnd"
  | "finalWinner"
  | "gameEnd";

export interface GameSettings {
  enablePickThree: boolean;
  aiDifficulty: "beginner" | "hard";
  soundEnabled: boolean;
  hapticEnabled: boolean;
  animationSpeed: "fast" | "normal";
  playerCount: number;
}

export type GameMode = "singleplayer" | "multiplayer";

export interface RoundResult {
  roundNumber: number;
  winner: Player;
  eliminated: Player[];
  scores: { playerId: string; score: number }[];
}

export interface SpecialCardEffect {
  cardNumber: CardNumber;
  name: string;
  description: string;
  effect: (
    gameState: GameState,
    playerIndex: number,
  ) => { gameState: GameState; actionNeeded?: string };
}

// Card value scoring
export enum CardScoring {
  Ace = 1,
  Two = 2,
  Three = 3,
  Four = 4,
  Five = 5,
  Six = 6,
  Seven = 7,
  Eight = 8,
  Nine = 9,
  Ten = 10,
  Eleven = 11,
  Twelve = 12,
  Thirteen = 13,
  Market = 14,
  Twenty = 20,
}

// Special card effects mapping
export const SPECIAL_CARDS = {
  1: { name: "Hold On", effect: "Current player plays again" },
  2: { name: "Pick Two", effect: "Next player picks 2 cards" },
  5: { name: "Pick Three", effect: "Next player picks 3 cards (optional)" },
  8: { name: "Suspension", effect: "Next player is suspended" },
  14: {
    name: "General Market",
    effect: "All waiting players pick from market",
  },
  20: { name: "Choose Shape", effect: "Player chooses next shape to play" },
} as const;
