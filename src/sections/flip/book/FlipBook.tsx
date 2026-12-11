import { useMemo, type ReactNode } from "react";
import HTMLFlipBook from "react-pageflip";
import { ExampleBadge } from "../../../components";
import { LEVELS_DESC, LEVEL_LABEL } from "../../../constants";
import { useMediaQuery } from "../../../hooks";
import { BookBackdrop, FloatingWords, FloorShadow } from "./BookBackdrop";
import { BookCover, PageStack } from "./BookParts";
import { ChangeMeter, LevelDial } from "./LevelAside";
import { FLIP_MS, PAGE_HEIGHT, PAGE_WIDTH, SHEET_COUNT, bookWidthCss } from "./bookLayout";
import { createBookPages } from "./bookPages";
import { LevelNav } from "./LevelNav";
import { useBookSync } from "./useBookSync";

/** 스크롤 트랙 높이: 장마다 85vh, 앞뒤 여유 100vh */
const TRACK_HEIGHT = `${SHEET_COUNT * 85 + 100}vh`;

/** 넘김 라이브러리 설정 중 화면 크기와 상관없는 값 */
const FLIP_SETTINGS = {
  size: "stretch",
  width: PAGE_WIDTH,
  height: PAGE_HEIGHT,
  minWidth: 200,
  maxWidth: PAGE_WIDTH,
  minHeight: 280,
  maxHeight: PAGE_HEIGHT,
  drawShadow: true,
  flippingTime: FLIP_MS,
  startZIndex: 0,
  autoSize: true,
  maxShadowOpacity: 0.45,
  showCover: false,
  // 모바일에서 책 위를 세로로 쓸어도 페이지가 스크롤되게 한다
  mobileScrollSupport: true,
  // 마지막 면의 시작 버튼이 눌리게 한다
  clickEventForward: true,
  useMouseEvents: true,
  swipeDistance: 30,
  showPageCorners: true,
  disableFlipByClick: false,
  renderOnlyPageLengthChange: true,
  className: "relative",
  style: {},
} as const;

/**
 * 스크롤에 고정(sticky)된 책. 스크롤·레벨 버튼·드래그 어느 쪽으로도 넘어간다.
 * 넓은 화면은 펼침면, 좁은 화면은 한 면씩 보여 준다
 */
export const FlipBook = () => {
  const { trackRef, bookRef, flipped, goTo, bookEvents } = useBookSync();
  const isSpread = useMediaQuery("(min-width: 768px)");
  const pages = useMemo(createBookPages, []);

  return (
    <div ref={trackRef} className="relative" style={{ height: TRACK_HEIGHT }}>
      <div className="sticky top-0 isolate flex h-[100svh] flex-col items-center justify-center gap-9 overflow-x-clip px-4 pt-14">
        <BookBackdrop />
        <FloatingWords />
        <div className="flex items-center gap-16">
          {isSpread && <LevelDial flipped={flipped} />}
          <Book isSpread={isSpread}>
            <PageStacks isSpread={isSpread} flipped={flipped} />
            {/* 한 면/두 면이 바뀌면 시작 면도 달라지므로 새로 만든다 */}
            <HTMLFlipBook
              key={isSpread ? "spread" : "single"}
              ref={bookRef}
              {...FLIP_SETTINGS}
              {...bookEvents}
              startPage={isSpread ? 0 : 1}
              usePortrait={!isSpread}
            >
              {pages}
            </HTMLFlipBook>
          </Book>
          {isSpread && <ChangeMeter flipped={flipped} />}
        </div>

        <LevelNav flipped={flipped} onSelect={goTo} />
        <FlipAnnouncer flipped={flipped} />
      </div>
    </div>
  );
};

/** 책 감싸개: 바닥 그림자와 하드커버 위에 면들을 얹는다 */
const Book = ({ isSpread, children }: { isSpread: boolean; children: ReactNode }) => (
  <div className="relative isolate" style={{ width: bookWidthCss(isSpread) }}>
    <FloorShadow />
    <BookCover isSingle={!isSpread} />
    {children}
    {!isSpread && <ExampleBadge className="absolute -top-12 right-0" />}
  </div>
);

/** 책 아래 깔린 종이 더미. 넘긴 만큼 왼쪽이 두꺼워지고 오른쪽이 얇아진다 */
const PageStacks = ({ isSpread, flipped }: { isSpread: boolean; flipped: number }) => {
  const right = <PageStack side="right" layers={SHEET_COUNT - flipped + 1} />;
  if (!isSpread) return right;
  return (
    <>
      <div className="absolute inset-y-0 left-0 w-1/2">
        <PageStack side="left" layers={flipped + 1} />
      </div>
      <div className="absolute inset-y-0 right-0 w-1/2">{right}</div>
    </>
  );
};

/** 화면 읽기 프로그램에 지금 펼쳐진 레벨을 알린다 */
const FlipAnnouncer = ({ flipped }: { flipped: number }) => {
  const level = LEVELS_DESC[Math.min(flipped, SHEET_COUNT - 1)];
  return (
    <p className="sr-only" aria-live="polite">
      {flipped >= SHEET_COUNT ? "모든 장을 넘겼어요." : `레벨 ${level}, ${LEVEL_LABEL[level]} 문장`}
    </p>
  );
};
