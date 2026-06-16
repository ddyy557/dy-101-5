import { Difficulty } from '@/types/game';
import { DIFFICULTY_CONFIG } from '@/utils/shuffle';

interface DifficultySelectorProps {
  selected: Difficulty;
  onChange: (difficulty: Difficulty) => void;
  disabled?: boolean;
}

export function DifficultySelector({ selected, onChange, disabled }: DifficultySelectorProps) {
  const difficulties: { key: Difficulty; color: string }[] = [
    { key: 'easy', color: 'from-green-400 to-emerald-500' },
    { key: 'medium', color: 'from-yellow-400 to-orange-500' },
    { key: 'hard', color: 'from-red-400 to-rose-500' },
  ];

  return (
    <div className="flex gap-2 justify-center flex-wrap">
      {difficulties.map(({ key, color }) => {
        const config = DIFFICULTY_CONFIG[key];
        const isSelected = selected === key;
        return (
          <button
            key={key}
            onClick={() => onChange(key)}
            disabled={disabled}
            className={`px-4 py-2 rounded-xl font-semibold transition-all duration-200 ${
              isSelected
                ? `bg-gradient-to-r ${color} text-white shadow-lg scale-105`
                : 'bg-white text-gray-600 hover:bg-gray-50 border-2 border-gray-200 hover:border-gray-300'
            } ${disabled ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105 active:scale-95'}`}
          >
            <div className="text-sm">{config.name}</div>
            <div className="text-xs opacity-80">{config.pairs} 对</div>
          </button>
        );
      })}
    </div>
  );
}
