/* eslint-disable no-console */
// ============================================================
// Mochico のログイン後の画面の訳のテスト
//   実行: npm run test:mochico-i18n
//   tr() に直接書いた文言の訳漏れは型チェックで分かる。ここでは型で分からないものを見る
//     * 実行時に決まる文言（入力チェック・保存・画像のエラー、色の名前）に訳があるか
//     * {name} などの差し込みが、訳でも同じだけ使われているか
//     * 訳に日本語（ひらがな・カタカナ）が残っていないか、使っていない訳がないか
//     * 日本語では、これまでと同じ文言が出るか
// ============================================================
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { APP_TEXT } from "../lib/mochico/i18n/app-text";
import { appTr } from "../lib/mochico/i18n/app-tr";
import { LIMITS, friendlyDbError, validateEvent, validateGoods } from "../lib/goods/validation";
import { MASCOT_PALETTES } from "../components/mochico/palette";
import { liveCountdown, nextStep } from "../lib/goods/planner";
import { EMPTY_SCHEDULE } from "../lib/goods/schedule";
import { buildEventIcs } from "../lib/goods/ics";
import { decodeSrc, encodeSrc, marketCampaign } from "../lib/goods/attribution";
import { templateFor } from "../lib/mochico/localized-templates";

const text = APP_TEXT as Record<string, readonly [string, string, string]>;
let passed = 0;
const test = (name: string, fn: () => void) => {
  fn();
  passed++;
  console.log(`ok  ${name}`);
};
const has = (s: string) => assert.ok(s in text, `訳がない: ${s}`);

test("入力チェックの文言に訳がある", () => {
  const long = "あ".repeat(3000);
  for (const v of [
    validateEvent({ title: "", description: long, startDate: "2026-02-02", endDate: "2026-02-01", officialUrl: "http://x" }),
    validateEvent({ title: long, description: "", startDate: "", endDate: "" }),
    validateGoods({ name: "", price: "abc", category: long, description: long }),
    validateGoods({ name: long, price: String(LIMITS.priceMax + 1), category: "", description: "" }),
  ])
    Object.values(v).filter(Boolean).forEach(has);
});

test("保存のエラーに訳がある", () => {
  const hints = ["goods_event_limit", "goods_goods_limit", "goods_category_limit", "goods_image_limit", "goods_variant_limit", "goods_event_image_limit", "goods_convert_shared"];
  [null, {}, { message: "Failed to fetch" }, ...hints.map((hint) => ({ hint })), ...["23505", "42501", "23514"].map((code) => ({ code }))].forEach((e) => has(friendlyDbError(e)));
});

test("画像のエラーと色の名前に訳がある", () => {
  const src = readFileSync("lib/goods/image/preprocess.ts", "utf8").replace(/\/\/.*$/gm, "");
  const found = [...src.matchAll(/"([^"\n]*[ぁ-んァ-ヶ][^"\n]*)"/g)].map((m) => m[1]);
  assert.ok(found.length >= 7);
  found.forEach(has);
  Object.values(MASCOT_PALETTES).forEach((p) => has(p.label));
});

test("差し込みの過不足・日本語の残りがない", () => {
  const vars = (s: string) => [...new Set([...s.matchAll(/\{(\w+)[|}]/g)].map((m) => m[1]))].sort().join();
  for (const [ja, tr] of Object.entries(text)) {
    for (const t of tr) {
      // {c}（カテゴリ数）は、文が長くなるので日本語以外では省く
      assert.equal(vars(t), vars(ja).split(",").filter((k) => k !== "c").join(), `差し込みが違う: ${ja} / ${t}`);
      assert.ok(!/[ぁ-んァ-ヶ]/.test(t), `日本語が残っている: ${t}`);
    }
  }
});

test("使っていない訳がない", () => {
  const files = (d: string): string[] => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? files(join(d, f)) : /\.tsx?$/.test(f) ? [join(d, f)] : []));
  const src = [...files("app/mochico/(app)"), ...files("lib/goods"), "components/mochico/palette.ts"].map((f) => readFileSync(f, "utf8")).join("\n");
  // 文字数の上限は数字を埋めて作るので、数字の部分を外して探す
  const unused = Object.keys(text).filter((k) => !src.includes(k) && !(/文字以内で/.test(k) && src.includes(k.replace(/\d+文字.*/, "${"))));
  assert.deepEqual(unused, []);
});

test("値の差し込みと英語の単数・複数", () => {
  assert.equal(appTr("en")("{n}点", { n: 1 }), "1 item");
  assert.equal(appTr("en")("{n}点", { n: 3 }), "3 items");
  assert.equal(appTr("ja")("{n}点", { n: 3 }), "3点");
  assert.equal(appTr("ko")("「{name}」を登録しました", { name: "{n}" }), "‘{n}’ 추가했어요");
  assert.equal(appTr("ja")("未取得@tab"), "未取得");
  assert.equal(appTr("en").any("知らない文言"), "知らない文言");
});

test("日本語の画面は、これまでと同じ文言のまま", () => {
  const now = Date.parse("2026-12-23T12:00:00+09:00");
  assert.equal(liveCountdown("2026-12-26", null, now)?.label, "開催まであと3日");
  assert.equal(liveCountdown("2026-12-26", null, now, "en")?.label, "3 days to go");
  const open = { ...EMPTY_SCHEDULE, reserveStartDate: "2026-12-01", reserveEndDate: "2026-12-25" };
  const goods = [{ id: "a", kind: "normal", variants: [], price: 100, scheduleOverride: false }] as unknown as Parameters<typeof nextStep>[1];
  const step = (l?: "en" | "zh-TW" | "ko") => nextStep(open, goods, {}, new Set(), now, l)?.title;
  assert.equal(step(), "予約の締切まであと2日");
  assert.deepEqual([step("en"), step("zh-TW"), step("ko")], ["Pre-orders: 2 days left", "預購剩 2 天", "예약 마감: 2일 남음"]);
  const ics = { eventId: "x", title: "T", startDate: null, endDate: null, schedule: open, url: "https://example.com" };
  assert.ok(buildEventIcs(ics)?.includes("【予約締切】T"));
  assert.ok(buildEventIcs({ ...ics, locale: "ko" })?.includes("【예약 마감】T"));
});

test("国別の一覧から作るリストは、その言語のグッズ名になる", () => {
  const id = "yonezu-ghost-2026";
  const [ja, tw, ko] = (["ja", "zh-TW", "ko"] as const).map((l) => templateFor(id, l)!);
  assert.equal(new Set([ja.eventTitle, tw.eventTitle, ko.eventTitle]).size, 3);
  assert.deepEqual(tw.items.map((i) => i.price), ja.items.map((i) => i.price));
  assert.ok(tw.items.every((i) => !/[ぁ-んァ-ヶ]/.test(`${i.name}${i.category}${i.note ?? ""}`.replace(/とんがりくん|ティースくん/, ""))), "台湾版のグッズ名に日本語が残っている");
  // 日本ツアーの日付のままだと、作った直後に「終了」と出る
  assert.equal(tw.startDate, "2026-12-26");
  assert.notEqual(ko.endDate, ja.endDate);
  assert.equal(templateFor(id, "en"), ja);
});

test("国別ページの計測の名前", () => {
  assert.equal(marketCampaign("tw", ""), "tw");
  assert.equal(marketCampaign("tw", "yonezu-taipei"), "tw--yonezu-taipei");
  assert.equal(marketCampaign(undefined, "yonezu-taipei"), "yonezu-taipei");
  // 登録の流入元（Cookie → サーバー）でも同じ名前のまま残る。長い記事名でも上限の64文字に収まる
  const long = marketCampaign("kr", "a".repeat(64));
  assert.equal(long.length, 64);
  assert.deepEqual(decodeSrc(encodeSrc("lp", "blog", long)), { entry: "lp", source: "blog", campaign: long });
});

console.log(`\n${passed} 件すべて成功`);
