// ============================================================
// ToolBox 本体で GA4 と広告を動かさないページ
//
// /orders/<アクセス用トークン> … 注文ページ。URL そのものが閲覧の鍵なので、外部の解析サービスへ
//   ページの URL を送らない（2026-12-18、GA4 のページパスにトークンが記録されていたのを確認）。
// /pro/ops … 運用者の画面。注文へのリンク（トークン入り）が並ぶ。
//
// ここに入れたページへ別ページからクライアント遷移すると、GA4 の拡張計測が履歴の変化で
// page_view を送るため、リンクは next/link ではなく通常の <a>（全体の再読み込み）にすること。
// ============================================================
export const TOOLBOX_PRIVATE_PATH_RE = /^\/(orders|pro\/ops)(\/|$)/;

export const isToolboxPrivatePath = (pathname: string) => TOOLBOX_PRIVATE_PATH_RE.test(pathname);
