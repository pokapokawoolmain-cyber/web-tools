// /mochico/sg/list 英語のグッズ一覧（紹介ページから1タップで開く。ログイン不要）
//   紹介ページと内容が重なるため、検索には載せない
import type { Metadata } from "next";
import { AdFreeGuard } from "@/components/analytics/AdFreeGuard";
import { SgFooter, SgHeader } from "@/components/mochico/fan/SgLanding";
import { YOASOBI_SG } from "@/lib/mochico/templates-sg";
import { TemplatePicker } from "../../templates/[id]/TemplatePicker";

export const metadata: Metadata = {
  title: { absolute: `${YOASOBI_SG.title} | Mochico` },
  description: YOASOBI_SG.lead,
  robots: { index: false, follow: true },
};

export default function SgListPage() {
  return (
    <>
      <AdFreeGuard />
      <div className="msg"><SgHeader /></div>
      <TemplatePicker market="sg" template={YOASOBI_SG} locale="en" />
      <div className="msg"><SgFooter /></div>
    </>
  );
}
