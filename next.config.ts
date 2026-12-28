import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { NextConfig } from "next";

// SNS Starter Kit の同意の版（YYYY-MM-DD.<12桁のハッシュ>）。販売条件・規約・特商法・確認ページのソースから作る。
// 文言が1文字でも変われば版が変わる（同じ日の修正も区別できる）。全文はこのコミットのソースで再現できる。
const SNS_KIT_LEGAL_FILES = [
  "lib/sns-starter-kit/commerce.ts",
  "app/sns-starter-kit/terms/page.tsx",
  "app/sns-starter-kit/tokushoho/page.tsx",
  "app/sns-starter-kit/purchase/page.tsx",
  "app/sns-starter-kit/purchase/PurchaseConsent.tsx",
  "lib/sns-starter-kit/foreign-transfer.ts",
  "app/privacy/page.tsx",
  "components/sns-starter-kit/legal/ForeignTransferNotice.tsx",
  "app/contact/ContactForm.tsx",
];
function snsKitLegalVersion(): string {
  const h = createHash("sha256");
  for (const f of SNS_KIT_LEGAL_FILES) h.update(readFileSync(join(process.cwd(), f)));
  const jst = new Date(Date.now() + 9 * 3600_000).toISOString().slice(0, 10);
  return `${jst}.${h.digest("hex").slice(0, 12)}`;
}

const nextConfig: NextConfig = {
  env: {
    SNS_KIT_LEGAL_VERSION: snsKitLegalVersion(),
    SNS_KIT_BUILD_COMMIT: (process.env.VERCEL_GIT_COMMIT_SHA ?? "local").slice(0, 40),
  },
  // 画像最適化の許可ドメイン
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [],
  },
  // 圧縮有効化（Core Web Vitals改善）
  compress: true,
  // 本番ビルドでは console.log / info / debug を削除する。
  // console.error / warn は残す（予約保存・Product #01 などのAPI障害をサーバーログで調査できるように）。
  // ※ログには HTTP ステータス・エラー種別・リクエストIDだけを出し、入力値・PII・秘密情報は出さないこと。
  compiler: {
    removeConsole:
      process.env.NODE_ENV === "production" ? { exclude: ["error", "warn"] } : false,
  },
  // 旧URLから新URLへの301リダイレクト
  async redirects() {
    const toolIds = [
      "fire-simulator", "nisa-calculator", "mortgage-calculator", "net-income",
      "furusato-simulator", "mercari-profit", "gas-calculator",
      "shift-salary", "point-simulator", "heic-to-jpg", "image-compress",
      "video-compress", "image-resize", "id-photo", "side-job-profit",
      "youtube-tools", "sns-links", "word-counter", "markdown-editor",
      "password-generator", "qr-generator", "wifi-qr", "gpa",
      "resume-builder", "short-link",
      "pdf-merge", "pdf-split", "pdf-compress", "jpg-to-pdf", "pdf-to-jpg",
      "pdf-rotate", "pdf-watermark", "pdf-delete-pages", "pdf-reorder",
      "pdf-password", "pdf-metadata-remover",
    ];
    const toolRedirects = toolIds.map((id) => ({
      source: `/${id}`,
      destination: `/tools/${id}`,
      permanent: true,
    }));
    // 重複記事の統合（カニバリゼーション解消）
    // 旧「コンビニで証明写真」記事を、Googleが上位表示している統合版へ301
    const blogRedirects = [
      {
        source: "/blog/id-photo-convenience",
        destination: "/blog/id-photo-convenience-store",
        permanent: true,
      },
    ];
    // 旧カテゴリ一覧（/tools/〇〇・/pdf-tools）を現行のカテゴリページへ統合（2026-10 インデックス整理）
    const hubRedirects = [
      ["/furusato", "/tools/furusato-simulator"],
      ["/tools/furusato", "/tools/furusato-simulator"],
      ["/tools/calculator", "/calc"],
      ["/tools/finance", "/money"],
      ["/tools/image", "/image"],
      ["/tools/lifestyle", "/life"],
      ["/tools/text", "/dev"],
      ["/tools/student", "/calc"],
      ["/tools/work", "/business"],
      ["/tools/restaurant", "/industry/restaurant"],
      ["/pdf-tools", "/pdf"],
      // 年収別の手取り記事・早見表は /salary、ふるさと納税の記事はシミュレーターに統合
      ["/blog/takehome-300", "/salary#nenshu-300"],
      ["/blog/takehome-400", "/salary#nenshu-400"],
      ["/blog/takehome-500", "/salary#nenshu-500"],
      ["/blog/takehome-600", "/salary#nenshu-600"],
      ["/blog/takehome-700", "/salary#nenshu-700"],
      ["/blog/takehome-800", "/salary#nenshu-800"],
      ["/blog/takehome-900", "/salary#nenshu-900"],
      ["/blog/takehome-1000", "/salary#nenshu-1000"],
      ["/blog/takehome-2026", "/salary"],
      ["/blog/salary-takehome-table", "/salary"],
      ["/blog/furusato-nozei-guide", "/tools/furusato-simulator"],
      ["/blog/furusato-nozei-howto", "/tools/furusato-simulator"],
      ["/blog/furusato-limit-by-income", "/tools/furusato-simulator"],
    ].map(([source, destination]) => ({ source, destination, permanent: true }));
    // non-www → www への正規化（AdSense登録URLとの一致 / canonical統一）
    const wwwRedirects = [
      {
        source: "/:path*",
        has: [{ type: "host" as const, value: "toolboxjp.com" }],
        destination: "https://www.toolboxjp.com/:path*",
        permanent: true,
      },
    ];
    // Vercel の既定ドメイン（本番と同じ内容）を正規ドメインへ。Google がこのドメイン経由でもページを見つけていたため
    // （プレビュー環境の *.vercel.app には影響させないよう、本番の既定ドメインだけを指定）
    const vercelHostRedirects = [
      {
        source: "/:path*",
        has: [{ type: "host" as const, value: "toolbox-jp-eight.vercel.app" }],
        destination: "https://www.toolboxjp.com/:path*",
        permanent: true,
      },
    ];
    // Product #01 の旧URL（開発時の暫定パス）から canonical route へ。
    const productRedirects = [
      { source: "/pro/csv-monthly", destination: "/services/ec-csv-monthly-close", permanent: true },
      {
        source: "/pro/csv-monthly/:path*",
        destination: "/services/ec-csv-monthly-close/:path*",
        permanent: true,
      },
    ];
    return [...wwwRedirects, ...vercelHostRedirects, ...toolRedirects, ...blogRedirects, ...hubRedirects, ...productRedirects];
  },

  // ヘッダー設定（SEO・セキュリティ）
  // SNS Starter Kit のダウンロードページ（購入者のメールのリンク）。中身は ACOS（ceo.toolboxjp.com）が返す。
  // 注文・回数・署名 URL の処理は ACOS の1か所にまとめ、購入者には toolboxjp.com のアドレスで見せる
  async rewrites() {
    return [
      {
        source: "/sns-starter-kit/download/:token",
        destination: "https://ceo.toolboxjp.com/api/sns-kit/download/:token",
      },
      // 購入内容の確認ページの「支払い画面へ進む」（同意を確かめて Stripe の支払い画面を作る）
      {
        source: "/sns-starter-kit/checkout",
        destination: "https://ceo.toolboxjp.com/api/sns-kit/checkout",
      },
      // お問い合わせフォームの送信（同意を確かめて販売者のメールへ送る）。中身は ACOS が受け付ける
      {
        source: "/contact/send",
        destination: "https://ceo.toolboxjp.com/api/inquiry",
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-XSS-Protection", value: "1; mode=block" },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
        ],
      },
      {
        // 書体のファイル名は中身のハッシュなので、変わらないものとして長くキャッシュする
        source: "/fonts/:family/:file(.+\\.woff2)",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default nextConfig;
