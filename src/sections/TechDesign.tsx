import { Reveal } from "../components";

type ArchNode = { name: string; stack: string; note: string };

// 클라이언트는 API 서버만 부르고, API 서버가 DB 와 AI 서버를 각각 부른다
const CLIENT: ArchNode = { name: "클라이언트", stack: "React · Vite · TypeScript · PWA", note: "Vercel" };
const API: ArchNode = { name: "API 서버", stack: "Kotlin · Spring Boot", note: "Render" };
const BACKENDS: readonly ArchNode[] = [
  { name: "데이터베이스", stack: "TiDB (MySQL 호환)", note: "원문 · 변환본 · 읽은 기록" },
  { name: "AI 서버", stack: "FastAPI · LangChain · FAISS", note: "Gemini 로 문장 변환" },
];

const NodeCard = ({ node }: { node: ArchNode }) => (
  <div className="rounded-2xl border border-white/15 bg-white/5 p-5">
    <h3 className="text-lg font-semibold">{node.name}</h3>
    <p className="mt-2 text-sm text-white/75">{node.stack}</p>
    <p className="mt-1 text-xs text-white/50">{node.note}</p>
  </div>
);

const Arrow = () => (
  <span aria-hidden="true" className="self-center p-2 text-xl text-brand">
    <span className="hidden md:inline">→</span>
    <span className="md:hidden">↓</span>
  </span>
);

const POINTS = [
  {
    title: "저작권을 먼저 설계",
    body: "저작권 보호 기간(저자 사후 70년)이 끝난 작품만 싣고, 표지는 이미지를 복사하지 않고 검색 결과 링크로 보여 줘요.",
  },
  {
    title: "한 번 변환하면 모두가 재사용",
    body: "페이지·레벨별 변환본을 DB에 저장해요. 같은 페이지를 다음 사람이 열면 AI를 다시 부르지 않아요.",
  },
  {
    title: "AI 한도에도 끊기지 않는 읽기",
    body: "하루 변환 한도를 서버에서 세고, 한도에 닿거나 AI가 실패하면 원문을 대신 보여 줘서 읽기가 멈추지 않아요.",
  },
] as const;

/** 기술과 설계: 아키텍처 흐름과 설계 포인트 (확인한 사실만 적는다) */
export const TechDesign = () => (
  <section aria-labelledby="tech-title" className="bg-foreground px-5 py-28 text-white md:py-36">
    <div className="mx-auto max-w-6xl">
      <Reveal className="max-w-2xl">
        <p className="text-sm font-semibold tracking-widest text-brand">ARCHITECTURE</p>
        <h2 id="tech-title" className="font-hsjandari mt-3 text-3xl leading-tight sm:text-4xl md:text-5xl">
          기술과 설계
        </h2>
      </Reveal>

      <Reveal className="mt-14">
        <p className="sr-only">
          요청 흐름: 클라이언트가 API 서버를 부르고, API 서버가 데이터베이스와 AI 서버를 각각 부른다.
        </p>
        <div className="flex flex-col md:grid md:grid-cols-[1fr_auto_1fr_auto_1fr] md:items-center"
        >
          <NodeCard node={CLIENT} />
          <Arrow />
          <NodeCard node={API} />
          <Arrow />
          <div className="grid gap-3">
            {BACKENDS.map((node) => (
              <NodeCard key={node.name} node={node} />
            ))}
          </div>
        </div>
      </Reveal>

      <div className="mt-16 grid gap-5 md:grid-cols-3">
        {POINTS.map((point, index) => (
          <Reveal key={point.title} delay={index * 0.1}>
            <article className="h-full border-t border-brand/60 pt-5">
              <h3 className="font-hsjandari text-xl">{point.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/70">{point.body}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);
