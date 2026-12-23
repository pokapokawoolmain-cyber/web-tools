// YOASOBI 超惑星：同じグッズの日本・台北・シンガポールの公式価格（各記事の比較表で使う）
//   日本＝公式ストア（税込）／台北＝公式 X の告知画像（2026-12-08）／シンガポール＝SOZO SHOP（事前, 会場。2026-12-23 確認）
export interface YoPrice { ja: string; en: string; zh: string; ko: string; jpy: number; twd?: number; sgd?: [number, number] }
export const YO_PRICES: YoPrice[] = [
  { ja: "“超惑星”Tシャツ", en: "SUPER PLANET Tee", zh: "SUPER PLANET T恤", ko: "초행성 티셔츠", jpy: 4300, twd: 1100, sgd: [55, 63] },
  { ja: "キラキラTシャツ", en: "Kira Kira Tee", zh: "Kira Kira T恤", ko: "키라키라 티셔츠", jpy: 4000, twd: 1000, sgd: [50, 58] },
  { ja: "エイリアンズTシャツ", en: "Aliens Tee", zh: "Aliens T恤", ko: "에일리언즈 티셔츠", jpy: 4500, twd: 1200, sgd: [57, 69] },
  { ja: "“超惑星”ボーダーロンT", en: "Long Sleeve Border Tee", zh: "長袖條紋 T恤", ko: "보더 롱슬리브", jpy: 6000, twd: 1500, sgd: [66, 80] },
  { ja: "“超惑星”パーカー", en: "SUPER PLANET Hoodie", zh: "SUPER PLANET 帽T", ko: "초행성 후디", jpy: 9000, twd: 2300, sgd: [98, 118] },
  { ja: "“超惑星”ジャージ上", en: "Jersey Jacket", zh: "運動外套", ko: "저지 재킷", jpy: 12000, twd: 3000, sgd: [142, 171] },
  { ja: "“超惑星”ジャージ下", en: "Jersey Pants", zh: "運動長褲", ko: "저지 팬츠", jpy: 8000, twd: 2000, sgd: [95, 114] },
  { ja: "“超惑星”リバーシブルボンバージャケット", en: "Reversible Bomber Jacket", zh: "雙面飛行外套", ko: "리버시블 봄버 재킷", jpy: 28000, twd: 6500, sgd: [290, 328] },
  { ja: "バケットハット", en: "Bucket Hat", zh: "漁夫帽", ko: "버킷햇", jpy: 3500, twd: 900, sgd: [43, 49] },
  { ja: "“超惑星”リバーシブルマフラー", en: "Reversible Scarf", zh: "雙面圍巾", ko: "리버시블 머플러", jpy: 7000, twd: 1800, sgd: [75, 90] },
  { ja: "ショルダーバッグ", en: "Shoulder Bag", zh: "肩背包", ko: "숄더백", jpy: 6500, twd: 1600, sgd: [70, 79] },
  { ja: "ギラギラミニポーチ", en: "Metallic Mini Pouch", zh: "金屬光澤迷你小包", ko: "메탈릭 미니 파우치", jpy: 2500, twd: 600, sgd: [29, 35] },
  { ja: "Yちゃんショッパー", en: "Y-Chan Shopper Bag", zh: "Y-Chan 購物袋", ko: "Y짱 쇼퍼백", jpy: 1500, twd: 400, sgd: [20, 24] },
  { ja: "エイリアン蓄光キーホルダー", en: "Alien Keyring", zh: "Alien 鑰匙圈", ko: "에일리언 키링", jpy: 2800, twd: 700, sgd: [32, 39] },
  { ja: "“超惑星”ステッカーセット", en: "Sticker Set", zh: "貼紙組", ko: "스티커 세트", jpy: 1200, twd: 300, sgd: [15, 18] },
  { ja: "YOASOBIトレカ", en: "Trading Cards (random)", zh: "小卡（隨機）", ko: "트레이딩 카드(랜덤)", jpy: 800, twd: 200, sgd: [10, 12] },
  { ja: "“超惑星”フェイスタオル", en: "Face Towel", zh: "毛巾", ko: "페이스 타월", jpy: 2200, sgd: [33, 38] },
  { ja: "“超惑星”ビッグタオル", en: "Big Towel", zh: "大浴巾", ko: "빅 타월", jpy: 5500, sgd: [65, 79] },
  { ja: "“超惑星”ポスター", en: "Poster", zh: "海報", ko: "포스터", jpy: 1000, sgd: [17, 20] },
];
