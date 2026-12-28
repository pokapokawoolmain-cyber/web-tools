// ============================================================
// 遠征枠の行き先（じゃらんnet のエリアページ。2026-12-28 に全件の表示を確認）
// - 会場の近く、または会場まで乗り換えなしで行ける繁華街のエリアを選ぶ
// - じゃらんの都道府県番号は JIS の番号と違う（170000 が新潟、210000 が静岡）。足すときは必ず実際に開いて確かめる
// ============================================================
export type AreaKey =
  | "sapporo" | "sendai" | "niigata" | "ikebukuro" | "funabashi" | "suidobashi" | "shibuya" | "yokohama" | "fukuroi" | "nagoya" | "chita"
  | "umeda" | "namba" | "osakajo" | "kobe" | "kurashiki" | "takamatsu" | "fukuoka" | "kumamoto" | "ginowan";

/** title: じゃらんのページの見出しに含まれる語（リンク切れ・取り違えの確認に使う） */
export const AREAS: Record<AreaKey, { name: string; path: string; title: string }> = {
  sapporo: { name: "札幌", path: "010000/LRG_010200", title: "札幌" },
  sendai: { name: "仙台", path: "040000/LRG_040200", title: "仙台" },
  niigata: { name: "新潟", path: "170000/LRG_170200", title: "新潟" },
  ikebukuro: { name: "池袋", path: "130000/LRG_137700", title: "池袋" },
  funabashi: { name: "船橋・舞浜・幕張", path: "120000/LRG_120500", title: "船橋" },
  suidobashi: { name: "東京ドーム周辺", path: "130000/LRG_136500", title: "東京ドーム" },
  shibuya: { name: "渋谷・目黒", path: "130000/LRG_138300", title: "渋谷" },
  yokohama: { name: "横浜", path: "140000/LRG_140200", title: "横浜" },
  fukuroi: { name: "袋井・掛川・磐田", path: "210000/LRG_213700", title: "袋井" },
  nagoya: { name: "名古屋", path: "230000/LRG_230200", title: "名古屋" },
  chita: { name: "知多", path: "230000/LRG_231100", title: "知多" },
  umeda: { name: "梅田・淀屋橋", path: "270000/LRG_272000", title: "梅田" },
  namba: { name: "なんば・心斎橋", path: "270000/LRG_272900", title: "なんば" },
  osakajo: { name: "大阪城・京橋", path: "270000/LRG_272600", title: "大阪城" },
  kobe: { name: "神戸", path: "280000/LRG_280200", title: "神戸" },
  kurashiki: { name: "倉敷", path: "330000/LRG_330500", title: "倉敷" },
  takamatsu: { name: "高松", path: "370000/LRG_370200", title: "高松" },
  fukuoka: { name: "博多・天神", path: "400000/LRG_400100", title: "福岡市" },
  kumamoto: { name: "熊本", path: "430000/LRG_430200", title: "熊本" },
  ginowan: { name: "宜野湾・北谷", path: "470000/LRG_470500", title: "宜野湾" },
};

/** エリアの宿一覧。checkIn（YYYY-MM-DD）を渡すと、その日から1泊・1室・大人1名で絞り込んだ一覧になる */
export function jalanAreaUrl(area: AreaKey, checkIn?: string): string {
  const base = `https://www.jalan.net/${AREAS[area].path}/`;
  if (!checkIn) return base;
  const [y, m, d] = checkIn.split("-").map(Number);
  return `${base}?stayYear=${y}&stayMonth=${m}&stayDay=${d}&stayCount=1&roomCount=1&adultNum=1`;
}
