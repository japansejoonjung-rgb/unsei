import React, { useState } from 'react';
import { UserProfile, DailyFortune } from '../types/fortune';
import { Sparkles, RefreshCw, Share2, Calendar as CalendarIcon, Heart, Coins, Briefcase, Compass, Clock, ShieldCheck } from 'lucide-react';
import { Language, dictionary } from '../utils/i18n';

interface HomeTabProps {
  user: UserProfile;
  fortune: DailyFortune;
  onOpenShareCard: () => void;
  onRefreshFortune: () => void;
  lang: Language;
}

export const HomeTab: React.FC<HomeTabProps> = ({
  user,
  fortune,
  onOpenShareCard,
  onRefreshFortune,
  lang
}) => {
  const t = dictionary[lang];
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Today's formatted date string (e.g., 8월 10일 월요일)
  const todayDateObj = new Date();
  const dateFormatted = `${todayDateObj.getMonth() + 1}월 ${todayDateObj.getDate()}일`;
  const dayNames = ['일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일'];
  const dayFormatted = dayNames[todayDateObj.getDay()];

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      onRefreshFortune();
      setIsRefreshing(false);
    }, 600);
  };

  return (
    <div className="p-4 sm:p-5 flex-1 bg-gradient-to-b from-[#FFF5F5] via-white to-pink-50/30 overflow-y-auto space-y-4">
      {/* Top Today Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-1.5 text-pink-600 font-black text-xs kawaii-font">
            <CalendarIcon className="w-3.5 h-3.5 text-pink-500" />
            <span>{dateFormatted} {dayFormatted}</span>
          </div>
          <h2 className="text-lg font-extrabold text-slate-800 kawaii-font">
            오늘의 {user.name} 운세 🔮
          </h2>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={onOpenShareCard}
            className="px-2.5 py-1.5 rounded-2xl bg-pink-100 hover:bg-pink-200 text-pink-700 font-extrabold text-xs flex items-center gap-1 transition-all active:scale-95 shadow-2xs"
            title="오늘 카드 공유하기"
          >
            <Share2 className="w-3.5 h-3.5 text-pink-600" />
            <span>공유</span>
          </button>
          <button
            onClick={handleRefresh}
            className="w-8 h-8 rounded-2xl bg-white flex items-center justify-center shadow-2xs border border-pink-100 text-pink-500 hover:bg-pink-50 transition-transform active:scale-90"
            title="운세 다시 뽑기"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {/* TODAY ME MAIN FORTUNE CARD */}
      <div className="bg-white/90 backdrop-blur-md rounded-3xl p-5 shadow-lg shadow-pink-100/60 border border-pink-100 space-y-4 relative overflow-hidden">
        <div className="flex items-center justify-between border-b border-pink-100 pb-3">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-2xl bg-pink-100 text-pink-600 flex items-center justify-center text-xl shadow-inner">
              {user.avatar || '✨'}
            </div>
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-pink-500 block">
                MY TODAY FORTUNE
              </span>
              <h3 className="text-sm font-extrabold text-slate-800 kawaii-font">
                {t.todayMe} 종합 총운
              </h3>
            </div>
          </div>
          <div className="text-right">
            <span className="text-[10px] font-bold text-slate-400 block">오늘 총운 점수</span>
            <span className="text-3xl font-black text-pink-500 kawaii-font">
              🍀 {fortune.score}점
            </span>
          </div>
        </div>

        {/* AI Key Short Sentence */}
        <div className="p-3.5 bg-gradient-to-r from-pink-50 via-purple-50 to-indigo-50 rounded-2xl border border-pink-200/60 text-xs font-bold text-slate-800 flex items-start gap-2.5">
          <Sparkles className="w-4 h-4 text-pink-500 shrink-0 mt-0.5" />
          <p className="leading-relaxed text-slate-800">
            "{fortune.headline}"
          </p>
        </div>

        {/* Detailed AI Advice Box */}
        {fortune.advice && (
          <div className="p-3.5 bg-slate-50/80 rounded-2xl border border-slate-200/80 text-xs text-slate-700 leading-relaxed space-y-1">
            <span className="text-[10px] font-black uppercase text-pink-600 block">
              💡 오늘의 조언
            </span>
            <p className="font-medium">{fortune.advice}</p>
          </div>
        )}

        {/* 4 Sub Scores */}
        <div className="grid grid-cols-4 gap-2 text-center text-xs pt-1">
          <div className="p-2.5 rounded-2xl bg-pink-50/80 border border-pink-100">
            <span className="text-pink-500 block text-[10px] font-bold">❤️ 연애</span>
            <span className="font-black text-slate-800 kawaii-font text-sm">{fortune.loveScore}점</span>
          </div>
          <div className="p-2.5 rounded-2xl bg-amber-50/80 border border-amber-100">
            <span className="text-amber-600 block text-[10px] font-bold">💰 재물</span>
            <span className="font-black text-slate-800 kawaii-font text-sm">{fortune.wealthScore}점</span>
          </div>
          <div className="p-2.5 rounded-2xl bg-blue-50/80 border border-blue-100">
            <span className="text-blue-600 block text-[10px] font-bold">💼 일/공부</span>
            <span className="font-black text-slate-800 kawaii-font text-sm">{fortune.studyScore}점</span>
          </div>
          <div className="p-2.5 rounded-2xl bg-emerald-50/80 border border-emerald-100">
            <span className="text-emerald-600 block text-[10px] font-bold">👥 관계</span>
            <span className="font-black text-slate-800 kawaii-font text-sm">{fortune.healthScore}점</span>
          </div>
        </div>
      </div>

      {/* Lucky Elements Section */}
      <div className="p-4 bg-gradient-to-br from-purple-900 via-indigo-900 to-slate-900 text-white rounded-3xl shadow-md space-y-3">
        <div className="flex items-center justify-between border-b border-white/10 pb-2">
          <span className="text-xs font-extrabold text-pink-300 kawaii-font flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-amber-300" /> 오늘의 행운 기운
          </span>
          <span className="text-[10px] bg-white/10 px-2 py-0.5 rounded-full text-purple-200">
            {fortune.luckyTime || '오후 2시 ~ 4시'}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="p-2.5 bg-white/10 backdrop-blur-xs rounded-2xl border border-white/10">
            <span className="text-[10px] text-pink-300 block">🎨 행운의 컬러</span>
            <span className="font-extrabold text-white mt-0.5 block">{fortune.luckyColor || '로즈 핑크'}</span>
          </div>
          <div className="p-2.5 bg-white/10 backdrop-blur-xs rounded-2xl border border-white/10">
            <span className="text-[10px] text-amber-300 block">🎁 행운의 아이템</span>
            <span className="font-extrabold text-white mt-0.5 block">{fortune.luckyItem || '따뜻한 차 & 다이어리'}</span>
          </div>
        </div>
      </div>
    </div>
  );
};



