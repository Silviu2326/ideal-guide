interface MatchCenterProps {
  onNavigate: (view: string) => void;
}

export const MatchCenter = ({ onNavigate }: MatchCenterProps) => {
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
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="w-2 h-2 bg-[#FF4444] rounded-full animate-pulse"></span>
              <span className="text-[#FF4444] text-xs font-black">EN VIVO</span>
            </div>
            <h1 className="text-white font-black text-2xl">Match Center</h1>
            <p className="text-gray-500 text-sm">Campo animado · Minuto a minuto</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto p-4">
        <div className="bg-[#141414] border border-[#252525] rounded-2xl p-8 text-center">
          <div className="text-6xl mb-4">⚽</div>
          <h2 className="text-white font-bold text-xl mb-2">Match Center en Vivo</h2>
          <p className="text-gray-400 text-sm mb-6">
            Sigue el partido minuto a minuto con campo animado y estadísticas en tiempo real
          </p>
          <div className="inline-block bg-[#00E676]/10 border border-[#00E676]/30 rounded-xl px-4 py-2">
            <span className="text-[#00E676] text-sm font-bold">Próximamente disponible</span>
          </div>
        </div>
      </div>
    </div>
  );
};
