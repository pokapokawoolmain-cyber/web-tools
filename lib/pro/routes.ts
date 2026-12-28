// ============================================================
// Product #01 の画面かどうかの判定
//
// クライアント側（ThemeProvider / Header）から使うため、
// node 依存を持つモジュールを import しない。
//
// この判定に一致する画面は、サイト全体のテーマ設定にかかわらず
// 必ず白基調で表示する（CEO Product Direction）。
// ============================================================
import { PRO_BASE_PATH } from "./product";

/** 注文ページ。購入後の顧客が使う画面もすべて同じ Design Language に含める。 */
const ORDER_BASE_PATH = "/orders";

/**
 * 白基調を強制する画面か。
 *
 * 対象:
 *   /services/ec-csv-monthly-close 以下（商品ページ・診断・お申し込み）
 *   /orders 以下（注文・要件記入・仕様確認・納品）
 *
 * 対象外:
 *   /pro/ops（社内用。顧客体験ではないため既存テーマのまま）
 *   既存の無料ツール全ページ
 */
export function isProCustomerRoute(pathname: string | null | undefined): boolean {
  if (!pathname) return false;
  if (pathname.startsWith(`${PRO_BASE_PATH}/`) || pathname === PRO_BASE_PATH) return true;
  if (pathname.startsWith(`${ORDER_BASE_PATH}/`)) return true;
  return false;
}
