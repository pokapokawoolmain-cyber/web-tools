// ============================================================
// 集計の実行
//
// 設計上の約束:
//   1. 同じ入力・同じルールなら必ず同じ出力（§11 deterministic / idempotent）。
//      Map の反復順に依存させず、最後に明示的にソートしてから返す。
//   2. 行を黙って捨てない。除外した行は必ず件数として残す。
//      「合計が合わない」原因を顧客が自分で追えることが、面談0の前提。
// ============================================================
import { normalizeKey, parseAmount, parseDate, toMonth } from "./normalize";
import { MONTH_COLUMN, type AggregationTable, type Measure, type ProcessingRules } from "./rules";

export interface SourceFile {
  /** 表示用のファイル名。ログにのみ使い、集計キーには使わない。 */
  name: string;
  header: string[];
  rows: string[][];
}

export type ExclusionReason =
  | "missing_required"
  | "invalid_date"
  | "invalid_amount"
  | "duplicate"
  | "status_filtered";

export interface RunSummary {
  fileCount: number;
  /** ヘッダーを除く読み込み行数。 */
  totalRows: number;
  /** 実際に集計へ入った行数。 */
  usedRows: number;
  excluded: Record<ExclusionReason, number>;
  /** 列数がヘッダーと合わなかった行数（parseCsv由来）。 */
  malformedRows: number;
}

export interface OutputTable {
  id: string;
  title: string;
  columns: string[];
  rows: (string | number)[][];
}

export interface RunResult {
  summary: RunSummary;
  tables: OutputTable[];
  /** 顧客に見せる注意事項。空配列なら「問題なし」。 */
  warnings: string[];
}

export class RuleError extends Error {
  constructor(message: string, readonly userMessage: string) {
    super(message);
    this.name = "RuleError";
  }
}

/**
 * ヘッダー表記のゆれを吸収して列位置を引く。
 * 「商品コード」と「商品コード 」（末尾空白）を別列として扱うと、
 * 月によって集計が落ちる事故になる。
 */
function columnIndex(header: string[], name: string): number {
  const target = normalizeKey(name);
  return header.findIndex((h) => normalizeKey(h) === target);
}

function requireColumn(header: string[], name: string, role: string): number {
  const idx = columnIndex(header, name);
  if (idx < 0) {
    throw new RuleError(
      `column not found: ${name}`,
      `${role}として指定された列「${name}」がファイルに見つかりませんでした。列名をご確認ください。`
    );
  }
  return idx;
}

/**
 * 複合キーの連結区切り。空文字で連結すると ["AB","C"] と ["A","BC"] が
 * 同一キーになり、別グループが黙って合算される。正規化後の値には
 * 決して現れない制御文字を使う。
 */
const KEY_SEPARATOR = "\u0000";

interface NormalizedRow {
  values: Record<string, string>;
  date: string;
  month: string;
  amount: number;
}

/**
 * 集計本体。
 * files は複数ファイルを想定するが、すべて同じ入力定義（1入力定義）であること。
 * 異なるレイアウトの混在はStandardの範囲外（§商品境界）。
 */
export function runAggregation(
  files: SourceFile[],
  rules: ProcessingRules,
  malformedRows = 0
): RunResult {
  if (files.length === 0) {
    throw new RuleError("no files", "ファイルが選択されていません。");
  }
  if (rules.tables.length === 0) {
    throw new RuleError("no tables", "出力する集計表が設定されていません。");
  }

  const excluded: Record<ExclusionReason, number> = {
    missing_required: 0,
    invalid_date: 0,
    invalid_amount: 0,
    duplicate: 0,
    status_filtered: 0,
  };

  const warnings: string[] = [];
  const normalized: NormalizedRow[] = [];
  const seenDuplicateKeys = new Set<string>();
  let totalRows = 0;

  for (const file of files) {
    const dateIdx = requireColumn(file.header, rules.dateColumn, "日付列");
    const amountIdx = requireColumn(file.header, rules.amountColumn, "金額列");
    const statusIdx = rules.statusColumn
      ? requireColumn(file.header, rules.statusColumn, "ステータス列")
      : -1;
    const requiredIdx = rules.requiredColumns.map((c) => requireColumn(file.header, c, "必須列"));
    const dupIdx = rules.duplicateKeyColumns.map((c) => requireColumn(file.header, c, "重複判定列"));

    for (const row of file.rows) {
      totalRows++;

      // --- 必須列の欠損 ---
      if (requiredIdx.some((i) => (row[i] ?? "").trim() === "")) {
        excluded.missing_required++;
        continue;
      }

      // --- ステータスによる除外（返品・取消など）---
      if (statusIdx >= 0) {
        const status = normalizeKey(row[statusIdx] ?? "");
        const include = rules.includeStatuses?.map(normalizeKey);
        const exclude = rules.excludeStatuses?.map(normalizeKey);
        if (include && include.length > 0 && !include.includes(status)) {
          excluded.status_filtered++;
          continue;
        }
        if (exclude && exclude.includes(status)) {
          excluded.status_filtered++;
          continue;
        }
      }

      // --- 日付 ---
      const date = parseDate(row[dateIdx] ?? "");
      if (date === null) {
        excluded.invalid_date++;
        continue;
      }

      // --- 金額 ---
      const amount = parseAmount(row[amountIdx] ?? "");
      if (amount === null) {
        excluded.invalid_amount++;
        continue;
      }

      // --- 重複 ---
      // 除外判定をすべて通過した行だけを重複判定にかける。
      // 先に重複判定すると「欠損行のほうが先に登録され、正しい行が
      // 重複として落ちる」という順序依存が生まれるため。
      if (dupIdx.length > 0) {
        const key = dupIdx.map((i) => normalizeKey(row[i] ?? "")).join(KEY_SEPARATOR);
        if (seenDuplicateKeys.has(key)) {
          excluded.duplicate++;
          continue;
        }
        seenDuplicateKeys.add(key);
      }

      const values: Record<string, string> = {};
      file.header.forEach((h, i) => {
        values[normalizeKey(h)] = row[i] ?? "";
      });

      normalized.push({ values, date, month: toMonth(date), amount });
    }
  }

  if (malformedRows > 0) {
    warnings.push(
      `列数が見出しと一致しない行が${malformedRows}行ありました。不足分は空欄として扱っています。`
    );
  }
  if (excluded.invalid_date > 0) {
    warnings.push(`日付として読み取れない行が${excluded.invalid_date}行あり、集計から除外しました。`);
  }
  if (excluded.invalid_amount > 0) {
    warnings.push(`金額として読み取れない行が${excluded.invalid_amount}行あり、集計から除外しました。`);
  }
  if (excluded.missing_required > 0) {
    warnings.push(`必須項目が空欄の行が${excluded.missing_required}行あり、集計から除外しました。`);
  }
  if (excluded.duplicate > 0) {
    warnings.push(`重複とみなした行が${excluded.duplicate}行あり、最初の1行だけを集計しました。`);
  }
  if (excluded.status_filtered > 0) {
    warnings.push(`対象外のステータスの行が${excluded.status_filtered}行あり、集計から除外しました。`);
  }
  if (normalized.length === 0) {
    warnings.push("集計対象となる行が1行もありませんでした。列の指定をご確認ください。");
  }

  const tables = rules.tables.map((t) => buildTable(normalized, t));

  return {
    summary: {
      fileCount: files.length,
      totalRows,
      usedRows: normalized.length,
      excluded,
      malformedRows,
    },
    tables,
    warnings,
  };
}

interface Bucket {
  keys: string[];
  rows: NormalizedRow[];
}

function buildTable(rows: NormalizedRow[], table: AggregationTable): OutputTable {
  const buckets = new Map<string, Bucket>();

  for (const row of rows) {
    const keys = table.groupBy.map((g) =>
      g === MONTH_COLUMN ? row.month : normalizeKey(row.values[normalizeKey(g)] ?? "")
    );
    const mapKey = keys.join(KEY_SEPARATOR);
    const existing = buckets.get(mapKey);
    if (existing) existing.rows.push(row);
    else buckets.set(mapKey, { keys, rows: [row] });
  }

  const columns = [
    ...table.groupBy.map((g) => (g === MONTH_COLUMN ? "年月" : g)),
    ...table.measures.map((m) => m.label),
  ];

  const outRows: (string | number)[][] = [...buckets.values()].map((bucket) => [
    ...bucket.keys,
    ...table.measures.map((m) => computeMeasure(bucket.rows, m)),
  ]);

  // Map の挿入順（＝ファイルの並び順）に依存させない。
  // 同じデータを別の順で渡せば、出力は必ず同じ並びになる。
  //
  // localeCompare("ja") を使わない理由:
  //   照合順序は環境のICUバージョンに依存するため、Node（QA実行時）と
  //   ブラウザ（顧客の実行時）で並びが変わり得る。「QAで確認した表と
  //   顧客の手元の表が一致する」ことのほうが、五十音の厳密さより重要。
  //   仮名はUnicode上すでに五十音順に並んでいるため、実用上の見た目も
  //   大きくは変わらない。
  outRows.sort((a, b) => {
    for (let i = 0; i < table.groupBy.length; i++) {
      const x = String(a[i]);
      const y = String(b[i]);
      if (x < y) return -1;
      if (x > y) return 1;
    }
    return 0;
  });

  return { id: table.id, title: table.title, columns, rows: outRows };
}

function computeMeasure(rows: NormalizedRow[], measure: Measure): number {
  if (measure.kind === "count") return rows.length;

  const col = measure.column ? normalizeKey(measure.column) : null;

  if (measure.kind === "count_distinct") {
    if (!col) return 0;
    return new Set(rows.map((r) => normalizeKey(r.values[col] ?? ""))).size;
  }

  // sum: 金額列はパース済みの値を使い、それ以外の列はその場でパースする。
  return rows.reduce((acc, r) => {
    if (!col) return acc + r.amount;
    const v = parseAmount(r.values[col] ?? "");
    return acc + (v ?? 0);
  }, 0);
}

// 型の再エクスポート（呼び出し側が rules.ts を直接 import しなくて済むように）
export type { Measure, AggregationTable, ProcessingRules } from "./rules";
export { MONTH_COLUMN } from "./rules";
