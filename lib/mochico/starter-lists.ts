import "server-only";
// ============================================================
// 登録直後の「人気のリストから始める」に出す候補（E: 登録直後の活性化）
//   * テンプレート（lib/mochico/templates.ts）: 自分のリストとしてコピーして作る
//   * 記事で公開している共有リスト（app/blog/_components/oshi/live-lists.ts）: 参加して自分の取得状況をつける
//   * 記事のない共有リスト（lib/mochico/featured-lists.ts）: 同じく参加
//   開催日はテンプレートの値と、共有リストの元イベントに登録された値だけを使う（推測で埋めない）。
//   開催日が無いもの・終わったもの・共有リンクが止まっているものは出さない。
//   共有リストの読み込みは10分キャッシュ（カバー画像・点数の変更は最大10分で反映）
// ============================================================
import { unstable_cache } from "next/cache";
import { goodsAdminClient } from "@/lib/goods/supabase/admin";
import { isShareTokenFormat } from "@/lib/goods/share";
import { jstToday } from "@/lib/goods/schedule";
import { IN_APP_CAMPAIGN } from "@/lib/goods/attribution";
import { GOODS_BUCKET } from "@/lib/goods/env";
import { GOODS_TEMPLATES } from "./templates";
import { LIVE_LISTS } from "@/app/blog/_components/oshi/live-lists";
import { FEATURED_LISTS } from "./featured-lists";

export interface StarterList {
  /** 表示用のキー（トークンは含めない） */
  key: string;
  kind: "copy" | "join";
  title: string;
  startDate: string | null;
  endDate: string | null;
  /** グッズの数（全部）と、価格のあるものの合計（共有ページの「全◯点を1つずつ買うと合計」と同じ） */
  count: number;
  total: number;
  href: string;
  /** カバー画像（共有リストの元イベントに登録されたもの。署名付き・1時間）。テンプレートは画像なし */
  thumbUrl: string | null;
  /** 関連するブログ記事 */
  articleHref: string | null;
}

type CatalogSummary = { title: string; startDate: string | null; endDate: string | null; count: number; total: number; coverPath: string | null } | null;

/** 記事で公開している共有リスト → その記事（app/blog/<slug>） */
/** 記事がまだないリストは載せない（カードに「記事を読む」を出さない） */
const LIVE_LIST_ARTICLES: Partial<Record<keyof typeof LIVE_LISTS, string>> = {
  numberi: "number-i-no3-tour-goods",
  enhypen: "enhypen-blood-saga-tokyo-dome-goods",
  mga: "mrs-green-apple-shadows-kobe-goods",
  snowman: "snowman-all-suite-fukuoka-goods",
  yoasobi: "yoasobi-superplanet-tokyo-dome-goods",
  bigbang: "bigbang-xx-cosmos-japan-goods",
  lesserafim: "le-sserafim-pureflow-kyocera-goods",
  kawaiilab: "kawaii-lab-live-goods",
  milk: "milk-shakariki-revolution-aichi-goods",
  jump: "hey-say-jump-juliet-fukuoka-goods",
  txt: "txt-steal-the-wind-fukuoka-goods",
  kismy: "kis-my-ft2-fan-is-kyocera-goods",
  hinata: "hinatazaka46-hinakuri-2026-goods",
  naniwa: "naniwa-danshi-nd5-plus-countdown-goods",
  bump: "bump-of-chicken-ratio-clavis-goods",
  niziu: "niziu-fes-2026-goods",
  andteam: "andteam-mark-on-you-goods",
  illit: "illit-press-start-encore-goods",
  starto: "starto-countdown-2026-goods",
  uverworld: "uverworld-abunai-tour-2026-goods",
  fukuyama: "fukuyama-kanshasai-2026-goods",
  travisjapan: "travis-japan-jewelry-basket-goods",
  befirst: "befirst-dome-tour-2027-goods",
  equallove: "equal-love-tokyo-dome-goods",
  ado: "ado-utattemita-tour-2027-goods",
  pjsekai: "pjsekai-colorful-live-6th-goods",
  jeonghanjoshua: "jeonghan-joshua-dreaming-japan-goods",
  nexz: "nexz-saucin-the-world-japan-goods",
  starglow: "starglow-aurora-arena-tour-goods",
  nogistar: "nogizaka-star-tanjo-six-live-goods",
  glay: "glay-exofire-arena-tour-goods",
  kinggnu: "king-gnu-kickoff-dome-goods",
  voltaction: "voltaction-evolve-goods",
  hololive: "hololive-records-music-stage-2027-goods",
  hololiveseoul: "hololive-our-new-symphony-seoul-goods",
  chiikawa9090: "chiikawa-9090-popup-2027-goods",
  genshin: "genshin-yukiguni-fantasia-popup-goods",
  lapostajo1: "laposta-2027-jo1-goods",
  lapostaini: "laposta-2027-ini-goods",
  lapostadxteen: "laposta-2027-dxteen-goods",
  lapostako1keyz: "laposta-2027-ko1keyz-goods",
  lapostamei: "laposta-2027-mei-goods",
  lapostaissue: "laposta-2027-issue-goods",
  fruitszipper: "kawaii-lab-5th-tour-fruits-zipper-goods",
  candytune: "kawaii-lab-5th-tour-candy-tune-goods",
  sweetsteady: "kawaii-lab-5th-tour-sweet-steady-goods",
  cutiestreet: "kawaii-lab-5th-tour-cutie-street-goods",
  morestar: "kawaii-lab-5th-tour-more-star-goods",
  bts: "bts-arirang-japan-goods",
  rofmao: "rof-mao-3rd-live-tri-all-in-goods",
  bluearchive: "bluearchive-popup-shop-2027-goods",
  haikyu: "haikyu-zenkoku-ensei-second-lap-goods",
  rayearth: "rayearth-popup-yurakucho-2027-goods",
  heroaca: "heroaca-exhibition-sendai-goods",
  fujiikaze: "fujii-kaze-prema-world-tour-2027-goods",
  stpr: "sutopuri-dear-you-fanmeeting-2027-goods",
  irumakun: "irumakun-10th-anniversary-popup-2027-goods",
  snowmiku: "snow-miku-2027-goods",
  mgaharmony2: "mrs-green-apple-harmony2-goods",
  rampage: "the-rampage-countdown-2026-2027-goods",
  skzoo: "skzoo-winter-village-popup-seoul-goods",
  bigbangjakarta: "bigbang-xx-cosmos-jakarta-popup-goods",
  tougenanki: "tougen-anki-tower-records-popup-vol2-goods",
  whitebox: "yuzuru-hanyu-white-box-tour-goods",
  skryu: "skryu-a-hall-new-world-tour-goods",
  hybechara: "hybe-official-character-popup-yongsan-goods",
  frierenbkub: "frieren-okawa-bukubu-vol2-goods",
  rousho: "rou-sho-dual-edge-goods",
  brunomars: "bruno-mars-romantic-tour-2027-goods",
  xmonogatari: "x-monogatari-holox-exhibition-goods",
  ff40: "ff40th-exhibition-tokyo-goods",
  backnumber: "back-number-popup-2027-goods",
  heroayomi: "heroaca-yomiuriland-2027-goods",
  bungo: "bungo-stray-dogs-tokyo-station-popup-2027-goods",
  cityhunter: "city-hunter-popup-nagoya-2027-goods",
  evan: "evan-everlasting-tokyo-goods",
  matsui: "matsui-yusei-exhibition-tokyo-goods",
  twst: "twisted-wonderland-exhibition-ueno-goods",
  bigbangkl: "bigbang-xx-cosmos-kuala-lumpur-popup-goods",
  kansaijr: "kansai-junior-concert-2027-goods",
  daice: "da-ice-day-dome-phase-2027-goods",
};

const loadCatalogSummary = unstable_cache(
  async (token: string): Promise<CatalogSummary> => {
    const { data, error } = await goodsAdminClient().rpc("goods_get_shared_catalog", { p_token: token });
    if (error || !data) return null;
    const res = data as { status: string; event?: { title: string; start_date: string | null; end_date: string | null; cover_path: string | null }; goods?: { price: number | null }[] };
    if (res.status !== "ok" || !res.event) return null;
    const priced = (res.goods ?? []).filter((g) => g.price !== null);
    return {
      title: res.event.title,
      startDate: res.event.start_date,
      endDate: res.event.end_date,
      count: (res.goods ?? []).length,
      total: priced.reduce((a, g) => a + (g.price ?? 0), 0),
      coverPath: res.event.cover_path ?? null,
    };
  },
  ["mochico-starter-catalog-v4"],
  // カバー画像や点数の変更を早めに反映する（10分）
  { revalidate: 600 }
);

const withCampaign = (href: string) => `${href}${href.includes("?") ? "&" : "?"}utm_source=app&utm_campaign=${IN_APP_CAMPAIGN}`;

/** 終わっていない（最終日が今日以降）。日付が無いものは出さない */
export function isUpcoming(startDate: string | null, endDate: string | null, today: string): boolean {
  const last = endDate ?? startDate;
  return !!last && last >= today;
}

/** limit を省くとすべて（みんなのリスト） */
export async function getStarterLists(now: number = Date.now(), limit?: number): Promise<StarterList[]> {
  const today = jstToday(now);
  const out: (StarterList & { coverPath?: string | null })[] = [];

  for (const t of GOODS_TEMPLATES) {
    const priced = t.items.filter((i) => i.price !== null);
    out.push({
      key: `t:${t.id}`,
      kind: "copy",
      title: t.eventTitle,
      startDate: t.startDate ?? null,
      endDate: t.endDate ?? null,
      count: t.items.length,
      total: priced.reduce((a, i) => a + (i.price ?? 0), 0),
      href: withCampaign(`/mochico/templates/${t.id}`),
      thumbUrl: null,
      articleHref: t.articleHref ?? null,
    });
  }

  const sources: { key: string; listUrl: string | null; articleSlug?: string }[] = [
    ...Object.entries(LIVE_LISTS).map(([key, l]) => ({ key, listUrl: l.listUrl, articleSlug: LIVE_LIST_ARTICLES[key as keyof typeof LIVE_LISTS] })),
    ...FEATURED_LISTS,
  ];
  const seen = new Set<string>();
  const shared = await Promise.all(
    sources.map(async ({ key, listUrl, articleSlug }) => {
      const l = { listUrl };
      const token = l.listUrl?.match(/\/mochico\/s\/([^/?#]+)/)?.[1];
      if (!token || !isShareTokenFormat(token) || seen.has(token)) return null;
      seen.add(token);
      try {
        const s = await loadCatalogSummary(token);
        if (!s) return null;
        return {
          key: `s:${key}`,
          kind: "join" as const,
          title: s.title,
          startDate: s.startDate,
          endDate: s.endDate,
          count: s.count,
          total: s.total,
          href: withCampaign(`/mochico/s/${token}`),
          thumbUrl: null,
          coverPath: s.coverPath,
          articleHref: articleSlug ? `/blog/${articleSlug}` : null,
        };
      } catch {
        return null; // 1件の失敗で画面全体を止めない
      }
    })
  );
  for (const s of shared) if (s) out.push(s);

  const picked = out
    .filter((l) => l.count > 0 && isUpcoming(l.startDate, l.endDate, today))
    .sort((a, b) => (a.endDate ?? a.startDate ?? "").localeCompare(b.endDate ?? b.startDate ?? "") || a.title.localeCompare(b.title, "ja"))
    .slice(0, limit ?? out.length);

  // カバー画像は表示する分だけ、1回の呼び出しでまとめて署名する（キャッシュには署名URLを入れない＝期限切れを出さない）
  const paths = [...new Set(picked.map((l) => l.coverPath).filter((p): p is string => !!p))];
  const signed = new Map<string, string>();
  if (paths.length) {
    try {
      const { data } = await goodsAdminClient().storage.from(GOODS_BUCKET).createSignedUrls(paths, 60 * 60);
      for (const u of data ?? []) if (u.path && u.signedUrl && !u.error) signed.set(u.path, u.signedUrl);
    } catch {
      // 画像が無くても一覧は出す
    }
  }
  return picked.map(({ coverPath, ...l }) => ({ ...l, thumbUrl: coverPath ? (signed.get(coverPath) ?? null) : null }));
}
