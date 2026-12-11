import { CoverImage, SectionHeading } from "../components";
import { BOOKS, type Book } from "../constants";

/** 수록 작품을 가로로 흐르는 책장으로 보여 준다. 마우스를 올리거나 포커스하면 멈춘다 */
export const Shelf = () => (
  <section aria-labelledby="shelf-title" className="overflow-x-clip bg-muted/60 py-28 md:py-36">
    <div className="px-5">
      <SectionHeading
        id="shelf-title"
        eyebrow="BOOKSHELF"
        title="저작권이 끝난 한국 문학만 담았어요"
        description="윤동주, 김소월, 이상, 김유정… 교과서에서 만난 작품을 내 수준으로 읽어요."
      />
    </div>

    <div className="marquee mt-14 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      {/* 같은 목록을 두 번 이어서 끊김 없이 흐르게 한다. 두 번째 목록은 보조기기에 숨긴다 */}
      <div className="animate-marquee flex w-max gap-5 py-4 motion-reduce:w-auto motion-reduce:overflow-x-auto motion-reduce:px-5">
        <ShelfRow books={BOOKS} />
        <div aria-hidden="true" className="flex gap-5 motion-reduce:hidden">
          <ShelfRow books={BOOKS} isDuplicate />
        </div>
      </div>
    </div>
  </section>
);

const ShelfRow = ({ books, isDuplicate = false }: { books: readonly Book[]; isDuplicate?: boolean }) => (
  <ul className="flex gap-5" aria-label={isDuplicate ? undefined : "수록 작품"}>
    {books.map((book) => (
      <li key={book.title} className="w-32 shrink-0 sm:w-40">
        <figure
          tabIndex={isDuplicate ? -1 : 0}
          className="group relative rounded-md outline-none focus-visible:ring-2 focus-visible:ring-mint focus-visible:ring-offset-2"
        >
          <div className="transition-transform duration-300 group-hover:-translate-y-2 group-focus-visible:-translate-y-2">
            <CoverImage
              book={book}
              decorative={isDuplicate}
              className="shadow-[0_14px_30px_-14px_rgb(15_60_55/0.45)]"
            />
          </div>
          <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 rounded-b-md bg-gradient-to-t from-black/80 to-transparent p-3 pt-10 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
            <span className="block text-sm font-semibold leading-tight">{book.title}</span>
            <span className="text-xs text-white/80">{book.author}</span>
          </figcaption>
        </figure>
      </li>
    ))}
  </ul>
);
