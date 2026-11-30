// ============================================================
// 決済アダプタの契約（§4）
//
// 設計の要点:
//   1. Provider固有の処理をUI・Order生成ロジックへ散らさない。
//      画面は「セッションを作る」「検証する」の2つしか知らない。
//   2. 購入成立は必ず verifySession() のサーバー側結果で決める。
//      client redirect（戻ってきたURL）だけで PAID にしない。
//   3. 本番決済がCEO承認前でも mock で全フローが完走できる。
// ============================================================
import type { PaymentProviderId, PaymentState } from "../types";

export interface CreateSessionInput {
  amountJpy: number;
  customerEmail: string;
  /** 決済後に顧客を戻す先。providerがそのまま使う。 */
  returnUrl: string;
  /** 診断結果など、注文作成時に必要な情報。改ざんされてはいけない。 */
  metadata: Record<string, string>;
}

export interface CreateSessionResult {
  sessionId: string;
  /** 顧客をここへ送る。mockではローカルの疑似決済画面。 */
  redirectUrl: string;
}

export interface VerifiedSession {
  sessionId: string;
  state: PaymentState;
  amountJpy: number;
  customerEmail: string;
  /** createCheckoutSession に渡した metadata がそのまま戻る。 */
  metadata: Record<string, string>;
}

export interface PaymentProvider {
  readonly id: PaymentProviderId;
  /** テスト決済か。Order へ記録し、本番売上集計から除外できるようにする。 */
  readonly testMode: boolean;
  createCheckoutSession(input: CreateSessionInput): Promise<CreateSessionResult>;
  /**
   * サーバー側でセッションの決済状況を確認する。
   * 呼び出し側はこの戻り値だけを信じる。何度呼んでも同じ結果になること（冪等）。
   */
  verifySession(sessionId: string): Promise<VerifiedSession | null>;
}
