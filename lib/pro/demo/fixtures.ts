// ============================================================
// デモ用データ（§2）
//
// 重要な制約:
//   - すべて架空データ。実在の企業・店舗・商品を含めない。
//   - 生成は決定的（シード固定）。同じデモを何度開いても同じ数字になる。
//     「デモの数字が毎回変わる」と、顧客が結果を検算できない。
//   - 削減時間・ROIなど、実測していない数字はデータにもコピーにも入れない。
//
// このデータはQA（scripts/pro-qa.ts）でも同じものを使う。
// 「LPで見せた処理」と「QAで検証した処理」を同一にするため。
// ============================================================
import type { ProcessingRules } from "../engine/rules";
import { MONTH_COLUMN } from "../engine/rules";

/**
 * 線形合同法の擬似乱数。Math.random() は使わない（実行のたびに
 * デモの数字が変わってしまうため）。
 */
function createRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    // Numerical Recipes の定数。品質より再現性が目的。
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 0x100000000;
  };
}

function pick<T>(rand: () => number, items: T[]): T {
  return items[Math.floor(rand() * items.length)];
}

export interface DemoDataset {
  /** CSVのヘッダー行。 */
  header: string[];
  /** 本体。すべて文字列（実ファイルから読んだ状態に合わせる）。 */
  rows: string[][];
}

export interface DemoDefinition {
  id: "demo_a" | "demo_b" | "demo_c";
  /** LPでの見出し。 */
  title: string;
  /** 顧客が今やっている作業（Before）。 */
  before: string;
  /** その作業で起きている問題（Problem）。 */
  problem: string;
  /** ツールが行う処理（Processing）。顧客の言葉で書く。 */
  processing: string[];
  /** 毎月の作業から実際に消えるもの（What disappears）。 */
  disappears: string[];
  /** 入力ファイルの説明。 */
  inputDescription: string;
  rules: ProcessingRules;
  /** データ生成。ファイル分割の単位ごとに返す。 */
  build: () => { name: string; data: DemoDataset }[];
}

// ------------------------------------------------------------
// Demo A: 12店舗の売上CSV → 店舗別 / 月別 / 商品別
// ------------------------------------------------------------

const STORES = [
  "青葉台店", "白鷺町店", "midori-park店", "海岸通り店", "栗原台店", "本町一丁目店",
  "南フジ店", "北ヶ丘店", "さくら台店", "東ふれあい店", "西山手店", "中央プラザ店",
];

const PRODUCTS_A = [
  { code: "TB-1001", name: "オリジナルブレンド豆 200g", price: 1280 },
  { code: "TB-1002", name: "水出しコーヒーパック 8個", price: 1580 },
  { code: "TB-2001", name: "保温タンブラー 350ml", price: 2480 },
  { code: "TB-2002", name: "ドリップスタンド", price: 3980 },
  { code: "TB-3001", name: "ギフトセット 小", price: 3200 },
  { code: "TB-3002", name: "ギフトセット 大", price: 5800 },
];

function buildDemoA(): { name: string; data: DemoDataset }[] {
  const rand = createRandom(20260101);
  const header = ["売上日", "店舗名", "商品コード", "商品名", "数量", "売上金額", "伝票番号"];

  // 3か月ぶんを月ごとの3ファイルに分ける（「複数ファイルを毎月結合している」状況の再現）。
  const months = ["2026-04", "2026-05", "2026-06"];
  return months.map((month, mi) => {
    const rows: string[][] = [];
    const daysInMonth = month === "2026-04" || month === "2026-06" ? 30 : 31;

    for (const store of STORES) {
      // 店舗ごとの売上件数に差をつける（集計結果に意味が出るように）。
      const orders = 18 + Math.floor(rand() * 14);
      for (let i = 0; i < orders; i++) {
        const product = pick(rand, PRODUCTS_A);
        const qty = 1 + Math.floor(rand() * 3);
        const day = 1 + Math.floor(rand() * daysInMonth);
        rows.push([
          // 日付の書式をファイルによって変える。正規化が効いていることを示すため。
          mi === 1
            ? `${month.replace("-", "/")}/${day}`
            : `${month}-${String(day).padStart(2, "0")}`,
          store,
          product.code,
          product.name,
          String(qty),
          // 金額の書式も混ぜる（カンマ区切り / 素の数値）。
          mi === 2 ? (product.price * qty).toLocaleString("en-US") : String(product.price * qty),
          `A${month.replace("-", "")}${String(rows.length + 1).padStart(4, "0")}`,
        ]);
      }
    }
    return { name: `売上_${month}.csv`, data: { header, rows } };
  });
}

// ------------------------------------------------------------
// Demo B: EC注文CSV → 商品別売上 ＋ 重複 / 欠損検出
// ------------------------------------------------------------

const CHANNELS = ["モールA", "モールB", "自社ショップ"];
const PRODUCTS_B = [
  { code: "EC-A01", name: "収納ボックス Mサイズ", price: 2180 },
  { code: "EC-A02", name: "収納ボックス Lサイズ", price: 2980 },
  { code: "EC-B01", name: "折りたたみラック 3段", price: 4580 },
  { code: "EC-C01", name: "キッチンマット 120cm", price: 3280 },
  { code: "EC-C02", name: "キッチンマット 180cm", price: 4280 },
];

function buildDemoB(): { name: string; data: DemoDataset }[] {
  const rand = createRandom(20260202);
  const header = ["注文日", "注文番号", "販売チャネル", "商品コード", "商品名", "数量", "小計", "ステータス"];
  const rows: string[][] = [];

  const statuses = ["確定", "確定", "確定", "確定", "キャンセル", "返品"];

  for (let i = 0; i < 420; i++) {
    const product = pick(rand, PRODUCTS_B);
    const qty = 1 + Math.floor(rand() * 2);
    const day = 1 + Math.floor(rand() * 31);
    const orderNo = `ORD-${String(100000 + i)}`;
    rows.push([
      `2026-05-${String(day).padStart(2, "0")}`,
      orderNo,
      pick(rand, CHANNELS),
      product.code,
      product.name,
      String(qty),
      String(product.price * qty),
      pick(rand, statuses),
    ]);
  }

  // --- 重複行を意図的に混ぜる（複数モールのCSVを結合したときに実際に起きる）---
  // 同じ注文番号が2回現れるケースを12件。
  for (let i = 0; i < 12; i++) {
    const src = rows[Math.floor(rand() * rows.length)];
    rows.push([...src]);
  }

  // --- 欠損行を混ぜる（商品コードが空）---
  for (let i = 0; i < 7; i++) {
    const idx = Math.floor(rand() * rows.length);
    const copy = [...rows[idx]];
    copy[1] = `ORD-${String(900000 + i)}`;
    copy[3] = "";
    rows.push(copy);
  }

  return [{ name: "EC注文_2026-05.csv", data: { header, rows } }];
}

// ------------------------------------------------------------
// Demo C: 営業実績 → 担当者別 月次レポート
// ------------------------------------------------------------

const REPS = ["佐々木", "上原", "宮本", "高梨", "土屋", "永田", "小柳", "藤堂"];
const DEALS = ["新規", "更新", "追加"];

function buildDemoC(): { name: string; data: DemoDataset }[] {
  const rand = createRandom(20260303);
  const header = ["計上日", "担当者", "取引区分", "顧客コード", "契約金額", "受注区分"];
  const rows: string[][] = [];

  for (const month of ["2026-04", "2026-05", "2026-06"]) {
    for (const rep of REPS) {
      const deals = 4 + Math.floor(rand() * 7);
      for (let i = 0; i < deals; i++) {
        const day = 1 + Math.floor(rand() * 28);
        const amount = (2 + Math.floor(rand() * 18)) * 50000;
        // 失注をステータスで表現する（集計から外す対象）。
        const won = rand() > 0.18;
        const [yearPart, monthPart] = month.split("-");
        rows.push([
          // 「2026年4月5日」形式。Demo A の「2026-04-01」「2026/4/1」と合わせて、
          // 実務で実際に混ざる3通りの日付表記をデモ全体で網羅する。
          `${yearPart}年${Number(monthPart)}月${day}日`,
          rep,
          pick(rand, DEALS),
          `C${String(1000 + Math.floor(rand() * 400))}`,
          // 失注は金額を0ではなく実額のまま持ち、区分で外す（実際の営業データに多い形）。
          amount.toLocaleString("en-US"),
          won ? "受注" : "失注",
        ]);
      }
    }
  }

  return [{ name: "営業実績_2026上期.csv", data: { header, rows } }];
}

// ------------------------------------------------------------
// 定義
// ------------------------------------------------------------

export const DEMOS: DemoDefinition[] = [
  {
    id: "demo_a",
    title: "12店舗の売上CSVを、店舗別・月別・商品別に集計する",
    before: "店舗ごとに届く月次の売上CSVを、毎月Excelへ貼り付けてピボットを作り直している。",
    problem:
      "月によって日付の書き方（2026-04-01 / 2026/4/1）や金額のカンマの有無が違い、貼り付けるたびに手で直している。担当者が変わると同じ表が作れない。",
    processing: [
      "3か月ぶんのCSVをまとめて読み込む",
      "日付と金額の書き方をそろえる",
      "店舗別・月別・商品別の3つの表を同時に作る",
    ],
    disappears: [
      "CSVをExcelへ貼り付ける作業",
      "日付・金額の書式を手で直す作業",
      "ピボットテーブルを毎月作り直す作業",
    ],
    inputDescription: "月ごとの売上CSV 3ファイル（12店舗ぶん）",
    rules: {
      dateColumn: "売上日",
      amountColumn: "売上金額",
      duplicateKeyColumns: [],
      requiredColumns: ["店舗名", "商品コード"],
      tables: [
        {
          id: "by_store",
          title: "店舗別 売上",
          groupBy: ["店舗名"],
          measures: [
            { id: "amount", label: "売上金額", kind: "sum" },
            { id: "count", label: "件数", kind: "count" },
          ],
        },
        {
          id: "by_month",
          title: "月別 売上",
          groupBy: [MONTH_COLUMN],
          measures: [
            { id: "amount", label: "売上金額", kind: "sum" },
            { id: "count", label: "件数", kind: "count" },
          ],
        },
        {
          id: "by_product",
          title: "商品別 売上",
          groupBy: ["商品名"],
          measures: [
            { id: "amount", label: "売上金額", kind: "sum" },
            { id: "qty", label: "数量", kind: "sum", column: "数量" },
          ],
        },
      ],
    },
    build: buildDemoA,
  },
  {
    id: "demo_b",
    title: "EC注文CSVから商品別売上を出し、重複と欠損を洗い出す",
    before:
      "複数の販売先からダウンロードした注文CSVを1つにまとめ、キャンセル・返品を除いてから商品別に集計している。",
    problem:
      "結合したときに同じ注文番号が二重に入ることがある。商品コードが空の行も混ざるが、目視では見つけきれない。",
    processing: [
      "注文番号が重複している行を1件にまとめる",
      "商品コードが空の行を集計から外して件数を報告する",
      "キャンセル・返品を除いて商品別に集計する",
    ],
    disappears: [
      "重複注文を目視でさがす作業",
      "キャンセル・返品行を手で削除する作業",
      "商品別の合計を電卓で検算する作業",
    ],
    // 行数はUI側が実データから数えて表示するため、ここには書かない（二重表示になる）。
    inputDescription: "EC注文CSV 1ファイル（重複した注文番号・商品コードの欠損・キャンセル/返品を含む）",
    rules: {
      dateColumn: "注文日",
      amountColumn: "小計",
      // 同じ注文番号は1件として扱う、が顧客と合意した重複定義。
      duplicateKeyColumns: ["注文番号"],
      requiredColumns: ["商品コード"],
      statusColumn: "ステータス",
      excludeStatuses: ["キャンセル", "返品"],
      tables: [
        {
          id: "by_product",
          title: "商品別 売上（キャンセル・返品を除く）",
          groupBy: ["商品名"],
          measures: [
            { id: "amount", label: "売上金額", kind: "sum" },
            { id: "qty", label: "数量", kind: "sum", column: "数量" },
            { id: "orders", label: "注文件数", kind: "count" },
          ],
        },
        {
          id: "by_channel",
          title: "販売チャネル別 売上",
          groupBy: ["販売チャネル"],
          measures: [
            { id: "amount", label: "売上金額", kind: "sum" },
            { id: "orders", label: "注文件数", kind: "count" },
          ],
        },
      ],
    },
    build: buildDemoB,
  },
  {
    id: "demo_c",
    title: "営業実績から、担当者別の月次レポートを作る",
    before: "担当者が入力した実績表から、毎月はじめに担当者別・月別の集計を作って共有している。",
    problem:
      "失注ぶんを除くのを忘れると数字が合わない。担当者ごとに金額の書き方が違い、合計が一致しないことがある。",
    processing: [
      "受注ぶんだけを集計対象にする",
      "金額の書き方をそろえる",
      "担当者別・月別・取引区分別の表を作る",
    ],
    disappears: [
      "失注行を手で除外する作業",
      "担当者別に表を分ける作業",
      "月初の集計作業そのもの",
    ],
    inputDescription: "営業実績CSV 1ファイル（3か月・8名ぶん）",
    rules: {
      dateColumn: "計上日",
      amountColumn: "契約金額",
      duplicateKeyColumns: [],
      requiredColumns: ["担当者"],
      statusColumn: "受注区分",
      includeStatuses: ["受注"],
      tables: [
        {
          id: "by_rep",
          title: "担当者別 受注金額",
          groupBy: ["担当者"],
          measures: [
            { id: "amount", label: "受注金額", kind: "sum" },
            { id: "count", label: "件数", kind: "count" },
            { id: "customers", label: "顧客数", kind: "count_distinct", column: "顧客コード" },
          ],
        },
        {
          id: "by_rep_month",
          title: "担当者別 月次推移",
          groupBy: [MONTH_COLUMN, "担当者"],
          measures: [{ id: "amount", label: "受注金額", kind: "sum" }],
        },
        {
          id: "by_deal",
          title: "取引区分別 受注金額",
          groupBy: ["取引区分"],
          measures: [
            { id: "amount", label: "受注金額", kind: "sum" },
            { id: "count", label: "件数", kind: "count" },
          ],
        },
      ],
    },
    build: buildDemoC,
  },
];

export function getDemo(id: string): DemoDefinition | undefined {
  return DEMOS.find((d) => d.id === id);
}
