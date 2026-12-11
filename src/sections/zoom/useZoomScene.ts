import { useMotionValueEvent, useScroll } from "motion/react";
import { useRef, useState } from "react";
import { stageAt, type Stage } from "./zoomTimeline";

/**
 * 변환 과정 장면의 스크롤 상태.
 * 단계는 값이 바뀔 때만 상태를 갱신해, 단계 전환 연출이 그때 한 번 재생되게 한다.
 */
export const useZoomScene = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start start", "end end"] });
  const [stage, setStage] = useState<Stage>(0);

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    const nextStage = stageAt(progress);
    if (nextStage !== stage) setStage(nextStage);
  });

  return { trackRef, stage };
};
