// ============================================================
// Stripe Webhook の署名検証（Stripe-Signature: t=...,v1=...）
// 仕様: 署名 = HMAC-SHA256(secret, "<t>.<本文>") の16進表記
// ============================================================
import { createHmac, timingSafeEqual } from "node:crypto";

/** 署名の時刻が古すぎる通知は拒否する（再送攻撃対策。Stripe の既定と同じ5分）。 */
const TOLERANCE_SECONDS = 300;

export function verifyStripeSignature(payload: string, header: string | null, secret: string, nowSeconds = Math.floor(Date.now() / 1000)): boolean {
  if (!header || !secret) return false;
  const parts = header.split(",").map((p) => p.trim().split("=") as [string, string]);
  const timestamp = Number(parts.find(([k]) => k === "t")?.[1]);
  const signatures = parts.filter(([k]) => k === "v1").map(([, v]) => v);
  if (!Number.isFinite(timestamp) || signatures.length === 0) return false;
  if (Math.abs(nowSeconds - timestamp) > TOLERANCE_SECONDS) return false;

  const expected = createHmac("sha256", secret).update(`${timestamp}.${payload}`).digest("hex");
  const expectedBuf = Buffer.from(expected);
  return signatures.some((sig) => {
    const buf = Buffer.from(sig);
    return buf.length === expectedBuf.length && timingSafeEqual(buf, expectedBuf);
  });
}
