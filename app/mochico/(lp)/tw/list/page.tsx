// /mochico/tw/list 繁体字のグッズ一覧（台湾版の紹介ページから1タップで開く。ログイン不要）
//   日本語のテンプレートページ（/mochico/templates/yonezu-ghost-2026）と同じ画面を、文言と台湾ドルの目安だけ変えて使う
//   紹介ページと内容が重なるため、検索には載せない
import type { Metadata } from "next";
import { AdFreeGuard } from "@/components/analytics/AdFreeGuard";
import { TwHeader, TwFooter } from "@/components/mochico/fan/TwLanding";
import { getTwFx, TW_TEMPLATE } from "@/lib/mochico/fan-tw";
import { TemplatePicker } from "../../templates/[id]/TemplatePicker";

export const revalidate = 43200;

export const metadata: Metadata = {
  title: { absolute: `${TW_TEMPLATE.title}｜Mochico` },
  description: TW_TEMPLATE.lead,
  robots: { index: false, follow: true },
};

export default async function TwListPage() {
  const fx = await getTwFx();
  return (
    <>
      <AdFreeGuard />
      <div className="mtw"><TwHeader /></div>
      <TemplatePicker market="tw" template={TW_TEMPLATE} locale="zh-TW" fx={fx} />
      <div className="mtw"><TwFooter /></div>
    </>
  );
}
