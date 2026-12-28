// ============================================================
// Stripe決済プロバイダ（Stripe Checkout / ホスト型決済ページ）
//
// 有効化の条件（どれか1つでも欠けたら動かない）:
//   1. PRO_PAYMENT_PROVIDER=stripe を明示的に設定している
//   2. STRIPE_SECRET_KEY（sk_live_ / sk_test_ / rk_live_ / rk_test_）が設定されている
//   キー未設定のまま stripe を選ぶと、お申し込みは例外で止まる（課金導線を中途半端に動かさない）。
//
// 設計の要点:
//   - SDKを入れず、Stripe REST API を fetch で直接呼ぶ（依存を増やさない・呼ぶAPIは2つだけ）。
//   - 購入成立は verifySession() が Stripe API から取得した payment_status だけで決める。
//     戻りURLの ?session= は「どのセッションを確認するか」の指定にしか使わない（§4）。
//   - カード情報はこのサーバーを一切通らない（Stripeのページで入力される）。
//
// 有効化の手順は docs/PRO_LAUNCH_SETUP.md の STEP2 に記載。
// ============================================================
import { PRODUCT_ID, STANDARD_PRICE_JPY } from "../product";

const PRODUCT_DISPLAY_NAME = "EC / CSV 月次締めオートパック";
import type { CreateSessionInput, CreateSessionResult, PaymentProvider, VerifiedSession } from "./types";

const STRIPE_API = "https://api.stripe.com/v1";
const NOT_CONFIGURED =
  "Stripe決済が設定されていません（STRIPE_SECRET_KEY が未設定です）。";

/** Stripe Checkout Session ID の形式。URLへ埋め込むため、想定外の文字は受け付けない。 */
const SESSION_ID_PATTERN = /^cs_(test|live)_[A-Za-z0-9]{10,200}$/;

function secretKey(): string {
  const key = (process.env.STRIPE_SECRET_KEY ?? "").trim();
  if (!/^(sk|rk)_(live|test)_[A-Za-z0-9]+$/.test(key)) {
    throw new Error(NOT_CONFIGURED);
  }
  return key;
}

function isLiveKey(): boolean {
  return /^(sk|rk)_live_/.test((process.env.STRIPE_SECRET_KEY ?? "").trim());
}

/** Stripe の form-encoded 形式へ（ネストは a[b][c] 形式）。 */
function encodeForm(params: Record<string, string | number | undefined>): string {
  const body = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined) continue;
    body.append(key, String(value));
  }
  return body.toString();
}

interface StripeCheckoutSession {
  id: string;
  url: string | null;
  status: "open" | "complete" | "expired";
  payment_status: "paid" | "unpaid" | "no_payment_required";
  amount_total: number | null;
  currency: string | null;
  livemode: boolean;
  customer_email: string | null;
  customer_details: { email: string | null } | null;
  metadata: Record<string, string> | null;
}

async function stripeRequest<T>(path: string, init: { method: "GET" | "POST"; body?: string; idempotencyKey?: string }): Promise<T> {
  const headers: Record<string, string> = {
    Authorization: `Bearer ${secretKey()}`,
  };
  if (init.body !== undefined) headers["Content-Type"] = "application/x-www-form-urlencoded";
  if (init.idempotencyKey) headers["Idempotency-Key"] = init.idempotencyKey;

  const response = await fetch(`${STRIPE_API}${path}`, {
    method: init.method,
    headers,
    body: init.body,
    cache: "no-store",
  });
  const json = (await response.json().catch(() => null)) as (T & { error?: { message?: string; type?: string } }) | null;
  if (!response.ok || !json) {
    // Stripe のエラー文言には顧客情報が入らないが、キーや内部情報を画面へ出さないため
    // 呼び出し側（handleRouteError）では汎用メッセージに置き換わる。
    const detail = json?.error ? `${json.error.type ?? "error"}: ${json.error.message ?? ""}` : `HTTP ${response.status}`;
    throw new Error(`Stripe API ${init.method} ${path} failed — ${detail}`);
  }
  return json;
}

export const stripeProvider: PaymentProvider = {
  id: "stripe",
  // 本番キー(sk_live_)か、テストキー(sk_test_)かで自動判定する。
  // 「本番のつもりがテストだった」をOrderに記録できるようにするため。
  get testMode(): boolean {
    return !isLiveKey();
  },

  async createCheckoutSession(input: CreateSessionInput): Promise<CreateSessionResult> {
    const returnUrl = new URL(input.returnUrl);
    // キャンセル時は同じオリジンのお申し込み画面へ戻す（/checkout/complete → /checkout）。
    const cancelUrl = new URL(returnUrl.pathname.replace(/\/complete$/, ""), returnUrl.origin);

    const params: Record<string, string | number | undefined> = {
      mode: "payment",
      locale: "ja",
      "line_items[0][quantity]": 1,
      "line_items[0][price_data][currency]": "jpy",
      // JPY はゼロ小数通貨。unit_amount は「円」そのもの。
      "line_items[0][price_data][unit_amount]": input.amountJpy,
      "line_items[0][price_data][product_data][name]": PRODUCT_DISPLAY_NAME,
      // 入金が後日になる支払い方法（コンビニ・銀行振込）は、決済直後に注文を確定できないため使わない。
      "payment_method_types[0]": "card",
      customer_email: input.customerEmail,
      // {CHECKOUT_SESSION_ID} は Stripe がリダイレクト時に置換する。
      success_url: `${returnUrl.toString()}?session={CHECKOUT_SESSION_ID}`,
      cancel_url: cancelUrl.toString(),
    };
    // 同じStripeアカウントで別商品を売っても、その決済IDでこの商品の注文を作らせないための印。
    const metadata: Record<string, string> = { ...input.metadata, pro_product_id: PRODUCT_ID };
    for (const [key, value] of Object.entries(metadata)) {
      params[`metadata[${key}]`] = value;
      params[`payment_intent_data[metadata][${key}]`] = value;
    }

    const session = await stripeRequest<StripeCheckoutSession>("/checkout/sessions", {
      method: "POST",
      body: encodeForm(params),
    });
    if (!session.url) throw new Error("Stripe Checkout の URL を取得できませんでした。");
    return { sessionId: session.id, redirectUrl: session.url };
  },

  async verifySession(sessionId: string): Promise<VerifiedSession | null> {
    if (!SESSION_ID_PATTERN.test(sessionId)) return null;

    let session: StripeCheckoutSession;
    try {
      session = await stripeRequest<StripeCheckoutSession>(
        `/checkout/sessions/${encodeURIComponent(sessionId)}`,
        { method: "GET" }
      );
    } catch (error) {
      // 存在しないID（resource_missing）は「確認できない」として扱う。
      if (error instanceof Error && error.message.includes("resource_missing")) return null;
      throw error;
    }

    // 本番キーなのにテストのセッション（またはその逆）は受け付けない。
    if (session.livemode !== isLiveKey()) return null;
    // 円以外・金額不明は異常。注文にしない。
    if (session.currency !== "jpy" || typeof session.amount_total !== "number") return null;
    // この商品として作ったセッションか（他商品の決済IDの流用を拒否）。
    if (session.metadata?.pro_product_id !== PRODUCT_ID) return null;
    // 金額はサーバーが決めているが、Dashboard側の操作などで食い違った場合は注文にしない。
    if (session.amount_total !== STANDARD_PRICE_JPY) return null;

    const state: VerifiedSession["state"] =
      session.payment_status === "paid"
        ? "paid"
        : session.status === "expired"
          ? "failed"
          : "pending";

    return {
      sessionId: session.id,
      state,
      amountJpy: session.amount_total,
      customerEmail: session.customer_details?.email ?? session.customer_email ?? "",
      metadata: session.metadata ?? {},
    };
  },
};
