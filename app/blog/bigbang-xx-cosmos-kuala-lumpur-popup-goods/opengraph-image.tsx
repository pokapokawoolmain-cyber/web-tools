// 記事の OG 画像（Mochico ガイド記事共通のデザイン。lib/mochico/article-og.tsx）
import { getBlogPost } from "@/data/blog-posts";
import { MOCHICO_OG_SIZE, renderMochicoArticleOg } from "@/lib/mochico/article-og";

export const alt = getBlogPost("bigbang-xx-cosmos-kuala-lumpur-popup-goods")!.title;
export const size = MOCHICO_OG_SIZE;
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderMochicoArticleOg({
    kicker: "推し活ガイド｜BIGBANG",
    title: "クアラルンプール POP-UP",
    subLines: ["全60点の値段・KL限定5点", "LaLaport BBCC 1/2〜1/17"],
  });
}
