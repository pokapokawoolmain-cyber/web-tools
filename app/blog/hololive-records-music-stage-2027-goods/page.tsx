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
  Stats,
  Tldr,
  Toc,
  oshiStyles as s,
  type TocItem,
} from "../_components/oshi/OshiArticle";
import { GoodsBudget } from "../_components/oshi/LiveWidgets";
import { LIVE_LISTS } from "../_components/oshi/live-lists";

const SLUG = "hololive-records-music-stage-2027-goods";
const post = getBlogPost(SLUG)!;
const list = LIVE_LISTS.hololive;
const TOUR = "hololive RECORDS MUSIC STAGE 2027";
const TOTAL = list.items.reduce((a, i) => a + (i.price ?? 0), 0);
const SET = list.items.find((i) => i.name.includes("応援セット"))?.price ?? 0;
const SINGLES = TOTAL - SET;
const SITE = "https://hololive-records.com/musicstage2027/";
const yen = (n: number) => `${n.toLocaleString("ja-JP")}円`;

export const metadata = mochicoArticleMeta(post, [
  "hololive RECORDS MUSIC STAGE 2027 グッズ",
  "ホロライブ Kアリーナ グッズ",
  "hololive RECORDS 応援セット",
  "MUSIC STAGE 2027 ペンライト",
  "ホロライブ ライブ 2027 チケット 一般",
]);

const TOC: TocItem[] = [
  { id: "outline", label: "日程・出演・チケット" },
  { id: "goods", label: "グッズ6点の価格と、合計の見方" },
  { id: "sale", label: "販売期間と、会場での販売" },
  { id: "items", label: "持ち物チェックリスト" },
];

export default function Page() {
  return (
    <OshiArticleLayout
      post={post}
      theme="hinata"
      heading={
        <>
          hololive RECORDS MUSIC STAGE 2027 <mark>グッズ</mark>
        </>
      }
      heroLead="2027年1月9日・10日に K-Arena Yokohama で開かれる「hololive RECORDS MUSIC STAGE 2027」。応援セットとペンライト・Tシャツ・タオルなどライブグッズ6点の価格、販売期間、発売中の一般チケットを、公式サイトの案内だけでまとめました。"
      stickers={["K-Arena Yokohama", "応援セット", "グッズ6点", "一般発売中（先着）"]}
      unofficialNote="この記事は、hololive RECORDS 公式サイト（MUSIC STAGE 2027 特設ページ・お知らせ）の案内をもとに ToolBoxJP 編集部がまとめた非公式のガイドです。カバー株式会社とは関係ありません。出かける前に必ず公式の最新情報を確認してください（2026年12月22日時点）。"
    >
      <Tldr
        items={[
          <>1/9(土) DAY1・1/10(日) DAY2、会場は K-Arena Yokohama</>,
          <>ライブグッズの販売（オンライン）は 12/7(月) 18:00 で終了。会場での販売は 12/28 時点で公式に書かれていません（未発表）</>,
          <>応援セット（10,400円）はペンライト・Tシャツ・タオルのセット。リストの合計 {yen(TOTAL)} は、このセットと単品を両方足した数字です</>,
          <>単品だけ（ペンライト・Tシャツ・タオル・リュック・キャップ）なら {yen(SINGLES)}</>,
          <>チケットの一般発売は、ローチケで 12/26(土) 12:00 に始まった（先着・1人2枚まで）</>,
        ]}
      />

      <MochicoListCard items={list.items} campaign={SLUG} placement="intro" href={list.listUrl} tour={TOUR} goodsCount={list.items.length} />

      <Toc items={TOC} />

      <H2 id="outline" num={1}>
        日程・出演・チケット
      </H2>
      <div className={s.tableWrap} role="region" aria-label="日程と出演" tabIndex={0}>
        <table className={s.table}>
          <thead>
            <tr>
              <th scope="col">日にち</th>
              <th scope="col">出演</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">DAY1 1/9(土)</th>
              <td>AZKi、ハコス・ベールズ、さくらみこ、ReGLOSS</td>
            </tr>
            <tr>
              <th scope="row">DAY2 1/10(日)</th>
              <td>角巻わため、こぼ・かなえる、白上フブキ、FLOW GLOW</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className={s.tableNote}>出典：hololive RECORDS MUSIC STAGE 2027 特設ページ（2026年12月22日確認）。開場・開演の時刻は、特設ページで確認できませんでした（未確認）。</p>
      <ul>
        <li>
          <strong>現地チケット</strong>：S席・バルコニー席 15,000円、A席 11,000円、B席 9,000円（税込）。
        </li>
        <li>
          <strong>一般発売</strong>：ローチケで 2026年12月26日(土) 12:00 に始まりました（先着順）。残りはローチケで確認してください。1人2枚まで、チケットに氏名が印字されます。
        </li>
        <li>配信チケット（SPWN・ZAIKO）もあり、アーカイブは 2027年2月10日 23:59 まで見られます。</li>
        <li>
          <strong>海外の映画館でのライブビューイング</strong>（両日とも日本時間 18:30〜）が、オーストラリア・韓国・香港・インドネシア・マカオ・マレーシア・タイ・台湾で行われます。このお知らせに日本の映画館は入っていません。
        </li>
      </ul>

      <H2 id="goods" num={2}>
        グッズ6点の価格と、合計の見方
      </H2>
      <p>特設ページの「MERCH」に並んでいる先行発送グッズです。欲しいものにチェックを入れると合計が出ます。</p>
      <GoodsBudget items={list.items} listHref={list.listUrl ?? "/mochico"} listLabel="このリストを Mochico で使う（無料）" campaign={SLUG} />
      <p className={s.tableNote}>価格は特設ページ「MERCH」で 2026年12月22日に確認（税込）。</p>
      <Stats
        items={[
          { num: yen(TOTAL), label: "リスト6点をすべて足した合計" },
          { num: yen(SINGLES), label: "応援セットを除いた単品5点" },
          { num: yen(SET), label: "応援セット（ペンライト・Tシャツ・タオル）" },
        ]}
      />
      <Bubble>
        応援セットの中身は、リストにある単品のペンライト（4,000円）・Tシャツ（4,200円）・タオル（2,200円）と同じものです。全部チェックすると同じものを2回数えることになるので、セットか単品のどちらかだけにチェックしてね。
      </Bubble>
      <ul>
        <li>応援セットには購入特典の「ロゴキーホルダー」がつきます。</li>
        <li>単品3つを足すと10,400円で、応援セットと同じ値段です。違いはロゴキーホルダーがつくかどうかです。</li>
      </ul>

      <H2 id="sale" num={3}>
        販売期間と、会場での販売
      </H2>
      <ul>
        <li>
          <strong>販売期間</strong>：2026年11月17日(火) 20:00 〜 12月7日(月) 18:00（hololive production OFFICIAL SHOP・Geek Jack）。<strong>受付は終わっています</strong>。
        </li>
        <li>発送は2026年12月下旬までの予定です。</li>
        <li>特設ページには「後日再販売を行う可能性がある」とだけ書かれています。再販の日程は発表されていません。</li>
        <li>
          <strong>会場での販売</strong>：12/28 の時点で、特設ページに会場販売の案内はありません（未発表）。
        </li>
        <li>11/18 には「デジタルメッセージボード」の販売も始まっています（詳細は特設ページ）。</li>
      </ul>

      <H2 id="items" num={4}>
        持ち物チェックリスト
      </H2>
      <Checklist
        title="MUSIC STAGE 2027 の持ち物"
        icon={<ShoppingBag size={18} strokeWidth={2} />}
        items={[
          { must: true, text: "チケット（氏名入り）", why: "チケットに氏名が印字される" },
          { text: "ペンライト（応援セットまたは単品）", why: "届いていれば持っていく" },
          { text: "防寒着", why: "1月の横浜・海沿い" },
        ]}
      />

      <MochicoListCard items={list.items} campaign={SLUG} placement="footer" href={list.listUrl} tour={TOUR} goodsCount={list.items.length} note="届いたグッズにチェックを入れておくと、再販のときに足りないものだけを確認できます。" />

      <MochicoNudge title="届いたグッズを記録" campaign={SLUG}>
        <p>Mochico（モチコ）は、ライブのグッズを公演ごとに記録できる無料のツールです。応援セットで買ったか単品で買ったかも、メモしておけます。</p>
      </MochicoNudge>

      <OfficialLinks
        items={[
          { href: SITE, title: "MUSIC STAGE 2027 特設ページ（公式）", icon: <Ticket size={18} strokeWidth={2} /> },
          { href: `${SITE}#merch`, title: "MERCH（公式）", icon: <ShoppingBag size={18} strokeWidth={2} /> },
        ]}
      />
      <Sources
        items={[
          { href: SITE, label: "hololive RECORDS MUSIC STAGE 2027 特設ページ（出演・チケット・MERCH）2026年12月28日確認" },
          { href: "https://hololive-records.com/news/261223/", label: "hololive RECORDS「hololive RECORDS MUSIC STAGE 2027：ライブビューイング」（2026年12月23日）" },
          { href: "https://hololive-records.com/news/261117/", label: "hololive RECORDS「ライブグッズの販売がスタート！」（2026年11月17日）" },
          { href: "https://hololive-records.com/news/261209/", label: "hololive RECORDS「現地チケット追加3次先行申込が決定！」（2026年12月9日）" },
        ]}
      />
    </OshiArticleLayout>
  );
}
