import Link from "next/link";
import { Info, MapPin, Train, Utensils } from "lucide-react";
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
import { VenueStayFrame } from "@/components/affiliate/frames";

const post = getBlogPost("ig-arena-guide")!;
const CAMPAIGN = "ig-arena-guide";

export const metadata = mochicoArticleMeta(post, [
  "IGアリーナ",
  "IGアリーナ アクセス",
  "IGアリーナ コインロッカー",
  "IGアリーナ 駐車場",
  "IGアリーナ 最寄り駅",
  "IGアリーナ 飲食 持ち込み",
  "IGアリーナ キャッシュレス",
  "IGアリーナ 座席",
  "愛知県新体育館",
]);

const TOC: TocItem[] = [
  { id: "map", label: "場所と地図" },
  { id: "access", label: "行き方：名城公園駅の「出てすぐ」" },
  { id: "exit", label: "帰り：混雑したときの別ルート" },
  { id: "locker", label: "コインロッカー（現地は交通系ICのみ）" },
  { id: "food", label: "飲食：館内は完全キャッシュレス" },
  { id: "rules", label: "入場と持ち物のルール" },
  { id: "seat", label: "座席・フロアの基本" },
  { id: "events", label: "これからの主な公演" },
  { id: "items", label: "持ち物チェックリスト" },
];

/** 自作の図：駅からの距離（公式の地図・図面は使わず、公式サイトの文章をもとに編集部が描いた簡略図） */
function StationDiagram() {
  const rows = [
    { y: 46, name: "名城公園駅（地下鉄名城線）", walk: "出てすぐ", w: 18, c: "#2f7d4f" },
    { y: 96, name: "名古屋城駅（地下鉄名城線）", walk: "徒歩10分", w: 120, c: "#1f4f6e" },
    { y: 146, name: "浄心駅（地下鉄鶴舞線）", walk: "徒歩約18分", w: 216, c: "#10233a" },
  ];
  return (
    <svg viewBox="0 0 360 196" role="img" aria-labelledby="ig-st-title ig-st-desc">
      <title id="ig-st-title">IGアリーナの最寄り駅と徒歩時間（簡略図）</title>
      <desc id="ig-st-desc">名城公園駅は出てすぐ、名古屋城駅は徒歩10分、浄心駅は徒歩約18分。名古屋駅から名城公園駅・浄心駅へは約15分。</desc>
      <rect x="300" y="20" width="52" height="150" rx="14" fill="#2f7d4f" />
      <text x="326" y="88" fontSize="12" fontWeight="900" fill="#fff" textAnchor="middle">
        IG
      </text>
      <text x="326" y="104" fontSize="10" fontWeight="800" fill="#e6fbe9" textAnchor="middle">
        アリーナ
      </text>
      {rows.map((r) => (
        <g key={r.name}>
          <text x="10" y={r.y - 10} fontSize="11" fontWeight="800" fill="#1f2a30">
            {r.name}
          </text>
          <line x1={296 - r.w} y1={r.y + 4} x2="296" y2={r.y + 4} stroke={r.c} strokeWidth="5" strokeLinecap="round" strokeDasharray={r.w > 20 ? "2 7" : undefined} />
          <circle cx={296 - r.w} cy={r.y + 4} r="7" fill="#fff" stroke={r.c} strokeWidth="3" />
          <text x={Math.max(10, 280 - r.w)} y={r.y + 24} fontSize="11" fontWeight="900" fill={r.c}>
            {r.walk}
          </text>
        </g>
      ))}
      <text x="10" y="188" fontSize="10" fill="#4b5a63">
        名古屋駅 → 名城公園駅・浄心駅 は どちらも約15分（公式）
      </text>
    </svg>
  );
}

export default function Page() {
  return (
    <OshiArticleLayout
      post={post}
      theme="igarena"
      heading={
        <>
          <mark>IGアリーナ</mark>ガイド：アクセス・ロッカー・飲食・持ち物
        </>
      }
      heroLead="名古屋城のとなり、名城公園にできたアリーナ「IGアリーナ」。駐車場はない、館内の飲食は現金が使えない、ロッカーの現地払いは交通系ICだけ――初めて行く人がつまずきやすいポイントを、公式サイトの案内だけでまとめました。"
      stickers={["🏟️ 会場ガイド", "🚇 名城公園駅すぐ", "💳 完全キャッシュレス", "🔐 ロッカー"]}
      unofficialNote="この記事は IGアリーナ公式サイトの「アクセス」「よくあるご質問」「フロアマップ」「座席情報」「飲食店舗」と、コインロッカーを運営する SPACER の案内をもとに ToolBoxJP 編集部がまとめた非公式のガイドです。会場の地図・図面は規約により転載していないため、図は編集部が描いた簡略図です（2026年12月19日確認）。"
    >
      <p>
        IGアリーナは、愛知県名古屋市北区の名城公園の中にあるアリーナです。住所は<strong>名古屋市北区名城1丁目2-22</strong>、運営は株式会社愛知国際アリーナ。
        コンサートでは BUMP OF CHICKEN（2026年12月19日・20日）などが公演を行っています。
      </p>

      <Tldr
        items={[
          <>いちばん近いのは地下鉄名城線「名城公園駅」で、公式の案内は「出てすぐ」。名古屋駅から約15分</>,
          <>駐車場はなし。周りの道路やお店への駐車も禁止。電車で行く</>,
          <>館内の飲食店は完全キャッシュレス（現金は使えない）。ペットボトル・水筒は持ち込める</>,
          <>コインロッカーはイベントの日だけ。現地で使うときは交通系ICカードのみ。アプリで予約もできる</>,
          <>入場はアプリの QR。スクリーンショットは不可。キャリーケースは持ち込めない</>,
        ]}
      />

      <Toc items={TOC} />

      <H2 id="map" num={1}>
        場所と地図
      </H2>
      <VenueMap name="IGアリーナ" lat={35.19045} lon={136.90267} caption="IGアリーナ（名古屋市北区名城1-2-22）。すぐ東に名城公園駅があります。" />

      <VenueBasics
        venue="IGアリーナ"
        checked="2026年12月19日"
        rows={[
          { label: "住所", value: "〒462-0846 愛知県名古屋市北区名城1丁目2-22" },
          { label: "運営", value: "株式会社愛知国際アリーナ" },
          { label: "最寄り駅", value: "名城公園駅（名城線）出てすぐ／名古屋城駅（名城線）徒歩10分／浄心駅（鶴舞線）徒歩約18分" },
          { label: "名古屋駅から", value: "名城公園駅まで約15分、浄心駅まで約15分" },
          { label: "駐車場", value: "なし（公共交通機関で）。障害者用駐車場は公演ごとに主催者へ確認" },
          { label: "タクシー", value: "常設のタクシー専用乗降所はなし" },
          { label: "コインロッカー", value: "イベント開催日のみ。公式 FAQ では場外3か所・場内3か所。現地払いは交通系ICカードのみ。SPACER アプリで事前予約可（予約時点から課金）" },
          { label: "クローク", value: "公式に記載なし（危険物は預からない、とだけ記載）" },
          { label: "飲食", value: "1F・2F・4F に店舗。完全キャッシュレス。営業店舗はイベントで変わる" },
          { label: "喫煙所", value: "常設なし（仮設はイベントごとに主催者へ）" },
          { label: "授乳室", value: "メインアリーナ2Fに2か所・4Fに1か所、サブアリーナ1Fに1か所" },
          { label: "託児", value: "なし" },
          { label: "Wi-Fi", value: "公式アプリから館内 Wi-Fi に接続・マップを見られる" },
          { label: "問い合わせ", value: "ナビダイヤル 0570-06-1916（平日 9:00〜18:00）" },
        ]}
      />

      <H2 id="access" num={2}>
        行き方：名城公園駅の「出てすぐ」
      </H2>
      <Figure caption="編集部作成。駅名と徒歩時間は IGアリーナ公式サイトの「アクセス」「よくあるご質問」によります。">
        <StationDiagram />
      </Figure>
      <ul>
        <li>
          <strong>名古屋駅から</strong>：公式の案内では名城公園駅・浄心駅のどちらも約15分です。名城公園駅は地下鉄名城線、浄心駅は地下鉄鶴舞線の駅です。
        </li>
        <li>
          <strong>名城公園駅</strong>：公式の表記は「出てすぐ」。コインロッカー（場外）の案内でも「名城公園駅を出てアリーナ沿いに歩いていきます」と書かれています。
        </li>
        <li>
          <strong>名古屋城駅</strong>：同じ名城線の1つ南の駅で、徒歩10分。名古屋城や周辺に寄ってから行くときに便利です。
        </li>
        <li>
          <strong>浄心駅</strong>：鶴舞線で徒歩約18分。名城線が混んでいるときの選択肢になります。
        </li>
      </ul>
      <Card kind="caution" label="駅とアリーナのまわりは工事中">
        <p>公式 FAQ によると、名城公園駅とアリーナ周辺は工事中のため通れる場所に制限があります。終演後など混雑するときは、ほかの駅に案内されることがあります。現地のスタッフの案内に従ってください。</p>
      </Card>
      <Card kind="caution" label="車では行けません">
        <p>会場に駐車場はありません。周りの道路や近くのお店に車を止めるのも禁止と明記されています。送り迎えのための常設のタクシー乗降所もありません。</p>
      </Card>

      <VenueStayFrame slug={post.slug} />

      <H2 id="exit" num={3}>
        帰り：混雑したときの別ルート
      </H2>
      <p>
        終演後は名城公園駅に人が集中します。公式にも「混雑時は他駅を案内する場合あり」とあるので、<strong>帰りのルートを2つ用意しておく</strong>と安心です。
      </p>
      <ul>
        <li>名城線の南へ行くなら、歩いて名古屋城駅（徒歩10分）から乗る。</li>
        <li>名古屋駅方面なら、鶴舞線の浄心駅（徒歩約18分）も使える。</li>
        <li>交通系ICカードは事前にチャージしておくと、改札前で止まらずに済みます。</li>
      </ul>
      <Bubble>遠征の人は、新幹線の時間に余裕を持たせて。終演時間は公演によって違うから、券面と主催者の案内を確認してね。</Bubble>

      <ArticleAd />

      <H2 id="locker" num={4}>
        コインロッカー（現地は交通系ICのみ）
      </H2>
      <ul>
        <li>
          <strong>使えるのはイベント開催日だけ</strong>。公式 FAQ では場外3か所・場内3か所と案内されています（ロッカーを運営する SPACER のサイトでは、場外に複数の拠点が載っています）。
        </li>
        <li>
          <strong>現地での支払いは交通系ICカードのみ</strong>。現金は使えません。
        </li>
        <li>
          <strong>事前予約</strong>は専用アプリ「SPACER」で。予約した時点から料金がかかります。
        </li>
        <li>
          <strong>料金の例</strong>（場外 1F の拠点・24時間）：大 1,000円／中 800円／小 600円。設置数は大10・中9・小10（SPACER の拠点ページ、12/19 確認）。ほかの拠点の料金は SPACER のサイトで確認してください。
        </li>
      </ul>
      <Card kind="point" label="大きな荷物は入らない前提で">
        <p>キャスター付きのキャリーケースは館内に持ち込めません。手荷物は「座席と足の間に入る大きさまで」です。遠征の人は、名古屋駅でロッカーに預けてから来るのが安全です。</p>
      </Card>

      <H2 id="food" num={5}>
        飲食：館内は完全<span style={{ whiteSpace: "nowrap" }}>キャッシュレス</span>
      </H2>
      <ul>
        <li>
          <strong>店舗は 1F・2F・4F</strong>。たこ焼き・ホットドッグ・タコス・韓国屋台・カフェ・スイーツ・バーなど20近い店が並びます（営業する店はイベントで変わります）。
        </li>
        <li>
          <strong>支払いは完全キャッシュレス</strong>：クレジットカード（VISA・Mastercard・JCB・Diners・AMEX）、電子マネー（iD・WAON・nanaco・楽天Edy・QUICPay・交通系IC）、QR（d払い・PayPay）。
        </li>
        <li>
          <strong>持ち込み</strong>：飲食物は原則禁止ですが、ペットボトルと水筒は持ち込めます（アルコールは不可、ビン・缶は原則不可）。離乳食・ミルク・アレルギー対応食は持ち込めます。
        </li>
        <li>客席で食べたり飲んだりできますが、主催者の判断で変わることがあります。</li>
      </ul>

      <H2 id="rules" num={6}>
        入場と持ち物のルール
      </H2>
      <ul>
        <li>入場にはアプリの QR コードの表示が必要です。スクリーンショットでは入れません。</li>
        <li>再入場の可否はイベントごとに違います。</li>
        <li>チケットは電子チケットのみで、会場での販売はありません。当日券やグッズ販売の開始時間はイベントごとに案内されます。</li>
        <li>
          禁止されているもの：花火類（クラッカーを含む）・引火物・許可のない旗竿などの危険物、ドローン、敷地内での無線機の利用、スタッフや警備員に似た服装、顔が見えないヘルメットなど。
        </li>
        <li>フラッシュ撮影や、通路など迷惑になる場所での撮影は禁止です。</li>
        <li>ペットは同伴できません（盲導犬・介助犬・聴導犬は可）。</li>
      </ul>

      <H2 id="seat" num={7}>
        座席・フロアの基本
      </H2>
      <p>
        公式サイトの「座席情報」では、1F（アリーナの配置と詳しい座席図）・2F・3F・4F の図面が公開されています。<strong>座席の配置はイベントによって変わる</strong>ため、自分の席の位置は主催者の案内や当日の会場図で確認してください。
      </p>
      <p>
        収容人数は、公式サイトの読める範囲には書かれていません。この記事では未確認の数字は載せていません。
      </p>

      <H2 id="events" num={8}>
        これからの主な公演
      </H2>
      <ul>
        <li>
          <Link href="/blog/bump-of-chicken-ratio-clavis-goods">BUMP OF CHICKEN「Ratio Clavis」（2026年12月19日・20日）</Link>：グッズ販売整理券は LINE で受付。会場のエリアマップは公式サイトで 12/17 に公開。
        </li>
      </ul>

      <H2 id="items" num={9}>
        持ち物チェックリスト
      </H2>
      <Checklist
        title="IGアリーナの持ち物"
        icon={<MapPin size={18} strokeWidth={2} />}
        items={[
          { must: true, text: "チケットアプリ（スマホ）とモバイルバッテリー", why: "入場はアプリの QR。スクショ不可" },
          { must: true, text: "チャージした交通系ICカード", why: "ロッカーの現地払いは交通系ICのみ。館内の飲食でも使える" },
          { must: true, text: "キャッシュレス決済（カード・スマホ決済）", why: "館内の飲食店は現金が使えない" },
          { text: "ペットボトル・水筒の飲み物", why: "持ち込める（アルコール不可）" },
          { text: "小さめのバッグ", why: "手荷物は座席と足の間に入る大きさまで" },
          { text: "防寒着（冬）", why: "物販や入場を外で待つことがある" },
        ]}
      />

      <MochicoNudge title="買ったグッズを公演ごとに記録" campaign={CAMPAIGN}>
        <p>Mochico（モチコ）は、ライブのグッズを公演ごとに記録できる無料のツールです。買う予定と買ったものを分けて管理できます。</p>
      </MochicoNudge>

      <OfficialLinks
        items={[
          { href: "https://www.ig-arena.jp/access/", title: "IGアリーナ アクセス", icon: <Train size={18} strokeWidth={2} /> },
          { href: "https://www.ig-arena.jp/faq/", title: "よくあるご質問（ロッカー・持ち込み・駐車場）", icon: <Info size={18} strokeWidth={2} /> },
          { href: "https://www.ig-arena.jp/seat/", title: "座席情報（フロア図面）", icon: <MapPin size={18} strokeWidth={2} /> },
          { href: "https://www.ig-arena.jp/fnb/", title: "飲食店舗", icon: <Utensils size={18} strokeWidth={2} /> },
        ]}
      />
      <Sources
        items={[
          { href: "https://www.ig-arena.jp/access/", label: "IGアリーナ公式「アクセス」（住所・最寄り駅・名古屋駅からの所要時間）2026年12月19日確認" },
          { href: "https://www.ig-arena.jp/faq/", label: "IGアリーナ公式「よくあるご質問」（駐車場・ロッカー・飲食・持ち込み・禁止事項など）2026年12月19日確認" },
          { href: "https://www.ig-arena.jp/floor/", label: "IGアリーナ公式「フロアマップ」（飲食店舗の配置）2026年12月19日確認" },
          { href: "https://www.ig-arena.jp/seat/", label: "IGアリーナ公式「座席情報」2026年12月19日確認" },
          { href: "https://www.ig-arena.jp/aia/", label: "株式会社愛知国際アリーナ 会社概要 2026年12月19日確認" },
          { href: "https://spacer.co.jp/base/op-265/", label: "SPACER「IGアリーナ｜場外 1F」（料金・設置数）2026年12月19日確認" },
        ]}
      />
    </OshiArticleLayout>
  );
}
