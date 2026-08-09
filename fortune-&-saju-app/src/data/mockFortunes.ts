import {
  UserProfile,
  DailyFortune,
  FreeReadingItem,
  TarotCard,
  SajuResult,
  CompatibilityResult,
  Friend,
  Group,
  DailyQuestion,
  VoteRecord,
  ReactionRecord
} from '../types/fortune';

export const initialGroups: Group[] = [
  {
    id: 'g1',
    name: '대학교 친구들 🎓',
    ownerId: 'user-me',
    groupCode: 'GRP-CAMPUS-88',
    memberIds: ['f1', 'f2', 'f3'],
    createdAt: '2026-08-01'
  },
  {
    id: 'g2',
    name: '여행팟 ✈️',
    ownerId: 'user-me',
    groupCode: 'GRP-TRAVEL-77',
    memberIds: ['f1', 'f3'],
    createdAt: '2026-08-03'
  },
  {
    id: 'g3',
    name: '회사 맛집 동아리 🍕',
    ownerId: 'f2',
    groupCode: 'GRP-FOOD-55',
    memberIds: ['f2'],
    createdAt: '2026-08-05'
  }
];

export const initialDailyQuestions: DailyQuestion[] = [
  {
    id: 'q1',
    date: '2026-08-09',
    groupId: 'g1',
    question: '오늘 우리 중 갑자기 여행을 떠날 것 같은 사람은?',
    actualSajuWinnerId: 'f1',
    actualSajuWinnerName: '지수 🐱'
  },
  {
    id: 'q2',
    date: '2026-08-09',
    groupId: 'g1',
    question: '오늘 술 마시면 가장 늦게 집에 갈 것 같은 사람은?',
    actualSajuWinnerId: 'f2',
    actualSajuWinnerName: '민호 🦊'
  },
  {
    id: 'q3',
    date: '2026-08-09',
    groupId: 'g1',
    question: '오늘 우리 중 가장 먼저 연락할 것 같은 사람은?',
    actualSajuWinnerId: 'f3',
    actualSajuWinnerName: '수진 🐶'
  }
];

export const initialVotesList: VoteRecord[] = [
  {
    questionId: 'q1',
    voterId: 'f2',
    voterName: '민호 🦊',
    selectedUserId: 'f1',
    selectedUserName: '지수 🐱',
    createdAt: '1시간 전'
  },
  {
    questionId: 'q1',
    voterId: 'f3',
    voterName: '수진 🐶',
    selectedUserId: 'f1',
    selectedUserName: '지수 🐱',
    createdAt: '30분 전'
  }
];

export const initialReactionsList: ReactionRecord[] = [
  {
    id: 'r1',
    targetFriendId: 'f1',
    senderName: '민호 🦊',
    reaction: '🔥',
    createdAt: '10분 전'
  },
  {
    id: 'r2',
    targetFriendId: 'f1',
    senderName: '수진 🐶',
    reaction: '운빨 미쳤네',
    createdAt: '5분 전'
  }
];

// Aliases for component imports
export const mockGroups = initialGroups;
export const mockDailyQuestion = initialDailyQuestions[0];
export const mockVotes = initialVotesList;
export const mockReactions = initialReactionsList;


export const calculateCompatibility = (
  p1Name: string,
  p1Birth: string,
  p2Name: string,
  p2Birth: string
): CompatibilityResult => {
  const sum = (p1Name + p1Birth + p2Name + p2Birth)
    .split('')
    .reduce((acc, c) => acc + c.charCodeAt(0), 0);

  const overallScore = 85 + (sum % 14); // 85 ~ 98
  const loveScore = 88 + ((sum * 3) % 12);
  const friendshipScore = 90 + ((sum * 5) % 10);

  return {
    person1Name: p1Name,
    person2Name: p2Name,
    overallScore,
    loveScore,
    friendshipScore,
    categories: {
      emotional: 85 + ((sum * 2) % 15),
      conversation: 88 + ((sum * 4) % 12),
      play: 90 + ((sum * 3) % 10),
      spending: 75 + ((sum * 7) % 20),
      collaboration: 82 + ((sum * 5) % 15),
      travel: 89 + ((sum * 6) % 11)
    },
    headline: '천생연분! 서로의 부족한 기운을 상생시켜주는 최상의 조합',
    summary: `${p1Name}님과 ${p2Name}님은 상호 보완적인 오행 기운을 지니고 있어 함께 있을 때 마음이 편안해지고 서로에게 최고의 기운을 북돋아 줍니다.`,
    strengths: [
      '대화가 막힘없이 통하고 웃음 포인트가 잘 맞습니다.',
      '한 사람이 지칠 때 다른 한 사람이 훌륭한 버팀목이 되어줍니다.',
      '함께 계획을 세우면 목표 달성률이 2배 이상 상승합니다.'
    ],
    precautions: [
      '가끔 자존심 싸움이 생길 때 먼저 미소를 보여주세요.',
      '서로의 개인적인 취향이나 시간을 인정해주면 완벽합니다.'
    ]
  };
};


export const defaultUser: UserProfile = {
  name: '미코',
  avatar: '🐰',
  birthDate: '1998-05-18',
  birthTime: '14:30',
  gender: 'female',
  calendarType: 'solar',
  friendCode: 'SAJU-MIKO-8821',
  userId: '@miko_saju'
};

export const getDailyFortune = (user: UserProfile, dateStr: string = '2026-08-09'): DailyFortune => {
  // Generate deterministically based on name + date for consistent experience
  const hash = (user.name + dateStr).split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const score = 88 + (hash % 12); // score around 88 ~ 99

  return {
    score: score,
    headline: '최고의 기운이 깃든 날! 기대했던 일이 이루어집니다.',
    advice: '오늘 당신의 직감이 유난히 사리판단에 도움을 줍니다. 고민하던 결정이 있다면 적극적으로 실행해 보세요.',
    loveScore: 100,
    wealthScore: 85,
    studyScore: 90,
    healthScore: 92,
    luckyItem: '분홍색 액세서리 / 라떼 ☕',
    luckyColor: '파스텔 핑크 & 크림 멜론',
    luckyTime: '오후 2시 ~ 4시',
    luckyDirection: '동남쪽',
    friendComment: {
      sender: '지수 🐱',
      text: '오늘 기운 너무 좋아 보여! 오늘 저녁 맛있는 거 먹자 😋',
      avatar: '🐱',
      createdAt: '10분 전'
    }
  };
};

export const freeReadingsList: FreeReadingItem[] = [
  {
    id: 'guardian',
    category: 'guardian',
    title: '내 사주 속 수호동물',
    subtitle: '타고난 영적 기운과 나를 지켜주는 영수(靈獸)',
    icon: '🐯',
    iconBg: 'bg-amber-100',
    badge: '🔥 인기 1위',
    fullTitle: '태어난 일주(日柱)로 보는 나만의 신수(神獸) 기운 분석',
    description: '당신의 사주 원국 일간은 불굴의 기상과 영특함을 지닌 백호(白虎) 및 숲속의 신령한 지혜를 간직하고 있습니다.',
    detailedAnalysis: [
      {
        title: '🐾 본능과 강점',
        content: '한번 목표를 정하면 결코 물러서지 않는 강력한 결단력과 남을 아우르는 높은 공감 능력을 동시에 지니고 있습니다.'
      },
      {
        title: '✨ 당신을 돕는 기운',
        content: '어려운 순간에 뜻밖의 조력자나 스승이 나타나 길을 터주는 명품 귀인운이 평생 함께합니다.'
      },
      {
        title: '⚠️ 주의할 점',
        content: '너무 혼자 모든 책임을 지려 하면 마음이 쉽게 피로해집니다. 주변에 솔직하게 털어놓는 연습이 필요합니다.'
      }
    ],
    keyPoints: [
      '신령한 기상으로 리더십과 신뢰를 한몸에 받는 유형입니다.',
      '금(金)과 수(水) 오행이 조화를 이루면 거대한 재물 포텐이 터집니다.',
      '신체적으로 폐와 호흡기 건강에 따뜻한 온기가 유익합니다.'
    ],
    luckyAdvice: '은색 액세서리나 투명한 수정 아이템을 착용해 보세요.',
    sajuReadingType: 'personality'
  },
  {
    id: 'impression',
    category: 'impression',
    title: '첫인상 & 끌리는 아우라',
    subtitle: '타인이 보는 나의 솔직한 분위기',
    icon: '✨',
    iconBg: 'bg-[#FFD1DC]',
    badge: '💖 핫인기',
    fullTitle: '사주 월주와 도화의 조합으로 풀어본 나의 외적 매력',
    description: '첫눈에 차분하고 세련된 매력을 품고 있지만, 대화를 나누면 따뜻함과 넘치는 텐션으로 모두를 사로잡는 반전 매력의 소유자입니다.',
    detailedAnalysis: [
      {
        title: '👀 타인이 느끼는 첫 3초',
        content: '지적이고 다가가기 살짝 조심스럽지만, 미소를 지으면 분위기가 180도 화사해지는 신비로운 매력을 발산합니다.'
      },
      {
        title: '💬 가까워졌을 때의 진짜 모습',
        content: '의리가 두텁고 의외로 유머 감각이 풍부하여 무리 중에서 자연스럽게 호감 중심축이 됩니다.'
      }
    ],
    keyPoints: [
      '차분한 미소가 호감도를 200% 증가시키는 비밀 무기입니다.',
      '소개팅이나 미팅 자리에서 특유의 다정한 눈빛이 큰 힘을 발휘합니다.',
      '과한 꾸밈보다는 깔끔하고 톤다운된 스몰 포인트가 잘 어울립니다.'
    ],
    luckyAdvice: '은은한 릴리 향수나 파스텔 핑크 계열 코디를 추천합니다.',
    sajuReadingType: 'personality'
  },
  {
    id: 'pastlife',
    category: 'pastlife',
    title: '나의 전생 직업 사주',
    subtitle: '영혼에 남아있는 비밀스러운 능률과 인연',
    icon: '🔮',
    iconBg: 'bg-purple-100',
    badge: '👑 신기함',
    fullTitle: '전생에 내가 누렸던 지위와 숨겨진 재능의 스포일러',
    description: '당신의 영혼은 전생에 왕실의 서화를 다루던 천재 아티스트이자 문관이었습니다. 아름다운 것을 알아보는 눈과 직관력이 뛰어납니다.',
    detailedAnalysis: [
      {
        title: '📜 전생의 업적과 성품',
        content: '학문과 예술을 사랑하며 세상을 이롭게 만든 현자로서, 널리 사람들에게 지혜와 위로를 건넸던 귀한 인물입니다.'
      },
      {
        title: '🌱 현생으로 이어진 타고난 달란트',
        content: '글쓰기, 기획, 디자인, 사람의 마음을 어루만지는 상담 능력이 유난히 발달해 있습니다.'
      }
    ],
    keyPoints: [
      '창의적인 업무나 자율적인 환경에서 최고의 퍼포먼스를 발휘합니다.',
      '과거의 예술적 감각이 현생의 부업이나 센스로 연결될 확률이 높습니다.',
      '고풍스러운 박물관이나 차분한 한옥 카페가 기운을 충전해 줍니다.'
    ],
    luckyAdvice: '나무 향이나 우디 계열 아로마를 맡으며 명상해 보세요.',
    sajuReadingType: 'personality'
  },
  {
    id: 'charisma',
    category: 'charisma',
    title: '도화살 & 홍염살 검사기',
    subtitle: '나의 매력 지수와 이성을 끌어당기는 성향',
    icon: '🌹',
    iconBg: 'bg-rose-100',
    badge: '🔥 인기 폭발',
    fullTitle: '원국 내 신살(神殺) 분석 - 도화살(桃花)과 홍염살(紅艶)',
    description: '당신의 사주에는 대중의 마음을 매혹시키는 정통 도화살과 귀여움을 독차지하는 홍염살이 조화롭게 자리잡고 있습니다.',
    detailedAnalysis: [
      {
        title: '🌸 도화지수 95점 / 100점',
        content: '가만히 있어도 타인의 시선과 관심을 불러일으키며, SNS나 연예, 예술 분야에서 유난히 빛을 발하는 기운입니다.'
      },
      {
        title: '💕 홍염지수 90점 / 100점',
        content: '특유의 미소와 솔직한 감정 표현이 상대방의 마음을 단번에 무장해제시키는 러블리한 매력이 넘칩니다.'
      }
    ],
    keyPoints: [
      '자기 관리와 스타일에 투자할수록 운의 상승 폭이 매우 큽니다.',
      '불필요한 구설수를 막기 위해 애매한 모호함을 피하고 확실한 표현이 좋습니다.',
      '이성과의 만남에서 인기가 폭발하는 시기는 이번 달과 하반기입니다.'
    ],
    luckyAdvice: '레드 립이나 로즈 골드 반지로 포인트를 더해보세요.',
    sajuReadingType: 'love'
  },
  {
    id: 'opportunity',
    category: 'opportunity',
    title: '2026년 대박 기운 3가지',
    subtitle: '금전, 귀인, 커리어 대운의 결정적 순간',
    icon: '🚀',
    iconBg: 'bg-indigo-100',
    badge: '🎉 2026 운세',
    fullTitle: '올해 나에게 찾아올 인생 터닝포인트와 호운(好運)',
    description: '2026년 병오년은 당신의 사주에 불꽃 같은 재물과 명예운을 안겨줄 인생의 커다란 도약점입니다.',
    detailedAnalysis: [
      {
        title: '🎁 1. 동쪽에서 찾아오는 귀인의 손길',
        content: '나보다 경험이 풍부한 선배나 인연이 좋은 조건을 제안하며 문서운을 크게 틔워줍니다.'
      },
      {
        title: '💰 2. 생각지 못한 자산 상승 기회',
        content: '부업, 서브 프로젝트, 또는 그동안 준비한 자산 투자에서 가시적인 결실을 얻게 됩니다.'
      },
      {
        title: '🏆 3. 커리어 및 시험 승승장구',
        content: '실력을 제대로 인정받아 스카우트나 승진, 승리의 기쁨을 누리는 날이 옵니다.'
      }
    ],
    keyPoints: [
      '상반기 5월과 하반기 10월에 인생의 큰 기회가 다가옵니다.',
      '새로운 기술이나 자격증 취득에 망설이지 마세요.',
      '망설임보다는 스피디한 결정이 성공 확률을 대폭 높입니다.'
    ],
    luckyAdvice: '중요한 미팅 전에는 밝은 하늘색 옷을 착용하세요.',
    sajuReadingType: 'yearly'
  },
  {
    id: 'lifestyle',
    category: 'lifestyle',
    title: '오행 맞춤 행운의 음식 & 스타일',
    subtitle: '부족한 기운을 채워주는 신통방통 처방전',
    icon: '🍵',
    iconBg: 'bg-emerald-100',
    badge: '🍀 힐링',
    fullTitle: '내 사주 오행의 밸런스를 맞추는 뷰티 & 푸드 가이드',
    description: '사주에서 화(火) 기운을 보완하고 수(水) 기운을 다듬어 몸과 마음의 에너지를 최상으로 끌어올리는 처방입니다.',
    detailedAnalysis: [
      {
        title: '🥗 행운을 불러오는 추천 푸드',
        content: '따뜻한 녹차 라떼, 진한 유자차, 감칠맛 나는 해산물 파스타와 싱싱한 과일샐러드.'
      },
      {
        title: '👗 드레스코드 & 뷰티 스타일ing',
        content: '내추럴한 얼씨 톤(Earthy Tone)에 차분한 그린이나 베이지 포인트의 편안한 실루엣.'
      }
    ],
    keyPoints: [
      '소화기를 따뜻하게 유지해주면 면역력이 급상승합니다.',
      '주말에는 수목원이나 식물원이 가득한 카페에서 리프레시하세요.',
      '수면 전 10분 따뜻한 족욕이 스트레스를 단번에 녹여줍니다.'
    ],
    luckyAdvice: '그린 티나 말차 디저트를 드시면 기운이 맑아집니다.',
    sajuReadingType: 'personality'
  },
  {
    id: 'spouse',
    category: 'spouse',
    title: '내 미래 배우자 얼굴 & 성격 스포',
    subtitle: '일지(日支) 배우자궁으로 풀어본 운명적 인연',
    icon: '💍',
    iconBg: 'bg-pink-100',
    badge: '💕 설렘',
    fullTitle: '결혼 운과 배우자궁에 기재된 미래 내 짝의 특징',
    description: '당신의 배우자궁은 자상함과 지성미가 흐르는 귀인 형태를 띠고 있습니다. 서로의 성장을 응원하는 환상의 콤비가 됩니다.',
    detailedAnalysis: [
      {
        title: '🧑‍💼 성격과 직업적 분위기',
        content: '예의 바르고 말이 적으나 행동으로 신뢰를 주는 듬직한 사람으로, 전문직이나 IT, 금융 분야 종사자일 가능성이 높습니다.'
      },
      {
        title: '📍 만남의 운명적 장소',
        content: '공부나 자기계발 스터디, 혹은 직장 동료의 소개 모임에서 자연스럽게 인연이 발화합니다.'
      }
    ],
    keyPoints: [
      '결혼운이 강하게 들어오는 시기는 28세~32세 사이입니다.',
      '서로의 가치관과 금전 관념이 잘 맞아 평화로운 가정을 이루게 됩니다.',
      '대화할 때 유난히 눈빛이 잘 통하는 사람이 운명의 짝입니다.'
    ],
    luckyAdvice: '가을철 여행이나 단풍 명소에서 연애운이 급상승합니다.',
    sajuReadingType: 'love'
  },
  {
    id: 'wealth',
    category: 'wealth',
    title: '나의 금전 그릇 크기 & 부자 잠재력',
    subtitle: '편재와 정재의 조화로 보는 재물 성향',
    icon: '💰',
    iconBg: 'bg-yellow-100',
    badge: '💵 대박',
    fullTitle: '평생 재물운과 자산을 효율적으로 불리는 지혜',
    description: '당신의 금전 그릇은 묵직하고 단단한 "항아리형 재물운"으로, 시간이 흐를수록 자산이 겹겹이 쌓이는 타입입니다.',
    detailedAnalysis: [
      {
        title: '💎 재물 수집 패턴',
        content: '한번에 한탕을 노리기보다는 꾸준한 수입과 지혜로운 재테크로 거대한 자산을 형성하는 안정성 1등 사주입니다.'
      },
      {
        title: '📈 부를 증식하는 핵심 꿀팁',
        content: '부동산이나 안전 자산 비율을 높이고, 신뢰할 수 있는 소액 분산 투자를 추천합니다.'
      }
    ],
    keyPoints: [
      '30대 중반 이후 재물의 흐름이 본격적으로 만개합니다.',
      '지인과의 불필요한 보증이나 무리한 대출만 피하면 대부호의 가능성이 열립니다.',
      '노란색이나 금색 소품이 금전운을 지속적으로 당겨옵니다.'
    ],
    luckyAdvice: '지갑에 늘 새 지폐 1장을 행운의 부적으로 보관하세요.',
    sajuReadingType: 'money'
  },
  {
    id: 'mbti',
    category: 'mbti',
    title: '사주로 풀어본 나의 MBTI 찰떡 매칭',
    subtitle: '일간(日幹)의 성향과 16가지 성격 유형의 시너지',
    icon: '🧩',
    iconBg: 'bg-cyan-100',
    badge: '🎯 찰떡',
    fullTitle: '동양 학문 명리학과 현대 MBTI 분석의 만남',
    description: '당신의 일간(日幹) 기운은 따뜻한 정과 뛰어난 공감 능력, 전략적 직관이 빛나는 **ENFP / INFJ** 유연성 최상 조합입니다.',
    detailedAnalysis: [
      {
        title: '🧠 생각하는 패러다임',
        content: '새로운 아이디어를 구상할 때 가슴이 뛰며, 사람들과 지혜를 나누는 과정에서 엄청난 에너지와 행복을 느낍니다.'
      },
      {
        title: '🤝 최고의 소울메이트 유형',
        content: '당신의 엉뚱하고 매력적인 생각을 현실로 체계화해 주는 INTJ, ISTJ 유형과 최고의 파트너십을 발휘합니다.'
      }
    ],
    keyPoints: [
      '자기 주관이 뚜렷하면서도 타인의 의견을 품어주는 유연함이 장점입니다.',
      '스트레스가 쌓일 땐 창작 활동이나 음악 감상이 마음을 치유해 줍니다.'
    ],
    luckyAdvice: '민트나 청량한 에메랄드 스티커를 다이어리에 붙여보세요.',
    sajuReadingType: 'personality'
  }
];

// Initial mock friends list for BeReal style interactions and Best/Worst compatibility
export const initialFriendsList: Friend[] = [
  {
    id: 'f1',
    name: '지수',
    avatar: '🐱',
    birthDate: '1999-09-12',
    friendCode: 'SAJU-JISU-9912',
    userId: '@jisu_cutie',
    todayScore: 98,
    loveScore: 100,
    wealthScore: 92,
    studyScore: 85,
    healthScore: 90,
    todayStatus: '💖 오늘 연애운 100점인데 한강 놀러가기로 함! 아 남친 생기려나 ㅋ 🌸',
    compatibilityScore: 98,
    compatibilityHeadline: '🔥 천생연분! 서로에게 최고의 럭키 엔돌핀',
    isBestMatch: true,
    recentComments: [
      {
        id: 'c1',
        friendId: 'f1',
        senderName: '지수 🐱',
        senderAvatar: '🐱',
        text: '미코야 나 오늘 연애운 100점이라 옷 엄청 예쁘게 입음 ㅋ 놀러가는 중! 😋',
        emojiReaction: '❤️',
        createdAt: '10분 전'
      }
    ]
  },
  {
    id: 'f2',
    name: '민호',
    avatar: '🦊',
    birthDate: '1997-03-24',
    friendCode: 'SAJU-MINHO-3240',
    userId: '@minho_fox',
    todayScore: 82,
    loveScore: 70,
    wealthScore: 95,
    studyScore: 88,
    healthScore: 75,
    todayStatus: '💸 금전운 95점! 소고기 파티 간다 🥩 부러우면 댓글 달아',
    compatibilityScore: 62,
    compatibilityHeadline: '⚠️ 소통 주의! 오늘은 무던하고 차분하게 대화하기',
    isWorstMatch: true,
    recentComments: [
      {
        id: 'c2',
        friendId: 'f2',
        senderName: '민호 🦊',
        senderAvatar: '🦊',
        text: '오늘 재물운 최고라 주식 수익 남! 커피 사줄게 ☕',
        emojiReaction: '☕',
        createdAt: '1시간 전'
      }
    ]
  },
  {
    id: 'f3',
    name: '수진',
    avatar: '🐶',
    birthDate: '2000-01-15',
    friendCode: 'SAJU-SUJIN-1150',
    userId: '@sujin_puppy',
    todayScore: 91,
    loveScore: 85,
    wealthScore: 80,
    studyScore: 98,
    healthScore: 92,
    todayStatus: '📖 오늘 학업운 98점! 자격증 시험 올합격 예감 올킬한다 ✍️',
    compatibilityScore: 88,
    compatibilityHeadline: '🤝 든든한 짝꿍! 같이 공부하면 집중력 2배',
    recentComments: [
      {
        id: 'c3',
        friendId: 'f3',
        senderName: '수진 🐶',
        senderAvatar: '🐶',
        text: '오늘 학업 기운 대박이야! 같이 카페에서 열공하자 🙋‍♀️',
        emojiReaction: '🎉',
        createdAt: '2시간 전'
      }
    ]
  }
];

export const tarotDeck: TarotCard[] = [
  {
    id: 0,
    name: 'The Fool',
    nameKo: '바보 카드',
    emoji: '🃏',
    keyword: '새로운 시작, 모험, 순수함',
    summary: '새로운 여행이나 프로젝트를 시작하기 가장 좋은 시기입니다. 과감한 용기를 가져보세요.',
    loveReading: '새로운 설렘이 다가옵니다. 과거를 훌훌 털어내고 자유롭게 연애를 시작하세요.',
    careerReading: '새로운 분야나 과감한 도전을 시도할 때입니다. 실패를 두려워하지 마세요.',
    wealthReading: '금전적으로 자유로움을 느끼는 시기입니다. 단, 무모한 지출은 경계하세요.',
    advice: '발걸음을 가볍게 하되, 절벽 끝은 확인하는 지혜가 필요합니다.'
  },
  {
    id: 1,
    name: 'The Magician',
    nameKo: '마법사 카드',
    emoji: '🪄',
    keyword: '창의력, 능력, 자신감',
    summary: '당신은 필요한 모든 재능과 도구를 갖추고 있습니다. 당신만의 마법을 부려보세요.',
    loveReading: '말솜씨와 매력이 최고조에 달합니다. 상대방의 마음을 사로잡을 수 있습니다.',
    careerReading: '기획이나 아이디어 발상에서 뛰어난 성과를 냅니다. 능력을 마음껏 펼치세요.',
    wealthReading: '본인의 자원과 스킬을 활용하여 수익을 극대화할 수 있는 기회가 옵니다.',
    advice: '지식과 기술을 현실의 결과물로 만들어내는 실행력이 열쇠입니다.'
  },
  {
    id: 2,
    name: 'The High Priestess',
    nameKo: '여사제 카드',
    emoji: '🔮',
    keyword: '직관, 비밀, 지혜',
    summary: '겉으로 드러나지 않은 비밀이나 깊은 직관에 귀를 기울이세요.',
    loveReading: '속마음을 선뜻 드러내지 못할 수 있습니다. 조용히 상대의 진심을 관찰해보세요.',
    careerReading: '분석, 연구, 공부에서 큰 성과를 거둘 수 있습니다. 신중하게 행동하세요.',
    wealthReading: '투자 시 외부에 휩쓸리지 말고 본인의 고요한 직관을 믿어야 합니다.',
    advice: '서두르지 말고 침묵 속에서 지혜를 구하세요.'
  },
  {
    id: 3,
    name: 'The Empress',
    nameKo: '여황제 카드',
    emoji: '👑',
    keyword: '풍요, 풍성함, 사랑',
    summary: '풍요로움과 온화함이 가득한 카드입니다. 노력이 결실을 맺습니다.',
    loveReading: '깊은 사랑과 포근한 배려를 받는 행복한 연애가 이루어집니다.',
    careerReading: '결실과 창작물이 결실을 맺어 주변의 인정을 받게 됩니다.',
    wealthReading: '재물운이 매우 안정적이며 뜻밖의 풍족함이 찾아옵니다.',
    advice: '베푸는 마음이 더 큰 풍요를 가져다줍니다.'
  },
  {
    id: 4,
    name: 'The Emperor',
    nameKo: '황제 카드',
    emoji: '🏛️',
    keyword: '권위, 리더십, 체계',
    summary: '강한 리더십과 확고한 질서로 목표를 달성할 수 있습니다.',
    loveReading: '든든하고 주도적인 연애를 지향하게 됩니다. 책임감이 중요한 날입니다.',
    careerReading: '승진이나 주도적인 프로젝트 담당 등 확실한 입지를 다지게 됩니다.',
    wealthReading: '자산 관리를 철저하게 계획하여 체계적으로 증식시킬 때입니다.',
    advice: '규칙과 계획을 바로 세워 견고함을 다지세요.'
  },
  {
    id: 5,
    name: 'The Lovers',
    nameKo: '연인 카드',
    emoji: '💞',
    keyword: '사랑, 조화, 선택',
    summary: '운명적인 선택과 아름다운 조화가 눈앞에 다가왔음을 암시합니다.',
    loveReading: '서로의 마음이 완벽하게 통하는 최상의 연애 기운이 들어옵니다.',
    careerReading: '멋진 파트너십과 협력 계약이 이루어집니다.',
    wealthReading: '협동을 통해 이득을 보거나 원하던 가치를 손에 넣게 됩니다.',
    advice: '가슴이 시키는 진정한 선택에 주저하지 마세요.'
  },
  {
    id: 6,
    name: 'The Star',
    nameKo: '별 카드',
    emoji: '🌟',
    keyword: '희망, 영감, 치유',
    summary: '어둠 속을 밝히는 별처럼 희망찬 미래와 영감이 솟아납니다.',
    loveReading: '꿈꾸던 호감 상대를 만나거나 관계가 낭만적으로 밝아집니다.',
    careerReading: '독창적인 영감으로 가득 차 주변에 긍정적 기운을 발산합니다.',
    wealthReading: '장기적으로 밝은 소식이 들려옵니다.',
    advice: '밝은 희망과 긍정적 마인드를 유지하세요.'
  },
  {
    id: 7,
    name: 'Wheel of Fortune',
    nameKo: '운명의 수레바퀴',
    emoji: '🎡',
    keyword: '변화, 운명, 터닝포인트',
    summary: '인생의 바퀴가 돌아가며 결정적인 반전과 기회가 찾아옵니다.',
    loveReading: '우연한 계기로 극적인 인연이 닿거나 오해가 풀립니다.',
    careerReading: '상황이 단번에 반전되어 유리한 흐름으로 전환됩니다.',
    wealthReading: '금전 흐름에 긍정적인 변동이 일어나며 예기치 않은 이득이 발생합니다.',
    advice: '운명의 흐름에 유연하게 몸을 맡겨보세요.'
  },
  {
    id: 8,
    name: 'The Sun',
    nameKo: '태양 카드',
    emoji: '☀️',
    keyword: '성공, 활력, 명확함',
    summary: '먹구름이 걷히고 그 무엇보다 밝고 순수한 성공의 빛이 내리쬐는 최고의 카드입니다.',
    loveReading: '숨길 것 없는 투명하고 즐거운 연애가 펼쳐집니다.',
    careerReading: '능력이 온 천하에 밝혀지며 축하받을 성과를 얻습니다.',
    wealthReading: '막힘없이 사방에서 금전 기운이 트입니다.',
    advice: '자신감을 갖고 당당하게 햇살을 누리세요.'
  },
  {
    id: 9,
    name: 'The World',
    nameKo: '세계 카드',
    emoji: '🌍',
    keyword: '완성, 달성, 조화',
    summary: '하나의 커다란 주기가 완벽하게 완성되고 승리를 거머쥐는 단계입니다.',
    loveReading: '결혼이나 확고한 안정으로 완성되는 진정한 결실의 사랑.',
    careerReading: '프로젝트가 대성공으로 마무리되어 최고의 자리에 올라섭니다.',
    wealthReading: '자산이 안정된 궤도에 오르고 완전한 결실을 누립니다.',
    advice: '지나온 여정을 자랑스러워하고 다음 도약을 기쁜 마음으로 준비하세요.'
  }
];

export const calculateSaju = (
  name: string,
  birthDate: string,
  birthTime: string,
  calendarType: 'solar' | 'lunar' = 'solar'
): SajuResult => {
  const [yearStr, monthStr, dayStr] = birthDate.split('-');
  const year = parseInt(yearStr || '1998');
  const month = parseInt(monthStr || '5');
  const day = parseInt(dayStr || '18');

  // Deterministic calculation based on input numbers
  const seed = year + month * 31 + day * 12 + name.length;

  const stems = ['갑(甲)', '을(乙)', '병(丙)', '정(丁)', '무(戊)', '기(己)', '경(庚)', '신(辛)', '임(壬)', '계(癸)'];
  const branches = ['자(子)', '축(丑)', '인(寅)', '묘(卯)', '진(辰)', '사(巳)', '오(午)', '미(未)', '신(申)', '유(酉)', '술(戌)', '해(亥)'];
  const elementNames = ['목(木 - 나무)', '화(火 - 불)', '토(土 - 흙)', '금(金 - 쇠)', '수(水 - 물)'];

  const yearStem = stems[year % 10];
  const yearBranch = branches[year % 12];
  const monthStem = stems[(month + seed) % 10];
  const monthBranch = branches[(month + seed) % 12];
  const dayStem = stems[(day + seed) % 10];
  const dayBranch = branches[(day + seed) % 12];

  const timeHour = birthTime !== 'unknown' ? parseInt(birthTime.split(':')[0] || '12') : 12;
  const timeStem = stems[(timeHour + seed) % 10];
  const timeBranch = branches[(Math.floor(timeHour / 2) + seed) % 12];

  // Calculate Five Elements ratios
  const wood = 20 + ((seed * 7) % 25);
  const fire = 15 + ((seed * 11) % 25);
  const earth = 20 + ((seed * 13) % 20);
  const metal = 15 + ((seed * 17) % 20);
  const water = 100 - (wood + fire + earth + metal);

  const mainElement = elementNames[seed % 5];

  return {
    birthInfo: {
      name,
      birthDate,
      birthTime,
      calendarType
    },
    fourPillars: {
      year: { stem: yearStem, branch: yearBranch, element: '화(火)' },
      month: { stem: monthStem, branch: monthBranch, element: '목(木)' },
      day: { stem: dayStem, branch: dayBranch, element: mainElement },
      time: { stem: timeStem, branch: timeBranch, element: '수(水)' }
    },
    elements: {
      wood,
      fire,
      earth,
      metal,
      water: Math.max(5, water)
    },
    dayMaster: dayStem,
    dayMasterElement: mainElement,
    earlyLife: `${name}님의 초년운은 지혜롭고 탐구열이 높아 학업과 예술 분야에서 일찍이 두각을 나타냅니다. 주변 사람들의 귀염과 스승의 사랑을 듬뿍 받는 단단한 기초를 쌓게 됩니다.`,
    midLife: `중년운은 ${mainElement}의 기운이 온전히 피어나는 시기로, 본인의 주관과 인내심으로 큰 재물과 사회적 인망을 확고히 구축합니다. 서두르지 않는 인내가 결실을 맺습니다.`,
    lateLife: `말년운은 온화하고 평온하며, 자손들이 번창하고 평생 쌓은 경험과 자산이 후학이나 가족들에게 큰 자양분이 되어 존경받는 안락한 삶을 누리게 됩니다.`,
    yearlyFortune2025: `2025/2026년은 귀인(貴人)이 도움을 주어 막혀 있던 일이 물꼬를 트듯 시원하게 해결되는 대운의 전환점입니다. 특히 상반기보다 하반기에 뜻밖의 큰 결실이 기다리고 있습니다.`,
    futureSpouse: {
      personality: '온화하고 예의가 바르며, 매사에 신중하고 말에 무게가 있는 든든한 성품의 소유자입니다.',
      appearance: '맑고 지적인 이목구비와 깔끔한 인상을 주며, 차분하면서도 세련된 스타일을 선호합니다.',
      meetingTime: '2025년 가을 또는 봄날, 친목 모임이나 직장/학업 연관 스터디 장소에서 운명처럼 인연이 닿습니다.'
    },
    luckyElements: {
      color: '초록색, 블루, 펄 화이트',
      number: '3, 8, 9',
      direction: '동쪽 및 남동쪽'
    }
  };
};

