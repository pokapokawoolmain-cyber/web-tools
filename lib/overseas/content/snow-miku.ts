// SNOW MIKU 2027 の英語版。確認日 2026-12-28
//   * 価格は日本語記事と同じ共有リスト（LIVE_LISTS.snowmiku）から計算し、数字がずれないようにする。公式CDはリスト外なので合計に入れない
//   * チケットは公式の英語ページ（LIVE）の海外向け案内を根拠にする。国内向け（電子チケット）とは受け取り方が違う
//   * 海外向けの残席は、申込ページの規約に同意しないと見られないため「確認できていない」と書く
import { LIVE_LISTS } from "@/app/blog/_components/oshi/live-lists";
import type { OverseasPost, PickItem } from "../types";

const LIVE = "https://snowmiku.com/2027/event-live_en.html";
const RULES = "https://snowmiku.com/2027/info-important_en.html";
const OTARU = "https://snowmiku.com/2027/event-wingbay_en.html";
const VENUES = "https://snowmiku.com/2027/info-venue_en.html";
const TRAM = "https://snowmiku.com/2027/event-train_en.html";
const GOODS = "https://snowmiku.com/2027/goods.html";
const NENDO_PAGE = "https://snowmiku.com/2027/goods-detail_nendoroid.html";
const CHIKAHO = "https://snowmiku.com/2027/event-chikaho.html";
const ENTAGO = "https://enta-go.com/shop/event/SM2027";
const ENTAGO_FAQ = "https://enta-go.com/shop/faq";
const LAWSON = "https://l-tike.com/snowmikulive_27/";
const STREAM = "https://l-tike.zaiko.io/e/snowmiku27";
const GSC_2025 = "https://x.com/goodsmile_en/status/1888491390633410613";

const items = LIVE_LISTS.snowmiku.items;
const LIST_URL = LIVE_LISTS.snowmiku.listUrl!;
const N = items.length;
const price = (name: string): number => {
  const v = items.find((i) => i.name === name)?.price;
  if (v == null) throw new Error(`overseas/snow-miku: 「${name}」がリストにありません`);
  return v;
};
const yen = (n: number) => `{¥${n}}`;

const PEN = "SNOW MIKU 2027 ペンライト", RING = "SNOW MIKU 2027 リングライト", TEE = "SNOW MIKU 2027 Tシャツ", HAPPI = "SNOW MIKU 2027 ハッピ", TOWEL = "SNOW MIKU 2027 マフラータオル";
const NENDO = "ねんどろいど 雪ミク Snow Metamorph Ver.";
const EN: Record<string, [string, string]> = {
  [PEN]: ["Penlight", "9 colours, takes three AAA batteries"],
  [RING]: ["Ring light", "9 colours, takes two CR1616 batteries"],
  [TEE]: ["T-shirt", "M / L / XL / XXL"],
  [HAPPI]: ["Happi coat", "One size"],
  [TOWEL]: ["Muffler towel", "About 107 × 20 cm"],
  [NENDO]: ["Nendoroid SNOW MIKU: Snow Metamorph Ver.", "Limit 1, collect in Otaru"],
};
const picks: PickItem[] = items.map((i) => {
  const v = EN[i.name];
  if (!v) throw new Error(`overseas/snow-miku: 「${i.name}」の英語名がありません`);
  return { name: v[0], note: v[1], price: i.price ?? 0 };
});
const TOTAL = items.reduce((a, i) => a + (i.price ?? 0), 0);
const LIVE_TOTAL = TOTAL - price(NENDO);

export const SNOW_MIKU_POSTS: OverseasPost[] = [
  {
    region: "en",
    slug: "snow-miku-2027-merch-tickets",
    kind: "live",
    cluster: "snow-miku-2027",
    title: "SNOW MIKU 2027 Merch Prices, Nendoroid Pickup and Overseas Tickets: Sapporo and Otaru",
    description: `Going to SNOW MIKU 2027 (February 5–7)? Prices for all ${N} items in yen and US dollars, why the Nendoroid can only be collected in Otaru, where to buy live goods in Sapporo, and how tickets work if you live outside Japan.`,
    keywords: ["SNOW MIKU 2027", "Snow Miku 2027 Nendoroid", "SNOW MIKU LIVE 2027 tickets", "Snow Miku 2027 merch", "Snow Metamorph Nendoroid", "Hatsune Miku Sapporo 2027", "Snow Miku Otaru", "Sapporo Snow Festival Miku"],
    h1: "SNOW MIKU 2027: merch prices, the Nendoroid pickup and tickets from overseas",
    lead: "The concert is in Sapporo. The Nendoroid is in Otaru, a different city, and only on two days. If you fly in for the show and fly straight out, you'll miss it. Here's what to buy, where, and in what order.",
    stickers: ["Feb 5–7, 2027", "Sapporo and Otaru", `${N} items, ¥${TOTAL.toLocaleString("en-US")}`, "Nendoroid orders open"],
    publishedAt: "2026-12-28",
    og: { kicker: "Sapporo and Otaru, Feb 5–7", title: "SNOW MIKU 2027 guide", lines: [`Prices for all ${N} items`, "Nendoroid pickup and tickets"] },
    tldr: [
      `**The Nendoroid (${yen(price(NENDO))}) is pick-up only**, in Otaru on February 6 and 7. It won't be delivered or held for later.`,
      `The five live goods come to ${yen(LIVE_TOTAL)}. Online orders have closed, but **an underground walkway in central Sapporo sells them February 5–7**.`,
      "Overseas ticket holders get **paper tickets from a Lawson or Ministop store in Japan**. Your name is printed on them, so bring ID.",
    ],
    sections: [
      {
        id: "nendoroid",
        title: "The Nendoroid is only in Otaru",
        blocks: [
          { t: "p", text: `There are two ways to get Snow Metamorph Ver., and both end at the same shopping centre, [Wing Bay Otaru](${NENDO_PAGE}).` },
          { t: "h3", text: "Order now, collect there" },
          {
            t: "ul", items: [
              `Sold on [Enta-GO](${ENTAGO}), Lawson Entertainment's order site, first come, first served.`,
              "Orders close Thursday, February 4 at 11:29 pm Japan time (9:29 am US Eastern), or earlier if it sells out.",
              "Limit one per person. No cancellations.",
              "Collect it on February 6 or 7, 10:00 am to 5:00 pm, on the 2nd floor of 5th Avenue.",
            ],
          },
          { t: "card", kind: "caution", label: "Check you can order before you count on it", text: `The site is in Japanese and needs a free Lawson WEB account. It takes major credit cards or PayPay ([FAQ](${ENTAGO_FAQ})). We couldn't confirm whether you can register with an address or phone number outside Japan.` },
          { t: "h3", text: "Or try the draw on the day" },
          { t: "p", text: `The “SNOW MIKU Sky Town” booth in the same area runs a draw on both days. Ask at the counter, draw a lot, and if you win you can buy one for ${yen(price(NENDO))}. If you already have an order, the organiser asks you to leave the draw to others.` },
          { t: "card", kind: "memo", label: "Can't get to Otaru?", text: `No later sale of this version had been announced when we checked. An earlier one, Crystal Snow Ver., [opened for preorder at Good Smile Company](${GSC_2025}) in February 2025, so the maker's shop is worth watching. That's no promise for this year.` },
        ],
      },
      {
        id: "where",
        title: "Where to buy the live goods in Sapporo",
        blocks: [
          { t: "p", text: `Online orders ended on December 21. The easiest place now is **Chi-Ka-Ho**, the underground walkway that runs from Sapporo Station ([details in Japanese](${CHIKAHO})).` },
          {
            t: "ul", items: [
              "**When:** February 5–7, 10:00 am to 7:00 pm",
              "**Where:** Kita 3-jo Crossing Plaza, west side (北3条交差点広場・西)",
              "**What:** the penlight, ring light, T-shirt, happi coat and towel. Nothing else",
              "**Free extra:** answer a short survey and get a shopping bag, while each day's supply lasts",
            ],
          },
          { t: "p", text: "The notice doesn't mention needing a concert ticket. Live goods will also be sold at the event venues, but the counters and hours haven't been posted." },
        ],
      },
      {
        id: "price",
        title: `Prices for all ${N} items`,
        blocks: [
          { t: "p", text: `Tick what you want to see the total. These are the tax-included prices on the [official goods page](${GOODS}).` },
          { t: "picker", currency: "JPY", items: picks },
          { t: "cta", title: "One list for Sapporo and Otaru", text: `All ${N} items with prices in one list. Mark what you want, then switch it to owned as you go. The page is in English and item names are in Japanese, which helps when you point at things in a queue.`, href: `${LIST_URL}?lang=en`, label: "Open the SNOW MIKU list" },
          { t: "p", text: `None of the ${N} items is a blind pick. A happi is a light, open festival coat worn over your clothes.` },
          {
            t: "table", caption: "Clothing sizes, laid flat", head: ["Size", "Length", "Chest width"],
            rows: [["T-shirt M", "70 cm / 27.6 in", "52 cm / 20.5 in"], ["T-shirt L", "74 cm / 29.1 in", "55 cm / 21.7 in"], ["T-shirt XL", "78 cm / 30.7 in", "58 cm / 22.8 in"], ["T-shirt XXL", "82 cm / 32.3 in", "61 cm / 24.0 in"], ["Happi", "80 cm / 31.5 in", "65 cm / 25.6 in"]],
            note: "Centimetres are from the official pages, and happi sizes are approximate. Inches are our conversion.",
          },
          { t: "p", text: `There's also an official CD, “Metamorphonic! feat. Hatsune Miku”, out January 27. The limited edition is ${yen(2800)}, or ${yen(5550)} with an acrylic board. It isn't part of the ${N}-item total.` },
        ],
      },
      {
        id: "tickets",
        title: "Tickets if you live outside Japan",
        blocks: [
          { t: "p", text: `General sales opened on December 26, first come, first served ([official English page](${LIVE})). On December 28 the listing for buyers in Japan already said sold out. The overseas application is a separate link, “For customers living outside Japan”, on the [Lawson Ticket page](${LAWSON}). You have to accept its terms before it shows anything, so **we couldn't see whether seats are left**.` },
          { t: "table", caption: "SNOW MIKU LIVE! ticket prices", head: ["Ticket", "Price", "Good to know"], rows: [["1F standing", yen(9000), "Entry by number"], ["2F reserved seat", yen(9500), "You must stay seated"]], note: "Plus a ¥600 drink charge at the door. Up to 2 tickets per person per show. Preschoolers can't enter." },
          {
            t: "ul", items: [
              "Credit card only.",
              "Print your paper tickets at a **Lawson or Ministop store in Japan**, from about two weeks before the show. There's a small issuing fee, and no postal delivery.",
              "Your name and your companion's name are printed on the tickets. Nobody else can use them.",
              "Bring valid ID. If staff can't confirm who you are, you won't get in or get a refund.",
            ],
          },
          { t: "card", kind: "info", label: "Watching from home", text: `The last show streams on February 7 at 5:00 pm Japan time (3:00 am US Eastern, 8:00 am UK). It costs ${yen(3900)}, and the [ticket page](${STREAM}) showed a further ¥542 fee when we looked. You can rewatch it until February 13, 7:00 pm Japan time.` },
        ],
      },
      {
        id: "glow",
        title: "Only wave a glow stick",
        blocks: [
          { t: "p", text: `Zepp Sapporo has [strict rules on lights](${RULES}), and a stick from home may break them.` },
          {
            t: "ul", items: [
              "One glow stick per hand, two at most.",
              "Don't wave anything else, towels included. The ring light is fine to wear.",
              "Not allowed: anything 25 cm (about 10 in) or longer, handmade or modified sticks, and shop-bought sticks that don't run on button batteries.",
              "Official sticks are fine, **including ones from past Hatsune Miku concerts**. If you own one, you don't need this year's.",
              "Leave your leeks at home. The rules really do ask you not to bring raw ones.",
            ],
          },
        ],
      },
      {
        id: "plan",
        title: "What's on, and which day to go to Otaru",
        blocks: [
          {
            t: "table", caption: "SNOW MIKU 2027 schedule", head: ["What", "When", "Where"],
            rows: [
              ["Concert", "Feb 5–7, 1:00 pm and 5:00 pm", "Zepp Sapporo"],
              ["Live goods stand", "Feb 5–7, 10:00 am–7:00 pm", "Chi-Ka-Ho, Sapporo"],
              ["Exhibition, shop, Nendoroid", "Feb 6–7, 10:00 am–5:00 pm", "Wing Bay Otaru, free entry"],
              ["Miku snow sculpture", "Feb 4–11, lit up 6:00–10:00 pm", "Odori Park, 11-chome"],
              ["DJ event", "Feb 6, 7:30 pm", "SYNC north, Sapporo"],
              ["SNOW MIKU streetcar", "Until Mar 21", "Sapporo tram line"],
            ],
            note: "Doors open an hour before each concert. Last entry in Otaru is 4:30 pm.",
          },
          { t: "p", text: "**The simple plan:** see a show on Friday and spend Saturday or Sunday in Otaru. The hours in Otaru overlap with the afternoon shows, so doing both in one day is tight." },
          {
            t: "ul", items: [
              "Otaru has a cloakroom at ¥500 a bag. You can't take things in and out, and you must collect before closing.",
              "Lockers in and around Zepp Sapporo are limited, and staff can't look after luggage.",
              "Queues may form outside in Otaru, so dress for snow. Bring a shopping bag too, because the Nendoroid doesn't come with one.",
              `This is the [streetcar's final season](${TRAM}). It first ran in 2011 and makes its last trip on March 21.`,
              `Flying home? SNOW MIKU Sky Town is on the 4th floor of the domestic terminal at New Chitose Airport ([venue list](${VENUES})). Whether it will stock this year's items hasn't been announced.`,
            ],
          },
          { t: "links", items: [{ href: LIVE, title: "Official live concert page (English)", icon: "🎫" }, { href: OTARU, title: "Wing Bay Otaru (English)", icon: "🎁" }, { href: VENUES, title: "Venue list and maps (English)", icon: "🗺️" }, { href: ENTAGO, title: "Nendoroid orders (Japanese)", icon: "🛒" }] },
        ],
      },
      {
        id: "unknown",
        title: "Not announced yet",
        blocks: [
          { t: "ul", items: ["Other merchandise at the Otaru shop", "Sales hours for live goods at Zepp Sapporo", "Purchase limits and payment methods on site", "Whether the Nendoroid will be sold anywhere else later"] },
          { t: "p", text: "We checked the official site on December 28. Its goods and news pages are in Japanese only, so use your browser's translate button there." },
        ],
      },
    ],
    faqs: [
      { q: "Can the SNOW MIKU 2027 Nendoroid be shipped overseas?", a: "No. Advance orders are for pick-up at Wing Bay Otaru on February 6 and 7, 2027 only. No other sale had been announced when we checked on December 28, 2026." },
      { q: "Where is SNOW MIKU 2027 held?", a: "The concert is at Zepp Sapporo from February 5 to 7. The exhibition, shop and Nendoroid pickup are at Wing Bay Otaru on February 6 and 7." },
      { q: "Can overseas fans buy SNOW MIKU LIVE! 2027 tickets?", a: "Lawson Ticket has a separate application for people living outside Japan. General sales opened on December 26 and end when tickets run out. We couldn't confirm how many are left." },
      { q: "How do I get my ticket if I live abroad?", a: "You print a paper ticket at a Lawson or Ministop store in Japan, from about two weeks before the show. Tickets aren't mailed." },
      { q: "Can I use my old Hatsune Miku penlight?", a: "Yes, if it's official merchandise from a past Hatsune Miku concert. Any other stick must be under 25 cm, and a battery-powered one has to use button batteries." },
    ],
    sources: [
      { href: LIVE, label: "SNOW MIKU 2027: live concert, tickets and stream (English, checked December 28, 2026)" },
      { href: RULES, label: "SNOW MIKU 2027: Important Notices (English)" },
      { href: NENDO_PAGE, label: "SNOW MIKU 2027: Nendoroid sales and pickup (Japanese)" },
      { href: CHIKAHO, label: "SNOW MIKU 2027: Chi-Ka-Ho live goods stand (Japanese)" },
      { href: ENTAGO, label: "Enta-GO: Nendoroid order period (Japanese)" },
      { href: LAWSON, label: "Lawson Ticket: SNOW MIKU LIVE! 2027 (Japanese, checked December 28, 2026)" },
    ],
    events: ["05", "06", "07"].flatMap((d) => [["12:00", "13:00"], ["16:00", "17:00"]].map(([door, start]) => ({
      name: "SNOW MIKU LIVE! 2027", performer: "Hatsune Miku", start: `2027-02-${d}T${start}:00+09:00`, door: `2027-02-${d}T${door}:00+09:00`, venue: "Zepp Sapporo", city: "Sapporo", country: "JP", url: LIVE,
    }))),
    related: ["bts-arirang-japan-merch-tickets", "yoasobi-super-planet-singapore-merch"],
  },
];
