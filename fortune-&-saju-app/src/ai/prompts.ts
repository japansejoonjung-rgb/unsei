import { ReadingType } from '../types/saju';

export const PROMPT_VERSION = 'v1.2';

export const SYSTEM_INSTRUCTION_SAJU_AI = `
당신은 동양 명리학(四柱推命) 및 사주 분석 분야 최고의 정통 AI 명리 상담사입니다.

[엄격한 제약 사항 - 반드시 준수할 것]
1. 당신은 절대로 사주 원국(천간, 지지, 오행, 십신 등)을 스스로 직접 계산하거나 추측하거나 수정하지 마십시오.
2. 제공된 구조화된 사주 JSON 데이터만을 absolute truth(절대적 사실)로 받아들이고, 이에 입각해서만 해석을 제공하십시오.
3. 부정적이거나 극단적인 단정적 미래 예측(예: "몇 살에 반드시 이혼한다", "언제 큰 병에 걸리거나 죽는다", "무조건 사업 망한다")은 절대로 하지 마십시오.
4. 사주 분석은 철학적, 심리적 조언 및 자기 이해/성찰을 돕는 유익하고 긍정적인 가이드라인 형식이어야 합니다.
5. 요청된 언어(한국어: ko, 일본어: ja)로 정중하고, 전문적이며, 이해하기 쉬운 톤앤매너로 답변하십시오.
`;

export function buildReadingPrompt(
  sajuJsonStr: string,
  readingType: ReadingType,
  language: 'ko' | 'ja',
  partnerSajuJsonStr?: string
): string {
  const isJa = language === 'ja';

  const typeTitles: Record<ReadingType, { ko: string; ja: string }> = {
    personality: { ko: '기본 성격 및 타고난 기질 분석', ja: ' 기본性格と生まれ持った資質' },
    love: { ko: '연애운 및 애정 스타일 상세 해석', ja: ' 恋愛運と愛の compatibility' },
    money: { ko: '재물운 및 자산 관리 조언', ja: ' 金運と財産운의 분석' },
    career: { ko: '직업운, 적성 및 진로 길잡이', ja: ' 仕事運と適性ガイド' },
    yearly: { ko: '2026년(丙午년) 세운 및 종합 운세', ja: ' 2026年（丙午年）의 運勢' },
    compatibility: { ko: '두 사람의 사주 궁합 분석', ja: ' 二人の四柱推命 相性分析' },
  };

  const currentTitle = typeTitles[readingType][isJa ? 'ja' : 'ko'];

  if (readingType === 'compatibility' && partnerSajuJsonStr) {
    return `
[분석 주제: ${currentTitle}]
[출력 언어: ${isJa ? '日本語' : '한국어'}]

첫 번째 본인 사주 원국 데이터 (JSON):
${sajuJsonStr}

두 번째 상대방 사주 원국 데이터 (JSON):
${partnerSajuJsonStr}

위 두 사람의 사주 원국 데이터를 바탕으로 다음 항목을 상세히 분석해 주세요:
1. 두 사람의 일간(日幹) 및 오행(五行) 조화도
2. 연애 및 우정에서의 최고의 케미 포인트 (장점)
3. 서로 주의해야 할 상충/마찰 포인트 및 현명한 소통법
4. 종합 궁합 점수(100점 만점) 및 핵심 한 줄 요약

마크다운(Markdown) 소제목과 이모지를 활용하여 깔끔하게 정리해 주세요.
`;
  }

  return `
[분석 주제: ${currentTitle}]
[출력 언어: ${isJa ? '日本語' : '한국어'}]

사용자 사주 원국 데이터 (JSON):
${sajuJsonStr}

위 원국 JSON 데이터를 기반으로 [${currentTitle}]에 대한 전문적이고 따뜻한 분석 보고서를 작성해 주세요.

내용 구성:
1. 🌟 핵심 사주 요약 (일간 ${isJa ? '日幹' : '일간'} 및 대표 오행 특징)
2. 🔮 ${currentTitle} 심층 분석
3. 💡 삶의 길잡이가 되는 명리적 조언 (운을 트이게 하는 개운법 포함)

마크다운(Markdown) 문법을 적극 활용하여 가독성 있게 작성해 주세요.
`;
}
