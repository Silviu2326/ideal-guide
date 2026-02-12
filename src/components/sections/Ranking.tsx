interface RankingProps {
  onNavigate: (view: string) => void;
}

const TOP_PLAYERS = Array.from({ length: 100 }, (_, i) => ({
  rank: i + 1,
  name: `Jugador ${i + 1}`,
  points: 2500 - i * 20,
  streak: Math.floor(Math.random() * 10),
  country: ['México', 'Argentina', 'Brasil', 'España', 'Francia'][Math.floor(Math.random() * 5)]
}));

export const Ranking = ({ onNavigate }: RankingProps) => {
  return (
    <div className="min-h-screen bg-[#0D0D0D]">
      {/* Header */}
      <div className="bg-[#141414] border-b border-[#252525] px-4 py-4">
        <button
          onClick={() => onNavigate('dashboard')}
          className="mb-3 text-gray-400 hover:text-[#00E676] font-bold text-sm flex items-center gap-2 transition-colors"
        >
          ← Volver al inicio
        </button>
        <h1 className="text-white font-black text-2xl mb-1">🏆 Ranking Global</h1>
        <p className="text-gray-500 text-sm">Top 100 mejores jugadores</p>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto p-4">
        {/* Top 3 */}
        <div className="grid md:grid-cols-3 gap-4 mb-6">
          {TOP_PLAYERS.slice(0, 3).map((player, idx) => (
            <div
              key={player.rank}
              className={`bg-gradient-to-br ${
                idx === 0 ? 'from-yellow-600/20 to-yellow-800/10 border-yellow-600/40' :
                idx === 1 ? 'from-gray-400/20 to-gray-600/10 border-gray-400/40' :
                'from-orange-600/20 to-orange-800/10 border-orange-600/40'
              } border rounded-2xl p-6 text-center`}
            >
              <div className="text-5xl mb-3">
                {idx === 0 ? '🥇' : idx === 1 ? '🥈' : '🥉'}
              </div>
              <div className="text-white font-black text-xl mb-1">{player.name}</div>
              <div className="text-[#00E676] font-black text-3xl mb-2">{player.points}</div>
              <div className="text-gray-400 text-sm">puntos</div>
            </div>
          ))}
        </div>

        {/* Rest of ranking */}
        <div className="bg-[#141414] border border-[#252525] rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-[#1A1A1A] border-b border-[#252525]">
                <tr className="text-gray-400 text-xs">
                  <th className="px-4 py-3 text-left">#</th>
                  <th className="px-4 py-3 text-left">Jugador</th>
                  <th className="px-4 py-3 text-center">Puntos</th>
                  <th className="px-4 py-3 text-center">Racha</th>
                </tr>
              </thead>
              <tbody>
                {TOP_PLAYERS.slice(3, 50).map((player, idx) => (
                  <tr
                    key={player.rank}
                    className={`border-b border-[#252525] hover:bg-[#1A1A1A] transition-colors ${
                      player.rank === 47 ? 'bg-[#00E676]/10' : ''
                    }`}
                  >
                    <td className="px-4 py-3">
                      <span className={`font-bold ${player.rank === 47 ? 'text-[#00E676]' : 'text-gray-500'}`}>
                        {player.rank}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-white font-bold text-sm">{player.name}</span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className="text-white font-black">{player.points}</span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className="text-[#FF6B35] font-bold">{player.streak} 🔥</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
