import { RelationshipItem, Pillar } from '../../types/saju';

export function calculateRelationships(pillars: {
  year: Pillar;
  month: Pillar;
  day: Pillar;
  hour: Pillar | null;
}): RelationshipItem[] {
  const items: RelationshipItem[] = [];

  const branchList = [
    { key: 'year.branch', name: '년지', char: pillars.year.branch.character },
    { key: 'month.branch', name: '월지', char: pillars.month.branch.character },
    { key: 'day.branch', name: '일지', char: pillars.day.branch.character },
  ];

  if (pillars.hour) {
    branchList.push({ key: 'hour.branch', name: '시지', char: pillars.hour.branch.character });
  }

  // 1. 육합 (Six Combinations)
  const SIX_COMBOS: Record<string, string> = {
    '子': '丑', '丑': '子',
    '寅': '亥', '亥': '寅',
    '卯': '戌', '戌': '卯',
    '辰': '酉', '酉': '辰',
    '巳': '申', '申': '巳',
    '午': '未', '未': '午',
  };

  // 2. 육충 (Six Clashes)
  const SIX_CLASHES: Record<string, string> = {
    '子': '午', '午': '子',
    '丑': '未', '未': '丑',
    '寅': '申', '申': '寅',
    '卯': '酉', '酉': '卯',
    '辰': '戌', '戌': '辰',
    '巳': '亥', '亥': '巳',
  };

  // 3. 육해 (Six Harms)
  const SIX_HARMS: Record<string, string> = {
    '子': '未', '未': '子',
    '丑': '午', '午': '丑',
    '寅': '巳', '巳': '寅',
    '卯': '辰', '辰': '卯',
    '申': '亥', '亥': '申',
    '酉': '戌', '戌': '酉',
  };

  // 4. 육파 (Six Breaks)
  const SIX_BREAKS: Record<string, string> = {
    '子': '酉', '酉': '子',
    '丑': '辰', '辰': '丑',
    '寅': '亥', '亥': '寅',
    '卯': '午', '午': '卯',
    '巳': '申', '申': '巳',
    '未': '戌', '戌': '未',
  };

  // Pairwise checks
  for (let i = 0; i < branchList.length; i++) {
    for (let j = i + 1; j < branchList.length; j++) {
      const b1 = branchList[i];
      const b2 = branchList[j];

      // 육합
      if (SIX_COMBOS[b1.char] === b2.char) {
        items.push({
          type: 'combination',
          typeKorean: '육합(六合)',
          a: b1.key,
          b: b2.key,
          detail: `${b1.name}(${b1.char})와 ${b2.name}(${b2.char})의 육합 관계`
        });
      }

      // 육충
      if (SIX_CLASHES[b1.char] === b2.char) {
        items.push({
          type: 'clash',
          typeKorean: '육충(六沖)',
          a: b1.key,
          b: b2.key,
          detail: `${b1.name}(${b1.char})와 ${b2.name}(${b2.char})의 충(沖) 관계`
        });
      }

      // 육해
      if (SIX_HARMS[b1.char] === b2.char) {
        items.push({
          type: 'harm',
          typeKorean: '육해(六害)',
          a: b1.key,
          b: b2.key,
          detail: `${b1.name}(${b1.char})와 ${b2.name}(${b2.char})의 해(害) 관계`
        });
      }

      // 육파
      if (SIX_BREAKS[b1.char] === b2.char) {
        items.push({
          type: 'break',
          typeKorean: '육파(六破)',
          a: b1.key,
          b: b2.key,
          detail: `${b1.name}(${b1.char})와 ${b2.name}(${b2.char})의 파(破) 관계`
        });
      }

      // 형 (Penalty - pairwise like 子卯)
      if ((b1.char === '子' && b2.char === '卯') || (b1.char === '卯' && b2.char === '子')) {
        items.push({
          type: 'penalty',
          typeKorean: '상형(相刑)',
          a: b1.key,
          b: b2.key,
          detail: `${b1.name}(${b1.char})와 ${b2.name}(${b2.char})의 자묘 상형`
        });
      }

      // 자형 (Self penalty)
      if (b1.char === b2.char && ['辰', '午', '酉', '亥'].includes(b1.char)) {
        items.push({
          type: 'penalty',
          typeKorean: '자형(自刑)',
          a: b1.key,
          b: b2.key,
          detail: `${b1.name}(${b1.char})와 ${b2.name}(${b2.char})의 자형`
        });
      }
    }
  }

  // 5. 삼합 (Three Trios)
  const chars = branchList.map(b => b.char);
  const TRIOS = [
    { combo: ['申', '子', '辰'], name: '신자진 수국(水局)' },
    { combo: ['亥', '卯', '未'], name: '해묘미 목국(木局)' },
    { combo: ['寅', '午', '戌'], name: '인오술 화국(火局)' },
    { combo: ['巳', '酉', '丑'], name: '사유축 금국(金局)' },
  ];

  for (const trio of TRIOS) {
    if (trio.combo.every(c => chars.includes(c))) {
      items.push({
        type: 'combination',
        typeKorean: '삼합(三合)',
        a: 'branches',
        b: 'branches',
        detail: `원국 내 ${trio.name} 삼합 형성`
      });
    }
  }

  return items;
}
