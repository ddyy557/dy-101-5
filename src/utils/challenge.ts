import { ChallengeData, Difficulty } from '@/types/game';

function encodeToBase64(str: string): string {
  return btoa(encodeURIComponent(str))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
}

function decodeFromBase64(str: string): string {
  let encoded = str.replace(/-/g, '+').replace(/_/g, '/');
  while (encoded.length % 4) {
    encoded += '=';
  }
  try {
    return decodeURIComponent(atob(encoded));
  } catch {
    throw new Error('无效的挑战码');
  }
}

export function generateChallengeCode(
  seed: number,
  difficulty: Difficulty,
  challengerName: string,
  challengerMoves: number,
  challengerTime: number
): string {
  const data: ChallengeData = {
    seed,
    difficulty,
    challengerName,
    challengerMoves,
    challengerTime,
    timestamp: Date.now(),
  };
  const jsonStr = JSON.stringify(data);
  return encodeToBase64(jsonStr);
}

export function parseChallengeCode(code: string): ChallengeData {
  try {
    const jsonStr = decodeFromBase64(code);
    const data = JSON.parse(jsonStr) as ChallengeData;
    
    if (!data.seed || !data.difficulty || !data.challengerName) {
      throw new Error('挑战码数据不完整');
    }
    
    if (!['easy', 'medium', 'hard'].includes(data.difficulty)) {
      throw new Error('无效的难度设置');
    }
    
    return data;
  } catch (e) {
    throw new Error(e instanceof Error ? e.message : '无效的挑战码');
  }
}

export function generateChallengeLink(code: string): string {
  const baseUrl = window.location.origin + window.location.pathname;
  return `${baseUrl}#/challenge?code=${code}`;
}

export function copyToClipboard(text: string): Promise<void> {
  return navigator.clipboard.writeText(text);
}

export function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}
