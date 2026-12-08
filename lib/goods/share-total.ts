// 共有カタログの合計金額（サーバー・クライアント共用。server-only の share.ts から分けている）
/** 共有カタログの合計金額（価格がある商品の単純合計・税込のまま）。価格未登録の点数も返す */
export function catalogTotal(goods: { price: number | null }[]): { total: number; priced: number; unpriced: number } {
  let total = 0;
  let priced = 0;
  for (const g of goods) {
    if (g.price === null) continue;
    total += g.price;
    priced += 1;
  }
  return { total, priced, unpriced: goods.length - priced };
}
