import { useReducedMotion } from "motion/react";
import { SectionHeading } from "../../components";
import { FlipBook } from "./book";
import { StaticLevels } from "./StaticLevels";

/**
 * 핵심 연출 1: 책장 넘김.
 * 넘길 때마다 같은 문장이 한 단계씩 쉬워진다. 움직임 줄이기 설정이면 레벨별 문장을 나란히 보여 준다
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
