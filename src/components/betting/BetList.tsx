import { useState } from 'react';
import type { Bet } from '../../types/index.ts';
import { BetCard } from './BetCard';
import { BetStats } from './BetStats';

interface BetListProps {
  bets: Bet[];
  onOpenModal: () => void;
  onNavigate?: (view: string) => void;
}

export const BetList = ({ bets, onOpenModal, onNavigate }: BetListProps) => {
  const [filter, setFilter] = useState<'all' | 'pending' | 'won' | 'lost'>('all');

  const filteredBets = filter === 'all' ? bets : bets.filter(b => b.status === filter);

  const totalBet = bets.reduce((sum, b) => sum + b.amount, 0);
  const wonBets = bets.filter(b => b.status === 'won');
  const totalWon = wonBets.reduce((sum, b) => sum + (b.amount * b.odds), 0);
  const winRate = bets.length > 0 ? Math.round((wonBets.length / bets.filter(b => b.status !== 'pending').length) * 100) || 0 : 0;
  const profit = totalWon - bets.filter(b => b.status !== 'pending').reduce((sum, b) => sum + b.amount, 0);

  const counts = {
    all: bets.length,
    pending: bets.filter(b => b.status === 'pending').length,
    won: bets.filter(b => b.status === 'won').length,
    lost: bets.filter(b => b.status === 'lost').length,
  };

  return (
    <div className="min-h-screen bg-[#0D0D0D] p-4">
      <div className="max-w-md mx-auto">
        {onNavigate && (
          <button
            onClick={() => onNavigate('dashboard')}
            className="mb-4 text-gray-400 hover:text-[#00E676] font-bold text-sm flex items-center gap-2 transition-colors"
          >
            ← Volver al inicio
          </button>
        )}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-white font-black text-2xl">Mis Apuestas</h1>
          <button
            onClick={onOpenModal}
            className="bg-[#00E676] text-black font-black text-sm px-4 py-2 rounded-xl hover:bg-[#00C853] transition-colors"
          >
            + NUEVA
          </button>
        </div>

        <BetStats totalBet={totalBet} totalWon={totalWon} winRate={winRate} profit={profit} />

        <div className="flex gap-2 mb-4 overflow-x-auto">
          {(['all', 'pending', 'won', 'lost'] as const).map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap ${
                filter === f
                  ? 'bg-[#00E676] text-black'
                  : 'bg-[#141414] text-gray-400 border border-[#252525]'
              }`}
            >
              {f === 'all' && `Todas ${counts.all}`}
              {f === 'pending' && `Pendientes ${counts.pending}`}
              {f === 'won' && `Ganadas ${counts.won}`}
              {f === 'lost' && `Perdidas ${counts.lost}`}
            </button>
          ))}
        </div>

        {filteredBets.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🎫</div>
            <div className="text-gray-400 mb-4">
              {filter === 'all' ? 'Aún no tienes apuestas' : 'No hay apuestas en esta categoría'}
            </div>
            <button
              onClick={onOpenModal}
              className="bg-[#00E676] text-black font-black text-sm px-6 py-3 rounded-xl hover:bg-[#00C853] transition-colors"
            >
              + Nueva apuesta
            </button>
          </div>
        ) : (
          <div>
            {filteredBets.map(bet => (
              <BetCard key={bet.id} bet={bet} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
