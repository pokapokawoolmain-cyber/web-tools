// ============================================================
// POST /api/pro/checkout — 決済セッションの作成（§4）
//
// ここで受注枠を確認する。決済「後」ではなく「前」に止めるのが正しい:
// 支払い済みなのに受け付けられない、という状態を作らないため。
// ============================================================
import { NextRequest } from "next/server";
import { getPaymentProvider } from "@/lib/pro/payments";
import { currentSalesGate } from "@/lib/pro/orders";
import { diagnose, isComplete, type DiagnosisAnswers } from "@/lib/pro/diagnosis";
import { STANDARD_PRICE_JPY, PRO_BASE_PATH } from "@/lib/pro/product";
import { handleRouteError, jsonError, jsonOk, readJsonBody } from "@/lib/pro/api";

// 受注枠・販売モードを毎回評価する必要があるため静的化しない。
export const dynamic = "force-dynamic";
export const runtime = "nodejs";

/** RFC5322の完全準拠は狙わない。実務上の誤記を弾ければ十分。 */
function isPlausibleEmail(value: unknown): value is string {
  return typeof value === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) && value.length <= 254;
}

export async function POST(request: NextRequest) {
  try {
    const body = await readJsonBody(request);
    const email = body.email;
    const answers = body.answers as DiagnosisAnswers | undefined;

    if (!isPlausibleEmail(email)) {
      return jsonError("メールアドレスをご確認ください。", 400);
    }

    // --- 診断結果をサーバー側で再計算する ---
    // クライアントが送ってきた「A判定です」を信用しない。
    // 回答そのものを受け取り、同じ deterministic ルールで判定し直す（§3）。
    if (!answers || !isComplete(answers)) {
      return jsonError("診断の回答が不足しています。診断からやり直してください。", 400);
    }
    const result = diagnose(answers);
    if (result.status !== "A") {
      return jsonError(
        "この内容は標準商品の範囲外のため、このままではお申し込みいただけません。",
        403,
        { diagnosisStatus: result.status }
      );
    }

    // --- 受注枠 ---
    const gate = await currentSalesGate();
    if (!gate.purchaseEnabled) {
      return jsonError(gate.message ?? "現在お申し込みを受け付けていません。", 409, {
        reason: gate.reason,
      });
    }

    const provider = getPaymentProvider();
    const session = await provider.createCheckoutSession({
      amountJpy: STANDARD_PRICE_JPY,
      customerEmail: email,
      // 戻り先は「いま実際にアクセスされているオリジン」から組み立てる。
      // getSiteUrl() は NEXT_PUBLIC_SITE_URL（本番URL）を返すため、
      // Preview環境で使うと決済後に本番ドメインへ飛ばされ、導線が切れる。
      returnUrl: `${request.nextUrl.origin}${PRO_BASE_PATH}/checkout/complete`,
      // 注文作成時に必要な情報を決済セッションへ載せる。
      // 改ざんされると困るため、providerが署名・保持する領域を使う。
      metadata: {
        diagnosis_status: result.status,
        diagnosis_rule_version: result.ruleVersion,
      },
    });

    return jsonOk({
      redirectUrl: session.redirectUrl,
      testMode: provider.testMode,
      amountJpy: STANDARD_PRICE_JPY,
    });
  } catch (error) {
    return handleRouteError(error);
  }
}
