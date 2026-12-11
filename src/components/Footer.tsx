import { ezbookLogo } from "../assets";

export const Footer = () => (
  <footer className="border-t border-border bg-white">
    <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-10 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between md:px-8">
      <img src={ezbookLogo} alt="easybook" width={75} height={21} />
      <ul className="space-y-1 md:text-right">
        <li>수록 작품은 저작권 보호 기간이 끝난 한국 문학이에요.</li>
        <li>표지 이미지는 카카오 책 검색 결과의 링크를 그대로 보여 줘요.</li>
        <li>"예시 화면" 표시가 있는 쉬운 문장은 소개를 위해 직접 쓴 예시예요.</li>
      </ul>
    </div>
  </footer>
);
