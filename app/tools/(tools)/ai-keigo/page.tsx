import type { Metadata } from "next";
import Link from "next/link";
import { generateMeta } from "@/lib/seo";
import { ToolLayout } from "@/components/layout/ToolLayout";
import { JsonLd } from "@/components/seo/JsonLd";
import { KeigoConverter } from "./KeigoConverter";

export const metadata: Metadata = generateMeta({
  title: "敬語変換・敬語メーカー｜上司・取引先・社内の3通りに言い換え【無料・登録不要】",
  description:
    "くだけた文章を貼るだけで、取引先・上司・社内の3通りの敬語に言い換えます。例：「先に始めておいて」→「先に始めておいていただけますでしょうか」。どこを直したか、直せなかった文はどれかも表示。メール・チャットに。登録不要・無料。",
  path: "/tools/ai-keigo",
  keywords: [
    "敬語 変換",
    "敬語に変換",
    "敬語 変換 ツール",
    "敬語メーカー",
    "敬語 言い換え",
    "了解です 敬語",
    "丁寧語 言い換え",
    "ビジネス 敬語 例文",
  ],
  ogImage: `/api/og?${new URLSearchParams({ title: "敬語変換ツール", icon: "🙇", desc: "くだけた文章をビジネス敬語に言い換え" }).toString()}`,
});

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    { "@type": "Question", name: "敬語変換はどんなときに使いますか？", acceptedAnswer: { "@type": "Answer", text: "「了解です」「送っておいて」などのくだけた表現を、取引先や上司に送れる丁寧な敬語に整えたいときに使います。メールやチャットの下書きの言い換えに便利です。" } },
    { "@type": "Question", name: "尊敬語と謙譲語も正しくなりますか？", acceptedAnswer: { "@type": "Answer", text: "取引先向けと上司向けでは、よく使う動詞について、自分の動作を謙譲語（お送りします・伺います）に、相手への依頼を「〜いただけますか」の形に直します。文章だけでは誰の動作か分からないこともあるため、主語が合っているかは送る前にご確認ください。" } },
    { "@type": "Question", name: "変換できない文章はありますか？", acceptedAnswer: { "@type": "Answer", text: "あります。決まった規則で言い換える仕組みのため、流行語や長く入り組んだ文は直せないことがあります。その場合は「直せていない文」として表示するので、短い文に分けるか、ご自身で書き直してください。" } },
    { "@type": "Question", name: "変換した文章はサーバーに送信されますか？", acceptedAnswer: { "@type": "Answer", text: "いいえ。変換はすべてブラウザ内で行われ、入力した文章が外部に送信されることはありません。社外秘の内容も安心してご利用いただけます。" } },
    { "@type": "Question", name: "無料で使えますか？", acceptedAnswer: { "@type": "Answer", text: "完全無料・登録不要です。回数制限もありません。" } },
  ],
};

const seoContent = (
  <div className="space-y-8 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
    <section>
      <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-3">よくある言い換え例</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-slate-100 dark:bg-zinc-800">
              <th className="border border-slate-200 dark:border-zinc-700 px-3 py-2 text-left">くだけた表現</th>
              <th className="border border-slate-200 dark:border-zinc-700 px-3 py-2 text-left">ビジネス敬語</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["了解です", "承知いたしました"],
              ["確認してください", "ご確認いただけますでしょうか"],
              ["先に始めておいて", "先に始めておいていただけますでしょうか"],
              ["送ります", "お送りいたします"],
              ["対応できますか？", "対応可能でしょうか"],
              ["ごめんなさい", "申し訳ございません"],
              ["帰ってもいいですか？", "帰ってもよろしいでしょうか"],
            ].map(([a, b], i) => (
              <tr key={i} className={i % 2 === 1 ? "bg-slate-50 dark:bg-zinc-900" : ""}>
                <td className="border border-slate-200 dark:border-zinc-700 px-3 py-2">{a}</td>
                <td className="border border-slate-200 dark:border-zinc-700 px-3 py-2 text-violet-600 dark:text-violet-400">{b}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
    <section>
      <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-3">敬語で気をつけたい点</h2>
      <p>丁寧にしようとして「させていただきます」を多用すると、かえって回りくどくなります。相手の動作には尊敬語（ご覧になる・おっしゃる）、自分の動作には謙譲語（拝見する・申し上げる）を使い分けるのが基本です。本ツールは下書きの土台づくりに便利ですが、主語が誰かを意識して最終確認すると、より自然な敬語になります。文章そのものを整えたいときは <Link href="/tools/ai-humanize" className="text-violet-600 dark:text-violet-400 hover:underline">AI文章自然化</Link> もあわせてご利用ください。</p>
    </section>
  </div>
);

export default function Page() {
  return (
    <>
      <JsonLd data={faqSchema} />
      <ToolLayout
        title="敬語変換"
        description="くだけた文章を貼るだけで、取引先・上司・社内の3通りの敬語に言い換えます。"
        icon="🙇"
        slug="ai-keigo"
        seoContent={seoContent}
      >
        <KeigoConverter />
      </ToolLayout>
    </>
  );
}
