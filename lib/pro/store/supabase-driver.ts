// ============================================================
// Supabase版ストア（本番）
//
// 接続情報が無い環境ではモジュール読み込み自体が失敗しないようにする
// （import を関数内の動的importにしている理由）。
// これにより「Supabaseプロジェクト未発行でもfsドライバでビルド・E2Eが通る」
// 状態を保てる。
//
// 権限:
//   サーバー側からのみ service role key で接続する。
//   注文データは顧客の業務情報であり、anon key でブラウザから直接
//   触れる経路は作らない（RLSに頼り切らず、そもそも公開しない）。
// ============================================================
import type { SupabaseClient } from "@supabase/supabase-js";
import type { Order, OrderStatus, StoredFile, RevisionRequest } from "../types";
import { isValidFileId, isValidOrderId, isValidAccessToken } from "../ids";
import type { ProStore } from "./types";

const ORDERS_TABLE = "pro_orders";
const FILES_TABLE = "pro_files";
const REVISIONS_TABLE = "pro_revisions";
const BUCKET = "pro-order-files";

let cached: SupabaseClient | null = null;

async function client(): Promise<SupabaseClient> {
  if (cached) return cached;
  const url = process.env.PRO_SUPABASE_URL;
  const key = process.env.PRO_SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    throw new Error(
      "Supabaseストアが選択されていますが PRO_SUPABASE_URL / PRO_SUPABASE_SERVICE_ROLE_KEY が未設定です。"
    );
  }
  const { createClient } = await import("@supabase/supabase-js");
  cached = createClient(url, key, { auth: { persistSession: false } });
  return cached;
}

/** DBの1行と Order 型の相互変換。列名をアプリ側へ漏らさない。 */
interface OrderRow {
  id: string;
  access_token: string;
  payment_session_id: string;
  status: OrderStatus;
  data: Order;
}

function toRow(order: Order): OrderRow {
  return {
    id: order.id,
    access_token: order.accessToken,
    payment_session_id: order.payment.sessionId,
    status: order.status,
    // 本体はJSONBで持つ。スキーマ変更のたびにマイグレーションを打たずに済む一方、
    // 検索に使う4列だけは正規の列として切り出している。
    data: order,
  };
}

export const supabaseStore: ProStore = {
  driverName: "supabase",

  async createOrder(order) {
    const db = await client();
    const { error } = await db.from(ORDERS_TABLE).insert(toRow(order));
    if (error) throw new Error(`order insert failed: ${error.message}`);
    return order;
  },

  async getOrderById(orderId) {
    if (!isValidOrderId(orderId)) return null;
    const db = await client();
    const { data } = await db.from(ORDERS_TABLE).select("data").eq("id", orderId).maybeSingle();
    return (data?.data as Order) ?? null;
  },

  async getOrderByToken(token) {
    if (!isValidAccessToken(token)) return null;
    const db = await client();
    const { data } = await db.from(ORDERS_TABLE).select("data").eq("access_token", token).maybeSingle();
    return (data?.data as Order) ?? null;
  },

  async getOrderByPaymentSession(sessionId) {
    if (typeof sessionId !== "string" || sessionId.length === 0) return null;
    const db = await client();
    const { data } = await db
      .from(ORDERS_TABLE)
      .select("data")
      .eq("payment_session_id", sessionId)
      .maybeSingle();
    return (data?.data as Order) ?? null;
  },

  async updateOrder(order) {
    const db = await client();
    const { error } = await db.from(ORDERS_TABLE).update(toRow(order)).eq("id", order.id);
    if (error) throw new Error(`order update failed: ${error.message}`);
    return order;
  },

  async listOrders() {
    const db = await client();
    const { data } = await db.from(ORDERS_TABLE).select("data").order("id");
    return (data ?? []).map((r) => r.data as Order);
  },

  async countOrdersByStatus(statuses) {
    const db = await client();
    const { count } = await db
      .from(ORDERS_TABLE)
      .select("id", { count: "exact", head: true })
      .in("status", statuses);
    return count ?? 0;
  },

  async putFile(meta, blob) {
    if (!isValidOrderId(meta.orderId) || !isValidFileId(meta.id)) {
      throw new Error("invalid identifier");
    }
    const db = await client();
    // 顧客由来の文字列は保存キーに一切含めない（§8 safe filename handling）。
    const storageKey = `${meta.orderId}/${meta.id}`;
    const { error: upErr } = await db.storage
      .from(BUCKET)
      .upload(storageKey, blob.bytes, { contentType: blob.contentType, upsert: false });
    if (upErr) throw new Error(`file upload failed: ${upErr.message}`);

    const full: StoredFile = { ...meta, storageKey };
    const { error } = await db.from(FILES_TABLE).insert({
      id: full.id,
      order_id: full.orderId,
      kind: full.kind,
      storage_key: storageKey,
      expires_at: full.expiresAt,
      data: full,
    });
    if (error) throw new Error(`file meta insert failed: ${error.message}`);
    return full;
  },

  async getFile(orderId, fileId) {
    if (!isValidOrderId(orderId) || !isValidFileId(fileId)) return null;
    const db = await client();
    // order_id を必ず条件に入れる。fileId 単独では引けない（cross-order leakage 対策）。
    const { data } = await db
      .from(FILES_TABLE)
      .select("data")
      .eq("id", fileId)
      .eq("order_id", orderId)
      .maybeSingle();
    const meta = data?.data as StoredFile | undefined;
    if (!meta) return null;

    const { data: file, error } = await db.storage.from(BUCKET).download(meta.storageKey);
    if (error || !file) return null;
    const bytes = Buffer.from(await file.arrayBuffer());
    return { meta, blob: { bytes, contentType: meta.contentType } };
  },

  async listFiles(orderId) {
    if (!isValidOrderId(orderId)) return [];
    const db = await client();
    const { data } = await db.from(FILES_TABLE).select("data").eq("order_id", orderId);
    return (data ?? []).map((r) => r.data as StoredFile).sort((a, b) => a.uploadedAt.localeCompare(b.uploadedAt));
  },

  async deleteFile(orderId, fileId) {
    if (!isValidOrderId(orderId) || !isValidFileId(fileId)) return false;
    const db = await client();
    const { data } = await db
      .from(FILES_TABLE)
      .select("data")
      .eq("id", fileId)
      .eq("order_id", orderId)
      .maybeSingle();
    const meta = data?.data as StoredFile | undefined;
    if (!meta) return false;
    await db.storage.from(BUCKET).remove([meta.storageKey]);
    await db.from(FILES_TABLE).delete().eq("id", fileId).eq("order_id", orderId);
    return true;
  },

  async createRevision(revision) {
    const db = await client();
    const { error } = await db.from(REVISIONS_TABLE).insert({
      id: revision.id,
      order_id: revision.orderId,
      kind: revision.kind,
      data: revision,
    });
    if (error) throw new Error(`revision insert failed: ${error.message}`);
    return revision;
  },

  async listRevisions(orderId) {
    const db = await client();
    const { data } = await db.from(REVISIONS_TABLE).select("data").eq("order_id", orderId);
    return (data ?? []).map((r) => r.data as RevisionRequest).sort((a, b) => a.createdAt.localeCompare(b.createdAt));
  },

  async updateRevision(revision) {
    const db = await client();
    const { error } = await db.from(REVISIONS_TABLE).update({ data: revision }).eq("id", revision.id);
    if (error) throw new Error(`revision update failed: ${error.message}`);
    return revision;
  },
};
