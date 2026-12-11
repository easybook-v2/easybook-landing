import type { ReactNode } from "react";
import { LEVELS_DESC, LEVEL_LABEL } from "../../../constants";
import { SHEET_COUNT } from "./bookLayout";

type Props = {
  /** 지금 넘긴 장 수 */
  flipped: number;
  /** 고른 장 수로 이동 */
  onSelect: (count: number) => void;
};

/** 책 아래 레벨 목차: 지금 펼쳐진 레벨을 보여 주고, 누르면 그 장까지 한 장씩 넘긴다 */
export const LevelNav = ({ flipped, onSelect }: Props) => (
  <nav aria-label="레벨별 페이지 이동">
    <ol className="flex items-center gap-1.5 text-xs sm:gap-2">
      {LEVELS_DESC.map((level, index) => (
        <li key={level}>
          <LevelButton
            state={stateOf(index, flipped)}
            label={`레벨 ${level} ${LEVEL_LABEL[level]} 페이지로 이동`}
            onClick={() => onSelect(index)}
          >
            {index === flipped ? `레벨 ${level}` : level}
          </LevelButton>
        </li>
      ))}
      <li>
        <LevelButton
          state={flipped >= SHEET_COUNT ? "current" : "upcoming"}
          label="마지막 페이지로 이동"
          onClick={() => onSelect(SHEET_COUNT)}
        >
          끝
        </LevelButton>
      </li>
    </ol>
  </nav>
);

type ButtonState = "current" | "past" | "upcoming";

const stateOf = (index: number, flipped: number): ButtonState =>
  index === flipped ? "current" : index < flipped ? "past" : "upcoming";

const STATE_CLASS: Record<ButtonState, string> = {
  current: "bg-brand-deep text-white",
  past: "bg-brand-soft text-brand-deep hover:bg-brand-tint",
  upcoming: "bg-muted text-muted-foreground hover:bg-slate-line hover:text-foreground",
};

type ButtonProps = {
  state: ButtonState;
  label: string;
  onClick: () => void;
  children: ReactNode;
};

const LevelButton = ({ state, label, onClick, children }: ButtonProps) => (
  <button
    type="button"
    onClick={onClick}
    aria-current={state === "current" ? "step" : undefined}
    aria-label={label}
    className={`flex h-8 min-w-8 cursor-pointer items-center justify-center rounded-full px-2.5 font-medium transition-colors duration-300 ${STATE_CLASS[state]}`}
  >
    {children}
  </button>
);
