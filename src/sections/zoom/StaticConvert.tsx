import { ExampleBadge } from "../../components";
import { LEVELS_DESC, LEVEL_LABEL, SENTENCE_TOKENS, sentenceAt } from "../../constants";
import { PIPELINE_STEPS } from "./zoomTimeline";

/** 움직임 줄이기 설정용: 변환 과정을 단계 목록과 원문/쉬운 문장 비교로 정적으로 보여 준다 */
export const StaticConvert = () => (
  <div className="mx-auto max-w-3xl px-5 py-20">
    <div className="flex justify-end">
      <ExampleBadge />
    </div>
    <ol className="mt-4 flex flex-wrap gap-2 text-sm">
      {PIPELINE_STEPS.map((step, index) => (
        <li key={step.label} className="rounded-full bg-brand-tint px-3 py-1 text-brand-deep">
          {index + 1}. {step.label}
        </li>
      ))}
    </ol>

    <p className="mt-8 text-xs font-semibold text-muted-foreground">어려운 표현</p>
    <p className="font-hsjandari mt-2 text-2xl leading-relaxed">
      {SENTENCE_TOKENS.map((token) => (
        <span key={token.id}>
          {token.hard ? (
            <mark className="rounded-sm bg-brand-soft px-0.5 text-foreground">{token.levels[5]}</mark>
          ) : (
            token.levels[5]
          )}{" "}
        </span>
      ))}
    </p>

    <dl className="mt-8 divide-y divide-border rounded-[var(--radius)] border border-border">
      {LEVELS_DESC.map((level) => (
        <div key={level} className="grid gap-1 p-4 sm:grid-cols-[8rem_1fr]">
          <dt className="text-sm text-brand-deep">
            레벨 {level} · {LEVEL_LABEL[level]}
          </dt>
          <dd className="font-hsjandari text-lg">{sentenceAt(level)}</dd>
        </div>
      ))}
    </dl>
  </div>
);
