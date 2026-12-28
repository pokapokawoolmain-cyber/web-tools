// ============================================================
// 決済プロバイダの選択。
//
// 既定は mock。PRO_PAYMENT_PROVIDER=stripe を明示的に設定したときだけ
// 本番プロバイダを使う（設定漏れで課金導線が動くより、動かないほうが安全）。
// ============================================================
import { mockProvider } from "./mock-provider";
import { stripeProvider } from "./stripe-provider";
import type { PaymentProvider } from "./types";

export type { PaymentProvider, CreateSessionInput, VerifiedSession } from "./types";

export function getPaymentProvider(): PaymentProvider {
  const id = (process.env.PRO_PAYMENT_PROVIDER ?? "mock").trim().toLowerCase();
  return id === "stripe" ? stripeProvider : mockProvider;
}

/** LP・Checkoutで「テスト決済中」の表示を出すかどうか。 */
export function isTestPayment(): boolean {
  return getPaymentProvider().testMode;
}
