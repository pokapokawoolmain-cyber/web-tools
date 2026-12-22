// ============================================================
// モチコ シンガポール版の紹介ページ（/mochico/sg）のデータ
//   * 価格は templates-sg.ts（公式のシンガポールドル）。換算はしない
//   * 会場の物販の場所・時間は未発表（2026-12-23 確認）。推測で書かない
// ============================================================
import { SG_GOODS } from "./templates-sg";

export const SG_PATH = "/mochico/sg";
export const SG_LIST_PATH = "/mochico/sg/list";
export const SG_SHOW_URL = "https://yoasobi.sozolive.asia/";

export const sgd = (n: number) => `S$${Math.round(n).toLocaleString("en-US")}`;
export const SG_PRE = SG_GOODS.reduce((s, g) => s + g.pre, 0);
export const SG_BOOTH = SG_GOODS.reduce((s, g) => s + g.booth, 0);

export const SG_META = {
  title: `YOASOBI Singapore 2027 Merch Price List: All ${SG_GOODS.length} Items, Pre-order vs Booth | Mochico`,
  description: `Every official YOASOBI Singapore merch price in one place: ${sgd(SG_PRE)} for all ${SG_GOODS.length} on pre-order, ${sgd(SG_BOOTH)} at the booth. Tap what you want and see your total. No sign-up.`,
  ogAlt: `YOASOBI Singapore merch, all ${SG_GOODS.length}: ${sgd(SG_PRE)} if you pre-order, ${sgd(SG_BOOTH)} at the booth`,
};

export const SG_FAQ: { q: string; a: string; shop?: true }[] = [
  { q: "Are these the real prices?", a: "Yes. Both prices come from the product pages on the official SOZO Shop, in Singapore dollars, checked on 23 Dec 2026. The shop can change them, so look again before you pay.", shop: true },
  { q: "Can I buy merch here?", a: "No. Mochico keeps your list and your total. You order from the official shop or at the booth." },
  { q: "Do I need an account?", a: "Not to look or add things up. Log in with an email code only if you want to save what you’ve got." },
  { q: "Can people see what I bought?", a: "No. A shared list shows the merch and the prices. What you’ve got stays with you." },
];

/** 米津玄師 GHOST ワールドツアーの英語圏などの日程（Live Nation の発表） */
export const SG_NEXT: [string, string, string][] = [
  ["Singapore", "29 Jan 2027", "Singapore Indoor Stadium"],
  ["Oakland", "4 Feb", "Oakland Arena"],
  ["Los Angeles", "6 Feb", "Kia Forum"],
  ["Mexico City", "9 Feb", "Palacio de los Deportes"],
  ["Newark", "12 Feb", "Prudential Center"],
  ["Toronto", "14 Feb", "Scotiabank Arena"],
  ["London", "24 Feb", "The O2"],
  ["Paris", "26 Feb", "Accor Arena"],
  ["Amsterdam", "28 Feb", "Ziggo Dome"],
];
