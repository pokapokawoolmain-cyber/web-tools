// ============================================================
// 海外向けブログ（/blog/tw・/blog/kr・/blog/en）の型
//   * 日本語記事の直訳ではなく、国ごとに組み直した記事をデータで持つ（表示は app/blog/_components/overseas）
//   * 日程・価格・販売時間は公式ページで確認したものだけ書く。未発表のものは「未発表」と書き、推測で埋めない
//   * 文中で使える書き方： **太字** ／ [文字](URL) ／ {¥5500}＝円＋現地通貨の目安 ／ {rate}＝換算の基準 ／ {rateDate}＝レートの日付
// ============================================================
import type { Locale } from "@/lib/mochico/i18n/locales";

export type Region = "tw" | "kr" | "en";
export const REGIONS: Region[] = ["tw", "kr", "en"];

export const REGION: Record<Region, { locale: Locale; htmlLang: string; hreflang: string; ogLocale: string; font: string; mochico: string }> = {
  tw: { locale: "zh-TW", htmlLang: "zh-Hant-TW", hreflang: "zh-TW", ogLocale: "zh_TW", font: "Noto Sans TC", mochico: "/mochico/tw" },
  kr: { locale: "ko", htmlLang: "ko", hreflang: "ko", ogLocale: "ko_KR", font: "Noto Sans KR", mochico: "/mochico/kr" },
  en: { locale: "en", htmlLang: "en", hreflang: "en", ogLocale: "en_US", font: "Noto Sans", mochico: "/mochico?lang=en" },
};

export interface PickItem {
  name: string;
  note?: string;
  price: number;
}

export type Block =
  | { t: "p"; text: string }
  | { t: "h3"; text: string }
  | { t: "ul" | "ol"; items: string[] }
  | { t: "table"; caption: string; head: string[]; rows: string[][]; note?: string }
  | { t: "card"; kind: "point" | "caution" | "memo" | "info"; label: string; text: string }
  | { t: "timeline"; items: { date: string; text: string; hot?: boolean }[] }
  | { t: "links"; items: { href: string; title: string; icon: string }[] }
  /** 金額を計算できる一覧。jpy = 日本の定価（現地通貨の目安を併記）、それ以外は公式の現地価格をそのまま使う */
  | { t: "picker"; currency: "JPY" | "TWD" | "SGD"; items: PickItem[] }
  /** Mochico への導線 */
  | { t: "cta"; title: string; text: string; href: string; label: string };

export interface Section {
  id: string;
  title: string;
  blocks: Block[];
}

export interface OverseasEvent {
  name: string;
  performer: string;
  start: string;
  door?: string;
  venue: string;
  city: string;
  country: string;
  url: string;
}

export interface OverseasPost {
  region: Region;
  slug: string;
  kind: "live" | "venue";
  title: string;
  description: string;
  keywords: string[];
  h1: string;
  lead: string;
  stickers: string[];
  publishedAt: string;
  updatedAt?: string;
  theme?: "yoasobi";
  /** 同じ公演を扱う各国版（hreflang でつなぐ）。lib/overseas/alternates.ts のキー */
  cluster?: string;
  /** 冒頭の「非公式」の注意書き。アーティスト以外（ゲームなど）の記事で差し替える */
  unofficial?: string;
  og: { kicker: string; title: string; lines: string[] };
  tldr: string[];
  sections: Section[];
  faqs: { q: string; a: string }[];
  sources: { href: string; label: string }[];
  events?: OverseasEvent[];
  /** 会場ガイドの構造化データ */
  place?: { name: string; street: string; city: string; country: string; url: string };
  /** 同じ地域の中で先に見せたい記事 */
  related: string[];
}
