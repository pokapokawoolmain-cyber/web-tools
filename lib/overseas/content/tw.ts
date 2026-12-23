// 繁體中文（台灣）的文章。查證日 2026-12-23。主辦單位公告有更新時，改這裡並補 updatedAt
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

const yoList = `${LIVE_LISTS.yoasobi.listUrl}?lang=zh-tw`;
const yoTw = YO_PRICES.filter((p) => p.twd);

export const TW_POSTS: OverseasPost[] = [
  {
    region: "tw",
    slug: "yonezu-ghost-taipei-goods",
    kind: "live",
    cluster: "yonezu-ghost",
    title: "米津玄師演唱會周邊 2026 台北大巨蛋｜販售時間・地點・21 款價格",
    description: "米津玄師 GHOST 台北大巨蛋 12/26・27 周邊攻略。現場販售 11:00～17:30，地點在松山文創園區 3 號倉庫。附官方 21 款日圓定價與台幣換算、日本官網 12/24 開賣的 WORLD TOUR T恤、包包尺寸限制。",
    keywords: ["米津玄師演唱會周邊", "米津玄師 周邊 台北", "米津玄師 大巨蛋 周邊", "米津玄師 GHOST 周邊", "米津玄師 周邊 預購", "米津玄師 演唱會週邊 價格"],
    h1: "米津玄師 GHOST 台北大巨蛋周邊攻略：幾點賣、在哪裡排、21 款多少錢",
    lead: "12/26（六）・12/27（日）的台北場，周邊不是在大巨蛋裡面賣，而是在松山文創園區的倉庫。時間、動線、日本官方定價，出門前看這篇就夠。",
    stickers: ["12/26・12/27", "台北大巨蛋", "11:00 開賣", "官方 21 款"],
    publishedAt: "2026-12-23",
    og: { kicker: "台北大巨蛋 12/26・27", title: "米津玄師 台北場周邊", lines: ["11:00 開賣，松山文創園區 3 號倉庫", "官方 21 款價格・台幣換算"] },
    tldr: [
      "現場販售兩天都是 **10:30 整隊、11:00～17:30**，地點是**松山文創園區 3 號倉庫**（預購領取在 2 號倉庫）。",
      "**線上預購是 12/24 20:00～12/25 18:00**。想在現場買，也要先拿**整理券**（12/25 10:00 起可事前預約）。",
      "台北場的品項和台幣價格，主辦單位 **12/24 19:00** 公布。這篇先列日本官方 21 款的日圓定價和台幣換算。",
      "**隨身包任一邊不能超過 45cm、三邊加總不能超過 90cm**，現場不提供寄物。",
    ],
    sections: [
      {
        id: "time",
        title: "周邊販售時間和地點",
        blocks: [
          { t: "p", text: "主辦單位大鴻藝術 BIG ART 在 12/22 公布了時間和地點，12/23 晚上又公布了線上預購和整理券的時間。" },
          {
            t: "table", caption: "米津玄師台北場周邊販售時間",
            head: ["項目", "12/26（六）", "12/27（日）"],
            rows: [
              ["整隊", "10:30", "10:30"],
              ["販售・預購領取", "11:00～17:30", "11:00～17:30"],
              ["演出後", "20:00～21:00 重新販售", "20:00～21:00 重新販售"],
              ["現場販售地點", "松山文創園區 3 號倉庫", "松山文創園區 3 號倉庫"],
              ["預購領取地點", "松山文創園區 2 號倉庫", "松山文創園區 2 號倉庫"],
            ],
            note: `開演前 30 分鐘左右會暫停販售，暫停期間仍可領取預購周邊。實際時間以現場公告為準。出處：[大鴻藝術 BIG ART 官方 Facebook](${FB})（2026-12-22 貼文）`,
          },
          { t: "h3", text: "線上預購和整理券" },
          {
            t: "table", caption: "線上預購與整理券時間（台灣時間）",
            head: ["項目", "時間"],
            rows: [
              ["品項・價格公布", "12/24（四）19:00"],
              ["線上預購", "12/24（四）20:00～12/25（五）18:00"],
              ["整理券：預購場領", "買完就能預約"],
              ["整理券：現場購買（事前預約）", "12/25（五）10:00 起"],
              ["整理券：現場購買（當日申請）", "12/26・27 當天 11:00 起"],
            ],
            note: `預購網站是 [merch.abigart.com/yk2026](${PREORDER})。預購的商品要先預約「預購場領」時段，再到現場領。出處：[大鴻藝術 BIG ART 官方 Facebook](${FB})（2026-12-23 貼文）`,
          },
          { t: "card", kind: "caution", label: "還沒公布的事", text: `**品項、台幣價格、限購數量、付款方式**，12/23 晚上為止都還沒公布，品項和價格會在 12/24 19:00 公開。看到自稱可以代為預購的連結，先回 [BIG ART 官方 Facebook](${FB}) 或 [台北場官網](${BIGART}) 對一次。` },
        ],
      },
      {
        id: "price",
        title: "官方 21 款周邊價格（日圓定價＋台幣換算）",
        blocks: [
          { t: "p", text: "下面是日本巡演的官方品項和含稅定價。台北場不一定每款都有，價格也可能不同，請當成抓預算的參考。點選想買的，下面會自動加總。" },
          { t: "picker", currency: "JPY", items: TW_TEMPLATE.items.map((it) => ({ name: it.name, note: it.note, price: it.price ?? 0 })) },
          { t: "card", kind: "point", label: "確定會在世界巡演賣的", text: "21 款裡面，官方明寫「在世界巡演會場販售」的是 **GHOST WORLD TOUR TEE**，黑色，M・L・XL，定價 {¥5500}。這件在日本國內巡演沒有賣過。其他品項會不會來台北，官方沒有說明。" },
          { t: "cta", title: "排隊前，先把清單存在手機", text: "21 款的中文清單已經做好。點一下就能標「想買」「已入手」，買到哪裡、還差多少錢，排隊時一眼就看懂。", href: TW_LIST_PATH, label: "打開中文周邊清單" },
        ],
      },
      {
        id: "howto",
        title: "周邊怎麼買：現場和日本官網比一比",
        blocks: [
          {
            t: "table", caption: "購買方式比較",
            head: ["方式", "時間", "重點"],
            rows: [
              ["台北現場", "12/26・27 11:00 起", "要先拿整理券，台幣價格 12/24 19:00 公布"],
              ["台北線上預購", "12/24 20:00～12/25 18:00", "先預約時段，到松山文創園區 2 號倉庫領取"],
              ["日本官方網路商店", "12/24（四）台灣時間 18:00 起", "只寄日本地址，數量有限、售完為止"],
            ],
          },
          { t: "h3", text: "從日本官網買 WORLD TOUR T恤" },
          {
            t: "ul", items: [
              `[官方公告](${TEE})寫明：{¥5500}、每人限購 3 件（不同尺寸合併計算）。`,
              "付款後約 2～4 週才陸續寄出，所以**趕不上台北場**，適合當成沒買到時的備案。",
              "日本國內運費一律 {¥900}。",
              `官方網路商店不直接寄海外。[官方說明](${TENSO})介紹的方法是先註冊轉運服務 tenso.com，再把它給你的日本地址填成收件地址；國際運費要另外付，也需要驗證身分。`,
            ],
          },
          { t: "card", kind: "memo", label: "免費購物袋", text: "日本官方網路商店不含運費單筆滿 {¥10000}，會送購物袋，送完為止。台北現場有沒有這個活動，沒有公告。" },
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
              { date: "11:00", text: "周邊開賣，預購領取同時開始。", hot: true },
              { date: "15:00", text: "大巨蛋開放入場。要過金屬探測和驗包，留時間給安檢。" },
              { date: "17:30", text: "周邊暫停販售。" },
              { date: "18:00", text: "開演。" },
              { date: "20:00～21:00", text: "周邊重新販售。白天賣完的品項不一定會補。" },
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
      { q: "米津玄師台北場的周邊幾點開始賣？", a: "12/26、12/27 都是 10:30 整隊、11:00 開賣，賣到 17:30。20:00～21:00 會重新販售。實際時間以現場公告為準。" },
      { q: "沒有演唱會門票也能買周邊嗎？", a: "主辦單位的公告沒有寫是否需要門票，但寫明現場購買要先拿整理券。販售地點在大巨蛋外面的松山文創園區。" },
      { q: "台北場的周邊可以預購嗎？", a: "可以。12/24 20:00 到 12/25 18:00 在主辦單位的預購網站（merch.abigart.com/yk2026）下單，預約時段後於 12/26、12/27 到松山文創園區 2 號倉庫領取。" },
      { q: "台北場的周邊價格是多少？", a: "台幣價格由主辦單位在 12/24 19:00 公布。日本官方定價是最便宜 ¥700、最貴 ¥15,000，21 款各買 1 件合計 {¥107800}。" },
      { q: "可以帶螢光棒進場嗎？", a: "不行。主辦單位的禁止清單上寫明螢光棒、手燈不得攜帶。" },
    ],
    sources: [
      { href: FB, label: "大鴻藝術 BIG ART 官方 Facebook「行前提醒」（2026-12-22）、「周邊商品線上預購預告」（2026-12-23）" },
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
              ["2026/12/26・27", "米津玄師 GHOST", "[販售時間・21 款價格](/blog/tw/yonezu-ghost-taipei-goods)"],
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
