import { Timer, Footprints } from 'lucide-react';
import { useGameStore } from '@/store/useGameStore';
import { useGameTimer } from '@/hooks/useGameTimer';

export function StatusBar() {
  const moves = useGameStore((state) => state.moves);
  const { formattedTime } = useGameTimer();

  return (
    <div className="flex gap-4 md:gap-6 justify-center">
      <div className="flex items-center gap-2 px-4 py-2 md:px-6 md:py-3 bg-white rounded-2xl shadow-md">
        <Footprints className="w-5 h-5 md:w-6 md:h-6 text-orange-500" />
        <div className="flex flex-col">
          <span className="text-xs text-gray-500">步数</span>
          <span className="text-lg md:text-xl font-bold text-gray-800">{moves}</span>
        </div>
      </div>

      <div className="flex items-center gap-2 px-4 py-2 md:px-6 md:py-3 bg-white rounded-2xl shadow-md">
        <Timer className="w-5 h-5 md:w-6 md:h-6 text-orange-500" />
        <div className="flex flex-col">
          <span className="text-xs text-gray-500">用时</span>
          <span className="text-lg md:text-xl font-bold text-gray-800">{formattedTime}</span>
        </div>
      </div>
    </div>
  );
}
