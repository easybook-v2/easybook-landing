import {
  AnimatePresence,
  m,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { useRef, useState } from "react";
import { ExampleBadge, SectionHeading } from "../../components";
import { POEM_CONTINUATION, SOURCE, type Level } from "../../constants";
import { useMediaQuery } from "../../hooks";
import { interpolate } from "../../lib";
import { ConvertSentence } from "./ConvertSentence";
import { LevelBadge } from "./LevelBadge";
import { Pipeline } from "./Pipeline";
import { StaticConvert } from "./StaticConvert";
import { STAGE_COPY, levelAt, stageAt, type Stage } from "./zoomTimeline";

/**
 * 핵심 연출 2: 한 문장을 크게 확대해 변환 과정을 단계별로 보여 준다.
 * 확대/복귀는 스크롤에 묶어 연속으로, 단어 교체는 장면(레벨)이 바뀔 때만 상태를 갱신해 재생한다.
 */
export const ZoomSection = () => {
  const shouldReduceMotion = useReducedMotion();
  return (
    <section id="convert" aria-labelledby="convert-title" className="relative bg-brand-tint/60">
      <div className="px-5 pt-24">
        <SectionHeading
          id="convert-title"
          eyebrow="UNDER THE HOOD"
          title="한 문장이 쉬워지는 과정"
          description="문장 하나를 가까이 들여다보면, 이렇게 바뀌어요."
        />
      </div>
      {shouldReduceMotion ? <StaticConvert /> : <ZoomStage />}
    </section>
  );
};

const ZoomStage = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const isLarge = useMediaQuery("(min-width: 1024px)");
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start start", "end end"] });
  const [stage, setStage] = useState<Stage>(0);
  const [level, setLevel] = useState<Level>(5);

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    const nextStage = stageAt(progress);
    const nextLevel = levelAt(progress);
    if (nextStage !== stage) setStage(nextStage);
    if (nextLevel !== level) setLevel(nextLevel);
  });

  // 확대된 카드가 위아래 파이프라인/설명을 덮지 않을 만큼만 키운다
  const maxScale = isLarge ? 1.3 : 1.08;
  const scale = useTransform(
    scrollYProgress,
    interpolate([0.04, 0.2, 0.88, 0.97], [1, maxScale, maxScale, 1]),
  );
  const rise = useTransform(scrollYProgress, interpolate([0, 0.12], [90, 0]));
  const appear = useTransform(scrollYProgress, interpolate([0, 0.1], [0, 1]));
  const contextOpacity = useTransform(scrollYProgress, interpolate([0.9, 0.98], [0, 1]));
  const contextShift = useTransform(scrollYProgress, interpolate([0.9, 0.98], [16, 0]));

  return (
    <div ref={trackRef} className="relative h-[380vh]">
      <div className="sticky top-0 flex h-[100svh] flex-col items-center justify-center gap-8 overflow-x-clip px-4 pt-14 lg:gap-16">
        <div className="relative z-10">
          <Pipeline stage={stage} />
        </div>

        <div className="relative w-full max-w-2xl">
          <ExampleBadge className="absolute -top-10 right-0 z-10" />
          <m.div
            style={{ scale, y: rise, opacity: appear }}
            className="paper relative z-0 rounded-2xl border border-brand/15 px-5 py-8 shadow-[0_30px_60px_-30px_rgb(15_60_55/0.45)] will-change-transform sm:px-10 sm:py-10"
          >
            <div className="mb-4 flex justify-center">
              <LevelBadge level={level} />
            </div>
            <ConvertSentence level={level} stage={stage} />
            <m.div
              style={{ opacity: contextOpacity, y: contextShift }}
              className="font-hsjandari mt-3 text-center text-lg leading-relaxed text-muted-foreground sm:text-xl"
            >
              {POEM_CONTINUATION.map((line) => (
                <p key={line}>{line}</p>
              ))}
              <p className="mt-2 font-sans text-xs">
                「{SOURCE.title}」 {SOURCE.author} · 다음 구절은 원문
              </p>
            </m.div>
          </m.div>
        </div>

        <StageCaption stage={stage} />
      </div>
    </div>
  );
};

const StageCaption = ({ stage }: { stage: Stage }) => (
  <div className="relative z-10 h-20 w-full max-w-md text-center" aria-live="polite">
    <AnimatePresence mode="wait" initial={false}>
      <m.div
        key={stage}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.3 }}
      >
        <p className="font-semibold text-brand-deep">
          {stage + 1}. {STAGE_COPY[stage].title}
        </p>
        <p className="mt-1 text-sm text-muted-foreground">{STAGE_COPY[stage].body}</p>
      </m.div>
    </AnimatePresence>
  </div>
);
