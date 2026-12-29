import Link from "next/link";
import { ShoppingBag, Ticket } from "lucide-react";
import { getBlogPost } from "@/data/blog-posts";
import { mochicoArticleMeta } from "../_components/mochico/meta";
import { ArticleAd, Bubble, Card, Checklist, H2, MochicoNudge, OfficialLinks, OshiArticleLayout, Sources, Timeline, Tldr, Toc, oshiStyles as s, type TocItem } from "../_components/oshi/OshiArticle";
import { GoodsBudget } from "../_components/oshi/LiveWidgets";
import { Course, HeroNumbers, ListCta, PriceTable, SumRows, priceOf, sumItems, yen } from "../_components/oshi/GoodsFeature";
import { LIVE_LISTS } from "../_components/oshi/live-lists";

const SLUG = "skryu-a-hall-new-world-tour-goods";
const post = getBlogPost(SLUG)!;
const list = LIVE_LISTS.skryu;
const items = list.items;
const LIST_URL = list.listUrl!;
const p = (name: string) => priceOf(items, name);
const TOTAL = sumItems(items);

const TOWEL_EN = "A Hall New Worldタオル";
const TOWEL_JP = "アホール・ニュー・ワールドタオル";
const TOWEL_AHO = "アホTowel";
const TEE = "ツアーTシャツ";
const LONG_M = "メランコリックロングスリーブTシャツ";
const LONG_T = "ツアーロングスリーブTシャツ";
const SETUP = "A Hall New World スウェットセットアップ";
const JACKET = "A Hall New World トラックジャケット";
const GAME = "A Hall New World ゲームシャツ";
const BONUS = 13000;
/** 2色ある3点（Tシャツ・メランコリック・セットアップ）を両方買ったときの合計 */
const ALL = TOTAL + p(TEE) + p(LONG_M) + p(SETUP);

export const metadata = mochicoArticleMeta(post, [
  "SKRYU グッズ 2027",
  "SKRYU ホールツアー グッズ",
  "アホール・ニュー・ワールド グッズ",
  "SKRYU Tシャツ サイズ",
  "SKRYU タオル 値段",
  "SKRYU 靴べらキーホルダー",
  "SKRYU ツアー 2027 日程",
]);

const TOC: TocItem[] = [
  { id: "buy", label: "事前販売は1/11まで。届くのは2月中旬から" },
  { id: "price", label: "全9点の価格表" },
  { id: "bonus", label: "13,000円の特典に届く組み合わせ" },
  { id: "size", label: "サイズ表（Tシャツ・上着・セットアップ）" },
  { id: "tour", label: "全10公演の日程" },
  { id: "items", label: "注文前のチェック" },
];

const SHOWS = [
  ["2/20(土)", "大阪", "グランキューブ大阪 メインホール", "18:00"],
  ["2/23(火・祝)", "東京", "カナデビアホール", "18:00"],
  ["3/21(日)", "愛知", "Niterra日本特殊陶業市民会館 ビレッジホール", "17:00"],
  ["3/22(月・休)", "静岡", "富士市文化会館ロゼシアター 大ホール", "17:00"],
  ["4/3(土)", "福岡", "福岡市民ホール 大ホール", "18:00"],
  ["4/25(日)", "群馬", "高崎芸術劇場 大劇場", "17:00"],
  ["4/29(木・祝)", "愛媛", "松山市総合コミュニティセンター キャメリアホール", "17:00"],
  ["5/2(日)", "宮城", "仙台電力ホール", "17:00"],
  ["5/4(火・祝)", "北海道", "カナモトホール", "18:00"],
  ["5/8(土)", "島根", "安来市総合文化ホール アルテピア 大ホール", "18:00"],
];

function SizeTable({ label, head, rows }: { label: string; head: string[]; rows: (string | number)[][] }) {
  return (
    <div className={s.tableWrap} role="region" aria-label={`${label}のサイズ`} tabIndex={0}>
      <table className={s.table}>
        <caption>{label}（約cm）</caption>
        <thead>
          <tr>
            {["サイズ", ...head].map((h) => (
              <th key={h} scope="col">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([size, ...v]) => (
            <tr key={size}>
              <th scope="row">{size}</th>
              {v.map((x, i) => (
                <td key={i}>{x}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function Page() {
  return (
    <OshiArticleLayout
      post={post}
      theme="skryu"
      heading={
        <>
          SKRYU「アホール・ニュー・ワールド」<mark style={{ whiteSpace: "nowrap" }}>グッズ全9点</mark>の価格とサイズ
        </>
      }
      heroLead={`自身初のホールツアーは、2月の大阪から5月の島根まで全10公演。グッズは全9点、1つずつで${yen(TOTAL)}です。自宅に届く事前販売は1月11日まで。${yen(BONUS)}以上でもらえるのは、まさかの靴べらです。`}
      stickers={["事前販売 〜1/11", "全10公演 2/20〜5/8", "13,000円で特典", "会場でも販売"]}
      heroExtra={
        <HeroNumbers
          count={items.length}
          total={TOTAL}
          totalNote={`色ちがいまで全部だと ${yen(ALL)}`}
          days={[
            { label: "事前販売の締切まで", at: "2027-01-11T23:59:00+09:00", dateLabel: "1/11(月・祝) 23:59" },
            { label: "ツアー初日まで", at: "2027-02-20T18:00:00+09:00", dateLabel: "2/20(土) 大阪 18:00" },
            { label: "ツアー最終日まで", at: "2027-05-08T18:00:00+09:00", dateLabel: "5/8(土) 島根 18:00" },
          ]}
        />
      }
      unofficialNote="この記事は、SKRYU 公式サイトと公式グッズストアの案内をもとに ToolBoxJP 編集部がまとめた非公式のガイドです。アーティスト・主催者とは関係ありません（2026年12月29日時点）。"
    >
      <ListCta href={LIST_URL} campaign={SLUG} placement="intro" title="靴べらに届くまで、あといくら？" button="9点のリストで計算する">
        「欲しい」を付けていくと、合計がその場で出ます。{yen(BONUS)}のラインを見ながら選べます。
      </ListCta>

      <Tldr
        items={[
          <>自宅に届く事前販売は <strong>2027年1/11(月・祝) 23:59まで</strong>。公式グッズストアで受付中</>,
          <>発送は<strong>2月中旬から順に</strong>。初日の大阪（2/20）に間に合うとは限りません</>,
          <>1回の注文で {yen(BONUS)} 以上買うと、<strong>STEP UP 靴べらキーホルダー</strong>がもらえます</>,
        ]}
      />

      <Toc items={TOC} />

      <H2 id="buy" num={1}>
        事前販売は1/11まで。届くのは2月中旬から
      </H2>
      <Timeline
        items={[
          { date: "12/28(月) 18:00", text: <>事前配送販売がスタート</> },
          { date: "1/11(月・祝) 23:59", text: <><strong>事前配送販売の締切</strong></>, hot: true },
          { date: "2月中旬〜", text: <>注文したグッズを順に発送</> },
          { date: "2/20(土)〜", text: <>大阪からツアー開始。会場でも当日販売</> },
        ]}
      />
      <p>
        「会場で受け取る」形の販売も、後日行うと案内されています（時期は未発表）。会場の当日販売は数に限りがあり、売り切れることもあります。
      </p>
      <Card kind="caution" label="大阪・東京に着て行きたい人へ">
        <p>
          発送の開始は2月中旬以降で、到着日は決まっていません。大阪は2/20、東京は2/23なので、<strong>届くのが公演のあとになる可能性</strong>があります。確実に着たい人は、会場受け取りの発表か当日販売も考えておきましょう。
        </p>
      </Card>

      <H2 id="price" num={2}>
        全9点の価格表
      </H2>
      <PriceTable
        caption="SKRYU Hall Tour 2027「アホール・ニュー・ワールド」グッズ"
        items={items}
        groups={[
          { title: "タオル", rows: [{ name: TOWEL_EN }, { name: TOWEL_JP }, { name: TOWEL_AHO }] },
          { title: "Tシャツ・長袖", rows: [{ name: TEE, note: "ホワイト・ブラック／M〜XXL" }, { name: LONG_M, note: "ホワイト・ブラック／M〜XXL" }, { name: LONG_T, note: "M〜XXL" }, { name: GAME, note: "S〜XL" }] },
          { title: "上着・セットアップ", rows: [{ name: JACKET, note: "S〜XL" }, { name: SETUP, note: "グレー・ブラック／S〜XL。上下セット" }] },
        ]}
      />
      <p className={s.tableNote}>価格は公式グッズストア（2026年12月29日確認）。送料とシステム手数料は別です。</p>
      <h3>チェックして予算を出す</h3>
      <GoodsBudget items={items} listHref={LIST_URL} listLabel="選んだら Mochico に残す" campaign={SLUG} />

      <H2 id="bonus" num={3}>
        13,000円の特典に届く組み合わせ
      </H2>
      <p>
        特典は1人1つ。2倍の{yen(BONUS * 2)}以上買っても、もらえるのは1つです。<strong>計算に入るのは商品の値段だけ</strong>で、送料や手数料は含まれません。別々の注文を合わせることもできず、なくなり次第終わります。
      </p>
      <Course label="ぴったりに近い" title="長袖＋Tシャツ" items={items} lines={[{ name: LONG_T }, { name: TEE }]}>
        {yen(p(LONG_T) + p(TEE) - BONUS)}だけ超える、いちばん無駄の少ない組み合わせのひとつ。
      </Course>
      <Course label="ライブで使う" title="タオル3種＋ゲームシャツ" items={items} lines={[{ name: TOWEL_EN }, { name: TOWEL_JP }, { name: TOWEL_AHO }, { name: GAME }]}>
        タオル3枚（{yen(p(TOWEL_EN) + p(TOWEL_JP) + p(TOWEL_AHO))}）にゲームシャツを足すと届きます。
      </Course>
      <SumRows
        rows={[
          { label: "セットアップ1つ", note: "これだけで特典の対象", value: p(SETUP), strong: true },
          { label: "トラックジャケット＋タオル2枚", value: p(JACKET) + p(TOWEL_EN) + p(TOWEL_JP) },
        ]}
      />
      <Bubble>友だちとまとめて注文しても、靴べらは1つだけ。2人とも欲しいなら、別々に{yen(BONUS)}以上で注文しよう。</Bubble>

      <ArticleAd />

      <H2 id="size" num={4}>
        サイズ表（Tシャツ・上着・セットアップ）
      </H2>
      <p>シリーズによって、同じMでも大きさが違います。手持ちの服を平らに置いて、着丈と身幅を比べてから選びましょう。</p>
      <SizeTable label={TEE} head={["着丈", "身幅", "肩幅", "袖丈"]} rows={[["M", 63, 52, 47, 20], ["L", 66, 55, 50, 22], ["XL", 69, 58, 53, 24], ["XXL", 72, 63, 56, 25]]} />
      <SizeTable label={LONG_M} head={["着丈", "身幅", "肩幅", "袖丈"]} rows={[["M", 68, 52, 49, 61], ["L", 71, 55, 52, 62], ["XL", 74, 58, 55, 64], ["XXL", 77, 61, 58, 65]]} />
      <SizeTable label={GAME} head={["着丈", "身幅", "肩幅", "袖丈"]} rows={[["S", 60, 49, 44, 19], ["M", 63, 52, 47, 20], ["L", 66, 55, 50, 22], ["XL", 69, 58, 53, 24]]} />
      <SizeTable label={JACKET} head={["着丈", "身幅", "裄丈"]} rows={[["S", 60, 52, 80], ["M", 64, 57, 84], ["L", 68, 62, 87], ["XL", 71, 68, 90]]} />
      <SizeTable label="セットアップ（上）" head={["着丈", "身幅", "肩幅", "袖丈"]} rows={[["S", 60, 58, 55, 57], ["M", 63, 61, 58, 58], ["L", 66, 64, 61, 59], ["XL", 69, 67, 64, 60]]} />
      <SizeTable label="セットアップ（下）" head={["総丈", "ウエスト", "股下", "ワタリ幅"]} rows={[["S", 94, "72〜76", 64, 35], ["M", 98, "76〜81", 67, 36], ["L", 102, "81〜87", 70, 37], ["XL", 106, "87〜93", 73, 38]]} />
      <p className={s.tableNote}>公式グッズストアの商品ページより（2026年12月29日確認）。ツアーロングスリーブTシャツのサイズは、商品ページで確認してください。セットアップは上下で別のサイズを選べません（1つのサイズを選ぶ形）。</p>

      <H2 id="tour" num={5}>
        全10公演の日程
      </H2>
      <div className={s.tableWrap} role="region" aria-label="ツアーの日程" tabIndex={0}>
        <table className={s.table}>
          <thead>
            <tr>
              <th scope="col">日付（2027年）</th>
              <th scope="col">会場</th>
              <th scope="col">開演</th>
            </tr>
          </thead>
          <tbody>
            {SHOWS.map(([d, pref, v, t]) => (
              <tr key={d}>
                <th scope="row">{d}</th>
                <td>
                  <strong>{pref}</strong>：{v}
                </td>
                <td>{t}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        開場はどの公演も開演の1時間前。チケットは全席指定7,900円です。10公演すべてに参加した人には、全員に非売品グッズ、抽選でサングラスやサイン入りの私物が用意されています。スタンプカードは初日の大阪で配られます。
      </p>

      <H2 id="items" num={6}>
        注文前のチェック
      </H2>
      <Checklist
        title="1/11までに確かめること"
        icon={<ShoppingBag size={18} strokeWidth={2} />}
        items={[
          { must: true, text: "商品の値段だけで13,000円に届いているか", why: "送料と手数料は入らない" },
          { must: true, text: "色とサイズ", why: "2色ある商品は3つ" },
          { text: "2月中旬以降に受け取れる住所か", why: "引っ越しの予定がある人は注意" },
          { text: "最初に行く公演の日付", why: "届く前に公演が来ることもある" },
        ]}
      />

      <ListCta href={LIST_URL} campaign={SLUG} placement="footer" title="注文したものと、会場で買うもの" button="SKRYUのリストを開く">
        事前販売で頼んだものを記録しておけば、会場で同じタオルをもう1枚買ってしまう心配がありません。
      </ListCta>
      <MochicoNudge title="ツアーのグッズを、まとめて管理" campaign={SLUG}>
        <p>
          Mochico（モチコ）は、ライブごとにグッズを記録できる無料のツールです。「<Link href="/blog/live-goods-shopping-list">ライブグッズの買い物リストの作り方</Link>」もどうぞ。
        </p>
      </MochicoNudge>

      <OfficialLinks
        items={[
          { href: "https://official-goods-store.jp/skryu/", title: "SKRYU Official Goods Store", icon: <ShoppingBag size={18} strokeWidth={2} /> },
          { href: "https://skryu.bitfan.id/", title: "SKRYU Official Site（日程・お知らせ）", icon: <Ticket size={18} strokeWidth={2} /> },
        ]}
      />
      <Sources
        items={[
          { href: "https://official-goods-store.jp/skryu/", label: "SKRYU Official Goods Store（価格・サイズ・発送・特典の条件、2026年12月29日確認）" },
          { href: "https://skryu.bitfan.id/contents/487843", label: "SKRYU Official Site「Official Goods 販売開始」（販売期間・特典・会場販売、2026年12月28日）" },
          { href: "https://skryu.bitfan.id/contents/440919", label: "SKRYU Official Site（全10公演の日程・チケット・全公演参加特典）" },
        ]}
      />
    </OshiArticleLayout>
  );
}
