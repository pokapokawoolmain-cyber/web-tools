// 記事の OG 画像（Mochico ガイド記事共通のデザイン。lib/mochico/article-og.tsx）
import { getBlogPost } from "@/data/blog-posts";
import { MOCHICO_OG_SIZE, renderMochicoArticleOg } from "@/lib/mochico/article-og";

export const alt = getBlogPost("bigbang-xx-cosmos-japan-goods")!.title;
export const size = MOCHICO_OG_SIZE;
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderMochicoArticleOg({
    kicker: "推し活ガイド｜BIGBANG",
    title: "XX : COSMOS 日本ドームのグッズ",
    subLines: ["福岡 12/26・27 は朝9:00から", "価格一覧・会場限定"],
  });
}
