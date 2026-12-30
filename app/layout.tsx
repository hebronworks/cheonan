import type { Metadata, Viewport } from "next";
import "@fontsource-variable/noto-sans-kr"; // Noto Sans KR (OFL) — 자체 호스팅
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css"; // 스타일 2 (OFL)
import "@fontsource-variable/noto-serif-kr"; // 스타일 3 제목 (OFL)
import "./globals.css";
import { site } from "@/content/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.defaultTitle,
  description: site.defaultDescription,
  keywords: site.keywords,
  // 공유 이미지·파비콘은 app/ 폴더의 opengraph-image.jpg, icon.png, apple-icon.png, favicon.ico 가 자동으로 들어간다
  openGraph: { type: "website", locale: "ko_KR", siteName: site.firmName, title: site.defaultTitle, description: site.defaultDescription, url: "/" },
  twitter: { card: "summary_large_image" },
  verification: {
    ...(site.verification.google && { google: site.verification.google }),
    ...(site.verification.naver && { other: { "naver-site-verification": site.verification.naver } }),
  },
  // 운영 도메인에서만 검색에 노출한다. github.io 처럼 하위 경로로 배포된 미리보기는 막는다
  ...(process.env.NEXT_PUBLIC_BASE_PATH || !site.searchOpen ? { robots: { index: false, follow: false } } : {}),
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  colorScheme: "light",
  themeColor: "#e8e8e6",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
