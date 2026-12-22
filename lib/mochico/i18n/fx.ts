// ============================================================
// 円 → 現地通貨の「目安」（共有ページ・各国版記事）
//   * 価格は円が正。換算は参考として小さく併記するだけ（日本語では出さない）
//   * レート: ExchangeRate-API の無料版（https://open.er-api.com/v6/latest/JPY・キー不要・1日1回更新）
//     利用条件として出典リンク（https://www.exchangerate-api.com）を表示する
//   * サーバーで取得し、12時間キャッシュ（Next の fetch revalidate）。失敗したら換算を出さず円だけ
//   * 送るのは固定の URL だけ（ユーザー・リストの情報は送らない）
// ============================================================
import type { Locale } from "./locales";

type Code = "USD" | "TWD" | "KRW";
export const FX_CURRENCY: Partial<Record<Locale, { code: Code; intl: string }>> = {
  en: { code: "USD", intl: "en-US" },
  "zh-TW": { code: "TWD", intl: "zh-TW" },
  ko: { code: "KRW", intl: "ko-KR" },
};

export interface FxInfo {
  code: Code;
  intl: string;
  /** 1円あたり */
  perYen: number;
  /** レートの更新日（YYYY-MM-DD・UTC） */
  date: string;
}

export const FX_SOURCE_URL = "https://www.exchangerate-api.com";
const FX_URL = "https://open.er-api.com/v6/latest/JPY";
const SYMBOL: Record<Code, string> = { USD: "US$", TWD: "NT$", KRW: "₩" };

export async function getFx(l: Locale): Promise<FxInfo | null> {
  const cur = FX_CURRENCY[l];
  if (!cur) return null;
  try {
    const res = await fetch(FX_URL, { next: { revalidate: 43200 }, signal: AbortSignal.timeout(3000) });
    if (!res.ok) return null;
    const j = (await res.json()) as { result?: string; rates?: Record<string, number>; time_last_update_unix?: number };
    const rate = j.rates?.[cur.code];
    if (j.result !== "success" || typeof rate !== "number" || !(rate > 0) || !j.time_last_update_unix) return null;
    return { code: cur.code, intl: cur.intl, perYen: rate, date: new Date(j.time_last_update_unix * 1000).toISOString().slice(0, 10) };
  } catch {
    return null;
  }
}

/** 円 → 「US$35」「NT$1,120」「₩50,240」（四捨五入。USD は 10 未満なら小数1桁まで） */
export function formatFx(yen: number, fx: FxInfo): string {
  const v = yen * fx.perYen;
  const digits = fx.code === "USD" && v < 10 ? 1 : 0;
  return `${SYMBOL[fx.code]}${v.toLocaleString(fx.intl, { maximumFractionDigits: digits })}`;
}

/** 換算の基準「¥1,000 = US$6.4」 */
export function fxRateLabel(fx: FxInfo): string {
  const n = (1000 * fx.perYen).toLocaleString(fx.intl, { maximumFractionDigits: fx.code === "KRW" ? 0 : 1 });
  return `¥1,000 = ${SYMBOL[fx.code]}${n}`;
}
