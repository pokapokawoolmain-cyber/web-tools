// ============================================================
// POST /api/pro/webhooks/stripe — Stripe からの決済完了通知
//
// 目的: お客様が支払い直後にブラウザを閉じ、完了画面（/checkout/complete）へ
// 戻らなかった場合でも、注文を必ず作る（「入金済みなのに注文が無い」を防ぐ）。
// 完了画面から作られる場合と同じ createPaidOrder() を使うため、どちらが先でも注文は1件。
//
// 安全性:
//   - Stripe-Signature を STRIPE_WEBHOOK_SECRET で検証する（未設定なら常に拒否）。
//   - 通知の本文は信じない。セッションIDだけを取り出し、verifySession() で
//     Stripe API から改めて取得した内容（金額・商品の印・支払い状態）で判定する。
// ============================================================
import { NextRequest, NextResponse } from "next/server";
import { getPaymentProvider } from "@/lib/pro/payments";
import { createPaidOrder } from "@/lib/pro/orders";
import { verifyStripeSignature } from "@/lib/pro/payments/stripe-webhook";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  const secret = (process.env.STRIPE_WEBHOOK_SECRET ?? "").trim();
  const provider = getPaymentProvider();
  if (!secret || provider.id !== "stripe") {
    return NextResponse.json({ error: "not configured" }, { status: 404 });
  }

  const payload = await request.text();
  if (!verifyStripeSignature(payload, request.headers.get("stripe-signature"), secret)) {
    return NextResponse.json({ error: "invalid signature" }, { status: 400 });
  }

  let event: { type?: string; data?: { object?: { id?: unknown; object?: unknown } } };
  try {
    event = JSON.parse(payload);
  } catch {
    return NextResponse.json({ error: "invalid payload" }, { status: 400 });
  }

  // 対象外のイベントは受け取ったことだけ返す（Stripe に再送させない）。
  if (event.type !== "checkout.session.completed" && event.type !== "checkout.session.async_payment_succeeded") {
    return NextResponse.json({ received: true, ignored: event.type ?? null });
  }
  const sessionId = event.data?.object?.id;
  if (typeof sessionId !== "string") {
    return NextResponse.json({ received: true, ignored: "no session id" });
  }

  const session = await provider.verifySession(sessionId);
  // この商品ではない決済（同じアカウントの他商品）・未払いは注文にしない。
  if (!session || session.state !== "paid") {
    return NextResponse.json({ received: true, ignored: session ? session.state : "not this product" });
  }

  try {
    const { created } = await createPaidOrder({ session, provider: provider.id, testMode: provider.testMode });
    return NextResponse.json({ received: true, created });
  } catch (error) {
    // 500 を返すと Stripe が自動で再送する（一時的な保存失敗から回復できる）。
    console.error("[pro-webhook] order creation failed:", error instanceof Error ? error.message : error);
    return NextResponse.json({ error: "temporary failure" }, { status: 500 });
  }
}
