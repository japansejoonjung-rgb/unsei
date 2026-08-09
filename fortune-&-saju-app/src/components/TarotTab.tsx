import React, { useState } from 'react';
import { TarotCard } from '../types/fortune';
import { tarotDeck } from '../data/mockFortunes';
import { Sparkles, RefreshCw, X, Heart, Briefcase, DollarSign } from 'lucide-react';

export const TarotTab: React.FC = () => {
  const [spreadMode, setSpreadMode] = useState<'single' | 'triple'>('single');
  const [selectedCards, setSelectedCards] = useState<{ card: TarotCard; flipped: boolean }[]>([]);
  const [isShuffling, setIsShuffling] = useState(false);
  const [modalCard, setModalCard] = useState<TarotCard | null>(null);

  const startNewReading = () => {
    setIsShuffling(true);
    setSelectedCards([]);

    setTimeout(() => {
      const shuffled = [...tarotDeck].sort(() => Math.random() - 0.5);
      const count = spreadMode === 'single' ? 1 : 3;
      const picked = shuffled.slice(0, count).map(card => ({ card, flipped: false }));
      setSelectedCards(picked);
      setIsShuffling(false);
    }, 800);
  };

  const handleFlip = (index: number) => {
    setSelectedCards(prev =>
      prev.map((item, i) => (i === index ? { ...item, flipped: true } : item))
    );
  };

  return (
    <div className="p-5 flex-1 bg-gradient-to-b from-[#1E1B3A] via-[#1A182E] to-[#121024] text-white overflow-y-auto space-y-5">
      {/* Top Header */}
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest block">
            MYSTIC TAROT
          </span>
          <h2 className="text-xl font-bold kawaii-font text-purple-100">
            신비의 타로 리딩
          </h2>
        </div>
        <div className="flex bg-purple-950/80 p-1 rounded-full border border-purple-800/60 text-xs">
          <button
            onClick={() => { setSpreadMode('single'); setSelectedCards([]); }}
            className={`px-3 py-1 rounded-full text-[11px] font-bold transition-colors ${
              spreadMode === 'single' ? 'bg-purple-600 text-white' : 'text-purple-300 hover:text-white'
            }`}
          >
            1카드
          </button>
          <button
            onClick={() => { setSpreadMode('triple'); setSelectedCards([]); }}
            className={`px-3 py-1 rounded-full text-[11px] font-bold transition-colors ${
              spreadMode === 'triple' ? 'bg-purple-600 text-white' : 'text-purple-300 hover:text-white'
            }`}
          >
            3카드 스프레드
          </button>
        </div>
      </div>

      {/* Intro Banner when no cards picked */}
      {selectedCards.length === 0 && (
        <div className="bg-gradient-to-br from-purple-900/60 to-indigo-950/80 p-6 rounded-3xl border border-purple-500/30 text-center space-y-4 my-4 shadow-xl">
          <div className="w-16 h-16 rounded-full bg-purple-500/20 border border-purple-400/40 flex items-center justify-center text-3xl mx-auto animate-pulse">
            🔮
          </div>
          <h3 className="text-base font-bold text-purple-100 kawaii-font">
            {spreadMode === 'single' ? '오늘의 한 장 운세 뽑기' : '과거 · 현재 · 미래 3카드 타로'}
          </h3>
          <p className="text-xs text-purple-300/80 leading-relaxed max-w-xs mx-auto">
            마음을 편안하게 가다듬고 현재 가장 궁금한 질의나 운명을 생각한 후 아래 버튼을 누르세요.
          </p>
          <button
            onClick={startNewReading}
            disabled={isShuffling}
            className="w-full py-3.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold rounded-2xl text-xs shadow-lg shadow-purple-900/50 flex items-center justify-center gap-2 transition-all active:scale-95"
          >
            <RefreshCw className={`w-4 h-4 ${isShuffling ? 'animate-spin' : ''}`} />
            {isShuffling ? '카드 덱 셔플 중...' : '타로 카드 셔플 및 뽑기'}
          </button>
        </div>
      )}

      {/* Cards Display Grid */}
      {selectedCards.length > 0 && (
        <div className="space-y-4">
          <div className="flex justify-between items-center text-xs text-purple-300">
            <span>카드를 클릭하여 카드를 뒤집어보세요 ✨</span>
            <button
              onClick={startNewReading}
              className="flex items-center gap-1 text-[11px] text-purple-400 hover:text-purple-200 underline"
            >
              <RefreshCw className="w-3 h-3" /> 다시 뽑기
            </button>
          </div>

          <div className={`grid ${spreadMode === 'single' ? 'grid-cols-1 max-w-xs mx-auto' : 'grid-cols-3'} gap-3`}>
            {selectedCards.map((item, idx) => {
              const labels = ['과거 (Past)', '현재 (Present)', '미래 (Future)'];
              return (
                <div key={idx} className="flex flex-col items-center">
                  {spreadMode === 'triple' && (
                    <span className="text-[10px] text-purple-400 font-bold mb-1">
                      {labels[idx]}
                    </span>
                  )}
                  {/* Card Flip Container */}
                  <div
                    onClick={() => {
                      if (!item.flipped) {
                        handleFlip(idx);
                      } else {
                        setModalCard(item.card);
                      }
                    }}
                    className={`w-full aspect-[2/3] max-w-[180px] rounded-2xl cursor-pointer perspective-1000 transition-transform hover:scale-105 ${
                      !item.flipped ? 'animate-pulse' : ''
                    }`}
                  >
                    <div
                      className={`relative w-full h-full rounded-2xl transition-transform duration-700 transform-style-3d shadow-xl ${
                        item.flipped ? 'rotate-y-180' : ''
                      }`}
                    >
                      {/* Front: Unflipped (Card Back design) */}
                      <div className="absolute inset-0 w-full h-full rounded-2xl bg-gradient-to-br from-indigo-900 via-purple-900 to-slate-900 border-2 border-purple-400/40 p-3 flex flex-col items-center justify-between backface-hidden shadow-inner">
                        <div className="w-full text-right text-[10px] text-purple-400">✦</div>
                        <div className="w-12 h-12 rounded-full border border-purple-400/30 flex items-center justify-center text-xl bg-purple-950/60">
                          🌙
                        </div>
                        <div className="text-[10px] font-bold text-purple-300 tracking-widest uppercase">
                          TOUCH TO FLIP
                        </div>
                      </div>

                      {/* Back: Flipped (Card Front details) */}
                      <div className="absolute inset-0 w-full h-full rounded-2xl bg-gradient-to-br from-purple-950 to-slate-900 border-2 border-amber-400/60 p-3 flex flex-col items-center justify-between rotate-y-180 backface-hidden text-center shadow-2xl">
                        <span className="text-[10px] font-bold text-amber-300 tracking-wider">
                          NO. {item.card.id}
                        </span>
                        <div className="text-4xl my-1">{item.card.emoji}</div>
                        <div>
                          <h4 className="text-xs font-bold text-amber-200 kawaii-font">
                            {item.card.nameKo}
                          </h4>
                          <p className="text-[9px] text-purple-300/80 mt-0.5 line-clamp-1">
                            {item.card.keyword}
                          </p>
                        </div>
                        <button className="text-[9px] bg-amber-400/20 hover:bg-amber-400/40 text-amber-300 px-2 py-0.5 rounded-full border border-amber-400/40">
                          상세보기 🔍
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Card Detail Modal */}
      {modalCard && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-xs z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-[#1A1C2E] border border-purple-500/40 rounded-3xl max-w-sm w-full p-6 text-white space-y-4 max-h-[85vh] overflow-y-auto relative animate-in zoom-in-95 duration-200">
            <button
              onClick={() => setModalCard(null)}
              className="absolute top-4 right-4 p-1.5 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="text-center space-y-2 pt-2">
              <div className="text-5xl">{modalCard.emoji}</div>
              <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest block">MAJOR ARCANA</span>
              <h3 className="text-lg font-bold text-purple-100 kawaii-font">
                {modalCard.nameKo} ({modalCard.name})
              </h3>
              <p className="text-xs text-purple-300 font-medium">
                키워드: {modalCard.keyword}
              </p>
            </div>

            <div className="p-3 bg-purple-950/70 rounded-2xl border border-purple-800/60 text-xs text-purple-200 leading-relaxed">
              {modalCard.summary}
            </div>

            <div className="space-y-2.5 text-xs">
              <div className="p-3 rounded-2xl bg-pink-950/40 border border-pink-800/40 space-y-1">
                <span className="font-bold text-pink-300 flex items-center gap-1">
                  <Heart className="w-3.5 h-3.5 text-pink-400" /> 애정운 해석
                </span>
                <p className="text-[11px] text-pink-200/90 leading-relaxed">{modalCard.loveReading}</p>
              </div>

              <div className="p-3 rounded-2xl bg-indigo-950/40 border border-indigo-800/40 space-y-1">
                <span className="font-bold text-indigo-300 flex items-center gap-1">
                  <Briefcase className="w-3.5 h-3.5 text-indigo-400" /> 커리어 / 학업 해석
                </span>
                <p className="text-[11px] text-indigo-200/90 leading-relaxed">{modalCard.careerReading}</p>
              </div>
            </div>

            <div className="p-3 bg-amber-950/40 rounded-2xl border border-amber-800/40 text-xs text-amber-200">
              <span className="font-bold block mb-0.5 text-amber-300">💡 타로 조언</span>
              <p className="text-[11px] leading-relaxed">{modalCard.advice}</p>
            </div>

            <button
              onClick={() => setModalCard(null)}
              className="w-full py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold rounded-2xl text-xs shadow-md transition-all"
            >
              닫기
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
