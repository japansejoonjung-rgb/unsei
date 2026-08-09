import React from 'react';
import { Language, dictionary } from '../utils/i18n';

export type TabType = 'home' | 'together' | 'compatibility' | 'more' | 'menu';

interface BottomNavProps {
  activeTab: TabType;
  onChangeTab: (tab: TabType) => void;
  lang?: Language;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onChangeTab, lang = 'ko' }) => {
  const t = dictionary[lang] || dictionary.ko;

  return (
    <div className="h-16 border-t flex justify-around items-center px-1 bg-white/95 backdrop-blur-md border-pink-100 text-slate-700 shadow-sm">
      {/* Tab 1: Home (오늘의 나) */}
      <button
        onClick={() => onChangeTab('home')}
        className={`flex flex-col items-center gap-0.5 transition-all duration-200 px-1 ${
          activeTab === 'home'
            ? 'scale-105 opacity-100 font-bold text-pink-500'
            : 'opacity-50 hover:opacity-80'
        }`}
      >
        <span className="text-base">🔮</span>
        <span className="text-[10px] kawaii-font whitespace-nowrap">{t.todayMe}</span>
      </button>

      {/* Tab 2: Together & Friends (오늘의 우리) */}
      <button
        onClick={() => onChangeTab('together')}
        className={`flex flex-col items-center gap-0.5 transition-all duration-200 px-1 relative ${
          activeTab === 'together'
            ? 'scale-105 opacity-100 font-bold text-pink-500'
            : 'opacity-50 hover:opacity-80'
        }`}
      >
        <div className="relative">
          <span className="text-base">👥</span>
          <span className="absolute -top-1 -right-2 bg-pink-500 text-white text-[7px] font-black px-1 rounded-full animate-bounce">
            HOT
          </span>
        </div>
        <span className="text-[10px] kawaii-font whitespace-nowrap">{t.todayUs}</span>
      </button>

      {/* Tab 3: Compatibility (1:1 궁합) */}
      <button
        onClick={() => onChangeTab('compatibility')}
        className={`flex flex-col items-center gap-0.5 transition-all duration-200 px-1 ${
          activeTab === 'compatibility'
            ? 'scale-105 opacity-100 font-bold text-pink-500'
            : 'opacity-50 hover:opacity-80'
        }`}
      >
        <span className="text-base">💖</span>
        <span className="text-[10px] kawaii-font whitespace-nowrap">{t.compatibility}</span>
      </button>

      {/* Tab 4: Tarot & Free Readings (타로/운세) */}
      <button
        onClick={() => onChangeTab('more')}
        className={`flex flex-col items-center gap-0.5 transition-all duration-200 px-1 ${
          activeTab === 'more'
            ? 'scale-105 opacity-100 font-bold text-pink-500'
            : 'opacity-50 hover:opacity-80'
        }`}
      >
        <span className="text-base">🃏</span>
        <span className="text-[10px] kawaii-font whitespace-nowrap">{t.tarot}</span>
      </button>

      {/* Tab 5: Menu & Settings (메뉴) */}
      <button
        onClick={() => onChangeTab('menu')}
        className={`flex flex-col items-center gap-0.5 transition-all duration-200 px-1 ${
          activeTab === 'menu'
            ? 'scale-105 opacity-100 font-bold text-pink-500'
            : 'opacity-50 hover:opacity-80'
        }`}
      >
        <span className="text-base">⚙️</span>
        <span className="text-[10px] kawaii-font whitespace-nowrap">{t.menu}</span>
      </button>
    </div>
  );
};
