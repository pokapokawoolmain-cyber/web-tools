// 記事の OG 画像（Mochico ガイド記事共通のデザイン。lib/mochico/article-og.tsx）
import { getBlogPost } from "@/data/blog-posts";
import { MOCHICO_OG_SIZE, renderMochicoArticleOg } from "@/lib/mochico/article-og";

export const alt = getBlogPost("bigbang-xx-cosmos-jakarta-popup-goods")!.title;
export const size = MOCHICO_OG_SIZE;
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderMochicoArticleOg({
    kicker: "推し活ガイド｜BIGBANG",
    title: "ジャカルタ POP-UP グッズ",
    subLines: ["全20点の値段・限定3点", "LOTTE MALL 1/1〜1/19"],
  });
}
