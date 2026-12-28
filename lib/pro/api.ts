// ============================================================
// APIルート共通のヘルパー
//
// 注文トークンによる認可を1箇所へ集約する。
// 各ルートが独自に検証を書くと、必ずどこかで抜ける（§8 Order単位の認可）。
// ============================================================
import { NextResponse } from "next/server";
import { OrderError, findOrderByToken } from "./orders";
import { isValidAccessToken } from "./ids";
import type { Order } from "./types";

export function jsonError(userMessage: string, status: number, extra: Record<string, unknown> = {}) {
  return NextResponse.json({ ok: false, message: userMessage, ...extra }, { status });
}

export function jsonOk(data: Record<string, unknown> = {}) {
  return NextResponse.json({ ok: true, ...data });
}

/**
 * トークンから注文を解決する。
 *
 * 存在しないトークンと形式が不正なトークンで応答を変えない。
 * 「このトークンは存在する」という情報自体を与えないため（列挙対策）。
 */
export async function requireOrder(token: string): Promise<Order> {
  if (!isValidAccessToken(token)) {
    throw new OrderError("invalid token format", "注文が見つかりませんでした。", 404);
  }
  const order = await findOrderByToken(token);
  if (!order) {
    throw new OrderError("order not found", "注文が見つかりませんでした。", 404);
  }
  return order;
}

/**
 * ルートハンドラの例外を統一的に応答へ変換する。
 * 予期しない例外の内容はクライアントへ返さない（内部情報の漏洩防止）。
 */
export function handleRouteError(error: unknown) {
  if (error instanceof OrderError) {
    return jsonError(error.userMessage, error.statusCode);
  }
  console.error("[pro-api] unexpected error:", error instanceof Error ? error.message : error);
  return jsonError("処理に失敗しました。時間をおいてもう一度お試しください。", 500);
}

/**
 * 運用（社内）用エンドポイントの認証。
 * 合言葉方式。akamaru-ceo の CEO_ACCESS_PASSWORD と同じ考え方で、
 * 「顧客が到達できないこと」だけを保証する最小の仕組みにとどめる。
 */
export function isOpsAuthorized(request: Request): boolean {
  const expected = process.env.PRO_OPS_PASSWORD;
  // 未設定なら常に拒否。設定漏れで運用画面が誰でも開ける状態にしない。
  if (!expected || expected.length < 8) return false;

  const provided = request.headers.get("x-pro-ops-password") ?? "";
  if (provided.length !== expected.length) return false;

  // 長さが同じ場合のみ定数時間比較を行う。
  let diff = 0;
  for (let i = 0; i < expected.length; i++) {
    diff |= expected.charCodeAt(i) ^ provided.charCodeAt(i);
  }
  return diff === 0;
}

/** JSONボディを安全に読む。壊れたJSONで500にしない。 */
export async function readJsonBody(request: Request): Promise<Record<string, unknown>> {
  try {
    const body = await request.json();
    if (body && typeof body === "object" && !Array.isArray(body)) {
      return body as Record<string, unknown>;
    }
  } catch {
    // 握りつぶして空オブジェクトを返す。バリデーションで必須項目エラーになる。
  }
  return {};
}
