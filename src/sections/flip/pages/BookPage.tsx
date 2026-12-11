import { forwardRef, type ReactNode } from "react";

export type PageSide = "left" | "right";

/**
 * 책 한 면의 껍데기. 넘김 라이브러리가 ref 로 DOM 을 받아 위치와 접힘을 직접 그리므로 ref 를 그대로 넘긴다.
 * 왼쪽 면은 오른쪽 끝, 오른쪽 면은 왼쪽 끝(책등 쪽)에 그늘이 진다
 */
export const BookPage = forwardRef<HTMLDivElement, { side: PageSide; children: ReactNode }>(
  ({ side, children }, ref) => (
    <div ref={ref} className={`${side === "left" ? "paper-back" : "paper"} overflow-hidden`}>
      <div className="h-full">{children}</div>
    </div>
  ),
);
BookPage.displayName = "BookPage";
