import { ExampleBadge } from "../../../components";
import { SOURCE } from "../../../constants";

/** 왼쪽 첫 면: 펼치자마자 보이는 속표지 */
export const TitlePage = () => (
  <div className="flex h-full flex-col items-center justify-between px-7 py-8 text-center sm:px-9">
    <ExampleBadge />
    <div>
      <p className="text-[11px] tracking-[0.3em] text-muted-foreground">이지북 문고</p>
      <p className="font-hsjandari mt-4 text-5xl">{SOURCE.title}</p>
      <span aria-hidden="true" className="mx-auto mt-5 block h-px w-10 bg-brand" />
      <p className="mt-5 text-muted-foreground">{SOURCE.author}</p>
    </div>
    <p className="text-sm leading-relaxed text-muted-foreground">
      한 장 넘길 때마다
      <br />
      같은 문장이 한 단계씩 쉬워져요.
    </p>
  </div>
);
