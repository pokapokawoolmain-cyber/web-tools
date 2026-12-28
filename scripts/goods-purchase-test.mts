/* eslint-disable no-console -- CLIテストの結果出力 */
// ============================================================
// 購入支援（20261218000000_mochico_purchase_support）のテスト。ローカル Supabase 専用。
//   * 計算（planner.ts）と .ics（ics.ts）の純粋関数
//   * purchase_plans の RLS（本人だけ・参加しているイベントだけ）、events.official_url の制約、集計の権限
// 実行: GOODS_LOCAL_URL=... GOODS_LOCAL_ANON_KEY=... GOODS_LOCAL_SERVICE_ROLE_KEY=... npx tsx scripts/goods-purchase-test.mts
// ============================================================
import { createClient } from "@supabase/supabase-js";
import { liveCountdown, nextStep, planTotals } from "../lib/goods/planner";
import { buildEventIcs } from "../lib/goods/ics";
import { EMPTY_SCHEDULE } from "../lib/goods/schedule";
import { normalizeOfficialUrl } from "../lib/goods/validation";
import type { GoodsItem } from "../lib/goods/types";

let passed = 0;
let failed = 0;
const check = (name: string, ok: boolean, detail?: unknown) => {
  if (ok) passed++;
  else failed++;
  console.log(`  ${ok ? "✅" : "❌"} ${name}`, ok ? "" : JSON.stringify(detail ?? ""));
};
const at = (iso: string) => Date.parse(iso);

function item(id: string, price: number | null, extra: Partial<GoodsItem> = {}): GoodsItem {
  return {
    id, eventId: "e", name: id, price, description: null, imagePath: null, thumbPath: null, category: null, categoryId: null,
    kind: "normal", sortOrder: 0, thumbUrl: null, imageUrl: null, images: [], variants: [], scheduleOverride: false, ownSchedule: EMPTY_SCHEDULE, ...extra,
  };
}

function pure() {
  console.log("計算");
  const rnd = item("r", 500, { kind: "random", variants: [{ id: "v1", name: "a", imagePath: null, thumbPath: null, sortOrder: 0, thumbUrl: null }, { id: "v2", name: "b", imagePath: null, thumbPath: null, sortOrder: 1, thumbUrl: null }] });
  const goods = [item("a", 1000), item("b", 2500), item("c", null), item("d", 700), rnd];
  const q = { d: 2, "r:v1": 3, "r:v2": 1 };
  const t = planTotals(goods, q, new Set(["a", "c", "d"]));
  check("必要な金額 = 予定かつ未取得の価格（価格未登録は除く）", t.toBuy === 2 && t.needYen === 1000 && t.toBuyUnpriced === 1, t);
  check("購入済み = 価格 × 数量（ランダムは引いた回数）", t.owned === 2 && t.spentYen === 700 * 2 + 500 * 4, t);
  check("予定の点数は取得済みを含む", t.planned === 3, t);

  console.log("開催まで");
  const now = at("2026-12-18T10:00:00+09:00");
  check("あと n 日", liveCountdown("2026-12-25", null, now)?.label === "開催まであと7日");
  check("明日", liveCountdown("2026-12-19", null, now)?.label === "開催は明日");
  check("当日", liveCountdown("2026-12-18", null, now)?.state === "today");
  check("期間中", liveCountdown("2026-12-17", "2026-12-19", now)?.state === "during");
  check("終了", liveCountdown("2026-12-01", "2026-12-02", now)?.state === "after");
  check("JST の日付で判定（UTC では前日でも JST は当日）", liveCountdown("2026-12-18", null, at("2026-12-17T16:00:00Z"))?.state === "today");
  check("開催日なしは null", liveCountdown(null, null, now) === null);

  console.log("次にやること");
  const open = { ...EMPTY_SCHEDULE, reserveStartDate: "2026-12-10", reserveEndDate: "2026-12-20", reserveEndTime: "23:59" };
  const s1 = nextStep(open, goods, q, new Set(["a"]), now);
  check("受付中の予約 → 締切", s1?.tone === "urgent" && /予約の締切まであと2日/.test(s1.title), s1);
  const before = { ...EMPTY_SCHEDULE, saleStartDate: "2026-12-23", saleStartTime: "10:00" };
  const s2 = nextStep(before, goods, q, new Set(["a"]), now);
  check("これからの販売 → 販売開始まで", s2?.title === "販売開始まであと5日" && s2.detail === "12/23(水) 10:00〜", s2);
  const s3 = nextStep(EMPTY_SCHEDULE, goods, q, new Set(), now);
  check("予定なし → 買うものを選ぶ", s3?.title === "買うものを「購入予定」に入れる", s3);
  const s4 = nextStep(EMPTY_SCHEDULE, goods, q, new Set(["d"]), now);
  check("予定がすべて取得済み", s4?.tone === "done", s4);
  const s5 = nextStep({ ...EMPTY_SCHEDULE, reserveStartDate: "2026-12-01", reserveEndDate: "2026-12-10" }, goods, q, new Set(["a"]), now);
  check("締切済みの予約は出さない", !/締切/.test(s5?.title ?? ""), s5);

  console.log("公式URL");
  check("https はOK", normalizeOfficialUrl(" https://example.com/goods ") === "https://example.com/goods");
  check("空は null", normalizeOfficialUrl("") === null);
  check("http は不可", normalizeOfficialUrl("http://example.com") === undefined);
  check("javascript: は不可", normalizeOfficialUrl("javascript:alert(1)") === undefined);
  check("空白入りは不可", normalizeOfficialUrl("https://exa mple.com") === undefined);

  console.log("カレンダー（.ics）");
  const ics = buildEventIcs({ eventId: "00000000-0000-0000-0000-000000000001", title: "テスト, ライブ; 2026", startDate: "2026-12-25", endDate: "2026-12-26", schedule: { ...open, saleStartDate: "2026-12-23", saleStartTime: "10:00" }, url: "https://www.toolboxjp.com/mochico/events/x" }, new Date("2026-12-18T00:00:00Z"));
  check("作られる", !!ics);
  check("開催日は終日（終了日の翌日まで）", !!ics && ics.includes("DTSTART;VALUE=DATE:20261225") && ics.includes("DTEND;VALUE=DATE:20261227"));
  check("予約締切は日本時間の時刻", !!ics && ics.includes("DTSTART;TZID=Asia/Tokyo:20261220T235900"));
  check("販売開始", !!ics && ics.includes("DTSTART;TZID=Asia/Tokyo:20261223T100000"));
  check("予約開始（時刻なし）は終日", !!ics && ics.includes("DTSTART;VALUE=DATE:20261210"));
  check("カンマ・セミコロンをエスケープ", !!ics && ics.includes("テスト\\, ライブ\; 2026"));
  check("UID はイベントごとに固定（重複登録しても同じ予定として扱われる）", !!ics && (ics.match(/UID:reserve-end-00000000-0000-0000-0000-000000000001@/g) ?? []).length === 1);
  check("行は CRLF", !!ics && ics.split("\r\n").length > 10 && !/[^\r]\n/.test(ics));
  check("何も無ければ null", buildEventIcs({ eventId: "x", title: "t", startDate: null, endDate: null, schedule: EMPTY_SCHEDULE, url: "u" }) === null);
}

async function db() {
  const url = process.env.GOODS_LOCAL_URL ?? "";
  if (!/^http:\/\/(127\.0\.0\.1|localhost):/.test(url)) {
    console.log("（DB のテストは省略: ローカルの Supabase を指定してください）");
    return;
  }
  const opts = { auth: { persistSession: false, autoRefreshToken: false } };
  const admin = createClient(url, process.env.GOODS_LOCAL_SERVICE_ROLE_KEY!, opts);
  const run = Date.now();
  async function user(tag: string) {
    const email = `${tag}-${run}@example.test`;
    const { data, error } = await admin.auth.admin.createUser({ email, password: "local-test-pass-123", email_confirm: true });
    if (error || !data.user) throw error;
    const c = createClient(url, process.env.GOODS_LOCAL_ANON_KEY!, opts);
    await c.auth.signInWithPassword({ email, password: "local-test-pass-123" });
    return { c, id: data.user.id };
  }
  const A = await user("owner");
  const B = await user("member");
  const C = await user("stranger");

  console.log("公式URL（DB）");
  const ev = await A.c.from("events").insert({ title: "購入支援テスト", owner_id: A.id, official_url: "https://example.com/shop" }).select("id").single();
  check("https のURLで作成できる", !ev.error, ev.error?.message);
  const bad = await A.c.from("events").update({ official_url: "javascript:alert(1)" }).eq("id", ev.data!.id);
  check("https 以外は DB でも拒否", !!bad.error);
  const g1 = await A.c.from("goods").insert({ event_id: ev.data!.id, name: "アクスタ", price: 1800 }).select("id").single();
  const g2 = await A.c.from("goods").insert({ event_id: ev.data!.id, name: "トレカ", price: 500, kind: "random" }).select("id").single();
  check("グッズ作成", !g1.error && !g2.error, g1.error?.message ?? g2.error?.message);
  const mem = await admin.from("event_memberships").insert({ user_id: B.id, event_id: ev.data!.id, role: "member" });
  check("参加（テスト用に直接）", !mem.error, mem.error?.message);

  console.log("購入予定の権限");
  const a1 = await A.c.from("purchase_plans").insert({ user_id: A.id, goods_id: g1.data!.id });
  check("作成者は自分の予定を入れられる", !a1.error, a1.error?.message);
  const a2 = await A.c.from("purchase_plans").insert({ user_id: A.id, goods_id: g2.data!.id });
  check("ランダム商品も予定に入れられる", !a2.error, a2.error?.message);
  const b1 = await B.c.from("purchase_plans").insert({ user_id: B.id, goods_id: g1.data!.id });
  check("参加者も自分の予定を入れられる", !b1.error, b1.error?.message);
  const c1 = await C.c.from("purchase_plans").insert({ user_id: C.id, goods_id: g1.data!.id });
  check("参加していない人は入れられない", !!c1.error);
  const c2 = await C.c.from("purchase_plans").insert({ user_id: A.id, goods_id: g1.data!.id });
  check("他人の名前では入れられない", !!c2.error);
  const seenByA = await A.c.from("purchase_plans").select("user_id, goods_id");
  check("作成者にも参加者の予定は見えない（自分の2件だけ）", (seenByA.data ?? []).length === 2 && (seenByA.data ?? []).every((r) => r.user_id === A.id), seenByA.data);
  const seenByC = await C.c.from("purchase_plans").select("user_id");
  check("無関係の人には何も見えない", (seenByC.data ?? []).length === 0);
  const anon = createClient(url, process.env.GOODS_LOCAL_ANON_KEY!, opts);
  const an = await anon.from("purchase_plans").select("user_id");
  check("ログインしていないと読めない", !!an.error || (an.data ?? []).length === 0);
  const delOther = await C.c.from("purchase_plans").delete().eq("user_id", A.id).select("goods_id");
  check("他人の予定は消せない", (delOther.data ?? []).length === 0);
  const upd = await A.c.from("purchase_plans").update({ goods_id: g2.data!.id }).eq("user_id", A.id).eq("goods_id", g1.data!.id).select();
  check("更新はできない（入れる・外すだけ）", !!upd.error || (upd.data ?? []).length === 0);
  const del = await A.c.from("purchase_plans").delete().eq("user_id", A.id).eq("goods_id", g2.data!.id).select("goods_id");
  check("自分の予定は外せる", (del.data ?? []).length === 1, del.error?.message);

  console.log("集計");
  const s1 = await A.c.rpc("mochico_operation_stats");
  check("ログインユーザーは集計を呼べない", !!s1.error);
  const s2 = await admin.rpc("mochico_operation_stats");
  const op = s2.data as { plans: { users: number; items: number }; official_url_events: number } | null;
  check("service_role は呼べる・件数だけ", !s2.error && !!op && op.plans.users >= 2 && op.official_url_events >= 1 && !JSON.stringify(op).includes(A.id), s2.error?.message ?? op);
  const v = await admin.rpc("mochico_count_visit", { p_kind: "event_view", p_campaign: "" });
  check("新しい種類（event_view）を数えられる", !v.error, v.error?.message);

  console.log("削除");
  await admin.auth.admin.deleteUser(B.id);
  const left = await admin.from("purchase_plans").select("user_id").eq("user_id", B.id);
  check("退会すると予定も消える", (left.data ?? []).length === 0);
  await A.c.from("goods").update({ deleted_at: new Date().toISOString() }).eq("id", g1.data!.id);
  const ins = await A.c.from("purchase_plans").insert({ user_id: A.id, goods_id: g2.data!.id });
  check("（参考）削除していないグッズにはまだ入れられる", !ins.error, ins.error?.message);
  const insDeleted = await A.c.from("purchase_plans").insert({ user_id: A.id, goods_id: g1.data!.id }).select();
  check("削除したグッズには入れられない", !!insDeleted.error || (insDeleted.data ?? []).length === 0);
  for (const u of [A, C]) await admin.auth.admin.deleteUser(u.id);
}

async function main() {
  pure();
  await db();
  console.log(`\n${passed} passed / ${failed} failed`);
  process.exit(failed ? 1 : 0);
}
main().catch((e) => {
  console.error(e);
  process.exit(1);
});
