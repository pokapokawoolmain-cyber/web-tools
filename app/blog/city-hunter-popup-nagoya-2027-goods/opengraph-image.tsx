// 記事の OG 画像（Mochico ガイド記事共通のデザイン。lib/mochico/article-og.tsx）
import { getBlogPost } from "@/data/blog-posts";
import { MOCHICO_OG_SIZE, renderMochicoArticleOg } from "@/lib/mochico/article-og";

export const alt = getBlogPost("city-hunter-popup-nagoya-2027-goods")!.title;
export const size = MOCHICO_OG_SIZE;
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderMochicoArticleOg({
    kicker: "グッズガイド｜シティーハンター",
    title: "ミッドナイト・ランデヴー",
    subLines: ["名古屋 1/7〜2/7", "グッズ36点の価格と特典"],
  });
}
