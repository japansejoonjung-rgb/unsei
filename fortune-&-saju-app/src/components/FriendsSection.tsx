import React, { useState } from 'react';
import { UserProfile, Friend, FriendComment } from '../types/fortune';
import { Users, UserPlus, Copy, Check, Sparkles, Send, Flame, AlertCircle, Heart, MessageCircle } from 'lucide-react';

interface FriendsSectionProps {
  user: UserProfile;
  friends: Friend[];
  onAddFriendByCode: (codeOrId: string) => boolean;
  onPostComment: (friendId: string, text: string, emoji?: string) => void;
  compact?: boolean; // compact view for HomeTab or full view
}

export const FriendsSection: React.FC<FriendsSectionProps> = ({
  user,
  friends,
  onAddFriendByCode,
  onPostComment,
  compact = false
}) => {
  const [activeTab, setActiveTab] = useState<'list' | 'add'>('list');
  const [searchInput, setSearchInput] = useState('');
  const [searchMode, setSearchMode] = useState<'code' | 'id'>('code');
  const [copiedCode, setCopiedCode] = useState(false);
  const [addSuccessMsg, setAddSuccessMsg] = useState<string | null>(null);
  const [addErrorMsg, setAddErrorMsg] = useState<string | null>(null);

  // User's own status
  const [myTodayStatus, setMyTodayStatus] = useState<string>(() => {
    return localStorage.getItem('saju_my_bereal_status') || '✨ 오늘 연애운 100점! 어디 놀러갈지 고민 중 💖';
  });
  const [myStatusInput, setMyStatusInput] = useState<string>('');
  const [isEditingMyStatus, setIsEditingMyStatus] = useState(false);

  // Comment input per friend
  const [commentInputs, setCommentInputs] = useState<Record<string, string>>({});
  const [activeReaction, setActiveReaction] = useState<Record<string, string>>({});

  // Today's best & worst compatibility
  const bestFriend = friends.find(f => f.isBestMatch) || (friends.length > 0 ? friends[0] : null);
  const worstFriend = friends.find(f => f.isWorstMatch) || (friends.length > 1 ? friends[1] : null);

  const myCode = user.friendCode || `SAJU-${(user.name || 'USER').toUpperCase()}-8821`;
  const myUserId = user.userId || `@${(user.name || 'user').toLowerCase()}_saju`;

  const handleCopyCode = () => {
    navigator.clipboard.writeText(myCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const handleSaveMyStatus = (e: React.FormEvent) => {
    e.preventDefault();
    if (!myStatusInput.trim()) return;
    setMyTodayStatus(myStatusInput.trim());
    localStorage.setItem('saju_my_bereal_status', myStatusInput.trim());
    setIsEditingMyStatus(false);
    setMyStatusInput('');
  };

  const handleAddFriend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchInput.trim()) return;

    setAddSuccessMsg(null);
    setAddErrorMsg(null);

    const success = onAddFriendByCode(searchInput.trim());
    if (success) {
      setAddSuccessMsg(`'${searchInput.trim()}' 친구가 성공적으로 연결되었습니다! 오늘 궁합이 즉시 계산됩니다.`);
      setSearchInput('');
      setTimeout(() => setAddSuccessMsg(null), 3000);
      setActiveTab('list');
    } else {
      setAddErrorMsg('해당 코드/아이디를 가진 친구를 찾을 수 없거나 이미 등록되어 있습니다.');
      setTimeout(() => setAddErrorMsg(null), 3000);
    }
  };

  const handleSendComment = (friendId: string) => {
    const text = commentInputs[friendId] || '';
    const emoji = activeReaction[friendId] || '❤️';
    if (!text.trim()) return;

    onPostComment(friendId, text.trim(), emoji);
    setCommentInputs(prev => ({ ...prev, [friendId]: '' }));
  };

  return (
    <div className="bg-white rounded-3xl p-5 shadow-sm border border-pink-100 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[10px] font-bold text-pink-500 uppercase tracking-wider block">
            SOCIAL COMPATIBILITY & BEREAL
          </span>
          <h3 className="text-base font-bold text-slate-800 kawaii-font flex items-center gap-1.5">
            <Users className="w-4 h-4 text-pink-500" /> 친구 연결 & 오늘의 궁합
          </h3>
        </div>
        <div className="flex bg-slate-100 p-0.5 rounded-full text-xs font-bold">
          <button
            onClick={() => setActiveTab('list')}
            className={`px-3 py-1 rounded-full transition-all ${
              activeTab === 'list' ? 'bg-white text-pink-600 shadow-2xs' : 'text-slate-500'
            }`}
          >
            친구 ({friends.length})
          </button>
          <button
            onClick={() => setActiveTab('add')}
            className={`px-3 py-1 rounded-full transition-all flex items-center gap-1 ${
              activeTab === 'add' ? 'bg-pink-500 text-white shadow-2xs' : 'text-slate-500'
            }`}
          >
            <UserPlus className="w-3 h-3" /> 추가
          </button>
        </div>
      </div>

      {/* User's Invite Code Banner */}
      <div className="bg-gradient-to-r from-pink-50 via-purple-50 to-pink-50 p-3 rounded-2xl border border-pink-200/60 flex items-center justify-between text-xs">
        <div>
          <span className="text-[10px] text-pink-600 font-bold block">내 친구 연결 코드 & 아이디</span>
          <div className="flex items-center gap-2 mt-0.5 font-mono font-bold text-slate-800">
            <span>{myCode}</span>
            <span className="text-slate-400 font-normal">({myUserId})</span>
          </div>
        </div>
        <button
          onClick={handleCopyCode}
          className="flex items-center gap-1 px-3 py-1.5 bg-white text-pink-600 hover:bg-pink-100/80 font-bold rounded-xl shadow-2xs border border-pink-200 transition-all active:scale-95 text-[11px]"
        >
          {copiedCode ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-500" /> 복사됨!
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" /> 코드 복사
            </>
          )}
        </button>
      </div>

      {/* Tab: Add Friend Modal / Form */}
      {activeTab === 'add' && (
        <form onSubmit={handleAddFriend} className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-3 animate-in fade-in duration-200">
          <div className="flex gap-2 text-xs font-bold mb-1">
            <button
              type="button"
              onClick={() => setSearchMode('code')}
              className={`px-3 py-1 rounded-lg transition-all ${
                searchMode === 'code' ? 'bg-slate-800 text-white' : 'bg-slate-200 text-slate-600'
              }`}
            >
              🔑 코드로 발행/찾기
            </button>
            <button
              type="button"
              onClick={() => setSearchMode('id')}
              className={`px-3 py-1 rounded-lg transition-all ${
                searchMode === 'id' ? 'bg-slate-800 text-white' : 'bg-slate-200 text-slate-600'
              }`}
            >
              🔍 아이디로 찾기
            </button>
          </div>

          <p className="text-[11px] text-slate-500 leading-tight">
            {searchMode === 'code'
              ? '친구에게 발급된 8자리 코드(예: SAJU-JISU-9912)를 입력하세요.'
              : '친구의 아이디(예: @jisu_cutie 또는 이름 지수)를 입력하세요.'}
          </p>

          <div className="flex gap-2">
            <input
              type="text"
              value={searchInput}
              onChange={e => setSearchInput(e.target.value)}
              placeholder={searchMode === 'code' ? 'SAJU-JISU-9912' : '@jisu_cutie 또는 지수'}
              className="flex-1 px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-pink-400"
            />
            <button
              type="submit"
              className="px-4 py-2.5 bg-pink-500 hover:bg-pink-600 text-white font-bold text-xs rounded-xl shadow-xs transition-all shrink-0"
            >
              연결하기
            </button>
          </div>

          {addSuccessMsg && (
            <p className="text-xs text-emerald-600 font-bold bg-emerald-50 p-2 rounded-lg border border-emerald-200">
              {addSuccessMsg}
            </p>
          )}

          {addErrorMsg && (
            <p className="text-xs text-rose-600 font-bold bg-rose-50 p-2 rounded-lg border border-rose-200">
              {addErrorMsg}
            </p>
          )}

          <div className="pt-2 border-t border-slate-200 text-[11px] text-slate-500">
            💡 <span className="font-bold">즉시 테스트용 예시 코드:</span>
            <div className="flex flex-wrap gap-1.5 mt-1">
              <span onClick={() => setSearchInput('SAJU-JISU-9912')} className="px-2 py-0.5 bg-white border border-slate-200 rounded-md font-mono cursor-pointer hover:border-pink-300">
                SAJU-JISU-9912
              </span>
              <span onClick={() => setSearchInput('SAJU-MINHO-3240')} className="px-2 py-0.5 bg-white border border-slate-200 rounded-md font-mono cursor-pointer hover:border-pink-300">
                SAJU-MINHO-3240
              </span>
              <span onClick={() => setSearchInput('SAJU-SUJIN-1150')} className="px-2 py-0.5 bg-white border border-slate-200 rounded-md font-mono cursor-pointer hover:border-pink-300">
                SAJU-SUJIN-1150
              </span>
            </div>
          </div>
        </form>
      )}

      {/* Today's Best & Worst Compatibility Highlights */}
      {activeTab === 'list' && (
        <div className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
            {/* Best Match */}
            {bestFriend && (
              <div className="bg-gradient-to-r from-amber-50 to-rose-50 p-3 rounded-2xl border border-amber-200/80 space-y-1 relative overflow-hidden">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-extrabold text-amber-700 bg-amber-100 px-2 py-0.5 rounded-full flex items-center gap-1">
                    <Flame className="w-3 h-3 text-rose-500" /> 오늘 궁합 최고!
                  </span>
                  <span className="text-xs font-extrabold text-rose-600 kawaii-font">
                    {bestFriend.compatibilityScore}점
                  </span>
                </div>
                <div className="flex items-center gap-2 pt-1">
                  <span className="text-xl">{bestFriend.avatar}</span>
                  <div>
                    <h4 className="font-bold text-slate-800 text-xs">{bestFriend.name}</h4>
                    <p className="text-[11px] text-amber-900 line-clamp-1">{bestFriend.compatibilityHeadline}</p>
                  </div>
                </div>
                <p className="text-[10px] text-slate-400 italic pt-1">
                  *상대방({bestFriend.name})의 화면에도 동일하게 최고 궁합으로 표시됩니다!
                </p>
              </div>
            )}

            {/* Worst Match */}
            {worstFriend && (
              <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200/80 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-extrabold text-slate-600 bg-slate-200/80 px-2 py-0.5 rounded-full flex items-center gap-1">
                    <AlertCircle className="w-3 h-3 text-amber-500" /> 오늘의 조심할 궁합
                  </span>
                  <span className="text-xs font-bold text-slate-600 kawaii-font">
                    {worstFriend.compatibilityScore}점
                  </span>
                </div>
                <div className="flex items-center gap-2 pt-1">
                  <span className="text-xl">{worstFriend.avatar}</span>
                  <div>
                    <h4 className="font-bold text-slate-800 text-xs">{worstFriend.name}</h4>
                    <p className="text-[11px] text-slate-600 line-clamp-1">{worstFriend.compatibilityHeadline}</p>
                  </div>
                </div>
                <p className="text-[10px] text-slate-400 italic pt-1">
                  *상대방({worstFriend.name})의 화면에도 주의할 궁합으로 표시됩니다!
                </p>
              </div>
            )}
          </div>

          {/* Connected Friends List with BeReal One-Line Comments */}
          <div className="space-y-3 pt-2 border-t border-slate-100">
            {/* My BeReal Status Poster Box */}
            <div className="p-3.5 bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 rounded-2xl text-white shadow-xs space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-xs flex items-center justify-center text-lg">
                    {user.avatar}
                  </div>
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-pink-200 block">
                      MY BEREAL STATUS
                    </span>
                    <h4 className="text-xs font-bold kawaii-font">{user.name}님의 오늘 한줄 피드</h4>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setIsEditingMyStatus(!isEditingMyStatus);
                    setMyStatusInput(myTodayStatus);
                  }}
                  className="px-2.5 py-1 bg-white/20 hover:bg-white/30 text-white rounded-xl text-[10px] font-bold backdrop-blur-xs transition-all"
                >
                  {isEditingMyStatus ? '닫기' : '✏️ 상태 수정'}
                </button>
              </div>

              {!isEditingMyStatus ? (
                <div className="p-2.5 bg-white/15 backdrop-blur-xs rounded-xl border border-white/20">
                  <p className="text-xs font-bold text-pink-50 leading-snug">
                    "{myTodayStatus}"
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSaveMyStatus} className="flex gap-1.5 pt-1">
                  <input
                    type="text"
                    value={myStatusInput}
                    onChange={e => setMyStatusInput(e.target.value)}
                    placeholder="오늘 운세(연애100점 등) 기반 상태 작성 (예: 오늘 연애 100점인데 놀러가기로 함! 아 남친 생기려나 ㅋ)"
                    className="flex-1 px-3 py-1.5 bg-white text-slate-800 rounded-xl text-xs focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="px-3 py-1.5 bg-white text-pink-600 font-bold rounded-xl text-xs shadow-xs"
                  >
                    등록
                  </button>
                </form>
              )}
            </div>

            <h4 className="text-xs font-bold text-slate-700 flex items-center justify-between pt-1">
              <span>💬 친구들의 오늘 운세 & 비리얼 코멘트</span>
              <span className="text-[10px] font-normal text-slate-400">실시간 피드 교환</span>
            </h4>

            {friends.map(friend => (
              <div key={friend.id} className="p-3.5 bg-slate-50/80 hover:bg-pink-50/40 rounded-2xl border border-slate-200/70 transition-all space-y-2.5">
                {/* Friend Info Header */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-xl shadow-2xs border border-pink-100 shrink-0">
                      {friend.avatar}
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-bold text-slate-800">{friend.name}</span>
                        <span className="text-[10px] text-slate-400 font-mono">{friend.userId}</span>
                      </div>
                      
                      {/* Friend Fortune Sub-Scores */}
                      <div className="flex flex-wrap gap-1 mt-1">
                        <span className="text-[9px] px-1.5 py-0.2 bg-rose-100 text-rose-700 font-bold rounded-md">
                          💖 연애 {friend.loveScore || 90}점
                        </span>
                        <span className="text-[9px] px-1.5 py-0.2 bg-amber-100 text-amber-800 font-bold rounded-md">
                          💵 금전 {friend.wealthScore || 85}점
                        </span>
                        <span className="text-[9px] px-1.5 py-0.2 bg-blue-100 text-blue-700 font-bold rounded-md">
                          📖 학업 {friend.studyScore || 88}점
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-[10px] text-slate-400 block">오늘 총점</span>
                    <span className="text-sm font-extrabold text-pink-600 kawaii-font">{friend.todayScore}점</span>
                  </div>
                </div>

                {/* Friend's BeReal Daily Status Bubble */}
                <div className="p-2.5 bg-gradient-to-r from-pink-100/70 to-rose-50/70 rounded-xl border border-pink-200/60 text-xs font-bold text-slate-800">
                  <span className="text-pink-500 font-black mr-1">💬</span>
                  {friend.todayStatus}
                </div>

                {/* BeReal Comments Feed */}
                {friend.recentComments.length > 0 && (
                  <div className="space-y-1.5 pl-2 border-l-2 border-pink-200">
                    {friend.recentComments.map(c => (
                      <div key={c.id} className="text-[11px] bg-white p-2 rounded-xl border border-pink-100 text-slate-700 flex items-start justify-between">
                        <div>
                          <span className="font-bold text-slate-900 mr-1.5">{c.senderName}:</span>
                          <span className="text-slate-800">{c.text}</span>
                        </div>
                        <div className="flex items-center gap-1 shrink-0 ml-2">
                          {c.emojiReaction && <span className="text-xs">{c.emojiReaction}</span>}
                          <span className="text-[9px] text-slate-400">{c.createdAt}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* One-Line Comment & Reaction Input */}
                <div className="flex gap-1.5 items-center">
                  <div className="flex gap-1 shrink-0">
                    {['❤️', '🔥', '☕', '🎉', '🍀'].map(emoji => (
                      <button
                        key={emoji}
                        type="button"
                        onClick={() => setActiveReaction(prev => ({ ...prev, [friend.id]: emoji }))}
                        className={`text-xs p-1 rounded-md transition-transform ${
                          activeReaction[friend.id] === emoji ? 'bg-pink-100 scale-125' : 'hover:bg-slate-200/60'
                        }`}
                      >
                        {emoji}
                      </button>
                    ))}
                  </div>
                  <input
                    type="text"
                    value={commentInputs[friend.id] || ''}
                    onChange={e => setCommentInputs(prev => ({ ...prev, [friend.id]: e.target.value }))}
                    placeholder={`${friend.name}님에게 비리얼 응원 한마디...`}
                    className="flex-1 px-3 py-1.5 bg-white border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-pink-300"
                    onKeyDown={e => {
                      if (e.key === 'Enter') handleSendComment(friend.id);
                    }}
                  />
                  <button
                    onClick={() => handleSendComment(friend.id)}
                    className="p-1.5 bg-pink-500 hover:bg-pink-600 text-white rounded-xl shadow-2xs transition-all active:scale-95"
                    title="전송"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
