// ブルーアーカイブ POP UP SHOP（KADOKAWA）の繁体字版・韓国語版。確認日 2026-12-28
//   * 価格は日本語記事と同じ共有リスト（LIVE_LISTS.bluearchive）から計算し、数字がずれないようにする
//   * 海外の店舗・会期は KADOKAWA のプレスリリース（RELEASE）だけを根拠にする。台湾・韓国の価格と特典条件は未発表
//   * 生徒名・部活名は各国語版ゲームの表記（韓国語の特異現象捜査部は「초현상특무부」。直訳しない）
//   * 台北の店舗は資料によって区画番号が違うため、番号は書かない
import { LIVE_LISTS } from "@/app/blog/_components/oshi/live-lists";
import type { OverseasPost, PickItem } from "../types";

const RELEASE = "https://prtimes.com/main/html/rd/p/000020866.000007006.html";
const SOFMAP = "https://a.sofmap.com/contents/?id=animega-sofmap&sid=bluearchive_2701";
const DREAMLINK = "https://www.dreamlinktw.com/web/news/news.jsp?lang=tw";
const ANIPLUS_X = "https://x.com/ANIPLUS_SHOP";
const ANIPLUS_STORE = "https://shop.aniplustv.com/offline-shop";
const ANIPLUS_ONLINE = "https://shop.aniplustv.com/";

const items = LIVE_LISTS.bluearchive.items;
const LIST_URL = LIVE_LISTS.bluearchive.listUrl!;
const N = items.length;
const price = (name: string): number => {
  const v = items.find((i) => i.name === name)?.price;
  if (v == null) throw new Error(`overseas/bluearchive: 「${name}」がリストにありません`);
  return v;
};
const yen = (n: number) => `{¥${n}}`;

const BIG = "特大タペストリー", B2 = "B2タペストリー", STAND = "アクリルスタンド", BROMIDE = "ミニブロマイドホルダーセット", STRAP = "ネックストラップ";
const KEY = "トレーディングアクリルキーホルダー", BADGE = "トレーディング缶バッジ", PANEL = "アクリルパネル", MAT = "ラバーマット";
const TEE = "Tシャツ", MUG = "マグカップ", TOWEL = "フェイスタオル";
const STUDENT_ITEMS = [BIG, B2, STAND, BROMIDE, STRAP];

const NAMES: Record<"tw" | "ko", Record<string, [string, string]>> = {
  tw: {
    [BIG]: ["特大掛軸", "學生別 7 款"], [B2]: ["B2 掛軸", "學生別 7 款"], [STAND]: ["壓克力立牌", "學生別 7 款"], [BROMIDE]: ["迷你相片卡套組", "學生別 7 款"], [STRAP]: ["頸掛繩", "學生別 7 款"],
    [KEY]: ["隨機壓克力鑰匙圈", "隨機 7 款，單抽價格"], [BADGE]: ["隨機徽章", "隨機 7 款，單抽價格"], [PANEL]: ["壓克力板", "2 款"], [MAT]: ["橡膠墊", "2 款"], [TEE]: ["T恤", "1 款"], [MUG]: ["馬克杯", "1 款"], [TOWEL]: ["毛巾", "1 款"],
  },
  ko: {
    [BIG]: ["특대 태피스트리", "학생별 7종"], [B2]: ["B2 태피스트리", "학생별 7종"], [STAND]: ["아크릴 스탠드", "학생별 7종"], [BROMIDE]: ["미니 브로마이드 홀더 세트", "학생별 7종"], [STRAP]: ["넥 스트랩", "학생별 7종"],
    [KEY]: ["랜덤 아크릴 키링", "랜덤 7종, 1개 가격"], [BADGE]: ["랜덤 캔배지", "랜덤 7종, 1개 가격"], [PANEL]: ["아크릴 패널", "2종"], [MAT]: ["러버 매트", "2종"], [TEE]: ["티셔츠", "1종"], [MUG]: ["머그컵", "1종"], [TOWEL]: ["페이스 타월", "1종"],
  },
};
const nameOf = (n: string, l: "tw" | "ko") => {
  const v = NAMES[l][n];
  if (!v) throw new Error(`overseas/bluearchive: 「${n}」の ${l} 名がありません`);
  return v;
};
const picks = (l: "tw" | "ko"): PickItem[] => items.map((i) => ({ name: nameOf(i.name, l)[0], note: nameOf(i.name, l)[1], price: i.price ?? 0 }));
const rows = (names: string[], l: "tw" | "ko") => names.map((n) => [nameOf(n, l)[0], yen(price(n))]);

const TOTAL = items.reduce((a, i) => a + (i.price ?? 0), 0);
const STUDENT = STUDENT_ITEMS.reduce((a, n) => a + price(n), 0);
// 全7種を1枚ずつ引いてそろえるまでの平均回数（どれも同じ確率と仮定）
const DRAWS = Math.round(7 * [1, 2, 3, 4, 5, 6, 7].reduce((a, k) => a + 1 / k, 0));

export const BLUEARCHIVE_POSTS: OverseasPost[] = [
  {
    region: "tw",
    slug: "blue-archive-pop-up-shop-taipei-2027",
    kind: "live",
    cluster: "bluearchive-popup-2027",
    unofficial: "這是粉絲向的非官方整理，和遊戲公司、KADOKAWA、店家無關。",
    title: "蔚藍檔案快閃店 2027 台北｜瑞瑟可 2/27 開跑，巫女服・振袖周邊 12 款價格",
    description: `蔚藍檔案 POP UP SHOP 台北場 2027/2/27～3/21 在台北地下街瑞瑟可 1 號店舉行。整理千種みのり新繪巫女服、振袖周邊 ${N} 款的日本定價與台幣換算、日本場和台北場的差別，以及台灣還沒公布的資訊。`,
    keywords: ["蔚藍檔案 快閃店 2027", "蔚藍檔案 台北 快閃", "蔚藍檔案 周邊", "瑞瑟可 蔚藍檔案", "蔚藍檔案 巫女服 周邊", "遊戲開發部 周邊", "特異現象搜查部 周邊", "蔚藍檔案 POP UP SHOP"],
    h1: `蔚藍檔案快閃店台北場：2/27 開跑，${N} 款周邊的價格和預算`,
    lead: "老師，新年裝的 7 位學生要來台北了。日本場 1/15 先開，台北場從 2/27 開始。這篇先算好每款多少錢，再幫你判斷要在台灣等，還是趁日本行程去買。",
    stickers: ["台北 2/27～3/21", "台北地下街 瑞瑟可", `周邊 ${N} 款`, "千種みのり 新繪"],
    publishedAt: "2026-12-28",
    og: { kicker: "台北場 2027/2/27～3/21", title: "蔚藍檔案快閃店 台北", lines: [`巫女服・振袖周邊 ${N} 款價格`, "日本場和台北場的差別"] },
    tldr: [
      "台北場是 **2027/2/27（六）～3/21（日）**，地點是**台北地下街 瑞瑟可 1 號店**。",
      `日本公布的周邊有 ${N} 款，每款各買 1 件是 ${yen(TOTAL)}。推 1 位學生的 5 款是 ${yen(STUDENT)}。`,
      "主辦方說明**海外店鋪有部分商品不販售**。台灣的品項、台幣價格和特典條件都還沒公布。",
    ],
    sections: [
      {
        id: "taipei",
        title: "台北場的日期和地點",
        blocks: [
          { t: "p", text: `KADOKAWA 在 12/25 公布了日本 10 處、海外 17 處的[舉辦店鋪](${RELEASE})。台灣只有台北這一場。` },
          {
            t: "timeline", items: [
              { date: "1/15（五）～2/7（日）", text: "日本 10 家店" },
              { date: "2/27（六）～3/21（日）", text: "台北地下街 瑞瑟可 1 號店。首爾、釜山、上海、北京等地同時舉行", hot: true },
              { date: "3/27（六）～4/11（日）", text: "香港、曼谷、吉隆坡、馬尼拉、倫敦、洛杉磯的 animate" },
            ],
          },
          { t: "p", text: "登場的是**遊戲開發部**的柚子、桃井、綠、愛麗絲，和**特異現象搜查部**的 Kei、陽葵、英美。插畫由千種みのり老師新繪，服裝是巫女服和振袖。" },
          { t: "card", kind: "point", label: "台北有機會看到立牌", text: "公告在只賣商品、發特典的店鋪旁邊都加了註記，台北場沒有這個註記。不過公告也說，部分店鋪可能沒有立牌，或不會展出全部角色。想拍照的話，出發前再看一次店家公告。" },
          { t: "card", kind: "caution", label: "瑞瑟可在台北地下街不只一家", text: "網路上查到的櫃位號碼互相不一致，我們沒辦法確認哪個是現在的 1 號店，所以這裡不寫號碼。請以店家的活動公告為準。" },
        ],
      },
      {
        id: "price",
        title: `周邊 ${N} 款的價格`,
        blocks: [
          { t: "p", text: `這是[日本店鋪公布的含稅定價](${SOFMAP})，**不是台灣售價**。點選想買的，合計會自動算出來。` },
          { t: "picker", currency: "JPY", items: picks("tw") },
          { t: "cta", title: "先把想要的圈起來", text: `${N} 款周邊和日本定價都在這份清單裡。標好「想要」，等台灣品項公布後一對就知道少了哪些。介面是中文，品名是日文。`, href: `${LIST_URL}?lang=zh-tw`, label: "打開蔚藍檔案周邊清單" },
        ],
      },
      {
        id: "wait-or-go",
        title: "等台北場，還是去日本買？",
        blocks: [
          {
            t: "table", caption: "日本場和台北場比較", head: ["", "日本", "台北"],
            rows: [
              ["日\u2060期", "1/15～2/7", "2/27～3/21"],
              ["地\u2060點", "10 家店", "1 家店"],
              ["品\u2060項", `${N} 款`, "部分不販售，哪幾款未公布"],
              ["價\u2060格", "已公布", "未公布"],
              ["特\u2060典", "每滿 3,000 日圓送 1 張透明卡", "條件未公布"],
            ],
          },
          {
            t: "ul", items: [
              "**只要小東西，或想看立牌**：等台北場就好，不用另外付機票錢。",
              "**一定要買到某款商品，例如特大掛軸**：如果 2/7 前本來就有日本行程，在日本買比較保險。",
              "**只為了周邊專程飛日本**：先看台灣品項公布再決定。",
            ],
          },
          { t: "p", text: "日本 10 家店裡，會放立牌的是這 4 家：Bic Camera 新宿西口店、名古屋站西店、難波店，以及 animega×Sofmap AKIBA Amusement 館。" },
        ],
      },
      {
        id: "budget",
        title: "推 1 位學生要多少錢？",
        blocks: [
          { t: "p", text: "每位學生都有自己款式的商品是這 5 款。" },
          { t: "table", caption: "單推預算（日本定價）", head: ["品項", "價格"], rows: [...rows(STUDENT_ITEMS, "tw"), ["1 位學生 5 款", yen(STUDENT)], ["不買特大掛軸的 4 款", yen(STUDENT - price(BIG))], ["7 位全收 35 件", yen(STUDENT * 7)]] },
          { t: "p", text: `特大掛軸一件就占了將近一半。想讓 7 位都到齊又不想花太多，壓克力立牌 7 款合計 ${yen(price(STAND) * 7)}。` },
        ],
      },
      {
        id: "random",
        title: "隨機商品和透明卡",
        blocks: [
          { t: "p", text: "鑰匙圈和徽章不能選學生，兩種都是隨機 7 款。日本店鋪也有賣整盒，價格剛好是 7 抽的錢。" },
          { t: "table", caption: "隨機商品的價格", head: ["品項", "單抽", "整盒"], rows: [KEY, BADGE].map((n) => [nameOf(n, "tw")[0], yen(price(n)), yen(price(n) * 7)]) },
          { t: "card", kind: "memo", label: "整盒一定是 7 款全到齊嗎？", text: "我們沒有在店鋪的公告裡找到這樣的保證。想靠整盒收齊的話，結帳前先問店員。" },
          { t: "p", text: `日本場的購買特典是透明卡，全 7 款隨機。不能把幾張收據加在一起算，也只能在購買當天領取，送完為止。如果每款機率相同，全部收齊平均要抽約 ${DRAWS} 張，等於在日本買滿約 ${yen(DRAWS * 3000)}。跟別的老師交換會比較實際。` },
        ],
      },
      {
        id: "unknown",
        title: "台灣還沒公布的事",
        blocks: [
          { t: "p", text: "12/28 查證時，代理商鉅霖的最新消息頁還沒有這場活動的公告。以下都還**未公布**。" },
          { t: "ul", items: ["台北場的品項和台幣價格", "特典內容和滿額條件", "每人限購數量", "有沒有整理券、開店前能不能排隊", "營業時間和付款方式"] },
          { t: "p", text: "KADOKAWA 也預告，店鋪販售結束後會在日本的網路商店「カドスト」接單販售，特典和店鋪不同。時間和能不能寄到台灣，都還沒公布。" },
          { t: "links", items: [{ href: DREAMLINK, title: "鉅霖 最新消息（台北場公告會在這裡）", icon: "📢" }, { href: RELEASE, title: "KADOKAWA 新聞稿（日文）", icon: "📰" }] },
        ],
      },
    ],
    faqs: [
      { q: "蔚藍檔案快閃店 2027 台北場是什麼時候？", a: "2027 年 2 月 27 日（六）到 3 月 21 日（日），地點是台北地下街 瑞瑟可 1 號店。" },
      { q: "台北場會賣全部 12 款嗎？", a: "主辦方說明海外店鋪有部分商品不販售。台北場少哪幾款，12/28 查證時還沒公布。" },
      { q: "有哪些學生的周邊？", a: "遊戲開發部的柚子、桃井、綠、愛麗絲，以及特異現象搜查部的 Kei、陽葵、英美，共 7 位。" },
      { q: "台灣買也有透明卡特典嗎？", a: "新聞稿提到會場會發限定特典，但台北場的內容和滿額條件還沒公布。日本場是每滿 3,000 日圓（含稅）隨機送 1 張。" },
      { q: "高雄或台中也有嗎？", a: "公布的海外 17 處店鋪裡，台灣只有台北 1 處。" },
    ],
    sources: [
      { href: RELEASE, label: "KADOKAWA 新聞稿「ブルーアーカイブ POP UP SHOP 開催決定！」（日文，2026-12-25，12/28 查證）" },
      { href: SOFMAP, label: "animega×Sofmap 活動頁（日文，商品與日本場特典，12/28 查證）" },
      { href: DREAMLINK, label: "鉅霖有限公司 最新消息（12/28 查證）" },
    ],
    related: ["yoasobi-super-planet-taipei-goods", "yonezu-ghost-taipei-goods"],
  },
  {
    region: "kr",
    slug: "blue-archive-pop-up-shop-seoul-busan-2027",
    kind: "live",
    cluster: "bluearchive-popup-2027",
    unofficial: "팬을 위한 비공식 정리 글입니다. 게임사, KADOKAWA, 매장과 관계가 없습니다.",
    title: "블루 아카이브 팝업 2027 서울・부산｜애니플러스 2/27 시작, 무녀복・후리소데 굿즈 12종 가격",
    description: `블루 아카이브 POP UP SHOP이 2027년 2월 27일부터 3월 21일까지 애니플러스 합정점, 부산 서면점, 온라인샵에서 열립니다. 새로 그린 무녀복・후리소데 굿즈 ${N}종의 일본 가격과 원화 환산, 최애 1명 예산, 아직 미발표인 정보를 정리했습니다.`,
    keywords: ["블루 아카이브 팝업 2027", "블루아카 팝업스토어", "블루 아카이브 애니플러스", "블루아카 굿즈", "블루 아카이브 합정 팝업", "블루 아카이브 부산 팝업", "게임개발부 굿즈", "초현상특무부 굿즈"],
    h1: `블루 아카이브 팝업 서울・부산: 굿즈 ${N}종 가격과 예산`,
    lead: "선생님, 새해 옷을 입은 학생 7명이 합정과 서면에 옵니다. 일본에서 1월 15일에 먼저 열리고, 한국은 2월 27일부터입니다. 매장에 못 가도 온라인샵이 같은 기간에 열리니, 먼저 예산부터 잡아 보세요.",
    stickers: ["2/27~3/21", "합정・부산 서면", "온라인샵도 진행", `굿즈 ${N}종`],
    publishedAt: "2026-12-28",
    og: { kicker: "서울・부산 2027/2/27~3/21", title: "블루 아카이브 팝업 2027", lines: [`무녀복・후리소데 굿즈 ${N}종 가격`, "합정・서면・온라인샵 비교"] },
    tldr: [
      "기간은 **2027년 2/27(토)~3/21(일)**. 애니플러스 **합정점, 부산 서면점, 온라인샵** 세 곳입니다.",
      `일본에서 발표된 굿즈는 ${N}종, 하나씩 사면 ${yen(TOTAL)}입니다. 최애 1명의 5종은 ${yen(STUDENT)}입니다.`,
      "주최사는 **해외 매장에서 일부 상품을 팔지 않는다**고 안내했습니다. 한국 판매 품목, 원화 가격, 특전 조건은 미발표입니다.",
    ],
    sections: [
      {
        id: "where",
        title: "합정, 서면, 온라인 중 어디로 갈까",
        blocks: [
          { t: "p", text: `KADOKAWA가 12월 25일에 [개최 매장](${RELEASE})을 발표했습니다. 한국은 세 곳이고 기간은 모두 같습니다.` },
          {
            t: "table", caption: "한국 개최 매장", head: ["매장", "위치", "평소 영업시간"],
            rows: [
              ["서울 합정점", "마포구 월드컵로3길 14 딜라이트 스퀘어 B101-105", "10:00~22:00"],
              ["부산 서면점", "부산진구 중앙대로 672 삼정타워 9층", "11:00~22:00"],
              ["온라인샵", "shop.aniplustv.com", "판매와 특전만"],
            ],
            note: "위치와 영업시간은 애니플러스샵 공식 매장 안내 기준(12/28 확인)입니다. 팝업 기간의 입장 방식은 미발표입니다.",
          },
          {
            t: "ul", items: [
              "**패널을 보고 사진을 찍고 싶다면** 합정이나 서면. 다만 일부 매장은 패널이 없거나 전원이 나오지 않을 수 있다고 안내되어 있습니다.",
              "**굿즈만 필요하다면** 온라인샵도 선택지입니다. 발표문에 ‘상품 판매와 특전 배포만’이라고 적혀 있습니다.",
              "첫 주말은 3월 1일 삼일절(월)까지 이어지는 연휴입니다. 붐비는 것이 싫다면 평일이 낫습니다.",
            ],
          },
        ],
      },
      {
        id: "students",
        title: "등장하는 학생 7명",
        blocks: [
          { t: "p", text: "**게임개발부**의 유즈, 모모이, 미도리, 아리스와 **초현상특무부**의 케이, 히마리, 에이미입니다. 千種みのり 작가가 무녀복과 후리소데 차림으로 새로 그렸습니다." },
          {
            t: "timeline", items: [
              { date: "1/15(금)~2/7(일)", text: "일본 10개 매장" },
              { date: "2/27(토)~3/21(일)", text: "서울, 부산, 온라인샵. 타이베이와 중국 매장도 같은 기간", hot: true },
              { date: "3/27(토)~4/11(일)", text: "홍콩, 방콕, 쿠알라룸푸르, 마닐라, 런던, 로스앤젤레스" },
            ],
          },
        ],
      },
      {
        id: "price",
        title: `굿즈 ${N}종 가격 (엔화・원화)`,
        blocks: [
          { t: "p", text: `[일본 매장이 공개한 세금 포함 가격](${SOFMAP})입니다. 원화는 환산한 금액이며 **한국 판매가가 아닙니다**. 사고 싶은 것을 누르면 합계가 나옵니다.` },
          { t: "picker", currency: "JPY", items: picks("ko") },
          { t: "cta", title: "갖고 싶은 것부터 표시해 두세요", text: `${N}종과 일본 가격이 들어 있는 목록입니다. 미리 표시해 두면 한국 품목이 발표됐을 때 빠진 것을 바로 알 수 있습니다. 화면은 한국어, 상품명은 일본어입니다.`, href: `${LIST_URL}?lang=ko`, label: "블루 아카이브 굿즈 목록 열기" },
        ],
      },
      {
        id: "budget",
        title: "최애 1명이면 얼마?",
        blocks: [
          { t: "p", text: "학생별 디자인이 있는 상품은 이 5종입니다." },
          { t: "table", caption: "최애 1명 예산 (일본 가격)", head: ["상품", "가격"], rows: [...rows(STUDENT_ITEMS, "ko"), ["1명 5종 합계", yen(STUDENT)], ["특대 태피스트리를 뺀 4종", yen(STUDENT - price(BIG))], ["7명 전원 35개", yen(STUDENT * 7)]] },
          { t: "p", text: `특대 태피스트리 하나가 절반 가까이를 차지합니다. 7명을 모두 모으면서 예산을 줄이고 싶다면 아크릴 스탠드 7종이 ${yen(price(STAND) * 7)}입니다.` },
        ],
      },
      {
        id: "random",
        title: "랜덤 상품과 클리어 카드",
        blocks: [
          { t: "p", text: "아크릴 키링과 캔배지는 학생을 고를 수 없는 랜덤 7종입니다. 일본 매장에는 박스 가격도 있는데, 낱개 7개 값과 같습니다." },
          { t: "table", caption: "랜덤 상품 가격", head: ["상품", "1개", "박스"], rows: [KEY, BADGE].map((n) => [nameOf(n, "ko")[0], yen(price(n)), yen(price(n) * 7)]) },
          { t: "card", kind: "memo", label: "박스를 사면 7종이 다 나올까?", text: "매장 안내에서 그렇게 보장하는 문구는 찾지 못했습니다. 박스로 다 모을 생각이라면 계산하기 전에 직원에게 확인하세요." },
          { t: "p", text: `일본 매장의 특전은 3,000엔(세금 포함)어치를 살 때마다 랜덤으로 1장 주는 클리어 카드(전 7종)입니다. 영수증은 합산할 수 없고, 구매 당일에만 받을 수 있으며, 소진되면 끝납니다. 확률이 모두 같다면 7종을 모으는 데 평균 약 ${DRAWS}장, 일본 기준 약 ${yen(DRAWS * 3000)}어치가 필요합니다. 다른 선생님과 교환하는 편이 현실적입니다.` },
        ],
      },
      {
        id: "unknown",
        title: "한국에서 아직 발표되지 않은 것",
        blocks: [
          { t: "p", text: "12월 28일에 애니플러스샵 공식 X를 확인했을 때, 이 팝업의 자세한 안내는 찾지 못했습니다. 아래는 모두 **미발표**입니다." },
          { t: "ul", items: ["한국에서 파는 품목과 원화 가격", "특전 내용과 구매 금액 조건", "1인당 구매 제한", "사전 예약이나 번호표가 있는지", "온라인샵의 판매 시작 시각과 배송 시기"] },
          { t: "card", kind: "point", label: "일본에 먼저 가서 사야 할까?", text: `꼭 갖고 싶은 것이 정해져 있고 2월 7일 전에 이미 일본 여행이 잡혀 있다면, 일본에서 사는 편이 확실합니다. 패널은 신주쿠 니시구치, 나고야역 서쪽, 난바의 빅카메라와 아키하바라의 아니메가×소프맵 AKIBA 어뮤즈먼트관, 이 4곳에 있습니다. 굿즈만을 위한 여행이라면 한국 품목이 나온 뒤에 정해도 됩니다.` },
          { t: "links", items: [{ href: ANIPLUS_X, title: "애니플러스샵 공식 X", icon: "📢" }, { href: ANIPLUS_ONLINE, title: "애니플러스 온라인샵", icon: "🛒" }, { href: RELEASE, title: "KADOKAWA 발표문 (일본어)", icon: "📰" }] },
        ],
      },
    ],
    faqs: [
      { q: "블루 아카이브 팝업 2027은 한국에서 언제 열리나요?", a: "2027년 2월 27일(토)부터 3월 21일(일)까지입니다. 애니플러스 서울 합정점, 부산 서면점, 온라인샵에서 진행합니다." },
      { q: "온라인으로도 살 수 있나요?", a: "애니플러스 온라인샵도 개최 매장에 들어 있습니다. 판매 품목과 시작 시각은 2026년 12월 28일 기준으로 미발표입니다." },
      { q: "12종을 한국에서 전부 파나요?", a: "주최사가 해외 매장에서는 일부 상품을 취급하지 않는다고 안내했습니다. 한국에서 빠지는 상품은 아직 발표되지 않았습니다." },
      { q: "어떤 학생의 굿즈가 나오나요?", a: "게임개발부의 유즈, 모모이, 미도리, 아리스와 초현상특무부의 케이, 히마리, 에이미까지 7명입니다." },
      { q: "한국에서도 클리어 카드를 주나요?", a: "행사장 한정 특전을 배포한다고 발표됐지만, 한국 매장의 내용과 조건은 미발표입니다. 일본은 3,000엔(세금 포함)마다 1장입니다." },
    ],
    sources: [
      { href: RELEASE, label: "KADOKAWA 발표문 「ブルーアーカイブ POP UP SHOP 開催決定！」 (일본어, 2026-12-25, 12/28 확인)" },
      { href: SOFMAP, label: "아니메가×소프맵 안내 페이지 (일본어, 상품과 일본 특전, 12/28 확인)" },
      { href: ANIPLUS_STORE, label: "애니플러스샵 매장 정보 (12/28 확인)" },
    ],
    related: ["bts-arirang-japan-concert-goods", "yoasobi-super-planet-goyang-goods"],
  },
];
