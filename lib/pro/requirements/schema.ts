// ============================================================
// 要件フォームの定義（§5）
//
// 原則:
//   「何を作ればいいですか？」と丸投げしない。
//   可能な限り選択式にし、自由記述は「選択肢で表せないもの」だけに残す。
//
// このスキーマ1つから、フォームUI・バリデーション・構造化仕様の生成が
// すべて導出される。フォームに項目を足すときはここだけを触る。
// ============================================================
import { STANDARD_LIMITS } from "../product";

export const REQUIREMENTS_SCHEMA_VERSION = "req-v1";

export type FieldType = "single" | "multi" | "text" | "textarea" | "number" | "columns" | "criteria";

export interface FieldOption {
  value: string;
  label: string;
  hint?: string;
}

export interface RequirementsField {
  id: string;
  /** フォームの節。UIのステップ分割に使う。 */
  section: SectionId;
  label: string;
  type: FieldType;
  required: boolean;
  /** 選択式のときの候補。 */
  options?: FieldOption[];
  /** 入力欄の補足説明。専門用語を使わずに書く。 */
  help?: string;
  placeholder?: string;
  /** number 型の範囲。商品境界と一致させる。 */
  min?: number;
  max?: number;
}

export type SectionId = "environment" | "input" | "current_work" | "rules" | "output" | "verification";

export interface Section {
  id: SectionId;
  title: string;
  description: string;
}

/**
 * 6ステップ。1画面に全部出すと離脱するため節で区切るが、
 * 節を増やしすぎると「終わりが見えない」ので6が上限。
 */
export const SECTIONS: Section[] = [
  { id: "environment", title: "ご利用環境", description: "作ったツールを動かすパソコンの環境をお聞きします。" },
  { id: "input", title: "入力ファイル", description: "毎月あつかっているファイルについてお聞きします。" },
  { id: "current_work", title: "いまの作業", description: "現在どのように集計しているかをお聞きします。" },
  { id: "rules", title: "処理のルール", description: "重複や空欄、返品の扱いを決めます。ここが仕上がりを左右します。" },
  { id: "output", title: "ほしい集計表", description: "どんな表がほしいかをお聞きします。" },
  { id: "verification", title: "確認用の数字", description: "完成したツールが正しいかを確かめるための情報です。" },
];

export const FIELDS: RequirementsField[] = [
  // ---------- 環境 ----------
  {
    id: "os",
    section: "environment",
    label: "お使いのパソコン",
    type: "single",
    required: true,
    options: [
      { value: "windows", label: "Windows" },
      { value: "mac", label: "Mac" },
    ],
  },
  {
    id: "browser",
    section: "environment",
    label: "普段お使いのブラウザ",
    type: "single",
    required: true,
    options: [
      { value: "chrome", label: "Google Chrome" },
      { value: "edge", label: "Microsoft Edge" },
      { value: "other", label: "その他・わからない" },
    ],
    help: "納品するツールはブラウザで開いて使います。インストールは不要です。",
  },

  // ---------- 入力 ----------
  {
    id: "input_format",
    section: "input",
    label: "入力ファイルの形式",
    type: "single",
    required: true,
    options: [
      { value: "csv_utf8", label: "CSV（UTF-8）" },
      { value: "csv_cp932", label: "CSV（Shift_JIS）", hint: "Excelでそのまま開ける一般的なCSV" },
      { value: "csv_unknown", label: "CSV（文字コードはわからない）" },
      { value: "tsv", label: "タブ区切りテキスト" },
    ],
    help: "わからない場合は「文字コードはわからない」をお選びください。こちらで判定します。",
  },
  {
    id: "file_count_max",
    section: "input",
    label: "1回の集計であつかうファイル数（最大）",
    type: "number",
    required: true,
    min: 1,
    max: STANDARD_LIMITS.maxFiles,
    help: `標準の上限は${STANDARD_LIMITS.maxFiles}個です。`,
  },
  {
    id: "row_count_max",
    section: "input",
    label: "1回の集計での合計行数（最大の見込み）",
    type: "number",
    required: true,
    min: 1,
    max: STANDARD_LIMITS.maxRowsTotal,
    help: `標準の上限は${STANDARD_LIMITS.maxRowsTotal.toLocaleString("ja-JP")}行です。多めに見積もってご記入ください。`,
  },
  {
    id: "columns",
    section: "input",
    label: "ファイルの列名（見出し行）",
    type: "columns",
    required: true,
    help: "ファイルの1行目に並んでいる項目名を、左から順にご記入ください。サンプルファイルを添付いただければ自動で読み取ります。",
  },
  {
    id: "date_column",
    section: "input",
    label: "日付として使う列",
    type: "text",
    required: true,
    placeholder: "例: 売上日",
    help: "月次の集計はこの列を基準に行います。",
  },
  {
    id: "amount_column",
    section: "input",
    label: "金額として使う列",
    type: "text",
    required: true,
    placeholder: "例: 売上金額",
  },

  // ---------- いまの作業 ----------
  {
    id: "current_steps",
    section: "current_work",
    label: "いま毎月おこなっている手順",
    type: "textarea",
    required: true,
    placeholder:
      "例: 各店舗から届いたCSVをExcelで開いて1枚に貼り付け、日付の書式を直してからピボットテーブルを作っています。",
    help: "箇条書きでかまいません。この内容をそのまま自動化の対象にします。",
  },
  {
    id: "frequency",
    section: "current_work",
    label: "この作業をおこなう頻度",
    type: "single",
    required: true,
    options: [
      { value: "monthly", label: "月1回" },
      { value: "semimonthly", label: "月2回" },
      { value: "weekly", label: "週1回" },
      { value: "irregular", label: "不定期" },
    ],
  },

  // ---------- ルール ----------
  {
    id: "duplicate_rule",
    section: "rules",
    label: "重複の扱い",
    type: "single",
    required: true,
    options: [
      { value: "none", label: "重複の確認は不要" },
      { value: "by_key", label: "指定した列が同じなら重複とみなし、1件だけ残す" },
      { value: "report_only", label: "重複を報告してほしい（集計からは除外しない）" },
    ],
  },
  {
    id: "duplicate_columns",
    section: "rules",
    label: "重複の判定に使う列",
    type: "text",
    required: false,
    placeholder: "例: 注文番号",
    help: "上で「指定した列が同じなら重複」を選んだ場合のみご記入ください。複数ある場合は読点で区切ってください。",
  },
  {
    id: "required_columns",
    section: "rules",
    label: "空欄があってはいけない列",
    type: "text",
    required: false,
    placeholder: "例: 商品コード、店舗名",
    help: "ここに挙げた列が空欄の行は、集計から外して件数をご報告します。",
  },
  {
    id: "status_column",
    section: "rules",
    label: "ステータスが入っている列",
    type: "text",
    required: false,
    placeholder: "例: 注文ステータス",
    help: "キャンセルや返品の区別に使う列があればご記入ください。",
  },
  {
    id: "target_statuses",
    section: "rules",
    label: "集計の対象にするステータス",
    type: "text",
    required: false,
    placeholder: "例: 確定、発送済み",
    help: "この値の行だけを集計します。読点で区切ってください。",
  },
  {
    id: "return_handling",
    section: "rules",
    label: "返品・取消の扱い",
    type: "single",
    required: true,
    options: [
      { value: "exclude", label: "集計から除外する" },
      { value: "subtract", label: "マイナスとして差し引く" },
      { value: "separate", label: "別の表として分けて出す" },
      { value: "none", label: "返品・取消は発生しない" },
    ],
  },

  // ---------- 出力 ----------
  {
    id: "output_format",
    section: "output",
    label: "出力形式",
    type: "single",
    required: true,
    options: [{ value: "csv", label: "CSV（Excelでそのまま開けます）" }],
    help: "Launch時点で動作確認が取れている形式のみを選択肢にしています。",
  },
  {
    id: "aggregation_axes",
    section: "output",
    label: "集計したい軸（複数可）",
    type: "multi",
    required: true,
    options: [
      { value: "month", label: "月別" },
      { value: "store", label: "店舗・拠点別" },
      { value: "product", label: "商品別" },
      { value: "channel", label: "販売チャネル別" },
      { value: "person", label: "担当者別" },
      { value: "customer", label: "顧客別" },
      { value: "category", label: "分類・カテゴリ別" },
    ],
  },
  {
    id: "aggregation_axis_columns",
    section: "output",
    label: "集計軸に対応する列名",
    type: "text",
    required: true,
    placeholder: "例: 月別=売上日、店舗別=店舗名、商品別=商品名",
    help: "上で選んだ軸が、ファイルのどの列にあたるかをご記入ください。",
  },
  {
    id: "aggregation_measures",
    section: "output",
    label: "各表に出したい数値（複数可）",
    type: "multi",
    required: true,
    options: [
      { value: "sum_amount", label: "金額の合計" },
      { value: "count_rows", label: "件数" },
      { value: "sum_quantity", label: "数量の合計" },
      { value: "count_distinct", label: "種類数（重複を除いた数）" },
    ],
  },
  {
    id: "output_tables",
    section: "output",
    label: "ほしい集計表",
    type: "textarea",
    required: true,
    placeholder: "例:\n1. 店舗別の売上金額と件数\n2. 月別の売上金額\n3. 商品別の売上金額と数量",
    help: `標準では最大${STANDARD_LIMITS.maxOutputTables}種類までお作りします。`,
  },

  // ---------- 検証 ----------
  {
    id: "expected_results",
    section: "verification",
    label: "完成したツールで、この数字になるはず、という値",
    type: "criteria",
    required: true,
    help:
      "直近の月で、すでに手作業で出した数字があればご記入ください。ここに入れていただいた値と、ツールが出した値を1つずつ照合してご報告します。",
  },
  {
    id: "notes",
    section: "verification",
    label: "そのほか、注意すべきこと",
    type: "textarea",
    required: false,
    placeholder: "例: 3月だけ決算の関係で1行目に合計行が入ります。",
  },
];

export function fieldsOf(section: SectionId): RequirementsField[] {
  return FIELDS.filter((f) => f.section === section);
}

export function getField(id: string): RequirementsField | undefined {
  return FIELDS.find((f) => f.id === id);
}

/**
 * criteria 型フィールドの値は「説明<US>期待値」の1文字列として送られる。
 * 区切りに ASCII Unit Separator (U+001F) を使うのは、顧客が入力し得る
 * どの文字とも衝突しないため（読点やタブは説明文に現れる）。
 * フォームUIと構造化処理の両方がこの定数を参照する。
 */
export const CRITERION_SEPARATOR = "\u001f";

/**
 * Expected Result の1行。
 * 「合計売上が 1,234,560 円になるはず」のような、顧客が独立に持っている
 * 正解値。QAの照合対象になる（§10）。
 */
export interface ExpectedCriterion {
  description: string;
  expectedValue: string;
}

export interface ValidationIssue {
  fieldId: string;
  message: string;
}

/**
 * サーバー側バリデーション。
 * クライアント側のチェックは通過した前提にしない（フォームを経由せずに
 * APIを直接叩かれるため）。
 */
export function validateAnswers(answers: Record<string, unknown>): ValidationIssue[] {
  const issues: ValidationIssue[] = [];

  for (const field of FIELDS) {
    const raw = answers[field.id];

    const isEmpty =
      raw === undefined ||
      raw === null ||
      (typeof raw === "string" && raw.trim() === "") ||
      (Array.isArray(raw) && raw.length === 0);

    if (field.required && isEmpty) {
      issues.push({ fieldId: field.id, message: `「${field.label}」は必須です。` });
      continue;
    }
    if (isEmpty) continue;

    if (field.type === "number") {
      const n = Number(raw);
      if (!Number.isFinite(n)) {
        issues.push({ fieldId: field.id, message: `「${field.label}」は数値でご記入ください。` });
      } else if (field.min !== undefined && n < field.min) {
        issues.push({ fieldId: field.id, message: `「${field.label}」は${field.min}以上でご記入ください。` });
      } else if (field.max !== undefined && n > field.max) {
        // 上限超過は「対象外」ではなく「標準の範囲外」として扱う。
        // 購入済みの顧客をここで突き放さず、個別対応の案内へ回すため。
        issues.push({
          fieldId: field.id,
          message: `「${field.label}」が標準の上限（${field.max.toLocaleString("ja-JP")}）を超えています。個別のご相談が必要です。`,
        });
      }
    }

    if (field.type === "single" && field.options) {
      const allowed = field.options.map((o) => o.value);
      if (typeof raw !== "string" || !allowed.includes(raw)) {
        issues.push({ fieldId: field.id, message: `「${field.label}」の選択値が不正です。` });
      }
    }

    if (field.type === "multi" && field.options) {
      const allowed = field.options.map((o) => o.value);
      const values = Array.isArray(raw) ? raw : [raw];
      if (values.some((v) => typeof v !== "string" || !allowed.includes(v))) {
        issues.push({ fieldId: field.id, message: `「${field.label}」の選択値が不正です。` });
      }
    }

    // 自由記述の長さ上限。巨大なテキストでストアを膨らませない。
    if ((field.type === "text" || field.type === "textarea") && typeof raw === "string" && raw.length > 4000) {
      issues.push({ fieldId: field.id, message: `「${field.label}」が長すぎます（4000文字まで）。` });
    }
  }

  // --- 項目間の整合 ---
  if (answers["duplicate_rule"] === "by_key") {
    const cols = answers["duplicate_columns"];
    if (typeof cols !== "string" || cols.trim() === "") {
      issues.push({
        fieldId: "duplicate_columns",
        message: "重複の判定に使う列をご記入ください。",
      });
    }
  }

  const tables = answers["output_tables"];
  if (typeof tables === "string") {
    // 「最大3集計表」の商品境界をフォーム段階で守る。
    const lines = tables.split("\n").map((l) => l.trim()).filter(Boolean);
    if (lines.length > STANDARD_LIMITS.maxOutputTables) {
      issues.push({
        fieldId: "output_tables",
        message: `集計表は最大${STANDARD_LIMITS.maxOutputTables}種類までです（${lines.length}種類ご記入いただいています）。`,
      });
    }
  }

  return issues;
}
