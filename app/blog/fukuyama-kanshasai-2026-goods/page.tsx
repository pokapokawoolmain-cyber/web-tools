import Link from "next/link";
import { Coffee, ShoppingBag, Star } from "lucide-react";
import { getBlogPost } from "@/data/blog-posts";
import { mochicoArticleMeta } from "../_components/mochico/meta";
import {
  ArticleAd,
  Bubble,
  Card,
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
import { GoodsBudget, LiveCountdown } from "../_components/oshi/LiveWidgets";
import { LIVE_LISTS } from "../_components/oshi/live-lists";

const post = getBlogPost("fukuyama-kanshasai-2026-goods")!;
const CAMPAIGN = "fukuyama-kanshasai-2026-goods";
const list = LIVE_LISTS.fukuyama;
const TOUR = "福山☆冬の大感謝祭 其の二十四";
const TOTAL = list.items.reduce((a, i) => a + (i.price ?? 0), 0);
const yen = (n: number) => `${n.toLocaleString("ja-JP")}円`;

export const metadata = mochicoArticleMeta(post, [
  "福山雅治 冬の大感謝祭 2026",
  "冬の大感謝祭 其の二十四 グッズ",
  "福山雅治 グッズ 販売時間",
  "冬の大感謝祭 Kアリーナ",
  "福山雅治 ライトバングル",
  "福山雅治 A!SMART 通販",
  "冬の大感謝祭 福山屋",
  "福山雅治 年末 ライブ 2026",
]);

const TOC: TocItem[] = [
  { id: "schedule", label: "日程と開場・開演、物販の時間" },
  { id: "goods", label: "グッズ14アイテム（9種）の価格" },
  { id: "buy", label: "会場での買い方と支払い" },
  { id: "light", label: "光り物はライトバングルだけ" },
  { id: "booth", label: "場外ブース・福山屋・会場内のドリンク" },
  { id: "rules", label: "入場の注意（スマホ1人1台）" },
  { id: "items", label: "持ち物チェックリスト" },
];

const DAYS = [
  { date: "12/26(土)", sale: "11:00〜終演後" },
  { date: "12/27(日)", sale: "11:00〜終演後" },
  { date: "12/29(火)", sale: "12:00〜終演後" },
  { date: "12/31(木)", sale: "12:00〜終演後" },
];

const LINEUP = [
  { name: "Tシャツ【Black】- SUPERNOVA", note: "S/M/L/XL", price: 4500 },
  { name: "Tシャツ【White】- 破", note: "S/M/L/XL", price: 4500 },
  { name: "Tシャツ【Pink】- 破", note: "S/M/L/XL", price: 4500 },
  { name: "スポーツタオル【Black】- SUPERNOVA", note: "", price: 3000 },
  { name: "スポーツタオル【Yellow】- 破", note: "", price: 3000 },
  { name: "トートバッグ【Black】- SUPERNOVA", note: "", price: 4000 },
  { name: "トートバッグ【Natural】- 破", note: "", price: 4000 },
  { name: "ミニショルダー", note: "", price: 4500 },
  { name: "イヤーマフ", note: "", price: 3300 },
  { name: "もこもこソックス【Brown】", note: "M", price: 3000 },
  { name: "もこもこソックス【Navy】", note: "L", price: 3000 },
  { name: "バッジ＆ステッカーセット", note: "", price: 1500 },
  { name: "ポチ袋", note: "", price: 1200 },
  { name: "マーカーチャームセット", note: "", price: 1500 },
];

export default function Page() {
  return (
    <OshiArticleLayout
      post={post}
      theme="fukuyama"
      heading={
        <>
          福山雅治「冬の大感謝祭 其の二十四」<mark>グッズ</mark>ガイド
        </>
      }
      heroLead="年末恒例の「福山☆冬の大感謝祭 其の二十四 超新星-破-Evolving to the Genesis」。Kアリーナ横浜の4公演に向けて、物販の開始時刻、LIVE PRODUCT 14アイテムの価格、使える支払い方法、持ち込めるのはライトバングルだけというルール、福山屋や場内ドリンクまで、公式特設サイトの案内だけでまとめました。"
      stickers={["其の二十四", "Kアリーナ横浜", "LIVE PRODUCT", "12/31まで"]}
      heroExtra={
        <LiveCountdown
          shows={[
            { label: "12/26 初日 開演", start: "2026-12-26T16:00:00+09:00" },
            { label: "12/31 大晦日公演 開演", start: "2026-12-31T16:00:00+09:00" },
          ]}
        />
      }
      unofficialNote="この記事は、『福山☆冬の大感謝祭 其の二十四』公式特設サイト（LIVE PRODUCT・SCHEDULE・会場MAP・ご来場の皆様へのお願い）をもとに ToolBoxJP 編集部がまとめた非公式のガイドです。アーティスト・主催者とは関係ありません。出かける前に必ず公式の最新情報を確認してください（2026年12月20日時点）。"
    >
      <p>
        今年の「冬の大感謝祭」は <strong>Kアリーナ横浜</strong>で <strong>12/26(土)・27(日)・29(火)・31(木)</strong> の4公演。どの日も開場 14:30・開演 16:00 です。グッズ（LIVE PRODUCT）は開場前から場外のブースで売られ、<strong>チケットがなくても買えます</strong>。
      </p>

      <Tldr
        items={[
          <>物販は 12/26・27 が 11:00〜、12/29・31 が 12:00〜。どの日も終演後まで</>,
          <>LIVE PRODUCT は14アイテム（色違いを含む）。全9種を1つずつ買うと {yen(TOTAL)}</>,
          <>現金・カード・交通系など電子マネー・PayPay などのコード決済が使える</>,
          <>光り物はオフィシャルの「ライトバングル」だけ。ほかのペンライトや応援グッズは持ち込み・使用禁止</>,
          <>12/26 11:00 から公式オンラインショップ「A!SMART」でも販売予定</>,
        ]}
      />

      <MochicoListCard items={list.items} campaign={CAMPAIGN} placement="intro" href={list.listUrl} tour={TOUR} goodsCount={list.items.length} />

      <Toc items={TOC} />

      <H2 id="schedule" num={1}>
        日程と開場・開演、物販の時間
      </H2>
      <div className={s.tableWrap} role="region" aria-label="日程と物販の時間" tabIndex={0}>
        <table className={s.table}>
          <thead>
            <tr>
              <th scope="col">日にち</th>
              <th scope="col">開場／開演</th>
              <th scope="col">物販（場外ブース）</th>
            </tr>
          </thead>
          <tbody>
            {DAYS.map((d) => (
              <tr key={d.date}>
                <th scope="row">{d.date}</th>
                <td>14:30／16:00</td>
                <td>{d.sale}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className={s.tableNote}>
        会場：<Link href="/blog/k-arena-yokohama-guide">Kアリーナ横浜</Link>（横浜市西区みなとみらい6-2-14）。状況によって販売時間は変わることがあり、販売を一時止めたり待機列を切ったりする場合があります。
      </p>
      <Stats
        items={[
          { num: <>4<small>公演</small></>, label: "Kアリーナ横浜（12/26〜31）" },
          { num: <>14<small>アイテム</small></>, label: "LIVE PRODUCT（色違いを含む）" },
          { num: yen(TOTAL), label: "9種を1つずつ買った合計" },
        ]}
      />

      <H2 id="goods" num={2}>
        グッズ14アイテム（9種）の価格
      </H2>
      <div className={s.tableWrap} role="region" aria-label="LIVE PRODUCT の一覧" tabIndex={0}>
        <table className={s.table}>
          <thead>
            <tr>
              <th scope="col">アイテム</th>
              <th scope="col">サイズ</th>
              <th scope="col">価格（税込）</th>
            </tr>
          </thead>
          <tbody>
            {LINEUP.map((g) => (
              <tr key={g.name}>
                <th scope="row">{g.name}</th>
                <td>{g.note || "—"}</td>
                <td>{yen(g.price)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className={s.tableNote}>出典：公式特設サイト「LIVE PRODUCT」（すべて TAX IN）。画像はイメージで、実際の商品とデザイン・仕様が異なる場合があります。</p>
      <p>色違いを1つにまとめた9種で、予算を計算できます。</p>
      <GoodsBudget items={list.items} listHref={list.listUrl ?? "/mochico"} listLabel="このリストを Mochico で使う（無料）" campaign={CAMPAIGN} />
      <Bubble>「SUPERNOVA」は黒、「破」は白・ピンク・イエロー・ナチュラル。どっちのデザインでそろえるか先に決めておくと、列で迷わないね。</Bubble>

      <ArticleAd />

      <H2 id="buy" num={3}>
        会場での買い方と支払い
      </H2>
      <ul>
        <li>
          販売は<strong>場外の各ブース</strong>。ライブのチケットがない人も来場できます。開演前には「先行販売」もあります（時刻は案内されていません）。
        </li>
        <li>
          <strong>支払い</strong>：現金、クレジットカード、電子マネー（交通系・iD・楽天Edy・WAON・nanaco・QUICPay）、コード決済（楽天ペイ・PayPay・d払い・au PAY・メルペイ・銀行Pay・WeChat Pay・Alipay）。電波の状況でカードや電子マネーが使えないときは、現金をお願いされることがあります。
        </li>
        <li>購入数の上限・整理券は、公式特設サイトに書かれていません。</li>
        <li>
          <strong>通販</strong>：12/26(土) 11:00 から、アーティストオンラインショップ「A!SMART」で販売予定。発送時期は注文時に商品ページで確認します。
        </li>
      </ul>

      <H2 id="light" num={4}>
        光り物はライトバングルだけ
      </H2>
      <Card kind="caution" label="応援グッズのルール">
        <p>
          オフィシャル PRODUCT の<strong>「ライトバングル」以外の光り物の使用や、そのほかの応援グッズの持ち込み・使用は禁止</strong>です。会場の LIVE PRODUCT 販売ブースでは「シンクロライトバングル【Masha】クリアイエロー」が売られます（価格は特設サイトに書かれていません）。
        </p>
      </Card>

      <H2 id="booth" num={5}>
        場外ブース・福山屋・会場内のドリンク
      </H2>
      <ul>
        <li>
          <strong>場外ブース</strong>：LIVE PRODUCT のほか、CD・Blu-ray＆DVD の販売など。ライブ映像作品『月と龍』は会場では予約できず、「A!SMART」と「長崎スタジアムシティアプリ」で予約します。
        </li>
        <li>
          <strong>福山屋</strong>：Kアリーナ横浜の敷地内にある K-Arena Shop で POPUP STORE がオープンします（営業時間・商品は特設サイトに書かれていません）。
        </li>
        <li>
          <strong>会場内のドリンク・おやつ</strong>：スパークリングティー・珈琲（各1,500円）、福 饅頭・福 煎餅（各500円）。各日 14:30〜16:00、LEVEL3 と LEVEL5 の売店（各2か所）と Arena Bar 7 で。<strong>チケットを持って会場に入った人だけ</strong>が買えます。
        </li>
      </ul>

      <H2 id="rules" num={6}>
        入場の注意（スマホ1人1台）
      </H2>
      <ul>
        <li>
          <strong>申込者・同行者ともに、1人1台スマートフォンが必要</strong>です。チケットぴあで買った人は「MOALA Pocket」で入場し、ぴあの「Myチケット」画面では入れません。
        </li>
        <li>転売が疑われるチケットの人は、入場時に顔写真付きの本人確認書類を確認されることがあります。18歳以下キャッシュバックは、当日会場で指定の本人確認書類を見せて受けます。</li>
        <li>開演前・終演後も、会場内での録音・録画・撮影は禁止です。</li>
        <li>食べ物・現金・金券・お祝い花などの差し入れは受け取ってもらえません。</li>
      </ul>
      <Bubble>大晦日の12/31も開演は16:00。終演後の帰り道は、<Link href="/blog/k-arena-yokohama-guide">Kアリーナ横浜ガイド</Link>の混雑の避け方も見ておいてね。</Bubble>

      <H2 id="items" num={7}>
        持ち物チェックリスト
      </H2>
      <Checklist
        title="冬の大感謝祭の持ち物"
        icon={<Star size={18} strokeWidth={2} />}
        items={[
          { must: true, text: "自分専用のスマホ（同行者も1台ずつ）", why: "電子チケットで入場" },
          { must: true, text: "ライトバングル", why: "ほかの光り物は使えない" },
          { text: "顔写真付きの身分証", why: "本人確認・18歳以下キャッシュバック" },
          { text: "交通系IC か QR 決済と少しの現金", why: "電波が悪いと現金だけになることがある" },
          { text: "防寒着", why: "物販は場外のブース" },
        ]}
      />

      <MochicoListCard items={list.items} campaign={CAMPAIGN} placement="footer" href={list.listUrl} tour={TOUR} goodsCount={list.items.length} note="色違いを1つにまとめた9種のリストです。会場で買ったもの、A!SMART で注文したものを分けて記録できます。" />

      <MochicoNudge title="年末のグッズを記録" campaign={CAMPAIGN}>
        <p>Mochico（モチコ）は、ライブのグッズを公演ごとに記録できる無料のツールです。毎年の大感謝祭のグッズも、年ごとに残せます。</p>
      </MochicoNudge>

      <OfficialLinks
        items={[
          { href: "https://sp.fukuyamamasaharu.com/sp/kanshasai2026/", title: "冬の大感謝祭 其の二十四 特設サイト（LIVE PRODUCT・日程）", icon: <ShoppingBag size={18} strokeWidth={2} /> },
          { href: "https://sp.fukuyamamasaharu.com/sp/kanshasai2026/booth.html", title: "会場MAP・場外ブース・福山屋", icon: <Coffee size={18} strokeWidth={2} /> },
          { href: "https://www.asmart.jp/shop/fukuyama_masaharu", title: "A!SMART 福山雅治ショップ", icon: <Star size={18} strokeWidth={2} /> },
        ]}
      />
      <Sources
        items={[
          { href: "https://sp.fukuyamamasaharu.com/sp/kanshasai2026/", label: "『福山☆冬の大感謝祭 其の二十四』特設サイト（SCHEDULE・LIVE PRODUCT・販売方法）2026年12月20日確認" },
          { href: "https://sp.fukuyamamasaharu.com/sp/kanshasai2026/booth.html", label: "同 特設サイト「会場MAP・場外ブース」2026年12月20日確認" },
          { href: "https://sp.fukuyamamasaharu.com/sp/kanshasai2026/caution.html", label: "同 特設サイト「ご来場の皆様へのお願い」2026年12月20日確認" },
        ]}
      />
    </OshiArticleLayout>
  );
}
