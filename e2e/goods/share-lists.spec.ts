// みんなのリスト: 並んでいるだけの共有リストを「開いた」ことにしない
//   共有URL（/mochico/s/<token>）は、開いた記録を Cookie（20件まで）に入れる入口。一覧が先読みすると全リスト分の Cookie が入り、
//   開きたいリストの分が押し出されて「この共有リンクは利用できなくなりました」になっていた
import { expect, test } from "@playwright/test";
import { randomUUID } from "node:crypto";
import { LIVE_LISTS } from "../../app/blog/_components/oshi/live-lists";
import { adminClient, login, uniqueEmail } from "./helpers";

test("みんなのリストに20件以上あっても参加でき、開き直したリストは押し出されない", async ({ page }, info) => {
  test.skip(info.project.name !== "mobile", "スマホ設定で1回だけ実行");
  const admin = await adminClient();
  const { data: owner } = await admin.auth.admin.createUser({ email: uniqueEmail("lists-owner"), email_confirm: true });
  const tokens = [...new Set(Object.values(LIVE_LISTS).flatMap((l) => l.listUrl?.split("/mochico/s/")[1] ?? []))].slice(0, 25);
  expect(tokens).toHaveLength(25);
  for (const token of tokens) {
    if ((await admin.from("share_links").select("id").eq("token", token).maybeSingle()).data) continue;
    const id = randomUUID();
    expect((await admin.from("events").insert({ id, owner_id: owner.user!.id, title: `一覧 ${token.slice(0, 6)} [TEST]`, start_date: "2030-01-01", end_date: "2030-01-02" })).error).toBeNull();
    expect((await admin.from("goods").insert({ event_id: id, name: "グッズ", price: 100, sort_order: 0 })).error).toBeNull();
    expect((await admin.from("share_links").insert({ event_id: id, token })).error).toBeNull();
  }

  await login(page, uniqueEmail("lists"));
  let opened = 0;
  page.on("request", (r) => {
    if (/\/mochico\/s\/[A-Za-z0-9_-]{43}/.test(r.url())) opened++;
  });
  await page.goto("/mochico/lists");
  const cards = page.locator('a[href*="/mochico/s/"]');
  expect(await cards.count()).toBeGreaterThanOrEqual(25);
  await cards.last().scrollIntoViewIfNeeded();
  await page.waitForTimeout(1500);
  expect(opened).toBe(0);

  await page.locator(`a[href*="${tokens[0]}"]`).click();
  await page.waitForURL(/\/mochico\/s\/view\?l=/);
  const first = page.url();
  // 1件目 → 19件 → 1件目を開き直す → もう1件。最後に開いたのが古いものから消えるので、1件目は残る
  const open = (t: string) => page.request.get(`/mochico/s/${t}`, { maxRedirects: 0 });
  for (const t of tokens.slice(1, 20)) await open(t);
  await open(tokens[0]);
  await open(tokens[20]);
  await page.goto(first);
  await page.getByRole("button", { name: /自分の管理に追加/ }).click();
  await page.waitForURL(/\/mochico\/events\/[0-9a-f-]{36}\?added=1/);
});
