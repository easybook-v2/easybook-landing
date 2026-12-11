import { StartButton } from "../../../components";

/** 오른쪽 마지막 면: 모두 넘기면 나오는 시작 페이지 */
export const StartPage = () => (
  <div className="flex h-full flex-col items-center justify-center gap-6 p-6 text-center sm:p-8">
    <p className="font-hsjandari text-[1.7rem] leading-snug sm:text-3xl">
      이제 내 레벨로
      <br />
      읽어 볼까요?
    </p>
    <p className="text-sm text-muted-foreground">레벨 테스트로 나에게 맞는 난이도를 찾아 드려요.</p>
    <StartButton />
  </div>
);
