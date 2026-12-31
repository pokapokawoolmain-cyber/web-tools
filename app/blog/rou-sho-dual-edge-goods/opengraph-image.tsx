// 記事の OG 画像（Mochico ガイド記事共通のデザイン。lib/mochico/article-og.tsx）
import { getBlogPost } from "@/data/blog-posts";
import { MOCHICO_OG_SIZE, renderMochicoArticleOg } from "@/lib/mochico/article-og";

export const alt = getBlogPost("rou-sho-dual-edge-goods")!.title;
export const size = MOCHICO_OG_SIZE;
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderMochicoArticleOg({
    kicker: "推し活ガイド｜小柳ロウ・星導ショウ",
    title: "Rou＆Sho Dual Edge グッズ",
    subLines: ["全13点・合計29,710円", "Wing ver. と Mellow ver. の2衣装"],
  });
}
