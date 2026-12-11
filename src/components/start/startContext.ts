import { createContext, useContext } from "react";

export type StartContextValue = {
  /** 시작 버튼 공통 동작. trigger 는 안내를 닫았을 때 포커스를 돌려줄 버튼이다 */
  start: (trigger: HTMLElement | null) => void;
};

export const StartContext = createContext<StartContextValue | null>(null);

export const useStart = (): StartContextValue => {
  const value = useContext(StartContext);
  if (!value) throw new Error("useStart 는 StartProvider 안에서만 쓸 수 있다");
  return value;
};
