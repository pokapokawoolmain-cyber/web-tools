// ========================================
// ルートレイアウト（全ページ共通）
// フォント・テーマ・グローバルCSSをここで設定
// ========================================
import type { Metadata } from "next";
import { preload } from "react-dom";
import { MochicoNoVignette } from "@/components/analytics/MochicoNoVignette";
import { VercelAnalytics } from "@/components/analytics/VercelAnalytics";
import { PrivateAppGuard } from "@/components/analytics/PrivateAppGuard";
import { AnalyticsScript } from "@/components/analytics/AnalyticsScript";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HideOnStandalone } from "@/components/layout/HideOnStandalone";
import { JsonLd } from "@/components/seo/JsonLd";
import { AdScript } from "@/components/ads/AdScript";
import "@/styles/fonts.css";
import "@/styles/globals.css";

// 書体は styles/fonts.css（サイト内のファイル）。最初に使う英数字の2ファイルだけ先に読み込む
const PRELOAD_FONTS = [
  "/fonts/inter/586e57b3d60ee73a.woff2",
  "/fonts/noto-sans-jp/fea9bcfa8bc9e724.woff2",
];

export const metadata: Metadata = {
  // デフォルトメタデータ（各ページで上書き可能）
  title: {
    default: "ToolBox | 無料Webツール集",
    template: "%s | ToolBox",
  },
  description:
    "FIREシミュレーター・NISA計算・メルカリ利益計算・画像変換など、検索で見つかる無料ツールを集めたサイト。登録不要・スマホ対応。",
  keywords: "無料ツール, 計算ツール, FIRE, NISA, 画像変換, メルカリ",
  authors: [{ name: "ToolBox" }],
  creator: "ToolBox",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000")
  ),
  openGraph: {
    type: "website",
    locale: "ja_JP",
    siteName: "ToolBox",
    images: [
      {
        url: `/api/og?${new URLSearchParams({ title: "ToolBox | 無料Webツール集", icon: "🧰", desc: "FIRE・NISA・画像変換・動画圧縮など、検索で見つかる無料ツール集。登録不要・スマホ対応。" }).toString()}`,
        width: 1200,
        height: 630,
        alt: "ToolBox",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
  },
  manifest: "/manifest.json",
  verification: {
    google: "rOpr1am-EAeNmcot7HoWSa2c1Dwskkd7aGWnW5gbHVw",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  for (const href of PRELOAD_FONTS) preload(href, { as: "font", type: "font/woff2", crossOrigin: "" });
  return (
    <html
      lang="ja"
      suppressHydrationWarning // next-themesのダークモード切替時の警告を抑制
    >
      <head>
        {/* Mochico アプリ内部では GA4・AdSense を止める（ローダー・計測タグより前に置くこと） */}
        <PrivateAppGuard />
        {/* AdSenseローダー: 本番かつPublisher ID設定時のみ1回読み込む（lib/ads/config） */}
        <AdScript />
      </head>
      {/* google-anno-skip: AdSense の「広告インテント」が、本文の途中や画面の下に広告リンクを差し込むのを止める（通常の広告枠はそのまま） */}
      <body className="google-anno-skip font-sans bg-white dark:bg-zinc-950 text-slate-900 dark:text-slate-100 antialiased">
        <JsonLd data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          "name": "ToolBox",
          "url": "https://www.toolboxjp.com",
          "description": "登録不要・ブラウザ完結の無料Webツール集。FIRE計算・NISA積立・PDF結合・画像圧縮・カラー変換など70種類以上。",
          "inLanguage": "ja",
          "potentialAction": {
            "@type": "SearchAction",
            "target": {
              "@type": "EntryPoint",
              "urlTemplate": "https://www.toolboxjp.com/tools?q={search_term_string}"
            },
            "query-input": "required name=search_term_string"
          }
        }} />
        <ThemeProvider>
          {/* スキップリンク（アクセシビリティ） */}
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-blue-500 focus:text-white focus:rounded-lg"
          >
            メインコンテンツへスキップ
          </a>

          <HideOnStandalone>
            <Header />
          </HideOnStandalone>

          <main id="main-content" className="min-h-screen">
            {children}
          </main>

          <HideOnStandalone>
            <Footer />
          </HideOnStandalone>
        </ThemeProvider>
        <MochicoNoVignette />
        <VercelAnalytics />
      </body>
      <AnalyticsScript />
    </html>
  );
}
