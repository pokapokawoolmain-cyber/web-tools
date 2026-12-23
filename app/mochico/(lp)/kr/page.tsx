// ============================================================
// /mochico/kr 韓国のファン向けの紹介ページ（米津玄師 GHOST 仁川・インスパイアアリーナ）
//   * 静的配信。為替だけ12時間ごとに作り直す
//   * 検索では ko-KR の代表 URL（hreflang は components/mochico/lp/LpPage.tsx の lpLanguages）
// ============================================================
import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { AcquisitionBeacon } from "@/components/mochico/AcquisitionBeacon";
import { AdFreeGuard } from "@/components/analytics/AdFreeGuard";
import { KrLanding } from "@/components/mochico/fan/KrLanding";
import { lpLanguages } from "@/components/mochico/lp/LpPage";
import { fxRateLabel } from "@/lib/mochico/i18n/fx";
import { getKrFx, KR_DAYS, KR_FAQ, KR_META, KR_PATH, KR_SHOW_URL } from "@/lib/mochico/fan-kr";

export const revalidate = 43200;

const URL_KR = `https://www.toolboxjp.com${KR_PATH}`;
const image = { url: `${KR_PATH}/og`, width: 1200, height: 630, alt: KR_META.ogAlt, type: "image/png" };

export const metadata: Metadata = {
  title: { absolute: KR_META.title },
  description: KR_META.description,
  alternates: { canonical: URL_KR, languages: lpLanguages() },
  robots: { index: true, follow: true },
  openGraph: { type: "website", locale: "ko_KR", siteName: "Mochico", url: URL_KR, title: KR_META.title, description: KR_META.description, images: [image] },
  twitter: { card: "summary_large_image", title: KR_META.title, description: KR_META.description, images: [image] },
};

export default async function KrPage() {
  const fx = await getKrFx();
  return (
    <div className="mkr">
      <JsonLd
        data={[
          { "@context": "https://schema.org", "@type": "WebPage", name: KR_META.title, description: KR_META.description, url: URL_KR, inLanguage: "ko" },
          // 開演時刻は公式発表で確認できていないため、日付だけを入れる
          ...KR_DAYS.map(([day]) => ({
            "@context": "https://schema.org",
            "@type": "MusicEvent",
            name: "요네즈 켄시 GHOST 내한 공연",
            startDate: day,
            eventStatus: "https://schema.org/EventScheduled",
            eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
            location: { "@type": "Place", name: "인스파이어 아레나", address: { "@type": "PostalAddress", addressLocality: "인천", addressCountry: "KR" } },
            performer: { "@type": "Person", name: "요네즈 켄시" },
            url: KR_SHOW_URL,
          })),
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            inLanguage: "ko",
            mainEntity: KR_FAQ(`¥1,000 = 약 ${fxRateLabel(fx).split(" = ")[1]}`, fx.date).map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          },
        ]}
      />
      <AdFreeGuard />
      <AcquisitionBeacon entry="lp" market="kr" />
      <KrLanding fx={fx} />
    </div>
  );
}
