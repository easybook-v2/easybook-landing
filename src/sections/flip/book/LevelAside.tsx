// 펼친 책 양옆 안내 (아주 넓은 화면): 왼쪽은 지금 레벨, 오른쪽은 원문에서 바뀐 정도
import { AnimatePresence, m } from "motion/react";
import type { ReactNode } from "react";
import {
  LEVELS_DESC,
  LEVEL_HINT,
  LEVEL_LABEL,
  SENTENCE_TOKENS,
  changesBetween,
  type Level,
} from "../../../constants";
import { SHEET_COUNT } from "./bookLayout";

const ROLL = { duration: 0.4, ease: [0.22, 1, 0.36, 1] } as const;

/** 넘긴 장 수로 지금 펼쳐진 레벨. 다 넘겼으면 null */
const levelOf = (flipped: number): Level | null =>
  flipped >= SHEET_COUNT ? null : LEVELS_DESC[flipped];

/** 바뀌는 값을 아래에서 위로 굴려 보여 준다 */
const Rolling = ({ value, children }: { value: string | number; children: ReactNode }) => (
  <span className="relative inline-grid overflow-hidden">
    <AnimatePresence mode="popLayout" initial={false}>
      <m.span
        key={value}
        className="col-start-1 row-start-1"
        initial={{ y: "70%", opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: "-70%", opacity: 0 }}
        transition={ROLL}
      >
        {children}
      </m.span>
    </AnimatePresence>
  </span>
);

/** 왼쪽: 큰 레벨 숫자와 그 레벨이 어떻게 읽히는지 */
export const LevelDial = ({ flipped }: { flipped: number }) => {
  const level = levelOf(flipped);
  return (
    <aside aria-hidden="true" className="hidden w-48 flex-col items-end text-right xl:flex">
      <p className="text-xs font-semibold tracking-[0.3em] text-brand-deep">LEVEL</p>
      <p className="font-hsjandari mt-1 text-[7rem] leading-none text-brand-text">
        <Rolling value={level ?? "done"}>{level ?? "✓"}</Rolling>
      </p>
      <p className="mt-3 font-semibold text-foreground">
        <Rolling value={level ?? "done"}>{level ? LEVEL_LABEL[level] : "다 넘겼어요"}</Rolling>
      </p>
      <p className="mt-1 text-sm text-muted-foreground">
        <Rolling value={level ?? "done"}>{level ? LEVEL_HINT[level] : "이제 내 레벨로 읽어 봐요"}</Rolling>
      </p>
    </aside>
  );
};

/** 오른쪽: 원문과 견줘 바뀐 표현 수와 막대 */
export const ChangeMeter = ({ flipped }: { flipped: number }) => {
  const level = levelOf(flipped) ?? 1;
  const changed = changesBetween(5, level).length;
  const total = SENTENCE_TOKENS.length;
  return (
    <aside aria-hidden="true" className="hidden w-48 flex-col xl:flex">
      <p className="text-xs font-semibold tracking-[0.3em] text-brand-deep">CHANGED</p>
      <p className="font-hsjandari mt-1 flex items-baseline text-[7rem] leading-none text-foreground/85">
        <Rolling value={changed}>{changed}</Rolling>
        <span className="ml-1 text-4xl text-muted-foreground">/{total}</span>
      </p>
      <p className="mt-3 font-semibold text-foreground">원문에서 바뀐 표현</p>
      <p className="mt-1 text-sm text-muted-foreground">
        <Rolling value={changed}>{changed === 0 ? "아직 그대로예요" : `표현 ${total}개 중 ${changed}개`}</Rolling>
      </p>
      <div className="mt-4 flex gap-1">
        {SENTENCE_TOKENS.map((token, index) => (
          <span
            key={token.id}
            className={`h-1.5 flex-1 rounded-full transition-colors duration-500 ${
              index < changed ? "bg-brand" : "bg-slate-line"
            }`}
          />
        ))}
      </div>
    </aside>
  );
};
