import { m, type MotionValue } from "motion/react";
import { ExampleBadge } from "../../components";
import { SOURCE, type Level } from "../../constants";
import { ConvertSentence } from "./ConvertSentence";
import { InsightPanel } from "./InsightPanel";
import { LevelMeter } from "./LevelMeter";
import type { Stage } from "./zoomTimeline";

type Props = {
  stage: Stage;
  level: Level;
  /** 스크롤에 묶인 확대·떠오름·나타남 */
  motionStyle: { scale: MotionValue<number>; y: MotionValue<number>; opacity: MotionValue<number> };
};

/** 확대되는 변환 카드: 머리글, 레벨 미터, 문장, 단계별 설명 칸 */
export const ConvertCard = ({ stage, level, motionStyle }: Props) => (
  <m.div
    style={motionStyle}
    className="relative overflow-hidden rounded-3xl border border-border bg-white shadow-[0_30px_70px_-30px_rgb(15_60_55/0.45)] will-change-transform"
  >
    <header className="flex items-center justify-between border-b border-border px-5 py-3 sm:px-8">
      <p className="text-xs tracking-wide text-muted-foreground">
        「{SOURCE.title}」 {SOURCE.author}
      </p>
      <ExampleBadge />
    </header>

    <div className="px-5 py-7 sm:px-10 sm:py-8">
      <LevelMeter level={level} />
      <div className="mt-6">
        <ConvertSentence level={level} stage={stage} />
      </div>
    </div>

    <InsightPanel stage={stage} level={level} />
  </m.div>
);
