export type CalendarType = 'solar' | 'lunar';
export type Gender = 'male' | 'female' | 'other';
export type ReadingType = 'personality' | 'love' | 'money' | 'career' | 'yearly' | 'compatibility';
export type DayBoundaryRule = 'MIDNIGHT' | 'ZI_HOUR'; // 00:00 vs 23:00 Zi-hour

export interface BirthInfo {
  date: string; // YYYY-MM-DD
  time: string; // HH:mm or 'unknown'
  calendar: CalendarType;
  isLeapMonth?: boolean;
  timezone: string; // e.g. "Asia/Seoul", "Asia/Tokyo"
  birthPlace?: string;
  gender?: Gender;
  name?: string;
}

export interface HeavenlyStemInfo {
  character: string; // 甲, 乙, 丙, 丁...
  korean: string;    // 갑, 을, 병, 정...
  japanese: string;  // 코우, 오츠...
  element: 'wood' | 'fire' | 'earth' | 'metal' | 'water';
  elementKorean: string; // 목, 화, 토, 금, 수
  yinYang: 'yang' | 'yin';
}

export interface EarthlyBranchInfo {
  character: string; // 子, 丑, 寅, 卯...
  korean: string;    // 자, 축, 인, 묘...
  japanese: string;  // 네, 우시, 토라...
  element: 'wood' | 'fire' | 'earth' | 'metal' | 'water';
  elementKorean: string;
  yinYang: 'yang' | 'yin';
  zodiacAnimal: string; // 쥐, 소, 호랑이...
  hiddenStems: string[]; // 지장간 천간 캐릭터 목록
}

export interface Pillar {
  stem: HeavenlyStemInfo;
  branch: EarthlyBranchInfo;
  tenGodStem?: string;  // 십신 (일간 기준)
  tenGodBranch?: string; // 십신 (일간 기준)
}

export interface ElementSource {
  count: number;
  sources: string[]; // e.g. ["year.stem", "month.branch"]
}

export interface FiveElementsCount {
  wood: ElementSource;
  fire: ElementSource;
  earth: ElementSource;
  metal: ElementSource;
  water: ElementSource;
}

export interface RelationshipItem {
  type: 'combination' | 'clash' | 'penalty' | 'harm' | 'break';
  typeKorean: string; // 삼합, 육합, 충, 형, 해, 파
  a: string; // e.g. "year.branch"
  b: string; // e.g. "month.branch"
  detail: string;
}

export interface DaeunStep {
  startAge: number;
  stem: HeavenlyStemInfo;
  branch: EarthlyBranchInfo;
  tenGodStem: string;
  tenGodBranch: string;
}

export interface DaeunInfo {
  direction: 'forward' | 'backward'; // 순행 / 역행
  startAge: number;
  steps: DaeunStep[];
}

export interface SajuCalculationResult {
  calculationVersion: string;
  calculationHash: string;
  input: BirthInfo;
  pillars: {
    year: Pillar;
    month: Pillar;
    day: Pillar;
    hour: Pillar | null; // null if time is unknown
  };
  dayMaster: {
    stem: HeavenlyStemInfo;
    element: string;
  };
  fiveElements: FiveElementsCount;
  relationships: RelationshipItem[];
  daeun: DaeunInfo;
  solarTermInfo: {
    currentTerm: string;
    termTimeStr: string;
  };
}

export interface ReadingRequest {
  calculationHash: string;
  readingType: ReadingType;
  language: 'ko' | 'ja';
  sajuData: SajuCalculationResult;
  partnerSajuData?: SajuCalculationResult; // for compatibility
}

export interface ReadingResponse {
  success: boolean;
  readingType: ReadingType;
  language: 'ko' | 'ja';
  title: string;
  content: string;
  cached?: boolean;
}
