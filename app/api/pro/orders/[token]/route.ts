// ============================================================
// GET /api/pro/orders/[token] — 注文の現在地（§9）
//
// 【Operation 04.1】この応答が、顧客向け注文画面の唯一のデータ源になった。
//
// 経緯:
//   注文ページを Server Component にして store を直接読んでいたところ、
//   Vercel 上では「ページの関数」と「APIの関数」が別インスタンスになり、
//   fs ストアの /tmp が共有されず、購入直後のページが404になった。
//   store へ触る経路をこのAPI1本へ集約することで、その不整合を無くす。
//
// 返してよいもの / いけないもの:
//   顧客自身の情報（仕様・QA結果・自分が出したファイル）は返す。
//   internalNotes / 決済セッションID / メールアドレス / 内部orderId は返さない。
// ============================================================
import { NextRequest } from "next/server";
import { handleRouteError, jsonOk, requireOrder } from "@/lib/pro/api";
import { ORDER_STATUS_LABEL } from "@/lib/pro/types";
import { getStore } from "@/lib/pro/store";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET(_request: NextRequest, context: { params: Promise<{ token: string }> }) {
  try {
    const { token } = await context.params;
    const order = await requireOrder(token);
    const files = await getStore().listFiles(order.id);

    return jsonOk({
      order: {
        accessToken: order.accessToken,
        status: order.status,
        statusLabel: ORDER_STATUS_LABEL[order.status],
        productVersion: order.productVersion,
        amountJpy: order.amountJpy,
        testMode: order.payment.testMode,
        createdAt: order.createdAt,
        confirmedAt: order.confirmedAt,
        // 顧客が画面で確認する対象そのもの。要約せずそのまま渡す。
        structured: order.structured,
        // 記入済み内容。フォームの再編集に使う。
        requirements: order.requirements,
        // 削除依頼の受付状況。顧客画面で「受付済み」を出すために返す。
        deletionRequest: order.deletionRequest,
        // QAは「何を確認したか」まで顧客へ開示する方針（§10）。
        qa: order.qa
          ? {
              passed: order.qa.passed,
              completedAt: order.qa.completedAt,
              cases: order.qa.cases.map((c) => ({
                caseId: c.caseId,
                outcome: c.outcome,
                detail: c.detail,
              })),
            }
          : null,
      },
      files: files
        .filter((f) => f.kind !== "delivery")
        .map((f) => ({ id: f.id, name: f.originalName, sizeBytes: f.sizeBytes, uploadedAt: f.uploadedAt })),
      deliveryFiles: files
        .filter((f) => f.kind === "delivery")
        .map((f) => ({ id: f.id, name: f.originalName, sizeBytes: f.sizeBytes, expiresAt: f.expiresAt })),
    });
  } catch (error) {
    return handleRouteError(error);
  }
}
