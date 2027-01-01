import Link from "next/link";
import { ShoppingBag, Ticket } from "lucide-react";
import { getBlogPost } from "@/data/blog-posts";
import { mochicoArticleMeta } from "../_components/mochico/meta";
import { ArticleAd, Bubble, Checklist, Facts, H2, MochicoNudge, OfficialLinks, OshiArticleLayout, Sources, Timeline, Tldr, Toc, oshiStyles as s, type TocItem } from "../_components/oshi/OshiArticle";
import { GoodsBudget } from "../_components/oshi/LiveWidgets";
import { DontMiss, HeroNumbers, ListCta, PriceTable, SumRows, priceOf, sumItems } from "../_components/oshi/GoodsFeature";
import { LIVE_LISTS } from "../_components/oshi/live-lists";

const SLUG = "heroaca-yomiuriland-2027-goods";
const post = getBlogPost(SLUG)!;
const list = LIVE_LISTS.heroayomi;
const items = list.items;
const TOTAL = sumItems(items);
const p = (name: string) => priceOf(items, name);

export const metadata = mochicoArticleMeta(post, ["ヒロアカ よみうりランド グッズ", "ヒロアカ よみうりランド コラボ 2027", "よみランでPLUS ULTRA", "ヒロアカ コラボチケット 値段", "ヒロアカ よみうりランド フード", "僕のヒーローアカデミア 遊園地 グッズ"]);

const TOC: TocItem[] = [
  { id: "ticket", label: "コラボチケットと、グッズだけの入園" },
  { id: "shop", label: "最初の4日間だけ、入り方が違う" },
  { id: "price", label: "全20点の価格表" },
  { id: "bonus", label: "ポストカードは2,000円ごと、缶バッジはBOXで" },
  { id: "food", label: "コラボフードとスタンプラリーの値段" },
  { id: "course", label: "1日の予算は、いくら？" },
];

export default function Page() {
  return (
    <OshiArticleLayout
      post={post}
      theme="heroayomi"
      heading={
        <>
          ヒロアカ×よみうりランドの<mark style={{ whiteSpace: "nowrap" }}>グッズ20点</mark>と、1日の予算
        </>
      }
      heroLead={`ヒーローたちが、冬の遊園地に集合。1月8日から2月28日まで、よみうりランドが雄英の課外授業になります。グッズにチケット、コラボフード、スタンプラリー。全部楽しむといくらになるのか、先に計算しておきましょう。`}
      stickers={["1/8(金)〜2/28(日)", "売り場は園内の「Gets」", "全20点", "2,000円ごとに特典"]}
      heroExtra={
        <HeroNumbers
          count={items.length}
          total={TOTAL}
          totalNote="ランダムの7点も、1つずつ買ったときの計算です"
          days={[
            { label: "開幕まで", at: "2027-01-08T10:00:00+09:00", dateLabel: "1/8(金)" },
            { label: "最終日まで", at: "2027-02-28T20:30:00+09:00", dateLabel: "2/28(日)" },
          ]}
        />
      }
      unofficialNote="この記事は、コラボの特設サイト（AMNIBUS）と、遊園地の紹介記事をもとに ToolBoxJP 編集部がまとめた非公式のガイドです。よみうりランド、作品の権利者とは関係ありません（2027年1月1日、開幕前の時点）。"
    >
      {list.listUrl && (
        <ListCta href={list.listUrl} campaign={SLUG} placement="intro" title="ヒーロー活動にも、作戦会議を" button="20点のリストを開く">
          「欲しい」を押すだけで合計がわかります。2,000円ごとのポストカードの枚数も、先に読めます。
        </ListCta>
      )}
      <Tldr
        items={[
          <>売り場は園内の「Gets」。<strong>入園チケットがないと入れない</strong></>,
          <><strong>1/8〜1/11は事前抽選</strong>の4日間（受付は終了）。自由に入れる時間は、園の公式Xで案内</>,
          <>グッズ2,000円ごとにポストカード1枚。トレーディングは<strong>1BOXまで</strong>、ほかは各1点まで</>,
          <>コラボチケットは<strong>大人5,700円</strong>。ワンデーパスに、レプリカチケットがつく</>,
        ]}
      />
      <Toc items={TOC} />
      <H2 id="ticket" num={1}>
        コラボチケットと、グッズだけの入園
      </H2>
      <div className={s.tableWrap} role="region" aria-label="コラボチケット（ワンデーパス＋レプリカチケット）" tabIndex={0}>
        <table className={`${s.table} ${s.tableFit}`}>
          <thead>
            <tr>
              <th scope="col">区分</th>
              <th scope="col">価格</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">大人</th>
              <td>5,700円</td>
            </tr>
            <tr>
              <th scope="row">中学生・高校生</th>
              <td>4,500円</td>
            </tr>
            <tr>
              <th scope="row">小学生・シニア</th>
              <td>3,900円</td>
            </tr>
            <tr>
              <th scope="row">未就学児</th>
              <td>2,300円</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        買えるのは、よみうりランドの会員サービス「よみランCLUB」の前売りだけ。12/25から2/28まで販売されます。紹介サイトに載っている通常のワンデーパスは大人5,900円なので、コラボチケットのほうが200円安い計算です。
      </p>
      <p className={s.tableNote}>通常料金は、よみうりランドの公式サイトを開けなかったため、紹介サイトの情報です。乗り物に乗らない人の入園料や、休園日とあわせて、<Link href="/blog/yomiuriland-event-guide">よみうりランドのガイド</Link>にまとめました。</p>
      <H2 id="shop" num={2}>
        最初の4日間だけ、入り方が違う
      </H2>
      <Timeline
        items={[
          { date: "1/8(金)〜1/11(月祝)", text: <>事前抽選の当選者が優先。抽選の受付は12/29に終わり、結果は12/30に発表ずみ。自由に入れる時間は園の公式X（@yomiuriland_com）で案内</>, hot: true },
          { date: "1/12(火)〜1/14(木)", text: <>休園日と紹介されています。出かける前に公式の営業カレンダーで確認を</> },
          { date: "1/15(金)〜2/28(日)", text: <>「Gets」は開園から閉園まで営業</> },
        ]}
      />
      <Bubble>グッズが目当てなら、荷物が増える前にフードやアトラクションを回るか、朝いちばんに売り場へ行くか。1点ずつしか買えない商品が多いから、朝がおすすめだよ。</Bubble>
      <H2 id="price" num={3}>
        全20点の価格表
      </H2>
      <PriceTable
        caption="『僕のヒーローアカデミア』in よみうりランド"
        items={items}
        groups={[
          {
            title: "よみうりランドver.（ランダム・各12種）",
            rows: [
              { name: "グリッター缶バッジ（よみうりランドver.）" },
              { name: "Ani-Frame（よみうりランドver.）" },
              { name: "ブロマイド（よみうりランドver.）" },
            ],
          },
          {
            title: "ちびキャラ・名前",
            rows: [
              { name: "ちびキャラ グリッター缶バッジ ver.A", note: "ランダム・8種" },
              { name: "ちびキャラ グリッター缶バッジ ver.B", note: "ランダム" },
              { name: "ちびキャラ アクリルスタンド ver.A", note: "ランダム・8種" },
              { name: "ちびキャラ アクリルスタンド ver.B", note: "ランダム" },
              { name: "お名前BIGアクリルキーホルダー" },
            ],
          },
          {
            title: "大きく飾る",
            rows: [
              { name: "特大アクリルスタンド" },
              { name: "BIGアクリルスタンド" },
              { name: "集合 アクリルジオラマスタンド" },
              { name: "フォトフレーム風BIGアクリルキーホルダー" },
              { name: "BIG缶バッジ" },
              { name: "A3マットポスター" },
              { name: "A4クリアファイル" },
              { name: "ダイカットステッカー" },
            ],
          },
          {
            title: "着る・持つ・食べる",
            rows: [
              { name: "モチーフ プルオーバーフーディー" },
              { name: "モチーフ BIGシルエットTシャツ" },
              { name: "モチーフ BIGジップトートバッグ" },
              { name: "モチーフ柄 ラムネ" },
            ],
          },
        ]}
      />
      <p className={s.tableNote}>価格はコラボの特設サイトで確認しました（税込、2027年1月1日）。キャラクターを選べる商品は、1種類の価格です。</p>
      <h3>チェックして予算を出す</h3>
      <GoodsBudget items={items} listHref={list.listUrl ?? "/mochico"} listLabel="買うものを Mochico で管理する" campaign={SLUG} />
      <ArticleAd />
      <H2 id="bonus" num={4}>
        ポストカードは2,000円ごと、缶バッジはBOXで
      </H2>
      <SumRows
        rows={[
          { label: "ブロマイドを12枚", note: "全12種と同じ数", value: p("ブロマイド（よみうりランドver.）") * 12 },
          { label: "グリッター缶バッジを12個", note: "全12種と同じ数", value: p("グリッター缶バッジ（よみうりランドver.）") * 12 },
          { label: "全20点を1つずつ", note: "ポストカードは19枚の計算", value: TOTAL, strong: true },
        ]}
      />
      <p>
        トレーディング商品のBOXを買うと、爆豪・出久・轟の缶バッジがつく特典もあります。どのBOXにだれがつくかは商品ごとに決まっているので、特設サイトの商品写真で確かめてください。ランダムなので、12個買っても12種がそろうとは限りません。
      </p>
      <H2 id="food" num={5}>
        コラボフードとスタンプラリーの値段
      </H2>
      <Facts
        items={[
          { label: "飲みもの", children: <>抹茶ラテ 800円、帯電ドリンク 750円</> },
          { label: "食事", children: <>チーズハットグ 900円、漢気ケバブ 1,050円</> },
          { label: "甘いもの", children: <>半冷半燃ソフトクリーム 750円、星空クレープ 1,200円</> },
          { label: "フードの特典", children: <>コースター全6種</> },
          { label: "スタンプラリー", children: <>キット 1,100円。2Lサイズのブロマイドが2種つきます</> },
          { label: "園内の声", children: <>緑谷・爆豪・轟のアナウンスが流れます</> },
        ]}
      />
      <Facts
        items={[
          { label: "のりもの", children: <>ワンデーパスなら追加料金なし。1回ずつ払うと、ミッション8 500円、スイーツカップ 300円、スピンランウェイ 1,000円、ルーピングスターシップ 600円、アニマルレスキュー 500円</> },
        ]}
      />
      <H2 id="course" num={6}>
        1日の予算は、いくら？
      </H2>
      <SumRows
        rows={[
          { label: "コラボチケット（大人）", note: "ワンデーパス込み", value: 5700 },
          { label: "半冷半燃ソフトと帯電ドリンク", note: "コースターは商品ごとの条件を確認", value: 1500 },
          { label: "スタンプラリーのキット", note: "ブロマイドつき", value: 1100 },
          { label: "BIGアクリルスタンド", note: "好きなヒーローを1人", value: p("BIGアクリルスタンド") },
          { label: "合計", note: "交通費は含みません", value: 5700 + 1500 + 1100 + p("BIGアクリルスタンド"), strong: true },
        ]}
      />
      <p>遊んで、食べて、1つ連れて帰って、およそ1万円。フーディーかトートを足すなら、もう1枚お札を用意しておきましょう。</p>
      <DontMiss
        items={[
          { tag: "1/8〜11", title: "当選していない人は公式Xを見てから", text: <>入れる時間が出る前に向かうと、園内で待つことになります。</> },
          { tag: "1点まで", title: "頼まれものは買えないことがある", text: <>トレーディング以外は各1点です。友だちの分は、事後通販も候補に。</> },
          { tag: "2/28", title: "コラボは2月いっぱい", text: <>冬の平日は休園日があります。日曜の最終日は混み合いそうです。</> },
        ]}
      />
      <Checklist
        title="入園する前の確認"
        icon={<ShoppingBag size={18} strokeWidth={2} />}
        items={[
          { must: true, text: "行く日が営業日か", why: "1〜2月は休園の平日がある" },
          { must: true, text: "前売りのコラボチケット", why: "当日の窓口では買えない" },
          { must: true, text: "買うものの順番", why: "各1点、トレーディングは1BOX" },
          { text: "A3ポスターが折れない入れもの" },
          { text: "手袋やカイロ", why: "坂の上の、冬の遊園地" },
        ]}
      />
      {list.listUrl && (
        <ListCta href={list.listUrl} campaign={SLUG} placement="footer" title="さらに向こうへ。記録は、こちらへ" button="ヒロアカのリストで記録する">
          園内で買ったものも、あとの通販で頼むものも、同じリストで管理できます。
        </ListCta>
      )}
      <MochicoNudge title="出た絵柄を、すぐ記録" campaign={SLUG}>
        <p>
          Mochico（モチコ）は、イベントごとにグッズを記録できる無料のツールです。1月の東京では、<Link href="/blog/bungo-stray-dogs-tokyo-station-popup-2027-goods">文豪ストレイドッグスのPOP UP SHOP</Link>も開かれます。
        </p>
      </MochicoNudge>
      <OfficialLinks
        items={[
          { href: "https://event.amnibus.com/heroaca-yomiuriland/", title: "コラボの特設サイト（AMNIBUS）", icon: <Ticket size={18} strokeWidth={2} /> },
        ]}
      />
      <Sources
        items={[
          { href: "https://event.amnibus.com/heroaca-yomiuriland/", label: "AMNIBUS「『僕のヒーローアカデミア』in よみうりランド」（グッズ・チケット・フード・特典・抽選、2027年1月1日確認）" },
          { href: "https://iko-yo.net/facilities/173", label: "いこーよ（よみうりランドの通常料金、2027年1月1日確認）" },
        ]}
      />
    </OshiArticleLayout>
  );
}
