import { useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { useRef, useState } from "react";
import type { Level } from "../../constants";
import { useMediaQuery } from "../../hooks";
import { interpolate } from "../../lib";
import { levelAt, stageAt, type Stage } from "./zoomTimeline";

/**
 * 확대 변환 장면의 스크롤 상태.
 * - 확대/떠오름/뒤 구절은 스크롤에 묶인 연속 값(MotionValue)으로 매 프레임 따라간다.
 * - 단계와 레벨은 값이 바뀔 때만 상태를 갱신해, 단어 교체 연출이 그때 한 번 재생되게 한다.
 */
export const useZoomScene = () => {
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
  const card = {
    scale: useTransform(scrollYProgress, interpolate([0.04, 0.2, 0.88, 0.97], [1, maxScale, maxScale, 1])),
    y: useTransform(scrollYProgress, interpolate([0, 0.12], [90, 0])),
    opacity: useTransform(scrollYProgress, interpolate([0, 0.1], [0, 1])),
  };
  // 마지막에 카드가 줄어들면 시의 다음 구절이 떠오른다
  const continuation = {
    opacity: useTransform(scrollYProgress, interpolate([0.9, 0.98], [0, 1])),
    y: useTransform(scrollYProgress, interpolate([0.9, 0.98], [16, 0])),
  };

  return { trackRef, stage, level, card, continuation };
};
