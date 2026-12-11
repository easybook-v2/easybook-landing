import { changesBetween, sentenceAt, type Level } from "../../../constants";
import { Folio, PAGE_PADDING, RunningHead } from "./PageChrome";

type Props = {
  from: Level;
  /** 다음 레벨. 마지막 장(레벨 1 다음)이면 null 이고, 원문과 레벨 1을 견주는 정리를 보여 준다 */
  to: Level | null;
  pageNumber: number;
};

/** 왼쪽 면: 장을 넘기면 나오는, 다음 레벨에서 바뀐 표현 메모 */
export const ChangeNotePage = ({ from, to, pageNumber }: Props) => (
  <div className={`flex h-full flex-col ${PAGE_PADDING}`}>
    <RunningHead>바뀐 표현</RunningHead>
    <div className="my-auto">{to === null ? <SummaryNote /> : <ChangeList from={from} to={to} />}</div>
    <div className="flex">
      <Folio number={pageNumber} side="left" />
    </div>
  </div>
);

const NoteTitle = ({ from, to }: { from: Level; to: Level }) => (
  <p className="text-xs font-semibold tracking-widest text-brand-deep">
    레벨 {from} → {to}
  </p>
);

const ChangeList = ({ from, to }: { from: Level; to: Level }) => (
  <>
    <NoteTitle from={from} to={to} />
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
    <NoteTitle from={5} to={1} />
    <p className="font-hsjandari text-xl leading-relaxed text-muted-foreground line-through decoration-brand/40">
      {sentenceAt(5)}
    </p>
    <p className="font-hsjandari text-2xl leading-relaxed">{sentenceAt(1)}</p>
    <p className="text-sm text-muted-foreground">뜻은 그대로, 말만 쉬워졌어요.</p>
  </div>
);
