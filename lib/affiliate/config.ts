// ============================================================
// アフィリエイト枠の設定（リンクの差し替えはこのファイルだけで済む）
//
// - リンクが空の枠は、本番では何も描画しない（空の枠・リンク切れを出さない）
// - プレビュー環境（VERCEL_ENV=preview）でだけ、遠征枠を「確認用」の通常リンクで表示する
//   必需品枠は、リンクを設定するまでプレビューでも表示しない
// - 価格・在庫・体験談は書かない
// ============================================================

/** A8.net などで発行した広告リンク。pixel は広告コードに付いている 1×1 画像の URL（計測用。あれば必ず入れる） */
export type AdLink = { href: string; pixel?: string };

/**
 * 遠征枠：じゃらんnet（A8.net）
 * - deepLink: A8 の「商品リンク」で発行した URL。a8ejpredirect=… を含むもの。行き先だけを各エリアに差し替えて使う
 * - bannerHtml: 商品リンクが無いあいだに使うバナーの広告コード。A8 は広告素材の改変（文言・画像サイズの変更など）を
 *   禁じているため、発行されたコードを一字も変えずに貼る。リンクだけを取り出して自作のボタンに付けない
 *   https://a8pr.jp/2019/09/02/（A8スタッフブログ「広告リンクコードの変更についてのお知らせと改変について」）
 * deepLink があればそちらを優先する
 */
export const JALAN: { deepLink: AdLink | null; bannerHtml: string | null } = {
  deepLink: null,
  bannerHtml: `<a href="https://px.a8.net/svt/ejp?a8mat=4BJ1I1+GGEBOY+14CS+6C9LD" rel="nofollow">
<img border="0" width="120" height="60" alt="" src="https://www25.a8.net/svt/bgt?aid=261228889995&wid=001&eno=01&mid=s00000005230001065000&mc=1"></a>
<img border="0" width="1" height="1" src="https://www17.a8.net/0.gif?a8mat=4BJ1I1+GGEBOY+14CS+6C9LD" alt="">`,
};

/** 会計枠：freee会計（A8.net・株式会社Wiz）のテキスト広告。発行されたコードのまま載せる。行き先は Wiz の問い合わせフォーム */
export const FREEE_HTML: string | null = `<a href="https://px.a8.net/svt/ejp?a8mat=4BJ1I2+4620I+3SPO+9FDXOI" rel="nofollow">クラウド記帳代行で会計を自動化【freee会計】</a>
<img border="0" width="1" height="1" src="https://www14.a8.net/0.gif?a8mat=4BJ1I2+4620I+3SPO+9FDXOI" alt="">`;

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

export function resolveJalan(target: string, jalan: Pick<typeof JALAN, "deepLink"> = JALAN, preview = isPreview()): ResolvedLink | null {
  const deep = jalan.deepLink && withRedirect(jalan.deepLink.href, target);
  if (deep) return { href: deep, draft: false };
  return preview ? { href: target, draft: true } : null;
}
