import { DaeunInfo, DaeunStep, Gender, HeavenlyStemInfo, EarthlyBranchInfo, Pillar } from '../../types/saju';
import { STEM_LIST, getStemInfo } from '../elements/stems';
import { BRANCH_LIST, getBranchInfo } from '../elements/branches';
import { getStemTenGod, getBranchTenGod } from '../tenGods/tenGods';

export function calculateDaeun(
  gender: Gender,
  yearStem: HeavenlyStemInfo,
  monthPillar: Pillar,
  dayMaster: HeavenlyStemInfo,
  startAgeDefault: number = 3
): DaeunInfo {
  const isMale = gender === 'male' || gender === 'other';
  const isYangYear = yearStem.yinYang === 'yang';

  // Forward if (Male & YangYear) or (Female & YinYear)
  const isForward = (isMale && isYangYear) || (!isMale && !isYangYear);

  const monthStemIdx = STEM_LIST.indexOf(monthPillar.stem.character);
  const monthBranchIdx = BRANCH_LIST.indexOf(monthPillar.branch.character);

  const steps: DaeunStep[] = [];
  const startAge = startAgeDefault;

  for (let i = 1; i <= 10; i++) {
    const offset = isForward ? i : -i;

    const sIdx = (monthStemIdx + offset + 600) % 10;
    const bIdx = (monthBranchIdx + offset + 600) % 12;

    const stemChar = STEM_LIST[sIdx];
    const branchChar = BRANCH_LIST[bIdx];

    const stemInfo = getStemInfo(stemChar);
    const branchInfo = getBranchInfo(branchChar);

    const tenGodStem = getStemTenGod(dayMaster, stemInfo);
    const tenGodBranch = getBranchTenGod(dayMaster, branchInfo);

    steps.push({
      startAge: startAge + (i - 1) * 10,
      stem: stemInfo,
      branch: branchInfo,
      tenGodStem,
      tenGodBranch
    });
  }

  return {
    direction: isForward ? 'forward' : 'backward',
    startAge,
    steps
  };
}
