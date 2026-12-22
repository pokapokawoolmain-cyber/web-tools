// 記事の OG 画像（Mochico ガイド記事共通のデザイン。lib/mochico/article-og.tsx）
import { getBlogPost } from "@/data/blog-posts";
import { MOCHICO_OG_SIZE, renderMochicoArticleOg } from "@/lib/mochico/article-og";

export const alt = getBlogPost("laposta-2027-ko1keyz-goods")!.title;
export const size = MOCHICO_OG_SIZE;
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderMochicoArticleOg({
    kicker: "推し活ガイド｜LAPOSTA 2027｜KO1KEYZ",
    title: "LAPOSTA 2027 グッズ",
    subLines: ["トレカ・缶バッジの種類・", "事前EC・会場販売"],
  });
}
