// 各言語版 LP の OG 画像（/mochico/l/<lang>/og）。ビルド時に作っておく
//   （動的セグメントの opengraph-image.tsx は URL に識別子が付くため、固定の URL にできる route にしている）
import { renderLpOg } from "@/lib/mochico/lp-og";
import { COUNTRY_LP_PATH, LOCALES, LOCALE_PARAM, parseLocale } from "@/lib/mochico/i18n/locales";

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.filter((l) => l !== "ja" && !COUNTRY_LP_PATH[l]).map((l) => ({ lang: LOCALE_PARAM[l] }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ lang: string }> }) {
  return renderLpOg(parseLocale((await params).lang) ?? "en");
}
