import { AnimatePresence, m } from "motion/react";
import type { ReactNode } from "react";
import {
  POEM_CONTINUATION,
  SENTENCE_TOKENS,
  changesBetween,
  type Level,
} from "../../constants";
import type { Stage } from "./zoomTimeline";

type Props = { stage: Stage; level: Level };

/** 카드 아래 칸: 지금 단계에서 무슨 일이 일어났는지 보여 준다 */
export const InsightPanel = ({ stage, level }: Props) => (
  <div className="min-h-[7.5rem] border-t border-border bg-brand-tint/50 px-5 py-4 sm:px-8">
    <AnimatePresence mode="wait" initial={false}>
      <m.div
        key={stage === 2 || stage === 3 ? `change-${level}` : `stage-${stage}`}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.25 }}
      >
        <StageInsight stage={stage} level={level} />
      </m.div>
    </AnimatePresence>
  </div>
);

const StageInsight = ({ stage, level }: Props) => {
  if (stage === 0) {
    return (
      <Insight title="원문">
        <p className="text-sm text-muted-foreground">책에 실린 그대로의 문장이에요.</p>
      </Insight>
    );
  }
  if (stage === 1) {
    const hardWords = SENTENCE_TOKENS.filter((token) => token.hard);
    return (
      <Insight title={`어려운 표현 ${hardWords.length}개를 찾았어요`}>
        <ChipList>
          {hardWords.map((token) => (
            <Chip key={token.id}>{token.levels[5]}</Chip>
          ))}
        </ChipList>
      </Insight>
    );
  }
  if (stage === 4) {
    return (
      <Insight title="✓ 저장됨 · 이어지는 원문">
        <p className="font-hsjandari text-base leading-relaxed text-muted-foreground">
          {POEM_CONTINUATION.join(" ")}
        </p>
      </Insight>
    );
  }
  return (
    <Insight title={`레벨 5 → ${level} 에서 바뀐 표현`}>
      <ChipList>
        {changesBetween(5, level).map((change) => (
          <Chip key={change.id}>
            <span className="text-muted-foreground line-through decoration-brand/50">{change.before}</span>
            <span aria-hidden="true" className="mx-1.5 text-brand">
              →
            </span>
            <span className="sr-only">에서</span>
            <span className="text-brand-deep">{change.after}</span>
          </Chip>
        ))}
      </ChipList>
    </Insight>
  );
};

const Insight = ({ title, children }: { title: string; children: ReactNode }) => (
  <div>
    <p className="text-xs font-semibold tracking-wide text-brand-deep">{title}</p>
    <div className="mt-2.5">{children}</div>
  </div>
);

const ChipList = ({ children }: { children: ReactNode }) => (
  <ul className="flex flex-wrap gap-2">{children}</ul>
);

const Chip = ({ children }: { children: ReactNode }) => (
  <li className="font-hsjandari rounded-lg border border-brand/20 bg-white px-3 py-1.5 text-[15px]">
    {children}
  </li>
);
