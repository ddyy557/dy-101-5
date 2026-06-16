import { useGameStore } from '@/store/useGameStore';
import { Card } from './Card';
import { DIFFICULTY_CONFIG } from '@/utils/shuffle';

export function GameBoard() {
  const cards = useGameStore((state) => state.cards);
  const difficulty = useGameStore((state) => state.difficulty);
  const flipCard = useGameStore((state) => state.flipCard);
  const config = DIFFICULTY_CONFIG[difficulty];

  const gridCols = config.pairs <= 4 ? 'grid-cols-4' : 
                   config.pairs <= 6 ? 'grid-cols-4' : 'grid-cols-4';

  return (
    <div className={`grid ${gridCols} gap-2 md:gap-3 p-3 md:p-4 bg-white/50 backdrop-blur-sm rounded-3xl shadow-inner`}>
      {cards.map((card) => (
        <Card key={card.id} card={card} onClick={() => flipCard(card.id)} />
      ))}
    </div>
  );
}
