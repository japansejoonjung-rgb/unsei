import React, { useState } from 'react';
import { Bell, User, Calendar, Globe } from 'lucide-react';
import { UserProfile } from '../types/fortune';
import { Language, dictionary } from '../utils/i18n';

interface HeaderProps {
  user: UserProfile;
  onOpenProfile: () => void;
  onOpenCalendar: () => void;
  isMobileFrame: boolean;
  onToggleFrame: () => void;
  lang: Language;
  onToggleLang: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  user,
  onOpenProfile,
  onOpenCalendar,
  isMobileFrame,
  onToggleFrame,
  lang,
  onToggleLang
}) => {
  const [showNotification, setShowNotification] = useState(false);
  const t = dictionary[lang];

  return (
    <header className="w-full bg-white/95 backdrop-blur-md border-b border-pink-100 sticky top-0 z-40 px-2 sm:px-3 py-2 shadow-2xs">
      <div className="max-w-4xl mx-auto flex items-center justify-between gap-1 sm:gap-2">
        {/* Left: App Title (Simplified without icon or '포스텔러사주') */}
        <div className="flex items-center shrink-0">
          <span className="text-xs sm:text-sm font-black text-pink-600 kawaii-font tracking-tight">
            소셜사주
          </span>
        </div>

        {/* Right Action Buttons - Compact & Guaranteed Single-Row No-Scroll */}
        <div className="flex items-center justify-end gap-1.5 sm:gap-2 flex-1">
          {/* 1. Language Toggle Button */}
          <button
            onClick={onToggleLang}
            className="h-8 px-2 sm:px-2.5 rounded-xl bg-purple-50 hover:bg-purple-100 text-purple-700 border border-purple-200 text-xs font-bold flex items-center gap-1 transition-all shrink-0 active:scale-95"
            title="언어 변경"
          >
            <Globe className="w-3.5 h-3.5 text-purple-600 shrink-0" />
            <span className="text-[11px] font-extrabold">{lang === 'ko' ? '한국어 🇰🇷' : '日本語 🇯🇵'}</span>
          </button>

          {/* 2. Calendar Button */}
          <button
            onClick={onOpenCalendar}
            className="h-8 px-2 sm:px-2.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200/80 text-xs font-bold flex items-center gap-1 transition-all shrink-0 active:scale-95"
            title="사주 캘린더"
          >
            <Calendar className="w-3.5 h-3.5 text-amber-600 shrink-0" />
            <span className="text-[11px] font-extrabold">{t.calendar}</span>
          </button>

          {/* 3. Notification Bell */}
          <div className="relative shrink-0">
            <button
              onClick={() => setShowNotification(!showNotification)}
              className="w-8 h-8 rounded-xl bg-slate-50 hover:bg-pink-50 border border-slate-200 flex items-center justify-center text-slate-700 transition-all active:scale-95 relative"
              aria-label={t.notifications}
              title={t.notifications}
            >
              <Bell className="w-3.5 h-3.5 text-slate-600" />
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-pink-500 animate-ping"></span>
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-pink-500"></span>
            </button>

            {/* Notification Popover */}
            {showNotification && (
              <div className="absolute right-0 mt-2 w-72 bg-white rounded-2xl shadow-xl border border-pink-100 p-4 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                <div className="flex justify-between items-center mb-3 pb-2 border-b border-slate-100">
                  <h4 className="text-xs font-bold text-slate-800 flex items-center gap-1">
                    🔔 {t.notifications}
                  </h4>
                  <button
                    onClick={() => setShowNotification(false)}
                    className="text-[10px] text-slate-400 hover:text-slate-600 font-bold"
                  >
                    ✖
                  </button>
                </div>
                <div className="space-y-2 text-xs">
                  <div className="p-2.5 rounded-xl bg-pink-50/80 border border-pink-100">
                    <p className="font-bold text-pink-700">✨ 오늘의 행운 지수 95점!</p>
                    <p className="text-[11px] text-slate-600 mt-0.5">
                      오후 2시 연애운과 금전운이 최고조에 달합니다.
                    </p>
                  </div>
                  <div className="p-2.5 rounded-xl bg-amber-50/80 border border-amber-100">
                    <p className="font-bold text-amber-800">💌 새 그룹 소식</p>
                    <p className="text-[11px] text-slate-600 mt-0.5">
                      친구들이 오늘의 사주 랭킹을 확인했습니다.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 4. Profile Button */}
          <button
            onClick={onOpenProfile}
            className="h-8 px-2 sm:px-2.5 rounded-xl bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white shadow-xs transition-all active:scale-95 border border-pink-300 flex items-center gap-1 shrink-0"
            title="프로필 보기 및 수정"
          >
            <span className="text-xs shrink-0">{user.avatar || '✨'}</span>
            <span className="text-[11px] font-extrabold whitespace-nowrap leading-none">
              {user.name}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};
