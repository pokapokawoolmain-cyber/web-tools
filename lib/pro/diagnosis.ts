// ============================================================
// 購入前診断（§3）
//
// 設計方針:
//  1) 判定は 100% deterministic。LLMを一切呼ばない。
//     価格と受付可否がプロンプト次第で変わる状態を作らないため。
//  2) status（商品適合性）と purchaseEnabled（今この瞬間に売れるか）を
//     完全に分離する。status=A でも受注上限・メンテナンスで
//     purchaseEnabled=false になり得る。
//  3) 判定理由を必ず日本語で返す。「なぜCなのか」を顧客に説明できないと
//     面談0での納得が成立しない。
// ============================================================
import {
  STANDARD_LIMITS,
  STANDARD_PRICE_JPY,
  getOption,
  publishedSupport,
} from "./product";

export type DiagnosisStatus = "A" | "B" | "C";

export type QuestionId =
  | "input_format"
  | "format_stability"
  | "file_count"
  | "row_count"
  | "operations"
  | "external_access"
  | "output_format"
  | "environment";

export interface DiagnosisChoice {
  value: string;
  label: string;
  /** 補足。選択肢の意味が曖昧なときだけ付ける。 */
  hint?: string;
}

export interface DiagnosisQuestion {
  id: QuestionId;
  question: string;
  /** 複数選択か。operations のみ true。 */
  multi: boolean;
  choices: DiagnosisChoice[];
}

/**
 * 設問は8問。増やすと完了率が落ちるため、判定に実際に使う軸だけに絞る。
 * 「この設問の答えが A/B/C のどれかを動かすか」を基準に取捨選択している。
 */
export const QUESTIONS: DiagnosisQuestion[] = [
  {
    id: "input_format",
    question: "毎月あつかうファイルの形式を教えてください",
    multi: false,
    choices: [
      { value: "csv", label: "CSV（モールや管理画面からダウンロードしたもの）" },
      { value: "excel", label: "Excel（.xlsx / .xls）" },
      { value: "gsheet", label: "Googleスプレッドシート" },
      { value: "paper_pdf", label: "紙・スキャンPDF・画像", hint: "文字起こし（OCR）が必要なもの" },
    ],
  },
  {
    id: "format_stability",
    question: "そのファイルの列（項目）の並びは、毎月ほぼ同じですか？",
    multi: false,
    choices: [
      { value: "same", label: "ほぼ毎月同じ" },
      { value: "mostly", label: "だいたい同じだが、たまに列が増減する" },
      { value: "varies", label: "毎回バラバラ" },
    ],
  },
  {
    id: "file_count",
    question: "1か月ぶんの集計で、何個のファイルをあつかいますか？",
    multi: false,
    choices: [
      { value: "le12", label: `1〜${STANDARD_LIMITS.maxFiles}個` },
      { value: "le30", label: `${STANDARD_LIMITS.maxFiles + 1}〜30個` },
      { value: "gt30", label: "31個以上" },
    ],
  },
  {
    id: "row_count",
    question: "1か月ぶんの合計で、だいたい何行ありますか？",
    multi: false,
    choices: [
      { value: "le50k", label: "5万行くらいまで", hint: "注文明細なら月5万件程度まで" },
      { value: "le200k", label: "5万〜20万行" },
      { value: "gt200k", label: "20万行以上" },
    ],
  },
  {
    id: "operations",
    question: "いま毎月おこなっている作業を選んでください（複数可）",
    multi: true,
    choices: [
      { value: "aggregate", label: "合計・件数の集計（店舗別・月別・商品別など）" },
      { value: "normalize", label: "表記ゆれ・列名・日付や金額の形式をそろえる" },
      { value: "dedupe", label: "重複した行をさがす" },
      { value: "missing", label: "空欄・抜けをさがす" },
      { value: "merge", label: "複数ファイルを1つにまとめる" },
      { value: "complex_join", label: "別の表と突き合わせて項目を引いてくる", hint: "マスタ表との複雑な結合" },
      { value: "writeback", label: "集計結果を基幹システム・POSへ登録する" },
    ],
  },
  {
    id: "external_access",
    question: "その作業に、外部サービスへのログインやAPI連携は必要ですか？",
    multi: false,
    choices: [
      { value: "no", label: "不要（手元にダウンロード済みのファイルだけで完結する）" },
      { value: "yes", label: "必要（管理画面へのログインやAPI取得が前提）" },
    ],
  },
  {
    id: "output_format",
    question: "集計結果は、どの形で受け取りたいですか？",
    multi: false,
    choices: [
      { value: "csv", label: "CSV" },
      { value: "excel", label: "Excel（.xlsx）" },
      { value: "gsheet", label: "Googleスプレッドシート" },
      { value: "pdf", label: "PDFレポート" },
    ],
  },
  {
    id: "environment",
    question: "普段お使いのパソコンはどちらですか？",
    multi: false,
    choices: [
      { value: "windows", label: "Windows" },
      { value: "mac", label: "Mac" },
      { value: "other", label: "どちらでもない / わからない" },
    ],
  },
];

/** 回答。multi の設問だけ string[]、それ以外は string。 */
export type DiagnosisAnswers = Partial<Record<QuestionId, string | string[]>>;

export interface DiagnosisReason {
  /** どの設問が理由か。UIで該当設問へ戻すリンクに使う。 */
  questionId: QuestionId;
  message: string;
}

export interface DiagnosisResult {
  status: DiagnosisStatus;
  /** 顧客に見せる一行の結論。 */
  headline: string;
  /** A のとき提示する金額。B/C では null（勝手な自動見積もりを出さない）。 */
  priceJpy: number | null;
  /** B のときに必要になる可能性があるOption ID。Launch時点では販売停止中。 */
  suggestedOptionIds: string[];
  /** 判定根拠。A のときは「対応できる理由」ではなく注意点を返す。 */
  reasons: DiagnosisReason[];
  /** 診断の再現性チェック用。同じ回答なら必ず同じ値になる。 */
  ruleVersion: string;
}

export const DIAGNOSIS_RULE_VERSION = "dx-v1";

function toArray(v: string | string[] | undefined): string[] {
  if (v === undefined) return [];
  return Array.isArray(v) ? v : [v];
}

function has(answers: DiagnosisAnswers, id: QuestionId, value: string): boolean {
  return toArray(answers[id]).includes(value);
}

/** 入力形式がLaunch時点で実際に検証済みかどうか（Supported Matrix と接続）。 */
function isInputVerified(formatValue: string): boolean {
  const verifiedIds = publishedSupport("input").map((r) => r.id);
  if (formatValue === "csv") return verifiedIds.some((id) => id.startsWith("csv_"));
  if (formatValue === "excel") return verifiedIds.includes("xlsx");
  return false; // gsheet / paper_pdf は入力形式として未対応
}

function isOutputVerified(formatValue: string): boolean {
  const verifiedIds = publishedSupport("output").map((r) => r.id);
  if (formatValue === "csv") return verifiedIds.includes("out_csv");
  if (formatValue === "excel") return verifiedIds.includes("out_xlsx");
  return false;
}

/** 全設問に回答済みか。未回答のまま判定を出さない。 */
export function isComplete(answers: DiagnosisAnswers): boolean {
  return QUESTIONS.every((q) => toArray(answers[q.id]).length > 0);
}

/**
 * 診断ロジック本体。
 *
 * 判定順序が重要:
 *   C（商品対象外）を先に確定させてから B を見る。
 *   「Option追加で対応可能」に見える要素があっても、対象外要因が1つでもあれば C。
 */
export function diagnose(answers: DiagnosisAnswers): DiagnosisResult {
  const blockers: DiagnosisReason[] = [];
  const conditionals: DiagnosisReason[] = [];
  const notes: DiagnosisReason[] = [];
  const optionIds = new Set<string>();

  // ---------- C 判定（標準商品の対象外） ----------

  if (has(answers, "input_format", "paper_pdf")) {
    blockers.push({
      questionId: "input_format",
      message: "紙・スキャンPDF・画像からの文字起こし（OCR）が中心の業務は、この商品の対象外です。",
    });
  }

  if (has(answers, "external_access", "yes")) {
    blockers.push({
      questionId: "external_access",
      message:
        "管理画面へのログインやAPI連携が前提の処理は対象外です。ダウンロード済みのファイルを処理する形であれば対応できます。",
    });
  }

  if (has(answers, "format_stability", "varies")) {
    blockers.push({
      questionId: "format_stability",
      message:
        "毎回ファイルの形が変わる業務は、固定ルールのツールでは安定して自動化できないため対象外です。",
    });
  }

  if (has(answers, "operations", "writeback")) {
    blockers.push({
      questionId: "operations",
      message: "基幹システム・POSへの書き戻しは対象外です。",
    });
  }

  if (has(answers, "operations", "complex_join")) {
    blockers.push({
      questionId: "operations",
      message:
        "別表との複雑な突き合わせ（結合）を前提とする処理は、標準商品の範囲を超えます。",
    });
  }

  if (has(answers, "file_count", "gt30")) {
    blockers.push({
      questionId: "file_count",
      message: `ファイル数31個以上は標準の上限（${STANDARD_LIMITS.maxFiles}個）を大きく超えるため対象外です。`,
    });
  }

  if (has(answers, "row_count", "gt200k")) {
    blockers.push({
      questionId: "row_count",
      message: `20万行以上は標準の上限（${STANDARD_LIMITS.maxRowsTotal.toLocaleString("ja-JP")}行）を大きく超えるため対象外です。`,
    });
  }

  if (blockers.length > 0) {
    return {
      status: "C",
      headline: "この作業は、標準商品の対象外です。",
      priceJpy: null,
      suggestedOptionIds: [],
      reasons: blockers,
      ruleVersion: DIAGNOSIS_RULE_VERSION,
    };
  }

  // ---------- B 判定（Option・追加確認が必要） ----------

  const inputFormat = toArray(answers["input_format"])[0] ?? "";
  if (!isInputVerified(inputFormat)) {
    conditionals.push({
      questionId: "input_format",
      message:
        inputFormat === "gsheet"
          ? "Googleスプレッドシートは、CSVに書き出していただければ対応できます。そのままの形での対応は現在準備中です。"
          : "Excel（.xlsx）ファイルの直接読み込みは現在準備中です。CSVに書き出していただければ標準の範囲で対応できます。",
    });
    optionIds.add("FORMAT2");
  }

  const outputFormat = toArray(answers["output_format"])[0] ?? "";
  if (!isOutputVerified(outputFormat)) {
    conditionals.push({
      questionId: "output_format",
      message:
        outputFormat === "pdf"
          ? "PDFレポートでの出力は現在準備中です。CSVでの出力であれば標準の範囲です。"
          : outputFormat === "gsheet"
            ? "Googleスプレッドシートへの直接出力は現在準備中です。CSVでの出力であれば標準の範囲です。"
            : "Excel（.xlsx）形式での出力は現在準備中です。CSVでの出力であれば標準の範囲です。",
    });
    optionIds.add("FORMAT2");
  }

  if (has(answers, "file_count", "le30")) {
    conditionals.push({
      questionId: "file_count",
      message: `ファイル数が標準の上限（${STANDARD_LIMITS.maxFiles}個）を超えています。大容量対応での検討が必要です。`,
    });
    optionIds.add("CAPACITY");
  }

  if (has(answers, "row_count", "le200k")) {
    conditionals.push({
      questionId: "row_count",
      message: `行数が標準の上限（${STANDARD_LIMITS.maxRowsTotal.toLocaleString("ja-JP")}行）を超えています。大容量対応での検討が必要です。`,
    });
    optionIds.add("CAPACITY");
  }

  if (has(answers, "format_stability", "mostly")) {
    // 対象外にはしないが、Requirements で列の増減ルールを必ず確認する必要がある。
    notes.push({
      questionId: "format_stability",
      message:
        "列がたまに増減する場合、「増えた列は無視する」などの扱いをご注文後のヒアリングで確定します。",
    });
  }

  if (has(answers, "environment", "other")) {
    notes.push({
      questionId: "environment",
      message:
        "動作確認済みの環境はWindowsとMacです。それ以外の環境では動作を保証できません。",
    });
  }

  if (conditionals.length > 0) {
    return {
      status: "B",
      headline: "ご希望の一部が、標準商品の範囲を超えています。",
      priceJpy: null,
      suggestedOptionIds: [...optionIds],
      reasons: [...conditionals, ...notes],
      ruleVersion: DIAGNOSIS_RULE_VERSION,
    };
  }

  // ---------- A 判定 ----------
  return {
    status: "A",
    headline: "標準商品の範囲で対応できます。",
    priceJpy: STANDARD_PRICE_JPY,
    suggestedOptionIds: [],
    reasons: notes,
    ruleVersion: DIAGNOSIS_RULE_VERSION,
  };
}

/** B判定のときに「なぜ今は買えないのか」を説明する文面を作る。 */
export function describeSuggestedOptions(optionIds: string[]): string[] {
  return optionIds
    .map((id) => getOption(id))
    .filter((o): o is NonNullable<typeof o> => Boolean(o))
    .map((o) => (o.sellable ? `${o.label}（+${o.priceJpy.toLocaleString("ja-JP")}円）` : `${o.label}：${o.note}`));
}
