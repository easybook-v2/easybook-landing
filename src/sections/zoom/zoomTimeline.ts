import type { Level } from "../../constants";

/**
 * 확대 변환 섹션의 장면. 진행도(0~1) 구간:
 * 0 등장(0~20%) · 1 단어 분석(20~40%) · 2 쉬운 말로 교체(40~70%) · 3 레벨 5→1(70~90%) · 4 복귀(90~100%)
 */
export type Stage = 0 | 1 | 2 | 3 | 4;

const STAGE_STARTS = [0, 0.2, 0.4, 0.7, 0.9] as const;
const LEVEL_STEP_START = 0.7;
const LEVEL_STEP_END = 0.9;
/** 70~90% 구간에서 차례로 보여 줄 레벨 (레벨 4는 40%에서 이미 보여 준다) */
const LATE_LEVELS: readonly Level[] = [3, 2, 1];

export const stageAt = (progress: number): Stage => {
  let stage = 0;
  STAGE_STARTS.forEach((start, index) => {
    if (progress >= start) stage = index;
  });
  return stage as Stage;
};

export const levelAt = (progress: number): Level => {
  if (progress < STAGE_STARTS[2]) return 5;
  if (progress < LEVEL_STEP_START) return 4;
  const step = (LEVEL_STEP_END - LEVEL_STEP_START) / LATE_LEVELS.length;
  const index = Math.min(
    LATE_LEVELS.length - 1,
    Math.floor((progress - LEVEL_STEP_START) / step),
  );
  return LATE_LEVELS[index];
};

/** 실제 서비스 동작 순서. 각 칸은 이 장면(stage)부터 켜진다 */
export const PIPELINE_STEPS: readonly { label: string; from: Stage }[] = [
  { label: "원문 (레벨 5)", from: 0 },
  { label: "단어 분석", from: 1 },
  { label: "AI 변환", from: 2 },
  { label: "저장", from: 3 },
  { label: "모두가 저장본을 읽음", from: 4 },
];

export const STAGE_COPY: Record<Stage, { title: string; body: string }> = {
  0: { title: "원문 한 문장을 펼쳐요", body: "책 속 문장 하나를 가까이 들여다볼게요." },
  1: { title: "어려운 표현을 찾아요", body: "'우러러', '한 점 부끄럼'처럼 낯선 표현을 짚어요." },
  2: { title: "쉬운 말로 바꿔요", body: "뜻은 지키고, 읽는 사람의 레벨에 맞는 표현으로 바꿔요." },
  3: { title: "레벨마다 한 단계씩", body: "레벨 4부터 1까지 문장이 다시 쉬워지고, 바뀐 문장은 저장돼요." },
  4: { title: "다음 독자는 바로 읽어요", body: "한 번 저장된 문장은 모두가 함께 읽어서 기다릴 필요가 없어요." },
};
