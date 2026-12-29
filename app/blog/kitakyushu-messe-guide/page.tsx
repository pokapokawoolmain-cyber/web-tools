import Link from "next/link";
import { Car, Info, MapPin, Train } from "lucide-react";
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

const post = getBlogPost("kitakyushu-messe-guide")!;
const CAMPAIGN = "kitakyushu-messe-guide";

export const metadata = mochicoArticleMeta(post, [
  "北九州メッセ",
  "北九州メッセ アクセス",
  "北九州メッセ コインロッカー",
  "北九州メッセ 駐車場",
  "北九州メッセ 小倉駅 徒歩",
  "北九州メッセ ライブ",
  "北九州メッセ 食事",
  "西日本総合展示場 新館",
]);

const TOC: TocItem[] = [
  { id: "map", label: "場所と地図" },
  { id: "access", label: "行き方：小倉駅 新幹線口から徒歩約5分" },
  { id: "parking", label: "駐車場（AIM地下・西日本総合展示場）" },
  { id: "locker", label: "コインロッカー（1回100円）" },
  { id: "food", label: "食事・売店・Wi-Fi・喫煙所" },
  { id: "hall", label: "会場の広さとつくり" },
  { id: "events", label: "これからの主な公演" },
  { id: "items", label: "持ち物チェックリスト" },
];

/** 自作の図：小倉駅からの位置関係（公式の地図は使わず、公式サイトの文章をもとに編集部が描いた簡略図） */
function KokuraDiagram() {
  return (
    <svg viewBox="0 0 360 230" role="img" aria-labelledby="kk-title kk-desc">
      <title id="kk-title">JR小倉駅 新幹線口から北九州メッセへの位置関係（簡略図）</title>
      <desc id="kk-desc">
        北九州メッセは JR小倉駅の北側、新幹線口から徒歩約5分。動く歩道で行ける。小倉駅新幹線口のバス停から徒歩5分、西鉄小倉駅バスセンターから徒歩8分。周辺に AIM と西日本総合展示場、北九州国際会議場がある（位置関係は省略）。
      </desc>
      <rect x="0" y="0" width="360" height="44" fill="#d8ecf8" />
      <text x="14" y="27" fontSize="11" fontWeight="700" fill="#154a78">
        北側
      </text>
      <rect x="132" y="56" width="120" height="66" rx="14" fill="#1f6fb2" />
      <text x="192" y="86" fontSize="14" fontWeight="900" fill="#fff" textAnchor="middle">
        北九州メッセ
      </text>
      <text x="192" y="104" fontSize="10" fill="#e6f1fb" textAnchor="middle">
        浅野3-8-1
      </text>
      <text x="180" y="140" fontSize="10" fill="#154a78" textAnchor="middle">
        周辺に 西日本総合展示場（本館）・AIM・北九州国際会議場
      </text>
      <path d="M192 178 L192 150" stroke="#f29a52" strokeWidth="5" strokeDasharray="2 8" strokeLinecap="round" />
      <text x="202" y="168" fontSize="11" fontWeight="900" fill="#c2621c">
        徒歩約5分（動く歩道）
      </text>
      <rect x="40" y="180" width="280" height="40" rx="12" fill="#fff4ea" stroke="#f2b880" />
      <text x="180" y="198" fontSize="12.5" fontWeight="900" fill="#1f2a30" textAnchor="middle">
        JR小倉駅（新幹線口＝北口）
      </text>
      <text x="180" y="213" fontSize="10" fill="#5b4a3c" textAnchor="middle">
        博多駅から新幹線で約21分
      </text>
    </svg>
  );
}

export default function Page() {
  return (
    <OshiArticleLayout
      post={post}
      theme="kitakyushu"
      heading={
        <>
          <mark>北九州メッセ</mark>ガイド：アクセス・ロッカー・駐車場・食事
        </>
      }
      heroLead="JR小倉駅の新幹線口から歩いて約5分、旧「西日本総合展示場 新館」の北九州メッセ。動く歩道で行ける近さ、1回100円のコインロッカー、AIM のフードコートと売店、2つの駐車場の料金まで、運営する北九州観光コンベンション協会の案内だけでまとめました。"
      stickers={["🏟️ 会場ガイド", "🚄 小倉駅 徒歩5分", "🔐 ロッカー100円", "🍜 AIMフードコート"]}
      unofficialNote="この記事は、北九州メッセを運営する公益財団法人北九州観光コンベンション協会のサイト（アクセス・施設概要・サービス施設）と福岡県観光連盟の観光サイトをもとに ToolBoxJP 編集部がまとめた非公式のガイドです。公式サイトの写真・地図は著作権の案内により転載していないため、図は編集部が描いた簡略図です（2026年12月19日確認）。"
    >
      <p>
        北九州メッセは、福岡県北九州市小倉北区浅野3-8-1 にある展示場です。以前は「西日本総合展示場 新館」と呼ばれていて、周辺には西日本総合展示場（本館）・AIM・北九州国際会議場があります。運営は公益財団法人北九州観光コンベンション協会。展示場ですが、コンサートの会場としても使われます。
      </p>

      <Tldr
        items={[
          <>JR小倉駅の新幹線口から徒歩約5分。動く歩道で行ける。博多駅から新幹線で約21分</>,
          <>館内のコインロッカーは1回100円（使い終わると100円は戻る）。イベントの配置によって使えないこともある</>,
          <>食事は AIM 2F のフードコート（10:00〜19:00）と売店（8:00〜17:00）。駅ビル VIERRA 小倉にも店がある</>,
          <>駐車場は AIM 地下（最大800円）と西日本総合展示場（土日祝 最大800円）。高額紙幣は使えない。駐輪場はなし</>,
          <>無料Wi-Fi「nishitenwifi」（パスワードなし）。ただしイベントによっては使えない</>,
        ]}
      />

      <Toc items={TOC} />

      <H2 id="map" num={1}>
        場所と地図
      </H2>
      <VenueMap
        name="北九州メッセ"
        lat={33.8888}
        lon={130.8852}
        zoom={0.005}
        marker={false}
        caption="小倉駅の北側、西日本総合展示場・北九州国際会議場の一帯です（地図データに建物名がないため、範囲だけを表示しています）。"
      />

      <VenueBasics
        venue="北九州メッセ"
        checked="2026年12月19日"
        rows={[
          { label: "住所", value: "〒802-0001 福岡県北九州市小倉北区浅野3-8-1" },
          { label: "運営", value: "公益財団法人北九州観光コンベンション協会（サービス課 093-541-5931）" },
          { label: "電車", value: "JR小倉駅 新幹線口から徒歩約5分（動く歩道あり）。博多駅から約21分、新大阪駅から約2時間16分" },
          { label: "バス", value: "小倉駅新幹線口バス停から徒歩5分／西鉄小倉駅バスセンターから徒歩8分" },
          { label: "飛行機", value: "福岡空港から約26分（電車）、北九州空港から車で約35分" },
          { label: "駐車場", value: "AIM地下駐車場・西日本総合展示場駐車場（料金は下の表）。駐輪場はなし" },
          { label: "コインロッカー", value: "館内にあり。1回100円（使用後に返却）。両替はできない。イベントの配置で使えない場合あり" },
          { label: "クローク", value: "常設の案内はなし（過去に大型コンサートで臨時の手荷物預かり所が設けられたことはある）" },
          { label: "食事", value: "AIM 2F フードコート 10:00〜19:00、AIM 2F 売店 8:00〜17:00、駅ビル VIERRA 小倉" },
          { label: "Wi-Fi", value: "nishitenwifi（パスワードなし）。イベントによっては使えない" },
          { label: "喫煙", value: "施設内は禁煙。館内外の喫煙所を利用" },
          { label: "バリアフリー", value: "オストメイト対応トイレ（A・C展示場 東側）、ユニバーサルシート付きトイレ（B展示場 東側）、車いすの無料貸し出し（管理室）" },
        ]}
      />

      <H2 id="access" num={2}>
        行き方：小倉駅 新幹線口から徒歩約5分
      </H2>
      <Figure caption="編集部作成。位置関係と所要時間は北九州観光コンベンション協会の「アクセス」によります。">
        <KokuraDiagram />
      </Figure>
      <ul>
        <li>
          <strong>JR小倉駅の「新幹線口」から出ます</strong>。在来線の改札を出たら、新幹線口（北側）へ。公式の案内では徒歩約5分で、動く歩道で行けます。南側の小倉城口に出てしまうと遠回りになるので注意。
        </li>
        <li>
          <strong>遠征の目安</strong>：博多駅から約21分、新大阪駅から約2時間16分、福岡空港から約26分。北九州空港からは車で約35分です。
        </li>
        <li>
          <strong>バス</strong>：小倉駅新幹線口のバス停から徒歩5分、西鉄小倉駅バスセンターから徒歩8分。
        </li>
      </ul>
      <Bubble>帰りは小倉駅に人が集中するよ。新幹線で帰る人は、指定席の時刻に余裕をもたせて、きっぷは先に買っておこう。</Bubble>

      <H2 id="parking" num={3}>
        駐車場（AIM地下・西日本総合展示場）
      </H2>
      <div className={s.tableWrap} role="region" aria-label="駐車場の料金" tabIndex={0}>
        <table className={s.table}>
          <thead>
            <tr>
              <th scope="col">駐車場</th>
              <th scope="col">時間</th>
              <th scope="col">料金</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">AIM地下駐車場</th>
              <td>7:30〜24:00（24:00〜7:30 は入出庫不可）</td>
              <td>30分150円、当日最大800円、宿泊1,200円</td>
            </tr>
            <tr>
              <th scope="row">西日本総合展示場駐車場</th>
              <td>24時間</td>
              <td>30分150円。最大 平日600円／土日祝800円（8時〜翌朝8時）</td>
            </tr>
          </tbody>
        </table>
      </div>
      <ul>
        <li>どちらも5千円札・1万円札は使えません。千円札と小銭を用意しておきましょう。</li>
        <li>AIM地下は長さ5.0m・幅2.0m・高さ2.1m 以下の車まで。障害者割引（半額）は AIM地下だけです。</li>
        <li>催事の設営・撤去で一部が使えないことがあります。駐車台数は公式に記載がなく、ライブの日は満車になることも考えて、電車で行くのが確実です。</li>
        <li>
          <strong>自転車を止める場所はありません</strong>（敷地内に駐輪場なし）。
        </li>
      </ul>

      <ArticleAd />

      <H2 id="locker" num={4}>
        コインロッカー（1回100円）
      </H2>
      <ul>
        <li>
          <strong>エントランス</strong>と、<strong>A・B・C 展示場のレストスペース</strong>にコインロッカーがあります。サイズは3種類です。
        </li>
        <li>
          <strong>料金は1回100円</strong>で、使い終わると100円が戻ってきます。<strong>両替はできない</strong>ので、100円玉を何枚か持っていきましょう。
        </li>
        <li>イベントの配置によっては使えないことがあります。貴重品や生ものは入れないように案内されています。</li>
      </ul>
      <Card kind="point" label="遠征の大きな荷物は小倉駅で">
        <p>会場のロッカーはイベントによって使えないこともあるので、スーツケースは小倉駅のロッカーや宿に預けてから来ると安心です。</p>
      </Card>

      <H2 id="food" num={5}>
        食事・売店・Wi-Fi・喫煙所
      </H2>
      <ul>
        <li>
          <strong>AIM 2F フードコート</strong>（10:00〜19:00）：そば・うどんの「麺処 ぼくの店」、洋食の「POCO A POCO」、ラーメンの「壱頑心龍 壱番亭」の3店。不定休の店もあります。
        </li>
        <li>
          <strong>AIM 2F 売店</strong>（8:00〜17:00）：お弁当・パン・飲み物・お菓子。
        </li>
        <li>
          <strong>VIERRA 小倉</strong>：JR小倉駅 新幹線改札口の正面にある駅ビルで、カフェやレストラン、おみやげ店があります（北九州メッセから徒歩5分）。
        </li>
        <li>
          <strong>Wi-Fi</strong>：「nishitenwifi」（パスワードなし）。イベントによっては使えず、混雑すると速度が落ちます。
        </li>
        <li>
          <strong>喫煙</strong>：施設内は禁煙で、館内外の喫煙所を使います。
        </li>
      </ul>

      <H2 id="hall" num={6}>
        会場の広さとつくり
      </H2>
      <p>
        展示場は<strong>全体で 8,000㎡（107m×75m）の柱のない空間</strong>で、天井の高さは有効13m。A・B・C の3つに分けて使うこともできます（1区画 36m×75m）。座席の並びや入口の位置はコンサートごとに違うので、主催者の案内と当日の会場図を確認してください。
      </p>

      <H2 id="events" num={7}>
        これからの主な公演
      </H2>
      <ul>
        <li>
          <Link href="/blog/the-rampage-countdown-2026-2027-goods">THE RAMPAGE「COUNTDOWN LIVE 2026→2027」（2026年12月31日）</Link>：開場20:30・開演22:00。会場販売は 17:30〜開演後約30分（場外の特設売場）。
        </li>
        <li>
          <Link href="/blog/niziu-fes-2026-goods">NiziU「Who? U! NiziU Fes.」（2026年12月19日・20日）</Link>：12/19 は開場16:00・開演17:00、12/20 は開場15:00・開演16:00。会場販売は両日 11:00〜開演後30分。
        </li>
      </ul>

      <H2 id="items" num={8}>
        持ち物チェックリスト
      </H2>
      <Checklist
        title="北九州メッセの持ち物"
        icon={<MapPin size={18} strokeWidth={2} />}
        items={[
          { must: true, text: "チケット（スマホ）とモバイルバッテリー" },
          { must: true, text: "100円玉を数枚", why: "ロッカーは100円（あとで戻る）。両替はできない" },
          { must: true, text: "千円札", why: "駐車場は5千円札・1万円札が使えない" },
          { text: "オペラグラス", why: "後方の席になったとき用" },
          { text: "防寒着", why: "冬は物販や入場を外で待つことがある" },
        ]}
      />

      <MochicoNudge title="買ったグッズを公演ごとに記録" campaign={CAMPAIGN}>
        <p>Mochico（モチコ）は、ライブのグッズを公演ごとに記録できる無料のツールです。買う予定と買ったものを分けて管理できます。</p>
      </MochicoNudge>

      <OfficialLinks
        items={[
          { href: "https://hello-kitakyushu.or.jp/access/", title: "アクセス・駐車場", icon: <Train size={18} strokeWidth={2} /> },
          { href: "https://hello-kitakyushu.or.jp/facility/", title: "サービス施設（ロッカー・飲食・Wi-Fi）", icon: <Info size={18} strokeWidth={2} /> },
          { href: "https://hello-kitakyushu.or.jp/messe/detail/", title: "北九州メッセ 施設概要", icon: <MapPin size={18} strokeWidth={2} /> },
          { href: "https://hello-kitakyushu.or.jp/visitor/", title: "ご来場のみなさまへ（お知らせ）", icon: <Car size={18} strokeWidth={2} /> },
        ]}
      />
      <Sources
        items={[
          { href: "https://hello-kitakyushu.or.jp/access/", label: "北九州観光コンベンション協会「アクセス」（電車・バス・車・駐車場の料金）2026年12月19日確認" },
          { href: "https://hello-kitakyushu.or.jp/facility/", label: "北九州観光コンベンション協会「サービス施設」（コインロッカー・飲食・Wi-Fi・喫煙・バリアフリー）2026年12月19日確認" },
          { href: "https://hello-kitakyushu.or.jp/messe/detail/", label: "北九州観光コンベンション協会「北九州メッセ 施設概要」（広さ・天井高）2026年12月19日確認" },
          { href: "https://hello-kitakyushu.or.jp/visitor/", label: "北九州観光コンベンション協会「ご来場のみなさまへ」2026年12月19日確認" },
          { href: "https://www.crossroadfukuoka.jp/spot/16521", label: "福岡県観光連盟 クロスロードふくおか「西日本総合展示場・北九州メッセ」（住所・旧通称）2026年12月19日確認" },
        ]}
      />
    </OshiArticleLayout>
  );
}
