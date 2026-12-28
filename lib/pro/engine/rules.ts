// ============================================================
// 処理ルール定義
//
// 顧客専用ツールの中身は、結局この設定オブジェクト1つに落ちる。
// Requirements（顧客の回答）→ ProcessingRules への変換ができれば、
// 制作は「設定を書く」作業になり、案件ごとにロジックを書き下ろさずに済む。
// ============================================================

export type MeasureKind = "sum" | "count" | "count_distinct";

export interface Measure {
  id: string;
  label: string;
  kind: MeasureKind;
  /** kind="count" では不要。 */
  column?: string;
}

export interface AggregationTable {
  id: string;
  title: string;
  /** 集計軸。列名（ヘッダー表記）で指定する。"__month__" は日付列から導出した月。 */
  groupBy: string[];
  measures: Measure[];
}

/** 日付列から導出する仮想列。groupBy にこの名前を書くと月次集計になる。 */
export const MONTH_COLUMN = "__month__";

export interface ProcessingRules {
  /** 日付として解釈する列。月次集計と期間フィルタの基準。 */
  dateColumn: string;
  /** 金額として解釈する列。 */
  amountColumn: string;

  /**
   * 重複判定に使う列の組。空配列なら重複検出を行わない。
   * 「何をもって同じ行とみなすか」は顧客ごとに違うため、必ず明示させる（§5）。
   */
  duplicateKeyColumns: string[];

  /** 空欄なら「欠損」として集計から除外する列。 */
  requiredColumns: string[];

  /** ステータス列による絞り込み。返品・キャンセルの扱いをここで表現する。 */
  statusColumn?: string;
  /** 指定時、この値だけを集計対象にする。 */
  includeStatuses?: string[];
  /** 指定時、この値を集計から外す（返品・取消など）。 */
  excludeStatuses?: string[];

  /** 出力する集計表（最大3種類）。 */
  tables: AggregationTable[];
}
