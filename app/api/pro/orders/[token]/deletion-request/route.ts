// ============================================================
// POST /api/pro/orders/[token]/deletion-request
//   お預かりしているデータの削除依頼を受け付ける（§8 削除フロー）
//
// 今回の責務は「依頼を受け取って記録すること」まで。
// 実際の削除・保持期間・法的な期限は CEO / 法務の承認事項であり、
// ここで勝手に確定させない（即時削除も行わない）。
//
// 認可:
//   注文トークンのみ。requireOrder() がトークンから注文を解決するため、
//   他人の注文へ依頼を出すことは構造的にできない。
//
// 冪等性（§11）:
//   二重送信されても記録は1件のまま。最初の受付日時を保持する。
// ============================================================
import { NextRequest } from "next/server";
import { handleRouteError, jsonError, jsonOk, readJsonBody, requireOrder } from "@/lib/pro/api";
import { getStore } from "@/lib/pro/store";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function POST(request: NextRequest, context: { params: Promise<{ token: string }> }) {
  try {
    const { token } = await context.params;
    const order = await requireOrder(token);

    // 既に受付済みなら、上書きせず既存の受付日時を返す。
    // 二重送信で「依頼日時が後ろへずれる」ことを防ぐ。
    if (order.deletionRequest) {
      return jsonOk({ deletionRequest: order.deletionRequest, created: false });
    }

    const body = await readJsonBody(request);
    const rawNote = body.note;
    if (rawNote !== undefined && typeof rawNote !== "string") {
      return jsonError("内容を確認できませんでした。", 400);
    }
    const note = typeof rawNote === "string" ? rawNote.trim() : "";
    if (note.length > 2000) {
      return jsonError("内容が長すぎます（2000文字まで）。", 400);
    }

    const now = new Date().toISOString();
    const deletionRequest = { requestedAt: now, note: note === "" ? null : note };

    await getStore().updateOrder({ ...order, deletionRequest, updatedAt: now });

    return jsonOk({ deletionRequest, created: true });
  } catch (error) {
    return handleRouteError(error);
  }
}
