// 共有リンクの OG 画像（イベント名・点数・合計・カバー）。SNS のリンクプレビュー用。
//   載せるのは共有ページで誰でも見られる情報だけ。無効・期限切れ・停止済みは汎用の画像。
import type { NextRequest } from "next/server";
import { getSharedCatalog, isShareTokenFormat } from "@/lib/goods/share";
import { renderShareOgImage } from "@/lib/goods/share-preview";
import { LANG_PARAM, parseLocale } from "@/lib/mochico/i18n/locales";

export async function GET(request: NextRequest, { params }: { params: Promise<{ shareToken: string }> }) {
  const { shareToken } = await params;
  const catalog = isShareTokenFormat(shareToken) ? await getSharedCatalog(shareToken) : null;
  const img = await renderShareOgImage(catalog?.status === "ok" ? catalog : null, parseLocale(request.nextUrl.searchParams.get(LANG_PARAM)) ?? "ja");
  img.headers.set("Cache-Control", "public, max-age=600, s-maxage=600");
  img.headers.set("X-Robots-Tag", "noindex");
  img.headers.set("Referrer-Policy", "no-referrer");
  return img;
}
