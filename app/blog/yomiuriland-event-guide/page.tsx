import Link from "next/link";
import { ShoppingBag, Ticket, MapPin } from "lucide-react";
import { getBlogPost } from "@/data/blog-posts";
import { mochicoArticleMeta } from "../_components/mochico/meta";
import { ArticleAd, Bubble, Card, Checklist, Facts, H2, MochicoNudge, OfficialLinks, OshiArticleLayout, Sources, Tldr, Toc, VenueBasics, oshiStyles as s, type TocItem } from "../_components/oshi/OshiArticle";
import { VenueRoute } from "../_components/oshi/VenueRoute";

const SLUG = "yomiuriland-event-guide";
const post = getBlogPost(SLUG)!;

export const metadata = mochicoArticleMeta(post, ["よみうりランド 行き方", "よみうりランド ゴンドラ 料金", "よみうりランド 休園日 1月", "よみうりランド コラボ 2027", "よみうりランド 入園料だけ", "京王よみうりランド駅 バス", "読売ランド前駅 バス"]);

const TOC: TocItem[] = [
  { id: "access", label: "空から行くか、バスで行くか" },
  { id: "open", label: "1〜2月は、平日の休園日に注意" },
  { id: "price", label: "乗り物に乗る？ グッズだけ？" },
  { id: "winter", label: "丘の上の冬は、街より1枚多く" },
  { id: "live", label: "ヒロアカコラボは1/8〜2/28" },
];

export default function Page() {
  return (
    <OshiArticleLayout
      post={post}
      heading={
        <>
          <mark>よみうりランド</mark>のコラボイベントガイド：ゴンドラ・バス・休園日
        </>
      }
      heroLead={`「よみうりランド」と名のつく駅は2つあります。京王よみうりランド駅と、読売ランド前駅。どちらからも行けますが、着き方がまるで違います。冬のコラボへ出かける前に、駅と休園日の確認からどうぞ。`}
      stickers={["会場ガイド", "ゴンドラ 5〜10分", "平日の休園日あり", "冬の夜は冷える"]}
      unofficialNote="この記事は、旅行・遊園地の紹介サイトと、コラボの特設サイトをもとに ToolBoxJP 編集部がまとめた非公式のガイドです。よみうりランドの公式サイトは編集部の環境から開けなかったため、料金・休園日・営業時間は紹介サイトの情報です。出かける前に公式サイトで確認してください。図は編集部が作った簡略図です（2027年1月1日時点）。"
    >
      <Tldr
        items={[
          <>京王よみうりランド駅から<strong>ゴンドラで5〜10分</strong>。小田急の読売ランド前駅からは<strong>バスで約5分</strong></>,
          <>1〜2月は<strong>平日に休園日がある</strong>。1/12〜14、1/18〜21、1/28、2/4と紹介されている</>,
          <>コラボの売り場は園内なので、<strong>グッズだけでも入園料が必要</strong></>,
        ]}
      />
      <Toc items={TOC} />
      <H2 id="access" num={1}>
        空から行くか、バスで行くか
      </H2>
      <VenueRoute
        venue="よみうりランド"
        place="東京都稲城市矢野口4015-1"
        stops={[
          { from: "京王よみうりランド駅", line: "京王相模原線", time: "ゴンドラ 5〜10分", how: "片道300円・往復500円", main: true },
          { from: "京王よみうりランド駅", line: "京王相模原線", time: "バス 約10分", how: "250円" },
          { from: "読売ランド前駅", line: "小田急小田原線", time: "バス 約5分", how: "250円" },
        ]}
        note="料金は2026年8月時点の紹介記事によるものです。"
      />
      <Card kind="caution" label="2つの駅は、別の路線です">
        <p>「京王よみうりランド駅」と「読売ランド前駅」は、離れた場所にあります。待ち合わせは、改札の名前まで伝えておきましょう。</p>
      </Card>
      <p>ゴンドラは、風が強い日に止まることも考えられます。バス代の分も、交通系ICに入れておくと安心です。</p>
      <H2 id="open" num={2}>
        1〜2月は、平日の休園日に注意
      </H2>
      <Facts
        items={[
          { label: "営業時間", children: <>基本は10:00〜20:30。日曜と祝日は9:30から</> },
          { label: "1月の休園日", children: <>1/12(火)〜14(木)、1/18(月)〜21(木)、1/28(木)</> },
          { label: "2月の休園日", children: <>2/4(木)</> },
        ]}
      />
      <p className={s.tableNote}>紹介サイト（parksreal）の情報です。天気などで変わることもあるので、公式の営業カレンダーで確かめてください。</p>
      <H2 id="price" num={3}>
        乗り物に乗る？ グッズだけ？
      </H2>
      <div className={s.tableWrap} role="region" aria-label="入園料とパスの目安" tabIndex={0}>
        <table className={`${s.table} ${s.tableFit}`}>
          <thead>
            <tr>
              <th scope="col">券</th>
              <th scope="col">大人</th>
              <th scope="col">だれに向くか</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">入園料</th>
              <td>1,600〜1,800円</td>
              <td>グッズとフードが目的の人</td>
            </tr>
            <tr>
              <th scope="row">アフターパス</th>
              <td>2,800〜3,100円</td>
              <td>夕方から遊ぶ人</td>
            </tr>
            <tr>
              <th scope="row">ワンデーパス</th>
              <td>5,500〜5,900円</td>
              <td>朝から乗り物に乗る人</td>
            </tr>
            <tr>
              <th scope="row">ヒロアカのコラボチケット</th>
              <td>5,700円</td>
              <td>コラボを1日楽しむ人（前売りだけ）</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className={s.tableNote}>入園料と通常のパスは、紹介サイトの情報です（2026年12月19日確認と記載）。日や買い方で変わります。コラボチケットは特設サイトで確認しました。</p>
      <ArticleAd />
      <H2 id="winter" num={4}>
        丘の上の冬は、街より1枚多く
      </H2>
      <Checklist
        title="冬のよみうりランドに持っていくもの"
        icon={<ShoppingBag size={18} strokeWidth={2} />}
        items={[
          { must: true, text: "防寒着", why: "日が落ちると冷える" },
          { must: true, text: "手袋", why: "乗り物の安全バーも冷たい" },
          { must: true, text: "モバイルバッテリー", why: "寒いとスマホの電池が減りやすい" },
          { text: "グッズを入れる袋", why: "乗り物に乗る前にまとめる" },
          { text: "小銭と交通系IC", why: "バスとゴンドラに" },
        ]}
      />
      <Bubble>グッズは朝に買うか、帰る前に買うか。売り切れが心配なら朝だけど、乗り物の間ずっと持ち歩くことになるよ。園内のロッカーは、公式の園内マップで場所を見ておこう。</Bubble>
      <H2 id="live" num={5}>
        ヒロアカコラボは1/8〜2/28
      </H2>
      <p>
        『僕のヒーローアカデミア』in よみうりランドが開かれます。売り場は園内の「Gets」で、開園から閉園まで。<strong>1/8〜1/11は事前抽選</strong>の当選者が優先です。グッズ20点の価格とフードの値段は「<Link href="/blog/heroaca-yomiuriland-2027-goods">ヒロアカ×よみうりランドのグッズ</Link>」へ。
      </p>
      <MochicoNudge title="遊園地で買ったグッズを、イベントごとに残す" campaign={SLUG}>
        <p>「Mochico（モチコ）」は、イベントごとにグッズを写真つきで一覧にして、持っているものをタップで記録できるアプリです。</p>
      </MochicoNudge>
      <OfficialLinks
        items={[
          { href: "https://www.yomiuriland.com/", title: "よみうりランド 公式サイト", icon: <MapPin size={18} strokeWidth={2} /> },
          { href: "https://event.amnibus.com/heroaca-yomiuriland/", title: "ヒロアカコラボの特設サイト", icon: <Ticket size={18} strokeWidth={2} /> },
        ]}
      />
      <VenueBasics
        venue="よみうりランド"
        checked="2027年1月1日（紹介サイトの情報）"
        rows={[
          { label: "場所", value: "東京都稲城市矢野口4015-1" },
          { label: "営業時間", value: "基本は10:00〜20:30。日曜と祝日は9:30から" },
          { label: "休園日（1〜2月）", value: "1/12〜14、1/18〜21、1/28、2/4" },
          { label: "荷物預かり", value: "未確認。公式の園内マップで確認" },
          { label: "コインロッカー", value: "未確認。公式の園内マップで確認" },
          { label: "物販（次のイベント）", value: "ヒロアカコラボは園内の「Gets」。トレーディングは1BOX、ほかは各1点まで" },
        ]}
      />
      <Sources
        items={[
          { href: "https://event.amnibus.com/heroaca-yomiuriland/", label: "AMNIBUS「『僕のヒーローアカデミア』in よみうりランド」（売り場・コラボチケット、2027年1月1日確認）" },
          { href: "https://trip.noelneo.com/2026/12/20/yomiuriland-ryokin/", label: "noelneo（入園料・パスの料金、2027年1月1日確認）" },
          { href: "https://iko-yo.net/facilities/173", label: "いこーよ（入園料・ワンデーパスの料金、2027年1月1日確認）" },
          { href: "https://www.gotokyo.org/jp/spot/286/index.html", label: "GO TOKYO（ゴンドラの所要時間、2027年1月1日確認）" },
          { href: "https://matcha-jp.com/jp/21918", label: "MATCHA（ゴンドラとバスの料金、2027年1月1日確認）" },
        ]}
      />
    </OshiArticleLayout>
  );
}
