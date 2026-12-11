import { m } from "motion/react";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  /** 같은 묶음 안에서 차례로 나타나게 할 지연(초) */
  delay?: number;
};

/** 섹션 진입 시 아래에서 떠오르며 한 번만 나타난다. 움직임 줄이기 설정이면 MotionConfig 가 이동을 끈다 */
export const Reveal = ({ children, className, delay = 0 }: Props) => (
  <m.div
    className={className}
    initial={{ opacity: 0, y: 28 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "0px 0px -12% 0px" }}
    transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
  >
    {children}
  </m.div>
);
