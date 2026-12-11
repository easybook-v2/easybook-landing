import { useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { useMemo, useRef, useState } from "react";
import HTMLFlipBook from "react-pageflip";
import { ExampleBadge, SectionHeading } from "../../components";
import { LEVELS_DESC, LEVEL_LABEL } from "../../constants";
import { useMediaQuery } from "../../hooks";
import { BookCover, PageStack } from "./BookParts";
import { flippedCountAt, progressForPage } from "./flipTimeline";
import { BookPage, ChangeNotePage, SentencePage, StartPage, TitlePage } from "./PageFaces";
import { StaticLevels } from "./StaticLevels";

const SHEET_COUNT = LEVELS_DESC.length;
const PAGE_WIDTH = 370;
const PAGE_HEIGHT = 520;
const FLIP_MS = 650;

/**
 * 면 번호 배치 (펼침면 = [짝수, 홀수]):
 * 0 속표지 | 1 레벨5 · 2 바뀐 표현 | 3 레벨4 · … · 9 레벨1 · 10 정리 | 11 시작 페이지
 * 넘긴 장 수 n 에서 보여 줄 면은 2n+1 (오른쪽 면), 면 p 에서 넘긴 장 수는 floor(p/2)
 */
const pageForFlipped = (flipped: number) => flipped * 2 + 1;
const flippedForPage = (page: number) => Math.min(Math.floor(page / 2), SHEET_COUNT);

type PageFlipApi = {
  flip: (page: number) => void;
  getCurrentPageIndex: () => number;
  getState: () => string;
};
type FlipBookHandle = { pageFlip: () => PageFlipApi | undefined };

/**
 * 핵심 연출 1: 책장 넘김.
 * 스크롤하면 정해진 지점마다 한 장씩 넘어가고, 책을 직접 끌거나 아래 레벨을 눌러도 넘어간다.
 * 세 입력 모두 "넘긴 장 수" 하나로 모아 스크롤 위치와 책이 서로 어긋나지 않게 맞춘다.
 */
export const PageFlipSection = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="flip" aria-labelledby="flip-title" className="relative">
      <div className="px-5 pt-24">
        <SectionHeading
          id="flip-title"
          eyebrow="HOW IT FEELS"
          title={
            <>
              넘길수록, <span className="text-brand-text">쉬워집니다</span>
            </>
          }
          description="같은 문장이 레벨 5(원문)에서 레벨 1까지, 한 장에 한 단계씩 쉬워져요. 책장을 직접 넘겨 봐도 돼요."
        />
      </div>
      {shouldReduceMotion ? <StaticLevels /> : <FlipBook />}
    </section>
  );
};

const FlipBook = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const bookRef = useRef<FlipBookHandle>(null);
  const isWide = useMediaQuery("(min-width: 768px)");
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start start", "end end"] });
  const [flipped, setFlipped] = useState(0);
  // 스크롤 위치가 가리키는 넘긴 장 수. 책이 넘기는 중이면 끝난 뒤 이 값으로 맞춘다
  const scrollFlippedRef = useRef(0);
  // 코드가 넘긴 장인지(스크롤·레벨 버튼), 사용자가 끌어서 넘긴 장인지 구분한다
  const isAutoFlipRef = useRef(false);

  const syncBookToScroll = () => {
    const book = bookRef.current?.pageFlip();
    if (!book || book.getState() !== "read") return;
    const target = scrollFlippedRef.current;
    const current = flippedForPage(book.getCurrentPageIndex());
    if (current === target) return;
    // 여러 장 떨어져 있어도 한 번에 건너뛰지 않고 한 장씩 넘긴다. 한 장이 끝나면(read) 다음 장을 넘긴다
    isAutoFlipRef.current = true;
    book.flip(pageForFlipped(current + Math.sign(target - current)));
  };

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    const next = flippedCountAt(progress, SHEET_COUNT);
    if (next === scrollFlippedRef.current) return;
    scrollFlippedRef.current = next;
    syncBookToScroll();
  });

  /** 넘긴 장 수에 맞는 스크롤 위치로 바로 옮긴다. 책은 sticky 라 화면은 그대로이고 책만 넘어간다 */
  const jumpScrollTo = (count: number) => {
    const track = trackRef.current;
    if (!track) return;
    const trackTop = window.scrollY + track.getBoundingClientRect().top;
    const scrollable = track.offsetHeight - window.innerHeight;
    window.scrollTo({ top: trackTop + progressForPage(count, SHEET_COUNT) * scrollable, behavior: "instant" });
  };

  // 끌어서 넘긴 경우: 스크롤 위치를 책에 맞춰, 이어서 스크롤해도 자연스럽게 이어지게 한다
  const handleFlip = (event: { data: number }) => {
    const count = flippedForPage(event.data);
    setFlipped(count);
    if (isAutoFlipRef.current) {
      // 스크롤을 따라 넘긴 장: 넘기는 동안 스크롤이 더 갔을 수 있으니 스크롤을 되돌리지 않는다
      isAutoFlipRef.current = false;
      return;
    }
    if (count !== scrollFlippedRef.current) {
      scrollFlippedRef.current = count;
      jumpScrollTo(count);
    }
  };

  const handleStateChange = (event: { data: string }) => {
    // 라이브러리는 상태 값을 바꾸기 직전에 이 이벤트를 보내므로, 바뀐 뒤(다음 틱)에 맞춘다
    if (event.data === "read") setTimeout(syncBookToScroll, 0);
  };

  const pages = useMemo(
    () => [
      <BookPage key="title" side="left">
        <TitlePage />
      </BookPage>,
      ...LEVELS_DESC.flatMap((level, index) => [
        <BookPage key={`sentence-${level}`} side="right">
          <SentencePage level={level} pageNumber={index * 2 + 1} />
        </BookPage>,
        <BookPage key={`note-${level}`} side="left">
          <ChangeNotePage from={level} to={LEVELS_DESC[index + 1] ?? null} pageNumber={index * 2 + 2} />
        </BookPage>,
      ]),
      <BookPage key="start" side="right">
        <StartPage />
      </BookPage>,
    ],
    [],
  );

  const currentLevel = LEVELS_DESC[Math.min(flipped, SHEET_COUNT - 1)];
  const isDone = flipped >= SHEET_COUNT;
  const spreadWidth = isWide ? PAGE_WIDTH * 2 : PAGE_WIDTH;

  return (
    <div ref={trackRef} className="relative" style={{ height: `${SHEET_COUNT * 85 + 100}vh` }}>
      <div className="sticky top-0 flex h-[100svh] flex-col items-center justify-center gap-9 overflow-x-clip px-4 pt-14">
        <div
          className="relative"
          style={{
            width: `min(${isWide ? "76vw" : "80vw"}, ${spreadWidth}px, calc(60svh * ${spreadWidth / PAGE_HEIGHT}))`,
          }}
        >
          <BookCover isSingle={!isWide} />
          {isWide ? (
            <>
              <div className="absolute inset-y-0 left-0 w-1/2">
                <PageStack side="left" layers={flipped + 1} />
              </div>
              <div className="absolute inset-y-0 right-0 w-1/2">
                <PageStack side="right" layers={SHEET_COUNT - flipped + 1} />
              </div>
            </>
          ) : (
            <PageStack side="right" layers={SHEET_COUNT - flipped + 1} />
          )}
          {/* 넓이가 바뀌어 한 면/두 면이 바뀌면 시작 면도 달라지므로 새로 만든다 */}
          <HTMLFlipBook
            key={isWide ? "spread" : "single"}
            ref={bookRef}
            className="relative"
            style={{}}
            startPage={isWide ? 0 : 1}
            size="stretch"
            width={PAGE_WIDTH}
            height={PAGE_HEIGHT}
            minWidth={200}
            maxWidth={PAGE_WIDTH}
            minHeight={280}
            maxHeight={PAGE_HEIGHT}
            drawShadow
            flippingTime={FLIP_MS}
            usePortrait={!isWide}
            startZIndex={0}
            autoSize
            maxShadowOpacity={0.45}
            showCover={false}
            mobileScrollSupport
            clickEventForward
            useMouseEvents
            swipeDistance={30}
            showPageCorners
            disableFlipByClick={false}
            renderOnlyPageLengthChange
            onFlip={handleFlip}
            onChangeState={handleStateChange}
          >
            {pages}
          </HTMLFlipBook>
          {!isWide && <ExampleBadge className="absolute -top-12 right-0" />}
        </div>

        <LevelNav flipped={flipped} onSelect={jumpScrollTo} />
        <p className="sr-only" aria-live="polite">
          {isDone ? "모든 장을 넘겼어요." : `레벨 ${currentLevel}, ${LEVEL_LABEL[currentLevel]} 문장`}
        </p>
      </div>
    </div>
  );
};

/** 책 아래 레벨 목차: 지금 펼쳐진 레벨을 보여 주고, 누르면 그 장으로 넘긴다 */
const LevelNav = ({ flipped, onSelect }: { flipped: number; onSelect: (count: number) => void }) => (
  <nav aria-label="레벨별 페이지 이동">
    <ol className="flex items-center gap-1.5 text-xs sm:gap-2">
      {LEVELS_DESC.map((level, index) => (
        <li key={level}>
          <LevelButton
            isCurrent={index === flipped}
            isPast={index < flipped}
            label={`레벨 ${level} ${LEVEL_LABEL[level]} 페이지로 이동`}
            onClick={() => onSelect(index)}
          >
            {index === flipped ? `레벨 ${level}` : level}
          </LevelButton>
        </li>
      ))}
      <li>
        <LevelButton
          isCurrent={flipped >= SHEET_COUNT}
          isPast={false}
          label="마지막 페이지로 이동"
          onClick={() => onSelect(SHEET_COUNT)}
        >
          끝
        </LevelButton>
      </li>
    </ol>
  </nav>
);

const LevelButton = ({
  isCurrent,
  isPast,
  label,
  onClick,
  children,
}: {
  isCurrent: boolean;
  isPast: boolean;
  label: string;
  onClick: () => void;
  children: React.ReactNode;
}) => (
  <button
    type="button"
    onClick={onClick}
    aria-current={isCurrent ? "step" : undefined}
    aria-label={label}
    className={`flex h-8 min-w-8 cursor-pointer items-center justify-center rounded-full px-2.5 font-medium transition-colors duration-300 ${
      isCurrent
        ? "bg-brand-deep text-white"
        : isPast
          ? "bg-brand-soft text-brand-deep hover:bg-brand-tint"
          : "bg-muted text-muted-foreground hover:bg-slate-line hover:text-foreground"
    }`}
  >
    {children}
  </button>
);
