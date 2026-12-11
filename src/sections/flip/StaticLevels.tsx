import { ExampleBadge, StartButton } from "../../components";
import { LEVELS_DESC, LEVEL_LABEL, SOURCE, sentenceAt } from "../../constants";

/** 움직임 줄이기 설정용: 책장 대신 레벨별 문장을 나란히 읽을 수 있게 보여 준다 */
export const StaticLevels = () => (
  <div className="mx-auto max-w-3xl px-5 py-24">
    <div className="flex items-center justify-between">
      <p className="text-sm text-muted-foreground">
        「{SOURCE.title}」 {SOURCE.author}
      </p>
      <ExampleBadge />
    </div>
    <ol className="mt-6 space-y-3">
      {LEVELS_DESC.map((level) => (
        <li key={level} className="paper rounded-[var(--radius)] border border-border p-5">
          <p className="text-xs font-semibold text-brand-deep">
            레벨 {level} · {LEVEL_LABEL[level]}
          </p>
          <p className="font-hsjandari mt-2 text-xl leading-relaxed sm:text-2xl">
            {sentenceAt(level)}
          </p>
        </li>
      ))}
    </ol>
    <div className="mt-10 text-center">
      <StartButton />
    </div>
  </div>
);
