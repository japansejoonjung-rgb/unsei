export type Gender = 'female' | 'male' | 'other';
export type CalendarType = 'solar' | 'lunar';

export interface UserProfile {
  name: string;
  avatar: string; // emoji or icon
  birthDate: string; // YYYY-MM-DD
  birthTime: string; // HH:mm or 'unknown'
  gender: Gender;
  calendarType: CalendarType;
  friendCode?: string; // unique invite code e.g. SAJU-MIKO-8821
  userId?: string;     // e.g. @miko_saju
}

export interface DailyFortune {
  score: number;
  headline: string;
  advice: string;
  loveScore: number;
  wealthScore: number;
  studyScore: number;
  healthScore: number;
  luckyItem: string;
  luckyColor: string;
  luckyTime: string;
  luckyDirection: string;
  friendComment: {
    sender: string;
    text: string;
    avatar?: string;
    createdAt?: string;
  };
}

export type FreeReadingCategory =
  | 'all'
  | 'popular' // 포스텔러 인기
  | 'guardian' // 수호동물/기운
  | 'impression' // 첫인상
  | 'pastlife' // 전생
  | 'charisma' // 도화살/홍염살
  | 'opportunity' // 대박기운
  | 'lifestyle' // 행운 음식&패션
  | 'spouse' // 미래배우자
  | 'wealth' // 금전/재물
  | 'work' // 직장/학업
  | 'mbti'; // 사주 MBTI

export interface FreeReadingItem {
  id: string;
  category: FreeReadingCategory;
  title: string;
  subtitle: string;
  icon: string;
  iconBg: string;
  badge?: string;
  fullTitle: string;
  description: string;
  detailedAnalysis: {
    title: string;
    content: string;
  }[];
  keyPoints: string[];
  luckyAdvice: string;
  sajuReadingType?: string; // for Gemini AI prompt mapping
}

export interface CalendarEvent {
  id: string;
  date: string; // YYYY-MM-DD
  title: string; // e.g. "카카오 면접", "중간고사 시험", "제주도 여행"
  category: 'interview' | 'exam' | 'date' | 'travel' | 'meeting' | 'other';
  categoryLabel?: string; // e.g. "면접", "시험", "놀러가기"
  memo?: string;
  sajuAnalysis?: string; // Custom Saju event analysis
}

export interface FriendComment {
  id: string;
  friendId: string;
  senderName: string;
  senderAvatar: string;
  text: string;
  emojiReaction?: string;
  createdAt: string;
}

export interface Friend {
  id: string;
  name: string;
  avatar: string;
  birthDate: string;
  friendCode: string;
  userId: string;
  todayScore: number;
  loveScore: number;     // e.g. 100
  wealthScore: number;   // e.g. 85
  studyScore: number;    // e.g. 90
  healthScore: number;   // e.g. 88
  todayStatus: string;   // BeReal status e.g. "오늘 연애 100점인데 놀러가기로함! 아 남친생기려나 ㅋ"
  compatibilityScore: number; // 0 ~ 100 with current user
  compatibilityHeadline: string;
  isBestMatch?: boolean;
  isWorstMatch?: boolean;
  recentComments: FriendComment[];
}

export interface TarotCard {
  id: number;
  name: string;
  nameKo: string;
  emoji: string;
  keyword: string;
  summary: string;
  loveReading: string;
  careerReading: string;
  wealthReading: string;
  advice: string;
}

export interface FiveElements {
  wood: number;  // 목 (木)
  fire: number;  // 화 (火)
  earth: number; // 토 (土)
  metal: number; // 금 (金)
  water: number; // 수 (水)
}

export interface SajuResult {
  birthInfo: {
    name: string;
    birthDate: string;
    birthTime: string;
    calendarType: CalendarType;
  };
  fourPillars: {
    year: { stem: string; branch: string; element: string };
    month: { stem: string; branch: string; element: string };
    day: { stem: string; branch: string; element: string };
    time: { stem: string; branch: string; element: string };
  };
  elements: FiveElements;
  dayMaster: string; // 일간
  dayMasterElement: string;
  earlyLife: string;  // 초년운
  midLife: string;    // 중년운
  lateLife: string;   // 말년운
  yearlyFortune2025: string; // 토정비결
  futureSpouse: {
    personality: string;
    appearance: string;
    meetingTime: string;
  };
  luckyElements: {
    color: string;
    number: string;
    direction: string;
  };
}

export interface CompatibilityCategories {
  emotional: number;     // ❤️ 감정/연애
  conversation: number;  // 💬 대화
  play: number;          // 🍻 놀이
  spending: number;      // 💰 소비
  collaboration: number; // 💼 협업
  travel: number;        // ✈️ 여행
}

export interface CompatibilityResult {
  person1Name: string;
  person2Name: string;
  overallScore: number;
  loveScore: number;
  friendshipScore: number;
  categories?: CompatibilityCategories;
  headline: string;
  summary: string;
  strengths: string[];
  precautions: string[];
}

export interface Group {
  id: string;
  name: string;        // e.g., "대학교 친구들", "축구팀", "회사", "여행팟"
  ownerId: string;
  groupCode: string;   // e.g., "GRP-CAMPUS-99"
  memberIds: string[]; // friendIds included
  createdAt: string;
}

export interface DailyQuestion {
  id: string;
  date: string;
  groupId: string;
  question: string;
  actualSajuWinnerId: string; // 사주 계산에 의한 실제 1위
  actualSajuWinnerName: string;
}

export interface VoteRecord {
  questionId: string;
  voterId: string; // 누가 투표했는지
  voterName: string;
  selectedUserId: string; // 누구에게 투표했는지
  selectedUserName: string;
  createdAt: string;
}

export interface ReactionRecord {
  id: string;
  targetFriendId: string;
  senderName: string;
  reaction: string; // 😂 | ㅋㅋㅋ | 🔥 | 인정 | 뭔데 | 진짜? | 맞음 | 운빨 미쳤네
  createdAt: string;
}

