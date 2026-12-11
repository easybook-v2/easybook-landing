import { MOBILE_MAX_WIDTH } from "../constants";

/** 지금(호출한 순간) 화면 너비가 모바일 범위인지. 렌더 시점이 아니라 클릭 시점에 부른다 */
export const isMobileViewport = (): boolean =>
  window.matchMedia(`(max-width: ${MOBILE_MAX_WIDTH}px)`).matches;
