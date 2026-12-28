// アフィリエイト枠のルールの確認（npm run test:affiliate）
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { AREAS, jalanAreaUrl } from "../lib/affiliate/areas";
import { FREEE_HTML, JALAN, resolveJalan, withRedirect } from "../lib/affiliate/config";
import { MAX_FRAMES, PLACEMENTS } from "../lib/affiliate/placements";
import { daysUntil, formatStopDates, upcomingStops } from "../lib/affiliate/stops";
import { BLOG_POSTS } from "../data/blog-posts";

for (const [slug, p] of Object.entries(PLACEMENTS)) {
  assert.ok(BLOG_POSTS.some((b) => b.slug === slug), `${slug}: 記事が無い`);
  assert.ok(p.frames.length <= MAX_FRAMES && new Set(p.frames).size === p.frames.length, `${slug}: 枠は${MAX_FRAMES}つまで`);
  const src = readFileSync(`app/blog/${slug}/page.tsx`, "utf8");
  assert.equal((src.match(/<TravelFrame /g) ?? []).length, p.frames.includes("travel") ? 1 : 0, `${slug}: 遠征枠の数`);
  if (!p.frames.includes("travel")) continue;
  assert.ok(p.stops?.length, `${slug}: 公演が無い`);
  const [head] = src.split("<TravelFrame ");
  assert.doesNotMatch(head.trimEnd(), /<Stats(?:(?!\/>)[\s\S])*\/>$/, `${slug}: 数字カードの直後`);
  assert.ok(head.includes('<H2 id="schedule"') && !head.includes("<ArticleAd"), `${slug}: 日程セクションの位置`);
  for (const st of p.stops!) {
    assert.ok(st.from <= st.to && AREAS[st.area], `${slug}: ${st.venue}`);
    // 会場名と公演日が、記事の本文にも書かれている（全角・半角の空白は無視）
    const flat = src.replace(/\s/g, "");
    assert.ok(flat.includes(st.venue.replace(/\s/g, "")), `${slug}: ${st.venue} が記事に無い`);
    assert.ok(src.includes(`${Number(st.from.slice(5, 7))}/${Number(st.from.slice(8))}`), `${slug}: ${st.from} が記事に無い`);
  }
}

// リンクの差し替えと、未設定のときの表示
const deep = "https://px.a8.net/svt/ejp?a8mat=TEST&a8ejpredirect=https%3A%2F%2Fwww.jalan.net%2F";
const out = withRedirect(deep, jalanAreaUrl("namba", "2027-02-19"))!;
assert.equal(new URL(out).searchParams.get("a8ejpredirect"), jalanAreaUrl("namba", "2027-02-19"));
assert.equal(new URL(out).searchParams.get("a8mat"), "TEST");
assert.equal(withRedirect("https://px.a8.net/svt/ejp?a8mat=TEST", jalanAreaUrl("namba", "2027-02-19")), null);
assert.equal(jalanAreaUrl("namba", "2027-02-19"), "https://www.jalan.net/270000/LRG_272900/?stayYear=2027&stayMonth=2&stayDay=19&stayCount=1&roomCount=1&adultNum=1");
const none = { deepLink: null };
assert.equal(resolveJalan(jalanAreaUrl("namba", "2027-02-19"), none, false), null, "本番では未設定の枠を出さない");
assert.deepEqual(resolveJalan(jalanAreaUrl("namba", "2027-02-19"), none, true), { href: jalanAreaUrl("namba", "2027-02-19"), draft: true });
// 発行された広告コードを変えていないか（A8 は改変を禁じている）。差し替えるときはここも新しいコードにする
const A8_CODE = `<a href="https://px.a8.net/svt/ejp?a8mat=4BJ1I1+GGEBOY+14CS+6C9LD" rel="nofollow">
<img border="0" width="120" height="60" alt="" src="https://www25.a8.net/svt/bgt?aid=261228889995&wid=001&eno=01&mid=s00000005230001065000&mc=1"></a>
<img border="0" width="1" height="1" src="https://www17.a8.net/0.gif?a8mat=4BJ1I1+GGEBOY+14CS+6C9LD" alt="">`;
assert.equal(JALAN.bannerHtml, A8_CODE);
assert.equal(FREEE_HTML, `<a href="https://px.a8.net/svt/ejp?a8mat=4BJ1I2+4620I+3SPO+9FDXOI" rel="nofollow">クラウド記帳代行で会計を自動化【freee会計】</a>
<img border="0" width="1" height="1" src="https://www14.a8.net/0.gif?a8mat=4BJ1I2+4620I+3SPO+9FDXOI" alt="">`);

assert.equal(formatStopDates("2027-01-05", "2027-01-06"), "1/5(火)〜6(水)");
assert.equal(formatStopDates("2027-01-28", "2027-01-28"), "1/28(木)");
assert.equal(formatStopDates("2027-01-31", "2027-02-01"), "1/31(日)〜2/1(月)");
assert.equal(daysUntil("2027-01-05", "2026-12-29"), 7);
assert.equal(upcomingStops([{ from: "2027-01-05", to: "2027-01-06" }], "2027-01-06").length, 1);
assert.equal(upcomingStops([{ from: "2027-01-05", to: "2027-01-06" }], "2027-01-07").length, 0);

console.log("affiliate: OK");
