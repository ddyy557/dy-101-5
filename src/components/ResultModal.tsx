import { useState } from 'react';
import { Trophy, RefreshCw, Clock, Footprints, Share2, User, Check, Save } from 'lucide-react';
import { useGameStore } from '@/store/useGameStore';
import { useGameTimer } from '@/hooks/useGameTimer';
import { ChallengeModal } from './ChallengeModal';

export function ResultModal() {
  const isGameComplete = useGameStore((state) => state.isGameComplete);
  const moves = useGameStore((state) => state.moves);
  const resetGame = useGameStore((state) => state.resetGame);
  const saveToLeaderboard = useGameStore((state) => state.saveToLeaderboard);
  const playerName = useGameStore((state) => state.playerName);
  const setPlayerName = useGameStore((state) => state.setPlayerName);
  const gameMode = useGameStore((state) => state.gameMode);
  const { formattedTime } = useGameTimer();

  const [showChallengeModal, setShowChallengeModal] = useState(false);
  const [savedToLeaderboard, setSavedToLeaderboard] = useState(false);
  const [nameInput, setNameInput] = useState(playerName);

  if (!isGameComplete) return null;

  const handleSaveToLeaderboard = () => {
    if (!nameInput.trim()) return;
    setPlayerName(nameInput.trim());
    saveToLeaderboard();
    setSavedToLeaderboard(true);
  };

  const modeLabels = {
    normal: '普通模式',
    challenge: '好友挑战',
    daily: '每日挑战',
  };

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-fadeIn">
        <div className="bg-white rounded-3xl p-6 max-w-sm w-full shadow-2xl animate-bounceIn max-h-[90vh] overflow-y-auto">
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-3 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center shadow-lg animate-pulse">
              <Trophy className="w-8 h-8 text-white" />
            </div>

            <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-1">
              恭喜通关！🎉
            </h2>
            <p className="text-sm text-gray-500 mb-1">
              {modeLabels[gameMode]}
            </p>
            <p className="text-xs text-gray-400 mb-4">
              你成功配对了所有卡片
            </p>

            <div className="flex gap-3 justify-center mb-4">
              <div className="flex flex-col items-center px-4 py-3 bg-orange-50 rounded-xl">
                <Footprints className="w-5 h-5 text-orange-500 mb-1" />
                <span className="text-xl font-bold text-gray-800">{moves}</span>
                <span className="text-xs text-gray-500">步数</span>
              </div>
              <div className="flex flex-col items-center px-4 py-3 bg-orange-50 rounded-xl">
                <Clock className="w-5 h-5 text-orange-500 mb-1" />
                <span className="text-xl font-bold text-gray-800">{formattedTime}</span>
                <span className="text-xs text-gray-500">用时</span>
              </div>
            </div>

            {!savedToLeaderboard && gameMode === 'normal' && (
              <div className="bg-gray-50 rounded-xl p-3 mb-4">
                <div className="flex items-center gap-2 mb-2">
                  <User className="w-4 h-4 text-gray-500" />
                  <label className="text-sm font-medium text-gray-600">你的名字</label>
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    placeholder="输入名字..."
                    className="flex-1 px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-orange-400"
                    maxLength={12}
                  />
                  <button
                    onClick={handleSaveToLeaderboard}
                    disabled={!nameInput.trim()}
                    className="px-3 py-2 bg-gradient-to-r from-green-400 to-emerald-500 text-white rounded-lg text-sm font-semibold hover:shadow-md transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1"
                  >
                    <Save className="w-4 h-4" />
                    上榜
                  </button>
                </div>
              </div>
            )}

            {savedToLeaderboard && (
              <div className="bg-green-50 rounded-xl p-3 mb-4 flex items-center gap-2 justify-center text-green-600">
                <Check className="w-5 h-5" />
                <span className="font-semibold">已保存到排行榜！</span>
              </div>
            )}

            <div className="space-y-2">
              {gameMode === 'normal' && (
                <button
                  onClick={() => setShowChallengeModal(true)}
                  className="w-full py-3 px-4 bg-gradient-to-r from-purple-400 to-pink-500 text-white font-bold rounded-xl shadow-md hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2"
                >
                  <Share2 className="w-4 h-4" />
                  发起挑战
                </button>
              )}
              
              <button
                onClick={resetGame}
                className="w-full py-3 px-4 bg-gradient-to-r from-orange-400 to-amber-500 text-white font-bold rounded-xl shadow-md hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2"
              >
                <RefreshCw className="w-4 h-4" />
                再来一局
              </button>
            </div>
          </div>
        </div>
      </div>

      <ChallengeModal
        isOpen={showChallengeModal}
        onClose={() => setShowChallengeModal(false)}
        mode="generate"
      />
    </>
  );
}
