// 記事の OG 画像（Mochico ガイド記事共通のデザイン。lib/mochico/article-og.tsx）
import { getBlogPost } from "@/data/blog-posts";
import { MOCHICO_OG_SIZE, renderMochicoArticleOg } from "@/lib/mochico/article-og";

export const alt = getBlogPost("mrs-green-apple-harmony2-goods")!.title;
export const size = MOCHICO_OG_SIZE;
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderMochicoArticleOg({
    kicker: "推し活ガイド｜Mrs. GREEN APPLE",
    title: "Harmony2 グッズ",
    subLines: ["全35点の価格とチケット別の買い方", "POP-UPは2/17から・Kアリーナ横浜"],
  });
}
