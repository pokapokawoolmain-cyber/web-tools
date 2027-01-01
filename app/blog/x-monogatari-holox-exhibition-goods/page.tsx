import Link from "next/link";
import { ShoppingBag, Ticket } from "lucide-react";
import { getBlogPost } from "@/data/blog-posts";
import { mochicoArticleMeta } from "../_components/mochico/meta";
import { ArticleAd, Bubble, Checklist, Facts, H2, MochicoNudge, OfficialLinks, OshiArticleLayout, ShowList, Sources, Tldr, Toc, oshiStyles as s, type TocItem } from "../_components/oshi/OshiArticle";
import { GoodsBudget } from "../_components/oshi/LiveWidgets";
import { Course, DontMiss, HeroNumbers, ListCta, PriceTable, SumRows, priceOf, sumItems, yen } from "../_components/oshi/GoodsFeature";
import { LIVE_LISTS } from "../_components/oshi/live-lists";

const SLUG = "x-monogatari-holox-exhibition-goods";
const post = getBlogPost(SLUG)!;
const list = LIVE_LISTS.xmonogatari;
const items = list.items;
const TOTAL = sumItems(items);
const p = (name: string) => priceOf(items, name);
const SETS = ["会場限定特別セット（ウエダハジメ）", "会場限定特別セット（久坂んむり）"];
const sum = (names: string[]) => names.reduce((a, n) => a + p(n), 0);

export const metadata = mochicoArticleMeta(post, ["X物語 グッズ", "バツモノガタリ グッズ", "物語シリーズ holoX グッズ", "X物語 展 チケット", "秘密結社holoX 渋谷", "渋谷BEAMギャラリー 物語シリーズ", "ウエダハジメ 久坂んむり グッズ"]);

const TOC: TocItem[] = [
  { id: "ticket", label: "1,100円と2,750円、どちらで入る？" },
  { id: "open", label: "朝9時の日、13時の日" },
  { id: "price", label: "全28点の価格表" },
  { id: "artist", label: "3つの絵柄から、推しのバツを選ぶ" },
  { id: "course", label: "3,000円・1万円・会場限定コース" },
  { id: "online", label: "渋谷に行けないなら、1/3の朝9時" },
];

export default function Page() {
  return (
    <OshiArticleLayout
      post={post}
      theme="xmonogatari"
      heading={
        <>
          <span style={{ whiteSpace: "nowrap" }}>『X物語』展</span>の<mark style={{ whiteSpace: "nowrap" }}>グッズ28点</mark>と、チケット2種類の選び方
        </>
      }
      heroLead={`〈物語〉シリーズと秘密結社holoXが、渋谷でかけ合わさる20日間。会場の売り場に入れるのは、チケットを持つ人だけです。グッズは28点、1つずつそろえると${yen(TOTAL)}。まずは1,100円と2,750円のどちらで入るかを決めましょう。`}
      stickers={["1/3(日)〜1/22(金)", "渋谷BEAMギャラリー", "全28点", "通販は1/3 9:00〜"]}
      heroExtra={
        <HeroNumbers
          count={items.length}
          total={TOTAL}
          totalNote="ランダム7点も、1つずつ買ったときの計算です"
          days={[
            { label: "一般販売の締切まで", at: "2027-01-02T23:59:00+09:00", dateLabel: "1/2(土) 23:59" },
            { label: "開幕まで", at: "2027-01-03T09:00:00+09:00", dateLabel: "1/3(日) 9:00" },
            { label: "展示の最終日まで", at: "2027-01-22T20:00:00+09:00", dateLabel: "1/22(金) 20:00" },
          ]}
        />
      }
      unofficialNote="この記事は、『X物語 -バツモノガタリ-』展の公式サイトとプレスリリースをもとに ToolBoxJP 編集部がまとめた非公式のガイドです。主催者、権利者とは関係ありません（2027年1月1日、開幕前の時点）。"
    >
      {list.listUrl && (
        <ListCta href={list.listUrl} campaign={SLUG} placement="intro" title="作家で選ぶ？ キャラで選ぶ？" button="28点のリストを開く">
          「欲しい」を押すだけで合計がわかります。1人の予算も、友だちとの分け合いも、入場の前に決められます。
        </ListCta>
      )}
      <Tldr
        items={[
          <>グッズ売り場は<strong>チケットで入場した人だけ</strong>。チケットなしなら、1/3(日)9:00からの通販へ</>,
          <>1,100円は展示の一部とグッズまで。<strong>2,750円は全エリア</strong>に入れて、ポストカードブックつき</>,
          <>一般販売は<strong>1/2(土)23:59まで</strong>の先着順。当日券は、枠に空きがあるときだけ</>,
          <>1会計で、通常の商品は10個、ランダムは50個、<strong>会場限定特別セットは1個</strong>まで</>,
        ]}
      />
      <Toc items={TOC} />
      <H2 id="ticket" num={1}>
        1,100円と2,750円、どちらで入る？
      </H2>
      <div className={s.tableWrap} role="region" aria-label="チケットの違い" tabIndex={0}>
        <table className={`${s.table} ${s.tableFit}`}>
          <thead>
            <tr>
              <th scope="col"></th>
              <th scope="col">通常チケット</th>
              <th scope="col">特別チケット</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">価格</th>
              <td>1,100円</td>
              <td>2,750円</td>
            </tr>
            <tr>
              <th scope="row">オープニング・展示①</th>
              <td>○</td>
              <td>○</td>
            </tr>
            <tr>
              <th scope="row">残りの展示エリア</th>
              <td>入れない</td>
              <td>○</td>
            </tr>
            <tr>
              <th scope="row">グッズ売り場</th>
              <td>○</td>
              <td>○</td>
            </tr>
            <tr>
              <th scope="row">限定ポストカードブック（16枚）</th>
              <td>なし</td>
              <td>つく</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        差額は{yen(2750 - 1100)}です。展示を全部見たいなら特別チケット、グッズが目的なら通常チケット。どちらを選んでも、売り場で買える商品に差があるとは書かれていません。
      </p>
      <Facts
        items={[
          { label: "一般販売", children: <>12/23 19:00から1/2(土)23:59まで。先着順で、1回に4枚まで</> },
          { label: "時間の指定", children: <>土日祝の開場から15:00までは、30分ごとの時間指定。それ以外は日にちの指定</> },
          { label: "当日券", children: <>入場枠に空きがある場合だけ、1/3から</> },
          { label: "小さい子ども", children: <>未就学児は無料</> },
          { label: "再入場", children: <>できません。グッズを買い忘れても戻れないので、出る前にもう一度確認を</> },
        ]}
      />
      <H2 id="open" num={2}>
        朝9時の日、13時の日
      </H2>
      <ShowList
        label="X物語展の開場時間"
        items={[
          { date: "1/3", day: "日", venue: "初日", time: "9:00〜21:00" },
          { date: "1/4", day: "月", venue: "午後から", time: "13:00〜20:00（受付は12:45から）" },
          { date: "平日", day: "月〜金", venue: "1/4をのぞく", time: "10:00〜20:00" },
          { date: "土日祝", day: "1/11を含む", venue: "朝が早い日", time: "9:00〜21:00" },
        ]}
      />
      <p>最終入場は、閉場の30分前です。会場の行き方は<Link href="/blog/shibuya-beam-gallery-guide">渋谷BEAMギャラリーのガイド</Link>にまとめました。</p>
      <Bubble>「Story」の展示は自分のスマホを使うよ。充電を満タンにして行こう。イヤホンもあると安心だね。</Bubble>
      <H2 id="price" num={3}>
        全28点の価格表
      </H2>
      <PriceTable
        caption="『X物語 -バツモノガタリ-』"
        items={items}
        groups={[
          {
            title: "会場限定・大きなもの",
            rows: [
              { name: "会場限定特別セット（ウエダハジメ）", note: "holoX ver." },
              { name: "会場限定特別セット（久坂んむり）", note: "〈物語〉シリーズ ver." },
              { name: "特別ポスター", note: "全9種・1枚の価格" },
              { name: "B2ポスター（ウエダハジメ）" },
              { name: "B2ポスター（久坂んむり）" },
              { name: "B2ポスター（SHAFT）" },
            ],
          },
          {
            title: "着る",
            rows: [
              { name: "ジップアップパーカー" },
              { name: "Tシャツ（ウエダハジメ）", note: "White" },
              { name: "Tシャツ（久坂んむり）", note: "Black" },
              { name: "Tシャツ（SHAFT）" },
              { name: "ロングスリーブシャツ（ウエダハジメ）" },
              { name: "ロングスリーブシャツ（久坂んむり）" },
            ],
          },
          {
            title: "飾る・使う",
            rows: [
              { name: "アクリルスタンド（久坂んむり）" },
              { name: "アクリルスタンド（ウエダハジメ）", note: "全4種・1つの価格" },
              { name: "特大アクリルスタンド", note: "12種・1つの価格" },
              { name: "アクリルブロック", note: "12種・1つの価格" },
              { name: "パンフレット" },
              { name: "クロッキー帳" },
              { name: "グラス" },
              { name: "ステッカー 3枚セット", note: "全12種・1セットの価格" },
              { name: "オリジナルショッパー" },
            ],
          },
          {
            title: "ランダム",
            rows: [
              { name: "トレーディングアクリルキーホルダー（SHAFT）", note: "〈物語〉8種＋シークレット1種／holoX 4種＋シークレット1種" },
              { name: "トレーディングアクリルキーホルダー（久坂んむり／ウエダハジメ）" },
              { name: "トレーディング缶バッジ（SHAFT）", note: "〈物語〉8種＋シークレット1種／holoX 4種＋シークレット1種" },
              { name: "トレーディング缶バッジ（久坂んむり／ウエダハジメ）" },
              { name: "トレーディングカード（SHAFT 〈物語〉シリーズ）" },
              { name: "トレーディングカード（SHAFT・ウエダハジメ holoX）" },
              { name: "トレーディングカード（久坂んむり 〈物語〉シリーズ）" },
            ],
          },
        ]}
      />
      <p className={s.tableNote}>価格は公式サイトとプレスリリースで確認しました（税込、2027年1月1日）。〈物語〉シリーズとholoXで袋が分かれるランダム商品は、1行にまとめています。</p>
      <h3>チェックして予算を出す</h3>
      <GoodsBudget items={items} listHref={list.listUrl ?? "/mochico"} listLabel="買うものを Mochico で管理する" campaign={SLUG} />
      <ArticleAd />
      <H2 id="artist" num={4}>
        3つの絵柄から、推しのバツを選ぶ
      </H2>
      <p>この展示のグッズは、<strong>だれの絵か</strong>で選ぶと早く決まります。</p>
      <Facts
        items={[
          { label: "SHAFT", children: <>描き下ろしの種類がいちばん多い絵柄。特別ポスター、特大アクリルスタンド、アクリルブロックで、推しの1枚を選べます</> },
          { label: "ウエダハジメさん", children: <>holoXを描いたシリーズ。白いTシャツと、4種のアクリルスタンドが目印です</> },
          { label: "久坂んむりさん", children: <>〈物語〉シリーズを描いたシリーズ。黒いTシャツとロングスリーブがあります</> },
        ]}
      />
      <h3>特別ポスターは、9種から選べる</h3>
      <p>
        {yen(p("特別ポスター"))}の特別ポスターは、ランダムではありません。holoXはラプラス、ルイ、こより、いろは。〈物語〉シリーズは戦場ヶ原＆神原、羽川＆ファイヤーシスターズ、八九寺＆忍、千石＆斧乃木。そしてSHAFTの描き下ろしを合わせた9種です。
      </p>
      <H2 id="course" num={5}>
        3,000円・1万円・会場限定コース
      </H2>
      <Course label="3,000円ほど" title="小さくて、かばんに入る" items={items} lines={[{ name: "アクリルスタンド（ウエダハジメ）", note: "4種から選ぶ" }, { name: "ステッカー 3枚セット" }]}>
        どちらも中身を選べます。展示のあとにそのまま電車で帰る人に。
      </Course>
      <Course label="1万円ほど" title="展示を、読んで飾って思い出す" items={items} lines={[{ name: "パンフレット" }, { name: "特大アクリルスタンド" }, { name: "B2ポスター（SHAFT）" }]}>
        ポスターは折れやすいので、筒やケースがあると安心です。
      </Course>
      <SumRows
        rows={[
          { label: "会場限定特別セットを2つとも", note: "ウエダハジメさんと久坂んむりさん", value: sum(SETS), strong: true },
        ]}
      />
      <p className={s.tableNote}>会場限定特別セットは、1会計に1個までです。2つともほしい場合の買い方は、公式サイトに書かれていません。売り場で確かめてください。</p>
      <H2 id="online" num={6}>
        渋谷に行けないなら、1/3の朝9時
      </H2>
      <p>
        公式オンラインストアの販売は<strong>1/3(日)9:00</strong>から。会場の開場と同じ時刻です。名前に「会場限定」とある特別セットなど、通販にない商品がある可能性があるので、商品ページで確かめてください。
      </p>
      <DontMiss
        items={[
          { tag: "1/2", title: "一般販売は23:59まで", text: <>先着順です。土日祝の午前は時間枠が細かいので、残っている枠から選びましょう。</> },
          { tag: "1/3", title: "9:00に会場も通販も始まる", text: <>どちらで買うかを決めておくと、迷う時間が減ります。</> },
          { tag: "1/4", title: "この日だけ13:00から", text: <>朝から向かうと、3時間待つことになります。</> },
        ]}
      />
      <Checklist
        title="入場する前の確認"
        icon={<ShoppingBag size={18} strokeWidth={2} />}
        items={[
          { must: true, text: "チケットと、指定した日時" },
          { must: true, text: "充電したスマートフォン", why: "展示で使う" },
          { must: true, text: "会場限定特別セットを買うか", why: "1会計に1個まで" },
          { text: "推しの絵柄が、だれの描いたものか" },
          { text: "ポスターを入れる筒やケース" },
        ]}
      />
      {list.listUrl && (
        <ListCta href={list.listUrl} campaign={SLUG} placement="footer" title="20日間の展示を、リストに残す" button="X物語のリストで記録する">
          買ったら「持ってる」を押すだけ。次に行く日の買い足しも迷いません。
        </ListCta>
      )}
      <MochicoNudge title="ランダムの絵柄も、1つずつ残せる" campaign={SLUG}>
        <p>
          Mochico（モチコ）は、イベントごとにグッズを記録できる無料のツールです。渋谷から足を延ばすなら、<Link href="/blog/bungo-stray-dogs-tokyo-station-popup-2027-goods">東京駅の文豪ストレイドッグス POP UP SHOP</Link>（1/8から）の記事もどうぞ。
        </p>
      </MochicoNudge>
      <OfficialLinks
        items={[
          { href: "https://holoxmonogatari.com/", title: "『X物語』展 公式サイト", icon: <Ticket size={18} strokeWidth={2} /> },
          { href: "https://official-goods-store.jp/holoxmonogatari/", title: "公式オンラインストア（1/3 9:00から）", icon: <ShoppingBag size={18} strokeWidth={2} /> },
        ]}
      />
      <Sources
        items={[
          { href: "https://holoxmonogatari.com/", label: "『X物語 -バツモノガタリ-』公式サイト（日程・チケット・グッズ・購入制限、2027年1月1日確認）" },
          { href: "https://prtimes.com/main/html/rd/p/000000032.000030346.html", label: "PR TIMES のプレスリリース（企画の概要・グッズ、2027年1月1日確認）" },
        ]}
      />
    </OshiArticleLayout>
  );
}
