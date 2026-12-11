// 책의 크기와 면 번호 규칙.
//
// 면 배치 (펼침면 = [짝수 면, 홀수 면]):
//   0 속표지 | 1 레벨5 · 2 바뀐 표현 | 3 레벨4 · … · 9 레벨1 · 10 정리 | 11 시작 페이지
// "넘긴 장 수" n 에서 보여 줄 면은 2n+1 (오른쪽 면)이고, 면 p 에서 넘긴 장 수는 floor(p/2) 다.
import { LEVELS_DESC } from "../../../constants";

/** 레벨 하나에 한 장. 다 넘기면 시작 페이지가 나온다 */
export const SHEET_COUNT = LEVELS_DESC.length;

/** 한 면의 최대 크기(px). 화면이 작으면 같은 비율로 줄어든다 */
export const PAGE_WIDTH = 370;
export const PAGE_HEIGHT = 520;

/** 한 장 넘기는 데 걸리는 시간(ms) */
export const FLIP_MS = 650;

export const pageForFlipped = (flipped: number) => flipped * 2 + 1;

export const flippedForPage = (page: number) => Math.min(Math.floor(page / 2), SHEET_COUNT);

/**
 * 책(펼침면 또는 한 면)의 CSS 너비. 화면 너비와 높이(60svh) 모두에 맞춰 줄어든다.
 * 넘김 라이브러리는 이 부모 너비를 기준으로 면 크기와 한 면/두 면 여부를 정한다
 */
export const bookWidthCss = (isSpread: boolean) => {
  const width = isSpread ? PAGE_WIDTH * 2 : PAGE_WIDTH;
  const viewportLimit = isSpread ? "76vw" : "80vw";
  return `min(${viewportLimit}, ${width}px, calc(60svh * ${width / PAGE_HEIGHT}))`;
};
