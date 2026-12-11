// 책장 넘김 섹션의 스크롤 진행도(0~1) 배분.
// 맨 앞 LEAD 만큼 첫 장을 보여 주고, 장마다 HOLD 비율만큼 머문 뒤 나머지 구간에서 넘긴다.
// 마지막 END_HOLD 는 마지막 장(시작하기)을 보여 주는 구간이다.
const LEAD = 0.04;
const END_HOLD = 0.12;
const HOLD = 0.3;

/** 장이 넘어가기 시작하고 끝나는 진행도 */
const flipRange = (index: number, sheetCount: number): [number, number] => {
  const slot = (1 - LEAD - END_HOLD) / sheetCount;
  const slotStart = LEAD + index * slot;
  return [slotStart + slot * HOLD, slotStart + slot];
};

/**
 * page 장을 넘긴 상태로 머무는 구간의 가운데 진행도.
 * 레벨 버튼을 누르거나 책을 끌어 넘겼을 때 스크롤 위치를 이 값에 맞춘다.
 */
export const progressForPage = (page: number, sheetCount: number): number => {
  if (page >= sheetCount) return 1 - END_HOLD / 2;
  const slot = (1 - LEAD - END_HOLD) / sheetCount;
  const holdStart = page === 0 ? 0 : LEAD + page * slot;
  const holdEnd = LEAD + page * slot + slot * HOLD;
  return (holdStart + holdEnd) / 2;
};

/** 진행도에서 몇 장을 넘겼는지 (장마다 넘김 구간의 가운데를 지나면 넘긴 것으로 센다) */
export const flippedCountAt = (progress: number, sheetCount: number): number => {
  let count = 0;
  for (let index = 0; index < sheetCount; index += 1) {
    const [start, end] = flipRange(index, sheetCount);
    if (progress >= (start + end) / 2) count = index + 1;
  }
  return count;
};
