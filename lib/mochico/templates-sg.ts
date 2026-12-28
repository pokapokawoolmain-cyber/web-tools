// ============================================================
// YOASOBI シンガポール公演（2027-02-20）の公式グッズ29点
//   * 出典: SOZO Shop の各商品ページ（2026-12-23 確認）。[ネット予約, 会場] のシンガポールドル
//   * 並びは価格の高い順（/mochico/sg のポスターと同じ。?pick= の番号がそのまま使える）
//   * 保存先のデータベースは円だけなので、price には円の目安を入れ、公式のドル価格は note に残す
// ============================================================
import type { GoodsTemplate, TemplateItem } from "./templates";

/** 1シンガポールドルあたりの円（ExchangeRate-API・2026-12-22 の 1円=0.008049 から）。保存用の目安 */
const YEN_PER_SGD = 124.24;

/** [正式名, ポスターの短い名前, カテゴリ, 予約, 会場] */
const ROWS: [string, string, string, number, number][] = [
  ["Super Planet Bomber Jacket (Reversible)", "Bomber Jacket", "Apparel", 290, 328],
  ["Super Planet Jersey Jacket", "Jersey Jacket", "Apparel", 142, 171],
  ["Super Planet Hoodie (Black)", "Hoodie, black", "Apparel", 98, 118],
  ["Super Planet Hoodie (Grey)", "Hoodie, grey", "Apparel", 98, 118],
  ["Super Planet Jersey Pants", "Jersey Pants", "Apparel", 95, 114],
  ["Super Planet Shirt (Singapore Exclusive)", "Super Planet Shirt", "Apparel", 75, 79],
  ["Super Planet Muffler Towel (Reversible)", "Muffler Towel", "Towels", 75, 90],
  ["Shoulder Bag", "Shoulder Bag", "Bags & hats", 70, 79],
  ["Long Sleeve Border Tee (White × Grey)", "Border Tee, white", "Apparel", 66, 80],
  ["Long Sleeve Border Tee (Black × Grey)", "Border Tee, black", "Apparel", 66, 80],
  ["Super Planet Big Towel", "Big Towel", "Towels", 65, 79],
  ["Aliens Tee (White)", "Aliens Tee, white", "Apparel", 57, 69],
  ["Aliens Tee (Blue)", "Aliens Tee, blue", "Apparel", 57, 69],
  ["Super Planet Tee White (Asia Tour Limited)", "Asia Tour Tee", "Apparel", 55, 63],
  ["SUPER PLANET Tee (Navy)", "Super Planet Tee", "Apparel", 55, 63],
  ["Kira Kira Tee (White)", "Kira Kira Tee, white", "Apparel", 50, 58],
  ["Kira Kira Tee (Brown)", "Kira Kira Tee, brown", "Apparel", 50, 58],
  ["Super Planet Bucket Hat", "Bucket Hat", "Bags & hats", 43, 49],
  ["Super Planet Face Towel - Type 1", "Face Towel, type 1", "Towels", 33, 38],
  ["Super Planet Face Towel - Type 2", "Face Towel, type 2", "Towels", 33, 38],
  ["Alien Keyring (Blue)", "Alien Keyring, blue", "Small goods", 32, 39],
  ["Alien Keyring (Pink)", "Alien Keyring, pink", "Small goods", 32, 39],
  ["Metallic Mini Pouch", "Mini Pouch", "Bags & hats", 29, 35],
  ["YOASOBI Squishy (Blue)", "Squishy, blue", "Small goods", 29, 35],
  ["YOASOBI Squishy (Pink)", "Squishy, pink", "Small goods", 29, 35],
  ["Y-Chan Shopper Bag", "Y-Chan Bag", "Bags & hats", 20, 24],
  ["Super Planet B2 Poster", "B2 Poster", "Small goods", 17, 20],
  ["Sticker Set (11 pcs)", "Sticker Set", "Small goods", 15, 18],
  ["Trading Cards (2 random cards per pack, 32 designs)", "Trading Cards, 1 pack", "Small goods", 10, 12],
];

export interface SgGoods {
  name: string;
  /** ネット予約の価格（S$） */
  pre: number;
  /** 会場の価格（S$） */
  booth: number;
}
export const SG_GOODS: SgGoods[] = ROWS.map(([, name, , pre, booth]) => ({ name, pre, booth }));
export const SG_SHOP_URL = "https://shop.sozo.sg/yoasobi-singapore2027?mode=preorder";

export const YOASOBI_SG: GoodsTemplate = {
  id: "yoasobi-singapore-2027",
  title: "YOASOBI Singapore 2027 official merch list",
  eventTitle: "YOASOBI SUPER PLANET in Singapore",
  lead: `All ${ROWS.length} official items with both prices: pre-order and at the booth. Tick what you want and see your total.`,
  startDate: "2027-02-20",
  endDate: "2027-02-20",
  source: { label: "SOZO Shop", url: SG_SHOP_URL },
  checkedAt: "2026-12-23",
  coverage: "Colours the shop sells separately are counted separately.",
  selectAll: true,
  items: ROWS.map(([name, , category, pre, booth]): TemplateItem => ({
    name,
    category,
    price: Math.round(pre * YEN_PER_SGD),
    note: `Official price: S$${pre} pre-order, S$${booth} at the booth (checked 23 Dec 2026)`,
  })),
  local: { symbol: "S$", prices: ROWS.map((r) => r[3]), boothPrices: ROWS.map((r) => r[4]), listPath: "/mochico/sg/list" },
};
