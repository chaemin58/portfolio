import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import localFont from "next/font/local";
import { Header } from "@/components/header";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./globals.css";

const mono = localFont({
  src: "../../node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2",
  variable: "--font-jetbrains",
  weight: "100 800",
});

const base = process.env.SITE_URL ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL : "http://localhost:3000");
const title = "Chaemin — Frontend Developer";
const description = "사용자의 경험을 고민하고, 아이디어를 실제 서비스로 구현하는 프론트엔드 개발자 유채민의 포트폴리오.";

export const metadata: Metadata = {
  metadataBase: new URL(base),
  title: { default: title, template: "%s — Chaemin" },
  description,
  openGraph: { title, description, locale: "ko_KR", type: "website", images: ["/images/og.png"] },
  twitter: { card: "summary_large_image" },
};

const themeScript = `(function(){
  var mode;
  try { mode=localStorage.getItem('theme'); } catch(e) {}
  document.documentElement.dataset.theme = (mode==='light'||mode==='dark') ? mode :
    (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="ko" suppressHydrationWarning data-scroll-behavior="smooth"
    className={GeistSans.variable + " " + mono.variable}>
    <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
    <body>
      <a className="skip" href="#main">본문으로 이동</a>
      <Header/>
      {children}
    </body>
  </html>;
}
