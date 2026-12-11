import { useMotionValueEvent, useScroll } from "motion/react";
import { useRef, useState } from "react";
import { SHEET_COUNT, flippedForPage, pageForFlipped } from "./bookLayout";
import { flippedCountAt, progressForPage } from "./flipTimeline";

/** react-pageflip 이 ref 로 내주는 객체 중 여기서 쓰는 부분 */
type PageFlipApi = {
  flip: (page: number) => void;
  getCurrentPageIndex: () => number;
  getState: () => string;
};
export type FlipBookHandle = { pageFlip: () => PageFlipApi | undefined };

/** 트랙 안에서 진행도(0~1)에 해당하는 위치로 바로 스크롤한다 */
const scrollTrackTo = (track: HTMLElement, progress: number) => {
  const trackTop = window.scrollY + track.getBoundingClientRect().top;
  const scrollable = track.offsetHeight - window.innerHeight;
  window.scrollTo({ top: trackTop + progress * scrollable, behavior: "instant" });
};

/**
 * 스크롤, 레벨 버튼, 드래그 세 입력을 "넘긴 장 수" 하나로 모아 책과 스크롤 위치를 맞춘다.
 *
 * - 스크롤 → 책: 스크롤이 가리키는 장 수가 바뀌면 그쪽으로 한 장씩 넘긴다.
 *   한 장이 끝나면(read) 다시 비교해 남은 장을 이어서 넘긴다.
 * - 버튼 → 스크롤: 고른 장에 맞는 위치로 스크롤을 옮기면, 위 규칙대로 책이 따라 넘어간다.
 * - 드래그 → 스크롤: 사용자가 끌어 넘긴 장에 맞춰 스크롤 위치를 옮겨, 이어서 스크롤해도 어긋나지 않게 한다.
 *   책은 sticky 라서 스크롤 위치를 옮겨도 화면은 그대로다.
 */
export const useBookSync = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const bookRef = useRef<FlipBookHandle>(null);
  const [flipped, setFlipped] = useState(0);
  // 스크롤 위치가 가리키는 장 수. 책이 넘기는 중이면 끝난 뒤 이 값을 따라간다
  const targetRef = useRef(0);
  // 지금 넘어가는 장이 코드가 넘긴 것인지(스크롤·버튼), 사용자가 끌어 넘긴 것인지
  const isAutoFlipRef = useRef(false);

  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start start", "end end"] });

  const flipOneStepTowardTarget = () => {
    const book = bookRef.current?.pageFlip();
    if (!book || book.getState() !== "read") return;
    const current = flippedForPage(book.getCurrentPageIndex());
    const target = targetRef.current;
    if (current === target) return;
    isAutoFlipRef.current = true;
    book.flip(pageForFlipped(current + Math.sign(target - current)));
  };

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    const next = flippedCountAt(progress, SHEET_COUNT);
    if (next === targetRef.current) return;
    targetRef.current = next;
    flipOneStepTowardTarget();
  });

  const goTo = (count: number) => {
    if (trackRef.current) scrollTrackTo(trackRef.current, progressForPage(count, SHEET_COUNT));
  };

  const onFlip = (event: { data: number }) => {
    const count = flippedForPage(event.data);
    setFlipped(count);
    if (isAutoFlipRef.current) {
      isAutoFlipRef.current = false;
      return;
    }
    if (count !== targetRef.current) {
      targetRef.current = count;
      goTo(count);
    }
  };

  const onChangeState = (event: { data: string }) => {
    // 라이브러리는 상태 값을 바꾸기 직전에 이 이벤트를 보내므로, 바뀐 뒤(다음 틱)에 이어서 넘긴다
    if (event.data === "read") setTimeout(flipOneStepTowardTarget, 0);
  };

  return { trackRef, bookRef, flipped, goTo, bookEvents: { onFlip, onChangeState } };
};
