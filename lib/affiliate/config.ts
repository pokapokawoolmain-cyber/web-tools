// ============================================================
// アフィリエイト枠の設定（リンクの差し替えはこのファイルだけで済む）
//
// - リンクが空の枠は、本番では何も描画しない（空の枠・リンク切れを出さない）
// - プレビュー環境（VERCEL_ENV=preview）でだけ、遠征枠・会計枠を「確認用」の通常リンクで表示する
//   必需品枠は、リンクを設定するまでプレビューでも表示しない
// - 価格・在庫・体験談は書かない
// ============================================================

/** A8.net などで発行した広告リンク。pixel は広告コードに付いている 1×1 画像の URL（計測用。あれば必ず入れる） */
export type AdLink = { href: string; pixel?: string };

/**
 * 遠征枠：じゃらんnet（A8.net）
 * - deepLink: A8 の「商品リンク」で発行した URL。a8ejpredirect=… を含むもの。行き先だけを各エリアに差し替えて使う
 * - fallback: 商品リンクが使えない場合の通常の広告リンク（全エリア共通の行き先になる）
 */
export const JALAN: { deepLink: AdLink | null; fallback: AdLink | null } = {
  deepLink: null,
  fallback: null,
};

/** 会計枠：クラウド会計ソフト freee会計（A8.net・Wiz） */
export const FREEE: AdLink | null = null;

export type EssentialKey = "binoculars" | "earplugs" | "acrylic-case" | "card-file";
/** 必需品枠：楽天アフィリエイトの承認後に入れる。入っているものだけを表示し、1つも無ければ枠ごと出さない */
export const ESSENTIAL_LINKS: Record<EssentialKey, AdLink | null> = {
  binoculars: null,
  earplugs: null,
  "acrylic-case": null,
  "card-file": null,
};

export const isPreview = () => process.env.VERCEL_ENV === "preview" || process.env.AFFILIATE_PREVIEW === "1";

const REDIRECT_PARAM = "a8ejpredirect";

/** A8 の商品リンクの行き先を差し替える。商品リンクの形でなければ null */
export function withRedirect(deepLink: string, target: string): string | null {
  const url = new URL(deepLink);
  if (!url.searchParams.has(REDIRECT_PARAM)) return null;
  url.searchParams.set(REDIRECT_PARAM, target);
  return url.toString();
}

export type ResolvedLink = { href: string; /** 広告リンクが未設定の確認用リンク */ draft: boolean };

export function resolveJalan(target: string, jalan = JALAN, preview = isPreview()): ResolvedLink | null {
  const deep = jalan.deepLink && withRedirect(jalan.deepLink.href, target);
  if (deep) return { href: deep, draft: false };
  if (jalan.fallback) return { href: jalan.fallback.href, draft: false };
  return preview ? { href: target, draft: true } : null;
}

export function resolveFreee(link = FREEE, preview = isPreview()): ResolvedLink | null {
  if (link) return { href: link.href, draft: false };
  return preview ? { href: "https://www.freee.co.jp/personal-business/accounting/", draft: true } : null;
}
