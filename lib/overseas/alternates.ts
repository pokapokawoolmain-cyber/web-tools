// 同じ公演を扱う各国版の対応表（hreflang）。日本語記事と海外版の両方から使い、必ず相互に張る
const ORIGIN = "https://www.toolboxjp.com";

const CLUSTERS: Record<string, Record<string, string>> = {
  "yonezu-ghost": {
    ja: "/blog/yonezu-ghost-tour-goods",
    "zh-TW": "/blog/tw/yonezu-ghost-taipei-goods",
    ko: "/blog/kr/yonezu-ghost-korea-goods",
    en: "/blog/en/kenshi-yonezu-ghost-world-tour-merch",
  },
  "yoasobi-super-planet": {
    ja: "/blog/yoasobi-superplanet-tokyo-dome-goods",
    "zh-TW": "/blog/tw/yoasobi-super-planet-taipei-goods",
    ko: "/blog/kr/yoasobi-super-planet-goyang-goods",
    en: "/blog/en/yoasobi-super-planet-singapore-merch",
  },
  "bts-arirang-japan": {
    ja: "/blog/bts-arirang-japan-goods",
    ko: "/blog/kr/bts-arirang-japan-concert-goods",
    en: "/blog/en/bts-arirang-japan-merch-tickets",
  },
  "bluearchive-popup-2027": {
    ja: "/blog/bluearchive-popup-shop-2027-goods",
    "zh-TW": "/blog/tw/blue-archive-pop-up-shop-taipei-2027",
    ko: "/blog/kr/blue-archive-pop-up-shop-seoul-busan-2027",
  },
  "snow-miku-2027": {
    ja: "/blog/snow-miku-2027-goods",
    en: "/blog/en/snow-miku-2027-merch-tickets",
  },
  "fujii-kaze-prema": {
    ja: "/blog/fujii-kaze-prema-world-tour-2027-goods",
    ko: "/blog/kr/fujii-kaze-prema-seoul-goods",
  },
};

/** 言語コード → パス（ページ内の言語リンク用） */
export const clusterPaths = (key: string | undefined): Record<string, string> => (key ? (CLUSTERS[key] ?? {}) : {});

/** metadata.alternates.languages 用。どの言語にも当てはまらない人には英語版（なければ日本語版）を出す */
export function clusterLanguages(key: string | undefined): Record<string, string> | undefined {
  const c = key ? CLUSTERS[key] : undefined;
  if (!c) return undefined;
  const out: Record<string, string> = {};
  for (const [l, p] of Object.entries(c)) out[l] = `${ORIGIN}${p}`;
  out["x-default"] = `${ORIGIN}${c.en ?? c.ja}`;
  return out;
}
