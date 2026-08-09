import { calculateSaju, validateBirthInfo } from './calculateSaju';
import { BirthInfo } from '../types/saju';

console.log('=== RUNNING SAJU CALCULATION ENGINE TESTS ===\n');

// Test 1: Invalid Date & Time Validation
console.log('Test 1: Validation Checks');
const invalid1 = validateBirthInfo({ date: '1999-02-31', time: '14:30', calendar: 'solar', timezone: 'Asia/Seoul' });
console.log('Invalid 1999-02-31 result:', invalid1.isValid === false ? 'PASS (Rejected correctly)' : 'FAIL');

const invalid2 = validateBirthInfo({ date: '1999-05-18', time: '25:80', calendar: 'solar', timezone: 'Asia/Seoul' });
console.log('Invalid 25:80 time result:', invalid2.isValid === false ? 'PASS (Rejected correctly)' : 'FAIL');

// Test 2: Standard Solar Date
console.log('\nTest 2: Standard Solar Calculation (1999-03-15 14:30)');
const sampleInfo: BirthInfo = {
  date: '1999-03-15',
  time: '14:30',
  calendar: 'solar',
  timezone: 'Asia/Tokyo',
  gender: 'male',
  name: '지훈'
};

const res1 = calculateSaju(sampleInfo);
console.log('Pillars:');
console.log(` Year : ${res1.pillars.year.stem.character}${res1.pillars.year.branch.character} (${res1.pillars.year.stem.korean}${res1.pillars.year.branch.korean}) - ${res1.pillars.year.tenGodStem}/${res1.pillars.year.tenGodBranch}`);
console.log(` Month: ${res1.pillars.month.stem.character}${res1.pillars.month.branch.character} (${res1.pillars.month.stem.korean}${res1.pillars.month.branch.korean}) - ${res1.pillars.month.tenGodStem}/${res1.pillars.month.tenGodBranch}`);
console.log(` Day  : ${res1.pillars.day.stem.character}${res1.pillars.day.branch.character} (${res1.pillars.day.stem.korean}${res1.pillars.day.branch.korean}) - DayMaster`);
console.log(` Hour : ${res1.pillars.hour?.stem.character}${res1.pillars.hour?.branch.character} (${res1.pillars.hour?.stem.korean}${res1.pillars.hour?.branch.korean}) - ${res1.pillars.hour?.tenGodStem}/${res1.pillars.hour?.tenGodBranch}`);
console.log('Day Master:', res1.dayMaster.stem.character, '(', res1.dayMaster.element, ')');
console.log('Five Elements:', JSON.stringify(res1.fiveElements, null, 2));

// Test 3: Deterministic Integrity Test (100 runs)
console.log('\nTest 3: Deterministic Integrity (100 Iterations)');
let allSame = true;
const firstHash = res1.calculationHash;
const firstJson = JSON.stringify(res1);

for (let i = 0; i < 100; i++) {
  const current = calculateSaju(sampleInfo);
  if (JSON.stringify(current) !== firstJson) {
    allSame = false;
    break;
  }
}
console.log('100 Identical Runs Determinism Check:', allSame ? 'PASS (100/100 Identical Output)' : 'FAIL');

// Test 4: Unknown Time
console.log('\nTest 4: Unknown Time Handling');
const unknownTimeInfo: BirthInfo = { ...sampleInfo, time: 'unknown' };
const unknownRes = calculateSaju(unknownTimeInfo);
console.log('Hour Pillar when time unknown:', unknownRes.pillars.hour === null ? 'PASS (null as expected)' : 'FAIL');

// Test 5: Lunar + Leap Month Test
console.log('\nTest 5: Lunar Date Calculation');
const lunarInfo: BirthInfo = {
  date: '1998-05-18',
  time: '08:15',
  calendar: 'lunar',
  isLeapMonth: false,
  timezone: 'Asia/Seoul',
  gender: 'female'
};
const lunarRes = calculateSaju(lunarInfo);
console.log('Lunar 1998-05-18 Pillars:', `${lunarRes.pillars.year.stem.character}${lunarRes.pillars.year.branch.character} ${lunarRes.pillars.month.stem.character}${lunarRes.pillars.month.branch.character} ${lunarRes.pillars.day.stem.character}${lunarRes.pillars.day.branch.character} ${lunarRes.pillars.hour?.stem.character}${lunarRes.pillars.hour?.branch.character}`);

console.log('\n=== ALL TEST RUNS COMPLETE ===');
