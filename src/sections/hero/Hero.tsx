import { BOOKS } from "../../constants";
import { FloatingCover, type CoverPlacement } from "./FloatingCover";
import { HeroCopy } from "./HeroCopy";
import { useHeroParallax } from "./useHeroParallax";

// 가운데 문구를 비워 두고 가장자리에 흩어 놓는다 (left/top 은 %, width 는 px)
const PLACEMENTS: readonly CoverPlacement[] = [
  { left: 4, top: 14, width: 118, depth: 0.9, tilt: 14 },
  { left: 16, top: 58, width: 96, depth: 0.55, tilt: -10 },
  // 좁은 화면에서는 문구·버튼과 겹치지 않게 작게 줄여 화면 안쪽 모서리에 둔다
  { left: 2, top: 76, width: 84, depth: 0.35, tilt: 8, mobile: { left: 4, top: 84, width: 52 } },
  { left: 80, top: 10, width: 108, depth: 0.75, tilt: -16, mobile: { left: 78, top: 11, width: 60 } },
  { left: 88, top: 46, width: 92, depth: 0.45, tilt: 12 },
  { left: 72, top: 70, width: 124, depth: 1, tilt: -8 },
  { left: 28, top: 12, width: 72, depth: 0.25, tilt: 6 },
  { left: 62, top: 10, width: 70, depth: 0.2, tilt: -6 },
];

/** 첫 화면: 떠다니는 표지 위에 핵심 문구와 시작 버튼 */
export const Hero = () => {
  const { pointerX, pointerY, scrollY, onPointerMove } = useHeroParallax();

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      onPointerMove={onPointerMove}
      className="relative isolate flex min-h-[100svh] items-center justify-center overflow-hidden px-5 pt-14"
    >
      <HeroBackground />
      <div className="absolute inset-0 -z-10">
        {PLACEMENTS.map((placement, index) => (
          <FloatingCover
            key={BOOKS[index].title}
            book={BOOKS[index]}
            placement={placement}
            index={index}
            pointerX={pointerX}
            pointerY={pointerY}
            scrollY={scrollY}
          />
        ))}
      </div>
      <HeroCopy />
      <ScrollHint />
    </section>
  );
};

const HeroBackground = () => (
  <>
    <div
      aria-hidden="true"
      className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_50%_35%,var(--color-brand-tint)_0%,white_62%)]"
    />
    <div
      aria-hidden="true"
      className="absolute left-1/2 top-[38%] -z-10 size-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/10 blur-3xl"
    />
  </>
);

const ScrollHint = () => (
  <div
    aria-hidden="true"
    className="absolute bottom-7 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-xs text-muted-foreground"
  >
    <span className="flex h-9 w-6 justify-center rounded-full border-2 border-brand/40 pt-1.5">
      <span className="animate-scroll-dot size-1.5 rounded-full bg-brand" />
    </span>
    스크롤해서 책장을 넘겨 보세요
  </div>
);
