// ============================================================
// POST /api/pro/orders/[token]/revision — 修正・不具合の受付（§13）
//
// 「修正してください」だけを送れる構造にしない。
// bug（合意した Acceptance Criteria を満たしていない）と
// spec_change（合意した仕様そのものの変更）を、申告の時点で分ける。
//
// 返金・有償追加対応の条件はここで確定させない（§20 CEO承認事項）。
// ============================================================
import { NextRequest } from "next/server";
import { handleRouteError, jsonError, jsonOk, readJsonBody, requireOrder } from "@/lib/pro/api";
import { getStore } from "@/lib/pro/store";
import { newRevisionId } from "@/lib/pro/ids";
import { setStatus } from "@/lib/pro/orders";
import type { RevisionKind } from "@/lib/pro/types";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const KINDS: RevisionKind[] = ["bug", "spec_change", "question"];

export async function POST(request: NextRequest, context: { params: Promise<{ token: string }> }) {
  try {
    const { token } = await context.params;
    const order = await requireOrder(token);

    if (order.status !== "DELIVERED" && order.status !== "REVISION_REQUESTED") {
      return jsonError("納品後にご利用いただけます。", 409);
    }

    const body = await readJsonBody(request);
    const kind = body.kind;
    const bodyText = body.body;
    const criterionId = body.acceptanceCriterionId;

    if (typeof kind !== "string" || !KINDS.includes(kind as RevisionKind)) {
      return jsonError("ご申告の種類をお選びください。", 400);
    }
    if (typeof bodyText !== "string" || bodyText.trim().length === 0) {
      return jsonError("内容をご記入ください。", 400);
    }
    if (bodyText.length > 8000) {
      return jsonError("内容が長すぎます（8000文字まで）。", 400);
    }

    // bug を名乗るなら、どの合意項目を満たしていないかを必ず指す。
    // これが無いと bug と spec_change の区別が申告者の主観になる。
    let resolvedCriterionId: string | null = null;
    if (kind === "bug") {
      const known = order.structured?.acceptanceCriteria.map((c) => c.id) ?? [];
      if (typeof criterionId !== "string" || !known.includes(criterionId)) {
        return jsonError(
          "不具合のご申告では、満たされていない確認項目をお選びください。",
          400,
          { criteria: order.structured?.acceptanceCriteria ?? [] }
        );
      }
      resolvedCriterionId = criterionId;
    }

    const revision = await getStore().createRevision({
      id: newRevisionId(),
      orderId: order.id,
      kind: kind as RevisionKind,
      acceptanceCriterionId: resolvedCriterionId,
      body: bodyText.trim(),
      createdAt: new Date().toISOString(),
      resolvedAt: null,
    });

    // question は状態を動かさない（問い合わせで制作枠を占有させない）。
    const next =
      kind === "question" || order.status === "REVISION_REQUESTED"
        ? order
        : await setStatus(order, "REVISION_REQUESTED");

    return jsonOk({ revisionId: revision.id, kind: revision.kind, status: next.status });
  } catch (error) {
    return handleRouteError(error);
  }
}
