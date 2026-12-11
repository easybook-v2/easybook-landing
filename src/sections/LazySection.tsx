import { Suspense, type ReactNode } from "react";
import { useNearViewport } from "../hooks";

type Props = {
  /** 불러오기 전 자리 높이. 실제 섹션과 비슷하게 잡아 스크롤 위치가 튀지 않게 한다 */
  placeholderHeight: string;
  children: ReactNode;
};

/** 화면에 가까워졌을 때만 무거운 섹션(lazy 컴포넌트)을 그린다 */
export const LazySection = ({ placeholderHeight, children }: Props) => {
  const { ref, isNear } = useNearViewport<HTMLDivElement>();
  const placeholder = <div aria-hidden="true" style={{ height: placeholderHeight }} />;

  return (
    <div ref={ref}>
      {isNear ? <Suspense fallback={placeholder}>{children}</Suspense> : placeholder}
    </div>
  );
};
