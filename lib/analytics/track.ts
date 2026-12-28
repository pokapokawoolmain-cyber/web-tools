import { sendGAEvent } from "@next/third-parties/google";
import type {
  AnalyticsToolCategory,
  ProDiagnosisStatus,
  ProEventName,
  CompletionType,
  DeviceType,
  RevenueCtaPlacement,
  RevenueEntryPoint,
  RevenueEventName,
  RevenueProduct,
  ToolBoxEventName,
} from "./events";

// ============================================================
// Analytics 共通送信レイヤー。
//
// 各ツールはこの3関数だけを呼ぶ。GA4のAPIを直接触らない。
// 将来 GA4 以外の Analytics へ切り替える時は、このファイルの中身だけを
// 差し替えれば足りる（呼び出し側の signature は変えない）。
//
// Analytics 障害はツール本体の障害にしてはいけない
// （/Users/hiyu_mac/yoru/web/src/lib/activity.ts の recordActivity と同じ方針）。
// このファイルの公開関数は絶対に例外を投げない。
// ============================================================

/** ToolBoxJPには現状ログイン機構が無いため常に false。Workspace実装時にここ1箇所を差し替える。 */
const IS_LOGGED_IN = false;

function getDeviceType(): DeviceType {
  if (typeof navigator === "undefined") return "desktop";
  return /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent) ? "mobile" : "desktop";
}

function sendAnalyticsEvent(
  eventName: ToolBoxEventName | RevenueEventName | ProEventName,
  params: Record<string, unknown>
): void {
  try {
    if (typeof window === "undefined") return;
    sendGAEvent("event", eventName, {
      ...params,
      device_type: getDeviceType(),
      is_logged_in: IS_LOGGED_IN,
    });
  } catch (e) {
    console.warn(`[analytics] ${eventName} send failed:`, e instanceof Error ? e.message : e);
  }
}

interface ToolContext {
  toolId: string;
  toolCategory: AnalyticsToolCategory;
  toolName: string;
}

/**
 * ツールの処理開始を記録する。戻り値の時刻(ms)は tool_completed の
 * duration_ms 計算に使う。呼び出し側で1回の処理試行につき1回だけ呼ぶこと
 * （useEffectで状態変化を監視して発火せず、イベントハンドラ内で直接呼ぶ）。
 */
export function trackToolStarted(ctx: ToolContext): number {
  const startedAt = Date.now();
  sendAnalyticsEvent("tool_started", {
    tool_id: ctx.toolId,
    tool_category: ctx.toolCategory,
    tool_name: ctx.toolName,
  });
  return startedAt;
}

export interface ToolCompletedParams extends ToolContext {
  completionType: CompletionType;
  /** trackToolStarted() の戻り値との差分。計測できない場合は省略可。 */
  durationMs?: number | null;
  /** バッチ処理した件数。省略時は1。 */
  itemCount?: number;
}

/** ツールの処理完了を記録する。個人情報・ファイル名・入力内容は一切渡さないこと。 */
export function trackToolCompleted(params: ToolCompletedParams): void {
  sendAnalyticsEvent("tool_completed", {
    tool_id: params.toolId,
    tool_category: params.toolCategory,
    tool_name: params.toolName,
    completion_type: params.completionType,
    duration_ms: params.durationMs ?? null,
    item_count: params.itemCount ?? 1,
  });
}

export interface ToolFailedParams extends ToolContext {
  /** 失敗した処理段階（例: "merge" "convert" "print"）。エラーメッセージ本文は渡さない。 */
  errorStage?: string;
}

/** ツールの処理失敗を記録する。Error オブジェクトやメッセージ本文は受け取らない設計(PII/内部情報の混入を型で防ぐ)。 */
export function trackToolFailed(params: ToolFailedParams): void {
  sendAnalyticsEvent("tool_failed", {
    tool_id: params.toolId,
    tool_category: params.toolCategory,
    tool_name: params.toolName,
    error_stage: params.errorStage ?? null,
  });
}

// ============================================================
// Revenue Experiment（Image Pro / Seller 共通）
//
// Phase Revenue 0: 「どちらの商品仮説に本当にお金を払う可能性の高い
// ユーザーがいるか」を同一の計測基盤で比較するためのイベント群。
// ============================================================

export interface RevenueAttributionParams {
  entryPoint: RevenueEntryPoint;
  sourceDetail?: string | null;
  utmSource?: string | null;
  utmMedium?: string | null;
  utmCampaign?: string | null;
  referrerHost?: string | null;
}

/** LP表示時に1回呼ぶ。 */
export function trackRevenueLpView(product: RevenueProduct, attribution: RevenueAttributionParams): void {
  sendAnalyticsEvent("revenue_lp_view", {
    product,
    entry_point: attribution.entryPoint,
    source_detail: attribution.sourceDetail ?? null,
    utm_source: attribution.utmSource ?? null,
    utm_medium: attribution.utmMedium ?? null,
    utm_campaign: attribution.utmCampaign ?? null,
    referrer_host: attribution.referrerHost ?? null,
  });
}

interface RevenueCtaParams {
  product: RevenueProduct;
  placement: RevenueCtaPlacement;
  /** tool_banner の場合に発生元ツールID。lp_hero では省略。 */
  toolId?: string;
}

/** CTAがviewportに実際に入った瞬間に1回だけ呼ぶ（IntersectionObserver側で重複防止すること）。 */
export function trackRevenueCtaImpression(params: RevenueCtaParams): void {
  sendAnalyticsEvent("revenue_cta_impression", {
    product: params.product,
    placement: params.placement,
    tool_id: params.toolId ?? null,
  });
}

/** CTA押下時に呼ぶ。priceShownは実際に画面に表示していた金額（円）。 */
export function trackRevenueCtaClick(params: RevenueCtaParams & { priceShown: number | null }): void {
  sendAnalyticsEvent("revenue_cta_click", {
    product: params.product,
    placement: params.placement,
    tool_id: params.toolId ?? null,
    price_shown: params.priceShown,
  });
}

/** Waitlist（任意メール登録）送信時に呼ぶ。メールアドレス自体は絶対に渡さないこと。 */
export function trackRevenueWaitlistSubmit(product: RevenueProduct): void {
  sendAnalyticsEvent("revenue_waitlist_submit", { product });
}

// ============================================================
// Product #01（EC / CSV 月次締めオートパック）ファネル（§14）
//
// PIIを送らないことを型で担保する:
//   これらの関数はメールアドレス・注文トークン・ファイル名・列名を
//   受け取れない signature にしてある。呼び出し側が誤って渡せない。
// ============================================================

function sendProEvent(eventName: ProEventName, params: Record<string, unknown> = {}): void {
  sendAnalyticsEvent(eventName, { product_id: "csv_monthly", ...params });
}

/** 商品ページ表示。purchaseEnabled はその時点の販売可否（受注上限・停止を含む）。 */
export function trackProProductView(purchaseEnabled: boolean): void {
  sendProEvent("pro_product_view", { purchase_enabled: purchaseEnabled });
}

export function trackProDiagnosisStart(): void {
  sendProEvent("pro_diagnosis_start");
}

/**
 * 診断完了。
 * elapsedMs は実測の所要時間。「30秒診断」という表記を維持してよいかの
 * 判断材料であり、推測値を入れてはいけない（Chief Override ④）。
 */
export function trackProDiagnosisComplete(params: {
  status: ProDiagnosisStatus;
  elapsedMs: number;
  purchaseEnabled: boolean;
}): void {
  sendProEvent("pro_diagnosis_complete", {
    diagnosis_status: params.status,
    elapsed_ms: params.elapsedMs,
    purchase_enabled: params.purchaseEnabled,
  });
}

export function trackProDemoRun(demoId: string): void {
  sendProEvent("pro_demo_run", { demo_id: demoId });
}

export function trackProCheckoutStart(priceShown: number): void {
  sendProEvent("pro_checkout_start", { price_shown: priceShown });
}

/** サーバー側の決済確認が成立したあとにだけ呼ぶ（§4）。 */
export function trackProPurchaseSuccess(params: { amountJpy: number; testMode: boolean }): void {
  sendProEvent("pro_purchase_success", {
    price_shown: params.amountJpy,
    test_mode: params.testMode,
  });
}

export function trackProRequirementsStart(): void {
  sendProEvent("pro_requirements_start");
}

/** 件数のみ。フォームの回答内容そのものは絶対に送らない。 */
export function trackProRequirementsComplete(params: { fileCount: number; criteriaCount: number }): void {
  sendProEvent("pro_requirements_complete", {
    file_count: params.fileCount,
    criteria_count: params.criteriaCount,
  });
}

export function trackProCustomerConfirmed(): void {
  sendProEvent("pro_customer_confirmed");
}

export function trackProProductionStart(): void {
  sendProEvent("pro_production_start");
}

export function trackProQaPass(failedCaseCount: number): void {
  sendProEvent("pro_qa_pass", { failed_case_count: failedCaseCount });
}

/** leadTimeHours は決済確認から納品までの実測。納期表記の検証に使う。 */
export function trackProDeliveryComplete(leadTimeHours: number): void {
  sendProEvent("pro_delivery_complete", { lead_time_hours: Math.round(leadTimeHours) });
}

export function trackProRevisionRequested(kind: "bug" | "spec_change" | "question"): void {
  sendProEvent("pro_revision_requested", { revision_kind: kind });
}

export function trackProReorder(): void {
  sendProEvent("pro_reorder");
}
