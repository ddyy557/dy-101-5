import { create } from 'zustand';
import { Card, GameState, GameActions, Difficulty, GameMode } from '@/types/game';
import { shuffleArray, seededShuffle, EMOJIS, DIFFICULTY_CONFIG, generateSeed } from '@/utils/shuffle';
import { addLeaderboardRecord, saveDailyChallengeResult, hasPlayedDailyChallenge, getDailyChallengeResult, getPlayerName, savePlayerName } from '@/utils/storage';

type Store = GameState & GameActions;

const createCards = (difficulty: Difficulty, seed?: number): Card[] => {
  const config = DIFFICULTY_CONFIG[difficulty];
  const selectedEmojis = EMOJIS.slice(0, config.pairs);
  const pairedEmojis = [...selectedEmojis, ...selectedEmojis];
  const shuffled = seed !== undefined 
    ? seededShuffle(pairedEmojis, seed) 
    : shuffleArray(pairedEmojis);
  return shuffled.map((emoji, index) => ({
    id: index,
    emoji,
    isFlipped: false,
    isMatched: false,
  }));
};

export const useGameStore = create<Store>((set, get) => ({
  cards: [],
  flippedCards: [],
  moves: 0,
  isGameStarted: false,
  isGameComplete: false,
  startTime: null,
  elapsedTime: 0,
  difficulty: 'easy',
  seed: null,
  gameMode: 'normal',
  playerName: getPlayerName(),

  initializeGame: (difficulty?: Difficulty, seed?: number, gameMode: GameMode = 'normal') => {
    const currentDifficulty = difficulty || get().difficulty;
    const currentSeed = seed ?? generateSeed();
    
    set({
      cards: createCards(currentDifficulty, seed),
      flippedCards: [],
      moves: 0,
      isGameStarted: false,
      isGameComplete: false,
      startTime: null,
      elapsedTime: 0,
      difficulty: currentDifficulty,
      seed: currentSeed,
      gameMode,
    });
  },

  flipCard: (id: number) => {
    const state = get();
    
    if (state.flippedCards.length >= 2) return;
    
    const card = state.cards.find((c) => c.id === id);
    if (!card || card.isFlipped || card.isMatched) return;

    const newCards = state.cards.map((c) =>
      c.id === id ? { ...c, isFlipped: true } : c
    );

    const newFlippedCards = [...state.flippedCards, id];
    const isFirstFlip = !state.isGameStarted;

    set({
      cards: newCards,
      flippedCards: newFlippedCards,
      isGameStarted: isFirstFlip ? true : state.isGameStarted,
      startTime: isFirstFlip ? Date.now() : state.startTime,
    });

    if (newFlippedCards.length === 2) {
      set((state) => ({ moves: state.moves + 1 }));
      setTimeout(() => {
        get().checkMatch();
      }, 1000);
    }
  },

  checkMatch: () => {
    const state = get();
    const [firstId, secondId] = state.flippedCards;
    const firstCard = state.cards.find((c) => c.id === firstId);
    const secondCard = state.cards.find((c) => c.id === secondId);

    if (!firstCard || !secondCard) return;

    const isMatch = firstCard.emoji === secondCard.emoji;

    const newCards = state.cards.map((c) => {
      if (c.id === firstId || c.id === secondId) {
        return isMatch
          ? { ...c, isMatched: true }
          : { ...c, isFlipped: false };
      }
      return c;
    });

    const allMatched = newCards.every((c) => c.isMatched);

    set({
      cards: newCards,
      flippedCards: [],
      isGameComplete: allMatched,
    });

    if (allMatched && state.startTime) {
      const elapsedTime = Math.floor((Date.now() - state.startTime) / 1000);
      set({ elapsedTime });
      
      if (state.gameMode === 'daily' && !hasPlayedDailyChallenge()) {
        saveDailyChallengeResult(get().moves, elapsedTime);
      }
    }
  },

  resetGame: () => {
    const state = get();
    get().initializeGame(state.difficulty, state.seed, state.gameMode);
  },

  setElapsedTime: (time: number) => {
    set({ elapsedTime: time });
  },

  setDifficulty: (difficulty: Difficulty) => {
    set({ difficulty });
  },

  setPlayerName: (name: string) => {
    set({ playerName: name });
    savePlayerName(name);
  },

  saveToLeaderboard: () => {
    const state = get();
    if (!state.isGameComplete || !state.playerName) return;
    
    addLeaderboardRecord({
      playerName: state.playerName,
      moves: state.moves,
      time: state.elapsedTime,
      difficulty: state.difficulty,
    });
  },
}));

export const useDailyChallenge = () => {
  return {
    hasPlayedToday: hasPlayedDailyChallenge(),
    todayResult: getDailyChallengeResult(),
  };
};
