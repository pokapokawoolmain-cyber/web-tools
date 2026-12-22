import { ShoppingBag, Ticket } from "lucide-react";
import { getBlogPost } from "@/data/blog-posts";
import { mochicoArticleMeta } from "../_components/mochico/meta";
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
} from "../_components/oshi/OshiArticle";
import { GoodsBudget, LiveCountdown } from "../_components/oshi/LiveWidgets";
import { LIVE_LISTS } from "../_components/oshi/live-lists";

const SLUG = "starglow-aurora-arena-tour-goods";
const post = getBlogPost(SLUG)!;
const list = LIVE_LISTS.starglow;
const TOUR = "STARGLOW 1st Arena Tour 2027 Aurora - The Dawn -";
const TOTAL = list.items.reduce((a, i) => a + (i.price ?? 0), 0);
const SITE = "https://starglow.tokyo/special/tour2027aurora/";
const MERCH_NEWS = "https://starglow.tokyo/special/tour2027aurora/news/20261123";
const yen = (n: number) => `${n.toLocaleString("ja-JP")}円`;

export const metadata = mochicoArticleMeta(post, [
  "STARGLOW グッズ",
  "STARGLOW アリーナツアー グッズ",
  "STARGLOW ライトスティック",
  "STARGLOW 朱鷺メッセ グッズ",
  "Aurora The Dawn グッズ 値段",
]);

const TOC: TocItem[] = [
  { id: "schedule", label: "7会場14公演の日程" },
  { id: "goods", label: "グッズ17点の価格と予算計算" },
  { id: "sale", label: "EC事前販売と会場販売" },
  { id: "rules", label: "応援グッズのルール" },
  { id: "items", label: "持ち物チェックリスト" },
];

const SHOWS = [
  ["1/16(土)・17(日)", "新潟 朱鷺メッセ", "17:00／18:00・15:00／16:00"],
  ["1/30(土)・31(日)", "愛知 AICHI SKY EXPO HALL A", "16:00／17:00・15:00／16:00"],
  ["2/6(土)・7(日)", "福岡 マリンメッセ福岡 B館", "16:00／17:00・15:00／16:00"],
  ["2/27(土)・28(日)", "札幌 北海きたえーる", "16:00／17:00・15:00／16:00"],
  ["3/13(土)・14(日)", "広島グリーンアリーナ", "16:00／17:00・15:00／16:00"],
  ["3/27(土)・28(日)", "兵庫 GLION ARENA KOBE", "15:00／16:00（両日）"],
  ["4/10(土)・11(日)", "東京 有明アリーナ", "16:00／17:00・15:00／16:00"],
];

export default function Page() {
  return (
    <OshiArticleLayout
      post={post}
      theme="lala"
      heading={
        <>
          STARGLOW 初のアリーナツアー <mark>グッズ</mark>
        </>
      }
      heroLead="2027年1月16日の新潟・朱鷺メッセから4月の有明アリーナまで、7会場14公演の「STARGLOW 1st Arena Tour 2027 Aurora - The Dawn -」。初の公式ライトスティックを含むグッズ17点の価格、EC事前販売の届く時期、会場で使える応援グッズのルールを、特設サイトの案内だけでまとめました。"
      stickers={["7会場14公演", "初のライトスティック", "グッズ17点", "新潟 1/16〜"]}
      heroExtra={
        <LiveCountdown
          shows={[
            { label: "新潟 1/16 開演", start: "2027-01-16T18:00:00+09:00" },
            { label: "東京 4/11 開演", start: "2027-04-11T16:00:00+09:00" },
          ]}
        />
      }
      unofficialNote="この記事は、STARGLOW 1st Arena Tour 2027 特設サイト（スケジュール・チケット・お知らせ）の案内をもとに ToolBoxJP 編集部がまとめた非公式のガイドです。BMSG とは関係ありません。出かける前に必ず公式の最新情報を確認してください（2026年12月22日時点）。"
    >
      <Tldr
        items={[
          <>1/16(土)・17(日) 新潟・朱鷺メッセから 4/10・11 東京・有明アリーナまで7会場14公演</>,
          <>このツアーから、STARGLOW 初の公式ライトスティックが演出に使われる</>,
          <>EC事前販売（1次・2次）は受付終了。2次の商品は1月中旬からの発送で、新潟公演には間に合わない</>,
          <>会場販売の時間と会場の購入特典は「後日案内」（12/22 時点で未発表）</>,
          <>公式以外の応援グッズ（うちわ・ペンライトなど）は使えない。Mochico のリスト17点を1つずつ買うと {yen(TOTAL)}</>,
        ]}
      />

      <MochicoListCard items={list.items} campaign={SLUG} placement="intro" href={list.listUrl} tour={TOUR} goodsCount={list.items.length} />

      <Toc items={TOC} />

      <H2 id="schedule" num={1}>
        7会場14公演の日程
      </H2>
      <div className={s.tableWrap} role="region" aria-label="公演日程（横にスクロールできます）" tabIndex={0}>
        <table className={s.table} style={{ minWidth: 560 }}>
          <thead>
            <tr>
              <th scope="col">日にち</th>
              <th scope="col">会場</th>
              <th scope="col">開場／開演（1日目・2日目）</th>
            </tr>
          </thead>
          <tbody>
            {SHOWS.map(([d, v, t]) => (
              <tr key={d}>
                <th scope="row">{d}</th>
                <td>{v}</td>
                <td>{t}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className={s.tableNote}>出典：特設サイト「TOUR SCHEDULE」（2026年12月22日確認）。</p>
      <ul>
        <li>SS指定席（アップグレード）18,000円、一般指定席・着席指定席 13,000円、注釈指定席 13,000円（兵庫・東京のみ）。3歳未満は入場できません。</li>
        <li>一般発売（先着）は 12/12 から。チケットは電子チケット「AnyPASS」で、同行者には AnyPASS で分配します。</li>
      </ul>

      <H2 id="goods" num={2}>
        グッズ17点の価格と予算計算
      </H2>
      <p>ツアーの公式グッズ（[The Dawn]）と STARGLOW OFFICIAL LIGHT STICK です。メンバーのアイディアが入ったアパレルのほか、メンバー監修のユニークなアイテムもあります。</p>
      <GoodsBudget items={list.items} listHref={list.listUrl ?? "/mochico"} listLabel="このリストを Mochico で使う（無料）" campaign={SLUG} />
      <p className={s.tableNote}>価格は Mochico のリスト（2026年12月22日時点）によります。最新の価格と在庫は BMSG SHOP で確認してください。</p>

      <ArticleAd />

      <H2 id="sale" num={3}>
        EC事前販売と会場販売
      </H2>
      <div className={s.tableWrap} role="region" aria-label="販売のスケジュール" tabIndex={0}>
        <table className={s.table}>
          <thead>
            <tr>
              <th scope="col">販売</th>
              <th scope="col">期間</th>
              <th scope="col">お届け</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">1次EC事前販売（終了）</th>
              <td>11/24(火) 20:00〜11/30(月) 17:59</td>
              <td>12月下旬から順次</td>
            </tr>
            <tr>
              <th scope="row">2次EC事前販売（終了）</th>
              <td>12/15(火) 20:00〜12/21(月) 17:59</td>
              <td>2027年1月中旬から順次（新潟公演より後）</td>
            </tr>
            <tr>
              <th scope="row">ツアー会場販売</th>
              <td colSpan={2}>詳細は後日案内（未発表）</td>
            </tr>
            <tr>
              <th scope="row">EC事後販売</th>
              <td colSpan={2}>ツアーが終わってから案内</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className={s.tableNote}>出典：特設サイト「Official Merch. 事前EC販売のお知らせ」（2026年11月23日）。</p>
      <ul>
        <li>BMSG SHOP では 8,000円（税込）ごとに Aurora Acrylic Sticker（全18種からランダム1枚）がもらえました。会場の購入特典は BMSG SHOP とデザインが違い、内容は後日案内です。</li>
      </ul>
      <Bubble>新潟に行く人で2次ECで注文した人は、商品が届くのは公演のあとになるよ。会場で必要なものは、会場販売の発表を待ってね。</Bubble>

      <H2 id="rules" num={4}>
        応援グッズのルール
      </H2>
      <ul>
        <li>
          <strong>公式に販売しているもの以外の応援グッズ（うちわ・ペンライトなど）は使えません。</strong>
        </li>
        <li>ファンレター・プレゼント・フラワースタンドは受け取ってもらえません。</li>
        <li>自分の席以外での観覧、録音・録画（スマホを含む）は禁止です。</li>
      </ul>

      <H2 id="items" num={5}>
        持ち物チェックリスト
      </H2>
      <Checklist
        title="STARGLOW アリーナツアーの持ち物"
        icon={<ShoppingBag size={18} strokeWidth={2} />}
        items={[
          { must: true, text: "AnyPASS の入ったスマホ（同行者も）", why: "電子チケット。分配を済ませておく" },
          { text: "STARGLOW OFFICIAL LIGHT STICK", why: "このツアーから演出に使われる" },
          { text: "身分証", why: "スマホがない同行者は身分証で入場する" },
          { text: "防寒着", why: "1〜2月の新潟・愛知・福岡" },
        ]}
      />

      <MochicoListCard items={list.items} campaign={SLUG} placement="footer" href={list.listUrl} tour={TOUR} goodsCount={list.items.length} note="ECで買ったものに先にチェックを入れておくと、会場で買うものだけを確認できます。" />

      <MochicoNudge title="ツアーのグッズを記録" campaign={SLUG}>
        <p>Mochico（モチコ）は、ライブのグッズを公演ごとに記録できる無料のツールです。メンバー別のキーリングも、誰のものを持っているか記録できます。</p>
      </MochicoNudge>

      <OfficialLinks
        items={[
          { href: SITE, title: "STARGLOW 1st Arena Tour 2027 特設サイト", icon: <Ticket size={18} strokeWidth={2} /> },
          { href: MERCH_NEWS, title: "Official Merch. 事前EC販売のお知らせ", icon: <ShoppingBag size={18} strokeWidth={2} /> },
        ]}
      />
      <Sources
        items={[
          { href: SITE, label: "STARGLOW 1st Arena Tour 2027 Aurora - The Dawn - 特設サイト（TOUR SCHEDULE・TICKET・注意事項）2026年12月22日確認" },
          { href: MERCH_NEWS, label: "特設サイト「Official Merch. 事前EC販売のお知らせ」（2026年11月23日）" },
        ]}
      />
    </OshiArticleLayout>
  );
}
