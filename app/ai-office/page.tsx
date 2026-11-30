import type { Metadata } from "next";
import Link from "next/link";
import { DotGothic16, M_PLUS_Rounded_1c, Zen_Maru_Gothic } from "next/font/google";
import { generateMeta } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { getSiteUrl } from "@/lib/utils";
import { AfterToolAd } from "@/components/ads/presets";
import { AiOffice } from "./AiOffice";
import s from "./ai-office.module.css";

// 見本（Muse版オフィス）と同じ3書体
const round = M_PLUS_Rounded_1c({ weight: ["500", "700", "800"], subsets: ["latin"], variable: "--aio-round", display: "swap", preload: false });
const maru = Zen_Maru_Gothic({ weight: ["500", "700", "900"], subsets: ["latin"], variable: "--aio-maru", display: "swap", preload: false });
const dot = DotGothic16({ weight: "400", subsets: ["latin"], variable: "--aio-dot", display: "swap", preload: false });

const OG_TITLE = "AI社員の小さなオフィス | ToolBoxJP";
const OG_DESC = "AI社員が働く様子を眺められる、無料のドット絵オフィス。自分のAIチームを登録して、今日の作業ログを貼るだけ。";
const base = generateMeta({
  title: "AI社員の小さなオフィス【無料】AIチームが働く様子をドット絵で見える化",
  description:
    "ChatGPT・Claude・GeminiなどのAIを「社員」として登録し、今日の作業ログを貼るだけで、ドット絵のオフィスで働く様子が見られる無料ツール。時刻で朝・夜の明かりが変わり、深夜はソファでうたた寝。ログイン不要、データは端末の中だけに保存。",
  path: "/ai-office",
  keywords: ["AI社員", "AI社員 オフィス", "AIチーム 可視化", "AI 作業ログ", "ドット絵 オフィス", "AI 社員 やり方", "ChatGPT 社員"],
  ogImage: "/og/ai-office.png",
});
export const metadata: Metadata = {
  ...base,
  openGraph: { ...base.openGraph, title: OG_TITLE, description: OG_DESC, images: [{ url: `${getSiteUrl()}/og/ai-office.png`, width: 1200, height: 630, alt: "AI社員の小さなオフィス" }] },
  twitter: { ...base.twitter, title: OG_TITLE, description: OG_DESC, images: [`${getSiteUrl()}/og/ai-office.png`] },
};

const FAQS = [
  {
    q: "入力した社員や作業ログは、どこに保存されますか？",
    a: "いま使っているブラウザの中（localStorage）だけに保存されます。サーバーには送信されないので、ToolBoxJPを含め誰にも見えません。ログインや会員登録もいりません。別の端末・別のブラウザでは最初のサンプルから始まります。",
  },
  {
    q: "AI社員は何人まで置けますか？",
    a: "6人まで置けます。3人まではデスクが1列、4人以上は2列に並びます。このほかに、社長（あなた）の席がいつもあります。",
  },
  {
    q: "作業ログはどんな形で貼ればいいですか？",
    a: "「時刻 | 社員名 | 内容」の形で1行に1件です（例：09:12 | チャッピー | 今週の優先順位を整理）。全角の｜でも読み取れます。各AIに「お願い文」を送ると、この形でログを書いてもらえます。",
  },
  {
    q: "料金はかかりますか？",
    a: "無料です。ToolBoxJPの無料ツールとして、広告の収益で運営しています。",
  },
  {
    q: "朝や夜の見た目はどう決まりますか？",
    a: "見ている端末の時計に合わせて、朝・昼・夕方・夜・深夜の5つに切り替わります。夜はデスクランプが点き、深夜は誰かがソファでうたた寝します。上の「朝・夕方・深夜」ボタンで、いつでも試しに見られます。",
  },
];

export default function AiOfficePage() {
  const siteUrl = getSiteUrl();
  const appSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "AI社員の小さなオフィス",
    url: `${siteUrl}/ai-office`,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Web",
    description: OG_DESC,
    offers: { "@type": "Offer", price: "0", priceCurrency: "JPY" },
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "ToolBox", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "AI社員の小さなオフィス", item: `${siteUrl}/ai-office` },
    ],
  };

  return (
    <div className={`${s.root} ${round.variable} ${maru.variable} ${dot.variable}`}>
      <JsonLd data={[appSchema, faqSchema, breadcrumb] as Record<string, unknown>[]} />
      <AiOffice />

      <div className={s.wrap} style={{ paddingTop: 0 }}>
        <section className={`${s.card} ${s.guide}`} aria-labelledby="aio-guide">
          <h2 id="aio-guide" className={s.maru}>
            AI社員オフィスの作り方（ぜんぶ無料）
          </h2>
          <p>
            AIを「社員」として役割分担し、毎日の作業を記録して、社長（あなた）が最後に判断する。この3点がそろうと、AIを何人使っていても「いま誰が何をしているか」が一目で分かるようになります。このページは、その様子をドット絵のオフィスで眺められるようにしたものです。
          </p>
          <h3>1. 社員を決める</h3>
          <p>
            使っているAIに名前と役割をつけます。たとえば「戦略担当のChatGPT」「開発担当のClaude」「広報担当のGemini」のように、得意なことで分けると迷いません。設定欄で、名前・役割・服の色・今日のタスク（3つまで）を入れましょう。
          </p>
          <h3>2. その日のログを書いてもらう</h3>
          <p>
            1日の終わりに、各AIに「お願い文」を送ります。返ってきた「09:12 | 名前 | やったこと」の行を、作業ログ欄にまとめて貼るだけ。今日の出来事が時刻順に並び、名前が出た社員は「今日働いた」になります。
          </p>
          <h3>3. 社長が判断する</h3>
          <p>
            ステータスを「判断待ち」「依頼待ち」にしておくと、あなたの番がどこで止まっているかが分かります。目標と進み具合はホワイトボードに書いておけば、毎日オフィスを開くたびに目に入ります。
          </p>
          <h3>よくある質問</h3>
          <dl>
            {FAQS.map((f) => (
              <div key={f.q}>
                <dt>{f.q}</dt>
                <dd>{f.a}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className={`${s.card} ${s.related}`} aria-labelledby="aio-related">
          <h2 id="aio-related" className={s.maru}>
            AI社員と一緒に使える無料ツール
          </h2>
          <div className={s.relatedList}>
            <Link href="/tools/prompt-builder">AIプロンプト作成</Link>
            <Link href="/tools/chatgpt-format">ChatGPT改行整形</Link>
            <Link href="/tools/ai-email">AIメール作成</Link>
            <Link href="/ai">AI文章ツールの一覧</Link>
          </div>
        </section>

        <div className={s.adArea}>
          <AfterToolAd />
        </div>

        <footer className={s.footer}>
          <div className={s.rule} />
          AI社員の小さなオフィス ・ ToolBoxJP の無料ツール
          <br />
          オフィスの明るさは、あなたの端末の時計に合わせて変わります。
        </footer>
      </div>
    </div>
  );
}
