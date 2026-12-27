// ============================================================
// Mochico 公開 LP（/mochico）の文言。日本語が元（lib/mochico/content.ts・components/mochico/lp と同じ内容）
//   * 直訳ではなく、それぞれの言語のファンが普段使う言い方に合わせる
//     英語: merch / fave / Got it / Still need　繁体字: 周邊 / 推 / 已入手 / 未入手　韓国語: 굿즈 / 최애 / 보유 / 미보유
//   * 載せるのは実装済みの機能だけ（日本語版と同じ）
// ============================================================
import { BRAND, FAQ } from "@/lib/mochico/content";
import type { Locale } from "./locales";

type Scene = { tag: string; h3: [string, string]; p: string };
type Opt = { k: string; h3: string; p: string; li: [string, string, string] };

export interface LpDict {
  brand: { title: string; description: string; catch: string; ogAlt: string; ogL1: string; ogL2: string; ogL3: string; appCategory: string; os: string; browser: string; features: string[] };
  tag: string;
  h1: [string, string, string];
  lead: string;
  cta: string;
  howTo: string;
  facts: [string, string, string];
  marquee1: string[];
  marquee2: string[];
  names: { hero: string; scenes: string; share: string; plan: string; how: string; faq: string; final: string };
  scenes: { tag: string; h2: [string, string, string]; note: string; items: [Scene, Scene, Scene] };
  share: { tag: string; h2: [string, string, string]; lead: string };
  plan: { tag: string; h2: [string, string]; lead: string; note: string };
  how: { tag: string; h2: [string, string]; lead: string; copy: Opt; join: Opt; note: string; steps: [{ h3: string; p: string }, { h3: string; p: string }, { h3: string; p: string }] };
  faqTag: string;
  faqTitle: string;
  faq: { q: string; a: string }[];
  final: { h2: [string, string]; legal: string; terms: string; privacy: string; legalNote: string };
  dock: { now: string; start: string };
  demos: DemoDict;
}

export interface DemoDict {
  demo: string;
  progress: string;
  filter: string;
  all: string;
  notYet: string;
  got: string;
  hint: string;
  complete: string;
  owned: string;
  notOwned: string;
  goods: { badge: string; stand: string; light: string; card: string; towel: string; key: string; towelShort: string; standShort: string; badgeShort: string; badge3: string; venueKey: string };
  cats: { light: string; towel: string; stand: string; random: string; key: string };
  design: string;
  dec: string;
  inc: string;
  qty: string;
  rate: string;
  countdownAria: string;
  d: string;
  h: string;
  m: string;
  reserveStart: string;
  open: string;
  reserveEnd: string;
  left: string;
  saleStart: string;
  atVenue: string;
  who: string;
  users: [string, string, string];
  screen: string;
  listAria: string;
  hiddenTitle: string;
  hidden: [string, string, string, string];
  planTotal: string;
  points: string;
  unpriced: string;
  na: string;
}

/** {n} などの差し込み（クライアントにも渡せるよう、関数ではなく文字列で持つ） */
export const fill = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(v[k] ?? ""));

const ja: LpDict = {
  brand: {
    title: BRAND.title,
    description: BRAND.description,
    catch: BRAND.catch,
    ogAlt: "Mochico（モチコ）｜推しグッズを見やすく管理・共有",
    ogL1: "推しグッズ、ぜんぶここに。",
    ogL2: "リストはみんなで。持ってるものは、自分だけ。",
    ogL3: "Mochico モチコ ｜ 推しグッズを見やすく管理・共有",
    appCategory: "LifestyleApplication",
    os: "Web（iPhone・Android・パソコンのブラウザ）",
    browser: "最新のブラウザ（Safari・Chrome など）",
    features: [
      "ライブ・イベントごとのグッズ一覧（写真は1グッズ最大10枚・名前・価格・カテゴリ・概要）",
      "タップで取得済み・未取得を記録、個数（0〜9999）の記録、取得数と割合の表示",
      "ランダム商品（缶バッジ・トレカ等）の絵柄ごとの所持数と取得率",
      "商品名の検索・カテゴリ・並び替え、すべて・未取得・取得済みの絞り込み",
      "予約開始・予約締切・販売開始の登録と、締切までの残りの表示",
      "グッズ一覧のリンク共有（取得状況は本人だけに表示）",
      "ホーム画面への追加",
    ],
  },
  tag: "推しグッズ管理アプリ",
  h1: ["買ったら、", "タップ。", "それだけ。"],
  lead: "ライブ・イベントのグッズを写真つきで一覧に。持っているものはタップで記録。物販の列でも、通販の前でも、もう迷わない。",
  cta: "Mochicoをはじめる",
  howTo: "使い方を見る",
  facts: ["アプリのダウンロード不要", "メールに届くコードでログイン", "iPhone・Android・パソコン"],
  marquee1: ["物販の列で", "通販の注文前に", "缶バッジの集まり具合", "友達とリスト共有", "締切まであと何日", "ホーム画面に追加"],
  marquee2: ["買ったら、タップ", "持ってるものは、自分だけ", "重複買いしない", "写真つきで一覧", "いくら持っていくか先に分かる"],
  names: { hero: "グッズを記録", scenes: "こんな場面で", share: "友達と共有", plan: "当日までのチェック", how: "はじめ方", faq: "よくある質問", final: "はじめる" },
  scenes: {
    tag: "こんな場面で",
    h2: ["買い忘れも、", "重複買いも、", "もうしない。"],
    note: "画面はデモです。",
    items: [
      { tag: "物販の列で", h3: ["まだ持っていないものだけ、", "さっと確認。"], p: "「未取得」で絞り込めば、買うべきグッズだけが残ります。片手で操作できるから、長い列でも慌てません。" },
      { tag: "ランダムグッズに", h3: ["缶バッジもトレカも、", "絵柄ごとに何個あるか。"], p: "ランダム商品は絵柄ごとに所持数を記録。そろった割合もすぐ分かるので、あと何種類かがひと目で分かります。＋と−を押してみてください。" },
      { tag: "予約と販売の日程", h3: ["締切まで、", "あと何日か。"], p: "予約開始・予約締切・販売開始を登録しておけば、締切までの残りを表示。「気づいたら締切が過ぎていた」を防ぎます。" },
    ],
  },
  share: { tag: "友達と共有", h2: ["リストはみんなで。", "持ってるものは、", "自分だけ。"], lead: "共有URLを送れば、友達も同じグッズ一覧を使えます。でも「持ってる」のチェックは一人ひとり別々。名前を押して、同じリストの見え方を比べてみてください。" },
  plan: {
    tag: "当日までのチェック",
    h2: ["いくら持っていけば", "いいか、先に分かる。"],
    lead: "買う予定のグッズを選ぶと、必要な金額と点数をその場で合計。価格がまだ分からないグッズは合計に入れず、「価格未登録」として分けて表示します。",
    note: "開催までの日数や、カレンダーへの追加もここから。",
  },
  how: {
    tag: "はじめ方",
    h2: ["ゼロから作らなくても、", "始められる。"],
    lead: "「みんなのリスト」には、グッズがすでに入ったリストがあります。使い方は2通り。",
    copy: { k: "コピーして使う", h3: "自分専用のリストに", p: "新しいリストを自分のものとして作ります。", li: ["グッズの追加・削除・価格の修正が自由", "元のリストがあとで更新されても反映されない", "やめるときはリストを削除"] },
    join: { k: "参加して使う", h3: "公式のリストに参加", p: "Mochico 公式アカウントのリストを一緒に使います。", li: ["価格の訂正や追加グッズが自動で反映", "追加・修正したくなったら、あとから自分のリストにできる", "やめるときはリストから抜けるだけ"] },
    note: "どちらも「持ってる」のチェックと購入予定が使えて、あなたのチェックは他の人には見えません。",
    steps: [
      { h3: "ブラウザで開く", p: "アプリのダウンロードは不要。ホーム画面に追加すれば、次からアイコンで開けます。" },
      { h3: "メールのコードでログイン", p: "届いた6桁のコードを入れるだけ。パスワードを覚える必要はありません。" },
      { h3: "グッズを並べて、タップ", p: "写真を撮って登録するか、みんなのリストから選んで、買ったらタップ。" },
    ],
  },
  faqTag: "よくある質問",
  faqTitle: "Mochicoについての質問",
  faq: FAQ,
  final: { h2: ["次の推し活から、", "モチコと。"], legal: "Mochicoは ToolBoxJP が提供するサービスです。", terms: "利用規約", privacy: "プライバシーポリシー", legalNote: "" },
  dock: { now: "いま見ているところ", start: "はじめる" },
  demos: {
    demo: "デモ",
    progress: "{n} / {total} 取得",
    filter: "絞り込み",
    all: "すべて",
    notYet: "未取得",
    got: "取得済み",
    hint: "グッズをタップしてみて",
    complete: "コンプリート！",
    owned: "持ってる",
    notOwned: "まだ",
    goods: { badge: "ランダム缶バッジ", stand: "アクリルスタンド", light: "ペンライト", card: "トレカ", towel: "マフラータオル", key: "アクキー", towelShort: "タオル", standShort: "アクスタ", badgeShort: "缶バッジ", badge3: "ランダム缶バッジ ×3", venueKey: "会場限定アクキー" },
    cats: { light: "ライト", towel: "タオル", stand: "アクスタ", random: "ランダム", key: "アクキー" },
    design: "絵柄{n}",
    dec: "絵柄{n}を1つ減らす",
    inc: "絵柄{n}を1つ増やす",
    qty: "絵柄{n}の所持数",
    rate: "取得率（そろった絵柄の割合）",
    countdownAria: "予約締切まで あと{d}日{h}時間{m}分（デモ）",
    d: "日",
    h: "時間",
    m: "分",
    reserveStart: "予約開始",
    open: "受付中",
    reserveEnd: "予約締切",
    left: "あと{d}日",
    saleStart: "販売開始",
    atVenue: "会場で",
    who: "だれの画面か",
    users: ["Aさん", "Bさん", "Cさん"],
    screen: "{name}の画面",
    listAria: "{name}の画面：同じリストで、持っているのは{n}点",
    hiddenTitle: "相手に見えないもの",
    hidden: ["あなたの「持ってる」「持ってない」", "リストを作った人にも見えません", "共有されるのは、グッズの写真・名前・価格などの一覧だけ", "作った人がグッズを追加・修正すると、共有した人のリストにも反映"],
    planTotal: "購入予定の合計",
    points: "{n}点",
    unpriced: "（価格未登録{n}点）",
    na: "価格未登録",
  },
};

const en: LpDict = {
  brand: {
    title: "Mochico | Fan Merch Tracker — See What You've Got, Share Your List",
    description:
      "Mochico is a free web app for tracking your fan merch. Make a photo list of every item for a concert or event, tap what you've got, and never double-buy at the merch line again. Share the list with friends — your “Got it” checks stay private.",
    catch: "Share the list. Keep what you've got to yourself.",
    ogAlt: "Mochico — track your fan merch, share your list",
    ogL1: "All your fave's merch, in one place.",
    ogL2: "Share the list. Keep what you've got to yourself.",
    ogL3: "Mochico | Fan merch tracker",
    appCategory: "LifestyleApplication",
    os: "Web (browser on iPhone, Android and computers)",
    browser: "A recent browser (Safari, Chrome, etc.)",
    features: [
      "Merch lists per concert or event (up to 10 photos per item, name, price, category, notes)",
      "Tap to mark items as got / still need, track quantities (0–9999), see your count and percentage",
      "Random items (can badges, trading cards, etc.): quantity per design and completion rate",
      "Search by name, filter by category, sort, and show all / still need / got",
      "Pre-order start, pre-order deadline and on-sale dates, with time left until the deadline",
      "Share your merch list by link (your checks are visible only to you)",
      "Add to Home Screen",
    ],
  },
  tag: "Fan merch tracker",
  h1: ["Bought it? ", "Tap it.", "That's all."],
  lead: "Make a photo list of all the merch for a concert or event, and tap what you've got. No more guessing in the merch line or before you order online.",
  cta: "Start using Mochico",
  howTo: "See how it works",
  facts: ["No app to download", "Log in with a code sent by email", "iPhone, Android & computer"],
  marquee1: ["In the merch line", "Before ordering online", "How many badges you've got", "Share lists with friends", "Days left to pre-order", "Add to Home Screen"],
  marquee2: ["Bought it? Tap it", "What you've got stays private", "No more double-buying", "Photo lists", "Know your budget before you go"],
  names: { hero: "Track your merch", scenes: "When it helps", share: "Share with friends", plan: "Before the day", how: "Get started", faq: "FAQ", final: "Start" },
  scenes: {
    tag: "When it helps",
    h2: ["No more missed items. ", "No more double-buying. ", "Ever."],
    note: "Screens are demos.",
    items: [
      { tag: "In the merch line", h3: ["See only what you ", "still need."], p: "Filter by “Still need” and only the items left to buy remain. It works with one hand, so you stay calm even in a long line." },
      { tag: "For random merch", h3: ["Can badges, trading cards — ", "how many of each design."], p: "Log how many you have of each design. Your completion rate shows instantly, so you know how many are left at a glance. Try the + and − buttons." },
      { tag: "Pre-order & sale dates", h3: ["How many days ", "until the deadline."], p: "Add the pre-order start, deadline and on-sale date, and Mochico shows how much time is left. No more “Oh no, pre-orders already closed.”" },
    ],
  },
  share: { tag: "Share with friends", h2: ["Share the list. ", "Keep what you've got ", "to yourself."], lead: "Send the share link and your friends can use the same merch list. But everyone's “Got it” checks are separate. Tap a name to compare how the same list looks." },
  plan: {
    tag: "Before the day",
    h2: ["Know how much cash ", "to bring — ahead of time."],
    lead: "Pick the items you plan to buy and the total amount and item count add up instantly. Items without a price yet are left out of the total and shown as “Price not set.”",
    note: "You can also see days until the event and add it to your calendar.",
  },
  how: {
    tag: "Get started",
    h2: ["No need to start ", "from scratch."],
    lead: "“Community Lists” has ready-made lists with the merch already filled in. Use them in two ways.",
    copy: { k: "Copy & use", h3: "Make it your own", p: "Creates a new list that belongs to you.", li: ["Add, remove and fix prices freely", "Later updates to the original won't show up", "To stop, just delete the list"] },
    join: { k: "Join & use", h3: "Join the official list", p: "Use a list run by the official Mochico account, together with others.", li: ["Price fixes and new items show up automatically", "Want to edit? Make it your own list anytime", "To stop, just leave the list"] },
    note: "Both let you use “Got it” checks and your shopping plan — and nobody else can see your checks.",
    steps: [
      { h3: "Open it in your browser", p: "No app to download. Add it to your Home Screen to open it with an icon next time." },
      { h3: "Log in with an email code", p: "Just enter the 6-digit code you receive. No password to remember." },
      { h3: "List your merch and tap", p: "Snap photos to add items, or pick from Community Lists — then tap when you buy." },
    ],
  },
  faqTag: "FAQ",
  faqTitle: "Questions about Mochico",
  faq: [
    { q: "Do I need to download an app?", a: "No. Mochico is a web app that runs in your browser. Add it to your phone's Home Screen and you can open it from an icon like a regular app." },
    { q: "If I share a list, can others see which items I have?", a: "No. Only the event and the merch list (photos, names, prices, etc.) are shared. Your “Got it / Still need” checks are saved separately for each person — not even the list's creator can see them." },
    { q: "Can I add or edit items in a list someone shared with me?", a: "Only its creator can edit the shared list itself, and their changes show up for everyone. To edit it yourself, tap “Make it mine and edit” on the list's page — photos and your own checks come along, and the original isn't affected." },
    { q: "What's the difference between “Copy & use” and “Join & use” in Community Lists?", a: "“Copy & use” creates a new list just for you. You own it, so you can add or remove items and fix prices freely — but later updates to the original won't show up. “Join & use” lets you join a list run by the official Mochico account. Price fixes and new items show up automatically. You can't edit it as is, but you can make it your own list later from the list's page. Both let you use “Got it” checks and your shopping plan, and nobody else (including the list owner) can see your checks. To stop, delete the copied list, or simply leave the joined list." },
    { q: "How do I avoid buying the same item twice?", a: "Tap “Got it” right when you buy something. Check your list in the merch line or before ordering online, and you'll see what you have and what you still need, with photos." },
    { q: "Will my photos and data disappear if I change phones?", a: "No. Your data is saved to your account, so you can log in from another phone and see the same lists. Photos are resized automatically before upload, and location data is not saved." },
    { q: "How do I log in?", a: "Enter your email address and log in with the 6-digit code we send you. No password needed. (The email is in Japanese — look for the 6-digit number.)" },
    { q: "What happens to a shared list if its creator deletes their account?", a: "Lists you've already added stay available. The creator's information is removed and the list becomes read-only (no adding or editing items), but you can keep checking off what you've got as before." },
  ],
  final: { h2: ["Start your next ", "fan adventure with Mochico."], legal: "Mochico is a service by ToolBoxJP.", terms: "Terms of Use", privacy: "Privacy Policy", legalNote: "(Japanese only)" },
  dock: { now: "You're viewing", start: "Start" },
  demos: {
    demo: "Demo",
    progress: "{n} / {total} got",
    filter: "Filter",
    all: "All",
    notYet: "Still need",
    got: "Got",
    hint: "Tap an item!",
    complete: "Complete!",
    owned: "Got it",
    notOwned: "Not yet",
    goods: { badge: "Random can badge", stand: "Acrylic stand", light: "Light stick", card: "Trading card", towel: "Muffler towel", key: "Acrylic keychain", towelShort: "Towel", standShort: "Acrylic stand", badgeShort: "Can badge", badge3: "Random can badge ×3", venueKey: "Venue-only keychain" },
    cats: { light: "Light", towel: "Towel", stand: "Acrylic", random: "Random", key: "Keychain" },
    design: "Design {n}",
    dec: "Remove one of design {n}",
    inc: "Add one of design {n}",
    qty: "Quantity of design {n}",
    rate: "Completion (designs collected)",
    countdownAria: "{d} days {h} hours {m} minutes until the pre-order deadline (demo)",
    d: "days",
    h: "hrs",
    m: "min",
    reserveStart: "Pre-orders open",
    open: "Open now",
    reserveEnd: "Pre-order deadline",
    left: "{d} days left",
    saleStart: "On sale",
    atVenue: "At the venue",
    who: "Whose screen",
    users: ["A", "B", "C"],
    screen: "{name}'s screen",
    listAria: "{name}'s screen: same list, {n} items got",
    hiddenTitle: "What others can't see",
    hidden: ["Your “Got it” and “Still need” checks", "Not even the person who made the list", "Only the list itself is shared: photos, names, prices and so on", "When the creator adds or edits items, everyone's list updates too"],
    planTotal: "Planned total",
    points: "{n} items",
    unpriced: "({n} without price)",
    na: "Price not set",
  },
};

const zhTW: LpDict = {
  brand: {
    title: "Mochico｜追星周邊管理 App｜清楚管理、輕鬆分享",
    description:
      "Mochico 是免費的追星周邊管理網頁 App。把演唱會、活動的周邊做成附照片的清單，已入手的點一下就記錄。排周邊時、網購前都不再重複買。清單可以分享給朋友，「已入手」只有你自己看得到。",
    catch: "清單大家一起用，入手狀況只有自己知道。",
    ogAlt: "Mochico｜追星周邊管理、分享清單",
    ogL1: "推的周邊，全部收在這裡。",
    ogL2: "清單大家一起用，入手狀況只有自己知道。",
    ogL3: "Mochico ｜ 追星周邊管理 App",
    appCategory: "LifestyleApplication",
    os: "網頁（iPhone・Android・電腦的瀏覽器）",
    browser: "最新版瀏覽器（Safari・Chrome 等）",
    features: [
      "依演唱會・活動整理的周邊清單（每項最多 10 張照片・名稱・價格・分類・說明）",
      "點一下記錄已入手・未入手、記錄數量（0〜9999）、顯示入手數與比例",
      "隨機商品（徽章・小卡等）依款式記錄數量與收集率",
      "依名稱搜尋・分類・排序，篩選全部・未入手・已入手",
      "登錄預購開始・預購截止・開賣日，顯示距離截止還剩多久",
      "用連結分享周邊清單（入手狀況只有本人看得到）",
      "加入主畫面",
    ],
  },
  tag: "追星周邊管理 App",
  h1: ["買到了，", "點一下。", "就這樣。"],
  lead: "把演唱會、活動的周邊做成附照片的清單，已入手的點一下就記錄。不管是排周邊還是網購前，都不會再猶豫。",
  cta: "開始使用 Mochico",
  howTo: "看看怎麼用",
  facts: ["不用下載 App", "用信箱收到的驗證碼登入", "iPhone・Android・電腦都能用"],
  marquee1: ["排周邊時", "網購下單前", "徽章收集進度", "和朋友分享清單", "預購截止還剩幾天", "加入主畫面"],
  marquee2: ["買到了，點一下", "入手狀況只有自己知道", "不再重複買", "附照片的清單", "事先知道要帶多少錢"],
  names: { hero: "記錄周邊", scenes: "這些時候用得到", share: "和朋友分享", plan: "當天前的準備", how: "開始方式", faq: "常見問題", final: "開始使用" },
  scenes: {
    tag: "這些時候用得到",
    h2: ["不會漏買，", "也不會重複買，", "從此安心。"],
    note: "畫面為示範。",
    items: [
      { tag: "排周邊時", h3: ["只看還沒入手的，", "一眼確認。"], p: "篩選「未入手」，就只剩下該買的周邊。單手就能操作，排長長的隊伍也不慌。" },
      { tag: "隨機周邊", h3: ["徽章、小卡，", "每款各有幾個。"], p: "隨機商品可依款式記錄數量，收集率馬上算好，還差幾款一目了然。按按看＋和−吧。" },
      { tag: "預購與開賣日程", h3: ["距離截止，", "還剩幾天。"], p: "登錄預購開始、預購截止和開賣日，就會顯示距離截止還剩多久。不再發生「回過神來已經截止了」。" },
    ],
  },
  share: { tag: "和朋友分享", h2: ["清單大家一起用，", "入手狀況，", "只有自己知道。"], lead: "傳送分享網址，朋友也能用同一份周邊清單。但「已入手」的勾選是每個人分開的。點點看名字，比較同一份清單看起來有什麼不同。" },
  plan: {
    tag: "當天前的準備",
    h2: ["要帶多少錢，", "事先就知道。"],
    lead: "選好打算買的周邊，金額和件數馬上加總。還不知道價格的周邊不計入合計，會另外標示為「未登錄價格」。",
    note: "也能看到距離活動還有幾天，或加入行事曆。",
  },
  how: {
    tag: "開始方式",
    h2: ["不用從零開始，", "也能馬上用。"],
    lead: "「大家的清單」裡有已經填好周邊的清單。使用方式有兩種。",
    copy: { k: "複製使用", h3: "變成自己專屬的清單", p: "建立一份屬於你的新清單。", li: ["可以自由新增・刪除周邊、修改價格", "原清單之後更新也不會同步", "不用時刪除清單即可"] },
    join: { k: "加入使用", h3: "加入官方清單", p: "和大家一起使用 Mochico 官方帳號的清單。", li: ["價格修正和新增周邊會自動同步", "想修改時，之後可改成自己的清單", "不用時退出清單即可"] },
    note: "兩種都能使用「已入手」勾選和購買計畫，你的勾選其他人都看不到。",
    steps: [
      { h3: "用瀏覽器開啟", p: "不用下載 App。加入主畫面後，下次點圖示就能開啟。" },
      { h3: "用信箱驗證碼登入", p: "輸入收到的 6 位數驗證碼就好，不用記密碼。" },
      { h3: "排好周邊，點一下", p: "拍照登錄，或從大家的清單挑選，買到就點一下。" },
    ],
  },
  faqTag: "常見問題",
  faqTitle: "關於 Mochico 的問題",
  faq: [
    { q: "需要下載 App 嗎？", a: "不需要。Mochico 是用瀏覽器就能使用的網頁 App。加入手機主畫面後，之後就能像 App 一樣從圖示開啟。" },
    { q: "分享清單後，對方會看到我入手了哪些嗎？", a: "看不到。分享的只有活動和周邊清單（照片・名稱・價格等）。「已入手」「未入手」的狀態是每個人分開儲存的，連建立清單的人也看不到。" },
    { q: "別人分享的清單，我可以自己新增或編輯周邊嗎？", a: "分享的清單本身只有建立者能編輯，修改後會直接反映給所有人。想自己編輯時，在清單頁面點「改成自己的清單來編輯」，就會連同照片和你的紀錄變成你專屬的清單，不影響原清單。" },
    { q: "「大家的清單」的「複製使用」和「加入使用」有什麼不同？", a: "「複製使用」會建立一份你專屬的新清單。擁有者是你，可以自由新增・刪除周邊或修改價格，但原清單之後更新不會同步。「加入使用」是加入 Mochico 官方帳號的清單。價格修正和新增周邊會自動同步。雖然無法直接修改，但之後可以在清單頁面改成自己的清單再編輯。兩種都能使用「已入手」勾選和購買計畫，你的勾選其他人（包括清單擁有者）都看不到。不用時，複製的刪除清單、加入的退出清單即可。" },
    { q: "要怎麼用才能避免重複購買周邊？", a: "建議買到的當下就點「已入手」。排周邊或網購下單前看一下清單，有哪些、缺哪些，附照片一目了然。" },
    { q: "換手機的話，登錄的照片和資料會消失嗎？", a: "不會。資料存在帳號裡，用別的手機登入也能使用同樣的清單。照片上傳前會自動縮小，也不會儲存拍攝地點等位置資訊。" },
    { q: "要怎麼登入？", a: "輸入電子郵件地址後，用寄來的 6 位數驗證碼登入，不用記密碼。（郵件內容為日文，請找出信中的 6 位數字。）" },
    { q: "分享清單的建立者刪除帳號的話，我加入的清單會怎樣？", a: "已經加入的清單可以繼續使用。建立者的資訊會被刪除，清單變成無法新增・編輯周邊的唯讀清單，但你的入手狀況仍可照常記錄。" },
  ],
  final: { h2: ["下一次追星，", "就和 Mochico 一起。"], legal: "Mochico 是由 ToolBoxJP 提供的服務。", terms: "使用條款", privacy: "隱私權政策", legalNote: "（僅提供日文版）" },
  dock: { now: "目前位置", start: "開始使用" },
  demos: {
    demo: "示範",
    progress: "已入手 {n} / {total}",
    filter: "篩選",
    all: "全部",
    notYet: "未入手",
    got: "已入手",
    hint: "點點看周邊",
    complete: "全收集！",
    owned: "已入手",
    notOwned: "還沒",
    goods: { badge: "隨機徽章", stand: "壓克力立牌", light: "應援棒", card: "小卡", towel: "毛巾", key: "壓克力吊飾", towelShort: "毛巾", standShort: "立牌", badgeShort: "徽章", badge3: "隨機徽章 ×3", venueKey: "會場限定吊飾" },
    cats: { light: "應援棒", towel: "毛巾", stand: "立牌", random: "隨機", key: "吊飾" },
    design: "第{n}款",
    dec: "第{n}款減少 1 個",
    inc: "第{n}款增加 1 個",
    qty: "第{n}款的數量",
    rate: "收集率（已收集款式的比例）",
    countdownAria: "距離預購截止還剩 {d} 天 {h} 小時 {m} 分（示範）",
    d: "天",
    h: "小時",
    m: "分",
    reserveStart: "預購開始",
    open: "受理中",
    reserveEnd: "預購截止",
    left: "剩 {d} 天",
    saleStart: "開賣",
    atVenue: "會場販售",
    who: "誰的畫面",
    users: ["A", "B", "C"],
    screen: "{name} 的畫面",
    listAria: "{name} 的畫面：同一份清單，已入手 {n} 項",
    hiddenTitle: "對方看不到的",
    hidden: ["你的「已入手」「未入手」", "連建立清單的人也看不到", "分享的只有周邊的照片・名稱・價格等清單", "建立者新增・修改周邊後，分享對象的清單也會同步"],
    planTotal: "購買計畫合計",
    points: "{n} 項",
    unpriced: "（未登錄價格 {n} 項）",
    na: "未登錄價格",
  },
};

const ko: LpDict = {
  brand: {
    title: "Mochico｜최애 굿즈 관리 앱｜한눈에 관리하고 공유하기",
    description:
      "Mochico는 무료 굿즈 관리 웹앱이에요. 콘서트・이벤트 굿즈를 사진과 함께 리스트로 만들고, 가진 굿즈는 탭 한 번으로 기록. MD 줄에서도 온라인 주문 전에도 중복 구매 걱정 끝. 리스트는 친구와 공유할 수 있고, '보유'는 나만 볼 수 있어요.",
    catch: "리스트는 다 같이, 보유 현황은 나만.",
    ogAlt: "Mochico｜최애 굿즈 관리・리스트 공유",
    ogL1: "최애 굿즈, 전부 여기에.",
    ogL2: "리스트는 다 같이, 보유 현황은 나만.",
    ogL3: "Mochico ｜ 최애 굿즈 관리 앱",
    appCategory: "LifestyleApplication",
    os: "웹 (iPhone・Android・PC 브라우저)",
    browser: "최신 브라우저 (Safari・Chrome 등)",
    features: [
      "콘서트・이벤트별 굿즈 리스트 (굿즈당 사진 최대 10장・이름・가격・카테고리・설명)",
      "탭으로 보유・미보유 기록, 수량(0〜9999) 기록, 보유 수와 비율 표시",
      "랜덤 굿즈(캔뱃지・트레카 등)의 디자인별 보유 수와 수집률",
      "굿즈 이름 검색・카테고리・정렬, 전체・미보유・보유 필터",
      "예약 시작・예약 마감・판매 시작 등록과 마감까지 남은 시간 표시",
      "링크로 굿즈 리스트 공유 (보유 현황은 본인만 볼 수 있음)",
      "홈 화면에 추가",
    ],
  },
  tag: "최애 굿즈 관리 앱",
  h1: ["샀다면, ", "탭.", "그게 끝."],
  lead: "콘서트・이벤트 굿즈를 사진과 함께 리스트로. 가진 굿즈는 탭 한 번으로 기록. MD 줄에서도, 온라인 주문 전에도 더 이상 헷갈리지 않아요.",
  cta: "Mochico 시작하기",
  howTo: "사용법 보기",
  facts: ["앱 다운로드 필요 없음", "메일로 받은 코드로 로그인", "iPhone・Android・PC"],
  marquee1: ["MD 줄에서", "온라인 주문 전에", "캔뱃지 모은 현황", "친구와 리스트 공유", "마감까지 며칠 남았는지", "홈 화면에 추가"],
  marquee2: ["샀다면, 탭", "보유 현황은 나만", "중복 구매 없이", "사진으로 한눈에", "얼마 챙겨 갈지 미리 알기"],
  names: { hero: "굿즈 기록", scenes: "이럴 때", share: "친구와 공유", plan: "당일까지 체크", how: "시작하는 법", faq: "자주 묻는 질문", final: "시작하기" },
  scenes: {
    tag: "이럴 때",
    h2: ["깜빡 놓치는 것도, ", "중복 구매도, ", "이제 그만."],
    note: "화면은 데모예요.",
    items: [
      { tag: "MD 줄에서", h3: ["아직 없는 것만 ", "빠르게 확인."], p: "'미보유'로 필터하면 사야 할 굿즈만 남아요. 한 손으로 조작할 수 있어서 긴 줄에서도 당황하지 않아요." },
      { tag: "랜덤 굿즈", h3: ["캔뱃지도 트레카도 ", "디자인별로 몇 개인지."], p: "랜덤 굿즈는 디자인별로 보유 수를 기록해요. 수집률도 바로 나와서 몇 종 남았는지 한눈에 알 수 있어요. +와 −를 눌러 보세요." },
      { tag: "예약・판매 일정", h3: ["마감까지 ", "며칠 남았는지."], p: "예약 시작・예약 마감・판매 시작을 등록해 두면 마감까지 남은 시간을 보여 줘요. '정신 차려 보니 마감' 같은 일은 이제 없어요." },
    ],
  },
  share: { tag: "친구와 공유", h2: ["리스트는 다 같이. ", "보유 현황은 ", "나만."], lead: "공유 URL을 보내면 친구도 같은 굿즈 리스트를 쓸 수 있어요. 하지만 '보유' 체크는 각자 따로따로. 이름을 눌러 같은 리스트가 어떻게 다르게 보이는지 비교해 보세요." },
  plan: {
    tag: "당일까지 체크",
    h2: ["얼마 챙겨 가면 ", "될지 미리 알 수 있어요."],
    lead: "살 예정인 굿즈를 고르면 필요한 금액과 개수를 바로 합계. 아직 가격을 모르는 굿즈는 합계에 넣지 않고 '가격 미등록'으로 따로 보여 줘요.",
    note: "개최까지 남은 날짜 확인이나 캘린더 추가도 여기서.",
  },
  how: {
    tag: "시작하는 법",
    h2: ["처음부터 만들지 않아도 ", "시작할 수 있어요."],
    lead: "'모두의 리스트'에는 굿즈가 미리 들어 있는 리스트가 있어요. 쓰는 방법은 두 가지.",
    copy: { k: "복사해서 쓰기", h3: "나만의 리스트로", p: "새 리스트를 내 것으로 만들어요.", li: ["굿즈 추가・삭제・가격 수정 자유", "원래 리스트가 나중에 업데이트되어도 반영 안 됨", "그만둘 땐 리스트 삭제"] },
    join: { k: "참여해서 쓰기", h3: "공식 리스트에 참여", p: "Mochico 공식 계정의 리스트를 함께 써요.", li: ["가격 수정・추가 굿즈가 자동 반영", "수정하고 싶으면 나중에 내 리스트로 만들 수 있어요", "그만둘 땐 리스트에서 나가기만 하면 끝"] },
    note: "둘 다 '보유' 체크와 구매 예정을 쓸 수 있고, 내 체크는 다른 사람에게 보이지 않아요.",
    steps: [
      { h3: "브라우저로 열기", p: "앱 다운로드 필요 없어요. 홈 화면에 추가하면 다음부터 아이콘으로 열 수 있어요." },
      { h3: "메일 코드로 로그인", p: "받은 6자리 코드만 입력하면 끝. 비밀번호를 외울 필요 없어요." },
      { h3: "굿즈를 정리하고 탭", p: "사진을 찍어 등록하거나 모두의 리스트에서 골라서, 사면 탭." },
    ],
  },
  faqTag: "자주 묻는 질문",
  faqTitle: "Mochico에 대해 자주 묻는 질문",
  faq: [
    { q: "앱을 다운로드해야 하나요?", a: "필요 없어요. Mochico는 브라우저에서 쓰는 웹앱이에요. 스마트폰 홈 화면에 추가하면 다음부터 앱처럼 아이콘으로 열 수 있어요." },
    { q: "리스트를 공유하면 내가 가진 굿즈도 상대에게 보이나요?", a: "보이지 않아요. 공유되는 건 이벤트와 굿즈 리스트(사진・이름・가격 등)뿐이에요. '보유'・'미보유' 상태는 각자 따로 저장되고, 리스트를 만든 사람에게도 보이지 않아요." },
    { q: "공유받은 리스트에 굿즈를 직접 추가・수정할 수 있나요?", a: "공유받은 리스트 자체는 만든 사람만 수정할 수 있고, 수정하면 모두에게 그대로 반영돼요. 직접 수정하고 싶다면 리스트 화면에서 '내 리스트로 만들어 수정하기'를 누르세요. 사진과 내 기록까지 나만의 리스트로 가져오고, 원래 리스트에는 영향이 없어요." },
    { q: "'모두의 리스트'의 '복사해서 쓰기'와 '참여해서 쓰기'는 뭐가 다른가요?", a: "'복사해서 쓰기'는 나만의 새 리스트를 만들어요. 주인이 나라서 굿즈 추가・삭제나 가격 수정을 자유롭게 할 수 있지만, 원래 리스트가 나중에 업데이트되어도 반영되지 않아요. '참여해서 쓰기'는 Mochico 공식 계정의 리스트에 참여해요. 가격 수정이나 추가 굿즈는 자동으로 반영돼요. 그대로는 수정할 수 없지만, 나중에 리스트 화면에서 내 리스트로 만들면 수정할 수 있어요. 둘 다 '보유' 체크와 구매 예정을 쓸 수 있고, 내 체크는 다른 사람(리스트 주인 포함)에게 보이지 않아요. 그만두고 싶을 땐 복사는 리스트 삭제, 참여는 리스트에서 나가기만 하면 돼요." },
    { q: "굿즈 중복 구매를 막으려면 어떻게 쓰면 좋나요?", a: "산 그 자리에서 '보유'를 탭해 두는 걸 추천해요. MD 줄이나 온라인 주문 전에 리스트를 보면 가진 것과 없는 것을 사진으로 한눈에 알 수 있어요." },
    { q: "기기를 바꾸면 등록한 사진과 데이터가 사라지나요?", a: "사라지지 않아요. 데이터는 계정에 저장되어 다른 스마트폰으로 로그인해도 같은 리스트를 쓸 수 있어요. 사진은 업로드 전에 자동으로 줄어들고, 촬영 장소 같은 위치 정보는 저장되지 않아요." },
    { q: "어떻게 로그인하나요?", a: "이메일 주소를 입력하면 오는 6자리 코드로 로그인해요. 비밀번호를 외울 필요 없어요. (메일은 일본어로 와요. 메일 안의 6자리 숫자를 찾아 주세요.)" },
    { q: "공유 리스트를 만든 사람이 탈퇴하면 추가한 리스트는 어떻게 되나요?", a: "이미 추가한 리스트는 그대로 계속 쓸 수 있어요. 만든 사람의 정보는 삭제되고 굿즈 추가・수정이 안 되는 읽기 전용 리스트가 되지만, 내 보유 현황은 지금처럼 기록할 수 있어요." },
  ],
  final: { h2: ["다음 덕질부터, ", "Mochico와 함께."], legal: "Mochico는 ToolBoxJP가 제공하는 서비스예요.", terms: "이용약관", privacy: "개인정보 처리방침", legalNote: "(일본어로만 제공)" },
  dock: { now: "지금 보는 곳", start: "시작하기" },
  demos: {
    demo: "데모",
    progress: "{n} / {total} 보유",
    filter: "필터",
    all: "전체",
    notYet: "미보유",
    got: "보유",
    hint: "굿즈를 탭해 보세요",
    complete: "컴플리트!",
    owned: "보유",
    notOwned: "아직",
    goods: { badge: "랜덤 캔뱃지", stand: "아크릴 스탠드", light: "응원봉", card: "트레카", towel: "머플러 타월", key: "아크릴 키링", towelShort: "타월", standShort: "아크스탠", badgeShort: "캔뱃지", badge3: "랜덤 캔뱃지 ×3", venueKey: "현장 한정 키링" },
    cats: { light: "응원봉", towel: "타월", stand: "아크스탠", random: "랜덤", key: "키링" },
    design: "디자인 {n}",
    dec: "디자인 {n} 하나 빼기",
    inc: "디자인 {n} 하나 더하기",
    qty: "디자인 {n} 보유 수",
    rate: "수집률 (모은 디자인 비율)",
    countdownAria: "예약 마감까지 {d}일 {h}시간 {m}분 남음 (데모)",
    d: "일",
    h: "시간",
    m: "분",
    reserveStart: "예약 시작",
    open: "접수 중",
    reserveEnd: "예약 마감",
    left: "{d}일 남음",
    saleStart: "판매 시작",
    atVenue: "현장 판매",
    who: "누구의 화면인지",
    users: ["A", "B", "C"],
    screen: "{name}의 화면",
    listAria: "{name}의 화면: 같은 리스트에서 보유 {n}종",
    hiddenTitle: "상대에게 보이지 않는 것",
    hidden: ["나의 '보유'・'미보유'", "리스트를 만든 사람에게도 안 보여요", "공유되는 건 굿즈 사진・이름・가격 같은 리스트뿐", "만든 사람이 굿즈를 추가・수정하면 공유받은 리스트에도 반영"],
    planTotal: "구매 예정 합계",
    points: "{n}종",
    unpriced: "(가격 미등록 {n}종)",
    na: "가격 미등록",
  },
};

export const LP_DICT: Record<Locale, LpDict> = { ja, en, "zh-TW": zhTW, ko };
