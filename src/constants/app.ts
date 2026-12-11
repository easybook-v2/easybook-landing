// easybook 앱(서비스) 주소. Vercel 환경변수 VITE_APP_URL 로 바꿀 수 있다
const DEFAULT_APP_URL = "https://easybook2-eta.vercel.app";

export const APP_URL: string = import.meta.env.VITE_APP_URL || DEFAULT_APP_URL;

/**
 * 이 너비(px) 이하면 모바일로 보고 앱으로 보낸다. 넘으면 "모바일 전용" 안내를 띄운다.
 * Tailwind 의 md 경계(768px) 바로 아래로 잡아서, 휴대폰은 가로로 눕혀도 대부분 모바일로,
 * 태블릿 세로(768px 이상)와 PC 는 넓은 화면으로 본다.
 */
export const MOBILE_MAX_WIDTH = 767;
