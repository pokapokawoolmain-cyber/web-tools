// 米津玄師 GHOST の21アイテムの韓国語・英語名。並びと価格は lib/mochico/templates.ts（公式の日本円価格）と同じ
import { getTemplate } from "@/lib/mochico/templates";
import type { PickItem } from "../types";

const NAMES: { ko: string; en: string; color?: string }[] = [
  { ko: "GHOST 재킷", en: "GHOST jacket", color: "BLACK" },
  { ko: "보르조이 집업 후디", en: "Borzoi zip hoodie", color: "BLACK" },
  { ko: "보르조이 스웨트셔츠", en: "Borzoi sweatshirt", color: "WASHED BLACK" },
  { ko: "GHOST 게임 셔츠", en: "GHOST game shirt", color: "BLACK / WHITE" },
  { ko: "IRIS OUT 티셔츠", en: "IRIS OUT T-shirt", color: "WASHED BLACK" },
  { ko: "JANE DOE 티셔츠", en: "JANE DOE T-shirt", color: "WASHED BLACK" },
  { ko: "GHOST WORLD TOUR TEE", en: "GHOST WORLD TOUR TEE", color: "BLACK, M / L / XL" },
  { ko: "보르조이 티셔츠", en: "Borzoi T-shirt", color: "OFF WHITE" },
  { ko: "GHOST 스톨(숄)", en: "GHOST stole" },
  { ko: "GHOST 장갑", en: "GHOST gloves", color: "BLACK" },
  { ko: "GHOST 벨트백", en: "GHOST belt bag", color: "BLACK" },
  { ko: "GHOST 버킷백", en: "GHOST bucket bag", color: "BLUE" },
  { ko: "GHOST 캡", en: "GHOST cap", color: "BLACK / NAVY" },
  { ko: "GHOST 체인 클러치", en: "GHOST chain clutch", color: "BLACK" },
  { ko: "GHOST 타월", en: "GHOST towel" },
  { ko: "GHOST 키 파우치", en: "GHOST key pouch", color: "BLACK / BLUE / ORANGE" },
  { ko: "GHOST 코드 브레이슬릿", en: "GHOST cord bracelet" },
  { ko: "리이슈 네코짱 참", en: "REISSUE Neko-chan charm", color: "PASTEL LILAC / ORANGE SHERBET / PASTEL BLUE" },
  { ko: "톤가리쿤 키링", en: "Tongari-kun keyring", color: "WHITE / GRAY / AURORA" },
  { ko: "티스쿤 입체 스티커", en: "Teeth-kun puffy stickers" },
  { ko: "CANDY COLOR 가챠 (1회)", en: "CANDY COLOR gacha (per try)" },
];
const source = getTemplate("yonezu-ghost-2026")!;
if (source.items.length !== NAMES.length) throw new Error("yonezu-items: 訳と yonezu-ghost-2026 の点数が違います");

export const yonezuItems = (l: "ko" | "en"): PickItem[] => source.items.map((it, i) => ({ name: NAMES[i][l], note: NAMES[i].color, price: it.price ?? 0 }));
