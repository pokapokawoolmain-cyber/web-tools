import Link from "next/link";
import { ShoppingBag, Store } from "lucide-react";
import { getBlogPost } from "@/data/blog-posts";
import { mochicoArticleMeta } from "../_components/mochico/meta";
import { ArticleAd, Bubble, Card, Checklist, H2, MochicoNudge, OfficialLinks, OshiArticleLayout, Sources, Tldr, Toc, oshiStyles as s, type TocItem } from "../_components/oshi/OshiArticle";
import { GoodsBudget } from "../_components/oshi/LiveWidgets";
import { Course, DontMiss, HeroNumbers, ListCta, PriceTable, SumRows, expectedDraws, priceOf, sumItems, yen } from "../_components/oshi/GoodsFeature";
import { LIVE_LISTS } from "../_components/oshi/live-lists";

const SLUG = "frieren-okawa-bukubu-vol2-goods";
const post = getBlogPost(SLUG)!;
const list = LIVE_LISTS.frierenbkub;
const items = list.items;
const LIST_URL = list.listUrl!;
const p = (name: string) => priceOf(items, name);
const TOTAL = sumItems(items);

const STAND = "アクリルスタンド";
const BADGE = "グリッター缶バッジ";
const RUBBER = "トレーディングラバーキーホルダー";
const CARD = "トレーディングカード";
const STICKER = "ダイカットステッカーセット";
const MUG = "フロストマグカップ";
const ECO = "エコバッグ";
const PARTS = "アクリルパーツセット";
const BIG = "ビッグアクリルスタンド";
const CUSHION = "ダイカットクッション";
const TOWEL = "UCHINO別注バスタオル";
/** 10種ある商品（絵柄を選べる4つ＋ブラインド2つ） */
const TEN = [STAND, BADGE, RUBBER, CARD, BIG, CUSHION];
const FULL = TOTAL + TEN.reduce((a, n) => a + p(n) * 9, 0);

export const metadata = mochicoArticleMeta(post, [
  "フリーレン 大川ぶくぶ 第2弾",
  "葬送のフリーレン 大川ぶくぶ グッズ",
  "フリーレン ビックカメラ フェア",
  "アニメガ ソフマップ フリーレン",
  "フリーレン 大川ぶくぶ 通販",
  "フリーレン ポストカード 特典",
]);

const TOC: TocItem[] = [
  { id: "where", label: "買える店と期間" },
  { id: "online", label: "通販は1/17まで、届くのは4月下旬" },
  { id: "price", label: "全11点の価格表" },
  { id: "chara", label: "絵柄は10種、推し1人分の値段" },
  { id: "bonus", label: "2,000円ごとのポストカード" },
  { id: "course", label: "2,000円・5,000円コース" },
];

export default function Page() {
  return (
    <OshiArticleLayout
      post={post}
      theme="frierenbkub"
      heading={
        <>
          <span style={{ whiteSpace: "nowrap" }}>フリーレン×大川ぶくぶ</span> <span style={{ whiteSpace: "nowrap" }}>第2弾</span> <mark style={{ whiteSpace: "nowrap" }}>グッズ11点</mark>の価格
        </>
      }
      heroLead={`大川ぶくぶさんが描く『葬送のフリーレン』グッズの第2弾。ビックカメラとアニメガ×ソフマップの13店舗、通販のアキバ☆ソフマップで先行販売中です。全11点を1つずつで${yen(TOTAL)}。通販の予約は1月17日まで、届くのは4月下旬ごろからです。`}
      stickers={["〜1/17(日)", "全国13店舗＋通販", "絵柄は10種", "2,000円で特典"]}
      heroExtra={
        <HeroNumbers
          count={items.length}
          total={TOTAL}
          totalNote={`10種ある商品を全種そろえると ${yen(FULL)}`}
          days={[{ label: "先行販売と通販予約の締切まで", at: "2027-01-17T23:59:00+09:00", dateLabel: "1/17(日) 通販は 23:59" }]}
        />
      }
      unofficialNote="この記事は、アニメガ×ソフマップの特設ページとメーカーの発表をもとに ToolBoxJP 編集部がまとめた非公式のガイドです。原作・アニメの権利者、販売店とは関係ありません（2026年12月30日時点）。"
    >
      <ListCta href={LIST_URL} campaign={SLUG} placement="intro" title="4月に届くものを、忘れないように" button="11点のリストを開く">
        画像と値段つきのリストです。予約したものに印を付けておけば、数か月あとに届いても、何を頼んだかがすぐわかります。
      </ListCta>

      <Tldr
        items={[
          <>先行販売は <strong>2026年12/29(火)〜2027年1/17(日)</strong>。13店舗と通販で実施</>,
          <>通販の予約は <strong>1/17(日) 23:59まで</strong>。発送は<strong>4月下旬ごろから</strong>で、注文後のキャンセルはできません</>,
          <>対象の商品を税込2,000円買うごとに、<strong>ポストカードがランダムで1枚</strong></>,
        ]}
      />

      <Toc items={TOC} />

      <H2 id="where" num={1}>
        買える店と期間
      </H2>
      <div className={s.tableWrap} role="region" aria-label="取扱い店舗" tabIndex={0}>
        <table className={s.table}>
          <tbody>
            <tr>
              <th scope="row">
                ビックカメラ
                <br />
                <small>8店舗</small>
              </th>
              <td>池袋本店、AKIBA店、立川店、藤沢店、大宮西口そごう店、新潟店、広島駅前店、天神1号館</td>
            </tr>
            <tr>
              <th scope="row">
                アニメガ×ソフマップ
                <br />
                <small>5店舗</small>
              </th>
              <td>仙台駅前店、AKIBAアミューズメント館、町田店、名古屋駅西店、なんば店</td>
            </tr>
            <tr>
              <th scope="row">通販</th>
              <td>アキバ☆ソフマップ（12/29 10:00〜1/17 23:59）</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        店舗の期間は12月29日(火)〜1月17日(日)です。年末年始の営業時間と、店ごとの在庫は確認できていません。出かける前に、店舗の案内を見てください。
      </p>
      <Card kind="info" label="同じ時期に「いらすとや」版もあります">
        <p>
          同じ店で、いらすとやが描くフリーレンのグッズも先行販売されています。この記事の11点は、<strong>大川ぶくぶさんのイラストの商品</strong>だけです。通販では、同じ特設ページに両方が並んでいます。
        </p>
      </Card>

      <H2 id="online" num={2}>
        通販は1/17まで、届くのは4月下旬
      </H2>
      <p>
        アキバ☆ソフマップの通販は、<strong>すべての商品が予約の扱い</strong>です。発送は2027年4月下旬ごろから順番に行われます。1月中に手元にほしいものは、店舗で探す必要があります。
      </p>
      <ul>
        <li>注文したあとのキャンセルはできません</li>
        <li>長く受け取れなかったり、受け取りを断ったりすると、手数料や往復の送料を求められることがあります</li>
        <li>
          {BIG}と{CUSHION}は、店舗のフェアでも予約の商品です
        </li>
      </ul>

      <H2 id="price" num={3}>
        全11点の価格表
      </H2>
      <PriceTable
        caption="葬送のフリーレン×大川ぶくぶ 第2弾"
        items={items}
        groups={[
          { title: "絵柄を選べるもの（全10種）", rows: [{ name: STAND }, { name: BADGE }, { name: BIG, note: "予約商品" }, { name: CUSHION, note: "予約商品" }] },
          { title: "ブラインド（全10種）", rows: [{ name: RUBBER, note: "BOX 9,900円" }, { name: CARD, note: "BOX 4,400円" }] },
          { title: "1種類のもの", rows: [{ name: STICKER, note: "10枚セット" }, { name: PARTS }, { name: ECO }, { name: MUG }, { name: TOWEL, note: "UCHINOのワイドバスタオル" }] },
        ]}
      />
      <p className={s.tableNote}>価格はすべて税込で、メーカーの発表と通販のページで確認しました（2026年12月30日）。送料は確認できていません。</p>
      <h3>チェックして予算を出す</h3>
      <GoodsBudget items={items} listHref={LIST_URL} listLabel="選んだら Mochico に残す" campaign={SLUG} />

      <ArticleAd />

      <H2 id="chara" num={4}>
        絵柄は10種、推し1人分の値段
      </H2>
      <p>
        10種の内訳は、<strong>フリーレンが2種（「むふー」と「服だけ溶かす薬」）</strong>、フェルン、シュタルク、ヒンメル、ザイン、ユーベル、ゼンゼ、メトーデ、ゲナウです。ヒンメルは、銅像の姿で登場します。
      </p>
      <SumRows
        rows={[
          { label: "推し1人分", note: "アクリルスタンド＋グリッター缶バッジ", value: p(STAND) + p(BADGE) },
          { label: "推し1人分（大きいものも）", note: "上の2点＋ビッグアクリルスタンド＋クッション", value: p(STAND) + p(BADGE) + p(BIG) + p(CUSHION) },
          { label: "フリーレン2種をそろえる", note: "アクリルスタンドと缶バッジを2種ずつ", value: (p(STAND) + p(BADGE)) * 2 },
          { label: "11点を、全種そろえる", note: "10種ある6商品はすべて10種ずつ", value: FULL, strong: true },
        ]}
      />
      <p>
        ラバーキーホルダーとカードは、中身を選べません。BOX の値段は10個分と同じです。1つずつ買って10種をそろえるには、どれも同じ確率で出ると仮定した計算で、平均{Math.round(expectedDraws(10))}個ほど必要です。全種がほしい人は BOX が候補になりますが、<strong>BOX に10種が1つずつ入っているか</strong>は、商品ページで確かめてください。
      </p>

      <H2 id="bonus" num={5}>
        2,000円ごとのポストカード
      </H2>
      <p>
        対象の商品を<strong>税込2,000円買うごとに、ポストカードが1枚</strong>もらえます。全10種で、絵柄は選べません。なくなり次第終わります。
      </p>
      <ul>
        <li>
          10種のうち、<strong>大川ぶくぶさんの第2弾のイラストは4種</strong>。残りは別の絵柄です
        </li>
        <li>通販では「特典対象」と書かれた商品だけが対象で、送料は金額に入りません</li>
        <li>通販の特典は、商品が届くときに一緒に付きます</li>
      </ul>
      <Bubble>アクリルスタンド1つと缶バッジ1つで1,760円。カードを1枚足すと2,200円になって、特典の2,000円を超えるよ。</Bubble>

      <H2 id="course" num={6}>
        2,000円・5,000円コース
      </H2>
      <Course label="2,000円コース" title="推し1人＋特典1枚" items={items} lines={[{ name: STAND, note: "推しの1種" }, { name: BADGE, note: "推しの1種" }, { name: CARD, note: "ブラインド" }]}>
        1回の買いもので2,000円を超えるので、ポストカード1枚の計算です。
      </Course>
      <Course label="5,000円コース" title="ふだん使いのもの" items={items} lines={[{ name: MUG }, { name: ECO }]}>
        4,000円を超えるので、ポストカード2枚の計算です。
      </Course>
      <DontMiss
        items={[
          { tag: "締切", title: "通販の予約は1/17の23:59で終わり", text: "先行販売のあとに一般販売があるかは、確認できていません。" },
          { tag: "引っ越し", title: "届くのは4月下旬ごろ", text: "春に引っ越す予定がある人は、届け先の住所に気をつけてください。" },
        ]}
      />
      <Checklist
        title="注文する前の確認"
        icon={<ShoppingBag size={18} strokeWidth={2} />}
        items={[
          { must: true, text: "大川ぶくぶ版か、いらすとや版か", why: "同じページに並んでいる" },
          { must: true, text: "絵柄の名前", why: "フリーレンは2種ある" },
          { must: true, text: "4月下旬に受け取れる住所", why: "注文後のキャンセルはできない" },
          { text: "「特典対象」の表示と、2,000円の区切り" },
        ]}
      />

      <ListCta href={LIST_URL} campaign={SLUG} placement="footer" title="予約した日と、届く月をメモしておく" button="フリーレンのリストで記録する">
        店舗で買ったものと通販で予約したものを、同じリストで管理できます。二重に注文する心配が減ります。
      </ListCta>
      <MochicoNudge title="届くまで長いグッズも、まとめて管理" campaign={SLUG}>
        <p>
          Mochico（モチコ）は、作品ごとにグッズを記録できる無料のツールです。<Link href="/blog/prevent-duplicate-goods">グッズの二重買いを防ぐコツ</Link>もどうぞ。
        </p>
      </MochicoNudge>

      <OfficialLinks
        items={[
          { href: "https://a.sofmap.com/contents/?id=animega-sofmap&sid=frieren_2612", title: "先行販売フェアの特設ページ（公式）", icon: <Store size={18} strokeWidth={2} /> },
          { href: "https://a.sofmap.com/contents/?id=animega-online&sid=frieren", title: "アキバ☆ソフマップの通販（公式）", icon: <ShoppingBag size={18} strokeWidth={2} /> },
        ]}
      />
      <Sources
        items={[
          { href: "https://a.sofmap.com/contents/?id=animega-sofmap&sid=frieren_2612", label: "アニメガ×ソフマップ 特設ページ（期間・店舗・特典・発送時期、2026年12月30日確認）" },
          { href: "https://a.sofmap.com/contents/?id=animega-online&sid=frieren", label: "アキバ☆ソフマップ（価格・予約・注意事項、2026年12月30日確認）" },
          { href: "https://www.zaikei.co.jp/releases/3789650/", label: "株式会社イーディスのプレスリリース（価格・種類・特典、2026年12月30日確認）" },
          { href: "https://news.toremaga.com/entertainment/anime/4434798.html", label: "トレマガニュース（10種の絵柄の内訳、2026年12月30日確認）" },
        ]}
      />
    </OshiArticleLayout>
  );
}
