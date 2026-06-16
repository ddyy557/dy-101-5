import { useState } from 'react';
import { X, Copy, Check, Users, ArrowRight } from 'lucide-react';
import { generateChallengeCode, generateChallengeLink, copyToClipboard, parseChallengeCode, formatTime } from '@/utils/challenge';
import { useGameStore } from '@/store/useGameStore';
import { Difficulty } from '@/types/game';

interface ChallengeModalProps {
  isOpen: boolean;
  onClose: () => void;
  mode: 'generate' | 'input';
  onChallengeAccepted?: (difficulty: Difficulty, seed: number) => void;
}

export function ChallengeModal({ isOpen, onClose, mode, onChallengeAccepted }: ChallengeModalProps) {
  const { seed, difficulty, moves, elapsedTime, playerName } = useGameStore();
  const [inputCode, setInputCode] = useState('');
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const challengeCode = seed !== null && playerName
    ? generateChallengeCode(seed, difficulty, playerName, moves, elapsedTime)
    : '';
  const challengeLink = challengeCode ? generateChallengeLink(challengeCode) : '';

  const handleCopy = async () => {
    try {
      await copyToClipboard(challengeLink);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setError('复制失败，请手动复制');
    }
  };

  const handleInput = async () => {
    try {
      setError('');
      const data = parseChallengeCode(inputCode.trim());
      onChallengeAccepted?.(data.difficulty, data.seed);
      onClose();
    } catch (e) {
      setError(e instanceof Error ? e.message : '无效的挑战码');
    }
  };

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      const codeMatch = text.match(/code=([^&\s]+)/);
      setInputCode(codeMatch ? codeMatch[1] : text);
    } catch {
      setError('无法读取剪贴板');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-3xl p-6 max-w-sm w-full shadow-2xl animate-bounceIn">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Users className="w-6 h-6 text-orange-500" />
            <h2 className="text-xl font-bold text-gray-800">
              {mode === 'generate' ? '发起挑战' : '接受挑战'}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        {mode === 'generate' ? (
          <>
            <div className="bg-gradient-to-r from-orange-50 to-rose-50 rounded-xl p-4 mb-4">
              <p className="text-sm text-gray-600 mb-2">
                分享给朋友，让他们玩同一副牌局！
              </p>
              <div className="flex gap-3 text-center">
                <div className="flex-1">
                  <div className="text-2xl font-bold text-orange-500">{moves}</div>
                  <div className="text-xs text-gray-500">我的步数</div>
                </div>
                <div className="flex-1">
                  <div className="text-2xl font-bold text-rose-500">{formatTime(elapsedTime)}</div>
                  <div className="text-xs text-gray-500">我的用时</div>
                </div>
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-600 mb-2">
                挑战链接
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={challengeLink}
                  readOnly
                  className="flex-1 px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-600"
                />
                <button
                  onClick={handleCopy}
                  className="px-4 py-2 bg-gradient-to-r from-orange-400 to-rose-500 text-white rounded-lg font-semibold hover:shadow-md transition-all flex items-center gap-1"
                >
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  {copied ? '已复制' : '复制'}
                </button>
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl p-3">
              <div className="text-xs text-gray-500 mb-1">挑战码（备用）</div>
              <div className="font-mono text-sm text-gray-700 break-all">
                {challengeCode}
              </div>
            </div>

            {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
          </>
        ) : (
          <>
            <p className="text-sm text-gray-600 mb-4">
              输入朋友分享的挑战码或粘贴链接
            </p>
            
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-600 mb-2">
                挑战码
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={inputCode}
                  onChange={(e) => setInputCode(e.target.value)}
                  placeholder="输入挑战码..."
                  className="flex-1 px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-orange-400"
                />
                <button
                  onClick={handlePaste}
                  className="px-4 py-2 bg-gray-100 text-gray-600 rounded-lg font-semibold hover:bg-gray-200 transition-all"
                >
                  粘贴
                </button>
              </div>
            </div>

            {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

            <button
              onClick={handleInput}
              disabled={!inputCode.trim()}
              className="w-full py-3 px-4 bg-gradient-to-r from-orange-400 to-rose-500 text-white font-bold rounded-xl shadow-md hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              开始挑战
              <ArrowRight className="w-4 h-4" />
            </button>
          </>
        )}
      </div>
    </div>
  );
}
