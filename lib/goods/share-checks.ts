// ============================================================
// 共有ページで未ログインのままつける「持ってる／欲しい」
//   この端末の localStorage にだけ置き、保存（ログイン → 参加）のときにサーバーへ渡す。
//   キーは共有カタログの goods.key（sort_order + md5(id) の先頭8文字）。グッズの ID は持たない。
// ============================================================
import type { SharedGoods } from "./share";

export type ShareCheck = "owned" | "want";
export type ShareChecks = Record<string, ShareCheck>;

const PREFIX = "mochico_share_checks:";
/** 送る件数の上限（1リストのグッズ数として十分大きい値） */
export const MAX_SHARE_CHECKS = 500;
const KEY_RE = /^\d{1,6}-[0-9a-f]{8}$/;

type Keyed = Pick<SharedGoods, "key">[];

/** 以前の保存場所（グッズのキーの並びから作る）。グッズが増えると変わってしまうため、読み取りだけに使う */
function legacyStorageKey(goods: Keyed): string {
  let h = 0;
  for (const g of goods) for (let i = 0; i < g.key.length; i++) h = (Math.imul(h, 31) + g.key.charCodeAt(i)) | 0;
  return PREFIX + (h >>> 0).toString(36) + "-" + goods.length;
}

/** 保存場所はリストの目印で決める（作成者がグッズを足しても・並べ替えても同じ場所） */
const storageKey = (listId: string) => `${PREFIX}l-${listId}`;

/** 並べ替えでキーの前半（並び順）が変わっても、後半（グッズの目印）で今のキーに合わせる */
export function alignChecks(checks: ShareChecks, goods: Keyed): ShareChecks {
  const suffix = (k: string) => k.slice(k.indexOf("-") + 1);
  const current = new Map(goods.map((g) => [suffix(g.key), g.key]));
  const out: ShareChecks = {};
  for (const [k, c] of Object.entries(checks)) {
    const key = current.get(suffix(k));
    if (key) out[key] = c;
  }
  return out;
}

/** 形の正しいものだけ残す（壊れた値・他人が書き換えた値でも安全に） */
export function sanitizeChecks(v: unknown): ShareChecks {
  const out: ShareChecks = {};
  if (!v || typeof v !== "object" || Array.isArray(v)) return out;
  let n = 0;
  for (const [k, c] of Object.entries(v as Record<string, unknown>)) {
    if (n >= MAX_SHARE_CHECKS) break;
    if (!KEY_RE.test(k) || (c !== "owned" && c !== "want")) continue;
    out[k] = c;
    n++;
  }
  return out;
}

export function loadChecks(listId: string, goods: Keyed): ShareChecks {
  try {
    const raw = window.localStorage.getItem(storageKey(listId)) ?? window.localStorage.getItem(legacyStorageKey(goods));
    return raw ? alignChecks(sanitizeChecks(JSON.parse(raw)), goods) : {};
  } catch {
    return {};
  }
}

export function saveChecks(listId: string, goods: Keyed, checks: ShareChecks): void {
  try {
    window.localStorage.removeItem(legacyStorageKey(goods));
    if (Object.keys(checks).length === 0) window.localStorage.removeItem(storageKey(listId));
    else window.localStorage.setItem(storageKey(listId), JSON.stringify(checks));
  } catch {
    // 保存できない（プライベートモード等）ときは、その画面の中だけで使えれば十分
  }
}

/** 取得率と「欲しい」の合計 */
export function summarizeChecks(goods: Pick<SharedGoods, "key" | "price">[], checks: ShareChecks) {
  return summarizeMarks(goods, (k) => ({ owned: checks[k] === "owned", want: checks[k] === "want" }));
}

/** 同じ集計。参加済みの人の記録は「持ってる」と「欲しい」の両方がつくことがある */
export function summarizeMarks(goods: Pick<SharedGoods, "key" | "price">[], markOf: (key: string) => { owned: boolean; want: boolean }) {
  let owned = 0;
  let want = 0;
  let wantTotal = 0;
  let wantUnpriced = 0;
  for (const g of goods) {
    const m = markOf(g.key);
    if (m.owned) owned++;
    if (m.want) {
      want++;
      if (g.price === null) wantUnpriced++;
      else wantTotal += g.price;
    }
  }
  const rate = goods.length > 0 ? Math.round((owned / goods.length) * 100) : 0;
  return { owned, want, wantTotal, wantUnpriced, rate, total: goods.length };
}
