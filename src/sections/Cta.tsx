import { Reveal, StartButton } from "../components";

export const Cta = () => (
  <section
    aria-labelledby="cta-title"
    className="relative isolate overflow-hidden bg-brand-deep px-5 py-32 text-center text-white md:py-44"
  >
    <div aria-hidden="true" className="absolute inset-0 -z-10">
      <div className="animate-drift absolute -left-1/4 -top-1/3 size-[40rem] rounded-full bg-brand/45 blur-3xl" />
      <div className="animate-drift-slow absolute -bottom-1/2 -right-1/4 size-[44rem] rounded-full bg-brand-darker/70 blur-3xl" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgb(255_255_255/0.18),transparent_60%)]" />
    </div>
    <Reveal className="mx-auto max-w-2xl">
      <h2 id="cta-title" className="font-hsjandari text-4xl leading-tight sm:text-5xl md:text-6xl">
        단어 하나가
        <br />
        장벽이 되지 않도록.
      </h2>
      <p className="mt-5 text-lg text-white/85">오늘 읽을 첫 장, 내 레벨로 펼쳐 보세요.</p>
      <div className="mt-10">
        <StartButton variant="light" size="lg" />
      </div>
    </Reveal>
  </section>
);
