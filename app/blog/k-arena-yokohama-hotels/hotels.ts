// Kアリーナ横浜の近くのホテル（会場から直線で1km以内）。2026-12-30 にじゃらんnetの各宿のページで確認した内容だけを書く
//   x / y … 会場を原点にした位置（m。東が＋x、南が＋y）。じゃらんの地図の座標から計算
//   no … 会場から近い順の番号（地図の番号と同じ）
export type Side = "arena" | "minatomirai" | "yokohama";
export type Hotel = {
  no: number;
  id: string;
  name: string;
  side: Side;
  x: number;
  y: number;
  /** 地図の番号が重なるときのずらし幅（px） */
  nudge?: number;
  station: string;
  checkIn: string;
  checkOut: string;
  rooms: number;
  /** 荷物の預かりについて書かれている内容（書かれていなければ無し） */
  luggage?: string;
  bath?: string;
  point: string;
  /** 動画のない宿の外観CG（編集部が3Dで作成。public/blog/k-arena-hotels/）。shows … 何を描いたか */
  cg?: { file: string; shows: string };
  /** ホテル公式チャンネルの YouTube 動画（投稿者を確かめたものだけ）。shows … 何が映っているか */
  video?: { id: string; shows: string; by: string };
};

export const CHECKED = "2026年12月30日";
export const SIDE_LABEL: Record<Side, string> = { arena: "会場のとなり", minatomirai: "みなとみらい側", yokohama: "横浜駅側" };

const RAW: Omit<Hotel, "no">[] = [
  { id: "347976", name: "ヒルトン横浜", side: "arena", x: -114, y: 34, station: "新高島駅4番出口から徒歩約5分", checkIn: "15:00", checkOut: "11:00", rooms: 339, luggage: "チェックイン当日なら、何時からでも預けられる", point: "会場と同じ街区に建つ。全室にレインシャワー", cg: { file: "hilton", shows: "白い格子の外壁のタワーと、横に並ぶKアリーナ横浜" } },
  { id: "386213", name: "ヒルトン・ガーデン・イン横浜みなとみらい", side: "minatomirai", x: 190, y: 111, station: "新高島駅・みなとみらい駅から徒歩7分", checkIn: "15:00", checkOut: "11:00", rooms: 228, point: "24時間使えるコインランドリーとフィットネスセンター", video: { id: "_JoUTCJryZc", shows: "ホテルの紹介", by: "ヒルトン・ガーデン・イン横浜みなとみらい" } },
  { id: "356154", name: "ザ・カハラ・ホテル＆リゾート 横浜", side: "minatomirai", x: 254, y: 226, station: "新高島駅・みなとみらい駅から徒歩約8分", checkIn: "15:00", checkOut: "12:00", rooms: 146, luggage: "チェックイン前に、1階で預けられる", point: "全室47㎡以上。シャワーブースと、足を伸ばせるバスタブつき", cg: { file: "kahala", shows: "青いガラス張りの建物" } },
  { id: "327649", name: "京急EXホテルみなとみらい横浜", side: "minatomirai", x: -303, y: 370, station: "新高島駅4番出口から徒歩1分", checkIn: "15:00", checkOut: "11:00", rooms: 150, bath: "26階に宿泊者専用の大浴場。15:00〜25:00と翌朝5:00〜9:00。露天風呂もある", point: "大浴場が25:00まで。終演後でも間に合いやすい", cg: { file: "keikyu-mm", shows: "ホテルが上層階に入る、ガラス張りの高層ビル" } },
  { id: "357184", name: "相鉄フレッサイン横浜駅東口", side: "yokohama", x: -532, y: -368, nudge: -11, station: "横浜駅きた東口Aから徒歩2分", checkIn: "15:00", checkOut: "11:00", rooms: 283, point: "きた東口のすぐそば。11:00までいられる", video: { id: "a8fl7unSs40", shows: "デラックスツインの部屋", by: "相鉄ホテルズ" } },
  { id: "366760", name: "京急EXイン横浜駅東口", side: "yokohama", x: -544, y: -356, nudge: 13, station: "横浜駅きた東口Aから徒歩2分", checkIn: "15:00", checkOut: "10:00", rooms: 96, point: "全室シングル（一部はユニバーサルルーム）。1人の遠征向き。洗濯乾燥機も", cg: { file: "keikyu-east", shows: "白い外壁に小さな窓が並び、低層部が黒っぽい建物" } },
  { id: "399663", name: "横浜東急REIホテル", side: "minatomirai", x: -428, y: 512, station: "新高島駅1番・2番出口から徒歩約2分、横浜駅東口から約10分", checkIn: "15:00", checkOut: "10:00", rooms: 234, luggage: "チェックイン前に預けられる（1週間まで）", point: "新高島駅と横浜駅東口の両方から歩ける。徒歩約1分にコンビニ", video: { id: "m9CIwALD82Q", shows: "ホテルの紹介", by: "東急ホテルズ" } },
  { id: "307794", name: "JR東日本ホテルメッツ 横浜", side: "yokohama", x: -553, y: -521, nudge: 8, station: "横浜駅きた西口から歩行者デッキで徒歩3分", checkIn: "15:00", checkOut: "11:00", rooms: 174, point: "駅から歩行者デッキを通って行ける。シングルの部屋が多い", cg: { file: "mets", shows: "縦長の窓が並ぶ建物と、横の丸い立体駐車場" } },
  { id: "358060", name: "相鉄ホテルズ ザ・スプラジール 横浜", side: "yokohama", x: -615, y: -488, nudge: -8, station: "横浜駅きた西口から徒歩3分", checkIn: "15:00", checkOut: "11:00", rooms: 221, point: "キッチン・電子レンジ・洗濯機つきの部屋もある", video: { id: "Tv5TvohGQxo", shows: "レジデンシャルツインの部屋", by: "相鉄ホテルズ" } },
  { id: "362212", name: "リッチモンドホテル横浜駅前", side: "yokohama", x: -682, y: -436, station: "横浜駅西口から約5分", checkIn: "14:00", checkOut: "11:00", rooms: 193, point: "14:00からチェックイン。開演前に部屋で支度しやすい", cg: { file: "richmond", shows: "白い外壁の建物と、茶色い低層部" } },
  { id: "349398", name: "ウェスティンホテル横浜", side: "minatomirai", x: -326, y: 772, station: "みなとみらい駅から徒歩6分", checkIn: "15:00", checkOut: "12:00", rooms: 373, luggage: "宿泊者は1階のベルデスクで預けられる", point: "全室42㎡以上。12:00までゆっくりできる", video: { id: "Lw6D4iXQOSg", shows: "ホテルの紹介", by: "ウェスティンホテル横浜" } },
  { id: "366664", name: "三井ガーデンホテル横浜みなとみらいプレミア", side: "minatomirai", x: -152, y: 833, station: "みなとみらい駅5番出口から徒歩約5分", checkIn: "15:00", checkOut: "11:00", rooms: 364, luggage: "泊まる前も後も、20階のフロントで預けられる", point: "チェックアウト後の荷物も当日中なら預けられる", video: { id: "QqPVnmgEI14", shows: "ホテルの紹介", by: "三井ガーデンホテルズ" } },
  { id: "336041", name: "横浜ベイホテル東急", side: "minatomirai", x: 427, y: 841, station: "みなとみらい駅から徒歩1分", checkIn: "15:00", checkOut: "11:00", rooms: 480, luggage: "泊まる前も後も、1階のベルデスクで預けられる", point: "駅から徒歩1分。大観覧車を望む部屋もある", cg: { file: "bay-tokyu", shows: "段々に高くなる白い建物と、すぐ横の大観覧車" } },
  { id: "332690", name: "横浜ベイシェラトン ホテル＆タワーズ", side: "yokohama", x: -945, y: -252, station: "横浜駅西口から徒歩1分", checkIn: "15:00", checkOut: "12:00", rooms: 348, luggage: "早く着いたときは、1階で預けられる", point: "横浜駅西口の地下から直結。12:00まで部屋にいられる", video: { id: "vb4Yx13g1kQ", shows: "ホテルの紹介", by: "横浜ベイシェラトン ホテル＆タワーズ" } },
  { id: "337752", name: "ヨコハマ グランド インターコンチネンタル ホテル", side: "minatomirai", x: 610, y: 771, station: "みなとみらい駅から徒歩約5分", checkIn: "15:00", checkOut: "11:00", rooms: 594, luggage: "1階のベルキャプテンデスクで預けられる", point: "15軒でいちばん部屋数が多い", cg: { file: "intercontinental", shows: "ヨットの帆の形をした、海辺の高層の建物" } },
];

export const HOTELS: Hotel[] = RAW.map((h, i) => ({ ...h, no: i + 1 }));
/** 会場からの直線距離（m、10m単位）。会場の座標は横浜市観光協会のページの地図から */
export const distance = (h: Hotel) => Math.round(Math.hypot(h.x, h.y) / 10) * 10;
