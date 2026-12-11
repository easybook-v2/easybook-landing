import { useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { useRef, useState } from "react";
import { ExampleBadge, SectionHeading } from "../../components";
import { LEVELS_DESC, LEVEL_LABEL } from "../../constants";
import { useMediaQuery } from "../../hooks";
import { BookCover, PageStack } from "./BookParts";
import { FlipSheet } from "./FlipSheet";
import { flipRange, flippedCountAt, progressForPage } from "./flipTimeline";
import { ChangeNotePage, SentencePage, StartPage, TitlePage } from "./PageFaces";
import { StaticLevels } from "./StaticLevels";

const SHEET_COUNT = LEVELS_DESC.length;

/**
 * 핵심 연출 1: 스크롤 위치에 묶인 책장 넘김.
 * 섹션을 세로로 길게 두고 책은 sticky 로 고정한다. 스크롤을 멈추면 책장도 멈추고, 되돌리면 다시 덮인다.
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
          description="같은 문장이 레벨 5(원문)에서 레벨 1까지, 한 장에 한 단계씩 쉬워져요."
        />
      </div>
      {shouldReduceMotion ? <StaticLevels /> : <FlipBook />}
    </section>
  );
};

const FlipBook = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const isWide = useMediaQuery("(min-width: 768px)");
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start start", "end end"] });
  const [flipped, setFlipped] = useState(0);

  // 프레임마다가 아니라, 펼쳐진 장이 바뀔 때만 상태를 갱신한다
  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    const next = flippedCountAt(progress, SHEET_COUNT);
    if (next !== flipped) setFlipped(next);
  });

  const currentLevel = LEVELS_DESC[Math.min(flipped, SHEET_COUNT - 1)];
  const isDone = flipped >= SHEET_COUNT;

  /** 고른 장이 펼쳐지는 스크롤 위치로 부드럽게 이동한다. 지나가는 장은 실제로 넘어간다 */
  const goToPage = (page: number) => {
    const track = trackRef.current;
    if (!track) return;
    const trackTop = window.scrollY + track.getBoundingClientRect().top;
    const scrollable = track.offsetHeight - window.innerHeight;
    window.scrollTo({ top: trackTop + progressForPage(page, SHEET_COUNT) * scrollable, behavior: "smooth" });
  };

  return (
    <div ref={trackRef} className="relative" style={{ height: `${SHEET_COUNT * 85 + 100}vh` }}>
      <div className="sticky top-0 flex h-[100svh] flex-col items-center justify-center gap-9 overflow-x-clip px-4 pt-14">
        <div
          className={`relative ${isWide ? "flex" : ""}`}
          style={{ perspective: isWide ? 1800 : 1400 }}
        >
          <BookCover isSingle={!isWide} />
          {isWide && (
            <div className="relative h-[min(60svh,520px)] w-[min(38vw,370px)]">
              <PageStack side="left" layers={flipped + 1} />
              <div className="absolute inset-0">
                <TitlePage />
              </div>
            </div>
          )}
          <div className="relative h-[min(60svh,520px)] w-[min(80vw,370px)] md:w-[min(38vw,370px)]">
            <PageStack side="right" layers={SHEET_COUNT - flipped + 1} />
            <div className="absolute inset-0">
              <StartPage />
            </div>
            {LEVELS_DESC.map((level, index) => (
              <FlipSheet
                key={level}
                index={index}
                sheetCount={SHEET_COUNT}
                progress={scrollYProgress}
                range={flipRange(index, SHEET_COUNT)}
                isSingle={!isWide}
                front={<SentencePage level={level} pageNumber={index * 2 + 1} />}
                back={
                  <ChangeNotePage
                    from={level}
                    to={LEVELS_DESC[index + 1] ?? null}
                    pageNumber={index * 2 + 2}
                  />
                }
              />
            ))}
          </div>
          {!isWide && <ExampleBadge className="absolute -top-12 right-0" />}
        </div>

        <LevelNav flipped={flipped} onSelect={goToPage} />
        <p className="sr-only" aria-live="polite">
          {isDone ? "모든 장을 넘겼어요." : `레벨 ${currentLevel}, ${LEVEL_LABEL[currentLevel]} 문장`}
        </p>
      </div>
    </div>
  );
};

/** 책 아래 레벨 목차: 지금 펼쳐진 레벨을 보여 주고, 누르면 그 장으로 넘긴다 */
const LevelNav = ({ flipped, onSelect }: { flipped: number; onSelect: (page: number) => void }) => (
  <nav aria-label="레벨별 페이지 이동">
    <ol className="flex items-center gap-1.5 text-xs sm:gap-2">
      {LEVELS_DESC.map((level, index) => {
        const isCurrent = index === flipped;
        const isPast = index < flipped;
        return (
          <li key={level}>
            <button
              type="button"
              onClick={() => onSelect(index)}
              aria-current={isCurrent ? "step" : undefined}
              aria-label={`레벨 ${level} ${LEVEL_LABEL[level]} 페이지로 이동`}
              className={`flex h-8 min-w-8 cursor-pointer items-center justify-center rounded-full px-2.5 font-medium transition-colors duration-300 ${
                isCurrent
                  ? "bg-brand-deep text-white"
                  : isPast
                    ? "bg-brand-soft text-brand-deep hover:bg-brand-tint"
                    : "bg-muted text-muted-foreground hover:bg-slate-line hover:text-foreground"
              }`}
            >
              {isCurrent ? `레벨 ${level}` : level}
            </button>
          </li>
        );
      })}
      <li>
        <button
          type="button"
          onClick={() => onSelect(SHEET_COUNT)}
          aria-current={flipped >= SHEET_COUNT ? "step" : undefined}
          aria-label="마지막 페이지로 이동"
          className={`flex h-8 cursor-pointer items-center justify-center rounded-full px-3 font-medium transition-colors duration-300 ${
            flipped >= SHEET_COUNT
              ? "bg-brand-deep text-white"
              : "bg-muted text-muted-foreground hover:bg-slate-line hover:text-foreground"
          }`}
        >
          끝
        </button>
      </li>
    </ol>
  </nav>
);
