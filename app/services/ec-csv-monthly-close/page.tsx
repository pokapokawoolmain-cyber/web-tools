import type { Metadata } from "next";
// ============================================================
// Product #01 商品ページ（§1 / CEO Product Direction）
//
// Primary CTA は「この作業を自動化できるか診断」のみ。
// 問い合わせ・無料相談・日程調整はこのページに置かない（面談0が競争優位）。
//
// 情報設計は、企業担当者が読む順に合わせている:
//   これは何か → 自分に関係あるか → どう変わるか → 実例 →
//   何が対象か → 何が対象外か → データはどう扱われるか →
//   どう作られるか → いくらか → 自分は買えるか
//
// 「安心です」とは書かない。確認できる事実を置く（Trust by Evidence）。
//
// 販売可否（受注上限・販売停止）はサーバー側で毎回評価する。
// CEOがページを編集しなくても販売を止められる状態を保つため（§15）。
// ============================================================
import Link from "next/link";
import { Check, Minus } from "lucide-react";
import { generateMeta } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { getSiteUrl } from "@/lib/utils";
import { DemoRunner } from "@/components/pro/DemoRunner";
import { ProductAnalytics } from "@/components/pro/ProductAnalytics";
import {
  Bullets,
  Container,
  Panel,
  PrimaryLink,
  Section,
  SURFACE,
  TEXT,
  TestModeNotice,
} from "@/components/pro/ui";
import { currentSalesGate } from "@/lib/pro/orders";
import { isTestPayment } from "@/lib/pro/payments";
import {
  BUG_WARRANTY_DAYS,
  CUSTOMER_FILE_RETENTION_DAYS,
  DELIVERY_BUSINESS_DAYS,
  PRO_BASE_PATH,
  STANDARD_EXCLUDES,
  standardIncludes,
  STANDARD_PRICE_JPY,
  publishedSupport,
  unverifiedSupport,
} from "@/lib/pro/product";
import { TERMS_PATH, TOKUSHOHO_PATH } from "@/lib/pro/commerce";
import { productionLaunchBlockers } from "@/lib/pro/capacity";

// 受注枠を毎回評価するため静的化しない。
export const dynamic = "force-dynamic";

const TITLE = "月末のCSV集計、来月からやめませんか。";
const DESCRIPTION =
  "毎月くり返しているExcel・CSVの集計作業を、お客様専用ツールに置きかえます。打ち合わせ不要・オンライン完結。59,800円（税込）。";

const BASE_METADATA = generateMeta({
  title: "EC / CSV 月次締めオートパック",
  description: DESCRIPTION,
  path: PRO_BASE_PATH,
  keywords: ["CSV 集計 自動化", "Excel 集計 代行", "月次締め 自動化", "EC 売上集計", "業務自動化 依頼"],
});

// 本番で販売の設定がそろうまでは、検索結果に出さない（購入できないページを案内しない）。
export function generateMetadata(): Metadata {
  if (productionLaunchBlockers().length === 0) return BASE_METADATA;
  return { ...BASE_METADATA, robots: { index: false, follow: false } };
}

const PAINS = [
  "毎月おなじ手順で、CSVをExcelへ貼り付けている",
  "販売先ごとに列の並びが違い、そろえるだけで時間がかかる",
  "日付や金額の書き方を、毎回手で直している",
  "重複した注文を目視でさがしている",
  "この作業ができる人が、社内にひとりしかいない",
  "月初の数日が、集計だけで終わる",
];

const BEFORE_STEPS = [
  "各所からCSVを集める",
  "Excelを開いて1枚に貼り付ける",
  "列の並びをそろえる",
  "日付・金額の書き方を直す",
  "重複・空欄をさがす",
  "ピボットテーブルを作り直す",
  "数字を検算する",
];

const AFTER_STEPS = [
  "各所からCSVを集める",
  "専用ツールにファイルを入れる",
  "ボタンを押す",
  "出てきた集計表を確認する",
];

const FLOW = [
  { title: "診断", body: "8つの質問にお答えいただき、標準の範囲で対応できるかをその場で判定します。" },
  { title: "お申し込み", body: "診断の結果からそのままお進みいただけます。打ち合わせはありません。" },
  { title: "内容のご記入", body: "選択式のフォームにご記入いただきます。サンプルファイルも添付できます。" },
  { title: "仕様のご確認", body: "ご記入内容から仕様を組み立て、画面でご確認いただきます。ここで同意されるまで制作は始まりません。" },
  { title: "制作・動作確認", body: "10項目の動作確認を行います。お客様がご記入になった期待値との照合も含みます。" },
  { title: "納品", body: "ツール・操作ガイド・動作確認の結果をまとめてお渡しします。" },
];

const FAQ = [
  {
    q: "打ち合わせは本当に必要ありませんか？",
    a: "必要ありません。診断・お申し込み・内容のご記入・仕様のご確認・納品まで、すべて画面上で完結します。ご質問はご注文ページからメッセージでお受けします。",
  },
  {
    q: "納品されるのは、どんなものですか？",
    a: "お客様のパソコンのブラウザで開いて使う、専用のツールです。インストールは不要です。ファイルを選んでボタンを押すと、集計結果のCSVが作られます。処理はお客様のパソコンの中だけで行われます。",
  },
  {
    q: "毎月つかえますか？",
    a: "はい。同じ形式のファイルであれば、翌月以降も同じ手順でお使いいただけます。月ごとの追加費用もありません。",
  },
  {
    q: "うちのファイル形式でも対応できますか？",
    a: "診断でお確かめください。対応できない場合は、その理由とともにその場でお伝えします。無理にお受けすることはありません。",
  },
  {
    q: "ファイルを提出する必要がありますか？",
    a: "はい。制作と動作確認のために、実際の形式がわかるファイルをご提出いただきます。お名前・取引先名・住所などは、別の文字に置きかえてご提出いただいてかまいません。集計の形式が分かれば制作できます。",
  },
  {
    q: "作ったあとに直してもらえますか？",
    a: `納品から${BUG_WARRANTY_DAYS}日間は、お申し込み時に合意した動作を満たしていない場合の修正を無償で承ります。仕様そのものの変更は、別途のご相談になります。ご申告のときに、どちらにあたるかをお伺いします。`,
  },
];

export default async function Page() {
  const gate = await currentSalesGate();
  const testMode = isTestPayment();
  const siteUrl = getSiteUrl();

  const inputFormats = publishedSupport("input");
  const outputFormats = publishedSupport("output");
  const environments = [...publishedSupport("os"), ...publishedSupport("browser")];
  const notSupported = unverifiedSupport();

  return (
    <div className="bg-white">
      <ProductAnalytics purchaseEnabled={gate.purchaseEnabled} />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: "ToolBoxJP EC / CSV 月次締めオートパック",
          description: DESCRIPTION,
          provider: { "@type": "Organization", name: "ToolBoxJP" },
          areaServed: "JP",
          url: `${siteUrl}${PRO_BASE_PATH}`,
          offers: {
            "@type": "Offer",
            price: STANDARD_PRICE_JPY,
            priceCurrency: "JPY",
            availability: gate.purchaseEnabled
              ? "https://schema.org/InStock"
              : "https://schema.org/OutOfStock",
          },
        }}
      />

      {/* ============ 1. これは何か ============ */}
      <div className={`border-b ${SURFACE.border}`}>
        <Container className="pt-10 pb-14 sm:pt-12 sm:pb-16">
          <nav aria-label="パンくずリスト" className={`mb-8 text-[13px] ${TEXT.meta}`}>
            <ol className="flex items-center gap-1.5">
              <li>
                <Link href="/" className="hover:text-slate-700 hover:underline">
                  ToolBox
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className={TEXT.body}>月次締めオートパック</li>
            </ol>
          </nav>

          {testMode && <TestModeNotice className="mb-8" />}

          <p className={`text-[13.5px] font-medium ${TEXT.muted} mb-4`}>
            EC / CSV 月次締めオートパック
          </p>

          <h1
            className={`text-[30px] sm:text-[38px] font-semibold leading-[1.35] tracking-tight ${TEXT.heading} mb-5 text-balance`}
          >
            {TITLE}
          </h1>

          <p className={`text-[16.5px] leading-[1.9] ${TEXT.body} mb-9 max-w-[560px]`}>
            毎月くり返している集計作業を、お客様の業務に合わせた専用ツールに置きかえます。
            ファイルを選んでボタンを押すだけで、いつもの集計表ができあがります。
          </p>

          {/* 価格と前提条件を、最初の画面で曖昧にしない */}
          <div className={`rounded-xl border ${SURFACE.border} p-5 sm:p-6 mb-8`}>
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-4">
              <span className={`text-[34px] font-semibold tabular-nums leading-none ${TEXT.heading}`}>
                {STANDARD_PRICE_JPY.toLocaleString("ja-JP")}
              </span>
              <span className={`text-[17px] font-medium ${TEXT.heading}`}>円</span>
              <span className={`text-[13.5px] ${TEXT.muted}`}>税込・一括</span>
            </div>
            <dl className="grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
              {[
                ["打ち合わせ", "不要"],
                ["お手続き", "オンラインで完結"],
                ["納期の目安", `${DELIVERY_BUSINESS_DAYS.min}〜${DELIVERY_BUSINESS_DAYS.max}営業日`],
                ["納品後の保証", `${BUG_WARRANTY_DAYS}日間のバグ修正`],
              ].map(([label, value]) => (
                <div key={label} className="flex items-baseline justify-between gap-4 sm:justify-start">
                  <dt className={`text-[13.5px] ${TEXT.muted}`}>{label}</dt>
                  <dd className={`text-[14.5px] font-medium ${TEXT.heading} sm:ml-auto`}>{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <PrimaryCta gate={gate} />
        </Container>
      </div>

      <Container>
        {/* ============ 2. 自分の業務に関係あるか ============ */}
        <Section
          title="こんな作業に、毎月時間を使っていませんか"
          lead="ひとつでも当てはまる場合、このサービスの対象になる可能性があります。"
          bordered={false}
        >
          <Bullets items={PAINS} />
        </Section>

        {/* ============ 3. どう変わるのか ============ */}
        <Section title="来月からは、こうなります">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className={`rounded-xl border ${SURFACE.border} p-5`}>
              <p className={`text-[12.5px] font-medium ${TEXT.muted} mb-4`}>いままで</p>
              <ol className="space-y-2.5">
                {BEFORE_STEPS.map((step, i) => (
                  <li key={step} className={`flex gap-3 text-[14px] leading-[1.75] ${TEXT.muted}`}>
                    <span className={`tabular-nums ${TEXT.meta} shrink-0`}>{i + 1}</span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-xl border border-slate-300 bg-slate-50 p-5">
              <p className={`text-[12.5px] font-medium ${TEXT.heading} mb-4`}>これから</p>
              <ol className="space-y-2.5">
                {AFTER_STEPS.map((step, i) => (
                  <li key={step} className={`flex gap-3 text-[14px] leading-[1.75] ${TEXT.body}`}>
                    <span className={`tabular-nums ${TEXT.meta} shrink-0`}>{i + 1}</span>
                    {step}
                  </li>
                ))}
              </ol>
              <p className={`text-[13px] leading-[1.8] ${TEXT.muted} mt-5 pt-4 border-t ${SURFACE.border}`}>
                ファイルを集める作業は残ります。そこから先を、ツールが引き受けます。
              </p>
            </div>
          </div>
        </Section>

        {/* ============ 4. 実例 ============ */}
        <Section
          title="実際に動かして、結果をご確認ください"
          lead="以下は架空のデータですが、処理そのものは納品するツールと同じものです。ボタンを押すと、お使いのブラウザの中だけで集計が実行されます。データがどこかへ送信されることはありません。"
        >
          <DemoRunner />
        </Section>

        {/* ============ 5. 何が対象か ============ */}
        <Section
          title="対応できる範囲"
          lead="ここに記載しているのは、実際に動作確認が取れている組み合わせだけです。確認できていないものは、対応できるように見せていません。"
        >
          <div className="space-y-6">
            <SupportGroup title="入力できるファイル" rows={inputFormats.map((r) => r.label)} />
            <SupportGroup title="出力できるファイル" rows={outputFormats.map((r) => r.label)} />
            <SupportGroup title="動作確認済みの環境" rows={environments.map((r) => r.label)} />

            <div className={`pt-6 border-t ${SURFACE.border}`}>
              <h3 className={`text-[14.5px] font-semibold ${TEXT.heading} mb-4`}>
                お支払いに含まれるもの
              </h3>
              <ul className="space-y-2.5">
                {standardIncludes().map((item) => (
                  <li key={item} className={`flex gap-3 text-[14.5px] leading-[1.8] ${TEXT.body}`}>
                    <Check
                      aria-hidden="true"
                      className="mt-[5px] h-[15px] w-[15px] shrink-0 text-slate-500"
                      strokeWidth={2.5}
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        {/* ============ 6. 何が対象外か ============ */}
        <Section
          title="お受けできないこと"
          lead="無理にお受けして、ご期待に沿えない結果になることを避けるため、対応しない範囲をあらかじめ明記しています。"
        >
          <ul className="space-y-2.5">
            {STANDARD_EXCLUDES.map((item) => (
              <li key={item} className={`flex gap-3 text-[14.5px] leading-[1.8] ${TEXT.muted}`}>
                <Minus aria-hidden="true" className="mt-[7px] h-[13px] w-[13px] shrink-0 text-slate-400" />
                {item}
              </li>
            ))}
          </ul>

          {notSupported.length > 0 && (
            <div className={`mt-7 pt-6 border-t ${SURFACE.border}`}>
              <h3 className={`text-[14.5px] font-semibold ${TEXT.heading} mb-1.5`}>
                現在は対応していない形式・環境
              </h3>
              <p className={`text-[13.5px] leading-[1.8] ${TEXT.muted} mb-4`}>
                動作確認が取れていないため、いまはお受けしていません。対応でき次第このページを更新します。
              </p>
              <ul className="flex flex-wrap gap-2">
                {notSupported.map((r) => (
                  <li
                    key={r.id}
                    className={`rounded-md border ${SURFACE.border} px-3 py-1.5 text-[13px] ${TEXT.muted}`}
                  >
                    {r.label}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </Section>

        {/* ============ 7. データはどう扱われるか ============ */}
        <Section
          title="お預かりするデータの取り扱い"
          lead="制作と動作確認のため、実際の形式がわかるファイルをご提出いただきます。何をして、何をしないかを明記します。"
        >
          <Panel tone="subtle" className="mb-5">
            <h3 className={`text-[14.5px] font-semibold ${TEXT.heading} mb-2`}>
              無料ツールとは扱いが異なります
            </h3>
            <p className={`text-[14px] leading-[1.85] ${TEXT.body}`}>
              ToolBoxJPの無料ツールは、ファイルをサーバーへ送らずブラウザの中だけで処理します。
              一方このサービスは制作を伴うため、
              <span className="font-semibold">お客様のファイルを実際にお預かりします。</span>
              同じサイト上にありますが、この点が異なります。
            </p>
          </Panel>

          <dl className="divide-y divide-slate-200">
            {[
              ["保管する場所", "ご注文ごとに分けて保管します。他のご注文から参照することはできません。"],
              ["保管する期間", `${CUSTOMER_FILE_RETENTION_DAYS}日間。期間内でも、ご依頼をいただければ削除します。`],
              ["削除の方法", "ご注文ページのファイル一覧から、お客様ご自身で削除できます。"],
              ["外部AIサービスへの送信", "行いません。仕様の整理も動作確認も、決められた手順だけで処理しています。"],
              ["個人情報", "お名前・取引先名などは、別の文字に置きかえてご提出いただけます。集計の形式が分かれば制作できます。"],
              ["納品後の運用", "納品するツールはお客様のパソコンの中だけで動きます。毎月の運用でファイルが外部へ送信されることはありません。"],
            ].map(([label, value]) => (
              <div key={label} className="grid gap-1 py-4 sm:grid-cols-[200px_1fr] sm:gap-5">
                <dt className={`text-[13.5px] font-medium ${TEXT.heading}`}>{label}</dt>
                <dd className={`text-[14px] leading-[1.85] ${TEXT.muted}`}>{value}</dd>
              </div>
            ))}
          </dl>
        </Section>

        {/* ============ 8. どう作られるか ============ */}
        <Section
          title="お申し込みから納品まで"
          lead="ご自身がいまどの段階にいるかは、お申し込み後のご注文ページで常に確認できます。"
        >
          <ol className="space-y-0">
            {FLOW.map((step, i) => (
              <li
                key={step.title}
                className={`flex gap-4 py-4 ${i > 0 ? `border-t ${SURFACE.border}` : ""}`}
              >
                <span
                  aria-hidden="true"
                  className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border ${SURFACE.border} text-[12px] font-semibold tabular-nums ${TEXT.muted}`}
                >
                  {i + 1}
                </span>
                <div>
                  <p className={`text-[15px] font-semibold ${TEXT.heading} mb-1`}>{step.title}</p>
                  <p className={`text-[14px] leading-[1.85] ${TEXT.muted}`}>{step.body}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className={`mt-8 pt-7 border-t ${SURFACE.border} grid gap-5 sm:grid-cols-2`}>
            <div>
              <h3 className={`text-[14.5px] font-semibold ${TEXT.heading} mb-2`}>
                お客様の期待値と照合します
              </h3>
              <p className={`text-[14px] leading-[1.85] ${TEXT.muted}`}>
                お申し込み時に「この数字になるはず」という値をご記入いただきます。
                納品前に、その値とツールの実行結果を1件ずつ照合し、結果をお渡しします。
                作った側の「できました」だけで完了にはしません。
              </p>
            </div>
            <div>
              <h3 className={`text-[14.5px] font-semibold ${TEXT.heading} mb-2`}>
                {BUG_WARRANTY_DAYS}日間のバグ修正保証
              </h3>
              <p className={`text-[14px] leading-[1.85] ${TEXT.muted}`}>
                納品から{BUG_WARRANTY_DAYS}日間、合意した動作を満たしていない箇所は無償で修正します。
                仕様そのものの変更は別のお取り扱いになるため、ご申告のときに区別してお伺いします。
              </p>
            </div>
          </div>
        </Section>

        {/* ============ 9. いくらか ============ */}
        <Section title="料金">
          <div className={`rounded-xl border ${SURFACE.border} overflow-hidden`}>
            <div className="p-5 sm:p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
                <div>
                  <p className={`text-[15px] font-semibold ${TEXT.heading}`}>Standard</p>
                  <p className={`text-[13.5px] ${TEXT.muted} mt-0.5`}>1業務・1入力定義</p>
                </div>
                <div className="text-right">
                  <span className={`text-[26px] font-semibold tabular-nums ${TEXT.heading}`}>
                    {STANDARD_PRICE_JPY.toLocaleString("ja-JP")}
                  </span>
                  <span className={`text-[15px] font-medium ${TEXT.heading} ml-1`}>円</span>
                  <p className={`text-[12.5px] ${TEXT.muted} mt-0.5`}>税込・一括</p>
                </div>
              </div>
            </div>
            <div className={`border-t ${SURFACE.border} ${SURFACE.subtle} p-5 sm:p-6`}>
              <Bullets
                items={[
                  "この金額以外に、月額費用や追加費用はかかりません。",
                  "納品後に仕様の変更をご希望の場合のみ、別途のご相談になります。",
                  "診断の結果、標準の範囲で対応できない場合はお申し込みいただけません。",
                ]}
              />
            </div>
          </div>
        </Section>

        {/* ============ FAQ ============ */}
        <Section title="よくあるご質問">
          <div className={`border-t ${SURFACE.border}`}>
            {FAQ.map((item) => (
              <details key={item.q} className={`group border-b ${SURFACE.border}`}>
                <summary
                  className={`flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-[14.5px] font-medium ${TEXT.heading} hover:text-blue-800`}
                >
                  {item.q}
                  <span
                    aria-hidden="true"
                    className={`shrink-0 text-[18px] font-normal ${TEXT.meta} transition-transform group-open:rotate-45`}
                  >
                    ＋
                  </span>
                </summary>
                <p className={`pb-5 pr-8 text-[14px] leading-[1.9] ${TEXT.muted}`}>{item.a}</p>
              </details>
            ))}
          </div>
        </Section>

        {/* ============ 10. 自分は購入可能か ============ */}
        <Section title="まず、対応できるかどうかをご確認ください">
          <p className={`text-[14.5px] leading-[1.85] ${TEXT.muted} mb-7`}>
            8つの質問にお答えいただくと、標準の範囲で対応できるかをその場で判定します。
            対応できない場合は、その理由をお伝えします。お申し込みの前に確認できます。
          </p>
          <PrimaryCta gate={gate} />
        </Section>

        {/* 販売条件（特定商取引法に基づく表記・規約） */}
        <nav aria-label="販売条件" className={`border-t ${SURFACE.border} py-8 flex flex-wrap gap-x-6 gap-y-2 text-[13px] ${TEXT.muted}`}>
          <a href={TOKUSHOHO_PATH} className="underline underline-offset-2">特定商取引法に基づく表記</a>
          <a href={TERMS_PATH} className="underline underline-offset-2">サービス利用規約</a>
          <a href="/privacy" className="underline underline-offset-2">プライバシーポリシー</a>
        </nav>
      </Container>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQ.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }}
      />
    </div>
  );
}

function SupportGroup({ title, rows }: { title: string; rows: string[] }) {
  return (
    <div>
      <h3 className={`text-[13.5px] font-medium ${TEXT.muted} mb-2.5`}>{title}</h3>
      <ul className="flex flex-wrap gap-2">
        {rows.map((r) => (
          <li
            key={r}
            className={`inline-flex items-center gap-2 rounded-md border ${SURFACE.border} px-3 py-1.5 text-[13.5px] ${TEXT.body}`}
          >
            <Check aria-hidden="true" className="h-[13px] w-[13px] text-slate-500" strokeWidth={2.5} />
            {r}
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Primary CTA。
 * 販売停止中でも診断そのものは受けられるようにする（適合性は知りたいため）。
 * ただし「今は購入できない」ことを先に伝え、期待値を作らない。
 * 購入を急かす表現・カウントダウン・限定感は置かない。
 */
function PrimaryCta({ gate }: { gate: Awaited<ReturnType<typeof currentSalesGate>> }) {
  return (
    <div>
      {!gate.purchaseEnabled && gate.message && (
        <Panel tone="subtle" className="mb-5">
          <p className={`text-[14px] leading-[1.85] ${TEXT.body}`}>{gate.message}</p>
        </Panel>
      )}
      <PrimaryLink href={`${PRO_BASE_PATH}/diagnosis`}>この作業を自動化できるか診断</PrimaryLink>
      <p className={`mt-3 text-[13px] ${TEXT.muted}`}>
        無料です。ご登録・お電話・メールアドレスの入力は必要ありません。
      </p>
    </div>
  );
}
