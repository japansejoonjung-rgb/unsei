import { HeavenlyStemInfo } from '../../types/saju';

export const HEAVENLY_STEMS: Record<string, HeavenlyStemInfo> = {
  '甲': { character: '甲', korean: '갑', japanese: '甲', element: 'wood', elementKorean: '목', yinYang: 'yang' },
  '乙': { character: '乙', korean: '을', japanese: '乙', element: 'wood', elementKorean: '목', yinYang: 'yin' },
  '丙': { character: '丙', korean: '병', japanese: '丙', element: 'fire', elementKorean: '화', yinYang: 'yang' },
  '丁': { character: '丁', korean: '정', japanese: '丁', element: 'fire', elementKorean: '화', yinYang: 'yin' },
  '戊': { character: '戊', korean: '무', japanese: '戊', element: 'earth', elementKorean: '토', yinYang: 'yang' },
  '己': { character: '己', korean: '기', japanese: '己', element: 'earth', elementKorean: '토', yinYang: 'yin' },
  '庚': { character: '庚', korean: '경', japanese: '庚', element: 'metal', elementKorean: '금', yinYang: 'yang' },
  '辛': { character: '辛', korean: '신', japanese: '辛', element: 'metal', elementKorean: '금', yinYang: 'yin' },
  '壬': { character: '壬', korean: '임', japanese: '壬', element: 'water', elementKorean: '수', yinYang: 'yang' },
  '癸': { character: '癸', korean: '계', japanese: '癸', element: 'water', elementKorean: '수', yinYang: 'yin' },
};

export const STEM_LIST = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];

export function getStemInfo(char: string): HeavenlyStemInfo {
  const stem = HEAVENLY_STEMS[char];
  if (!stem) {
    throw new Error(`Unknown Heavenly Stem character: ${char}`);
  }
  return stem;
}
