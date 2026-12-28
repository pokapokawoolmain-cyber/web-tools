// ============================================================
// Product #01 QAハーネス（§10 / §11）
//
//   npx tsx scripts/pro-qa.ts
//
// §10 の10ケースを機械的に実行する。
// 「Developmentができたと言ったこと」ではなく、このスクリプトの
// 出力だけをPASSの根拠にする。
//
// cross_order_leakage は実際にストアへ2件の注文を書き、
// 片方のトークンで他方のファイルへ到達できないことを確認する。
// ============================================================
import { promises as fs } from "node:fs";
import path from "node:path";
import os from "node:os";

// ストアの保存先をテスト用の一時ディレクトリに切り替える。
// 開発中の .pro-data を壊さないため、import より前に設定する必要がある。
const TMP_DIR = await fs.mkdtemp(path.join(os.tmpdir(), "pro-qa-"));
process.env.PRO_DATA_DIR = TMP_DIR;
process.env.PRO_STORE = "fs";

const { parseCsv, CsvError } = await import("../lib/pro/engine/csv");
const { runAggregation } = await import("../lib/pro/engine/aggregate");
const { DEMOS } = await import("../lib/pro/demo/fixtures");
const { getStore } = await import("../lib/pro/store");
const { newAccessToken, newFileId, newOrderId } = await import("../lib/pro/ids");
const { buildFileMeta } = await import("../lib/pro/files");
const { compareCriterion } = await import("../lib/pro/qa");
const { parseAmount, parseDate } = await import("../lib/pro/engine/normalize");

type Outcome = "PASS" | "FAIL";
const results: { id: string; outcome: Outcome; detail: string }[] = [];

function record(id: string, ok: boolean, detail: string) {
  results.push({ id, outcome: ok ? "PASS" : "FAIL", detail });
  console.log(`${ok ? "PASS" : "FAIL"}  ${id.padEnd(22)} ${detail}`);
}

const encoder = new TextEncoder();
const demoA = DEMOS[0];
const demoB = DEMOS[1];

// ------------------------------------------------------------
// 1. normal — 正常データ
// ------------------------------------------------------------
{
  const files = demoA.build();
  const result = runAggregation(
    files.map((f) => ({ name: f.name, header: f.data.header, rows: f.data.rows })),
    demoA.rules
  );
  const totalRows = files.reduce((a, f) => a + f.data.rows.length, 0);
  // 全行が集計対象になり、3つの表がすべて出ていること。
  const ok =
    result.summary.usedRows === totalRows &&
    result.tables.length === 3 &&
    result.tables.every((t) => t.rows.length > 0);
  record(
    "normal",
    ok,
    `${files.length}ファイル${totalRows}行 → 集計対象${result.summary.usedRows}行 / 表${result.tables.length}件`
  );
}

// ------------------------------------------------------------
// 2. missing — 必須列が空欄
// ------------------------------------------------------------
{
  const header = ["売上日", "店舗名", "商品コード", "商品名", "数量", "売上金額", "伝票番号"];
  const rows = [
    ["2026-04-01", "青葉台店", "TB-1001", "豆", "1", "1280", "A1"],
    ["2026-04-02", "", "TB-1001", "豆", "1", "1280", "A2"],        // 店舗名が空
    ["2026-04-03", "青葉台店", "", "豆", "1", "1280", "A3"],        // 商品コードが空
  ];
  const result = runAggregation([{ name: "t.csv", header, rows }], demoA.rules);
  const ok = result.summary.excluded.missing_required === 2 && result.summary.usedRows === 1;
  record("missing", ok, `欠損${result.summary.excluded.missing_required}行を除外 / 集計${result.summary.usedRows}行`);
}

// ------------------------------------------------------------
// 3. duplicate — 重複行
// ------------------------------------------------------------
{
  const header = ["注文日", "注文番号", "販売チャネル", "商品コード", "商品名", "数量", "小計", "ステータス"];
  const row = ["2026-05-01", "ORD-1", "モールA", "EC-A01", "箱", "1", "2180", "確定"];
  const rows = [row, [...row], ["2026-05-02", "ORD-2", "モールA", "EC-A01", "箱", "1", "2180", "確定"]];
  const result = runAggregation([{ name: "t.csv", header, rows }], demoB.rules);
  const ok = result.summary.excluded.duplicate === 1 && result.summary.usedRows === 2;
  record("duplicate", ok, `重複${result.summary.excluded.duplicate}行を除外 / 集計${result.summary.usedRows}行`);
}

// ------------------------------------------------------------
// 4. unsupported — 対応していない入力
// ------------------------------------------------------------
{
  // 実体はPNG。拡張子だけCSVに見せかけた場合を想定する。
  const png = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00, 0x00, 0x00, 0x0d]);
  const { validateFile } = await import("../lib/pro/files");
  const problem = validateFile({ name: "fake.csv", size: png.byteLength, bytes: png });
  // 黙って通さず、日本語のメッセージで拒否できていること。
  const ok = problem !== null && problem.length > 0;
  record("unsupported", ok, ok ? `拒否: ${problem}` : "非対応ファイルが素通りした");
}

// ------------------------------------------------------------
// 5. corrupt — 壊れたCSV
// ------------------------------------------------------------
{
  // (a) 引用符が閉じていないファイル。
  // 残りの行を黙って飲み込まず、読めないと伝えること。
  const unterminated = '売上日,店舗名,売上金額\n2026-04-01,"閉じない,1280\n2026-04-02,青葉台店,1500\n';
  let quoteOk = false;
  let quoteDetail = "";
  try {
    const parsed = parseCsv(encoder.encode(unterminated));
    // 3行あったファイルが1行になっていれば、行が静かに消えている。
    quoteOk = false;
    quoteDetail = `閉じ忘れを検出できず${parsed.rows.length}行として通した`;
  } catch (e) {
    quoteOk = e instanceof CsvError;
    quoteDetail = quoteOk
      ? `閉じ忘れを検出: ${(e as InstanceType<typeof CsvError>).userMessage.slice(0, 30)}…`
      : "想定外の例外";
  }

  // (b) 列数がずれているだけのファイルは、行を捨てずに処理しきること。
  const ragged = "売上日,店舗名,売上金額\n2026-04-01,青葉台店\n2026-04-02,青葉台店,1500,余分\n";
  const raggedParsed = parseCsv(encoder.encode(ragged));
  const raggedOk = raggedParsed.rows.length === 2 && raggedParsed.malformedRowCount === 2;

  record(
    "corrupt",
    quoteOk && raggedOk,
    `${quoteDetail} / 列ずれ${raggedParsed.malformedRowCount}行を保持:${raggedOk}`
  );
}

// ------------------------------------------------------------
// 6. zero_rows — 見出しのみ
// ------------------------------------------------------------
{
  const result = runAggregation(
    [{ name: "empty.csv", header: demoA.rules.tables[0].groupBy.concat(["売上日", "売上金額", "商品コード"]), rows: [] }],
    demoA.rules
  );
  const ok =
    result.summary.totalRows === 0 &&
    result.summary.usedRows === 0 &&
    result.warnings.some((w) => w.includes("1行もありません"));
  record("zero_rows", ok, `0行を0件として処理 / 警告${result.warnings.length}件`);
}

// ------------------------------------------------------------
// 7. large_rows — 上限行数
// ------------------------------------------------------------
{
  const { STANDARD_LIMITS } = await import("../lib/pro/product");
  const header = ["売上日", "店舗名", "商品コード", "商品名", "数量", "売上金額", "伝票番号"];
  const rows: string[][] = [];
  for (let i = 0; i < STANDARD_LIMITS.maxRowsTotal; i++) {
    rows.push([
      `2026-0${(i % 3) + 4}-${String((i % 28) + 1).padStart(2, "0")}`,
      `店舗${i % 12}`,
      `TB-${1000 + (i % 6)}`,
      `商品${i % 6}`,
      "1",
      String(1000 + (i % 500)),
      `A${i}`,
    ]);
  }
  const started = performance.now();
  const result = runAggregation([{ name: "large.csv", header, rows }], demoA.rules);
  const elapsed = performance.now() - started;
  // 上限行数を、顧客が待てる時間で処理できること。
  const ok = result.summary.usedRows === STANDARD_LIMITS.maxRowsTotal && elapsed < 10_000;
  record(
    "large_rows",
    ok,
    `${STANDARD_LIMITS.maxRowsTotal.toLocaleString("ja-JP")}行を${Math.round(elapsed)}msで処理`
  );
}

// ------------------------------------------------------------
// 8. rerun — 再実行の冪等性（§11）
// ------------------------------------------------------------
{
  const files = demoB.build().map((f) => ({ name: f.name, header: f.data.header, rows: f.data.rows }));
  const first = runAggregation(files, demoB.rules);
  const second = runAggregation(files, demoB.rules);

  // ファイルの並び順を変えても同じ結果になることまで確認する
  // （Demo Aは3ファイルあるので順序入れ替えが意味を持つ）。
  const aFiles = demoA.build().map((f) => ({ name: f.name, header: f.data.header, rows: f.data.rows }));
  const forward = runAggregation(aFiles, demoA.rules);
  const reversed = runAggregation([...aFiles].reverse(), demoA.rules);

  const sameTwice = JSON.stringify(first.tables) === JSON.stringify(second.tables);
  const orderIndependent = JSON.stringify(forward.tables) === JSON.stringify(reversed.tables);
  record(
    "rerun",
    sameTwice && orderIndependent,
    `2回実行が一致:${sameTwice} / ファイル順を変えても一致:${orderIndependent}`
  );
}

// ------------------------------------------------------------
// 9. expected_vs_actual — 顧客の期待値との照合
// ------------------------------------------------------------
{
  // Demo B の商品別売上を「顧客が手作業で出した期待値」に見立てる。
  const files = demoB.build().map((f) => ({ name: f.name, header: f.data.header, rows: f.data.rows }));
  const result = runAggregation(files, demoB.rules);
  const table = result.tables[0];
  const amountCol = table.columns.indexOf("売上金額");
  const total = table.rows.reduce((acc, r) => acc + Number(r[amountCol]), 0);

  // 表記ゆれ（カンマ・円つき）を吸収して一致と判定できること。
  const matchesFormatted = compareCriterion(total.toLocaleString("en-US"), String(total));
  const matchesYen = compareCriterion(`${total.toLocaleString("en-US")}円`, String(total));
  // 値が違えば必ず不一致になること（甘い比較になっていないこと）。
  const rejectsWrong = !compareCriterion(String(total + 1), String(total));

  record(
    "expected_vs_actual",
    matchesFormatted && matchesYen && rejectsWrong,
    `合計${total.toLocaleString("ja-JP")} / 表記ゆれ吸収:${matchesFormatted && matchesYen} / 誤差検出:${rejectsWrong}`
  );
}

// ------------------------------------------------------------
// 10. cross_order_leakage — 注文間のデータ分離（§8）
// ------------------------------------------------------------
{
  const store = getStore();
  const now = new Date().toISOString();

  const makeOrder = (id: string, token: string) => ({
    id,
    accessToken: token,
    productId: "csv_monthly",
    productVersion: "p01-v1",
    status: "REQUIREMENTS_PENDING" as const,
    diagnosisStatus: "A" as const,
    diagnosisRuleVersion: "dx-v1",
    customerEmail: `${id}@example.com`,
    amountJpy: 59800,
    payment: {
      provider: "mock" as const,
      sessionId: `cs_${id}`,
      state: "paid" as const,
      amountJpy: 59800,
      verifiedAt: now,
      testMode: true,
    },
    requirements: null,
    structured: null,
    confirmedAt: null,
    qa: null,
    createdAt: now,
    updatedAt: now,
    internalNotes: [],
  });

  const orderA = makeOrder(newOrderId(), newAccessToken());
  const orderB = makeOrder(newOrderId(), newAccessToken());
  await store.createOrder(orderA);
  await store.createOrder(orderB);

  const secret = "顧客Aの機密売上データ";
  const fileA = await store.putFile(
    buildFileMeta({
      id: newFileId(),
      orderId: orderA.id,
      kind: "customer_input",
      originalName: "a.csv",
      sizeBytes: Buffer.byteLength(secret),
    }),
    { bytes: Buffer.from(secret), contentType: "text/plain" }
  );

  // (1) 別注文のIDで、Aのファイルを取得できないこと。
  const leaked = await store.getFile(orderB.id, fileA.id);
  // (2) Bのファイル一覧にAのファイルが混ざらないこと。
  const listB = await store.listFiles(orderB.id);
  // (3) 別注文のIDでAのファイルを削除できないこと。
  const deleted = await store.deleteFile(orderB.id, fileA.id);
  // (4) 削除が拒否された後もAからは読めること（巻き添え削除が無いこと）。
  const stillThere = await store.getFile(orderA.id, fileA.id);
  // (5) パストラバーサル文字列でストアへ到達できないこと。
  const traversal = await store.getOrderByToken("../../../../etc/passwd");

  const ok =
    leaked === null &&
    listB.length === 0 &&
    deleted === false &&
    stillThere !== null &&
    traversal === null;

  record(
    "cross_order_leakage",
    ok,
    `他注文からの取得:${leaked === null ? "拒否" : "到達"} / 一覧混入:${listB.length}件 / 他注文からの削除:${deleted ? "成功(NG)" : "拒否"} / トラバーサル:${traversal === null ? "拒否" : "到達"}`
  );
}

// ------------------------------------------------------------
// 追加: 正規化の境界値（納品物の正しさに直結するため必ず見る）
// ------------------------------------------------------------
{
  const dateCases: [string, string | null][] = [
    ["2026-04-01", "2026-04-01"],
    ["2026/4/1", "2026-04-01"],
    ["2026年4月1日", "2026-04-01"],
    ["20260401", "2026-04-01"],
    ["2026-04-01 10:30:00", "2026-04-01"],
    ["2026-02-30", null],  // 実在しない日付
    ["1/5/2026", null],    // 月日の順が曖昧なものは解釈しない
    ["", null],
  ];
  const amountCases: [string, number | null][] = [
    ["1,234", 1234],
    ["¥1,234", 1234],
    ["1234円", 1234],
    ["(1,234)", -1234],
    ["△1,234", -1234],
    ["-1234", -1234],
    ["abc", null],
    ["", null],
  ];

  const dateFails = dateCases.filter(([input, want]) => parseDate(input) !== want);
  const amountFails = amountCases.filter(([input, want]) => parseAmount(input) !== want);

  record(
    "normalization",
    dateFails.length === 0 && amountFails.length === 0,
    `日付${dateCases.length}件 / 金額${amountCases.length}件 （失敗 日付${dateFails.length} 金額${amountFails.length}）`
  );
}

// ------------------------------------------------------------
// 追加: 状態遷移表の健全性（§9）
// ------------------------------------------------------------
{
  const { ALLOWED_TRANSITIONS, canTransition } = await import("../lib/pro/types");
  // QAを経ずに納品へ進めないこと。仕様が退行したら必ずここで落ちる。
  const skipsQa = canTransition("IN_PRODUCTION", "READY_FOR_DELIVERY");
  const skipsConfirm = canTransition("REQUIREMENTS_SUBMITTED", "IN_PRODUCTION");
  const terminalsClosed =
    ALLOWED_TRANSITIONS.CLOSED.length === 0 &&
    ALLOWED_TRANSITIONS.CANCELLED.length === 0 &&
    ALLOWED_TRANSITIONS.REFUNDED.length === 0;

  record(
    "state_machine",
    !skipsQa && !skipsConfirm && terminalsClosed,
    `QA迂回:${skipsQa ? "可能(NG)" : "不可"} / 確認迂回:${skipsConfirm ? "可能(NG)" : "不可"} / 終端状態が閉じている:${terminalsClosed}`
  );
}

// ------------------------------------------------------------
// 追加: 決済の偽造耐性（§4）
// ------------------------------------------------------------
{
  process.env.PRO_PAYMENT_SECRET = "qa-only-secret-value-1234567890";
  const { mockProvider } = await import("../lib/pro/payments/mock-provider");

  const session = await mockProvider.createCheckoutSession({
    amountJpy: 59800,
    customerEmail: "buyer@example.com",
    returnUrl: "https://example.com/complete",
    metadata: { diagnosis_status: "A", diagnosis_rule_version: "dx-v1" },
  });

  const legit = await mockProvider.verifySession(session.sessionId);

  // 署名を1文字変えたセッションが通らないこと。
  const tamperedSig = session.sessionId.slice(0, -1) + (session.sessionId.endsWith("A") ? "B" : "A");
  const forgedSig = await mockProvider.verifySession(tamperedSig);

  // 金額を書き換えたペイロードが通らないこと。
  const body = session.sessionId.slice(3, session.sessionId.lastIndexOf("."));
  const payload = JSON.parse(Buffer.from(body, "base64url").toString("utf8"));
  payload.amountJpy = 1;
  const forgedBody = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const forgedAmount = await mockProvider.verifySession(
    `cs_${forgedBody}.${session.sessionId.slice(session.sessionId.lastIndexOf(".") + 1)}`
  );

  // 完全に出鱈目なセッションが通らないこと。
  const garbage = await mockProvider.verifySession("cs_hello.world");

  const ok =
    legit?.state === "paid" &&
    legit.amountJpy === 59800 &&
    forgedSig === null &&
    forgedAmount === null &&
    garbage === null;

  record(
    "payment_forgery",
    ok,
    `正規:${legit?.state} / 署名改ざん:${forgedSig === null ? "拒否" : "通過(NG)"} / 金額改ざん:${forgedAmount === null ? "拒否" : "通過(NG)"} / 出鱈目:${garbage === null ? "拒否" : "通過(NG)"}`
  );
}

// ------------------------------------------------------------
// 後片付けと集計
// ------------------------------------------------------------
await fs.rm(TMP_DIR, { recursive: true, force: true });

const failed = results.filter((r) => r.outcome === "FAIL");
console.log("\n" + "=".repeat(60));
console.log(`QA結果: ${results.length - failed.length} PASS / ${failed.length} FAIL（全${results.length}件）`);
if (failed.length > 0) {
  console.log("失敗:", failed.map((f) => f.id).join(", "));
  process.exit(1);
}
console.log("すべてのケースがPASSしました。");
