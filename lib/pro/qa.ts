// ============================================================
// QA（§10）
//
// 中心にある考え方:
//   Development が「できました」と言ったことを PASS の根拠にしない。
//   PASS の根拠は次の2つだけ。
//     1. 各ケースについて「何を確認したか」が記録されていること
//     2. 顧客が Requirements で申告した Expected Result と、
//        実際の実行結果を独立に照合していること
//
// expected_vs_actual は他のケースと違い skip を許さない。
// 顧客の期待値と突き合わせていない納品を「QA PASS」と呼ばないため。
// ============================================================
import type { QaCaseId, QaCaseResult, QaOutcome, QaReport, StructuredRequirements } from "./types";

export interface QaCaseDefinition {
  id: QaCaseId;
  title: string;
  /** 何を確認するのか。QAレポートとして顧客へも提示する。 */
  description: string;
  /** skip を許さないケース。これが未実施ならPASSにならない。 */
  mandatory: boolean;
}

export const QA_CASES: QaCaseDefinition[] = [
  {
    id: "normal",
    title: "正常データ",
    description: "実際の形式のデータを処理し、集計表が仕様どおりに出力されること。",
    mandatory: true,
  },
  {
    id: "missing",
    title: "欠損データ",
    description: "必須項目が空欄の行が、合意したルールどおりに除外され、件数が報告されること。",
    mandatory: true,
  },
  {
    id: "duplicate",
    title: "重複データ",
    description: "合意した重複判定ルールで重複が検出され、件数が報告されること。",
    mandatory: true,
  },
  {
    id: "unsupported",
    title: "非対応ファイル",
    description: "対応していない形式のファイルを渡したとき、黙って無視せずエラーとして伝えること。",
    mandatory: true,
  },
  {
    id: "corrupt",
    title: "壊れたファイル",
    description: "CSVとして壊れているファイルで異常終了せず、内容が分かるメッセージを出すこと。",
    mandatory: true,
  },
  {
    id: "zero_rows",
    title: "0行データ",
    description: "見出しだけで明細が無いファイルで、0件として正しく扱われること。",
    mandatory: true,
  },
  {
    id: "large_rows",
    title: "上限行数",
    description: "合意した上限いっぱいの行数を、実用的な時間内で処理できること。",
    mandatory: true,
  },
  {
    id: "rerun",
    title: "再実行",
    description: "同じ入力をもう一度処理して、結果が1文字も変わらないこと（§11）。",
    mandatory: true,
  },
  {
    id: "expected_vs_actual",
    title: "期待値との照合",
    description:
      "お客様がご記入になった期待値と、ツールの実行結果を1件ずつ照合すること。ここだけは省略できない。",
    mandatory: true,
  },
  {
    id: "cross_order_leakage",
    title: "他のご注文との分離",
    description: "他のご注文のファイル・データへ到達できないことを確認すること。",
    mandatory: true,
  },
];

export function getQaCase(id: QaCaseId): QaCaseDefinition | undefined {
  return QA_CASES.find((c) => c.id === id);
}

/**
 * QAレポートを組み立てる。
 *
 * passed の条件:
 *   - すべての mandatory ケースに結果が記録されている
 *   - fail が1件も無い
 *   - mandatory ケースが skipped でない
 *
 * 「記録が無い＝PASS」にしないことが重要。
 * 未実施を黙って通す設計にすると、QAは形骸化する。
 */
export function buildQaReport(orderId: string, results: QaCaseResult[]): QaReport {
  const byId = new Map(results.map((r) => [r.caseId, r]));

  const passed = QA_CASES.every((def) => {
    const result = byId.get(def.id);
    if (!result) return false;
    if (result.outcome === "fail") return false;
    if (def.mandatory && result.outcome !== "pass") return false;
    return true;
  });

  return {
    orderId,
    cases: results,
    passed,
    completedAt: passed ? new Date().toISOString() : null,
  };
}

/** 未実施・失敗したケースの一覧。運用画面に「あと何が残っているか」を出す。 */
export function outstandingCases(report: QaReport | null): QaCaseDefinition[] {
  const byId = new Map((report?.cases ?? []).map((r) => [r.caseId, r]));
  return QA_CASES.filter((def) => {
    const result = byId.get(def.id);
    return !result || result.outcome === "fail" || (def.mandatory && result.outcome === "skipped");
  });
}

// ------------------------------------------------------------
// Expected vs Actual の照合
// ------------------------------------------------------------

export interface CriterionCheck {
  criterionId: string;
  description: string;
  expectedValue: string;
  actualValue: string;
  matched: boolean;
}

/**
 * 期待値と実測値を比較する。
 *
 * 数値として読める場合は数値で比較する。
 * 「1,234,560」と「1234560」を不一致として扱うと、照合作業が
 * 形式合わせの作業になり、本来見つけたい差異が埋もれるため。
 */
export function compareCriterion(expected: string, actual: string): boolean {
  const e = expected.trim();
  const a = actual.trim();
  if (e === a) return true;

  const toNumber = (v: string): number | null => {
    const cleaned = v.replace(/[¥￥,\s円]/g, "");
    if (cleaned === "" || !/^-?\d+(\.\d+)?$/.test(cleaned)) return null;
    return Number(cleaned);
  };

  const en = toNumber(e);
  const an = toNumber(a);
  if (en === null || an === null) return false;
  return en === an;
}

/** 全項目を照合する。actuals は criterionId → 実測値。 */
export function checkAcceptanceCriteria(
  structured: StructuredRequirements,
  actuals: Record<string, string>
): CriterionCheck[] {
  return structured.acceptanceCriteria.map((c) => {
    const actual = actuals[c.id] ?? "";
    return {
      criterionId: c.id,
      description: c.description,
      expectedValue: c.expectedValue,
      actualValue: actual,
      // 実測値が未入力なら不一致。空欄を「問題なし」と解釈しない。
      matched: actual.trim() !== "" && compareCriterion(c.expectedValue, actual),
    };
  });
}

/** 照合結果から expected_vs_actual ケースの結果を作る。 */
export function expectedVsActualResult(checks: CriterionCheck[]): QaCaseResult {
  const failed = checks.filter((c) => !c.matched);
  const outcome: QaOutcome = checks.length > 0 && failed.length === 0 ? "pass" : "fail";
  const detail =
    checks.length === 0
      ? "照合する期待値が登録されていません。"
      : failed.length === 0
        ? `お客様の期待値${checks.length}件すべてが実行結果と一致しました。`
        : `${checks.length}件中${failed.length}件が一致しませんでした（${failed.map((f) => f.criterionId).join(", ")}）。`;

  return { caseId: "expected_vs_actual", outcome, detail, ranAt: new Date().toISOString() };
}
