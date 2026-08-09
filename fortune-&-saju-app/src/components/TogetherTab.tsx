import React, { useState } from 'react';
import { UserProfile, Friend, Group, DailyQuestion, VoteRecord, ReactionRecord } from '../types/fortune';
import { TodayUsSection } from './TodayUsSection';
import { DailyQuestionCard } from './DailyQuestionCard';
import { FriendsSection } from './FriendsSection';
import { Users, Sparkles, Plus, Trophy, MessageCircle, HelpCircle } from 'lucide-react';
import { Language, dictionary } from '../utils/i18n';

interface TogetherTabProps {
  user: UserProfile;
  friends: Friend[];
  groups: Group[];
  activeGroupId: string;
  onSelectGroup: (groupId: string) => void;
  onOpenCreateGroup: () => void;
  onOpenInviteFriend: () => void;
  dailyQuestion: DailyQuestion;
  votes: VoteRecord[];
  onVote: (questionId: string, selectedUserId: string, selectedUserName: string) => void;
  reactions: ReactionRecord[];
  onAddReaction: (friendId: string, reaction: string) => void;
  onAddFriendByCode: (codeOrId: string) => boolean;
  onPostComment: (friendId: string, text: string, emoji?: string) => void;
  lang: Language;
}

export const TogetherTab: React.FC<TogetherTabProps> = ({
  user,
  friends,
  groups,
  activeGroupId,
  onSelectGroup,
  onOpenCreateGroup,
  onOpenInviteFriend,
  dailyQuestion,
  votes,
  onVote,
  reactions,
  onAddReaction,
  onAddFriendByCode,
  onPostComment,
  lang
}) => {
  const t = dictionary[lang];
  const [filterMode, setFilterMode] = useState<'all' | 'ranking' | 'feed' | 'game'>('all');

  return (
    <div className="p-4 sm:p-5 flex-1 bg-gradient-to-b from-[#FFF5F7] via-white to-pink-50/20 overflow-y-auto space-y-4">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 rounded-3xl p-5 text-white shadow-md relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-xl pointer-events-none" />
        <div className="flex items-center justify-between relative z-10">
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-pink-200 block">
              SOCIAL SAJU FRIENDS
            </span>
            <h2 className="text-xl font-bold kawaii-font flex items-center gap-1.5 mt-0.5">
              <Users className="w-5 h-5 text-pink-200" /> 오늘의 우리 & 친구 피드
            </h2>
            <p className="text-xs text-pink-100/90 mt-1 max-w-xs leading-snug">
              오늘 우리 중 누구 운빨이 제일 좋을까? 그룹 사주 랭킹부터 소셜 투표, 친구들의 실시간 피드까지 한번에 확인하세요!
            </p>
          </div>
          <div className="text-3xl bg-white/20 p-3 rounded-2xl backdrop-blur-xs border border-white/30 hidden sm:block">
            👥
          </div>
        </div>
      </div>

      {/* Sub Category Switcher Pills */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
        <button
          onClick={() => setFilterMode('all')}
          className={`px-3 py-1.5 rounded-2xl text-xs font-bold transition-all shrink-0 flex items-center gap-1 ${
            filterMode === 'all'
              ? 'bg-pink-500 text-white shadow-xs'
              : 'bg-white text-slate-600 border border-slate-200/80 hover:bg-slate-50'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          전체 보기
        </button>

        <button
          onClick={() => setFilterMode('ranking')}
          className={`px-3 py-1.5 rounded-2xl text-xs font-bold transition-all shrink-0 flex items-center gap-1 ${
            filterMode === 'ranking'
              ? 'bg-pink-500 text-white shadow-xs'
              : 'bg-white text-slate-600 border border-slate-200/80 hover:bg-slate-50'
          }`}
        >
          <Trophy className="w-3.5 h-3.5 text-amber-500" />
          오늘의 우리 랭킹
        </button>

        <button
          onClick={() => setFilterMode('game')}
          className={`px-3 py-1.5 rounded-2xl text-xs font-bold transition-all shrink-0 flex items-center gap-1 ${
            filterMode === 'game'
              ? 'bg-pink-500 text-white shadow-xs'
              : 'bg-white text-slate-600 border border-slate-200/80 hover:bg-slate-50'
          }`}
        >
          <HelpCircle className="w-3.5 h-3.5 text-purple-500" />
          오늘의 투표 게임
        </button>

        <button
          onClick={() => setFilterMode('feed')}
          className={`px-3 py-1.5 rounded-2xl text-xs font-bold transition-all shrink-0 flex items-center gap-1 ${
            filterMode === 'feed'
              ? 'bg-pink-500 text-white shadow-xs'
              : 'bg-white text-slate-600 border border-slate-200/80 hover:bg-slate-50'
          }`}
        >
          <MessageCircle className="w-3.5 h-3.5 text-blue-500" />
          친구 실시간 피드
        </button>
      </div>

      {/* Group & Group Saju Section */}
      {(filterMode === 'all' || filterMode === 'ranking') && (
        <TodayUsSection
          user={user}
          friends={friends}
          groups={groups}
          activeGroupId={activeGroupId}
          onSelectGroup={onSelectGroup}
          onOpenCreateGroup={onOpenCreateGroup}
          onOpenInviteFriend={onOpenInviteFriend}
          lang={lang}
        />
      )}

      {/* Daily Social Vote Game Section */}
      {(filterMode === 'all' || filterMode === 'game') && (
        <DailyQuestionCard
          user={user}
          friends={friends}
          question={dailyQuestion}
          votes={votes}
          onVote={onVote}
          lang={lang}
        />
      )}

      {/* Friends BeReal Status & Reaction Feed Section */}
      {(filterMode === 'all' || filterMode === 'feed') && (
        <FriendsSection
          user={user}
          friends={friends}
          onAddFriendByCode={onAddFriendByCode}
          onPostComment={onPostComment}
          compact={false}
        />
      )}
    </div>
  );
};
