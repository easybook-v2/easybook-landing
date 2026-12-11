import { Reveal, SectionHeading } from "../components";

const STEPS = [
  {
    title: "레벨 테스트",
    body: "몇 개의 문장을 읽어 보면 나에게 맞는 읽기 레벨(1~5)을 찾아 드려요.",
  },
  {
    title: "맞춤 변환",
    body: "고른 책의 문장을 내 레벨에 맞는 표현으로 바꿔서 보여 줘요.",
  },
  {
    title: "이어 읽기",
    body: "읽던 곳과 책마다 고른 난이도를 기억해서, 다음에도 그대로 이어 읽어요.",
  },
] as const;

export const HowItWorks = () => (
  <section aria-labelledby="how-title" className="px-5 py-28 md:py-36">
    <div className="mx-auto max-w-6xl">
      <SectionHeading id="how-title" eyebrow="HOW IT WORKS" title="세 단계면 충분해요" />
      <ol className="mt-16 grid gap-5 md:grid-cols-3">
        {STEPS.map((step, index) => (
          <li key={step.title}>
            <Reveal delay={index * 0.12} className="h-full">
              <div className="group relative h-full rounded-2xl border border-border bg-white p-7 transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-brand/40">
                <span
                  aria-hidden="true"
                  className="font-hsjandari text-6xl text-brand/25 transition-colors duration-300 group-hover:text-brand/60"
                >
                  {index + 1}
                </span>
                <h3 className="font-hsjandari mt-4 text-2xl">{step.title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{step.body}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  </section>
);
