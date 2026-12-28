// ============================================================
// Buyer Test 用の架空CSVを生成する
//
//   npx tsx scripts/pro-buyer-fixtures.mts
//
// 生成先: public/buyer-test/
// Sales Agent はPreview URLから直接ダウンロードして、そのまま提出できる。
//
// 重要:
//   実顧客データは一切使わない。すべて架空の会社名・商品名。
//   期待値（Acceptance Criteria）は推測せず、実際のエンジンで計算して出力する。
//   ここで出た数字をそのまま BUYER_TEST_HANDOFF.md に載せることで、
//   QA工程の「期待値との照合」が本当にPASSする状態を作る。
// ============================================================
import { promises as fs } from "node:fs";
import path from "node:path";
import { runAggregation } from "../lib/pro/engine/aggregate";
import { MONTH_COLUMN, type ProcessingRules } from "../lib/pro/engine/rules";

const OUT_DIR = path.resolve("public/buyer-test");

const HEADER = [
  "注文日",
  "注文番号",
  "販売チャネル",
  "商品コード",
  "商品名",
  "数量",
  "小計",
  "注文ステータス",
];

const CHANNELS = ["モールA", "モールB", "自社ショップ"];
const PRODUCTS = [
  { code: "TB-101", name: "折りたたみ収納ボックス M", price: 1980 },
  { code: "TB-102", name: "折りたたみ収納ボックス L", price: 2680 },
  { code: "TB-201", name: "キッチンマット 120cm", price: 3480 },
  { code: "TB-202", name: "キッチンマット 180cm", price: 4280 },
  { code: "TB-301", name: "スリムハンガー 10本組", price: 1580 },
];

/** 決定的な擬似乱数。毎回同じCSVが生成されるようにする。 */
function createRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 0x100000000;
  };
}

function csvEscape(value: string): string {
  return /[",\n]/.test(value) ? `"${value.replace(/"/g, '""')}"` : value;
}

function toCsv(header: string[], rows: string[][]): string {
  // Excelでそのまま開けるよう、UTF-8 BOM を付ける。
  return "﻿" + [header, ...rows].map((r) => r.map(csvEscape).join(",")).join("\r\n") + "\r\n";
}

interface MonthFile {
  month: string;
  fileName: string;
  rows: string[][];
}

function buildMonth(month: string, seed: number, orderCount: number, quirks: boolean): MonthFile {
  const rand = createRandom(seed);
  const rows: string[][] = [];
  const [year, mm] = month.split("-");

  for (let i = 0; i < orderCount; i++) {
    const product = PRODUCTS[Math.floor(rand() * PRODUCTS.length)];
    const qty = 1 + Math.floor(rand() * 3);
    const day = 1 + Math.floor(rand() * 28);
    const cancelled = rand() < 0.08;
    const returned = !cancelled && rand() < 0.05;

    rows.push([
      // 日付表記を月ごとに変え、正規化が効いていることを確認できるようにする。
      quirks ? `${year}/${Number(mm)}/${day}` : `${month}-${String(day).padStart(2, "0")}`,
      `ORD-${month.replace("-", "")}-${String(1000 + i)}`,
      CHANNELS[Math.floor(rand() * CHANNELS.length)],
      product.code,
      product.name,
      String(qty),
      // 金額表記も混ぜる（カンマあり / なし）。
      quirks ? (product.price * qty).toLocaleString("en-US") : String(product.price * qty),
      cancelled ? "キャンセル" : returned ? "返品" : "確定",
    ]);
  }

  if (quirks) {
    // --- 重複（結合ミスで実際に起きる）: 同じ注文番号を2回 ---
    for (let i = 0; i < 5; i++) {
      rows.push([...rows[Math.floor(rand() * rows.length)]]);
    }
    // --- 欠損: 商品コードが空 ---
    for (let i = 0; i < 3; i++) {
      const copy = [...rows[Math.floor(rand() * rows.length)]];
      copy[1] = `ORD-${month.replace("-", "")}-9${String(i).padStart(3, "0")}`;
      copy[3] = "";
      rows.push(copy);
    }
  }

  return { month, fileName: `ec-orders-${month}.csv`, rows };
}

// Buyer Test のシナリオ:
//   3か月ぶんのCSVを提出し、商品別・月別・チャネル別の3表を作る。
//   3か月目だけ表記ゆれ・重複・欠損を含め、「検出されること」を確認できるようにする。
const FILES = [
  buildMonth("2026-04", 4041, 60, false),
  buildMonth("2026-05", 5051, 72, false),
  buildMonth("2026-06", 6061, 66, true),
];

const RULES: ProcessingRules = {
  dateColumn: "注文日",
  amountColumn: "小計",
  duplicateKeyColumns: ["注文番号"],
  requiredColumns: ["商品コード"],
  statusColumn: "注文ステータス",
  excludeStatuses: ["キャンセル", "返品"],
  tables: [
    {
      id: "by_product",
      title: "商品別 売上",
      groupBy: ["商品名"],
      measures: [
        { id: "amount", label: "売上金額", kind: "sum" },
        { id: "qty", label: "数量", kind: "sum", column: "数量" },
        { id: "orders", label: "注文件数", kind: "count" },
      ],
    },
    {
      id: "by_month",
      title: "月別 売上",
      groupBy: [MONTH_COLUMN],
      measures: [
        { id: "amount", label: "売上金額", kind: "sum" },
        { id: "orders", label: "注文件数", kind: "count" },
      ],
    },
    {
      id: "by_channel",
      title: "販売チャネル別 売上",
      groupBy: ["販売チャネル"],
      measures: [{ id: "amount", label: "売上金額", kind: "sum" }],
    },
  ],
};

await fs.mkdir(OUT_DIR, { recursive: true });

for (const file of FILES) {
  await fs.writeFile(path.join(OUT_DIR, file.fileName), toCsv(HEADER, file.rows), "utf8");
}

// --- 実際のエンジンで期待値を算出する（推測しない） ---
const result = runAggregation(
  FILES.map((f) => ({ name: f.fileName, header: HEADER, rows: f.rows })),
  RULES
);

const byMonth = result.tables.find((t) => t.id === "by_month");
const byProduct = result.tables.find((t) => t.id === "by_product");
const byChannel = result.tables.find((t) => t.id === "by_channel");

const amountIndex = (cols: string[]) => cols.indexOf("売上金額");

const totalAmount = (byMonth?.rows ?? []).reduce(
  (acc, r) => acc + Number(r[amountIndex(byMonth!.columns)]),
  0
);

const may = (byMonth?.rows ?? []).find((r) => r[0] === "2026-05");
const june = (byMonth?.rows ?? []).find((r) => r[0] === "2026-06");

console.log("生成しました:", OUT_DIR);
for (const f of FILES) console.log(`  ${f.fileName}  (${f.rows.length}行)`);

console.log("\n--- 読み込みの内訳 ---");
console.log(`  読み込み総行数 : ${result.summary.totalRows}`);
console.log(`  集計対象       : ${result.summary.usedRows}`);
console.log(`  重複で除外     : ${result.summary.excluded.duplicate}`);
console.log(`  欠損で除外     : ${result.summary.excluded.missing_required}`);
console.log(`  ステータス除外 : ${result.summary.excluded.status_filtered}`);

console.log("\n--- BUYER_TEST_HANDOFF.md に載せる期待値 ---");
console.log(`  AC-01  3か月の売上合計            = ${totalAmount.toLocaleString("en-US")}`);
console.log(`  AC-02  2026年5月の売上金額        = ${Number(may?.[amountIndex(byMonth!.columns)] ?? 0).toLocaleString("en-US")}`);
console.log(`  AC-03  2026年6月の注文件数        = ${june?.[byMonth!.columns.indexOf("注文件数")]}`);

console.log("\n--- 参考: 商品別 ---");
for (const r of byProduct?.rows ?? []) console.log(`  ${r[0]} : ${Number(r[1]).toLocaleString("en-US")}`);
console.log("\n--- 参考: チャネル別 ---");
for (const r of byChannel?.rows ?? []) console.log(`  ${r[0]} : ${Number(r[1]).toLocaleString("en-US")}`);
