import { scheduleFromRow, type Schedule } from "./schedule";
import "server-only";
// ============================================================
// 共有リンク（サーバー側）
//
// トークンの扱い:
//   /mochico/s/<token> へのアクセスはページを描画せず、トークンを HttpOnly Cookie に移して
//   /mochico/s/view へリダイレクトする。ブラウザに表示される URL・アクセス解析（GA4 / Vercel
//   Analytics の page_view）・Referer・ログイン後の戻り先にトークンが乗らないようにするため。
//   トークンはログにも出さない。
// ============================================================
import { createHash } from "node:crypto";
import { GOODS_BUCKET } from "./env";
import { goodsAdminClient } from "./supabase/admin";

/** 以前の形（全リスト共通の1つ・1時間）。切り替え直後に開いている画面のためだけに読む */
const LEGACY_SHARE_COOKIE = "goods_share";
/** リストごとに1つ（goods_share_<リストの目印>）。別のタブで別のリストを開いても混ざらない */
const SHARE_COOKIE_PREFIX = "goods_share_";
export const SHARE_COOKIE_PATH = "/mochico/s";
/** 30日。あとで開き直したり、ログインに時間がかかったりしても同じリストに戻れる長さ。有効かどうかは毎回 DB で確かめる */
export const SHARE_COOKIE_MAX_AGE = 60 * 60 * 24 * 30;
/** 残しておくリストの数（Cookie が増えすぎないように、古いものから消す） */
export const MAX_SHARE_COOKIES = 20;
/** トークンの形が正しくないときの目印（どの Cookie とも一致しない） */
export const INVALID_LIST_ID = "invalid";

const TOKEN_RE = /^[A-Za-z0-9_-]{43}$/;
export const isShareTokenFormat = (t: string | undefined | null): t is string => !!t && TOKEN_RE.test(t);

/** URL に出してよいリストの目印。トークンの一方向ハッシュなので、これだけではリストを開けない */
export const shareListId = (token: string) => createHash("sha256").update(token).digest("hex").slice(0, 12);
export const shareCookieName = (listId: string) => SHARE_COOKIE_PREFIX + listId;

/** Cookie の値は「トークン.開いた時刻」。時刻は、古いものから消すために使う */
export const shareCookieValue = (token: string, now: number = Date.now()) => `${token}.${now.toString(36)}`;
const cookieToken = (v: string | undefined) => v?.split(".")[0];
const cookieTime = (v: string) => parseInt(v.split(".")[1] ?? "", 36) || 0;

type CookieReader = { get(name: string): { value: string } | undefined; getAll(): { name: string; value: string }[] };

/** 目印（?l=）に対応するトークン。目印が無い古い URL は、以前の Cookie だけを見る */
export function readShareToken(store: CookieReader, listId: unknown): string | null {
  const legacy = store.get(LEGACY_SHARE_COOKIE)?.value;
  if (listId === undefined || listId === null) return isShareTokenFormat(legacy) ? legacy : null;
  if (typeof listId !== "string" || !/^[0-9a-f]{12}$/.test(listId)) return null;
  const token = cookieToken(store.get(shareCookieName(listId))?.value) ?? legacy;
  return isShareTokenFormat(token) && shareListId(token) === listId ? token : null;
}

/** 新しく1つ足すときに消す Cookie の名前（最後に開いたのが古いものから。同じ Cookie を入れ直してもブラウザの並びは変わらないので、並びには頼らない） */
export function staleShareCookies(store: CookieReader, adding: string): string[] {
  const kept = store.getAll().filter((c) => c.name.startsWith(SHARE_COOKIE_PREFIX) && c.name !== adding);
  return kept
    .sort((a, b) => cookieTime(a.value) - cookieTime(b.value))
    .slice(0, Math.max(0, kept.length - (MAX_SHARE_COOKIES - 1)))
    .map((c) => c.name);
}

export type ShareStatus = "ok" | "invalid" | "revoked" | "expired" | "unavailable" | "error";

export interface SharedGoods {
  key: string;
  name: string;
  price: number | null;
  description: string | null;
  category: string | null;
  thumbUrl: string | null;
  imageUrl: string | null;
  kind: "normal" | "random";
  /** ランダム商品の絵柄（名前とサムネ）。所持情報は含まない */
  variants: { name: string; thumbUrl: string | null }[];
  hasImage: boolean;
  /** 有効な予約・販売スケジュール（「イベントと同じ」ならイベントの設定）。own = このグッズだけの設定 */
  schedule: Schedule;
  scheduleOwn: boolean;
}

export interface SharedCatalog {
  status: "ok";
  event: { title: string; description: string | null; startDate: string | null; endDate: string | null; coverUrl: string | null; schedule: Schedule };
  goods: SharedGoods[];
}

type ScheduleRow = Parameters<typeof scheduleFromRow>[0];

const SIGNED_TTL = 60 * 60;

/** トークンを検証し、そのイベントのカタログだけを返す。失敗理由は粗い区分のみ返す */
export async function getSharedCatalog(token: string): Promise<SharedCatalog | { status: Exclude<ShareStatus, "ok"> }> {
  if (!isShareTokenFormat(token)) return { status: "invalid" };
  const admin = goodsAdminClient();
  const { data, error } = await admin.rpc("goods_get_shared_catalog", { p_token: token });
  if (error || !data) return { status: "error" };
  const res = data as {
    status: ShareStatus;
    event?: { title: string; description: string | null; start_date: string | null; end_date: string | null; cover_path: string | null; schedule?: ScheduleRow };
    goods?: {
      key: string;
      name: string;
      price: number | null;
      description: string | null;
      category: string | null;
      kind?: string;
      image_path: string | null;
      thumb_path: string | null;
      variants?: { name: string; thumb_path: string | null }[];
      schedule?: ScheduleRow;
      schedule_own?: boolean;
    }[];
  };
  if (res.status !== "ok" || !res.event) return { status: (res.status === "ok" ? "error" : res.status) as Exclude<ShareStatus, "ok"> };

  const goods = res.goods ?? [];
  // 画像は1回の呼び出しでまとめて署名する（150商品でも往復1回 = N+1 にしない）
  const paths = [res.event.cover_path, ...goods.flatMap((g) => [g.thumb_path, g.image_path, ...(g.variants ?? []).map((v) => v.thumb_path)])].filter((p): p is string => !!p);
  const signed = new Map<string, string>();
  if (paths.length) {
    const { data: urls } = await admin.storage.from(GOODS_BUCKET).createSignedUrls([...new Set(paths)], SIGNED_TTL);
    for (const u of urls ?? []) if (u.path && u.signedUrl && !u.error) signed.set(u.path, u.signedUrl);
  }
  const url = (p: string | null) => (p ? signed.get(p) ?? null : null);

  return {
    status: "ok",
    event: {
      title: res.event.title,
      description: res.event.description,
      startDate: res.event.start_date,
      endDate: res.event.end_date,
      coverUrl: url(res.event.cover_path),
      schedule: scheduleFromRow(res.event.schedule ?? {}),
    },
    goods: goods.map((g) => ({
      key: g.key,
      name: g.name,
      price: g.price,
      description: g.description,
      category: g.category,
      thumbUrl: url(g.thumb_path),
      imageUrl: url(g.image_path),
      hasImage: !!g.image_path,
      kind: g.kind === "random" ? "random" : "normal",
      variants: (g.variants ?? []).map((v) => ({ name: v.name, thumbUrl: url(v.thumb_path) })),
      schedule: scheduleFromRow(g.schedule ?? {}),
      scheduleOwn: !!g.schedule_own,
    })),
  };
}

