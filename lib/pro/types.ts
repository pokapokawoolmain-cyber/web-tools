// ============================================================
// Order を中心としたドメイン型（§5 / §9）
//
// この型定義がストア実装（fs / Supabase）とAPIルートの共通契約になる。
// ストアを差し替えても、ここが変わらない限り画面は影響を受けない。
// ============================================================
import type { DiagnosisStatus } from "./diagnosis";

/**
 * 注文の状態（§9）。
 * 「顧客とAI Company双方が現在位置を理解できること」を優先し、
 * 内部都合の細かい状態は増やさない。13状態で打ち止め。
 */
export type OrderStatus =
  | "PAID"                  // 決済確認済み。まだ要件が出ていない
  | "REQUIREMENTS_PENDING"  // 要件フォームの案内済み・未提出
  | "REQUIREMENTS_SUBMITTED"// 要件提出済み。構造化待ち
  | "CONFIRMATION_PENDING"  // 構造化仕様を提示し、顧客の最終確認待ち
  | "CONFIRMED"             // 顧客が制作開始に同意した
  | "IN_PRODUCTION"         // 制作中
  | "QA"                    // QA中
  | "READY_FOR_DELIVERY"    // QA PASS。納品物の引き渡し準備完了
  | "DELIVERED"             // 納品済み
  | "REVISION_REQUESTED"    // バグ / 仕様変更の申告あり
  | "CLOSED"                // 完了
  | "CANCELLED"             // 制作前の取消
  | "REFUNDED";             // 返金済み

/** 顧客向けの状態表示。内部の細かさをそのまま見せない。 */
export const ORDER_STATUS_LABEL: Record<OrderStatus, string> = {
  PAID: "お支払い完了",
  REQUIREMENTS_PENDING: "内容のご記入をお待ちしています",
  REQUIREMENTS_SUBMITTED: "内容を確認しています",
  CONFIRMATION_PENDING: "仕様のご確認をお待ちしています",
  CONFIRMED: "制作の準備中",
  IN_PRODUCTION: "制作中",
  QA: "動作確認中",
  READY_FOR_DELIVERY: "納品の準備ができました",
  DELIVERED: "納品済み",
  REVISION_REQUESTED: "ご申告の内容を確認しています",
  CLOSED: "完了",
  CANCELLED: "キャンセル済み",
  REFUNDED: "返金済み",
};

/**
 * 制作枠を占有している状態（§15 の受注上限カウント対象）。
 * DELIVERED 以降は枠を解放する。REVISION_REQUESTED は制作リソースを
 * 消費するため意図的に占有扱いにしている。
 */
export const ACTIVE_ORDER_STATUSES: OrderStatus[] = [
  "PAID",
  "REQUIREMENTS_PENDING",
  "REQUIREMENTS_SUBMITTED",
  "CONFIRMATION_PENDING",
  "CONFIRMED",
  "IN_PRODUCTION",
  "QA",
  "READY_FOR_DELIVERY",
  "REVISION_REQUESTED",
];

/**
 * 状態遷移表。ここに無い遷移はストア層で拒否する。
 * 「QAを飛ばしてDELIVEREDにする」等をコードで不可能にするのが目的（§10）。
 */
export const ALLOWED_TRANSITIONS: Record<OrderStatus, OrderStatus[]> = {
  PAID: ["REQUIREMENTS_PENDING", "CANCELLED", "REFUNDED"],
  REQUIREMENTS_PENDING: ["REQUIREMENTS_SUBMITTED", "CANCELLED", "REFUNDED"],
  REQUIREMENTS_SUBMITTED: ["CONFIRMATION_PENDING", "REQUIREMENTS_PENDING", "CANCELLED", "REFUNDED"],
  CONFIRMATION_PENDING: ["CONFIRMED", "REQUIREMENTS_PENDING", "CANCELLED", "REFUNDED"],
  CONFIRMED: ["IN_PRODUCTION", "CANCELLED", "REFUNDED"],
  IN_PRODUCTION: ["QA", "CONFIRMED"],
  QA: ["READY_FOR_DELIVERY", "IN_PRODUCTION"],
  READY_FOR_DELIVERY: ["DELIVERED"],
  DELIVERED: ["REVISION_REQUESTED", "CLOSED"],
  REVISION_REQUESTED: ["IN_PRODUCTION", "DELIVERED", "CLOSED"],
  CLOSED: [],
  CANCELLED: [],
  REFUNDED: [],
};

export function canTransition(from: OrderStatus, to: OrderStatus): boolean {
  return ALLOWED_TRANSITIONS[from].includes(to);
}

// ------------------------------------------------------------
// 決済
// ------------------------------------------------------------

export type PaymentProviderId = "mock" | "stripe";
export type PaymentState = "pending" | "paid" | "failed" | "refunded";

export interface PaymentRecord {
  provider: PaymentProviderId;
  /** プロバイダ側のセッション識別子。 */
  sessionId: string;
  state: PaymentState;
  amountJpy: number;
  /** サーバー側で決済確認が取れた時刻。client redirect では絶対に埋めない（§4）。 */
  verifiedAt: string | null;
  /** テストモードで作られた注文か。本番集計から除外するために必須。 */
  testMode: boolean;
}

// ------------------------------------------------------------
// ファイル（§8）
// ------------------------------------------------------------

export type FileKind = "customer_input" | "customer_expected" | "delivery";

export interface StoredFile {
  id: string;
  orderId: string;
  kind: FileKind;
  /** 顧客が付けていた元のファイル名（表示用）。保存パスには使わない。 */
  originalName: string;
  /** 実際の保存キー。推測困難なIDのみで構成する。 */
  storageKey: string;
  sizeBytes: number;
  contentType: string;
  uploadedAt: string;
  /** 保持期限。過ぎたものは削除バッチの対象になる。 */
  expiresAt: string;
}

// ------------------------------------------------------------
// 要件 / 構造化仕様
// ------------------------------------------------------------

/** フォームの生回答。キーは requirements/schema.ts の FIELDS の id。 */
export type RequirementsAnswers = Record<string, string | string[]>;

export interface StructuredRequirements {
  orderId: string;
  productVersion: string;
  /** 構造化した時点のスキーマ版。後方互換の判断に使う。 */
  schemaVersion: string;
  generatedAt: string;
  input: {
    fileFormat: string;
    encoding: string;
    fileCountMax: number;
    rowCountMax: number;
    /** 顧客が申告した列名。正規化ルールの土台になる。 */
    columns: string[];
    dateColumn: string;
    amountColumn: string;
    notes: string;
  };
  process: {
    normalizationRules: string[];
    duplicateRule: string;
    missingRule: string;
    targetStatuses: string[];
    returnHandling: string;
    aggregationAxes: string[];
    aggregationMeasures: string[];
  };
  output: {
    format: string;
    tables: string[];
    notes: string;
  };
  edgeCases: string[];
  /** 顧客が「この数字になるはず」と申告した期待値。QAの独立照合に使う（§10）。 */
  acceptanceCriteria: {
    id: string;
    description: string;
    expectedValue: string;
  }[];
  supportedEnvironment: {
    os: string;
    browser: string;
  };
  /** 明示的に対象外として合意した内容。Revision判定の基準になる（§13）。 */
  outOfScope: string[];
}

// ------------------------------------------------------------
// QA（§10）
// ------------------------------------------------------------

export type QaCaseId =
  | "normal"
  | "missing"
  | "duplicate"
  | "unsupported"
  | "corrupt"
  | "zero_rows"
  | "large_rows"
  | "rerun"
  | "expected_vs_actual"
  | "cross_order_leakage";

export type QaOutcome = "pass" | "fail" | "skipped";

export interface QaCaseResult {
  caseId: QaCaseId;
  outcome: QaOutcome;
  /** 何を確認したか。「できました」だけでPASSにしないための記録（§10）。 */
  detail: string;
  ranAt: string;
}

export interface QaReport {
  orderId: string;
  cases: QaCaseResult[];
  /** 全ケースが pass（skipped を除く）のときのみ true。 */
  passed: boolean;
  completedAt: string | null;
}

// ------------------------------------------------------------
// 修正申告（§13）
// ------------------------------------------------------------

export type RevisionKind = "bug" | "spec_change" | "question";

export interface RevisionRequest {
  id: string;
  orderId: string;
  kind: RevisionKind;
  /** 顧客が「合意した仕様のどれを満たしていないか」を指した先。bugでは必須。 */
  acceptanceCriterionId: string | null;
  body: string;
  createdAt: string;
  resolvedAt: string | null;
}

// ------------------------------------------------------------
// データ削除依頼（§8 削除フロー）
//
// 「削除を実行する仕組み」ではなく「依頼を受け付けて記録する仕組み」。
// 実際の削除・保持期間・法的な期限は CEO / 法務の承認事項であり、
// ここで確定させない（依頼の受領と記録までを責務とする）。
// ------------------------------------------------------------

export interface DataDeletionRequest {
  /** 受付日時。顧客画面にもOps画面にも、この時刻を表示する。 */
  requestedAt: string;
  /** 顧客が任意で書ける補足。無ければ null。 */
  note: string | null;
}

// ------------------------------------------------------------
// Order 本体
// ------------------------------------------------------------

export interface Order {
  id: string;
  /** 顧客がURLで使う推測困難なトークン。id とは別物にして列挙を防ぐ（§8）。 */
  accessToken: string;
  productId: string;
  productVersion: string;
  status: OrderStatus;
  /** 購入時点の診断結果。後から「A判定で買ったはず」を検証できるようにする。 */
  diagnosisStatus: DiagnosisStatus;
  diagnosisRuleVersion: string;
  customerEmail: string;
  amountJpy: number;
  payment: PaymentRecord;
  requirements: RequirementsAnswers | null;
  structured: StructuredRequirements | null;
  /** 顧客が制作開始に同意した時刻（§7）。null のまま制作へ進めてはならない。 */
  confirmedAt: string | null;
  qa: QaReport | null;
  /** 顧客からのデータ削除依頼。未依頼なら null。 */
  deletionRequest: DataDeletionRequest | null;
  createdAt: string;
  updatedAt: string;
  /** 内部メモ。顧客には表示しない。 */
  internalNotes: string[];
}

/** 顧客に返してよい形へ落とす。payment.sessionId や internalNotes を漏らさない。 */
export interface CustomerFacingOrder {
  accessToken: string;
  status: OrderStatus;
  statusLabel: string;
  productVersion: string;
  amountJpy: number;
  testMode: boolean;
  createdAt: string;
  hasRequirements: boolean;
  hasStructured: boolean;
  confirmedAt: string | null;
  qaPassed: boolean | null;
}

export function toCustomerFacing(order: Order): CustomerFacingOrder {
  return {
    accessToken: order.accessToken,
    status: order.status,
    statusLabel: ORDER_STATUS_LABEL[order.status],
    productVersion: order.productVersion,
    amountJpy: order.amountJpy,
    testMode: order.payment.testMode,
    createdAt: order.createdAt,
    hasRequirements: order.requirements !== null,
    hasStructured: order.structured !== null,
    confirmedAt: order.confirmedAt,
    qaPassed: order.qa ? order.qa.passed : null,
  };
}
