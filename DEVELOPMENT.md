# 개발 안내

앱(`easybook-client`)과 별개로 배포하는 소개 페이지다.

## 기술 스택

React, TypeScript, Vite, Tailwind CSS v4, Motion

## 실행

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # tsc -b && vite build
npm run preview  # 빌드 결과 확인
```

## 배포 (Vercel)

- 운영: https://easybook-landing-two.vercel.app (`main` 에 푸시하면 자동 배포)
- Framework Preset: **Vite** (Build `npm run build`, Output `dist`)
- 환경변수
  - `VITE_APP_URL`: "지금 읽어보기"로 이동할 앱 주소. 비우면 `https://easybook2-eta.vercel.app`
  - `VITE_SITE_URL`(선택): 공유 미리보기(`og:image`)의 절대 주소에 쓸 랜딩 주소. 비우면 Vercel 의 `VERCEL_PROJECT_PRODUCTION_URL` 을 쓴다

## 구조

- `src/sections/flip` 스크롤에 묶인 책장 넘김 (화면에 가까워지면 불러온다)
- `src/components/start` 모든 시작 버튼의 공통 동작: 누른 순간 화면 너비가 767px 이하면 앱으로 이동, 넓으면 "모바일 전용" 안내
- `og/og-image.html` 공유 미리보기 이미지(`public/og-image.png`, 1200×630) 원본
- `docs/` README 용 이미지 (배포에 포함되지 않는다)

## 데이터

API 를 호출하지 않는다. 문장, 단어 변형, 표지 목록은 모두 `src/constants` 의 정적 데이터다.
레벨 4~1 문장은 연출용으로 직접 쓴 예시이며 화면에 "예시 화면"으로 표시한다.

## import 규칙

다른 폴더의 코드는 그 폴더의 배럴(`index.ts`)로, 같은 폴더 안에서는 `./파일`로 가져온다.
예외: `App.tsx` 의 코드 분할용 동적 import(`./sections/flip`, `./lib/motionFeatures`).
확인: `npx tsc -b && npx eslint src && npx madge --circular --extensions ts,tsx src`

## 커밋

`<type>: <설명>` 형식. type 은 `feat`, `fix`, `refactor`, `docs`, `test`, `chore`, `perf`, `ci`.
