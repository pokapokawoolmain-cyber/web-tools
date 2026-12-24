// 記事の OG 画像（Mochico ガイド記事共通のデザイン。lib/mochico/article-og.tsx）
import { getBlogPost } from "@/data/blog-posts";
import { MOCHICO_OG_SIZE, renderMochicoArticleOg } from "@/lib/mochico/article-og";

export const alt = getBlogPost("naniwa-danshi-nd5-plus-countdown-goods")!.title;
export const size = MOCHICO_OG_SIZE;
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderMochicoArticleOg({
    kicker: "推し活ガイド｜なにわ男子",
    title: "ND5+ カウコンのグッズ",
    subLines: ["12/31 15時〜・1/1 12時〜", "整理券・価格一覧"],
  });
}
