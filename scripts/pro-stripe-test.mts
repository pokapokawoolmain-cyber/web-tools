// ============================================================
// Stripe決済プロバイダの検証（実キー・通信なし）
//
// fetch を差し替えて Stripe API の応答を模擬し、
//   - 送るパラメータ（金額・カード限定・戻り先・商品の印）
//   - 決済確認の判定（支払い済み／未払い／他商品／本番・テスト混在／不正ID）
// を確認する。実行: npm run pro:stripe-test
// ============================================================
const { stripeProvider } = await import("../lib/pro/payments/stripe-provider");
const { PRODUCT_ID, STANDARD_PRICE_JPY } = await import("../lib/pro/product");

let pass = 0;
let fail = 0;
function check(name: string, ok: boolean, detail = "") {
  if (ok) pass++;
  else fail++;
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}${detail ? ` — ${detail}` : ""}`);
}

type Captured = { url: string; method: string; body: URLSearchParams | null; auth: string | null };
let captured: Captured[] = [];
let nextResponse: { status: number; json: unknown } = { status: 200, json: {} };

globalThis.fetch = (async (input: string | URL | Request, init?: RequestInit) => {
  const headers = new Headers(init?.headers);
  captured.push({
    url: String(input),
    method: init?.method ?? "GET",
    body: typeof init?.body === "string" ? new URLSearchParams(init.body) : null,
    auth: headers.get("authorization"),
  });
  return new Response(JSON.stringify(nextResponse.json), { status: nextResponse.status });
}) as typeof fetch;

function session(overrides: Record<string, unknown> = {}) {
  return {
    id: "cs_test_a1B2c3D4e5F6g7H8",
    url: "https://checkout.stripe.com/c/pay/cs_test_a1B2c3D4e5F6g7H8",
    status: "complete",
    payment_status: "paid",
    amount_total: STANDARD_PRICE_JPY,
    currency: "jpy",
    livemode: false,
    customer_email: "buyer@example.com",
    customer_details: { email: "buyer@example.com" },
    metadata: { pro_product_id: PRODUCT_ID, diagnosis_status: "A", diagnosis_rule_version: "v1" },
    ...overrides,
  };
}

// --- キー未設定 ---
delete process.env.STRIPE_SECRET_KEY;
try {
  await stripeProvider.createCheckoutSession({ amountJpy: STANDARD_PRICE_JPY, customerEmail: "a@example.com", returnUrl: "https://x.test/c/complete", metadata: {} });
  check("キー未設定ならお申し込みを止める", false);
} catch (e) {
  check("キー未設定ならお申し込みを止める", e instanceof Error && e.message.includes("STRIPE_SECRET_KEY"));
}
check("キー未設定はテスト扱い", stripeProvider.testMode === true);
check("通信していない", captured.length === 0);

process.env.STRIPE_SECRET_KEY = "sk_test_dummyKeyForUnitTest123";

// --- セッション作成 ---
captured = [];
nextResponse = { status: 200, json: session({ status: "open", payment_status: "unpaid" }) };
const created = await stripeProvider.createCheckoutSession({
  amountJpy: STANDARD_PRICE_JPY,
  customerEmail: "buyer@example.com",
  returnUrl: "https://www.toolboxjp.com/services/ec-csv-monthly-close/checkout/complete",
  metadata: { diagnosis_status: "A", diagnosis_rule_version: "v1" },
});
const sent = captured[0]?.body;
check("POST /v1/checkout/sessions", captured[0]?.method === "POST" && captured[0]?.url.endsWith("/v1/checkout/sessions"));
check("秘密鍵はAuthorizationヘッダーのみ", captured[0]?.auth === "Bearer sk_test_dummyKeyForUnitTest123" && !captured[0]?.url.includes("sk_"));
check("金額は円そのまま", sent?.get("line_items[0][price_data][unit_amount]") === String(STANDARD_PRICE_JPY) && sent?.get("line_items[0][price_data][currency]") === "jpy");
check("支払い方法はカードのみ", sent?.get("payment_method_types[0]") === "card");
check("戻り先にセッションIDの置換子", sent?.get("success_url") === "https://www.toolboxjp.com/services/ec-csv-monthly-close/checkout/complete?session={CHECKOUT_SESSION_ID}");
check("キャンセル時はお申し込み画面へ", sent?.get("cancel_url") === "https://www.toolboxjp.com/services/ec-csv-monthly-close/checkout");
check("商品の印をmetadataへ", sent?.get("metadata[pro_product_id]") === PRODUCT_ID && sent?.get("metadata[diagnosis_status]") === "A");
check("顧客をStripeの決済ページへ送る", created.redirectUrl.startsWith("https://checkout.stripe.com/") && created.sessionId === "cs_test_a1B2c3D4e5F6g7H8");

// --- 決済確認 ---
async function verify(name: string, json: unknown, expect: (v: Awaited<ReturnType<typeof stripeProvider.verifySession>>) => boolean, id = "cs_test_a1B2c3D4e5F6g7H8", status = 200) {
  captured = [];
  nextResponse = { status, json };
  const v = await stripeProvider.verifySession(id);
  check(name, expect(v), v ? `state=${v.state}` : "null");
}

await verify("支払い済み → paid", session(), (v) => v?.state === "paid" && v.amountJpy === STANDARD_PRICE_JPY && v.customerEmail === "buyer@example.com");
await verify("未払い → pending（注文にならない）", session({ status: "open", payment_status: "unpaid" }), (v) => v?.state === "pending");
await verify("期限切れ → failed", session({ status: "expired", payment_status: "unpaid" }), (v) => v?.state === "failed");
await verify("他商品の決済IDは拒否", session({ metadata: { pro_product_id: "sns_kit" } }), (v) => v === null);
await verify("商品の印が無い決済IDは拒否", session({ metadata: {} }), (v) => v === null);
await verify("金額が違う決済は拒否", session({ amount_total: 980 }), (v) => v === null);
await verify("円以外は拒否", session({ currency: "usd" }), (v) => v === null);
await verify("テストキーで本番セッションは拒否", session({ livemode: true }), (v) => v === null);
await verify("存在しないIDは拒否", { error: { type: "invalid_request_error", code: "resource_missing", message: "No such checkout.session: resource_missing" } }, (v) => v === null, "cs_test_zzzzzzzzzzzzzz", 404);

captured = [];
const bad = await stripeProvider.verifySession("cs_test_../../v1/charges");
check("不正な形式のIDは通信せず拒否", bad === null && captured.length === 0);
const mockId = await stripeProvider.verifySession("cs_eyJhbW91bnQ.abc");
check("MOCKのセッションIDは拒否", mockId === null && captured.length === 0);

process.env.STRIPE_SECRET_KEY = "sk_live_dummyKeyForUnitTest123";
check("本番キーなら本番扱い", stripeProvider.testMode === false);
await verify("本番キーでテストセッションは拒否", session({ livemode: false }), (v) => v === null);
await verify("本番キー・本番セッション・支払い済み → paid", session({ id: "cs_live_a1B2c3D4e5F6g7H8", livemode: true }), (v) => v?.state === "paid", "cs_live_a1B2c3D4e5F6g7H8");

// --- Webhook の署名検証 ---
const { verifyStripeSignature } = await import("../lib/pro/payments/stripe-webhook");
const { createHmac } = await import("node:crypto");
const whSecret = "whsec_unit_test_secret";
const body = JSON.stringify({ type: "checkout.session.completed", data: { object: { id: "cs_test_a1B2c3D4e5F6g7H8" } } });
const now = Math.floor(Date.now() / 1000);
const sig = (t: number, payload: string, key = whSecret) => createHmac("sha256", key).update(`${t}.${payload}`).digest("hex");
check("Webhook: 正しい署名は受理", verifyStripeSignature(body, `t=${now},v1=${sig(now, body)}`, whSecret, now));
check("Webhook: 本文の改ざんは拒否", !verifyStripeSignature(body.replace("a1B2", "zzzz"), `t=${now},v1=${sig(now, body)}`, whSecret, now));
check("Webhook: 別の秘密鍵の署名は拒否", !verifyStripeSignature(body, `t=${now},v1=${sig(now, body, "whsec_other")}`, whSecret, now));
check("Webhook: 5分より古い署名は拒否", !verifyStripeSignature(body, `t=${now - 301},v1=${sig(now - 301, body)}`, whSecret, now));
check("Webhook: 署名ヘッダー無し・秘密鍵未設定は拒否", !verifyStripeSignature(body, null, whSecret, now) && !verifyStripeSignature(body, `t=${now},v1=${sig(now, body)}`, "", now));
check("Webhook: 複数の v1 のうち1つ一致で受理（鍵の切替期間）", verifyStripeSignature(body, `t=${now},v1=deadbeef,v1=${sig(now, body)}`, whSecret, now));

// --- 本番の販売開始ガード ---
const { productionLaunchBlockers } = await import("../lib/pro/capacity");
const ready = {
  VERCEL_ENV: "production",
  PRO_STORE: "supabase",
  PRO_SUPABASE_URL: "https://example.supabase.co",
  PRO_SUPABASE_SERVICE_ROLE_KEY: "x",
  PRO_PAYMENT_PROVIDER: "stripe",
  STRIPE_SECRET_KEY: "sk_live_x",
  STRIPE_WEBHOOK_SECRET: "whsec_x",
} as unknown as NodeJS.ProcessEnv;
check("本番: 設定がそろえば販売できる", productionLaunchBlockers(ready).length === 0);
check("本番: 何も設定しないと止まる", productionLaunchBlockers({ VERCEL_ENV: "production" } as unknown as NodeJS.ProcessEnv).length === 6);
check("本番: テストキーでは止まる", productionLaunchBlockers({ ...ready, STRIPE_SECRET_KEY: "sk_test_x" }).includes("STRIPE_SECRET_KEY(live)"));
check("本番: 保存先がfsなら止まる", productionLaunchBlockers({ ...ready, PRO_STORE: "fs" }).includes("PRO_STORE=supabase"));
check("本番: Webhook未設定なら止まる", productionLaunchBlockers({ ...ready, STRIPE_WEBHOOK_SECRET: "" }).includes("STRIPE_WEBHOOK_SECRET"));
check("Preview・ローカルは止めない（テスト決済で確認できる）", productionLaunchBlockers({ VERCEL_ENV: "preview" } as unknown as NodeJS.ProcessEnv).length === 0 && productionLaunchBlockers({} as NodeJS.ProcessEnv).length === 0);

console.log(`\nStripe検証: ${pass} PASS / ${fail} FAIL`);
if (fail > 0) process.exit(1);
