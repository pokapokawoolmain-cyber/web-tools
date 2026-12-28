// KAWAII LAB. 5th ANNIVERSARY TOUR のグループ別グッズ記事（5組で共通の本文。グループごとの違いは KAWAII_TOUR_GROUPS に書く）
import Link from "next/link";
import { ShoppingBag, Ticket } from "lucide-react";
import type { ReactNode } from "react";
import { getBlogPost } from "@/data/blog-posts";
import {
  ArticleAd,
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
} from "./OshiArticle";
import { GoodsBudget, LiveCountdown } from "./LiveWidgets";
import { LIVE_LISTS } from "./live-lists";

export type KawaiiTourGroupKey = "fruitszipper" | "candytune" | "sweetsteady" | "cutiestreet" | "morestar";

type Group = { slug: string; name: string; light: string; note?: ReactNode };

export const KAWAII_TOUR_GROUPS: Record<KawaiiTourGroupKey, Group> = {
  fruitszipper: { slug: "kawaii-lab-5th-tour-fruits-zipper-goods", name: "FRUITS ZIPPER", light: "FRUITS ZIPPER Official Fan Light" },
  candytune: { slug: "kawaii-lab-5th-tour-candy-tune-goods", name: "CANDY TUNE", light: "CANDY TUNE Official Fan Light" },
  sweetsteady: {
    slug: "kawaii-lab-5th-tour-sweet-steady-goods",
    name: "SWEET STEADY",
    light: "SWEET STEADY Official Fan Light",
    note: <>SWEET STEADY は、スケジュールの都合で <strong>4/3(土) の福岡公演には出演しません</strong>（4/4(日) は出演）。</>,
  },
  cutiestreet: {
    slug: "kawaii-lab-5th-tour-cutie-street-goods",
    name: "CUTIE STREET",
    light: "CUTIE STREET Official Fan Light",
    note: <>CUTIE STREET は、<strong>3/20(土) の兵庫公演だけ</strong>、真鍋凪咲が学業の都合で出演せず7人での出演です。</>,
  },
  morestar: { slug: "kawaii-lab-5th-tour-more-star-goods", name: "MORE STAR", light: "MORE STAR ペンライト ver.2" },
};

const TOUR_NEWS = "https://kawaiilab.asobisystem.com/news/detail/92410";
const SHOP_NEWS = "https://kawaiilab.asobisystem.com/news/detail/99424";
const SHOP = "https://asobisystem.shop/shops/kawaiilab";
const yen = (n: number) => `${n.toLocaleString("ja-JP")}円`;

const SHOWS = [
  ["1/30(土)・31(日)", "宮城セキスイハイムスーパーアリーナ"],
  ["2/13(土)・14(日)", "Kアリーナ横浜"],
  ["2/20(土)・21(日)", "IGアリーナ（愛知）"],
  ["3/20(土)・21(日)", "GLION ARENA KOBE"],
  ["4/3(土)・4(日)", "マリンメッセ福岡A館"],
];

export function kawaiiTourKeywords(name: string) {
  return [`${name} グッズ 2027`, `${name} ツアー グッズ`, "KAWAII LAB. 5周年 ツアー グッズ", "5EVER KAWAII グッズ", "カワラボ ツアー 2027 グッズ", `${name} ペンライト 値段`];
}

export function KawaiiLabTourArticle({ group }: { group: KawaiiTourGroupKey }) {
  const g = KAWAII_TOUR_GROUPS[group];
  const post = getBlogPost(g.slug)!;
  const list = LIVE_LISTS[group];
  const total = list.items.reduce((a, i) => a + (i.price ?? 0), 0);
  const groupItems = list.items.filter((i) => !i.name.startsWith("5EVER KAWAII"));
  const tourItems = list.items.filter((i) => i.name.startsWith("5EVER KAWAII"));
  const tour = `KAWAII LAB. 5th ANNIVERSARY TOUR（${g.name}）`;

  const toc: TocItem[] = [
    { id: "schedule", label: "5都市10公演の日程" },
    { id: "goods", label: `${g.name} のグッズ11点の価格と予算計算` },
    { id: "sale", label: "先行通販（終了）と会場販売" },
    { id: "items", label: "持ち物チェックリスト" },
  ];

  return (
    <OshiArticleLayout
      post={post}
      theme="kawaiilab"
      heading={
        <>
          KAWAII LAB. 5周年ツアー {g.name} の<mark>グッズ</mark>
        </>
      }
      heroLead={`2027年1月30日の宮城から4月4日の福岡まで、5都市10公演の「KAWAII LAB. 5th ANNIVERSARY TOUR」。${g.name} のグッズとツアー共通の「5EVER KAWAII」グッズ11点の価格、先行通販の届く時期（宮城公演には間に合わない）、チケットの年齢のルールを、KAWAII LAB. 公式サイトの案内だけでまとめました。`}
      stickers={["5都市10公演", `${g.name}`, "グッズ11点", "宮城 1/30〜"]}
      heroExtra={
        <LiveCountdown
          shows={[
            { label: "宮城 1/30 開演", start: "2027-01-30T17:00:00+09:00" },
            { label: "福岡 4/4 開演", start: "2027-04-04T16:00:00+09:00" },
          ]}
        />
      }
      unofficialNote="この記事は、KAWAII LAB. 公式サイトのお知らせ（ツアー開催・先行通販）の案内をもとに ToolBoxJP 編集部がまとめた非公式のガイドです。アソビシステムとは関係ありません。出かける前に必ず公式の最新情報を確認してください（2026年12月22日時点）。"
    >
      <p>
        ツアーには FRUITS ZIPPER・CANDY TUNE・SWEET STEADY・CUTIE STREET・MORE STAR の5組が出演します。この記事では <strong>{g.name}</strong> のグッズと、ツアー共通の「5EVER KAWAII」グッズをまとめています。
      </p>

      <Tldr
        items={[
          <>宮城（1/30・31）→ 横浜（2/13・14）→ 愛知（2/20・21）→ 兵庫（3/20・21）→ 福岡（4/3・4）の10公演。土曜は開場15:00・開演17:00、日曜は開場14:00・開演16:00</>,
          <>先行通販（12/12〜12/20）は終了。発送は2月上旬からで、宮城公演には間に合わない（公式は会場販売の利用を案内）</>,
          <>会場販売の時間と方法は 12/22 時点で公式サイトに書かれていない（未発表）</>,
          <>{g.name} のリスト11点を1つずつ買うと {yen(total)}（ランダムは1回分）</>,
          <>このツアーは特典会なし</>,
        ]}
      />

      <MochicoListCard items={list.items} campaign={g.slug} placement="intro" href={list.listUrl} tour={tour} goodsCount={list.items.length} />

      <Toc items={toc} />

      <H2 id="schedule" num={1}>
        5都市10公演の日程
      </H2>
      <div className={s.tableWrap} role="region" aria-label="公演日程" tabIndex={0}>
        <table className={s.table}>
          <thead>
            <tr>
              <th scope="col">日にち</th>
              <th scope="col">会場</th>
            </tr>
          </thead>
          <tbody>
            {SHOWS.map(([d, v]) => (
              <tr key={d}>
                <th scope="row">{d}</th>
                <td>{v}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className={s.tableNote}>出典：KAWAII LAB. 公式サイト「KAWAII LAB. 5th ANNIVERSARY TOUR 開催決定！」（2026年10月12日）。どの会場も、土曜が OPEN 15:00／START 17:00、日曜が OPEN 14:00／START 16:00 です。</p>
      {g.note && <Bubble>{g.note}</Bubble>}
      <ul>
        <li>一般指定席 10,000円、ファミリーエリア着席指定席は大人 10,000円・子ども 5,000円（12歳までの小学生以下）。</li>
        <li>一般指定席は6歳以上が有料。5歳以下で座席がいらない場合は、保護者1人につき子ども1人まで膝の上で見られます（アップグレード席は不可）。</li>
        <li>電子チケットのみ。入場のときに手荷物検査をすることがあります。</li>
      </ul>

      <H2 id="goods" num={2}>
        {g.name} のグッズ11点の価格と予算計算
      </H2>
      <p>
        {g.name} のグッズ{groupItems.length}点と、ツアー共通の「5EVER KAWAII」グッズ{tourItems.length}点です。欲しいものにチェックを入れると合計が出ます。
      </p>
      <GoodsBudget items={list.items} listHref={list.listUrl ?? "/mochico"} listLabel="このリストを Mochico で使う（無料）" campaign={g.slug} />
      <p className={s.tableNote}>価格は Mochico のリスト（2026年12月22日時点）によります。最新の価格と在庫は ASOBISYSTEM の公式ショップで確認してください。</p>
      <ul>
        <li>
          ペンライトは「{g.light}」（{yen(list.items.find((i) => i.name === g.light)?.price ?? 0)}）。
        </li>
        <li>「5EVER KAWAII OSHI API Tee／TOWEL」と「5EVER KAWAII Tee／TOWEL」は5組共通のツアーグッズです。</li>
      </ul>

      <ArticleAd />

      <H2 id="sale" num={3}>
        先行通販（終了）と会場販売
      </H2>
      <ul>
        <li>
          <strong>先行通販</strong>：2026年12月12日(土) 12:00〜12月20日(日) 23:59 で<strong>終了</strong>。このツアーから売る新商品もありました。
        </li>
        <li>
          発送は<strong>2027年2月上旬から順次</strong>。1/30・31 の宮城公演には間に合わないため、宮城に行く人は会場販売を使うよう案内されています。2/13・14 の神奈川公演には間に合うように出荷する予定です。
        </li>
        <li>一部の商品は1会計の個数に制限があります（各商品ページに記載）。</li>
        <li>
          <strong>会場販売</strong>：12/22 の時点で、販売の時間や方法は公式サイトに書かれていません（未発表）。
        </li>
      </ul>
      <p>
        グループごとのこれまでのライブ物販は、<Link href="/blog/kawaii-lab-live-goods">KAWAII LAB. のライブグッズまとめ</Link>にまとめています。
      </p>

      <H2 id="items" num={4}>
        持ち物チェックリスト
      </H2>
      <Checklist
        title="5周年ツアーの持ち物"
        icon={<ShoppingBag size={18} strokeWidth={2} />}
        items={[
          { must: true, text: "電子チケットの入ったスマホ", why: "紙のチケットはない" },
          { text: g.light, why: "持っている人は忘れずに" },
          { text: "大きめのバッグ", why: "マフラータオルや Tee を入れる" },
          { text: "防寒着", why: "1月の宮城・2月の横浜と愛知" },
        ]}
      />

      <MochicoListCard items={list.items} campaign={g.slug} placement="footer" href={list.listUrl} tour={tour} goodsCount={list.items.length} note="先行通販で買ったものに先にチェックを入れておくと、会場で買うものだけを確認できます。" />

      <MochicoNudge title={`${g.name} のグッズを記録`} campaign={g.slug}>
        <p>Mochico（モチコ）は、ライブのグッズを公演ごとに記録できる無料のツールです。ランダムのトレカやカプセルも、何を持っているか記録できます。</p>
      </MochicoNudge>

      <OfficialLinks
        items={[
          { href: TOUR_NEWS, title: "KAWAII LAB. 5th ANNIVERSARY TOUR 開催決定", icon: <Ticket size={18} strokeWidth={2} /> },
          { href: SHOP, title: "ASOBISYSTEM 公式ショップ（KAWAII LAB.）", icon: <ShoppingBag size={18} strokeWidth={2} /> },
        ]}
      />
      <Sources
        items={[
          { href: TOUR_NEWS, label: "KAWAII LAB. 公式サイト「KAWAII LAB. 5th ANNIVERSARY TOUR 開催決定！FC先行開始！」（2026年10月12日）" },
          { href: SHOP_NEWS, label: "KAWAII LAB. 公式サイト「KAWAII LAB. 5th ANNIVERSARY TOUR 先行通販のお知らせ」（2026年12月11日）" },
        ]}
      />
    </OshiArticleLayout>
  );
}
