// ============================================================
// 海外向けブログの「世界観」の割り当て。記事ごとにイベントに合わせた見た目を選ぶ
//   * 絵は app/blog/_components/overseas/Art.tsx、色と飾りは overseas.module.css（どちらも同じキー）
//   * 国の違い（選び方・まとめの形）は region で決まるので、ここには書かない
//   * 記事を足したら、必ずその公演に合う世界観を選ぶ（合うものがなければ新しく作る）。書体は scripts/overseas-fonts.mts で作り直す
// ============================================================
import type { OverseasPost } from "./types";

export type Look = "ghost" | "planet" | "sensei" | "arirang" | "snow" | "wind" | "taipei" | "gocheok" | "inspire" | "kallang";

/** bg/ink/ac は OG 画像用（CSS と同じ色）。ac は bg の上に置く飾りの色 */
export const LOOKS: Record<Look, { bg: string; ink: string; ac: string }> = {
  ghost: { bg: "#cfc4ee", ink: "#1c1a22", ac: "#ff9d5c" },
  planet: { bg: "#ff3a50", ink: "#1d0626", ac: "#ffd83a" },
  sensei: { bg: "#d5effe", ink: "#17294b", ac: "#1583ee" },
  arirang: { bg: "#f3ecdd", ink: "#1f1411", ac: "#c4152f" },
  snow: { bg: "#a9dbe6", ink: "#0c2f40", ac: "#00a5b3" },
  wind: { bg: "#ffe9b8", ink: "#31220f", ac: "#c4482b" },
  taipei: { bg: "#ffd400", ink: "#10202f", ac: "#0070bd" },
  gocheok: { bg: "#0d2018", ink: "#fff6df", ac: "#ffb31a" },
  inspire: { bg: "#17191e", ink: "#ffffff", ac: "#ffce1f" },
  kallang: { bg: "#ff6a2b", ink: "#141c33", ac: "#ffffff" },
};

const BY_SLUG: Record<string, Look> = {
  "taipei-dome-guide": "taipei",
  "gocheok-sky-dome-guide": "gocheok",
  "inspire-arena-guide": "inspire",
  "the-kallang-concert-guide": "kallang",
};
const BY_CLUSTER: Record<string, Look> = {
  "yonezu-ghost": "ghost",
  "yoasobi-super-planet": "planet",
  "bluearchive-popup-2027": "sensei",
  "bts-arirang-japan": "arirang",
  "snow-miku-2027": "snow",
  "fujii-kaze-prema": "wind",
};

export function lookOf(post: Pick<OverseasPost, "slug" | "cluster">): Look {
  const look = BY_SLUG[post.slug] ?? BY_CLUSTER[post.cluster ?? ""];
  if (!look) throw new Error(`lib/overseas/looks.ts: 「${post.slug}」の世界観が決まっていません`);
  return look;
}
