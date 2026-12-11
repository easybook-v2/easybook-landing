import { m, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { Reveal } from "../../components";
import { interpolate } from "../../lib";

// 이상 「날개」(공개 도메인)의 한 문장. 어려운 단어는 hard 로 표시해 민트로 짚는다
const QUOTE: readonly { text: string; hard?: boolean }[] = [
  { text: "육신이", hard: true },
  { text: "흐느적흐느적하도록", hard: true },
  { text: "피로했을" },
  { text: "때만" },
  { text: "정신이" },
  { text: "은화처럼", hard: true },
  { text: "맑소." },
];

const DIM_OPACITY = 0.12;

/** 문제 제기: 흐릿하던 원문이 스크롤을 따라 한 단어씩 선명해진다 */
export const Problem = () => {
  const quoteRef = useRef<HTMLParagraphElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: quoteRef,
    offset: ["start 0.85", "end 0.45"],
  });

  return (
    <section aria-labelledby="problem-title" className="px-5 py-28 md:py-40">
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <p className="text-sm font-semibold tracking-widest text-brand-deep">PROBLEM</p>
          <h2 id="problem-title" className="font-hsjandari mt-3 text-3xl sm:text-4xl">
            원문은 아름답지만, 어렵습니다
          </h2>
        </Reveal>

        <figure className="mt-12">
          <p
            ref={quoteRef}
            className="font-hsjandari text-[2rem] leading-[1.45] sm:text-5xl md:text-6xl"
          >
            {QUOTE.map((word, index) => (
              <Word
                key={word.text}
                text={word.text}
                isHard={word.hard}
                progress={scrollYProgress}
                range={[index / QUOTE.length, (index + 1) / QUOTE.length]}
                isStatic={shouldReduceMotion ?? false}
              />
            ))}
          </p>
          <figcaption className="mt-5 text-sm text-muted-foreground">— 이상, 「날개」</figcaption>
        </figure>

        <Reveal className="mt-14 max-w-xl" delay={0.1}>
          <p className="text-lg leading-relaxed text-muted-foreground md:text-xl">
            '육신', '은화' 같은 낯선 단어 하나에 막혀 책장을 덮게 되죠.{" "}
            <strong className="font-semibold text-foreground">
              easybook은 문장의 뜻은 지키고, 단어의 문턱만 낮춥니다.
            </strong>
          </p>
        </Reveal>
      </div>
    </section>
  );
};

type WordProps = {
  text: string;
  isHard?: boolean;
  progress: MotionValue<number>;
  range: [number, number];
  isStatic: boolean;
};

const Word = ({ text, isHard, progress, range, isStatic }: WordProps) => {
  const opacity = useTransform(progress, interpolate(range, [DIM_OPACITY, 1]));
  const colorClass = isHard ? "text-brand-text" : "";
  return (
    <>
      <m.span className={colorClass} style={isStatic ? undefined : { opacity }}>
        {text}
      </m.span>{" "}
    </>
  );
};
