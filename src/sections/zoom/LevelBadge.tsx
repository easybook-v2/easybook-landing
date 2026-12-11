import { AnimatePresence, m } from "motion/react";
import { LEVEL_LABEL, type Level } from "../../constants";

/** 레벨 배지. 레벨이 바뀌면 숫자가 아래에서 위로 굴러 올라간다 */
export const LevelBadge = ({ level }: { level: Level }) => (
  <div className="inline-flex items-center gap-2 rounded-full bg-brand-deep px-4 py-1.5 text-sm text-white shadow-lg shadow-brand/30">
    <span>레벨</span>
    <span className="relative inline-flex h-5 w-3 overflow-hidden">
      <AnimatePresence mode="popLayout" initial={false}>
        <m.span
          key={level}
          className="absolute inset-0 text-center font-semibold"
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          {level}
        </m.span>
      </AnimatePresence>
    </span>
    <span className="text-white/80">· {LEVEL_LABEL[level]}</span>
  </div>
);
