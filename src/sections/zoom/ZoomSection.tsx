import { useReducedMotion } from "motion/react";
import { SectionHeading } from "../../components";
import { ConvertCard } from "./ConvertCard";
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
  const { trackRef, stage, level, card } = useZoomScene();

  return (
    <div ref={trackRef} className="relative h-[380vh]">
      <div className="sticky top-0 flex h-[100svh] flex-col items-center justify-center gap-8 overflow-x-clip px-4 pt-14 lg:gap-12">
        <div className="relative z-10">
          <Pipeline stage={stage} />
        </div>
        <div className="relative w-full max-w-2xl">
          <ConvertCard stage={stage} level={level} motionStyle={card} />
        </div>
        <StageCaption stage={stage} />
      </div>
    </div>
  );
};
