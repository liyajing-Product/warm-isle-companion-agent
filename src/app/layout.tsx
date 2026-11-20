import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import Script from "next/script";
import "./globals.css";
import "./night.css";
import "./motion.css";

export const metadata: Metadata = {
  title: "暖屿 Warm Isle · 漂流小屋与远方来信",
  description:
    "一款治愈陪伴的创意社交应用：住在漂流小岛的小屋里，与世界各地的朋友互寄手绘明信片、收集礼物、装扮房间，伴着白噪音慢慢生活。",
  icons: [{ rel: "icon", url: "/favicon.svg", type: "image/svg+xml" }],
};

export const viewport: Viewport = {
  themeColor: "#f8f1e2",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Caveat:wght@500;600;700&family=Ma+Shan+Zheng&family=Noto+Sans+SC:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Script src="/warm-theme.js?v=3" strategy="beforeInteractive" />
        {/* 全局手绘边缘滤镜 */}
        <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden>
          <defs>
            <filter id="roughen" x="-5%" y="-5%" width="110%" height="110%">
              <feTurbulence type="fractalNoise" baseFrequency="0.021" numOctaves="3" seed="7" result="n" />
              <feDisplacementMap in="SourceGraphic" in2="n" scale="3.2" />
            </filter>
          </defs>
        </svg>
        {children}
      </body>
    </html>
  );
}
