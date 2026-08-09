import React, { useState } from 'react';
import { UserProfile, DailyFortune } from '../types/fortune';
import { X, Share2, Copy, Check, Sparkles, Heart, Coins, Briefcase } from 'lucide-react';
import { Language } from '../utils/i18n';

interface ShareCardModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: UserProfile;
  dailyFortune: DailyFortune;
  lang: Language;
}

export const ShareCardModal: React.FC<ShareCardModalProps> = ({
  isOpen,
  onClose,
  user,
  dailyFortune,
  lang
}) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const shareText = `🔮 [TODAY SAJU] ${user.name}님의 오늘 사주 운세 점수!\n🍀 전체운: ${dailyFortune.score}점\n❤️ 연애운: ${dailyFortune.loveScore}점 | 💰 재물운: ${dailyFortune.wealthScore}점 | 💼 일/학업: ${dailyFortune.studyScore}점\n💬 "${dailyFortune.headline}"\n\n지금 나와의 오늘의 궁합 확인하기 👉 ${window.location.origin}`;

  const handleCopyText = () => {
    navigator.clipboard.writeText(shareText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleWebShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${user.name}님의 오늘 사주 운세`,
          text: shareText,
          url: window.location.origin
        });
      } catch (err) {
        console.log('Share canceled', err);
      }
    } else {
      handleCopyText();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-slate-900 text-white rounded-3xl p-6 max-w-sm w-full space-y-5 border border-pink-500/30 shadow-2xl relative">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-slate-300 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Title */}
        <div className="text-center space-y-1">
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-pink-400">
            SHARE CARD
          </span>
          <h3 className="text-base font-extrabold kawaii-font">
            오늘의 사주 공유 카드
          </h3>
        </div>

        {/* Printable Aesthetic Card Preview */}
        <div className="p-5 bg-gradient-to-b from-purple-900/90 via-pink-900/80 to-slate-950 rounded-2xl border border-pink-400/40 shadow-xl space-y-4 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 p-3 opacity-20 text-4xl">🔮</div>

          {/* User Info */}
          <div className="flex flex-col items-center gap-1">
            <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-pink-500 to-rose-400 flex items-center justify-center text-3xl shadow-lg border-2 border-white/20">
              {user.avatar}
            </div>
            <h4 className="text-sm font-extrabold text-white kawaii-font mt-1">{user.name}</h4>
            <span className="text-[10px] text-pink-300 font-mono">{user.userId || '@me'}</span>
          </div>

          {/* Today Main Score */}
          <div className="py-2 px-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/10 inline-block">
            <span className="text-[10px] text-pink-200 block uppercase font-extrabold">TODAY SCORE</span>
            <span className="text-3xl font-black text-pink-300 kawaii-font">
              🍀 {dailyFortune.score}점
            </span>
          </div>

          {/* Summary Headline */}
          <div className="p-3 bg-white/5 rounded-xl border border-white/10 text-xs font-semibold text-pink-100 italic">
            "{dailyFortune.headline}"
          </div>

          {/* Sub Scores Grid */}
          <div className="grid grid-cols-3 gap-2 text-xs">
            <div className="p-2 bg-white/5 rounded-xl">
              <span className="text-[9px] text-pink-300 block">❤️ 연애운</span>
              <span className="font-extrabold text-white">{dailyFortune.loveScore}점</span>
            </div>
            <div className="p-2 bg-white/5 rounded-xl">
              <span className="text-[9px] text-amber-300 block">💰 재물운</span>
              <span className="font-extrabold text-white">{dailyFortune.wealthScore}점</span>
            </div>
            <div className="p-2 bg-white/5 rounded-xl">
              <span className="text-[9px] text-blue-300 block">💼 일/공부</span>
              <span className="font-extrabold text-white">{dailyFortune.studyScore}점</span>
            </div>
          </div>

          {/* Footer Branding */}
          <div className="text-[9px] text-pink-300/70 pt-1 font-mono">
            ✨ 사주로 노는 소셜 앱 | @SAJU_FRIENDS
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          <button
            onClick={handleCopyText}
            className="flex-1 py-3 bg-white/10 hover:bg-white/20 text-white font-bold rounded-2xl text-xs flex items-center justify-center gap-1.5 transition-all"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            {copied ? '복사 완료!' : '텍스트 복사'}
          </button>
          <button
            onClick={handleWebShare}
            className="flex-1 py-3 bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white font-bold rounded-2xl text-xs flex items-center justify-center gap-1.5 shadow-lg transition-all kawaii-font"
          >
            <Share2 className="w-4 h-4" />
            친구에게 공유하기
          </button>
        </div>
      </div>
    </div>
  );
};
