// LAPOSTA 2027 のグループ別グッズ記事（6組で共通の本文。グループごとの違いは LAPOSTA_GROUPS に書く）
import { ShoppingBag, Ticket } from "lucide-react";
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

export type LapostaGroupKey = "lapostajo1" | "lapostaini" | "lapostadxteen" | "lapostako1keyz" | "lapostamei" | "lapostaissue";

type Group = {
  slug: string;
  name: string;
  /** トレーディングカード・缶バッジの種類数（Mochico のリストの商品説明と同じ） */
  cards: number;
  badges: number;
  /** グループの公式サイトのグッズのお知らせ */
  goodsNews: string;
  goodsNewsLabel: string;
};

export const LAPOSTA_GROUPS: Record<LapostaGroupKey, Group> = {
  lapostajo1: { slug: "laposta-2027-jo1-goods", name: "JO1", cards: 98, badges: 18, goodsNews: "https://cloud.jo1.jp/news/detail/6642", goodsNewsLabel: "JO1 公式サイト" },
  lapostaini: { slug: "laposta-2027-ini-goods", name: "INI", cards: 110, badges: 20, goodsNews: "https://ini-official.com/news/detail/4648", goodsNewsLabel: "INI 公式サイト" },
  lapostadxteen: { slug: "laposta-2027-dxteen-goods", name: "DXTEEN", cards: 66, badges: 12, goodsNews: "https://dxteen.com/news/detail/2284", goodsNewsLabel: "DXTEEN 公式サイト" },
  lapostako1keyz: { slug: "laposta-2027-ko1keyz-goods", name: "KO1KEYZ", cards: 132, badges: 24, goodsNews: "https://ko1keyz.com/news/detail/255", goodsNewsLabel: "KO1KEYZ 公式サイト" },
  lapostamei: { slug: "laposta-2027-mei-goods", name: "ME:I", cards: 83, badges: 14, goodsNews: "https://cf.me-i.jp/news/detail/1556", goodsNewsLabel: "ME:I 公式サイト" },
  lapostaissue: { slug: "laposta-2027-issue-goods", name: "IS:SUE", cards: 48, badges: 8, goodsNews: "https://cf.is-sue.jp/news/detail/1006", goodsNewsLabel: "IS:SUE 公式サイト" },
};

/** Mochico のリストで、1つの商品に登録できる種類の上限 */
const MOCHICO_VARIANT_CAP = 100;
const SPECIAL = "https://cf.lapone.jp/feature/laposta2027";
const GOODS = "https://cf.lapone.jp/special_site/laposta2027/detail/101";
const TICKET_NEWS = "https://jo1.jp/news/detail/6646";
const yen = (n: number) => `${n.toLocaleString("ja-JP")}円`;

export function lapostaKeywords(name: string) {
  return [`LAPOSTA 2027 ${name} グッズ`, `LAPOSTA ${name} トレカ`, "LAPOSTA 2027 グッズ", "LAPOSTA 東京ドーム グッズ", "LAPOSTA 京セラドーム グッズ", `${name} ラポスタ グッズ 値段`];
}

export function LapostaGroupArticle({ group }: { group: LapostaGroupKey }) {
  const g = LAPOSTA_GROUPS[group];
  const post = getBlogPost(g.slug)!;
  const list = LIVE_LISTS[group];
  const total = list.items.reduce((a, i) => a + (i.price ?? 0), 0);
  const tour = `LAPOSTA 2027（${g.name}）`;
  const overCap = g.cards > MOCHICO_VARIANT_CAP;

  const toc: TocItem[] = [
    { id: "schedule", label: "東京ドーム・京セラドームの日程" },
    { id: "goods", label: `${g.name} のグッズ13点の価格と予算計算` },
    { id: "random", label: `トレカ全${g.cards}種・缶バッジ全${g.badges}種` },
    { id: "sale", label: "事前EC販売と会場販売" },
    { id: "rules", label: "応援グッズのルール" },
    { id: "items", label: "持ち物チェックリスト" },
  ];

  return (
    <OshiArticleLayout
      post={post}
      theme="starto"
      heading={
        <>
          LAPOSTA 2027 {g.name} の<mark>グッズ</mark>
        </>
      }
      heroLead={`LAPONE の6組が出る合同ライブ「LAPOSTA 2027」（1/23・24 東京ドーム、2/6・7 京セラドーム大阪）の ${g.name} グッズ13点の価格、トレカ全${g.cards}種・缶バッジ全${g.badges}種、事前EC販売の届く時期、会場で使える応援グッズのルールを、LAPOSTA 2027 特設サイトと各公式サイトの案内だけでまとめました。`}
      stickers={["東京ドーム", "京セラドーム大阪", `${g.name} グッズ13点`, `トレカ全${g.cards}種`]}
      heroExtra={
        <LiveCountdown
          shows={[
            { label: "東京ドーム 1/23 開演", start: "2027-01-23T18:00:00+09:00" },
            { label: "京セラドーム大阪 2/7 開演", start: "2027-02-07T16:00:00+09:00" },
          ]}
        />
      }
      unofficialNote="この記事は、LAPOSTA 2027 特設サイトと各グループの公式サイトの案内をもとに ToolBoxJP 編集部がまとめた非公式のガイドです。LAPONE ENTERTAINMENT とは関係ありません。出かける前に必ず公式の最新情報を確認してください（2026年12月22日時点）。"
    >
      <p>
        LAPOSTA 2027 には JO1・INI・DXTEEN・KO1KEYZ・ME:I・IS:SUE の6組が出演します。グッズはグループごとに分かれているので、この記事では <strong>{g.name}</strong> のグッズをまとめています。
      </p>

      <Tldr
        items={[
          <>東京ドーム 1/23(土)・24(日)、京セラドーム大阪 2/6(土)・7(日) の4公演</>,
          <>事前EC販売（12/10〜12/17）は終了。12月下旬から順次発送（アロマキャンドルだけ1月上旬〜中旬に別便）</>,
          <>会場販売は「詳細が決まり次第案内」（12/22 時点で未発表）</>,
          <>トレーディングカードは全{g.cards}種（3枚セット1,100円）、缶バッジは全{g.badges}種（550円）</>,
          <>{g.name} のリスト13点を1つずつ買うと {yen(total)}（メンバー別は1つ、ランダムは1回分）</>,
        ]}
      />

      <MochicoListCard items={list.items} campaign={g.slug} placement="intro" href={list.listUrl} tour={tour} goodsCount={list.items.length} />

      <Toc items={toc} />

      <H2 id="schedule" num={1}>
        東京ドーム・京セラドームの日程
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
            <tr><th scope="row">1/23(土)</th><td>東京ドーム</td><td>16:00／18:00</td></tr>
            <tr><th scope="row">1/24(日)</th><td>東京ドーム</td><td>15:00／17:00</td></tr>
            <tr><th scope="row">2/6(土)</th><td>京セラドーム大阪</td><td>16:00／18:00</td></tr>
            <tr><th scope="row">2/7(日)</th><td>京セラドーム大阪</td><td>14:00／16:00</td></tr>
          </tbody>
        </table>
      </div>
      <p className={s.tableNote}>出典：JO1 公式サイト「LAPOSTA 2027 JO1 OFFICIAL FANCLUB 注釈付指定席先行の受付決定！」（2026年12月13日）。公演の内容・日程・出演者は急に変わることがあります。</p>
      <ul>
        <li>指定席・注釈付指定席・バルコニー席（大阪のみ）とも 15,400円（税込）。3歳未満は入場できず、1人1公演4枚まで。</li>
        <li>京セラドーム大阪のバルコニーエリアには、グッズ売り場・売店・喫煙所がありません。入る前に済ませておきましょう（再入場不可）。</li>
      </ul>

      <H2 id="goods" num={2}>
        {g.name} のグッズ13点の価格と予算計算
      </H2>
      <p>欲しいものにチェックを入れると合計が出ます。メンバー別のうちわ・アクスタ・タオル・ストラップは1つにまとめています。</p>
      <GoodsBudget items={list.items} listHref={list.listUrl ?? "/mochico"} listLabel="このリストを Mochico で使う（無料）" campaign={g.slug} />
      <p className={s.tableNote}>価格は Mochico のリスト（2026年12月22日時点）によります。ラインナップは {g.goodsNewsLabel}のお知らせ（2026年12月9日）で確認できます。</p>

      <ArticleAd />

      <H2 id="random" num={3}>
        トレカ全{g.cards}種・缶バッジ全{g.badges}種
      </H2>
      <ul>
        <li>
          <strong>トレーディングカード</strong>：1,100円（3枚セット）、ランダムで全{g.cards}種。
        </li>
        <li>
          <strong>缶バッジ</strong>：550円、ランダムで全{g.badges}種。
        </li>
        <li>カプセルトイ（550円）は、事前EC販売では中身の見えない袋で届きます。</li>
      </ul>
      {overCap ? (
        <Bubble>
          トレカは全{g.cards}種ありますが、Mochico のリストで1つの商品に登録できる種類は{MOCHICO_VARIANT_CAP}種までです。Mochico では{MOCHICO_VARIANT_CAP}種までしか記録できないので、残りの{g.cards - MOCHICO_VARIANT_CAP}種はメモ欄などで管理してね。
        </Bubble>
      ) : (
        <Bubble>トレカは種類が多いので、引いたカードを Mochico に記録しておくと、ダブりと足りないカードがすぐ分かるよ。</Bubble>
      )}

      <H2 id="sale" num={4}>
        事前EC販売と会場販売
      </H2>
      <ul>
        <li>
          <strong>事前EC販売</strong>：2026年12月10日(木) 18:00〜12月17日(木) 23:59 で<strong>終了</strong>。LAPONE GOODS STORE・LAPONE STORE・&amp;mall で販売しました（&amp;mall はカプセルトイとライトスティックの販売なし）。
        </li>
        <li>お届けは12月下旬から順次。アロマキャンドルだけ2027年1月上旬〜中旬に別便です。</li>
        <li>
          <strong>会場販売</strong>：特設サイトでは「詳細が決まり次第ご案内」とされ、12/22 時点で時間・方法は未発表です。
        </li>
      </ul>

      <H2 id="rules" num={5}>
        応援グッズのルール
      </H2>
      <ul>
        <li>各アーティストのオフィシャルグッズ以外の応援グッズは持ち込めません。ただし、スローガンは公式うちわのサイズ（約295×420mm）以内なら持ち込めます。</li>
        <li>応援グッズは胸の高さより上に上げず、自分の席からはみ出さないように使います。</li>
        <li>極端に明るいペンライト・連結・自作・改造したもの、ケミカルライト（サイリウム）は使えません。</li>
        <li>会場の内外でのグッズのトレーディングは禁止です。</li>
      </ul>

      <H2 id="items" num={6}>
        持ち物チェックリスト
      </H2>
      <Checklist
        title="LAPOSTA 2027 の持ち物"
        icon={<ShoppingBag size={18} strokeWidth={2} />}
        items={[
          { must: true, text: "チケット", why: "東京ドーム・京セラドームとも全席指定" },
          { text: `${g.name} の OFFICIAL LIGHT STICK`, why: "公式以外の応援グッズは使えない" },
          { text: "スローガン（公式うちわサイズ以内）", why: "大きいものは使えない" },
          { text: "防寒着", why: "1〜2月のドームの入場列" },
        ]}
      />

      <MochicoListCard items={list.items} campaign={g.slug} placement="footer" href={list.listUrl} tour={tour} goodsCount={list.items.length} note="届いたグッズや引いたトレカを記録しておくと、会場で買うものだけを確認できます。" />

      <MochicoNudge title={`${g.name} のトレカを記録`} campaign={g.slug}>
        <p>Mochico（モチコ）は、ライブのグッズを公演ごとに記録できる無料のツールです。種類の多いトレカや缶バッジも、持っているものを記録できます。</p>
      </MochicoNudge>

      <OfficialLinks
        items={[
          { href: SPECIAL, title: "LAPOSTA 2027 特設サイト", icon: <Ticket size={18} strokeWidth={2} /> },
          { href: g.goodsNews, title: `${g.name} の LAPOSTA 2027 グッズ`, icon: <ShoppingBag size={18} strokeWidth={2} /> },
        ]}
      />
      <Sources
        items={[
          { href: TICKET_NEWS, label: "JO1 公式サイト「LAPOSTA 2027 JO1 OFFICIAL FANCLUB 注釈付指定席先行の受付決定！」（2026年12月13日）" },
          { href: SPECIAL, label: "LAPOSTA 2027 特設サイト（チケット・注意事項・グッズ販売について）2026年12月22日確認" },
          { href: GOODS, label: "LAPOSTA 2027 特設サイト「OFFICIAL GOODS LINE UP&事前EC販売詳細公開！」（2026年12月9日）" },
          { href: g.goodsNews, label: `${g.goodsNewsLabel}「LAPOSTA 2027 OFFICIAL GOODS LINE UP&事前EC販売詳細公開！」（2026年12月9日）` },
        ]}
      />
    </OshiArticleLayout>
  );
}
