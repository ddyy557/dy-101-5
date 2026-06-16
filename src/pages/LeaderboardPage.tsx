import { ArrowLeft, Trophy, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Leaderboard } from '@/components/Leaderboard';

export default function LeaderboardPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 flex flex-col items-center p-4 md:p-8">
      <div className="w-full max-w-lg">
        <div className="flex items-center gap-3 mb-6">
          <button
            onClick={() => navigate('/')}
            className="p-2 hover:bg-white/50 rounded-xl transition-all text-gray-500 hover:text-orange-500"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2">
            <Trophy className="w-6 h-6 text-yellow-500" />
            <h1 className="text-2xl font-bold bg-gradient-to-r from-orange-500 to-rose-500 bg-clip-text text-transparent">
              排行榜
            </h1>
            <Sparkles className="w-5 h-5 text-amber-500" />
          </div>
        </div>

        <div className="text-center mb-6">
          <p className="text-gray-500 text-sm">
            按难度分类，看谁步数最少、用时最短！🏆
          </p>
        </div>

        <Leaderboard />

        <div className="mt-6 text-center text-gray-400 text-xs">
          <p>💡 完成游戏后可以保存成绩到排行榜</p>
        </div>
      </div>
    </div>
  );
}
