/* eslint-disable no-console */
// ============================================================
// 画像ワークスペースの純関数テスト（形式判定・処理計画・目的の提案）
//   実行: npm run test:workspace
// ============================================================
import assert from "node:assert/strict";
import { sniffBytes, kindFromName } from "../lib/workspace/sniff";
import { planDraw, resolveFormat, outputName, dedupeNames, DEFAULT_JOB_OPTIONS, LIMITS } from "../lib/workspace/image-plan";
import { suggest } from "../lib/workspace/suggest";
import { searchTools, toSearchEntries } from "../lib/tool-search";
import { TOOLS } from "../data/tools";
import { classifyArticleLink } from "../lib/analytics/article";
import { hasAvoidedDigits, splitSubName, toDaijiAmount } from "../lib/envelope";
import { catalogTotal } from "../lib/goods/share-total";
import { MAX_MEMBERS, SAMPLE, effectiveStatus, newMember, parseLog, phaseForHour, sanitize } from "../lib/ai-office/office";
import { pickPromo } from "../components/blog/ServicePromo";
import { GOODS_TEMPLATES, getTemplate, parsePick, sumPrice } from "../lib/mochico/templates";
import {
  initialPages, movePage, parseRanges, pdfOutputName, removePages, rotatePages, sniffPdf, splitGroups, suggestPdf,
  clampRenderScale, MAX_CANVAS_PIXELS,
} from "../lib/workspace/pdf-plan";
import {
  MAX_RECIPES, cleanRecipeName, describeSteps, parseRecipes, removeRecipe, sanitizeOptions, upsertRecipe, type SavedRecipe,
} from "../lib/workspace/recipes";
import { isToolboxPrivatePath } from "../lib/analytics/private-paths";
import { createGaQueue } from "../lib/analytics/ga-queue";

let passed = 0;
function test(name: string, fn: () => void) {
  try {
    fn();
    passed += 1;
    console.log(`  ✓ ${name}`);
  } catch (e) {
    console.error(`  ✗ ${name}`);
    console.error(`    ${(e as Error).message}`);
    process.exitCode = 1;
  }
}

const bytes = (...parts: (number[] | string)[]) =>
  new Uint8Array(parts.flatMap((p) => (typeof p === "string" ? [...p].map((c) => c.charCodeAt(0)) : p)));
const be32 = (n: number) => [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255];
const le16 = (n: number) => [n & 255, (n >> 8) & 255];
const le32 = (n: number) => [n & 255, (n >> 8) & 255, (n >> 16) & 255, (n >>> 24) & 255];

console.log("形式の判定（先頭バイト）");
test("PNG: 寸法と透過", () => {
  const png = bytes([0x89], "PNG", [0x0d, 0x0a, 0x1a, 0x0a], be32(13), "IHDR", be32(4032), be32(3024), [8, 6, 0, 0, 0]);
  assert.deepEqual(sniffBytes(png), { kind: "png", width: 4032, height: 3024, hasAlpha: true });
});
test("JPEG: SOF0 の寸法（APP1 の後ろ）", () => {
  const app1 = [0xff, 0xe1, 0x00, 0x08, 1, 2, 3, 4, 5, 6];
  const sof0 = [0xff, 0xc0, 0x00, 0x11, 8, ...[0x0b, 0xd0], ...[0x0f, 0xc0], 3];
  const r = sniffBytes(bytes([0xff, 0xd8], app1, sof0, new Array(20).fill(0)));
  assert.equal(r.kind, "jpeg");
  assert.equal(r.width, 4032);
  assert.equal(r.height, 3024);
});
test("JPEG: EXIF で90°回転した写真は縦横を入れ替える", () => {
  // APP1 Exif（ビッグエンディアン）Orientation=6
  const tiff = [..."MM".split("").map((c) => c.charCodeAt(0)), 0, 42, ...be32(8), 0, 1, 0x01, 0x12, 0, 3, ...be32(1), 0, 6, 0, 0, ...be32(0)];
  const exif = [..."Exif".split("").map((c) => c.charCodeAt(0)), 0, 0, ...tiff];
  const app1 = [0xff, 0xe1, (exif.length + 2) >> 8, (exif.length + 2) & 255, ...exif];
  const sof0 = [0xff, 0xc0, 0x00, 0x11, 8, ...[0x0b, 0xd0], ...[0x0f, 0xc0], 3];
  const r = sniffBytes(bytes([0xff, 0xd8], app1, sof0, new Array(20).fill(0)));
  assert.deepEqual([r.width, r.height], [3024, 4032]);
});
test("GIF・BMP", () => {
  assert.deepEqual(sniffBytes(bytes("GIF89a", le16(640), le16(480))), { kind: "gif", width: 640, height: 480 });
  const bmp = bytes("BM", new Array(16).fill(0), le32(800), le32(-600), new Array(4).fill(0));
  assert.deepEqual(sniffBytes(bmp), { kind: "bmp", width: 800, height: 600 });
});
test("WebP（VP8X）", () => {
  const w = bytes("RIFF", le32(100), "WEBP", "VP8X", le32(10), [0x10, 0, 0, 0], [0x7f, 0x07, 0], [0x37, 0x04, 0]);
  assert.deepEqual(sniffBytes(w), { kind: "webp", width: 1920, height: 1080, hasAlpha: true });
});
test("HEIC と AVIF（ftyp のブランド）と ispe の寸法", () => {
  const heic = bytes(be32(24), "ftyp", "heic", be32(0), "mif1", "heic", be32(20), "ispe", be32(0), be32(4032), be32(3024));
  assert.deepEqual(sniffBytes(heic), { kind: "heic", width: 4032, height: 3024 });
  const avif = bytes(be32(24), "ftyp", "avif", be32(0), "mif1", "avif");
  assert.equal(sniffBytes(avif).kind, "avif");
});
test("PDF・SVG・不明", () => {
  assert.equal(sniffBytes(bytes("%PDF-1.7\n")).kind, "pdf");
  assert.equal(sniffBytes(bytes('<?xml version="1.0"?><svg xmlns="http://www.w3.org/2000/svg"></svg>')).kind, "svg");
  assert.equal(sniffBytes(bytes("hello world")).kind, "unknown");
});
test("拡張子からの推定", () => {
  assert.equal(kindFromName("IMG_0001.HEIC"), "heic");
  assert.equal(kindFromName("photo.jpeg"), "jpeg");
});

console.log("処理計画");
const opts = (patch: Partial<typeof DEFAULT_JOB_OPTIONS>) => ({ ...DEFAULT_JOB_OPTIONS, ...patch });
test("長辺2000pxに縮小（縦長でも長辺基準）", () => {
  const p = planDraw(3024, 4032, opts({ resize: { mode: "long", value: 2000 } }));
  assert.equal(p.canvasH, 2000);
  assert.equal(p.canvasW, 1500);
});
test("元より大きくはしない", () => {
  const p = planDraw(800, 600, opts({ resize: { mode: "width", value: 1600 } }));
  assert.deepEqual([p.canvasW, p.canvasH], [800, 600]);
});
test("正方形・余白で合わせる（横長→上下に余白）", () => {
  const p = planDraw(1600, 900, opts({ aspect: { ratio: "1:1", fit: "pad" } }));
  assert.deepEqual([p.canvasW, p.canvasH, p.padded], [1600, 1600, true]);
  assert.equal(p.dy, 350);
  assert.equal(p.dh, 900);
});
test("正方形・切り抜き（横長→中央を切り抜く）", () => {
  const p = planDraw(1600, 900, opts({ aspect: { ratio: "1:1", fit: "crop" } }));
  assert.deepEqual([p.canvasW, p.canvasH, p.sx, p.sw, p.padded], [900, 900, 350, 900, false]);
});
test("縦横比と縮小の組み合わせ（16:9 切り抜き→長辺1280）", () => {
  const p = planDraw(4000, 3000, opts({ aspect: { ratio: "16:9", fit: "crop" }, resize: { mode: "long", value: 1280 } }));
  assert.deepEqual([p.canvasW, p.canvasH], [1280, 720]);
});
test("出力の一辺の上限", () => {
  const p = planDraw(20000, 2000, opts({}));
  assert.ok(p.canvasW <= LIMITS.maxOutputEdge);
});
test("形式の決定（keep のとき書き出せない形式を置き換える）", () => {
  assert.equal(resolveFormat("keep", "heic", false), "jpeg");
  assert.equal(resolveFormat("keep", "gif", true), "png");
  assert.equal(resolveFormat("keep", "webp", true), "webp");
  assert.equal(resolveFormat("png", "jpeg", false), "png");
});
test("ファイル名（拡張子の付け替え・使えない文字・重複）", () => {
  assert.equal(outputName("IMG_0001.HEIC", "jpeg"), "IMG_0001.jpg");
  assert.equal(outputName('a:b?.png', "webp"), "a_b_.webp");
  assert.deepEqual(dedupeNames(["a.jpg", "a.jpg", "b.jpg"]), ["a.jpg", "a-2.jpg", "b.jpg"]);
});

console.log("目的の提案（Smart File Entry）");
test("HEIC があれば「JPGにする」が先頭", () => {
  const s = suggest([{ kind: "heic", bytes: 3_000_000, width: 4032, height: 3024 }]);
  assert.equal(s[0].purpose.id, "jpg");
  assert.ok(s[0].reason?.includes("HEIC"));
});
test("5MB以上の画像があれば「軽くする」", () => {
  const s = suggest([{ kind: "jpeg", bytes: 8_000_000, width: 4000, height: 3000 }]);
  assert.equal(s[0].purpose.id, "lighten");
});
test("縦長の画像が複数あれば「PDFにまとめる」を上位に", () => {
  const files = [1, 2, 3].map(() => ({ kind: "jpeg" as const, bytes: 900_000, width: 1500, height: 2000 }));
  const s = suggest(files);
  assert.equal(s[0].purpose.id, "pdf");
  assert.equal(s[0].purpose.output, "pdf");
});
test("特徴がなければ既定の順番、複数枚は ZIP", () => {
  const files = [1, 2].map(() => ({ kind: "png" as const, bytes: 300_000, width: 1200, height: 800 }));
  const s = suggest(files);
  assert.equal(s[0].purpose.id, "lighten");
  assert.equal(s[0].reason, undefined);
  assert.equal(s[0].purpose.output, "zip");
  assert.equal(new Set(s.map((x) => x.purpose.id)).size, s.length);
});

console.log("PDF（判定・ページ操作・範囲指定・おすすめ）");
test("PDF の判定と暗号化の目安", () => {
  assert.deepEqual(sniffPdf(bytes("%PDF-1.7\n%âãÏÓ\n")), { isPdf: true, encrypted: false });
  // 先頭にゴミがあっても 1024 バイト以内なら PDF
  assert.equal(sniffPdf(bytes("\n\n  %PDF-1.4\n")).isPdf, true);
  assert.equal(sniffPdf(bytes("PK\u0003\u0004")).isPdf, false);
  const tail = bytes("trailer\n<< /Size 10 /Root 1 0 R /Encrypt 9 0 R /ID [<a><b>] >>\nstartxref\n123\n%%EOF");
  assert.equal(sniffPdf(bytes("%PDF-1.6\n"), tail).encrypted, true);
});
const pages3 = initialPages([{ pages: [{ landscape: false }, { landscape: false }] }, { pages: [{ landscape: true }] }]);
test("ページの並び（ファイル順・ページ順）", () => {
  assert.deepEqual(pages3.map((p) => p.key), ["0-0", "0-1", "1-0"]);
});
test("回転は足し算で、90°ごとに向きが入れ替わる", () => {
  const r = rotatePages(pages3, new Set(["0-0"]), -90);
  assert.equal(r[0].rotation, 270);
  assert.equal(r[0].landscape, true);
  assert.equal(rotatePages(r, new Set(["0-0"]), 90)[0].rotation, 0);
  assert.equal(rotatePages(pages3, new Set(["1-0"]), 180)[2].landscape, true);
});
test("並び替えと削除", () => {
  assert.deepEqual(movePage(pages3, 2, 0).map((p) => p.key), ["1-0", "0-0", "0-1"]);
  assert.deepEqual(movePage(pages3, 0, 99).map((p) => p.key), ["0-1", "1-0", "0-0"]);
  assert.deepEqual(removePages(pages3, new Set(["0-1"])).map((p) => p.key), ["0-0", "1-0"]);
});
test("範囲指定（全角・省略・エラー）", () => {
  assert.deepEqual(parseRanges("1-3, 5, 8-", 10).ranges, [[1, 3], [5, 5], [8, 10]]);
  assert.deepEqual(parseRanges("１－３、５", 10).ranges, [[1, 3], [5, 5]]);
  assert.deepEqual(parseRanges("-2", 10).ranges, [[1, 2]]);
  assert.match(parseRanges("12", 10).error ?? "", /全10ページ/);
  assert.match(parseRanges("5-3", 10).error ?? "", /後ろ/);
  assert.match(parseRanges("a", 10).error ?? "", /読み取れません/);
  assert.ok(parseRanges("", 10).error);
});
test("分け方（1つ・範囲ごと・1ページずつ・nページずつ）", () => {
  const items = initialPages([{ pages: Array.from({ length: 5 }, () => ({ landscape: false })) }]);
  assert.equal(splitGroups(items, "single").length, 1);
  assert.equal(splitGroups(items, "each").length, 5);
  assert.deepEqual(splitGroups(items, "every", { every: 2 }).map((g) => g.length), [2, 2, 1]);
  assert.deepEqual(splitGroups(items, "ranges", { ranges: [[1, 2], [4, 5]] }).map((g) => g.map((p) => p.pageIndex)), [[0, 1], [3, 4]]);
});
test("PDFのおすすめ", () => {
  assert.equal(suggestPdf([{ pages: 3, landscapePages: 0 }, { pages: 2, landscapePages: 0 }])[0].purpose.id, "merge");
  assert.equal(suggestPdf([{ pages: 1, landscapePages: 0 }])[0].purpose.id, "to-image");
  assert.equal(suggestPdf([{ pages: 40, landscapePages: 0 }])[0].purpose.id, "extract");
  const mixed = suggestPdf([{ pages: 6, landscapePages: 2 }]);
  assert.equal(mixed[0].purpose.id, "organize");
  assert.ok(mixed[0].reason?.includes("横 2ページ"));
  // 1件のときは「まとめる」を出さない・重複なし
  const one = suggestPdf([{ pages: 4, landscapePages: 0 }]);
  assert.ok(!one.some((s) => s.purpose.id === "merge"));
  assert.equal(new Set(one.map((s) => s.purpose.id)).size, one.length);
});
test("PDFの書き出し名", () => {
  assert.equal(pdfOutputName("見積書.PDF", "_p1-3"), "見積書_p1-3.pdf");
  assert.equal(pdfOutputName('a:b?.pdf', "", "zip"), "a_b_.zip");
});

console.log("ホームの検索");
const entries = toSearchEntries(TOOLS);
const top = (q: string) => searchTools(entries, q, 3).map((h) => h.entry.id);
test("言い換えで探せる", () => {
  assert.equal(top("PDF くっつける")[0], "pdf-merge");
  assert.equal(top("pdfくっつける")[0], "pdf-merge");
  assert.equal(top("iPhone 写真")[0], "heic-to-jpg");
  assert.equal(top("香典")[0], "koden-maker");
});
test("全角・半角カナ・カタカナ英語のゆれを吸収", () => {
  assert.equal(top("ﾊﾟｰｾﾝﾄ")[0], "percentage-calculator");
  assert.equal(top("ワード PDF")[0], "word-to-pdf");
  assert.equal(top("エクセル")[0], "excel-to-pdf");
});
test("「パスワード」の中の「ワード」は弱く扱う", () => {
  assert.notEqual(top("ワード")[0], "pdf-password");
});
test("「まとめて」でワークスペースが出る", () => {
  assert.deepEqual(top("まとめて").slice(0, 2).sort(), ["workspace-image", "workspace-pdf"]);
});
test("空の入力・見つからない語", () => {
  assert.deepEqual(searchTools(entries, "  "), []);
  assert.deepEqual(searchTools(entries, "zzzzqqq"), []);
});

console.log("記事からの送客の計測");
const O = "https://www.toolboxjp.com";
test("リンクの種類と送る値", () => {
  assert.deepEqual(classifyArticleLink("/mochico", O, "/blog/a"), { type: "mochico", target: "/mochico" });
  assert.deepEqual(classifyArticleLink("/mochico/app?x=1", O, "/blog/a"), { type: "mochico", target: "/mochico/*" });
  assert.deepEqual(classifyArticleLink("/mochico/templates/yonezu-ghost-2026", O, "/blog/a"), { type: "mochico", target: "/mochico/templates/yonezu-ghost-2026" });
  assert.deepEqual(classifyArticleLink("/mochico/s/SECRETTOKEN", O, "/blog/a"), { type: "mochico", target: "/mochico/*" });
  assert.deepEqual(classifyArticleLink("/tools/koden-maker", O, "/blog/a"), { type: "tool", target: "/tools/koden-maker" });
  assert.deepEqual(classifyArticleLink("/workspace/pdf", O, "/blog/a"), { type: "workspace", target: "/workspace/pdf" });
  assert.deepEqual(classifyArticleLink("/blog/b", O, "/blog/a"), { type: "blog", target: "/blog/b" });
  // 外部はホスト名だけ（パス・クエリは送らない）
  assert.deepEqual(classifyArticleLink("https://www.jumpfesta.com/guide/flow/?ref=x", O, "/blog/a"), { type: "official", target: "www.jumpfesta.com" });
});
test("目次（同じページの #）・メール・トップは送らない", () => {
  assert.equal(classifyArticleLink("#schedule", O, "/blog/a"), null);
  assert.equal(classifyArticleLink("mailto:a@example.com", O, "/blog/a"), null);
  assert.equal(classifyArticleLink("/", O, "/blog/a"), null);
});
test("記事に合う自社サービスを選ぶ", () => {
  const base = { slug: "x", title: "", description: "", publishedAt: "2026-11-15", readingMinutes: 1 };
  assert.equal(pickPromo({ ...base, category: "推し活ガイド" }).href, "/mochico");
  assert.equal(pickPromo({ ...base, slug: "yonezu-ghost-tour-goods", category: "推し活ガイド" }).href, "/mochico/templates/yonezu-ghost-2026");
  assert.equal(pickPromo({ ...base, category: "PDF活用" }).href, "/workspace/pdf");
  assert.equal(pickPromo({ ...base, category: "画像変換" }).href, "/workspace/image");
  assert.equal(pickPromo({ ...base, category: "冠婚葬祭", relatedToolHref: "/tools/koden-maker" }).href, "/tools/koden-maker");
  assert.equal(pickPromo({ ...base, category: "その他" }).href, "/");
});

console.log("Mochico テンプレート");
test("テンプレートのデータ（件数・価格・カテゴリの長さ）", () => {
  const ids = GOODS_TEMPLATES.map((t) => t.id);
  assert.deepEqual(ids, ["yonezu-ghost-2026", "jump-festa-2027", "disney-christmas-2026"]);
  assert.equal(getTemplate("yonezu-ghost-2026")!.items.length, 20);
  assert.equal(getTemplate("jump-festa-2027")!.items.length, 109);
  assert.equal(getTemplate("disney-christmas-2026")!.items.length, 20);
  for (const t of GOODS_TEMPLATES) {
    assert.ok(t.eventTitle.length <= 100);
    assert.ok(new Set(t.items.map((i) => i.category)).size <= 50);
    for (const it of t.items) {
      assert.ok(it.name.length >= 1 && it.name.length <= 100, it.name);
      assert.ok(it.category.length >= 1 && it.category.length <= 30, it.category);
      assert.ok(it.price === null || (Number.isInteger(it.price) && it.price >= 0), it.name);
      assert.ok((it.note ?? "").length <= 1000);
    }
  }
  assert.equal(sumPrice(getTemplate("yonezu-ghost-2026")!.items), 102300);
});
test("選んだ番号の読み取り", () => {
  assert.deepEqual(parsePick("3,1,1,99,-1,x", 10), [1, 3]);
  assert.equal(parsePick("", 10), null);
  assert.equal(parsePick(undefined, 10), null);
});

console.log("香典袋・祝儀袋");
test("金額を正式な大字に（0の位は飛ばし、円也で閉じる）", () => {
  assert.equal(toDaijiAmount("5000"), "金伍仟円也");
  assert.equal(toDaijiAmount("10000"), "金壱萬円也");
  assert.equal(toDaijiAmount("30000"), "金参萬円也");
  assert.equal(toDaijiAmount("50000"), "金伍萬円也");
  assert.equal(toDaijiAmount("15000"), "金壱萬伍仟円也");
  assert.equal(toDaijiAmount("100000"), "金壱拾萬円也");
  assert.equal(toDaijiAmount("１０，０００"), "金壱萬円也");
  assert.equal(toDaijiAmount("0"), "");
  assert.equal(toDaijiAmount(""), "");
});
test("4・9を含む金額の注意", () => {
  assert.equal(hasAvoidedDigits("40000"), true);
  assert.equal(hasAvoidedDigits("9000"), true);
  assert.equal(hasAvoidedDigits("30000"), false);
});
test("連名と会社名の分け方（阿部・服部などの名字は会社名にしない）", () => {
  assert.deepEqual(splitSubName("阿部太郎・服部花子"), { org: "", names: ["阿部太郎", "服部花子"] });
  assert.deepEqual(splitSubName("株式会社ABC"), { org: "株式会社ABC", names: [] });
  assert.deepEqual(splitSubName("総務部一同"), { org: "", names: ["総務部一同"] });
});

console.log("AI社員の小さなオフィス");
test("作業ログを読み取る（全角の｜・1桁の時刻・時刻順の並べ替え・形の違う行は飛ばす）", () => {
  const { entries, skipped } = parseLog("13:40 | Muse | 投稿\n7:05｜チャッピー｜朝の確認\nメモ書き\n25:00 | x | y\n\n09:12 | Claude君 | 実装 | 続き");
  assert.deepEqual(entries.map((e) => e.time), ["07:05", "09:12", "13:40"]);
  assert.equal(entries[1].text, "実装 | 続き");
  assert.equal(skipped, 2);
});
test("ステータス未設定の社員は、ログに名前があれば「今日働いた」", () => {
  const { entries } = parseLog("10:00 | claude君 | 作業");
  const base = { ...SAMPLE.members[1], status: "" as const };
  assert.equal(effectiveStatus(base, entries), "worked");
  assert.equal(effectiveStatus({ ...base, name: "ほか" }, entries), "off");
  assert.equal(effectiveStatus({ ...base, status: "judge" }, entries), "judge");
});
test("サンプルは3人＋CEO、本名を含まない", () => {
  assert.deepEqual(SAMPLE.members.map((m) => m.name), ["チャッピー", "Claude君", "Muse"]);
  assert.equal(SAMPLE.goal.title, "副業で単月 ¥100,000");
  assert.ok(!JSON.stringify(SAMPLE).includes("吉田"));
  assert.ok(!JSON.stringify(SAMPLE).includes("満足屋"));
});
test("保存データの読み戻し（壊れた値は直し、6人までに切る）", () => {
  const many = Array.from({ length: 9 }, (_, i) => ({ id: `x${i}`, name: `n${i}`, color: "purple", status: "busy", tasks: ["a", "b", "c", "d"], look: 99 }));
  const o = sanitize({ version: 1, company: "C", goal: { title: "G", progress: 140 }, members: many, log: "" })!;
  assert.equal(o.members.length, MAX_MEMBERS);
  assert.equal(o.goal.progress, 100);
  assert.equal(o.members[0].status, "");
  assert.equal(o.members[0].tasks.length, 3);
  assert.ok(o.members[0].look >= 0 && o.members[0].look < 7);
  assert.equal(sanitize({ version: 2, members: [] }), null);
  assert.equal(sanitize("x"), null);
});
test("社員を追加すると、使っていない色が選ばれる", () => {
  const m = newMember(SAMPLE.members);
  assert.ok(!SAMPLE.members.some((x) => x.color === m.color));
});
test("時刻で朝・昼・夕方・夜・深夜に切り替わる", () => {
  assert.deepEqual([5, 10, 11, 16, 17, 18, 19, 21, 22, 3].map(phaseForHour), ["morning", "morning", "day", "day", "evening", "evening", "night", "night", "latenight", "latenight"]);
});

console.log("Mochico 共有ページ");
test("合計金額は価格のある商品の単純合計、価格なしは別に数える", () => {
  assert.deepEqual(catalogTotal([{ price: 15000 }, { price: 700 }, { price: null }]), { total: 15700, priced: 2, unpriced: 1 });
  assert.deepEqual(catalogTotal([]), { total: 0, priced: 0, unpriced: 0 });
});

console.log("画像ワークスペース：保存した手順");
const rec = (id: string, name: string, patch: Partial<SavedRecipe> = {}): SavedRecipe => ({ id, name, options: DEFAULT_JOB_OPTIONS, output: "zip", savedAt: 1, ...patch });
test("壊れた保存データ（JSONでない・配列でない・null）は空の一覧になる", () => {
  for (const t of [null, "", "{", "123", '{"a":1}', "null"]) assert.deepEqual(parseRecipes(t), []);
});
test("不正な値は既定に戻し、範囲外は丸める", () => {
  const o = sanitizeOptions({ resize: { mode: "long", value: 999999 }, aspect: { ratio: "2:1", fit: "x" }, format: "exe", quality: 500, targetBytes: -5, background: "red" });
  assert.deepEqual(o, { resize: { mode: "long", value: 12000 }, aspect: { ratio: "none", fit: "pad" }, format: "keep", quality: 100, targetBytes: 0, background: "#ffffff" });
  assert.equal(sanitizeOptions({ resize: { mode: "percent", value: "50" } }).resize.value, 50, "数値でない値は既定値");
  assert.equal(sanitizeOptions({ resize: { mode: "none", value: 800 } }).resize.value, 0);
});
test("名前は制御文字を除いて30文字まで。空は保存しない", () => {
  assert.equal(cleanRecipeName("  出品用\u0000\n  "), "出品用");
  assert.equal(cleanRecipeName("あ".repeat(40))!.length, 30);
  assert.equal(cleanRecipeName("   "), null);
  assert.equal(cleanRecipeName(42), null);
});
test("id が不正・名前なし・重複 id の項目は読み飛ばし、上限件数で打ち切る", () => {
  const raw = [rec("ok-1", "A"), { ...rec("ok-1", "B") }, { ...rec("<script>", "C") }, { id: "ok-2" }, ...Array.from({ length: 20 }, (_, i) => rec(`n-${i}`, `N${i}`))];
  const list = parseRecipes(JSON.stringify(raw));
  assert.equal(list[0].name, "A");
  assert.ok(!list.some((r) => r.name === "B" || r.name === "C"));
  assert.equal(list.length, MAX_RECIPES);
});
test("同じ名前で保存すると上書きして先頭へ。11件目で一番古いものが落ちる", () => {
  let list: SavedRecipe[] = [];
  for (let i = 0; i < MAX_RECIPES; i += 1) list = upsertRecipe(list, rec(`r-${i}`, `手順${i}`));
  list = upsertRecipe(list, rec("r-x", "手順3", { output: "pdf" }));
  assert.equal(list.length, MAX_RECIPES);
  assert.equal(list[0].output, "pdf");
  assert.equal(list.filter((r) => r.name === "手順3").length, 1);
  list = upsertRecipe(list, rec("r-new", "新しい手順"));
  assert.equal(list.length, MAX_RECIPES);
  assert.ok(!list.some((r) => r.name === "手順0"), "一番古いものが落ちる");
  assert.equal(removeRecipe(list, "r-new").length, MAX_RECIPES - 1);
});
test("保存して読み直すと同じ手順に戻る（往復）", () => {
  const r = rec("r-1", "週報", { options: { ...DEFAULT_JOB_OPTIONS, resize: { mode: "long", value: 1600 }, format: "webp", targetBytes: 500 * 1024 } });
  assert.deepEqual(parseRecipes(JSON.stringify([r])), [r]);
});
test("処理の順番：縦横比 → 大きさ → 形式 → 軽くする → 保存。変えない項目は出さない", () => {
  const steps = describeSteps({ ...DEFAULT_JOB_OPTIONS, aspect: { ratio: "1:1", fit: "pad" }, resize: { mode: "long", value: 1600 }, format: "webp", targetBytes: 500 * 1024 }, "zip", 3);
  assert.deepEqual(steps.map((s) => s.key), ["aspect", "resize", "format", "compress", "save"]);
  assert.equal(steps[1].label, "長い辺を1,600pxに");
  assert.equal(steps[3].label, "1枚500KB以内まで軽くする");
  const plain = describeSteps(DEFAULT_JOB_OPTIONS, "files", 1);
  assert.deepEqual(plain.map((s) => s.label), ["形式はそのまま", "画質85で軽くする", "画像のまま保存"]);
});
test("PDFにまとめるときは JPG で書き出すと表示する（実際の処理と同じ規則）", () => {
  assert.equal(describeSteps({ ...DEFAULT_JOB_OPTIONS, format: "webp" }, "pdf", 2)[0].label, "JPGで書き出す");
  assert.equal(describeSteps({ ...DEFAULT_JOB_OPTIONS, format: "png" }, "pdf", 2)[0].label, "PNGで書き出す");
  assert.equal(describeSteps(DEFAULT_JOB_OPTIONS, "files", 2).at(-1)!.label, "ZIPにまとめて保存");
});

console.log("GA4 を止めるページ");
test("注文ページと運用画面だけが対象。似た名前の公開ページは対象外", () => {
  for (const p of ["/orders/abc123", "/orders/abc123/requirements", "/orders", "/pro/ops", "/pro/ops/"]) assert.ok(isToolboxPrivatePath(p), p);
  for (const p of ["/", "/ordersx", "/pro/image-pro", "/pro/opsx", "/services/ec-csv-monthly-close", "/blog/orders"]) assert.ok(!isToolboxPrivatePath(p), p);
});

console.log("PDFを画像にするときのキャンバスの上限（iPhone の Safari）");
test("A4 を 300dpi で描くときは下げない", () => {
  assert.equal(clampRenderScale(595, 842, 300 / 72), 300 / 72);
});
test("A3 を 300dpi で描くときは上限（1,600万画素）以内まで下げる", () => {
  const k = clampRenderScale(842, 1191, 300 / 72);
  assert.ok(k < 300 / 72);
  assert.ok(842 * k * 1191 * k <= MAX_CANVAS_PIXELS + 1);
  assert.ok(842 * k * 1191 * k > MAX_CANVAS_PIXELS * 0.99, "下げすぎない");
});
test("極端に細長いページは1辺 16,384px 以内に抑える", () => {
  const k = clampRenderScale(100, 20000, 300 / 72);
  assert.ok(20000 * k <= 16384 + 0.001);
});

console.log("GA4 の準備を待つ待ち行列");
{
  // 時計とタイマーを手で進める
  const run = (body: (ctx: { tick: (ms: number) => void; timers: () => number }) => void) => {
    const real = { set: globalThis.setInterval, clear: globalThis.clearInterval, now: Date.now };
    let now = 0;
    const timers = new Map<number, () => void>();
    let id = 0;
    globalThis.setInterval = ((fn: () => void) => { timers.set(++id, fn); return id; }) as unknown as typeof setInterval;
    globalThis.clearInterval = ((n: number) => { timers.delete(n); }) as unknown as typeof clearInterval;
    Date.now = () => now;
    try {
      body({ tick: (ms) => { now += ms; for (const fn of [...timers.values()]) fn(); }, timers: () => timers.size });
    } finally {
      globalThis.setInterval = real.set; globalThis.clearInterval = real.clear; Date.now = real.now;
    }
  };
  test("準備前のイベントは捨てず、準備ができたら起きた順に1回だけ送る", () => run(({ tick, timers }) => {
    let ready = false; const got: string[] = [];
    const push = createGaQueue<string>((x) => got.push(x), { isReady: () => ready });
    push("view"); push("files_added");
    tick(200); assert.deepEqual(got, []); assert.equal(timers(), 1);
    ready = true; tick(200);
    assert.deepEqual(got, ["view", "files_added"]); assert.equal(timers(), 0);
    push("download"); tick(200);
    assert.deepEqual(got, ["view", "files_added", "download"]);
  }));
  test("待っている間に準備ができ、次のイベントが来たら、先のイベントを先に送る", () => run(({ timers }) => {
    let ready = false; const got: string[] = [];
    const push = createGaQueue<string>((x) => got.push(x), { isReady: () => ready });
    push("view"); ready = true; push("files_added");
    assert.deepEqual(got, ["view", "files_added"]); assert.equal(timers(), 0);
  }));
  test("計測が無効な環境では時間切れで破棄し、タイマーを残さない", () => run(({ tick, timers }) => {
    let ready = false; const got: string[] = [];
    const push = createGaQueue<string>((x) => got.push(x), { isReady: () => ready, timeoutMs: 1000 });
    push("view"); tick(1200); assert.equal(timers(), 0);
    ready = true; push("later"); assert.deepEqual(got, ["later"]);
  }));
}

console.log(`\n${passed} passed`);
