// 책처럼 보이게 하는 장식 요소: 하드커버와 종이 두께(쌓인 장의 가장자리)

const PAGE_EDGE = "#e4dccb";
const PAGE_FACE = "#faf6ec";
const STACK_STEP_PX = 1.5;

/** 쌓인 장 수만큼 종이 가장자리를 한 겹씩 그린 그림자 */
const stackShadow = (layers: number, direction: 1 | -1) =>
  [
    ...Array.from({ length: layers }, (_, index) => {
      const depth = index + 1;
      return `${direction * depth * STACK_STEP_PX}px ${depth}px 0 ${index % 2 === 0 ? PAGE_EDGE : PAGE_FACE}`;
    }),
    "0 24px 40px -18px rgb(15 50 45 / 0.5)",
  ].join(", ");

/** 한쪽 면 아래에 깔린 종이 더미. 넘긴 장이 많을수록 왼쪽이 두꺼워지고 오른쪽이 얇아진다 */
export const PageStack = ({ side, layers }: { side: "left" | "right"; layers: number }) => (
  <div
    aria-hidden="true"
    className={`absolute inset-0 bg-paper ${side === "right" ? "rounded-r-[var(--radius)]" : "rounded-l-[var(--radius)]"}`}
    style={{ boxShadow: stackShadow(layers, side === "right" ? 1 : -1) }}
  />
);

/** 펼친 책 뒤의 하드커버. 좁은 화면(단면)에서는 왼쪽 책등만 두껍게 보인다 */
export const BookCover = ({ isSingle }: { isSingle: boolean }) => (
  <div
    aria-hidden="true"
    className={`book-cover absolute -top-3 -bottom-4 rounded-lg ${isSingle ? "-left-5 -right-4" : "-inset-x-5"}`}
  >
    {isSingle ? (
      <div className="absolute inset-y-0 left-0 w-5 rounded-l-lg bg-gradient-to-r from-black/30 via-white/10 to-black/20" />
    ) : (
      <div className="absolute inset-y-0 left-1/2 w-10 -translate-x-1/2 bg-gradient-to-r from-transparent via-black/35 to-transparent" />
    )}
  </div>
);
