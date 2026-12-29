// 記事の OG 画像（Mochico ガイド記事共通のデザイン。lib/mochico/article-og.tsx）
import { getBlogPost } from "@/data/blog-posts";
import { MOCHICO_OG_SIZE, renderMochicoArticleOg } from "@/lib/mochico/article-og";

export const alt = getBlogPost("tougen-anki-tower-records-popup-vol2-goods")!.title;
export const size = MOCHICO_OG_SIZE;
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderMochicoArticleOg({
    kicker: "推し活ガイド｜桃源暗鬼",
    title: "タワレコ POP UP Vol.2 グッズ",
    subLines: ["全6点の価格・特典と購入制限", "4店舗 1/15〜1/24"],
  });
}
