import { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { RefreshCw, Users, Clock, Footprints, Home, AlertCircle, Sparkles } from 'lucide-react';
import { useGameStore } from '@/store/useGameStore';
import { GameBoard } from '@/components/GameBoard';
import { StatusBar } from '@/components/StatusBar';
import { ResultModal } from '@/components/ResultModal';
import { parseChallengeCode, formatTime } from '@/utils/challenge';
import { ChallengeData } from '@/types/game';
import { DIFFICULTY_CONFIG } from '@/utils/shuffle';

export default function ChallengePage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  
  const initializeGame = useGameStore((state) => state.initializeGame);
  const resetGame = useGameStore((state) => state.resetGame);

  const [challengeData, setChallengeData] = useState<ChallengeData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [gameStarted, setGameStarted] = useState(false);

  useEffect(() => {
    const code = searchParams.get('code');
    if (!code) {
      setError('缺少挑战码');
      return;
    }

    try {
      const data = parseChallengeCode(code);
      setChallengeData(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : '无效的挑战码');
    }
  }, [searchParams]);

  const handleStartGame = () => {
    if (!challengeData) return;
    initializeGame(challengeData.difficulty, challengeData.seed, 'challenge');
    setGameStarted(true);
  };

  const handleBackToMenu = () => {
    navigate('/');
  };

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 flex flex-col items-center justify-center p-4">
        <div className="w-full max-w-md text-center">
          <div className="w-16 h-16 mx-auto mb-4 bg-red-100 rounded-full flex items-center justify-center">
            <AlertCircle className="w-8 h-8 text-red-500" />
          </div>
          <h2 className="text-xl font-bold text-gray-800 mb-2">挑战码无效</h2>
          <p className="text-gray-500 mb-6">{error}</p>
          <button
            onClick={handleBackToMenu}
            className="px-6 py-3 bg-gradient-to-r from-orange-400 to-amber-500 text-white font-bold rounded-xl shadow-md hover:shadow-lg transition-all"
          >
            返回首页
          </button>
        </div>
      </div>
    );
  }

  if (!challengeData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 flex items-center justify-center">
        <div className="animate-pulse text-orange-500">加载中...</div>
      </div>
    );
  }

  if (!gameStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 flex flex-col items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-3xl p-6 shadow-xl">
            <div className="text-center mb-6">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full flex items-center justify-center shadow-lg">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-1">好友挑战</h2>
              <p className="text-gray-500">
                <span className="font-semibold text-purple-500">{challengeData.challengerName}</span> 邀请你挑战！
              </p>
            </div>

            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-4 mb-6">
              <div className="flex justify-between items-center mb-3">
                <span className="text-sm text-gray-600">难度</span>
                <span className="font-semibold text-purple-600">
                  {DIFFICULTY_CONFIG[challengeData.difficulty].name}
                </span>
              </div>
              <div className="flex justify-between items-center mb-3">
                <span className="text-sm text-gray-600">对数</span>
                <span className="font-semibold text-gray-700">
                  {DIFFICULTY_CONFIG[challengeData.difficulty].pairs} 对
                </span>
              </div>
              <div className="border-t border-purple-100 pt-3 mt-3">
                <p className="text-sm text-gray-500 mb-2 text-center">挑战者成绩</p>
                <div className="flex gap-4 justify-center">
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 text-orange-500">
                      <Footprints className="w-4 h-4" />
                      <span className="text-xl font-bold">{challengeData.challengerMoves}</span>
                    </div>
                    <div className="text-xs text-gray-500">步数</div>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 text-rose-500">
                      <Clock className="w-4 h-4" />
                      <span className="text-xl font-bold">{formatTime(challengeData.challengerTime)}</span>
                    </div>
                    <div className="text-xs text-gray-500">用时</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <button
                onClick={handleStartGame}
                className="w-full py-4 px-6 bg-gradient-to-r from-purple-400 to-pink-500 text-white font-bold text-lg rounded-xl shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2"
              >
                <Sparkles className="w-5 h-5" />
                接受挑战
              </button>
              <button
                onClick={handleBackToMenu}
                className="w-full py-3 px-4 bg-gray-100 text-gray-600 font-semibold rounded-xl hover:bg-gray-200 transition-all"
              >
                取消
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 flex flex-col items-center justify-center p-4 md:p-8">
      <div className="w-full max-w-md">
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={handleBackToMenu}
            className="flex items-center gap-1 px-3 py-2 text-gray-500 hover:text-orange-500 hover:bg-white/50 rounded-xl transition-all"
          >
            <Home className="w-4 h-4" />
            <span className="text-sm">主菜单</span>
          </button>
          
          <div className="text-sm text-gray-500">
            👥 好友挑战
          </div>
        </div>

        <div className="bg-purple-50 rounded-xl p-3 mb-4 border border-purple-100">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">挑战者: <span className="font-semibold text-purple-600">{challengeData.challengerName}</span></span>
            <span className="text-gray-500">
              {challengeData.challengerMoves}步 · {formatTime(challengeData.challengerTime)}
            </span>
          </div>
        </div>

        <div className="mb-4">
          <StatusBar />
        </div>

        <div className="mb-4">
          <GameBoard />
        </div>

        <div className="flex justify-center gap-3">
          <button
            onClick={resetGame}
            className="flex items-center gap-2 px-6 py-3 bg-white text-orange-500 font-semibold rounded-2xl shadow-md hover:shadow-lg hover:scale-105 active:scale-95 transition-all duration-200 border-2 border-orange-100"
          >
            <RefreshCw className="w-5 h-5" />
            再来一局
          </button>
        </div>

        <div className="mt-6 text-center text-gray-400 text-xs">
          <p>💡 超过挑战者的成绩，你就是赢家！</p>
        </div>
      </div>

      <ResultModal />
    </div>
  );
}
