// ============================================================
// End-to-End テスト（§23 Definition of Done）
//
//   npm run dev        # 別ターミナルで
//   npx tsx scripts/pro-e2e.mts
//
// 架空顧客が
//   商品ページ → 診断 → テスト決済 → 注文 → 要件 → ファイル提出
//   → 顧客確認 → 制作 → QA → 納品 → 修正申告
// までCEO面談0回で完走できることを、実際のHTTP API経由で確認する。
//
// 併せてセキュリティ確認（§8）も同じ経路で行う。
// 画面のロジックではなくAPIを直接叩くので、
// 「UIで隠しているだけ」の穴があればここで露出する。
// ============================================================

// 商品ページのURLは実装側の Source of Truth から取得する。
// テストにURLを直書きすると、canonical route を変えたときに気づけない。
const { PRO_BASE_PATH } = await import("../lib/pro/product");

const BASE = process.env.PRO_E2E_BASE ?? "http://localhost:3000";
const OPS_PASSWORD = process.env.PRO_OPS_PASSWORD ?? "local-ops-password";

/**
 * Vercel Preview は Deployment Protection（SSO）配下にある。
 * Protection Bypass for Automation のトークンを全リクエストへ付けることで、
 * 保護を無効化せずにテストを通す。ローカル実行時は未設定で何も起きない。
 */
const BYPASS = process.env.PRO_E2E_BYPASS ?? "";

function withBypass(init: RequestInit = {}): RequestInit {
  if (!BYPASS) return init;
  return {
    ...init,
    headers: { ...(init.headers as Record<string, string> | undefined), "x-vercel-protection-bypass": BYPASS },
  };
}

let passed = 0;
let failed = 0;

function check(label: string, ok: boolean, detail = "") {
  if (ok) {
    passed++;
    console.log(`PASS  ${label}${detail ? ` — ${detail}` : ""}`);
  } else {
    failed++;
    console.log(`FAIL  ${label}${detail ? ` — ${detail}` : ""}`);
  }
}

async function api(
  path: string,
  init: RequestInit = {}
): Promise<{ status: number; body: Record<string, unknown> }> {
  const response = await fetch(`${BASE}${path}`, withBypass(init));
  let body: Record<string, unknown> = {};
  try {
    body = (await response.json()) as Record<string, unknown>;
  } catch {
    body = {};
  }
  return { status: response.status, body };
}

function json(payload: unknown): RequestInit {
  return {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  };
}

function ops(payload: unknown): RequestInit {
  return {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-pro-ops-password": OPS_PASSWORD },
    body: JSON.stringify(payload),
  };
}

/** A判定になる回答。診断ロジックが変わればここも落ちる（意図的）。 */
const ANSWERS_A = {
  input_format: "csv",
  format_stability: "same",
  file_count: "le12",
  row_count: "le50k",
  operations: ["aggregate", "normalize", "dedupe"],
  external_access: "no",
  output_format: "csv",
  environment: "windows",
};

/** C判定（対象外）になる回答。購入導線が閉じていることの確認に使う。 */
const ANSWERS_C = { ...ANSWERS_A, external_access: "yes" };

/** §16 で作る2件目の注文トークン。以降の分離確認で再利用する。 */
let secondaryToken = "";

console.log(`E2E: ${BASE}\n${"=".repeat(70)}`);

// ------------------------------------------------------------
// 0. 商品ページが表示できる
// ------------------------------------------------------------
{
  const response = await fetch(`${BASE}${PRO_BASE_PATH}`, withBypass());
  const html = await response.text();
  check(
    "商品ページが表示できる",
    response.status === 200 && html.includes("月末のCSV集計") && html.includes("59,800"),
    `status=${response.status}`
  );
  // Primary CTA が診断であること（問い合わせを主導線にしていない）。
  check("Primary CTAが診断である", html.includes("この作業を自動化できるか診断"));
}

// ------------------------------------------------------------
// 1. C判定では購入へ進めない（§3）
// ------------------------------------------------------------
{
  const { status, body } = await api(
    "/api/pro/checkout",
    json({ email: "ng@example.com", answers: ANSWERS_C })
  );
  check("C判定は購入を拒否", status === 403, `status=${status} / ${String(body.message ?? "").slice(0, 30)}`);
}

// ------------------------------------------------------------
// 1b. 回答なしでは購入セッションを作れない（診断の迂回を防ぐ）
// ------------------------------------------------------------
{
  const { status } = await api("/api/pro/checkout", json({ email: "ng@example.com" }));
  check("診断の迂回を拒否", status === 400, `status=${status}`);
}

// ------------------------------------------------------------
// 2. A判定 → 決済セッション作成
// ------------------------------------------------------------
const buyerEmail = `buyer+${Date.now()}@example.com`;
let sessionId = "";
{
  const { status, body } = await api(
    "/api/pro/checkout",
    json({ email: buyerEmail, answers: ANSWERS_A })
  );
  const redirectUrl = String(body.redirectUrl ?? "");
  sessionId = new URL(redirectUrl, BASE).searchParams.get("session") ?? "";
  check("A判定で決済セッションを作成", status === 200 && sessionId.length > 0, `testMode=${body.testMode}`);
}

// ------------------------------------------------------------
// 3. サーバー側検証で注文が作られる（§4）
// ------------------------------------------------------------
let token = "";
{
  const { status, body } = await api("/api/pro/checkout/verify", json({ sessionId }));
  token = String(body.accessToken ?? "");
  check(
    "サーバー側の決済確認で注文作成",
    status === 200 && token.length === 32 && body.created === true,
    `amount=${body.amountJpy}`
  );
}

// ------------------------------------------------------------
// 4. 冪等性: 同じセッションを再検証しても注文は増えない（§11）
// ------------------------------------------------------------
{
  const { body } = await api("/api/pro/checkout/verify", json({ sessionId }));
  check(
    "決済検証が冪等（二重注文なし）",
    body.accessToken === token && body.created === false,
    `created=${body.created}`
  );
}

// ------------------------------------------------------------
// 4b. 偽造セッションでは注文が作られない
// ------------------------------------------------------------
{
  const forged = sessionId.slice(0, -1) + (sessionId.endsWith("A") ? "B" : "A");
  const { status } = await api("/api/pro/checkout/verify", json({ sessionId: forged }));
  check("偽造セッションを拒否", status === 400, `status=${status}`);
}

// ------------------------------------------------------------
// 5. 注文状態の取得
// ------------------------------------------------------------
{
  const { status, body } = await api(`/api/pro/orders/${token}`);
  const order = body.order as Record<string, unknown>;
  check(
    "注文ページから状態を取得",
    status === 200 && order.status === "REQUIREMENTS_PENDING",
    `status=${order?.status}`
  );
}

// ------------------------------------------------------------
// 5b. 【Operation 04.1 回帰】購入直後のリダイレクト先が実在し、
//     同一注文を参照できること
//
// なぜ必要か:
//   旧実装では注文ページが Server Component として store を直接読んでいた。
//   Vercel ではページの関数とAPIの関数が別インスタンスになり、
//   fsストアの /tmp が共有されないため、APIは200を返すのにページは404になった。
//   従来のE2EはAPIしか叩いておらず、この不一致を一度も検知できなかった。
//   以降は「実Buyerが開くURL」をHTMLごと検証する。
// ------------------------------------------------------------
{
  // 購入完了画面が案内する2つの遷移先（実Buyerが必ず通る）。
  const orderPageUrl = `${BASE}/orders/${token}`;
  const requirementsUrl = `${BASE}/orders/${token}/requirements`;

  const orderPage = await fetch(orderPageUrl, withBypass());
  const orderHtml = await orderPage.text();

  const reqPage = await fetch(requirementsUrl, withBypass());
  const reqHtml = await reqPage.text();

  check(
    "購入後の注文ページが実在する（404でない）",
    orderPage.status === 200,
    `/orders/{token} -> ${orderPage.status}`
  );

  check(
    "購入後の要件記入ページが実在する（404でない）",
    reqPage.status === 200,
    `/orders/{token}/requirements -> ${reqPage.status}`
  );

  // ページが「別の注文」を指していないこと。
  // 画面はAPIから描画するため、HTMLにはトークンが埋め込まれている。
  check(
    "注文ページが同一注文を参照している",
    orderHtml.includes(token) && reqHtml.includes(token),
    `token埋め込み: order=${orderHtml.includes(token)} / requirements=${reqHtml.includes(token)}`
  );

  // ページとAPIが同じ注文で一致していること（インスタンス差の再発検知）。
  const viaApi = await api(`/api/pro/orders/${token}`);
  const apiOrder = viaApi.body.order as { accessToken?: string; status?: string } | undefined;
  check(
    "ページとAPIが同じ注文で一致する",
    viaApi.status === 200 && apiOrder?.accessToken === token,
    `API status=${viaApi.status} / accessToken一致=${apiOrder?.accessToken === token}`
  );

  // 存在しない注文で、注文の有無が漏れないこと。
  //
  // 注文ページはAPIから描画する殻になったため、実在・非実在のどちらでも
  // 同じ200の殻を返す。存在判定はAPI側が持ち、そこは404を返す。
  // 「ページの応答コードで注文の有無が分かる」状態になっていないことを見る
  //（旧実装のnotFound()を期待すると、設計ではなく実装詳細を固定してしまう）。
  const bogusToken = "a".repeat(32);
  const bogusPage = await fetch(`${BASE}/orders/${bogusToken}`, withBypass());
  const bogusHtml = await bogusPage.text();
  const realPage = await fetch(`${BASE}/orders/${token}`, withBypass());

  const bogusApi = await api(`/api/pro/orders/${bogusToken}`);

  check(
    "存在の有無がページ応答から判別できない",
    bogusPage.status === realPage.status && bogusApi.status === 404,
    `bogus=${bogusPage.status} / real=${realPage.status} / API(bogus)=${bogusApi.status}`
  );

  // 殻とはいえ、存在しない注文で注文内容が出ていないこと。
  check(
    "存在しない注文では注文内容を描画しない",
    !bogusHtml.includes("制作する内容") && !bogusHtml.includes("進行状況"),
    "注文セクションの非表示を確認"
  );

  // 形式不正なトークンは、アプリのストアへ触れるまでもなく拒否されること。
  //
  // 応答コードを404に固定しない: Vercel のエッジはパストラバーサル風のURLを
  // アプリへ渡す前に400で弾き、ローカルのNextは404を返す。
  // どちらも「拒否されている」点で正しいため、4xxであることと
  // 500になっていないことを確認する。
  const malformedPage = await fetch(`${BASE}/orders/${encodeURIComponent("../../etc/passwd")}`, withBypass());
  check(
    "形式不正なトークンは拒否される（4xx）",
    malformedPage.status >= 400 && malformedPage.status < 500,
    `-> ${malformedPage.status}`
  );
}

// ------------------------------------------------------------
// 6. ファイル提出（§8）
// ------------------------------------------------------------
let fileId = "";
{
  const csv = "売上日,店舗名,商品コード,商品名,数量,売上金額\n2026-05-01,青葉台店,TB-1001,豆,2,2560\n";
  const form = new FormData();
  form.append("file", new Blob([csv], { type: "text/csv" }), "sample.csv");
  form.append("kind", "customer_input");

  const response = await fetch(`${BASE}/api/pro/orders/${token}/files`, withBypass({ method: "POST", body: form }));
  const body = (await response.json()) as Record<string, unknown>;
  const saved = (body.saved ?? []) as { id: string }[];
  fileId = saved[0]?.id ?? "";
  check("CSVファイルの提出", response.status === 200 && fileId.length > 0, `saved=${saved.length}`);
}

// ------------------------------------------------------------
// 6b. 非対応ファイルは拒否される
// ------------------------------------------------------------
{
  const form = new FormData();
  form.append(
    "file",
    new Blob([new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x00, 0x01])], { type: "image/png" }),
    "evil.png"
  );
  const response = await fetch(`${BASE}/api/pro/orders/${token}/files`, withBypass({ method: "POST", body: form }));
  check("非対応ファイルを拒否", response.status === 400, `status=${response.status}`);
}

// ------------------------------------------------------------
// 7. 要件提出 → 構造化仕様の自動生成（§5 / §6）
// ------------------------------------------------------------
// criteria 型フィールドは「説明<US>期待値」の1文字列。
// フォームUIと同じ定数を使い、区切りの取り違えがテスト側で起きないようにする。
const { CRITERION_SEPARATOR: US } = await import("../lib/pro/requirements/schema");
{
  const answers = {
    os: "windows",
    browser: "chrome",
    input_format: "csv_cp932",
    file_count_max: "3",
    row_count_max: "15000",
    columns: ["売上日", "店舗名", "商品コード", "商品名", "数量", "売上金額"],
    date_column: "売上日",
    amount_column: "売上金額",
    current_steps: "各店舗のCSVをExcelへ貼り付けてピボットを作っています。",
    frequency: "monthly",
    duplicate_rule: "by_key",
    duplicate_columns: "伝票番号",
    required_columns: "店舗名、商品コード",
    status_column: "",
    target_statuses: "",
    return_handling: "exclude",
    output_format: "csv",
    aggregation_axes: ["month", "store", "product"],
    aggregation_axis_columns: "月別=売上日、店舗別=店舗名、商品別=商品名",
    aggregation_measures: ["sum_amount", "count_rows"],
    output_tables: "1. 店舗別の売上金額と件数\n2. 月別の売上金額\n3. 商品別の売上金額",
    expected_results: [`2026年5月の売上合計${US}2,560`, `2026年5月の件数${US}1`],
    notes: "3月だけ1行目に合計行が入ります。",
  };

  const { status, body } = await api(`/api/pro/orders/${token}/requirements`, json({ answers }));
  const structured = body.structured as Record<string, unknown> | undefined;
  const criteria = (structured?.acceptanceCriteria ?? []) as { id: string }[];

  check(
    "要件提出で構造化仕様を自動生成",
    status === 200 && body.status === "CONFIRMATION_PENDING" && criteria.length === 2,
    `AC=${criteria.map((c) => c.id).join(",")}`
  );

  // INPUT / PROCESS / OUTPUT / EDGE_CASES / ACCEPTANCE_CRITERIA が揃っていること。
  const hasAllSections =
    Boolean(structured?.input) &&
    Boolean(structured?.process) &&
    Boolean(structured?.output) &&
    Array.isArray(structured?.edgeCases) &&
    Array.isArray(structured?.acceptanceCriteria) &&
    Array.isArray(structured?.outOfScope);
  check("構造化仕様に必要な5構造が揃う", hasAllSections);
}

// ------------------------------------------------------------
// 8. 顧客確認なしでは制作へ進めない（§7）
// ------------------------------------------------------------
let orderId = "";
{
  const { body } = await api("/api/pro/ops/orders", { headers: { "x-pro-ops-password": OPS_PASSWORD } });
  const orders = (body.orders ?? []) as { id: string; accessToken: string }[];
  orderId = orders.find((o) => o.accessToken === token)?.id ?? "";

  const { status } = await api(`/api/pro/ops/orders/${orderId}/status`, ops({ status: "IN_PRODUCTION" }));
  check("顧客確認前の制作開始を拒否", status === 409, `status=${status}`);
}

// ------------------------------------------------------------
// 9. 顧客確認 → 制作開始
// ------------------------------------------------------------
{
  const { status, body } = await api(`/api/pro/orders/${token}/confirm`, { method: "POST" });
  check("顧客が仕様を確認", status === 200 && body.status === "CONFIRMED", `status=${body.status}`);

  const started = await api(`/api/pro/ops/orders/${orderId}/status`, ops({ status: "IN_PRODUCTION" }));
  check("確認後は制作開始できる", started.status === 200, `status=${started.body.status}`);
}

// ------------------------------------------------------------
// 10. QA未完了では納品準備へ進めない（§10）
// ------------------------------------------------------------
{
  const { status } = await api(`/api/pro/ops/orders/${orderId}/status`, ops({ status: "READY_FOR_DELIVERY" }));
  check("QA前の納品準備を拒否", status === 409, `status=${status}`);
}

// ------------------------------------------------------------
// 11. 期待値と実測値が食い違えばQAは通らない（§10）
// ------------------------------------------------------------
const QA_CASES_OK = [
  "normal", "missing", "duplicate", "unsupported", "corrupt",
  "zero_rows", "large_rows", "rerun", "cross_order_leakage",
].map((caseId) => ({ caseId, outcome: "pass", detail: "E2Eテストによる自動確認" }));

{
  const { body } = await api(
    `/api/pro/ops/orders/${orderId}/qa`,
    ops({ cases: QA_CASES_OK, actuals: { "AC-01": "9,999", "AC-02": "1" } })
  );
  const report = body.report as { passed: boolean } | undefined;
  check("期待値と不一致ならQA FAIL", report?.passed === false, `passed=${report?.passed}`);
}

// ------------------------------------------------------------
// 12. 期待値が一致すればQA PASS
// ------------------------------------------------------------
{
  const { body } = await api(
    `/api/pro/ops/orders/${orderId}/qa`,
    ops({ cases: QA_CASES_OK, actuals: { "AC-01": "2560", "AC-02": "1" } })
  );
  const report = body.report as { passed: boolean } | undefined;
  check("期待値一致でQA PASS", report?.passed === true, `passed=${report?.passed}`);
}

// ------------------------------------------------------------
// 12b. 記録の無いケースはPASSにならない（未実施を黙って通さない）
// ------------------------------------------------------------
{
  const { body } = await api(
    `/api/pro/ops/orders/${orderId}/qa`,
    ops({ cases: QA_CASES_OK.slice(0, 3), actuals: { "AC-01": "2560", "AC-02": "1" } })
  );
  const report = body.report as { passed: boolean } | undefined;
  check("未実施ケースがあればQA FAIL", report?.passed === false, `passed=${report?.passed}`);

  // 本筋を続けるため、完全なQAへ戻す。
  await api(
    `/api/pro/ops/orders/${orderId}/qa`,
    ops({ cases: QA_CASES_OK, actuals: { "AC-01": "2560", "AC-02": "1" } })
  );
}

// ------------------------------------------------------------
// 13. 納品（§12）
// ------------------------------------------------------------
{
  const ready = await api(`/api/pro/ops/orders/${orderId}/status`, ops({ status: "READY_FOR_DELIVERY" }));
  check("QA PASS後に納品準備へ", ready.status === 200, `status=${ready.body.status}`);

  const form = new FormData();
  form.append(
    "file",
    new Blob(["集計ツール本体（E2Eテスト用のダミー）"], { type: "text/plain" }),
    "monthly-tool.txt"
  );
  const response = await fetch(
    `${BASE}/api/pro/ops/orders/${orderId}/delivery`,
    withBypass({ method: "POST", headers: { "x-pro-ops-password": OPS_PASSWORD }, body: form })
  );
  const body = (await response.json()) as Record<string, unknown>;
  check("納品物の登録", response.status === 200 && body.status === "DELIVERED", `status=${body.status}`);
}

// ------------------------------------------------------------
// 14. 顧客が納品物をダウンロードできる
// ------------------------------------------------------------
let deliveryFileId = "";
{
  const { body } = await api(`/api/pro/orders/${token}/files`);
  const files = (body.files ?? []) as { id: string; kind: string }[];
  deliveryFileId = files.find((f) => f.kind === "delivery")?.id ?? "";

  const response = await fetch(`${BASE}/api/pro/orders/${token}/files/${deliveryFileId}`, withBypass());
  const text = await response.text();
  const disposition = response.headers.get("content-disposition") ?? "";
  const nosniff = response.headers.get("x-content-type-options") ?? "";

  check(
    "納品物をダウンロードできる",
    response.status === 200 && text.includes("集計ツール本体"),
    `status=${response.status}`
  );
  // ブラウザで実行させない（保存型XSSの防止）。
  check(
    "ダウンロードが添付扱い + nosniff",
    disposition.startsWith("attachment") && nosniff === "nosniff",
    `disposition=${disposition.slice(0, 20)}`
  );
}

// ------------------------------------------------------------
// 15. 修正申告（§13）
// ------------------------------------------------------------
{
  // 確認項目を指さないbugは受け付けない。
  const noCriterion = await api(
    `/api/pro/orders/${token}/revision`,
    json({ kind: "bug", body: "数字が合いません" })
  );
  check("確認項目を指さないbugを拒否", noCriterion.status === 400, `status=${noCriterion.status}`);

  const withCriterion = await api(
    `/api/pro/orders/${token}/revision`,
    json({ kind: "bug", body: "5月の合計が合いません", acceptanceCriterionId: "AC-01" })
  );
  check(
    "bugとして受付（AC紐づけあり）",
    withCriterion.status === 200 && withCriterion.body.status === "REVISION_REQUESTED",
    `kind=${withCriterion.body.kind}`
  );
}

// ------------------------------------------------------------
// 16. セキュリティ（§8）
// ------------------------------------------------------------
{
  // 別の注文を作り、注文間でデータが漏れないことをHTTP経由で確認する。
  const second = await api(
    "/api/pro/checkout",
    json({ email: `other+${Date.now()}@example.com`, answers: ANSWERS_A })
  );
  const otherSession = new URL(String(second.body.redirectUrl), BASE).searchParams.get("session") ?? "";
  const verified = await api("/api/pro/checkout/verify", json({ sessionId: otherSession }));
  const otherToken = String(verified.body.accessToken ?? "");
  // 後続の検証（削除依頼の分離確認）でも同じ注文を使う。
  // 受注上限に達したあとに新規作成しようとすると409になり、
  // テストが本題と無関係な理由で落ちるため。
  secondaryToken = otherToken;

  // (1) 他人のfileIdを自分のトークンで取得できないこと。
  const leak = await fetch(`${BASE}/api/pro/orders/${otherToken}/files/${fileId}`, withBypass());
  check("他注文のファイルへ到達できない", leak.status === 404, `status=${leak.status}`);

  // (2) 他人の納品物も同様。
  const leakDelivery = await fetch(`${BASE}/api/pro/orders/${otherToken}/files/${deliveryFileId}`, withBypass());
  check("他注文の納品物へ到達できない", leakDelivery.status === 404, `status=${leakDelivery.status}`);

  // (3) 存在しないトークンは404（存在するトークンと応答を変えない）。
  const bogus = await api(`/api/pro/orders/${"a".repeat(32)}`);
  check("存在しないトークンは404", bogus.status === 404, `status=${bogus.status}`);

  // (4) 形式不正なトークンでも500にならない。
  const malformed = await api(`/api/pro/orders/${encodeURIComponent("../../etc/passwd")}`);
  check("不正トークンで500にならない", malformed.status === 404, `status=${malformed.status}`);

  // (5) 運用APIは合言葉なしで開かない。
  const noAuth = await api("/api/pro/ops/orders");
  check("運用APIは未認証で401", noAuth.status === 401, `status=${noAuth.status}`);

  // (6) 誤った合言葉も拒否。
  const wrongAuth = await api("/api/pro/ops/orders", { headers: { "x-pro-ops-password": "wrong-password" } });
  check("誤った合言葉を拒否", wrongAuth.status === 401, `status=${wrongAuth.status}`);

  // (7) 顧客は delivery 種別のファイルを自分でアップロードできない
  //     （kind を偽装しても customer_input へ落とされる）。
  const form = new FormData();
  form.append("file", new Blob(["x,y\n1,2\n"], { type: "text/csv" }), "fake-delivery.csv");
  form.append("kind", "delivery");
  await fetch(`${BASE}/api/pro/orders/${otherToken}/files`, withBypass({ method: "POST", body: form }));
  const listed = await api(`/api/pro/orders/${otherToken}/files`);
  const kinds = ((listed.body.files ?? []) as { kind: string }[]).map((f) => f.kind);
  check("顧客は納品物種別を偽装できない", !kinds.includes("delivery"), `kinds=${kinds.join(",")}`);
}

// ------------------------------------------------------------
// 16b. 【Operation 04.2】データ削除依頼（§8 削除フロー）
//
// 顧客が自分の注文から、非同期で削除依頼を出せること。
// 依頼の実行（実削除）は今回の対象外。受付と記録までを検証する。
// ------------------------------------------------------------
{
  // 依頼前は未受付であること。
  const before = await api(`/api/pro/orders/${token}`);
  const beforeReq = (before.body.order as { deletionRequest?: unknown })?.deletionRequest;
  check("削除依頼は初期状態で未受付", beforeReq === null, `deletionRequest=${JSON.stringify(beforeReq)}`);

  // 顧客が依頼を送れること。
  const first = await api(
    `/api/pro/orders/${token}/deletion-request`,
    json({ note: "提出したCSVの削除をお願いします。" })
  );
  const firstReq = first.body.deletionRequest as { requestedAt: string; note: string | null } | undefined;
  check(
    "顧客が削除依頼を送信できる",
    first.status === 200 && first.body.created === true && Boolean(firstReq?.requestedAt),
    `created=${first.body.created}`
  );

  // 二重送信で状態が壊れないこと（受付日時がずれない）。
  const second = await api(
    `/api/pro/orders/${token}/deletion-request`,
    json({ note: "二重送信のテストです。" })
  );
  const secondReq = second.body.deletionRequest as { requestedAt: string } | undefined;
  check(
    "削除依頼の二重送信で状態が壊れない",
    second.status === 200 &&
      second.body.created === false &&
      secondReq?.requestedAt === firstReq?.requestedAt,
    `created=${second.body.created} / 受付日時が不変=${secondReq?.requestedAt === firstReq?.requestedAt}`
  );

  // 顧客画面から受付済みとして読めること。
  const after = await api(`/api/pro/orders/${token}`);
  const afterReq = (after.body.order as { deletionRequest?: { requestedAt: string } })?.deletionRequest;
  check(
    "顧客画面で受付済みを確認できる",
    Boolean(afterReq?.requestedAt),
    `requestedAt=${afterReq?.requestedAt ?? "なし"}`
  );

  // 他注文の削除依頼を閲覧・操作できないこと。
  // 別トークンで引いても、この注文の依頼は見えてはならない。
  const otherView = await api(`/api/pro/orders/${secondaryToken}`);
  const otherOrder = otherView.body.order as { deletionRequest?: unknown } | undefined;
  check(
    "他注文の削除依頼を閲覧できない",
    otherView.status === 200 && otherOrder?.deletionRequest === null,
    `別注文 status=${otherView.status} / deletionRequest=${JSON.stringify(otherOrder?.deletionRequest)}`
  );

  // 存在しないトークンへは依頼できない。
  const bogus = await api(`/api/pro/orders/${"a".repeat(32)}/deletion-request`, json({ note: "x" }));
  check("存在しない注文へは削除依頼できない", bogus.status === 404, `-> ${bogus.status}`);
}

// ------------------------------------------------------------
// 16c. 【Operation 04.2】運用コンソールの認証
//
// 認証を弱めていないこと、認証後に運用操作ができることを見る。
// ------------------------------------------------------------
{
  const noAuth = await api("/api/pro/ops/orders");
  const wrongAuth = await api("/api/pro/ops/orders", { headers: { "x-pro-ops-password": "wrong-password-value" } });
  const emptyAuth = await api("/api/pro/ops/orders", { headers: { "x-pro-ops-password": "" } });
  const ok = await api("/api/pro/ops/orders", { headers: { "x-pro-ops-password": OPS_PASSWORD } });

  check(
    "未認証ではOps操作不可",
    noAuth.status === 401 && wrongAuth.status === 401 && emptyAuth.status === 401,
    `none=${noAuth.status} wrong=${wrongAuth.status} empty=${emptyAuth.status}`
  );
  check("正しい合言葉でOps認証が成功する", ok.status === 200, `-> ${ok.status}`);

  // 運用画面に削除依頼が見えること（見落とし防止）。
  const listed = (ok.body.orders ?? []) as { accessToken: string; deletionRequest?: unknown }[];
  const mine = listed.find((o) => o.accessToken === token);
  check(
    "Ops側で削除依頼を確認できる",
    Boolean(mine && mine.deletionRequest),
    `該当注文のdeletionRequest=${JSON.stringify(mine?.deletionRequest ?? null)}`
  );
}

// ------------------------------------------------------------
// 17. 受注上限（§15）
//
// 上限値は環境ごとに違う（本番想定2件 / Buyer Test用Previewは余裕を持たせている）。
// 実際の設定値を運用APIから取得し、それを1件超えるまで注文を作って
// 必ず停止することを確認する。テスト側に数値を決め打ちしない。
// ------------------------------------------------------------
{
  const gateResp = await api("/api/pro/ops/orders", {
    headers: { "x-pro-ops-password": OPS_PASSWORD },
  });
  const gate = (gateResp.body.gate ?? {}) as { maxConcurrentOrders?: number };
  const cap = Number(gate.maxConcurrentOrders ?? 2);

  let blocked = false;
  let reason = "";
  let created = 0;

  // 上限 + 1 回まで試せば必ず止まるはず。止まらなければ実装側の異常。
  for (let i = 0; i <= cap; i++) {
    const { status, body } = await api(
      "/api/pro/checkout",
      json({ email: `cap+${Date.now()}-${i}@example.com`, answers: ANSWERS_A })
    );

    if (status === 409) {
      blocked = true;
      reason = String(body.reason ?? "");
      break;
    }
    if (status !== 200) break;

    const sid = new URL(String(body.redirectUrl), BASE).searchParams.get("session") ?? "";
    const verified = await api("/api/pro/checkout/verify", json({ sessionId: sid }));
    if (verified.status === 200) created++;
  }

  check(
    "受注上限に達したら購入を停止",
    blocked && reason === "capacity_full",
    `上限${cap}件 / 追加${created}件の後に停止 / reason=${reason || "停止しなかった"}`
  );
}

// ------------------------------------------------------------
// 18. 後片付け
//
// テストで作った注文を解放する。
// これをしないと、次に環境を使う人（Sales Agent）が
// 受注上限に当たって購入できない状態になる。
// ------------------------------------------------------------
{
  const { body } = await api("/api/pro/ops/orders", {
    headers: { "x-pro-ops-password": OPS_PASSWORD },
  });
  const orders = (body.orders ?? []) as { id: string; status: string }[];

  // 遷移表で許可された「枠を解放する遷移」だけを使う。
  const toCancel = ["PAID", "REQUIREMENTS_PENDING", "REQUIREMENTS_SUBMITTED", "CONFIRMATION_PENDING", "CONFIRMED"];
  const toClose = ["DELIVERED", "REVISION_REQUESTED"];

  let released = 0;
  for (const o of orders) {
    const target = toCancel.includes(o.status) ? "CANCELLED" : toClose.includes(o.status) ? "CLOSED" : null;
    if (!target) continue;
    const r = await api(`/api/pro/ops/orders/${o.id}/status`, ops({ status: target }));
    if (r.status === 200) released++;
  }

  const after = await api("/api/pro/ops/orders", {
    headers: { "x-pro-ops-password": OPS_PASSWORD },
  });
  const gateAfter = (after.body.gate ?? {}) as { purchaseEnabled?: boolean };

  check(
    "テスト後に環境が再利用可能",
    gateAfter.purchaseEnabled === true,
    `${released}件を解放 / purchaseEnabled=${gateAfter.purchaseEnabled}`
  );
}

console.log("=".repeat(70));
console.log(`E2E結果: ${passed} PASS / ${failed} FAIL`);
if (failed > 0) process.exit(1);
