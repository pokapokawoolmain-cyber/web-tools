// 台湾版で、サーバーとブラウザの両方から使う値（ブラウザへテンプレート全件を送らないよう ghost.ts と分けている）
import type { ArtKey } from "@/components/mochico/tw/art";

export const TW_PATH = "/mochico/tw";
export const TW_LIST_PATH = "/mochico/tw/list";

export interface TwGoods {
  /** 中国語の名前 */
  name: string;
  /** 日本語の公式名 */
  jaName: string;
  yen: number;
  art: ArtKey;
}

export const num = (n: number) => Math.round(n).toLocaleString("en-US");
export const ntd = (yen: number, perYen: number) => `NT$${num(yen * perYen)}`;
