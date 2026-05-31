import type { Metadata } from "next";
import "./globals.css";
import Script from "next/script";

const TITLE_EN =
  "Civilization Engine · A Civilization Operating System";
const TITLE_ZH =
  "文明引擎 · 一套文明操作系统";
const DESC =
  "A bilingual knowledge platform mapping reality across eight layers — Reality, Life, Intelligence, Digital Civilization, Technology, Society, Civilization, and the Future — through 80 interconnected engines. From quarks to cosmos, from life to consciousness, from intelligence to civilization, from history to humanity's future: a unified map with an interactive knowledge graph, a 13.8-billion-year timeline, and a curated guide. EN + 中文.";

export const metadata: Metadata = {
  metadataBase: new URL("https://civilization-engine.psyverse.fun"),
  title: `${TITLE_EN} | ${TITLE_ZH}`,
  description: DESC,
  keywords: [
    "civilization engine", "civilization operating system", "knowledge platform", "knowledge graph",
    "theory of everything", "reality", "consciousness", "intelligence", "artificial intelligence", "AGI",
    "quantum", "entropy", "cosmos", "life", "gene editing", "robotics", "fusion", "web3", "privacy",
    "digital civilization", "metaverse", "society", "democracy", "future of humanity", "posthuman",
    "interactive timeline", "big history", "unified knowledge", "systems thinking", "complexity",
    "文明引擎", "文明操作系统", "知识平台", "知识图谱", "万物理论", "现实", "意识", "智能", "人工智能",
    "通用人工智能", "量子", "熵", "宇宙", "生命", "基因编辑", "机器人", "核聚变", "数字文明", "元宇宙",
    "社会", "民主", "人类未来", "后人类", "大历史", "系统思维", "复杂性",
  ],
  authors: [{ name: "Gewenbo", url: "https://psyverse.fun" }],
  alternates: { canonical: "/", languages: { en: "/", "zh-CN": "/", "x-default": "/" } },
  openGraph: {
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "Civilization Engine · 文明引擎 — A bilingual Civilization Operating System mapping reality across 8 layers and 80 interconnected engines, from quarks to cosmos to consciousness to civilization, with a knowledge graph, a 13.8-billion-year timeline, and a curated guide" }],
    title: TITLE_EN,
    description:
      "8 layers · 80 engines · 1 system. A bilingual civilization operating system mapping everything from quarks to the future of intelligent civilization — interactive knowledge graph, a 13.8-billion-year timeline, and a curated guide.",
    url: "https://civilization-engine.psyverse.fun/",
    siteName: "Psyverse",
    type: "website",
    locale: "en_US",
    alternateLocale: ["zh_CN"],
  },
  twitter: {
    images: ["/twitter-image.png"],
    card: "summary_large_image",
    title: TITLE_EN,
    description: "From quarks to cosmos to consciousness to civilization — 8 layers, 80 interconnected engines, one unified map. Bilingual EN + 中文.",
  },
  robots: { index: true, follow: true },
  other: { "theme-color": "#05070f" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700&family=Manrope:wght@400;500;600;700&family=JetBrains+Mono:wght@300;400;500&family=Noto+Sans+SC:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: TITLE_EN,
              alternateName: TITLE_ZH,
              description: DESC,
              url: "https://civilization-engine.psyverse.fun/",
              inLanguage: ["en", "zh-CN"],
              author: { "@type": "Person", name: "Gewenbo", url: "https://psyverse.fun/" },
              publisher: { "@type": "Organization", name: "Psyverse", url: "https://psyverse.fun/" },
            }),
          }}
        />
      </head>
      <body className="bg-ink-950 text-ghost-100 antialiased">
        {children}
        <Script src="https://analytics-dashboard-two-blue.vercel.app/tracker.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
