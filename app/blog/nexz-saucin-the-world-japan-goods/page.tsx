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

const SLUG = "nexz-saucin-the-world-japan-goods";
const post = getBlogPost(SLUG)!;
const list = LIVE_LISTS.nexz;
const TOUR = "NEXZ 1ST ASIA TOUR <SAUCIN' THE WORLD> IN JAPAN";
const TOTAL = list.items.reduce((a, i) => a + (i.price ?? 0), 0);
const SITE = "https://nexz-official.com/1st_asia_tour/";
const yen = (n: number) => `${n.toLocaleString("ja-JP")}円`;

export const metadata = mochicoArticleMeta(post, [
  "NEXZ グッズ 2027",
  "NEXZ SAUCIN' THE WORLD グッズ",
  "NEXZ ライブ 神戸 グッズ",
  "NEXZ ペンライト 値段",
  "NEXZ 京王アリーナ グッズ",
]);

const TOC: TocItem[] = [
  { id: "schedule", label: "日本公演6公演の日程" },
  { id: "goods", label: "グッズ25点の価格と予算計算" },
  { id: "sale", label: "先行通販と会場販売" },
  { id: "items", label: "持ち物チェックリスト" },
];

const SHOWS = [
  ["1/16(土)", "神戸ワールド記念ホール", "16:00／17:00"],
  ["1/17(日)", "神戸ワールド記念ホール", "15:00／16:00"],
  ["1/23(土)", "ポートメッセなごや 第1展示館", "16:00／17:00"],
  ["1/24(日)", "ポートメッセなごや 第1展示館", "15:00／16:00"],
  ["1/30(土)", "京王アリーナTOKYO", "16:00／17:00"],
  ["1/31(日)", "京王アリーナTOKYO", "15:00／16:00"],
];

export default function Page() {
  return (
    <OshiArticleLayout
      post={post}
      theme="numberi"
      heading={
        <>
          NEXZ アジアツアー日本公演の<mark>グッズ</mark>
        </>
      }
      heroLead="2027年1月16日の神戸から始まる「NEXZ 1ST ASIA TOUR <SAUCIN' THE WORLD> IN JAPAN」。6公演の日程、オフィシャルグッズ25点の価格、1/31 まで続く先行通販と購入特典を、ソニーミュージックの NEXZ 公式ページと特設サイトの案内だけでまとめました。"
      stickers={["神戸・名古屋・東京", "グッズ25点", "先行通販 1/31まで", "1万円ごと特典"]}
      heroExtra={
        <LiveCountdown
          shows={[
            { label: "神戸 1/16 開演", start: "2027-01-16T17:00:00+09:00" },
            { label: "東京 1/31 開演", start: "2027-01-31T16:00:00+09:00" },
          ]}
        />
      }
      unofficialNote="この記事は、NEXZ 公式（ソニーミュージック）のお知らせと特設サイトの案内をもとに ToolBoxJP 編集部がまとめた非公式のガイドです。JYP Entertainment・Sony Music Labels とは関係ありません。出かける前に必ず公式の最新情報を確認してください（2026年12月22日時点）。"
    >
      <Tldr
        items={[
          <>神戸（1/16・17）、名古屋（1/23・24）、東京（1/30・31）の3都市6公演</>,
          <>先行通販は JYP JAPAN ONLINE STORE と Sony Music Shop で 2027/1/31 23:59 まで。1会計1万円ごとにフォトカード1枚</>,
          <>会場での販売時間は 12/22 時点で特設サイトが空欄（未発表）。「終演後の販売はありません」とだけ書かれている</>,
          <>Mochico のリスト25点を1つずつ買うと {yen(TOTAL)}（メンバー別は1つ、ランダムは1回分）</>,
        ]}
      />

      <MochicoListCard items={list.items} campaign={SLUG} placement="intro" href={list.listUrl} tour={TOUR} goodsCount={list.items.length} />

      <Toc items={TOC} />

      <H2 id="schedule" num={1}>
        日本公演6公演の日程
      </H2>
      <div className={s.tableWrap} role="region" aria-label="公演日程" tabIndex={0}>
        <table className={s.table} style={{ minWidth: 480 }}>
          <thead>
            <tr>
              <th scope="col">日にち</th>
              <th scope="col">会場</th>
              <th scope="col">開場／開演</th>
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
      <p className={s.tableNote}>出典：ソニーミュージック NEXZ 公式「開催決定！」（2026年10月19日）と特設サイト（2026年12月22日確認）。</p>
      <ul>
        <li>全席指定 13,200円（税込）。4歳未満は入場できず、4歳からチケットが必要です。一般先着は 12/12 から。</li>
        <li>本人確認をすることがあるので、顔写真つきの身分証を持っていくよう案内されています。</li>
        <li>プレゼント・手紙・花は受け取ってもらえません。</li>
      </ul>

      <H2 id="goods" num={2}>
        グッズ25点の価格と予算計算
      </H2>
      <p>11/27 に発表されたオフィシャルグッズです。欲しいものにチェックを入れると合計が出ます。</p>
      <GoodsBudget items={list.items} listHref={list.listUrl ?? "/mochico"} listLabel="このリストを Mochico で使う（無料）" campaign={SLUG} />
      <p className={s.tableNote}>価格は Mochico のリスト（2026年12月22日時点）によります。最新の価格と在庫は各通販サイトで確認してください。</p>
      <ul>
        <li>ランダムの商品は、トレーディングカード・クリアカード・ミニアクリルチャーム（NEXZOO）・プチフィギュアキーホルダーの4つ。</li>
        <li>ランダムトレーディングカードに入っている当選カードを引いた35人に、直筆サイン入りインスタント写真が贈られます。</li>
      </ul>

      <ArticleAd />

      <H2 id="sale" num={3}>
        先行通販と会場販売
      </H2>
      <ul>
        <li>
          <strong>先行通販</strong>：2026年11月27日(金) 12:00 〜 2027年1月31日(日) 23:59。JYP JAPAN ONLINE STORE と Sony Music Shop（どちらも会員登録が必要）。お届けの予定日は各サイトで確認します。
        </li>
        <li>
          <strong>購入者特典</strong>：1回の会計で1万円以上買うと、1万円ごとに NEXZ のフォトカード（ランダム）が1枚。なくなり次第終わりです。
        </li>
        <li>
          <strong>会場販売</strong>：特設サイトの「販売時間」はまだ空欄です（未発表）。<strong>終演後の販売はない</strong>と書かれています。
        </li>
      </ul>
      <Bubble>神戸公演に間に合わせたいなら、通販のお届け予定日を先に見てから注文してね。会場の販売時間は発表されたら特設サイトに出るよ。</Bubble>

      <H2 id="items" num={4}>
        持ち物チェックリスト
      </H2>
      <Checklist
        title="NEXZ 日本公演の持ち物"
        icon={<ShoppingBag size={18} strokeWidth={2} />}
        items={[
          { must: true, text: "顔写真つきの身分証", why: "本人確認をすることがある" },
          { text: "NEXZ OFFICIAL LIGHT STICK", why: "持っている人は忘れずに" },
          { text: "大きめのバッグ", why: "ブランケットやウインドブレーカーはかさばる" },
          { text: "防寒着", why: "1月の物販列" },
        ]}
      />

      <MochicoListCard items={list.items} campaign={SLUG} placement="footer" href={list.listUrl} tour={TOUR} goodsCount={list.items.length} note="通販で買ったものに先にチェックを入れておくと、会場で買うものだけを確認できます。" />

      <MochicoNudge title="トレカの記録に" campaign={SLUG}>
        <p>Mochico（モチコ）は、ライブのグッズを公演ごとに記録できる無料のツールです。ランダムのトレカやチャームも、持っているものを記録できます。</p>
      </MochicoNudge>

      <OfficialLinks
        items={[
          { href: SITE, title: "NEXZ 1ST ASIA TOUR IN JAPAN 特設サイト", icon: <Ticket size={18} strokeWidth={2} /> },
          { href: "https://jypj-store.com/collections/nexz-official-goods", title: "JYP JAPAN ONLINE STORE", icon: <ShoppingBag size={18} strokeWidth={2} /> },
          { href: "https://www.sonymusicshop.jp/goods/nexz/", title: "Sony Music Shop", icon: <ShoppingBag size={18} strokeWidth={2} /> },
        ]}
      />
      <Sources
        items={[
          { href: "https://www.sonymusic.co.jp/artist/NEXZ/info/587726", label: "NEXZ 公式（ソニーミュージック）「NEXZ 1ST ASIA TOUR <SAUCIN' THE WORLD> IN JAPAN 開催決定！」（2026年10月19日）" },
          { href: "https://www.sonymusic.co.jp/artist/NEXZ/info/588944", label: "NEXZ 公式（ソニーミュージック）「オフィシャルグッズラインナップ解禁！先行通販決定！」（2026年11月27日）" },
          { href: SITE, label: "NEXZ 1ST ASIA TOUR IN JAPAN 特設サイト（チケット・グッズ）2026年12月22日確認" },
        ]}
      />
    </OshiArticleLayout>
  );
}
