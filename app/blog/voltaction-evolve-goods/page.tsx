import { ShoppingBag, Ticket } from "lucide-react";
import { getBlogPost } from "@/data/blog-posts";
import { mochicoArticleMeta } from "../_components/mochico/meta";
import {
  Bubble,
  Checklist,
  H2,
  MochicoListCard,
  MochicoNudge,
  OfficialLinks,
  OshiArticleLayout,
  Sources,
  Tldr,
  Toc,
  oshiStyles as s,
  type TocItem,
} from "../_components/oshi/OshiArticle";
import { GoodsBudget, LiveCountdown } from "../_components/oshi/LiveWidgets";
import { LIVE_LISTS } from "../_components/oshi/live-lists";

const SLUG = "voltaction-evolve-goods";
const post = getBlogPost(SLUG)!;
const list = LIVE_LISTS.voltaction;
const TOUR = "VOLTACTION 2nd LIVE “EVOLVE”";
const TOTAL = list.items.reduce((a, i) => a + (i.price ?? 0), 0);
const SITE = "https://www.nijisanji.jp/events/voltaction_evolve";
const yen = (n: number) => `${n.toLocaleString("ja-JP")}円`;

export const metadata = mochicoArticleMeta(post, [
  "VOLTACTION EVOLVE グッズ",
  "ボルタクション ライブ グッズ",
  "VOLTACTION ぴあアリーナ グッズ",
  "にじさんじ ライブ ブレスレットライト",
  "はちみつクリームケーキ VOLTACTION",
]);

const TOC: TocItem[] = [
  { id: "outline", label: "日程・チケット" },
  { id: "goods", label: "グッズ16点の価格と予算計算" },
  { id: "light", label: "会場でライトを点けないで（無線制御ブレスレット）" },
  { id: "sale", label: "事前販売と会場販売・購入特典" },
  { id: "items", label: "持ち物チェックリスト" },
];

export default function Page() {
  return (
    <OshiArticleLayout
      post={post}
      theme="bigbang"
      heading={
        <>
          VOLTACTION「EVOLVE」<mark>グッズ</mark>
        </>
      }
      heroLead="2027年1月24日にぴあアリーナMMで開かれる、にじさんじ VOLTACTION の 2nd LIVE “EVOLVE”。グッズ16点の価格、会場でペンライトを点けてはいけない理由（無線制御ブレスレットライト）、会場の購入特典を、イベント公式ページの案内だけでまとめました。"
      stickers={["ぴあアリーナMM", "1/24", "グッズ16点", "会場でライト点灯NG"]}
      heroExtra={<LiveCountdown shows={[{ label: "1/24(日) 開演", start: "2027-01-24T18:00:00+09:00" }]} />}
      unofficialNote="この記事は、にじさんじ公式サイトのイベントページ「VOLTACTION 2nd LIVE “EVOLVE”」の案内をもとに ToolBoxJP 編集部がまとめた非公式のガイドです。ANYCOLOR 株式会社とは関係ありません。出かける前に必ず公式の最新情報を確認してください（2026年12月22日時点）。"
    >
      <Tldr
        items={[
          <>2027/1/24(日) ぴあアリーナMM、開場16:30・開演18:00</>,
          <>チケットに無線制御ブレスレットライトがつく。会場では公式グッズを含め、ほかのライト・サイリウムを点けないよう案内されている</>,
          <>グッズの事前販売（にじさんじオフィシャルストア）は 10/25 で終了。「はちみつクリームケーキ」はストアで扱いなし</>,
          <>会場のオフィシャルグッズ販売ブースで5,000円以上買うと「特典ビジュアルカード」1枚。販売時間は 12/22 時点で未発表</>,
          <>Mochico のリスト16点を1つずつ買うと {yen(TOTAL)}（ランダムは1回分）</>,
        ]}
      />

      <MochicoListCard items={list.items} campaign={SLUG} placement="intro" href={list.listUrl} tour={TOUR} goodsCount={list.items.length} />

      <Toc items={TOC} />

      <H2 id="outline" num={1}>
        日程・チケット
      </H2>
      <ul>
        <li>
          <strong>日程</strong>：2027年1月24日(日) OPEN 16:30 ／ START 18:00、ぴあアリーナMM（神奈川県横浜市西区みなとみらい3-2-2）。
        </li>
        <li>
          <strong>出演</strong>：VOLTACTION（風楽奏斗、渡会雲雀、四季凪アキラ、セラフ・ダズルガーデン）。
        </li>
        <li>
          <strong>料金</strong>：S席 15,500円、A席 13,500円（税込・どちらも無線制御ブレスレットライトつき）。1人2枚まで、未就学児は入場できません。
        </li>
        <li>イープラス先行抽選は 12/21(月) 12:00〜2027/1/3。そのあと一般販売（先着）です。</li>
      </ul>

      <H2 id="goods" num={2}>
        グッズ16点の価格と予算計算
      </H2>
      <p>欲しいものにチェックを入れると合計が出ます。</p>
      <GoodsBudget items={list.items} listHref={list.listUrl ?? "/mochico"} listLabel="このリストを Mochico で使う（無料）" campaign={SLUG} />
      <p className={s.tableNote}>価格は Mochico のリスト（2026年12月22日時点）によります。最新の情報はイベントページとにじさんじオフィシャルストアで確認してください。</p>
      <ul>
        <li>ランダムは「キラキラ缶バッジ」（全8種）と「コレクションカード」（全14種）。</li>
        <li>「はちみつクリームケーキ」は、にじさんじオフィシャルストアでは扱っていません。</li>
      </ul>

      <H2 id="light" num={3}>
        会場でライトを点けないで（無線制御ブレスレット）
      </H2>
      <p>
        当日はチケット特典の<strong>無線制御ブレスレットライト</strong>を使った特別な演出があります。そのため会場では、<strong>公式グッズも含めて</strong>ほかのライト・サイリウムなどを点けないよう案内されています。
      </p>
      <Bubble>グッズのブレスレットライトとリングライトセットは、配信やライブビューイングで見るときに使ってね、と公式に書かれているよ。</Bubble>
      <ul>
        <li>30cm を超えるペンライトや、明るさを上げた改造品は持ち込めません。</li>
        <li>メッセージボード・横断幕・30cm 以上のグッズ（公式グッズは除く）は使えません。</li>
      </ul>

      <H2 id="sale" num={4}>
        事前販売と会場販売・購入特典
      </H2>
      <ul>
        <li>
          <strong>事前販売</strong>：2026年10月8日(木) 18:00〜10月25日(日) 23:59 で<strong>終了</strong>。発送は12月下旬以降の予定です。
        </li>
        <li>にじさんじオフィシャルストアでは、4,000円ごとに「特典アクリルマグネット」（全6種からランダム）がつきました。</li>
        <li>
          <strong>会場購入特典</strong>：会場内のオフィシャルグッズ販売ブースで、1会計5,000円（税込）以上で「特典ビジュアルカード」（全1種）が1点。なくなり次第終わりです。
        </li>
        <li>
          <strong>会場の販売時間</strong>：12/22 の時点で、イベントページに書かれていません（未発表）。
        </li>
      </ul>

      <H2 id="items" num={5}>
        持ち物チェックリスト
      </H2>
      <Checklist
        title="EVOLVE の持ち物"
        icon={<ShoppingBag size={18} strokeWidth={2} />}
        items={[
          { must: true, text: "チケット", why: "ブレスレットライトはチケット特典" },
          { text: "大きめのバッグ", why: "スタジャンやエコバッグを入れる" },
          { text: "防寒着", why: "1月のみなとみらいは海風が冷たい" },
        ]}
      />

      <MochicoListCard items={list.items} campaign={SLUG} placement="footer" href={list.listUrl} tour={TOUR} goodsCount={list.items.length} note="事前販売で買ったものに先にチェックを入れておくと、会場で買うものだけを確認できます。" />

      <MochicoNudge title="ランダム缶バッジの記録に" campaign={SLUG}>
        <p>Mochico（モチコ）は、ライブのグッズを公演ごとに記録できる無料のツールです。缶バッジやコレクションカードの引いた種類も記録できます。</p>
      </MochicoNudge>

      <OfficialLinks
        items={[
          { href: SITE, title: "VOLTACTION 2nd LIVE “EVOLVE” イベントページ", icon: <Ticket size={18} strokeWidth={2} /> },
          { href: "https://shop.nijisanji.jp/", title: "にじさんじオフィシャルストア", icon: <ShoppingBag size={18} strokeWidth={2} /> },
        ]}
      />
      <Sources
        items={[
          { href: SITE, label: "にじさんじ公式サイト「VOLTACTION 2nd LIVE “EVOLVE”」（日程・チケット・グッズ・注意事項）2026年12月22日確認" },
        ]}
      />
    </OshiArticleLayout>
  );
}
