// ============================================================
// Stripe決済プロバイダ（未有効化）
//
// §20により、本番決済サービスの契約・KYC・本番キーはCEO承認事項。
// ここでは「承認が下りた時に触る場所が1ファイルで済む」ことだけを保証し、
// 実際のAPI呼び出しは有効化しない。
//
// 有効化の手順は docs/PRO_LAUNCH_SETUP.md の STEP2 に記載。
// この実装を勝手に有効化しないこと（未契約のまま本番決済導線が
// 動く状態を作らないため、キー未設定時は必ず例外で落とす）。
// ============================================================
import type { CreateSessionResult, PaymentProvider, VerifiedSession } from "./types";

const NOT_ENABLED =
  "Stripe決済はまだ有効化されていません（CEO承認・本番キー設定が必要です）。";

export const stripeProvider: PaymentProvider = {
  id: "stripe",
  // 本番キー(sk_live_)か、テストキー(sk_test_)かで自動判定する。
  // 「本番のつもりがテストだった」をOrderに記録できるようにするため。
  get testMode(): boolean {
    return !(process.env.STRIPE_SECRET_KEY ?? "").startsWith("sk_live_");
  },

  async createCheckoutSession(): Promise<CreateSessionResult> {
    // 実装予定:
    //   stripe.checkout.sessions.create({
    //     mode: "payment",
    //     line_items: [{ price_data: { currency: "jpy", unit_amount: input.amountJpy, ... }, quantity: 1 }],
    //     customer_email: input.customerEmail,
    //     metadata: input.metadata,
    //     success_url: `${input.returnUrl}?session={CHECKOUT_SESSION_ID}`,
    //   })
    throw new Error(NOT_ENABLED);
  },

  async verifySession(): Promise<VerifiedSession | null> {
    // 実装予定:
    //   const s = await stripe.checkout.sessions.retrieve(sessionId);
    //   state = s.payment_status === "paid" ? "paid" : "pending";
    // 戻りURLのパラメータではなく、必ずこのAPI応答で判定すること（§4）。
    throw new Error(NOT_ENABLED);
  },
};
