import React from 'react';
import { UserProfile, Friend } from '../types/fortune';
import { FriendsSection } from './FriendsSection';
import { Users, Heart, Sparkles } from 'lucide-react';

interface FriendsTabProps {
  user: UserProfile;
  friends: Friend[];
  onAddFriendByCode: (codeOrId: string) => boolean;
  onPostComment: (friendId: string, text: string, emoji?: string) => void;
}

export const FriendsTab: React.FC<FriendsTabProps> = ({
  user,
  friends,
  onAddFriendByCode,
  onPostComment
}) => {
  return (
    <div className="p-4 sm:p-6 flex-1 bg-[#FFF5F7] overflow-y-auto space-y-4">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 rounded-3xl p-5 text-white shadow-md relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-xl pointer-events-none"></div>
        <div className="flex items-center justify-between relative z-10">
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-pink-200 block">
              FORCETELLER BEREAL SOCIAL
            </span>
            <h2 className="text-xl font-bold kawaii-font flex items-center gap-1.5 mt-0.5">
              <Users className="w-5 h-5 text-pink-200" /> 소셜 궁합 & 비리얼 피드
            </h2>
            <p className="text-xs text-pink-100/90 mt-1 max-w-xs leading-snug">
              친구와 코드로 연결하고, 오늘 실시간 궁합과 비리얼 한줄 코멘트를 주고받으세요!
            </p>
          </div>
          <div className="text-3xl bg-white/20 p-3 rounded-2xl backdrop-blur-xs border border-white/30 hidden sm:block">
            💌
          </div>
        </div>
      </div>

      {/* Main Friends Section */}
      <FriendsSection
        user={user}
        friends={friends}
        onAddFriendByCode={onAddFriendByCode}
        onPostComment={onPostComment}
        compact={false}
      />
    </div>
  );
};
