import Link from "next/link";
import { ShoppingBag, Ticket } from "lucide-react";
import { getBlogPost } from "@/data/blog-posts";
import { mochicoArticleMeta } from "../_components/mochico/meta";
import { ArticleAd, Bubble, Card, Checklist, Facts, H2, MochicoNudge, OfficialLinks, OshiArticleLayout, ShowList, Sources, Timeline, Tldr, Toc, oshiStyles as s, type TocItem } from "../_components/oshi/OshiArticle";
import { expectedDraws, yen } from "../_components/oshi/GoodsFeature";

const SLUG = "evan-everlasting-tokyo-goods";
const post = getBlogPost(SLUG)!;

export const metadata = mochicoArticleMeta(post, ["EVAN FAN LIVE グッズ", "EVAN EVERLASTING グッズ", "EVAN ファンライブ 東京 グッズ", "EVAN TOYOTA ARENA TOKYO", "EVAN Weverse グッズ", "EVAN IMAGE PICKET", "EVAN ファンライブ 開演時間"]);

const TOC: TocItem[] = [
  { id: "day", label: "2日間の時間割は、こう変わった" },
  { id: "deadline", label: "公演に間に合わせるなら、1月6日" },
  { id: "items", label: "全14点を、使う場面で分ける" },
  { id: "bonus", label: "5,000円ごとのフォトカードと、注文の決まり" },
  { id: "venue", label: "会場で買うつもりの人へ" },
];

export default function Page() {
  return (
    <OshiArticleLayout
      post={post}
      theme="evan"
      heading={
        <>
          <span style={{ whiteSpace: "nowrap" }}>EVAN FAN LIVE</span>「EVERLASTING」<mark style={{ whiteSpace: "nowrap" }}>グッズ14点</mark>と、届く締切
        </>
      }
      heroLead={`1月21日と22日、お台場のアリーナでEVANに会える2日間。グッズの入口は、いまのところWeverse Shopの事前販売です。公演の日に持っていきたい人の目安は、1月6日までの支払い。まず、この日付だけ覚えてください。`}
      stickers={["1/21(木)・22(金)", "TOYOTA ARENA TOKYO", "全14点", "1/6までの支払いが目安"]}
      unofficialNote="この記事は、EVAN 日本公式サイトのお知らせをもとに ToolBoxJP 編集部がまとめた非公式のガイドです。アーティスト、所属事務所、主催者とは関係ありません（2027年1月1日時点）。"
    >
      <Tldr
        items={[
          <><strong>1/6(水)までに支払い</strong>を終えると、1/21の公演の前に届く見込み</>,
          <>5,000円ごとに<strong>フォトカード1枚</strong>（全4種・ランダム）</>,
          <>買える数は各3点まで。KEYRING（RANDOM）だけ<strong>10点まで</strong></>,
          <>価格は公式のお知らせに書かれていない。<strong>会場販売の案内もまだない</strong></>,
        ]}
      />
      <Toc items={TOC} />
      <H2 id="day" num={1}>
        2日間の時間割は、こう変わった
      </H2>
      <ShowList
        label="EVAN FAN LIVE 東京公演"
        items={[
          { date: "1/21", day: "木", venue: "TOYOTA ARENA TOKYO", time: "開場18:00／開演19:30" },
          { date: "1/22", day: "金", venue: "TOYOTA ARENA TOKYO", time: "開場15:30／開演17:00" },
        ]}
      />
      <Card kind="caution" label="1/21の昼公演は中止です">
        <p>1日目は夜の1公演だけになりました。2日目は17:00開演と早いので、金曜に仕事や学校がある人は移動の時間を確かめておきましょう。</p>
      </Card>
      <Facts
        items={[
          { label: "チケット", children: <>指定席 16,000円、VIP席 27,000円</> },
          { label: "子ども", children: <>3歳以上はチケットが必要です</> },
          { label: "終演後", children: <>ハイタッチ会があります（応募の受付は終わっています）</> },
          { label: "会場", children: <>東京テレポート駅から徒歩5分、青海駅から徒歩4分。ロッカーと座席は<Link href="/blog/toyota-arena-tokyo-guide">TOYOTA ARENA TOKYOのガイド</Link>へ</> },
        ]}
      />
      <H2 id="deadline" num={2}>
        公演に間に合わせるなら、1月6日
      </H2>
      <Timeline
        items={[
          { date: "2026/12/22(火) 11:00", text: <>Weverse Shopで事前販売がスタート。なくなり次第終了</> },
          { date: "1/6(水)", text: <>この日までの支払いは、1/21の前に届く見込み</>, hot: true },
          { date: "1月中旬", text: <>順番に発送がはじまる</> },
          { date: "1/21(木)・22(金)", text: <>FAN LIVE当日</> },
        ]}
      />
      <p>「届く見込み」は約束ではありません。配送の状況で遅れることもあるので、届かなかったときの応援グッズも考えておくと安心です。</p>
      <Bubble>支払い方法によっては、注文した日と支払いを終えた日がずれるよ。コンビニ払いを選ぶなら、6日より前に済ませておこう。</Bubble>
      <H2 id="items" num={3}>
        全14点を、使う場面で分ける
      </H2>
      <div className={s.tableWrap} role="region" aria-label="EVERLASTING グッズ14点" tabIndex={0}>
        <table className={`${s.table} ${s.tableFit}`}>
          <thead>
            <tr>
              <th scope="col">使う場面</th>
              <th scope="col">商品</th>
              <th scope="col">選ぶもの</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">客席で</th>
              <td>IMAGE PICKET</td>
              <td></td>
            </tr>
            <tr>
              <th scope="row">客席で</th>
              <td>FACE TOWEL</td>
              <td></td>
            </tr>
            <tr>
              <th scope="row">着る</th>
              <td>TURTLE NECK</td>
              <td>M・L</td>
            </tr>
            <tr>
              <th scope="row">着る</th>
              <td>L/S T-SHIRT</td>
              <td>M・L</td>
            </tr>
            <tr>
              <th scope="row">かぶる</th>
              <td>BEANIE</td>
              <td></td>
            </tr>
            <tr>
              <th scope="row">持ち歩く</th>
              <td>BAG</td>
              <td></td>
            </tr>
            <tr>
              <th scope="row">持ち歩く</th>
              <td>LOGO KEYRING</td>
              <td></td>
            </tr>
            <tr>
              <th scope="row">持ち歩く</th>
              <td>KEYRING（RANDOM）</td>
              <td>ランダム・10点まで</td>
            </tr>
            <tr>
              <th scope="row">飾る</th>
              <td>ACRYLIC STAND</td>
              <td>A・B</td>
            </tr>
            <tr>
              <th scope="row">飾る</th>
              <td>CAN BADGE SET</td>
              <td></td>
            </tr>
            <tr>
              <th scope="row">飾る</th>
              <td>ACCORDION BOOKLET</td>
              <td></td>
            </tr>
            <tr>
              <th scope="row">カードを守る</th>
              <td>PHOTO CARD CASE</td>
              <td></td>
            </tr>
            <tr>
              <th scope="row">Gliddy</th>
              <td>IMAGE PICKET GRIP</td>
              <td></td>
            </tr>
            <tr>
              <th scope="row">Gliddy</th>
              <td>POUCH</td>
              <td></td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className={s.tableNote}>出典：EVAN 日本公式サイトのグッズのお知らせ（2027年1月1日確認）。分け方は編集部によるものです。お知らせに価格の記載がないため、この記事では合計金額を出していません。</p>
      <p>
        グリップの名前が「IMAGE PICKET GRIP」なので、IMAGE PICKETと組み合わせて使う商品と考えられます。どちらか片方だけを買う前に、商品ページの説明を読んでおきましょう。
      </p>
      <ArticleAd />
      <H2 id="bonus" num={4}>
        5,000円ごとのフォトカードと、注文の決まり
      </H2>
      <Facts
        items={[
          { label: "特典", children: <>5,000円買うごとに、フォトカードが1枚。全4種からランダムです</> },
          { label: "買える数", children: <>1商品につき3点まで。KEYRING（RANDOM）は10点まで</> },
          { label: "届け先", children: <>日本国内だけ</> },
          { label: "キャンセル", children: <>注文後のキャンセルはできません</> },
        ]}
      />
      <p>
        4種がそろう平均は、どれも同じ確率で出ると仮定すると約{Math.round(expectedDraws(4))}枚。金額にすると約{yen(Math.round(expectedDraws(4)) * 5000)}分です。全部そろえるより、交換の相手を見つけるほうが近道かもしれません。
      </p>
      <H2 id="venue" num={5}>
        会場で買うつもりの人へ
      </H2>
      <p>
        公式のお知らせにあるのは、Weverse Shopの事前販売だけです。<strong>会場で売るかどうかは、まだ案内がありません</strong>。「ないと困る」1点があるなら、事前販売で頼んでおくのが確実です。
      </p>
      <p>会場の中の売店は、現金が使えないキャッシュレスの決まりです。もし会場販売が決まったら、支払い方法もあわせて確かめてください。</p>
      <Checklist
        title="注文を確定する前の確認"
        icon={<ShoppingBag size={18} strokeWidth={2} />}
        items={[
          { must: true, text: "1月6日までに支払いを終えられるか", why: "公演の前に届く目安" },
          { must: true, text: "国内の受け取り先", why: "公演に出発する前の日付で" },
          { must: true, text: "A・B、M・Lの選択", why: "キャンセルはできない" },
          { text: "5,000円の区切りまで、あといくらか" },
          { text: "KEYRING（RANDOM）を何点にするか" },
        ]}
      />
      <MochicoNudge title="届いたものと、まだのものを分けておく" campaign={SLUG}>
        <p>
          Mochico（モチコ）は、イベントごとにグッズを記録できる無料のツールです。事前に頼んだグッズを入れておけば、当日のかばんに入れ忘れません。
        </p>
      </MochicoNudge>
      <OfficialLinks
        items={[
          { href: "https://evan-official.jp/news/040d3c67a2b3", title: "グッズのお知らせ（EVAN 日本公式サイト）", icon: <ShoppingBag size={18} strokeWidth={2} /> },
          { href: "https://evan-official.jp/news/18f9065d54d1", title: "公演のお知らせ（EVAN 日本公式サイト）", icon: <Ticket size={18} strokeWidth={2} /> },
        ]}
      />
      <Sources
        items={[
          { href: "https://evan-official.jp/news/040d3c67a2b3", label: "EVAN 日本公式サイト（グッズの種類・販売方法・発送・特典、2027年1月1日確認）" },
          { href: "https://evan-official.jp/news/18f9065d54d1", label: "EVAN 日本公式サイト（公演の日時・チケット・昼公演の中止、2027年1月1日確認）" },
          { href: "https://www.toyota-arena-tokyo.jp/faq/", label: "TOYOTA ARENA TOKYO「FAQ」（館内の支払い、2027年1月1日確認）" },
        ]}
      />
    </OshiArticleLayout>
  );
}
