// 記事の OG 画像（Mochico ガイド記事共通のデザイン。lib/mochico/article-og.tsx）
import { getBlogPost } from "@/data/blog-posts";
import { MOCHICO_OG_SIZE, renderMochicoArticleOg } from "@/lib/mochico/article-og";

export const alt = getBlogPost("kawaii-lab-5th-tour-fruits-zipper-goods")!.title;
export const size = MOCHICO_OG_SIZE;
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderMochicoArticleOg({
    kicker: "推し活ガイド｜KAWAII LAB.｜FRUITS ZIPPER",
    title: "5周年ツアーのグッズ",
    subLines: ["5EVER KAWAII・", "先行通販の届く時期"],
  });
}
