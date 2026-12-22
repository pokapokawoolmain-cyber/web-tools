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

const SLUG = "nogizaka-star-tanjo-six-live-goods";
const post = getBlogPost(SLUG)!;
const list = LIVE_LISTS.nogistar;
const TOUR = "乃木坂スター誕生！SIX LIVE";
const TOTAL = list.items.reduce((a, i) => a + (i.price ?? 0), 0);
const SITE = "https://nogistarlive.jp/";
const NEWS = "https://www.nogizaka46.com/s/n46/news/detail/102396";
const yen = (n: number) => `${n.toLocaleString("ja-JP")}円`;

export const metadata = mochicoArticleMeta(post, [
  "乃木坂スター誕生 SIX LIVE グッズ",
  "スタ誕 ライブ グッズ 2027",
  "乃木坂 6期生 ライブ グッズ",
  "スタ誕 有明アリーナ グッズ",
  "日テレポシュレ 乃木坂",
]);

const TOC: TocItem[] = [
  { id: "outline", label: "日程・出演・チケット" },
  { id: "goods", label: "グッズ12点の価格と予算計算" },
  { id: "sale", label: "オンライン先行販売（1/5 13:00まで）と会場販売" },
  { id: "items", label: "持ち物チェックリスト" },
];

export default function Page() {
  return (
    <OshiArticleLayout
      post={post}
      theme="yoasobi"
      heading={
        <>
          乃木坂スター誕生！SIX LIVE <mark>グッズ</mark>
        </>
      }
      heroLead="2027年1月16日・17日に有明アリーナで開かれる、乃木坂46 6期生の「乃木坂スター誕生！SIX LIVE」第2弾。グッズ12点の価格、12/22 から始まった日テレポシュレのオンライン先行販売、会場販売の予定を、乃木坂46公式サイトとイベント公式サイトの案内だけでまとめました。"
      stickers={["有明アリーナ", "6期生11人", "グッズ12点", "通販 1/5まで"]}
      heroExtra={
        <LiveCountdown
          shows={[
            { label: "1/16(土) 開演", start: "2027-01-16T18:00:00+09:00" },
            { label: "1/17(日) 開演", start: "2027-01-17T18:00:00+09:00" },
          ]}
        />
      }
      unofficialNote="この記事は、乃木坂46公式サイトのお知らせと「乃木坂スター誕生！SIX LIVE」公式サイトの案内をもとに ToolBoxJP 編集部がまとめた非公式のガイドです。乃木坂46・日本テレビとは関係ありません。出かける前に必ず公式の最新情報を確認してください（2026年12月22日時点）。"
    >
      <Tldr
        items={[
          <>1/16(土)・17(日) とも開場16:30・開演18:00（予定）、東京・有明アリーナ</>,
          <>グッズのオンライン先行販売（日テレポシュレ）は 12/22(火) 13:00〜2027/1/5(火) 13:00。Tシャツ・パーカーは UP-T</>,
          <>会場販売も予定。詳しい時間とラインナップは後日発表（12/22 時点で未発表）</>,
          <>メンバー別11種とランダム11種の商品が多い。Mochico のリスト12点を1つずつ買うと {yen(TOTAL)}</>,
        ]}
      />

      <MochicoListCard items={list.items} campaign={SLUG} placement="intro" href={list.listUrl} tour={TOUR} goodsCount={list.items.length} />

      <Toc items={TOC} />

      <H2 id="outline" num={1}>
        日程・出演・チケット
      </H2>
      <ul>
        <li>
          <strong>日程</strong>：2027年1月16日(土)・17日(日)、いずれも開場16:30・開演18:00（予定）。会場は東京・有明アリーナ。
        </li>
        <li>
          <strong>出演</strong>：乃木坂46 6期生（前回は休業中だった小津玲奈も初参加し、11人そろって出演）、オズワルド ほか。先輩ゲストは 1/16 が奥田いろは、1/17 が菅原咲月。
        </li>
        <li>
          <strong>料金</strong>：全席指定 9,900円（税込）。
        </li>
        <li>6期生全員が自分で選んだ曲のソロ歌唱、番組のユニット曲のファンリクエスト企画、後半は乃木坂46の曲のスペシャルライブです。</li>
      </ul>
      <Bubble>1/17 は昼（開場10:30・開演12:00 予定）に、4期生・5期生が出る「乃木坂スター誕生！LIVE アンコール」も同じ有明アリーナであるよ。SIX LIVE とは別の公演なので、チケットをまちがえないでね。</Bubble>

      <H2 id="goods" num={2}>
        グッズ12点の価格と予算計算
      </H2>
      <p>欲しいものにチェックを入れると合計が出ます。メンバー別の商品は1つ、ランダム商品は1回分で計算しています。</p>
      <GoodsBudget items={list.items} listHref={list.listUrl ?? "/mochico"} listLabel="このリストを Mochico で使う（無料）" campaign={SLUG} />
      <p className={s.tableNote}>価格は Mochico のリスト（2026年12月22日時点）によります。最新の価格と在庫は日テレポシュレ・UP-T で確認してください。</p>
      <ul>
        <li>
          <strong>メンバー別（全11種）</strong>：回転アクリルスタンド、ジオラマアクリルスタンド、ブリスターチャーム。
        </li>
        <li>
          <strong>ランダム（全11種）</strong>：缶バッジ（歌唱衣装 ver.・コント衣装 ver.）、ラッキーコイン、キャッチフレーズキーホルダー、名言ステッカーセット（3枚組）。
        </li>
      </ul>

      <H2 id="sale" num={3}>
        オンライン先行販売（1/5 13:00まで）と会場販売
      </H2>
      <ul>
        <li>
          <strong>事前販売期間</strong>：2026年12月22日(火) 13:00 〜 2027年1月5日(火) 13:00。日テレポシュレで販売。
        </li>
        <li>Tシャツ・パーカーは UP-T で販売します。</li>
        <li>公演の前に届けてほしい場合は、販売サイトの注意事項を確認してから注文します。<strong>公演前配送の商品には数量の上限</strong>があり、なくなり次第終わります。配送日の指定はできません。</li>
        <li>販売サイトごとに受付期間と発送の対応が違います。</li>
        <li>
          <strong>会場販売</strong>：予定されています。詳細と販売ラインナップは後日発表です（12/22 時点で未発表）。
        </li>
      </ul>

      <H2 id="items" num={4}>
        持ち物チェックリスト
      </H2>
      <Checklist
        title="SIX LIVE の持ち物"
        icon={<ShoppingBag size={18} strokeWidth={2} />}
        items={[
          { must: true, text: "チケット", why: "SIX LIVE とアンコールは別公演" },
          { text: "推しメンのアクリルスタンドを入れるケース", why: "メンバー別のアクスタが2種類ある" },
          { text: "防寒着", why: "1月の有明は海風が冷たい" },
        ]}
      />

      <MochicoListCard items={list.items} campaign={SLUG} placement="footer" href={list.listUrl} tour={TOUR} goodsCount={list.items.length} note="ランダムの缶バッジやキーホルダーは、引いたメンバーを記録しておくと交換のときに便利です。" />

      <MochicoNudge title="11人分のグッズを記録" campaign={SLUG}>
        <p>Mochico（モチコ）は、ライブのグッズを公演ごとに記録できる無料のツールです。メンバー別・ランダムのグッズも、何を持っているかすぐ分かります。</p>
      </MochicoNudge>

      <OfficialLinks
        items={[
          { href: SITE, title: "乃木坂スター誕生！SIX LIVE 公式サイト", icon: <Ticket size={18} strokeWidth={2} /> },
          { href: NEWS, title: "乃木坂46公式「SIX LIVE 第2弾 開催決定」", icon: <ShoppingBag size={18} strokeWidth={2} /> },
        ]}
      />
      <Sources
        items={[
          { href: NEWS, label: "乃木坂46公式サイト「乃木坂スター誕生！SIX LIVE 第2弾が2027年1月16日(土)・17日(日)に開催決定！」（2026年11月10日）" },
          { href: SITE, label: "乃木坂スター誕生！SIX LIVE 公式サイト（グッズ・アンコール公演）2026年12月22日確認" },
        ]}
      />
    </OshiArticleLayout>
  );
}
