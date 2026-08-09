import React, { useState } from 'react';
import { DailyQuestion, Friend, UserProfile, VoteRecord } from '../types/fortune';
import { HelpCircle, CheckCircle2, Sparkles, Award } from 'lucide-react';
import { Language, dictionary } from '../utils/i18n';

interface DailyQuestionCardProps {
  user: UserProfile;
  friends: Friend[];
  question: DailyQuestion;
  votes: VoteRecord[];
  onVote: (questionId: string, selectedUserId: string, selectedUserName: string) => void;
  lang: Language;
}

export const DailyQuestionCard: React.FC<DailyQuestionCardProps> = ({
  user,
  friends,
  question,
  votes,
  onVote,
  lang
}) => {
  const t = dictionary[lang];

  // Check if current user has already voted
  const myVote = votes.find(v => v.questionId === question.id && v.voterId === 'user-me');
  const [selectedCandidateId, setSelectedCandidateId] = useState<string | null>(myVote ? myVote.selectedUserId : null);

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

  const candidates = [myMemberInfo, ...friends];

  // Count votes per candidate
  const questionVotes = votes.filter(v => v.questionId === question.id);
  const totalVotes = questionVotes.length;

  const getVoteCount = (candidateId: string) => {
    return questionVotes.filter(v => v.selectedUserId === candidateId).length;
  };

  const handleVoteSubmit = (candidate: Friend) => {
    setSelectedCandidateId(candidate.id);
    onVote(question.id, candidate.id, candidate.name);
  };

  // Determine top voted user
  const voteCounts = candidates.map(c => ({ candidate: c, count: getVoteCount(c.id) }));
  voteCounts.sort((a, b) => b.count - a.count);
  const topVotedCandidate = voteCounts[0]?.candidate || candidates[0];

  return (
    <div className="bg-gradient-to-br from-purple-600 via-indigo-600 to-pink-600 text-white rounded-3xl p-5 shadow-md space-y-4 relative overflow-hidden">
      {/* Decorative background glow */}
      <div className="absolute -top-10 -right-10 w-32 h-32 bg-pink-300/20 rounded-full blur-2xl pointer-events-none" />

      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="p-1.5 bg-white/20 backdrop-blur-xs rounded-xl text-lg">
            ❓
          </span>
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-pink-200 block">
              DAILY SOCIAL GAME
            </span>
            <h3 className="text-xs font-black kawaii-font">{t.dailyQuestion}</h3>
          </div>
        </div>
        <span className="text-[10px] bg-white/20 backdrop-blur-xs px-2.5 py-1 rounded-full font-bold">
          {totalVotes}명 참여 중
        </span>
      </div>

      {/* Question Headline */}
      <div className="p-3.5 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20">
        <h4 className="text-sm font-extrabold text-pink-100 kawaii-font leading-snug">
          "{question.question}"
        </h4>
        <p className="text-[11px] text-purple-200 mt-1">
          {t.votePrompt}
        </p>
      </div>

      {/* Voting Candidate Options */}
      {!myVote ? (
        <div className="grid grid-cols-2 gap-2">
          {candidates.map(candidate => (
            <button
              key={candidate.id}
              onClick={() => handleVoteSubmit(candidate)}
              className="p-3 bg-white/15 hover:bg-white/25 active:scale-95 border border-white/20 rounded-2xl flex items-center gap-2.5 transition-all text-left group"
            >
              <span className="text-2xl group-hover:scale-110 transition-transform">
                {candidate.avatar}
              </span>
              <div className="truncate">
                <p className="text-xs font-bold text-white truncate">{candidate.name}</p>
                <span className="text-[10px] text-pink-200 block">투표하기</span>
              </div>
            </button>
          ))}
        </div>
      ) : (
        /* Voted Results & Comparison with Saju Engine */
        <div className="space-y-3 pt-1">
          <div className="p-3 bg-white/15 backdrop-blur-md rounded-2xl border border-white/20 space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-pink-200 border-b border-white/10 pb-2">
              <span className="flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                투표 완료! 친구들의 결과
              </span>
              <span className="text-[10px] text-emerald-200">
                내가 픽한 사람: {candidates.find(c => c.id === myVote.selectedUserId)?.name}
              </span>
            </div>

            {/* Candidate Vote Progress Bars */}
            <div className="space-y-2 pt-1">
              {candidates.map(candidate => {
                const count = getVoteCount(candidate.id);
                const percent = totalVotes > 0 ? Math.round((count / totalVotes) * 100) : 0;
                const isMyChoice = candidate.id === myVote.selectedUserId;

                return (
                  <div key={candidate.id} className="space-y-1">
                    <div className="flex justify-between text-xs font-bold">
                      <span className="flex items-center gap-1">
                        <span>{candidate.avatar}</span>
                        <span>{candidate.name}</span>
                        {isMyChoice && (
                          <span className="text-[9px] bg-pink-500 px-1.5 py-0.2 rounded-md">
                            내 선택
                          </span>
                        )}
                      </span>
                      <span>{count}표 ({percent}%)</span>
                    </div>
                    <div className="w-full h-2 bg-black/20 rounded-full overflow-hidden">
                      <div
                        className={`h-full transition-all duration-500 ${
                          isMyChoice ? 'bg-pink-300' : 'bg-white/60'
                        }`}
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Saju vs Vote Result Comparison */}
          <div className="p-3.5 bg-gradient-to-r from-amber-400/30 to-rose-400/30 rounded-2xl border border-amber-300/40 space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-extrabold text-amber-200 kawaii-font">
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>🔮 사주 결과 vs 친구들의 예상</span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs pt-1">
              <div className="p-2 bg-black/20 rounded-xl">
                <span className="text-[10px] text-pink-200 block">👥 친구들이 가장 많이 고른 사람</span>
                <p className="font-extrabold text-amber-200 mt-0.5">
                  {topVotedCandidate.avatar} {topVotedCandidate.name}
                </p>
              </div>

              <div className="p-2 bg-black/20 rounded-xl">
                <span className="text-[10px] text-purple-200 block">🔮 실제 사주 계산 1위</span>
                <p className="font-extrabold text-emerald-200 mt-0.5">
                  {question.actualSajuWinnerName}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs pt-1 border-t border-white/10 text-pink-100">
              <span className="flex items-center gap-1">
                <Award className="w-4 h-4 text-amber-300" />
                <span>🎯 오늘의 예측왕:</span>
              </span>
              <span className="font-black text-amber-200 kawaii-font">
                {topVotedCandidate.name === question.actualSajuWinnerName
                  ? `${topVotedCandidate.name} (예측 성공! 🎉)`
                  : '지훈 (촉이 무서운 친구!)'}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
