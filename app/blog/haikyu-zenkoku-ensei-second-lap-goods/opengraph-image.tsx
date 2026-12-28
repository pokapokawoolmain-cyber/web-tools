// 記事の OG 画像（Mochico ガイド記事共通のデザイン。lib/mochico/article-og.tsx）
import { getBlogPost } from "@/data/blog-posts";
import { MOCHICO_OG_SIZE, renderMochicoArticleOg } from "@/lib/mochico/article-og";

export const alt = getBlogPost("haikyu-zenkoku-ensei-second-lap-goods")!.title;
export const size = MOCHICO_OG_SIZE;
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderMochicoArticleOg({
    kicker: "推し活ガイド｜ハイキュー!!",
    title: "ハイキュー!! POP UP",
    subLines: ["グッズ29点・合計44,550円", "全国遠征 香川・大分・鹿児島の日程"],
  });
}
