// English articles. Facts checked on 2026-12-23. When a promoter posts an update, edit here and add updatedAt
import { SG_LIST_PATH } from "@/lib/mochico/fan-sg";
import { SG_GOODS } from "@/lib/mochico/templates-sg";
import { LIVE_LISTS } from "@/app/blog/_components/oshi/live-lists";
import type { OverseasPost } from "../types";
import { YO_PRICES } from "../yoasobi-prices";
import { yonezuItems } from "./yonezu-items";

const TOUR = "https://reissuerecords.net/2026/10/22/kenshi-yonezu-2026-2027-world-tour-ghost/";
const GOODS = "https://reissuerecords.net/goods/";
const TEE = "https://shop.kenshiyonezu.jp/blogs/news/20261222-2";
const TENSO = "https://shop.kenshiyonezu.jp/blogs/news/%E3%81%8A%E7%9F%A5%E3%82%89%E3%81%9B";
const BIGART = "https://www.facebook.com/bigart.tw";
const CTS = "https://news.cts.com.tw/cts/entertain/202612/202612273116328.html";
const YK_SHOP = "https://shop.kenshiyonezu.jp/";
const TM_YONEZU = "https://ticketmaster.sg/activity/detail/27sg_kenshiyonezu";
const SOZO = "https://yoasobi.sozolive.asia/";
const SHOP = "https://shop.sozo.sg/yoasobi-singapore2027";
const COE = "https://www.thekallang.com.sg/content/dam/tkg/files/coe/conditions-of-entry";
const COE_NS = `${COE}/TKG112025ConditionsofEntryNationalStadium.pdf`;
const COE_SIS = `${COE}/TKG112025ConditionsofEntrySingaporeIndoorStadium.pdf`;
const KALLANG = "https://www.thekallang.com.sg/en/plan-your-visit";

const sg = YO_PRICES.filter((p) => p.sgd);
/** Singapore-only lines on top of the shared items [name, online, on-site, note] */
const SG_ONLY: [string, number, number, string][] = [
  ["Super Planet Shirt", 75, 79, "Singapore exclusive, Merlion design, M / L / XL"],
  ["YOASOBI Squishy", 29, 35, "Blue / Pink"],
];
const SG_NOTES: Record<string, string> = {
  "Face Towel": "Two designs, price per towel", "Trading Cards (random)": "Pack of 2 random cards, 32 designs", "Alien Keyring": "Blue / Pink", "SUPER PLANET Tee": "White / Navy", "Kira Kira Tee": "White / Brown",
  "Aliens Tee": "White / Blue", "Long Sleeve Border Tee": "White x Grey / Black x Grey", "SUPER PLANET Hoodie": "Black / Grey", Poster: "B2 size", "Sticker Set": "11 pieces",
};

export const EN_POSTS: OverseasPost[] = [
  {
    region: "en",
    slug: "kenshi-yonezu-ghost-world-tour-merch",
    updatedAt: "2026-12-28",
    kind: "live",
    cluster: "yonezu-ghost",
    title: "Kenshi Yonezu GHOST World Tour Merch 2026-27: Prices and Dates",
    description: "All 21 official Kenshi Yonezu GHOST merch items with yen prices and US dollar estimates, the 15 world tour dates, how to buy the GHOST World Tour Tee online from overseas, and what Taipei charged at the venue.",
    keywords: ["kenshi yonezu merch", "kenshi yonezu ghost merch", "kenshi yonezu tour merch", "kenshi yonezu merch 2026", "kenshi yonezu tour dates", "kenshi yonezu singapore merch"],
    h1: "Kenshi Yonezu GHOST world tour merch: prices, dates and how to buy",
    lead: "The world tour opened in Taipei on December 26 and 27, with ten more cities to come, and the official merch page is only in Japanese. Here is the full list in English, with dollar estimates you can add up yourself.",
    stickers: ["11 cities", "15 shows", "21 items", "USD estimates"],
    publishedAt: "2026-12-23",
    og: { kicker: "World Tour 2026-2027", title: "Kenshi Yonezu GHOST merch guide", lines: ["All 21 official items with prices", "Tour dates and how to buy"] },
    tldr: [
      "There are **21 official items from ¥700 to ¥15,000**. One of each comes to {¥107800}.",
      "**The Taipei shows are over, and merch sales there have ended.** The venue sold 20 items from NT$200 to NT$3,900. The GHOST WORLD TOUR TEE was NT$1,450 there and is {¥5500} in Japan.",
      "The tee went on sale at the official Japanese online store on December 24 and is sold **while stock lasts**. All sizes were still available on December 28. The store ships within Japan only, so you'll need a forwarding service.",
    ],
    sections: [
      {
        id: "dates",
        title: "Tour dates and official ticket pages",
        blocks: [
          {
            t: "table", caption: "Kenshi Yonezu GHOST world tour dates", head: ["Date", "Show", "Tickets"],
            rows: [
              ["Dec\u00a026-27", "**Taipei** Taipei Dome", "Finished"],
              ["Jan 14, 16, 17", "**Seoul (Incheon)** INSPIRE Arena", "[NOL](https://world.nol.com/en/ticket/products/26015024)"],
              ["Jan\u00a029-30", "**Singapore** Singapore Indoor Stadium", `[Ticketmaster](${TM_YONEZU})`],
              ["Feb\u00a04", "**Oakland** Oakland Arena", "[Ticketmaster](https://www.ticketmaster.com/kenshi-yonezu-20262027-world-tour-ghost-oakland-california-02-04-2027/event/1C006546DA0E4865)"],
              ["Feb\u00a06", "**Los Angeles (Inglewood)** The Kia Forum", "[Ticketmaster](https://www.ticketmaster.com/kenshi-yonezu-20262027-world-tour-ghost-inglewood-california-02-06-2027/event/0900653B09D0F7B1)"],
              ["Feb\u00a09", "**Mexico City** Sports Palace", "[OCESA](https://www.ocesa.com.mx/todos-los-eventos/kenshi-yonezu-boletos-ae1511852)"],
              ["Feb\u00a012", "**Newark (New York area)** Prudential Center", "[Ticketmaster](https://www.ticketmaster.com/kenshi-yonezu-20262027-world-tour-ghost-newark-new-jersey-02-12-2027/event/02006549CBC3C94A)"],
              ["Feb\u00a014", "**Toronto** Scotiabank Arena", "[Ticketmaster](https://www.ticketmaster.ca/kenshi-yonezu-20262027-world-tour-ghost-toronto-ontario-02-14-2027/event/10006548B802F33E)"],
              ["Feb\u00a024", "**London** The O2 Arena", "[Live Nation](https://www.livenation.co.uk/event/kenshi-yonezu-2026-2027-world-tour-ghost-london-tickets-edp1704535)"],
              ["Feb\u00a026", "**Paris** Accor Arena", "[Live Nation](https://www.livenation.fr/event/kenshi-yonezu-2026-2027-world-tour-ghost-paris-tickets-edp1702460)"],
              ["Feb\u00a028", "**Amsterdam** Ziggo Dome", "[Live Nation](https://www.livenation.nl/event/kenshi-yonezu-2026-2027-world-tour-ghost-amsterdam-tickets-edp1704606)"],
            ],
            note: `Taipei was in December 2026. All other dates are in 2027. Source: [REISSUE RECORDS](${TOUR}), Kenshi Yonezu's official site.`,
          },
        ],
      },
      {
        id: "prices",
        title: "Every GHOST merch item and what it costs",
        blocks: [
          { t: "p", text: "These are the official Japanese prices, tax included. They are not the prices at your venue, which each promoter sets separately. Tick what you want and the total updates." },
          { t: "picker", currency: "JPY", items: yonezuItems("en") },
          { t: "p", text: "A few names to help you at the counter: Neko-chan, Tongari-kun and Teeth-kun are character names, spelled the way they sound in Japanese. Gacha means a capsule machine, so you can't choose which one you get." },
          { t: "cta", title: "Keep your merch list on your phone", text: "Mochico lets you save what you want, tick off what you've bought and see the total as you go. It's in English and runs in your browser.", href: "/mochico?lang=en", label: "See how Mochico works" },
        ],
      },
      {
        id: "cities",
        title: "What each city has announced",
        blocks: [
          {
            t: "table", caption: "Merch announcements by city", head: ["City", "Status on December 28"],
            rows: [
              ["Taipei", `**Finished.** Sales were scheduled for 11:00-17:30 and 20:00-21:00 on both days at Songshan Cultural and Creative Park Warehouse 3 ([promoter's post](${BIGART})). There were 20 items, with a limit of 2 per item (colors and sizes counted separately). Daytime sales needed a queue ticket. We found no notice of further sales in Taiwan.`],
              ["Seoul", "Not announced. Live Nation Korea says show notices usually go up at least a week before."],
              ["Singapore", "Not announced. Shows start at 8:00 pm on both nights."],
              ["North America, Mexico and Europe", "We found no official merch details. Check your ticket page and the venue's site in the week of the show."],
            ],
          },
          {
            t: "table", caption: "What Taipei charged, compared with Japan", head: ["Item", "Taipei", "Japan"],
            rows: [
              ["Jacket", "NT$3,900", "{¥15000}"],
              ["Zip hoodie", "NT$3,150", "{¥12000}"],
              ["Football jersey", "NT$2,100", "{¥7800}"],
              ["World Tour Tee", "NT$1,450", "{¥5500}"],
              ["Cap", "NT$1,200", "{¥4500}"],
              ["Towel", "NT$650", "{¥2500}"],
              ["Neko-chan charm", "NT$750", "{¥2800}"],
              ["Sticker", "NT$200", "{¥700}"],
            ],
            note: `Taipei prices are from the [promoter's December 24 post](${BIGART}). Prices in other cities may differ. The full list is in our [Taipei guide (in Chinese)](/blog/tw/yonezu-ghost-taipei-goods).`,
          },
          { t: "card", kind: "memo", label: "What Taipei can teach you", text: `The stand was outside the dome and was due to open four hours before doors. Even so, fans complained about confusing lines on the first day, and the promoter apologized. People who hadn't collected their pre-orders were offered free home delivery or a refund ([CTS News, in Chinese](${CTS})). Your city may do it differently, but check for a separate merch location and leave extra time.` },
          { t: "p", text: "Going to the Singapore shows? Our [guide to The Kallang](/blog/en/the-kallang-concert-guide) covers the bag size limit, lockers and the closest MRT stations." },
        ],
      },
      {
        id: "online",
        title: "Buying from the official online store overseas",
        blocks: [
          {
            t: "ol", items: [
              `**Check the sale time.** The [GHOST WORLD TOUR TEE](${TEE}) went on sale on December 24 and ends when it sells out. The limit is 3 per person across all sizes. Most of the other tour items were also in stock at the [store](${YK_SHOP}) on December 28, though some sizes had sold out.`,
              `**Get a Japanese address.** The store's [note for overseas customers](${TENSO}) explains how to use tenso.com, a forwarding service. You register, verify your identity and receive an address in Japan.`,
              "**Order with that address.** Shipping within Japan is a flat {¥900}.",
              "**Pay for the second leg.** The forwarding service charges international shipping once your parcel arrives there. Import tax may apply in your country.",
            ],
          },
          { t: "card", kind: "caution", label: "Allow time", text: "The store says the tee ships about 2 to 4 weeks after payment, and forwarding comes on top of that. An order placed now is unlikely to arrive before the Seoul shows, and Singapore would be tight." },
          { t: "p", text: "Orders can't be cancelled or changed once they're placed, so check your size first. The store also warns that it can't vouch for anything sold outside the official store and the venues." },
        ],
      },
    ],
    faqs: [
      { q: "Will Kenshi Yonezu merch be sold at the world tour venues?", a: "Yes, at least one item. The official site says the GHOST WORLD TOUR TEE is sold at world tour venues. In Taipei, the promoter sold 20 items. Other cities haven't published a list yet." },
      { q: "How much is Kenshi Yonezu tour merch?", a: "In Japan, prices run from ¥700 for stickers or one gacha try to ¥15,000 for the jacket. T-shirts are ¥5,000 to ¥5,500. In Taipei, venue prices ran from NT$200 to NT$3,900. Other cities haven't announced theirs." },
      { q: "Does the official store ship outside Japan?", a: "Not directly. The store points overseas customers to the forwarding service tenso.com." },
      { q: "What time do the Singapore shows start?", a: "Ticketmaster Singapore lists both shows, January 29 and 30, at 8:00 pm." },
    ],
    sources: [
      { href: TOUR, label: "REISSUE RECORDS: world tour dates (official)" },
      { href: GOODS, label: "REISSUE RECORDS: GOODS / GHOST (official, Japanese)" },
      { href: TEE, label: "KENSHI YONEZU ONLINE STORE: GHOST WORLD TOUR TEE (Japanese)" },
      { href: TENSO, label: "KENSHI YONEZU ONLINE STORE: for customers outside Japan (Japanese)" },
      { href: BIGART, label: "BIG ART, Taipei promoter: merch hours and prices (Chinese)" },
      { href: CTS, label: "CTS News: Taipei merch pickup and the promoter's apology (Chinese, December 27, 2026)" },
      { href: YK_SHOP, label: "KENSHI YONEZU ONLINE STORE: stock checked December 28, 2026 (Japanese)" },
      { href: TM_YONEZU, label: "Ticketmaster Singapore: show times" },
      { href: "https://www.livenation.kr/en/faq", label: "Live Nation Korea FAQ" },
    ],
    events: ["2027-01-29", "2027-01-30"].map((d) => ({ name: "Kenshi Yonezu GHOST World Tour in Singapore", performer: "Kenshi Yonezu", start: `${d}T20:00:00+08:00`, venue: "Singapore Indoor Stadium", city: "Singapore", country: "SG", url: TM_YONEZU })),
    related: ["the-kallang-concert-guide", "yoasobi-super-planet-singapore-merch"],
  },
  {
    region: "en",
    slug: "yoasobi-super-planet-singapore-merch",
    kind: "live",
    cluster: "yoasobi-super-planet",
    theme: "yoasobi",
    title: "How to Buy YOASOBI Singapore Merch 2027: Pre-order and Pickup",
    description: `YOASOBI Singapore merch for February 20, 2027 at the National Stadium: online pre-order and on-site prices for ${sg.length + SG_ONLY.length} items, the January 2 delivery cut-off, free pickup, purchase limits and door times.`,
    keywords: ["yoasobi merch singapore", "yoasobi singapore merch pre order", "yoasobi merch 2027", "yoasobi concert merch", "yoasobi singapore 2027", "yoasobi super planet merch"],
    h1: "How to buy YOASOBI Singapore merch: pre-order, pickup and prices",
    lead: "Every item costs more at the stadium than it does online. If you're going on February 20, here is what you'd save and when to order.",
    stickers: ["Feb 20, 2027", "National Stadium", "Pre-order open", "S$ prices"],
    publishedAt: "2026-12-23",
    og: { kicker: "National Stadium, Feb 20, 2027", title: "YOASOBI Singapore merch prices", lines: ["Pre-order vs on-site, item by item", "Order by January 2 for delivery"] },
    tldr: [
      "Pre-orders are open now, and **online prices are lower than on-site prices for every item**.",
      "For delivery before the show, order by **January 2, 2027**. Pickup at the stadium on show day is free.",
      `One of each of the ${sg.length + SG_ONLY.length} items is S$${(sg.reduce((a, p) => a + p.sgd![0], 0) + SG_ONLY.reduce((a, x) => a + x[1], 0)).toLocaleString("en-US")} online and S$${(sg.reduce((a, p) => a + p.sgd![1], 0) + SG_ONLY.reduce((a, x) => a + x[2], 0)).toLocaleString("en-US")} on-site.`,
    ],
    sections: [
      {
        id: "prices",
        title: "Online and on-site prices side by side",
        blocks: [
          {
            t: "table", caption: "YOASOBI Singapore merch prices", head: ["Item", "Online", "On-site", "You save"],
            rows: [
              ...SG_ONLY.map(([n, a, b]) => [n, `S$${a}`, `S$${b}`, `S$${b - a}`]),
              ...sg.map((p) => [p.en, `S$${p.sgd![0]}`, `S$${p.sgd![1]}`, `S$${p.sgd![1] - p.sgd![0]}`]),
            ],
            note: `Source: product pages at [SOZO SHOP](${SHOP}), checked December 23, 2026. The shop lists ${SG_GOODS.length} products because it counts colours separately. Colours of the same item cost the same.`,
          },
          { t: "card", kind: "point", label: "Only in Singapore", text: "The black **Super Planet Shirt** (S$75 online) has a Merlion wearing headphones on the front. The shop marks it as a Singapore exclusive." },
        ],
      },
      {
        id: "budget",
        title: "Add up your order",
        blocks: [
          { t: "p", text: "Tick what you want to see the online total. Delivery isn't included." },
          {
            t: "picker", currency: "SGD", items: [
              ...SG_ONLY.map(([name, price, , note]) => ({ name, price, note })),
              ...sg.map((p) => ({ name: p.en, price: p.sgd![0], note: SG_NOTES[p.en] })),
            ],
          },
          { t: "p", text: "Bags, towels, keyrings and other small items show a limit of 3 per order. Clothing has its own size options, so check the size chart on each product page." },
          { t: "cta", title: "Save your picks before you order", text: `All ${SG_GOODS.length} products with both prices, colours listed separately. Tap what you want, then keep the list for show day.`, href: SG_LIST_PATH, label: "Open the Singapore merch list" },
        ],
      },
      {
        id: "order",
        title: "Delivery or pickup: which to choose",
        blocks: [
          {
            t: "table", caption: "Delivery and pickup", head: ["", "Delivery", "Show-day pickup"],
            rows: [
              ["Cost", "S$6.99 per order", "Free"],
              ["Order by", "January 2 for the best chance before the show", "While stocks last"],
              ["Where", "Singapore addresses only", "Merch booth, National Stadium, February 20"],
              ["Best for", "Wearing it to the show", "Fans flying in"],
            ],
            note: `Source: [SOZO's merchandise FAQ](${SOZO}). The pickup point and opening hours will be announced closer to the show.`,
          },
          {
            t: "ul", items: [
              "All sales are final, so there are no refunds or exchanges except where the law requires them.",
              "Bring your own bag. The booth won't hand out shopping bags.",
              "On site you can pay with cash, PayNow, PayLah, Visa, Mastercard or Apple Pay.",
              "Platinum VIP Seated and CAT 1 Gold Seated tickets come with a priority merch lane.",
            ],
          },
          { t: "links", items: [{ href: SHOP, title: "Pre-order at SOZO SHOP (official)", icon: "🛍️" }, { href: SOZO, title: "Official show page and merch FAQ", icon: "🪐" }] },
        ],
      },
      {
        id: "japan",
        title: "How the prices compare with Japan",
        blocks: [
          { t: "p", text: "The same items on the Japanese leg, in yen:" },
          { t: "table", caption: "Singapore and Japan prices", head: ["Item", "Singapore", "Japan"], rows: sg.map((p) => [p.en, `S$${p.sgd![0]}`, `{¥${p.jpy}}`]), note: "Singapore prices are for online pre-orders. US dollar estimates use {rate} (rate from {rateDate}). Trading cards may be packed differently in each country." },
          { t: "p", text: "Pyjamas, ear muffs, a tumbler and a suitcase were sold in Japan but aren't on the Singapore list." },
          { t: "cta", title: "See the full Super Planet list", text: `All ${LIVE_LISTS.yoasobi.items.length} items from the Japan tour, with yen prices. The page is in English and item names are in Japanese. Join the list to tick off what you own.`, href: `${LIVE_LISTS.yoasobi.listUrl}?lang=en`, label: "Open the merch list" },
        ],
      },
      {
        id: "day",
        title: "Show day: doors, bags and merch",
        blocks: [
          {
            t: "timeline", items: [
              { date: "4:30 pm", text: "Doors for Priority Standing" },
              { date: "5:00 pm", text: "Doors for VIP Standing and General Standing" },
              { date: "5:30 pm", text: "Doors for seated tickets" },
              { date: "7:00 pm", text: "Show starts", hot: true },
            ],
          },
          { t: "p", text: "Merch booth hours aren't out yet. The stadium's standard limit for bags is 35 x 20 x 30 cm, so a full shopping bag may be too big to take in. The [guide to The Kallang](/blog/en/the-kallang-concert-guide) lists locker sizes and prices." },
        ],
      },
    ],
    faqs: [
      { q: "Can I still pre-order YOASOBI Singapore merch?", a: "Yes. Pre-orders were open when we checked on December 23, 2026. Items are sold while stocks last." },
      { q: "Is merch more expensive at the venue?", a: "Yes. Every item we checked costs S$2 to S$38 more on-site than online." },
      { q: "Can overseas fans order?", a: "Delivery is to Singapore addresses only. If you're travelling to the show, choose free pickup at the National Stadium on February 20." },
      { q: "What time does YOASOBI start in Singapore?", a: "The show starts at 7:00 pm on Saturday, February 20, 2027. Doors open from 4:30 pm depending on your ticket." },
    ],
    sources: [
      { href: SOZO, label: "SOZO: YOASOBI Singapore 2027 (organiser)" },
      { href: SHOP, label: "SOZO SHOP: YOASOBI pre-order products and prices" },
      { href: "https://www.yoasobi-music.jp/special/superplanet/", label: "YOASOBI: SUPER PLANET tour site (Japanese)" },
      { href: "https://yoasobi-onlinestore.com/s/n135ec/", label: "YOASOBI Online Store: Japanese prices" },
    ],
    events: [{ name: "YOASOBI 11-CITY ASIA-OCEANIA TOUR 2026-2027 SUPER PLANET in Singapore", performer: "YOASOBI", start: "2027-02-20T19:00:00+08:00", door: "2027-02-20T16:30:00+08:00", venue: "National Stadium", city: "Singapore", country: "SG", url: SOZO }],
    related: ["the-kallang-concert-guide", "kenshi-yonezu-ghost-world-tour-merch"],
  },
  {
    region: "en",
    slug: "the-kallang-concert-guide",
    kind: "venue",
    title: "Singapore National Stadium & Indoor Stadium: Bags, MRT, Lockers",
    description: "Concert guide to The Kallang in Singapore: the 35 x 20 x 30 cm bag limit, banned items, light stick rules, locker sizes and prices, and which MRT station to use for the National Stadium and Singapore Indoor Stadium.",
    keywords: ["singapore national stadium bag size", "singapore indoor stadium bag policy", "national stadium singapore lockers", "singapore indoor stadium mrt", "the kallang concert guide"],
    h1: "Concerts at The Kallang: bag limits, lockers and MRT stations",
    lead: "The National Stadium and Singapore Indoor Stadium sit side by side and share most of their rules. Check which one is on your ticket, then use this page to pack.",
    stickers: ["Bag: 35 x 20 x 30 cm", "Lockers from S$6", "4 MRT stations"],
    publishedAt: "2026-12-23",
    og: { kicker: "Venue guide: Singapore", title: "The Kallang concert guide", lines: ["Bag limits, lockers and MRT", "National Stadium & Indoor Stadium"] },
    tldr: [
      "Bags over **35 x 20 x 30 cm** aren't allowed in either venue.",
      "**Stadium MRT** on the Circle Line is the closest station. Kallang, Tanjong Rhu and Mountbatten are also walkable.",
      "Lockers cost **S$6 or S$10 for 6 hours** and don't list cash as a payment option.",
    ],
    sections: [
      {
        id: "which",
        title: "National Stadium or Indoor Stadium?",
        blocks: [
          {
            t: "table", caption: "The two venues compared", head: ["", "National Stadium", "Indoor Stadium"],
            rows: [
              ["Address", "1 Stadium Drive, S397629", "2 Stadium Walk, S397691"],
              ["Capacity", "55,000", "4,000 to 12,000"],
              ["Coming up", "[YOASOBI, Feb 20, 2027](/blog/en/yoasobi-super-planet-singapore-merch)", "[Kenshi Yonezu, Jan 29-30, 2027](/blog/en/kenshi-yonezu-ghost-world-tour-merch)"],
            ],
            note: `Source: [The Kallang](${KALLANG}/venues-and-amenities/national-stadium.html), checked December 23, 2026. Concert capacity depends on the stage.`,
          },
        ],
      },
      {
        id: "mrt",
        title: "Which MRT station to use",
        blocks: [
          {
            t: "table", caption: "Walking times from MRT stations", head: ["Station", "Line", "Walk"],
            rows: [
              ["Stadium (CC6)", "Circle Line", "Direct access"],
              ["Tanjong Rhu (TE23)", "Thomson-East Coast Line", "9 min, 350 m"],
              ["Kallang (EW10)", "East-West Line", "13 min, 600 m, sheltered"],
              ["Mountbatten (CC7)", "Circle Line", "13 min, 600 m"],
            ],
            note: `Source: [Getting to The Kallang](${KALLANG}/get-to-the-kallang.html)`,
          },
          { t: "p", text: "Stadium MRT is the obvious choice, so expect a crowd after a show. Walking to Kallang or Tanjong Rhu puts you straight on a different line, and Kallang's route is sheltered if it's raining." },
          { t: "p", text: "By bus, service 11 stops right outside the Indoor Stadium (stop 80199)." },
        ],
      },
      {
        id: "bags",
        title: "Bag size and banned items",
        blocks: [
          { t: "p", text: `Both venues publish their conditions of entry: [National Stadium](${COE_NS}) and [Indoor Stadium](${COE_SIS}). The rules below appear in both.` },
          {
            t: "table", caption: "What you can and can't bring", head: ["Item", "Rule"],
            rows: [
              ["Bags", "Up to 35 x 20 x 30 cm"],
              ["Water and food", "No outside food or drink, including bottled water. Empty plastic bottles are allowed, though some events ban them"],
              ["Cans and glass", "Not allowed"],
              ["Light sticks", "Not allowed if longer than 40 cm"],
              ["Fan boards", "Not allowed if larger than 42 cm across (A3)"],
              ["Selfie sticks, tripods, monopods", "Not allowed"],
              ["Cameras", "No professional cameras, including telephoto and zoom lenses"],
              ["Umbrellas", "Allowed"],
              ["Vapes", "Not allowed"],
            ],
          },
          { t: "card", kind: "caution", label: "Your show may be stricter", text: "Promoters can add rules, including on light sticks and phones. Read your ticket page in the week of the show. Re-entry is also restricted unless the event allows it." },
        ],
      },
      {
        id: "lockers",
        title: "Lockers: sizes, prices and where they are",
        blocks: [
          {
            t: "table", caption: "Locker sizes and prices", head: ["Size", "H x W x D", "Price", "Overstay"],
            rows: [
              ["Standard", "43.7 x 31 x 43 cm", "S$6 for 6 hours", "S$5 per hour"],
              ["Large", "89.5 x 41 x 60 cm", "S$10 for 6 hours", "S$5 per hour"],
            ],
            note: `Source: [Locker facilities](${KALLANG}/venues-and-amenities/venues-and-facilities-locker.html), updated December 16, 2026.`,
          },
          {
            t: "ul", items: [
              "**Indoor Stadium:** beside the administrative office and at the deposit counter (Level 1), and at the North Forecourt lift lobby (Level 2).",
              "**National Stadium:** by the overhead bridge from Kallang MRT near Gate 15, and at Carpark E, Level 2B.",
              "**Nearby:** Kallang Wave Mall Level 2 and OCBC Arena Level 1.",
              "Pay with Visa or Mastercard contactless, Apple Pay, Samsung Pay, Alipay, WeChat Pay or EZ-Link.",
              "Some events also run a deposit counter at S$10 per item.",
            ],
          },
          { t: "p", text: "Six hours goes quickly. If you drop your bag at 3 pm to queue for merch, a show that ends at 10 pm puts you an hour over, which adds S$5. Travellers with suitcases are better off leaving them at the hotel." },
        ],
      },
      {
        id: "plan",
        title: "If you're buying merch",
        blocks: [
          {
            t: "ul", items: [
              "Carry a foldable bag that fits the size limit when it's full.",
              "Buy bulky items such as jackets last, or use a locker before doors.",
              "Drink before you go through security, then refill an empty plastic bottle inside if your event allows it.",
              "Agree on a meeting point before the show. Phones can be slow when everyone leaves at once.",
            ],
          },
          { t: "cta", title: "Plan your merch before you queue", text: "Save what you want and see the total before you reach the counter. Tick items off as you buy them.", href: "/mochico?lang=en", label: "See how Mochico works" },
        ],
      },
    ],
    faqs: [
      { q: "What size bag can I bring to the Singapore National Stadium?", a: "Up to 35 x 20 x 30 cm. The Singapore Indoor Stadium has the same limit." },
      { q: "Which MRT station is closest to Singapore Indoor Stadium?", a: "Stadium MRT (CC6) on the Circle Line is the nearest station to The Kallang, which includes the Indoor Stadium." },
      { q: "Can I bring water into the stadium?", a: "Not bottled water. You can bring an empty plastic bottle unless your event bans them." },
      { q: "Are light sticks allowed?", a: "The venue rules ban light sticks longer than 40 cm. The promoter may have stricter rules for your show." },
      { q: "Are there lockers at The Kallang?", a: "Yes, at both venues and in the mall next door. They cost S$6 (standard) or S$10 (large) for 6 hours." },
    ],
    sources: [
      { href: COE_NS, label: "National Stadium: Conditions of Entry (November 2025)" },
      { href: COE_SIS, label: "Singapore Indoor Stadium: Conditions of Entry (November 2025)" },
      { href: `${KALLANG}/get-to-the-kallang.html`, label: "The Kallang: Getting here" },
      { href: `${KALLANG}/venues-and-amenities/venues-and-facilities-locker.html`, label: "The Kallang: Locker facilities" },
      { href: `${KALLANG}/venues-and-amenities/singapore-indoor-stadium.html`, label: "The Kallang: Singapore Indoor Stadium" },
    ],
    place: { name: "The Kallang (National Stadium and Singapore Indoor Stadium)", street: "1 Stadium Drive", city: "Singapore", country: "SG", url: "https://www.thekallang.com.sg/" },
    related: ["yoasobi-super-planet-singapore-merch", "kenshi-yonezu-ghost-world-tour-merch"],
  },
];
