// /mochico/kr/list 韓国語のグッズ一覧（韓国版の紹介ページから1タップで開く。ログイン不要）
//   日本語のテンプレートページと同じ画面を、文言とウォンの目安だけ変えて使う
//   紹介ページと内容が重なるため、検索には載せない
import type { Metadata } from "next";
import { AdFreeGuard } from "@/components/analytics/AdFreeGuard";
import { KrFooter, KrHeader } from "@/components/mochico/fan/KrLanding";
import { getKrFx, KR_TEMPLATE } from "@/lib/mochico/fan-kr";
import { TemplatePicker } from "../../templates/[id]/TemplatePicker";

export const revalidate = 43200;

export const metadata: Metadata = {
  title: { absolute: `${KR_TEMPLATE.title}｜Mochico` },
  description: KR_TEMPLATE.lead,
  robots: { index: false, follow: true },
};

export default async function KrListPage() {
  const fx = await getKrFx();
  return (
    <>
      <AdFreeGuard />
      <div className="mkr"><KrHeader /></div>
      <TemplatePicker market="kr" template={KR_TEMPLATE} locale="ko" fx={fx} />
      <div className="mkr"><KrFooter /></div>
    </>
  );
}
