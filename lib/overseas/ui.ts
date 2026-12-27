// 海外向けブログの共通の文言
import type { Region } from "./types";

export const UI = {
  tw: {
    blog: "追星攻略", hubTitle: "日本演唱會周邊・場館攻略", hubLead: "米津玄師、YOASOBI 等日本藝人的台灣公演，周邊價格、販售時間、場館交通一次整理，也收錄動漫遊戲的快閃店。只寫官方公布過的資訊，還沒公布的就寫「未公布」。",
    hubDesc: "日本藝人台灣公演的周邊價格、販售時間與場館攻略。以官方公告為準，附日圓與台幣換算。",
    published: "發布", updated: "更新", by: "文：ToolBoxJP 編輯部", tldr: "重點 3 句話", toc: "目錄", faq: "常見問題", sources: "參考的官方資訊與報導", related: "延伸閱讀",
    live: "周邊", venue: "場館", langs: "其他語言", home: "Mochico 首頁", footer: "Mochico 是 ToolBoxJP 製作的追星周邊管理工具，和藝人、主辦單位、場館都沒有關係。資訊可能變動，出發前請再看一次官方公告。",
    unofficial: "這是粉絲向的非官方整理，和藝人本人、唱片公司、主辦單位、場館無關。", free: "免費・不用下載 App",
    pickTotal: (n: number) => `${n} 款各買 1 件，合計`, picked: (n: number) => `已選 ${n} 款`, approx: "約", clear: "清除", pickNote: "勾選內容不會被保存。同款不同色、不同尺寸算 1 款。",
    fx: "台幣為參考換算：{rate}（{rateDate} 匯率，不含手續費・運費）。匯率來源：", rateFrom: "ExchangeRate-API", terms: "使用條款（日文）", privacy: "隱私權政策（日文）", aside: "ToolBoxJP 的工具",
  },
  kr: {
    blog: "덕질 가이드", hubTitle: "내한 공연 굿즈・공연장 가이드", hubLead: "요네즈 켄시, YOASOBI, 후지이 카제 등 일본 아티스트의 내한 공연 굿즈 가격과 공연장 정보, 일본 원정 공연, 게임 팝업 정보를 정리했습니다. 공식 발표가 확인된 내용만 쓰고, 아직 발표되지 않은 것은 ‘미발표’라고 적습니다.",
    hubDesc: "일본 아티스트 내한 공연의 굿즈 가격과 공연장 가는 길. 공식 발표 기준으로 정리하고 엔화 가격에 원화 환산을 함께 적었습니다.",
    published: "작성", updated: "업데이트", by: "글: ToolBoxJP 편집부", tldr: "3줄 요약", toc: "목차", faq: "자주 묻는 질문", sources: "참고한 공식 정보와 보도", related: "함께 보면 좋은 글",
    live: "굿즈", venue: "공연장", langs: "다른 언어", home: "Mochico 소개", footer: "Mochico는 ToolBoxJP가 만든 굿즈 관리 도구이며 아티스트, 주최사, 공연장과 관계가 없습니다. 정보는 바뀔 수 있으니 출발 전에 공식 공지를 다시 확인해 주세요.",
    unofficial: "팬을 위한 비공식 정리 글입니다. 아티스트, 소속사, 주최사, 공연장과 관계가 없습니다.", free: "무료・앱 설치 없음",
    pickTotal: (n: number) => `${n}종을 하나씩 사면 합계`, picked: (n: number) => `${n}종 선택`, approx: "약", clear: "지우기", pickNote: "선택한 내용은 저장되지 않습니다. 같은 상품의 색상・사이즈 차이는 1종으로 셉니다.",
    fx: "원화는 참고용 환산입니다: {rate} ({rateDate} 환율, 수수료・배송비 제외). 환율 출처: ", rateFrom: "ExchangeRate-API", terms: "이용약관(일본어)", privacy: "개인정보처리방침(일본어)", aside: "ToolBoxJP의 도구",
  },
  en: {
    blog: "Fan guides", hubTitle: "J-pop tour merch and venue guides", hubLead: "Merch prices, sale details and venue tips for Japanese artists on tour outside Japan, plus shows in Japan that overseas fans travel for. We only write what has been officially announced. If something isn't out yet, we say so.",
    hubDesc: "Merch prices, sale details and venue guides for J-pop world tours, checked against official announcements, with yen prices converted to US dollars.",
    published: "Published", updated: "Updated", by: "By ToolBoxJP", tldr: "The short version", toc: "Contents", faq: "FAQ", sources: "Official sources and reports", related: "Read next",
    live: "Merch", venue: "Venue", langs: "Other languages", home: "About Mochico", footer: "Mochico is a merch tracker made by ToolBoxJP. It is not connected to any artist, promoter or venue. Details can change, so check the official announcement again before you go.",
    unofficial: "This is an unofficial fan guide. It is not connected to the artist, label, promoter or venue.", free: "Free, no app to download",
    pickTotal: (n: number) => `One of each (${n} items)`, picked: (n: number) => `${n} selected`, approx: "about", clear: "Clear", pickNote: "Your picks aren't saved. Colours and sizes of the same item count as one.",
    fx: "Converted prices are a guide only: {rate} (rate from {rateDate}, before card fees and shipping). Rates: ", rateFrom: "ExchangeRate-API", terms: "Terms (Japanese)", privacy: "Privacy policy (Japanese)", aside: "Made by ToolBoxJP",
  },
} as const satisfies Record<Region, unknown>;
