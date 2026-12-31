import { ShoppingBag, Ticket } from "lucide-react";
import { getBlogPost } from "@/data/blog-posts";
import { mochicoArticleMeta } from "../_components/mochico/meta";
import {
  ArticleAd,
  Bubble,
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
import { TravelFrame } from "@/components/affiliate/frames";

const SLUG = "king-gnu-kickoff-dome-goods";
const post = getBlogPost(SLUG)!;
const list = LIVE_LISTS.kinggnu;
const TOUR = "King Gnu 10th Anniversary Opening Live “KICKOFF”";
const TOTAL = list.items.reduce((a, i) => a + (i.price ?? 0), 0);
const GOODS_NEWS = "https://www.sonymusic.co.jp/artist/kinggnu/info/588620";
const TICKET_NEWS = "https://www.sonymusic.co.jp/artist/kinggnu/info/589372";
const SITE = "https://clubgnu.com/10th_KICKOFF/";
const yen = (n: number) => `${n.toLocaleString("ja-JP")}円`;

export const metadata = mochicoArticleMeta(post, [
  "King Gnu KICKOFF グッズ",
  "King Gnu 東京ドーム グッズ",
  "King Gnu 10周年 ライブ グッズ",
  "King Gnu 会場受取 事前予約",
  "King Gnu チケット 先行 12/25",
]);

const TOC: TocItem[] = [
  { id: "outline", label: "東京ドーム・京セラドームの日程とチケット" },
  { id: "goods", label: "グッズ28点の価格と予算計算" },
  { id: "sale", label: "事前通販・会場受取・当日販売の予定" },
];

export default function Page() {
  return (
    <OshiArticleLayout
      post={post}
      theme="snowman"
      heading={
        <>
          King Gnu「KICKOFF」<mark>グッズ</mark>
        </>
      }
      heroLead="結成10周年の幕開けとなる「King Gnu 10th Anniversary Opening Live “KICKOFF”」（2027年2月17・18日 東京ドーム、3月13・14日 京セラドーム大阪）。グッズ28点の価格、事前通販と会場受取事前予約、1/4(月) 23:59 まで受付中のオフィシャル先行を、ソニーミュージックの King Gnu 公式ページと特設サイトの案内だけでまとめました。"
      stickers={["東京ドーム", "京セラドーム大阪", "グッズ28点", "先行 〜1/4"]}
      heroExtra={
        <LiveCountdown
          shows={[
            { label: "オフィシャル先行 しめきり", start: "2027-01-04T23:59:00+09:00" },
            { label: "東京ドーム 2/17 開演", start: "2027-02-17T18:30:00+09:00" },
          ]}
        />
      }
      unofficialNote="この記事は、King Gnu 公式（ソニーミュージック）のお知らせと特設サイトの案内をもとに ToolBoxJP 編集部がまとめた非公式のガイドです。King Gnu・ソニー・ミュージックレーベルズとは関係ありません。出かける前に必ず公式の最新情報を確認してください（2026年12月22日時点）。"
    >
      <Tldr
        items={[
          <>東京ドーム 2/17(水)・18(木)（開場16:30・開演18:30）、京セラドーム大阪 3/13(土)・14(日)（開場15:00・開演17:00）</>,
          <><strong>オフィシャル先行（抽選）は 2027/1/4(月) 23:59 まで受付中</strong>。当落は 1/9(土) 15:00</>,
          <>事前通販（12/1〜12/10）は終了。オフィシャルストアは 12/28 時点で全商品が SOLD OUT 表示</>,
          <>会場受取事前予約は「12月下旬に案内」、当日の会場販売は「2027年2月初旬に発表予定」（どちらも12/28 時点で未発表）</>,
          <>Mochico のリスト28点を1つずつ買うと {yen(TOTAL)}（コンプリートセットとランダム1回分を両方含む）</>,
        ]}
      />

      <MochicoListCard items={list.items} campaign={SLUG} placement="intro" href={list.listUrl} tour={TOUR} goodsCount={list.items.length} />

      <Toc items={TOC} />

      <H2 id="outline" num={1}>
        東京ドーム・京セラドームの日程とチケット
      </H2>
      <div className={s.tableWrap} role="region" aria-label="公演日程" tabIndex={0}>
        <table className={s.table}>
          <thead>
            <tr>
              <th scope="col">日にち</th>
              <th scope="col">会場</th>
              <th scope="col">開場／開演</th>
            </tr>
          </thead>
          <tbody>
            <tr><th scope="row">2/17(水)</th><td>東京ドーム</td><td>16:30／18:30</td></tr>
            <tr><th scope="row">2/18(木)</th><td>東京ドーム</td><td>16:30／18:30</td></tr>
            <tr><th scope="row">3/13(土)</th><td>京セラドーム大阪</td><td>15:00／17:00</td></tr>
            <tr><th scope="row">3/14(日)</th><td>京セラドーム大阪</td><td>15:00／17:00</td></tr>
          </tbody>
        </table>
      </div>
      <p className={s.tableNote}>出典：King Gnu 公式（ソニーミュージック）「オフィシャル先行受付…が決定！」（2026年12月14日）。</p>
      <ul>
        <li>料金（税込）：SS指定席 16,000円、東京ドームのバルコニー席 15,000円、指定席・着席限定指定席 14,000円。5歳未満は入場できません。転売チケットでは入場できません。</li>
        <li>
          <strong>オフィシャル先行</strong>（抽選・全公演共通）：12/25(金) 18:00〜1/4(月) 23:59、当落は 1/9(土) 15:00。1人1公演4枚まで。
        </li>
        <li>そのあと Lencore カード会員（1/12〜18）、HMV プレミアム会員・プレリクエスト（1/13〜18）の受付があり、当落は 1/22(金) 15:00。</li>
      </ul>

      <TravelFrame slug={post.slug} />
      <H2 id="goods" num={2}>
        グッズ28点の価格と予算計算
      </H2>
      <p>欲しいものにチェックを入れると合計が出ます。色違いは1つにまとめています。</p>
      <GoodsBudget items={list.items} listHref={list.listUrl ?? "/mochico"} listLabel="このリストを Mochico で使う（無料）" campaign={SLUG} />
      <p className={s.tableNote}>価格は Mochico のリスト（2026年12月22日時点）によります。オフィシャルストアで確認できた8商品（色違いを含めて18点。KICKOFF TEE 4,500円、MV ZIP HOODIE 12,000円、KICKOFF RUG 8,000円、ANNIV. RANDOM KEYCHAINS 900円など）は同じ価格でした。</p>
      <Bubble>リストには「ANNIV. RANDOM KEYCHAINS」（1回900円・全21種）と「COMPLETE SET」（21,400円）が両方入っているよ。両方チェックすると同じものを2回数えることになるので、どちらかだけ選んでね。</Bubble>

      <ArticleAd />

      <H2 id="sale" num={3}>
        事前通販・会場受取・当日販売の予定
      </H2>
      <ul>
        <li>
          <strong>事前通販</strong>：12/1(火) 19:00〜12/10(木) 23:59 で<strong>終了</strong>。5,000円以上で「KICKOFF LOGO STICKERS」が1枚つきました。東京ドームの日までに届かなくてもキャンセルはできません。
        </li>
        <li>オフィシャルストア「KICKOFF」の商品は、12/28 時点ですべて SOLD OUT と表示されています。</li>
        <li>
          <strong>受注生産のアイテム</strong>は、各会場での販売がありません。
        </li>
        <li>
          <strong>会場受取事前予約</strong>：会場の混雑を減らすために行われます。詳細は「12月下旬に案内」とされ、12/28 時点で未発表です。
        </li>
        <li>
          <strong>当日の会場販売</strong>：行われます。詳細は2027年2月初旬に発表予定です。
        </li>
        <li>事前通販・各種通販は、チケットを持っていなくても利用できます。</li>
      </ul>

      <MochicoListCard items={list.items} campaign={SLUG} placement="footer" href={list.listUrl} tour={TOUR} goodsCount={list.items.length} note="事前通販で買ったものに先にチェックを入れておくと、会場受取や当日販売で買うものだけを確認できます。" />

      <MochicoNudge title="10周年のグッズを記録" campaign={SLUG}>
        <p>Mochico（モチコ）は、ライブのグッズを公演ごとに記録できる無料のツールです。全21種のランダムキーホルダーも、どれを持っているか記録できます。</p>
      </MochicoNudge>

      <OfficialLinks
        items={[
          { href: SITE, title: "KICKOFF 特設サイト", icon: <Ticket size={18} strokeWidth={2} /> },
          { href: "https://clubgnu.com/s/kgstore/", title: "オフィシャルグッズ事前通販サイト", icon: <ShoppingBag size={18} strokeWidth={2} /> },
        ]}
      />
      <Sources
        items={[
          { href: TICKET_NEWS, label: "King Gnu 公式（ソニーミュージック）「KICKOFF オフィシャル先行受付…が決定！」（2026年12月14日）" },
          { href: GOODS_NEWS, label: "King Gnu 公式（ソニーミュージック）「オフィシャルグッズ『事前通販』及び『会場受取事前予約』実施のご案内」（2026年11月17日）" },
          { href: "https://clubgnu.com/s/kgstore/", label: "King Gnu オフィシャルストア「KICKOFF」商品一覧 2026年12月28日確認" },
        ]}
      />
    </OshiArticleLayout>
  );
}
