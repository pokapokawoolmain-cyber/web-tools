// Mochico の OG 画像（日本語版 LP）。見た目と各言語版は lib/mochico/lp-og.tsx
import { renderLpOg, LP_OG_SIZE } from "@/lib/mochico/lp-og";

export const alt = "Mochico（モチコ）｜推しグッズを見やすく管理・共有";
export const size = LP_OG_SIZE;
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderLpOg("ja");
}
