import Link from "next/link";
import { ShoppingBag, Ticket } from "lucide-react";
import { getBlogPost } from "@/data/blog-posts";
import { mochicoArticleMeta } from "../_components/mochico/meta";
import { ArticleAd, Bubble, Checklist, Facts, H2, MochicoNudge, OfficialLinks, OshiArticleLayout, Sources, Tldr, Toc, oshiStyles as s, type TocItem } from "../_components/oshi/OshiArticle";
import { GoodsBudget } from "../_components/oshi/LiveWidgets";
import { Course, DontMiss, HeroNumbers, ListCta, PriceTable, SumRows, priceOf, sumItems, yen } from "../_components/oshi/GoodsFeature";
import { LIVE_LISTS } from "../_components/oshi/live-lists";

const SLUG = "twisted-wonderland-exhibition-ueno-goods";
const post = getBlogPost(SLUG)!;
const list = LIVE_LISTS.twst;
const items = list.items;
const TOTAL = sumItems(items);
const p = (name: string) => priceOf(items, name);

export const metadata = mochicoArticleMeta(post, ["ツイステ展 上野 グッズ", "ツイステ展 グッズ 値段", "ツイステッドワンダーランド展 上野 チケット", "Seasonal Memories ツイステ", "ツイステ ぬいぐるみ 7章", "ツイステ展 個数制限", "松坂屋上野 ツイステ"]);

const TOC: TocItem[] = [
  { id: "ticket", label: "チケットはローチケだけ、当日券は残りがあれば" },
  { id: "new", label: "上野から登場する、4つの新商品" },
  { id: "price", label: "価格表：41点をまとめて" },
  { id: "course", label: "350円から始める、推し寮の予算" },
];

export default function Page() {
  return (
    <OshiArticleLayout
      post={post}
      theme="twst"
      heading={
        <>
          ツイステ展 上野の<mark style={{ whiteSpace: "nowrap" }}>グッズ41点</mark>と、上野からの新商品
        </>
      }
      heroLead={`黒い馬車が迎えに来るのは、2月16日の上野。松坂屋の6階に、ナイトレイブンカレッジの季節の思い出が並びます。ぬいぐるみは7章の衣装に着替えて、上野から登場。推しの寮が決まっている人も、まだ選べない人も、予算はこちらで。`}
      stickers={["2/16(火)〜3/8(月)", "松坂屋上野店 6F", "全41点", "ぬいぐるみは各1個"]}
      heroExtra={
        <HeroNumbers
          count={items.length}
          total={TOTAL}
          countLabel="価格がわかるグッズ"
          totalNote="種類を選べる商品は1種類だけの計算です。受注販売の25,000円を含みます"
          days={[
            { label: "開幕まで", at: "2027-02-16T10:00:00+09:00", dateLabel: "2/16(火) 10:00" },
            { label: "閉幕まで", at: "2027-03-08T18:00:00+09:00", dateLabel: "3/8(月) 18:00" },
          ]}
        />
      }
      unofficialNote="この記事は、展覧会の公式サイトと、会場の案内ページをもとに ToolBoxJP 編集部がまとめた非公式のガイドです。ディズニー、アニプレックス、松坂屋上野店とは関係ありません（2027年1月1日、開幕前の時点）。"
    >
      {list.listUrl && (
        <ListCta href={list.listUrl} campaign={SLUG} placement="intro" title="闇の鏡に聞く前に、予算を聞こう" button="ツイステ展のリストを開く">
          「欲しい」を押すと合計がわかります。1個までの商品と2個までの商品を、先に分けておきましょう。
        </ListCta>
      )}
      <Tldr
        items={[
          <><strong>2/16(火)〜3/8(月)</strong>、松坂屋上野店6階。入場は10:00〜18:00、<strong>最終日だけ17:00まで</strong></>,
          <>チケットは<strong>ローチケだけ</strong>。一般1,800円、1人4枚まで。当日券は残りがあるときだけ</>,
          <>上野からの新商品は<strong>ぬいぐるみ・シール・ポーチ</strong>など。ぬいぐるみは<strong>各1個</strong>まで</>,
          <>会場の中に<strong>トイレはなく、再入場もできない</strong>。大きな荷物は持ち込めない</>,
        ]}
      />
      <Toc items={TOC} />
      <H2 id="ticket" num={1}>
        チケットはローチケだけ、当日券は残りがあれば
      </H2>
      <div className={s.tableWrap} role="region" aria-label="ツイステ展 上野のチケット" tabIndex={0}>
        <table className={`${s.table} ${s.tableFit}`}>
          <thead>
            <tr>
              <th scope="col">区分</th>
              <th scope="col">料金（別に手数料165円）</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">一般・大学生</th>
              <td>1,800円</td>
            </tr>
            <tr>
              <th scope="row">高校生</th>
              <td>1,500円</td>
            </tr>
            <tr>
              <th scope="row">小・中学生</th>
              <td>1,000円</td>
            </tr>
            <tr>
              <th scope="row">未就学児</th>
              <td>無料（保護者1名につき2名まで）</td>
            </tr>
          </tbody>
        </table>
      </div>
      <Facts
        items={[
          { label: "販売", children: <>一般販売は12/25 10:00から、ローソンチケットで先着順。1人4枚まで</> },
          { label: "来場特典", children: <>クリアカード。全8種から1枚、ランダム</> },
          { label: "写真", children: <>スマートフォンで、決められた場所だけ撮影できます</> },
          { label: "再入場", children: <>できません。会場の中にトイレがないので、先に済ませてから入りましょう</> },
          { label: "大きな荷物", children: <>持ち込めません。会場での預かりもないので、<Link href="/blog/matsuzakaya-ueno-event-hall-guide">松坂屋上野店のロッカー</Link>へ</> },
        ]}
      />
      <H2 id="new" num={2}>
        上野から登場する、4つの新商品
      </H2>
      <div className={s.tableWrap} role="region" aria-label="上野会場からの新商品" tabIndex={0}>
        <table className={`${s.table} ${s.tableFit}`}>
          <thead>
            <tr>
              <th scope="col">商品</th>
              <th scope="col">種類</th>
              <th scope="col">価格</th>
              <th scope="col">買える数</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">ぬいぐるみ（7章の衣装）</th>
              <td>7種</td>
              <td>3,800円</td>
              <td>各1個</td>
            </tr>
            <tr>
              <th scope="row">ファーポーチ</th>
              <td>2種</td>
              <td>2,700円</td>
              <td>各2個</td>
            </tr>
            <tr>
              <th scope="row">ボトルテラリウムコレクション vol.2</th>
              <td>ランダム6種</td>
              <td>1,600円</td>
              <td>12点または2BOX</td>
            </tr>
            <tr>
              <th scope="row">ぷくぽこシール</th>
              <td>2種</td>
              <td>1,200円</td>
              <td>各2個</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        ぬいぐるみは1人1個ずつなので、友だちの分までは買えないかもしれません。7種を全部そろえると{yen(p("ぬいぐるみ（7章の衣装）") * 7)}です。ボトルテラリウム vol.2は中身を選べないランダム商品です。展覧会の公式グッズ一覧では全6種ですが、4種と書いている案内もあるので、売り場でも確かめてください。
      </p>
      <H2 id="price" num={3}>
        価格表：41点をまとめて
      </H2>
      <PriceTable
        caption="ツイステッドワンダーランド展 Seasonal Memories"
        items={items}
        groups={[
          {
            title: "上野から登場",
            rows: [
              { name: "ぬいぐるみ（7章の衣装）", note: "7種・1つの価格" },
              { name: "ファーポーチ", note: "2種" },
              { name: "ぷくぽこシール", note: "2種" },
              { name: "ボトルテラリウムコレクション vol.2", note: "ランダム・6種" },
            ],
          },
          {
            title: "7章SSRカード",
            rows: [
              { name: "ぬいぐるみ（7章SSRカード衣装）", note: "11種・1つの価格" },
              { name: "アクリルスタンド（7章SSRカード）", note: "11種" },
              { name: "缶バッジセット（7章SSRカード）", note: "11種" },
              { name: "フレークシールセット（7章SSRカード）", note: "2種" },
            ],
          },
          {
            title: "オーバーブロット",
            rows: [
              { name: "アクリルスタンド（オーバーブロット）", note: "7種" },
              { name: "ミニアクリルスタンド（オーバーブロット）", note: "7種" },
              { name: "レンチキュラーアクリルスタンド" },
              { name: "缶バッジセット（オーバーブロット）", note: "7種" },
              { name: "A5クリアファイル（オーバーブロット）", note: "7種" },
            ],
          },
          {
            title: "イベント衣装",
            rows: [
              { name: "アクリルスタンド（イベント衣装）", note: "22種" },
              { name: "キャラファインマット（イベント衣装）", note: "22種" },
              { name: "缶バッジコレクション（イベント衣装）", note: "ランダム・vol.1とvol.2が各11種" },
              { name: "ランダムカードコレクション（イベント衣装）", note: "ランダム・22種" },
            ],
          },
          {
            title: "文具・紙もの",
            rows: [
              { name: "マジカルペンスタンド" },
              { name: "ボールペン", note: "7種・再販売" },
              { name: "A4クリアファイル", note: "8種" },
              { name: "アニメーションA4クリアファイル", note: "2種" },
              { name: "アニメーション4コマステッカーコレクション", note: "ランダム・8種" },
              { name: "ポストカードセット" },
              { name: "フレークシールセット vol.3" },
            ],
          },
          {
            title: "身につける・持ち歩く",
            rows: [
              { name: "刺繍Tシャツ", note: "2種" },
              { name: "キャップ", note: "2種" },
              { name: "ソックス", note: "7種" },
              { name: "バングル", note: "2種" },
              { name: "ヘアクリップ", note: "2種" },
              { name: "スカーフトート", note: "6種" },
              { name: "ボディバッグ", note: "2種" },
              { name: "ゴーストカメラ風ショルダーポーチ", note: "再販売" },
              { name: "ショルダーストラップ", note: "8種" },
              { name: "スライドミラーチャーム", note: "2種" },
              { name: "カスタムラバーチャーム", note: "ベースの価格・パーツは別に各600円" },
            ],
          },
          {
            title: "部屋に置く・食べる",
            rows: [
              { name: "オイル入りオーナメント", note: "7種" },
              { name: "ボトルテラリウムコレクション vol.1", note: "ランダム・5種" },
              { name: "ティーセット" },
              { name: "ベイクドショコラ" },
              { name: "キャンディ", note: "2種" },
              { name: "キャラファイングラフ", note: "受注販売" },
            ],
          },
        ]}
      />
      <p className={s.tableNote}>価格は展覧会の公式サイトと会場の案内で確認しました（税込、2027年1月1日）。上野の品ぞろえは、会期中に変わる場合があります。</p>
      <h3>チェックして予算を出す</h3>
      <GoodsBudget items={items} listHref={list.listUrl ?? "/mochico"} listLabel="買うものを Mochico で管理する" campaign={SLUG} />
      <ArticleAd />
      <H2 id="course" num={4}>
        350円から始める、推し寮の予算
      </H2>
      <Course label="1,000円でおつり" title="教科書のすき間に、推しを1枚" items={items} lines={[{ name: "A5クリアファイル（オーバーブロット）" }, { name: "A4クリアファイル" }]}>
        2枚とも中身を選べます。学生の財布にもやさしい2点です。
      </Course>
      <Course label="5,000円ほど" title="オーバーブロットを、机の上に" items={items} lines={[{ name: "アクリルスタンド（オーバーブロット）" }, { name: "缶バッジセット（オーバーブロット）" }, { name: "フレークシールセット vol.3" }]}>
        全7種から推しを選んでそろえる3点。インクのしずくは机にこぼれないので安心です。
      </Course>
      <Course label="1万円ほど" title="ぬいぐるみと、お茶会を" items={items} lines={[{ name: "ぬいぐるみ（7章の衣装）" }, { name: "ティーセット" }, { name: "ベイクドショコラ" }]}>
        なんでもない日のパーティーが開けます。ぬいぐるみは各1個まで。
      </Course>
      <SumRows
        rows={[
          { label: "オーバーブロットのアクリルスタンド全7種", note: "7人をそろえる", value: p("アクリルスタンド（オーバーブロット）") * 7 },
          { label: "7章衣装のぬいぐるみ全7種", note: "上野から登場", value: p("ぬいぐるみ（7章の衣装）") * 7 },
          { label: "7章SSRカード衣装のぬいぐるみ全11種", note: "前の会場から続く商品", value: p("ぬいぐるみ（7章SSRカード衣装）") * 11 },
        ]}
      />
      <Bubble>缶バッジは500円のランダムと、1,000円で中身を選べるセットがあるよ。推しが決まっているなら、選べるほうが早いね。</Bubble>
      <DontMiss
        items={[
          { tag: "2/16", title: "初日は火曜日", text: <>上野からの新商品が最初に並ぶ日です。</> },
          { tag: "入場前", title: "トイレとロッカーを先に", text: <>会場に入ったら、戻れません。荷物は地下1階のロッカーへ。</> },
          { tag: "3/8", title: "最終日は1時間早く終わる", text: <>入場は17:00まで、閉場は18:00です。</> },
        ]}
      />
      <Checklist
        title="6階に上がる前の確認"
        icon={<ShoppingBag size={18} strokeWidth={2} />}
        items={[
          { must: true, text: "電子チケットか紙のチケットと、入場の日時" },
          { must: true, text: "トイレを済ませる", why: "会場の中にはない" },
          { must: true, text: "大きな荷物はロッカーへ", why: "会場での預かりはない" },
          { text: "推しの寮と、ぬいぐるみの衣装", why: "7章の衣装は上野から" },
          { text: "スマートフォンの充電", why: "撮影はスマホだけ" },
        ]}
      />
      {list.listUrl && (
        <ListCta href={list.listUrl} campaign={SLUG} placement="footer" title="季節の思い出を、1つずつ" button="ツイステ展のリストで記録する">
          買ったら「持ってる」を押すだけ。22種のアクリルスタンドも、だれを迎えたか迷いません。
        </ListCta>
      )}
      <MochicoNudge title="推し寮のグッズを、まとめて管理" campaign={SLUG}>
        <p>
          Mochico（モチコ）は、イベントごとにグッズを記録できる無料のツールです。上野では、東京国立博物館で<Link href="/blog/ff40th-exhibition-tokyo-goods">FF40周年記念展</Link>も4/4まで開かれています。
        </p>
      </MochicoNudge>
      <OfficialLinks
        items={[
          { href: "https://dmdepart.jp/museum/ueno/twst-exhibition-2027/", title: "上野会場の案内（大丸松坂屋）", icon: <Ticket size={18} strokeWidth={2} /> },
          { href: "https://www.matsuya-exhibition.com/twst-exhibition/goods/", title: "展覧会公式サイトのグッズ一覧", icon: <ShoppingBag size={18} strokeWidth={2} /> },
        ]}
      />
      <Sources
        items={[
          { href: "https://dmdepart.jp/museum/ueno/twst-exhibition-2027/", label: "大丸松坂屋「ディズニー ツイステッドワンダーランド展 Seasonal Memories」（日程・チケット・会場のルール、2027年1月1日確認）" },
          { href: "https://www.matsuya-exhibition.com/twst-exhibition/goods/", label: "展覧会公式サイト（グッズ・価格・個数制限、2027年1月1日確認）" },
        ]}
      />
    </OshiArticleLayout>
  );
}
