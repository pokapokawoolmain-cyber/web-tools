// ============================================================
// 白基調を強制する画面の判定（クライアント側の ThemeProvider / Header から使う）
//
// 既存の無料ツールはサイト全体のテーマ（既定ダーク）に従う。
// 商品のLaunch Pageは白基調を前提に設計しているため、ここに列挙したパスだけ
// ライトテーマに固定し、テーマ切替ボタン（押しても変わらないUI）を出さない。
// ============================================================

// /services/ec-csv-monthly-close・/orders は Product #01（月次CSV）の顧客向け画面（社内用 /pro/ops は対象外）
// /mochico/l は /mochico?lang=… の内部の書き換え先（ここに無いと、サーバーとブラウザでヘッダーの表示が食い違う）
const FORCED_LIGHT_PREFIXES = ["/sns-starter-kit", "/mochico/templates", "/mochico/tw", "/mochico/sg", "/mochico/kr", "/mochico/l", "/blog/tw", "/blog/kr", "/blog/en", "/services/ec-csv-monthly-close", "/orders"];
/** Mochico 関連記事（ToolBoxJP ブログ内だが Mochico の白基調で表示する）。記事を増やしたらここに足す */
export const MOCHICO_ARTICLE_PATHS = [
  "/blog/oshi-goods-management",
  "/blog/live-goods-shopping-list",
  "/blog/share-goods-list-with-friends",
  "/blog/random-goods-management",
  "/blog/prevent-duplicate-goods",
  "/blog/goods-list-spreadsheet",
  "/blog/mochico-how-to-use",
  "/blog/yonezu-ghost-tour-goods",
  "/blog/k-arena-yokohama-guide",
  "/blog/live-ensei-checklist",
  "/blog/osaka-jo-hall-guide",
  "/blog/marine-messe-fukuoka-guide",
  "/blog/sekisui-heim-super-arena-guide",
  "/blog/port-messe-nagoya-guide",
  "/blog/vtuber-live-goods-guide",
  "/blog/enhypen-blood-saga-tokyo-dome-goods",
  "/blog/snowman-all-suite-fukuoka-goods",
  "/blog/mrs-green-apple-shadows-kobe-goods",
  "/blog/number-i-no3-tour-goods",
  "/blog/yoasobi-superplanet-tokyo-dome-goods",
  "/blog/tokyo-dome-guide",
  "/blog/kyocera-dome-osaka-guide",
  "/blog/paypay-dome-fukuoka-guide",
  "/blog/glion-arena-kobe-guide",
  "/blog/bigbang-xx-cosmos-japan-goods",
  "/blog/le-sserafim-pureflow-kyocera-goods",
  "/blog/kawaii-lab-live-goods",
  "/blog/vantelin-dome-nagoya-guide",
  "/blog/tokyo-garden-theater-guide",
  "/blog/milk-shakariki-revolution-aichi-goods",
  "/blog/hey-say-jump-juliet-fukuoka-goods",
  "/blog/txt-steal-the-wind-fukuoka-goods",
  "/blog/aichi-sky-expo-guide",
  "/blog/hinatazaka46-hinakuri-2026-goods",
  "/blog/sakurazaka46-16th-backs-live-goods",
  "/blog/bump-of-chicken-ratio-clavis-goods",
  "/blog/ig-arena-guide",
  "/blog/niziu-fes-2026-goods",
  "/blog/kitakyushu-messe-guide",
  "/blog/andteam-mark-on-you-goods",
  "/blog/illit-press-start-encore-goods",
  "/blog/starto-countdown-2026-goods",
  "/blog/lala-arena-tokyo-bay-guide",
  "/blog/uverworld-abunai-tour-2026-goods",
  "/blog/fukuyama-kanshasai-2026-goods",
  "/blog/travis-japan-jewelry-basket-goods",
  "/blog/bts-arirang-japan-goods",
  "/blog/rof-mao-3rd-live-tri-all-in-goods",
  "/blog/bluearchive-popup-shop-2027-goods",
  "/blog/haikyu-zenkoku-ensei-second-lap-goods",
  "/blog/rayearth-popup-yurakucho-2027-goods",
  "/blog/heroaca-exhibition-sendai-goods",
  "/blog/fujii-kaze-prema-world-tour-2027-goods",
  "/blog/sutopuri-dear-you-fanmeeting-2027-goods",
  "/blog/irumakun-10th-anniversary-popup-2027-goods",
  "/blog/snow-miku-2027-goods",
  "/blog/mrs-green-apple-harmony2-goods",
  "/blog/the-rampage-countdown-2026-2027-goods",
  "/blog/skzoo-winter-village-popup-seoul-goods",
  "/blog/bigbang-xx-cosmos-jakarta-popup-goods",
  "/blog/tougen-anki-tower-records-popup-vol2-goods",
  "/blog/yuzuru-hanyu-white-box-tour-goods",
  "/blog/skryu-a-hall-new-world-tour-goods",
  "/blog/bigbang-xx-cosmos-kuala-lumpur-popup-goods",
  "/blog/kansai-junior-concert-2027-goods",
  "/blog/da-ice-day-dome-phase-2027-goods",
  "/blog/befirst-dome-tour-2027-goods",
  "/blog/equal-love-tokyo-dome-goods",
  "/blog/ado-utattemita-tour-2027-goods",
  "/blog/pjsekai-colorful-live-6th-goods",
  "/blog/jeonghan-joshua-dreaming-japan-goods",
  "/blog/nexz-saucin-the-world-japan-goods",
  "/blog/starglow-aurora-arena-tour-goods",
  "/blog/nogizaka-star-tanjo-six-live-goods",
  "/blog/glay-exofire-arena-tour-goods",
  "/blog/king-gnu-kickoff-dome-goods",
  "/blog/voltaction-evolve-goods",
  "/blog/hololive-records-music-stage-2027-goods",
  "/blog/hololive-our-new-symphony-seoul-goods",
  "/blog/chiikawa-9090-popup-2027-goods",
  "/blog/genshin-yukiguni-fantasia-popup-goods",
  "/blog/laposta-2027-jo1-goods",
  "/blog/laposta-2027-ini-goods",
  "/blog/laposta-2027-dxteen-goods",
  "/blog/laposta-2027-ko1keyz-goods",
  "/blog/laposta-2027-mei-goods",
  "/blog/laposta-2027-issue-goods",
  "/blog/kawaii-lab-5th-tour-fruits-zipper-goods",
  "/blog/kawaii-lab-5th-tour-candy-tune-goods",
  "/blog/kawaii-lab-5th-tour-sweet-steady-goods",
  "/blog/kawaii-lab-5th-tour-cutie-street-goods",
  "/blog/kawaii-lab-5th-tour-more-star-goods",
  "/blog/kis-my-ft2-fan-is-kyocera-goods",
  "/blog/naniwa-danshi-nd5-plus-countdown-goods",
  "/blog/yoyogi-national-gymnasium-guide",
  "/blog/jump-festa-2027-goods",
  "/blog/comiket-109-ticket-guide",
  "/blog/disney-christmas-2026-goods",
  "/blog/disney-christmas-2026-guide",
];
/** SNS Starter Kit のガイド記事（ToolBoxJP ブログ内だが LP と同じ白基調で表示する）。記事を増やしたらここに足す */
export const SNS_KIT_ARTICLE_PATHS = [
  "/blog/community-sns-how-to-own",
  "/blog/claude-code-community-sns",
  "/blog/supabase-community-sns-security",
  "/blog/community-sns-moderation",
];
/** 配下のページには適用しない（完全一致のみ）。Mochico は公開 LP と関連記事だけを白基調に固定する */
const FORCED_LIGHT_EXACT = ["/mochico", ...MOCHICO_ARTICLE_PATHS, ...SNS_KIT_ARTICLE_PATHS];

export function isForcedLightRoute(pathname: string | null | undefined): boolean {
  if (!pathname) return false;
  if (FORCED_LIGHT_EXACT.includes(pathname)) return true;
  return FORCED_LIGHT_PREFIXES.some((p) => pathname === p || pathname.startsWith(`${p}/`));
}
