// ============================================================
// Mochico 公開 LP の各言語版（英語・繁体字・韓国語）
//   公開 URL は /mochico?lang=en|zh-tw|ko。middleware がこのページ（/mochico/l/<lang>）を返す
//   静的に作っておく（日本語版と同じく、表示のたびにサーバーで作り直さない）
// ============================================================
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LpPage, lpMetadata } from "@/components/mochico/lp/LpPage";
import { parseLocale } from "@/lib/mochico/i18n/locales";

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ lang: "en" }, { lang: "zh-tw" }, { lang: "ko" }];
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
