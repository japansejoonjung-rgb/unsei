import React, { useState } from 'react';
import { Friend, Group, UserProfile } from '../types/fortune';
import { Trophy, Heart, Coins, MessageCircle, Users, Sparkles, Plus, Share2 } from 'lucide-react';
import { Language, dictionary } from '../utils/i18n';

interface TodayUsSectionProps {
  user: UserProfile;
  friends: Friend[];
  groups: Group[];
  activeGroupId: string;
  onSelectGroup: (groupId: string) => void;
  onOpenCreateGroup: () => void;
  onOpenInviteFriend: () => void;
  lang: Language;
}

export const TodayUsSection: React.FC<TodayUsSectionProps> = ({
  user,
  friends,
  groups,
  activeGroupId,
  onSelectGroup,
  onOpenCreateGroup,
  onOpenInviteFriend,
  lang
}) => {
  const t = dictionary[lang];
  const activeGroup = groups.find(g => g.id === activeGroupId) || groups[0];

  // Get members for active group
  const groupMembers = friends.filter(f => activeGroup?.memberIds.includes(f.id));

  // Construct combined list including currentUser
  const myMemberInfo: Friend = {
    id: 'user-me',
    name: user.name,
    avatar: user.avatar,
    birthDate: user.birthDate,
    friendCode: user.friendCode || 'SAJU-ME-100',
    userId: user.userId || '@me',
    todayScore: 88,
    loveScore: 92,
    wealthScore: 78,
    studyScore: 85,
    healthScore: 90,
    todayStatus: '✨ 오늘 연애운 92점! 친구들이랑 놀러갈 준비 완료 💖',
    compatibilityScore: 100,
    compatibilityHeadline: '나 자신',
    recentComments: []
  };

  const allMembers = [myMemberInfo, ...groupMembers];

  // Rank by overall score
  const rankedByOverall = [...allMembers].sort((a, b) => b.todayScore - a.todayScore);
  const bestOverall = rankedByOverall[0];

  // Rank by love score
  const rankedByLove = [...allMembers].sort((a, b) => b.loveScore - a.loveScore);
  const bestLove = rankedByLove[0];

  // Lowest wealth score -> needs to save money today
  const rankedByWealth = [...allMembers].sort((a, b) => a.wealthScore - b.wealthScore);
  const lowestWealth = rankedByWealth[0];

  // Best communication
  const bestComm = rankedByOverall[1] || rankedByOverall[0];

  // Best combo (pick top 2)
  const comboP1 = rankedByOverall[0];
  const comboP2 = rankedByOverall[1] || myMemberInfo;

  if (friends.length === 0) {
    return (
      <div className="bg-gradient-to-br from-pink-500/10 via-rose-500/5 to-purple-500/10 rounded-3xl p-6 border border-pink-200/80 text-center space-y-4 shadow-sm">
        <div className="w-14 h-14 bg-pink-100 rounded-2xl flex items-center justify-center mx-auto text-3xl shadow-inner">
          👥
        </div>
        <div>
          <h3 className="text-base font-extrabold text-slate-800 kawaii-font">
            {t.inviteFriendNotice}
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            혼자 사주를 보는 건 이제 그만! 친구들을 초대해오늘 우리 중 누구 운빨이 미쳤는지 확인해보세요.
          </p>
        </div>
        <button
          onClick={onOpenInviteFriend}
          className="px-5 py-2.5 bg-gradient-to-r from-pink-500 to-rose-500 text-white font-extrabold rounded-2xl text-xs shadow-md hover:scale-105 active:scale-95 transition-all kawaii-font inline-flex items-center gap-1.5"
        >
          <Plus className="w-4 h-4" />
          {t.copyInviteCode}
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white/90 backdrop-blur-md rounded-3xl p-5 border border-pink-100 shadow-sm space-y-4">
      {/* Header & Group Switcher */}
      <div className="flex items-center justify-between gap-2 border-b border-pink-100 pb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-2xl bg-gradient-to-tr from-pink-500 to-rose-400 flex items-center justify-center text-white text-base shadow-xs">
            👥
          </div>
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-pink-500 block">
              SOCIAL SAJU FEED
            </span>
            <h3 className="text-sm font-extrabold text-slate-800 kawaii-font">
              {t.todayUs}
            </h3>
          </div>
        </div>

        {/* Group Selector Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5 max-w-[200px]">
          {groups.map(g => (
            <button
              key={g.id}
              onClick={() => onSelectGroup(g.id)}
              className={`px-2.5 py-1 rounded-xl text-xs font-bold transition-all shrink-0 ${
                activeGroup?.id === g.id
                  ? 'bg-pink-500 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {g.name}
            </button>
          ))}
          <button
            onClick={onOpenCreateGroup}
            className="p-1 rounded-xl bg-pink-100 text-pink-600 hover:bg-pink-200 text-xs shrink-0"
            title={t.addGroup}
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Top Ranking Bar (🥇 🥈 🥉) */}
      <div className="p-3.5 bg-gradient-to-r from-amber-500/10 via-rose-500/10 to-purple-500/10 rounded-2xl border border-amber-200/60 space-y-2">
        <div className="flex items-center justify-between text-xs font-extrabold text-amber-900 kawaii-font">
          <span className="flex items-center gap-1">
            <Trophy className="w-4 h-4 text-amber-500" />
            {t.bestFriendToday}
          </span>
          <span className="text-[10px] text-amber-700 bg-amber-100 px-2 py-0.5 rounded-full">
            {allMembers.length}명 대결 중
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2 text-center pt-1">
          {rankedByOverall.slice(0, 3).map((m, idx) => (
            <div
              key={m.id}
              className={`p-2 rounded-xl backdrop-blur-xs border transition-all ${
                idx === 0
                  ? 'bg-amber-100/80 border-amber-300 shadow-xs scale-105'
                  : 'bg-white/80 border-slate-200'
              }`}
            >
              <div className="text-xl mb-0.5">
                {idx === 0 ? '🥇' : idx === 1 ? '🥈' : '🥉'} {m.avatar}
              </div>
              <p className="text-xs font-bold text-slate-800 truncate">{m.name}</p>
              <span className="text-[11px] font-extrabold text-pink-600 kawaii-font">
                {m.todayScore}점
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Auto Generated Group Relationship Cards */}
      <div className="grid grid-cols-2 gap-2.5">
        {/* Love Rank 1 */}
        <div className="p-3 bg-pink-50 rounded-2xl border border-pink-100 space-y-1">
          <div className="flex items-center gap-1 text-[11px] font-extrabold text-pink-700 kawaii-font">
            <Heart className="w-3.5 h-3.5 text-pink-500 fill-pink-500" />
            <span>{t.loveRank1}</span>
          </div>
          <div className="flex items-center gap-2 pt-1">
            <span className="text-2xl">{bestLove.avatar}</span>
            <div>
              <p className="text-xs font-bold text-slate-800">{bestLove.name}</p>
              <span className="text-[10px] font-extrabold text-pink-600">
                연애운 {bestLove.loveScore}점!
              </span>
            </div>
          </div>
        </div>

        {/* Money Saver Warning */}
        <div className="p-3 bg-amber-50 rounded-2xl border border-amber-100 space-y-1">
          <div className="flex items-center gap-1 text-[11px] font-extrabold text-amber-800 kawaii-font">
            <Coins className="w-3.5 h-3.5 text-amber-600" />
            <span>{t.moneySaveWarning}</span>
          </div>
          <div className="flex items-center gap-2 pt-1">
            <span className="text-2xl">{lowestWealth.avatar}</span>
            <div>
              <p className="text-xs font-bold text-slate-800">{lowestWealth.name}</p>
              <span className="text-[10px] font-bold text-amber-700">
                충동지출 주의! ({lowestWealth.wealthScore}점)
              </span>
            </div>
          </div>
        </div>

        {/* Good Communication Partner */}
        <div className="p-3 bg-blue-50 rounded-2xl border border-blue-100 space-y-1">
          <div className="flex items-center gap-1 text-[11px] font-extrabold text-blue-800 kawaii-font">
            <MessageCircle className="w-3.5 h-3.5 text-blue-600" />
            <span>{t.goodCommunication}</span>
          </div>
          <div className="flex items-center gap-2 pt-1">
            <span className="text-2xl">{bestComm.avatar}</span>
            <div>
              <p className="text-xs font-bold text-slate-800">{bestComm.name}</p>
              <span className="text-[10px] font-bold text-blue-700">
                지금 선톡해보세요!
              </span>
            </div>
          </div>
        </div>

        {/* Best Play Combo */}
        <div className="p-3 bg-purple-50 rounded-2xl border border-purple-100 space-y-1">
          <div className="flex items-center gap-1 text-[11px] font-extrabold text-purple-800 kawaii-font">
            <Users className="w-3.5 h-3.5 text-purple-600" />
            <span>{t.bestCombo}</span>
          </div>
          <div className="flex items-center gap-1 pt-1">
            <span className="text-xl">{comboP1.avatar}</span>
            <span className="text-xs font-black text-purple-400">×</span>
            <span className="text-xl">{comboP2.avatar}</span>
            <div className="ml-1">
              <p className="text-[11px] font-bold text-slate-800">
                {comboP1.name} × {comboP2.name}
              </p>
              <span className="text-[9px] font-extrabold text-purple-600">
                놀이 시너지 99%
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* AI Group Summary Comment */}
      <div className="p-3 bg-gradient-to-r from-pink-500/10 via-purple-500/10 to-indigo-500/10 rounded-2xl border border-pink-200/60 flex items-start gap-2.5">
        <Sparkles className="w-4 h-4 text-pink-500 shrink-0 mt-0.5" />
        <p className="text-xs font-semibold text-slate-700 leading-relaxed">
          <span className="font-bold text-pink-600">AI 오늘의 총평: </span>
          오늘은 <strong className="text-slate-900">{bestOverall.name}님</strong>의 총운이 가장 활발하고,{' '}
          <strong className="text-slate-900">{bestLove.name}님</strong>은 인기운이 폭발하는 날이에요!{' '}
          {comboP1.name}님과 {comboP2.name}님이 같이 모이면 시너지가 2배로 터질 거예요! ✨
        </p>
      </div>
    </div>
  );
};
