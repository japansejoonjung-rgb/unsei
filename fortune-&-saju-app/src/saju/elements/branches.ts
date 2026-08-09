import { EarthlyBranchInfo } from '../../types/saju';

export const EARTHLY_BRANCHES: Record<string, EarthlyBranchInfo> = {
  '子': {
    character: '子', korean: '자', japanese: '子',
    element: 'water', elementKorean: '수', yinYang: 'yang',
    zodiacAnimal: '쥐', hiddenStems: ['壬', '癸']
  },
  '丑': {
    character: '丑', korean: '축', japanese: '丑',
    element: 'earth', elementKorean: '토', yinYang: 'yin',
    zodiacAnimal: '소', hiddenStems: ['癸', '辛', '己']
  },
  '寅': {
    character: '寅', korean: '인', japanese: '寅',
    element: 'wood', elementKorean: '목', yinYang: 'yang',
    zodiacAnimal: '호랑이', hiddenStems: ['戊', '丙', '甲']
  },
  '卯': {
    character: '卯', korean: '묘', japanese: '卯',
    element: 'wood', elementKorean: '목', yinYang: 'yin',
    zodiacAnimal: '토끼', hiddenStems: ['甲', '乙']
  },
  '辰': {
    character: '辰', korean: '진', japanese: '辰',
    element: 'earth', elementKorean: '토', yinYang: 'yang',
    zodiacAnimal: '용', hiddenStems: ['乙', '癸', '戊']
  },
  '巳': {
    character: '巳', korean: '사', japanese: '巳',
    element: 'fire', elementKorean: '화', yinYang: 'yin',
    zodiacAnimal: '뱀', hiddenStems: ['戊', '庚', '丙']
  },
  '午': {
    character: '午', korean: '오', japanese: '午',
    element: 'fire', elementKorean: '화', yinYang: 'yang',
    zodiacAnimal: '말', hiddenStems: ['丙', '己', '丁']
  },
  '未': {
    character: '未', korean: '미', japanese: '未',
    element: 'earth', elementKorean: '토', yinYang: 'yin',
    zodiacAnimal: '양', hiddenStems: ['丁', '乙', '己']
  },
  '申': {
    character: '申', korean: '신', japanese: '申',
    element: 'metal', elementKorean: '금', yinYang: 'yang',
    zodiacAnimal: '원숭이', hiddenStems: ['戊', '壬', '庚']
  },
  '酉': {
    character: '酉', korean: '유', japanese: '酉',
    element: 'metal', elementKorean: '금', yinYang: 'yin',
    zodiacAnimal: '닭', hiddenStems: ['庚', '辛']
  },
  '戌': {
    character: '戌', korean: '술', japanese: '戌',
    element: 'earth', elementKorean: '토', yinYang: 'yang',
    zodiacAnimal: '개', hiddenStems: ['辛', '丁', '戊']
  },
  '亥': {
    character: '亥', korean: '해', japanese: '亥',
    element: 'water', elementKorean: '수', yinYang: 'yin',
    zodiacAnimal: '돼지', hiddenStems: ['戊', '甲', '壬']
  }
};

export const BRANCH_LIST = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];

export function getBranchInfo(char: string): EarthlyBranchInfo {
  const branch = EARTHLY_BRANCHES[char];
  if (!branch) {
    throw new Error(`Unknown Earthly Branch character: ${char}`);
  }
  return branch;
}
