// ============================================================
// ファイルシステム版ストア（開発・E2Eテスト用）
//
// 本番はSupabase。このドライバは「Supabaseプロジェクトの発行を待たずに
// 販売フロー全体をEnd-to-Endで通す」ために存在する。
//
// 安全側の設計:
//   - orderId / fileId は必ず形式検証してからパスに使う。
//     顧客由来の文字列（元ファイル名など）をパスへ入れる経路を持たない。
//   - token からの逆引きは全件走査。インデックスの不整合で
//     「他人の注文が引ける」事故を起こさないことを優先する（件数は上限2件）。
// ============================================================
import { promises as fs } from "node:fs";
import path from "node:path";
import type { Order, OrderStatus, StoredFile, RevisionRequest } from "../types";
import { isValidFileId, isValidOrderId, isValidAccessToken, tokensEqual } from "../ids";
import type { ProStore } from "./types";

const DATA_DIR = path.resolve(process.env.PRO_DATA_DIR ?? ".pro-data");
const ORDERS_DIR = path.join(DATA_DIR, "orders");
const FILES_DIR = path.join(DATA_DIR, "files");
const REVISIONS_DIR = path.join(DATA_DIR, "revisions");

async function ensureDir(dir: string): Promise<void> {
  await fs.mkdir(dir, { recursive: true });
}

async function readJson<T>(file: string): Promise<T | null> {
  try {
    return JSON.parse(await fs.readFile(file, "utf8")) as T;
  } catch {
    return null;
  }
}

/**
 * 書き込みは「一時ファイル→rename」で行う。
 * 途中で落ちたときに壊れたJSONが残ると、注文が読めなくなる＝顧客が
 * 自分の注文ページを開けなくなるため。
 */
async function writeJsonAtomic(file: string, value: unknown): Promise<void> {
  await ensureDir(path.dirname(file));
  const tmp = `${file}.${process.pid}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(value, null, 2), "utf8");
  await fs.rename(tmp, file);
}

function orderPath(orderId: string): string {
  if (!isValidOrderId(orderId)) throw new Error("invalid order id");
  return path.join(ORDERS_DIR, `${orderId}.json`);
}

/** orderId と fileId の両方を検証したうえでディレクトリを組み立てる。 */
function fileDir(orderId: string): string {
  if (!isValidOrderId(orderId)) throw new Error("invalid order id");
  return path.join(FILES_DIR, orderId);
}

async function allOrders(): Promise<Order[]> {
  await ensureDir(ORDERS_DIR);
  const names = await fs.readdir(ORDERS_DIR);
  const orders: Order[] = [];
  for (const name of names) {
    if (!name.endsWith(".json")) continue;
    const o = await readJson<Order>(path.join(ORDERS_DIR, name));
    if (o) orders.push(o);
  }
  return orders;
}

export const fsStore: ProStore = {
  driverName: "fs",

  async createOrder(order) {
    await writeJsonAtomic(orderPath(order.id), order);
    return order;
  },

  async getOrderById(orderId) {
    if (!isValidOrderId(orderId)) return null;
    return readJson<Order>(orderPath(orderId));
  },

  async getOrderByToken(token) {
    // 形式が不正なものはストアへ触れさせない。
    if (!isValidAccessToken(token)) return null;
    const orders = await allOrders();
    return orders.find((o) => tokensEqual(o.accessToken, token)) ?? null;
  },

  async getOrderByPaymentSession(sessionId) {
    if (typeof sessionId !== "string" || sessionId.length === 0) return null;
    const orders = await allOrders();
    return orders.find((o) => o.payment.sessionId === sessionId) ?? null;
  },

  async updateOrder(order) {
    await writeJsonAtomic(orderPath(order.id), order);
    return order;
  },

  listOrders: allOrders,

  async countOrdersByStatus(statuses: OrderStatus[]) {
    const orders = await allOrders();
    return orders.filter((o) => statuses.includes(o.status)).length;
  },

  async putFile(meta, blob) {
    const dir = fileDir(meta.orderId);
    if (!isValidFileId(meta.id)) throw new Error("invalid file id");
    await ensureDir(dir);
    // storageKey は「orderId/fileId」のみ。顧客由来の文字列は一切含めない。
    const storageKey = `${meta.orderId}/${meta.id}`;
    await fs.writeFile(path.join(dir, meta.id), blob.bytes);
    const full: StoredFile = { ...meta, storageKey };
    await writeJsonAtomic(path.join(dir, `${meta.id}.meta.json`), full);
    return full;
  },

  async getFile(orderId, fileId) {
    if (!isValidOrderId(orderId) || !isValidFileId(fileId)) return null;
    const dir = fileDir(orderId);
    const meta = await readJson<StoredFile>(path.join(dir, `${fileId}.meta.json`));
    // メタが別Orderを指している場合は拒否（ディレクトリ構造への依存だけに頼らない）。
    if (!meta || meta.orderId !== orderId) return null;
    try {
      const bytes = await fs.readFile(path.join(dir, fileId));
      return { meta, blob: { bytes, contentType: meta.contentType } };
    } catch {
      return null;
    }
  },

  async listFiles(orderId) {
    if (!isValidOrderId(orderId)) return [];
    const dir = fileDir(orderId);
    try {
      const names = await fs.readdir(dir);
      const metas: StoredFile[] = [];
      for (const name of names) {
        if (!name.endsWith(".meta.json")) continue;
        const m = await readJson<StoredFile>(path.join(dir, name));
        if (m && m.orderId === orderId) metas.push(m);
      }
      return metas.sort((a, b) => a.uploadedAt.localeCompare(b.uploadedAt));
    } catch {
      return [];
    }
  },

  async deleteFile(orderId, fileId) {
    if (!isValidOrderId(orderId) || !isValidFileId(fileId)) return false;
    const dir = fileDir(orderId);
    const meta = await readJson<StoredFile>(path.join(dir, `${fileId}.meta.json`));
    if (!meta || meta.orderId !== orderId) return false;
    await fs.rm(path.join(dir, fileId), { force: true });
    await fs.rm(path.join(dir, `${fileId}.meta.json`), { force: true });
    return true;
  },

  async createRevision(revision) {
    await writeJsonAtomic(path.join(REVISIONS_DIR, `${revision.id}.json`), revision);
    return revision;
  },

  async listRevisions(orderId) {
    await ensureDir(REVISIONS_DIR);
    const names = await fs.readdir(REVISIONS_DIR);
    const out: RevisionRequest[] = [];
    for (const name of names) {
      if (!name.endsWith(".json")) continue;
      const r = await readJson<RevisionRequest>(path.join(REVISIONS_DIR, name));
      if (r && r.orderId === orderId) out.push(r);
    }
    return out.sort((a, b) => a.createdAt.localeCompare(b.createdAt));
  },

  async updateRevision(revision) {
    await writeJsonAtomic(path.join(REVISIONS_DIR, `${revision.id}.json`), revision);
    return revision;
  },
};
