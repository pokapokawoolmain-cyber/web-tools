// ============================================================
// Analytics Event Registry
//
// GA4へ送るイベント名をコンポーネントへ直書きしない。
// ここが唯一の正。イベントを増やす時はここに1エントリ足すだけでよい
// （akamaru CEO Dashboard の KPI Registry と同じ設計思想）。
//
// 「実装が伴わない先付けの定義は作らない」ため、実際に発火コードが
// 存在するイベントだけを登録する（download_completed / workspace_* 等の
// 将来イベントは、実装に着手する時にここへ1エントリ足す）。
// ============================================================

/** 分析用のツール分類。サイト表示用の category（data/tools.ts）とは別軸。 */
export type AnalyticsToolCategory = "pdf" | "image" | "estimate" | "invoice";
// 将来拡張例: | "workspace" | "document"（実装時に追加）

/**
 * 完了の検知方式。
 *   processed = コード自身が成功を確認した完了（try節の正常終了）
 *   print     = window.print() 呼び出しをもって推定した完了
 *               （印刷ダイアログの起動は検知できるが、実際に印刷/PDF保存
 *               されたか・キャンセルされたかはブラウザAPI上区別できない）
 */
export type CompletionType = "processed" | "print";

export type DeviceType = "mobile" | "desktop";

export type AnalyticsEventCategory = "engagement" | "conversion" | "error";

export type ToolBoxEventName = "tool_started" | "tool_completed" | "tool_failed";

// ============================================================
// Revenue Experiment（Phase Revenue 0）イベント
//
// Image Pro / Seller の2商品仮説を「同一の計測基盤・同一の評価基準」で
// 比較するための共通イベント群。プロダクト固有のイベント名を増やさず、
// 全て product パラメータで分岐させる（後から商品仮説が増えても
// イベント設計自体は変えなくてよいようにするため）。
// ============================================================

/** 検証対象の商品仮説。ここに増やすだけで新しいRevenue実験を追加できる。 */
export type RevenueProduct = "image_pro" | "seller";

/**
 * 流入の分類。
 *   note          = note記事経由（utm_source=note、またはreferrerがnote.com）
 *   internal_tool = ToolBoxJP内の既存ツールに置いた文脈CTA経由（?src=tool:<id>）
 *   organic       = 検索エンジンからの自然流入
 *   direct        = リンク先不明の直接アクセス（URL直打ち・ブックマーク等）
 *   other         = 上記以外（SNS等、今後utm運用が広がったら細分化する）
 */
export type RevenueEntryPoint = "note" | "internal_tool" | "organic" | "direct" | "other";

/**
 * CTAの設置場所。lp_hero/lp_footerは同一LP内の重複表示のため、
 * CTR計算時に合算しないこと（分母のimpressionもplacement別に出る）。
 */
export type RevenueCtaPlacement = "lp_hero" | "lp_footer" | "tool_banner";

export type RevenueEventName =
  | "revenue_lp_view"
  | "revenue_cta_impression"
  | "revenue_cta_click"
  | "revenue_waitlist_submit";

export interface EventDefinition {
  eventName: ToolBoxEventName | RevenueEventName | ProEventName;
  category: AnalyticsEventCategory;
  description: string;
  service: "toolbox";
  /** North Star（仕事完了件数）の算出対象に含めてよいイベントか。 */
  northStarEligible: boolean;
  /** イベント定義のバージョン。パラメータ構造を変える時にインクリメントする。 */
  version: number;
}

export const REVENUE_EVENT_REGISTRY: Record<RevenueEventName, EventDefinition> = {
  revenue_lp_view: {
    eventName: "revenue_lp_view",
    category: "engagement",
    description:
      "Revenue Experiment LP（Image Pro / Seller）の表示。product・entry_point・utm_*・referrerを付与する。",
    service: "toolbox",
    northStarEligible: false,
    version: 1,
  },
  revenue_cta_impression: {
    eventName: "revenue_cta_impression",
    category: "engagement",
    description:
      "ProへのCTAが画面内に実際に入った瞬間（IntersectionObserverで検知、1セッション1回）。placement='lp_hero'（LP本体）と'tool_banner'（既存ツール内バナー）を区別する。",
    service: "toolbox",
    northStarEligible: false,
    version: 1,
  },
  revenue_cta_click: {
    eventName: "revenue_cta_click",
    category: "conversion",
    description:
      "ProへのCTA押下。price_shownに表示価格を含める。GO/NO-GO判断の中心指標（CTA Impression比のCTR）。",
    service: "toolbox",
    northStarEligible: false,
    version: 1,
  },
  revenue_waitlist_submit: {
    eventName: "revenue_waitlist_submit",
    category: "conversion",
    description:
      "準備中表示後の任意Waitlist登録送信。メールアドレス自体はGA4へ送らない（PII混入防止）。",
    service: "toolbox",
    northStarEligible: false,
    version: 1,
  },
};

// ============================================================
// Product #01（EC / CSV 月次締めオートパック）ファネルイベント（§14）
//
// Revenue Experiment（image_pro / seller）とは別軸で定義する。
// あちらは「商品仮説の需要測定」、こちらは「実際に売って作って納品する
// ファネルの詰まりの特定」であり、混ぜると両方読めなくなるため。
//
// PII混入防止:
//   メールアドレス・注文トークン・CSVの中身・列名・ファイル名は
//   いずれのイベントにも含めない。送るのは分類値と件数だけ。
// ============================================================

/** 診断結果。A/B/C の分布がそのまま商品適合性の指標になる。 */
export type ProDiagnosisStatus = "A" | "B" | "C";

export type ProEventName =
  | "pro_product_view"
  | "pro_diagnosis_start"
  | "pro_diagnosis_complete"
  | "pro_demo_run"
  | "pro_checkout_start"
  | "pro_purchase_success"
  | "pro_requirements_start"
  | "pro_requirements_complete"
  | "pro_customer_confirmed"
  | "pro_production_start"
  | "pro_qa_pass"
  | "pro_delivery_complete"
  | "pro_revision_requested"
  | "pro_reorder";

export const PRO_EVENT_REGISTRY: Record<ProEventName, EventDefinition> = {
  pro_product_view: {
    eventName: "pro_product_view",
    category: "engagement",
    description: "Product #01 商品ページの表示。purchase_enabled（その時点で購入可能か）を付与する。",
    service: "toolbox",
    northStarEligible: false,
    version: 1,
  },
  pro_diagnosis_start: {
    eventName: "pro_diagnosis_start",
    category: "engagement",
    description: "診断の1問目を表示した時点。商品ページ表示比が、CTAの強さの指標になる。",
    service: "toolbox",
    northStarEligible: false,
    version: 1,
  },
  pro_diagnosis_complete: {
    eventName: "pro_diagnosis_complete",
    category: "conversion",
    description:
      "診断の判定表示。diagnosis_status(A/B/C)・elapsed_ms（実際の所要時間）を付与する。elapsed_msは「30秒診断」という表記が妥当かの実測に使う。",
    service: "toolbox",
    northStarEligible: false,
    version: 1,
  },
  pro_demo_run: {
    eventName: "pro_demo_run",
    category: "engagement",
    description: "商品ページ上のデモを実行した。demo_id を付与する。",
    service: "toolbox",
    northStarEligible: false,
    version: 1,
  },
  pro_checkout_start: {
    eventName: "pro_checkout_start",
    category: "conversion",
    description: "購入手続きの開始。price_shown を付与する。",
    service: "toolbox",
    northStarEligible: false,
    version: 1,
  },
  pro_purchase_success: {
    eventName: "pro_purchase_success",
    category: "conversion",
    description:
      "サーバー側で決済確認が取れ、注文が作成された。client redirect では発火させない（§4）。test_mode を必ず付与し、本番売上と分離できるようにする。",
    service: "toolbox",
    northStarEligible: false,
    version: 1,
  },
  pro_requirements_start: {
    eventName: "pro_requirements_start",
    category: "engagement",
    description: "要件フォームの表示。購入後の離脱がどこで起きるかの起点。",
    service: "toolbox",
    northStarEligible: false,
    version: 1,
  },
  pro_requirements_complete: {
    eventName: "pro_requirements_complete",
    category: "conversion",
    description:
      "要件フォームの提出完了。file_count（添付ファイル数）と criteria_count（期待値の件数）を付与する。中身は送らない。",
    service: "toolbox",
    northStarEligible: false,
    version: 1,
  },
  pro_customer_confirmed: {
    eventName: "pro_customer_confirmed",
    category: "conversion",
    description: "顧客が構造化仕様に同意し、制作開始を承認した（§7）。",
    service: "toolbox",
    northStarEligible: false,
    version: 1,
  },
  pro_production_start: {
    eventName: "pro_production_start",
    category: "engagement",
    description: "制作開始。運用側の操作で発火する。",
    service: "toolbox",
    northStarEligible: false,
    version: 1,
  },
  pro_qa_pass: {
    eventName: "pro_qa_pass",
    category: "engagement",
    description: "QAの全ケースがPASSした。failed_case_count を付与し、一発PASS率を見る。",
    service: "toolbox",
    northStarEligible: false,
    version: 1,
  },
  pro_delivery_complete: {
    eventName: "pro_delivery_complete",
    category: "conversion",
    description:
      "納品完了。lead_time_hours（決済からの経過時間）を付与し、「最短3〜5営業日」という表記の妥当性を実測で確認する。",
    service: "toolbox",
    northStarEligible: true,
    version: 1,
  },
  pro_revision_requested: {
    eventName: "pro_revision_requested",
    category: "engagement",
    description:
      "修正・不具合の申告。revision_kind(bug/spec_change/question)を付与する。bugの比率がQAの実効性の指標になる。",
    service: "toolbox",
    northStarEligible: false,
    version: 1,
  },
  pro_reorder: {
    eventName: "pro_reorder",
    category: "conversion",
    description: "既存顧客による2件目以降の購入。",
    service: "toolbox",
    northStarEligible: false,
    version: 1,
  },
};

export const EVENT_REGISTRY: Record<ToolBoxEventName, EventDefinition> = {
  tool_started: {
    eventName: "tool_started",
    category: "engagement",
    description:
      "ユーザーがツールの処理・生成を実際に開始した（ファイル選択後の実行ボタン押下、または印刷系ツールでは印刷ボタン押下）。",
    service: "toolbox",
    northStarEligible: false,
    version: 1,
  },
  tool_completed: {
    eventName: "tool_completed",
    category: "conversion",
    description:
      "ツールの処理が完了した。completion_type='print' の場合は印刷ダイアログの起動をもって推定した完了であり、実際の印刷/PDF保存の成否は検知できない。",
    service: "toolbox",
    northStarEligible: true,
    version: 1,
  },
  tool_failed: {
    eventName: "tool_failed",
    category: "error",
    description: "ツールの処理が失敗した。エラーメッセージ本文・ファイル名は一切含めない。",
    service: "toolbox",
    northStarEligible: false,
    version: 1,
  },
};

export const ALL_EVENTS: EventDefinition[] = [
  ...Object.values(EVENT_REGISTRY),
  ...Object.values(REVENUE_EVENT_REGISTRY),
  ...Object.values(PRO_EVENT_REGISTRY),
];
