import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import tailwindcss from "@tailwindcss/vite";

/**
 * 공유 미리보기(og:image 등)는 절대 주소여야 메신저가 읽는다.
 * VITE_SITE_URL 이 있으면 그것을, 없으면 Vercel 이 빌드 때 넣어 주는 운영 도메인을 쓴다.
 * 둘 다 없으면(로컬) 상대 경로로 남긴다.
 */
const resolveSiteUrl = (): string => {
  const explicit = process.env.VITE_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");
  const vercelDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  return vercelDomain ? `https://${vercelDomain}` : "";
};

const siteUrlPlugin = (): Plugin => ({
  name: "easybook-site-url",
  transformIndexHtml: (html) => html.replaceAll("%SITE_URL%", resolveSiteUrl()),
});

// 랜딩은 PWA가 아니다: 서비스워커/manifest 플러그인을 넣지 않는다
export default defineConfig({
  plugins: [react(), tailwindcss(), siteUrlPlugin()],
  server: { host: true },
});
