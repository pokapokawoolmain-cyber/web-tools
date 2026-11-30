// ============================================================
// 正規化（表記ゆれ・日付・金額）
//
// ここは「顧客ごとに一番差が出る」場所だが、ルール自体は共通化できる。
// 顧客専用ツールは、このルール集合の組み合わせを設定として持つだけにする。
//
// すべての関数は純粋関数。同じ入力からは必ず同じ出力になる（§11）。
// ============================================================

/**
 * 全角英数字・全角スペースを半角へ。
 * 日本語の業務データでは「ＡＢＣ－００１」と「ABC-001」が同じ商品を指すことが
 * 常態なので、集計キーを作る前に必ず通す。
 */
export function toHalfWidth(value: string): string {
  return value
    .replace(/[Ａ-Ｚａ-ｚ０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0))
    .replace(/　/g, " ");
}

/**
 * 集計キー用の正規化。
 * 前後空白を落とし、連続空白を1つにまとめ、全角を半角へ寄せる。
 * 大文字小文字は「あえて」畳まない（商品コードで意味が変わる例があるため）。
 */
export function normalizeKey(value: string): string {
  return toHalfWidth(value).trim().replace(/\s+/g, " ");
}

/**
 * 金額の正規化。
 * "¥1,234"、"1,234円"、"(1,234)"（会計表記の負数）、"△1,234"（日本の帳票の負数）
 * をすべて数値へ。解釈できない場合は null を返し、呼び出し側で欠損として扱う。
 */
export function parseAmount(raw: string): number | null {
  const s = toHalfWidth(raw).trim();
  if (s === "" || s === "-" || s === "—") return null;

  // 会計表記の括弧、および日本の帳票で使われる △ / ▲ は負数。
  let negative = false;
  let body = s;
  if (/^\(.*\)$/.test(body)) { negative = true; body = body.slice(1, -1); }
  if (/^[△▲]/.test(body)) { negative = true; body = body.slice(1); }
  if (/^-/.test(body)) { negative = true; body = body.slice(1); }

  body = body.replace(/[¥￥,\s]/g, "").replace(/円$/, "");
  if (body === "" || !/^\d+(\.\d+)?$/.test(body)) return null;

  const n = Number(body);
  if (!Number.isFinite(n)) return null;
  return negative ? -n : n;
}

/**
 * 日付の正規化。返すのは常に "YYYY-MM-DD"。
 *
 * 対応: 2026-01-05 / 2026/1/5 / 2026年1月5日 / 20260105 / 2026-01-05 10:30:00
 * 対応しない: "1/5/2026"（月日の順が国によって異なり、推測すると集計が静かに壊れる）
 *
 * Date コンストラクタは使わない。タイムゾーンで日付が1日ずれるため。
 */
export function parseDate(raw: string): string | null {
  const s = toHalfWidth(raw).trim();
  if (s === "") return null;

  // 時刻部分は日付の識別に不要なので落とす。
  const dateOnly = s.split(/[ T]/)[0];

  let y: number, m: number, d: number;

  const ymd = dateOnly.match(/^(\d{4})[-/年.](\d{1,2})[-/月.](\d{1,2})日?$/);
  const compact = dateOnly.match(/^(\d{4})(\d{2})(\d{2})$/);

  if (ymd) {
    y = Number(ymd[1]); m = Number(ymd[2]); d = Number(ymd[3]);
  } else if (compact) {
    y = Number(compact[1]); m = Number(compact[2]); d = Number(compact[3]);
  } else {
    return null;
  }

  // 実在しない日付（2月30日など）を静かに通さない。
  if (m < 1 || m > 12 || d < 1 || d > daysInMonth(y, m)) return null;

  return `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
}

function daysInMonth(year: number, month: number): number {
  const lengths = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  if (month === 2 && ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0)) return 29;
  return lengths[month - 1];
}

/** "YYYY-MM-DD" から "YYYY-MM" を取り出す（月次集計の軸）。 */
export function toMonth(isoDate: string): string {
  return isoDate.slice(0, 7);
}
