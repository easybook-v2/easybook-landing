import { AnimatePresence, m } from "motion/react";
import { STAGE_COPY, type Stage } from "./zoomTimeline";

/** 카드 아래 단계 설명. 단계가 바뀌면 위로 사라지고 아래에서 새로 떠오른다 */
export const StageCaption = ({ stage }: { stage: Stage }) => (
  <div className="relative z-10 h-20 w-full max-w-md text-center" aria-live="polite">
    <AnimatePresence mode="wait" initial={false}>
      <m.div
        key={stage}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.3 }}
      >
        <p className="font-semibold text-brand-deep">
          {stage + 1}. {STAGE_COPY[stage].title}
        </p>
        {STAGE_COPY[stage].body && (
          <p className="mt-1 text-sm text-muted-foreground">{STAGE_COPY[stage].body}</p>
        )}
      </m.div>
    </AnimatePresence>
  </div>
);
