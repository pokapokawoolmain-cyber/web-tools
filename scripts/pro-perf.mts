// ============================================================
// 性能実測（§18）
//
//   npx tsx scripts/pro-perf.mts
//
// Sales仕様の上限（12ファイル / 5万行）を推測で保証しない。
// 実際に測り、その結果でLaunch Supported Matrix を決める。
//
// 測るもの: ファイル数・行数・ファイルサイズ・処理時間・メモリ。
// ============================================================
import { parseCsv } from "../lib/pro/engine/csv";
import { runAggregation } from "../lib/pro/engine/aggregate";
import { MONTH_COLUMN, type ProcessingRules } from "../lib/pro/engine/rules";

const HEADER = ["売上日", "店舗名", "商品コード", "商品名", "数量", "売上金額", "注文番号", "ステータス"];

const RULES: ProcessingRules = {
  dateColumn: "売上日",
  amountColumn: "売上金額",
  duplicateKeyColumns: ["注文番号"],
  requiredColumns: ["店舗名", "商品コード"],
  statusColumn: "ステータス",
  excludeStatuses: ["キャンセル"],
  tables: [
    {
      id: "by_store",
      title: "店舗別",
      groupBy: ["店舗名"],
      measures: [
        { id: "amount", label: "売上金額", kind: "sum" },
        { id: "count", label: "件数", kind: "count" },
      ],
    },
    {
      id: "by_month",
      title: "月別",
      groupBy: [MONTH_COLUMN],
      measures: [{ id: "amount", label: "売上金額", kind: "sum" }],
    },
    {
      id: "by_product",
      title: "商品別",
      groupBy: ["商品名"],
      measures: [
        { id: "amount", label: "売上金額", kind: "sum" },
        { id: "qty", label: "数量", kind: "sum", column: "数量" },
      ],
    },
  ],
};

/** 実ファイルに近いCSV文字列を作る（引用符つきフィールド・日本語を含む）。 */
function buildCsv(rowCount: number, offset: number): string {
  const lines: string[] = [HEADER.join(",")];
  for (let i = 0; i < rowCount; i++) {
    const n = offset + i;
    lines.push(
      [
        `2026-0${(n % 3) + 4}-${String((n % 28) + 1).padStart(2, "0")}`,
        `"${["青葉台", "白鷺町", "海岸通り", "栗原台"][n % 4]}店, ${(n % 12) + 1}号"`,
        `TB-${1000 + (n % 40)}`,
        `商品名テキスト ${n % 40}`,
        String((n % 3) + 1),
        (1000 + (n % 5000)).toLocaleString("en-US"),
        `ORD-${n}`,
        n % 17 === 0 ? "キャンセル" : "確定",
      ].join(",")
    );
  }
  return lines.join("\n");
}

function mb(bytes: number): string {
  return (bytes / 1024 / 1024).toFixed(2);
}

interface Case {
  label: string;
  fileCount: number;
  rowsPerFile: number;
}

// 標準上限（12ファイル / 5万行）の前後を測る。
// 上限ちょうどだけでなく、その2倍も測って「壊れ方」を把握する。
const CASES: Case[] = [
  { label: "小規模", fileCount: 1, rowsPerFile: 1_000 },
  { label: "標準的な月次", fileCount: 3, rowsPerFile: 5_000 },
  // 商品境界は「12ファイル」かつ「合計5万行」。
  // ファイル数が効くのか行数が効くのかを切り分けるため、
  // 同じ5万行を 1ファイル / 12ファイル の両方で測る。
  { label: "上限: 1ファイル5万行", fileCount: 1, rowsPerFile: 50_000 },
  { label: "上限: 12ファイル合計5万行", fileCount: 12, rowsPerFile: 50_000 / 12 },
  { label: "上限超過: 合計10万行", fileCount: 12, rowsPerFile: 100_000 / 12 },
  { label: "上限超過: 合計20万行", fileCount: 12, rowsPerFile: 200_000 / 12 },
];

const encoder = new TextEncoder();

console.log("Product #01 性能実測");
console.log("実行環境:", process.version, process.platform, process.arch);
console.log("=".repeat(96));
console.log(
  ["ケース", "ファイル", "総行数", "総サイズ", "読込ms", "集計ms", "合計ms", "ピークMB"]
    .map((h, i) => (i === 0 ? h.padEnd(24) : h.padStart(10)))
    .join("")
);
console.log("-".repeat(96));

for (const testCase of CASES) {
  const rowsPerFile = Math.round(testCase.rowsPerFile);
  const totalRows = rowsPerFile * testCase.fileCount;

  // --- 生成（計測対象外） ---
  const raw: Uint8Array[] = [];
  for (let f = 0; f < testCase.fileCount; f++) {
    raw.push(encoder.encode(buildCsv(rowsPerFile, f * rowsPerFile)));
  }
  const totalBytes = raw.reduce((a, b) => a + b.byteLength, 0);

  // 直前のケースのゴミを持ち越さない。
  global.gc?.();
  const baseline = process.memoryUsage().heapUsed;

  // --- 読み込み ---
  const parseStart = performance.now();
  const parsed = raw.map((bytes, i) => {
    const p = parseCsv(bytes);
    return { name: `file-${i}.csv`, header: p.header, rows: p.rows };
  });
  const parseMs = performance.now() - parseStart;

  // --- 集計 ---
  const aggStart = performance.now();
  const result = runAggregation(parsed, RULES);
  const aggMs = performance.now() - aggStart;

  const peak = (process.memoryUsage().heapUsed - baseline) / 1024 / 1024;

  console.log(
    [
      testCase.label.padEnd(24),
      String(testCase.fileCount).padStart(10),
      totalRows.toLocaleString("en-US").padStart(10),
      `${mb(totalBytes)}MB`.padStart(10),
      String(Math.round(parseMs)).padStart(10),
      String(Math.round(aggMs)).padStart(10),
      String(Math.round(parseMs + aggMs)).padStart(10),
      peak.toFixed(0).padStart(10),
    ].join("")
  );

  // 速いが間違っている、を見逃さない。
  // 読み込んだ行は必ず「集計対象 + 除外」のどれかに分類されているはず。
  const { usedRows, excluded } = result.summary;
  const accounted = usedRows + excluded.status_filtered + excluded.duplicate;
  if (accounted !== totalRows) {
    console.log(`   ⚠ 行数の内訳が合いません: ${accounted} ≠ ${totalRows}`);
  }
}

console.log("=".repeat(96));
console.log(`
判定の目安:
  - 顧客が「一瞬で終わった」と感じるのは概ね1秒以内。
  - 3秒を超えると進捗表示が必要になる。
  - ブラウザは同じロジックをJITで実行するため、Node比で2〜4倍遅いことがある。
    Supported Matrix の上限は、この実測値に余裕を見て決めること。
`);
