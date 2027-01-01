// ============================================================
// モチコ関連ページのファビコンの背景色（/api/favicon?mochi=<キー>）
//   キャラクターは必ず公式の紫。背景だけを、そのページのヒーロー（oshi.module.css の --heroBg）に合わせる
//   キー: 日本語の記事は slug、海外向けは "tw/<slug>" の形、一覧は "tw" など
//   記事を追加したら、ここにも1行足す（npm run test:mochico-icons で漏れを確認できる）
// ============================================================
export type IconBg = readonly [from: string, to: string];

/** モチコの標準（アプリ・グッズ管理の記事） */
const MOCHICO: IconBg = ["#f4efff", "#c9b3ff"];
const VENUE: IconBg = ["#dbeafe", "#60a5fa"];
const KAWAII: IconBg = ["#ffc2dc", "#e0567f"];
const LAPOSTA: IconBg = ["#3a4a9a", "#11173a"];
const YOASOBI: IconBg = ["#6d5df0", "#1b1464"];
const GHOST: IconBg = ["#e3e8f2", "#8d9bb8"];
const XMAS_RED: IconBg = ["#e0364f", "#9c0f27"];

export const DEFAULT_ICON_BG = MOCHICO;

export const PAGE_ICON_BG: Record<string, IconBg> = {
  // グッズ管理・使い方
  "oshi-goods-management": MOCHICO,
  "live-goods-shopping-list": MOCHICO,
  "share-goods-list-with-friends": MOCHICO,
  "random-goods-management": MOCHICO,
  "prevent-duplicate-goods": MOCHICO,
  "goods-list-spreadsheet": MOCHICO,
  "mochico-how-to-use": MOCHICO,
  "live-ensei-checklist": ["#ffe0ef", "#f472b6"],
  "vtuber-live-goods-guide": ["#d9f4ff", "#a78bfa"],
  // ライブ・イベント
  "yonezu-ghost-tour-goods": GHOST,
  "ado-utattemita-tour-2027-goods": ["#3f66f0", "#14246e"],
  "andteam-mark-on-you-goods": ["#a4554f", "#4a1a22"],
  "befirst-dome-tour-2027-goods": ["#f2cf1d", "#1f1f1f"],
  "bigbang-xx-cosmos-japan-goods": ["#facc15", "#3a2c05"],
  "bts-arirang-japan-goods": ["#c81e3a", "#1a0a12"],
  "rof-mao-3rd-live-tri-all-in-goods": ["#6d3bff", "#150a33"],
  "bluearchive-popup-shop-2027-goods": ["#bfe6ff", "#2f8fe0"],
  "haikyu-zenkoku-ensei-second-lap-goods": ["#ffb52e", "#1b1b1f"],
  "rayearth-popup-yurakucho-2027-goods": ["#e9b85a", "#8e1f34"],
  "heroaca-exhibition-sendai-goods": ["#22a565", "#0d2f3a"],
  "fujii-kaze-prema-world-tour-2027-goods": ["#dcff8f", "#2f7f6f"],
  "sutopuri-dear-you-fanmeeting-2027-goods": ["#ffd0da", "#23605f"],
  "irumakun-10th-anniversary-popup-2027-goods": ["#9fd3ff", "#27348f"],
  "snow-miku-2027-goods": ["#ffc4e6", "#6a4bb0"],
  "bump-of-chicken-ratio-clavis-goods": ["#2bb8ad", "#1d4f6e"],
  "chiikawa-9090-popup-2027-goods": KAWAII,
  "comiket-109-ticket-guide": ["#eaf1ff", "#ffb3cb"],
  "disney-christmas-2026-goods": XMAS_RED,
  "disney-christmas-2026-guide": ["#2f9a57", "#14532d"],
  "enhypen-blood-saga-tokyo-dome-goods": ["#a3142b", "#1a0508"],
  "equal-love-tokyo-dome-goods": ["#ffd3e4", "#e8679a"],
  "fukuyama-kanshasai-2026-goods": ["#f6d77a", "#243458"],
  "genshin-yukiguni-fantasia-popup-goods": ["#c5ebfb", "#0a7bbf"],
  "glay-exofire-arena-tour-goods": ["#d61f3c", "#2a0710"],
  "hey-say-jump-juliet-fukuoka-goods": ["#a8244f", "#3a1030"],
  "hinatazaka46-hinakuri-2026-goods": ["#b9e6fa", "#2a7fc0"],
  "hololive-our-new-symphony-seoul-goods": ["#9ee2fb", "#0ea5e9"],
  "hololive-records-music-stage-2027-goods": ["#b9e6fa", "#38bdf8"],
  "illit-press-start-encore-goods": ["#ffb3cf", "#ee6fa0"],
  "jeonghan-joshua-dreaming-japan-goods": ["#f7cad0", "#92a8d1"],
  "jump-festa-2027-goods": ["#fff04d", "#ff8a00"],
  "kawaii-lab-live-goods": KAWAII,
  "kawaii-lab-5th-tour-candy-tune-goods": KAWAII,
  "kawaii-lab-5th-tour-cutie-street-goods": KAWAII,
  "kawaii-lab-5th-tour-fruits-zipper-goods": KAWAII,
  "kawaii-lab-5th-tour-more-star-goods": KAWAII,
  "kawaii-lab-5th-tour-sweet-steady-goods": KAWAII,
  "king-gnu-kickoff-dome-goods": ["#b98a5c", "#1b2f4a"],
  "kis-my-ft2-fan-is-kyocera-goods": ["#d6246e", "#5a1250"],
  "laposta-2027-dxteen-goods": LAPOSTA,
  "laposta-2027-ini-goods": LAPOSTA,
  "laposta-2027-issue-goods": LAPOSTA,
  "laposta-2027-jo1-goods": LAPOSTA,
  "laposta-2027-ko1keyz-goods": LAPOSTA,
  "laposta-2027-mei-goods": LAPOSTA,
  "le-sserafim-pureflow-kyocera-goods": ["#2f8fd0", "#0d3b7a"],
  "milk-shakariki-revolution-aichi-goods": ["#e0487f", "#2b6cb0"],
  "mrs-green-apple-harmony2-goods": ["#f7b6cf", "#2a6150"],
  "the-rampage-countdown-2026-2027-goods": ["#e2473f", "#2a0b10"],
  "skzoo-winter-village-popup-seoul-goods": ["#d7efe2", "#2f6b4f"],
  "bigbang-xx-cosmos-jakarta-popup-goods": ["#ffe9a8", "#a87c00"],
  "tougen-anki-tower-records-popup-vol2-goods": ["#d43a5c", "#1d0a1c"],
  "yuzuru-hanyu-white-box-tour-goods": ["#f4f9ff", "#8fb4dc"],
  "skryu-a-hall-new-world-tour-goods": ["#f6c65b", "#1f6f8f"],
  "hybe-official-character-popup-yongsan-goods": ["#e4d9ff", "#6b4bc4"],
  "frieren-okawa-bukubu-vol2-goods": ["#d5f3ee", "#2f7a78"],
  "rou-sho-dual-edge-goods": ["#f3a6bd", "#16297a"],
  "bigbang-xx-cosmos-kuala-lumpur-popup-goods": ["#ffe9a8", "#8a5a00"],
  "kansai-junior-concert-2027-goods": ["#ffd9a0", "#c2410c"],
  "da-ice-day-dome-phase-2027-goods": ["#ff8a8f", "#2a0b10"],
  "mrs-green-apple-shadows-kobe-goods": ["#4ade80", "#2e1b4f"],
  "naniwa-danshi-nd5-plus-countdown-goods": ["#f2a93b", "#c8102e"],
  "nexz-saucin-the-world-japan-goods": ["#3b6cf0", "#101a3a"],
  "niziu-fes-2026-goods": ["#f3c6d3", "#9fb6d6"],
  "nogizaka-star-tanjo-six-live-goods": ["#b04bb5", "#4a0a50"],
  "number-i-no3-tour-goods": ["#5a5a62", "#0a0a0c"],
  "pjsekai-colorful-live-6th-goods": ["#7fe3d6", "#2b8c8a"],
  "sakurazaka46-16th-backs-live-goods": ["#ffdce8", "#f093b4"],
  "snowman-all-suite-fukuoka-goods": ["#a9d8f5", "#1b2f4a"],
  "starglow-aurora-arena-tour-goods": ["#5fd4d0", "#5b2bb0"],
  "starto-countdown-2026-goods": ["#e2b93b", "#1c2554"],
  "travis-japan-jewelry-basket-goods": ["#ffd6e6", "#c2477a"],
  "txt-steal-the-wind-fukuoka-goods": ["#8fd3e0", "#1d4e7a"],
  "uverworld-abunai-tour-2026-goods": ["#c22020", "#1d1d1d"],
  "voltaction-evolve-goods": ["#f7d325", "#5a4300"],
  "yoasobi-superplanet-tokyo-dome-goods": YOASOBI,
  // 会場ガイド
  "aichi-sky-expo-guide": VENUE,
  "glion-arena-kobe-guide": VENUE,
  "ig-arena-guide": ["#8fd19e", "#1f4f6e"],
  "k-arena-yokohama-guide": VENUE,
  "k-arena-yokohama-hotels": ["#ffd35c", "#1d2766"],
  "kitakyushu-messe-guide": ["#f29a52", "#1f6fb2"],
  "kyocera-dome-osaka-guide": VENUE,
  "lala-arena-tokyo-bay-guide": ["#7fd0f0", "#0a7bbf"],
  "lala-arena-tokyo-bay-hotels": ["#ffd98a", "#06345a"],
  "marine-messe-fukuoka-guide": VENUE,
  "osaka-jo-hall-guide": VENUE,
  "paypay-dome-fukuoka-guide": VENUE,
  "port-messe-nagoya-guide": VENUE,
  "sekisui-heim-super-arena-guide": VENUE,
  "tokyo-dome-guide": VENUE,
  "tokyo-garden-theater-guide": VENUE,
  "vantelin-dome-nagoya-guide": VENUE,
  "yoyogi-national-gymnasium-guide": VENUE,
  // 海外向けブログ
  tw: MOCHICO,
  kr: MOCHICO,
  en: MOCHICO,
  "tw/blue-archive-pop-up-shop-taipei-2027": ["#bfe6ff", "#2f8fe0"],
  "tw/yonezu-ghost-taipei-goods": GHOST,
  "tw/yoasobi-super-planet-taipei-goods": YOASOBI,
  "tw/taipei-dome-guide": VENUE,
  "kr/yonezu-ghost-korea-goods": GHOST,
  "kr/blue-archive-pop-up-shop-seoul-busan-2027": ["#bfe6ff", "#2f8fe0"],
  "kr/bts-arirang-japan-concert-goods": ["#c81e3a", "#1a0a12"],
  "kr/fujii-kaze-prema-seoul-goods": ["#ffe3a3", "#e39a2d"],
  "kr/yoasobi-super-planet-goyang-goods": YOASOBI,
  "kr/inspire-arena-guide": VENUE,
  "kr/gocheok-sky-dome-guide": VENUE,
  "en/kenshi-yonezu-ghost-world-tour-merch": GHOST,
  "en/bts-arirang-japan-merch-tickets": ["#c81e3a", "#1a0a12"],
  "en/snow-miku-2027-merch-tickets": ["#ffc4e6", "#6a4bb0"],
  "en/yoasobi-super-planet-singapore-merch": YOASOBI,
  "en/the-kallang-concert-guide": VENUE,
};

/** metadata.icons に渡す値（タブ用 64px と、スマホのホーム画面用 180px） */
export function mochicoIcons(key: string) {
  const url = `/api/favicon?mochi=${key}`;
  return {
    icon: [{ url, type: "image/png", sizes: "64x64" }],
    apple: [{ url: `${url}&size=180`, type: "image/png", sizes: "180x180" }],
  };
}
