import type { ReactNode } from "react";
import { useStart } from "./startContext";

type Variant = "solid" | "light" | "outline";
type Size = "md" | "lg";

const VARIANT_CLASS: Record<Variant, string> = {
  solid: "bg-brand-deep text-white shadow-lg shadow-brand/25 hover:bg-brand-darker",
  light: "bg-white text-brand-deep shadow-lg shadow-black/10 hover:bg-brand-tint",
  outline: "border border-brand/40 bg-white/70 text-brand-deep hover:bg-brand-tint",
};

const SIZE_CLASS: Record<Size, string> = {
  md: "px-5 py-2.5 text-sm",
  lg: "px-8 py-4 text-lg",
};

type Props = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children?: ReactNode;
};

/** 모든 "지금 읽어보기" 버튼. 동작은 StartProvider 의 공통 핸들러 하나를 쓴다 */
export const StartButton = ({ variant = "solid", size = "md", className = "", children }: Props) => {
  const { start } = useStart();
  return (
    <button
      type="button"
      onClick={(event) => start(event.currentTarget)}
      className={`inline-flex items-center justify-center gap-2 rounded-[var(--radius)] font-medium transition-[background-color,transform] duration-200 active:scale-[0.97] ${VARIANT_CLASS[variant]} ${SIZE_CLASS[size]} ${className}`}
    >
      {children ?? "지금 읽어보기"}
      <span aria-hidden="true">→</span>
    </button>
  );
};
