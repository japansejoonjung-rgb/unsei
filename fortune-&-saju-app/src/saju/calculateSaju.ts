import { Solar, Lunar } from 'lunar-javascript';
import {
  BirthInfo,
  SajuCalculationResult,
  Pillar,
  DayBoundaryRule
} from '../types/saju';
import { getStemInfo } from './elements/stems';
import { getBranchInfo } from './elements/branches';
import { calculateFiveElements } from './elements/fiveElements';
import { getStemTenGod, getBranchTenGod } from './tenGods/tenGods';
import { calculateRelationships } from './relationships/relationships';
import { calculateDaeun } from './daeun/daeun';

const ENGINE_VERSION = 'v1.0';

/**
 * Validates birth input date and time strings strictly.
 */
export function validateBirthInfo(info: BirthInfo): { isValid: boolean; error?: string } {
  if (!info.date || !/^\d{4}-\d{2}-\d{2}$/.test(info.date)) {
    return { isValid: false, error: '날짜 형식이 올바르지 않습니다. (YYYY-MM-DD)' };
  }

  const [yStr, mStr, dStr] = info.date.split('-');
  const year = parseInt(yStr, 10);
  const month = parseInt(mStr, 10);
  const day = parseInt(dStr, 10);

  if (month < 1 || month > 12) {
    return { isValid: false, error: '월은 1월에서 12월 사이여야 합니다.' };
  }

  if (day < 1 || day > 31) {
    return { isValid: false, error: '일은 1일에서 31일 사이여야 합니다.' };
  }

  // Check Days in Month for Solar
  if (info.calendar === 'solar') {
    const testDate = new Date(year, month - 1, day);
    if (
      testDate.getFullYear() !== year ||
      testDate.getMonth() !== month - 1 ||
      testDate.getDate() !== day
    ) {
      return { isValid: false, error: `${year}년 ${month}월에는 ${day}일이 존재하지 않습니다.` };
    }
  }

  // Time Validation
  if (info.time && info.time !== 'unknown') {
    if (!/^\d{2}:\d{2}$/.test(info.time)) {
      return { isValid: false, error: '시간 형식이 올바르지 않습니다. (HH:mm)' };
    }
    const [hStr, minStr] = info.time.split(':');
    const hour = parseInt(hStr, 10);
    const minute = parseInt(minStr, 10);

    if (hour < 0 || hour > 23 || minute < 0 || minute > 59) {
      return { isValid: false, error: '시간은 00:00 ~ 23:59 사이여야 합니다.' };
    }
  }

  return { isValid: true };
}

/**
 * Generates a deterministic calculation hash based on input.
 */
export function generateCalculationHash(info: BirthInfo): string {
  const raw = [
    info.date,
    info.time || 'unknown',
    info.calendar,
    info.isLeapMonth ? 'leap' : 'normal',
    info.timezone || 'Asia/Seoul',
    info.gender || 'female',
    ENGINE_VERSION
  ].join('|');

  // Simple string hashing function
  let hash = 0;
  for (let i = 0; i < raw.length; i++) {
    const char = raw.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0; // Convert to 32bit integer
  }
  return `saju_${Math.abs(hash).toString(36)}_${ENGINE_VERSION}`;
}

/**
 * Core Deterministic Saju Calculation Engine
 */
export function calculateSaju(info: BirthInfo): SajuCalculationResult {
  const validation = validateBirthInfo(info);
  if (!validation.isValid) {
    throw new Error(validation.error || '유효하지 않은 입력 데이터입니다.');
  }

  const [year, month, day] = info.date.split('-').map(v => parseInt(v, 10));
  let hour = 12;
  let minute = 0;

  const isUnknownTime = !info.time || info.time === 'unknown';
  if (!isUnknownTime) {
    const [h, m] = info.time.split(':').map(v => parseInt(v, 10));
    hour = h;
    minute = m;
  }

  let lunarObj: InstanceType<typeof Lunar>;

  if (info.calendar === 'lunar') {
    // If lunar, convert from Lunar to Solar via lunar-javascript
    const monthSigned = info.isLeapMonth ? -month : month;
    lunarObj = Lunar.fromYmdHms(year, monthSigned, day, hour, minute, 0);
  } else {
    // Solar
    const solarObj = Solar.fromYmdHms(year, month, day, hour, minute, 0);
    lunarObj = solarObj.getLunar();
  }

  // EightChar object from lunar-javascript
  const eightChar = lunarObj.getEightChar();

  // Extract Stems & Branches
  const yearStemChar = eightChar.getYearGan();
  const yearBranchChar = eightChar.getYearZhi();

  const monthStemChar = eightChar.getMonthGan();
  const monthBranchChar = eightChar.getMonthZhi();

  const dayStemChar = eightChar.getDayGan();
  const dayBranchChar = eightChar.getDayZhi();

  const timeStemChar = eightChar.getTimeGan();
  const timeBranchChar = eightChar.getTimeZhi();

  // Day Master
  const dayMasterStem = getStemInfo(dayStemChar);

  // Construct Year Pillar
  const yearStem = getStemInfo(yearStemChar);
  const yearBranch = getBranchInfo(yearBranchChar);
  const yearPillar: Pillar = {
    stem: yearStem,
    branch: yearBranch,
    tenGodStem: getStemTenGod(dayMasterStem, yearStem),
    tenGodBranch: getBranchTenGod(dayMasterStem, yearBranch)
  };

  // Construct Month Pillar
  const monthStem = getStemInfo(monthStemChar);
  const monthBranch = getBranchInfo(monthBranchChar);
  const monthPillar: Pillar = {
    stem: monthStem,
    branch: monthBranch,
    tenGodStem: getStemTenGod(dayMasterStem, monthStem),
    tenGodBranch: getBranchTenGod(dayMasterStem, monthBranch)
  };

  // Construct Day Pillar
  const dayStem = dayMasterStem;
  const dayBranch = getBranchInfo(dayBranchChar);
  const dayPillar: Pillar = {
    stem: dayStem,
    branch: dayBranch,
    tenGodStem: '본인(日幹)',
    tenGodBranch: getBranchTenGod(dayMasterStem, dayBranch)
  };

  // Construct Hour Pillar (if time is known)
  let hourPillar: Pillar | null = null;
  if (!isUnknownTime) {
    const timeStem = getStemInfo(timeStemChar);
    const timeBranch = getBranchInfo(timeBranchChar);
    hourPillar = {
      stem: timeStem,
      branch: timeBranch,
      tenGodStem: getStemTenGod(dayMasterStem, timeStem),
      tenGodBranch: getBranchTenGod(dayMasterStem, timeBranch)
    };
  }

  const pillars = {
    year: yearPillar,
    month: monthPillar,
    day: dayPillar,
    hour: hourPillar
  };

  // Five Elements
  const fiveElements = calculateFiveElements(pillars);

  // Relationships (combinations, clashes, penalties, etc.)
  const relationships = calculateRelationships(pillars);

  // Daeun
  const daeun = calculateDaeun(
    info.gender || 'female',
    yearStem,
    monthPillar,
    dayMasterStem
  );

  // Solar Term Info
  const prevJie = lunarObj.getPrevJie();
  const nextJie = lunarObj.getNextJie();
  const currentTermStr = `${prevJie ? prevJie.getName() : ''} ~ ${nextJie ? nextJie.getName() : ''}`;

  const calculationHash = generateCalculationHash(info);

  return {
    calculationVersion: ENGINE_VERSION,
    calculationHash,
    input: info,
    pillars,
    dayMaster: {
      stem: dayMasterStem,
      element: dayMasterStem.elementKorean
    },
    fiveElements,
    relationships,
    daeun,
    solarTermInfo: {
      currentTerm: currentTermStr,
      termTimeStr: prevJie ? `${prevJie.getSolar().toYmdHms()}` : ''
    }
  };
}
