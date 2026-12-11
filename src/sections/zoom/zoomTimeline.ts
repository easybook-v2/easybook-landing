/**
 * 변환 과정 섹션의 장면. 진행도(0~1) 구간:
 * 0 원문(0~20%) · 1 어려운 말 찾기(20~40%) · 2 쉽게 바꾸기(40~70%) · 3 레벨별 저장(70~90%) · 4 함께 읽기(90~100%)
 */
export type Stage = 0 | 1 | 2 | 3 | 4;

const STAGE_STARTS = [0, 0.2, 0.4, 0.7, 0.9] as const;

export const stageAt = (progress: number): Stage => {
  let stage = 0;
  STAGE_STARTS.forEach((start, index) => {
    if (progress >= start) stage = index;
  });
  return stage as Stage;
};

/** 실제 서비스 동작 순서. 각 칸은 이 장면(stage)부터 켜진다 */
export const PIPELINE_STEPS: readonly { label: string; from: Stage }[] = [
  { label: "원문", from: 0 },
  { label: "어려운 말 찾기", from: 1 },
  { label: "쉽게 바꾸기", from: 2 },
  { label: "저장", from: 3 },
  { label: "모두 함께 읽기", from: 4 },
];

export const STAGE_COPY: Record<Stage, { title: string; body?: string }> = {
  0: { title: "원문 한 문장을 펼쳐요", body: "책 속 문장 하나를 가까이 들여다볼게요." },
  1: { title: "어려운 표현을 찾아요", body: "'우러러', '한 점 부끄럼'처럼 낯선 표현을 짚어요." },
  2: { title: "쉬운 말로 바꿔요", body: "뜻은 지키고, 읽는 사람의 레벨에 맞는 표현으로 바꿔요." },
  3: { title: "레벨마다 한 단계씩", body: "레벨 4부터 1까지 문장이 다시 쉬워지고, 바뀐 문장은 저장돼요." },
  4: { title: "다음 독자는 바로 읽어요" },
};
