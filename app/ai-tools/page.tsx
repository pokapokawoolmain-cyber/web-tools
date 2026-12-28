// ChatGPT・Claude から ToolBoxJP のツールを使うための案内ページ（窓口は /api/mcp、ツールの定義は lib/ai-tools/tools.ts）
import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { AI_TOOLS } from "@/lib/ai-tools/tools";
import { generateMeta } from "@/lib/seo";
import { getSiteUrl } from "@/lib/utils";
import { CopyUrl } from "./CopyUrl";

export const metadata: Metadata = generateMeta({
  title: "ChatGPT・Claudeで使えるToolBoxJPの計算ツール",
  description: "手取り・ふるさと納税・住民税・消費税・四十九日などの計算を、ChatGPTやClaudeの会話の中から使う方法です。接続用のURL、設定の手順、使えるツールの一覧を載せています。",
  path: "/ai-tools",
});

const siteUrl = getSiteUrl();
const ENDPOINT = "https://www.toolboxjp.com/api/mcp";

const breadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ToolBox", item: siteUrl },
    { "@type": "ListItem", position: 2, name: "AIで使う", item: `${siteUrl}/ai-tools` },
  ],
};

const H2 = "text-xl font-bold text-slate-900 dark:text-white mb-4 pb-2 border-b border-slate-100 dark:border-zinc-800";
const BODY = "text-[15px] text-slate-600 dark:text-slate-400 leading-relaxed";
const LINK = "text-blue-700 dark:text-blue-400 underline underline-offset-2";

const SETUPS = [
  {
    name: "ChatGPT",
    href: "https://chatgpt.com/plugins",
    linkLabel: "ChatGPTのプラグイン画面",
    steps: ["プラグイン画面を開き、「＋」から独自のMCPサーバーの追加（Add custom MCP server）を選ぶ", "名前に「ToolBoxJP」、接続先に上のURLを入れ、認証は「なし」を選ぶ", "注意書きを確認して作成し、ツールの一覧が出れば完了"],
  },
  {
    name: "Claude",
    href: "https://claude.ai/customize/connectors",
    linkLabel: "Claudeのコネクタ画面",
    steps: ["コネクタ画面を開き、カスタムコネクタの追加を選ぶ", "名前に「ToolBoxJP」、URLに上のURLを入れて追加する", "会話の「＋」からコネクタを開き、ToolBoxJPをオンにする"],
  },
];

export default function AiToolsPage() {
  return (
    <>
      <JsonLd data={breadcrumb} />
      <div className="min-h-screen bg-white dark:bg-zinc-950">
        <div className="bg-slate-50 dark:bg-zinc-900 border-b border-slate-100 dark:border-zinc-800">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
            <nav aria-label="パンくずリスト" className="mb-4 text-sm text-slate-500 dark:text-slate-400">
              <ol className="flex items-center gap-1">
                <li><Link href="/" className="hover:text-slate-700 dark:hover:text-slate-300">ToolBox</Link></li>
                <li aria-hidden="true">/</li>
                <li className="text-slate-700 dark:text-slate-300">AIで使う</li>
              </ol>
            </nav>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white"><span className="inline-block">ChatGPT・Claudeから、</span><span className="inline-block">ToolBoxJPの計算を使う</span></h1>
            <p className={`${BODY} mt-4`}>
              下のURLをAIに登録すると、「年収600万円の手取りは？」と聞くだけで、AIがToolBoxJPの計算を使って答えます。会員登録も料金もかかりません。
            </p>
            <div className="mt-6"><CopyUrl url={ENDPOINT} /></div>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-12">
          <section>
            <h2 className={H2}>設定の手順</h2>
            <div className="grid gap-8 sm:grid-cols-2">
              {SETUPS.map((s) => (
                <div key={s.name} className="min-w-0">
                  <h3 className="font-bold text-slate-900 dark:text-white mb-2">{s.name}</h3>
                  <ol className={`${BODY} list-decimal pl-5 space-y-2`}>
                    {s.steps.map((x) => <li key={x}>{x}</li>)}
                  </ol>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className={`${LINK} mt-3 inline-block text-[15px]`}>{s.linkLabel}</a>
                </div>
              ))}
            </div>
            <p className={`${BODY} mt-6`}>契約プランや会社の設定によっては、追加できないことがあります。画面の名前は、各サービスの更新で変わる場合があります。</p>
          </section>

          <section>
            <h2 className={H2}>使えるツール（{AI_TOOLS.length}種類）</h2>
            <ul className="divide-y divide-slate-100 dark:divide-zinc-800">
              {AI_TOOLS.map((t) => (
                <li key={t.name} className="py-4 first:pt-0">
                  <h3 className="font-bold text-slate-900 dark:text-white">{t.title}</h3>
                  <p className={`${BODY} mt-1`}>{t.description}</p>
                  <p className="mt-2 text-[15px] text-slate-800 dark:text-zinc-200">聞き方の例：「{t.example}」</p>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className={H2}>データの扱い</h2>
            <ul className={`${BODY} list-disc pl-5 space-y-2`}>
              <li>AIが計算に必要と判断した項目（年収、日付、確認したい文章など）が、ToolBoxJPのサーバーに送られます。ブラウザで使うツールとは、この点が異なります。</li>
              <li>送られた内容と計算結果は保存しません。記録するのは、使われたツールの名前と、成功したかどうかだけです。</li>
              <li>サーバーの運営にはVercelを利用しています。通信の記録（接続元のIPアドレスなど）は、Vercelの仕組みで一時的に残ることがあります。</li>
              <li>氏名、住所、マイナンバー、パスワードなどは計算に使いません。入力しないでください。</li>
              <li>AIとの会話そのものは、お使いのAIサービスの規約に従って扱われます。</li>
            </ul>
            <p className={`${BODY} mt-4`}>
              サイト全体の方針は<Link href="/privacy#ai-tools" className={LINK}>プライバシーポリシー</Link>、ご質問は<Link href="/contact" className={LINK}>お問い合わせ</Link>をご覧ください。
            </p>
          </section>

          <section>
            <h2 className={H2}>計算結果について</h2>
            <p className={BODY}>
              税金や手取りの金額は、一般的な会社員を想定した概算です。AIが条件を読み違えることもあるため、答えに出てくる前提（年収、扶養の人数など）を確かめてください。申告や契約の前には、税務署・自治体・専門家に確認してください。PDFや画像の加工は、AIからは行えません。
              <Link href="/tools" className={LINK}>ツール一覧</Link>からブラウザで使えます。
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
