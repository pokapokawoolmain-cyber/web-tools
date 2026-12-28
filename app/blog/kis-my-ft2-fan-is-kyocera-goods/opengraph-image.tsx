// 記事の OG 画像（Mochico ガイド記事共通のデザイン。lib/mochico/article-og.tsx）
import { getBlogPost } from "@/data/blog-posts";
import { MOCHICO_OG_SIZE, renderMochicoArticleOg } from "@/lib/mochico/article-og";

export const alt = getBlogPost("kis-my-ft2-fan-is-kyocera-goods")!.title;
export const size = MOCHICO_OG_SIZE;
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderMochicoArticleOg({
    kicker: "推し活ガイド｜Kis-My-Ft2",
    title: "fan IS ドームツアーのグッズ",
    subLines: ["次は東京ドーム 2/21〜23", "価格一覧・通販②は2/23 19時から"],
  });
}
