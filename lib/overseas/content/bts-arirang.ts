// BTS WORLD TOUR 'ARIRANG' IN JAPAN の韓国語版・英語版。確認日 2026-12-27
//   * 価格は日本語記事と同じ共有リスト（LIVE_LISTS.bts）から計算し、数字がずれないようにする
//   * 海外会員の抽選は Weverse の公式案内（NOTICE）だけを根拠にする
import { LIVE_LISTS } from "@/app/blog/_components/oshi/live-lists";
import type { OverseasEvent, OverseasPost, PickItem } from "../types";

const NOTICE = "https://weverse.io/bts/notice/41770";
const MERCH = "https://bts-official.jp/news/afc18f057ed8";
const SITE = "https://www.hybejapan-concert.com/statics/bts_arirang_in_japan";
const NEWS = "https://bts-official.jp/news";

const items = LIVE_LISTS.bts.items;
const LIST_URL = LIVE_LISTS.bts.listUrl!;
const price = (name: string): number => {
  const v = items.find((i) => i.name === name)?.price;
  if (v == null) throw new Error(`overseas/bts: 「${name}」がリストにありません`);
  return v;
};
const sum = (names: string[]) => names.reduce((a, n) => a + price(n), 0);
const yen = (n: number) => `{¥${n}}`;

const UCHIWA = "Image Picket Ver.2（うちわ）";
const BEAR = "BTS × BE@RBRICK 1000% (BTS)";
const CITY = ["Tour Jersey_Japan", "Slogan Towel_Japan", "Local Pins_Japan"];
const JP_WEAR = ["S/S T-Shirt_Japan (Black)", "S/S T-Shirt_Japan (Blue)", "Stadium Jacket_Japan"];
const MEMBER = ["S/S Jersey (Blue)", "Metal Keyring", UCHIWA];
const START = ["Slogan Towel_Japan", "Tote Bag", "Metal Keyring", UCHIWA, "Local Pins_Japan"];
const TOTAL = sum(items.map((i) => i.name));
const N = items.length;

const SIZED = "S / M / L / XL";
const NOTES: Record<"ko" | "en", Record<string, string>> = {
  ko: {
    "Tour Jersey_Japan": "일본 한정, 홋카이도 / 도쿄", "Slogan Towel_Japan": "일본 한정, 홋카이도 / 도쿄", "Local Pins_Japan": "일본 한정, 홋카이도 / 도쿄",
    "Metal Keyring": "멤버별 7종", "S/S Jersey (Blue)": "멤버별 7종", [UCHIWA]: "부채. BTS + 멤버별, 총 8종",
    "Metal Charm (Random)": "랜덤 9종, 1회 가격", "Bandana (Random)": "랜덤 3종, 1회 가격",
    "S/S T-Shirt_Japan (Black)": `일본 한정, ${SIZED}`, "S/S T-Shirt_Japan (Blue)": `일본 한정, ${SIZED}`, "Stadium Jacket_Japan": `일본 한정, ${SIZED}. 사전 예약 때 1인 1개`,
    [BEAR]: "재판매. 사전 예약 때 1인 1개, 단독 결제",
  },
  en: {
    "Tour Jersey_Japan": "Japan exclusive, Hokkaido / Tokyo", "Slogan Towel_Japan": "Japan exclusive, Hokkaido / Tokyo", "Local Pins_Japan": "Japan exclusive, Hokkaido / Tokyo",
    "Metal Keyring": "7 member versions", "S/S Jersey (Blue)": "7 member versions", [UCHIWA]: "Hand fan. BTS + 7 members, 8 versions",
    "Metal Charm (Random)": "Random, 9 designs, price per draw", "Bandana (Random)": "Random, 3 colours, price per draw",
    "S/S T-Shirt_Japan (Black)": `Japan exclusive, ${SIZED}`, "S/S T-Shirt_Japan (Blue)": `Japan exclusive, ${SIZED}`, "Stadium Jacket_Japan": `Japan exclusive, ${SIZED}. Limit 1 in the pre-order`,
    [BEAR]: "Restock. Limit 1 in the pre-order, separate checkout",
  },
};
const SIZE_ONLY = ["S/S T-Shirt (White)", "S/S Crop T-Shirt (Black)", "Hoodie (Blue)", "L/S Layered T-Shirt (Black)", "L/S Crop T-Shirt (Off-white)", "Zip-up Crop Hoodie (Black)", "Denim Shirt"];
const label = (name: string, l: "ko" | "en") => (name === UCHIWA ? `Image Picket Ver.2 (${l === "ko" ? "부채" : "uchiwa fan"})` : name);
const picks = (l: "ko" | "en"): PickItem[] => items.map((i) => ({ name: label(i.name, l), note: NOTES[l][i.name] ?? (SIZE_ONLY.includes(i.name) ? SIZED : undefined), price: i.price ?? 0 }));
const rows = (names: string[], l: "ko" | "en") => names.map((n) => [label(n, l), yen(price(n))]);

/** 公演 [日付, 開場, 開演] */
const SAPPORO: [string, string, string][] = [["2027-03-27", "15:00", "17:00"], ["2027-03-28", "14:00", "16:00"]];
const TOKYO: [string, string, string][] = [...["08", "10", "11", "24", "25", "27"].map((d): [string, string, string] => [`2027-04-${d}`, "15:00", "18:00"]), ["2027-04-28", "13:00", "16:00"]];
const events: OverseasEvent[] = [
  ...SAPPORO.map((d) => ({ d, venue: "Daiwa House Premist Dome", city: "Sapporo" })),
  ...TOKYO.map((d) => ({ d, venue: "MUFG Stadium (Japan National Stadium)", city: "Tokyo" })),
].map(({ d: [day, door, start], venue, city }) => ({ name: `BTS WORLD TOUR 'ARIRANG' IN JAPAN (${city})`, performer: "BTS", start: `${day}T${start}:00+09:00`, door: `${day}T${door}:00+09:00`, venue, city, country: "JP", url: SITE }));

export const BTS_POSTS: OverseasPost[] = [
  {
    region: "kr",
    slug: "bts-arirang-japan-concert-goods",
    kind: "live",
    cluster: "bts-arirang-japan",
    title: "BTS 일본 콘서트 2027 굿즈 가격과 티켓 응모｜아리랑 투어 24종・GLOBAL 회원 추첨 일정",
    description: `BTS 아리랑 투어 일본 공연(삿포로 3/27・28, 도쿄 4/8~28) 원정 가이드. 공식 굿즈 ${N}종의 엔화 가격과 원화 환산, 일본 한정 상품, ARMY Membership (GLOBAL/US) 추첨 일정, 당일 준비물까지 공식 공지로 정리했습니다.`,
    keywords: ["BTS 일본 콘서트 2027", "방탄소년단 일본 콘서트", "BTS 아리랑 일본 굿즈", "BTS 도쿄 콘서트 티켓", "BTS 삿포로 콘서트", "BTS 일본 한정 굿즈", "아미 멤버십 글로벌 일본 추첨"],
    h1: "BTS 아리랑 일본 공연: 굿즈 24종 가격과 해외 회원 티켓 응모",
    lead: "일본 원정을 생각한다면 2월 15일부터 18일까지, 이 나흘이 첫 관문입니다. 이때 Weverse에서 참가 신청을 하지 않으면 2월 말 추첨에는 응모할 수 없습니다. 티켓 순서부터 일본 한정 굿즈 가격까지 정리했습니다.",
    stickers: ["삿포로 3/27・28", "도쿄 4/8~28", "공식 굿즈 24종", "해외 회원 추첨 2/15~"],
    publishedAt: "2026-12-27",
    og: { kicker: "삿포로・도쿄 9회 공연", title: "BTS 일본 원정 가이드", lines: ["공식 굿즈 24종 가격・원화 환산", "GLOBAL/US 회원 추첨 일정"] },
    tldr: [
      "해외 회원(GLOBAL/US)은 **두 번 신청**해야 합니다. 2/15~18 Weverse 참가 신청, 2/25~28 로손티켓 추첨 응모입니다.",
      `공식 굿즈는 ${N}종. 하나씩 사면 ${yen(TOTAL)}, 88,000엔짜리 BE@RBRICK을 빼면 ${yen(TOTAL - price(BEAR))}입니다.`,
      "온라인 사전 예약은 12/23에 끝났습니다. 팝업과 공연장 판매는 예정되어 있지만 **날짜와 장소는 미발표**입니다.",
    ],
    sections: [
      {
        id: "ticket",
        title: "해외 회원 티켓: 두 번 신청해야 응모 완료",
        blocks: [
          { t: "p", text: `ARMY Membership (GLOBAL/US) 회원을 위한 추첨입니다. 선착순이 아니니 서두를 필요는 없지만, **1단계를 놓치면 2단계에 들어갈 수 없습니다**([Weverse 공식 공지](${NOTICE})). 한국과 일본은 시차가 없습니다.` },
          {
            t: "timeline", items: [
              { date: "2/15(월) 13:00 ~ 2/18(목) 23:59", text: "1단계: Weverse 앱에서 참가 신청", hot: true },
              { date: "2/16(화) 23:59", text: "이 시점에 멤버십이 유효해야 대상. 새로 가입하는 사람도 이때까지 결제를 마쳐야 합니다", hot: true },
              { date: "2/25(목) 13:00 ~ 2/28(일) 23:59", text: "2단계: 로손티켓에서 추첨 응모" },
              { date: "3/4(목) 18:00", text: "로손티켓에서 결과 확인" },
            ],
          },
          { t: "card", kind: "caution", label: "가입 마감이 신청 마감보다 이틀 빠릅니다", text: "참가 신청은 18일까지지만, 멤버십은 16일 밤까지 유효해야 합니다. 만료일은 Weverse의 멤버십 화면에서 볼 수 있습니다. 공연 당일에도 유효해야 하니 갱신 시기를 함께 확인하세요." },
          {
            t: "ul", items: [
              "1인당 한 공연에 1장. 같은 공연에 두 번 응모하면 낙첨 처리됩니다.",
              "일본 공식 팬클럽(JAPAN FANCLUB / MOBILE) 정보로는 이 추첨에 응모할 수 없습니다.",
              "당첨 후 취소, 변경, 환불은 할 수 없습니다.",
              "가족이나 친구에게 무료로 넘기는 것도 금지입니다.",
            ],
          },
          {
            t: "table", caption: "티켓 가격", head: ["좌석", "가격", "특전"],
            rows: [
              ["VVIP", yen(65000), "사운드체크, 전용 상품"],
              ["VIP", yen(45000), "전용 상품, 우선 입장 줄"],
              ["SS", yen(35000), "없음"],
              ["S", yen(25000), "없음"],
              ["A (도쿄만)", yen(20000), "없음"],
            ],
            note: "세금 포함, 예매 수수료 별도. VVIP와 VIP는 일반 판매 예정이 없습니다. 3세 미만은 입장할 수 없습니다.",
          },
        ],
      },
      {
        id: "schedule",
        title: "공연 일정: 삿포로 2회, 도쿄 7회",
        blocks: [
          {
            t: "table", caption: "BTS 일본 공연 일정", head: ["날짜", "입장", "시작"],
            rows: [
              ["삿포로 3/27(토)", "15:00", "17:00"],
              ["삿포로 3/28(일)", "14:00", "16:00"],
              ["도쿄 4/8(목)・10(토)・11(일)", "15:00", "18:00"],
              ["도쿄 4/24(토)・25(일)・27(화)", "15:00", "18:00"],
              ["도쿄 4/28(수)", "13:00", "16:00"],
            ],
            note: "삿포로는 다이와하우스 프레미스트 돔(삿포로돔), 도쿄는 MUFG 스타디움(국립경기장)입니다.",
          },
        ],
      },
      {
        id: "price",
        title: `공식 굿즈 ${N}종 가격 (엔화・원화)`,
        blocks: [
          { t: "p", text: "사고 싶은 것을 누르면 합계가 나옵니다. 가격은 일본 Weverse Shop 사전 예약 때의 세금 포함 가격이며, 공연장 가격은 아직 발표되지 않았습니다." },
          { t: "picker", currency: "JPY", items: picks("ko") },
          { t: "cta", title: "출국 전에 살 것을 정해 두세요", text: `${N}종이 가격과 함께 들어 있는 목록입니다. ‘갖고 싶어요’를 눌러 두면 공연장에서 무엇을 살지 바로 보입니다. 화면은 한국어, 상품명은 공식 표기 그대로입니다.`, href: `${LIST_URL}?lang=ko`, label: "BTS 굿즈 목록 열기" },
        ],
      },
      {
        id: "japan-only",
        title: "일본에 간 김에 살 것: 일본 한정 6종",
        blocks: [
          { t: "p", text: "상품명에 ‘_Japan’이 붙은 6종이 일본 한정입니다. 그중 3종은 홋카이도와 도쿄 디자인이 따로 있습니다." },
          { t: "table", caption: "도시 이름이 들어간 3종", head: ["상품", "가격"], rows: [...rows(CITY, "ko"), ["한 도시 3종", yen(sum(CITY))], ["두 도시 6점", yen(sum(CITY) * 2)]] },
          { t: "p", text: "나머지 3종은 옷입니다." },
          { t: "table", caption: "일본 한정 의류", head: ["상품", "가격"], rows: rows(JP_WEAR, "ko") },
          { t: "card", kind: "memo", label: "삿포로에서 도쿄 디자인을 살 수 있을까?", text: "아직 알 수 없습니다. 사전 예약에서는 두 도시 디자인을 모두 고를 수 있었지만, 각 공연장에서 무엇을 파는지는 발표되지 않았습니다." },
        ],
      },
      {
        id: "budget",
        title: "최애 한 명이면 얼마? 예산 예시",
        blocks: [
          {
            t: "table", caption: "예산 예시", head: ["구성", "합계"],
            rows: [
              ["가볍게 5종: 슬로건 타월, 토트백, 메탈 키링, 부채, 지역 핀", yen(sum(START))],
              ["최애 1명: 저지, 메탈 키링, 부채", yen(sum(MEMBER))],
              ["최애 1명 + 한 도시 3종", yen(sum(MEMBER) + sum(CITY))],
              ["7명 모두: 저지, 메탈 키링, 부채", yen(sum(MEMBER) * 7)],
            ],
          },
          { t: "p", text: `랜덤 상품은 두 가지입니다. Metal Charm은 9종 중 하나가 나오고 1회 ${yen(price("Metal Charm (Random)"))}. 중복이 하나도 없어도 전부 모으려면 ${yen(price("Metal Charm (Random)") * 9)}이 듭니다. 멤버를 고를 수 없으니, 최애가 확실하다면 메탈 키링이 확실한 선택입니다.` },
        ],
      },
      {
        id: "where",
        title: "지금 살 수 있나? 판매 현황",
        blocks: [
          {
            t: "ul", items: [
              "**온라인 사전 예약**: 12/23 18:00 종료. 배송은 일본 국내만 가능했습니다.",
              "**팝업・공연장 판매**: 예정되어 있다고 발표됐습니다. 날짜, 장소, 시간은 미발표입니다.",
              "**품목**: 일부 상품은 팝업과 공연장에서 팔지 않습니다. 어떤 상품인지는 미발표입니다.",
              "**정리권, 결제 수단, 티켓 없이 살 수 있는지**: 모두 미발표입니다.",
            ],
          },
          { t: "card", kind: "point", label: "항공권을 먼저 끊는다면", text: "팝업 날짜가 나오기 전이라 굿즈만을 위한 일정은 아직 짤 수 없습니다. 추첨 결과도 3월 4일에 나오고 삿포로 첫 공연은 3월 27일이니, 변경할 수 있는 항공권과 숙소가 안전합니다." },
        ],
      },
      {
        id: "day",
        title: "공연 당일: 이 세 가지가 없으면 입장 불가",
        blocks: [
          { t: "p", text: "해외 회원의 티켓은 당일 공연장에서, 입장 시작 시간부터 교환합니다. 본인 확인이 되지 않으면 들어갈 수 없고 환불도 없습니다." },
          {
            t: "ol", items: [
              "**온라인 멤버십 카드**: BA로 시작하는 회원 번호가 보이는 Weverse 화면. 캡처는 안 됩니다. 앱에서 오프라인 저장을 해 두세요.",
              "**여권 원본**: 복사본과 기한이 지난 여권은 안 됩니다.",
              "**당첨 메일 또는 당첨 화면을 인쇄한 종이**: 휴대폰 화면이 아니라 종이입니다. 출국 전에 뽑아 두세요.",
            ],
          },
          {
            t: "ul", items: [
              "공연장에서 짐을 맡아 주지 않습니다. 캐리어는 역이나 숙소에 두고 가세요.",
              "부채와 응원봉은 가슴 높이에서 사용합니다. BTS 공식 상품이 아닌, 빛이나 소리가 나는 물건은 쓸 수 없습니다.",
              "카메라와 촬영 기능이 있는 쌍안경은 가져갈 수 없습니다.",
              `도쿄 공연장 안에서는 우산을 쓸 수 없습니다. 공식 Rain Poncho는 ${yen(price("Rain Poncho"))}입니다.`,
              "도쿄 공연에서는 점프가 금지됩니다. 아레나석에는 물만 가져갈 수 있습니다.",
              "VVIP는 입장 시간 약 2시간 전에 들어가고, 공연이 끝날 때까지 나올 수 없습니다. 굿즈를 살 시간을 따로 잡으세요.",
            ],
          },
          { t: "links", items: [{ href: NOTICE, title: "Weverse 공식 공지: GLOBAL/US 회원 추첨", icon: "🎫" }, { href: NEWS, title: "BTS JAPAN OFFICIAL 공지 (일본어)", icon: "📢" }] },
        ],
      },
    ],
    faqs: [
      { q: "한국에서도 BTS 일본 콘서트 티켓을 응모할 수 있나요?", a: "ARMY Membership (GLOBAL/US) 회원 대상 추첨이 있습니다. 2027년 2월 15일 13:00부터 18일 23:59까지 Weverse에서 참가 신청을 하고, 2월 25일부터 28일까지 로손티켓에서 응모합니다. 2월 16일 23:59 시점에 멤버십이 유효해야 합니다." },
      { q: "BTS 일본 공연 굿즈는 한국으로 배송되나요?", a: "일본 공연 굿즈의 온라인 사전 예약은 일본 국내 배송만 가능했고 12월 23일에 끝났습니다." },
      { q: "일본 한정 굿즈는 무엇인가요?", a: "Tour Jersey_Japan, Slogan Towel_Japan, Local Pins_Japan, S/S T-Shirt_Japan (Black), S/S T-Shirt_Japan (Blue), Stadium Jacket_Japan의 6종입니다." },
      { q: "굿즈 팝업은 언제 열리나요?", a: "2026년 12월 27일 기준으로 날짜와 장소가 발표되지 않았습니다." },
      { q: "당첨 화면을 휴대폰으로 보여 줘도 되나요?", a: "공식 공지에는 당첨 메일이나 당첨 화면을 인쇄한 종이가 필요하고, 종이가 없으면 티켓으로 교환할 수 없다고 되어 있습니다." },
    ],
    sources: [
      { href: NOTICE, label: "Weverse 공식 공지: ARMY Membership (GLOBAL/US) 회원 선행 추첨 (2026-12-14, 12/27 확인)" },
      { href: MERCH, label: "BTS JAPAN OFFICIAL: 공식 굿즈 사전 예약 안내 (일본어, 2026-12-15)" },
      { href: SITE, label: "일본 공연 공식 사이트 (일본어)" },
    ],
    events,
    related: ["yonezu-ghost-korea-goods", "fujii-kaze-prema-seoul-goods"],
  },
  {
    region: "en",
    slug: "bts-arirang-japan-merch-tickets",
    kind: "live",
    cluster: "bts-arirang-japan",
    title: "BTS Japan 2027 Merch Prices and Overseas Ticket Raffle: ARIRANG in Sapporo and Tokyo",
    description: `Flying to Japan for BTS in 2027? Prices for all ${N} official ARIRANG Japan items in yen and US dollars, the 6 Japan exclusives, the ARMY Membership (GLOBAL/US) raffle dates, and the 3 things you must bring to get in.`,
    keywords: ["BTS Japan 2027 merch", "BTS ARIRANG Japan merch", "BTS Tokyo 2027 tickets", "BTS Sapporo 2027", "ARMY membership global Japan raffle", "BTS National Stadium Tokyo", "BTS Japan exclusive merch"],
    h1: "BTS ARIRANG in Japan: merch prices and how overseas ARMY enter the raffle",
    lead: "If you're flying in, your first deadline is in February, not on show day. Miss the four-day sign-up on Weverse and you can't enter the ticket raffle that follows. Here are the dates, the merch prices and what to bring to the door.",
    stickers: ["Sapporo Mar 27–28", "Tokyo Apr 8–28", `${N} official items`, "Overseas raffle from Feb 15"],
    publishedAt: "2026-12-27",
    og: { kicker: "Sapporo and Tokyo, 9 shows", title: "BTS in Japan: merch and tickets", lines: [`Prices for all ${N} official items`, "GLOBAL/US membership raffle dates"] },
    tldr: [
      "Overseas members (GLOBAL/US) apply **twice**: sign up on Weverse February 15–18, then enter the Lawson Ticket raffle February 25–28.",
      `There are ${N} official items. One of each is ${yen(TOTAL)}, or ${yen(TOTAL - price(BEAR))} without the ¥88,000 BE@RBRICK.`,
      "The online pre-order ended December 23. A pop-up and venue sales are planned, but **dates and places haven't been announced**.",
    ],
    sections: [
      {
        id: "ticket",
        title: "The overseas raffle has two steps",
        blocks: [
          { t: "p", text: `This raffle is for ARMY Membership (GLOBAL/US) holders. It isn't first come, first served, so there's no rush on day one. But **you can't do step 2 if you skipped step 1** ([official Weverse notice](${NOTICE})).` },
          {
            t: "table", caption: "Raffle dates", head: ["What", "Japan time", "US Eastern"],
            rows: [
              ["Step 1 opens (Weverse)", "Mon Feb 15, 1:00 pm", "Sun Feb 14, 11:00 pm"],
              ["Membership must be active", "Tue Feb 16, 11:59 pm", "Tue Feb 16, 9:59 am"],
              ["Step 1 closes", "Thu Feb 18, 11:59 pm", "Thu Feb 18, 9:59 am"],
              ["Step 2 opens (Lawson Ticket)", "Thu Feb 25, 1:00 pm", "Wed Feb 24, 11:00 pm"],
              ["Step 2 closes", "Sun Feb 28, 11:59 pm", "Sun Feb 28, 9:59 am"],
              ["Results", "Thu Mar 4, 6:00 pm", "Thu Mar 4, 4:00 am"],
            ],
            note: "The notice gives Japan time only. We converted the US Eastern times. In the UK, take 9 hours off Japan time.",
          },
          { t: "card", kind: "caution", label: "Join two days before sign-up closes", text: "Sign-up runs to February 18, but your membership has to be active by the end of February 16, Japan time. New members must have paid by then. It also has to be valid on show day, so check your expiry date on the Weverse membership screen." },
          {
            t: "ul", items: [
              "One ticket per member per show. Entering the same show twice disqualifies you.",
              "A Japan fan club membership (JAPAN FANCLUB or MOBILE) doesn't work for this raffle.",
              "Winning tickets can't be cancelled, changed or refunded.",
              "You can't pass a ticket on, even free to family or friends.",
            ],
          },
          {
            t: "table", caption: "Ticket prices", head: ["Seat", "Price", "Extras"],
            rows: [
              ["VVIP", yen(65000), "Soundcheck, exclusive item"],
              ["VIP", yen(45000), "Exclusive item, priority entry lane"],
              ["SS", yen(35000), "None"],
              ["S", yen(25000), "None"],
              ["A (Tokyo only)", yen(20000), "None"],
            ],
            note: "Tax included, ticketing fees extra. VVIP and VIP won't go on general sale. Children under 3 can't enter.",
          },
        ],
      },
      {
        id: "schedule",
        title: "All nine shows",
        blocks: [
          {
            t: "table", caption: "BTS Japan dates", head: ["Date", "Doors", "Start"],
            rows: [
              ["Sapporo, Sat Mar 27", "3:00 pm", "5:00 pm"],
              ["Sapporo, Sun Mar 28", "2:00 pm", "4:00 pm"],
              ["Tokyo, Thu Apr 8, Sat Apr 10, Sun Apr 11", "3:00 pm", "6:00 pm"],
              ["Tokyo, Sat Apr 24, Sun Apr 25, Tue Apr 27", "3:00 pm", "6:00 pm"],
              ["Tokyo, Wed Apr 28", "1:00 pm", "4:00 pm"],
            ],
            note: "Sapporo shows are at Daiwa House Premist Dome (Sapporo Dome). Tokyo shows are at MUFG Stadium (Japan National Stadium).",
          },
        ],
      },
      {
        id: "price",
        title: `Prices for all ${N} official items`,
        blocks: [
          { t: "p", text: "Tick what you want to see the total. These are the tax-included prices from the Japanese Weverse Shop pre-order. Venue prices haven't been announced." },
          { t: "picker", currency: "JPY", items: picks("en") },
          { t: "cta", title: "Pick your haul before you fly", text: `All ${N} items with prices in one list. Mark what you want now, then switch it to owned as you buy. The page is in English and item names match the official ones.`, href: `${LIST_URL}?lang=en`, label: "Open the BTS merch list" },
        ],
      },
      {
        id: "japan-only",
        title: "The six Japan exclusives",
        blocks: [
          { t: "p", text: "Items with “_Japan” in the name are the Japan exclusives. Three of them come in separate Hokkaido and Tokyo versions." },
          { t: "table", caption: "City versions", head: ["Item", "Price"], rows: [...rows(CITY, "en"), ["All three, one city", yen(sum(CITY))], ["All three, both cities", yen(sum(CITY) * 2)]] },
          { t: "p", text: "The other three are clothes, in sizes S to XL." },
          { t: "table", caption: "Japan-exclusive clothes", head: ["Item", "Price"], rows: rows(JP_WEAR, "en") },
          { t: "card", kind: "memo", label: "Will Sapporo sell the Tokyo version?", text: "That hasn't been announced. The pre-order let everyone choose either city, but we don't know yet what each venue will stock." },
        ],
      },
      {
        id: "budget",
        title: "What one bias costs, and other budgets",
        blocks: [
          {
            t: "table", caption: "Sample budgets", head: ["What you get", "Total"],
            rows: [
              ["Five small items: slogan towel, tote bag, metal keyring, uchiwa, local pins", yen(sum(START))],
              ["One member: jersey, metal keyring, uchiwa", yen(sum(MEMBER))],
              ["One member plus one city's three items", yen(sum(MEMBER) + sum(CITY))],
              ["All seven members: jersey, metal keyring, uchiwa", yen(sum(MEMBER) * 7)],
            ],
          },
          { t: "p", text: "An uchiwa is a flat hand fan you hold up during the show. The official name here is Image Picket Ver.2." },
          { t: "p", text: `Two items are random. A Metal Charm is ${yen(price("Metal Charm (Random)"))} a draw with nine designs, so a full set costs at least ${yen(price("Metal Charm (Random)") * 9)}, and only if you never get a double. If you want one member for certain, buy the Metal Keyring.` },
        ],
      },
      {
        id: "where",
        title: "Where you can buy it",
        blocks: [
          {
            t: "ul", items: [
              "**Online pre-order:** closed on December 23 at 6:00 pm Japan time. It shipped within Japan only.",
              "**Pop-up and venue sales:** planned. Dates, places and hours haven't been announced.",
              "**Stock:** some items won't be sold at the pop-up or venues. The list isn't out.",
              "**Queue tickets, payment methods, and whether you need a show ticket to buy:** not announced.",
            ],
          },
          { t: "card", kind: "point", label: "If you're booking flights now", text: "Raffle results come out on March 4 and the first Sapporo show is March 27. Until you have a ticket, flights and hotels you can change are the safer choice." },
        ],
      },
      {
        id: "day",
        title: "Bring these three things or you won't get in",
        blocks: [
          { t: "p", text: "Overseas winners collect tickets at the venue on show day, from the time doors open. If staff can't confirm who you are, you can't go in and there's no refund." },
          {
            t: "ol", items: [
              "**Your online membership card** in the Weverse app, showing the number that starts with BA. Screenshots aren't accepted. Save it offline in the app, because the network near the venue may be slow.",
              "**Your passport.** It has to be the original, and not expired.",
              "**Your winning email or result page, printed on paper.** A phone screen isn't enough, so print it before you leave home.",
            ],
          },
          {
            t: "ul", items: [
              "The venue won't hold luggage. Leave suitcases at your hotel or in a station locker.",
              "Keep fans and light sticks at chest height. Anything else that lights up or makes sound must be official BTS merch.",
              "Cameras and binoculars that can record aren't allowed.",
              `You can't use an umbrella inside the Tokyo venue. The official Rain Poncho is ${yen(price("Rain Poncho"))}.`,
              "Jumping is banned at the Tokyo shows. In arena seats, water is the only food or drink you can bring.",
              "VVIP holders go in about two hours before doors and can't leave until the show ends, so plan merch time separately.",
            ],
          },
          { t: "links", items: [{ href: NOTICE, title: "Official Weverse notice: GLOBAL/US raffle", icon: "🎫" }, { href: NEWS, title: "BTS JAPAN OFFICIAL news (Japanese)", icon: "📢" }] },
        ],
      },
    ],
    faqs: [
      { q: "Can overseas fans get BTS Japan tickets?", a: "Yes, through a raffle for ARMY Membership (GLOBAL/US) holders. Sign up on Weverse from February 15 to 18, 2027, then enter on Lawson Ticket from February 25 to 28. Your membership must be active by 11:59 pm on February 16, Japan time." },
      { q: "Does BTS Japan merch ship overseas?", a: "The online pre-order for the Japan shows shipped within Japan only, and it closed on December 23, 2026." },
      { q: "Which BTS items are Japan exclusives?", a: "Six items: Tour Jersey_Japan, Slogan Towel_Japan, Local Pins_Japan, S/S T-Shirt_Japan in Black and Blue, and Stadium Jacket_Japan." },
      { q: "When is the BTS merch pop-up in Japan?", a: "The dates and locations hadn't been announced when we checked on December 27, 2026." },
      { q: "Can I show my winning result on my phone?", a: "No. The official notice says you need the winning email or result page printed on paper, and that tickets can't be exchanged without it." },
    ],
    sources: [
      { href: NOTICE, label: "Weverse: ARMY Membership (GLOBAL/US) raffle notice (December 14, 2026, checked December 27)" },
      { href: MERCH, label: "BTS JAPAN OFFICIAL: official merchandise pre-order (Japanese, December 15, 2026)" },
      { href: SITE, label: "Official site for the Japan shows (Japanese)" },
    ],
    events,
    related: ["kenshi-yonezu-ghost-world-tour-merch", "yoasobi-super-planet-singapore-merch"],
  },
];
