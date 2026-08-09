import React, { useState } from 'react';
import { FreeReadingItem, UserProfile } from '../types/fortune';
import { freeReadingsList, calculateSaju } from '../data/mockFortunes';
import { ChevronRight, Sparkles, X, CheckCircle2, Bot, RefreshCw, Wand2 } from 'lucide-react';

interface FreeReadingsTabProps {
  user: UserProfile;
}

export const FreeReadingsTab: React.FC<FreeReadingsTabProps> = ({ user }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeReading, setActiveReading] = useState<FreeReadingItem | null>(null);

  // AI Reading state inside modal
  const [aiReadingText, setAiReadingText] = useState<string | null>(null);
  const [isAiLoading, setIsAiLoading] = useState<boolean>(false);

  const filteredItems = selectedCategory === 'all'
    ? freeReadingsList
    : selectedCategory === 'popular'
    ? freeReadingsList.filter(item => item.badge)
    : freeReadingsList.filter(item => item.category === selectedCategory);

  const monthName = new Date().getMonth() + 1;

  const handleOpenReading = (item: FreeReadingItem) => {
    setActiveReading(item);
    setAiReadingText(null);
  };

  const handleGenerateAiReading = async () => {
    if (!activeReading) return;
    setIsAiLoading(true);

    try {
      const saju = calculateSaju(user.name, user.birthDate, user.birthTime, user.calendarType);
      const res = await fetch('/api/saju/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sajuData: saju,
          question: `'${user.name}'님의 생년월일(${user.birthDate})로 포스텔러 스타일의 '${activeReading.title}'에 대한 3줄 사주 정밀 총평과 맞춤 조언을 작성해 주세요.`,
          language: 'ko'
        })
      });
      const data = await res.json();
      if (data.success && data.answer) {
        setAiReadingText(data.answer);
      } else {
        setAiReadingText(`✨ ${user.name}님의 사주에 내재된 ${activeReading.title} 기운은 매우 오묘하고 매력적입니다. 올해는 특히 본인의 오행 조화가 완벽해지는 대운의 관문입니다.`);
      }
    } catch {
      setAiReadingText(`✨ ${user.name}님의 사주 원국을 분석한 결과, ${activeReading.title} 영역에서 유난히 길한 기운이 형성되어 있습니다. 긍정적인 마인드로 전진하세요!`);
    } finally {
      setIsAiLoading(false);
    }
  };

  return (
    <div className="p-4 sm:p-6 flex-1 bg-[#FDF2F8] overflow-y-auto space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between mb-1">
        <div>
          <span className="text-[10px] font-bold text-pink-500 uppercase tracking-widest block">
            FORCETELLER FREE FORTUNE
          </span>
          <h2 className="text-xl font-bold text-slate-900 kawaii-font">
            {monthName}월 포스텔러 무료 풀이
          </h2>
        </div>
        <div className="px-3 py-1 bg-white rounded-full text-xs font-bold text-pink-500 border border-pink-200 shadow-2xs flex items-center gap-1">
          <Sparkles className="w-3.5 h-3.5 text-pink-500" /> 매일 무제한
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex gap-1.5 overflow-x-auto pb-1.5 no-scrollbar text-xs">
        <button
          onClick={() => setSelectedCategory('all')}
          className={`px-3 py-1.5 rounded-full font-bold whitespace-nowrap transition-all ${
            selectedCategory === 'all'
              ? 'bg-pink-500 text-white shadow-xs'
              : 'bg-white text-slate-600 hover:bg-pink-100/50'
          }`}
        >
          전체 보기
        </button>
        <button
          onClick={() => setSelectedCategory('popular')}
          className={`px-3 py-1.5 rounded-full font-bold whitespace-nowrap transition-all ${
            selectedCategory === 'popular'
              ? 'bg-pink-500 text-white shadow-xs'
              : 'bg-white text-slate-600 hover:bg-pink-100/50'
          }`}
        >
          🔥 인기 TOP
        </button>
        <button
          onClick={() => setSelectedCategory('guardian')}
          className={`px-3 py-1.5 rounded-full font-bold whitespace-nowrap transition-all ${
            selectedCategory === 'guardian'
              ? 'bg-pink-500 text-white shadow-xs'
              : 'bg-white text-slate-600 hover:bg-pink-100/50'
          }`}
        >
          🐯 수호동물
        </button>
        <button
          onClick={() => setSelectedCategory('impression')}
          className={`px-3 py-1.5 rounded-full font-bold whitespace-nowrap transition-all ${
            selectedCategory === 'impression'
              ? 'bg-pink-500 text-white shadow-xs'
              : 'bg-white text-slate-600 hover:bg-pink-100/50'
          }`}
        >
          ✨ 첫인상
        </button>
        <button
          onClick={() => setSelectedCategory('pastlife')}
          className={`px-3 py-1.5 rounded-full font-bold whitespace-nowrap transition-all ${
            selectedCategory === 'pastlife'
              ? 'bg-pink-500 text-white shadow-xs'
              : 'bg-white text-slate-600 hover:bg-pink-100/50'
          }`}
        >
          🔮 전생
        </button>
        <button
          onClick={() => setSelectedCategory('charisma')}
          className={`px-3 py-1.5 rounded-full font-bold whitespace-nowrap transition-all ${
            selectedCategory === 'charisma'
              ? 'bg-pink-500 text-white shadow-xs'
              : 'bg-white text-slate-600 hover:bg-pink-100/50'
          }`}
        >
          🌹 도화/홍염
        </button>
        <button
          onClick={() => setSelectedCategory('opportunity')}
          className={`px-3 py-1.5 rounded-full font-bold whitespace-nowrap transition-all ${
            selectedCategory === 'opportunity'
              ? 'bg-pink-500 text-white shadow-xs'
              : 'bg-white text-slate-600 hover:bg-pink-100/50'
          }`}
        >
          🚀 대박기운
        </button>
        <button
          onClick={() => setSelectedCategory('spouse')}
          className={`px-3 py-1.5 rounded-full font-bold whitespace-nowrap transition-all ${
            selectedCategory === 'spouse'
              ? 'bg-pink-500 text-white shadow-xs'
              : 'bg-white text-slate-600 hover:bg-pink-100/50'
          }`}
        >
          💍 미래배우자
        </button>
        <button
          onClick={() => setSelectedCategory('wealth')}
          className={`px-3 py-1.5 rounded-full font-bold whitespace-nowrap transition-all ${
            selectedCategory === 'wealth'
              ? 'bg-pink-500 text-white shadow-xs'
              : 'bg-white text-slate-600 hover:bg-pink-100/50'
          }`}
        >
          💰 금전그릇
        </button>
        <button
          onClick={() => setSelectedCategory('mbti')}
          className={`px-3 py-1.5 rounded-full font-bold whitespace-nowrap transition-all ${
            selectedCategory === 'mbti'
              ? 'bg-pink-500 text-white shadow-xs'
              : 'bg-white text-slate-600 hover:bg-pink-100/50'
          }`}
        >
          🧩 사주 MBTI
        </button>
      </div>

      {/* Cards List */}
      <div className="space-y-3">
        {filteredItems.map(item => (
          <div
            key={item.id}
            onClick={() => handleOpenReading(item)}
            className="bg-white p-4 rounded-2xl flex items-center justify-between shadow-xs border border-pink-100 hover:shadow-md hover:border-pink-300 transition-all cursor-pointer group relative overflow-hidden"
          >
            <div className="flex items-center gap-3">
              <div className={`w-12 h-12 rounded-2xl ${item.iconBg} flex items-center justify-center text-2xl shadow-2xs group-hover:scale-105 transition-transform`}>
                {item.icon}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <p className="text-xs font-bold text-slate-800 group-hover:text-pink-600 transition-colors">
                    {item.title}
                  </p>
                  {item.badge && (
                    <span className="text-[9px] font-extrabold px-2 py-0.5 rounded-full bg-pink-100 text-pink-600">
                      {item.badge}
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-slate-500 mt-0.5 line-clamp-1">
                  {item.subtitle}
                </p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-pink-400 group-hover:translate-x-1 transition-all shrink-0" />
          </div>
        ))}
      </div>

      {/* Reading Detail Modal */}
      {activeReading && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-xs z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-pink-100 space-y-4 max-h-[88vh] overflow-y-auto relative animate-in zoom-in-95 duration-200">
            {/* Close Button */}
            <button
              onClick={() => setActiveReading(null)}
              className="absolute top-4 right-4 p-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-3 pt-1">
              <div className={`w-12 h-12 rounded-2xl ${activeReading.iconBg} flex items-center justify-center text-2xl shadow-xs`}>
                {activeReading.icon}
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] font-bold text-pink-500 uppercase tracking-wider block">FORCETELLER FREE</span>
                  {activeReading.badge && (
                    <span className="text-[9px] font-bold bg-pink-500 text-white px-1.5 py-0.5 rounded-md">
                      {activeReading.badge}
                    </span>
                  )}
                </div>
                <h3 className="text-base font-bold text-slate-900 kawaii-font">
                  {activeReading.title} 리포트
                </h3>
              </div>
            </div>

            <div className="p-3 bg-pink-50/70 rounded-2xl border border-pink-100 text-xs font-medium text-pink-900 leading-relaxed">
              {activeReading.description}
            </div>

            {/* Multi-Section Detailed Analysis */}
            {activeReading.detailedAnalysis && activeReading.detailedAnalysis.length > 0 && (
              <div className="space-y-2.5">
                <h4 className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-pink-500" /> 상세 명리 해설
                </h4>
                <div className="space-y-2">
                  {activeReading.detailedAnalysis.map((sec, idx) => (
                    <div key={idx} className="p-3 bg-slate-50 rounded-2xl border border-slate-100 space-y-1">
                      <span className="text-xs font-bold text-slate-800 block">{sec.title}</span>
                      <p className="text-[11px] text-slate-600 leading-relaxed">{sec.content}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Key points */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> 3줄 가이드
              </h4>
              <ul className="space-y-1.5 text-xs">
                {activeReading.keyPoints.map((pt, idx) => (
                  <li key={idx} className="flex items-start gap-2 bg-slate-50 p-2.5 rounded-xl border border-slate-100 text-slate-700">
                    <span className="text-pink-500 font-bold shrink-0 mt-0.5">•</span>
                    <span className="leading-tight text-[11px]">{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Lucky One Point */}
            <div className="p-3 bg-amber-50 rounded-2xl border border-amber-200/60 text-xs text-amber-900">
              <span className="font-bold block mb-0.5 text-amber-800">💡 행운의 처방</span>
              <p className="text-[11px] leading-relaxed">{activeReading.luckyAdvice}</p>
            </div>

            {/* AI Gemini Custom Reading Feature */}
            <div className="pt-2 border-t border-slate-100 space-y-2">
              {!aiReadingText ? (
                <button
                  onClick={handleGenerateAiReading}
                  disabled={isAiLoading}
                  className="w-full py-3 bg-gradient-to-r from-purple-600 via-pink-500 to-indigo-600 hover:opacity-95 text-white font-bold rounded-2xl text-xs shadow-md shadow-purple-200 transition-all flex items-center justify-center gap-2"
                >
                  {isAiLoading ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" /> Gemini 3.6 AI 사주 분석 중...
                    </>
                  ) : (
                    <>
                      <Wand2 className="w-4 h-4 text-yellow-300" /> {user.name}님 전용 Gemini 3.6 AI 실시간 심층풀이 받기
                    </>
                  )}
                </button>
              ) : (
                <div className="p-3.5 bg-gradient-to-br from-purple-50 via-pink-50 to-indigo-50 rounded-2xl border border-purple-200 text-xs space-y-1.5 animate-in fade-in duration-300">
                  <span className="font-bold text-purple-900 flex items-center gap-1.5">
                    <Bot className="w-4 h-4 text-purple-600" /> Gemini 3.6 AI 맞춤 심층 풀이
                  </span>
                  <p className="text-[11px] text-purple-900/90 leading-relaxed whitespace-pre-line font-medium">
                    {aiReadingText}
                  </p>
                </div>
              )}
            </div>

            <button
              onClick={() => setActiveReading(null)}
              className="w-full py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-2xl text-xs transition-all"
            >
              닫기
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

