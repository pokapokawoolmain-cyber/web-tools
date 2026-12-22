// ============================================================
// Mochico 台湾版の紹介ページ（/mochico/tw）と、その一覧（/mochico/tw/list）のデータ
//   * 価格・点数はテンプレート（yonezu-ghost-2026）が正。ここは中国語の名前と絵だけを持つ
//   * 次の公演に差し替えるときは、このファイルと TwLanding の文言を入れ替える
// ============================================================
import type { ArtKey } from "@/components/mochico/tw/art";
import { getFx, FX_SOURCE_URL, type FxInfo } from "@/lib/mochico/i18n/fx";
import { getTemplate, type GoodsTemplate } from "@/lib/mochico/templates";
import type { TwGoods } from "./shared";

export const TW_TEMPLATE_ID = "yonezu-ghost-2026";
export { FX_SOURCE_URL };

/** テンプレートの商品名（日本語の公式名）→ 中国語の名前と絵。公式の中国語名が無いキャラクターは日本語のまま */
const ZH: Record<string, [string, ArtKey]> = {
  "GHOST ジャケット": ["GHOST 夾克", "jacket"],
  "ボルゾイ ジップフーディ": ["Borzoi 拉鍊帽T", "hoodie"],
  "ボルゾイ スウェット": ["Borzoi 大學T", "sweat"],
  "GHOST ゲームシャツ": ["GHOST 球衣", "game"],
  "IRIS OUT - T": ["IRIS OUT T恤", "tee2"],
  "JANE DOE - T": ["JANE DOE T恤", "tee"],
  "GHOST WORLD TOUR TEE": ["WORLD TOUR T恤", "tee3"],
  "ボルゾイ T": ["Borzoi T恤", "tee4"],
  "GHOST ストール": ["GHOST 披巾", "stole"],
  "GHOST グローブ": ["GHOST 手套", "glove"],
  "GHOST ベルトバッグ": ["GHOST 腰包", "belt"],
  "GHOST バケットバッグ": ["GHOST 水桶包", "bucket"],
  "GHOST キャップ": ["GHOST 帽子", "cap"],
  "GHOST チェーンクラッチ": ["GHOST 鍊條包", "chain"],
  "GHOST タオル": ["GHOST 毛巾", "towel"],
  "GHOST キーポーチ": ["GHOST 鑰匙包", "pouch"],
  "GHOST コード ブレスレット": ["GHOST 手環", "band"],
  "リイシューねこちゃん チャーム": ["REISSUE 貓咪吊飾", "cat"],
  "とんがりくん キーリング": ["とんがりくん 鑰匙圈", "cone"],
  "ティースくん ぷっくりシール": ["ティースくん 貼紙", "tooth"],
  "リイシューオールスターズ / CANDY COLOR（ガチャガチャ）": ["CANDY COLOR 扭蛋（1 次）", "gacha"],
};

export function twTemplate(): GoodsTemplate {
  const t = getTemplate(TW_TEMPLATE_ID);
  if (!t) throw new Error(`template not found: ${TW_TEMPLATE_ID}`);
  return t;
}

/** 並びはテンプレートと同じ（番号をそのまま ?pick= に使う）。訳や価格の抜けはビルドで気づけるよう例外にする */
export function twGoods(): TwGoods[] {
  return twTemplate().items.map((it) => {
    const zh = ZH[it.name];
    if (!zh || it.price == null) throw new Error(`台湾版の訳または価格がありません: ${it.name}`);
    return { name: zh[0], jaName: it.name, yen: it.price, art: zh[1] };
  });
}

/** 為替が取れないときの控え（ExchangeRate-API・2026-12-22） */
const FALLBACK: FxInfo = { code: "TWD", intl: "zh-TW", perYen: 0.204295, date: "2026-12-22" };
export const twFx = async (): Promise<FxInfo> => (await getFx("zh-TW")) ?? FALLBACK;
