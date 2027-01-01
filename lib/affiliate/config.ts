// ============================================================
// アフィリエイト枠の設定（リンクの差し替えはこのファイルだけで済む）
//
// - リンクが空の枠は、本番では何も描画しない（空の枠・リンク切れを出さない）
// - 価格・在庫・体験談は書かない
// ============================================================

import type { AreaKey } from "./areas";

/**
 * 遠征枠：じゃらんnet（A8.net）
 * A8 は広告コードの改変（文言・行き先・画像サイズの変更、リンクだけの取り出し）を禁じているため、発行されたコードを一字も変えずに貼る。
 * https://support.a8.net/a8/as/faq/2004/08/post_40.html
 */
/** エリアごとの「商品リンク」。行き先は jalanAreaUrl(エリア)、文字は AREAS のエリア名で発行する。無いエリアはバナーで案内する */
export const JALAN_AREA_HTML: Partial<Record<AreaKey, string>> = {
  funabashi: `<a href="https://px.a8.net/svt/ejp?a8mat=4BJ1I1+GGEBOY+14CS+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.jalan.net%2F120000%2FLRG_120500%2F" rel="nofollow">船橋・舞浜・幕張</a>
<img border="0" width="1" height="1" src="https://www17.a8.net/0.gif?a8mat=4BJ1I1+GGEBOY+14CS+BW8O2" alt="">`,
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
  shibuya: `<a href="https://px.a8.net/svt/ejp?a8mat=4BJ1I1+GGEBOY+14CS+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.jalan.net%2F130000%2FLRG_138300%2F" rel="nofollow">渋谷・目黒</a>
<img border="0" width="1" height="1" src="https://www10.a8.net/0.gif?a8mat=4BJ1I1+GGEBOY+14CS+BW8O2" alt="">`,
  nagoya: `<a href="https://px.a8.net/svt/ejp?a8mat=4BJ1I1+GGEBOY+14CS+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.jalan.net%2F230000%2FLRG_230200%2F" rel="nofollow">名古屋</a>
<img border="0" width="1" height="1" src="https://www10.a8.net/0.gif?a8mat=4BJ1I1+GGEBOY+14CS+BW8O2" alt="">`,
  osakajo: `<a href="https://px.a8.net/svt/ejp?a8mat=4BJ1I1+GGEBOY+14CS+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.jalan.net%2F270000%2FLRG_272600%2F" rel="nofollow">大阪城・京橋</a>
<img border="0" width="1" height="1" src="https://www10.a8.net/0.gif?a8mat=4BJ1I1+GGEBOY+14CS+BW8O2" alt="">`,
  kobe: `<a href="https://px.a8.net/svt/ejp?a8mat=4BJ1I1+GGEBOY+14CS+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.jalan.net%2F280000%2FLRG_280200%2F" rel="nofollow">神戸</a>
<img border="0" width="1" height="1" src="https://www11.a8.net/0.gif?a8mat=4BJ1I1+GGEBOY+14CS+BW8O2" alt="">`,
};
/** 商品リンクが無いエリアの公演が残っているあいだ、枠の上に出すバナー */
export const JALAN_BANNER_HTML = `<a href="https://px.a8.net/svt/ejp?a8mat=4BJ1I1+GGEBOY+14CS+6C9LD" rel="nofollow">
<img border="0" width="120" height="60" alt="" src="https://www25.a8.net/svt/bgt?aid=261228889995&wid=001&eno=01&mid=s00000005230001065000&mc=1"></a>
<img border="0" width="1" height="1" src="https://www17.a8.net/0.gif?a8mat=4BJ1I1+GGEBOY+14CS+6C9LD" alt="">`;

/** 会計枠：freee会計（A8.net・株式会社Wiz）のテキスト広告。発行されたコードのまま載せる。行き先は Wiz の問い合わせフォーム */
export const FREEE_HTML: string | null = `<a href="https://px.a8.net/svt/ejp?a8mat=4BJ1I2+4620I+3SPO+9FDXOI" rel="nofollow">クラウド記帳代行で会計を自動化【freee会計】</a>
<img border="0" width="1" height="1" src="https://www14.a8.net/0.gif?a8mat=4BJ1I2+4620I+3SPO+9FDXOI" alt="">`;

export type EssentialKey = "binoculars" | "earplugs" | "acrylic-case" | "card-file";
/**
 * 必需品枠：楽天市場（A8.net の楽天ツール「任意ページへのリンク作成」）。発行されたコードのまま載せる
 * 改変すると成果にならない https://support.a8.net/a8/as/faq/manual/rakutentool.php
 * 行き先は楽天市場の検索結果。入っているものだけを表示し、1つも無ければ枠ごと出さない
 */
export const ESSENTIAL_HTML: Partial<Record<EssentialKey, string>> = {
  binoculars: `<a href="https://rpx.a8.net/svt/ejp?a8mat=4BJ1I1+D3JBW2+2HOM+BW8O1&rakuten=y&a8ejpredirect=http%3A%2F%2Fhb.afl.rakuten.co.jp%2Fhgc%2F0ea62065.34400275.0ea62066.204f04c0%2Fa26122809192_4BJ1I1_D3JBW2_2HOM_BW8O1%3Fpc%3Dhttps%253A%252F%252Fsearch.rakuten.co.jp%252Fsearch%252Fmall%252F%2525E5%25258F%25258C%2525E7%25259C%2525BC%2525E9%25258F%2525A1%252520%2525E3%252582%2525B3%2525E3%252583%2525B3%2525E3%252582%2525B5%2525E3%252583%2525BC%2525E3%252583%252588%252F%26m%3Dhttps%253A%252F%252Fsearch.rakuten.co.jp%252Fsearch%252Fmall%252F%2525E5%25258F%25258C%2525E7%25259C%2525BC%2525E9%25258F%2525A1%252520%2525E3%252582%2525B3%2525E3%252583%2525B3%2525E3%252582%2525B5%2525E3%252583%2525BC%2525E3%252583%252588%252F" rel="nofollow">双眼鏡を楽天市場で探す</a>
<img border="0" width="1" height="1" src="https://www16.a8.net/0.gif?a8mat=4BJ1I1+D3JBW2+2HOM+BW8O1" alt="">`,
  earplugs: `<a href="https://rpx.a8.net/svt/ejp?a8mat=4BJ1I1+D3JBW2+2HOM+BW8O1&rakuten=y&a8ejpredirect=http%3A%2F%2Fhb.afl.rakuten.co.jp%2Fhgc%2F0ea62065.34400275.0ea62066.204f04c0%2Fa26122809192_4BJ1I1_D3JBW2_2HOM_BW8O1%3Fpc%3Dhttps%253A%252F%252Fsearch.rakuten.co.jp%252Fsearch%252Fmall%252F%2525E3%252583%2525A9%2525E3%252582%2525A4%2525E3%252583%252596%2525E7%252594%2525A8%252520%2525E8%252580%2525B3%2525E6%2525A0%252593%252F%26m%3Dhttps%253A%252F%252Fsearch.rakuten.co.jp%252Fsearch%252Fmall%252F%2525E3%252583%2525A9%2525E3%252582%2525A4%2525E3%252583%252596%2525E7%252594%2525A8%252520%2525E8%252580%2525B3%2525E6%2525A0%252593%252F" rel="nofollow">ライブ用耳栓を楽天市場で探す</a>
<img border="0" width="1" height="1" src="https://www16.a8.net/0.gif?a8mat=4BJ1I1+D3JBW2+2HOM+BW8O1" alt="">`,
  "acrylic-case": `<a href="https://rpx.a8.net/svt/ejp?a8mat=4BJ1I1+D3JBW2+2HOM+BW8O1&rakuten=y&a8ejpredirect=http%3A%2F%2Fhb.afl.rakuten.co.jp%2Fhgc%2F0ea62065.34400275.0ea62066.204f04c0%2Fa26122809192_4BJ1I1_D3JBW2_2HOM_BW8O1%3Fpc%3Dhttps%253A%252F%252Fsearch.rakuten.co.jp%252Fsearch%252Fmall%252F%2525E3%252582%2525A2%2525E3%252582%2525AF%2525E3%252582%2525B9%2525E3%252582%2525BF%2525E3%252582%2525B1%2525E3%252583%2525BC%2525E3%252582%2525B9%252F%26m%3Dhttps%253A%252F%252Fsearch.rakuten.co.jp%252Fsearch%252Fmall%252F%2525E3%252582%2525A2%2525E3%252582%2525AF%2525E3%252582%2525B9%2525E3%252582%2525BF%2525E3%252582%2525B1%2525E3%252583%2525BC%2525E3%252582%2525B9%252F" rel="nofollow">アクスタケースを楽天市場で探す</a>
<img border="0" width="1" height="1" src="https://www17.a8.net/0.gif?a8mat=4BJ1I1+D3JBW2+2HOM+BW8O1" alt="">`,
  "card-file": `<a href="https://rpx.a8.net/svt/ejp?a8mat=4BJ1I1+D3JBW2+2HOM+BW8O1&rakuten=y&a8ejpredirect=http%3A%2F%2Fhb.afl.rakuten.co.jp%2Fhgc%2F0ea62065.34400275.0ea62066.204f04c0%2Fa26122809192_4BJ1I1_D3JBW2_2HOM_BW8O1%3Fpc%3Dhttps%253A%252F%252Fsearch.rakuten.co.jp%252Fsearch%252Fmall%252F%2525E3%252583%252588%2525E3%252583%2525AC%2525E3%252582%2525AB%2525E3%252583%252595%2525E3%252582%2525A1%2525E3%252582%2525A4%2525E3%252583%2525AB%252F%26m%3Dhttps%253A%252F%252Fsearch.rakuten.co.jp%252Fsearch%252Fmall%252F%2525E3%252583%252588%2525E3%252583%2525AC%2525E3%252582%2525AB%2525E3%252583%252595%2525E3%252582%2525A1%2525E3%252582%2525A4%2525E3%252583%2525AB%252F" rel="nofollow">トレカファイルを楽天市場で探す</a>
<img border="0" width="1" height="1" src="https://www17.a8.net/0.gif?a8mat=4BJ1I1+D3JBW2+2HOM+BW8O1" alt="">`,
};
