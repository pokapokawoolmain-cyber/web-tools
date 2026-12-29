// ============================================================
// どの記事に、どの枠を置くか（ここに無い記事には出ない）
// - 1記事あたり最大 MAX_FRAMES 枠
// - stops は記事の日程表と同じ公演だけを書く。公演日を過ぎた会場は自動で消え、全部過ぎたら枠ごと消える
// ============================================================
import type { AreaKey } from "./areas";

export type FrameType = "travel" | "essentials" | "accounting";
export const MAX_FRAMES = 2;

/** from / to は公演の初日と最終日（同じ会場で続く分をまとめる） */
export type TravelStop = { area: AreaKey; venue: string; from: string; to: string };
export type Placement = { frames: FrameType[]; stops?: TravelStop[] };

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
  "side-job-tax-guide": { frames: ["accounting"] },
  "mercari-fees-guide": { frames: ["accounting"] },
};

export const hasFrame = (slug: string, frame: FrameType) => PLACEMENTS[slug]?.frames.includes(frame) ?? false;
