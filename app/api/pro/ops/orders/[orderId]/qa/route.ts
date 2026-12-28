// POST /api/pro/ops/orders/[orderId]/qa — QA結果の記録（社内用・§10）
//
// expected_vs_actual は、送られてきた「実測値」と、顧客が
// Requirements で申告した期待値をサーバー側で照合して判定する。
// 「PASSしました」という自己申告をそのまま受け取らない。
import { NextRequest } from "next/server";
import { handleRouteError, isOpsAuthorized, jsonError, jsonOk, readJsonBody } from "@/lib/pro/api";
import { getStore } from "@/lib/pro/store";
import { setStatus } from "@/lib/pro/orders";
import {
  QA_CASES,
  buildQaReport,
  checkAcceptanceCriteria,
  expectedVsActualResult,
} from "@/lib/pro/qa";
import type { QaCaseId, QaCaseResult, QaOutcome } from "@/lib/pro/types";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const OUTCOMES: QaOutcome[] = ["pass", "fail", "skipped"];
const VALID_IDS = new Set(QA_CASES.map((c) => c.id));

export async function POST(request: NextRequest, context: { params: Promise<{ orderId: string }> }) {
  try {
    if (!isOpsAuthorized(request)) return jsonError("認証が必要です。", 401);

    const { orderId } = await context.params;
    const store = getStore();
    const order = await store.getOrderById(orderId);
    if (!order) return jsonError("注文が見つかりませんでした。", 404);
    if (!order.structured) return jsonError("仕様が確定していない注文です。", 409);

    const body = await readJsonBody(request);
    const rawCases = Array.isArray(body.cases) ? body.cases : [];
    const actuals = (body.actuals ?? {}) as Record<string, string>;

    const now = new Date().toISOString();
    const results: QaCaseResult[] = [];

    for (const entry of rawCases) {
      if (!entry || typeof entry !== "object") continue;
      const e = entry as Record<string, unknown>;
      const caseId = e.caseId;
      const outcome = e.outcome;
      const detail = typeof e.detail === "string" ? e.detail.trim() : "";

      if (typeof caseId !== "string" || !VALID_IDS.has(caseId as QaCaseId)) continue;
      if (typeof outcome !== "string" || !OUTCOMES.includes(outcome as QaOutcome)) continue;

      // expected_vs_actual は自己申告を受け付けない（下で算出する）。
      if (caseId === "expected_vs_actual") continue;

      // pass を主張するなら「何を確認したか」の記述を必須にする。
      if (outcome === "pass" && detail.length < 5) {
        return jsonError(
          `「${caseId}」をPASSにするには、何を確認したかの記録が必要です。`,
          400
        );
      }

      results.push({ caseId: caseId as QaCaseId, outcome: outcome as QaOutcome, detail, ranAt: now });
    }

    // --- 期待値との独立照合 ---
    const checks = checkAcceptanceCriteria(order.structured, actuals);
    results.push(expectedVsActualResult(checks));

    const report = buildQaReport(order.id, results);
    const updated = await store.updateOrder({ ...order, qa: report, updatedAt: now });

    // QAを実施したなら状態もQAへ揃える（IN_PRODUCTION のまま放置しない）。
    const next = updated.status === "IN_PRODUCTION" ? await setStatus(updated, "QA") : updated;

    return jsonOk({ report, checks, status: next.status });
  } catch (error) {
    return handleRouteError(error);
  }
}
