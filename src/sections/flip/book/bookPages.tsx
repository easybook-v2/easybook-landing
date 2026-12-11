import type { ReactElement } from "react";
import { LEVELS_DESC } from "../../../constants";
import { BookPage, ChangeNotePage, SentencePage, StartPage, TitlePage } from "../pages";
import { pageForFlipped } from "./bookLayout";

/**
 * 책의 모든 면을 순서대로 만든다 (배치 규칙은 bookLayout 참고).
 * 넘김 라이브러리가 자식마다 ref 를 붙이므로 BookPage 를 바로 자식으로 넘겨야 한다
 */
export const createBookPages = (): ReactElement[] => [
  <BookPage key="title" side="left">
    <TitlePage />
  </BookPage>,
  ...LEVELS_DESC.flatMap((level, index) => [
    <BookPage key={`sentence-${level}`} side="right">
      <SentencePage level={level} pageNumber={pageForFlipped(index)} />
    </BookPage>,
    <BookPage key={`note-${level}`} side="left">
      <ChangeNotePage
        from={level}
        to={LEVELS_DESC[index + 1] ?? null}
        pageNumber={pageForFlipped(index) + 1}
      />
    </BookPage>,
  ]),
  <BookPage key="start" side="right">
    <StartPage />
  </BookPage>,
];
