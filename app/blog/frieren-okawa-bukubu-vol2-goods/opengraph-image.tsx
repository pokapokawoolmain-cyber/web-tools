// 記事の OG 画像（Mochico ガイド記事共通のデザイン。lib/mochico/article-og.tsx）
import { getBlogPost } from "@/data/blog-posts";
import { MOCHICO_OG_SIZE, renderMochicoArticleOg } from "@/lib/mochico/article-og";

export const alt = getBlogPost("frieren-okawa-bukubu-vol2-goods")!.title;
export const size = MOCHICO_OG_SIZE;
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderMochicoArticleOg({
    kicker: "推し活ガイド｜葬送のフリーレン",
    title: "大川ぶくぶ 第2弾 グッズ",
    subLines: ["全11点・合計30,360円", "通販の予約は1/17 23:59まで"],
  });
}
