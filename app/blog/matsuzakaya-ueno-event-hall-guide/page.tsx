import Link from "next/link";
import { ShoppingBag, Ticket, Train } from "lucide-react";
import { getBlogPost } from "@/data/blog-posts";
import { mochicoArticleMeta } from "../_components/mochico/meta";
import { ArticleAd, Bubble, Checklist, Facts, H2, MochicoNudge, OfficialLinks, OshiArticleLayout, Sources, Tldr, Toc, VenueBasics, oshiStyles as s, type TocItem } from "../_components/oshi/OshiArticle";
import { VenueRoute } from "../_components/oshi/VenueRoute";

const SLUG = "matsuzakaya-ueno-event-hall-guide";
const post = getBlogPost(SLUG)!;

export const metadata = mochicoArticleMeta(post, ["松坂屋上野 催事場 行き方", "松坂屋上野 ロッカー", "松坂屋上野 6階 催事場", "松坂屋上野 手荷物預かり", "松坂屋上野 ツイステ展", "上野広小路駅 松坂屋", "御徒町 松坂屋 アクセス"]);

const TOC: TocItem[] = [
  { id: "access", label: "JRは上野駅ではなく、御徒町駅" },
  { id: "bag", label: "大きな荷物は、地下1階か中2階へ" },
  { id: "time", label: "上の階は18:30閉店、展示は19:00まで" },
  { id: "live", label: "2/16〜3/8は、ツイステッドワンダーランド展" },
];

export default function Page() {
  return (
    <OshiArticleLayout
      post={post}
      heading={
        <>
          <mark>松坂屋上野店 6階催事場</mark>の行き方と、荷物の預け方
        </>
      }
      heroLead={`「上野」とつくけれど、JRで行くなら御徒町駅が近道です。地下鉄なら改札から店の地下へ直結。大きな荷物を持ち込めない展示の日も、この店には預け先が2つあります。`}
      stickers={["会場ガイド", "上野広小路駅 直結", "地下1階にロッカー", "手荷物預かり500円"]}
      unofficialNote="この記事は、松坂屋上野店の公式サイトと、6階で開かれる展覧会の案内をもとに ToolBoxJP 編集部がまとめた非公式のガイドです。松坂屋上野店とは関係ありません。図は編集部が作った簡略図です（2027年1月1日時点）。"
    >
      <Tldr
        items={[
          <>銀座線<strong>上野広小路駅に直結</strong>。JRなら上野駅より<strong>御徒町駅（2分）</strong>が近い</>,
          <>ロッカーは<strong>地下1階の大階段の横</strong>。10:00〜20:00</>,
          <>中2階の<strong>手荷物預かりは500円</strong>。当日3,000円以上の買いもので返金</>,
        ]}
      />
      <Toc items={TOC} />
      <H2 id="access" num={1}>
        JRは上野駅ではなく、御徒町駅
      </H2>
      <VenueRoute
        venue="松坂屋上野店 6階"
        place="台東区上野3-29-5"
        stops={[
          { from: "上野広小路駅", line: "東京メトロ銀座線", time: "直結", how: "雨の日も濡れない", main: true },
          { from: "上野御徒町駅", line: "都営大江戸線", time: "徒歩 1分", how: "新宿・六本木方面から" },
          { from: "御徒町駅", line: "JR", time: "徒歩 2分", how: "山手線・京浜東北線" },
          { from: "仲御徒町駅", line: "東京メトロ日比谷線", time: "徒歩 3分", how: "銀座・六本木方面から" },
          { from: "京成上野駅", line: "京成線", time: "徒歩 7分", how: "成田空港から" },
        ]}
        note="徒歩の時間は公式サイトの案内です。"
      />
      <H2 id="bag" num={2}>
        大きな荷物は、地下1階か中2階へ
      </H2>
      <div className={s.tableWrap} role="region" aria-label="荷物の預け方" tabIndex={0}>
        <table className={`${s.table} ${s.tableFit}`}>
          <thead>
            <tr>
              <th scope="col"></th>
              <th scope="col">コインロッカー</th>
              <th scope="col">手荷物預かり</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">場所</th>
              <td>地下1階 大階段の横</td>
              <td>中2階</td>
            </tr>
            <tr>
              <th scope="row">料金</th>
              <td>大きさで変わる</td>
              <td>500円（当日3,000円以上の購入で返金）</td>
            </tr>
            <tr>
              <th scope="row">時間</th>
              <td>10:00〜20:00</td>
              <td>店の案内で確認</td>
            </tr>
            <tr>
              <th scope="row">便利な点</th>
              <td>冷蔵のロッカーもある</td>
              <td>ロッカーが埋まっているときに</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>ツイステ展の会場には大きな荷物を持ち込めず、会場での預かりもありません。6階に上がる前に、どちらかへ。返金の対象になる買いものの条件は、預けるときに確かめてください。</p>
      <Bubble>冷蔵のロッカーがあるから、地下の食品売り場で買ったケーキも入れられるね。推しの誕生日と展示が重なっても、だいじょうぶ。</Bubble>
      <ArticleAd />
      <H2 id="time" num={3}>
        上の階は18:30閉店、展示は19:00まで
      </H2>
      <Facts
        items={[
          { label: "3〜8階", children: <>10:00〜18:30</> },
          { label: "地下1階・1階", children: <>10:00〜20:00</> },
          { label: "6階のツイステ展", children: <>入場は10:00〜18:00、閉場は19:00。最終日の3/8(月)は入場17:00まで、閉場18:00</> },
        ]}
      />
      <p>展示を見終えるころには、上の階の店は閉まっています。服や雑貨も見たい人は、先に買いものを。</p>
      <H2 id="live" num={4}>
        2/16〜3/8は、ツイステッドワンダーランド展
      </H2>
      <Checklist
        title="6階に上がる前に"
        icon={<ShoppingBag size={18} strokeWidth={2} />}
        items={[
          { must: true, text: "トイレを済ませる", why: "展示の会場の中にはない" },
          { must: true, text: "荷物を預ける", why: "大きな荷物は持ち込めない" },
          { must: true, text: "入場の時間を確かめる", why: "再入場はできない" },
          { text: "スマートフォンの充電", why: "撮影はスマホだけ、決められた場所で" },
        ]}
      />
      <p>
        チケットの買い方と、上野からの新商品を含むグッズの価格は「<Link href="/blog/twisted-wonderland-exhibition-ueno-goods">ツイステ展 上野のグッズ</Link>」にまとめました。
      </p>
      <MochicoNudge title="展示で買ったグッズを、イベントごとに残す" campaign={SLUG}>
        <p>「Mochico（モチコ）」は、イベントごとにグッズを写真つきで一覧にして、持っているものをタップで記録できるアプリです。</p>
      </MochicoNudge>
      <OfficialLinks
        items={[
          { href: "https://www.matsuzakaya.co.jp/ueno/access.html", title: "アクセス（公式）", icon: <Train size={18} strokeWidth={2} /> },
          { href: "https://dmdepart.jp/museum/ueno/twst-exhibition-2027/", title: "ツイステ展 上野の案内", icon: <Ticket size={18} strokeWidth={2} /> },
        ]}
      />
      <VenueBasics
        venue="松坂屋上野店 6階催事場"
        checked="2027年1月1日"
        rows={[
          { label: "場所", value: "台東区上野3-29-5。上野広小路駅に直結" },
          { label: "手荷物預かり", value: "中2階。500円（当日3,000円以上の購入で返金）" },
          { label: "コインロッカー", value: "地下1階の大階段の横。10:00〜20:00。冷蔵もあり" },
          { label: "トイレ", value: "ツイステ展の会場の中にはない。入場の前に店内で" },
          { label: "営業時間", value: "3〜8階は18:30まで、地下1階と1階は20:00まで" },
          { label: "物販（次のイベント）", value: "ツイステ展。展示のチケットで入場" },
        ]}
      />
      <Sources
        items={[
          { href: "https://www.matsuzakaya.co.jp/ueno/access.html", label: "松坂屋上野店「アクセス」（駅・徒歩、2027年1月1日確認）" },
          { href: "https://www.matsuzakaya.co.jp/ueno/service/iroiro.html", label: "松坂屋上野店「サービス」（ロッカー・手荷物預かり、2027年1月1日確認）" },
          { href: "https://www.matsuzakaya.co.jp/ueno/hours.html", label: "松坂屋上野店「営業時間」（2027年1月1日確認）" },
          { href: "https://dmdepart.jp/museum/ueno/twst-exhibition-2027/", label: "大丸松坂屋「ツイステッドワンダーランド展」（入場のルール、2027年1月1日確認）" },
        ]}
      />
    </OshiArticleLayout>
  );
}
