// ============================================================
// MOCK決済プロバイダ（本番決済がCEO承認前の間、Production Flowを完成させる）
//
// 「テストだから雑でよい」とはしない。ここが雑だと、
// 「戻りURLを手で叩けば未払いで注文が作れる」状態になり、
// Stripe導入後も同じ穴が残る危険がある。
//
// そこで session を HMAC 署名付きの自己完結トークンにしている:
//   sessionId = cs_<base64url(payload)>.<hmac>
// サーバーは署名を検証するだけで金額・メール・metadataを復元でき、
// かつ顧客側では改ざんできない。ストアも不要（＝冪等に何度でも検証できる）。
// ============================================================
import { createHmac, timingSafeEqual } from "node:crypto";
import type { CreateSessionInput, CreateSessionResult, PaymentProvider, VerifiedSession } from "./types";

/**
 * 署名鍵。本番で mock を使う場合でも必ず環境変数を設定する。
 * 未設定時に固定値へフォールバックすると、誰でも有効な注文を偽造できるため、
 * 開発環境以外では例外にする。
 */
function secret(): string {
  const s = process.env.PRO_PAYMENT_SECRET;
  if (s && s.length >= 16) return s;
  if (process.env.NODE_ENV === "production") {
    throw new Error("PRO_PAYMENT_SECRET が未設定です（16文字以上必須）。");
  }
  return "dev-only-insecure-secret-do-not-ship";
}

interface MockPayload {
  amountJpy: number;
  customerEmail: string;
  metadata: Record<string, string>;
  /** 発行時刻。極端に古いセッションを弾くために持つ。 */
  iat: number;
}

const SESSION_TTL_MS = 2 * 60 * 60 * 1000; // 2時間

function sign(body: string): string {
  return createHmac("sha256", secret()).update(body).digest("base64url");
}

function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return timingSafeEqual(bufA, bufB);
}

export const mockProvider: PaymentProvider = {
  id: "mock",
  testMode: true,

  async createCheckoutSession(input: CreateSessionInput): Promise<CreateSessionResult> {
    const payload: MockPayload = {
      amountJpy: input.amountJpy,
      customerEmail: input.customerEmail,
      metadata: input.metadata,
      iat: Date.now(),
    };
    const body = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
    const sessionId = `cs_${body}.${sign(body)}`;
    // 疑似決済画面。実プロバイダのホスト型決済ページに相当する。
    const redirectUrl = `${input.returnUrl}?session=${encodeURIComponent(sessionId)}`;
    return { sessionId, redirectUrl };
  },

  async verifySession(sessionId: string): Promise<VerifiedSession | null> {
    if (!sessionId.startsWith("cs_")) return null;
    const raw = sessionId.slice(3);
    const dot = raw.lastIndexOf(".");
    if (dot <= 0) return null;

    const body = raw.slice(0, dot);
    const signature = raw.slice(dot + 1);
    if (!safeEqual(signature, sign(body))) return null;

    let payload: MockPayload;
    try {
      payload = JSON.parse(Buffer.from(body, "base64url").toString("utf8")) as MockPayload;
    } catch {
      return null;
    }

    if (!Number.isFinite(payload.iat) || Date.now() - payload.iat > SESSION_TTL_MS) {
      return { sessionId, state: "failed", amountJpy: payload.amountJpy, customerEmail: payload.customerEmail, metadata: payload.metadata };
    }

    // MOCKでは署名が正しい＝支払い済みとみなす。
    // 実プロバイダではここがAPI問い合わせになる（この関数の外は変わらない）。
    return {
      sessionId,
      state: "paid",
      amountJpy: payload.amountJpy,
      customerEmail: payload.customerEmail,
      metadata: payload.metadata,
    };
  },
};
