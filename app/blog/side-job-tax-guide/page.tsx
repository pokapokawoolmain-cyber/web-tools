import type { Metadata } from "next";
import { getBlogPost } from "@/data/blog-posts";
import { BlogLayout } from "../_components/BlogLayout";
import { generateMeta } from "@/lib/seo";
import Link from "next/link";

const post = getBlogPost("side-job-tax-guide")!;

export const metadata: Metadata = generateMeta({
  title: post.title,
  description: post.description,
  path: `/blog/${post.slug}`,
  keywords: ["副業 税金 いくら", "副業 確定申告 必要", "副業 20万円 ルール", "副業 20万円以下 住民税", "副業 経費 認められる", "副業 所得税 計算", "確定申告 期間 2027"],
  type: "article",
});

export default function Page() {
  return (
    <BlogLayout post={post}>
      <p className="text-[16px] leading-loose font-medium text-slate-800 dark:text-zinc-100">
        副業で稼いだお金にはどのくらい税金がかかるのか、確定申告はいつ必要になるのか——これを理解しておくことで、税務署からの追徴課税や無申告加算税を防げます。
      </p>

      <h2>副業の確定申告が必要になるケース</h2>
      <p>
        給与所得者（会社員・パート）の場合、副業などによる「所得」（収入から経費を引いた金額）が年間20万円を超えると確定申告が必要です。
      </p>
      <div className="bg-amber-50 dark:bg-amber-950/30 rounded-xl p-5 my-4 border border-amber-200 dark:border-amber-800">
        <p className="font-semibold text-amber-800 dark:text-amber-300 mb-2">「売上20万円」ではなく「所得20万円」がポイント</p>
        <p className="text-[14px] text-amber-700 dark:text-amber-400">
          確定申告の要否は「所得（売上−経費）」で判断します。売上が30万円でも経費が15万円あれば所得は15万円となり、所得税の確定申告は不要です。経費の計上は重要です。
        </p>
      </div>
      <p>20万円ルールには、次の注意点があります。</p>
      <ul className="space-y-2">
        <li><strong>住民税の申告は別に必要</strong>：20万円ルールは所得税だけの決まりです。住民税には申告を省略できる範囲がないため、確定申告をしない場合は、お住まいの市区町村へ住民税の申告をします（確定申告をすれば住民税の申告もしたことになります）。</li>
        <li><strong>確定申告をするなら副業分も含める</strong>：医療費控除やふるさと納税（ワンストップ特例を使わない場合）などで確定申告をするときは、20万円以下の副業の所得も含めて申告します。</li>
        <li><strong>給与の収入が2,000万円を超える人</strong>や、<strong>2か所以上から給与を受けている人</strong>は、20万円以下でも確定申告が必要になる場合があります。</li>
      </ul>

      <hr className="border-slate-100 dark:border-zinc-800 my-2" />
      <h2>確定申告の期間（令和8年分）</h2>
      <p>
        2026年（令和8年）分の確定申告は、<strong>2027年2月16日（火）〜3月15日（月）</strong>です。所得税の納付期限も3月15日で、口座振替（振替納税）の場合の引き落とし日は2027年4月23日（金）です。e-Tax なら税務署の閉庁日でも提出できます。
      </p>

      <hr className="border-slate-100 dark:border-zinc-800 my-2" />
      <h2>副業の税率（所得税）</h2>
      <p>
        副業所得は本業の給与所得と合算して課税されます。課税所得の金額に応じて税率が段階的に上がります（所得税の速算表）。所得税額は「課税所得 × 税率 − 控除額」で求め、さらに所得税額の2.1%の復興特別所得税がかかります。
      </p>
      <div className="overflow-x-auto my-6">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-slate-100 dark:bg-zinc-800">
              <th className="border border-slate-200 dark:border-zinc-700 px-4 py-2 text-left">課税所得</th>
              <th className="border border-slate-200 dark:border-zinc-700 px-4 py-2 text-left">所得税率</th>
              <th className="border border-slate-200 dark:border-zinc-700 px-4 py-2 text-left">控除額</th>
              <th className="border border-slate-200 dark:border-zinc-700 px-4 py-2 text-left">住民税（所得割）</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["195万円未満", "5%", "0円", "10%"],
              ["195万円以上 330万円未満", "10%", "97,500円", "10%"],
              ["330万円以上 695万円未満", "20%", "427,500円", "10%"],
              ["695万円以上 900万円未満", "23%", "636,000円", "10%"],
              ["900万円以上 1,800万円未満", "33%", "1,536,000円", "10%"],
              ["1,800万円以上 4,000万円未満", "40%", "2,796,000円", "10%"],
              ["4,000万円以上", "45%", "4,796,000円", "10%"],
            ].map(([income, tax, ded, local], i) => (
              <tr key={i} className={i % 2 === 1 ? "bg-slate-50 dark:bg-zinc-900" : ""}>
                <td className="border border-slate-200 dark:border-zinc-700 px-4 py-2">{income}</td>
                <td className="border border-slate-200 dark:border-zinc-700 px-4 py-2 text-blue-600 dark:text-blue-400 font-medium">{tax}</td>
                <td className="border border-slate-200 dark:border-zinc-700 px-4 py-2">{ded}</td>
                <td className="border border-slate-200 dark:border-zinc-700 px-4 py-2">{local}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <h3 className="font-bold text-slate-900 dark:text-white mt-6 mb-2">計算例：副業の所得が30万円の会社員</h3>
      <p>本業だけの課税所得が250万円の人に、副業の所得（売上−経費）が30万円ある場合の目安です。</p>
      <ul className="space-y-1.5">
        <li>・所得税：課税所得は 250万円 → 280万円。税額は 152,500円（250万円×10%−97,500円）→ 182,500円（280万円×10%−97,500円）で、<strong>30,000円</strong>増えます。</li>
        <li>・復興特別所得税：30,000円 × 2.1% ＝ <strong>630円</strong></li>
        <li>・住民税（所得割10%）：30万円 × 10% ＝ <strong>30,000円</strong></li>
        <li>・合計：<strong>約60,630円</strong>（副業の所得の約2割）</li>
      </ul>
      <p className="text-[13px] text-slate-500 dark:text-zinc-500">
        ※ 本業と合わせた課税所得が税率の区切り（195万円・330万円など）をまたぐと、またいだ部分には上の税率がかかります。社会保険料や個人事業税は含めていません。
      </p>

      <hr className="border-slate-100 dark:border-zinc-800 my-2" />
      <h2>副業で経費として認められるもの</h2>
      <ul className="space-y-2">
        <li><strong>機材・設備費</strong>：PC、カメラ、マイク等（副業専用または業務比率で按分）</li>
        <li><strong>通信費</strong>：インターネット代（在宅副業の場合、業務比率で按分）</li>
        <li><strong>交通費</strong>：副業先への移動費（実費）</li>
        <li><strong>書籍・研修費</strong>：副業に必要な知識習得のための費用</li>
        <li><strong>ソフトウェア・サービス費</strong>：副業に使うサブスクリプション費用</li>
      </ul>
      <p>
        プライベートと兼用のものは「業務使用割合」に応じた按分が必要です。根拠となる記録（利用ログ・領収書）を保管しておきましょう。
      </p>

      <hr className="border-slate-100 dark:border-zinc-800 my-2" />
      <h2>フリマ・ハンドメイド販売の扱い</h2>
      <p>
        メルカリやヤフオクでの不用品の売却は原則非課税です（生活に必要な物品の売却）。ただし転売目的の仕入れ→販売や、継続的なハンドメイド販売は事業所得・雑所得として課税対象になります。
      </p>

      <hr className="border-slate-100 dark:border-zinc-800 my-2" />
      <h2>副業収入の手取り計算</h2>
      <p>
        副業所得がいくらになるか、経費を差し引いた手取り額を確認したい場合は<Link href="/tools/side-job-profit">副業収入計算ツール</Link>を活用してみてください。
      </p>

      <div className="bg-slate-50 dark:bg-zinc-900 rounded-xl p-5 my-6 text-[13px] text-slate-500 dark:text-zinc-500 border border-slate-200 dark:border-zinc-700">
        <strong className="text-slate-700 dark:text-zinc-300 block mb-1">注意事項</strong>
        この記事は一般的な情報提供を目的としています。税務の個別判断については税理士にご相談ください。税制は毎年改正されることがあります。
      </div>
      <p className="text-[12px] text-slate-400 dark:text-zinc-500">
        出典：
        <a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2260.htm" target="_blank" rel="noopener noreferrer">国税庁 No.2260 所得税の税率</a>、
        <a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1900.htm" target="_blank" rel="noopener noreferrer">国税庁 No.1900 給与所得者で確定申告が必要な人</a>、
        <a href="https://www.nta.go.jp/taxes/nozei/nofu/24200042/noufu_kigen.htm" target="_blank" rel="noopener noreferrer">国税庁 申告所得税の納付期限</a>、
        <a href="https://www.city.nagoya.jp/kurashi/zeikin/1035069/1012012/1012022/1033974/1012026.html" target="_blank" rel="noopener noreferrer">名古屋市 市民税・県民税の申告に関するQ&amp;A</a>
      </p>
    </BlogLayout>
  );
}
