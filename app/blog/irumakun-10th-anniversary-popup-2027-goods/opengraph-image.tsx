// 記事の OG 画像（Mochico ガイド記事共通のデザイン。lib/mochico/article-og.tsx）
import { getBlogPost } from "@/data/blog-posts";
import { MOCHICO_OG_SIZE, renderMochicoArticleOg } from "@/lib/mochico/article-og";

export const alt = getBlogPost("irumakun-10th-anniversary-popup-2027-goods")!.title;
export const size = MOCHICO_OG_SIZE;
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderMochicoArticleOg({
    kicker: "推し活ガイド｜魔入りました！入間くん",
    title: "入間くん POP UP",
    subLines: ["10周年グッズ全14点・合計25,740円", "2/27〜3/14 アニメイト新宿・梅田"],
  });
}
