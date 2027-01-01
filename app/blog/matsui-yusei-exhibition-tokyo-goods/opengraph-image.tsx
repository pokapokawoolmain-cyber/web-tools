// 記事の OG 画像（Mochico ガイド記事共通のデザイン。lib/mochico/article-og.tsx）
import { getBlogPost } from "@/data/blog-posts";
import { MOCHICO_OG_SIZE, renderMochicoArticleOg } from "@/lib/mochico/article-og";

export const alt = getBlogPost("matsui-yusei-exhibition-tokyo-goods")!.title;
export const size = MOCHICO_OG_SIZE;
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderMochicoArticleOg({
    kicker: "グッズガイド｜松井優征 原画展",
    title: "The Appeal of Human 東京",
    subLines: ["新発売19点の価格と", "しおり15種の特典"],
  });
}
