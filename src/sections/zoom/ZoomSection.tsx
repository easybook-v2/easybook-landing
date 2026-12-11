import { m, useReducedMotion, type MotionValue } from "motion/react";
import { ExampleBadge, SectionHeading } from "../../components";
import { POEM_CONTINUATION, SOURCE } from "../../constants";
import { ConvertSentence } from "./ConvertSentence";
import { LevelBadge } from "./LevelBadge";
import { Pipeline } from "./Pipeline";
import { StageCaption } from "./StageCaption";
import { StaticConvert } from "./StaticConvert";
import { useZoomScene } from "./useZoomScene";

/**
 * 핵심 연출 2: 한 문장을 크게 확대해 변환 과정을 단계별로 보여 준다.
 * 움직임 줄이기 설정이면 단계별 결과를 나란히 보여 준다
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

/** 스크롤에 고정된 무대: 위 파이프라인, 가운데 확대 카드, 아래 단계 설명 */
const ZoomStage = () => {
  const { trackRef, stage, level, card, continuation } = useZoomScene();

  return (
    <div ref={trackRef} className="relative h-[380vh]">
      <div className="sticky top-0 flex h-[100svh] flex-col items-center justify-center gap-8 overflow-x-clip px-4 pt-14 lg:gap-16">
        <div className="relative z-10">
          <Pipeline stage={stage} />
        </div>

        <div className="relative w-full max-w-2xl">
          <ExampleBadge className="absolute -top-10 right-0 z-10" />
          <m.div
            style={card}
            className="paper relative z-0 rounded-2xl border border-brand/15 px-5 py-8 shadow-[0_30px_60px_-30px_rgb(15_60_55/0.45)] will-change-transform sm:px-10 sm:py-10"
          >
            <div className="mb-4 flex justify-center">
              <LevelBadge level={level} />
            </div>
            <ConvertSentence level={level} stage={stage} />
            <PoemContinuation style={continuation} />
          </m.div>
        </div>

        <StageCaption stage={stage} />
      </div>
    </div>
  );
};

/** 변환이 끝나면 떠오르는 시의 다음 구절(원문 그대로) */
const PoemContinuation = ({ style }: { style: { opacity: MotionValue<number>; y: MotionValue<number> } }) => (
  <m.div
    style={style}
    className="font-hsjandari mt-3 text-center text-lg leading-relaxed text-muted-foreground sm:text-xl"
  >
    {POEM_CONTINUATION.map((line) => (
      <p key={line}>{line}</p>
    ))}
    <p className="mt-2 font-sans text-xs">
      「{SOURCE.title}」 {SOURCE.author} · 다음 구절은 원문
    </p>
  </m.div>
);
