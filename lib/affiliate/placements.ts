// ============================================================
// どの記事に、どの枠を置くか（ここに無い記事には出ない）
// - 1記事あたり最大 MAX_FRAMES 枠
// - stops は記事の日程表と同じ公演だけを書く。公演日を過ぎた会場は自動で消え、全部過ぎたら枠ごと消える
// ============================================================
import type { AreaKey } from "./areas";

/** venue は会場ガイド、hotel は会場の近くのホテル記事の遠征枠。公演の記事（travel）と分けて集計する */
export type FrameType = "travel" | "venue" | "hotel" | "essentials" | "accounting";
export const MAX_FRAMES = 2;

/** from / to は公演の初日と最終日（同じ会場で続く分をまとめる） */
export type TravelStop = { area: AreaKey; venue: string; from: string; to: string };
/** 会場ガイド・ホテル記事の遠征枠。ride は泊まるエリアと会場の近さ、note は選ぶ理由（どちらも記事に書いてある内容から） */
export type VenueStay = { area: AreaKey; venue: string; ride: [string, string]; note: string };
export type Placement = { frames: FrameType[]; stops?: TravelStop[]; stay?: VenueStay };

const LIVE: FrameType[] = ["travel", "essentials"];

export const PLACEMENTS: Record<string, Placement> = {
  "andteam-mark-on-you-goods": {
    frames: LIVE,
    stops: [
      { area: "kumamoto", venue: "熊本城ホール", from: "2027-01-05", to: "2027-01-06" },
      { area: "sendai", venue: "仙台サンプラザホール", from: "2027-01-10", to: "2027-01-11" },
      { area: "niigata", venue: "新潟県民会館", from: "2027-01-15", to: "2027-01-16" },
      { area: "umeda", venue: "グランキューブ大阪", from: "2027-01-19", to: "2027-01-20" },
      { area: "kurashiki", venue: "倉敷市民会館", from: "2027-01-22", to: "2027-01-23" },
      { area: "ginowan", venue: "沖縄コンベンションセンター", from: "2027-01-28", to: "2027-01-28" },
      { area: "kobe", venue: "GLION ARENA KOBE", from: "2027-02-03", to: "2027-02-04" },
      { area: "nagoya", venue: "IGアリーナ", from: "2027-02-06", to: "2027-02-07" },
      { area: "yokohama", venue: "ぴあアリーナMM", from: "2027-02-13", to: "2027-02-14" },
      { area: "takamatsu", venue: "あなぶきアリーナ香川", from: "2027-02-27", to: "2027-02-28" },
      { area: "fukuoka", venue: "マリンメッセ福岡 B館", from: "2027-03-20", to: "2027-03-22" },
      { area: "sendai", venue: "セキスイハイム スーパーアリーナ", from: "2027-03-26", to: "2027-03-27" },
    ],
  },
  "kis-my-ft2-fan-is-kyocera-goods": {
    frames: LIVE,
    stops: [{ area: "suidobashi", venue: "東京ドーム", from: "2027-02-21", to: "2027-02-23" }],
  },
  "enhypen-blood-saga-tokyo-dome-goods": {
    frames: LIVE,
    stops: [
      { area: "fukuoka", venue: "みずほPayPayドーム福岡", from: "2027-02-06", to: "2027-02-07" },
      { area: "namba", venue: "京セラドーム大阪", from: "2027-02-19", to: "2027-02-20" },
    ],
  },
  "bump-of-chicken-ratio-clavis-goods": {
    frames: LIVE,
    stops: [
      { area: "namba", venue: "京セラドーム大阪", from: "2027-01-23", to: "2027-01-24" },
      { area: "suidobashi", venue: "東京ドーム", from: "2027-02-06", to: "2027-02-07" },
    ],
  },
  "niziu-fes-2026-goods": {
    frames: LIVE,
    stops: [
      { area: "shibuya", venue: "代々木第一体育館", from: "2027-01-20", to: "2027-01-21" },
      { area: "shibuya", venue: "代々木第一体育館", from: "2027-01-23", to: "2027-01-24" },
    ],
  },
  "bruno-mars-romantic-tour-2027-goods": {
    frames: LIVE,
    stops: [
      { area: "nagoya", venue: "バンテリンドーム ナゴヤ", from: "2027-01-04", to: "2027-01-05" },
      { area: "sapporo", venue: "大和ハウス プレミストドーム", from: "2027-01-10", to: "2027-01-11" },
      { area: "ikebukuro", venue: "ベルーナドーム", from: "2027-01-15", to: "2027-01-16" },
      { area: "namba", venue: "京セラドーム大阪", from: "2027-01-19", to: "2027-01-20" },
      { area: "fukuoka", venue: "みずほPayPayドーム福岡", from: "2027-01-23", to: "2027-01-24" },
      { area: "suidobashi", venue: "東京ドーム", from: "2027-01-27", to: "2027-01-28" },
    ],
  },
  "befirst-dome-tour-2027-goods": {
    frames: LIVE,
    stops: [
      { area: "suidobashi", venue: "東京ドーム", from: "2027-01-11", to: "2027-01-12" },
      { area: "namba", venue: "京セラドーム大阪", from: "2027-01-16", to: "2027-01-17" },
      { area: "fukuoka", venue: "みずほPayPayドーム福岡", from: "2027-02-13", to: "2027-02-14" },
      { area: "ikebukuro", venue: "ベルーナドーム", from: "2027-03-06", to: "2027-03-07" },
      { area: "nagoya", venue: "バンテリンドーム ナゴヤ", from: "2027-04-03", to: "2027-04-04" },
    ],
  },
  "travis-japan-jewelry-basket-goods": {
    frames: LIVE,
    stops: [
      { area: "yokohama", venue: "横浜アリーナ", from: "2027-01-04", to: "2027-01-07" },
      { area: "sendai", venue: "セキスイハイムスーパーアリーナ", from: "2027-01-16", to: "2027-01-17" },
      { area: "fukuoka", venue: "マリンメッセ福岡 A館", from: "2027-02-13", to: "2027-02-14" },
      { area: "chita", venue: "Aichi Sky Expo", from: "2027-02-20", to: "2027-02-21" },
      { area: "funabashi", venue: "ららアリーナ 東京ベイ", from: "2027-03-26", to: "2027-03-28" },
      { area: "sapporo", venue: "真駒内セキスイハイムアイスアリーナ", from: "2027-04-03", to: "2027-04-04" },
      { area: "osakajo", venue: "大阪城ホール", from: "2027-05-01", to: "2027-05-02" },
      { area: "fukuroi", venue: "エコパアリーナ", from: "2027-05-22", to: "2027-05-23" },
    ],
  },
  "txt-steal-the-wind-fukuoka-goods": {
    frames: LIVE,
    stops: [
      { area: "suidobashi", venue: "東京ドーム", from: "2027-01-07", to: "2027-01-08" },
      { area: "namba", venue: "京セラドーム大阪", from: "2027-01-30", to: "2027-01-31" },
      { area: "nagoya", venue: "バンテリンドーム ナゴヤ", from: "2027-02-20", to: "2027-02-21" },
    ],
  },
  "mrs-green-apple-harmony2-goods": {
    frames: LIVE,
    stops: [
      { area: "yokohama", venue: "Kアリーナ横浜", from: "2027-02-20", to: "2027-02-21" },
      { area: "yokohama", venue: "Kアリーナ横浜", from: "2027-02-27", to: "2027-02-28" },
      { area: "yokohama", venue: "Kアリーナ横浜", from: "2027-03-06", to: "2027-03-07" },
      { area: "yokohama", venue: "Kアリーナ横浜", from: "2027-03-10", to: "2027-03-11" },
      { area: "yokohama", venue: "Kアリーナ横浜", from: "2027-03-16", to: "2027-03-17" },
      { area: "yokohama", venue: "Kアリーナ横浜", from: "2027-04-21", to: "2027-04-22" },
      { area: "yokohama", venue: "Kアリーナ横浜", from: "2027-05-08", to: "2027-05-09" },
      { area: "yokohama", venue: "Kアリーナ横浜", from: "2027-05-12", to: "2027-05-13" },
      { area: "yokohama", venue: "Kアリーナ横浜", from: "2027-05-18", to: "2027-05-19" },
      { area: "yokohama", venue: "Kアリーナ横浜", from: "2027-06-01", to: "2027-06-02" },
    ],
  },
  "milk-shakariki-revolution-aichi-goods": {
    frames: LIVE,
    stops: [{ area: "yokohama", venue: "横浜アリーナ", from: "2027-01-15", to: "2027-01-17" }],
  },
  "equal-love-tokyo-dome-goods": {
    frames: LIVE,
    stops: [
      { area: "suidobashi", venue: "東京ドーム", from: "2027-01-19", to: "2027-01-20" },
      { area: "nagoya", venue: "バンテリンドーム ナゴヤ", from: "2027-02-24", to: "2027-02-25" },
    ],
  },
  "naniwa-danshi-nd5-plus-countdown-goods": {
    frames: LIVE,
    stops: [
      { area: "suidobashi", venue: "東京ドーム", from: "2027-01-15", to: "2027-01-16" },
    ],
  },
  "da-ice-day-dome-phase-2027-goods": {
    frames: LIVE,
    stops: [
      { area: "suidobashi", venue: "東京ドーム", from: "2027-02-04", to: "2027-02-04" },
      { area: "namba", venue: "京セラドーム大阪", from: "2027-02-13", to: "2027-02-14" },
    ],
  },
  "king-gnu-kickoff-dome-goods": {
    frames: LIVE,
    stops: [
      { area: "suidobashi", venue: "東京ドーム", from: "2027-02-17", to: "2027-02-18" },
      { area: "namba", venue: "京セラドーム大阪", from: "2027-03-13", to: "2027-03-14" },
    ],
  },
  "uverworld-abunai-tour-2026-goods": {
    frames: LIVE,
    stops: [
      // ヤンマースタジアム長居：長居駅からなんば・心斎橋まで御堂筋線で1本
      { area: "namba", venue: "ヤンマースタジアム長居", from: "2027-04-10", to: "2027-04-10" },
      { area: "suidobashi", venue: "東京ドーム", from: "2027-04-25", to: "2027-04-25" },
    ],
  },
  "fujii-kaze-prema-world-tour-2027-goods": {
    frames: LIVE,
    stops: [
      { area: "suidobashi", venue: "東京ドーム", from: "2027-04-14", to: "2027-04-15" },
    ],
  },
  "bts-arirang-japan-goods": {
    frames: LIVE,
    stops: [
      { area: "sapporo", venue: "大和ハウス プレミストドーム", from: "2027-03-27", to: "2027-03-28" },
      // 国立競技場：外苑前駅から渋谷駅まで銀座線で1本
      { area: "shibuya", venue: "MUFGスタジアム（国立競技場）", from: "2027-04-08", to: "2027-04-08" },
      { area: "shibuya", venue: "MUFGスタジアム（国立競技場）", from: "2027-04-10", to: "2027-04-11" },
      { area: "shibuya", venue: "MUFGスタジアム（国立競技場）", from: "2027-04-24", to: "2027-04-25" },
      { area: "shibuya", venue: "MUFGスタジアム（国立競技場）", from: "2027-04-27", to: "2027-04-28" },
    ],
  },
  // 会場ガイド（公演日に関係なく出し続ける）
  "tokyo-dome-guide": {
    frames: ["venue"],
    stay: { area: "suidobashi", venue: "東京ドーム", ride: ["会場の", "まわり"], note: "終演直後は、水道橋駅も後楽園駅も混み合います。会場のまわりに泊まれば、帰りの電車を急がずにすみます。" },
  },
  "k-arena-yokohama-guide": {
    frames: ["venue"],
    stay: { area: "yokohama", venue: "Kアリーナ横浜", ride: ["横浜駅東口から", "徒歩9分"], note: "帰りは、横浜駅まで30分〜1時間超かかったという体験談もあります。横浜に泊まれば、終電を気にせず余韻にひたれます。" },
  },
  "kyocera-dome-osaka-guide": {
    frames: ["venue"],
    stay: { area: "namba", venue: "京セラドーム大阪", ride: ["心斎橋から", "地下鉄1本"], note: "心斎橋からは長堀鶴見緑地線でドーム前千代崎へ、難波からは阪神なんば線でドーム前へ、乗り換えなしで行けます。" },
  },
  "osaka-jo-hall-guide": {
    frames: ["venue"],
    stay: { area: "osakajo", venue: "大阪城ホール", ride: ["京橋駅から", "徒歩約15分"], note: "京橋・大阪ビジネスパーク・天満橋あたりに泊まると、帰りの混雑をほぼ気にしなくていい、という遠征した人の声があります。" },
  },
  "paypay-dome-fukuoka-guide": {
    frames: ["venue"],
    stay: { area: "fukuoka", venue: "みずほPayPayドーム福岡", ride: ["博多・天神から", "地下鉄1本"], note: "空港線で唐人町駅へ、そこから徒歩約15分。イベントの日は、博多と天神から直行の臨時バスも出ます。" },
  },
  "marine-messe-fukuoka-guide": {
    frames: ["venue"],
    stay: { area: "fukuoka", venue: "マリンメッセ福岡A館", ride: ["博多駅・天神から", "バス1本"], note: "博多駅と天神から、西鉄バスで「マリンメッセ前」へ。帰りにバスの列が長いときは、博多駅まで歩く方法もあります。" },
  },
  "sekisui-heim-super-arena-guide": {
    frames: ["venue"],
    stay: { area: "sendai", venue: "セキスイハイムスーパーアリーナ", ride: ["仙台駅東口から", "約40〜50分"], note: "主催者のシャトルバスは、仙台駅の東口側が乗り場です。夜公演の日は、終演の時間によって当日中に帰れないこともあります。" },
  },
  "ig-arena-guide": {
    frames: ["venue"],
    stay: { area: "nagoya", venue: "IGアリーナ", ride: ["名古屋駅から", "約15分"], note: "会場は名城公園駅を出てすぐ。名古屋に泊まれば、終演のあと新幹線の時間を気にせずにすみます。" },
  },
  "vantelin-dome-nagoya-guide": {
    frames: ["venue"],
    stay: { area: "nagoya", venue: "バンテリンドーム ナゴヤ", ride: ["大曽根からJRで", "約13分"], note: "公式が宿の多いエリアとして案内しているのは、名古屋駅のまわりと栄。大曽根からJRで名古屋駅へ約13分、矢田から地下鉄で栄へ約17分です。" },
  },
  "port-messe-nagoya-guide": {
    frames: ["venue"],
    stay: { area: "nagoya", venue: "ポートメッセなごや", ride: ["名古屋駅から", "約24分"], note: "名古屋駅からは、あおなみ線で乗り換えなし。帰りは駅がとても混むので、名古屋駅のまわりに泊まると予定を組みやすくなります。" },
  },
  "yoyogi-national-gymnasium-guide": {
    frames: ["venue"],
    stay: { area: "shibuya", venue: "代々木第一体育館", ride: ["渋谷駅から", "徒歩約15分"], note: "渋谷に泊まれば、会場まで歩いて向かえます。館内にロッカーはないので、大きな荷物を預けられる宿だと身軽です。" },
  },
  "glion-arena-kobe-guide": {
    frames: ["venue"],
    stay: { area: "kobe", venue: "GLION ARENA KOBE", ride: ["三宮から徒歩で", "約17〜20分"], note: "帰りのシャトルバスは三ノ宮駅行きだけ。三宮のあたりに泊まれば、新神戸の最終の新幹線を気にせず最後まで楽しめます。" },
  },
  // 会場の近くのホテル
  "k-arena-yokohama-hotels": {
    frames: ["hotel"],
    stay: { area: "yokohama", venue: "Kアリーナ横浜", ride: ["会場から直線で", "1km以内も"], note: "気になる宿が見つかったら、行く日の空室と、チェックインできる時間を確かめておきましょう。" },
  },
  "lala-arena-tokyo-bay-hotels": {
    frames: ["hotel"],
    stay: { area: "funabashi", venue: "ららアリーナ東京ベイ", ride: ["南船橋駅から", "電車で6〜8分"], note: "電車の時間は、海浜幕張駅までの場合です。気になる宿が見つかったら、行く日の空室と、チェックインできる時間を確かめておきましょう。" },
  },
  "side-job-tax-guide": { frames: ["accounting"] },
  "mercari-fees-guide": { frames: ["accounting"] },
};

export const hasFrame = (slug: string, frame: FrameType) => PLACEMENTS[slug]?.frames.includes(frame) ?? false;
