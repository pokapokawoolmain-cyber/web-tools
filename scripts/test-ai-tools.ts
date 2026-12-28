/* eslint-disable no-console */
// AI 向けツールのテスト。実行: npm run test:ai-tools
// AI_TOOLS_URL=http://localhost:3110/api/mcp を付けると、窓口への実際の通信も確かめる
import assert from "node:assert/strict";
import { existsSync, readdirSync } from "node:fs";
import { AI_TOOLS, AiToolInputError } from "../lib/ai-tools/tools";
import { calcTakehome } from "../lib/takehome";
import { calcFurusatoLimit } from "../lib/furusato";

let n = 0;
const ok = (name: string, fn: () => void) => { fn(); n++; console.log("  ✓", name); };
const run = (name: string, input: unknown) => AI_TOOLS.find((t) => t.name === name)!.run(input);

ok("名前は重複なし・英小文字と_だけ・64字以内、説明と例がある", () => {
  assert.equal(new Set(AI_TOOLS.map((t) => t.name)).size, AI_TOOLS.length);
  for (const t of AI_TOOLS) { assert.match(t.name, /^[a-z][a-z0-9_]{0,63}$/); assert.ok(t.title && t.description && t.example, t.name); }
});
ok("手取り・ふるさと納税は画面のツールと同じ値", () => {
  for (const x of [1_000_000, 3_000_000, 6_000_000, 12_000_000, 40_000_000]) {
    assert.equal(run("calculate_takehome_pay", { annual_income: x }).result.annual_net, calcTakehome(x).annualNet);
    assert.equal(run("calculate_furusato_limit", { annual_income: x, has_spouse: true }).result.limit, calcFurusatoLimit({ income: x, hasSpouse: true, generalDependents: 0 }).limit);
  }
});
ok("逆算した年収から手取りを計算すると、希望の手取りに戻る（上限まで）", () => {
  for (const net of [1_200_000, 3_600_000, 8_000_000, 16_000_000]) {
    const gross = run("calculate_required_salary", { target_annual_net: net }).result.required_annual_income as number;
    assert.ok(gross <= 40_000_000, `${net} → ${gross}`);
    assert.ok(Math.abs(calcTakehome(gross).annualNet - net) <= 5, `${net} → ${gross}`);
  }
});
ok("ボーナス・住民税・消費税", () => {
  const b = run("calculate_bonus_takehome", { bonus: 500_000, previous_month_salary: 250_000 }).result as Record<string, number>;
  assert.equal(b.net + b.social_insurance + b.income_tax, 500_000);
  assert.equal(run("calculate_resident_tax", { annual_income: 1_190_000 }).result.is_exempt, true);
  assert.equal(run("calculate_resident_tax", { annual_income: 1_200_000 }).result.is_exempt, false);
  const c = run("compare_invoice_consumption_tax", { sales_tax_included: 6_600_000, purchases_tax_included: 1_100_000, business_category: "service", tax_year: 2027 }).result;
  assert.deepEqual([c.special_rule, c.special_rule_tax, c.simplified_tax, c.general_tax], ["3割特例", 180_000, 300_000, 500_000]);
  const corp = run("compare_invoice_consumption_tax", { sales_tax_included: 6_600_000, business_category: "service", tax_year: 2027, entity: "corporation" }).result;
  assert.equal(corp.special_rule_tax, null);
  assert.throws(() => run("compare_invoice_consumption_tax", { sales_tax_included: 1, purchases_tax_included: 1, non_invoice_purchases_tax_included: 2, business_category: "retail" }), AiToolInputError);
});
ok("四十九日は命日を1日目と数え、存在しない日付は断る", () => {
  const r = run("get_memorial_service_dates", { death_date: "2026-12-10" }).result;
  assert.equal(r.day49, "2027年1月27日（水）");
  assert.equal(r.nearest_saturday_on_or_before, "2027年1月23日（土）");
  assert.equal(r.nearest_sunday_on_or_before, "2027年1月24日（日）");
  for (const d of ["2026-02-30", "2026-13-01"]) assert.throws(() => run("get_memorial_service_dates", { death_date: d }), AiToolInputError);
});
ok("和暦は改元の日で切り替わり、無い年は断る", () => {
  const j = (date: string) => run("convert_date_to_japanese_era", { date }).result.japanese_date;
  assert.equal(j("1989-01-07"), "昭和64年1月7日");
  assert.equal(j("1989-01-08"), "平成元年1月8日");
  assert.equal(j("2019-04-30"), "平成31年4月30日");
  assert.equal(j("2019-05-01"), "令和元年5月1日");
  const y = (era: string, year: number) => run("convert_japanese_era_to_year", { era, year }).result.western_year;
  assert.deepEqual([y("昭和", 58), y("昭和", 64), y("平成", 31), y("令和", 8), y("大正", 15), y("明治", 45)], [1983, 1989, 2019, 2026, 1926, 1912]);
  for (const [e, x] of [["昭和", 65], ["平成", 32], ["大正", 16], ["明治", 46]] as const) assert.throws(() => y(e, x), AiToolInputError);
});
ok("忌み言葉・大字・ツール検索", () => {
  assert.equal((run("check_taboo_words", { text: "二人の未来は終わりません", scene: "wedding" }).result.hits as unknown[]).length > 0, true);
  assert.equal((run("check_taboo_words", { text: "ご結婚おめでとうございます", scene: "wedding" }).result.hits as unknown[]).length, 0);
  assert.equal(run("format_envelope_amount", { amount: 30_000 }).result.formal_text, "金参萬円也");
  assert.equal(run("format_envelope_amount", { amount: 40_000 }).result.contains_avoided_digits, true);
  const t = run("find_browser_tool", { query: "PDF 結合" }).result.tools as { url: string }[];
  assert.ok(t.some((x) => x.url.endsWith("/tools/pdf-merge")));
  assert.equal((run("find_browser_tool", { query: "ぬぬぬぬ" }).result.tools as unknown[]).length, 0);
});
ok("範囲外・型違いの入力は断る", () => {
  assert.throws(() => run("calculate_takehome_pay", { annual_income: -1 }));
  assert.throws(() => run("calculate_takehome_pay", { annual_income: 50_000_000 }));
  assert.throws(() => run("calculate_takehome_pay", { annual_income: "500万" }));
  assert.throws(() => run("check_taboo_words", { text: "あ".repeat(5001), scene: "wedding" }));
});
ok("案内するページが実在する", () => {
  const dirs = new Set([...readdirSync("app/tools/(tools)"), ...readdirSync("app/tools")]);
  const pages = [
    run("calculate_takehome_pay", { annual_income: 1 }), run("calculate_required_salary", { target_annual_net: 1 }), run("calculate_bonus_takehome", { bonus: 1, previous_month_salary: 0 }),
    run("calculate_furusato_limit", { annual_income: 1 }), run("calculate_resident_tax", { annual_income: 1 }), run("compare_invoice_consumption_tax", { sales_tax_included: 1, business_category: "retail" }),
    run("get_memorial_service_dates", { death_date: "2026-01-01" }), run("convert_date_to_japanese_era", { date: "2026-01-01" }), run("check_taboo_words", { text: "あ", scene: "wedding" }), run("format_envelope_amount", { amount: 1 }),
  ].map((o) => new URL(o.page).pathname);
  for (const p of pages) assert.ok(dirs.has(p.split("/")[2]) || existsSync(`app${p}`), p);
});

async function http(url: string) {
  const send = async (body: unknown, extra: Record<string, string> = {}) => {
    const r = await fetch(url, { method: "POST", signal: AbortSignal.timeout(60_000), headers: { "content-type": "application/json", accept: "application/json, text/event-stream", ...extra }, body: typeof body === "string" ? body : JSON.stringify(body) });
    const text = await r.text();
    const line = text.split("\n").find((l) => l.startsWith("data:"));
    let json; try { json = JSON.parse(line ? line.slice(5) : text); } catch { json = null; }
    return { status: r.status, json };
  };
  const rpc = (method: string, params: unknown = {}) => send({ jsonrpc: "2.0", id: 1, method, params }, { "mcp-protocol-version": "2025-06-18" });
  const init = await rpc("initialize", { protocolVersion: "2025-06-18", capabilities: {}, clientInfo: { name: "test", version: "1" } });
  assert.equal(init.json.result.serverInfo.name, "ToolBoxJP");
  const list = (await rpc("tools/list")).json.result.tools;
  assert.equal(list.length, AI_TOOLS.length);
  for (const t of list) { assert.equal(t.annotations.readOnlyHint, true); assert.ok(t.title); assert.equal(t.inputSchema.type, "object"); }
  const call = async (name: string, args: unknown) => (await rpc("tools/call", { name, arguments: args })).json;
  const good = await call("calculate_takehome_pay", { annual_income: 6_000_000, has_spouse: true });
  assert.equal(good.result.structuredContent.result.annual_net, calcTakehome(6_000_000, { hasSpouse: true }).annualNet);
  const era = await call("convert_japanese_era_to_year", { era: "平成", year: 40 });
  assert.equal(era.result.isError, true); assert.match(era.result.content[0].text, /平成は31年まで/);
  const bad = await call("calculate_takehome_pay", { annual_income: "abc" });
  assert.ok(bad.error || bad.result.isError);
  const none = await call("no_such_tool", {});
  assert.ok(none.error || none.result.isError);
  assert.equal((await send("x".repeat(70_000))).status, 413);
  assert.ok((await send("{こわれた")).status >= 400);
  console.log("  ✓ 窓口への通信（一覧・呼び出し・エラー・大きすぎる要求）"); n++;
}

(async () => {
  if (process.env.AI_TOOLS_URL) await http(process.env.AI_TOOLS_URL);
  console.log(`\n${n} passed`);
})().catch((e) => { console.error(e); process.exit(1); });
