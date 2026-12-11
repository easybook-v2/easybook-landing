import { m, useTransform, type MotionValue } from "motion/react";
import type { ReactNode } from "react";
import { interpolate } from "../../lib";

type Props = {
  index: number;
  sheetCount: number;
  progress: MotionValue<number>;
  range: [number, number];
  /** 좁은 화면(단면 구성): 넘어간 장은 옆으로 펼쳐지지 않고 사라진다 */
  isSingle: boolean;
  front: ReactNode;
  back: ReactNode;
};

const FOLD_SHADOW = 0.38;

/**
 * 책장 한 장. 스크롤 진행도에 묶여 왼쪽 모서리(책등)를 축으로 0 → -180도 돈다.
 * 앞면/뒷면은 backface 를 숨겨 겹쳐 두고, 각도에 비례하는 그라디언트로 접히는 그늘을 낸다.
 */
export const FlipSheet = ({ index, sheetCount, progress, range, isSingle, front, back }: Props) => {
  const rotateY = useTransform(progress, interpolate(range, [0, -180]));
  // 넘어가기 전에는 앞장이 위, 반 이상 넘어가면 나중에 넘긴 장이 위로 쌓인다
  const zIndex = useTransform(rotateY, (angle) =>
    angle < -90 ? 10 + index : 10 + sheetCount - index,
  );
  // 각도는 0 → -180 으로 줄어드니 부호를 바꿔 0 → 180 기준으로 매핑한다
  const frontShade = useTransform(rotateY, (angle) => interpolate([0, 90], [0, FOLD_SHADOW])(-angle));
  const backShade = useTransform(rotateY, (angle) => interpolate([90, 180], [FOLD_SHADOW, 0])(-angle));
  const singleOpacity = useTransform(rotateY, (angle) => interpolate([95, 150], [1, 0])(-angle));

  return (
    <m.div
      className="preserve-3d absolute inset-0 origin-left will-change-transform"
      style={{ rotateY, zIndex, opacity: isSingle ? singleOpacity : 1 }}
    >
      <div className="backface-hidden paper absolute inset-0 overflow-hidden rounded-r-[var(--radius)] shadow-[0_10px_30px_-12px_rgb(15_60_55/0.35)]">
        {front}
        <m.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-l from-black to-transparent"
          style={{ opacity: frontShade }}
        />
      </div>
      <div
        className="backface-hidden paper-back absolute inset-0 overflow-hidden rounded-l-[var(--radius)] shadow-[0_10px_30px_-12px_rgb(15_60_55/0.35)]"
        style={{ transform: "rotateY(180deg)" }}
      >
        {back}
        <m.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black to-transparent"
          style={{ opacity: backShade }}
        />
      </div>
    </m.div>
  );
};
