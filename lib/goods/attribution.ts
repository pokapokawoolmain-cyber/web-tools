// ============================================================
// 流入元の計測（ACOS のファネル用）。共通の定義（サーバー・クライアント共用）
//
//   * 訪問: 紹介ページ・テンプレートページ・共有リンクを開いた回数と、ボタンの押下を «件数だけ» 数える
//     （日付 × 種類 × 記事slug）。個人・端末・IP・共有トークンは記録しない。
//   * 登録の流入元: 最初に来たページの種類と utm_source / utm_campaign を Cookie（mochico_src・30日）に
//     入れておき、ログイン直後に «登録して24時間以内の人だけ» 1回記録して Cookie を消す（middleware）。
//   定義の正は supabase-goods/supabase/migrations/20261208000000_mochico_acquisition.sql
// ============================================================
export const SRC_COOKIE = "mochico_src";
export const SRC_COOKIE_PATH = "/mochico";
export const SRC_COOKIE_MAX_AGE = 60 * 60 * 24 * 30;

export type Entry = "lp" | "template" | "share";
export type VisitKind = Entry | "template_start" | "share_cta" | "event_view" | "official_link" | "calendar_add" | "plan_open";
/** ブラウザから送ってよい種類（share は共有リンクの入口でサーバーが数える） */
export const BEACON_KINDS: readonly VisitKind[] = ["lp", "template", "template_start", "share_cta", "event_view", "official_link", "calendar_add", "plan_open"];
/** アプリ内（登録直後の「人気のリストから始める」）から開いたときの utm_campaign。流入元（登録のきっかけ）としては記録しない */
export const IN_APP_CAMPAIGN = "app-start";
/** 「開いた回数」の種類。同じタブで同じページを何度開いても1回だけ送る（再読み込み・戻るで水増ししない） */
export const VIEW_KINDS: readonly VisitKind[] = ["lp", "template", "event_view"];

const VALUE_RE = /^[A-Za-z0-9_-]{0,64}$/;
export const cleanValue = (v: string | null | undefined): string => (v && VALUE_RE.test(v) ? v : "");

/** 国別の紹介ページと一覧（/mochico/tw・sg・kr） */
export type Market = "tw" | "sg" | "kr";
/**
 * 国別ページの計測の名前。どの国のページかを campaign の先頭に付ける（DB の形は変えない）
 *   直接来た人は "tw"、記事から来た人は "tw--<記事slug>"。国ごとの合計は先頭の2文字で足し合わせる
 */
export const marketCampaign = (market: Market | undefined, campaign: string): string =>
  !market ? campaign : cleanValue(campaign ? `${market}--${campaign}`.slice(0, 64) : market);

export function encodeSrc(entry: Entry, source: string, campaign: string): string {
  return [entry, cleanValue(source), cleanValue(campaign)].join(".");
}

export function decodeSrc(raw: string | undefined | null): { entry: Entry; source: string; campaign: string } | null {
  if (!raw) return null;
  const [entry, source = "", campaign = ""] = raw.split(".");
  if (entry !== "lp" && entry !== "template" && entry !== "share") return null;
  return { entry, source: cleanValue(source), campaign: cleanValue(campaign) };
}

/** 計測から外すアクセス（クローラー・リンクプレビュー・監視） */
export const isBotUa = (ua: string | null | undefined): boolean =>
  !ua || /bot|crawl|spider|slurp|preview|facebookexternalhit|embedly|headless|lighthouse|monitor|curl|wget|python|node-fetch|axios/i.test(ua);

/** 先読み（リンクを押していないのにブラウザや Next.js が先に取りに来るアクセス）。「開いた」には数えない */
export const isPrefetch = (h: { get(name: string): string | null }): boolean =>
  h.get("next-router-prefetch") !== null || /prefetch|prerender/i.test(`${h.get("sec-purpose") ?? ""} ${h.get("purpose") ?? ""} ${h.get("x-moz") ?? ""}`);

/** Cookie の文字列（document.cookie）から、最初に来た入口の記事slug を読む。無ければ '' */
export const campaignFromCookies = (cookies: string): string =>
  decodeSrc(cookies.split("; ").find((c) => c.startsWith(`${SRC_COOKIE}=`))?.slice(SRC_COOKIE.length + 1))?.campaign ?? "";
