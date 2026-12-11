import { forwardRef, type ReactNode } from "react";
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

/**
 * 책 한 면. 넘김 라이브러리가 ref 로 DOM 을 받아 위치와 접힘을 직접 그리므로 ref 를 그대로 넘긴다.
 * 왼쪽 면은 오른쪽 끝, 오른쪽 면은 왼쪽 끝(책등 쪽)에 그늘이 진다
 */
export const BookPage = forwardRef<HTMLDivElement, { side: "left" | "right"; children: ReactNode }>(
  ({ side, children }, ref) => (
    <div ref={ref} className={`${side === "left" ? "paper-back" : "paper"} overflow-hidden`}>
      <div className="h-full">{children}</div>
    </div>
  ),
);
BookPage.displayName = "BookPage";

/** 책 머리글: 면 위쪽 가운데의 작은 제목과 가는 줄 */
const RunningHead = ({ children }: { children: ReactNode }) => (
  <p className="border-b border-[#e9e2d2] pb-2 text-center text-[11px] tracking-[0.2em] text-muted-foreground">
    {children}
  </p>
);

/** 쪽 번호: 오른쪽 면은 오른쪽 아래, 왼쪽 면은 왼쪽 아래 */
const Folio = ({ number, side }: { number: number; side: "left" | "right" }) => (
  <span className={`text-xs tabular-nums text-muted-foreground ${side === "right" ? "ml-auto" : ""}`}>
    {number}
  </span>
);

/** 앞면: 그 레벨의 문장. 바로 앞 레벨에서 바뀐 표현은 민트 밑줄로 짚는다 */
export const SentencePage = ({ level, pageNumber }: { level: Level; pageNumber: number }) => {
  const previous = level < 5 ? ((level + 1) as Level) : null;
  return (
    <div className="flex h-full flex-col px-7 py-5 sm:px-9 sm:py-6">
      <RunningHead>
        「{SOURCE.title}」 {SOURCE.author}
      </RunningHead>
      <span className="mt-4 inline-flex items-center gap-2 self-start rounded-full bg-brand-tint px-3 py-1 text-xs font-medium text-brand-deep">
        <LevelBars level={level} />
        레벨 {level} · {LEVEL_LABEL[level]}
      </span>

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

      <div className="flex items-center gap-3 text-xs text-muted-foreground">
        {level === 5 && <span>스크롤하거나 아래 레벨을 눌러 넘겨요 →</span>}
        <Folio number={pageNumber} side="right" />
      </div>
    </div>
  );
};

/** 뒷면(펼치면 왼쪽): 다음 레벨로 넘어가며 바뀐 표현 메모 */
export const ChangeNotePage = ({
  from,
  to,
  pageNumber,
}: {
  from: Level;
  to: Level | null;
  pageNumber: number;
}) => (
  <div className="flex h-full flex-col px-7 py-5 sm:px-9 sm:py-6">
    <RunningHead>바뀐 표현</RunningHead>
    <div className="my-auto">{to === null ? <SummaryNote /> : <ChangeList from={from} to={to} />}</div>
    <div className="flex">
      <Folio number={pageNumber} side="left" />
    </div>
  </div>
);

const ChangeList = ({ from, to }: { from: Level; to: Level }) => (
  <>
    <p className="text-xs font-semibold tracking-widest text-brand-deep">
      레벨 {from} → {to}
    </p>
    <ul className="mt-5 space-y-4">
      {changesBetween(from, to).map((change) => (
        <li key={change.id} className="font-hsjandari text-lg leading-snug">
          <span className="text-muted-foreground line-through decoration-brand/50">{change.before}</span>
          <span aria-hidden="true" className="mx-2 text-brand">
            →
          </span>
          <span className="sr-only">에서</span>
          <span className="text-brand-deep">{change.after}</span>
        </li>
      ))}
    </ul>
  </>
);

const SummaryNote = () => (
  <div className="space-y-4">
    <p className="text-xs font-semibold tracking-widest text-brand-deep">레벨 5 → 1</p>
    <p className="font-hsjandari text-xl leading-relaxed text-muted-foreground line-through decoration-brand/40">
      {sentenceAt(5)}
    </p>
    <p className="font-hsjandari text-2xl leading-relaxed">{sentenceAt(1)}</p>
    <p className="text-sm text-muted-foreground">뜻은 그대로, 말만 쉬워졌어요.</p>
  </div>
);

/** 넓은 화면에서 책을 펼치면 왼쪽에 먼저 보이는 속표지 */
export const TitlePage = () => (
  <div className="flex h-full flex-col items-center justify-between px-7 py-8 text-center sm:px-9">
    <ExampleBadge />
    <div>
      <p className="text-[11px] tracking-[0.3em] text-muted-foreground">이지북 문고</p>
      <p className="font-hsjandari mt-4 text-5xl">{SOURCE.title}</p>
      <span aria-hidden="true" className="mx-auto mt-5 block h-px w-10 bg-brand" />
      <p className="mt-5 text-muted-foreground">{SOURCE.author}</p>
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
  <div className="flex h-full flex-col items-center justify-center gap-6 p-6 text-center sm:p-8">
    <p className="font-hsjandari text-[1.7rem] leading-snug sm:text-3xl">
      이제 내 레벨로
      <br />
      읽어 볼까요?
    </p>
    <p className="text-sm text-muted-foreground">레벨 테스트로 나에게 맞는 난이도를 찾아 드려요.</p>
    <StartButton />
  </div>
);
