// 参加中のリストを「自分のリストにして編集する」（lib/goods/copy-event.ts）
//   写真・カテゴリ・絵柄・自分の記録を引き継ぎ、元のリストと他の人の記録には触れない
import { expect, test } from "@playwright/test";
import { randomUUID } from "node:crypto";
import sharp from "sharp";
import { adminClient, goodsCard, login, uniqueEmail } from "./helpers";

const BUCKET = "goods-images";

test.beforeEach(({}, info) => {
  test.skip(info.project.name !== "mobile", "スマホ設定で1回だけ実行");
});

/** 作成者のリスト（通常商品・ランダム商品・削除済み・写真・カバー・販売日）を用意する */
async function seed(opts: { missingFile?: boolean } = {}) {
  const admin = await adminClient();
  const must = <T,>(r: { data: T; error: unknown }): NonNullable<T> => {
    if (r.error) throw r.error;
    return r.data as NonNullable<T>;
  };
  const owner = must(await admin.auth.admin.createUser({ email: uniqueEmail("copy-owner"), email_confirm: true }) as { data: { user: { id: string } | null }; error: unknown }).user!.id;
  const eventId = randomUUID();
  const [shirt, badge, gone, towel] = [randomUUID(), randomUUID(), randomUUID(), randomUUID()];
  const file = await sharp({ create: { width: 60, height: 60, channels: 3, background: "#c2f" } }).webp().toBuffer();
  const put = async (folder: string, upload = true) => {
    const base = `${eventId}/${folder}/${randomUUID()}`;
    if (upload) for (const k of ["full", "thumb"]) must(await admin.storage.from(BUCKET).upload(`${base}-${k}.webp`, file, { contentType: "image/webp" }));
    return { image_path: `${base}-full.webp`, thumb_path: `${base}-thumb.webp` };
  };
  const [cover, shirtImg, shirtImg2, variantImg] = [await put("cover"), await put(shirt), await put(shirt, !opts.missingFile), await put(badge)];
  must(await admin.from("events").insert({ id: eventId, owner_id: owner, title: "コピー元ライブ [TEST]", start_date: "2030-01-10", end_date: "2030-01-11", cover_image_path: cover.image_path, sale_start_date: "2030-01-05", official_url: "https://example.com/goods" }).select());
  const cat = must(await admin.from("goods_categories").insert({ event_id: eventId, name: "アパレル", sort_order: 0 }).select("id").single()).id as string;
  must(
    await admin
      .from("goods")
      .insert([
        { id: shirt, event_id: eventId, name: "Tシャツ", price: 4500, sort_order: 0, category_id: cat, kind: "normal" },
        { id: badge, event_id: eventId, name: "缶バッジ", price: 500, sort_order: 0, category_id: null, kind: "random" },
        { id: towel, event_id: eventId, name: "タオル", price: null, sort_order: 2, category_id: null, kind: "normal" },
        { id: gone, event_id: eventId, name: "消したグッズ", price: 1, sort_order: 3, category_id: null, kind: "normal", deleted_at: new Date().toISOString() },
      ])
      .select()
  );
  must(await admin.from("goods_images").insert([{ goods_id: shirt, event_id: eventId, ...shirtImg, sort_order: 0 }, { goods_id: shirt, event_id: eventId, ...shirtImg2, sort_order: 1 }]).select());
  const variants = must(await admin.from("goods_variants").insert([{ goods_id: badge, event_id: eventId, name: "赤", sort_order: 0, ...variantImg }, { goods_id: badge, event_id: eventId, name: "青", sort_order: 1, image_path: null, thumb_path: null }]).select("id, name")) as { id: string; name: string }[];
  // 作成者の記録。コピーに混ざってはいけない
  must(await admin.from("ownerships").insert({ user_id: owner, goods_id: towel, quantity: 7, status: "owned" }).select());
  const token = must(await admin.from("share_links").insert({ event_id: eventId }).select("token").single()).token as string;
  return { admin, owner, eventId, shirt, badge, towel, variants, token };
}

/** 共有リンクから参加し、本人の記録をつけた状態にする */
async function joinAndRecord(page: import("@playwright/test").Page, s: Awaited<ReturnType<typeof seed>>) {
  const email = uniqueEmail("copy-member");
  await login(page, email);
  await page.goto(`/mochico/s/${s.token}`);
  await page.getByRole("button", { name: /自分の管理に追加/ }).click();
  await page.waitForURL(new RegExp(`/mochico/events/${s.eventId}\\?added=1`));
  const { data } = await s.admin.from("event_memberships").select("user_id").eq("event_id", s.eventId).eq("role", "member").single();
  const me = data!.user_id as string;
  await s.admin.from("ownerships").insert({ user_id: me, goods_id: s.shirt, quantity: 2, status: "owned" });
  await s.admin.from("ownership_variants").insert({ user_id: me, goods_id: s.badge, variant_id: s.variants.find((v) => v.name === "青")!.id, quantity: 3 });
  await s.admin.from("purchase_plans").insert({ user_id: me, goods_id: s.towel });
  await page.reload();
  return me;
}

test("参加中のリストを、写真と自分の記録ごと自分のリストにして編集できる", async ({ page }) => {
  const s = await seed();
  const me = await joinAndRecord(page, s);
  await expect(page.getByRole("link", { name: "イベントを編集" })).toHaveCount(0);

  await page.getByRole("button", { name: "自分のリストにして編集する" }).click();
  const dialog = page.getByRole("dialog", { name: "自分のリストにして編集しますか？" });
  // 通信が遅くても、進み具合が出て、終わったら自動で編集できる画面に替わる
  await page.route("**/storage/v1/object/copy", async (route) => {
    await new Promise((ok) => setTimeout(ok, 500));
    await route.continue();
  });
  await dialog.getByRole("button", { name: "自分のリストにする" }).click();
  await expect(dialog.getByText(/写真をコピー中（\d+\/\d+）/)).toBeVisible();
  await page.waitForURL((u) => /\/mochico\/events\/[0-9a-f-]{36}$/.test(u.pathname) && !u.pathname.includes(s.eventId));
  const copyId = new URL(page.url()).pathname.split("/").pop()!;
  await expect(page.getByRole("status").filter({ hasText: "自分のリストにしました。グッズの追加や編集ができます。" })).toBeVisible();
  await expect(page.getByRole("link", { name: "イベントを編集" })).toBeVisible();
  await expect(page.getByRole("button", { name: "自分のリストにして編集する" })).toHaveCount(0);

  // コピーした写真が画面に実際に表示される
  const photo = page.locator(`img[src*="${copyId}"]`).last();
  await photo.scrollIntoViewIfNeeded();
  await expect.poll(() => photo.evaluate((i: HTMLImageElement) => i.naturalWidth)).toBeGreaterThan(0);

  const { data: ev } = await s.admin.from("events").select("*").eq("id", copyId).single();
  expect(ev).toMatchObject({ owner_id: me, title: "コピー元ライブ [TEST]", start_date: "2030-01-10", end_date: "2030-01-11", sale_start_date: "2030-01-05", official_url: "https://example.com/goods" });
  expect(ev!.cover_image_path).toMatch(new RegExp(`^${copyId}/cover/`));
  const { data: goods } = await s.admin.from("goods").select("*, goods_images(*), goods_variants(*), ownerships(*), purchase_plans(*)").eq("event_id", copyId).order("sort_order");
  const by = Object.fromEntries(goods!.map((g) => [g.name, g]));
  expect(goods!.map((g) => g.name).sort()).toEqual(["Tシャツ", "タオル", "缶バッジ"].sort()); // 削除済みは写さない
  expect(by["Tシャツ"]).toMatchObject({ price: 4500, category: "アパレル" });
  expect(by["Tシャツ"].goods_images).toHaveLength(2);
  expect(by["Tシャツ"].ownerships).toMatchObject([{ user_id: me, quantity: 2 }]);
  expect(by["缶バッジ"].goods_variants.map((v: { name: string }) => v.name).sort()).toEqual(["赤", "青"].sort());
  expect(by["缶バッジ"].ownerships).toMatchObject([{ user_id: me, quantity: 3 }]);
  expect(by["タオル"].purchase_plans).toHaveLength(1);
  expect(by["タオル"].ownerships).toHaveLength(0); // 作成者の記録は混ざらない
  // 写真は自分のフォルダに実体がある
  const paths = [ev!.cover_image_path, ...goods!.flatMap((g) => [...g.goods_images, ...g.goods_variants].flatMap((i) => [i.image_path, i.thumb_path]))].filter(Boolean) as string[];
  expect(paths).toHaveLength(7);
  for (const p of paths) {
    expect(p.startsWith(`${copyId}/`)).toBe(true);
    expect((await s.admin.storage.from(BUCKET).download(p)).error).toBeNull();
  }

  // 元のリストからは抜け、元のリストの中身と作成者の記録は変わらない
  expect((await s.admin.from("event_memberships").select("role").eq("event_id", s.eventId)).data).toEqual([{ role: "owner" }]);
  expect((await s.admin.from("goods").select("id").eq("event_id", s.eventId)).data).toHaveLength(4);
  expect((await s.admin.from("ownerships").select("quantity").eq("user_id", s.owner).eq("goods_id", s.towel).single()).data).toEqual({ quantity: 7 });

  // 実際に編集できる
  await page.goto(`/mochico/events/${copyId}/items/${by["タオル"].id}/edit`);
  await page.getByLabel("価格（円）").fill("2500");
  await page.getByRole("button", { name: "保存する" }).click();
  await page.waitForURL(new RegExp(`/mochico/events/${copyId}$`));
  await expect(goodsCard(page, "タオル")).toBeVisible();
  expect((await s.admin.from("goods").select("price").eq("id", by["タオル"].id).single()).data).toEqual({ price: 2500 });
  expect((await s.admin.from("goods").select("price").eq("id", s.towel).single()).data).toEqual({ price: null });
});

test("写真の一部が写せないときは、元のリストを残して枚数を知らせる", async ({ page }) => {
  const s = await seed({ missingFile: true });
  const me = await joinAndRecord(page, s);
  await page.getByRole("button", { name: "自分のリストにして編集する" }).click();
  await page.getByRole("button", { name: "自分のリストにする", exact: true }).click();
  await expect(page.getByRole("status").filter({ hasText: "写真1枚はコピーできなかったため、元のリストも残しています。" })).toBeVisible({ timeout: 20_000 });
  expect((await s.admin.from("event_memberships").select("id").eq("event_id", s.eventId).eq("user_id", me)).data).toHaveLength(1);
});

test("途中で失敗したら、作りかけのリストを残さず、元のリストもそのまま", async ({ page }) => {
  const s = await seed();
  const me = await joinAndRecord(page, s);
  await page.route("**/rest/v1/goods_variants*", (r) => (r.request().method() === "POST" ? r.abort() : r.continue()));
  await page.getByRole("button", { name: "自分のリストにして編集する" }).click();
  await page.getByRole("button", { name: "自分のリストにする", exact: true }).click();
  await expect(page.getByRole("dialog").getByRole("alert")).toBeVisible({ timeout: 20_000 });
  expect((await s.admin.from("events").select("id").eq("owner_id", me).is("deleted_at", null)).data).toHaveLength(0);
  expect((await s.admin.from("event_memberships").select("id").eq("event_id", s.eventId).eq("user_id", me)).data).toHaveLength(1);
});
