import { AnimatePresence, LayoutGroup, m } from "motion/react";
import { SENTENCE_TOKENS, type Level } from "../../constants";
import type { Stage } from "./zoomTimeline";

type Props = {
  level: Level;
  stage: Stage;
};

const WORD_STAGGER = 0.07;
const SWAP = { duration: 0.45, ease: [0.22, 1, 0.36, 1] } as const;

/**
 * 단어 토큰으로 나눈 문장. 레벨이 바뀌면 바뀐 단어만 위로 흩어지고 새 단어가 아래에서 올라온다.
 * 단어 폭이 달라지는 것은 layout 애니메이션으로 부드럽게 맞춘다.
 */
export const ConvertSentence = ({ level, stage }: Props) => (
  <LayoutGroup>
    <p className="font-hsjandari flex min-h-[3.4em] flex-wrap items-center justify-center gap-x-[0.32em] gap-y-1 text-center text-[1.65rem] leading-[1.5] sm:text-4xl">
      {SENTENCE_TOKENS.map((token, index) => {
        const text = token.levels[level];
        const isAnalyzing = stage === 1 && token.hard;
        const isChanged = text !== token.levels[5];
        return (
          <m.span key={token.id} layout="position" transition={SWAP} className="relative inline-block whitespace-nowrap">
            <AnimatePresence mode="popLayout" initial={false}>
              <m.span
                key={text}
                className={`inline-block transition-colors duration-500 ${
                  isChanged ? "text-brand-deep" : ""
                }`}
                initial={{ y: "0.9em", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: "-0.9em", opacity: 0 }}
                transition={{ ...SWAP, delay: index * WORD_STAGGER }}
              >
                {text}
              </m.span>
            </AnimatePresence>
            <HardWordMark isActive={isAnalyzing ?? false} />
          </m.span>
        );
      })}
    </p>
  </LayoutGroup>
);

/** 단어 분석 단계: 형광 바탕이 켜지고 밑줄이 왼쪽에서 오른쪽으로 그어진다 */
const HardWordMark = ({ isActive }: { isActive: boolean }) => (
  <>
    <m.span
      aria-hidden="true"
      className="absolute inset-x-[-0.12em] inset-y-[0.12em] -z-10 rounded-md bg-brand-soft"
      initial={false}
      animate={{ opacity: isActive ? 1 : 0 }}
      transition={{ duration: 0.35 }}
    />
    <m.span
      aria-hidden="true"
      className="absolute inset-x-0 bottom-[0.08em] h-[3px] origin-left rounded-full bg-brand"
      initial={false}
      animate={{ scaleX: isActive ? 1 : 0 }}
      transition={{ duration: 0.55, ease: [0.65, 0, 0.35, 1] }}
    />
  </>
);
