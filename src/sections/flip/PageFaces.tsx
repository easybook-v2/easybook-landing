import { ExampleBadge, StartButton } from "../../components";
import {
  LEVEL_LABEL,
  SENTENCE_TOKENS,
  SOURCE,
  changesBetween,
  sentenceAt,
  type Level,
} from "../../constants";

/** 난이도 막대: 레벨이 높을수록(원문에 가까울수록) 많이 찬다 */
const LevelBars = ({ level }: { level: Level }) => (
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

/** 앞면: 그 레벨의 문장. 바로 앞 레벨에서 바뀐 표현은 민트 밑줄로 짚는다 */
export const SentencePage = ({ level, pageNumber }: { level: Level; pageNumber: number }) => {
  const previous = level < 5 ? ((level + 1) as Level) : null;
  return (
    <div className="flex h-full flex-col p-6 sm:p-8">
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-2 rounded-full bg-brand-tint px-3 py-1 font-medium text-brand-deep">
          <LevelBars level={level} />
          레벨 {level} · {LEVEL_LABEL[level]}
        </span>
        <span>{pageNumber}</span>
      </div>

      <p className="font-hsjandari my-auto text-[1.7rem] leading-[1.6] sm:text-3xl">
        {SENTENCE_TOKENS.map((token) => {
          const text = token.levels[level];
          const isChanged = previous !== null && token.levels[previous] !== text;
          return (
            <span key={token.id}>
              <span
                className={
                  isChanged
                    ? "rounded-sm bg-brand-soft/60 text-brand-deep underline decoration-brand decoration-2 underline-offset-[6px]"
                    : ""
                }
              >
                {text}
              </span>{" "}
            </span>
          );
        })}
      </p>

      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>
          「{SOURCE.title}」 {SOURCE.author}
        </span>
        {level === 5 && <span>스크롤하면 넘어가요 →</span>}
      </div>
    </div>
  );
};

/** 뒷면(펼치면 왼쪽): 다음 레벨로 넘어가며 바뀐 표현 메모 */
export const ChangeNotePage = ({ from, to }: { from: Level; to: Level | null }) => {
  if (to === null) {
    return (
      <div className="flex h-full flex-col justify-center gap-4 p-6 sm:p-8">
        <p className="text-xs font-semibold tracking-widest text-brand-deep">레벨 5 → 1</p>
        <p className="font-hsjandari text-xl leading-relaxed text-muted-foreground line-through decoration-brand/40">
          {sentenceAt(5)}
        </p>
        <p className="font-hsjandari text-2xl leading-relaxed">{sentenceAt(1)}</p>
        <p className="text-sm text-muted-foreground">뜻은 그대로, 말만 쉬워졌어요.</p>
      </div>
    );
  }
  const changes = changesBetween(from, to);
  return (
    <div className="flex h-full flex-col justify-center p-6 sm:p-8">
      <p className="text-xs font-semibold tracking-widest text-brand-deep">
        레벨 {from} → {to} 에서 바뀐 표현
      </p>
      <ul className="mt-5 space-y-4">
        {changes.map((change) => (
          <li key={change.id} className="font-hsjandari text-lg leading-snug">
            <span className="text-muted-foreground line-through decoration-brand/50">
              {change.before}
            </span>
            <span aria-hidden="true" className="mx-2 text-brand">
              →
            </span>
            <span className="sr-only">에서</span>
            <span className="text-brand-deep">{change.after}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

/** 넓은 화면에서 책을 펼치면 왼쪽에 먼저 보이는 속표지 */
export const TitlePage = () => (
  <div className="paper-back flex h-full flex-col justify-between rounded-l-[var(--radius)] p-6 shadow-[0_10px_30px_-12px_rgb(15_60_55/0.35)] sm:p-8">
    <ExampleBadge className="self-start" />
    <div>
      <p className="font-hsjandari text-4xl">{SOURCE.title}</p>
      <p className="mt-2 text-muted-foreground">{SOURCE.author}</p>
    </div>
    <p className="text-sm leading-relaxed text-muted-foreground">
      한 장 넘길 때마다
      <br />
      같은 문장이 한 단계씩 쉬워져요.
    </p>
  </div>
);

/** 책 맨 아래 장: 모두 넘기면 나오는 시작 페이지 */
export const StartPage = () => (
  <div className="paper flex h-full flex-col items-center justify-center gap-6 rounded-r-[var(--radius)] p-6 text-center shadow-[0_10px_30px_-12px_rgb(15_60_55/0.35)] sm:p-8">
    <p className="font-hsjandari text-[1.7rem] leading-snug sm:text-3xl">
      이제 내 레벨로
      <br />
      읽어 볼까요?
    </p>
    <p className="text-sm text-muted-foreground">레벨 테스트로 나에게 맞는 난이도를 찾아 드려요.</p>
    <StartButton />
  </div>
);
