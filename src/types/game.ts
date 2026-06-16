export type Difficulty = 'easy' | 'medium' | 'hard';

export type GameMode = 'normal' | 'challenge' | 'daily';

export interface Card {
  id: number;
  emoji: string;
  isFlipped: boolean;
  isMatched: boolean;
}

export interface LeaderboardRecord {
  id: string;
  playerName: string;
  moves: number;
  time: number;
  difficulty: Difficulty;
  timestamp: number;
}

export interface ChallengeData {
  seed: number;
  difficulty: Difficulty;
  challengerName: string;
  challengerMoves: number;
  challengerTime: number;
  timestamp: number;
}

export interface GameState {
  cards: Card[];
  flippedCards: number[];
  moves: number;
  isGameStarted: boolean;
  isGameComplete: boolean;
  startTime: number | null;
  elapsedTime: number;
  difficulty: Difficulty;
  seed: number | null;
  gameMode: GameMode;
  playerName: string;
}

export interface GameActions {
  initializeGame: (difficulty?: Difficulty, seed?: number, gameMode?: GameMode) => void;
  flipCard: (id: number) => void;
  checkMatch: () => void;
  resetGame: () => void;
  setElapsedTime: (time: number) => void;
  setDifficulty: (difficulty: Difficulty) => void;
  setPlayerName: (name: string) => void;
  saveToLeaderboard: () => void;
}

export interface LeaderboardState {
  records: LeaderboardRecord[];
  addRecord: (record: Omit<LeaderboardRecord, 'id' | 'timestamp'>) => void;
  getRecords: (difficulty: Difficulty, sortBy?: 'moves' | 'time') => LeaderboardRecord[];
}

export interface DailyChallengeState {
  todaySeed: number;
  hasPlayedToday: boolean;
  bestMoves: number | null;
  bestTime: number | null;
  setDailyResult: (moves: number, time: number) => void;
  checkDailyStatus: () => void;
}
