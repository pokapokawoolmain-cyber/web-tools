// GET /api/pro/ops/orders — 制作キュー（社内用・§10 / §15）
import { NextRequest } from "next/server";
import { handleRouteError, isOpsAuthorized, jsonError, jsonOk } from "@/lib/pro/api";
import { getStore } from "@/lib/pro/store";
import { currentSalesGate } from "@/lib/pro/orders";
import { outstandingCases } from "@/lib/pro/qa";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  try {
    if (!isOpsAuthorized(request)) return jsonError("認証が必要です。", 401);

    const store = getStore();
    const orders = await store.listOrders();
    const gate = await currentSalesGate();

    return jsonOk({
      gate,
      storeDriver: store.driverName,
      orders: orders
        .map((o) => ({
          // 運用画面には内部IDを出す（顧客向けAPIとは別扱い）。
          id: o.id,
          accessToken: o.accessToken,
          status: o.status,
          email: o.customerEmail,
          amountJpy: o.amountJpy,
          testMode: o.payment.testMode,
          createdAt: o.createdAt,
          updatedAt: o.updatedAt,
          confirmedAt: o.confirmedAt,
          hasStructured: o.structured !== null,
          qaPassed: o.qa?.passed ?? null,
          outstandingQa: outstandingCases(o.qa).map((c) => c.id),
          internalNotes: o.internalNotes,
          // 顧客からのデータ削除依頼。運用側が見落とさないよう一覧に載せる。
          deletionRequest: o.deletionRequest,
        }))
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
    });
  } catch (error) {
    return handleRouteError(error);
  }
}
