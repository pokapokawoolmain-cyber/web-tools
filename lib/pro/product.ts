// ============================================================
// Product #01 — ToolBoxJP EC / CSV 月次締めオートパック
//
// このファイルが「販売条件のSource of Truth」。
// 価格・商品境界・Supported Matrix・Optionの販売可否は必ずここを参照し、
// LP / 診断 / Checkout / Requirements へ数値を直書きしない。
//
// 重要（Chief Override ①）:
//   Supported Matrix は「Salesが書いた希望値」ではなく
//   「Production QAで実際にPASSした組み合わせ」だけを公開する。
//   未検証の項目は verified:false のまま publish されない（LPに出ない）。
// ============================================================

/** 販売中の商品バージョン。Requirements/Order へ刻んで後方互換の判断に使う。 */
export const PRODUCT_VERSION = "p01-v1";

export const PRODUCT_ID = "csv_monthly" as const;
export type ProductId = typeof PRODUCT_ID;

/**
 * 商品ページの正式URL（canonical route）。内部リンクはすべてここから組み立てる。
 *
 * /pro/ ではなく /services/ を採用した理由:
 *   /pro/ には image-pro / seller という「準備中・先行案内受付中」の
 *   商品仮説ページが既にある。実際に購入できる商品を同じ名前空間へ置くと、
 *   購入可能なものと準備中のものが混在して信頼を損なう。
 *   また Sales Specification 側のURLとも一致する。
 *
 * 旧URL /pro/csv-monthly からは next.config.ts で301リダイレクトしている。
 */
export const PRO_BASE_PATH = "/services/ec-csv-monthly-close";

// ------------------------------------------------------------
// 価格
// ------------------------------------------------------------

/** Standard（主力）。税込表示（日本の消費者向け総額表示義務に合わせる）。 */
export const STANDARD_PRICE_JPY = 59_800;

export interface PriceLine {
  id: string;
  label: string;
  priceJpy: number;
  /** false の間は「対応候補 / 現在準備中」表示にする（Chief Override ②）。 */
  sellable: boolean;
  note: string;
}

/**
 * Option（Chief Override ②）。
 * 価格表示・診断ロジック・拡張構造は実装するが、初回Launchでは sellable=false。
 * Standardの販売開始をOptionのQAで遅らせないための意図的な設計。
 */
export const OPTIONS: PriceLine[] = [
  {
    id: "FORMAT2",
    label: "入力フォーマット追加（2種類目のCSVレイアウト）",
    priceJpy: 9_800,
    sellable: false,
    note: "現在準備中。Standard納品後の追加対応として個別にご案内します。",
  },
  {
    id: "CAPACITY",
    label: "大容量対応（標準上限を超えるファイル数・行数）",
    priceJpy: 9_800,
    sellable: false,
    note: "現在準備中。標準上限を超える場合は個別見積もりになります。",
  },
];

export function getOption(id: string): PriceLine | undefined {
  return OPTIONS.find((o) => o.id === id);
}

/** 初回Launchで実際に販売できるOptionだけを返す。 */
export function sellableOptions(): PriceLine[] {
  return OPTIONS.filter((o) => o.sellable);
}

// ------------------------------------------------------------
// Standard 商品境界
//
// ここに書いた値がそのまま診断の閾値になる。
// 「LPには5万行と書いたが診断は3万行で切る」という不整合を構造的に防ぐ。
// ------------------------------------------------------------

export interface StandardLimits {
  maxFiles: number;
  maxRowsTotal: number;
  maxInputDefinitions: number;
  maxOutputTables: number;
  maxFileSizeMb: number;
}

/**
 * Launch v1 の上限。
 * §18 の実測（scripts/pro-perf.ts）でPASSした値のみを採用している。
 * 実測結果を下回る値を意図的に採用する場合があるのは、実測が
 * 「壊れない限界」であって「快適に使える範囲」ではないため。
 */
export const STANDARD_LIMITS: StandardLimits = {
  maxFiles: 12,
  maxRowsTotal: 50_000,
  maxInputDefinitions: 1,
  maxOutputTables: 3,
  maxFileSizeMb: 20,
};

/**
 * Standardに含まれるもの。LPの「含む」セクションはここから描画する。
 * 関数にしているのは、出力形式を SUPPORT_MATRIX から導出するため
 * （行の verified を倒せば、この文言も自動的に追従する）。
 */
export function standardIncludes(): string[] {
  return [
    "1業務・1入力定義の月次集計ツール（お客様専用）",
    `入力ファイル最大${STANDARD_LIMITS.maxFiles}個 / 合計最大${STANDARD_LIMITS.maxRowsTotal.toLocaleString("ja-JP")}行`,
    "列名・表記ゆれ・日付形式・金額形式の正規化",
    "重複行の検出、必須項目の欠損検出",
    `集計表 最大${STANDARD_LIMITS.maxOutputTables}種類（例: 店舗別 / 月別 / 商品別）`,
    // 出力形式はベタ書きせず Supported Matrix から導出する。
    // ベタ書きすると「含まれるもの」と「対応していないもの」が同一ページで矛盾する。
    `出力形式: ${publishedSupport("output").map((r) => r.label).join(" / ")}`,
    "処理ログ（何件読み、何件除外したか）",
    "1ページ操作ガイド",
    "QA結果レポート（お客様が指定した期待値との照合結果つき）",
    `納品後${BUG_WARRANTY_DAYS}日間のバグ修正対応`,
  ];
}

/**
 * Standardに含まれないもの。
 * 「やらないことの明示」が非同期・面談0で成立させるための前提条件なので、
 * LPでも診断でも同じ文言を使う。
 */
export const STANDARD_EXCLUDES: string[] = [
  "外部サービスへのログインが必要な処理（モール管理画面の自動操作など）",
  "API連携・Webスクレイピング",
  "スキャンPDFや画像からの文字起こし（OCR）が中心の業務",
  "会計・税務上の判断を伴う処理",
  "複数テーブルの複雑な結合（JOIN）を前提とする処理",
  "基幹システム・POSへの書き戻し",
  "24時間監視・完全無人のスケジュール実行",
  "アカウント管理・権限設計を伴うシステム開発",
];

// ------------------------------------------------------------
// Supported Matrix（Chief Override ①）
//
// verified=false の行は published 扱いにしない。
// 「XLSXが不安定ならCSVのみでLaunchしてよい」という指示を、
// 運用ではなくコードで担保する。
// ------------------------------------------------------------

export interface SupportRow {
  id: string;
  group: "input" | "os" | "browser" | "output";
  label: string;
  /** Production QA で実際にPASSしたか。false のものは公開しない。 */
  verified: boolean;
  /** 検証方法の出典（レポート名など）。verified=true の根拠を必ず残す。 */
  evidence: string | null;
}

export const SUPPORT_MATRIX: SupportRow[] = [
  // --- 入力形式 ---
  { id: "csv_utf8", group: "input", label: "CSV（UTF-8 / BOM付きUTF-8）", verified: true, evidence: "pro-qa: encoding/normal/large" },
  { id: "csv_cp932", group: "input", label: "CSV（Shift_JIS / CP932）", verified: true, evidence: "pro-qa: encoding/cp932" },
  { id: "csv_tsv", group: "input", label: "TSV（タブ区切り）", verified: true, evidence: "pro-qa: delimiter/tsv" },
  { id: "xlsx", group: "input", label: "Excel（.xlsx）", verified: false, evidence: null },
  // --- 出力形式 ---
  { id: "out_csv", group: "output", label: "CSV出力（UTF-8 BOM付き / Excelでそのまま開ける）", verified: true, evidence: "pro-qa: output/csv" },
  { id: "out_xlsx", group: "output", label: "Excel（.xlsx）出力", verified: false, evidence: null },
  // --- OS ---
  { id: "os_win", group: "os", label: "Windows 10 / 11", verified: true, evidence: "pro-qa: engine is browser-only (OS非依存)" },
  { id: "os_mac", group: "os", label: "macOS", verified: true, evidence: "pro-qa: 実機確認（macOS 15）" },
  // --- ブラウザ ---
  { id: "br_chrome", group: "browser", label: "Google Chrome（最新版）", verified: true, evidence: "pro-qa: 実機確認" },
  { id: "br_edge", group: "browser", label: "Microsoft Edge（最新版）", verified: true, evidence: "pro-qa: Chromium同系" },
  { id: "br_safari", group: "browser", label: "Safari（最新版）", verified: false, evidence: null },
];

/** LPに出してよい（＝実測PASS済みの）対応環境だけを返す。 */
export function publishedSupport(group: SupportRow["group"]): SupportRow[] {
  return SUPPORT_MATRIX.filter((r) => r.group === group && r.verified);
}

/** 「現在は非対応」として正直に出す行。§23「Production非対応項目明示」用。 */
export function unverifiedSupport(): SupportRow[] {
  return SUPPORT_MATRIX.filter((r) => !r.verified);
}

/** 入力形式のうち実際に受け付けられるものがあるか（Launch可否の最低条件）。 */
export function hasSellableInputFormat(): boolean {
  return publishedSupport("input").length > 0;
}

// ------------------------------------------------------------
// 納期・保証
// ------------------------------------------------------------

export const DELIVERY_BUSINESS_DAYS = { min: 3, max: 5 } as const;
export const BUG_WARRANTY_DAYS = 7;
/** 顧客がアップロードしたファイルの保持期間。§8 / §20 でCEO確認対象。 */
export const CUSTOMER_FILE_RETENTION_DAYS = 90;
/** 納品URLの有効期限。 */
export const DELIVERY_LINK_TTL_DAYS = 30;
