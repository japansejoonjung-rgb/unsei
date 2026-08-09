import { GoogleGenAI } from '@google/genai';
import { ReadingRequest, ReadingResponse } from '../types/saju';
import { SYSTEM_INSTRUCTION_SAJU_AI, buildReadingPrompt, PROMPT_VERSION } from './prompts';

// AI Reading Cache map (in-memory cache)
const readingCache = new Map<string, string>();

let aiClient: GoogleGenAI | null = null;

function getAiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY가 설정되지 않았습니다. API 키를 설정해주세요.');
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build'
        }
      }
    });
  }
  return aiClient;
}

export async function generateSajuReading(req: ReadingRequest): Promise<ReadingResponse> {
  const cacheKey = `${req.calculationHash}_${req.readingType}_${req.language}_${PROMPT_VERSION}`;

  // Check cache first
  if (readingCache.has(cacheKey)) {
    return {
      success: true,
      readingType: req.readingType,
      language: req.language,
      title: getTitleForReadingType(req.readingType, req.language),
      content: readingCache.get(cacheKey)!,
      cached: true
    };
  }

  const sajuJsonStr = JSON.stringify(req.sajuData, null, 2);
  const partnerSajuJsonStr = req.partnerSajuData
    ? JSON.stringify(req.partnerSajuData, null, 2)
    : undefined;

  const userPrompt = buildReadingPrompt(
    sajuJsonStr,
    req.readingType,
    req.language,
    partnerSajuJsonStr
  );

  try {
    const ai = getAiClient();
    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: userPrompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION_SAJU_AI,
        temperature: 0.7,
      }
    });

    const content = response.text || '해석 결과를 생성하지 못했습니다.';

    // Save to Cache
    readingCache.set(cacheKey, content);

    return {
      success: true,
      readingType: req.readingType,
      language: req.language,
      title: getTitleForReadingType(req.readingType, req.language),
      content,
      cached: false
    };
  } catch (error: any) {
    console.error('Gemini Saju Reading Error:', error);
    return {
      success: false,
      readingType: req.readingType,
      language: req.language,
      title: '오류 발생',
      content: `AI 사주 해석 중 오류가 발생했습니다: ${error.message || error}`
    };
  }
}

export async function askSajuQuestion(
  sajuData: any,
  question: string,
  language: 'ko' | 'ja' = 'ko'
): Promise<string> {
  const ai = getAiClient();
  const sajuJsonStr = JSON.stringify(sajuData, null, 2);

  const prompt = `
[사용자 사주 원국 JSON]
${sajuJsonStr}

[사용자의 질문]
${question}

위 사주 원국 데이터만을 근거로 삼아, 질문에 대해 명리학 관점에서 친절하고 명확하게 답변해 주세요. (출력 언어: ${language === 'ja' ? '日本語' : '한국어'})
`;

  const response = await ai.models.generateContent({
    model: 'gemini-3.6-flash',
    contents: prompt,
    config: {
      systemInstruction: SYSTEM_INSTRUCTION_SAJU_AI,
      temperature: 0.7,
    }
  });

  return response.text || '답변을 생성할 수 없습니다.';
}

function getTitleForReadingType(type: string, lang: 'ko' | 'ja'): string {
  const isJa = lang === 'ja';
  switch (type) {
    case 'personality':
      return isJa ? '基本性格と資質' : '기본 성격 및 타고난 기질';
    case 'love':
      return isJa ? '恋愛運と愛のスタイ:ル' : '연애운 및 애정 스타일';
    case 'money':
      return isJa ? '金運と財産管理' : '재물운 및 자산 관리 조언';
    case 'career':
      return isJa ? '仕事運と適性' : '직업운 및 적성 진로';
    case 'yearly':
      return isJa ? '2026年 丙午年 運勢' : '2026년(丙午年) 종합 운세';
    case 'compatibility':
      return isJa ? '二人の相性分析' : '두 사람의 사주 궁합 분석';
    default:
      return isJa ? '四柱推命 鑑定' : '사주 분석 보고서';
  }
}
