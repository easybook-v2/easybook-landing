import { ezbookLogo } from "../assets";
import { StartButton } from "./start";

export const Header = () => (
  <header className="fixed inset-x-0 top-0 z-40 border-b border-border/60 bg-white/90 backdrop-blur-md">
    <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between px-5 md:px-8">
      <a href="#top" className="flex items-center rounded-md" aria-label="easybook 소개 맨 위로">
        <img src={ezbookLogo} alt="" width={75} height={21} />
      </a>
      <StartButton size="md" />
    </div>
  </header>
);
