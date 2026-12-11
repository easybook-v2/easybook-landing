import { m } from "motion/react";
import { LEVELS_DESC, LEVEL_LABEL, type Level } from "../../constants";

const SLIDE = { type: "spring", stiffness: 380, damping: 32 } as const;

/** 레벨 미터: 5~1 칸 위로 표시가 미끄러져 지금 레벨을 가리킨다 */
export const LevelMeter = ({ level }: { level: Level }) => (
  <div className="flex items-center justify-center gap-3">
    <div aria-hidden="true" className="flex rounded-full bg-muted p-1">
      {LEVELS_DESC.map((step) => {
        const isCurrent = step === level;
        return (
          <span key={step} className="relative flex size-8 items-center justify-center text-sm font-semibold">
            {isCurrent && (
              <m.span
                layoutId="zoom-level-thumb"
                transition={SLIDE}
                className="absolute inset-0 rounded-full bg-brand-deep shadow-md shadow-brand/30"
              />
            )}
            <span
              className={`relative transition-colors duration-300 ${isCurrent ? "text-white" : "text-muted-foreground"}`}
            >
              {step}
            </span>
          </span>
        );
      })}
    </div>
    <p className="w-24 text-sm font-medium text-brand-deep">
      <span className="sr-only">레벨 {level}, </span>
      {LEVEL_LABEL[level]}
    </p>
  </div>
);
