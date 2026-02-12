import { useState, useEffect } from 'react';

interface DashboardProps {
  points: number;
  streak: number;
  ranking: number;
  precision: number;
  onNavigate: (view: string) => void;
}

export const Dashboard = ({ points, streak, ranking, precision, onNavigate }: DashboardProps) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [lang, setLang] = useState('ES');

  const navItems = [
    { id: 'bets', icon: '📋', label: 'Mis Apuestas', badge: '3', badgeColor: 'bg-[#00E676]' },
    { id: 'match', icon: '📺', label: 'Match', badge: 'LIVE', badgeColor: 'bg-[#FF4444]' },
    { id: 'matches', icon: '⚽', label: 'Partidos', active: true },
    { id: 'groups', icon: '🎯', label: 'Grupos' },
    { id: 'selections', icon: '🛡️', label: 'Selecciones' },
    { id: 'venues', icon: '📍', label: 'Sedes' },
    { id: 'tactics', icon: '🎮', label: 'Modo DT' },
    { id: 'fantasy', icon: '⚽', label: 'Fantasy' },
    { id: 'ranking', icon: '🏆', label: 'Ranking' },
    { id: 'trivia', icon: '❓', label: 'Trivia' },
    { id: 'ai', icon: '🤖', label: 'IA' },
    { id: 'news', icon: '📰', label: 'Noticias' },
    { id: 'stories', icon: '📸', label: 'Stories' },
    { id: 'micro', icon: '⚡', label: 'Micro' },
    { id: 'party', icon: '🎉', label: 'Party' },
    { id: 'premium', icon: '⭐', label: 'Premium', badge: 'PRO', badgeColor: 'bg-[#FFD700]' },
  ];

  const slides = [
    {
      title: 'MATCH CENTER EN VIVO',
      subtitle: 'Campo animado · Minuto a minuto · 22 jugadores',
      button: 'Probar →',
      bgClass: 'bg-gradient-to-br from-red-900/40 via-red-800/30 to-red-900/40'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-[#0D0D0D] pb-8">
      {/* Header */}
      <header className="bg-[#141414] border-b border-[#252525] px-4 py-4">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#00E676] rounded-lg flex items-center justify-center text-2xl">
              🌐
            </div>
            <h1 className="text-white font-black text-xl">QuinielaMundial</h1>
          </div>

          <div className="flex items-center gap-3">
            <button
              className="flex items-center gap-2 px-3 py-2 bg-[#1A1A1A] border border-[#252525] rounded-lg hover:border-[#00E676] transition-colors"
              onClick={() => setLang(lang === 'ES' ? 'EN' : 'ES')}
            >
              <span className="text-lg">🇪🇸</span>
              <span className="text-white font-bold text-sm">{lang}</span>
            </button>

            <div className="flex items-center gap-2 px-3 py-2 bg-[#1A1A1A] border border-[#FFD700]/30 rounded-lg">
              <span className="text-lg">⭐</span>
              <span className="text-[#00E676] font-black text-base">{points}</span>
            </div>

            <button className="w-10 h-10 bg-[#1A1A1A] border border-[#252525] rounded-lg flex items-center justify-center hover:border-[#00E676] transition-colors">
              <span className="text-gray-400">⚙️</span>
            </button>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <div className="border-b border-[#252525] px-4 py-4 overflow-x-auto">
        <div className="flex items-center gap-4 max-w-7xl mx-auto min-w-max">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`flex flex-col items-center gap-2 min-w-[80px] group relative ${
                item.active ? 'opacity-100' : 'opacity-60 hover:opacity-100'
              } transition-opacity`}
            >
              {item.badge && (
                <span className={`absolute -top-1 right-2 ${item.badgeColor} text-white text-[9px] font-black px-1.5 py-0.5 rounded-md`}>
                  {item.badge}
                </span>
              )}
              <div className={`w-14 h-14 rounded-full border-2 flex items-center justify-center text-2xl transition-all ${
                item.active
                  ? 'bg-[#00E676]/10 border-[#00E676]'
                  : 'bg-[#141414] border-[#252525] group-hover:border-[#00E676]/50'
              }`}>
                {item.icon}
              </div>
              <span className={`text-xs font-bold ${
                item.active ? 'text-white' : 'text-gray-500'
              }`}>
                {item.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6 space-y-4">
        {/* Match Center Carousel */}
        <div className="relative rounded-2xl overflow-hidden h-48">
          <div
            className={`absolute inset-0 ${slides[currentSlide].bgClass} backdrop-blur-sm`}
            style={{
              backgroundImage: 'url(data:image/svg+xml,%3Csvg width="600" height="400" xmlns="http://www.w3.org/2000/svg"%3E%3Crect fill="%23166534" width="600" height="400"/%3E%3Cline x1="300" y1="0" x2="300" y2="400" stroke="%23fff" stroke-width="2" opacity="0.3"/%3E%3Ccircle cx="300" cy="200" r="60" fill="none" stroke="%23fff" stroke-width="2" opacity="0.3"/%3E%3C/svg%3E)',
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
          <div className="relative h-full flex flex-col justify-end p-6">
            <div className="text-[#00E676] text-xs font-black mb-2 tracking-wider">
              {slides[currentSlide].title}
            </div>
            <h2 className="text-white font-black text-2xl mb-3">
              {slides[currentSlide].subtitle}
            </h2>
            <button className="bg-[#00E676] text-black font-black text-sm px-5 py-2.5 rounded-xl w-fit hover:bg-[#00FF80] transition-colors">
              {slides[currentSlide].button}
            </button>
          </div>
          {/* Carousel dots */}
          <div className="absolute bottom-4 right-6 flex gap-1.5">
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`h-1.5 rounded-full transition-all ${
                  idx === currentSlide ? 'w-6 bg-[#00E676]' : 'w-1.5 bg-white/30'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Fantasy Mundial Card */}
        <div className="relative rounded-2xl overflow-hidden h-40 border border-[#00E676]/30">
          <div
            className="absolute inset-0 bg-gradient-to-br from-green-900/40 via-green-800/30 to-emerald-900/40"
            style={{
              backgroundImage: 'linear-gradient(135deg, rgba(0,230,118,0.1) 0%, rgba(0,100,60,0.1) 100%)'
            }}
          />
          <div className="absolute inset-0" style={{
            backgroundImage: 'url(data:image/svg+xml,%3Csvg width="800" height="200" xmlns="http://www.w3.org/2000/svg"%3E%3Cdefs%3E%3Cpattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse"%3E%3Cpath d="M 40 0 L 0 0 0 40" fill="none" stroke="%23ffffff" stroke-width="0.5" opacity="0.1"/%3E%3C/pattern%3E%3C/defs%3E%3Crect width="800" height="200" fill="url(%23grid)"/%3E%3C/svg%3E)',
            backgroundSize: 'cover'
          }} />
          <div className="relative h-full flex items-center justify-between p-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-white text-lg">⚽</span>
                <span className="text-[#00E676] text-xs font-black tracking-wider">FANTASY MUNDIAL</span>
              </div>
              <h3 className="text-white font-black text-xl mb-1">Arma tu Selección Ideal</h3>
            </div>
            <button
              onClick={() => onNavigate('fantasy')}
              className="bg-[#00E676] text-black font-black text-sm px-6 py-3 rounded-xl hover:bg-[#00FF80] transition-colors"
            >
              JUGAR →
            </button>
          </div>
        </div>

        {/* Live Match */}
        <div className="bg-[#141414] border border-[#252525] rounded-2xl overflow-hidden">
          <div className="bg-gradient-to-r from-[#1A1A1A] to-[#141414] px-4 py-3 border-b border-[#252525] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-[#FF4444] rounded-full animate-pulse"></span>
              <span className="text-[#FF4444] font-black text-xs tracking-wider">EN VIVO</span>
            </div>
            <button className="text-gray-500 text-xs hover:text-[#00E676] transition-colors">
              Toca para Match Center →
            </button>
          </div>

          <div className="p-6">
            <div className="flex items-center justify-center gap-8">
              {/* Home Team */}
              <div className="flex flex-col items-center gap-3 flex-1">
                <div className="w-20 h-14 rounded overflow-hidden shadow-lg">
                  <img
                    src="https://flagcdn.com/w160/mx.png"
                    alt="México"
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="text-white font-black text-base">México</span>
                <span className="text-[#00E676] text-xs font-bold">Tu predicción va ganando ✓</span>
              </div>

              {/* Score */}
              <div className="flex items-center gap-4">
                <div className="text-center">
                  <div className="text-white font-black text-5xl">1</div>
                </div>
                <div className="text-gray-600 font-black text-3xl">—</div>
                <div className="text-center">
                  <div className="text-white font-black text-5xl">0</div>
                </div>
              </div>

              {/* Away Team */}
              <div className="flex flex-col items-center gap-3 flex-1">
                <div className="w-20 h-14 rounded overflow-hidden shadow-lg">
                  <img
                    src="https://flagcdn.com/w160/za.png"
                    alt="Sudáfrica"
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="text-white font-black text-base">Sudáfrica</span>
              </div>
            </div>

            {/* Match Tabs */}
            <div className="grid grid-cols-4 gap-2 mt-6">
              {[
                { icon: '📊', label: 'Match' },
                { icon: '🎮', label: 'Modo DT' },
                { icon: '⚡', label: 'Micro' },
                { icon: '🎉', label: 'Party' }
              ].map((tab, idx) => (
                <button
                  key={idx}
                  className={`py-2.5 rounded-xl text-xs font-bold transition-colors ${
                    idx === 0
                      ? 'bg-[#00E676] text-black'
                      : 'bg-[#1A1A1A] text-gray-400 border border-[#252525] hover:border-[#00E676]'
                  }`}
                >
                  <span className="mr-1">{tab.icon}</span>
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Ad Space */}
        <div className="bg-[#141414] border border-[#252525] rounded-2xl p-6 flex items-center justify-between opacity-50">
          <div className="flex items-center gap-3">
            <span className="text-gray-600 text-2xl">📢</span>
            <span className="text-gray-600 font-bold text-sm">ESPACIO PUBLICITARIO</span>
          </div>
          <span className="text-gray-700 text-xs font-black">AD</span>
        </div>

        {/* Mis Apuestas */}
        <div
          onClick={() => onNavigate('bets')}
          className="bg-gradient-to-br from-[#00E676]/10 to-[#00E676]/5 border border-[#00E676]/30 rounded-2xl p-6 cursor-pointer hover:border-[#00E676] transition-all group"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-[#00E676] rounded-xl flex items-center justify-center text-3xl">
                📋
              </div>
              <div>
                <h3 className="text-white font-black text-lg mb-1">Mis Apuestas</h3>
                <p className="text-[#00E676] text-sm font-bold">2 activas · 1 ganada</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-[#00E676] font-black text-4xl">3</div>
              <div className="text-[#00E676] text-xl group-hover:translate-x-1 transition-transform">→</div>
            </div>
          </div>
        </div>

        {/* Modo Actual */}
        <div className="bg-[#141414] border border-[#252525] rounded-2xl p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl">📝</span>
            <div>
              <span className="text-gray-500 text-xs">Modo actual: </span>
              <span className="text-[#00E676] font-black text-sm">GRATIS</span>
            </div>
          </div>
          <button className="text-[#00E676] font-bold text-sm hover:underline">
            Cambiar →
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-4 gap-3">
          <div className="bg-[#141414] border border-[#252525] rounded-2xl p-4 text-center">
            <div className="text-[#00E676] font-black text-3xl mb-2">{points}</div>
            <div className="text-gray-500 text-xs font-bold uppercase">Puntos</div>
          </div>
          <div className="bg-[#141414] border border-[#252525] rounded-2xl p-4 text-center">
            <div className="text-[#FFD700] font-black text-3xl mb-2">#{ranking}</div>
            <div className="text-gray-500 text-xs font-bold uppercase">Ranking</div>
          </div>
          <div className="bg-[#141414] border border-[#252525] rounded-2xl p-4 text-center">
            <div className="text-[#FF6B35] font-black text-3xl mb-2">{streak} 🔥</div>
            <div className="text-gray-500 text-xs font-bold uppercase">Racha</div>
          </div>
          <div className="bg-[#141414] border border-[#252525] rounded-2xl p-4 text-center">
            <div className="text-[#9C27B0] font-black text-3xl mb-2">{precision}%</div>
            <div className="text-gray-500 text-xs font-bold uppercase">Precisión</div>
          </div>
        </div>
      </div>
    </div>
  );
};
