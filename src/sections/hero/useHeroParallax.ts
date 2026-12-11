import { useMotionValue, useReducedMotion, useScroll, useSpring } from "motion/react";
import type { PointerEvent } from "react";

const POINTER_SPRING = { stiffness: 60, damping: 18, mass: 0.6 };

/**
 * 떠다니는 표지의 깊이감: 마우스 위치(-0.5~0.5, 스프링으로 부드럽게)와 페이지 스크롤 값을 내준다.
 * 움직임 줄이기 설정이면 마우스를 무시하고 스크롤 값도 0 으로 고정해 표지를 제자리에 둔다
 */
export const useHeroParallax = () => {
  const shouldReduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const stillScroll = useMotionValue(0);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const pointerX = useSpring(rawX, POINTER_SPRING);
  const pointerY = useSpring(rawY, POINTER_SPRING);

  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    if (shouldReduceMotion || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    rawX.set((event.clientX - rect.left) / rect.width - 0.5);
    rawY.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  return {
    pointerX,
    pointerY,
    scrollY: shouldReduceMotion ? stillScroll : scrollY,
    onPointerMove,
  };
};
