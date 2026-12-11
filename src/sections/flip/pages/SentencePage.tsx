import { LEVEL_LABEL, SENTENCE_TOKENS, SOURCE, type Level } from "../../../constants";
import { Folio, LevelBars, PAGE_PADDING, RunningHead } from "./PageChrome";

const CHANGED_WORD =
  "rounded-sm bg-brand-soft/60 text-brand-deep underline decoration-brand decoration-2 underline-offset-[6px]";

/** 오른쪽 면: 그 레벨의 문장. 바로 앞 레벨에서 바뀐 표현은 민트 밑줄로 짚는다 */
export const SentencePage = ({ level, pageNumber }: { level: Level; pageNumber: number }) => (
  <div className={`flex h-full flex-col ${PAGE_PADDING}`}>
    <RunningHead>
      「{SOURCE.title}」 {SOURCE.author}
    </RunningHead>
    <span className="mt-4 inline-flex items-center gap-2 self-start rounded-full bg-brand-tint px-3 py-1 text-xs font-medium text-brand-deep">
      <LevelBars level={level} />
      레벨 {level} · {LEVEL_LABEL[level]}
    </span>

    <LeveledSentence level={level} />

    <div className="flex items-center gap-3 text-xs text-muted-foreground">
      {level === 5 && <span>스크롤하거나 아래 레벨을 눌러 넘겨요 →</span>}
      <Folio number={pageNumber} side="right" />
    </div>
  </div>
);

const LeveledSentence = ({ level }: { level: Level }) => {
  const previous = level < 5 ? ((level + 1) as Level) : null;
  return (
    <p className="font-hsjandari my-auto text-[1.7rem] leading-[1.6] sm:text-3xl">
      {SENTENCE_TOKENS.map((token) => {
        const text = token.levels[level];
        const isChanged = previous !== null && token.levels[previous] !== text;
        return (
          <span key={token.id}>
            <span className={isChanged ? CHANGED_WORD : ""}>{text}</span>{" "}
          </span>
        );
      })}
    </p>
  );
};
