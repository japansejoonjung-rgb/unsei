import React, { useState } from 'react';
import { Friend, UserProfile, ReactionRecord } from '../types/fortune';
import { X, Heart, MessageCircle, Flame, Sparkles, Send, Coins, Users, Plane, Briefcase } from 'lucide-react';
import { Language, dictionary } from '../utils/i18n';

interface FriendProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  friend: Friend | null;
  user: UserProfile;
  reactions: ReactionRecord[];
  onAddReaction: (friendId: string, reaction: string) => void;
  lang: Language;
}

export const FriendProfileModal: React.FC<FriendProfileModalProps> = ({
  isOpen,
  onClose,
  friend,
  user,
  reactions,
  onAddReaction,
  lang
}) => {
  const t = dictionary[lang];
  const [selectedEmoji, setSelectedEmoji] = useState<string | null>(null);

  if (!isOpen || !friend) return null;

  // Filter reactions for this friend
  const friendReactions = reactions.filter(r => r.targetFriendId === friend.id);

  // Categories for today's compatibility
  const compatCats = [
    { label: '❤️ 감정/연애', score: friend.loveScore || 90, color: 'text-pink-600 bg-pink-50 border-pink-200' },
    { label: '💬 대화', score: Math.min(100, (friend.todayScore + 5)), color: 'text-blue-600 bg-blue-50 border-blue-200' },
    { label: '🍻 놀이', score: Math.min(100, (friend.todayScore + 2)), color: 'text-purple-600 bg-purple-50 border-purple-200' },
    { label: '💰 소비', score: friend.wealthScore || 80, color: 'text-amber-700 bg-amber-50 border-amber-200' },
    { label: '💼 협업', score: friend.studyScore || 85, color: 'text-indigo-600 bg-indigo-50 border-indigo-200' },
    { label: '✈️ 여행', score: Math.min(100, (friend.todayScore + 8)), color: 'text-emerald-600 bg-emerald-50 border-emerald-200' }
  ];

  const handleSendReaction = (emoji: string) => {
    onAddReaction(friend.id, emoji);
    setSelectedEmoji(emoji);
    setTimeout(() => setSelectedEmoji(null), 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white text-slate-800 rounded-3xl p-6 max-w-sm w-full space-y-4 border border-pink-100 shadow-2xl relative max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 transition-colors z-10"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Friend Header */}
        <div className="text-center pt-2 space-y-1">
          <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-pink-100 to-purple-100 border-2 border-pink-300 flex items-center justify-center text-3xl mx-auto shadow-sm">
            {friend.avatar}
          </div>
          <h3 className="text-base font-extrabold kawaii-font text-slate-900 mt-1">
            오늘의 {friend.name}
          </h3>
          <span className="text-[10px] text-slate-400 font-mono">{friend.userId}</span>
        </div>

        {/* Friend's Today Fortune Scores Card */}
        <div className="p-4 bg-gradient-to-br from-pink-50 to-rose-50 rounded-2xl border border-pink-200/80 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-pink-700">🔮 오늘의 전체 운세</span>
            <span className="text-2xl font-black text-pink-600 kawaii-font">
              🍀 {friend.todayScore}점
            </span>
          </div>

          <div className="p-2.5 bg-white/80 rounded-xl border border-pink-100 text-xs text-slate-700 leading-snug">
            "{friend.todayStatus}"
          </div>

          {/* Sub Scores Bar */}
          <div className="grid grid-cols-4 gap-1.5 text-center text-[10px] pt-1">
            <div className="p-1.5 bg-white rounded-lg border border-pink-100">
              <span className="text-pink-500 block font-bold">연애</span>
              <span className="font-extrabold text-slate-800">{friend.loveScore}점</span>
            </div>
            <div className="p-1.5 bg-white rounded-lg border border-pink-100">
              <span className="text-amber-600 block font-bold">재물</span>
              <span className="font-extrabold text-slate-800">{friend.wealthScore}점</span>
            </div>
            <div className="p-1.5 bg-white rounded-lg border border-pink-100">
              <span className="text-blue-600 block font-bold">학업</span>
              <span className="font-extrabold text-slate-800">{friend.studyScore}점</span>
            </div>
            <div className="p-1.5 bg-white rounded-lg border border-pink-100">
              <span className="text-emerald-600 block font-bold">건강</span>
              <span className="font-extrabold text-slate-800">{friend.healthScore}점</span>
            </div>
          </div>
        </div>

        {/* Compatibility with Current User */}
        <div className="space-y-2 pt-1 border-t border-slate-100">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-bold text-slate-800 flex items-center gap-1">
              <Sparkles className="w-4 h-4 text-pink-500" />
              {user.name} × {friend.name} 오늘의 궁합
            </h4>
            <span className="text-xs font-black text-purple-600 kawaii-font">
              {friend.compatibilityScore}점
            </span>
          </div>

          <div className="grid grid-cols-3 gap-1.5">
            {compatCats.map((cat, idx) => (
              <div
                key={idx}
                className={`p-2 rounded-xl border text-center ${cat.color}`}
              >
                <span className="text-[10px] block font-bold">{cat.label}</span>
                <span className="text-xs font-black kawaii-font">{cat.score}점</span>
              </div>
            ))}
          </div>

          <div className="p-2.5 bg-purple-50/80 rounded-xl border border-purple-100 text-xs font-medium text-purple-900 leading-relaxed">
            💬 "오늘 두 분이 만나서 이야기하면 대화가 특히 잘 통하는 날이에요! 다만 소비 습관에서는 가볍게 수다 떨며 맞추는 게 좋아요."
          </div>
        </div>

        {/* Reaction Buttons (😂 🔥 ㅋㅋㅋ 인정 뭔데 진짜? 맞음 운빨 미쳤네) */}
        <div className="space-y-2 pt-2 border-t border-slate-100">
          <h4 className="text-xs font-bold text-slate-700 flex items-center justify-between">
            <span>⚡ {friend.name}님 사주에 한줄 리액션 보내기</span>
            {selectedEmoji && <span className="text-emerald-600 text-[10px] animate-bounce">전송 완료!</span>}
          </h4>

          <div className="flex flex-wrap gap-1.5">
            {t.reactions.map((react, idx) => (
              <button
                key={idx}
                onClick={() => handleSendReaction(react)}
                className="px-2.5 py-1.5 bg-slate-100 hover:bg-pink-100 hover:text-pink-600 text-slate-700 rounded-xl text-xs font-bold active:scale-95 transition-all"
              >
                {react}
              </button>
            ))}
          </div>

          {/* Reaction Feed for this Friend */}
          {friendReactions.length > 0 && (
            <div className="pt-2 space-y-1">
              <span className="text-[10px] font-bold text-slate-400">최근 친구들이 보낸 반응</span>
              <div className="flex flex-wrap gap-1">
                {friendReactions.map(r => (
                  <span
                    key={r.id}
                    className="px-2 py-0.5 bg-pink-50 text-pink-700 rounded-md text-[10px] font-semibold border border-pink-100"
                  >
                    {r.senderName}: {r.reaction}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
