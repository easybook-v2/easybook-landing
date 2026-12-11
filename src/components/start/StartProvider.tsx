import { useCallback, useMemo, useRef, type ReactNode } from "react";
import { APP_URL } from "../../constants";
import { isMobileViewport } from "../../lib";
import { MobileOnlyDialog } from "./MobileOnlyDialog";
import { StartContext } from "./startContext";

/**
 * 랜딩의 모든 "지금 읽어보기" 버튼이 쓰는 공통 시작 동작.
 * 누른 순간의 화면 너비로 판단해서, 모바일이면 앱으로 보내고 넓은 화면이면 모바일 전용 안내를 연다.
 */
export const StartProvider = ({ children }: { children: ReactNode }) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const start = useCallback((trigger: HTMLElement | null) => {
    if (isMobileViewport()) {
      window.location.assign(APP_URL);
      return;
    }
    triggerRef.current = trigger;
    dialogRef.current?.showModal();
  }, []);

  const handleClose = useCallback(() => {
    triggerRef.current?.focus();
    triggerRef.current = null;
  }, []);

  const value = useMemo(() => ({ start }), [start]);

  return (
    <StartContext.Provider value={value}>
      {children}
      <MobileOnlyDialog ref={dialogRef} onClose={handleClose} />
    </StartContext.Provider>
  );
};
