// ============================================================
// /mochico/sg シンガポールのファン向けの紹介ページ（YOASOBI SUPER PLANET in Singapore）
//   * 静的配信。検索では en-SG の代表 URL（components/mochico/lp/LpPage.tsx の lpLanguages）
// ============================================================
import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { AcquisitionBeacon } from "@/components/mochico/AcquisitionBeacon";
import { AdFreeGuard } from "@/components/analytics/AdFreeGuard";
import { SgLanding } from "@/components/mochico/fan/SgLanding";
import { lpLanguages } from "@/components/mochico/lp/LpPage";
import { SG_FAQ, SG_META, SG_PATH, SG_SHOW_URL } from "@/lib/mochico/fan-sg";

const URL_SG = `https://www.toolboxjp.com${SG_PATH}`;
const image = { url: `${SG_PATH}/og`, width: 1200, height: 630, alt: SG_META.ogAlt, type: "image/png" };

export const metadata: Metadata = {
  title: { absolute: SG_META.title },
  description: SG_META.description,
  alternates: { canonical: URL_SG, languages: lpLanguages() },
  robots: { index: true, follow: true },
  openGraph: { type: "website", locale: "en_SG", siteName: "Mochico", url: URL_SG, title: SG_META.title, description: SG_META.description, images: [image] },
  twitter: { card: "summary_large_image", title: SG_META.title, description: SG_META.description, images: [image] },
};

export default function SgPage() {
  return (
    <div className="msg">
      <JsonLd
        data={[
          { "@context": "https://schema.org", "@type": "WebPage", name: SG_META.title, description: SG_META.description, url: URL_SG, inLanguage: "en-SG" },
          {
            "@context": "https://schema.org",
            "@type": "MusicEvent",
            name: "YOASOBI SUPER PLANET in Singapore",
            startDate: "2027-02-20T19:00:00+08:00",
            doorTime: "2027-02-20T16:30:00+08:00",
            eventStatus: "https://schema.org/EventScheduled",
            eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
            location: { "@type": "Place", name: "National Stadium, The Kallang", address: { "@type": "PostalAddress", addressLocality: "Singapore", addressCountry: "SG" } },
            performer: { "@type": "MusicGroup", name: "YOASOBI" },
            url: SG_SHOW_URL,
          },
          { "@context": "https://schema.org", "@type": "FAQPage", inLanguage: "en-SG", mainEntity: SG_FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
        ]}
      />
      <AdFreeGuard />
      <AcquisitionBeacon entry="lp" market="sg" />
      <SgLanding />
    </div>
  );
}
