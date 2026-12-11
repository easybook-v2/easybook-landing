import { m } from "motion/react";
import { PIPELINE_STEPS, type Stage } from "./zoomTimeline";

const SAVE_STEP_INDEX = 3;

/** 변환 파이프라인. 진행에 맞춰 칸이 차례로 켜지고, "저장"에는 도장이 찍힌다 */
export const Pipeline = ({ stage }: { stage: Stage }) => (
  <ol aria-label="변환 과정" className="flex flex-wrap items-center justify-center gap-x-1.5 gap-y-2">
    {PIPELINE_STEPS.map((step, index) => {
      const isOn = stage >= step.from;
      const isCurrent = stage === step.from;
      return (
        <li key={step.label} className="flex items-center gap-1.5">
          {index > 0 && (
            <span
              aria-hidden="true"
              className={`hidden h-px w-6 transition-colors duration-500 sm:block ${isOn ? "bg-brand" : "bg-slate-line"}`}
            />
          )}
          <span
            aria-current={isCurrent ? "step" : undefined}
            className={`relative rounded-full border px-2.5 py-1 text-[11px] transition-colors duration-500 sm:px-3.5 sm:text-sm ${
              isCurrent
                ? "border-brand-deep bg-brand-deep text-white"
                : isOn
                  ? "border-brand/40 bg-brand-tint text-brand-deep"
                  : "border-border bg-white text-muted-foreground"
            }`}
          >
            {step.label}
            {index === SAVE_STEP_INDEX && <SaveStamp isOn={isOn} />}
          </span>
        </li>
      );
    })}
  </ol>
);

const SaveStamp = ({ isOn }: { isOn: boolean }) => (
  <m.span
    aria-hidden="true"
    className="absolute -right-2 -top-2.5 flex size-5 items-center justify-center rounded-full bg-brand-deep text-[11px] text-white shadow"
    initial={false}
    animate={isOn ? { scale: 1, opacity: 1, rotate: 0 } : { scale: 2.2, opacity: 0, rotate: -25 }}
    transition={{ type: "spring", stiffness: 420, damping: 16 }}
  >
    ✓
  </m.span>
);
