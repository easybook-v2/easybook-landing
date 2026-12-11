import type { CSSProperties } from "react";
import { StartButton } from "../../components";

/** 글자가 차례로 떠오르도록 줄마다 지연을 준다 (index.css 의 animate-rise) */
const riseDelay = (seconds: number) => ({ "--rise-delay": `${seconds}s` }) as CSSProperties;

/** 첫 화면 가운데 문구와 시작 버튼 */
export const HeroCopy = () => (
  <div className="relative max-w-3xl text-center">
    <h1 id="hero-title" className="font-hsjandari text-[2.15rem] leading-[1.2] sm:text-6xl md:text-7xl">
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
      단어 하나가 장벽이 되지 않도록. 어려운 원문을 내 읽기 레벨에 맞는 문장으로 바꿔 읽어요.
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
);
