// ============================================================
// Mochico 公開 LP のページ本体とメタデータ（日本語 /mochico と、各言語 /mochico?lang=… で共通）
//   * 各言語版は別の URL（?lang=）として hreflang で結ぶ。x-default は日本語版
//   * OG（タイトル・説明・画像・og:locale）は言語ごと
// ============================================================
import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { MochicoLanding } from "@/components/mochico/lp/MochicoLanding";
import { AcquisitionBeacon } from "@/components/mochico/AcquisitionBeacon";
import { BRAND } from "@/lib/mochico/content";
import { LP_DICT } from "@/lib/mochico/i18n/lp";
import { LOCALES, LOCALE_HREFLANG, LOCALE_HTML_LANG, LOCALE_OG, LOCALE_PARAM, withLang, type Locale } from "@/lib/mochico/i18n/locales";

const ORIGIN = "https://www.toolboxjp.com";
const BASE = `${ORIGIN}/mochico`;

export const lpUrl = (l: Locale) => withLang(BASE, l);
const ogImageUrl = (l: Locale) => (l === "ja" ? "/mochico/opengraph-image" : `/mochico/l/${LOCALE_PARAM[l]}/og`);

/**
 * hreflang の組（紹介ページ全言語で同じものを出す）。
 *   台湾（zh-TW）は台湾向けの国別ページ、?lang=zh-tw は地域を問わない繁体字版（zh-Hant）として分ける
 */
export function lpLanguages(): Record<string, string> {
  const languages: Record<string, string> = Object.fromEntries(LOCALES.map((l) => [l === "zh-TW" ? "zh-Hant" : LOCALE_HREFLANG[l], lpUrl(l)]));
  languages["zh-TW"] = `${ORIGIN}/mochico/tw`;
  languages["ko-KR"] = `${ORIGIN}/mochico/kr`;
  languages["en-SG"] = `${ORIGIN}/mochico/sg`;
  languages["x-default"] = BASE;
  return languages;
}

export function lpMetadata(locale: Locale): Metadata {
  const t = LP_DICT[locale].brand;
  const image = { url: ogImageUrl(locale), width: 1200, height: 630, alt: t.ogAlt, type: "image/png" };
  return {
    title: { absolute: t.title },
    description: t.description,
    alternates: { canonical: lpUrl(locale), languages: lpLanguages() },
    robots: { index: true, follow: true },
    openGraph: {
      type: "website",
      locale: LOCALE_OG[locale],
      alternateLocale: LOCALES.filter((l) => l !== locale).map((l) => LOCALE_OG[l]),
      siteName: "Mochico",
      url: lpUrl(locale),
      title: t.title,
      description: t.description,
      images: [image],
    },
    twitter: { card: "summary_large_image", title: t.title, description: t.description, images: [image] },
  };
}

export function LpPage({ locale }: { locale: Locale }) {
  const d = LP_DICT[locale];
  const url = lpUrl(locale);
  const inLanguage = LOCALE_HTML_LANG[locale];
  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: d.brand.title,
            description: d.brand.description,
            url,
            inLanguage,
            isPartOf: { "@type": "WebSite", name: "ToolBoxJP", url: ORIGIN },
          },
          {
            // アプリそのもの（検索で「Mochico」「モチコ」という名前の実体として認識させる）。
            // 価格・評価は掲載しない（料金表記が無く、架空の評価も載せない）
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: BRAND.name,
            alternateName: [BRAND.kana, `${BRAND.name}（${BRAND.kana}）`],
            description: d.brand.description,
            url,
            image: `${ORIGIN}${ogImageUrl(locale)}`,
            applicationCategory: d.brand.appCategory,
            operatingSystem: d.brand.os,
            browserRequirements: d.brand.browser,
            inLanguage,
            featureList: d.brand.features,
            publisher: { "@type": "Organization", name: "ToolBoxJP", url: ORIGIN },
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "ToolBox", item: ORIGIN },
              { "@type": "ListItem", position: 2, name: locale === "ja" ? `${BRAND.name}（${BRAND.kana}）` : BRAND.name, item: url },
            ],
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            inLanguage,
            mainEntity: d.faq.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          },
        ]}
      />
      <AcquisitionBeacon entry="lp" />
      <MochicoLanding locale={locale} />
    </>
  );
}
