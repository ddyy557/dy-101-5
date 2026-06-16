import { Calendar, Clock, Footprints, CheckCircle, Play } from 'lucide-react';
import { useDailyChallenge } from '@/store/useGameStore';
import { formatTime } from '@/utils/challenge';
import { getDailySeed } from '@/utils/shuffle';

interface DailyChallengeProps {
  onStart: () => void;
}

export function DailyChallenge({ onStart }: DailyChallengeProps) {
  const { hasPlayedToday, todayResult } = useDailyChallenge();

  return (
    <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-4 border-2 border-purple-100">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-pink-500 rounded-xl flex items-center justify-center">
          <Calendar className="w-5 h-5 text-white" />
        </div>
        <div>
          <h3 className="font-bold text-gray-800">每日挑战</h3>
          <p className="text-xs text-gray-500">种子编号: #{getDailySeed()}</p>
        </div>
        {hasPlayedToday && (
          <div className="ml-auto flex items-center gap-1 text-green-500">
            <CheckCircle className="w-5 h-5" />
            <span className="text-sm font-semibold">已完成</span>
          </div>
        )}
      </div>

      {todayResult && hasPlayedToday ? (
        <div className="flex gap-4 mb-3">
          <div className="flex items-center gap-1 text-orange-500">
            <Footprints className="w-4 h-4" />
            <span className="font-semibold">{todayResult.moves} 步</span>
          </div>
          <div className="flex items-center gap-1 text-rose-500">
            <Clock className="w-4 h-4" />
            <span className="font-semibold">{formatTime(todayResult.time)}</span>
          </div>
        </div>
      ) : (
        <p className="text-sm text-gray-500 mb-3">
          每天一副固定牌局，看看今天谁能最快完成！
        </p>
      )}

      <button
        onClick={onStart}
        className="w-full py-2 px-4 bg-gradient-to-r from-purple-400 to-pink-500 text-white font-semibold rounded-xl shadow-md hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2"
      >
        <Play className="w-4 h-4" />
        {hasPlayedToday ? '再玩一次' : '开始挑战'}
      </button>
    </div>
  );
}
