import { m } from "motion/react";
import { appMockup } from "../assets";
import { Reveal, SectionHeading } from "../components";
import { sentenceAt, type Level } from "../constants";

/** 난이도 바꾸기 카드의 예시 한 줄: 레벨 표시와 그 레벨의 문장 */
const LevelLine = ({ level, tone }: { level: Level; tone: string }) => (
  <div className="flex items-baseline gap-2">
    <dt className="shrink-0 rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground">
      레벨 {level}
    </dt>
    <dd className={`font-hsjandari leading-relaxed ${tone}`}>{sentenceAt(level)}</dd>
  </div>
);

/** 이어 읽기 카드의 진행 막대: 화면에 들어오면 0에서 62%까지 차오른다 */
const ReadingProgress = () => (
  <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/25">
    <m.div
      className="h-full w-[62%] origin-left rounded-full bg-white"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: "all" }}
      transition={{ duration: 1.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
    />
  </div>
);

/** 기능 하이라이트: 벤토 그리드 */
export const Features = () => (
  <section aria-labelledby="features-title" className="px-5 py-28 md:py-36">
    <div className="mx-auto max-w-6xl">
      <SectionHeading id="features-title" eyebrow="FEATURES" title="읽는 흐름이 끊기지 않게" />

      <div className="mt-16 grid auto-rows-[minmax(14rem,auto)] gap-5 md:grid-cols-3">
        <Reveal className="md:col-span-2">
          <article className="flex h-full flex-col justify-between overflow-hidden rounded-2xl bg-brand-deep p-8 text-white">
            <div>
              <h3 className="font-hsjandari text-3xl">이어 읽기</h3>
              <p className="mt-3 max-w-md leading-relaxed text-white/85">
                어디까지 읽었는지 기억해요. 앱을 다시 열면 읽던 페이지에서 바로 시작해요.
              </p>
            </div>
            <div aria-hidden="true" className="mt-8">
              <div className="flex justify-between text-xs text-white/80">
                <span>「동백꽃」 김유정</span>
                <span>이어서 읽기</span>
              </div>
              <ReadingProgress />
            </div>
          </article>
        </Reveal>

        <Reveal delay={0.1} className="md:row-span-2">
          <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-gradient-to-b from-brand-tint to-white p-8">
            <h3 className="font-hsjandari text-3xl">설치 없이 앱처럼</h3>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              앱 스토어에서 내려받지 않아도 돼요. 휴대폰 홈 화면에 아이콘으로 추가해 두면 앱처럼 바로 열려요.
            </p>
            <div className="mt-auto flex justify-center pt-8">
              {/* 원본 크기(269×202)보다 크게 늘리지 않는다 */}
              <img
                src={appMockup}
                alt="휴대폰 두 대에 easybook 레벨 테스트 화면과 읽기 화면이 떠 있는 모습"
                width={269}
                height={202}
                loading="lazy"
                decoding="async"
                className="h-auto w-full max-w-[269px]"
              />
            </div>
          </article>
        </Reveal>

        <Reveal delay={0.15}>
          <article className="flex h-full flex-col rounded-2xl border border-border bg-white p-8">
            <h3 className="font-hsjandari text-2xl">책마다 난이도 기억</h3>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              「서시」는 레벨 2, 「날개」는 레벨 5. 책마다 마지막으로 고른 레벨을 따로 기억해요.
            </p>
            <div aria-hidden="true" className="mt-auto flex gap-2 pt-6 text-xs">
              <span className="rounded-full bg-brand-tint px-3 py-1 text-brand-deep">서시 · 레벨 2</span>
              <span className="rounded-full bg-muted px-3 py-1 text-muted-foreground">날개 · 레벨 5</span>
            </div>
          </article>
        </Reveal>

        <Reveal delay={0.2}>
          <article className="flex h-full flex-col rounded-2xl border border-border bg-white p-8">
            <h3 className="font-hsjandari text-2xl">읽다가 난이도 바꾸기</h3>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              어렵거나 쉬우면 바로 바꿔요. 읽던 페이지 그대로 문장만 바뀌어요.
            </p>
            <dl aria-hidden="true" className="mt-auto space-y-2 pt-6 text-sm">
              <LevelLine level={5} tone="text-muted-foreground" />
              <LevelLine level={3} tone="text-brand-deep" />
            </dl>
          </article>
        </Reveal>
      </div>
    </div>
  </section>
);
