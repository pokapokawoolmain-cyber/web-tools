import Link from "next/link";
import { ShoppingBag, Ticket } from "lucide-react";
import { getBlogPost } from "@/data/blog-posts";
import { mochicoArticleMeta } from "../_components/mochico/meta";
import { ArticleAd, Bubble, Card, Checklist, Facts, H2, MochicoNudge, OfficialLinks, OshiArticleLayout, ShowList, Sources, Timeline, Tldr, Toc, oshiStyles as s, type TocItem } from "../_components/oshi/OshiArticle";
import { GoodsBudget } from "../_components/oshi/LiveWidgets";
import { Course, HeroNumbers, ListCta, PriceTable, expectedDraws, priceOf, sumItems, yen } from "../_components/oshi/GoodsFeature";
import { LIVE_LISTS } from "../_components/oshi/live-lists";

const SLUG = "evan-everlasting-tokyo-goods";
const post = getBlogPost(SLUG)!;
const list = LIVE_LISTS.evan;
const items = list.items;
const TOTAL = sumItems(items);
const p = (name: string) => priceOf(items, name);

export const metadata = mochicoArticleMeta(post, ["EVAN FAN LIVE グッズ", "EVAN EVERLASTING グッズ", "EVAN ファンライブ 東京 グッズ", "EVAN TOYOTA ARENA TOKYO", "EVAN グッズ 値段", "EVAN Weverse グッズ", "EVAN IMAGE PICKET", "EVAN ファンライブ 開演時間"]);

const TOC: TocItem[] = [
  { id: "day", label: "2日間の時間割は、こう変わった" },
  { id: "deadline", label: "公演に間に合わせるなら、1月6日" },
  { id: "items", label: "全14点の価格表" },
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
      heroExtra={
        <HeroNumbers
          count={items.length}
          total={TOTAL}
          totalNote="ランダムのKEYRINGは1個分で計算しています"
          days={[
            { label: "支払いの目安まで", at: "2027-01-06T23:59:00+09:00", dateLabel: "1/6(水)" },
            { label: "開演まで", at: "2027-01-21T19:30:00+09:00", dateLabel: "1/21(木) 19:30" },
            { label: "2日目の開演まで", at: "2027-01-22T17:00:00+09:00", dateLabel: "1/22(金) 17:00" },
          ]}
        />
      }
      unofficialNote="この記事は、EVAN 日本公式サイトのお知らせをもとに ToolBoxJP 編集部がまとめた非公式のガイドです。アーティスト、所属事務所、主催者とは関係ありません（2027年1月1日時点）。"
    >
      {list.listUrl && (
        <ListCta href={list.listUrl} campaign={SLUG} placement="intro" title="支払いの前に、合計を見ておこう" button="14点のリストを開く">
          「欲しい」を押すと合計がわかります。フォトカードがつく5,000円の区切りまで、あといくらかも確かめられます。
        </ListCta>
      )}
      <Tldr
        items={[
          <><strong>1/6(水)までに支払い</strong>を終えると、1/21の公演の前に届く見込み</>,
          <>5,000円ごとに<strong>フォトカード1枚</strong>（全4種・ランダム）</>,
          <>買える数は各3点まで。KEYRING（RANDOM）だけ<strong>10点まで</strong></>,
          <>全14点を1つずつ買うと<strong>{yen(TOTAL)}</strong>。<strong>会場販売の案内はまだない</strong></>,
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
        全14点の価格表
      </H2>
      <PriceTable
        caption="EVAN FAN LIVE 'EVERLASTING' IN JAPAN"
        items={items}
        groups={[
          { title: "客席で", rows: [{ name: "IMAGE PICKET" }, { name: "Gliddy IMAGE PICKET GRIP" }, { name: "FACE TOWEL" }] },
          { title: "着る・かぶる", rows: [{ name: "TURTLE NECK", note: "M・L" }, { name: "L/S T-SHIRT", note: "M・L" }, { name: "BEANIE" }] },
          { title: "持ち歩く", rows: [{ name: "BAG" }, { name: "Gliddy POUCH" }, { name: "LOGO KEYRING" }, { name: "KEYRING", note: "ランダム・10点まで" }] },
          { title: "飾る・しまう", rows: [{ name: "ACRYLIC STAND", note: "A・B／1つの価格" }, { name: "CAN BADGE SET" }, { name: "ACCORDION BOOKLET" }, { name: "PHOTO CARD CASE" }] },
        ]}
      />
      <p className={s.tableNote}>商品名と種類は、EVAN 日本公式サイトのお知らせで確認しました（2027年1月1日）。価格はお知らせに書かれていないため、Mochicoのリストに登録した金額を載せています。編集部では公式の価格と照合できていません。注文の前に、Weverse Shopの商品ページで確かめてください。</p>
      <h3>チェックして予算を出す</h3>
      <GoodsBudget items={items} listHref={list.listUrl ?? "/mochico"} listLabel="買うものを Mochico で管理する" campaign={SLUG} />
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
      <Course label="ちょうど1枚分" title="タオルと、カードの家" items={items} lines={[{ name: "FACE TOWEL" }, { name: "PHOTO CARD CASE" }]}>
        2点でぴったり5,000円です。もらったフォトカードは、そのままケースにしまえます。
      </Course>
      <Course label="あと少し" title="客席の2点と、アクリルスタンド" items={items} lines={[{ name: "IMAGE PICKET" }, { name: "Gliddy IMAGE PICKET GRIP" }, { name: "ACRYLIC STAND" }]}>
        5,000円まで{yen(5000 - p("IMAGE PICKET") - p("Gliddy IMAGE PICKET GRIP") - p("ACRYLIC STAND"))}足りません。KEYRINGを1つ足すと、フォトカードがつきます。
      </Course>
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
      {list.listUrl && (
        <ListCta href={list.listUrl} campaign={SLUG} placement="footer" title="1月21日まで、届くのを待つあいだに" button="EVANのリストで記録する">
          届いたら「持ってる」を押すだけ。当日のかばんに入れるものが、ひと目でわかります。
        </ListCta>
      )}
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
