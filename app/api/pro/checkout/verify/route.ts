// ============================================================
// POST /api/pro/checkout/verify — 決済の確認と注文作成（§4）
//
// purchase_success を client redirect だけで確定させない。
// 完了画面はこのエンドポイントを呼び、サーバー側の検証結果だけを信じる。
//
// 冪等（§11）: 同じ session を何度検証しても注文は1件しか生まれない。
// ============================================================
import { NextRequest } from "next/server";
import { getPaymentProvider } from "@/lib/pro/payments";
import { createPaidOrder } from "@/lib/pro/orders";
import { handleRouteError, jsonError, jsonOk, readJsonBody } from "@/lib/pro/api";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  try {
    const body = await readJsonBody(request);
    const sessionId = body.sessionId;
    if (typeof sessionId !== "string" || sessionId.length === 0 || sessionId.length > 4096) {
      return jsonError("決済情報を確認できませんでした。", 400);
    }

    const provider = getPaymentProvider();
    const session = await provider.verifySession(sessionId);
    if (!session) {
      return jsonError("決済情報を確認できませんでした。", 400);
    }

    const { order, created } = await createPaidOrder({
      session,
      provider: provider.id,
      testMode: provider.testMode,
    });

    return jsonOk({
      // 顧客へ返すのはトークンだけ。内部IDは返さない。
      accessToken: order.accessToken,
      amountJpy: order.amountJpy,
      testMode: order.payment.testMode,
      // 新規作成か既存かをクライアントへ伝え、
      // 計測イベントの二重発火を防ぐ（リロード時に再送しない）。
      created,
    });
  } catch (error) {
    return handleRouteError(error);
  }
}
