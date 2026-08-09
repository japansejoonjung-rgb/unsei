import { FiveElementsCount, Pillar } from '../../types/saju';

export function calculateFiveElements(pillars: {
  year: Pillar;
  month: Pillar;
  day: Pillar;
  hour: Pillar | null;
}): FiveElementsCount {
  const result: FiveElementsCount = {
    wood: { count: 0, sources: [] },
    fire: { count: 0, sources: [] },
    earth: { count: 0, sources: [] },
    metal: { count: 0, sources: [] },
    water: { count: 0, sources: [] },
  };

  const addSource = (element: 'wood' | 'fire' | 'earth' | 'metal' | 'water', sourceName: string) => {
    result[element].count += 1;
    result[element].sources.push(sourceName);
  };

  // Year Pillar
  addSource(pillars.year.stem.element, 'year.stem');
  addSource(pillars.year.branch.element, 'year.branch');

  // Month Pillar
  addSource(pillars.month.stem.element, 'month.stem');
  addSource(pillars.month.branch.element, 'month.branch');

  // Day Pillar
  addSource(pillars.day.stem.element, 'day.stem');
  addSource(pillars.day.branch.element, 'day.branch');

  // Hour Pillar (if available)
  if (pillars.hour) {
    addSource(pillars.hour.stem.element, 'hour.stem');
    addSource(pillars.hour.branch.element, 'hour.branch');
  }

  return result;
}
