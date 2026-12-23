// 記事の OG 画像（Mochico ガイド記事共通のデザイン。lib/mochico/article-og.tsx）
import { getBlogPost } from "@/data/blog-posts";
import { MOCHICO_OG_SIZE, renderMochicoArticleOg } from "@/lib/mochico/article-og";

export const alt = getBlogPost("equal-love-tokyo-dome-goods")!.title;
export const size = MOCHICO_OG_SIZE;
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderMochicoArticleOg({
    kicker: "推し活ガイド｜＝LOVE",
    title: "東京ドーム「全ては＝LOVE」グッズ",
    subLines: ["グッズ36種の値段・生写真・", "事前販売・ペンライトのルール"],
  });
}
