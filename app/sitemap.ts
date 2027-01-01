// ========================================
// Sitemap生成
// /sitemap.xml にアクセスすると自動生成される
// ========================================
import type { MetadataRoute } from "next";
import { tools } from "@/lib/tools-data";
import { BLOG_POSTS } from "@/data/blog-posts";
import { OVERSEAS_POSTS } from "@/lib/overseas/posts";
import { REGIONS } from "@/lib/overseas/types";
import { getSiteUrl } from "@/lib/utils";

function blogDate(slug: string): Date {
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return new Date("2026-05-12");
  return new Date(post.updatedAt ?? post.publishedAt);
}

const TOOL_LAUNCH = new Date("2026-05-10");

// 直近で新設・大幅更新したツール。lastmod を更新日にしてGoogleに変更を伝える
// （全ツールを一律「最新」にするとlastmodの信頼性を損なうため、実際に更新したものだけ）
const TOOL_UPDATED = new Date("2026-07-05");
const LATEST_TOOL_UPDATED = new Date("2026-09-06");
const LATEST_UPDATED_TOOL_IDS = new Set<string>([
  "nenga-jimai-maker", "meimeisho-maker", "invoice-tax-simulator",
]);
const NEWEST_TOOL_UPDATED = new Date("2026-09-21");
const NEWEST_UPDATED_TOOL_IDS = new Set<string>([
  "imikotoba-checker", "percentage-calculator", "gross-profit-calculator",
]);
// 週次の改善で中身（機能）を更新したツール
const WEEKLY_TOOL_UPDATED = new Date("2026-11-16");
const WEEKLY_UPDATED_TOOL_IDS = new Set<string>(["houyou-calculator"]);
const QUALITY_TOOL_UPDATED = new Date("2026-12-23");
const QUALITY_UPDATED_TOOL_IDS = new Set<string>(["imikotoba-checker", "ai-keigo", "resume-builder"]);
const RECENTLY_UPDATED_TOOL_IDS = new Set<string>([
  // 新設ツール
  "takehome-reverse", "bonus-takehome", "nenshu-kabe", "houyou-calculator", "shugi-maker",
  "speed-test", "ai-email", "ai-keigo", "ai-apology", "ai-decline", "ai-inquiry", "prompt-builder",
  // コンテンツ・機能を大幅更新したツール
  "pdf-to-jpg", "image-resize", "net-income", "nisa-calculator", "fire-simulator",
  "furusato-simulator", "point-simulator", "password-generator",
  "exterior-paint-calculator", "gradient-generator", "neighbor-greeting", "koden-maker",
]);

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: siteUrl, lastModified: new Date(), changeFrequency: "weekly", priority: 1.0 },
    { url: `${siteUrl}/tools`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.9 },
    // サイト情報ページ（E-E-A-T強化）
    { url: `${siteUrl}/about`, lastModified: new Date("2026-06-25"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteUrl}/about/reprint`, lastModified: new Date("2026-06-04"), changeFrequency: "yearly", priority: 0.4 },
    { url: `${siteUrl}/contact`, lastModified: new Date("2026-06-04"), changeFrequency: "yearly", priority: 0.6 },
    { url: `${siteUrl}/release-notes`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.7 },
    // ChatGPT・Claude から使う方法
    { url: `${siteUrl}/ai-tools`, lastModified: new Date("2026-12-27"), changeFrequency: "monthly", priority: 0.7 },
    // 商品ページ（販売中）と活用ガイド
    { url: `${siteUrl}/sns-starter-kit`, lastModified: new Date("2026-11-05"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/sns-starter-kit/guide`, lastModified: new Date("2026-11-08"), changeFrequency: "monthly", priority: 0.8 },
    // Mochico 公開 LP（アプリ本体・共有URLは載せない）
    { url: `${siteUrl}/mochico`, lastModified: new Date("2026-10-26"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/mochico/tw`, lastModified: new Date("2026-12-23"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/mochico/kr`, lastModified: new Date("2026-12-23"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/mochico/sg`, lastModified: new Date("2026-12-23"), changeFrequency: "weekly", priority: 0.8 },
    // 海外向けブログ（繁体字・韓国語・英語）
    ...REGIONS.map((r) => ({ url: `${siteUrl}/blog/${r}`, lastModified: new Date("2026-12-23"), changeFrequency: "weekly" as const, priority: 0.7 })),
    ...OVERSEAS_POSTS.map((p) => ({ url: `${siteUrl}/blog/${p.region}/${p.slug}`, lastModified: new Date(p.updatedAt ?? p.publishedAt), changeFrequency: "weekly" as const, priority: 0.8 })),
    // 業界特化ページ
    { url: `${siteUrl}/industry/construction`, lastModified: new Date("2026-06-20"), changeFrequency: "monthly", priority: 0.88 },
    { url: `${siteUrl}/industry/restaurant`, lastModified: new Date("2026-06-25"), changeFrequency: "monthly", priority: 0.88 },
    // カテゴリTOPページ（SEO強化）
    { url: `${siteUrl}/pdf`, lastModified: new Date("2026-05-17"), changeFrequency: "monthly", priority: 0.92 },
    { url: `${siteUrl}/image`, lastModified: new Date("2026-05-17"), changeFrequency: "monthly", priority: 0.92 },
    { url: `${siteUrl}/money`, lastModified: new Date("2026-05-17"), changeFrequency: "monthly", priority: 0.92 },
    { url: `${siteUrl}/blog`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.85 },
    { url: `${siteUrl}/blog/fire-how-much-needed`, lastModified: blogDate("fire-how-much-needed"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/blog/nisa-monthly-simulation`, lastModified: blogDate("nisa-monthly-simulation"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/blog/mercari-fees-guide`, lastModified: blogDate("mercari-fees-guide"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/blog/mortgage-simulation-guide`, lastModified: blogDate("mortgage-simulation-guide"), changeFrequency: "monthly", priority: 0.8 },
    // 手取りカテゴリ TOP
    { url: `${siteUrl}/salary`, lastModified: new Date("2026-05-17"), changeFrequency: "monthly", priority: 0.9 },
    // 手取り年収別（高ボリュームクエリ）
    { url: `${siteUrl}/blog/nencho-guide`, lastModified: blogDate("nencho-guide"), changeFrequency: "yearly", priority: 0.88 },
    // 手取り補完 3記事
    { url: `${siteUrl}/blog/takehome-20s`, lastModified: blogDate("takehome-20s"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/blog/bonus-takehome`, lastModified: blogDate("bonus-takehome"), changeFrequency: "monthly", priority: 0.8 },
    // FIRE・資産形成 3記事
    { url: `${siteUrl}/blog/fire-monthly-5man`, lastModified: blogDate("fire-monthly-5man"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/blog/fire-4percent-rule`, lastModified: blogDate("fire-4percent-rule"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/blog/nisa-fire-strategy`, lastModified: blogDate("nisa-fire-strategy"), changeFrequency: "monthly", priority: 0.8 },
    // PDF補完 3記事
    { url: `${siteUrl}/blog/iphone-pdf-merge`, lastModified: blogDate("iphone-pdf-merge"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/blog/pdf-compress-tips`, lastModified: blogDate("pdf-compress-tips"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/blog/pdf-edit-smartphone`, lastModified: blogDate("pdf-edit-smartphone"), changeFrequency: "monthly", priority: 0.8 },
    // PDF活用 8記事
    { url: `${siteUrl}/blog/pdf-merge-guide`, lastModified: blogDate("pdf-merge-guide"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/blog/pdf-compress-guide`, lastModified: blogDate("pdf-compress-guide"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/blog/pdf-split-guide`, lastModified: blogDate("pdf-split-guide"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/blog/pdf-to-jpg-guide`, lastModified: blogDate("pdf-to-jpg-guide"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/blog/jpg-to-pdf-guide`, lastModified: blogDate("jpg-to-pdf-guide"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/blog/pdf-rotate-guide`, lastModified: blogDate("pdf-rotate-guide"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/blog/pdf-password-guide`, lastModified: blogDate("pdf-password-guide"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/blog/iphone-pdf-guide`, lastModified: blogDate("iphone-pdf-guide"), changeFrequency: "monthly", priority: 0.8 },
    // PDF応用 3記事
    { url: `${siteUrl}/blog/pdf-watermark-guide`, lastModified: blogDate("pdf-watermark-guide"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/blog/pdf-privacy-guide`, lastModified: blogDate("pdf-privacy-guide"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/blog/pdf-reorder-guide`, lastModified: blogDate("pdf-reorder-guide"), changeFrequency: "monthly", priority: 0.8 },
    // AI文章ツールカテゴリ
    { url: `${siteUrl}/ai`, lastModified: new Date("2026-05-22"), changeFrequency: "weekly", priority: 0.92 },
    { url: `${siteUrl}/blog/chatgpt-format-guide`, lastModified: new Date("2026-05-22"), changeFrequency: "monthly", priority: 0.85 },
    { url: `${siteUrl}/blog/ai-text-natural-guide`, lastModified: new Date("2026-05-22"), changeFrequency: "monthly", priority: 0.85 },
    { url: `${siteUrl}/blog/x-post-format-guide`, lastModified: new Date("2026-05-22"), changeFrequency: "monthly", priority: 0.8 },
    // 冠婚葬祭・文書カテゴリ
    { url: `${siteUrl}/ceremony`, lastModified: new Date("2026-05-22"), changeFrequency: "weekly", priority: 0.92 },
    { url: `${siteUrl}/business`, lastModified: new Date("2026-10-26"), changeFrequency: "weekly", priority: 0.9 },
    { url: `${siteUrl}/tools/noshi-maker`, lastModified: new Date("2026-11-09"), changeFrequency: "monthly", priority: 0.85 },
    { url: `${siteUrl}/tools/koden-maker`, lastModified: new Date("2026-05-22"), changeFrequency: "monthly", priority: 0.85 },
    { url: `${siteUrl}/tools/resignation-letter`, lastModified: new Date("2026-05-22"), changeFrequency: "monthly", priority: 0.85 },
    { url: `${siteUrl}/tools/fax-cover`, lastModified: new Date("2026-05-22"), changeFrequency: "monthly", priority: 0.85 },
    { url: `${siteUrl}/blog/noshi-paper-guide`, lastModified: new Date("2026-05-22"), changeFrequency: "monthly", priority: 0.85 },
    { url: `${siteUrl}/blog/koden-writing-guide`, lastModified: new Date("2026-05-22"), changeFrequency: "monthly", priority: 0.85 },
    // PDF・画像 新規 8記事
    { url: `${siteUrl}/blog/pdf-confidential-watermark`, lastModified: blogDate("pdf-confidential-watermark"), changeFrequency: "monthly", priority: 0.85 },
    { url: `${siteUrl}/blog/pdf-draft-watermark`, lastModified: blogDate("pdf-draft-watermark"), changeFrequency: "monthly", priority: 0.85 },
    { url: `${siteUrl}/blog/pdf-remove-personal-info`, lastModified: blogDate("pdf-remove-personal-info"), changeFrequency: "monthly", priority: 0.85 },
    { url: `${siteUrl}/blog/pdf-check-metadata`, lastModified: blogDate("pdf-check-metadata"), changeFrequency: "monthly", priority: 0.85 },
    { url: `${siteUrl}/blog/heic-to-jpg-iphone`, lastModified: blogDate("heic-to-jpg-iphone"), changeFrequency: "monthly", priority: 0.85 },
    { url: `${siteUrl}/blog/id-photo-convenience-store`, lastModified: blogDate("id-photo-convenience-store"), changeFrequency: "monthly", priority: 0.85 },
    { url: `${siteUrl}/blog/resume-photo-size`, lastModified: blogDate("resume-photo-size"), changeFrequency: "monthly", priority: 0.85 },
    { url: `${siteUrl}/blog/pdf-delete-pages-guide`, lastModified: blogDate("pdf-delete-pages-guide"), changeFrequency: "monthly", priority: 0.85 },
    // 画像変換 3記事
    { url: `${siteUrl}/blog/heic-jpg-guide`, lastModified: blogDate("heic-jpg-guide"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/blog/heic-what-is`, lastModified: blogDate("heic-what-is"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/blog/image-compress-guide`, lastModified: blogDate("image-compress-guide"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/blog/image-resize-guide`, lastModified: blogDate("image-resize-guide"), changeFrequency: "monthly", priority: 0.82 },
    { url: `${siteUrl}/blog/line-photo-size-guide`, lastModified: blogDate("line-photo-size-guide"), changeFrequency: "monthly", priority: 0.85 },
    { url: `${siteUrl}/blog/android-pdf-guide`, lastModified: blogDate("android-pdf-guide"), changeFrequency: "monthly", priority: 0.83 },
    { url: `${siteUrl}/blog/estimate-guide`, lastModified: blogDate("estimate-guide"), changeFrequency: "monthly", priority: 0.85 },
    { url: `${siteUrl}/blog/hanko-create-guide`, lastModified: blogDate("hanko-create-guide"), changeFrequency: "monthly", priority: 0.83 },
    { url: `${siteUrl}/blog/tax-docs-pdf-guide`, lastModified: blogDate("tax-docs-pdf-guide"), changeFrequency: "monthly", priority: 0.87 },
    // カラーツール 5記事
    { url: `${siteUrl}/blog/hex-rgb-guide`, lastModified: blogDate("hex-rgb-guide"), changeFrequency: "monthly", priority: 0.85 },
    { url: `${siteUrl}/blog/color-palette-guide`, lastModified: blogDate("color-palette-guide"), changeFrequency: "monthly", priority: 0.83 },
    { url: `${siteUrl}/blog/css-gradient-guide`, lastModified: blogDate("css-gradient-guide"), changeFrequency: "monthly", priority: 0.85 },
    { url: `${siteUrl}/blog/contrast-ratio-guide`, lastModified: blogDate("contrast-ratio-guide"), changeFrequency: "monthly", priority: 0.87 },
    { url: `${siteUrl}/blog/web-color-basics`, lastModified: blogDate("web-color-basics"), changeFrequency: "monthly", priority: 0.82 },
    // QR・テキスト 3記事
    { url: `${siteUrl}/blog/qr-create-guide`, lastModified: blogDate("qr-create-guide"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/blog/wifi-qr-guide`, lastModified: blogDate("wifi-qr-guide"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/blog/url-shorten-guide`, lastModified: blogDate("url-shorten-guide"), changeFrequency: "monthly", priority: 0.8 },
    // 証明写真 2記事（id-photo-convenience は id-photo-convenience-store へ301統合）
    { url: `${siteUrl}/blog/id-photo-size-guide`, lastModified: blogDate("id-photo-size-guide"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/blog/id-photo-smartphone`, lastModified: blogDate("id-photo-smartphone"), changeFrequency: "monthly", priority: 0.8 },
    // 投資・お金 3記事
    { url: `${siteUrl}/blog/nisa-ideco-compare`, lastModified: blogDate("nisa-ideco-compare"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/blog/investment-beginner-guide`, lastModified: blogDate("investment-beginner-guide"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/blog/side-job-tax-guide`, lastModified: blogDate("side-job-tax-guide"), changeFrequency: "monthly", priority: 0.8 },
    // 生活・計算 3記事
    { url: `${siteUrl}/blog/shift-salary-guide`, lastModified: blogDate("shift-salary-guide"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/blog/gas-cost-guide`, lastModified: blogDate("gas-cost-guide"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/blog/point-return-guide`, lastModified: blogDate("point-return-guide"), changeFrequency: "monthly", priority: 0.8 },
    // 学生・仕事 2記事
    { url: `${siteUrl}/blog/gpa-calculation-guide`, lastModified: blogDate("gpa-calculation-guide"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/blog/resume-writing-guide`, lastModified: blogDate("resume-writing-guide"), changeFrequency: "monthly", priority: 0.8 },
    // 動画・テキスト 2記事
    { url: `${siteUrl}/blog/video-compress-guide`, lastModified: blogDate("video-compress-guide"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/blog/word-count-guide`, lastModified: blogDate("word-count-guide"), changeFrequency: "monthly", priority: 0.8 },
    // 工事・建設
    { url: `${siteUrl}/blog/construction-greeting-templates`, lastModified: blogDate("construction-greeting-templates"), changeFrequency: "monthly", priority: 0.85 },
    { url: `${siteUrl}/blog/construction-kicko-aisatsu-guide`, lastModified: blogDate("construction-kicko-aisatsu-guide"), changeFrequency: "monthly", priority: 0.85 },
    // Mochico 関連記事（Content Hub の第1弾）
    { url: `${siteUrl}/blog/oshi-goods-management`, lastModified: blogDate("oshi-goods-management"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/blog/live-goods-shopping-list`, lastModified: blogDate("live-goods-shopping-list"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/blog/share-goods-list-with-friends`, lastModified: blogDate("share-goods-list-with-friends"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/blog/random-goods-management`, lastModified: blogDate("random-goods-management"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/blog/prevent-duplicate-goods`, lastModified: blogDate("prevent-duplicate-goods"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/blog/goods-list-spreadsheet`, lastModified: blogDate("goods-list-spreadsheet"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/blog/mochico-how-to-use`, lastModified: blogDate("mochico-how-to-use"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/blog/yonezu-ghost-tour-goods`, lastModified: blogDate("yonezu-ghost-tour-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/k-arena-yokohama-guide`, lastModified: blogDate("k-arena-yokohama-guide"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/k-arena-yokohama-hotels`, lastModified: blogDate("k-arena-yokohama-hotels"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/lala-arena-tokyo-bay-hotels`, lastModified: blogDate("lala-arena-tokyo-bay-hotels"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/live-ensei-checklist`, lastModified: blogDate("live-ensei-checklist"), changeFrequency: "weekly", priority: 0.8 },
    // SNS Starter Kit 関連記事（運営者向け2本・開発者向け2本）
    { url: `${siteUrl}/blog/community-sns-how-to-own`, lastModified: blogDate("community-sns-how-to-own"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/blog/claude-code-community-sns`, lastModified: blogDate("claude-code-community-sns"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/blog/supabase-community-sns-security`, lastModified: blogDate("supabase-community-sns-security"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/blog/community-sns-moderation`, lastModified: blogDate("community-sns-moderation"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/blog/osaka-jo-hall-guide`, lastModified: blogDate("osaka-jo-hall-guide"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/marine-messe-fukuoka-guide`, lastModified: blogDate("marine-messe-fukuoka-guide"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/sekisui-heim-super-arena-guide`, lastModified: blogDate("sekisui-heim-super-arena-guide"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/port-messe-nagoya-guide`, lastModified: blogDate("port-messe-nagoya-guide"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/vtuber-live-goods-guide`, lastModified: blogDate("vtuber-live-goods-guide"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/enhypen-blood-saga-tokyo-dome-goods`, lastModified: blogDate("enhypen-blood-saga-tokyo-dome-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/snowman-all-suite-fukuoka-goods`, lastModified: blogDate("snowman-all-suite-fukuoka-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/mrs-green-apple-shadows-kobe-goods`, lastModified: blogDate("mrs-green-apple-shadows-kobe-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/number-i-no3-tour-goods`, lastModified: blogDate("number-i-no3-tour-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/yoasobi-superplanet-tokyo-dome-goods`, lastModified: blogDate("yoasobi-superplanet-tokyo-dome-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/tokyo-dome-guide`, lastModified: blogDate("tokyo-dome-guide"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/kyocera-dome-osaka-guide`, lastModified: blogDate("kyocera-dome-osaka-guide"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/paypay-dome-fukuoka-guide`, lastModified: blogDate("paypay-dome-fukuoka-guide"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/glion-arena-kobe-guide`, lastModified: blogDate("glion-arena-kobe-guide"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/bigbang-xx-cosmos-japan-goods`, lastModified: blogDate("bigbang-xx-cosmos-japan-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/le-sserafim-pureflow-kyocera-goods`, lastModified: blogDate("le-sserafim-pureflow-kyocera-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/kawaii-lab-live-goods`, lastModified: blogDate("kawaii-lab-live-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/vantelin-dome-nagoya-guide`, lastModified: blogDate("vantelin-dome-nagoya-guide"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/tokyo-garden-theater-guide`, lastModified: blogDate("tokyo-garden-theater-guide"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/milk-shakariki-revolution-aichi-goods`, lastModified: blogDate("milk-shakariki-revolution-aichi-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/hey-say-jump-juliet-fukuoka-goods`, lastModified: blogDate("hey-say-jump-juliet-fukuoka-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/txt-steal-the-wind-fukuoka-goods`, lastModified: blogDate("txt-steal-the-wind-fukuoka-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/aichi-sky-expo-guide`, lastModified: blogDate("aichi-sky-expo-guide"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/hinatazaka46-hinakuri-2026-goods`, lastModified: blogDate("hinatazaka46-hinakuri-2026-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/andteam-mark-on-you-goods`, lastModified: blogDate("andteam-mark-on-you-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/illit-press-start-encore-goods`, lastModified: blogDate("illit-press-start-encore-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/starto-countdown-2026-goods`, lastModified: blogDate("starto-countdown-2026-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/lala-arena-tokyo-bay-guide`, lastModified: blogDate("lala-arena-tokyo-bay-guide"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/uverworld-abunai-tour-2026-goods`, lastModified: blogDate("uverworld-abunai-tour-2026-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/fukuyama-kanshasai-2026-goods`, lastModified: blogDate("fukuyama-kanshasai-2026-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/travis-japan-jewelry-basket-goods`, lastModified: blogDate("travis-japan-jewelry-basket-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/bts-arirang-japan-goods`, lastModified: blogDate("bts-arirang-japan-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/rof-mao-3rd-live-tri-all-in-goods`, lastModified: blogDate("rof-mao-3rd-live-tri-all-in-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/bluearchive-popup-shop-2027-goods`, lastModified: blogDate("bluearchive-popup-shop-2027-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/haikyu-zenkoku-ensei-second-lap-goods`, lastModified: blogDate("haikyu-zenkoku-ensei-second-lap-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/rayearth-popup-yurakucho-2027-goods`, lastModified: blogDate("rayearth-popup-yurakucho-2027-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/heroaca-exhibition-sendai-goods`, lastModified: blogDate("heroaca-exhibition-sendai-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/fujii-kaze-prema-world-tour-2027-goods`, lastModified: blogDate("fujii-kaze-prema-world-tour-2027-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/sutopuri-dear-you-fanmeeting-2027-goods`, lastModified: blogDate("sutopuri-dear-you-fanmeeting-2027-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/irumakun-10th-anniversary-popup-2027-goods`, lastModified: blogDate("irumakun-10th-anniversary-popup-2027-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/snow-miku-2027-goods`, lastModified: blogDate("snow-miku-2027-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/mrs-green-apple-harmony2-goods`, lastModified: blogDate("mrs-green-apple-harmony2-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/the-rampage-countdown-2026-2027-goods`, lastModified: blogDate("the-rampage-countdown-2026-2027-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/skzoo-winter-village-popup-seoul-goods`, lastModified: blogDate("skzoo-winter-village-popup-seoul-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/bigbang-xx-cosmos-jakarta-popup-goods`, lastModified: blogDate("bigbang-xx-cosmos-jakarta-popup-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/tougen-anki-tower-records-popup-vol2-goods`, lastModified: blogDate("tougen-anki-tower-records-popup-vol2-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/yuzuru-hanyu-white-box-tour-goods`, lastModified: blogDate("yuzuru-hanyu-white-box-tour-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/skryu-a-hall-new-world-tour-goods`, lastModified: blogDate("skryu-a-hall-new-world-tour-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/hybe-official-character-popup-yongsan-goods`, lastModified: blogDate("hybe-official-character-popup-yongsan-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/frieren-okawa-bukubu-vol2-goods`, lastModified: blogDate("frieren-okawa-bukubu-vol2-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/rou-sho-dual-edge-goods`, lastModified: blogDate("rou-sho-dual-edge-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/bruno-mars-romantic-tour-2027-goods`, lastModified: blogDate("bruno-mars-romantic-tour-2027-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/x-monogatari-holox-exhibition-goods`, lastModified: blogDate("x-monogatari-holox-exhibition-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/ff40th-exhibition-tokyo-goods`, lastModified: blogDate("ff40th-exhibition-tokyo-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/back-number-popup-2027-goods`, lastModified: blogDate("back-number-popup-2027-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/heroaca-yomiuriland-2027-goods`, lastModified: blogDate("heroaca-yomiuriland-2027-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/bungo-stray-dogs-tokyo-station-popup-2027-goods`, lastModified: blogDate("bungo-stray-dogs-tokyo-station-popup-2027-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/city-hunter-popup-nagoya-2027-goods`, lastModified: blogDate("city-hunter-popup-nagoya-2027-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/evan-everlasting-tokyo-goods`, lastModified: blogDate("evan-everlasting-tokyo-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/matsui-yusei-exhibition-tokyo-goods`, lastModified: blogDate("matsui-yusei-exhibition-tokyo-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/twisted-wonderland-exhibition-ueno-goods`, lastModified: blogDate("twisted-wonderland-exhibition-ueno-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/yamato-house-premist-dome-guide`, lastModified: blogDate("yamato-house-premist-dome-guide"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/belluna-dome-guide`, lastModified: blogDate("belluna-dome-guide"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/toyota-arena-tokyo-guide`, lastModified: blogDate("toyota-arena-tokyo-guide"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/shibuya-beam-gallery-guide`, lastModified: blogDate("shibuya-beam-gallery-guide"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/tokyo-national-museum-hyokeikan-guide`, lastModified: blogDate("tokyo-national-museum-hyokeikan-guide"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/yomiuriland-event-guide`, lastModified: blogDate("yomiuriland-event-guide"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/tokyo-station-ichiban-plaza-guide`, lastModified: blogDate("tokyo-station-ichiban-plaza-guide"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/yurakucho-marui-8f-guide`, lastModified: blogDate("yurakucho-marui-8f-guide"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/matsuzakaya-ueno-event-hall-guide`, lastModified: blogDate("matsuzakaya-ueno-event-hall-guide"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/bigbang-xx-cosmos-kuala-lumpur-popup-goods`, lastModified: blogDate("bigbang-xx-cosmos-kuala-lumpur-popup-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/kansai-junior-concert-2027-goods`, lastModified: blogDate("kansai-junior-concert-2027-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/da-ice-day-dome-phase-2027-goods`, lastModified: blogDate("da-ice-day-dome-phase-2027-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/befirst-dome-tour-2027-goods`, lastModified: blogDate("befirst-dome-tour-2027-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/equal-love-tokyo-dome-goods`, lastModified: blogDate("equal-love-tokyo-dome-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/ado-utattemita-tour-2027-goods`, lastModified: blogDate("ado-utattemita-tour-2027-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/pjsekai-colorful-live-6th-goods`, lastModified: blogDate("pjsekai-colorful-live-6th-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/jeonghan-joshua-dreaming-japan-goods`, lastModified: blogDate("jeonghan-joshua-dreaming-japan-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/nexz-saucin-the-world-japan-goods`, lastModified: blogDate("nexz-saucin-the-world-japan-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/starglow-aurora-arena-tour-goods`, lastModified: blogDate("starglow-aurora-arena-tour-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/nogizaka-star-tanjo-six-live-goods`, lastModified: blogDate("nogizaka-star-tanjo-six-live-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/glay-exofire-arena-tour-goods`, lastModified: blogDate("glay-exofire-arena-tour-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/king-gnu-kickoff-dome-goods`, lastModified: blogDate("king-gnu-kickoff-dome-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/voltaction-evolve-goods`, lastModified: blogDate("voltaction-evolve-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/hololive-records-music-stage-2027-goods`, lastModified: blogDate("hololive-records-music-stage-2027-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/hololive-our-new-symphony-seoul-goods`, lastModified: blogDate("hololive-our-new-symphony-seoul-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/chiikawa-9090-popup-2027-goods`, lastModified: blogDate("chiikawa-9090-popup-2027-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/genshin-yukiguni-fantasia-popup-goods`, lastModified: blogDate("genshin-yukiguni-fantasia-popup-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/laposta-2027-jo1-goods`, lastModified: blogDate("laposta-2027-jo1-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/laposta-2027-ini-goods`, lastModified: blogDate("laposta-2027-ini-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/laposta-2027-dxteen-goods`, lastModified: blogDate("laposta-2027-dxteen-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/laposta-2027-ko1keyz-goods`, lastModified: blogDate("laposta-2027-ko1keyz-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/laposta-2027-mei-goods`, lastModified: blogDate("laposta-2027-mei-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/laposta-2027-issue-goods`, lastModified: blogDate("laposta-2027-issue-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/kawaii-lab-5th-tour-fruits-zipper-goods`, lastModified: blogDate("kawaii-lab-5th-tour-fruits-zipper-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/kawaii-lab-5th-tour-candy-tune-goods`, lastModified: blogDate("kawaii-lab-5th-tour-candy-tune-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/kawaii-lab-5th-tour-sweet-steady-goods`, lastModified: blogDate("kawaii-lab-5th-tour-sweet-steady-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/kawaii-lab-5th-tour-cutie-street-goods`, lastModified: blogDate("kawaii-lab-5th-tour-cutie-street-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/kawaii-lab-5th-tour-more-star-goods`, lastModified: blogDate("kawaii-lab-5th-tour-more-star-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/niziu-fes-2026-goods`, lastModified: blogDate("niziu-fes-2026-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/kitakyushu-messe-guide`, lastModified: blogDate("kitakyushu-messe-guide"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/bump-of-chicken-ratio-clavis-goods`, lastModified: blogDate("bump-of-chicken-ratio-clavis-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/ig-arena-guide`, lastModified: blogDate("ig-arena-guide"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/sakurazaka46-16th-backs-live-goods`, lastModified: blogDate("sakurazaka46-16th-backs-live-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/electronic-stamp-guide`, lastModified: blogDate("electronic-stamp-guide"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/blog/invoice-receipt-pdf-guide`, lastModified: blogDate("invoice-receipt-pdf-guide"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/blog/business-contract-nda-guide`, lastModified: blogDate("business-contract-nda-guide"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/blog/kis-my-ft2-fan-is-kyocera-goods`, lastModified: blogDate("kis-my-ft2-fan-is-kyocera-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/naniwa-danshi-nd5-plus-countdown-goods`, lastModified: blogDate("naniwa-danshi-nd5-plus-countdown-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/yoyogi-national-gymnasium-guide`, lastModified: blogDate("yoyogi-national-gymnasium-guide"), changeFrequency: "weekly", priority: 0.8 },
    // 2026-11-15 トレンド型・ストック型（公開後に日付の更新が必要。各記事の確認日を参照）
    { url: `${siteUrl}/blog/jump-festa-2027-goods`, lastModified: blogDate("jump-festa-2027-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/comiket-109-ticket-guide`, lastModified: blogDate("comiket-109-ticket-guide"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/shijukunichi-keisan`, lastModified: blogDate("shijukunichi-keisan"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/blog/mochu-hagaki-itsumade`, lastModified: blogDate("mochu-hagaki-itsumade"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/blog/disney-christmas-2026-goods`, lastModified: blogDate("disney-christmas-2026-goods"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/blog/disney-christmas-2026-guide`, lastModified: blogDate("disney-christmas-2026-guide"), changeFrequency: "weekly", priority: 0.8 },
    // 税金・社会保険 3記事
    { url: `${siteUrl}/blog/jumin-zei-guide`, lastModified: blogDate("jumin-zei-guide"), changeFrequency: "monthly", priority: 0.85 },
    { url: `${siteUrl}/blog/shakai-hoken-guide`, lastModified: blogDate("shakai-hoken-guide"), changeFrequency: "monthly", priority: 0.85 },
    // 開発者ツール
    { url: `${siteUrl}/dev`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.9 },
    // 計算・生活カテゴリ
    { url: `${siteUrl}/calc`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.9 },
    { url: `${siteUrl}/life`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.9 },
    // カラーツール
    { url: `${siteUrl}/color`, lastModified: new Date("2026-06-02"), changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteUrl}/tools/hex-rgb-converter`, lastModified: new Date("2026-06-02"), changeFrequency: "monthly", priority: 0.85 },
    { url: `${siteUrl}/tools/color-palette`, lastModified: new Date("2026-06-02"), changeFrequency: "monthly", priority: 0.83 },
    { url: `${siteUrl}/tools/gradient-generator`, lastModified: new Date("2026-06-02"), changeFrequency: "monthly", priority: 0.83 },
    { url: `${siteUrl}/tools/contrast-checker`, lastModified: new Date("2026-06-02"), changeFrequency: "monthly", priority: 0.85 },
    { url: `${siteUrl}/tools/pdf-rotate`, lastModified: TOOL_LAUNCH, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/tools/pdf-watermark`, lastModified: TOOL_LAUNCH, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/tools/pdf-delete-pages`, lastModified: TOOL_LAUNCH, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/tools/pdf-reorder`, lastModified: TOOL_LAUNCH, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/tools/pdf-password`, lastModified: TOOL_LAUNCH, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/tools/pdf-metadata-remover`, lastModified: TOOL_LAUNCH, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/tools/chatgpt-format`, lastModified: new Date("2026-05-22"), changeFrequency: "monthly", priority: 0.85 },
    { url: `${siteUrl}/tools/ai-humanize`, lastModified: new Date("2026-05-22"), changeFrequency: "monthly", priority: 0.85 },
    { url: `${siteUrl}/tools/x-post-preview`, lastModified: new Date("2026-05-22"), changeFrequency: "monthly", priority: 0.85 },
    { url: `${siteUrl}/tools/note-format`, lastModified: new Date("2026-05-22"), changeFrequency: "monthly", priority: 0.85 },
    { url: `${siteUrl}/privacy`, lastModified: new Date("2026-05-01"), changeFrequency: "yearly", priority: 0.3 },
    { url: `${siteUrl}/terms`, lastModified: new Date("2026-05-01"), changeFrequency: "yearly", priority: 0.3 },
    // 補助金・助成金診断セカンドライン
    { url: `${siteUrl}/subsidy`, lastModified: new Date("2026-05-23"), changeFrequency: "weekly", priority: 0.95 },
    { url: `${siteUrl}/subsidy/list`, lastModified: new Date("2026-05-23"), changeFrequency: "weekly", priority: 0.85 },
    { url: `${siteUrl}/subsidy/area`, lastModified: new Date("2026-05-23"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/subsidy/purpose`, lastModified: new Date("2026-05-23"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/subsidy/news`, lastModified: new Date("2026-05-23"), changeFrequency: "weekly", priority: 0.85 },
  ];

  // 各ツールページ
  const toolRoutes: MetadataRoute.Sitemap = tools.map((tool) => ({
    url: `${siteUrl}${tool.href}`,
    lastModified: QUALITY_UPDATED_TOOL_IDS.has(tool.id) ? QUALITY_TOOL_UPDATED : WEEKLY_UPDATED_TOOL_IDS.has(tool.id) ? WEEKLY_TOOL_UPDATED : NEWEST_UPDATED_TOOL_IDS.has(tool.id) ? NEWEST_TOOL_UPDATED : LATEST_UPDATED_TOOL_IDS.has(tool.id) ? LATEST_TOOL_UPDATED : RECENTLY_UPDATED_TOOL_IDS.has(tool.id) ? TOOL_UPDATED : TOOL_LAUNCH,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  // 同じ URL が静的リストとツール一覧の両方に載ると、サイトマップに重複して出てしまう。
  // ツール一覧側（更新日を反映している）を優先して1件にまとめる。
  const byUrl = new Map<string, MetadataRoute.Sitemap[number]>();
  for (const route of [...staticRoutes, ...toolRoutes]) byUrl.set(route.url, route);
  return [...byUrl.values()];
}
