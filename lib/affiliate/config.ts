// ============================================================
// アフィリエイト枠の設定（リンクの差し替えはこのファイルだけで済む）
//
// - リンクが空の枠は、本番では何も描画しない（空の枠・リンク切れを出さない）
// - 価格・在庫・体験談は書かない
// ============================================================

import type { AreaKey } from "./areas";

/** A8.net などで発行した広告リンク。pixel は広告コードに付いている 1×1 画像の URL（計測用。あれば必ず入れる） */
export type AdLink = { href: string; pixel?: string };

/**
 * 遠征枠：じゃらんnet（A8.net）
 * A8 は広告コードの改変（文言・行き先・画像サイズの変更、リンクだけの取り出し）を禁じているため、発行されたコードを一字も変えずに貼る。
 * https://support.a8.net/a8/as/faq/2004/08/post_40.html
 */
/** エリアごとの「商品リンク」。行き先は jalanAreaUrl(エリア)、文字は AREAS のエリア名で発行する。無いエリアはバナーで案内する */
export const JALAN_AREA_HTML: Partial<Record<AreaKey, string>> = {
  yokohama: `<a href="https://px.a8.net/svt/ejp?a8mat=4BJ1I1+GGEBOY+14CS+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.jalan.net%2F140000%2FLRG_140200%2F" rel="nofollow">横浜</a>
<img border="0" width="1" height="1" src="https://www17.a8.net/0.gif?a8mat=4BJ1I1+GGEBOY+14CS+BW8O2" alt="">`,
  kumamoto: `<a href="https://px.a8.net/svt/ejp?a8mat=4BJ1I1+GGEBOY+14CS+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.jalan.net%2F430000%2FLRG_430200%2F" rel="nofollow">熊本</a>
<img border="0" width="1" height="1" src="https://www18.a8.net/0.gif?a8mat=4BJ1I1+GGEBOY+14CS+BW8O2" alt="">`,
  suidobashi: `<a href="https://px.a8.net/svt/ejp?a8mat=4BJ1I1+GGEBOY+14CS+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.jalan.net%2F130000%2FLRG_136500%2F" rel="nofollow">東京ドーム周辺</a>
<img border="0" width="1" height="1" src="https://www18.a8.net/0.gif?a8mat=4BJ1I1+GGEBOY+14CS+BW8O2" alt="">`,
  sendai: `<a href="https://px.a8.net/svt/ejp?a8mat=4BJ1I1+GGEBOY+14CS+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.jalan.net%2F040000%2FLRG_040200%2F" rel="nofollow">仙台</a>
<img border="0" width="1" height="1" src="https://www16.a8.net/0.gif?a8mat=4BJ1I1+GGEBOY+14CS+BW8O2" alt="">`,
  namba: `<a href="https://px.a8.net/svt/ejp?a8mat=4BJ1I1+GGEBOY+14CS+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.jalan.net%2F270000%2FLRG_272900%2F" rel="nofollow">なんば・心斎橋</a>
<img border="0" width="1" height="1" src="https://www17.a8.net/0.gif?a8mat=4BJ1I1+GGEBOY+14CS+BW8O2" alt="">`,
  fukuoka: `<a href="https://px.a8.net/svt/ejp?a8mat=4BJ1I1+GGEBOY+14CS+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.jalan.net%2F400000%2FLRG_400100%2F" rel="nofollow">博多・天神</a>
<img border="0" width="1" height="1" src="https://www12.a8.net/0.gif?a8mat=4BJ1I1+GGEBOY+14CS+BW8O2" alt="">`,
};
/** 商品リンクが無いエリアの公演が残っているあいだ、枠の上に出すバナー */
export const JALAN_BANNER_HTML = `<a href="https://px.a8.net/svt/ejp?a8mat=4BJ1I1+GGEBOY+14CS+6C9LD" rel="nofollow">
<img border="0" width="120" height="60" alt="" src="https://www25.a8.net/svt/bgt?aid=261228889995&wid=001&eno=01&mid=s00000005230001065000&mc=1"></a>
<img border="0" width="1" height="1" src="https://www17.a8.net/0.gif?a8mat=4BJ1I1+GGEBOY+14CS+6C9LD" alt="">`;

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
