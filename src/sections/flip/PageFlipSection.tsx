import { useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { useRef, useState } from "react";
import { ExampleBadge, SectionHeading } from "../../components";
import { LEVELS_DESC, LEVEL_LABEL } from "../../constants";
import { useMediaQuery } from "../../hooks";
import { FlipSheet } from "./FlipSheet";
import { flipRange, flippedCountAt } from "./flipTimeline";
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

  return (
    <div ref={trackRef} className="relative" style={{ height: `${SHEET_COUNT * 85 + 100}vh` }}>
      <div className="sticky top-0 flex h-[100svh] flex-col items-center justify-center gap-6 overflow-x-clip px-4 pt-14">
        <div
          className={`relative ${isWide ? "flex" : ""}`}
          style={{ perspective: isWide ? 1800 : 1400 }}
        >
          {isWide && (
            <div className="h-[min(62svh,520px)] w-[min(38vw,370px)]">
              <TitlePage />
            </div>
          )}
          <div className="relative h-[min(62svh,520px)] w-[min(84vw,370px)] md:w-[min(38vw,370px)]">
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
                front={<SentencePage level={level} pageNumber={index + 1} />}
                back={<ChangeNotePage from={level} to={LEVELS_DESC[index + 1] ?? null} />}
              />
            ))}
          </div>
          {!isWide && <ExampleBadge className="absolute -top-9 right-0" />}
        </div>

        <LevelProgress flipped={flipped} />
        <p className="sr-only" aria-live="polite">
          {isDone ? "모든 장을 넘겼어요." : `레벨 ${currentLevel}, ${LEVEL_LABEL[currentLevel]} 문장`}
        </p>
      </div>
    </div>
  );
};

/** 책 아래 진행 표시: 지금 보고 있는 레벨 */
const LevelProgress = ({ flipped }: { flipped: number }) => (
  <ol aria-hidden="true" className="flex items-center gap-2 text-xs">
    {LEVELS_DESC.map((level, index) => {
      const isCurrent = index === flipped;
      const isPast = index < flipped;
      return (
        <li
          key={level}
          className={`flex h-7 min-w-7 items-center justify-center rounded-full px-2 transition-colors duration-300 ${
            isCurrent
              ? "bg-brand-deep text-white"
              : isPast
                ? "bg-brand-soft text-brand-deep"
                : "bg-muted text-muted-foreground"
          }`}
        >
          {isCurrent ? `레벨 ${level}` : level}
        </li>
      );
    })}
  </ol>
);
