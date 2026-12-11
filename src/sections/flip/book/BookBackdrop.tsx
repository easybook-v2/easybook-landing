// 책 주변 무대: 책 뒤 조명, 점 무늬, 책 아래 바닥 그림자, 둘레에 떠다니는 낱말
import { SENTENCE_TOKENS } from "../../../constants";

/** 책 뒤로 퍼지는 민트빛 조명과, 가장자리로 갈수록 흐려지는 점 무늬 */
export const BookBackdrop = () => (
  <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_50%_at_50%_46%,var(--color-brand-soft)_0%,var(--color-brand-tint)_45%,transparent_75%)]" />
    <div className="absolute inset-0 bg-[radial-gradient(circle,rgb(31_124_112/0.22)_1.2px,transparent_1.7px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_65%_60%_at_50%_46%,black_30%,transparent_80%)]" />
  </div>
);

/** 책이 책상 위에 놓인 듯한 바닥 그림자. 책 감싸개 안 맨 앞에 둔다 */
export const FloorShadow = () => (
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-x-[6%] -bottom-12 -z-10 h-14 rounded-[50%] bg-[rgb(15_50_45/0.28)] blur-2xl"
  />
);

type FloatingWord = { text: string; isEasy: boolean };

/** 어려운 표현의 원문과 가장 쉬운 표현을 짝지어 띄운다 */
const WORDS: readonly FloatingWord[] = SENTENCE_TOKENS.filter(
  (token) => token.hard || token.id === 1,
).flatMap((token) => [
  { text: token.levels[5], isEasy: false },
  { text: token.levels[1], isEasy: true },
]);

// 책과 아래 레벨 버튼을 피해 네 귀퉁이 쪽에 둔다 (left/top 은 %, tilt 는 도)
const SPOTS = [
  { left: 7, top: 16, tilt: -8 },
  { left: 13, top: 80, tilt: 6 },
  { left: 81, top: 12, tilt: 7 },
  { left: 84, top: 78, tilt: -5 },
  { left: 24, top: 11, tilt: 4 },
  { left: 70, top: 88, tilt: -3 },
] as const;

/** 책 둘레를 천천히 떠다니는 낱말 칩. 넓은 화면에서만 보인다 */
export const FloatingWords = () => (
  <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 hidden lg:block">
    {WORDS.slice(0, SPOTS.length).map((word, index) => {
      const spot = SPOTS[index];
      return (
        <div
          key={word.text}
          className="absolute"
          style={{ left: `${spot.left}%`, top: `${spot.top}%`, rotate: `${spot.tilt}deg` }}
        >
          <span
            className={`font-hsjandari block rounded-xl border px-3.5 py-2 text-lg shadow-sm ${
              index % 2 === 0 ? "animate-drift" : "animate-drift-slow"
            } ${
              word.isEasy
                ? "border-brand/25 bg-brand-tint text-brand-deep"
                : "border-border bg-white/80 text-muted-foreground line-through decoration-brand/40"
            }`}
          >
            {word.text}
          </span>
        </div>
      );
    })}
  </div>
);
