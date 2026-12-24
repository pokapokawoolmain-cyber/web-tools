// 繁體中文（台灣）的文章。查證日 2026-12-23（米津玄師台北場周邊 2026-12-24）。主辦單位公告有更新時，改這裡並補 updatedAt
import { TW_LIST_PATH, TW_TEMPLATE } from "@/lib/mochico/fan-tw";
import { LIVE_LISTS } from "@/app/blog/_components/oshi/live-lists";
import type { OverseasPost } from "../types";
import { YO_PRICES } from "../yoasobi-prices";

const FB = "https://www.facebook.com/bigart.tw";
const BIGART = "https://yk2026.abigart.com/";
const PREORDER = "https://merch.abigart.com/yk2026";
const DOME_TRAFFIC = "https://www.taipeidome.com.tw/Web/Dome/TransportationGuide_717662719494324224/";
const DOME_FAQ = "https://www.taipeidome.com.tw/Web/Dome/FAQ/";
const DOME_RULE = "https://www.farglorydome.com.tw/park-detail/term/";
const YO_X = "https://x.com/YOASOBI_staff/status/2130272782303010989";
const YO_SITE = "https://www.yoasobi-music.jp/special/superplanet/";
const TEE = "https://shop.kenshiyonezu.jp/blogs/news/20261222-2";
const TENSO = "https://shop.kenshiyonezu.jp/blogs/news/%E3%81%8A%E7%9F%A5%E3%82%89%E3%81%9B";

/** 台北會場的官方台幣價格（大鴻藝術 Facebook 2026-12-24 的商品圖）。順序與 TW_TEMPLATE.items 相同，null = 台北場的商品圖裡沒有 */
const YK_TWD: (number | null)[] = [3900, 3150, 2300, 2100, 1450, 1450, 1450, 1300, 1700, 1700, 1300, 1300, 1200, 900, 650, 500, 400, 750, 600, 200, null];
if (YK_TWD.length !== TW_TEMPLATE.items.length) throw new Error("tw.ts: YK_TWD と TW_TEMPLATE の点数が違います");
/** 服飾的尺寸也以台北場的商品圖為準 */
const YK_SIZE: Record<string, string> = {
  "GHOST 夾克": "，M・L・XL・XXL", "Borzoi 拉鍊帽T": "，M・L・XL・XXL", "Borzoi 大學T": "，M・L・XL・XXL", "GHOST 球衣": "，M・L・XL・XXL",
  "IRIS OUT T恤": "，M・L・XL・XXL", "JANE DOE T恤": "，M・L・XL・XXL", "Borzoi T恤": "，M・L・XL・XXL", "GHOST 手套": "，M・L",
};
const ykTw = TW_TEMPLATE.items.flatMap((it, i) => {
  const twd = YK_TWD[i];
  if (twd === null) return [];
  const note = it.name === "WORLD TOUR T恤" ? "顏色：BLACK，M・L・XL・XXL" : it.note ? it.note + (YK_SIZE[it.name] ?? "") : undefined;
  return [{ name: it.name, note, twd, jpy: it.price ?? 0 }];
});
const ykTotal = `NT$${ykTw.reduce((a, g) => a + g.twd, 0).toLocaleString("en-US")}`;

const yoList = `${LIVE_LISTS.yoasobi.listUrl}?lang=zh-tw`;
const yoTw = YO_PRICES.filter((p) => p.twd);

export const TW_POSTS: OverseasPost[] = [
  {
    region: "tw",
    slug: "yonezu-ghost-taipei-goods",
    kind: "live",
    cluster: "yonezu-ghost",
    title: "米津玄師演唱會周邊 2026 台灣｜大巨蛋 20 款台幣價格・預購・整理券",
    description: `大鴻藝術 12/24 公布米津玄師 GHOST 台北大巨蛋周邊 ${ykTw.length} 款台幣價格（NT$200～3,900）。線上預購到 12/25 18:00，現場 12/26・27 11:00 開賣。整理券申請方法、每款限購 2 件、付款方式、滿 NT$3,000 贈品一次看。`,
    keywords: ["米津玄師演唱會周邊", "米津玄師演唱會周邊2026台灣", "大鴻藝術 米津玄師 周邊", "米津玄師 大巨蛋 周邊", "米津玄師演唱會週邊預購", "米津玄師 2026 tour ghost 周邊", "米津玄師 周邊 整理券"],
    h1: `米津玄師 GHOST 台北大巨蛋周邊：${ykTw.length} 款台幣價格、預購和整理券`,
    lead: `主辦單位大鴻藝術在 12/24 公布了台北場的品項和台幣價格。這篇整理 ${ykTw.length} 款價格、線上預購、整理券申請方法和現場動線，出門前看這篇就夠。`,
    stickers: ["12/26・12/27", "台北大巨蛋", "官方台幣價格", `${ykTw.length} 款`],
    publishedAt: "2026-12-23",
    updatedAt: "2026-12-24",
    og: { kicker: "台北大巨蛋 12/26・27", title: "米津玄師 台北場周邊", lines: [`官方台幣價格 ${ykTw.length} 款一覽`, "預購・整理券・限購 2 件"] },
    tldr: [
      `台北場周邊有 **${ykTw.length} 款，NT$200～3,900**，每款各買 1 件合計 ${ykTotal}。每人每款（顏色、尺寸分開計算）**限購 2 件**。`,
      "**線上預購是 12/24 20:00～12/25 18:00**，只收信用卡，12/26・27 到松山文創園區 2 號倉庫領取。",
      "現場販售是 12/26・27 **11:00～17:30**，在**松山文創園區 3 號倉庫**，要有**整理券**才能進場。預約從 **12/25 10:00** 開始。",
      "**沒有演唱會門票也能買**。現場不提供購物袋，記得自備。",
    ],
    sections: [
      {
        id: "price",
        title: `台北場官方周邊價格（台幣・${ykTw.length} 款）`,
        blocks: [
          { t: "p", text: `價格來自[大鴻藝術 BIG ART 官方 Facebook](${FB}) 12/24 公布的商品圖，不是換算，是**台北場的實際定價**。點選想買的就會自動加總。` },
          { t: "picker", currency: "TWD", items: ykTw.map((g) => ({ name: g.name, note: g.note, price: g.twd })) },
          { t: "card", kind: "point", label: "滿 NT$3,000 送購物袋", text: "線上預購單筆滿 **NT$3,000** 送 SHOPPING BAG NAVY 一個，每個帳號限一個，送完為止。不同訂單不能合併計算。公告的現場注意事項也提到滿額贈品，商品圖寫明「單筆訂單滿 $3,000，不累贈」。" },
        ],
      },
      {
        id: "preorder",
        title: "線上預購：12/25 18:00 截止",
        blocks: [
          {
            t: "table", caption: "米津玄師台北場周邊線上預購",
            head: ["項目", "內容"],
            rows: [
              ["販售時間", "12/24（四）20:00～12/25（五）18:00"],
              ["網站", `[merch.abigart.com/yk2026](${PREORDER})`],
              ["付款", "信用卡（送出訂單後 15 分鐘內付款）"],
              ["限購", "每人每款 2 件（顏色、尺寸分開計算）"],
              ["領取", "12/26・27 11:00～21:00，松山文創園區 2 號倉庫"],
            ],
            note: `數量有限，售完為止。出處：[大鴻藝術 BIG ART 官方 Facebook](${FB})（2026-12-24 貼文）`,
          },
          {
            t: "ul", items: [
              "付款後要到「預購取貨」頁**預約取貨時段**，額滿就要選其他時段。",
              "領取當天，用下單時的資料登入網站，出示取貨 QR CODE。",
              "本人不能到場時，可以在「預購取貨」頁指定代領人，現場會核對代領人的證件。",
              "只能現場領取，不寄送。沒有去領會取消訂單並全額退款，但之後會失去大鴻藝術官網預購的資格。",
              "等候時請用**同一支手機（或電腦）和同一個瀏覽器**，順序才會保留。",
            ],
          },
          { t: "p", text: "線上和現場的庫存是分開的，可能有一邊先賣完。線上沒買到的款式，現場還有機會。" },
        ],
      },
      {
        id: "time",
        title: "現場販售：時間、地點和整理券",
        blocks: [
          {
            t: "table", caption: "米津玄師台北場周邊現場販售",
            head: ["項目", "12/26（六）・12/27（日）"],
            rows: [
              ["地點", "松山文創園區 3 號倉庫"],
              ["販售時間", "11:00～17:30（10:30 整隊）"],
              ["演出後", "20:00～21:00（不需要整理券）"],
              ["付款", "現金、信用卡（美國運通、銀聯不能用）、Apple Pay"],
              ["限購", "每人每款 2 件（顏色、尺寸分開計算）"],
            ],
            note: `為了不影響開演，可能會提前停止排隊。出處：[大鴻藝術 BIG ART 官方 Facebook](${FB})（2026-12-24 貼文）`,
          },
          { t: "h3", text: "整理券有兩種" },
          {
            t: "table", caption: "預約整理券和當日整理券的比較",
            head: ["", "預約整理券", "當日整理券"],
            rows: [
              ["申請", "12/25（五）10:00 起，額滿為止", "12/26・27 當天 11:00 起"],
              ["時段", "11:00～17:30，每 30 分鐘一段，可以選", "不能選，看現場狀況叫號"],
              ["張數", "每人每日 1 張", "入場完可再申請，每人每日最多 2 張"],
              ["入場順序", "優先", "預約的人入場完之後"],
            ],
          },
          { t: "h3", text: "整理券怎麼申請" },
          {
            t: "ul", items: [
              "加入 LINE 官方帳號「**BIG ART NEWS**」（@bigartnews）。",
              "點「申請整理券」，選擇登入方式和日期。預約整理券還要選入場時段。",
              "申請完成後會出現整理券頁面。它是**動態 QR CODE，截圖不能用**，也不能轉讓。",
              "請在預約時段的 **30 分鐘前**到場，現場會依序號整隊。時段開始後才到，會排到隊伍最後面。",
            ],
          },
          { t: "card", kind: "caution", label: "預購取貨和現場購買是分開的", text: "領預購商品要預約「取貨時段」，現場購買要申請「整理券」。兩個都要去的人，兩個都要另外預約。" },
        ],
      },
      {
        id: "howto",
        title: "台北和日本的價格比一比",
        blocks: [
          { t: "p", text: "日本欄是日本官方網路商店的含稅定價。考慮請朋友從日本帶，可以先看這張表。" },
          { t: "table", caption: "台北與日本的價格比較", head: ["品項", "台北", "日本"], rows: ykTw.map((g) => [g.name, `NT$${g.twd.toLocaleString("en-US")}`, `{¥${g.jpy}}`]), note: "台幣換算：{rate}（{rateDate} 匯率，不含運費與手續費）。" },
          { t: "p", text: "日本巡演另外有 CANDY COLOR 扭蛋，不在台北場的商品圖裡。" },
          { t: "h3", text: "沒買到的時候：日本官網" },
          {
            t: "ul", items: [
              "日本官方網路商店 12/24 台灣時間 18:00 起販售，數量有限、售完為止，**只寄日本地址**。",
              `GHOST WORLD TOUR TEE 的[官方公告](${TEE})寫明每人限購 3 件，付款後約 2～4 週才陸續寄出，日本國內運費 {¥900}。`,
              `[官方說明](${TENSO})介紹的海外購買方法，是先註冊轉運服務 tenso.com，再把它給你的日本地址填成收件地址。國際運費要另外付，也需要驗證身分。`,
            ],
          },
          { t: "cta", title: "排隊前，先把清單存在手機", text: "周邊的中文清單已經做好。點一下就能標「想買」「已入手」，買到哪裡一眼就看懂。清單上的價格是日本的日圓定價，台幣價格請看這篇。", href: TW_LIST_PATH, label: "打開中文周邊清單" },
        ],
      },
      {
        id: "day",
        title: "當天動線：先驗證、再排周邊",
        blocks: [
          { t: "p", text: "全場實名制，驗證從早上 10:00 就開始。大巨蛋和松山文創園區相鄰，建議把兩件事排在一起。" },
          {
            t: "timeline", items: [
              { date: "10:00", text: "大巨蛋開放**實名制驗證**。本國籍帶身分證、駕照或健保卡正本，外國籍帶護照正本。" },
              { date: "10:30", text: "松山文創園區 3 號倉庫開始**周邊整隊**。", hot: true },
              { date: "11:00", text: "周邊開賣（要有整理券），預購領取同時開始，領到 21:00。", hot: true },
              { date: "15:00", text: "大巨蛋開放入場。要過金屬探測和驗包，留時間給安檢。" },
              { date: "17:30", text: "周邊暫停販售。" },
              { date: "18:00", text: "開演。" },
              { date: "20:00～21:00", text: "周邊重新販售，這個時段不需要整理券。白天賣完的品項不一定會補。" },
            ],
          },
          { t: "p", text: "主辦單位還提供捷運補貼：從**國父紀念館站**出站的觀眾，進場後拿同一張悠遊卡到館內驗票機感應，可折抵 20 元。" },
        ],
      },
      {
        id: "rule",
        title: "包包尺寸和不能帶的東西",
        blocks: [
          {
            t: "ul", items: [
              "包包、行李箱**任一單邊不超過 45cm，三邊加總不超過 90cm**。官方周邊不在限制內。",
              "現場**不提供寄物**。大巨蛋 B1 有置物櫃但只有 60 格，尺寸和價格看[台北大巨蛋攻略](/blog/tw/taipei-dome-guide#locker)。",
              "**螢光棒、手燈都不能帶**。超過 A4 的應援板、LED 燈牌也不行。",
              "罐裝、玻璃瓶飲料和食物不能帶，瓶裝水可以。",
              "長柄雨傘、自拍棒、腳架、GoPro、智慧眼鏡都在禁止清單上。",
              "開演前到結束後，**全程禁止拍照、錄影、錄音**。",
            ],
          },
          { t: "p", text: "違禁品會被直接沒收丟棄，不會保管。買完周邊先整理一次包包，再去排安檢會比較順。" },
        ],
      },
    ],
    faqs: [
      { q: "米津玄師台北場的周邊價格是多少？", a: `主辦單位 12/24 公布的台幣價格是 NT$200（貼紙）到 NT$3,900（夾克），共 ${ykTw.length} 款。每款各買 1 件合計 ${ykTotal}。` },
      { q: "台北場的周邊可以預購嗎？", a: "可以。12/24 20:00 到 12/25 18:00 在 merch.abigart.com/yk2026 下單，只收信用卡，預約時段後於 12/26、12/27 到松山文創園區 2 號倉庫領取。" },
      { q: "現場幾點開始賣？需要整理券嗎？", a: "12/26、12/27 都是 11:00～17:30，需要整理券。預約整理券從 12/25 10:00 起在 LINE 官方帳號「BIG ART NEWS」申請，當日整理券是活動當天 11:00 起。20:00～21:00 的販售不需要整理券。" },
      { q: "沒有演唱會門票也能買周邊嗎？", a: "可以。主辦單位的公告寫明，沒有門票的人也能線上預購，也能申請整理券進場選購。" },
      { q: "一個人可以買幾件？怎麼付款？", a: "線上和現場都是每人每款 2 件，顏色、尺寸分開計算。線上只收信用卡，現場可以用現金、信用卡（美國運通、銀聯除外）和 Apple Pay。" },
      { q: "可以帶螢光棒進場嗎？", a: "不行。主辦單位的禁止清單上寫明螢光棒、手燈不得攜帶。" },
    ],
    sources: [
      { href: FB, label: "大鴻藝術 BIG ART 官方 Facebook「行前提醒」（2026-12-22）、周邊品項・價格與整理券公告（2026-12-24）" },
      { href: BIGART, label: "KENSHI YONEZU 2026-2027 WORLD TOUR / GHOST 台北場官網" },
      { href: "https://reissuerecords.net/goods/", label: "REISSUE RECORDS「GOODS / GHOST」（日文・官方品項與定價）" },
      { href: TEE, label: "KENSHI YONEZU ONLINE STORE「GHOST WORLD TOUR TEE」公告（日文）" },
      { href: TENSO, label: "KENSHI YONEZU ONLINE STORE 給海外顧客的說明（日文）" },
    ],
    events: ["2026-12-26", "2026-12-27"].map((d) => ({
      name: "米津玄師 GHOST 台北大巨蛋", performer: "米津玄師", start: `${d}T18:00:00+08:00`, door: `${d}T15:00:00+08:00`, venue: "臺北大巨蛋", city: "台北市", country: "TW", url: BIGART,
    })),
    related: ["taipei-dome-guide", "yoasobi-super-planet-taipei-goods"],
  },
  {
    region: "tw",
    slug: "yoasobi-super-planet-taipei-goods",
    kind: "live",
    cluster: "yoasobi-super-planet",
    theme: "yoasobi",
    title: "YOASOBI 演唱會周邊 2027 台北大巨蛋｜超惑星官方台幣價格一覽",
    description: `YOASOBI 超惑星 台北大巨蛋 1/9・10 官方周邊 ${yoTw.length} 款的台幣定價一覽。預購已在 12/12 截止，12/28 起陸續出貨。附日本定價比較、台灣沒有的品項、還沒公布的現場販售資訊。`,
    keywords: ["yoasobi 周邊 預購", "yoasobi 演唱會周邊", "yoasobi 超惑星 周邊", "yoasobi 台北 周邊 價格", "yoasobi 大巨蛋 2027"],
    h1: "YOASOBI 超惑星 台北場周邊：官方台幣價格、預購和現場販售現況",
    lead: `官方公布的台北場周邊有 ${yoTw.length} 款，從 NT$200 的小卡到 NT$6,500 的雙面飛行外套。預購已經結束，這篇整理價格，以及現在還能做的準備。`,
    stickers: ["2027/1/9・1/10", "台北大巨蛋", "官方台幣價格", `${yoTw.length} 款`],
    publishedAt: "2026-12-23",
    og: { kicker: "台北大巨蛋 2027/1/9・10", title: "YOASOBI 超惑星 周邊價格", lines: [`官方台幣定價 ${yoTw.length} 款一覽`, "預購・現場販售現況"] },
    tldr: [
      `台北場官方周邊 **${yoTw.length} 款，NT$200～6,500**，每款各買 1 件合計 NT$${yoTw.reduce((a, p) => a + p.twd!, 0).toLocaleString("en-US")}。`,
      "官方預購是 **12/9 12:00～12/12 23:59，已經截止**，預計 12/28 起陸續出貨。",
      "現場販售的時間、地點、剩下哪些品項**還沒公布**（12/23 查證）。",
    ],
    sections: [
      {
        id: "price",
        title: "台北場官方周邊價格（台幣）",
        blocks: [
          { t: "p", text: `價格來自 [YOASOBI 官方 X](${YO_X}) 公布的台北場商品圖，不是換算，是**台灣的實際定價**。點選想買的就會自動加總。` },
          { t: "picker", currency: "TWD", items: yoTw.map((p) => ({ name: p.zh, note: { "SUPER PLANET Tee": "Navy / White，M・L・XL", "Kira Kira Tee": "White / Brown，M・L・XL", "Aliens Tee": "White / Blue，M・L・XL", "Long Sleeve Border Tee": "White×Gray / Black×Gray，M・L・XL", "SUPER PLANET Hoodie": "Black / Gray，M・L・XL", "Jersey Jacket": "M・L", "Jersey Pants": "M・L", "Reversible Bomber Jacket": "M・L", "Alien Keyring": "Blue / Pink" }[p.en], price: p.twd! })) },
          { t: "card", kind: "point", label: "亞洲新色", text: "T恤、長袖和帽T 這 5 款，台北場的商品圖標了「NEW Color」：SUPER PLANET T恤的 White、Kira Kira 的 Brown、Aliens 的 Blue、長袖的 Black×Gray、帽T 的 Gray。" },
        ],
      },
      {
        id: "compare",
        title: "和日本定價比，差多少？",
        blocks: [
          { t: "p", text: "考慮請朋友從日本帶，可以先看這張表。日本欄是官方網路商店的含稅定價。" },
          { t: "table", caption: "台北與日本的價格比較", head: ["品項", "台北", "日本"], rows: yoTw.map((p) => [p.zh, `NT$${p.twd!.toLocaleString("en-US")}`, `{¥${p.jpy}}`]), note: "台幣換算：{rate}（{rateDate} 匯率，不含運費與手續費）。" },
          { t: "p", text: `日本公演另外還有毛巾、耳罩、睡衣、保溫杯、海報等品項，不在台北場的商品圖裡。會不會在現場追加，官方沒有說明。日本版的完整 ${LIVE_LISTS.yoasobi.items.length} 款可以在下面的清單看到。` },
          { t: "cta", title: "超惑星周邊，用清單管理", text: "整理好的超惑星周邊清單，打開就能看，介面是中文。品名是日文，價格是日本定價。買到的打勾，就不會重複買。", href: yoList, label: "打開超惑星周邊清單" },
        ],
      },
      {
        id: "status",
        title: "預購和現場販售現況",
        blocks: [
          {
            t: "timeline", items: [
              { date: "12/9 12:00", text: "官方預購開始。" },
              { date: "12/12 23:59", text: "官方預購截止。" },
              { date: "12/28 起", text: "預購商品預計陸續出貨。", hot: true },
              { date: "2027/1/9・1/10", text: "台北大巨蛋公演。現場販售資訊未公布。", hot: true },
            ],
          },
          { t: "p", text: "日本場的做法可以參考，但**不代表台北也一樣**：東京巨蛋是 10:00 開賣，13:00 前需要事先登記的整理券，之後可以自由購買，賣到演出結束後約 1 小時。每筆結帳小卡限 20 件，大部分品項限 3 件。" },
          { t: "card", kind: "caution", label: "小心", text: "預購截止後出現的「代購」「加開預購」，先確認是不是 YOASOBI 官方 X 或主辦單位貼出的連結。" },
        ],
      },
      {
        id: "venue",
        title: "去大巨蛋之前",
        blocks: [
          { t: "p", text: "捷運板南線**國父紀念館站 4 號或 5 號出口**最近。置物櫃、接駁車、安檢等細節，整理在[台北大巨蛋攻略](/blog/tw/taipei-dome-guide)。" },
          { t: "p", text: "包包尺寸和禁帶物品由各場主辦單位決定。YOASOBI 台北場的入場須知公布後，請以那份為準，不要直接套用其他演唱會的規定。" },
        ],
      },
    ],
    faqs: [
      { q: "YOASOBI 台北場周邊還能預購嗎？", a: "官方預購已在 2026/12/12 23:59 截止。12/23 查證時，沒有看到再次開放預購的官方公告。" },
      { q: "現場會賣周邊嗎？", a: "現場販售的時間、地點和品項還沒公布。請留意 YOASOBI 官方 X 和主辦單位的公告。" },
      { q: "最便宜和最貴的周邊是什麼？", a: "台北場最便宜的是 NT$200 的隨機小卡，最貴的是 NT$6,500 的雙面飛行外套。" },
      { q: "YOASOBI 台北演唱會是哪一天？", a: "2027 年 1 月 9 日（六）和 1 月 10 日（日），地點在台北大巨蛋。" },
    ],
    sources: [
      { href: YO_X, label: "YOASOBI 官方 X「台北場演唱會周邊商品」（2026-12-08）" },
      { href: YO_SITE, label: "YOASOBI「超惑星」官方特設網站（日文）" },
      { href: "https://yoasobi-onlinestore.com/s/n135ec/", label: "YOASOBI Online Store（日文・日本定價）" },
      { href: "https://www.businessweekly.com.tw/style/blog/3022368", label: "商業周刊（公演日期與預購的報導）" },
    ],
    events: ["2027-01-09", "2027-01-10"].map((d) => ({ name: "YOASOBI 11-CITY ASIA-OCEANIA TOUR 2026-2027 超惑星 台北", performer: "YOASOBI", start: d, venue: "臺北大巨蛋", city: "台北市", country: "TW", url: YO_X })),
    related: ["taipei-dome-guide", "yonezu-ghost-taipei-goods"],
  },
  {
    region: "tw",
    slug: "taipei-dome-guide",
    kind: "venue",
    title: "台北大巨蛋演唱會攻略｜捷運出口・置物櫃・接駁車・樓層座位",
    description: "台北大巨蛋看演唱會前要知道的事：國父紀念館站 4・5 號出口、B1 置物櫃 60 格的尺寸與價格、6 條免費接駁車、計程車上車處、禁帶物品、B2～L5 樓層怎麼看。依場館官方資訊整理。",
    keywords: ["大巨蛋 座位", "大巨蛋 置物櫃", "大巨蛋 捷運 幾號出口", "大巨蛋 接駁車", "大巨蛋 演唱會 攻略", "大巨蛋 座位圖"],
    h1: "台北大巨蛋攻略：捷運、置物櫃、接駁車和座位樓層",
    lead: "4 萬人規模的室內巨蛋，差一個出口就會多走不少路。第一次去也能照著走，重點都依場館和主辦單位的公告整理。",
    stickers: ["國父紀念館站 4・5 號出口", "置物櫃 60 格", "免費接駁車"],
    publishedAt: "2026-12-23",
    og: { kicker: "場館攻略", title: "台北大巨蛋演唱會攻略", lines: ["捷運出口・置物櫃・接駁車", "B2～L5 樓層怎麼看"] },
    tldr: [
      "最近的是捷運板南線**國父紀念館站 4 號和 5 號出口**。",
      "場館置物櫃在 **B1 的 Gate 2、3、4 旁邊，總共只有 60 格**，大行李先放車站或飯店。",
      "活動當天有**免費接駁車**，活動開始前 2 小時到結束後 1 小時，6 條路線全部行駛。",
    ],
    sections: [
      {
        id: "basic",
        title: "基本資訊",
        blocks: [
          {
            t: "table", caption: "台北大巨蛋基本資訊", head: ["項目", "內容"],
            rows: [
              ["地址", "台北市忠孝東路四段 515 號"],
              ["最近車站", "捷運板南線 國父紀念館站 4・5 號出口"],
              ["規模", "可容納 4 萬座席（園區整體規劃的說明，演唱會座位數依舞台配置不同）"],
              ["置物櫃", "B1 Gate 2、3、4 入口旁，共 60 格"],
              ["輪椅租借", "有，到現場洽詢工作人員"],
              ["哺集乳室", "B1（一壘側、中外野廊道）"],
              ["電話", "02-2722-8811"],
            ],
            note: `出處：[臺北大巨蛋官網](${DOME_TRAFFIC})、[常見問題](${DOME_FAQ})（2026-12-23 查證）`,
          },
        ],
      },
      {
        id: "access",
        title: "怎麼去：捷運、公車、接駁車",
        blocks: [
          { t: "h3", text: "捷運" },
          { t: "p", text: "4 號、5 號出口都在園區西南側，出站就到。官網也把**市政府站**列為服務範圍，散場時國父紀念館站人太多，可以考慮往市政府站走。" },
          { t: "h3", text: "免費接駁車" },
          {
            t: "table", caption: "接駁車路線", head: ["時段", "路線"],
            rows: [
              ["平日（約 11:30～21:00）", "松山車站線、臺北 101／世貿線、松山機場線、捷運忠孝復興線"],
              ["活動期間加開", "水源市場線、臺北車站線"],
            ],
            note: "活動開始前 2 小時到結束後 1 小時，6 條路線全線行駛。停靠區在忠孝東路側和光復南路側。",
          },
          { t: "p", text: "要換紅線或綠線的人，散場搭接駁車可以避開國父紀念館站的人潮。" },
          { t: "h3", text: "計程車和開車" },
          { t: "p", text: "計程車排班區在**辦公棟 B1F** 和**商場棟 B3F**。周邊道路多半是紅線，下車請到光復南路側的臨停區。停車場即時車位可以在官網首頁看，但活動日很快就滿。" },
        ],
      },
      {
        id: "locker",
        title: "置物櫃：尺寸、價格、滿了怎麼辦",
        blocks: [
          {
            t: "table", caption: "大巨蛋置物櫃", head: ["尺寸", "高×寬×深", "價格", "數量"],
            rows: [
              ["小型（20 吋以下登機箱）", "42×42×58cm", "NT$40／3 小時", "40 格"],
              ["大型（29 吋以下行李箱）", "84×42×58cm", "NT$60／3 小時", "20 格"],
            ],
          },
          { t: "p", text: "60 格要分給幾萬人用，**當天不要指望有空位**。官網也建議利用鄰近捷運站和松山文創園區的置物櫃。從外縣市來的話，先寄放在飯店或台北車站最穩。" },
          { t: "p", text: "以下午 2 點放到晚上 10 點、共 8 小時來算，每 3 小時計一次的話是 3 次，小型約 NT$120、大型約 NT$180。" },
        ],
      },
      {
        id: "seat",
        title: "座位樓層怎麼看：B2、L1～L5",
        blocks: [
          { t: "p", text: "票上的區號開頭數字就是樓層。以米津玄師 GHOST 台北場公布的票區為例：" },
          {
            t: "table", caption: "樓層與區號（米津玄師場的例子）", head: ["樓層", "區號", "說明"],
            rows: [
              ["B2 平面", "A～D 區", "搖滾區。地面是平的，前面的人高就會擋到"],
              ["L1", "102～124", "107～119 是中段"],
              ["L2", "201～225", "207～219 是中段"],
              ["L3", "301～304、314～317", "這場只列出這兩段"],
              ["L4", "401～417", "404～414 是中段"],
              ["L5", "503～515", "最高層，506～512 是中段"],
            ],
            note: `出處：[米津玄師台北場官網](${BIGART})的票區。舞台位置和開放區域每場不同，請以你那場的座位圖為準。`,
          },
          { t: "p", text: "以我們的估計，L4、L5 想看清楚表情，準備 8～10 倍的望遠鏡比較安心。這是編輯部的建議，不是場館的官方資訊。" },
        ],
      },
      {
        id: "rule",
        title: "不能帶的東西和安檢",
        blocks: [
          { t: "p", text: `[場館使用規範](${DOME_RULE})列出的禁帶物品，加上主辦單位各自的規定，兩邊都要看。` },
          {
            t: "ul", items: [
              "場館共通：刀具、易燃物、超過 90cm 的棍棒（手杖、導盲杖除外）、哨子和擴音器、雷射筆、煙火。",
              "全面禁菸，電子菸和加熱菸也不行，也不能嚼檳榔和口香糖。",
              "海報、布條要先經主辦單位同意，只能手持，不能擋到別人。",
            ],
          },
          { t: "card", kind: "caution", label: "包包尺寸每場不同", text: "場館沒有統一規定。米津玄師場是**單邊 45cm 以內、三邊加總 90cm 以內**，連螢光棒都不能帶；其他演唱會的標準可能更嚴或更寬。一定要看你那場的入場須知。" },
        ],
      },
      {
        id: "next",
        title: "接下來的日本藝人公演",
        blocks: [
          {
            t: "table", caption: "大巨蛋近期的日本藝人公演", head: ["日期", "公演", "周邊"],
            rows: [
              ["2026/12/26・27", "米津玄師 GHOST", "[20 款台幣價格・整理券](/blog/tw/yonezu-ghost-taipei-goods)"],
              ["2027/1/9・10", "YOASOBI 超惑星", "[官方台幣價格](/blog/tw/yoasobi-super-planet-taipei-goods)"],
            ],
          },
          { t: "cta", title: "周邊清單，出發前先做好", text: "想買的先勾起來，總共要花多少馬上知道。買到的打勾，排隊時不慌。", href: "/mochico/tw", label: "看看 Mochico 怎麼用" },
        ],
      },
    ],
    faqs: [
      { q: "台北大巨蛋要從捷運幾號出口出來？", a: "捷運板南線國父紀念館站的 4 號或 5 號出口，都在園區西南側。" },
      { q: "大巨蛋有置物櫃嗎？多少錢？", a: "有，在 B1 的 Gate 2、3、4 入口旁，共 60 格。小型 3 小時 NT$40，大型 3 小時 NT$60。" },
      { q: "散場後有接駁車嗎？", a: "有。活動結束後 1 小時內，6 條免費接駁路線都會行駛，班次依現場人潮調整。" },
      { q: "大巨蛋可以帶水嗎？", a: "依主辦單位規定。米津玄師場可以帶瓶裝水，罐裝和玻璃瓶不行。其他場次請看各自的入場須知。" },
      { q: "可以帶行李箱進場嗎？", a: "看主辦單位的尺寸規定。登機箱通常會超過，建議先放車站或飯店。" },
    ],
    sources: [
      { href: DOME_TRAFFIC, label: "臺北大巨蛋官網「交通資訊」" },
      { href: DOME_FAQ, label: "臺北大巨蛋官網「常見問題」" },
      { href: DOME_RULE, label: "臺北大巨蛋「體育館使用規範」" },
      { href: BIGART, label: "米津玄師 GHOST 台北場官網（票區）" },
      { href: FB, label: "大鴻藝術 BIG ART 官方 Facebook（米津玄師場行前提醒）" },
    ],
    place: { name: "臺北大巨蛋 Taipei Dome", street: "忠孝東路四段515號", city: "台北市", country: "TW", url: "https://www.taipeidome.com.tw/" },
    related: ["yonezu-ghost-taipei-goods", "yoasobi-super-planet-taipei-goods"],
  },
];
