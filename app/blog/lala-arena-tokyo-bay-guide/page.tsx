import Link from "next/link";
import { Info, MapPin, Train, Wifi } from "lucide-react";
import { getBlogPost } from "@/data/blog-posts";
import { mochicoArticleMeta } from "../_components/mochico/meta";
import {
  ArticleAd,
  Bubble,
  Card,
  Checklist,
  Figure,
  H2,
  MochicoNudge,
  OfficialLinks,
  OshiArticleLayout,
  Sources,
  Tldr,
  Toc,
  oshiStyles as s,
  type TocItem,
  VenueBasics,
} from "../_components/oshi/OshiArticle";
import { VenueMap } from "../_components/oshi/VenueMap";

const post = getBlogPost("lala-arena-tokyo-bay-guide")!;
const CAMPAIGN = "lala-arena-tokyo-bay-guide";

export const metadata = mochicoArticleMeta(post, [
  "ララアリーナ 東京ベイ",
  "LaLa arena TOKYO-BAY",
  "ララアリーナ アクセス",
  "ララアリーナ コインロッカー",
  "ララアリーナ 駐車場",
  "ララアリーナ 南船橋 徒歩",
  "ララアリーナ 現金",
  "ララアリーナ Wi-Fi",
]);

const TOC: TocItem[] = [
  { id: "map", label: "場所と地図" },
  { id: "access", label: "行き方：JR南船橋駅 南口から徒歩6分" },
  { id: "locker", label: "コインロッカー（現金は使えない）" },
  { id: "food", label: "館内の飲食も現金不可（自販機は現金OK）" },
  { id: "wifi", label: "Wi-Fi・喫煙所・設備" },
  { id: "around", label: "まわりの施設（ららぽーと TOKYO-BAY）" },
  { id: "events", label: "これからの主な公演" },
  { id: "items", label: "持ち物チェックリスト" },
];

/** 自作の図：駅からの距離（公式の地図は使わず、公式サイトの文章をもとに編集部が描いた簡略図） */
function StationDiagram() {
  const rows = [
    { y: 50, name: "南船橋駅（JR京葉線・武蔵野線）南口", walk: "徒歩6分", w: 60, c: "#0a7bbf" },
    { y: 110, name: "船橋競馬場駅（京成本線）南口", walk: "徒歩16分", w: 180, c: "#0b4d78" },
  ];
  return (
    <svg viewBox="0 0 360 170" role="img" aria-labelledby="la-st-title la-st-desc">
      <title id="la-st-title">LaLa arena TOKYO-BAY の最寄り駅と徒歩時間（簡略図）</title>
      <desc id="la-st-desc">JR南船橋駅の南口から徒歩6分、京成の船橋競馬場駅の南口から徒歩16分。東京駅から約30分。</desc>
      <rect x="296" y="18" width="56" height="120" rx="14" fill="#0a7bbf" />
      <text x="324" y="72" fontSize="11" fontWeight="900" fill="#fff" textAnchor="middle">
        LaLa
      </text>
      <text x="324" y="88" fontSize="10" fontWeight="800" fill="#eaf6fc" textAnchor="middle">
        arena
      </text>
      {rows.map((r) => (
        <g key={r.name}>
          <text x="10" y={r.y - 12} fontSize="11" fontWeight="800" fill="#1f2a30">
            {r.name}
          </text>
          <line x1={290 - r.w} y1={r.y + 4} x2="290" y2={r.y + 4} stroke={r.c} strokeWidth="5" strokeLinecap="round" strokeDasharray="2 7" />
          <circle cx={290 - r.w} cy={r.y + 4} r="7" fill="#fff" stroke={r.c} strokeWidth="3" />
          <text x={Math.max(10, 280 - r.w)} y={r.y + 24} fontSize="11" fontWeight="900" fill={r.c}>
            {r.walk}
          </text>
        </g>
      ))}
      <text x="10" y="160" fontSize="10" fill="#4b5a63">
        東京駅から約30分（公式）。駐車場・駐輪場はなし
      </text>
    </svg>
  );
}

export default function Page() {
  return (
    <OshiArticleLayout
      post={post}
      theme="lala"
      heading={
        <>
          <mark>LaLa arena TOKYO-BAY</mark>ガイド：アクセス・ロッカー・飲食
        </>
      }
      heroLead="千葉・船橋の「LaLa arena TOKYO-BAY（ララアリーナ 東京ベイ）」。駐車場はない、コインロッカーも館内の飲食も現金が使えない（自販機は現金OK）など、初めてだと戸惑うポイントを、公式サイトの案内だけでまとめました。"
      stickers={["🏟️ 会場ガイド", "🚃 南船橋駅 徒歩6分", "💳 現金不可", "🛍️ ららぽーと"]}
      unofficialNote="この記事は、LaLa arena TOKYO-BAY 公式サイト（アクセス・よくあるご質問・施設案内・フロアガイド）と、ららぽーと TOKYO-BAY 公式サイトの来場者向けページをもとに ToolBoxJP 編集部がまとめた非公式のガイドです。公式サイトの写真・地図は著作権の案内により転載していないため、図は編集部が描いた簡略図です（2026年12月19日確認）。"
    >
      <p>
        LaLa arena TOKYO-BAY は、千葉県船橋市浜町2丁目5番15号にあるアリーナです。2024年4月に竣工し、コンサートなどのイベントが開かれています。
      </p>

      <Tldr
        items={[
          <>JR南船橋駅（京葉線・武蔵野線）の南口から徒歩6分。東京駅から約30分</>,
          <>駐車場・駐輪場・タクシー乗り場はなし。電車で行く</>,
          <>コインロッカーは1F 館外のサブアリーナ横。大8・中8・小100。現金は使えない（交通系IC・タッチ決済・QR）</>,
          <>館内の飲食店も現金不可。自動販売機だけは現金で買える</>,
          <>無料Wi-Fi「LaLa-arena-free-Wi-Fi」はメールアドレスなどでログインして使う</>,
        ]}
      />

      <Toc items={TOC} />

      <H2 id="map" num={1}>
        場所と地図
      </H2>
      <VenueMap name="LaLa arena TOKYO-BAY" lat={35.68381} lon={139.98973} caption="LaLa arena TOKYO-BAY（船橋市浜町2-5-15）。JR南船橋駅の南口から徒歩6分です。" />

      <VenueBasics
        venue="LaLa arena TOKYO-BAY"
        checked="2026年12月19日"
        rows={[
          { label: "住所", value: "千葉県船橋市浜町2丁目5番15号" },
          { label: "竣工", value: "2024年4月17日" },
          { label: "最寄り駅", value: "南船橋駅（JR京葉線・武蔵野線）南口から徒歩6分／船橋競馬場駅（京成本線）南口から徒歩16分" },
          { label: "東京駅から", value: "約30分" },
          { label: "駐車場", value: "なし（駐輪場・タクシー乗り場もなし）" },
          { label: "コインロッカー", value: "1F 館外 サブアリーナ横。大8・中8・小100。現金不可。主催者の判断で使えないことがある" },
          { label: "クローク", value: "公式に記載なし" },
          { label: "飲食", value: "2F コンコースの北側・南側に各2店舗。現金不可（自販機は現金可）" },
          { label: "Wi-Fi", value: "LaLa-arena-free-Wi-Fi（ログインが必要）" },
          { label: "喫煙", value: "イベントによる。仮設喫煙所は「場外2Fデッキ北西側」か「場外サブアリーナ付近」に設けられることがある" },
          { label: "ベビーケア", value: "2F に2か所。ベビーカー置き場はなし" },
        ]}
      />

      <H2 id="access" num={2}>
        行き方：JR南船橋駅 南口から徒歩6分
      </H2>
      <Figure caption="編集部作成。駅名と徒歩時間は LaLa arena TOKYO-BAY 公式サイトの「アクセス」によります。">
        <StationDiagram />
      </Figure>
      <ul>
        <li>
          <strong>JR南船橋駅</strong>（京葉線・武蔵野線）の<strong>南口</strong>から徒歩6分。東京駅からは約30分です。
        </li>
        <li>
          <strong>京成の船橋競馬場駅</strong>からは南口から徒歩16分。
        </li>
        <li>
          <strong>車・自転車では行けません</strong>。会場に駐車場・駐輪場はなく、タクシー乗り場もありません。京成船橋競馬場駅や JR津田沼駅からのバスは、ららぽーと TOKYO-BAY のアクセスページで案内されています。
        </li>
      </ul>
      <Bubble>終演後は南船橋駅が混み合うよ。交通系ICは先にチャージしておくと、改札もロッカーも止まらずに通れるね。</Bubble>

      <H2 id="locker" num={3}>
        コインロッカー（現金は使えない）
      </H2>
      <div className={s.tableWrap} role="region" aria-label="コインロッカーの料金" tabIndex={0}>
        <table className={s.table}>
          <thead>
            <tr>
              <th scope="col">サイズ</th>
              <th scope="col">数</th>
              <th scope="col">料金（最初の3時間）</th>
              <th scope="col">大きさ（幅×高さ×奥行）</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">大型</th>
              <td>8</td>
              <td>1,000円</td>
              <td>35×87×67cm</td>
            </tr>
            <tr>
              <th scope="row">中型</th>
              <td>8</td>
              <td>800円</td>
              <td>35×51×67cm</td>
            </tr>
            <tr>
              <th scope="row">小型</th>
              <td>100</td>
              <td>600円</td>
              <td>35×33×67cm</td>
            </tr>
          </tbody>
        </table>
      </div>
      <ul>
        <li>場所は <strong>1F 館外のサブアリーナ横</strong>。3時間を過ぎると1時間ごとに100円が加わります。</li>
        <li>
          <strong>支払いは交通系ICを含む電子マネー・タッチ決済のクレジットカード・QRコード決済</strong>で、現金は使えません。
        </li>
        <li>主催者の判断で使えないことがあります。大型・中型は合わせて16個しかないので、スーツケースは駅や宿に預けるのが安全です。荷物を預けられる宿は「<Link href="/blog/lala-arena-tokyo-bay-hotels">ららアリーナ東京ベイのホテル14軒</Link>」で絞り込めます。</li>
      </ul>

      <ArticleAd />

      <H2 id="food" num={4}>
        館内の飲食も現金不可（自販機は現金OK）
      </H2>
      <ul>
        <li>飲食店は <strong>2F コンコースの北側・南側に各2店舗</strong>。営業はイベントによって変わります。</li>
        <li>
          支払いは<strong>電子マネー（交通系IC含む）・タッチ決済のクレジットカード・QRコード決済</strong>。現金は使えません。
        </li>
        <li>
          <strong>自動販売機（1F・2F・4F）は現金で買えます</strong>。
        </li>
        <li>客席で食べてよいかはイベントによって違います。</li>
      </ul>

      <H2 id="wifi" num={5}>
        Wi-Fi・喫煙所・設備
      </H2>
      <ul>
        <li>
          <strong>無料Wi-Fi</strong>：SSID は「LaLa-arena-free-Wi-Fi」。メールアドレス・Facebook・X・d アカウントのどれかでログインします。つながるのは 1F エントランス、2F エントランスと北・南コンコース、4F 東コンコースなど。速度の保証はありません。
        </li>
        <li>
          <strong>喫煙</strong>：イベントによります。仮設の喫煙所は「場外2Fデッキ北西側」か「場外サブアリーナ付近」にできることがあります。
        </li>
        <li>
          <strong>ベビーケアルーム</strong>は 2F に2か所。多目的トイレ、エレベーター、車いす用のスロープがあります。ベビーカー置き場はありません。
        </li>
      </ul>

      <H2 id="around" num={6}>
        まわりの施設（ららぽーと TOKYO-BAY）
      </H2>
      <p>
        すぐ近くに<strong>ららぽーと TOKYO-BAY</strong> と<strong>ららテラス TOKYO-BAY</strong> があり、ららぽーとの公式サイトにアリーナに来る人向けの案内ページがあります。開場前の食事や、終演後の待ち合わせに便利です。TOHOシネマズ ららぽーと船橋や三井不動産アイスパーク船橋も案内されています。
      </p>
      <Card kind="info" label="イベントとのコラボ">
        <p>公演によっては、ららぽーと TOKYO-BAY でコラボキャンペーンが行われます（例：ILLIT の公演期間 12/21〜27）。各アーティストのお知らせを確認してください。</p>
      </Card>

      <H2 id="events" num={7}>
        これからの主な公演
      </H2>
      <ul>
        <li>
          <Link href="/blog/illit-press-start-encore-goods">ILLIT「PRESS START♥ ENCORE」（2026年12月23日・24日・26日・27日）</Link>：グッズ20種の価格、SMART ORDER の整理券、本人確認のルール。
        </li>
      </ul>

      <H2 id="items" num={8}>
        持ち物チェックリスト
      </H2>
      <Checklist
        title="LaLa arena TOKYO-BAY の持ち物"
        icon={<MapPin size={18} strokeWidth={2} />}
        items={[
          { must: true, text: "チャージした交通系ICカードかスマホ決済", why: "ロッカーも館内の飲食も現金不可" },
          { must: true, text: "チケット（スマホ）とモバイルバッテリー" },
          { text: "小銭", why: "自動販売機は現金で買える" },
          { text: "防寒着", why: "冬の海沿い。物販や入場を外で待つことがある" },
        ]}
      />

      <MochicoNudge title="買ったグッズを公演ごとに記録" campaign={CAMPAIGN}>
        <p>Mochico（モチコ）は、ライブのグッズを公演ごとに記録できる無料のツールです。買う予定と買ったものを分けて管理できます。</p>
      </MochicoNudge>

      <OfficialLinks
        items={[
          { href: "https://lalaarenatokyo-bay.com/access/", title: "アクセス", icon: <Train size={18} strokeWidth={2} /> },
          { href: "https://lalaarenatokyo-bay.com/faq/", title: "よくあるご質問", icon: <Info size={18} strokeWidth={2} /> },
          { href: "https://lalaarenatokyo-bay.com/facility/", title: "施設案内（ロッカー・飲食）", icon: <MapPin size={18} strokeWidth={2} /> },
          { href: "https://mitsui-shopping-park.com/lalaport/tokyo-bay/special/dekirukoto/", title: "ららぽーと TOKYO-BAY「南船橋エリアでできること」", icon: <Wifi size={18} strokeWidth={2} /> },
        ]}
      />
      <Sources
        items={[
          { href: "https://lalaarenatokyo-bay.com/access/", label: "LaLa arena TOKYO-BAY 公式「アクセス」（住所・最寄り駅・駐車場）2026年12月19日確認" },
          { href: "https://lalaarenatokyo-bay.com/faq/", label: "LaLa arena TOKYO-BAY 公式「よくあるご質問」（駐車場・自販機・喫煙・Wi-Fi）2026年12月19日確認" },
          { href: "https://lalaarenatokyo-bay.com/facility/", label: "LaLa arena TOKYO-BAY 公式「施設案内」（コインロッカー・飲食・支払い）2026年12月19日確認" },
          { href: "https://lalaarenatokyo-bay.com/floor/", label: "LaLa arena TOKYO-BAY 公式「フロアガイド」2026年12月19日確認" },
          { href: "https://lalaarenatokyo-bay.com/about/", label: "LaLa arena TOKYO-BAY 公式「施設概要」（東京駅から約30分）2026年12月19日確認" },
          { href: "https://lalaarenatokyo-bay.com/", label: "LaLa arena TOKYO-BAY 公式 トップ（2024年4月17日竣工のお知らせ）2026年12月19日確認" },
          { href: "https://mitsui-shopping-park.com/lalaport/tokyo-bay/special/dekirukoto/", label: "ららぽーと TOKYO-BAY「LaLa arena TOKYO-BAYをご利用いただくお客様必見 南船橋エリアでできること」2026年12月19日確認" },
        ]}
      />
    </OshiArticleLayout>
  );
}
