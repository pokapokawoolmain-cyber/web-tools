// ============================================================
// POST /api/pro/orders/[token]/requirements — 要件の提出（§5 / §6）
//
// 受理した時点で構造化仕様を生成し、顧客の最終確認待ちへ進める。
// CEOが手で転記する工程を挟まない。
// ============================================================
import { NextRequest } from "next/server";
import { handleRouteError, jsonError, jsonOk, readJsonBody, requireOrder } from "@/lib/pro/api";
import { validateAnswers } from "@/lib/pro/requirements/schema";
import { buildStructuredRequirements } from "@/lib/pro/requirements/structure";
import { setStatus } from "@/lib/pro/orders";
import { getStore } from "@/lib/pro/store";
import type { RequirementsAnswers } from "@/lib/pro/types";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

/** 要件を受け付けてよい状態か。確定済みの仕様を後から静かに書き換えさせない。 */
const ACCEPTING_STATUSES = ["PAID", "REQUIREMENTS_PENDING", "REQUIREMENTS_SUBMITTED", "CONFIRMATION_PENDING"];

export async function POST(request: NextRequest, context: { params: Promise<{ token: string }> }) {
  try {
    const { token } = await context.params;
    const order = await requireOrder(token);

    if (!ACCEPTING_STATUSES.includes(order.status)) {
      return jsonError("すでに制作を開始しているため、この画面からの変更は受け付けていません。", 409);
    }

    const body = await readJsonBody(request);
    const answers = body.answers;
    if (!answers || typeof answers !== "object" || Array.isArray(answers)) {
      return jsonError("入力内容を確認できませんでした。", 400);
    }

    // クライアント側の検証は通過した前提にしない（APIを直接叩かれる場合がある）。
    const issues = validateAnswers(answers as Record<string, unknown>);
    if (issues.length > 0) {
      return jsonError("入力内容をご確認ください。", 400, { issues });
    }

    const typed = answers as RequirementsAnswers;
    const structured = buildStructuredRequirements(order.id, typed);

    const store = getStore();
    const updated = await store.updateOrder({
      ...order,
      requirements: typed,
      structured,
      // 内容を変更した場合は同意を取り直す（§7）。
      // 古い同意のまま新しい仕様で制作を始めない。
      confirmedAt: null,
      updatedAt: new Date().toISOString(),
    });

    // CONFIRMATION_PENDING まで、遷移表が許す順序どおりに1段ずつ進める。
    // 構造化は自動で終わるため、提出直後に確認画面を出せる。
    // 途中の状態を飛ばさないのは、遷移表（§9）を唯一の正にしておくため。
    const PATH = ["REQUIREMENTS_PENDING", "REQUIREMENTS_SUBMITTED", "CONFIRMATION_PENDING"] as const;
    let current = updated;
    for (const step of PATH) {
      // 既に先の状態にいる場合は、その手前の遷移を試みない。
      if (PATH.indexOf(step) <= PATH.indexOf(current.status as (typeof PATH)[number])) continue;
      current = await setStatus(current, step);
    }

    return jsonOk({ status: current.status, structured });
  } catch (error) {
    return handleRouteError(error);
  }
}
