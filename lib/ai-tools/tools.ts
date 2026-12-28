// ============================================================
// AI（ChatGPT・Claude など）が道具として呼び出せるツールの定義
//
// - 計算は画面のツールと同じ lib/ の関数を使う（数値の食い違いを作らない）
// - すべて読み取り専用。入力も結果も保存しない
// - 名前・説明は実際の動きだけを書く（他のツールより優先させる書き方はしない）
// - 受付窓口は app/api/mcp/route.ts、使い方のページは app/ai-tools/page.tsx
// ============================================================
import { z } from "zod";
import { TOOLS } from "@/data/tools";
import { hasAvoidedDigits, toDaijiAmount } from "@/lib/envelope";
import { calcFurusatoLimit } from "@/lib/furusato";
import { findImikotoba, IMI_SCENES } from "@/lib/imikotoba";
import { calcInvoiceTax, DEEMED_PURCHASE_RATES, type BusinessCategory, type TaxYear } from "@/lib/invoice-tax-simulator";
import { formatJpDate, memorialPlan } from "@/lib/memorial-dates";
import { calcResidentTax } from "@/lib/resident-tax";
import { calcBonusTakehome, calcRequiredIncome, calcTakehome, SOCIAL_INSURANCE_YEAR_LABEL, TAX_YEAR_LABEL } from "@/lib/takehome";
import { searchTools, toSearchEntries } from "@/lib/tool-search";
import { ERAS, getEto, toWareki } from "@/lib/wareki";

export type AiToolOutput = {
  /** 結論（AI がそのまま引用できる短い文） */
  summary: string;
  result: Record<string, unknown>;
  /** 計算の前提・注意 */
  assumptions?: string[];
  /** 同じ計算を画面で確かめられるページ */
  page: string;
};

export type AiTool = {
  name: string;
  title: string;
  description: string;
  /** 使い方ページに載せる質問の例 */
  example: string;
  inputSchema: z.ZodObject;
  run: (input: unknown) => AiToolOutput;
};

/** 入力に問題があるとき。文面をそのまま AI に返す（内部の例外と区別する） */
export class AiToolInputError extends Error {}

const SITE = "https://www.toolboxjp.com";
const page = (path: string) => `${SITE}${path}`;
const yen = (n: number) => `${Math.round(n).toLocaleString("ja-JP")}円`;

function defineTool<S extends z.ZodObject>(t: {
  name: string; title: string; description: string; example: string; inputSchema: S; run: (input: z.infer<S>) => AiToolOutput;
}): AiTool {
  return { ...t, run: (input) => t.run(t.inputSchema.parse(input)) };
}

// 所得税の計算は課税所得4,000万円以下を対象にしているため、入力もその範囲に限る
const MAX_INCOME = 40_000_000;
const income = (label: string) => z.number().int().min(0).max(MAX_INCOME).describe(`${label}（円）。500万円なら 5000000`);
const family = {
  has_spouse: z.boolean().default(false).describe("配偶者控除の対象になる配偶者がいるか（配偶者の給与収入がおおむね136万円以下）"),
  general_dependents: z.number().int().min(0).max(10).default(0).describe("一般の扶養親族（16〜18歳・23歳以上など）の人数。15歳以下の子は含めない"),
  specific_dependents: z.number().int().min(0).max(10).default(0).describe("特定扶養親族（19〜22歳）の人数"),
};
const ESTIMATE = "給与所得だけの会社員を想定した概算。実際の金額は勤務先・自治体・各種控除で変わります";
const TAX_BASIS = `${TAX_YEAR_LABEL}の所得税と、同じ所得にかかる翌年度の住民税、${SOCIAL_INSURANCE_YEAR_LABEL}の社会保険料率（協会けんぽ東京支部・40歳未満）で計算`;

/** 実在する日付だけを通す */
function parseYmd(ymd: string): { y: number; m: number; d: number } {
  const [y, m, d] = ymd.split("-").map(Number);
  const t = new Date(Date.UTC(y, m - 1, d));
  if (t.getUTCFullYear() !== y || t.getUTCMonth() !== m - 1 || t.getUTCDate() !== d) {
    throw new AiToolInputError(`${ymd} は存在しない日付です。`);
  }
  return { y, m, d };
}
const ymdSchema = (label: string) => z.string().regex(/^\d{4}-\d{2}-\d{2}$/).describe(`${label}（YYYY-MM-DD）`);

const searchEntries = toSearchEntries(TOOLS);
const SCENE_IDS = IMI_SCENES.map((s) => s.id) as [string, ...string[]];
const CATEGORY_IDS = Object.keys(DEEMED_PURCHASE_RATES) as [BusinessCategory, ...BusinessCategory[]];

export const AI_TOOLS: AiTool[] = [
  defineTool({
    name: "calculate_takehome_pay",
    title: "年収から手取りを計算",
    description: "日本の会社員の額面年収から、年間・月あたりの手取り、所得税、住民税、社会保険料の概算を返します。配偶者控除と扶養控除に対応します。",
    example: "年収600万円、配偶者を扶養している場合の手取りは？",
    inputSchema: z.object({ annual_income: income("額面の年収（賞与を含む）"), ...family }),
    run: (i) => {
      const r = calcTakehome(i.annual_income, { hasSpouse: i.has_spouse, generalDependents: i.general_dependents, specificDependents: i.specific_dependents });
      return {
        summary: `額面年収${yen(i.annual_income)}の手取りは年間 約${yen(r.annualNet)}（月あたり 約${yen(r.monthlyNet)}）です。`,
        result: { annual_net: r.annualNet, monthly_net: r.monthlyNet, social_insurance: r.socialInsurance, income_tax: r.incomeTax, resident_tax: r.residenceTax },
        assumptions: [TAX_BASIS, ESTIMATE],
        page: page("/tools/net-income"),
      };
    },
  }),
  defineTool({
    name: "calculate_required_salary",
    title: "希望の手取りから必要な年収を逆算",
    description: "希望する年間の手取り額から、日本の会社員（独身・扶養なし）に必要な額面年収の概算を返します。月の手取りから求めるときは12倍した額を入れます。",
    example: "手取りで月30万円ほしい。額面年収はいくら必要？",
    inputSchema: z.object({ target_annual_net: z.number().int().min(1).max(16_000_000).describe("希望する年間の手取り（円）。月30万円なら 3600000") }),
    run: (i) => {
      const gross = calcRequiredIncome(i.target_annual_net);
      return {
        summary: `年間の手取り${yen(i.target_annual_net)}に必要な額面年収は 約${yen(gross)}です。`,
        result: { required_annual_income: gross, required_monthly_average: Math.round(gross / 12) },
        assumptions: [TAX_BASIS, "独身・扶養なしで計算", ESTIMATE],
        page: page("/tools/takehome-reverse"),
      };
    },
  }),
  defineTool({
    name: "calculate_bonus_takehome",
    title: "ボーナスの手取りを計算",
    description: "日本の会社員の賞与の額面から、社会保険料と源泉所得税を引いた手取りの概算を返します。",
    example: "ボーナス50万円、前月の給与（社会保険料を引いた後）が25万円なら手取りは？",
    inputSchema: z.object({
      bonus: z.number().int().min(1).max(100_000_000).describe("賞与の額面（円）"),
      previous_month_salary: z.number().int().min(0).max(100_000_000).describe("前月の給与から社会保険料を引いた後の金額（円）。額面ではない"),
      dependents: z.number().int().min(0).max(3).default(0).describe("源泉徴収で数える扶養親族等の人数（0〜3人に対応）"),
      is_40_to_64: z.boolean().default(false).describe("40〜64歳か（介護保険料がかかる）"),
    }),
    run: (i) => {
      const r = calcBonusTakehome(i.bonus, i.previous_month_salary, i.dependents, i.is_40_to_64);
      return {
        summary: `賞与${yen(i.bonus)}の手取りは 約${yen(r.net)}（額面の${r.netRate}%）です。`,
        result: {
          net: r.net, net_rate_percent: r.netRate, social_insurance: r.socialInsurance, health_insurance: r.healthInsurance, child_support: r.childSupport,
          pension: r.pension, employment_insurance: r.employmentInsurance, income_tax: r.incomeTax, income_tax_rate_percent: r.taxRate,
        },
        assumptions: [
          `${SOCIAL_INSURANCE_YEAR_LABEL}の料率・協会けんぽ東京支部・扶養控除等申告書を提出済みとして計算`,
          "前月の給与がない場合や、賞与が前月の給与の10倍を超える場合は、税額の求め方が異なるため対象外",
        ],
        page: page("/tools/bonus-takehome"),
      };
    },
  }),
  defineTool({
    name: "calculate_furusato_limit",
    title: "ふるさと納税の上限額を計算",
    description: "日本の会社員の年収と家族構成から、自己負担2,000円で済むふるさと納税の上限額の目安を返します。",
    example: "年収700万円、大学生の子が1人いる場合のふるさと納税の上限は？",
    inputSchema: z.object({ annual_income: income("額面の年収"), ...family }),
    run: (i) => {
      const r = calcFurusatoLimit({ income: i.annual_income, hasSpouse: i.has_spouse, generalDependents: i.general_dependents, specificDependents: i.specific_dependents });
      return {
        summary: r.limit > 0 ? `ふるさと納税の上限額の目安は ${yen(r.limit)}です。` : "住民税の所得割がかからない見込みのため、ふるさと納税による控除は受けられない見込みです。",
        result: { limit: r.limit, income_tax_rate: r.incomeTaxRate, resident_tax_income_levy: r.residentIncomeLevy },
        assumptions: [TAX_BASIS, "住宅ローン控除・医療費控除・iDeCo などは含まない（使っている場合、上限は下がることがある）", ESTIMATE],
        page: page("/tools/furusato-simulator"),
      };
    },
  }),
  defineTool({
    name: "calculate_resident_tax",
    title: "住民税を計算",
    description: "日本の会社員の年収と扶養人数から、翌年度にかかる住民税の目安と、非課税の目安に当たるかを返します。",
    example: "年収400万円の翌年の住民税は月いくら？",
    inputSchema: z.object({
      annual_income: income("額面の年収"),
      dependents: z.number().int().min(0).max(10).default(0).describe("扶養親族の人数（配偶者を含む）。1人33万円の控除として概算する"),
    }),
    run: (i) => {
      const r = calcResidentTax(i.annual_income, i.dependents);
      return {
        summary: r.isExempt ? "住民税は非課税の目安に当たります（基準は自治体により異なります）。" : `住民税の目安は年間 約${yen(r.total)}（月あたり 約${yen(r.monthly)}）です。`,
        result: { annual_total: r.total, monthly: r.monthly, income_levy: r.incomeLevy, per_capita_levy: r.perCapitaLevy, is_exempt: r.isExempt },
        assumptions: ["2026年の給与収入に対して、2027年6月から納める分（令和9年度分）を計算", "均等割は5,000円、非課税の判定は1級地の基準", ESTIMATE],
        page: page("/tools/resident-tax"),
      };
    },
  }),
  defineTool({
    name: "compare_invoice_consumption_tax",
    title: "インボイスの消費税を3方式で比較",
    description: "日本の個人事業主・法人の売上と仕入れから、特例（2割・3割）、簡易課税、本則課税の消費税の納税額を試算して比べます。",
    example: "個人事業主、売上660万円、経費110万円のサービス業。2027年分の消費税はどの方式が安い？",
    inputSchema: z.object({
      sales_tax_included: z.number().int().min(0).max(1_000_000_000).describe("年間の課税売上高（税込・円）"),
      purchases_tax_included: z.number().int().min(0).max(1_000_000_000).default(0).describe("年間の課税仕入れ・経費（税込・円）"),
      non_invoice_purchases_tax_included: z.number().int().min(0).max(1_000_000_000).default(0).describe("上のうち、インボイスのない相手からの仕入れ（税込・円）"),
      business_category: z.enum(CATEGORY_IDS).describe(`簡易課税の事業区分。${CATEGORY_IDS.map((k) => `${k}=${DEEMED_PURCHASE_RATES[k].label}`).join("、")}`),
      tax_rate: z.enum(["10", "8"]).default("10").describe("消費税率（%）"),
      tax_year: z.number().int().min(2026).max(2030).default(2026).describe("申告する年分（西暦）"),
      entity: z.enum(["individual", "corporation"]).default("individual").describe("individual=個人事業主、corporation=法人"),
    }),
    run: (i) => {
      if (i.non_invoice_purchases_tax_included > i.purchases_tax_included) {
        throw new AiToolInputError("インボイスのない仕入れが、仕入れの合計を超えています。合計の内数で入力してください。");
      }
      const r = calcInvoiceTax({
        salesTaxIncluded: i.sales_tax_included, purchasesTaxIncluded: i.purchases_tax_included, nonInvoicePurchasesTaxIncluded: i.non_invoice_purchases_tax_included,
        category: i.business_category, taxRate: i.tax_rate === "8" ? 0.08 : 0.1, taxYear: i.tax_year as TaxYear, entity: i.entity,
      });
      const label = { reduced: r.specialLabel ?? "特例", simplified: "簡易課税", general: "本則課税" }[r.cheapest];
      const amount = { reduced: r.reducedSpecialTax ?? 0, simplified: r.simplifiedTax, general: r.generalTax }[r.cheapest];
      return {
        summary: `試算では${label}の納税額がいちばん少なく、約${yen(amount)}です。`,
        result: { lowest_method: label, special_rule: r.specialLabel, special_rule_tax: r.reducedSpecialTax, simplified_tax: r.simplifiedTax, general_tax: r.generalTax, tax_on_sales: r.taxOnSales, tax_on_purchases: r.taxOnPurchases },
        assumptions: [
          "特例は、インボイス登録で課税事業者になった人などの要件を満たす場合だけ使えます",
          "簡易課税は、基準期間の課税売上高が5,000万円以下で、事前の届出が必要です",
          "法人は課税期間の区切りで使える特例が変わります。本則課税の経過措置は年の平均割合で近似しています",
          "申告の前に、税務署または税理士に確認してください",
        ],
        page: page("/tools/invoice-tax-simulator"),
      };
    },
  }),
  defineTool({
    name: "get_memorial_service_dates",
    title: "四十九日・百箇日の日付を計算",
    description: "命日から、四十九日と百箇日の日付、四十九日の直前の土日、三月またぎ・年末年始に当たるかを返します。命日を1日目と数えます。",
    example: "命日が2026年12月10日のとき、四十九日はいつ？ 直前の土日は？",
    inputSchema: z.object({ death_date: ymdSchema("命日") }),
    run: (i) => {
      parseYmd(i.death_date);
      const p = memorialPlan(i.death_date);
      if (!p) throw new AiToolInputError("命日を読み取れませんでした。YYYY-MM-DD の形で入力してください。");
      return {
        summary: `四十九日は${formatJpDate(p.day49)}、百箇日は${formatJpDate(p.day100)}です。`,
        result: {
          day49: formatJpDate(p.day49), day100: formatJpDate(p.day100),
          nearest_saturday_on_or_before: formatJpDate(p.weekendBefore.sat), nearest_sunday_on_or_before: formatJpDate(p.weekendBefore.sun),
          spans_three_months: p.spansThreeMonths, overlaps_new_year_holidays: p.newYearOverlap,
        },
        assumptions: ["命日を1日目と数えています。関西などでは前日から数える地域があり、1日早くなります", "日取りは寺院とご家族で確認してください"],
        page: page("/tools/houyou-calculator"),
      };
    },
  }),
  defineTool({
    name: "convert_date_to_japanese_era",
    title: "西暦の日付を和暦に変換",
    description: "西暦の日付を、明治から令和までの和暦と、その年の干支に変換します。改元の日付を区別します。",
    example: "1989年1月7日は昭和？ 平成？",
    inputSchema: z.object({ date: ymdSchema("西暦の日付") }),
    run: (i) => {
      const { y, m, d } = parseYmd(i.date);
      const w = toWareki(y, m, d);
      if (!w) throw new AiToolInputError("明治元年（1868年1月25日）より前の日付には対応していません。");
      const eto = getEto(y);
      return {
        summary: `${y}年${m}月${d}日は${w.text}${m}月${d}日です。`,
        result: { era: w.era, year_in_era: w.yearInEra, japanese_date: `${w.text}${m}月${d}日`, zodiac_animal: `${eto.sign}（${eto.animal}）` },
        page: page("/tools/wareki-converter"),
      };
    },
  }),
  defineTool({
    name: "convert_japanese_era_to_year",
    title: "和暦の年を西暦に変換",
    description: "明治から令和までの和暦の年を西暦に変換します。平成40年のように、その元号に無い年はエラーを返します。",
    example: "昭和58年は西暦何年？",
    inputSchema: z.object({
      era: z.enum(["令和", "平成", "昭和", "大正", "明治"]).describe("元号"),
      year: z.number().int().min(1).max(99).describe("元号の年。元年は 1"),
    }),
    run: (i) => {
      const at = ERAS.findIndex((e) => e.name === i.era);
      const western = ERAS[at].startY + i.year - 1;
      const next = ERAS[at - 1];
      if (next && western > next.startY) {
        throw new AiToolInputError(`${i.era}は${next.startY - ERAS[at].startY + 1}年までです。${i.era}${i.year}年は存在しません。`);
      }
      const eto = getEto(western);
      return {
        summary: `${i.era}${i.year === 1 ? "元" : i.year}年は西暦${western}年です。`,
        result: { western_year: western, zodiac_animal: `${eto.sign}（${eto.animal}）` },
        page: page("/tools/wareki-converter"),
      };
    },
  }),
  defineTool({
    name: "check_taboo_words",
    title: "忌み言葉をチェック",
    description: "結婚式・弔事・お見舞い・開店祝い・出産祝い・新築祝いの文章から、避けるのが一般的な言葉を探し、言い換えの例を返します。文章は保存しません。",
    example: "結婚式のスピーチ原稿に、使わないほうがいい言葉がないか確認して",
    inputSchema: z.object({
      text: z.string().min(1).max(5000).describe("確認する文章（5,000字まで）。氏名や連絡先は不要なので、含めないことを勧める"),
      scene: z.enum(SCENE_IDS).describe(`場面。${IMI_SCENES.map((s) => `${s.id}=${s.label}`).join("、")}`),
    }),
    run: (i) => {
      const scene = IMI_SCENES.find((s) => s.id === i.scene)!;
      const hits = findImikotoba(i.text, scene.id);
      return {
        summary: hits.length ? `「${scene.label}」で避けたい言葉が${hits.length}か所見つかりました。` : `「${scene.label}」で避けたい言葉は、辞書の範囲では見つかりませんでした。`,
        result: {
          hits: hits.map((h) => ({ found: h.text, position: h.start, category: h.word.category, suggestion: h.word.alt ?? "文ごと書き換える", severity: h.word.soft ? "文脈で判断" : "避けるのが一般的" })),
        },
        assumptions: ["辞書にある言葉だけを調べています。地域や宗派、相手との関係で考え方は変わります"],
        page: page("/tools/imikotoba-checker"),
      };
    },
  }),
  defineTool({
    name: "format_envelope_amount",
    title: "香典・祝儀の金額を大字に変換",
    description: "香典袋や祝儀袋の中袋に書く金額を、「金壱萬円也」のような大字に変換します。4や9を含む金額には注意を付けます。",
    example: "香典3万円は、中袋にどう書く？",
    inputSchema: z.object({ amount: z.number().int().min(1).max(99_999_999).describe("金額（円）") }),
    run: (i) => {
      const text = toDaijiAmount(String(i.amount));
      const avoided = hasAvoidedDigits(String(i.amount));
      return {
        summary: `${yen(i.amount)}は「${text}」と書きます。`,
        result: { formal_text: text, contains_avoided_digits: avoided },
        assumptions: avoided ? ["4（死）や9（苦）を思わせる金額は、香典・祝儀では避けるのが一般的です"] : undefined,
        page: page("/tools/koden-maker"),
      };
    },
  }),
  defineTool({
    name: "find_browser_tool",
    title: "ToolBoxJP のブラウザツールを探す",
    description: "PDFの結合や圧縮、画像の変換、回線速度の測定など、ブラウザで使う ToolBoxJP の無料ツールを探し、ページのURLを返します。ファイルの処理自体は行いません。",
    example: "PDFをまとめて1つにできるページを教えて",
    inputSchema: z.object({ query: z.string().min(1).max(100).describe("やりたいこと。例「PDF 結合」「HEIC JPG」") }),
    run: (i) => {
      const tools = searchTools(searchEntries, i.query, 5).map((h) => ({ title: h.entry.title, description: h.entry.description, url: page(h.entry.href) }));
      return {
        summary: tools.length ? `${tools.length}件見つかりました。いちばん近いのは「${tools[0].title}」です。` : "合うツールは見つかりませんでした。",
        result: { tools },
        page: page("/tools"),
      };
    },
  }),
];
