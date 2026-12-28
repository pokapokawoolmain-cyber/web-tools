// 購入前診断（§3）。販売可否はサーバー側で評価して渡す。
import { generateMeta } from "@/lib/seo";
import { DiagnosisView } from "@/components/pro/DiagnosisView";
import { currentSalesGate } from "@/lib/pro/orders";
import { PRO_BASE_PATH } from "@/lib/pro/product";

export const dynamic = "force-dynamic";

export const metadata = generateMeta({
  title: "自動化できるか診断",
  description:
    "8つの質問にお答えいただくと、毎月のCSV・Excel集計を標準商品で自動化できるかをその場で判定します。無料・登録不要。",
  path: `${PRO_BASE_PATH}/diagnosis`,
  // 診断は商品ページからの導線。単体で検索流入させる意味が薄く、
  // 重複コンテンツにもなり得るため索引させない。
  noIndex: true,
});

export default async function Page() {
  const gate = await currentSalesGate();
  return <DiagnosisView gate={gate} />;
}
