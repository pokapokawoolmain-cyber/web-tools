// 記事の OG 画像（Mochico ガイド記事共通のデザイン。lib/mochico/article-og.tsx）
import { getBlogPost } from "@/data/blog-posts";
import { MOCHICO_OG_SIZE, renderMochicoArticleOg } from "@/lib/mochico/article-og";

export const alt = getBlogPost("lala-arena-tokyo-bay-hotels")!.title;
export const size = MOCHICO_OG_SIZE;
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderMochicoArticleOg({
    kicker: "推し活ガイド｜ライブ遠征の宿",
    title: "ららアリーナ東京ベイのホテル",
    subLines: ["歩ける宿・海浜幕張・船橋の14軒", "終演後の帰り道を地図で解説"],
  });
}
