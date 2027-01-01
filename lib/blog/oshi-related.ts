// ========================================
// 推し活記事の末尾「あわせて読みたい」の選び方
//  1. 同じ界隈（K-POP・男性アイドルなど）で、これから公演・販売がある記事
//  2. ほかの界隈で、これから公演・販売がある記事（日付の近い順）
//  3. 足りなければ、これまでどおり台帳の先頭から
// 終わった公演は 1・2 に出さない（日本時間、サイトを組み立てた日で判定する）
// ========================================
import { BLOG_POSTS, type BlogPost } from "@/data/blog-posts";

type Genre = "kpop" | "starto" | "boys" | "girls" | "artist" | "voice" | "anime";
/** until: 公演・販売・受付が続く最後の日。series: 同じイベントの姉妹記事（続けて並ばないようにする） */
type OshiEvent = { genre: Genre; until: string; series?: string };

/** 記事を足したらここにも1行足す（無い記事は 3 の扱いになるだけで、表示は壊れない） */
export const OSHI_EVENTS: Record<string, OshiEvent> = {
  // K-POP・K-POP系のグローバルグループ
  "txt-steal-the-wind-fukuoka-goods": { genre: "kpop", until: "2027-02-21" },
  "jeonghan-joshua-dreaming-japan-goods": { genre: "kpop", until: "2027-01-14" },
  "bigbang-xx-cosmos-jakarta-popup-goods": { genre: "kpop", until: "2027-01-19" },
  "bigbang-xx-cosmos-kuala-lumpur-popup-goods": { genre: "kpop", until: "2027-01-17" },
  "hybe-official-character-popup-yongsan-goods": { genre: "kpop", until: "2027-01-20" },
  "skzoo-winter-village-popup-seoul-goods": { genre: "kpop", until: "2027-01-10" },
  "niziu-fes-2026-goods": { genre: "kpop", until: "2027-01-24" },
  "nexz-saucin-the-world-japan-goods": { genre: "kpop", until: "2027-01-31" },
  "enhypen-blood-saga-tokyo-dome-goods": { genre: "kpop", until: "2027-02-20" },
  "andteam-mark-on-you-goods": { genre: "kpop", until: "2027-03-27" },
  "bts-arirang-japan-goods": { genre: "kpop", until: "2027-04-08" },
  "illit-press-start-encore-goods": { genre: "kpop", until: "2026-12-27" },
  "bigbang-xx-cosmos-japan-goods": { genre: "kpop", until: "2026-12-27" },
  "le-sserafim-pureflow-kyocera-goods": { genre: "kpop", until: "2026-12-20" },
  // STARTO ENTERTAINMENT
  "starto-countdown-2026-goods": { genre: "starto", until: "2027-01-31" },
  "naniwa-danshi-nd5-plus-countdown-goods": { genre: "starto", until: "2027-01-16" },
  "hey-say-jump-juliet-fukuoka-goods": { genre: "starto", until: "2027-01-12" },
  "kansai-junior-concert-2027-goods": { genre: "starto", until: "2027-01-11" },
  "snowman-all-suite-fukuoka-goods": { genre: "starto", until: "2027-01-13" },
  "kis-my-ft2-fan-is-kyocera-goods": { genre: "starto", until: "2027-02-23" },
  "travis-japan-jewelry-basket-goods": { genre: "starto", until: "2027-05-23" },
  // 男性グループ
  "milk-shakariki-revolution-aichi-goods": { genre: "boys", until: "2027-01-17" },
  "laposta-2027-jo1-goods": { genre: "boys", until: "2027-02-06", series: "laposta" },
  "laposta-2027-ini-goods": { genre: "boys", until: "2027-02-06", series: "laposta" },
  "laposta-2027-dxteen-goods": { genre: "boys", until: "2027-02-06", series: "laposta" },
  "befirst-dome-tour-2027-goods": { genre: "boys", until: "2027-04-04" },
  "da-ice-day-dome-phase-2027-goods": { genre: "boys", until: "2027-02-14" },
  "the-rampage-countdown-2026-2027-goods": { genre: "boys", until: "2026-12-31" },
  "starglow-aurora-arena-tour-goods": { genre: "boys", until: "2027-04-11" },
  "number-i-no3-tour-goods": { genre: "boys", until: "2026-12-10" },
  // 女性グループ
  "nogizaka-star-tanjo-six-live-goods": { genre: "girls", until: "2027-01-17" },
  "laposta-2027-mei-goods": { genre: "girls", until: "2027-02-06", series: "laposta" },
  "laposta-2027-issue-goods": { genre: "girls", until: "2027-02-06", series: "laposta" },
  "laposta-2027-ko1keyz-goods": { genre: "girls", until: "2027-02-06", series: "laposta" },
  "equal-love-tokyo-dome-goods": { genre: "girls", until: "2027-02-24" },
  "kawaii-lab-5th-tour-fruits-zipper-goods": { genre: "girls", until: "2027-04-04", series: "kawaii-lab" },
  "kawaii-lab-5th-tour-candy-tune-goods": { genre: "girls", until: "2027-04-04", series: "kawaii-lab" },
  "kawaii-lab-5th-tour-sweet-steady-goods": { genre: "girls", until: "2027-04-04", series: "kawaii-lab" },
  "kawaii-lab-5th-tour-cutie-street-goods": { genre: "girls", until: "2027-04-04", series: "kawaii-lab" },
  "kawaii-lab-5th-tour-more-star-goods": { genre: "girls", until: "2027-04-04", series: "kawaii-lab" },
  "kawaii-lab-live-goods": { genre: "girls", until: "2027-01-18", series: "kawaii-lab" },
  "hinatazaka46-hinakuri-2026-goods": { genre: "girls", until: "2026-12-24" },
  "sakurazaka46-16th-backs-live-goods": { genre: "girls", until: "2026-12-16" },
  // バンド・ソロ・歌い手
  "fukuyama-kanshasai-2026-goods": { genre: "artist", until: "2026-12-31" },
  "uverworld-abunai-tour-2026-goods": { genre: "artist", until: "2026-12-31" },
  "bump-of-chicken-ratio-clavis-goods": { genre: "artist", until: "2027-02-10" },
  "king-gnu-kickoff-dome-goods": { genre: "artist", until: "2027-02-17" },
  "glay-exofire-arena-tour-goods": { genre: "artist", until: "2027-02-21" },
  "skryu-a-hall-new-world-tour-goods": { genre: "artist", until: "2027-05-08" },
  "yuzuru-hanyu-white-box-tour-goods": { genre: "artist", until: "2027-02-07" },
  "ado-utattemita-tour-2027-goods": { genre: "artist", until: "2027-02-28" },
  "yonezu-ghost-tour-goods": { genre: "artist", until: "2027-02-28" },
  "mrs-green-apple-shadows-kobe-goods": { genre: "artist", until: "2027-03-24", series: "mga" },
  "mrs-green-apple-harmony2-goods": { genre: "artist", until: "2027-06-02", series: "mga" },
  "fujii-kaze-prema-world-tour-2027-goods": { genre: "artist", until: "2027-05-01" },
  "yoasobi-superplanet-tokyo-dome-goods": { genre: "artist", until: "2026-12-11" },
  // VTuber・配信者・バーチャル
  "hololive-records-music-stage-2027-goods": { genre: "voice", until: "2027-01-10" },
  "sutopuri-dear-you-fanmeeting-2027-goods": { genre: "voice", until: "2027-01-11" },
  "hololive-our-new-symphony-seoul-goods": { genre: "voice", until: "2027-01-23" },
  "rou-sho-dual-edge-goods": { genre: "voice", until: "2027-01-17" },
  "bruno-mars-romantic-tour-2027-goods": { genre: "artist", until: "2027-01-28" },
  "x-monogatari-holox-exhibition-goods": { genre: "voice", until: "2027-01-22" },
  "ff40th-exhibition-tokyo-goods": { genre: "anime", until: "2027-04-04" },
  "back-number-popup-2027-goods": { genre: "artist", until: "2027-02-28" },
  "heroaca-yomiuriland-2027-goods": { genre: "anime", until: "2027-02-28" },
  "bungo-stray-dogs-tokyo-station-popup-2027-goods": { genre: "anime", until: "2027-01-21" },
  "city-hunter-popup-nagoya-2027-goods": { genre: "anime", until: "2027-02-07" },
  "evan-everlasting-tokyo-goods": { genre: "kpop", until: "2027-01-22" },
  "matsui-yusei-exhibition-tokyo-goods": { genre: "anime", until: "2027-01-24" },
  "twisted-wonderland-exhibition-ueno-goods": { genre: "anime", until: "2027-03-08" },
  "voltaction-evolve-goods": { genre: "voice", until: "2027-01-24" },
  "snow-miku-2027-goods": { genre: "voice", until: "2027-02-07" },
  "pjsekai-colorful-live-6th-goods": { genre: "voice", until: "2027-02-26" },
  "rof-mao-3rd-live-tri-all-in-goods": { genre: "voice", until: "2027-05-16" },
  // アニメ・ゲーム・キャラクター
  "comiket-109-ticket-guide": { genre: "anime", until: "2026-12-31" },
  "genshin-yukiguni-fantasia-popup-goods": { genre: "anime", until: "2027-01-16" },
  "frieren-okawa-bukubu-vol2-goods": { genre: "anime", until: "2027-01-17" },
  "tougen-anki-tower-records-popup-vol2-goods": { genre: "anime", until: "2027-01-24" },
  "rayearth-popup-yurakucho-2027-goods": { genre: "anime", until: "2027-01-31" },
  "bluearchive-popup-shop-2027-goods": { genre: "anime", until: "2027-02-27" },
  "heroaca-exhibition-sendai-goods": { genre: "anime", until: "2027-02-28" },
  "chiikawa-9090-popup-2027-goods": { genre: "anime", until: "2027-02-28" },
  "haikyu-zenkoku-ensei-second-lap-goods": { genre: "anime", until: "2027-03-14" },
  "irumakun-10th-anniversary-popup-2027-goods": { genre: "anime", until: "2027-03-14" },
  "jump-festa-2027-goods": { genre: "anime", until: "2026-12-20" },
};

/** 日本時間の今日（YYYY-MM-DD） */
function todayJst(): string {
  return new Date(Date.now() + 9 * 3600_000).toISOString().slice(0, 10);
}

/** これから公演・販売がある推し活記事。同じ界隈を優先し、同じイベントの姉妹記事は1本まで */
export function getUpcomingOshiPosts(currentSlug: string, limit: number, today = todayJst()): BlogPost[] {
  const mine = OSHI_EVENTS[currentSlug];
  const live = BLOG_POSTS.filter((p) => p.slug !== currentSlug && (OSHI_EVENTS[p.slug]?.until ?? "") >= today).sort((a, b) =>
    OSHI_EVENTS[a.slug].until.localeCompare(OSHI_EVENTS[b.slug].until),
  );
  const ordered = mine
    ? [...live.filter((p) => OSHI_EVENTS[p.slug].genre === mine.genre), ...live.filter((p) => OSHI_EVENTS[p.slug].genre !== mine.genre)]
    : live;
  const usedSeries = new Set<string>();
  const picked: BlogPost[] = [];
  for (const p of ordered) {
    if (picked.length >= limit) break;
    const series = OSHI_EVENTS[p.slug].series;
    if (series && usedSeries.has(series)) continue;
    if (series) usedSeries.add(series);
    picked.push(p);
  }
  return picked;
}
