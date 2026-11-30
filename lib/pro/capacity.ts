// ============================================================
// 受注上限・販売可否の制御（§15）
//
// 「CEOがページを手で書き換えないと販売停止できない」状態を作らない。
// 販売可否は次の3つの掛け算で決まり、どれか1つでも false なら売らない:
//   1. 環境変数によるキルスイッチ（即時・デプロイ不要）
//   2. 進行中の受注件数 < 上限
//   3. 販売可能な入力形式が1つ以上ある（Supported Matrix 由来）
//
// 重要: ここは status（商品適合性）を一切見ない。
// 「A判定なのに今は買えない」を正しく表現するための分離（§3）。
// ============================================================
import { hasSellableInputFormat } from "./product";

/** 同時に進行できる受注数。初期は意図的に絞る（§15）。 */
export const MAX_CONCURRENT_ORDERS = Number(process.env.PRO_MAX_CONCURRENT_ORDERS ?? 2);

export type SalesMode = "open" | "paused" | "closed";

/**
 * 販売モード。Vercelの環境変数を変えるだけで即時に切り替わる。
 *   open   = 通常販売
 *   paused = 一時停止（再開予定あり。順番待ち登録は受け付ける）
 *   closed = 受付停止（再開未定）
 */
export function salesMode(): SalesMode {
  const raw = (process.env.PRO_SALES_MODE ?? "open").trim().toLowerCase();
  return raw === "paused" || raw === "closed" ? raw : "open";
}

export type BlockReason = "sales_paused" | "sales_closed" | "capacity_full" | "no_supported_format";

export interface SalesGate {
  /** 今この瞬間に購入手続きへ進めるか。 */
  purchaseEnabled: boolean;
  reason: BlockReason | null;
  /** 顧客に見せる説明。purchaseEnabled=true のときは null。 */
  message: string | null;
  /** 残り受注枠。表示すると希少性の演出になるため、0 のときだけUIで使う。 */
  remainingSlots: number;
  maxConcurrentOrders: number;
}

/**
 * 販売可否を判定する。
 * activeOrderCount は「制作が完了していない受注数」。呼び出し側が
 * ストアから取得して渡す（この関数自体はI/Oを持たず純粋に保つ）。
 */
export function evaluateSalesGate(activeOrderCount: number): SalesGate {
  const remainingSlots = Math.max(0, MAX_CONCURRENT_ORDERS - activeOrderCount);
  const base = { remainingSlots, maxConcurrentOrders: MAX_CONCURRENT_ORDERS };

  if (!hasSellableInputFormat()) {
    return {
      ...base,
      purchaseEnabled: false,
      reason: "no_supported_format",
      message: "現在、動作確認済みの入力形式がないため販売を停止しています。",
    };
  }

  const mode = salesMode();
  if (mode === "closed") {
    return {
      ...base,
      purchaseEnabled: false,
      reason: "sales_closed",
      message: "現在、新規のお申し込みを停止しています。再開時期は未定です。",
    };
  }
  if (mode === "paused") {
    return {
      ...base,
      purchaseEnabled: false,
      reason: "sales_paused",
      message: "現在、新規のお申し込みを一時停止しています。準備が整い次第、再開します。",
    };
  }

  if (remainingSlots <= 0) {
    return {
      ...base,
      purchaseEnabled: false,
      reason: "capacity_full",
      message:
        `品質を保つため、同時にお受けする件数を${MAX_CONCURRENT_ORDERS}件までに制限しています。` +
        "現在は上限に達しているため、次の受付開始までお待ちください。",
    };
  }

  return { ...base, purchaseEnabled: true, reason: null, message: null };
}
