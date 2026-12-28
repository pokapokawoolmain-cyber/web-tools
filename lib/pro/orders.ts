// ============================================================
// 注文のライフサイクル（§9 / §11）
//
// APIルートはここだけを呼ぶ。ストアを直接触らない。
// 状態遷移の可否・受注枠の確認・冪等性の担保をこの層へ集約する。
// ============================================================
import { PRODUCT_ID, PRODUCT_VERSION } from "./product";
import { evaluateSalesGate, productionLaunchBlockers } from "./capacity";
import { getStore } from "./store";
import { newAccessToken, newOrderId } from "./ids";
import {
  ACTIVE_ORDER_STATUSES,
  canTransition,
  type Order,
  type OrderStatus,
  type PaymentProviderId,
} from "./types";
import type { DiagnosisStatus } from "./diagnosis";
import type { VerifiedSession } from "./payments";

export class OrderError extends Error {
  constructor(
    message: string,
    readonly userMessage: string,
    /** HTTPステータス。APIルートがそのまま使う。 */
    readonly statusCode: number
  ) {
    super(message);
    this.name = "OrderError";
  }
}

/** 現在の受注枠の状況を返す。LP・診断・Checkoutが同じ関数を見る。 */
export async function currentSalesGate() {
  // 本番で販売の設定（PRO_STORE=supabase など）が揃っていないときは、ストアに触れずに
  // 「準備中」を返す。設定が無いまま fs ストアを読むと Vercel では例外になり、
  // 商品ページ・診断ページが 500 になる（2026-12-18 に本番で発生を確認）。
  if (productionLaunchBlockers().length > 0) return evaluateSalesGate(0);
  const store = getStore();
  const active = await store.countOrdersByStatus(ACTIVE_ORDER_STATUSES);
  return evaluateSalesGate(active);
}

export interface CreateOrderInput {
  session: VerifiedSession;
  provider: PaymentProviderId;
  testMode: boolean;
}

/**
 * 決済確認済みのセッションから注文を作る。
 *
 * 冪等性（§11）:
 *   同じ session_id で複数回呼ばれても注文は1つしか作らない。
 *   顧客が完了ページをリロードしただけで2件目の注文が生まれる、
 *   という事故を防ぐ。
 */
export async function createPaidOrder(input: CreateOrderInput): Promise<{ order: Order; created: boolean }> {
  const store = getStore();
  const { session } = input;

  if (session.state !== "paid") {
    throw new OrderError(
      `session not paid: ${session.state}`,
      "お支払いの確認が取れませんでした。お手数ですが、もう一度お試しください。",
      402
    );
  }

  // 既存注文があればそれを返す（新規作成しない）。
  const existing = await store.getOrderByPaymentSession(session.sessionId);
  if (existing) return { order: existing, created: false };

  // 受注枠の確認は決済の「後」に行う。
  // 枠が埋まっていても既に支払われている以上、注文自体は作る。
  // ここで拒否すると「支払ったのに注文が無い」という最悪の状態になるため、
  // 枠の制御は購入前（Checkout開始時）で行うのが正しい。
  const gate = await currentSalesGate();

  const now = new Date().toISOString();
  const order: Order = {
    id: newOrderId(),
    accessToken: newAccessToken(),
    productId: PRODUCT_ID,
    productVersion: PRODUCT_VERSION,
    status: "PAID",
    diagnosisStatus: (session.metadata.diagnosis_status as DiagnosisStatus) ?? "A",
    diagnosisRuleVersion: session.metadata.diagnosis_rule_version ?? "unknown",
    customerEmail: session.customerEmail,
    amountJpy: session.amountJpy,
    payment: {
      provider: input.provider,
      sessionId: session.sessionId,
      state: "paid",
      amountJpy: session.amountJpy,
      // client redirect ではなく、サーバー側の検証が成立した時刻（§4）。
      verifiedAt: now,
      testMode: input.testMode,
    },
    requirements: null,
    structured: null,
    confirmedAt: null,
    qa: null,
    deletionRequest: null,
    createdAt: now,
    updatedAt: now,
    internalNotes: gate.purchaseEnabled
      ? []
      : [`受注枠を超えた状態で決済が成立しました（理由: ${gate.reason}）。納期の調整が必要です。`],
  };

  try {
    await store.createOrder(order);
  } catch (error) {
    // 完了画面とStripeの通知（Webhook）が同時に同じ決済を処理した場合、
    // 後から来た側は一意制約で失敗する。そのときは先に作られた注文を返す。
    const raced = await store.getOrderByPaymentSession(session.sessionId);
    if (raced) return { order: raced, created: false };
    throw error;
  }

  // 支払い直後に要件記入待ちへ進める。PAIDのまま滞留させない。
  return { order: await setStatus(order, "REQUIREMENTS_PENDING"), created: true };
}

/**
 * 状態遷移。許可されていない遷移は例外にする。
 * 「QAを飛ばして納品済みにする」等をコード上不可能にするための関門（§10）。
 */
export async function setStatus(order: Order, to: OrderStatus): Promise<Order> {
  if (order.status === to) return order;

  if (!canTransition(order.status, to)) {
    throw new OrderError(
      `invalid transition: ${order.status} -> ${to}`,
      "この操作は現在の状態では行えません。",
      409
    );
  }

  const updated: Order = { ...order, status: to, updatedAt: new Date().toISOString() };
  return getStore().updateOrder(updated);
}

/** 顧客トークンから注文を引く。見つからない場合の情報量を増やさない。 */
export async function findOrderByToken(token: string): Promise<Order | null> {
  return getStore().getOrderByToken(token);
}

/**
 * 制作開始の前提条件を満たしているか（§7）。
 * 顧客の明示的な同意なしに Production Queue へ入れない。
 */
export function assertReadyForProduction(order: Order): void {
  if (!order.structured) {
    throw new OrderError("no structured requirements", "仕様が確定していません。", 409);
  }
  if (!order.confirmedAt) {
    throw new OrderError(
      "customer has not confirmed",
      "お客様による仕様のご確認が完了していません。",
      409
    );
  }
}
