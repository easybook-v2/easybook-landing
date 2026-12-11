import { useMotionValue, useReducedMotion, useScroll, useSpring } from "motion/react";
import type { CSSProperties, PointerEvent } from "react";
import { StartButton } from "../../components";
import { BOOKS } from "../../constants";
import { FloatingCover, type CoverPlacement } from "./FloatingCover";

// 가운데 문구를 비워 두고 가장자리에 흩어 놓는다
const PLACEMENTS: readonly CoverPlacement[] = [
  { left: 4, top: 14, width: 118, depth: 0.9, tilt: 14 },
  { left: 16, top: 58, width: 96, depth: 0.55, tilt: -10 },
  { left: 2, top: 76, width: 84, depth: 0.35, tilt: 8, showOnMobile: true },
  { left: 80, top: 10, width: 108, depth: 0.75, tilt: -16, showOnMobile: true },
  { left: 88, top: 46, width: 92, depth: 0.45, tilt: 12 },
  { left: 72, top: 70, width: 124, depth: 1, tilt: -8 },
  { left: 28, top: 12, width: 72, depth: 0.25, tilt: 6 },
  { left: 62, top: 10, width: 70, depth: 0.2, tilt: -6 },
];

const POINTER_SPRING = { stiffness: 60, damping: 18, mass: 0.6 };

const riseDelay = (seconds: number) => ({ "--rise-delay": `${seconds}s` }) as CSSProperties;

export const Hero = () => {
  const shouldReduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const pointerX = useSpring(rawX, POINTER_SPRING);
  const pointerY = useSpring(rawY, POINTER_SPRING);
  // 움직임 줄이기면 표지를 제자리에 둔다
  const stillScroll = useMotionValue(0);

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (shouldReduceMotion || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    rawX.set((event.clientX - rect.left) / rect.width - 0.5);
    rawY.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      onPointerMove={handlePointerMove}
      className="relative isolate flex min-h-[100svh] items-center justify-center overflow-hidden px-5 pt-14"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_50%_35%,var(--color-brand-tint)_0%,white_62%)]"
      />
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-[38%] -z-10 size-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/10 blur-3xl"
      />

      <div className="absolute inset-0 -z-10">
        {PLACEMENTS.map((placement, index) => (
          <FloatingCover
            key={BOOKS[index].title}
            book={BOOKS[index]}
            placement={placement}
            index={index}
            pointerX={pointerX}
            pointerY={pointerY}
            scrollY={shouldReduceMotion ? stillScroll : scrollY}
          />
        ))}
      </div>

      <div className="relative max-w-3xl text-center">
        <p
          className="animate-rise inline-flex items-center gap-2 rounded-full border border-brand/25 bg-white/80 px-4 py-1.5 text-sm text-brand-deep backdrop-blur"
          style={riseDelay(0)}
        >
          <span aria-hidden="true" className="size-1.5 rounded-full bg-brand" />
          수준별 맞춤 독서 · easybook
        </p>
        <h1
          id="hero-title"
          className="font-hsjandari mt-6 text-[2.15rem] leading-[1.2] sm:text-6xl md:text-7xl"
        >
          <span className="animate-rise block" style={riseDelay(0.1)}>
            내 수준에 맞게,
          </span>
          <span className="animate-rise block" style={riseDelay(0.22)}>
            한 장씩 <span className="text-brand-text">쉬워지는</span> 독서
          </span>
        </h1>
        <p
          className="animate-rise mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
          style={riseDelay(0.36)}
        >
          단어 하나가 장벽이 되지 않도록. 어려운 원문을 내 읽기 레벨에 맞는 문장으로 바꿔
          읽어요.
        </p>
        <div
          className="animate-rise mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
          style={riseDelay(0.48)}
        >
          <StartButton size="lg" />
          <a
            href="#flip"
            className="rounded-[var(--radius)] px-5 py-3 text-base text-brand-deep underline-offset-4 hover:underline"
          >
            어떻게 쉬워지는지 보기
          </a>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="absolute bottom-7 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-xs text-muted-foreground"
      >
        <span className="flex h-9 w-6 justify-center rounded-full border-2 border-brand/40 pt-1.5">
          <span className="animate-scroll-dot size-1.5 rounded-full bg-brand" />
        </span>
        스크롤해서 책장을 넘겨 보세요
      </div>
    </section>
  );
};
