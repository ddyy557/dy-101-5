import { useState } from 'react';
import { Trophy, Clock, Footprints, Medal, ArrowUpDown } from 'lucide-react';
import { Difficulty } from '@/types/game';
import { getLeaderboardByDifficulty } from '@/utils/storage';
import { formatTime } from '@/utils/challenge';
import { DIFFICULTY_CONFIG } from '@/utils/shuffle';

interface LeaderboardProps {
  compact?: boolean;
}

export function Leaderboard({ compact = false }: LeaderboardProps) {
  const [difficulty, setDifficulty] = useState<Difficulty>('easy');
  const [sortBy, setSortBy] = useState<'moves' | 'time'>('moves');
  const records = getLeaderboardByDifficulty(difficulty, sortBy);

  const getMedalColor = (index: number) => {
    switch (index) {
      case 0: return 'text-yellow-500';
      case 1: return 'text-gray-400';
      case 2: return 'text-amber-600';
      default: return 'text-gray-300';
    }
  };

  const difficulties: { key: Difficulty; color: string }[] = [
    { key: 'easy', color: 'from-green-400 to-emerald-500' },
    { key: 'medium', color: 'from-yellow-400 to-orange-500' },
    { key: 'hard', color: 'from-red-400 to-rose-500' },
  ];

  return (
    <div className={`${compact ? '' : 'w-full max-w-lg'}`}>
      <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
        {difficulties.map(({ key, color }) => (
          <button
            key={key}
            onClick={() => setDifficulty(key)}
            className={`px-4 py-2 rounded-xl font-semibold text-sm whitespace-nowrap transition-all duration-200 ${
              difficulty === key
                ? `bg-gradient-to-r ${color} text-white shadow-lg scale-105`
                : 'bg-white text-gray-600 hover:bg-gray-50 border-2 border-gray-200'
            }`}
          >
            {DIFFICULTY_CONFIG[key].name}
          </button>
        ))}
      </div>

      <div className="flex justify-end mb-3">
        <button
          onClick={() => setSortBy(sortBy === 'moves' ? 'time' : 'moves')}
          className="flex items-center gap-1 px-3 py-1 text-sm text-gray-500 hover:text-orange-500 transition-colors"
        >
          <ArrowUpDown className="w-4 h-4" />
          按{sortBy === 'moves' ? '步数' : '用时'}排序
        </button>
      </div>

      <div className="bg-white/80 backdrop-blur-sm rounded-2xl overflow-hidden">
        {records.length === 0 ? (
          <div className="p-8 text-center text-gray-400">
            <Trophy className="w-12 h-12 mx-auto mb-3 opacity-30" />
            <p>暂无记录，快来挑战吧！</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {records.map((record, index) => (
              <div
                key={record.id}
                className="flex items-center gap-3 p-3 hover:bg-orange-50/50 transition-colors"
              >
                <div className={`w-8 h-8 flex items-center justify-center ${getMedalColor(index)}`}>
                  {index < 3 ? (
                    <Medal className="w-6 h-6" />
                  ) : (
                    <span className="font-bold text-lg">{index + 1}</span>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-gray-800 truncate">{record.playerName}</div>
                  <div className="text-xs text-gray-400">
                    {new Date(record.timestamp).toLocaleDateString()}
                  </div>
                </div>
                <div className="flex gap-4 text-sm">
                  <div className="flex items-center gap-1 text-orange-500">
                    <Footprints className="w-4 h-4" />
                    <span className="font-semibold">{record.moves}</span>
                  </div>
                  <div className="flex items-center gap-1 text-rose-500">
                    <Clock className="w-4 h-4" />
                    <span className="font-semibold">{formatTime(record.time)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
