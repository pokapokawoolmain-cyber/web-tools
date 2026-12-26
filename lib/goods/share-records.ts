import "server-only";
// ============================================================
// 共有ページで見せる、参加済み（または作成者）本人の記録
//   共有カタログのキー（goods.key）→ 自分の所持数・「欲しい」。本人のセッション（RLS）で読む。
// ============================================================
import { createHash } from "node:crypto";
import type { SupabaseClient } from "@supabase/supabase-js";

/** 共有カタログの goods.key と同じ作り方（sort_order + md5(id) の先頭8文字） */
export const shareKey = (sortOrder: number, id: string) => `${sortOrder}-${createHash("md5").update(id).digest("hex").slice(0, 8)}`;

export interface MyShareRecord {
  goodsId: string;
  /** 所持数（ランダム商品は絵柄の合計） */
  quantity: number;
  want: boolean;
}
export interface MyShareRecords {
  userId: string;
  items: Record<string, MyShareRecord>;
}

/** 読めないときは null（チェックなしの一覧と「マイイベントで開く」だけを出す。0件と見せない） */
export async function loadMyShareRecords(supabase: SupabaseClient, userId: string, eventId: string): Promise<MyShareRecords | null> {
  const { data: goods, error } = await supabase.from("goods").select("id, sort_order").eq("event_id", eventId).is("deleted_at", null);
  if (error || !goods) return null;
  const rows = goods as { id: string; sort_order: number }[];
  if (rows.length === 0) return { userId, items: {} };
  const ids = rows.map((g) => g.id);
  const [own, plan] = await Promise.all([
    supabase.from("ownerships").select("goods_id, quantity").eq("user_id", userId).in("goods_id", ids),
    supabase.from("purchase_plans").select("goods_id").eq("user_id", userId).in("goods_id", ids),
  ]);
  if (own.error || plan.error) {
    console.error("[goods] failed to load share records", (own.error ?? plan.error)?.code);
    return null;
  }
  const qty = new Map((own.data ?? []).map((o) => [o.goods_id as string, Number(o.quantity)]));
  const plans = new Set((plan.data ?? []).map((p) => p.goods_id as string));
  return { userId, items: Object.fromEntries(rows.map((g) => [shareKey(g.sort_order, g.id), { goodsId: g.id, quantity: qty.get(g.id) ?? 0, want: plans.has(g.id) }])) };
}
