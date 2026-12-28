// ============================================================
// モチコ 韓国版の紹介ページ（/mochico/kr）のデータ
//   * 価格はテンプレート（lib/mochico/templates.ts）の公式の日本円価格を使い、ここには書かない
//   * 韓国公演の販売時間・ウォン価格は未発表（2026-12-23 確認）。会場で売ると公式が明言しているのは GHOST WORLD TOUR TEE だけ
//   * 開演時刻は公式発表で確認できていないので書かない
//   * 公演が変わったら、このファイルと KrLanding の文言を差し替える
// ============================================================
import { getTemplate, sumPrice, type GoodsTemplate } from "./templates";
import { getFx, type FxInfo } from "./i18n/fx";
import type { ArtKey } from "@/components/mochico/fan/GoodsStickers";

export const KR_PATH = "/mochico/kr";
export const KR_LIST_PATH = "/mochico/kr/list";
export const KR_TEMPLATE_ID = "yonezu-ghost-2026";
export const KR_SHOW_URL = "https://www.livenation.kr/event/kenshi-yonezu-2026-2027-world-tour-ghost-seoul-tickets-edp1705322";
export const KR_TEE_URL = "https://shop.kenshiyonezu.jp/blogs/news/20261222-2";
export const KR_DAYS: [iso: string, day: string, week: string][] = [
  ["2027-01-14", "14", "1월 목요일"],
  ["2027-01-16", "16", "1월 토요일"],
  ["2027-01-17", "17", "1월 일요일"],
];

/** テンプレートの items と同じ並び */
const KO: { name: string; art: ArtKey; note?: string }[] = [
  { name: "GHOST 재킷", art: "jacket", note: "BLACK" },
  { name: "보르조이 집업 후디", art: "hoodie", note: "BLACK" },
  { name: "보르조이 맨투맨", art: "sweat", note: "WASHED BLACK" },
  { name: "GHOST 게임 셔츠", art: "game", note: "BLACK / WHITE" },
  { name: "IRIS OUT 티셔츠", art: "tee2", note: "WASHED BLACK" },
  { name: "JANE DOE 티셔츠", art: "tee", note: "WASHED BLACK" },
  { name: "월드투어 티셔츠", art: "tee3", note: "GHOST WORLD TOUR TEE. BLACK, M / L / XL" },
  { name: "보르조이 티셔츠", art: "tee4", note: "OFF WHITE" },
  { name: "GHOST 스톨", art: "stole" },
  { name: "GHOST 장갑", art: "glove", note: "BLACK" },
  { name: "GHOST 벨트백", art: "belt", note: "BLACK" },
  { name: "GHOST 버킷백", art: "bucket", note: "BLUE" },
  { name: "GHOST 캡", art: "cap", note: "BLACK / NAVY" },
  { name: "GHOST 체인 클러치", art: "chain", note: "BLACK" },
  { name: "GHOST 타월", art: "towel" },
  { name: "GHOST 키 파우치", art: "pouch", note: "BLACK / BLUE / ORANGE" },
  { name: "GHOST 팔찌", art: "band" },
  { name: "리이슈 네코짱 참", art: "cat", note: "PASTEL LILAC / ORANGE SHERBET / PASTEL BLUE" },
  { name: "톤가리쿤 키링", art: "cone", note: "WHITE / GRAY / AURORA" },
  { name: "티스쿤 입체 스티커", art: "tooth" },
  { name: "CANDY COLOR 가챠(1회)", art: "gacha", note: "1회 가격" },
];
const KO_CATEGORY: Record<string, string> = { アパレル: "의류", "バッグ・小物": "가방・소품", キャラクター: "캐릭터 굿즈" };

const source = getTemplate(KR_TEMPLATE_ID)!;
// グッズが増えたのに訳を足し忘れると、名前と価格がずれる。ビルドで気づけるように止める
if (source.items.length !== KO.length) throw new Error("fan-kr: KO と yonezu-ghost-2026 の点数が違います");

export interface KrGoods {
  name: string;
  yen: number;
  art: ArtKey;
}
export const KR_GOODS: KrGoods[] = source.items.map((it, i) => ({ name: KO[i].name, yen: it.price ?? 0, art: KO[i].art }));
export const KR_TOTAL_YEN = sumPrice(source.items);

/** 韓国語の一覧・作成ページ用。並びは元のテンプレートと同じ（?pick= の番号がそのまま使える） */
export const KR_TEMPLATE: GoodsTemplate = {
  ...source,
  title: "요네즈 켄시 GHOST 공식 굿즈 리스트",
  eventTitle: "요네즈 켄시 GHOST 굿즈",
  lead: `공식 굿즈 ${KO.length}종의 이름과 일본 정가예요. 사고 싶은 것만 고르면 바로 내 리스트가 돼요.`,
  source: { label: "REISSUE RECORDS ‘GOODS / GHOST’", url: source.source.url },
  coverage: "색상만 다른 상품은 1종으로 셌고, 사은품 쇼핑백은 뺐어요. 내한 공연장의 원화 가격은 아직 발표되지 않았어요.",
  // ソウル公演の日（14・16・17日）。作ったリストに開催までの日数が出る
  startDate: KR_DAYS[0][0],
  endDate: KR_DAYS[KR_DAYS.length - 1][0],
  articleHref: undefined,
  items: source.items.map((it, i) => ({ ...it, name: KO[i].name, note: KO[i].note, category: KO_CATEGORY[it.category] ?? it.category })),
};

/** レートを取得できないときの控え（ExchangeRate-API・2026-12-22） */
const FALLBACK: FxInfo = { code: "KRW", intl: "ko-KR", perYen: 8.251447, date: "2026-12-22" };
export const getKrFx = async (): Promise<FxInfo> => (await getFx("ko")) ?? FALLBACK;

export const KR_META = {
  title: `요네즈 켄시 내한 굿즈 가격 계산기｜GHOST 공식 ${KO.length}종 원화 환산｜Mochico`,
  description: `요네즈 켄시 GHOST 공식 굿즈 ${KO.length}종, 엔화 가격과 원화 환산을 한눈에. 스티커를 붙이면 내가 쓸 돈과 수집률이 바로 나와요. 가입 없이 계산할 수 있어요.`,
  ogAlt: "요네즈 켄시 GHOST 굿즈, 다 사면 얼마? 공식 굿즈의 원화 환산 합계",
};

export const KR_FAQ = (rateLabel: string, date: string): { q: string; a: string; fx?: true }[] => [
  { q: "내한 공연 MD 가격도 똑같나요?", a: "다를 수 있어요. 여기 금액은 일본 공식 가격을 원화로 환산한 거예요. 현장 가격이 공개되면 업데이트할게요." },
  { q: "원화는 어떻게 계산했나요?", a: `${date.replace(/-/g, "/")} 환율로 ${rateLabel}이에요. 카드 수수료, 배송비, 구매 대행비는 들어 있지 않아요.`, fx: true },
  { q: "꼭 가입해야 하나요?", a: "리스트를 보고 계산하는 건 가입 없이 돼요. ‘보유’ 표시를 저장하고 싶을 때만 이메일 인증 코드로 로그인하세요." },
  { q: "내가 뭘 샀는지 남들도 보나요?", a: "아니요. 공유되는 건 굿즈와 가격뿐이에요." },
];
