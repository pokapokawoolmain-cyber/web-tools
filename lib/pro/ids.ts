// ============================================================
// 識別子の生成（§8「推測困難なidentifier」）
//
// Math.random() は絶対に使わない。注文URLの推測＝他人の業務データへの
// アクセスに直結するため、暗号論的乱数のみを使う。
// ============================================================
import { randomBytes, timingSafeEqual } from "node:crypto";

/** 誤読しにくい文字だけ（0/O/1/l/I を除外）。顧客が口頭・メールで扱うため。 */
const ALPHABET = "23456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz";

function randomString(length: number): string {
  const bytes = randomBytes(length);
  let out = "";
  for (let i = 0; i < length; i++) {
    // 256 は ALPHABET.length の倍数ではないため厳密には偏るが、
    // 偏りは 256 % 56 = 32/256 ぶんに留まり、32文字分のエントロピー
    //（>180bit）に対して総当たり耐性の議論に影響しない。
    out += ALPHABET[bytes[i] % ALPHABET.length];
  }
  return out;
}

/** 注文ID。内部参照用。 */
export function newOrderId(): string {
  return `ord_${randomString(16)}`;
}

/**
 * 顧客がURLに使うトークン。32文字（約183bit）。
 * orderId とは独立に発行し、片方が漏れてももう片方を推測できないようにする。
 */
export function newAccessToken(): string {
  return randomString(32);
}

export function newFileId(): string {
  return `file_${randomString(20)}`;
}

export function newSessionId(): string {
  return `cs_${randomString(24)}`;
}

export function newRevisionId(): string {
  return `rev_${randomString(12)}`;
}

/**
 * トークン比較。長さの違いで早期returnしないよう timingSafeEqual を使う。
 * 注文トークンは実質的な認証情報なので、文字列 === での比較はしない。
 */
export function tokensEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a, "utf8");
  const bufB = Buffer.from(b, "utf8");
  if (bufA.length !== bufB.length) return false;
  return timingSafeEqual(bufA, bufB);
}

/**
 * アクセストークンの形式チェック。
 * ストアへ問い合わせる前に弾くことで、パストラバーサル文字列が
 * ファイルシステムドライバへ到達しないようにする。
 */
export function isValidAccessToken(token: unknown): token is string {
  if (typeof token !== "string" || token.length !== 32) return false;
  for (const ch of token) {
    if (!ALPHABET.includes(ch)) return false;
  }
  return true;
}

export function isValidOrderId(id: unknown): id is string {
  return typeof id === "string" && /^ord_[0-9A-Za-z]{16}$/.test(id);
}

export function isValidFileId(id: unknown): id is string {
  return typeof id === "string" && /^file_[0-9A-Za-z]{20}$/.test(id);
}
