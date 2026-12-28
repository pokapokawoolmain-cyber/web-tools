// POST /api/pro/ops/orders/[orderId]/status — 状態を進める（社内用）
//
// 遷移表（§9）で許されない操作はここでも拒否される。
// 運用画面から QA を飛ばして納品済みにすることはできない。
import { NextRequest } from "next/server";
import { handleRouteError, isOpsAuthorized, jsonError, jsonOk, readJsonBody } from "@/lib/pro/api";
import { getStore } from "@/lib/pro/store";
import { assertReadyForProduction, setStatus } from "@/lib/pro/orders";
import { ALLOWED_TRANSITIONS, type OrderStatus } from "@/lib/pro/types";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function POST(request: NextRequest, context: { params: Promise<{ orderId: string }> }) {
  try {
    if (!isOpsAuthorized(request)) return jsonError("認証が必要です。", 401);

    const { orderId } = await context.params;
    const order = await getStore().getOrderById(orderId);
    if (!order) return jsonError("注文が見つかりませんでした。", 404);

    const body = await readJsonBody(request);
    const to = body.status;
    if (typeof to !== "string" || !(to in ALLOWED_TRANSITIONS)) {
      return jsonError("遷移先の状態が不正です。", 400);
    }

    // 制作開始は、顧客の明示的な同意（§7）が無いと通さない。
    if (to === "IN_PRODUCTION") assertReadyForProduction(order);

    // QA PASS していない注文を納品準備へ進めない（§10）。
    if (to === "READY_FOR_DELIVERY" && !order.qa?.passed) {
      return jsonError("QAが完了していないため、納品準備へ進められません。", 409);
    }

    const next = await setStatus(order, to as OrderStatus);
    return jsonOk({ status: next.status });
  } catch (error) {
    return handleRouteError(error);
  }
}
