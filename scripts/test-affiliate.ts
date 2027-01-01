// アフィリエイト枠のルールの確認（npm run test:affiliate）
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { AREAS, jalanAreaUrl, type AreaKey } from "../lib/affiliate/areas";
import { ESSENTIAL_HTML, FREEE_HTML, JALAN_AREA_HTML, JALAN_BANNER_HTML } from "../lib/affiliate/config";
import { MAX_FRAMES, PLACEMENTS } from "../lib/affiliate/placements";
import { daysUntil, formatStopDates, upcomingStops } from "../lib/affiliate/stops";
import { BLOG_POSTS } from "../data/blog-posts";

for (const [slug, p] of Object.entries(PLACEMENTS)) {
  assert.ok(BLOG_POSTS.some((b) => b.slug === slug), `${slug}: 記事が無い`);
  assert.ok(p.frames.length <= MAX_FRAMES && new Set(p.frames).size === p.frames.length, `${slug}: 枠は${MAX_FRAMES}つまで`);
  const src = readFileSync(`app/blog/${slug}/page.tsx`, "utf8");
  assert.equal((src.match(/<TravelFrame /g) ?? []).length, p.frames.includes("travel") ? 1 : 0, `${slug}: 遠征枠の数`);
  assert.equal((src.match(/<VenueStayFrame /g) ?? []).length, p.frames.includes("venue") ? 1 : 0, `${slug}: 会場ガイドの遠征枠の数`);
  if (p.frames.includes("venue")) {
    assert.ok(p.stay && JALAN_AREA_HTML[p.stay.area], `${slug}: エリアの広告コードが無い`);
    const [before] = src.split("<VenueStayFrame ");
    const sec = before.slice(before.lastIndexOf("<H2 "));
    assert.match(sec, /^<H2 id="(access|exit)"/, `${slug}: 行き方・帰り方のセクションの位置`);
    assert.ok(!sec.includes("<ArticleAd"), `${slug}: 記事内広告と同じセクション`);
    // 会場名と、枠に書いた時間が、記事の本文にも書かれている
    const flat = src.replace(/\s/g, "");
    assert.ok(flat.includes(p.stay.venue.replace(/\s/g, "")), `${slug}: 会場名が記事に無い`);
    for (const t of `${p.stay.ride.join(" ")} ${p.stay.note}`.match(/[\d〜]+(分|時間)/g) ?? []) assert.ok(flat.includes(t), `${slug}: ${t} が記事に無い`);
  }
  // ホテル記事：宿の一覧のセクションに置き、案内する場所の宿に触れている
  assert.equal((src.match(/<HotelFrame /g) ?? []).length, p.frames.includes("hotel") ? 1 : 0, `${slug}: ホテル記事の遠征枠の数`);
  if (p.frames.includes("hotel")) {
    assert.ok(p.stay && JALAN_AREA_HTML[p.stay.area], `${slug}: エリアの広告コードが無い`);
    const [before] = src.split("<HotelFrame ");
    const sec = before.slice(before.lastIndexOf("<H2 "));
    assert.match(sec, /^<H2 id="hotels"/, `${slug}: 宿の一覧のセクションの位置`);
    assert.ok(!sec.includes("<ArticleAd") && src.includes(p.stay.venue), `${slug}: 記事内広告と同じセクション、または会場名が無い`);
  }
  if (!p.frames.includes("travel")) continue;
  assert.ok(p.stops?.length, `${slug}: 公演が無い`);
  const [head] = src.split("<TravelFrame ");
  assert.doesNotMatch(head.trimEnd(), /<Stats(?:(?!\/>)[\s\S])*\/>$/, `${slug}: 数字カードの直後`);
  const section = head.slice(head.lastIndexOf("<H2 "));
  assert.match(section, /^<H2 id="(schedule|show|day|outline)"/, `${slug}: 日程セクションの位置`);
  assert.ok(!section.includes("<ArticleAd"), `${slug}: 記事内広告と同じセクション`);
  for (const st of p.stops!) {
    assert.ok(st.from <= st.to && AREAS[st.area], `${slug}: ${st.venue}`);
    // 会場名と公演日が、記事の本文にも書かれている（全角・半角の空白は無視）
    const flat = src.replace(/\s/g, "");
    assert.ok(flat.includes(st.venue.replace(/\s/g, "")), `${slug}: ${st.venue} が記事に無い`);
    const [m, d] = [Number(st.from.slice(5, 7)), Number(st.from.slice(8))];
    assert.ok(new RegExp(`\\b${m}/(?:[^/<\\n]*・)?${d}(?!\\d)`).test(src), `${slug}: ${st.from} が記事に無い`); // 「4/8(木)・10(土)」の書き方も認める
  }
}

// エリアの広告コード：A8 が発行した形のままで、行き先・文字・計測用画像がそのエリアのものか
const CODE = /^<a href="https:\/\/px\.a8\.net\/svt\/ejp\?a8mat=([^&"]+)&a8ejpredirect=([^&"]+)" rel="nofollow">([^<]+)<\/a>\n<img border="0" width="1" height="1" src="https:\/\/www\d+\.a8\.net\/0\.gif\?a8mat=([^"]+)" alt="">$/;
for (const [area, html] of Object.entries(JALAN_AREA_HTML) as [AreaKey, string][]) {
  const [, mat, to, text, pixelMat] = html.match(CODE) ?? assert.fail(`${area}: A8 が発行した形ではない`);
  assert.equal(decodeURIComponent(to), jalanAreaUrl(area), `${area}: 行き先`);
  assert.equal(mat, pixelMat, `${area}: 計測用画像`);
  assert.ok(mat.startsWith("4BJ1I1+GGEBOY+14CS+"), `${area}: じゃらんの広告ではない`);
  assert.equal(text, AREAS[area].name, `${area}: 文字`);
}
// 必需品の広告コード：楽天ツールが発行した形のままで、行き先が楽天市場の検索結果か
const RAKUTEN = /^<a href="(https:\/\/rpx\.a8\.net\/svt\/ejp\?a8mat=([^&"]+)&rakuten=y&a8ejpredirect=[^&"]+)" rel="nofollow">([^<]+)<\/a>\n<img border="0" width="1" height="1" src="https:\/\/www\d+\.a8\.net\/0\.gif\?a8mat=([^"]+)" alt="">$/;
const WORDS = { binoculars: "双眼鏡", earplugs: "耳栓", "acrylic-case": "アクスタケース", "card-file": "トレカファイル" };
for (const [key, html] of Object.entries(ESSENTIAL_HTML) as [keyof typeof WORDS, string][]) {
  const [, href, mat, text, pixelMat] = html.match(RAKUTEN) ?? assert.fail(`${key}: 楽天ツールが発行した形ではない`);
  assert.equal(mat, pixelMat, `${key}: 計測用画像`);
  const hop = new URL(new URL(href).searchParams.get("a8ejpredirect")!);
  assert.equal(hop.host, "hb.afl.rakuten.co.jp", `${key}: 楽天アフィリエイトの経由先`);
  for (const p of ["pc", "m"]) {
    const to = hop.searchParams.get(p)!;
    assert.ok(to.startsWith("https://search.rakuten.co.jp/search/mall/") && decodeURIComponent(to).includes(WORDS[key]), `${key}: 行き先 ${p}`);
  }
  assert.ok(text.includes(WORDS[key]), `${key}: 文字`);
}
// 必需品・会計の枠には、弱点と向かない人も書く
const frames = readFileSync("components/affiliate/frames.tsx", "utf8");
for (const key of Object.keys(ESSENTIAL_HTML)) assert.match(frames, new RegExp(`key: "${key}".*weak: "[^"]+", unfit: "[^"]+"`), `${key}: 弱点・向かない人が無い`);
assert.match(frames.slice(frames.indexOf("function AccountingFrame")), /<Limits\s+weak="[^"]+"\s+unfit="[^"]+"/, "会計枠: 弱点・向かない人が無い");
// 発行された広告コードを変えていないか（A8 は改変を禁じている）。差し替えるときはここも新しいコードにする
const A8_CODE = `<a href="https://px.a8.net/svt/ejp?a8mat=4BJ1I1+GGEBOY+14CS+6C9LD" rel="nofollow">
<img border="0" width="120" height="60" alt="" src="https://www25.a8.net/svt/bgt?aid=261228889995&wid=001&eno=01&mid=s00000005230001065000&mc=1"></a>
<img border="0" width="1" height="1" src="https://www17.a8.net/0.gif?a8mat=4BJ1I1+GGEBOY+14CS+6C9LD" alt="">`;
assert.equal(JALAN_BANNER_HTML, A8_CODE);
assert.equal(FREEE_HTML, `<a href="https://px.a8.net/svt/ejp?a8mat=4BJ1I2+4620I+3SPO+9FDXOI" rel="nofollow">クラウド記帳代行で会計を自動化【freee会計】</a>
<img border="0" width="1" height="1" src="https://www14.a8.net/0.gif?a8mat=4BJ1I2+4620I+3SPO+9FDXOI" alt="">`);

assert.equal(formatStopDates("2027-01-05", "2027-01-06"), "1/5(火)〜6(水)");
assert.equal(formatStopDates("2027-01-28", "2027-01-28"), "1/28(木)");
assert.equal(formatStopDates("2027-01-31", "2027-02-01"), "1/31(日)〜2/1(月)");
assert.equal(daysUntil("2027-01-05", "2026-12-29"), 7);
assert.equal(upcomingStops([{ from: "2027-01-05", to: "2027-01-06" }], "2027-01-06").length, 1);
assert.equal(upcomingStops([{ from: "2027-01-05", to: "2027-01-06" }], "2027-01-07").length, 0);

console.log("affiliate: OK");
