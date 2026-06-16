export function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function seededRandom(seed: number): () => number {
  let s = seed;
  return function () {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

export function seededShuffle<T>(array: T[], seed: number): T[] {
  const shuffled = [...array];
  const random = seededRandom(seed);
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export function generateSeed(): number {
  return Math.floor(Math.random() * 1000000);
}

export function getDailySeed(): number {
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth() + 1;
  const day = today.getDate();
  return year * 10000 + month * 100 + day;
}

export const EMOJIS = [
  '🐱',
  '🐶',
  '🐼',
  '🦊',
  '🐸',
  '🦁',
  '🐵',
  '🐰',
  '🦄',
  '🐲',
  '🦋',
  '🐙',
];

export const DIFFICULTY_CONFIG = {
  easy: { pairs: 4, gridCols: 4, name: '简单' },
  medium: { pairs: 6, gridCols: 4, name: '中等' },
  hard: { pairs: 8, gridCols: 4, name: '困难' },
};
