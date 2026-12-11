import { useState } from "react";
import type { Book } from "../constants";

type Props = {
  book: Book;
  className?: string;
  /** 첫 화면에 보이는 표지는 eager, 나머지는 lazy */
  loading?: "eager" | "lazy";
  /** 장식용으로 쓸 때(같은 정보가 다른 곳에 있을 때) true */
  decorative?: boolean;
};

/**
 * 책 표지. 크기는 부모가 정하고(aspect 2:3) 이미지는 그 안을 채운다.
 * 카카오 CDN 표지를 못 불러오면 민트 바탕에 제목을 적은 대체 표지를 보여 줘 레이아웃이 깨지지 않는다.
 */
export const CoverImage = ({ book, className = "", loading = "lazy", decorative = false }: Props) => {
  const [isBroken, setIsBroken] = useState(false);

  return (
    <div
      className={`relative aspect-[2/3] overflow-hidden rounded-md bg-gradient-to-br from-brand-soft to-brand-tint ${className}`}
    >
      {isBroken ? (
        <div className="flex h-full flex-col justify-between p-3 text-left">
          <span className="font-hsjandari text-sm leading-tight text-brand-deep">{book.title}</span>
          <span className="text-[11px] text-brand-deep/70">{book.author}</span>
        </div>
      ) : (
        <img
          src={book.coverUrl}
          alt={decorative ? "" : `${book.title} (${book.author}) 표지`}
          width={500}
          height={750}
          loading={loading}
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setIsBroken(true)}
          className="h-full w-full object-cover"
        />
      )}
    </div>
  );
};
