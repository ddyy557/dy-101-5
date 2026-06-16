import { LeaderboardRecord, Difficulty } from '@/types/game';

const LEADERBOARD_KEY = 'memory_game_leaderboard';
const DAILY_CHALLENGE_KEY = 'memory_game_daily_challenge';
const PLAYER_NAME_KEY = 'memory_game_player_name';

export function getLeaderboard(): LeaderboardRecord[] {
  try {
    const data = localStorage.getItem(LEADERBOARD_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function saveLeaderboard(records: LeaderboardRecord[]): void {
  try {
    localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(records));
  } catch {
    console.error('Failed to save leaderboard');
  }
}

export function addLeaderboardRecord(record: Omit<LeaderboardRecord, 'id' | 'timestamp'>): LeaderboardRecord {
  const records = getLeaderboard();
  const newRecord: LeaderboardRecord = {
    ...record,
    id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    timestamp: Date.now(),
  };
  records.push(newRecord);
  saveLeaderboard(records);
  return newRecord;
}

export function getLeaderboardByDifficulty(difficulty: Difficulty, sortBy: 'moves' | 'time' = 'moves'): LeaderboardRecord[] {
  const records = getLeaderboard().filter((r) => r.difficulty === difficulty);
  return records.sort((a, b) => {
    if (sortBy === 'moves') {
      return a.moves - b.moves || a.time - b.time;
    }
    return a.time - b.time || a.moves - b.moves;
  }).slice(0, 10);
}

export interface DailyChallengeResult {
  date: string;
  moves: number;
  time: number;
}

export function getDailyChallengeResult(): DailyChallengeResult | null {
  try {
    const data = localStorage.getItem(DAILY_CHALLENGE_KEY);
    return data ? JSON.parse(data) : null;
  } catch {
    return null;
  }
}

export function saveDailyChallengeResult(moves: number, time: number): void {
  const today = new Date().toISOString().split('T')[0];
  const result: DailyChallengeResult = { date: today, moves, time };
  try {
    localStorage.setItem(DAILY_CHALLENGE_KEY, JSON.stringify(result));
  } catch {
    console.error('Failed to save daily challenge result');
  }
}

export function hasPlayedDailyChallenge(): boolean {
  const result = getDailyChallengeResult();
  const today = new Date().toISOString().split('T')[0];
  return result?.date === today;
}

export function getPlayerName(): string {
  try {
    return localStorage.getItem(PLAYER_NAME_KEY) || '';
  } catch {
    return '';
  }
}

export function savePlayerName(name: string): void {
  try {
    localStorage.setItem(PLAYER_NAME_KEY, name);
  } catch {
    console.error('Failed to save player name');
  }
}
