// ============================================================
// Mochico 公開 LP の各言語版（英語・韓国語。繁体字は国別ページ /mochico/tw）
//   公開 URL は /mochico?lang=en|ko。middleware がこのページ（/mochico/l/<lang>）を返す
//   静的に作っておく（日本語版と同じく、表示のたびにサーバーで作り直さない）
// ============================================================
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LpPage, lpMetadata } from "@/components/mochico/lp/LpPage";
import { COUNTRY_LP_PATH, LOCALES, LOCALE_PARAM, parseLocale } from "@/lib/mochico/i18n/locales";

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.filter((l) => l !== "ja" && !COUNTRY_LP_PATH[l]).map((l) => ({ lang: LOCALE_PARAM[l] }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const l = parseLocale((await params).lang);
  return l && l !== "ja" ? lpMetadata(l) : {};
}

export default async function MochicoLangPage({ params }: { params: Promise<{ lang: string }> }) {
  const l = parseLocale((await params).lang);
  if (!l || l === "ja") notFound();
  return <LpPage locale={l} />;
}
