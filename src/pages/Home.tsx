import { useEffect, useState } from 'react';
import { RefreshCw, Sparkles, Trophy, Users, Home as HomeIcon, Gamepad2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useGameStore } from '@/store/useGameStore';
import { GameBoard } from '@/components/GameBoard';
import { StatusBar } from '@/components/StatusBar';
import { ResultModal } from '@/components/ResultModal';
import { DifficultySelector } from '@/components/DifficultySelector';
import { DailyChallenge } from '@/components/DailyChallenge';
import { ChallengeModal } from '@/components/ChallengeModal';
import { getDailySeed } from '@/utils/shuffle';
import { Difficulty } from '@/types/game';

type ViewMode = 'menu' | 'game';

export default function Home() {
  const navigate = useNavigate();
  const initializeGame = useGameStore((state) => state.initializeGame);
  const resetGame = useGameStore((state) => state.resetGame);
  const difficulty = useGameStore((state) => state.difficulty);
  const setDifficulty = useGameStore((state) => state.setDifficulty);
  const isGameStarted = useGameStore((state) => state.isGameStarted);
  const gameMode = useGameStore((state) => state.gameMode);

  const [viewMode, setViewMode] = useState<ViewMode>('menu');
  const [showChallengeModal, setShowChallengeModal] = useState(false);

  useEffect(() => {
    if (viewMode === 'game' && gameMode === 'normal') {
      initializeGame(difficulty);
    }
  }, [viewMode, difficulty, initializeGame, gameMode]);

  const handleStartNormalGame = () => {
    initializeGame(difficulty, undefined, 'normal');
    setViewMode('game');
  };

  const handleStartDailyChallenge = () => {
    const dailySeed = getDailySeed();
    initializeGame('medium', dailySeed, 'daily');
    setViewMode('game');
  };

  const handleChallengeAccepted = (challDifficulty: Difficulty, seed: number) => {
    initializeGame(challDifficulty, seed, 'challenge');
    setViewMode('game');
  };

  const handleBackToMenu = () => {
    setViewMode('menu');
  };

  if (viewMode === 'menu') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 flex flex-col items-center justify-center p-4 md:p-8">
        <div className="w-full max-w-md">
          <div className="text-center mb-6 md:mb-8">
            <div className="inline-flex items-center gap-2 mb-2">
              <Sparkles className="w-6 h-6 text-amber-500 animate-float" />
              <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-orange-500 via-amber-500 to-rose-500 bg-clip-text text-transparent">
                记忆翻牌大挑战
              </h1>
              <Sparkles className="w-6 h-6 text-rose-500 animate-float" style={{ animationDelay: '0.5s' }} />
            </div>
            <p className="text-gray-500 text-sm md:text-base">
              翻开卡片，找到配对的表情符号吧！🎴
            </p>
          </div>

          <div className="space-y-4 mb-6">
            <DailyChallenge onStart={handleStartDailyChallenge} />

            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 border-2 border-orange-100">
              <div className="flex items-center gap-2 mb-3">
                <Gamepad2 className="w-5 h-5 text-orange-500" />
                <h3 className="font-bold text-gray-800">自由模式</h3>
              </div>
              <div className="mb-3">
                <p className="text-sm text-gray-500 mb-2">选择难度</p>
                <DifficultySelector
                  selected={difficulty}
                  onChange={setDifficulty}
                />
              </div>
              <button
                onClick={handleStartNormalGame}
                className="w-full py-3 px-4 bg-gradient-to-r from-orange-400 to-amber-500 text-white font-bold rounded-xl shadow-md hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2"
              >
                <Gamepad2 className="w-5 h-5" />
                开始游戏
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setShowChallengeModal(true)}
                className="p-4 bg-white/80 backdrop-blur-sm rounded-2xl border-2 border-purple-100 hover:border-purple-200 hover:shadow-md transition-all duration-200 flex flex-col items-center gap-2"
              >
                <Users className="w-8 h-8 text-purple-500" />
                <span className="font-semibold text-gray-700">好友挑战</span>
                <span className="text-xs text-gray-400">输入挑战码</span>
              </button>

              <button
                onClick={() => navigate('/leaderboard')}
                className="p-4 bg-white/80 backdrop-blur-sm rounded-2xl border-2 border-yellow-100 hover:border-yellow-200 hover:shadow-md transition-all duration-200 flex flex-col items-center gap-2"
              >
                <Trophy className="w-8 h-8 text-yellow-500" />
                <span className="font-semibold text-gray-700">排行榜</span>
                <span className="text-xs text-gray-400">查看排名</span>
              </button>
            </div>
          </div>

          <div className="text-center text-gray-400 text-xs">
            <p>💡 小提示：记住每张卡片的位置，用最少的步数完成配对！</p>
          </div>
        </div>

        <ChallengeModal
          isOpen={showChallengeModal}
          onClose={() => setShowChallengeModal(false)}
          mode="input"
          onChallengeAccepted={handleChallengeAccepted}
        />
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
            <HomeIcon className="w-4 h-4" />
            <span className="text-sm">主菜单</span>
          </button>
          
          <div className="text-sm text-gray-500">
            {gameMode === 'daily' && '🌅 每日挑战'}
            {gameMode === 'challenge' && '👥 好友挑战'}
            {gameMode === 'normal' && '🎮 自由模式'}
          </div>
        </div>

        <div className="text-center mb-4">
          {gameMode !== 'daily' && (
            <div className="mb-3">
              <DifficultySelector
                selected={difficulty}
                onChange={(d) => {
                  setDifficulty(d);
                  if (!isGameStarted) {
                    initializeGame(d);
                  }
                }}
                disabled={isGameStarted}
              />
            </div>
          )}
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
          <p>💡 小提示：记住每张卡片的位置，用最少的步数完成配对！</p>
        </div>
      </div>

      <ResultModal />
    </div>
  );
}
