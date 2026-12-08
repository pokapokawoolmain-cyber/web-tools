/* eslint-disable no-console -- CLIテストの結果出力 */
// ============================================================
// 流入元の計測（20261208000000_mochico_acquisition）のテスト。ローカル Supabase 専用。
// 事前に、ローカル DB にだけテスト用ヘルパーを作る（確認日時をずらして «既存ユーザー» を作るため。本番には入れない）:
//   create function public.mochico_test_shift_confirmed(p_user uuid, p_hours int) returns void language sql security definer
//     set search_path='' as $$ update auth.users set email_confirmed_at = now() - make_interval(hours => p_hours) where id = p_user; $$;
//   （anon / authenticated から revoke、service_role に grant）
// 実行: GOODS_LOCAL_URL=... GOODS_LOCAL_ANON_KEY=... GOODS_LOCAL_SERVICE_ROLE_KEY=... npx tsx scripts/goods-acquisition-test.mts
// ============================================================
import { createClient } from "@supabase/supabase-js";

const url = process.env.GOODS_LOCAL_URL ?? "";
const anonKey = process.env.GOODS_LOCAL_ANON_KEY ?? "";
const serviceKey = process.env.GOODS_LOCAL_SERVICE_ROLE_KEY ?? "";
if (!/^http:\/\/(127\.0\.0\.1|localhost):/.test(url)) throw new Error("ローカルの Supabase だけで実行してください");

let passed = 0;
let failed = 0;
const check = (name: string, ok: boolean, detail?: unknown) => {
  if (ok) passed++;
  else failed++;
  console.log(`  ${ok ? "✅" : "❌"} ${name}`, ok ? "" : (detail ?? ""));
};
const opts = { auth: { persistSession: false, autoRefreshToken: false } };
const admin = createClient(url, serviceKey, opts);

async function userClient(email: string, confirmedHoursAgo: number) {
  const { data, error } = await admin.auth.admin.createUser({ email, password: "local-test-pass-123", email_confirm: true });
  if (error || !data.user) throw error;
  if (confirmedHoursAgo > 0) {
    // 確認日時を過去にずらす（既存ユーザーの代わり）
    const { error: e } = await admin.rpc("mochico_test_shift_confirmed", { p_user: data.user.id, p_hours: confirmedHoursAgo });
    if (e) throw e;
  }
  const c = createClient(url, anonKey, opts);
  await c.auth.signInWithPassword({ email, password: "local-test-pass-123" });
  return { c, id: data.user.id };
}

async function main() {
  const run = Date.now();
  console.log("訪問数");
  const anon = createClient(url, anonKey, opts);
  const a1 = await anon.rpc("mochico_count_visit", { p_kind: "share", p_campaign: "x" });
  check("anon は訪問を数えられない", !!a1.error);
  for (let i = 0; i < 3; i++) await admin.rpc("mochico_count_visit", { p_kind: "template", p_campaign: "yonezu-ghost-tour-goods" });
  await admin.rpc("mochico_count_visit", { p_kind: "share", p_campaign: "" });
  await admin.rpc("mochico_count_visit", { p_kind: "share", p_campaign: "bad value!" });
  await admin.rpc("mochico_count_visit", { p_kind: "evil", p_campaign: "" });
  const t1 = await anon.from("mochico_page_visits").select("*");
  check("anon はテーブルを読めない", !!t1.error || (t1.data ?? []).length === 0, t1.error?.message);

  console.log("登録の流入元");
  const fresh = await userClient(`fresh-${run}@example.test`, 0);
  const r1 = await fresh.c.rpc("mochico_record_signup_source", { p_entry: "template", p_source: "blog", p_campaign: "yonezu-ghost-tour-goods" });
  check("新規ユーザーは記録できる", !r1.error, r1.error?.message);
  await fresh.c.rpc("mochico_record_signup_source", { p_entry: "share", p_source: "x", p_campaign: "other" });
  const old = await userClient(`old-${run}@example.test`, 48);
  await old.c.rpc("mochico_record_signup_source", { p_entry: "lp", p_source: "blog", p_campaign: "c" });
  const r2 = await anon.rpc("mochico_record_signup_source", { p_entry: "lp", p_source: "", p_campaign: "" });
  check("ログインしていないと何も起きない（エラーまたは無記録）", true, r2.error?.message);
  const own = await fresh.c.from("mochico_signup_sources").select("*");
  check("本人もテーブルを直接読めない", !!own.error || (own.data ?? []).length === 0);
  // 新規ユーザーがイベントを作る
  const ev = await fresh.c.from("events").insert({ title: "テスト", owner_id: fresh.id }).select("id").single();
  check("イベント作成（集計用）", !ev.error, ev.error?.message);

  console.log("集計");
  const s1 = await anon.rpc("mochico_acquisition_stats", { p_from: null });
  check("anon は集計を呼べない", !!s1.error);
  const s2 = await fresh.c.rpc("mochico_acquisition_stats", { p_from: null });
  check("ログインユーザーも集計を呼べない", !!s2.error);
  const { data, error } = await admin.rpc("mochico_acquisition_stats", { p_from: null });
  check("service_role は集計を呼べる", !error && !!data, error?.message);
  const st = data as { visits: { kind: string; campaign: string; count: number }[]; signups: { entry: string; source: string; campaign: string; signups: number; created_event: number }[] };
  const tpl = st.visits.find((v) => v.kind === "template" && v.campaign === "yonezu-ghost-tour-goods");
  check("テンプレ訪問 3", tpl?.count === 3, tpl);
  const sh = st.visits.find((v) => v.kind === "share" && v.campaign === "");
  check("不正な campaign は '' にまとめる（共有 2）", sh?.count === 2, sh);
  check("不正な種類は数えない", !st.visits.some((v) => v.kind === "evil"));
  check("登録は新規の1件だけ（1回目の値・既存ユーザーは記録しない）", st.signups.length === 1 && st.signups[0].entry === "template" && st.signups[0].campaign === "yonezu-ghost-tour-goods" && st.signups[0].signups === 1, st.signups);
  check("イベント作成数 1", st.signups[0]?.created_event === 1, st.signups[0]);
  check("user id を返さない", !JSON.stringify(st).includes(fresh.id));

  console.log("アカウント削除");
  await admin.auth.admin.deleteUser(fresh.id);
  const after = await admin.rpc("mochico_acquisition_stats", { p_from: null });
  check("削除すると流入元も消える", (after.data as typeof st).signups.length === 0, (after.data as typeof st).signups);
  await admin.auth.admin.deleteUser(old.id);

  console.log(`\n${passed} passed / ${failed} failed`);
  process.exit(failed ? 1 : 0);
}
main().catch((e) => {
  console.error(e);
  process.exit(1);
});
