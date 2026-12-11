// 책 면에 공통으로 붙는 장식: 머리글, 쪽 번호, 난이도 막대
import type { ReactNode } from "react";
import type { Level } from "../../../constants";
import type { PageSide } from "./BookPage";

/** 면 안쪽 여백. 모든 본문 면이 같은 여백을 쓴다 */
export const PAGE_PADDING = "px-7 py-5 sm:px-9 sm:py-6";

/** 머리글: 면 위쪽 가운데의 작은 제목과 가는 줄 */
export const RunningHead = ({ children }: { children: ReactNode }) => (
  <p className="border-b border-[#e9e2d2] pb-2 text-center text-[11px] tracking-[0.2em] text-muted-foreground">
    {children}
  </p>
);

/** 쪽 번호: 오른쪽 면은 오른쪽 아래, 왼쪽 면은 왼쪽 아래 */
export const Folio = ({ number, side }: { number: number; side: PageSide }) => (
  <span className={`text-xs tabular-nums text-muted-foreground ${side === "right" ? "ml-auto" : ""}`}>
    {number}
  </span>
);

/** 난이도 막대: 레벨이 높을수록(원문에 가까울수록) 많이 찬다 */
export const LevelBars = ({ level }: { level: Level }) => (
  <span aria-hidden="true" className="flex items-end gap-0.5">
    {[1, 2, 3, 4, 5].map((bar) => (
      <span
        key={bar}
        className={`w-1.5 rounded-sm ${bar <= level ? "bg-brand" : "bg-slate-line"}`}
        style={{ height: 4 + bar * 2.5 }}
      />
    ))}
  </span>
);
