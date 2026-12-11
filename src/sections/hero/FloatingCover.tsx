import { m, useTransform, type MotionValue } from "motion/react";
import { CoverImage } from "../../components";
import type { Book } from "../../constants";
import { interpolate } from "../../lib";

export type CoverPlacement = {
  /** 화면 기준 위치(%) */
  left: number;
  top: number;
  /** 표지 너비(px) */
  width: number;
  /** 0~1: 클수록 가까워서 더 크게 움직인다 */
  depth: number;
  /** 기울기(도) */
  tilt: number;
  /** 좁은 화면 전용 위치. 없으면 좁은 화면에서는 숨긴다 */
  mobile?: { left: number; top: number; width: number };
};

type CoverVars = Record<`--${string}`, string>;

// 넓은 화면 값과 좁은 화면 값을 CSS 변수로 넘겨 md 경계에서 CSS 가 고르게 한다
const coverVars = ({ left, top, width, mobile }: CoverPlacement): CoverVars => ({
  "--left": `${left}%`,
  "--top": `${top}%`,
  "--width": `${width}px`,
  ...(mobile && {
    "--m-left": `${mobile.left}%`,
    "--m-top": `${mobile.top}%`,
    "--m-width": `${mobile.width}px`,
  }),
});

const POSITION_CLASS =
  "left-(--m-left) top-(--m-top) w-(--m-width) md:left-(--left) md:top-(--top) md:w-(--width)";

type Props = {
  book: Book;
  placement: CoverPlacement;
  index: number;
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
  scrollY: MotionValue<number>;
};

const SCROLL_RANGE = 900;
const SCROLL_TRAVEL = 260;
const POINTER_TRAVEL = 36;

/** Hero 배경에 떠 있는 책 표지 하나. 스크롤과 마우스 위치에 깊이만큼 비례해 움직인다 */
export const FloatingCover = ({ book, placement, index, pointerX, pointerY, scrollY }: Props) => {
  const { depth, tilt, mobile } = placement;
  const scrollShift = useTransform(
    scrollY,
    interpolate([0, SCROLL_RANGE], [0, -SCROLL_TRAVEL * depth]),
  );
  const pointerShiftX = useTransform(pointerX, (value) => value * POINTER_TRAVEL * depth);
  const pointerShiftY = useTransform(pointerY, (value) => value * POINTER_TRAVEL * depth);
  const tiltY = useTransform(pointerX, (value) => tilt + value * 10);
  const tiltX = useTransform(pointerY, (value) => value * -8);

  return (
    <m.div
      aria-hidden="true"
      className={`absolute ${POSITION_CLASS} ${mobile ? "" : "hidden md:block"}`}
      style={{ ...coverVars(placement), y: scrollShift }}
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 0.35 + depth * 0.65, scale: 1 }}
      transition={{ duration: 1.1, delay: 0.25 + index * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      <div style={{ perspective: 800 }}>
        <m.div
          style={{
            x: pointerShiftX,
            y: pointerShiftY,
            rotateY: tiltY,
            rotateX: tiltX,
            rotateZ: tilt / 3,
          }}
          className="rounded-md shadow-[0_18px_40px_-12px_rgb(15_60_55/0.35)]"
        >
          <CoverImage book={book} loading="eager" decorative />
        </m.div>
      </div>
    </m.div>
  );
};
