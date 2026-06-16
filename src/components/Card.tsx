import { Card as CardType } from '@/types/game';

interface CardProps {
  card: CardType;
  onClick: () => void;
}

export function Card({ card, onClick }: CardProps) {
  const isFlipped = card.isFlipped || card.isMatched;

  return (
    <div
      className={`relative w-full aspect-square cursor-pointer perspective-1000 ${
        card.isMatched ? 'pointer-events-none' : ''
      }`}
      onClick={onClick}
    >
      <div
        className={`relative w-full h-full transition-transform duration-500 transform-style-preserve-3d ${
          isFlipped ? 'rotate-y-180' : ''
        } ${card.isMatched ? 'scale-95 opacity-0' : 'scale-100 opacity-100'} transition-all duration-500`}
      >
        <div className="absolute inset-0 backface-hidden rounded-2xl bg-gradient-to-br from-orange-400 to-amber-500 shadow-lg flex items-center justify-center hover:shadow-xl hover:scale-[1.02] transition-all duration-200">
          <div className="text-4xl md:text-5xl text-white/90 font-bold">?</div>
          <div className="absolute inset-2 border-2 border-white/30 rounded-xl"></div>
        </div>

        <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-2xl bg-white shadow-lg flex items-center justify-center border-2 border-orange-100">
          <span className="text-4xl md:text-5xl">{card.emoji}</span>
        </div>
      </div>
    </div>
  );
}
