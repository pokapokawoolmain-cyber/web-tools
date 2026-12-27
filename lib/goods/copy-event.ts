"use client";
// ============================================================
// 参加中のリストを、自分が持ち主の新しいリストとしてコピーする（あとから自分で編集できるように）
//
//   写すもの: イベント・カテゴリ・グッズ・写真・絵柄と、本人の記録（所持数・購入予定）
//   権限: すべて本人のセッション（RLS）。読めるのは参加中のリストだけ、書けるのは自分のリストだけ
//   写真: Storage の中でコピーする（パスは event_id / goods_id で始まる規約なので、参照の使い回しはできない）。
//         一部の写真だけ失敗したときは、写真なしで続けて枚数を返す
//   途中で失敗したら、作りかけのイベントを削除済みにする。元のリストには一切書き込まない
// ============================================================
import type { SupabaseClient } from "@supabase/supabase-js";
import { GOODS_BUCKET } from "./env";
import { SCHEDULE_COLUMNS } from "./schedule";
import { newUuid } from "./uuid";

const PAGE = 1000;
/** 同時にコピーする写真の数 */
const COPY_CONCURRENCY = 6;

type Row = Record<string, unknown>;
type PageResult = PromiseLike<{ data: unknown; error: unknown }>;

/** API の1回の上限（1000行）を超えても全部読む */
async function readAll<T>(query: (from: number, to: number) => PageResult): Promise<T[]> {
  const out: T[] = [];
  for (let from = 0; ; from += PAGE) {
    const { data, error } = await query(from, from + PAGE - 1);
    if (error) throw error;
    const rows = (data ?? []) as T[];
    out.push(...rows);
    if (rows.length < PAGE) return out;
  }
}

export interface CopyEventResult {
  eventId: string;
  /** コピーできなかった写真の数 */
  failedImages: number;
}

const thumbOf = (full: string) => full.replace(/-full\.(webp|jpg)$/, "-thumb.$1");

export async function copyEventToMine(
  supabase: SupabaseClient,
  userId: string,
  sourceId: string,
  onProgress?: (done: number, total: number) => void
): Promise<CopyEventResult> {
  // 1. 元のリストと自分の記録を読む
  const [{ data: ev, error: evErr }, categories, goods, images, variants, owns, variantOwns, plans] = await Promise.all([
    supabase.from("events").select(`title, description, start_date, end_date, cover_image_path, official_url, ${SCHEDULE_COLUMNS}`).eq("id", sourceId).is("deleted_at", null).single(),
    readAll<{ id: string; name: string; sort_order: number }>((a, b) =>
      supabase.from("goods_categories").select("id, name, sort_order").eq("event_id", sourceId).order("id").range(a, b)
    ),
    readAll<Row & { id: string; kind: string; category_id: string | null }>((a, b) =>
      supabase
        .from("goods")
        .select(`id, name, price, description, category_id, kind, sort_order, schedule_override, ${SCHEDULE_COLUMNS}`)
        .eq("event_id", sourceId)
        .is("deleted_at", null)
        .order("sort_order")
        .order("created_at")
        .order("id")
        .range(a, b)
    ),
    readAll<{ goods_id: string; image_path: string; thumb_path: string; sort_order: number }>((a, b) =>
      supabase.from("goods_images").select("goods_id, image_path, thumb_path, sort_order").eq("event_id", sourceId).order("id").range(a, b)
    ),
    readAll<{ id: string; goods_id: string; name: string; image_path: string | null; thumb_path: string | null; sort_order: number }>((a, b) =>
      supabase.from("goods_variants").select("id, goods_id, name, image_path, thumb_path, sort_order").eq("event_id", sourceId).is("deleted_at", null).order("id").range(a, b)
    ),
    readAll<{ goods_id: string; quantity: number }>((a, b) =>
      supabase.from("ownerships").select("goods_id, quantity, goods!inner(event_id)").eq("goods.event_id", sourceId).eq("user_id", userId).gt("quantity", 0).order("goods_id").range(a, b)
    ),
    readAll<{ variant_id: string; quantity: number }>((a, b) =>
      supabase.from("ownership_variants").select("variant_id, quantity, goods!inner(event_id)").eq("goods.event_id", sourceId).eq("user_id", userId).gt("quantity", 0).order("variant_id").range(a, b)
    ),
    readAll<{ goods_id: string }>((a, b) =>
      supabase.from("purchase_plans").select("goods_id, goods!inner(event_id)").eq("goods.event_id", sourceId).eq("user_id", userId).order("goods_id").range(a, b)
    ),
  ]);
  if (evErr || !ev) throw evErr ?? new Error("event not found");
  const { cover_image_path: cover, ...eventFields } = ev as unknown as Row & { cover_image_path: string | null };

  const insert = async (table: string, rows: Row[]) => {
    for (let i = 0; i < rows.length; i += PAGE) {
      const { error } = await supabase.from(table).insert(rows.slice(i, i + PAGE));
      if (error) throw error;
    }
  };

  // 2. 新しいイベント（持ち主は自分）
  const { data: created, error: cErr } = await supabase.from("events").insert(eventFields).select("id").single();
  if (cErr || !created) throw cErr ?? new Error("create failed");
  const eventId = created.id as string;

  try {
    // 3. カテゴリ・グッズ（同じ並びの同点は登録順なので、番号を振り直して順番を保つ）
    const categoryId = new Map(categories.map((c) => [c.id, newUuid()]));
    const goodsId = new Map(goods.map((g) => [g.id, newUuid()]));
    await insert("goods_categories", categories.map((c) => ({ id: categoryId.get(c.id), event_id: eventId, name: c.name, sort_order: c.sort_order })));
    await insert(
      "goods",
      goods.map(({ id, category_id, ...g }, i) => ({
        ...g,
        id: goodsId.get(id),
        event_id: eventId,
        category_id: category_id ? (categoryId.get(category_id) ?? null) : null,
        sort_order: i,
      }))
    );

    // 4. 写真のファイルをコピー（削除済みのグッズの分は写さない）
    const srcImages = images.filter((i) => goodsId.has(i.goods_id));
    const srcVariants = variants.filter((v) => goodsId.has(v.goods_id));
    const copied = new Map<string, string>();
    const jobs = new Map<string, { from: string[]; folder: string }>();
    for (const i of srcImages) jobs.set(i.image_path, { from: [i.image_path, i.thumb_path], folder: goodsId.get(i.goods_id)! });
    for (const v of srcVariants) if (v.image_path) jobs.set(v.image_path, { from: [v.image_path, v.thumb_path ?? v.image_path], folder: goodsId.get(v.goods_id)! });
    if (cover) jobs.set(cover, { from: [cover, thumbOf(cover)], folder: "cover" });

    let done = 0;
    const queue = [...jobs];
    onProgress?.(0, queue.length);
    const copyFile = async (from: string, to: string) => {
      for (let attempt = 0; attempt < 2; attempt++) {
        const { error } = await supabase.storage.from(GOODS_BUCKET).copy(from, to);
        // 応答だけ途切れて、1回目で写せていた場合
        if (!error || (attempt > 0 && /exist/i.test(error.message))) return true;
      }
      return false;
    };
    await Promise.all(
      Array.from({ length: COPY_CONCURRENCY }, async () => {
        for (let job = queue.shift(); job; job = queue.shift()) {
          const { from, folder } = job[1];
          const files = [...new Set(from)];
          const to = files.map((p) => `${eventId}/${folder}/${p.split("/").pop()}`);
          const ok = await Promise.all(files.map((p, n) => copyFile(p, to[n])));
          if (ok.every(Boolean)) files.forEach((p, n) => copied.set(p, to[n]));
          onProgress?.(++done, jobs.size);
        }
      })
    );

    // 5. 写真と絵柄
    await insert(
      "goods_images",
      srcImages
        .filter((i) => copied.has(i.image_path))
        .map((i) => ({ goods_id: goodsId.get(i.goods_id), event_id: eventId, image_path: copied.get(i.image_path), thumb_path: copied.get(i.thumb_path), sort_order: i.sort_order }))
    );
    const variantId = new Map(srcVariants.map((v) => [v.id, newUuid()]));
    await insert(
      "goods_variants",
      srcVariants.map((v) => {
        const full = v.image_path ? (copied.get(v.image_path) ?? null) : null;
        return { id: variantId.get(v.id), goods_id: goodsId.get(v.goods_id), event_id: eventId, name: v.name, sort_order: v.sort_order, image_path: full, thumb_path: full && (copied.get(v.thumb_path ?? "") ?? full) };
      })
    );

    // 6. 自分の記録（ランダム商品のグッズ単位の合計は、絵柄の数量から DB が作る）
    const normal = new Set(goods.filter((g) => g.kind !== "random").map((g) => g.id));
    await Promise.all([
      insert("ownerships", owns.filter((o) => normal.has(o.goods_id)).map((o) => ({ goods_id: goodsId.get(o.goods_id), user_id: userId, quantity: o.quantity, status: "owned" }))),
      insert(
        "ownership_variants",
        srcVariants.flatMap((v) => {
          const o = variantOwns.find((x) => x.variant_id === v.id);
          return o ? [{ goods_id: goodsId.get(v.goods_id), variant_id: variantId.get(v.id), user_id: userId, quantity: o.quantity }] : [];
        })
      ),
      insert("purchase_plans", plans.filter((p) => goodsId.has(p.goods_id)).map((p) => ({ goods_id: goodsId.get(p.goods_id), user_id: userId }))),
    ]);

    // 7. カバー写真
    if (cover && copied.has(cover)) {
      const { error } = await supabase.from("events").update({ cover_image_path: copied.get(cover) }).eq("id", eventId);
      if (error) throw error;
    }
    return { eventId, failedImages: [...jobs.keys()].filter((k) => !copied.has(k)).length };
  } catch (err) {
    await supabase.from("events").update({ deleted_at: new Date().toISOString() }).eq("id", eventId);
    throw err;
  }
}
