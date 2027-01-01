// ============================================================
// FF40周年記念展の価格表。リストの142点を、同じ価格の絵柄ちがい・シリーズちがいごとに1行へまとめる
//   すべての商品がちょうど1行に入り、行の中の価格がそろっていることをビルド時に確かめる
// ============================================================
import type { BudgetItem } from "../_components/oshi/LiveWidgets";
import type { PriceGroup } from "../_components/oshi/GoodsFeature";
import { LIVE_LISTS } from "../_components/oshi/live-lists";

type Row = { name: string; match: RegExp; price?: number; note?: string };

const GROUPS: { title: string; rows: Row[] }[] = [
  {
    title: "特別コレクション：着る・持つ（各1個まで）",
    rows: [
      { name: "日本美術×FF Tシャツ", match: /^Tシャツ / },
      { name: "トートバッグ", match: /^トートバッグ / },
      { name: "フラットポーチ", match: /^フラットポーチ / },
      { name: "巾着", match: /^巾着 / },
      { name: "手ぬぐい", match: /^手ぬぐい / },
      { name: "ピンバッジ", match: /^ピンバッジ / },
      { name: "スカジャン（セフィロス・ギルガメッシュ）", match: /スカジャン/, price: 27500, note: "受注商品" },
      { name: "スカジャン（FFIXの世界）", match: /スカジャン/, price: 36300, note: "受注商品" },
    ],
  },
  {
    title: "特別コレクション：飾る・使う（各1個まで）",
    rows: [
      { name: "アクリルブロック", match: /^アクリルブロック /, price: 1210 },
      { name: "アクリルブロック（鳥獣戯画／風神雷神）", match: /^アクリルブロック /, price: 2420, note: "風神雷神は2個セット" },
      { name: "掛け軸風タペストリー", match: /^掛け軸風タペストリー / },
      { name: "埴輪 踊る人々×サボテンダー ぬいぐるみ", match: /^ぬいぐるみ ＜埴輪/, price: 2200 },
      { name: "埴輪 挂甲の武人×オーディン ぬいぐるみ", match: /^ぬいぐるみ ＜埴輪/, price: 6600 },
      { name: "マグカップ", match: /^マグカップ / },
      { name: "ゲーミングマウスパッド", match: /^ゲーミングマウスパッド / },
    ],
  },
  {
    title: "特別コレクション：文具・カード",
    rows: [
      { name: "クリアファイル", match: /^クリアファイル / },
      { name: "ジェットストリーム（ボールペン）", match: /^ジェットストリーム / },
      { name: "ポストカードセット（特別コレクション）", match: /^特別コレクション ポストカードセット/ },
      { name: "シールステッカー（鳥獣戯画）", match: /シールステッカー$/ },
      { name: "マスキングテープ セット", match: /^マスキングテープ/ },
      { name: "トレーディングフレームマグネット", match: /トレーディングフレームマグネット$/, note: "1BOXまで" },
      { name: "ギャラリーカード", match: /^スクウェア・エニックス ギャラリーカード/, note: "1パック3枚入り・1BOXまで" },
    ],
  },
  {
    title: "オリジナル：本・着る（各1個まで）",
    rows: [
      { name: "公式図録", match: /^公式図録$/ },
      { name: "公式ブックレット", match: /OFFICIAL BOOKLET$/, note: "これだけ3個まで" },
      { name: "キャップ（タイトルロゴ／ジョブマスター）", match: /^キャップ / },
      { name: "グラフィカルシャツ サイファー vs オーディン", match: /^グラフィカルシャツ/ },
      { name: "MA-1ジャケット 神羅カンパニー", match: /^MA-1/ },
    ],
  },
  {
    title: "オリジナル：飾る・使う（各1個まで）",
    rows: [
      { name: "ぬいぐるみ ギルガメッシュ達磨", match: /ギルガメッシュ達磨/ },
      { name: "アクリルブックエンド パロム＆ポロム", match: /^アクリルブックエンド/ },
      { name: "名台詞 バランスゲーム", match: /バランスゲーム/ },
      { name: "マルチケース モグオのセーブブック", match: /^マルチケース/ },
      { name: "ジョッキ ケフカ", match: /^ジョッキ/ },
      { name: "耳かき ユウナの杖", match: /^耳かき/ },
      { name: "ワールドマップ マグネットコースター", match: /^ワールドマップ/, note: "FFVI〜XI" },
      { name: "バスパウダーセット", match: /^バスパウダー/ },
      { name: "正宗 ロングバームクーヘン", match: /^正宗/ },
    ],
  },
  {
    title: "オリジナル：トレーディング（1BOXまで）",
    rows: [
      { name: "トレーディングキーホルダー WIRE FRAME", match: /WIRE FRAME/, note: "全6種" },
      { name: "トレーディングキーホルダー BOSS COLLECTION", match: /BOSS COLLECTION/, note: "全7種" },
      { name: "トレーディングミラーアクリルマグネット", match: /^トレーディングミラー/, note: "FFI〜VIIIとFFIX〜XVI・各8種" },
      { name: "トレーディングクリスタル型アクリルキーホルダー", match: /^トレーディングクリスタル型/, note: "全10種" },
    ],
  },
  {
    title: "先行販売（3個または3BOXまで）",
    rows: [
      { name: "パッケージアートTシャツ", match: /パッケージアートTシャツ/, note: "FFI〜XVI" },
      { name: "40周年ぬいぐるみ（チョコボ／モーグリ）", match: /40周年Anniversary ぬいぐるみ/ },
      { name: "文字デザイン湯飲み（ジョブ／召喚獣）", match: /文字デザイン湯飲み/ },
      { name: "クリアしおりセット", match: /クリアしおりセット/ },
      { name: "ステッカーセット", match: /ステッカーセット$/ },
      { name: "チョコインクッキー", match: /チョコインクッキー/ },
      { name: "ミュージックコレクションキーチェーン", match: /ミュージックコレクション/, note: "ランダム・全16種" },
      { name: "アクリルキーホルダーコレクション", match: /アクリルキーホルダーコレクション/, note: "ランダム・全16種" },
      { name: "チョコボのパーカー（Lit Bāff Apt.）", match: /Pullover Hoodie/ },
      { name: "チョコボのキャップ（Lit Bāff Apt.）", match: /Chocobuddy Cap/ },
      { name: "カレンダーセット2027", match: /カレンダーセット/ },
      { name: "ポストカードブック", match: /ポストカードブック/ },
      { name: "THE CRYSTAL VINYL EDITION", match: /THE CRYSTAL VINYL EDITION/ },
      { name: "THE CRYSTAL EDITION", match: /THE CRYSTAL EDITION/ },
      { name: "9ポケットカードバインダー", match: /カードバインダー/ },
    ],
  },
  {
    title: "先行販売：黒執事×FF",
    rows: [
      { name: "黒執事×FF キャンバスパネル", match: /キャンバスパネル/ },
      { name: "黒執事×FF ミニアクリルブロック", match: /ミニアクリルブロック/, note: "A〜F" },
      { name: "黒執事×FF トレーディング缶バッジ", match: /トレーディング缶バッジ/, note: "全6種・18個まで" },
      { name: "黒執事×FF トレーディングアクリルチャーム", match: /トレーディングアクリルチャーム/, note: "全6種・18個まで" },
    ],
  },
];

const items = LIVE_LISTS.ff40.items;
const used = new Set<string>();

/** まとめた行（1つ分の価格） */
export const FF40_ROWS: BudgetItem[] = [];

export const FF40_GROUPS: PriceGroup[] = GROUPS.map((g) => ({
  title: g.title,
  rows: g.rows.map((r) => {
    const hit = items.filter((i) => r.match.test(i.name) && (r.price === undefined || i.price === r.price));
    if (hit.length === 0 || new Set(hit.map((i) => i.price)).size !== 1) throw new Error(`価格表の行がリストと合いません: ${r.name}`);
    for (const i of hit) {
      if (used.has(i.name)) throw new Error(`価格表で商品が重複しています: ${i.name}`);
      used.add(i.name);
    }
    FF40_ROWS.push({ ...hit[0], name: r.name });
    const count = hit.length > 1 ? `${hit.length}点・1つの価格` : "";
    return { name: r.name, note: [count, r.note].filter(Boolean).join("／") || undefined };
  }),
}));

const missing = items.filter((i) => !used.has(i.name));
if (missing.length) throw new Error(`価格表にない商品があります: ${missing.map((i) => i.name).join("、")}`);
