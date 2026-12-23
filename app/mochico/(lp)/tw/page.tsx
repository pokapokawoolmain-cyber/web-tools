// ============================================================
// /mochico/tw 台湾のファン向けの紹介ページ（米津玄師 GHOST 台北大巨蛋）
//   * 静的配信。為替だけ12時間ごとに作り直す
//   * 検索では zh-TW の代表 URL（lib は components/mochico/lp/LpPage.tsx の lpLanguages）
// ============================================================
import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { AcquisitionBeacon } from "@/components/mochico/AcquisitionBeacon";
import { AdFreeGuard } from "@/components/analytics/AdFreeGuard";
import { TwLanding } from "@/components/mochico/fan/TwLanding";
import { lpLanguages } from "@/components/mochico/lp/LpPage";
import { fxRateLabel } from "@/lib/mochico/i18n/fx";
import { getTwFx, TW_FAQ, TW_META, TW_PATH } from "@/lib/mochico/fan-tw";

export const revalidate = 43200;

const ORIGIN = "https://www.toolboxjp.com";
const URL_TW = `${ORIGIN}${TW_PATH}`;
const image = { url: `${TW_PATH}/og`, width: 1200, height: 630, alt: TW_META.ogAlt, type: "image/png" };

export const metadata: Metadata = {
  title: { absolute: TW_META.title },
  description: TW_META.description,
  alternates: { canonical: URL_TW, languages: lpLanguages() },
  robots: { index: true, follow: true },
  openGraph: { type: "website", locale: "zh_TW", siteName: "Mochico", url: URL_TW, title: TW_META.title, description: TW_META.description, images: [image] },
  twitter: { card: "summary_large_image", title: TW_META.title, description: TW_META.description, images: [image] },
};

export default async function TwPage() {
  const fx = await getTwFx();
  const event = (day: string) => ({
    "@context": "https://schema.org",
    "@type": "MusicEvent",
    name: "米津玄師 GHOST 台北大巨蛋",
    startDate: `${day}T18:00:00+08:00`,
    doorTime: `${day}T15:00:00+08:00`,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: { "@type": "Place", name: "台北大巨蛋", address: { "@type": "PostalAddress", addressLocality: "台北市", addressCountry: "TW" } },
    performer: { "@type": "Person", name: "米津玄師" },
    url: "https://yk2026.abigart.com/",
  });
  return (
    <div className="mtw">
      <JsonLd
        data={[
          { "@context": "https://schema.org", "@type": "WebPage", name: TW_META.title, description: TW_META.description, url: URL_TW, inLanguage: "zh-Hant-TW" },
          event("2026-12-26"),
          event("2026-12-27"),
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            inLanguage: "zh-Hant-TW",
            mainEntity: TW_FAQ(`¥1,000 約 ${fxRateLabel(fx).split(" = ")[1]}`, fx.date).map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          },
        ]}
      />
      <AdFreeGuard />
      <AcquisitionBeacon entry="lp" market="tw" />
      <TwLanding fx={fx} />
    </div>
  );
}
