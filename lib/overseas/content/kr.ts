// 한국어 글. 확인일 2026-12-23. 주최사 공지가 나오면 여기를 고치고 updatedAt 을 추가한다
import { LIVE_LISTS } from "@/app/blog/_components/oshi/live-lists";
import type { OverseasPost } from "../types";
import { YO_PRICES } from "../yoasobi-prices";
import { yonezuItems } from "./yonezu-items";

const NOL = "https://world.nol.com/en/ticket/products/26015024";
const TOUR = "https://reissuerecords.net/2026/10/22/kenshi-yonezu-2026-2027-world-tour-ghost/";
const GOODS = "https://reissuerecords.net/goods/";
const TEE = "https://shop.kenshiyonezu.jp/blogs/news/20261222-2";
const TENSO = "https://shop.kenshiyonezu.jp/blogs/news/%E3%81%8A%E7%9F%A5%E3%82%89%E3%81%9B";
const LN_FAQ = "https://www.livenation.kr/en/faq";
const YK_SHOP = "https://shop.kenshiyonezu.jp/";
const CTS = "https://news.cts.com.tw/cts/entertain/202612/202612273116328.html";
const NATE = "https://news.nate.com/view/20261017n00469";
const SHUTTLE = "https://www.inspireresorts.com/pdfs/Arena_Shuttle_Info_K.pdf";
const LIVET = "https://x.com/LIVET_KR/status/2127341882074378310";
const YO_SITE = "https://www.yoasobi-music.jp/special/superplanet/";
const YO_TW = "https://x.com/YOASOBI_staff/status/2130272782303010989";
const YO_SG = "https://yoasobi.sozolive.asia/";
const FK_DAY = "https://fujiikaze.com/news-article/news261104/";
const FK_PRE = "https://fujiikaze.com/news-article/news260930/";
const FK_TOUR = "https://fujiikaze.com/tour/";
const DOME = "https://www.sisul.or.kr/open_content/skydome";
const LIBSAC = "https://libsac.com/events/%ED%9B%84%EC%A7%80%EC%9D%B4-%EC%B9%B4%EC%A0%9C-prema-%EC%9B%94%EB%93%9C-%ED%88%AC%EC%96%B4-%EC%84%9C%EC%9A%B8-v0ztvjl314/";

export const KR_POSTS: OverseasPost[] = [
  {
    region: "kr",
    slug: "yonezu-ghost-korea-goods",
    updatedAt: "2026-12-28",
    kind: "live",
    cluster: "yonezu-ghost",
    title: "요네즈 켄시 내한 굿즈 2027｜GHOST 공식 21종 가격・원화 환산",
    description: "요네즈 켄시 2027 내한(1/14・16・17 인스파이어 아레나) 굿즈 정리. GHOST 투어 공식 굿즈 21종의 엔화 정가와 원화 환산, 월드투어 티셔츠 온라인 판매 일정, 아직 발표되지 않은 현장 판매 정보까지.",
    keywords: ["요네즈 켄시 내한 굿즈", "요네즈 켄시 콘서트 굿즈", "요네즈 켄시 고스트 굿즈", "요네즈 켄시 굿즈 가격", "요네즈 켄시 인스파이어 아레나"],
    h1: "요네즈 켄시 GHOST 내한 굿즈: 공식 21종 가격과 사는 방법",
    lead: "2027년 1월 인스파이어 아레나 3회 공연을 앞두고, 일본 공식 굿즈의 이름과 가격을 한국어로 정리했습니다. 원화로 얼마쯤인지 바로 계산해 볼 수 있습니다.",
    stickers: ["1/14・16・17", "인스파이어 아레나", "공식 21종", "원화 환산"],
    publishedAt: "2026-12-23",
    og: { kicker: "2027/1/14・16・17 인스파이어 아레나", title: "요네즈 켄시 내한 굿즈", lines: ["GHOST 공식 21종 가격", "원화 환산・구매 방법"] },
    tldr: [
      "일본 공식 굿즈는 **21종, 700엔~15,000엔**. 하나씩 다 사면 {¥107800}입니다.",
      "내한 공연장의 판매 시간, 품목, 원화 가격은 **아직 발표되지 않았습니다**(12/28 확인). 12/26・27에 끝난 타이베이 공연에서는 20종을 NT$200~3,900에 판매했습니다.",
      "공식이 ‘월드투어 공연장에서 판매한다’고 밝힌 상품은 **GHOST WORLD TOUR TEE**입니다. 일본 공식 온라인 스토어에서도 12/24부터 **수량 한정으로 판매 중**이며, 12/28에는 모든 사이즈가 남아 있었습니다.",
    ],
    sections: [
      {
        id: "schedule",
        title: "내한 공연 일정과 티켓 가격",
        blocks: [
          {
            t: "table", caption: "요네즈 켄시 내한 공연 일정", head: ["날짜", "시작", "장소"],
            rows: [
              ["2027/1/14(목)", "19:30", "인스파이어 아레나"],
              ["2027/1/16(토)", "19:00", "인스파이어 아레나"],
              ["2027/1/17(일)", "19:00", "인스파이어 아레나"],
            ],
            note: `날짜와 장소는 [공식 사이트](${TOUR}), 시작 시간은 [언론 보도](${NATE}) 기준입니다. 관람 전에 예매 내역의 시간을 다시 확인하세요. 공연장은 현재 예매처에서 ‘NAVER Arena at INSPIRE(네이버 아레나 앳 인스파이어)’로 표기됩니다.`,
          },
          { t: "p", text: `티켓은 [NOL](${NOL}) 기준 플로어 172,000원, P석 165,000원, R석 154,000원, S석 143,000원입니다.` },
        ],
      },
      {
        id: "price",
        title: "GHOST 공식 굿즈 21종 가격 (엔화・원화)",
        blocks: [
          { t: "p", text: "일본 투어에서 판매한 공식 굿즈의 세금 포함 정가입니다. 내한 공연에서 전부 판매한다는 뜻은 아니며, 현장 가격은 달라질 수 있습니다. 사고 싶은 것을 누르면 합계가 나옵니다." },
          { t: "picker", currency: "JPY", items: yonezuItems("ko") },
          { t: "card", kind: "point", label: "월드투어 한정", text: "**GHOST WORLD TOUR TEE**는 {¥5500}이며, 일본 국내 투어에서는 팔지 않았던 상품입니다. 12/26・27 타이베이 공연에서는 이 티셔츠를 포함한 20종을 팔았고, 티셔츠는 NT$1,450이었습니다. 한국에서 같은 품목이 나온다는 발표는 아직 없습니다." },
          { t: "cta", title: "살 것, 산 것을 한눈에", text: "Mochico에 사고 싶은 굿즈를 적어 두면 합계와 수집률이 자동으로 계산됩니다. 친구와 목록을 공유해도 내가 산 것은 나만 볼 수 있습니다. 화면은 한국어로 나옵니다.", href: "/mochico/kr", label: "Mochico 살펴보기" },
        ],
      },
      {
        id: "howto",
        title: "한국에서 사는 방법 3가지",
        blocks: [
          {
            t: "table", caption: "구매 방법 비교", head: ["방법", "언제", "알아둘 점"],
            rows: [
              ["내한 공연장", "미발표", "시간, 품목, 원화 가격, 구매 제한 모두 공지 전"],
              ["일본 공식 온라인 스토어", "판매 중(12/24 시작)", "일본 주소로만 배송. 재고 소진 시 종료"],
              ["일본 공식 스토어 + 배송 대행", "위와 같음", "공식 안내는 tenso.com 이용 방법을 소개"],
            ],
          },
          {
            t: "ul", items: [
              `월드투어 티셔츠는 [공식 공지](${TEE}) 기준 **1인 3장까지**(사이즈가 달라도 합산)이며, 입금 확인 후 **2~4주** 뒤에 순서대로 발송됩니다.`,
              "지금 주문해도 1/14 공연 전에 한국까지 도착한다고 장담하기 어렵습니다. 공연 날 입을 생각이라면 현장 판매 공지를 먼저 기다려 보세요.",
              "일본 내 배송비는 주문당 {¥900}입니다.",
              `배송 대행을 쓰면 국제 배송비와 본인 확인이 따로 필요합니다. 자세한 순서는 [공식 안내(일본어)](${TENSO})에 있습니다.`,
            ],
          },
          { t: "card", kind: "memo", label: "관세 메모", text: "해외 직구는 금액에 따라 관세와 부가세가 붙을 수 있습니다. 기준은 바뀔 수 있으니 주문 전에 관세청 안내를 확인하세요." },
        ],
      },
      {
        id: "notice",
        title: "현장 판매 공지는 언제, 어디에 나올까",
        blocks: [
          { t: "p", text: `투어 공식 사이트가 한국 공연 문의처로 안내하는 곳은 라이브네이션코리아입니다. [라이브네이션코리아 FAQ](${LN_FAQ})에는 공연 안내 공지가 **보통 공연 1주일 전까지** 올라온다고 되어 있습니다. 1월 14일 공연이라면 1월 7일 무렵부터 확인하면 됩니다.` },
          {
            t: "links", items: [
              { href: "https://www.livenation.kr/", title: "라이브네이션코리아", icon: "📣" },
              { href: NOL, title: "NOL 공연 페이지", icon: "🎫" },
              { href: GOODS, title: "REISSUE RECORDS 공식 굿즈(일본어)", icon: "🛍️" },
            ],
          },
          { t: "p", text: "공연장까지 가는 길과 무료 셔틀 막차는 [인스파이어 아레나 가이드](/blog/kr/inspire-arena-guide)에 정리했습니다. 굿즈를 사려고 일찍 간다면 셔틀 시작 시간부터 확인하세요. **공연 시작 5시간 전**부터 운행합니다." },
          { t: "card", kind: "memo", label: "타이베이에서 있었던 일", text: `타이베이에서는 판매 장소가 공연장 밖에 따로 있었고, 첫날 줄 안내가 혼란스럽다는 불만이 나와 주최사가 사과했습니다. 예약 상품을 받지 못한 사람에게는 무료 택배 발송이나 환불을 안내했습니다([CTS 뉴스, 중국어](${CTS})). 한국도 같은 방식이라는 뜻은 아니지만, 공지가 나오면 판매 장소부터 확인하고 시간을 넉넉히 잡으세요.` },
        ],
      },
    ],
    faqs: [
      { q: "요네즈 켄시 내한 공연에서 굿즈를 파나요?", a: "공식 사이트는 GHOST WORLD TOUR TEE를 월드투어 공연장에서 판매한다고 안내합니다. 한국 공연장의 판매 시간과 품목은 12/28 기준 아직 발표되지 않았습니다." },
      { q: "한국에서는 얼마에 파나요?", a: "원화 가격은 미발표입니다. 이 글의 원화는 일본 정가를 환율로 바꾼 참고 금액입니다." },
      { q: "일본 공식 스토어에서 한국으로 바로 배송되나요?", a: "바로 배송되지 않습니다. 공식 스토어는 해외에 사는 사람에게 배송 대행 서비스 tenso.com을 이용하는 방법을 안내하고 있습니다." },
      { q: "가장 비싼 굿즈와 싼 굿즈는?", a: "GHOST 재킷이 {¥15000}으로 가장 비싸고, 스티커와 가챠(1회)가 {¥700}으로 가장 저렴합니다." },
    ],
    sources: [
      { href: GOODS, label: "REISSUE RECORDS ‘GOODS / GHOST’ (일본어, 공식)" },
      { href: TOUR, label: "REISSUE RECORDS 월드투어 일정 (공식)" },
      { href: TEE, label: "KENSHI YONEZU ONLINE STORE ‘GHOST WORLD TOUR TEE’ 공지 (일본어)" },
      { href: NOL, label: "NOL World 공연 페이지 (티켓 가격)" },
      { href: LN_FAQ, label: "라이브네이션코리아 FAQ" },
      { href: NATE, label: "네이트 연예 (공연 시작 시간 보도)" },
      { href: "https://www.facebook.com/bigart.tw", label: "타이베이 주최사 BIG ART (현지 가격, 중국어)" },
      { href: CTS, label: "CTS 뉴스 (타이베이 굿즈 수령과 주최사 사과, 중국어, 2026/12/27)" },
      { href: YK_SHOP, label: "KENSHI YONEZU ONLINE STORE (2026/12/28 재고 확인, 일본어)" },
    ],
    events: ([["2027-01-14", "19:30"], ["2027-01-16", "19:00"], ["2027-01-17", "19:00"]] as const).map(([d, h]) => ({
      name: "요네즈 켄시 GHOST 내한 공연", performer: "Kenshi Yonezu", start: `${d}T${h}:00+09:00`, venue: "인스파이어 아레나", city: "인천", country: "KR", url: NOL,
    })),
    related: ["inspire-arena-guide", "fujii-kaze-prema-seoul-goods"],
  },
  {
    region: "kr",
    slug: "fujii-kaze-prema-seoul-goods",
    kind: "live",
    cluster: "fujii-kaze-prema",
    title: "후지이 카제 내한 굿즈 2027｜Prema 투어 공식 13종 가격 정리",
    description: "후지이 카제 2027/1/9 고척스카이돔 내한 굿즈 정리. Prema World Tour 공식 굿즈 13종의 일본 정가와 원화 환산, 1인 구매 제한, 일본 공연의 앱 정리권 방식, 한국 현장 판매의 발표 현황까지.",
    keywords: ["후지이 카제 굿즈", "후지이 카제 내한 굿즈", "후지이 카제 콘서트 굿즈", "후지이 카제 콘서트 시간", "후지이 카제 고척"],
    h1: "후지이 카제 Prema 내한 굿즈: 공식 13종 가격과 구매 제한",
    lead: "1월 9일 고척스카이돔 공연을 위해, 일본 공연에서 판매한 공식 굿즈를 가격, 색상, 구매 제한까지 한국어로 정리했습니다.",
    stickers: ["2027/1/9(토)", "고척스카이돔", "공식 13종", "구매 제한"],
    publishedAt: "2026-12-23",
    og: { kicker: "2027/1/9 고척스카이돔", title: "후지이 카제 내한 굿즈", lines: ["Prema 투어 공식 13종 가격", "원화 환산・구매 제한"] },
    tldr: [
      "일본 공연 공식 굿즈는 **13종, 800엔~9,000엔**. 하나씩 다 사면 {¥59600}입니다.",
      "일본 당일 판매는 **공연 티켓이 있는 사람만**, 대부분 **1인 1개**였습니다.",
      "서울 공연의 판매 시간, 품목, 원화 가격은 **아직 발표되지 않았습니다**(12/23 확인).",
    ],
    sections: [
      {
        id: "schedule",
        title: "서울 공연 일정",
        blocks: [
          {
            t: "table", caption: "후지이 카제 서울 공연 정보", head: ["항목", "내용"],
            rows: [
              ["공연", "Fujii Kaze Prema World Tour"],
              ["날짜", "2027년 1월 9일(토)"],
              ["시작", "18:00"],
              ["장소", "고척스카이돔"],
              ["관람 연령", "만 7세 이상"],
              ["티켓", "플로어 187,000~210,000원, 지정석 132,000~165,000원"],
            ],
            note: `날짜와 장소는 [공식 사이트](${FK_TOUR}), 시작 시간・연령・가격은 [공연 정보 페이지](${LIBSAC}) 기준입니다. 예매 내역을 최종 확인하세요.`,
          },
        ],
      },
      {
        id: "price",
        title: "Prema World Tour 공식 굿즈 가격 (엔화・원화)",
        blocks: [
          { t: "p", text: `후쿠오카, 오사카, 도쿄 공연에서 판매한 품목과 세금 포함 정가입니다([공식 공지](${FK_DAY})). 서울에서 같은 품목이 나온다는 발표는 아직 없습니다.` },
          {
            t: "picker", currency: "JPY", items: [
              { name: "Prema World Tour Tee", note: "Daylight / Midnight, S~XL", price: 5000 },
              { name: "Kaze’s Hands Tee", note: "Chalk / Brick, S~XL", price: 5000 },
              { name: "Tie-Dye Tee", note: "Vegetable / Night Stroll, S~XL", price: 6500 },
              { name: "Kaze’s Eye Hoodie Tee", note: "Apricot / Water, S~XL", price: 7000 },
              { name: "Kaze’s Eye Hoodie", note: "Sand / Fire, S~XL", price: 9000 },
              { name: "Prema Knit Bag", note: "Night / Day", price: 5000 },
              { name: "Prema Laundry Bag", note: "Sand / Mint", price: 3500 },
              { name: "Beanie (비니)", price: 7000 },
              { name: "Face Towel (페이스 타월)", price: 2800 },
              { name: "Blanket (블랭킷)", price: 5000 },
              { name: "Karabiner (카라비너)", note: "Black / Silver / Gold", price: 2000 },
              { name: "Gyaru Kaze Charm", note: "랜덤 상품. 디자인을 고를 수 없음", price: 800 },
              { name: "지역 한정 마그넷", note: "후쿠오카 / 오사카 / 도쿄, 해당 공연장에서만 판매", price: 1000 },
            ],
          },
          { t: "cta", title: "내 굿즈 목록을 만들어 두세요", text: "품절이 빠른 공연일수록 ‘꼭 살 것’의 순서를 정해 두는 편이 좋습니다. Mochico에 적어 두면 합계와 남은 품목이 바로 보입니다.", href: "/mochico?lang=ko", label: "Mochico 살펴보기" },
        ],
      },
      {
        id: "limit",
        title: "1인 구매 제한: 사전 판매와 당일 판매가 달랐다",
        blocks: [
          {
            t: "table", caption: "일본의 구매 제한", head: ["품목", "온라인 사전 판매", "공연 당일"],
            rows: [
              ["티셔츠(Tour / Hands), 후디 티, 후디", "2개", "1개"],
              ["Tie-Dye Tee, 니트백, 런드리백", "1개", "1개"],
              ["비니, 타월, 블랭킷", "2개", "1개"],
              ["카라비너", "3개", "1개"],
              ["Gyaru Kaze Charm", "6개", "3개"],
              ["지역 한정 마그넷", "3개", "2개"],
            ],
            note: `출처: [사전 판매 공지](${FK_PRE}), [당일 판매 공지](${FK_DAY})`,
          },
          { t: "p", text: "온라인 사전 판매는 일본 국내 배송만 가능했습니다. 당일 판매 공지에는 사전 판매가 이미 끝났다고 되어 있습니다." },
        ],
      },
      {
        id: "howto",
        title: "일본 공연장에서는 이렇게 팔았다",
        blocks: [
          { t: "p", text: "한국도 같은 방식이라는 발표는 없습니다. 다만 앱과 시간 지정이 핵심이었으니, 공지가 나왔을 때 당황하지 않도록 흐름을 알아 두면 좋습니다." },
          {
            t: "ol", items: [
              "전용 앱 ‘Fujii Kaze Goods’를 설치한다.",
              "예매처에서 받은 시리얼 코드를 앱에 입력한다. 코드는 예매자에게만 표시됐다.",
              "공연 약 1주일 전부터 앱에서 방문 시간대의 정리권을 선착순으로 신청한다.",
              "당일 지정된 30분 안에 방문한다. 시간을 넘기면 정리권은 무효였다.",
              "후쿠오카는 10:00~12:59가 정리권 시간이었고, 13:00부터는 정리권 없이 살 수 있었다. 공연 중에는 판매하지 않았다.",
            ],
          },
          { t: "card", kind: "caution", label: "서울 공연은 미발표", text: "투어 공식 사이트에는 당일 티켓이 있는 사람만 살 수 있다고 안내되어 있지만, 앱 사용 여부와 판매 시간은 공개되지 않았습니다. 후지이 카제 공식 사이트와 주최사 공지를 확인하세요." },
          { t: "p", text: "가는 길과 식사, 주차는 [고척스카이돔 가이드](/blog/kr/gocheok-sky-dome-guide)를 참고하세요. 공연 날은 일반 주차가 되지 않습니다." },
        ],
      },
    ],
    faqs: [
      { q: "후지이 카제 서울 공연 굿즈는 언제부터 파나요?", a: "12/23 기준으로 판매 시간과 장소가 발표되지 않았습니다." },
      { q: "공연 시작 시간은 몇 시인가요?", a: "2027년 1월 9일(토) 오후 6시로 안내되어 있습니다. 예매 내역에서 한 번 더 확인하세요." },
      { q: "티켓이 없어도 굿즈를 살 수 있나요?", a: "투어 공식 사이트에는 공연장에서는 당일 티켓이 있는 사람만 굿즈를 살 수 있다고 안내되어 있습니다(12/27 확인). 서울 공연의 자세한 구매 방법은 아직 발표되지 않았습니다." },
      { q: "일본 공식 스토어에서 한국으로 배송되나요?", a: "투어 굿즈 사전 판매는 일본 국내만 이용할 수 있다고 공지됐습니다." },
    ],
    sources: [
      { href: FK_TOUR, label: "Fujii Kaze 공식 사이트 투어 일정" },
      { href: FK_DAY, label: "Fujii Kaze 공식 ‘당일 판매 안내’ (일본어, 2026-11-04)" },
      { href: FK_PRE, label: "Fujii Kaze 공식 ‘사전 판매 안내’ (일본어, 2026-09-30)" },
      { href: LIBSAC, label: "공연 정보 페이지 (시작 시간・가격・관람 연령)" },
    ],
    events: [{ name: "Fujii Kaze Prema World Tour in Seoul", performer: "Fujii Kaze", start: "2027-01-09T18:00:00+09:00", venue: "고척스카이돔", city: "서울", country: "KR", url: FK_TOUR }],
    related: ["gocheok-sky-dome-guide", "yonezu-ghost-korea-goods"],
  },
  {
    region: "kr",
    slug: "yoasobi-super-planet-goyang-goods",
    kind: "live",
    cluster: "yoasobi-super-planet",
    theme: "yoasobi",
    title: "요아소비 내한 굿즈 2027｜초행성 일본・대만・싱가포르 가격 비교",
    description: "YOASOBI 초행성 고양 공연(2027/4/17) 굿즈 예습. 일본, 타이베이, 싱가포르에서 공개된 공식 가격 19종을 한 표로 비교하고 원화로 환산했습니다. 한국 판매 정보의 발표 현황도 정리했습니다.",
    keywords: ["요아소비 내한 굿즈", "요아소비 초행성 굿즈", "요아소비 콘서트 굿즈", "요아소비 굿즈 가격", "요아소비 고양종합운동장"],
    h1: "요아소비 초행성 내한 굿즈: 먼저 공개된 3개 나라 공식 가격",
    lead: "고양 공연의 굿즈는 아직 발표되지 않았습니다. 대신 먼저 공개된 일본, 타이베이, 싱가포르의 공식 가격을 나란히 놓고 보면 예산을 잡기 쉽습니다.",
    stickers: ["2027/4/17(토)", "고양종합운동장", "3개국 비교", "원화 환산"],
    publishedAt: "2026-12-23",
    og: { kicker: "2027/4/17 고양종합운동장", title: "요아소비 내한 굿즈", lines: ["일본・타이베이・싱가포르", "공식 가격 비교"] },
    tldr: [
      "한국 공연 굿즈의 품목, 가격, 판매 방법은 **아직 발표되지 않았습니다**(12/23 확인).",
      "투어 티셔츠의 공식 가격은 일본 {¥4300}, 타이베이 NT$1,100, 싱가포르 S$55(사전)입니다.",
      "타이베이와 싱가포르는 모두 **공연 한 달 이상 전에 온라인 예약 판매**를 했습니다. 고양도 3월부터 공지를 챙겨 보세요.",
    ],
    sections: [
      {
        id: "schedule",
        title: "고양 공연 일정",
        blocks: [
          {
            t: "table", caption: "요아소비 고양 공연 정보", head: ["항목", "내용"],
            rows: [
              ["공연", "YOASOBI 11-CITY ASIA-OCEANIA TOUR 2026-2027 “초행성” in Goyang"],
              ["일시", "2027년 4월 17일(토) 19:30"],
              ["장소", "고양종합운동장"],
              ["티켓", "SR석 187,000원 / R석 154,000원 / S석 143,000원"],
              ["예매처", "멜론티켓"],
            ],
            note: `출처: 주최 브랜드 [LIVET(리벳) 공식 X](${LIVET}), [페스티벌라이프](https://festivallife.kr/concert_k/?bmode=view&idx=175690382)`,
          },
        ],
      },
      {
        id: "compare",
        title: "초행성 굿즈 공식 가격 비교: 일본・타이베이・싱가포르",
        blocks: [
          { t: "p", text: "같은 상품이라도 나라마다 가격이 다릅니다. 싱가포르는 ‘온라인 사전 / 현장’ 두 가지 가격이 공개되어 있습니다." },
          {
            t: "table", caption: "초행성 굿즈 나라별 가격", head: ["품목", "일본", "타이베이", "싱가포르"],
            rows: YO_PRICES.map((p) => [p.ko, `{¥${p.jpy}}`, p.twd ? `NT$${p.twd.toLocaleString("en-US")}` : "없음", p.sgd ? `S$${p.sgd[0]} / ${p.sgd[1]}` : "없음"]),
            note: "원화 환산: {rate} ({rateDate} 환율). ‘없음’은 공개된 상품 목록에 없다는 뜻입니다.",
          },
          { t: "p", text: "싱가포르에는 멀라이언을 그린 **싱가포르 한정 셔츠**(S$75)가 있고, 타이베이와 싱가포르에는 일본에 없던 색상이 추가됐습니다. 고양 한정 상품이 나올지는 아직 알 수 없습니다." },
        ],
      },
      {
        id: "budget",
        title: "일본 정가로 예산 잡아 보기",
        blocks: [
          { t: "p", text: "고양 공연의 가격은 다를 수 있습니다. 어느 정도 필요할지 가늠하는 용도로 써 보세요." },
          { t: "picker", currency: "JPY", items: YO_PRICES.map((p) => ({ name: p.ko, price: p.jpy })) },
          { t: "cta", title: "초행성 굿즈 전체 목록 보기", text: `일본 공연의 ${LIVE_LISTS.yoasobi.items.length}종을 정리한 목록입니다. 화면은 한국어, 상품명은 일본어로 나옵니다. 가격은 일본 정가입니다.`, href: `${LIVE_LISTS.yoasobi.listUrl}?lang=ko`, label: "초행성 굿즈 목록 열기" },
        ],
      },
      {
        id: "howto",
        title: "다른 나라에서는 어떻게 팔았을까",
        blocks: [
          {
            t: "table", caption: "나라별 판매 방법", head: ["지역", "온라인", "공연장"],
            rows: [
              ["일본(도쿄돔)", "사전 통신판매 종료", "10:00 시작. 13:00 전에는 정리권 필요, 이후 자유 구매"],
              ["타이베이(1/9・10)", "12/9~12/12 예약, 12/28부터 순차 발송", "미발표"],
              ["싱가포르(2/20)", "예약 판매 중. 배송 또는 현장 수령 선택", "당일 부스 운영. 위치와 시간은 추후 공지"],
            ],
            note: `출처: [YOASOBI 특설 사이트](${YO_SITE}), [YOASOBI 공식 X](${YO_TW}), [SOZO 공식 사이트](${YO_SG})`,
          },
          { t: "p", text: "타이베이의 예약 기간은 겨우 4일이었습니다. 한국에서도 짧게 열릴 수 있으니 YOASOBI 공식 X와 LIVET 공식 X의 알림을 켜 두면 안심입니다." },
          { t: "p", text: "일본 공연에서는 트레이딩 카드, 배스밤, 가챠가 1회 계산에 20개까지, 나머지 대부분은 3개까지였습니다." },
        ],
      },
    ],
    faqs: [
      { q: "요아소비 내한 굿즈는 언제 발표되나요?", a: "발표일은 공개되지 않았습니다. 타이베이는 공연 한 달 전, 싱가포르는 두 달 전 무렵에 예약 판매가 열려 있었습니다." },
      { q: "초행성 티셔츠는 얼마인가요?", a: "일본 정가는 {¥4300}입니다. 한국 판매 가격은 미발표입니다." },
      { q: "싱가포르 예약 상품을 한국에서 받을 수 있나요?", a: "공식 안내의 배송지는 싱가포르 주소뿐이며, 그 외에는 2/20 공연장에서 직접 받는 방법이 있습니다." },
      { q: "요아소비 고양 공연은 몇 시에 시작하나요?", a: "2027년 4월 17일(토) 오후 7시 30분입니다." },
    ],
    sources: [
      { href: LIVET, label: "LIVET 공식 X (공연 일시・장소)" },
      { href: YO_SITE, label: "YOASOBI ‘초행성’ 특설 사이트 (일본어)" },
      { href: YO_TW, label: "YOASOBI 공식 X (타이베이 굿즈)" },
      { href: YO_SG, label: "SOZO ‘YOASOBI Singapore 2027’ (영어)" },
      { href: "https://shop.sozo.sg/yoasobi-singapore2027", label: "SOZO SHOP (싱가포르 굿즈 가격)" },
    ],
    events: [{ name: "YOASOBI 11-CITY ASIA-OCEANIA TOUR 2026-2027 초행성 in Goyang", performer: "YOASOBI", start: "2027-04-17T19:30:00+09:00", venue: "고양종합운동장", city: "고양", country: "KR", url: LIVET }],
    related: ["yonezu-ghost-korea-goods", "fujii-kaze-prema-seoul-goods"],
  },
  {
    region: "kr",
    slug: "inspire-arena-guide",
    kind: "venue",
    title: "인스파이어 아레나 가는 법｜무료 셔틀 막차 23:30・콘서트 준비",
    description: "인스파이어 아레나(네이버 아레나 앳 인스파이어) 콘서트 가이드. 공항화물청사역 2번 출구 무료 셔틀 운행 시간, 공연 후 인천공항 2터미널행 막차 23:30, 귀가 계획과 준비물을 공식 안내로 정리했습니다.",
    keywords: ["인스파이어 아레나 가는법", "인스파이어 아레나 셔틀버스", "인스파이어 아레나 막차", "네이버 아레나 앳 인스파이어", "인스파이어 아레나 주차"],
    h1: "인스파이어 아레나 가는 법: 셔틀 타는 곳, 막차, 귀가 계획",
    lead: "영종도에 있어서 ‘어떻게 돌아올지’가 가장 큰 고민인 공연장입니다. 갈 때와 올 때 셔틀의 도착역이 다르다는 점만 알아도 훨씬 편해집니다.",
    stickers: ["공항화물청사역 2번 출구", "무료 셔틀", "막차 23:30"],
    publishedAt: "2026-12-23",
    og: { kicker: "공연장 가이드", title: "인스파이어 아레나 가는 법", lines: ["무료 셔틀 타는 곳과 막차", "공연 후 귀가 계획"] },
    tldr: [
      "갈 때는 공항철도 **공항화물청사역 2번 출구** 앞에서 무료 셔틀. **공연 시작 5시간 전**부터 운행합니다.",
      "올 때 셔틀은 **인천공항 제2터미널**로 갑니다. 갈 때와 내리는 곳이 다릅니다.",
      "공연 후 셔틀은 최대 1시간 30분, **최종 막차는 23:30**. 30분 이상 기다릴 수 있습니다.",
    ],
    sections: [
      {
        id: "basic",
        title: "기본 정보와 바뀐 이름",
        blocks: [
          {
            t: "table", caption: "인스파이어 아레나 기본 정보", head: ["항목", "내용"],
            rows: [
              ["주소", "인천광역시 영종구 공항문화로 127"],
              ["표기", "인스파이어 아레나 / NAVER Arena at INSPIRE(네이버 아레나 앳 인스파이어)"],
              ["가까운 역", "공항철도 공항화물청사역(셔틀 이용)"],
              ["무료 셔틀", "행사 당일 운행"],
            ],
            note: `출처: [인스파이어 무료 셔틀버스 안내 PDF](${SHUTTLE}), [NOL World](${NOL}) (2026-12-23 확인)`,
          },
          { t: "p", text: "예매처에서는 ‘NAVER ARENA AT INSPIRE’로, 셔틀 안내문에서는 ‘인스파이어 아레나’로 적혀 있습니다. 같은 공연장입니다." },
        ],
      },
      {
        id: "go",
        title: "갈 때: 공항화물청사역에서 셔틀",
        blocks: [
          {
            t: "ol", items: [
              "공항철도를 타고 **공항화물청사역**에서 내립니다. 인천공항1터미널역 바로 앞 역이라 지나치기 쉽습니다.",
              "**2번 출구** 앞 정류장에서 ‘인스파이어 아레나’ 전용 무료 순환 셔틀을 탑니다.",
              "공연 시작 5시간 전부터 시작할 때까지 운행하고, 만차가 되면 바로 증차한다고 안내되어 있습니다.",
            ],
          },
          {
            t: "table", caption: "공연 시작별 셔틀 첫차 계산", head: ["공연 시작", "셔틀 운행 시작"],
            rows: [["18:00", "13:00"], ["19:00", "14:00"], ["19:30", "14:30"]],
            note: "공식 안내의 ‘5시간 전’으로 계산한 시각입니다. 현장 상황에 따라 달라질 수 있습니다.",
          },
          { t: "p", text: "굿즈를 사려고 오전에 가는 경우에는 셔틀이 아직 다니지 않을 수 있습니다. 판매 시작이 이르면 택시나 다른 교통편도 함께 알아 두세요." },
        ],
      },
      {
        id: "back",
        title: "올 때: 제2터미널행 셔틀과 막차",
        blocks: [
          {
            t: "table", caption: "귀가 셔틀", head: ["항목", "내용"],
            rows: [
              ["타는 곳", "아레나 외부 별도 장소(현장 안내문과 직원 안내)"],
              ["내리는 곳", "인천공항 제2여객터미널"],
              ["운행", "공연 종료 후 최대 1시간 30분"],
              ["최종 막차", "23:30 출발(공연이 늦게 끝나도 동일)"],
              ["대기", "30분 이상 걸릴 수 있음"],
            ],
          },
          { t: "card", kind: "caution", label: "셔틀 막차 ≠ 집에 가는 막차", text: "23:30 셔틀을 타고 2터미널에 도착하면 공항철도와 버스가 이미 끊겼을 수 있습니다. **공항철도와 공항버스 막차를 먼저 확인**하고, 거기서 거꾸로 계산해 몇 시 셔틀을 탈지 정하세요." },
          {
            t: "ul", items: [
              "서울 방면은 집까지 가는 마지막 열차를 기준으로 계획을 세웁니다. 환승 막차가 더 빠른 경우가 많습니다.",
              "앙코르까지 보고 싶다면 공항 근처 숙소나 심야 이동 수단을 미리 잡아 두는 편이 마음 편합니다.",
              "일행과 차를 나눠 탄다면 만날 장소를 공연 전에 정해 두세요. 끝난 직후에는 통신이 느려지기 쉽습니다.",
            ],
          },
        ],
      },
      {
        id: "car",
        title: "주차",
        blocks: [
          { t: "p", text: "공식 안내는 행사 당일 주차 공간이 혼잡할 수 있으니 셔틀을 이용해 달라고 권합니다. 콘서트 날의 주차 요금은 확인할 수 있는 공식 문서에서 찾지 못했습니다. 차로 간다면 주최사 공지를 확인하세요." },
        ],
      },
      {
        id: "rule",
        title: "반입 금지와 짐 보관",
        blocks: [
          { t: "p", text: `가방 크기나 금지 물품은 공연마다 다릅니다. 요네즈 켄시 공연을 담당하는 [라이브네이션코리아 FAQ](${LN_FAQ})에는 이렇게 나와 있습니다.` },
          {
            t: "ul", items: [
              "디지털카메라, 캠코더, 고프로, 아이패드 등 촬영 장비는 대체로 반입할 수 없습니다(휴대전화 제외).",
              "허가 없이 촬영하면 퇴장될 수 있고 환불되지 않습니다.",
              "짐 보관 안내는 공연별 공지에 실립니다. 공지는 보통 공연 1주일 전까지 올라옵니다.",
            ],
          },
          { t: "p", text: "인스파이어 아레나의 물품보관함 위치와 요금은 공식 자료에서 확인하지 못했습니다. 큰 짐은 숙소에 두고 가는 것이 안전합니다." },
        ],
      },
      {
        id: "next",
        title: "예정된 일본 아티스트 공연",
        blocks: [
          { t: "table", caption: "예정 공연", head: ["날짜", "공연", "굿즈"], rows: [["2027/1/14・16・17", "요네즈 켄시 GHOST", "[공식 21종 가격](/blog/kr/yonezu-ghost-korea-goods)"]] },
          { t: "cta", title: "굿즈 줄 서기 전에 목록부터", text: "살 것과 예산을 미리 적어 두면 줄 서는 동안 고민하지 않아도 됩니다. 산 것은 체크만 하면 됩니다.", href: "/mochico?lang=ko", label: "Mochico 살펴보기" },
        ],
      },
    ],
    faqs: [
      { q: "인스파이어 아레나 셔틀은 어디서 타나요?", a: "공항철도 공항화물청사역 2번 출구 앞에서 탑니다. 행사 당일 무료로 운행합니다." },
      { q: "공연 후 셔틀 막차는 몇 시인가요?", a: "최종 막차는 23:30 출발입니다. 공연 종료 시간과 관계없이 같습니다." },
      { q: "돌아올 때도 공항화물청사역으로 가나요?", a: "아니요. 공연 후 셔틀은 인천공항 제2여객터미널로 갑니다." },
      { q: "네이버 아레나와 인스파이어 아레나는 다른 곳인가요?", a: "같은 공연장입니다. 예매처에서 NAVER Arena at INSPIRE로 표기하고 있습니다." },
    ],
    sources: [
      { href: SHUTTLE, label: "인스파이어 아레나 무료 셔틀버스・주차 안내 (공식 PDF)" },
      { href: NOL, label: "NOL World 공연장 정보" },
      { href: LN_FAQ, label: "라이브네이션코리아 FAQ" },
    ],
    place: { name: "인스파이어 아레나 (NAVER Arena at INSPIRE)", street: "공항문화로 127", city: "인천광역시 영종구", country: "KR", url: "https://www.inspireresorts.com/" },
    related: ["yonezu-ghost-korea-goods", "gocheok-sky-dome-guide"],
  },
  {
    region: "kr",
    slug: "gocheok-sky-dome-guide",
    kind: "venue",
    title: "고척스카이돔 콘서트 가이드｜구일역 3분・주차・혼잡 피하는 역",
    description: "고척스카이돔 콘서트 가는 길을 공식 안내로 정리했습니다. 구일역 도보 약 3분, 붐빌 때 쓰는 구로역・개봉역, 버스 정류장, 행사일 주차 불가, 콘서트 수용 인원 약 2만 5천 명, 음식 반입 규정까지.",
    keywords: ["고척스카이돔 가는법", "고척스카이돔 콘서트", "고척돔 주차", "고척돔 구일역", "고척돔 물품보관함", "고척돔 음식 반입"],
    h1: "고척스카이돔 콘서트 가이드: 역 고르기, 주차, 준비물",
    lead: "구일역에서 3분이면 닿지만, 공연 날은 모두가 그 역으로 몰립니다. 공식 안내가 권하는 다른 두 역을 알아 두면 돌아오는 길이 편해집니다.",
    stickers: ["구일역 3분", "구로역・개봉역 우회", "행사일 주차 불가"],
    publishedAt: "2026-12-23",
    og: { kicker: "공연장 가이드", title: "고척스카이돔 콘서트 가이드", lines: ["구일역 3분・혼잡 피하는 역", "주차・음식・준비물"] },
    tldr: [
      "가장 가까운 역은 1호선 **구일역, 걸어서 약 3분**입니다.",
      "붐빌 때는 서울・수원 방면은 **구로역**(2번 출구, 약 20분), 인천・부천 방면은 **개봉역**(2번 출구, 약 15분)을 공식 안내가 권합니다.",
      "**야구나 행사가 있는 날은 일반 주차가 불가능**합니다.",
    ],
    sections: [
      {
        id: "basic",
        title: "기본 정보",
        blocks: [
          {
            t: "table", caption: "고척스카이돔 기본 정보", head: ["항목", "내용"],
            rows: [
              ["주소", "서울특별시 구로구 경인로 430"],
              ["가까운 역", "1호선 구일역(약 3분)"],
              ["수용 인원", "콘서트・행사 약 2만 5천 명 / 야구 1만 6천여 명"],
              ["매점", "내부 32곳, 외부 1곳"],
              ["흡연", "실내 전면 금연, 외부 흡연 부스 5곳"],
              ["전화", "1666-3102"],
            ],
            note: `출처: [서울시설공단 고척스카이돔](${DOME}/) (2026-12-23 확인)`,
          },
        ],
      },
      {
        id: "access",
        title: "지하철: 방향에 따라 역을 고르자",
        blocks: [
          {
            t: "table", caption: "역별 걷는 시간", head: ["역", "걷는 시간", "이런 사람에게"],
            rows: [
              ["구일역", "약 3분", "일찍 도착하거나 걷는 거리를 줄이고 싶을 때"],
              ["구로역 2번 출구", "약 20분", "서울・수원・안양 방면에서 오거나 돌아갈 때"],
              ["개봉역 2번 출구", "약 15분", "인천・부천 방면에서 오거나 돌아갈 때"],
            ],
            note: `출처: [찾아오시는 길](${DOME}/introduce/location.jsp)`,
          },
          { t: "p", text: "공연이 끝난 직후의 구일역은 입구부터 줄이 생기기 쉽습니다. 굿즈 봉투를 들고 있다면 10~20분 걷더라도 다른 역이 덜 지칠 수 있습니다. 이것은 편집부의 의견입니다." },
          { t: "h3", text: "버스" },
          { t: "p", text: "내리는 곳은 **동양미래대학・구로성심병원 정류장**입니다. 간선 160, 600, 660, 662와 지선 5626, 5712, 6515, 6637, 6640A, 6713 등이 섭니다." },
        ],
      },
      {
        id: "car",
        title: "주차는 포기하는 것이 정답",
        blocks: [
          { t: "p", text: `[공식 안내](${DOME}/introduce/location_car.jsp)에 ‘야구・행사 시 일반주차는 불가능합니다’라고 되어 있습니다. 돔 주차장은 484면이지만 행사 때는 주최 측이 통째로 빌려 씁니다.` },
          { t: "p", text: "차를 꼭 써야 한다면 다른 역 근처에 세우고 지하철로 이동하는 방법을 생각해 보세요." },
        ],
      },
      {
        id: "rule",
        title: "음식과 반입 금지: 야구와 콘서트는 다르다",
        blocks: [
          { t: "p", text: "검색하면 나오는 ‘고척돔 음식 반입 가능’은 대부분 **프로야구 경기** 이야기입니다. 공식 FAQ의 1L 이하 페트병 허용 같은 규정도 야구 기준이고, 행사 성격에 따라 제한될 수 있다고 적혀 있습니다." },
          {
            t: "ul", items: [
              "콘서트의 반입 규정은 **그 공연의 주최사 공지**를 따르세요.",
              "유리병은 야구 경기에서도 금지입니다. 콘서트에도 가져가지 않는 편이 안전합니다.",
              "물품보관함 정보는 공단 공식 페이지에서 확인하지 못했습니다. 큰 가방은 숙소나 큰 역의 보관함에 맡기고 오세요.",
            ],
          },
        ],
      },
      {
        id: "checklist",
        title: "겨울 공연 준비물",
        blocks: [
          {
            t: "ul", items: [
              "신분증과 예매 내역(본인 확인 방법은 공연마다 다름)",
              "접을 수 있는 장바구니: 굿즈를 담기 좋습니다",
              "보조 배터리와 핫팩: 1월에는 밖에서 줄 서는 시간이 깁니다",
              "교통카드 잔액: 돌아가는 길의 충전 줄을 피합니다",
              "쌍안경: 상단 좌석이라면 8~10배 정도(편집부 의견)",
            ],
          },
          { t: "table", caption: "예정 공연", head: ["날짜", "공연", "굿즈"], rows: [["2027/1/9(토)", "후지이 카제 Prema World Tour", "[공식 13종 가격・구매 제한](/blog/kr/fujii-kaze-prema-seoul-goods)"]] },
          { t: "cta", title: "살 굿즈를 미리 정리해 두세요", text: "추운 날 줄에서 고민하지 않도록, 살 것과 예산을 폰에 넣어 두세요. 산 것은 체크만 하면 됩니다.", href: "/mochico?lang=ko", label: "Mochico 살펴보기" },
        ],
      },
    ],
    faqs: [
      { q: "고척스카이돔은 무슨 역에서 내리나요?", a: "1호선 구일역이 가장 가깝고 걸어서 약 3분입니다. 붐빌 때는 구로역이나 개봉역도 이용할 수 있습니다." },
      { q: "콘서트 날 주차할 수 있나요?", a: "공식 안내에 따르면 야구나 행사가 있는 날에는 일반 주차가 불가능합니다." },
      { q: "콘서트에 음식을 가져가도 되나요?", a: "주최사 규정에 따릅니다. 공식 FAQ의 음식 반입 안내는 프로야구 경기 기준입니다." },
      { q: "콘서트 때 몇 명이 들어가나요?", a: "서울시설공단 안내로는 콘서트 등 행사 기준 약 2만 5천 명입니다. 무대 구성에 따라 달라집니다." },
    ],
    sources: [
      { href: `${DOME}/introduce/location.jsp`, label: "서울시설공단 고척스카이돔 ‘찾아오시는 길’" },
      { href: `${DOME}/introduce/location_bus.jsp`, label: "서울시설공단 고척스카이돔 버스 안내" },
      { href: `${DOME}/introduce/location_car.jsp`, label: "서울시설공단 고척스카이돔 승용차 안내" },
      { href: `${DOME}/guidance/dome.jsp`, label: "서울시설공단 고척스카이돔 이용안내 (수용 인원)" },
      { href: `${DOME}/community/faq.jsp`, label: "서울시설공단 고척스카이돔 FAQ" },
    ],
    place: { name: "고척스카이돔", street: "경인로 430", city: "서울특별시 구로구", country: "KR", url: `${DOME}/` },
    related: ["fujii-kaze-prema-seoul-goods", "inspire-arena-guide"],
  },
];
