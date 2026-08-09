import { HeavenlyStemInfo, EarthlyBranchInfo } from '../../types/saju';

const ELEMENT_GENERATES: Record<string, string> = {
  wood: 'fire',
  fire: 'earth',
  earth: 'metal',
  metal: 'water',
  water: 'wood',
};

const ELEMENT_OVERCOMES: Record<string, string> = {
  wood: 'earth',
  earth: 'water',
  water: 'fire',
  fire: 'metal',
  metal: 'wood',
};

export function calculateTenGod(
  dayMaster: HeavenlyStemInfo,
  targetElement: 'wood' | 'fire' | 'earth' | 'metal' | 'water',
  targetYinYang: 'yang' | 'yin'
): string {
  const sameYinYang = dayMaster.yinYang === targetYinYang;

  // 1. Same Element
  if (dayMaster.element === targetElement) {
    return sameYinYang ? '비견' : '겁재';
  }

  // 2. Day Master generates Target (Self -> Target)
  if (ELEMENT_GENERATES[dayMaster.element] === targetElement) {
    return sameYinYang ? '식신' : '상관';
  }

  // 3. Target generates Day Master (Target -> Self)
  if (ELEMENT_GENERATES[targetElement] === dayMaster.element) {
    return sameYinYang ? '편인' : '정인';
  }

  // 4. Day Master overcomes Target (Self -> Wealth)
  if (ELEMENT_OVERCOMES[dayMaster.element] === targetElement) {
    return sameYinYang ? '편재' : '정재';
  }

  // 5. Target overcomes Day Master (Target -> Officer)
  if (ELEMENT_OVERCOMES[targetElement] === dayMaster.element) {
    return sameYinYang ? '편관' : '정관';
  }

  return '비견';
}

export function getStemTenGod(dayMaster: HeavenlyStemInfo, targetStem: HeavenlyStemInfo): string {
  return calculateTenGod(dayMaster, targetStem.element, targetStem.yinYang);
}

export function getBranchTenGod(dayMaster: HeavenlyStemInfo, targetBranch: EarthlyBranchInfo): string {
  return calculateTenGod(dayMaster, targetBranch.element, targetBranch.yinYang);
}
