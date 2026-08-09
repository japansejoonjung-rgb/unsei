import React, { useState, useEffect } from 'react';
import { UserProfile, DailyFortune, Friend, FriendComment, Group, DailyQuestion, VoteRecord, ReactionRecord } from './types/fortune';
import { defaultUser, getDailyFortune, initialFriendsList, mockGroups, mockDailyQuestion, mockVotes, mockReactions } from './data/mockFortunes';
import { Header } from './components/Header';
import { BottomNav, TabType } from './components/BottomNav';
import { HomeTab } from './components/HomeTab';
import { FreeReadingsTab } from './components/FreeReadingsTab';
import { TarotTab } from './components/TarotTab';
import { DeepAnalysisTab } from './components/DeepAnalysisTab';
import { FriendsTab } from './components/FriendsTab';
import { TogetherTab } from './components/TogetherTab';
import { MenuTab } from './components/MenuTab';
import { ProfileModal } from './components/ProfileModal';
import { CompatibilityModal } from './components/CompatibilityModal';
import { CalendarModal } from './components/CalendarModal';
import { ShareCardModal } from './components/ShareCardModal';
import { GroupManageModal } from './components/GroupManageModal';
import { FriendProfileModal } from './components/FriendProfileModal';
import { Language } from './utils/i18n';
import { Sparkles, Wifi, Battery, Smartphone, Monitor } from 'lucide-react';

export default function App() {
  const [lang, setLang] = useState<Language>('ko');

  const [user, setUser] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('fortune_user_profile');
    if (saved) {
      try { return JSON.parse(saved); } catch { return defaultUser; }
    }
    return defaultUser;
  });

  const [friends, setFriends] = useState<Friend[]>(() => {
    const saved = localStorage.getItem('saju_friends_list');
    if (saved) {
      try { return JSON.parse(saved); } catch { return initialFriendsList; }
    }
    return initialFriendsList;
  });

  const [groups, setGroups] = useState<Group[]>(() => {
    const saved = localStorage.getItem('saju_groups_list');
    if (saved) {
      try { return JSON.parse(saved); } catch { return mockGroups; }
    }
    return mockGroups;
  });

  const [activeGroupId, setActiveGroupId] = useState<string>('g1');

  const [dailyQuestion, setDailyQuestion] = useState<DailyQuestion>(mockDailyQuestion);

  const [votes, setVotes] = useState<VoteRecord[]>(() => {
    const saved = localStorage.getItem('saju_votes_list');
    if (saved) {
      try { return JSON.parse(saved); } catch { return mockVotes; }
    }
    return mockVotes;
  });

  const [reactions, setReactions] = useState<ReactionRecord[]>(() => {
    const saved = localStorage.getItem('saju_reactions_list');
    if (saved) {
      try { return JSON.parse(saved); } catch { return mockReactions; }
    }
    return mockReactions;
  });

  const [fortune, setFortune] = useState<DailyFortune>(() => getDailyFortune(user));
  const [activeTab, setActiveTab] = useState<TabType>('home');
  const [isMobileFrame, setIsMobileFrame] = useState<boolean>(true);

  // Modals
  const [isProfileOpen, setIsProfileOpen] = useState<boolean>(false);
  const [isCompatibilityOpen, setIsCompatibilityOpen] = useState<boolean>(false);
  const [isCalendarOpen, setIsCalendarOpen] = useState<boolean>(false);
  const [isShareCardOpen, setIsShareCardOpen] = useState<boolean>(false);
  const [isGroupManageOpen, setIsGroupManageOpen] = useState<boolean>(false);
  const [selectedFriendForModal, setSelectedFriendForModal] = useState<Friend | null>(null);

  useEffect(() => {
    localStorage.setItem('fortune_user_profile', JSON.stringify(user));
    setFortune(getDailyFortune(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem('saju_friends_list', JSON.stringify(friends));
  }, [friends]);

  useEffect(() => {
    localStorage.setItem('saju_groups_list', JSON.stringify(groups));
  }, [groups]);

  useEffect(() => {
    localStorage.setItem('saju_votes_list', JSON.stringify(votes));
  }, [votes]);

  useEffect(() => {
    localStorage.setItem('saju_reactions_list', JSON.stringify(reactions));
  }, [reactions]);

  const handleRefreshFortune = () => {
    setFortune(getDailyFortune(user, new Date().toISOString() + Math.random()));
  };

  const handleSaveProfile = (updated: UserProfile) => {
    setUser(updated);
  };

  const handleToggleLang = () => {
    setLang(prev => (prev === 'ko' ? 'ja' : 'ko'));
  };

  // Add friend by code or ID
  const handleAddFriendByCode = (codeOrId: string): boolean => {
    const query = codeOrId.toLowerCase().trim();
    
    // Check if already in list
    const existing = friends.find(
      f => f.friendCode.toLowerCase() === query || f.userId.toLowerCase() === query || f.name.toLowerCase() === query
    );
    if (existing) return false;

    // Create a new friend dynamically
    const names = ['아린 🌸', '도윤 🌙', '지아 💫', '하준 🚀', '유나 🎨'];
    const avatars = ['🌸', '🌙', '💫', '🚀', '🎨'];
    const randomIdx = Math.floor(Math.random() * names.length);
    const score = 82 + Math.floor(Math.random() * 16);

    const newFriend: Friend = {
      id: `f_${Date.now()}`,
      name: query.startsWith('@') ? query.slice(1) : query.startsWith('saju-') ? names[randomIdx] : codeOrId,
      avatar: avatars[randomIdx],
      birthDate: '1999-07-20',
      friendCode: codeOrId.toUpperCase().includes('SAJU') ? codeOrId.toUpperCase() : `SAJU-${codeOrId.toUpperCase()}-9912`,
      userId: codeOrId.startsWith('@') ? codeOrId : `@${codeOrId.toLowerCase()}`,
      todayScore: score,
      loveScore: 85 + Math.floor(Math.random() * 15),
      wealthScore: 80 + Math.floor(Math.random() * 18),
      studyScore: 82 + Math.floor(Math.random() * 16),
      healthScore: 88 + Math.floor(Math.random() * 12),
      todayStatus: '✨ 오늘 귀운 가득! 새로운 도전 추천',
      compatibilityScore: 85 + Math.floor(Math.random() * 12),
      compatibilityHeadline: '💖 말이 잘 통하고 웃음이 끊이지 않는 천생연분!',
      recentComments: []
    };

    setFriends(prev => [newFriend, ...prev]);
    return true;
  };

  // Create Group
  const handleCreateGroup = (groupName: string) => {
    const newGroup: Group = {
      id: `g_${Date.now()}`,
      name: groupName,
      ownerId: 'user-me',
      groupCode: `GRP-${Math.floor(1000 + Math.random() * 9000)}`,
      memberIds: ['user-me', ...friends.map(f => f.id)],
      createdAt: new Date().toISOString().split('T')[0]
    };
    setGroups(prev => [...prev, newGroup]);
    setActiveGroupId(newGroup.id);
  };

  // Join Group
  const handleJoinGroup = (groupCode: string) => {
    const existing = groups.find(g => g.groupCode.toLowerCase() === groupCode.toLowerCase());
    if (existing) {
      setActiveGroupId(existing.id);
    } else {
      handleCreateGroup(groupCode);
    }
  };

  // Vote on daily question
  const handleVote = (questionId: string, selectedUserId: string, selectedUserName: string) => {
    const newVote: VoteRecord = {
      questionId,
      voterId: 'user-me',
      voterName: user.name,
      selectedUserId,
      selectedUserName,
      createdAt: '방금 전'
    };
    setVotes(prev => [...prev.filter(v => !(v.questionId === questionId && v.voterId === 'user-me')), newVote]);
  };

  // Add reaction to friend
  const handleAddReaction = (targetFriendId: string, reactionText: string) => {
    const newReaction: ReactionRecord = {
      id: `r_${Date.now()}`,
      targetFriendId,
      senderName: user.name,
      reaction: reactionText,
      createdAt: '방금 전'
    };
    setReactions(prev => [newReaction, ...prev]);
  };


  // Post BeReal comment
  const handlePostComment = (friendId: string, text: string, emojiReaction: string = '❤️') => {
    const newComment: FriendComment = {
      id: `c_${Date.now()}`,
      friendId,
      senderName: user.name,
      senderAvatar: user.avatar,
      text,
      emojiReaction,
      createdAt: '방금 전'
    };

    setFriends(prev =>
      prev.map(f => {
        if (f.id === friendId) {
          return {
            ...f,
            recentComments: [newComment, ...f.recentComments]
          };
        }
        return f;
      })
    );
  };

  // Reset fortune data & cache
  const handleResetData = () => {
    localStorage.removeItem('fortune_user_profile');
    setFortune(getDailyFortune(user.birthDate || '2000-01-01'));
  };

  // Delete account (Withdrawal)
  const handleDeleteAccount = () => {
    localStorage.clear();
    setUser({
      name: '손님',
      birthDate: '2000-01-01',
      birthTime: '12:00',
      isLunar: false,
      gender: 'female',
      avatar: '👻',
      friendCode: 'SAJU-GUEST'
    });
    setActiveTab('home');
    alert('회원 탈퇴가 완료되었습니다. 이용해주셔서 감사합니다.');
  };

  return (
    <div className="min-h-screen bg-[#FFF9F2] text-slate-800 flex flex-col items-center justify-center p-2 sm:p-6 md:p-8 font-sans selection:bg-pink-200">
      {/* Container Wrapper - Responsive Phone Frame vs Wide Layout */}
      <div
        className={`transition-all duration-300 ease-in-out flex flex-col overflow-hidden relative ${
          isMobileFrame
            ? 'w-full max-w-[390px] h-[780px] bg-white rounded-[44px] border-[8px] sm:border-[10px] border-slate-900 phone-shadow my-auto'
            : 'w-full max-w-4xl min-h-[800px] bg-white rounded-3xl border border-pink-100 shadow-xl my-4'
        }`}
      >
        {/* iOS/Android Simulated Status Bar */}
        {isMobileFrame && (
          <div className="h-7 px-6 flex justify-between items-center text-[10px] font-bold z-30 transition-colors bg-[#FFF5F5] text-slate-900">
            <span className="kawaii-font tracking-tight">9:41</span>
            <div className="flex items-center gap-1.5">
              <Wifi className="w-3 h-3 opacity-80" />
              <Battery className="w-3.5 h-3.5 opacity-90" />
            </div>
          </div>
        )}

        {/* Global App Header */}
        <Header
          user={user}
          onOpenProfile={() => setIsProfileOpen(true)}
          onOpenCalendar={() => setIsCalendarOpen(true)}
          isMobileFrame={isMobileFrame}
          onToggleFrame={() => setIsMobileFrame(!isMobileFrame)}
          lang={lang}
          onToggleLang={handleToggleLang}
        />

        {/* Main Tab Content Display */}
        <main className="flex-1 flex flex-col overflow-hidden relative">
          {activeTab === 'home' && (
            <HomeTab
              user={user}
              fortune={fortune}
              onOpenShareCard={() => setIsShareCardOpen(true)}
              onRefreshFortune={handleRefreshFortune}
              lang={lang}
            />
          )}

          {activeTab === 'together' && (
            <TogetherTab
              user={user}
              friends={friends}
              groups={groups}
              activeGroupId={activeGroupId}
              onSelectGroup={setActiveGroupId}
              onOpenCreateGroup={() => setIsGroupManageOpen(true)}
              onOpenInviteFriend={() => {
                navigator.clipboard.writeText(user.friendCode || 'SAJU-ME-100');
                alert(`초대 코드가 복사되었습니다! 🎉 (${user.friendCode || 'SAJU-ME-100'})`);
              }}
              dailyQuestion={dailyQuestion}
              votes={votes}
              onVote={handleVote}
              reactions={reactions}
              onAddReaction={handleAddReaction}
              onAddFriendByCode={handleAddFriendByCode}
              onPostComment={handlePostComment}
              lang={lang}
            />
          )}

          {activeTab === 'compatibility' && (
            <div className="p-4 overflow-y-auto flex-1">
              <CompatibilityModal
                isOpen={true}
                onClose={() => setActiveTab('home')}
                defaultP1Name={user.name}
                defaultP1Birth={user.birthDate}
              />
            </div>
          )}

          {activeTab === 'more' && <FreeReadingsTab user={user} />}

          {activeTab === 'menu' && (
            <MenuTab
              user={user}
              onOpenEditProfile={() => setIsProfileOpen(true)}
              onResetData={handleResetData}
              onDeleteAccount={handleDeleteAccount}
              lang={lang}
              onChangeLang={handleToggleLang}
            />
          )}
        </main>

        {/* Bottom Tab Navigation */}
        <BottomNav activeTab={activeTab} onChangeTab={setActiveTab} lang={lang} />
      </div>

      {/* Profile Settings Modal */}
      <ProfileModal
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
        user={user}
        onSave={handleSaveProfile}
      />

      {/* Compatibility Modal */}
      <CompatibilityModal
        isOpen={isCompatibilityOpen}
        onClose={() => setIsCompatibilityOpen(false)}
        defaultP1Name={user.name}
        defaultP1Birth={user.birthDate}
      />

      {/* Calendar Modal */}
      <CalendarModal
        isOpen={isCalendarOpen}
        onClose={() => setIsCalendarOpen(false)}
        user={user}
      />

      {/* Share Card Modal */}
      <ShareCardModal
        isOpen={isShareCardOpen}
        onClose={() => setIsShareCardOpen(false)}
        user={user}
        dailyFortune={fortune}
        lang={lang}
      />

      {/* Group Manage Modal */}
      <GroupManageModal
        isOpen={isGroupManageOpen}
        onClose={() => setIsGroupManageOpen(false)}
        groups={groups}
        onCreateGroup={handleCreateGroup}
        onJoinGroup={handleJoinGroup}
        lang={lang}
      />

      {/* Friend Profile Modal */}
      <FriendProfileModal
        isOpen={!!selectedFriendForModal}
        onClose={() => setSelectedFriendForModal(null)}
        friend={selectedFriendForModal}
        user={user}
        reactions={reactions}
        onAddReaction={handleAddReaction}
        lang={lang}
      />
    </div>
  );
}


