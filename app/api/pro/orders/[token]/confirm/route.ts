// ============================================================
// POST /api/pro/orders/[token]/confirm — 顧客による制作開始の同意（§7）
//
// 非同期の最終確認。会議を開かずに「この仕様で作ります」の合意を取る。
// ここを通らない注文は Production Queue へ入らない。
// ============================================================
import { NextRequest } from "next/server";
import { handleRouteError, jsonError, jsonOk, requireOrder } from "@/lib/pro/api";
import { setStatus } from "@/lib/pro/orders";
import { getStore } from "@/lib/pro/store";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function POST(_request: NextRequest, context: { params: Promise<{ token: string }> }) {
  try {
    const { token } = await context.params;
    const order = await requireOrder(token);

    if (!order.structured) {
      return jsonError("確認いただける仕様がまだありません。", 409);
    }
    if (order.status !== "CONFIRMATION_PENDING") {
      // 二重送信は成功として扱う（§11 冪等）。エラーにして顧客を不安にさせない。
      if (order.confirmedAt) return jsonOk({ status: order.status, confirmedAt: order.confirmedAt });
      return jsonError("現在の状態では確認を受け付けられません。", 409);
    }

    const confirmedAt = new Date().toISOString();
    const updated = await getStore().updateOrder({ ...order, confirmedAt, updatedAt: confirmedAt });
    const next = await setStatus(updated, "CONFIRMED");

    return jsonOk({ status: next.status, confirmedAt });
  } catch (error) {
    return handleRouteError(error);
  }
}
