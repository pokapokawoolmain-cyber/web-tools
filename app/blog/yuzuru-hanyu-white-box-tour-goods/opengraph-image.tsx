// 記事の OG 画像（Mochico ガイド記事共通のデザイン。lib/mochico/article-og.tsx）
import { getBlogPost } from "@/data/blog-posts";
import { MOCHICO_OG_SIZE, renderMochicoArticleOg } from "@/lib/mochico/article-og";

export const alt = getBlogPost("yuzuru-hanyu-white-box-tour-goods")!.title;
export const size = MOCHICO_OG_SIZE;
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderMochicoArticleOg({
    kicker: "推し活ガイド｜羽生結弦",
    title: "WHITE BOX グッズ",
    subLines: ["全15点の価格・整理券・通販", "横浜 1/9〜 静岡 2/5〜"],
  });
}
