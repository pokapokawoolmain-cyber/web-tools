// LaLa arena TOKYO-BAY（ららアリーナ 東京ベイ）の遠征で使う宿。2027-01-01 にじゃらんnetの各宿のページで確認した内容だけを書く
//   x / y … 会場を原点にした位置（m。東が＋x、南が＋y）。じゃらんの地図の座標から計算
//   no … 会場から近い順の番号（地図の番号と同じ）
import type { BaseHotel } from "../_components/hotels/HotelFinder";

export type Side = "walk" | "funabashi" | "down";
export type Hotel = BaseHotel & {
  side: Side;
  x: number;
  y: number;
  /** 地図の番号が重なるときのずらし幅（px） */
  nudge?: [number, number];
  /** 大浴場に24:00以降まで入れる */
  lateBath?: boolean;
};

export const CHECKED = "2027年1月1日";
export const SIDE_LABEL: Record<Side, string> = { walk: "会場から歩ける", funabashi: "船橋駅側", down: "京葉線の下り側" };

const RAW: Omit<Hotel, "no" | "distance" | "area">[] = [
  { id: "378691", name: "ホテル市松", side: "walk", x: 146, y: -896, station: "大神宮下駅から徒歩約3分。南船橋駅・船橋駅からは約15分", checkIn: "15:00", checkOut: "10:00", rooms: 73, luggage: "チェックインの前も、チェックアウトの後も預けられる", point: "14軒の中で、会場からの直線距離がいちばん短い。コンビニまで徒歩1分", weak: "大浴場の案内は見つからない。貸切風呂は和室に泊まる人だけで、18:00〜23:00", cg: { file: "ichimatsu", shows: "白い建物と、細長い塔のような部分" } },
  { id: "372310", name: "ダブル船橋", side: "walk", x: 415, y: -846, station: "船橋競馬場駅から徒歩5分", checkIn: "16:00", checkOut: "11:00", rooms: 25, point: "いちばん狭い部屋でも27㎡。2人で広く使える", weak: "全25室と少ない。1人用のシングルの部屋はなく、チェックインは16:00から", cg: { file: "double", shows: "れんが色の外壁と、黄色いパネルが並ぶ正面" } },
  { id: "355604", name: "クインテッサホテル千葉船橋", side: "funabashi", x: -664, y: -1399, nudge: [-6, 10], station: "京成船橋駅から徒歩8分、船橋駅南口から12分", checkIn: "15:00", checkOut: "11:00", rooms: 127, point: "ほとんどがダブルの部屋。1人でも、大きめのベッドで眠れる", weak: "駅から8〜12分歩く。ベッドが2つあるツインは6室だけ", cg: { file: "quintessa", shows: "白い外壁の建物と、1階の上をぐるりと回る青い帯" } },
  { id: "348715", name: "クロス・ウェーブ船橋", side: "funabashi", x: -598, y: -1509, nudge: [6, -10], station: "京成船橋駅から徒歩7分、船橋駅から8分", checkIn: "15:00", checkOut: "10:00", rooms: 174, bath: "サウナ付きの大浴場。17:00〜25:00と、翌朝6:00〜9:00", point: "大浴場が25:00まで。終演後に着いても、まだ入れる", weak: "チェックアウトは10:00。朝はゆっくりできない", cg: { file: "crosswave", shows: "白い高層の建物と、手前のグレーの低い棟" }, lateBath: true },
  { id: "319502", name: "JR東日本ホテルメッツ 船橋", side: "funabashi", x: -423, y: -1943, station: "船橋駅から徒歩1分（シャポー船橋南館6階）", checkIn: "15:00", checkOut: "11:00", rooms: 161, luggage: "チェックインの前に預けられる。チェックアウトの後は、当日だけ", point: "駅から徒歩1分。翌朝、総武線の快速にすぐ乗れる", weak: "部屋の8割がシングル。2人以上で泊まれる部屋は早く埋まりやすい", cg: { file: "mets-funabashi", shows: "駅ビルの上に、白いホテル棟が載った建物" } },
  { id: "334045", name: "ホテルフローラ船橋", side: "funabashi", x: -434, y: -2248, station: "船橋駅北口から徒歩5分、京成船橋駅から8分", checkIn: "15:00", checkOut: "10:00", rooms: 67, luggage: "チェックインの前に預けられる。チェックアウトの後は、当日だけ", point: "館内にレストラン。シングルとツインの両方がある", weak: "67室と多くない。チェックアウトは10:00", cg: { file: "flora", shows: "ベージュの建物と、黒い外壁に木の梁が走る低層部" } },
  { id: "341550", name: "トーセイホテル＆セミナー幕張", side: "down", x: 1884, y: 1796, station: "新習志野駅から徒歩2分", checkIn: "15:00", checkOut: "10:00", rooms: 137, bath: "男女別の共同浴場。入れる時間は、宿のページで見つけられず", point: "会場の最寄りの南船橋駅から、電車で1駅。京葉線の下り側では、会場にいちばん近い", weak: "共同浴場の終わる時間が分からない。終演後に入りたい人は、予約の前に宿へ確認を", cg: { file: "tosei", shows: "れんが色の建物と、横に長い低い棟" } },
  { id: "391234", name: "JR東日本ホテルメッツ プレミア 幕張豊砂", side: "down", x: 3284, y: 2853, station: "幕張豊砂駅から徒歩1分。雨の日も傘なしで行ける", checkIn: "15:00", checkOut: "11:00", rooms: 229, point: "駅から徒歩1分。雨の夜でも、濡れずにフロントまで着く", weak: "大浴場の案内は見つからない。部屋の6割がシングル", cg: { file: "mets-premier", shows: "白い外壁に窓が互い違いに並ぶ建物と、駅前の屋根つきの通路" } },
  { id: "357162", name: "ホテルニューオータニ幕張", side: "down", x: 4383, y: 4258, station: "海浜幕張駅から徒歩5分", checkIn: "15:00", checkOut: "12:00", rooms: 418, point: "12:00まで部屋にいられる。東京ディズニーリゾートへの無料シャトルバスもある", weak: "宿泊者用の大浴場の案内は見つからない。プールとフィットネスは別料金", video: { id: "fPuXRzvLc8g", shows: "ホテルの紹介", by: "ホテルニューオータニ幕張" } },
  { id: "350664", name: "アパホテル＆リゾート〈東京ベイ幕張〉", side: "down", x: 4287, y: 4409, station: "海浜幕張駅から徒歩7分", checkIn: "15:00", checkOut: "10:00", rooms: 2007, luggage: "チェックインの前も後も、24時間預けられる", bath: "露天風呂のある大浴場が3か所。26:00まで（最終入場は30分前）", point: "大浴場が26:00まで。14軒の中で、いちばん遅くまで入れる", weak: "駅から徒歩7分と、海浜幕張の宿の中では遠め。チェックアウトは10:00", cg: { file: "apa", shows: "とても高い塔と、両側の低い棟" }, lateBath: true },
  { id: "321749", name: "ホテルフランクス", side: "down", x: 4563, y: 4225, station: "海浜幕張駅から徒歩4分", checkIn: "14:00", checkOut: "11:00", rooms: 222, luggage: "24時間預けられる", point: "14:00からチェックイン。開演の前に、部屋で支度しやすい", weak: "大浴場の案内は見つからない。部屋の風呂で済ませることになる", cg: { file: "francs", shows: "茶色とクリーム色の建物と、柱の並ぶ玄関" } },
  { id: "399188", name: "ホテルシュランザ幕張ベイ", side: "down", x: 4771, y: 4055, station: "海浜幕張駅から徒歩2分", checkIn: "15:00", checkOut: "11:00", rooms: 230, bath: "最上階の大浴場と露天風呂。16:00〜25:00と、翌朝5:00〜9:30", point: "駅から徒歩2分で、露天風呂が25:00まで。フロントも24時間", weak: "部屋は17〜20㎡。2人でスーツケースを2つ広げるには狭め", cg: { file: "shuranza", shows: "黒い柱が縦に走る白い建物と、駅前の屋根つきの通路" }, lateBath: true },
  { id: "328843", name: "ホテルスプリングス幕張", side: "down", x: 4892, y: 3934, nudge: [14, -8], station: "海浜幕張駅北口から徒歩2分", checkIn: "14:00", checkOut: "11:00", rooms: 203, luggage: "泊まる人は、1階のベルデスクで預けられる", point: "駅から徒歩2分で、14:00から部屋に入れる", weak: "大浴場の案内は見つからない", cg: { file: "springs", shows: "白い高層の建物と、手前の低い棟" } },
  { id: "327955", name: "ホテル ザ・マンハッタン", side: "down", x: 4637, y: 4279, station: "海浜幕張駅から徒歩約3分", checkIn: "15:00", checkOut: "12:00", rooms: 130, luggage: "チェックインの前も、チェックアウトの後も預けられる", point: "12:00まで部屋にいられる。全室が大理石の浴室", weak: "1人用のシングルの部屋はない。大浴場の案内も見つからない", cg: { file: "manhattan", shows: "丸みのある白い高層の建物と、屋上の細い塔" } },
];

/** 直線距離は10m単位。会場の座標は会場ガイドの地図と同じ */
export const HOTELS: Hotel[] = RAW.map((h, i) => ({ ...h, no: i + 1, distance: Math.round(Math.hypot(h.x, h.y) / 10) * 10, area: SIDE_LABEL[h.side] }));
