// ============================================================
// モチコ 台湾版の紹介ページ（/mochico/tw）のデータ
//   * 価格はテンプレート（lib/mochico/templates.ts）の公式の日本円価格を使い、ここには書かない
//   * 台北会場の販売時間・場所・予約は主催者（大鴻藝術）の Facebook 12/22・12/23 の投稿で確認。品目と価格は 12/24 19:00（台湾時間）に公開予定
//   * 公演が変わったら、このファイルと TwLanding の文言を差し替える
// ============================================================
import { getTemplate, sumPrice, type GoodsTemplate } from "./templates";
import { getFx, type FxInfo } from "./i18n/fx";
import type { ArtKey } from "@/components/mochico/fan/GoodsStickers";

export const TW_PATH = "/mochico/tw";
export const TW_LIST_PATH = "/mochico/tw/list";
export const TW_TEMPLATE_ID = "yonezu-ghost-2026";
export const TW_NOTICE_URL = "https://www.facebook.com/bigart.tw";
export const TW_PREORDER_URL = "https://merch.abigart.com/yk2026";

/** テンプレートの items と同じ並び。公式の中国語名が無いキャラクター名は日本語のまま残す */
const ZH: { name: string; art: ArtKey; note?: string }[] = [
  { name: "GHOST 夾克", art: "jacket", note: "顏色：BLACK" },
  { name: "Borzoi 拉鍊帽T", art: "hoodie", note: "顏色：BLACK" },
  { name: "Borzoi 大學T", art: "sweat", note: "顏色：WASHED BLACK" },
  { name: "GHOST 球衣", art: "game", note: "顏色：BLACK / WHITE" },
  { name: "IRIS OUT T恤", art: "tee2", note: "顏色：WASHED BLACK" },
  { name: "JANE DOE T恤", art: "tee", note: "顏色：WASHED BLACK" },
  { name: "WORLD TOUR T恤", art: "tee3", note: "BLACK，M・L・XL。日本官方網路商店 12/24 台灣時間 18:00 開賣，數量有限" },
  { name: "Borzoi T恤", art: "tee4", note: "顏色：OFF WHITE" },
  { name: "GHOST 披巾", art: "stole" },
  { name: "GHOST 手套", art: "glove", note: "顏色：BLACK" },
  { name: "GHOST 腰包", art: "belt", note: "顏色：BLACK" },
  { name: "GHOST 水桶包", art: "bucket", note: "顏色：BLUE" },
  { name: "GHOST 帽子", art: "cap", note: "顏色：BLACK / NAVY" },
  { name: "GHOST 鍊條包", art: "chain", note: "顏色：BLACK" },
  { name: "GHOST 毛巾", art: "towel" },
  { name: "GHOST 鑰匙包", art: "pouch", note: "顏色：BLACK / BLUE / ORANGE" },
  { name: "GHOST 手環", art: "band" },
  { name: "REISSUE 貓咪吊飾", art: "cat", note: "顏色：PASTEL LILAC / ORANGE SHERBET / PASTEL BLUE" },
  { name: "とんがりくん 鑰匙圈", art: "cone", note: "顏色：WHITE / GRAY / AURORA" },
  { name: "ティースくん 貼紙", art: "tooth" },
  { name: "CANDY COLOR 扭蛋（1 次）", art: "gacha", note: "1 次的價格" },
];
const ZH_CATEGORY: Record<string, string> = { アパレル: "服飾", "バッグ・小物": "包包・小物", キャラクター: "角色周邊" };

const source = getTemplate(TW_TEMPLATE_ID)!;
// グッズが増えたのに訳を足し忘れると、名前と価格がずれる。ビルドで気づけるように止める
if (source.items.length !== ZH.length) throw new Error("fan-tw: ZH と yonezu-ghost-2026 の点数が違います");

export interface TwGoods {
  name: string;
  yen: number;
  art: ArtKey;
}
export const TW_GOODS: TwGoods[] = source.items.map((it, i) => ({ name: ZH[i].name, yen: it.price ?? 0, art: ZH[i].art }));
export const TW_TOTAL_YEN = sumPrice(source.items);

/** 繁体字の一覧ページ用。並びは元のテンプレートと同じ（?pick= の番号がそのまま使える） */
export const TW_TEMPLATE: GoodsTemplate = {
  ...source,
  title: "米津玄師 GHOST 官方周邊清單",
  eventTitle: "米津玄師 GHOST 周邊",
  // 台北公演の日。元のテンプレートは日本ツアーの日付なので、そのままだと「終了」と出てしまう
  startDate: "2026-12-26",
  endDate: "2026-12-27",
  lead: `官方周邊 ${ZH.length} 款的名稱和日圓定價。選好想買的，就能直接變成你的清單。`,
  source: { label: "REISSUE RECORDS「GOODS / GHOST」", url: source.source.url },
  coverage: "同款不同色算 1 款，滿額贈的購物袋不算在內。台北場的品項和價格，以主辦單位 12/24 19:00 公布的為準。",
  articleHref: undefined,
  items: source.items.map((it, i) => ({ ...it, name: ZH[i].name, note: ZH[i].note, category: ZH_CATEGORY[it.category] ?? it.category })),
};

/** レートを取得できないときの控え（ExchangeRate-API・2026-12-22） */
const FALLBACK: FxInfo = { code: "TWD", intl: "zh-TW", perYen: 0.204295, date: "2026-12-22" };
export const getTwFx = async (): Promise<FxInfo> => (await getFx("zh-TW")) ?? FALLBACK;

export const TW_META = {
  title: `米津玄師 GHOST 周邊價格一覽｜官方 ${ZH.length} 款台幣換算・台北大巨蛋｜Mochico`,
  description: `米津玄師 GHOST 官方周邊 ${ZH.length} 款，日圓定價＋台幣換算一次看。點一下想買的，馬上知道自己要噴多少、入手率幾 %。免註冊就能算。`,
  ogAlt: "米津玄師 GHOST 周邊，全包要噴多少？官方周邊的台幣換算總額",
};

export const TW_FAQ = (rateLabel: string, date: string): { q: string; a: string; fx?: true }[] => [
  { q: "米津玄師台北場的周邊價格，會跟這裡一樣嗎？", a: "不一定。這裡是日本官網的日圓定價，再換算成台幣。台北場的價格由主辦單位 12/24 19:00 公布，請看主辦單位的預購網站。" },
  { q: "台幣是怎麼換算的？", a: `用 ${date.replace(/-/g, "/")} 的匯率，${rateLabel}。不含刷卡手續費、運費和代購費。`, fx: true },
  { q: "一定要註冊嗎？", a: "看清單、算金額都不用。想把「已入手」存起來，再用信箱收驗證碼登入。" },
  { q: "別人看得到我買了什麼嗎？", a: "看不到。你分享出去的只有周邊和價格，入手狀況只有你自己知道。" },
  { q: "要下載 App 嗎？", a: "不用，手機瀏覽器打開就能用。加到主畫面後，下次點圖示就會打開。" },
];
