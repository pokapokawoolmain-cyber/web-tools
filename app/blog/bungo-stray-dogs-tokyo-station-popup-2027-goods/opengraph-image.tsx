// 記事の OG 画像（Mochico ガイド記事共通のデザイン。lib/mochico/article-og.tsx）
import { getBlogPost } from "@/data/blog-posts";
import { MOCHICO_OG_SIZE, renderMochicoArticleOg } from "@/lib/mochico/article-og";

export const alt = getBlogPost("bungo-stray-dogs-tokyo-station-popup-2027-goods")!.title;
export const size = MOCHICO_OG_SIZE;
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderMochicoArticleOg({
    kicker: "グッズガイド｜文豪ストレイドッグス",
    title: "黒の時代篇 POP UP SHOP",
    subLines: ["グッズ27点の価格と", "整理券・特典の日程"],
  });
}
