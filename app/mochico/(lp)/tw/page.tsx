// ============================================================
// Mochico 台湾版の紹介ページ（/mochico/tw）
//   繁体字の紹介ページはこの URL が正。/mochico?lang=zh-tw はここへ移す（middleware）
//   静的に作り、為替の更新に合わせて12時間ごとに作り直す（lib/mochico/i18n/fx.ts の revalidate）
// ============================================================
import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { AcquisitionBeacon } from "@/components/mochico/AcquisitionBeacon";
import { lpLanguages, lpUrl } from "@/components/mochico/lp/LpPage";
import { TwLanding, twFaq } from "@/components/mochico/tw/TwLanding";
import { twFx, twGoods } from "@/lib/mochico/tw/ghost";

const URL_TW = lpUrl("zh-TW");
const N = twGoods().length;
const TITLE = `米津玄師 GHOST 周邊價格一覽｜官方 ${N} 款台幣換算・台北大巨蛋｜Mochico`;
const DESCRIPTION = `米津玄師 GHOST 官方周邊 ${N} 款，日圓定價＋台幣換算一次看。點一下想買的，馬上知道自己要噴多少、入手率幾 %。免註冊就能算。`;
const IMAGE = { url: "/mochico/tw/og", width: 1200, height: 630, alt: "米津玄師 GHOST 周邊 全包要噴多少？", type: "image/png" };

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: URL_TW, languages: lpLanguages() },
  robots: { index: true, follow: true },
  openGraph: { type: "website", locale: "zh_TW", siteName: "Mochico", url: URL_TW, title: TITLE, description: DESCRIPTION, images: [IMAGE] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [IMAGE] },
};

export default async function MochicoTwPage() {
  const fx = await twFx();
  const event = (day: string) => ({
    "@context": "https://schema.org",
    "@type": "MusicEvent",
    name: "米津玄師 GHOST 台北公演",
    startDate: `${day}T18:00:00+08:00`,
    doorTime: `${day}T15:00:00+08:00`,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: { "@type": "Place", name: "台北大巨蛋", address: { "@type": "PostalAddress", addressLocality: "台北市", addressCountry: "TW" } },
    performer: { "@type": "Person", name: "米津玄師" },
    url: "https://yk2026.abigart.com/",
  });
  return (
    <>
      <JsonLd
        data={[
          { "@context": "https://schema.org", "@type": "WebPage", name: TITLE, description: DESCRIPTION, url: URL_TW, inLanguage: "zh-Hant-TW", isPartOf: { "@type": "WebSite", name: "ToolBoxJP", url: "https://www.toolboxjp.com" } },
          event("2026-12-26"),
          event("2026-12-27"),
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            inLanguage: "zh-Hant-TW",
            mainEntity: twFaq(fx).map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          },
        ]}
      />
      <AcquisitionBeacon entry="lp" defaultCampaign="tw" />
      <TwLanding fx={fx} />
    </>
  );
}
