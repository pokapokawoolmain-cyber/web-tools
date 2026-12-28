// 記事の OG 画像（Mochico ガイド記事共通のデザイン。lib/mochico/article-og.tsx）
import { getBlogPost } from "@/data/blog-posts";
import { MOCHICO_OG_SIZE, renderMochicoArticleOg } from "@/lib/mochico/article-og";

export const alt = getBlogPost("rof-mao-3rd-live-tri-all-in-goods")!.title;
export const size = MOCHICO_OG_SIZE;
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderMochicoArticleOg({
    kicker: "推し活ガイド｜ROF-MAO",
    title: "ROF-MAO 3rd LIVE",
    subLines: ["グッズ全16点・合計46,500円", "事前受注は12/31 23:59まで"],
  });
}
