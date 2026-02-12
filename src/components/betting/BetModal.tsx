import { useState } from 'react';
import type { Match, BetType } from '../../types/index.ts';
import { BET_TYPES, SCORERS, SCORE_OPTIONS, SCORE_ODDS } from '../../data/betting';
import { MATCHES } from '../../data/matches';
import { getFlagImage } from '../../utils/helpers';

interface BetModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (bet: any) => void;
}

export const BetModal = ({ isOpen, onClose, onConfirm }: BetModalProps) => {
  const [step, setStep] = useState(1);
  const [selMatch, setSelMatch] = useState<Match | null>(null);
  const [selType, setSelType] = useState<BetType | null>(null);
  const [selPick, setSelPick] = useState<string | null>(null);
  const [selOdds, setSelOdds] = useState(0);
  const [selAmount, setSelAmount] = useState(25);

  if (!isOpen) return null;

  const progress = (step / 4) * 100;
  const potential = (selAmount * selOdds).toFixed(2);

  const handleMatchSelect = (match: Match) => {
    setSelMatch(match);
    setStep(2);
  };

  const handleTypeSelect = (type: BetType) => {
    setSelType(type);
    setStep(3);
  };

  const handlePick = (pick: string, odds: number) => {
    setSelPick(pick);
    setSelOdds(odds);
  };

  const handleContinue = () => {
    setStep(4);
  };

  const handleConfirm = () => {
    if (!selMatch || !selType || !selPick) return;

    onConfirm({
      match: `${selMatch.h} vs ${selMatch.a}`,
      matchId: selMatch.id,
      type: selType.id,
      typeName: selType.label,
      pick: selPick,
      odds: selOdds,
      amount: selAmount,
      status: 'pending',
      date: `${selMatch.date} ${selMatch.time}`
    });

    // Reset
    setStep(1);
    setSelMatch(null);
    setSelType(null);
    setSelPick(null);
    setSelOdds(0);
    setSelAmount(25);
  };

  const renderStep1 = () => (
    <div className="space-y-3">
      {MATCHES.map(m => (
        <div
          key={m.id}
          onClick={() => handleMatchSelect(m)}
          className={`bg-[#141414] border border-[#252525] rounded-2xl p-4 cursor-pointer hover:border-[#00E676] transition-colors ${m.live ? 'border-[#00E676]' : ''}`}
        >
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2 flex-1">
              <img src={getFlagImage(m.h, 28)} alt={m.h} className="w-7 h-5 object-cover rounded" onError={(e) => e.currentTarget.style.display = 'none'} />
              <span className="text-white font-bold text-sm">{m.h}</span>
            </div>
            <div className="text-gray-400 text-sm font-black px-3">
              {m.live ? <span className="text-white text-lg">{m.hS} - {m.aS}</span> : 'vs'}
            </div>
            <div className="flex items-center gap-2 flex-1 justify-end">
              <span className="text-white font-bold text-sm">{m.a}</span>
              <img src={getFlagImage(m.a, 28)} alt={m.a} className="w-7 h-5 object-cover rounded" onError={(e) => e.currentTarget.style.display = 'none'} />
            </div>
          </div>
          <div className="text-xs text-gray-500 text-center">
            {m.live ? (
              <span className="text-[#00E676] font-bold">EN VIVO {m.min}</span>
            ) : (
              <span>📅 {m.date} · {m.time}</span>
            )}
          </div>
        </div>
      ))}
    </div>
  );

  const renderStep2 = () => (
    <div className="grid grid-cols-2 gap-3">
      {BET_TYPES.map(bt => (
        <div
          key={bt.id}
          onClick={() => handleTypeSelect(bt)}
          className="bg-[#141414] border border-[#252525] rounded-2xl p-4 cursor-pointer hover:border-[#00E676] transition-colors text-center"
        >
          <div className="text-3xl mb-2">{bt.icon}</div>
          <div className="text-white font-bold text-xs mb-1">{bt.label}</div>
          <div className="text-gray-500 text-[10px] mb-2">{bt.desc}</div>
          <div className="text-[#00E676] text-xs font-bold">{bt.oddsRange}</div>
        </div>
      ))}
    </div>
  );

  const renderStep3 = () => {
    if (!selMatch || !selType) return null;

    let content = null;

    if (selType.id === 'result') {
      const odds = [1.85, 3.20, 4.50];
      const labels = [selMatch.h, 'Empate', selMatch.a];
      content = (
        <div className="grid grid-cols-3 gap-2">
          {labels.map((label, i) => (
            <button
              key={label}
              onClick={() => handlePick(label, odds[i])}
              className={`p-4 rounded-xl font-bold text-sm ${selPick === label ? 'bg-[#00E676] text-black' : 'bg-[#141414] text-white border border-[#252525]'}`}
            >
              <div>{label}</div>
              <div className="text-xs mt-1">{odds[i].toFixed(2)}</div>
            </button>
          ))}
        </div>
      );
    } else if (selType.id === 'score') {
      content = (
        <div className="grid grid-cols-4 gap-2">
          {SCORE_OPTIONS.map((score, i) => (
            <button
              key={score}
              onClick={() => handlePick(score, SCORE_ODDS[i])}
              className={`p-3 rounded-xl text-xs font-bold ${selPick === score ? 'bg-[#00E676] text-black' : 'bg-[#141414] text-white border border-[#252525]'}`}
            >
              <div>{score}</div>
              <div className="text-[10px] mt-1">{SCORE_ODDS[i].toFixed(2)}</div>
            </button>
          ))}
        </div>
      );
    } else if (selType.id === 'scorer') {
      const hScorers = SCORERS[selMatch.h] || [];
      const aScorers = SCORERS[selMatch.a] || [];
      content = (
        <div className="space-y-4">
          <div>
            <div className="text-gray-400 text-xs mb-2">{selMatch.h}</div>
            <div className="space-y-1">
              {hScorers.map(s => {
                const [name, odds] = s.split('|');
                return (
                  <button
                    key={name}
                    onClick={() => handlePick(name, parseFloat(odds))}
                    className={`w-full p-3 rounded-xl flex justify-between items-center ${selPick === name ? 'bg-[#00E676] text-black' : 'bg-[#141414] text-white border border-[#252525]'}`}
                  >
                    <span className="text-sm font-bold">👟 {name}</span>
                    <span className="text-xs">{parseFloat(odds).toFixed(2)}</span>
                  </button>
                );
              })}
            </div>
          </div>
          <div>
            <div className="text-gray-400 text-xs mb-2">{selMatch.a}</div>
            <div className="space-y-1">
              {aScorers.map(s => {
                const [name, odds] = s.split('|');
                return (
                  <button
                    key={name}
                    onClick={() => handlePick(name, parseFloat(odds))}
                    className={`w-full p-3 rounded-xl flex justify-between items-center ${selPick === name ? 'bg-[#00E676] text-black' : 'bg-[#141414] text-white border border-[#252525]'}`}
                  >
                    <span className="text-sm font-bold">👟 {name}</span>
                    <span className="text-xs">{parseFloat(odds).toFixed(2)}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      );
    } else {
      // Otros tipos de apuestas
      const options = [
        { label: 'Más de 2.5', odds: 1.85 },
        { label: 'Menos de 2.5', odds: 2.00 }
      ];
      content = (
        <div className="grid grid-cols-2 gap-2">
          {options.map(opt => (
            <button
              key={opt.label}
              onClick={() => handlePick(opt.label, opt.odds)}
              className={`p-4 rounded-xl font-bold text-sm ${selPick === opt.label ? 'bg-[#00E676] text-black' : 'bg-[#141414] text-white border border-[#252525]'}`}
            >
              <div>{opt.label}</div>
              <div className="text-xs mt-1">{opt.odds.toFixed(2)}</div>
            </button>
          ))}
        </div>
      );
    }

    return (
      <div className="space-y-4">
        <div className="text-gray-400 text-xs mb-3">Selecciona tu predicción</div>
        {content}
        {selPick && (
          <button
            onClick={handleContinue}
            className="w-full bg-[#00E676] text-black font-black text-sm py-4 rounded-2xl hover:bg-[#00C853] transition-colors"
          >
            CONTINUAR →
          </button>
        )}
      </div>
    );
  };

  const renderStep4 = () => {
    if (!selMatch || !selType) return null;

    const presets = [10, 25, 50, 100, 200];

    return (
      <div className="space-y-4">
        <div className="bg-[#141414] border border-[#252525] rounded-2xl p-4">
          <div className="flex items-center justify-between mb-2 text-xs">
            <div className="flex items-center gap-2">
              <img src={getFlagImage(selMatch.h, 22)} alt={selMatch.h} className="w-6 h-4 object-cover rounded" onError={(e) => e.currentTarget.style.display = 'none'} />
              <span className="text-white font-bold">{selMatch.h}</span>
            </div>
            <span className="text-gray-400 font-bold">vs</span>
            <div className="flex items-center gap-2">
              <span className="text-white font-bold">{selMatch.a}</span>
              <img src={getFlagImage(selMatch.a, 22)} alt={selMatch.a} className="w-6 h-4 object-cover rounded" onError={(e) => e.currentTarget.style.display = 'none'} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="flex justify-between">
              <span className="text-gray-400">Tipo</span>
              <span className="text-white">{selType.icon} {selType.label}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Cuota</span>
              <span className="text-[#00E676] font-bold">{selOdds.toFixed(2)}</span>
            </div>
          </div>
          <div className="mt-2 pt-2 border-t border-[#252525]">
            <div className="flex justify-between text-xs">
              <span className="text-gray-400">Tu predicción</span>
              <span className="text-[#00E676] font-bold">{selPick}</span>
            </div>
          </div>
        </div>

        <div>
          <div className="text-gray-400 text-xs mb-3">Cantidad a apostar</div>
          <div className="grid grid-cols-5 gap-2 mb-4">
            {presets.map(p => (
              <button
                key={p}
                onClick={() => setSelAmount(p)}
                className={`py-2 rounded-xl text-sm font-bold ${selAmount === p ? 'bg-[#00E676] text-black' : 'bg-[#141414] text-white border border-[#252525]'}`}
              >
                €{p}
              </button>
            ))}
          </div>
          <div className="bg-[#141414] border border-[#252525] rounded-2xl p-4 mb-3">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs text-gray-400">Tu apuesta</span>
              <span className="text-2xl font-black text-white">€{selAmount}</span>
            </div>
            <input
              type="range"
              min="5"
              max="500"
              step="5"
              value={selAmount}
              onChange={(e) => setSelAmount(parseInt(e.target.value))}
              className="w-full h-1 bg-[#252525] rounded-lg appearance-none cursor-pointer accent-[#00E676]"
            />
          </div>
        </div>

        <div className="bg-gradient-to-r from-[#0A2A12] to-[#0D3A18] border border-[#00E676]/20 rounded-2xl p-4">
          <div className="text-xs text-gray-400 mb-1">Ganancia potencial</div>
          <div className="text-3xl font-black text-[#00E676]">€{potential}</div>
          <div className="text-xs text-gray-500 mt-1">Cuota {selOdds.toFixed(2)} × €{selAmount}</div>
        </div>

        <button
          onClick={handleConfirm}
          className="w-full bg-[#00E676] text-black font-black text-sm py-4 rounded-2xl hover:bg-[#00C853] transition-colors"
        >
          ⚡ CONFIRMAR APUESTA
        </button>
      </div>
    );
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#0D0D0D] rounded-3xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-[#0D0D0D] border-b border-[#252525] p-4 z-10">
          <div className="flex items-center justify-between mb-3">
            {step > 1 && step < 5 && (
              <button
                onClick={() => setStep(step - 1)}
                className="text-white text-xl font-bold hover:text-[#00E676]"
              >
                ‹
              </button>
            )}
            <div className="flex-1">
              <h2 className="text-white font-black text-lg">
                {step === 1 && 'Selecciona partido'}
                {step === 2 && 'Tipo de apuesta'}
                {step === 3 && 'Tu predicción'}
                {step === 4 && 'Confirmar apuesta'}
              </h2>
            </div>
            <button onClick={onClose} className="text-white text-xl hover:text-[#00E676]">
              ✕
            </button>
          </div>
          {step < 5 && (
            <div className="h-1 bg-[#252525] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#00E676] rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          )}
        </div>

        <div className="p-4">
          {step === 1 && renderStep1()}
          {step === 2 && renderStep2()}
          {step === 3 && renderStep3()}
          {step === 4 && renderStep4()}
        </div>
      </div>
    </div>
  );
};
