import { useEffect, useRef } from 'react';
import { useGameStore } from '@/store/useGameStore';

export function useGameTimer() {
  const isGameStarted = useGameStore((state) => state.isGameStarted);
  const isGameComplete = useGameStore((state) => state.isGameComplete);
  const startTime = useGameStore((state) => state.startTime);
  const setElapsedTime = useGameStore((state) => state.setElapsedTime);
  const elapsedTime = useGameStore((state) => state.elapsedTime);

  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    if (isGameStarted && !isGameComplete && startTime) {
      intervalRef.current = window.setInterval(() => {
        const elapsed = Math.floor((Date.now() - startTime) / 1000);
        setElapsedTime(elapsed);
      }, 1000);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [isGameStarted, isGameComplete, startTime, setElapsedTime]);

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return {
    elapsedTime,
    formattedTime: formatTime(elapsedTime),
  };
}
