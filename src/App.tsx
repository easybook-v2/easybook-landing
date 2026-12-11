import { LazyMotion, MotionConfig } from "motion/react";
import { lazy } from "react";
import { Footer, Header, StartProvider } from "./components";
import {
  Cta,
  Features,
  Hero,
  HowItWorks,
  LazySection,
  Problem,
  Shelf,
  TechDesign,
} from "./sections";

// 무거운 두 연출은 화면에 가까워졌을 때 코드를 불러온다
const PageFlipSection = lazy(() =>
  import("./sections/flip").then((module) => ({ default: module.PageFlipSection })),
);
const ZoomSection = lazy(() =>
  import("./sections/zoom").then((module) => ({ default: module.ZoomSection })),
);

// 애니메이션 기능(layout 포함)은 첫 화면 뒤에 따로 불러온다
const loadMotionFeatures = () => import("./lib/motionFeatures").then((module) => module.default);

export const App = () => (
  <MotionConfig reducedMotion="user">
    <LazyMotion features={loadMotionFeatures} strict>
      <StartProvider>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-white focus:px-4 focus:py-2"
        >
          본문으로 건너뛰기
        </a>
        <Header />
        <main id="main">
          <Hero />
          <Problem />
          <LazySection placeholderHeight="calc(525vh + 20rem)">
            <PageFlipSection />
          </LazySection>
          <LazySection placeholderHeight="calc(380vh + 20rem)">
            <ZoomSection />
          </LazySection>
          <HowItWorks />
          <Shelf />
          <Features />
          <TechDesign />
          <Cta />
        </main>
        <Footer />
      </StartProvider>
    </LazyMotion>
  </MotionConfig>
);
