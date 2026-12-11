// 연출용 예시 데이터. 원문은 윤동주 「서시」 첫 구절(공개 도메인)이고,
// 레벨 4~1 문장은 랜딩 연출을 위해 직접 쓴 예시다. 실제 AI 변환 결과가 아니다.

export type Level = 1 | 2 | 3 | 4 | 5;

/** 높은 레벨(원문)에서 쉬운 레벨 순서 */
export const LEVELS_DESC: readonly Level[] = [5, 4, 3, 2, 1];

export const LEVEL_LABEL: Record<Level, string> = {
  5: "원문",
  4: "조금 쉽게",
  3: "보통",
  2: "쉽게",
  1: "아주 쉽게",
};

/** 레벨마다 어떻게 읽히는지 한 줄 설명 */
export const LEVEL_HINT: Record<Level, string> = {
  5: "책에 실린 그대로",
  4: "낯선 낱말만 살짝 풀어요",
  3: "뜻은 그대로, 말은 쉽게",
  2: "문장도 짧고 쉽게",
  1: "처음 읽어도 술술",
};

export const SOURCE ={ title: "서시", author: "윤동주" } as const;

/**
 * 문장을 이루는 단어 묶음. 레벨마다 바뀌는 표현을 정적으로 들고 있다.
 * hard 는 "단어 분석" 단계에서 밑줄로 짚는 어려운 표현이다.
 */
export type SentenceToken = {
  id: number;
  hard?: boolean;
  levels: Record<Level, string>;
};

export const SENTENCE_TOKENS: readonly SentenceToken[] = [
  {
    id: 1,
    levels: { 5: "죽는 날까지", 4: "죽는 날까지", 3: "죽을 때까지", 2: "죽을 때까지", 1: "평생" },
  },
  {
    id: 2,
    levels: { 5: "하늘을", 4: "하늘을", 3: "하늘을", 2: "하늘을", 1: "하늘을" },
  },
  {
    id: 3,
    hard: true,
    levels: { 5: "우러러", 4: "우러러보며", 3: "올려다보며", 2: "올려다보며", 1: "바라보며" },
  },
  {
    id: 4,
    hard: true,
    levels: {
      5: "한 점 부끄럼이",
      4: "조금도 부끄러움이",
      3: "조금도 부끄러운 일이",
      2: "부끄러운 일을 하나도",
      1: "부끄러운 일 없이",
    },
  },
  {
    id: 5,
    levels: { 5: "없기를", 4: "없기를", 3: "없기를", 2: "하지 않기를", 1: "살고 싶어요" },
  },
];

export const sentenceAt = (level: Level): string =>
  SENTENCE_TOKENS.map((token) => token.levels[level]).join(" ");

/** 「서시」의 다음 구절(원문). 확대 변환 마지막에 문단 전체를 보여 줄 때 쓴다 */
export const POEM_CONTINUATION: readonly string[] = [
  "잎새에 이는 바람에도",
  "나는 괴로워했다.",
];

/** 레벨이 한 단계 내려갈 때 바뀐 표현 (책장 뒷면 메모) */
export const changesBetween = (from: Level, to: Level) =>
  SENTENCE_TOKENS.filter((token) => token.levels[from] !== token.levels[to]).map((token) => ({
    id: token.id,
    before: token.levels[from],
    after: token.levels[to],
  }));
