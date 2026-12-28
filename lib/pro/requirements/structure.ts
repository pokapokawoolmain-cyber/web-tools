// ============================================================
// 構造化仕様の生成（§6）
//
// フォームの回答 → Development がそのまま実装に使える仕様へ変換する。
// 「CEOが顧客フォームを読んでClaudeへ手で書き写す」工程を無くすのが目的。
//
// ここも deterministic。LLMを挟まない。
// 顧客が書いた自由記述はそのまま保持し、勝手に要約・解釈しない
// （要約で落ちた一文が、そのまま納品後のクレームになるため）。
// ============================================================
import { PRODUCT_VERSION } from "../product";
import { STANDARD_EXCLUDES } from "../product";
import type { RequirementsAnswers, StructuredRequirements } from "../types";
import { CRITERION_SEPARATOR, REQUIREMENTS_SCHEMA_VERSION, getField } from "./schema";

function str(answers: RequirementsAnswers, id: string): string {
  const v = answers[id];
  if (Array.isArray(v)) return v.join("、");
  return (v ?? "").toString().trim();
}

function num(answers: RequirementsAnswers, id: string): number {
  const n = Number(str(answers, id));
  return Number.isFinite(n) ? n : 0;
}

function list(answers: RequirementsAnswers, id: string): string[] {
  const v = answers[id];
  if (Array.isArray(v)) return v.map((s) => s.trim()).filter(Boolean);
  return splitJapaneseList(str(answers, id));
}

/** 「注文番号、店舗名」「注文番号,店舗名」の両方を配列にする。 */
function splitJapaneseList(value: string): string[] {
  return value
    .split(/[、,\n]/)
    .map((s) => s.trim())
    .filter(Boolean);
}

/** 選択値を人が読めるラベルへ戻す。仕様書は顧客も読むため値のままにしない。 */
function labelOf(fieldId: string, value: string): string {
  const field = getField(fieldId);
  const opt = field?.options?.find((o) => o.value === value);
  return opt?.label ?? value;
}

function labelsOf(fieldId: string, values: string[]): string[] {
  return values.map((v) => labelOf(fieldId, v));
}

/** 入力形式の選択値から、エンジンが必要とする文字コード指定へ変換する。 */
function encodingOf(inputFormat: string): string {
  switch (inputFormat) {
    case "csv_utf8":
      return "UTF-8";
    case "csv_cp932":
      return "Shift_JIS (CP932)";
    case "tsv":
      return "自動判定（タブ区切り）";
    default:
      // 「わからない」は自動判定。判定ロジックは engine/csv.ts detectEncoding。
      return "自動判定";
  }
}

/**
 * 正規化ルールを組み立てる。
 * ここは商品として常に適用する固定ルールと、顧客固有のルールの両方を含む。
 * 固定ルールも必ず書き出すのは、顧客が「何がされるのか」を確認できるようにするため。
 */
function normalizationRules(answers: RequirementsAnswers): string[] {
  const rules = [
    "全角の英数字・スペースを半角へそろえる",
    "項目の前後にある空白を取り除く",
    "日付を YYYY-MM-DD 形式へそろえる（2026/4/1・2026年4月1日・20260401 に対応）",
    "金額から通貨記号・カンマ・「円」を取り除いて数値にする（△・▲・括弧はマイナスとして扱う）",
  ];
  const required = list(answers, "required_columns");
  if (required.length > 0) {
    rules.push(`次の列が空欄の行は集計から除外する: ${required.join("、")}`);
  }
  return rules;
}

function duplicateRule(answers: RequirementsAnswers): string {
  const rule = str(answers, "duplicate_rule");
  const cols = list(answers, "duplicate_columns");
  switch (rule) {
    case "by_key":
      return `次の列の組み合わせが一致する行を重複とみなし、最初の1行だけを集計する: ${cols.join("、")}`;
    case "report_only":
      return "重複行を検出して件数を報告するが、集計からは除外しない";
    default:
      return "重複の検出は行わない";
  }
}

function missingRule(answers: RequirementsAnswers): string {
  const required = list(answers, "required_columns");
  if (required.length === 0) return "空欄による除外は行わない";
  return `次の列が空欄の行を欠損として集計から除外し、件数を報告する: ${required.join("、")}`;
}

function returnHandling(answers: RequirementsAnswers): string {
  return labelOf("return_handling", str(answers, "return_handling"));
}

/**
 * Expected Result を Acceptance Criteria へ変換する（§10）。
 * ここで採番したIDが、QAレポートとRevision申告の突き合わせキーになる。
 */
function acceptanceCriteria(answers: RequirementsAnswers): StructuredRequirements["acceptanceCriteria"] {
  const raw = answers["expected_results"];
  const items: { description: string; expectedValue: string }[] = [];

  if (Array.isArray(raw)) {
    // criteria 型は "説明<US>期待値" の組で送られてくる（UI側の実装と対応）。
    for (const entry of raw) {
      const [description, expectedValue] = String(entry).split(CRITERION_SEPARATOR);
      if (description?.trim()) {
        items.push({ description: description.trim(), expectedValue: (expectedValue ?? "").trim() });
      }
    }
  }

  return items.map((item, i) => ({
    id: `AC-${String(i + 1).padStart(2, "0")}`,
    description: item.description,
    expectedValue: item.expectedValue,
  }));
}

/**
 * 対象外事項。
 * 商品全体の対象外（固定）に加えて、この注文で特に確認された範囲外を足す。
 * ここに載っていない要望は後から「仕様変更」として扱われる（§13）。
 */
function outOfScope(answers: RequirementsAnswers): string[] {
  const items = [...STANDARD_EXCLUDES];
  if (str(answers, "duplicate_rule") === "none") {
    items.push("重複行の検出（今回は不要とご指定いただいています）");
  }
  if (str(answers, "return_handling") === "none") {
    items.push("返品・取消の処理（発生しないとご回答いただいています）");
  }
  return items;
}

export function buildStructuredRequirements(
  orderId: string,
  answers: RequirementsAnswers
): StructuredRequirements {
  const axes = Array.isArray(answers["aggregation_axes"]) ? answers["aggregation_axes"] : [];
  const measures = Array.isArray(answers["aggregation_measures"]) ? answers["aggregation_measures"] : [];

  return {
    orderId,
    productVersion: PRODUCT_VERSION,
    schemaVersion: REQUIREMENTS_SCHEMA_VERSION,
    generatedAt: new Date().toISOString(),

    input: {
      fileFormat: labelOf("input_format", str(answers, "input_format")),
      encoding: encodingOf(str(answers, "input_format")),
      fileCountMax: num(answers, "file_count_max"),
      rowCountMax: num(answers, "row_count_max"),
      columns: list(answers, "columns"),
      dateColumn: str(answers, "date_column"),
      amountColumn: str(answers, "amount_column"),
      notes: str(answers, "notes"),
    },

    process: {
      normalizationRules: normalizationRules(answers),
      duplicateRule: duplicateRule(answers),
      missingRule: missingRule(answers),
      targetStatuses: list(answers, "target_statuses"),
      returnHandling: returnHandling(answers),
      aggregationAxes: labelsOf("aggregation_axes", axes),
      aggregationMeasures: labelsOf("aggregation_measures", measures),
    },

    output: {
      format: labelOf("output_format", str(answers, "output_format")),
      // 顧客が書いた表の一覧は行単位でそのまま保持する（要約しない）。
      tables: str(answers, "output_tables").split("\n").map((l) => l.trim()).filter(Boolean),
      notes: str(answers, "aggregation_axis_columns"),
    },

    edgeCases: buildEdgeCases(answers),
    acceptanceCriteria: acceptanceCriteria(answers),

    supportedEnvironment: {
      os: labelOf("os", str(answers, "os")),
      browser: labelOf("browser", str(answers, "browser")),
    },

    outOfScope: outOfScope(answers),
  };
}

/**
 * 必ず確認するエッジケース。
 * 顧客が書いてくれた注意事項に加え、この商品で毎回問題になる箇所を
 * 定型で載せる（QAのケース設計とそのまま対応する）。
 */
function buildEdgeCases(answers: RequirementsAnswers): string[] {
  const cases = [
    "対象データが0行のファイルを読み込んだ場合",
    "列名が想定と異なる、または列が不足しているファイルを読み込んだ場合",
    "CSVとして壊れているファイル・別形式のファイルを読み込んだ場合",
    "同じファイルをもう一度処理した場合に、結果が変わらないこと",
    `上限（${num(answers, "file_count_max")}ファイル / ${num(answers, "row_count_max").toLocaleString("ja-JP")}行）いっぱいのデータを処理した場合`,
  ];
  const notes = str(answers, "notes");
  if (notes) cases.push(`お客様からのご申告: ${notes}`);
  return cases;
}
