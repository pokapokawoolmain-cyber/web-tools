import Link from "next/link";
import { MapPin, ShoppingBag, TriangleAlert } from "lucide-react";
import { getBlogPost } from "@/data/blog-posts";
import { mochicoArticleMeta } from "../_components/mochico/meta";
import { ArticleAd, Bubble, Card, Checklist, H2, MochicoNudge, OfficialLinks, OshiArticleLayout, Sources, Stats, Tldr, Toc, oshiStyles as s, type TocItem } from "../_components/oshi/OshiArticle";
import { GoodsBudget } from "../_components/oshi/LiveWidgets";
import { DontMiss, HeroNumbers, ListCta, SumRows, priceOf, sumItems, yen } from "../_components/oshi/GoodsFeature";
import { LIVE_LISTS } from "../_components/oshi/live-lists";

const SLUG = "skzoo-winter-village-popup-seoul-goods";
const post = getBlogPost(SLUG)!;
const list = LIVE_LISTS.skzoo;
const items = list.items;
const LIST_URL = list.listUrl!;
const TOTAL = sumItems(items);

type Row = { name: string; won: number; note?: string };
/** ウォン価格。会場の21点は公式の MERCH ページ（2026年12月29日確認）、ほかは Mochico のリストの備考 */
const GROUPS: { title: string; rows: Row[] }[] = [
  {
    title: "ランダム（会場）",
    rows: [
      { name: "SKZOO SECRET ORNAMENT", won: 19000, note: "オーナメント・全8種" },
      { name: "SKZOO SECRET PLUSH KEYRING MICRO Ver.", won: 14000, note: "小さなぬいぐるみキーリング・8キャラ×2種" },
      { name: "SKZOO SECRET MINI CHARM", won: 11000, note: "ミニチャーム・全16種" },
      { name: "SKZOO SECRET LUCKY KEYRING", won: 10000, note: "キーリング・全16種" },
    ],
  },
  {
    title: "ぬいぐるみ・フィギュア（会場）",
    rows: [
      { name: "SKZOO PLUSH GIANT Ver.", won: 120000, note: "大きいぬいぐるみ・8キャラ" },
      { name: "SKZOO PLUSH BABY Ver.", won: 35000, note: "8キャラ" },
      { name: "SKZOO HOLIDAY PLUSH MINI Ver.", won: 28000, note: "8キャラ" },
      { name: "SKZOO PLUSH WARMER Ver.", won: 25000, note: "8キャラ" },
      { name: "SKZOO DESKTOP FIGURE", won: 23000, note: "8キャラ・12/24発売" },
    ],
  },
  {
    title: "着る・持つ（会場）",
    rows: [
      { name: "SKZOO PAJAMA ROBE", won: 110000, note: "パジャマローブ・8キャラ" },
      { name: "SKZOO T-SHIRT", won: 48000, note: "8キャラ・12/24発売" },
      { name: "SKZOO LAPTOP POUCH", won: 46000, note: "PCポーチ・8キャラ" },
      { name: "SKZOO FACE POUCH", won: 34000, note: "8キャラ" },
      { name: "SKZOO REUSABLE BAG", won: 15000, note: "Mの値段。XLは17,000ウォン" },
    ],
  },
  {
    title: "雑貨（会場）",
    rows: [
      { name: "SKZOO MUSIC BOX", won: 120000, note: "オルゴール・12/29発売" },
      { name: "SKZOO MUG", won: 47000, note: "8キャラ" },
      { name: "SKZOO RECHARGEABLE HANDWARMER", won: 40000, note: "充電式カイロ・8キャラ" },
      { name: "SKZOO TISSUE COVER", won: 23000, note: "8キャラ" },
      { name: "SKZOO SNOWY STICKER", won: 12000, note: "8キャラ" },
      { name: "SKZOO HAPPY HOLIDAY CARD SET", won: 8000, note: "8キャラ" },
      { name: "SKZOO ROLL STICKER", won: 7000 },
    ],
  },
  {
    title: "オンライン限定",
    rows: [
      { name: "SILVER PIN BADGE SET by I.N", won: 90000 },
      { name: "HAN QUOKKA PLUSH LYING Ver. by HAN", won: 79000 },
      { name: "DWAEKKI SILVER BRACELET by Changbin", won: 75000 },
      { name: "BbokAri PLUSH SHOES by Felix", won: 58000 },
      { name: "LONG SLEEVE by Bang Chan", won: 55000 },
      { name: "SOON-DOONG-DORI CUTLERY by Lee Know", won: 39000 },
      { name: "PuppyM PLUSH BACK CLIP by Seungmin", won: 36000 },
      { name: "METAL KEYRING by Hyunjin", won: 35000 },
      { name: "SKZOO GLASSES CASE", won: 25000, note: "メガネケース・8キャラ" },
    ],
  },
  {
    title: "売場を確認できていないもの",
    rows: [
      { name: "LONG SLEEVE", won: 58000, note: "BLACK・WHITE" },
      { name: "SKZOO PLUSH DANCING Ver.", won: 43000, note: "8キャラ" },
      { name: "SKZOO SECRET CLICKER KEYRING", won: 15000, note: "ランダム全8種" },
      { name: "SECRET ACRYLIC KEYRING", won: 12000, note: "ランダム全16種" },
    ],
  },
];
const ROWS = GROUPS.flatMap((g) => g.rows);
if (ROWS.length !== items.length) throw new Error(`SKZOO の表とリストの点数が違います（${ROWS.length}／${items.length}）`);
const TOTAL_WON = ROWS.reduce((a, r) => a + r.won, 0);
const won = (n: number) => `${n.toLocaleString("ja-JP")}ウォン`;
const jpy = (n: number) => Math.round(n * 0.12226);

export const metadata = mochicoArticleMeta(post, [
  "SKZOO ポップアップ ソウル",
  "スキズー ポップアップ 梨泰院 グッズ",
  "RUN IT & STAY in Winter Village",
  "SKZOO グッズ 値段",
  "スキズ ポップアップ 韓国 2027",
  "SKZOO FANS SHOP 通販",
  "SKZOO ぬいぐるみ 値段",
]);

const TOC: TocItem[] = [
  { id: "when", label: "いつまで？ 予約と、入れる時間" },
  { id: "corner", label: "予約なしで買える「LUCKY CORNER」" },
  { id: "price", label: "全34点の値段（ウォンと円の目安）" },
  { id: "online", label: "オンライン予約は1/10まで" },
  { id: "bonus", label: "購入特典は4万ウォンと20万ウォン" },
  { id: "miss", label: "行く前に確かめること" },
];

export default function Page() {
  return (
    <OshiArticleLayout
      post={post}
      theme="skzoo"
      heading={
        <>
          SKZOO <span style={{ whiteSpace: "nowrap" }}>ソウルPOP-UP</span><span style={{ whiteSpace: "nowrap" }}>「Winter Village」</span><mark style={{ whiteSpace: "nowrap" }}>グッズ34点</mark>の値段
        </>
      }
      heroLead={`梨泰院に、SKZOOの冬の村ができています。会期は2027年1月3日まで、オンラインの予約販売は1月10日まで。全34点の値段をウォンと円の目安で並べ、予約なしで買える自動販売機と、特典の条件もまとめました。`}
      stickers={["ソウル・梨泰院", "〜1/3 11:00〜20:00", "通販は〜1/10", "予約なしの売場あり"]}
      heroExtra={
        <HeroNumbers
          count={items.length}
          total={TOTAL}
          totalNote={`${won(TOTAL_WON)}を円に直した目安`}
          days={[
            { label: "POP-UPの最終日まで", at: "2027-01-03T20:00:00+09:00", dateLabel: "1/3(日) 20:00 まで" },
            { label: "オンライン予約の締切まで", at: "2027-01-10T23:59:00+09:00", dateLabel: "1/10(日) 23:59" },
          ]}
        />
      }
      unofficialNote="この記事は、FANS SHOP の公式案内をもとに ToolBoxJP 編集部がまとめた非公式のガイドです。JYP Entertainment・Blue Garage とは関係ありません。円の金額は100ウォン＝12.226円（2026年12月29日）で計算した目安で、実際の支払額とは違います。"
    >
      <ListCta href={LIST_URL} campaign={SLUG} placement="intro" title="34点、ぜんぶ見てから選ぶ" button="SKZOOのグッズリストを開く">
        画像と円の目安つきのリストです。「欲しい」を付けると合計が出ます。現地で買うものと、通販に回すものを分けておくと楽です。
      </ListCta>

      <Tldr
        items={[
          <>会期は <strong>2027年1/3(日)まで、11:00〜20:00</strong>。店内に入るには FANS での予約が必要</>,
          <>外の自動販売機「LUCKY CORNER」は24時間で、<strong>予約なしで買えます</strong>（ランダム3種）</>,
          <>オンラインの予約販売は <strong>1/10(日) 23:59まで</strong>。メンバー企画の8点などはオンライン限定</>,
        ]}
      />

      <Toc items={TOC} />

      <H2 id="when" num={1}>
        いつまで？ 予約と、入れる時間
      </H2>
      <p>
        会場は <strong>ソウル龍山区 梨泰院路49ギル 37</strong>（37, Itaewon-ro 49-gil, Yongsan-gu）。1日6回の入れ替え制です。
      </p>
      <div className={s.tableWrap} role="region" aria-label="入場の回" tabIndex={0}>
        <table className={s.table}>
          <thead>
            <tr>
              <th scope="col">回</th>
              <th scope="col">時間</th>
              <th scope="col">予約できる人</th>
            </tr>
          </thead>
          <tbody>
            {["11:00〜12:30", "12:30〜14:00", "14:00〜15:30", "15:30〜17:00", "17:00〜18:30", "18:30〜20:00"].map((t, i) => (
              <tr key={t}>
                <th scope="row">{i + 1}回目</th>
                <td>{t}</td>
                <td>{i === 0 ? "STAY 6期の会員だけ" : "土曜以外は、会員でなくても可"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className={s.tableNote}>韓国と日本に時差はありません。土曜はすべての回が会員限定です。</p>
      <Card kind="caution" label="1/2(土)は、全部の回が会員限定">
        <p>
          年始に行く人は要注意。<strong>会員でない人が予約できるのは、1/1(金)と1/3(日)の2〜6回目</strong>です。空きがあるかは FANS アプリで確認してください。
        </p>
      </Card>
      <ul>
        <li>予約は1人2回まで。入れるのは予約した本人だけで、本人名義のIDが必要</li>
        <li>予約画面は FANS アプリで見せる。<strong>スクリーンショットは使えません</strong></li>
        <li>入場できるのは、その回が終わる20分前まで</li>
      </ul>

      <H2 id="corner" num={2}>
        予約なしで買える「LUCKY CORNER」
      </H2>
      <p>建物の外に、24時間動く自動販売機があります。POP-UPの予約がなくても、次の3種類を買えます。</p>
      <SumRows
        rows={["SKZOO SECRET ORNAMENT", "SKZOO SECRET PLUSH KEYRING MICRO Ver.", "SKZOO SECRET MINI CHARM"].map((n) => ({
          label: n,
          note: won(ROWS.find((r) => r.name === n)!.won),
          value: priceOf(items, n),
        }))}
      />
      <p>
        同じものは店内でも売られています。違いは特典で、<strong>LUCKY CORNER で買った分は購入特典の対象になりません</strong>。夜は、売り切れや故障で止まっていることもあります。
      </p>

      <ArticleAd />

      <H2 id="price" num={3}>
        全34点の値段（ウォンと円の目安）
      </H2>
      <div className={s.tableWrap} role="region" aria-label="グッズの値段" tabIndex={0}>
        <table className={s.table}>
          <thead>
            <tr>
              <th scope="col">グッズ</th>
              <th scope="col">値段</th>
            </tr>
          </thead>
          {GROUPS.map((g) => (
            <tbody key={g.title}>
              <tr>
                <th scope="colgroup" colSpan={2}>
                  {g.title}
                </th>
              </tr>
              {g.rows.map((r) => (
                <tr key={r.name}>
                  <th scope="row">
                    {r.name}
                    {r.note && (
                      <>
                        <br />
                        <small>{r.note}</small>
                      </>
                    )}
                  </th>
                  <td>
                    <span style={{ whiteSpace: "nowrap" }}>{won(r.won)}</span>
                    <br />
                    <small>約{yen(priceOf(items, r.name))}</small>
                  </td>
                </tr>
              ))}
            </tbody>
          ))}
        </table>
      </div>
      <p className={s.tableNote}>
        会場の21点は FANS SHOP 公式の MERCH ページで確認しました（2026年12月29日）。残りの13点は、Mochico のリストに登録した値段です。「売場を確認できていないもの」の4点は、公式の会場グッズ一覧で見つけられませんでした。
      </p>
      <Stats
        items={[
          { num: won(TOTAL_WON), label: "全34点を1つずつ" },
          { num: `約${yen(TOTAL)}`, label: "円に直した目安" },
          { num: `約${yen(jpy(35000 * 8))}`, label: "BABYぬいぐるみを8キャラそろえる場合" },
        ]}
      />
      <h3>チェックして予算を出す（円の目安）</h3>
      <GoodsBudget items={items} listHref={LIST_URL} listLabel="選んだら Mochico に残す" campaign={SLUG} />

      <H2 id="online" num={4}>
        オンライン予約は1/10まで
      </H2>
      <p>
        FANS SHOP の予約販売は、<strong>2026年12月28日(月) 14:00〜2027年1月10日(日) 23:59</strong>。ソウルに行かなくても注文でき、メンバーの名前がついた8点とメガネケースは、リストではオンライン限定です。
      </p>
      <Card kind="info" label="まだ分かっていないこと（12/29時点・未確認）">
        <p>日本への送料、発送の時期、どの商品が日本へ送れるかは、編集部では確認できていません。注文の前に、FANS SHOP の商品ページで配送先を日本にして確かめてください。</p>
      </Card>

      <H2 id="bonus" num={5}>
        購入特典は4万ウォンと20万ウォン
      </H2>
      <SumRows
        rows={[
          { label: "4万ウォン以上", note: "フォトカード2枚セット（全4種からランダムで1つ）", value: jpy(40000) },
          { label: "20万ウォン以上", note: "名前入りステッカーを作れる引換券（2デザインから1つ）", value: jpy(200000) },
        ]}
      />
      <Bubble>ホリデーのミニぬいぐるみ（28,000ウォン）にステッカー（12,000ウォン）を足すと、ちょうど4万ウォン。特典のラインにぴったり届くよ。</Bubble>

      <H2 id="miss" num={6}>
        行く前に確かめること
      </H2>
      <DontMiss
        items={[
          { tag: "売り切れ", title: "予約があっても、買えるとは限らない", text: "公式は、予約の有無にかかわらず早く売り切れることがあると案内しています。当日の在庫は FANS アプリで見られます。" },
          { tag: "返品", title: "交換と返金は、不良品だけ", text: "POP-UP の営業時間内に、レシートと支払いに使ったカードを持って行く必要があります。" },
          { tag: "帰りの飛行機", title: "充電式カイロは、預ける荷物に入れない", text: "充電池が入ったものは、機内に持ち込む手荷物へ。細かい決まりは航空会社の案内で確かめてください。" },
        ]}
      />
      <Checklist
        title="Winter Village の持ち物"
        icon={<ShoppingBag size={18} strokeWidth={2} />}
        items={[
          { must: true, text: "FANS アプリに入れるスマホ", why: "予約画面はアプリで見せる" },
          { must: true, text: "パスポート", why: "予約と同じ名前の身分証として" },
          { text: "支払いに使うカード", why: "返品のときにも必要" },
          { text: "大きめの袋", why: "ぬいぐるみはかさばる" },
          { text: "すべりにくい靴と防寒着", why: "冬の梨泰院は坂道が多い" },
        ]}
      />

      <ListCta href={LIST_URL} campaign={SLUG} placement="footer" title="ランダムは、出たものを記録しておく" button="SKZOOのリストで記録する">
        16種のうち、どれを持っているか。リストなら種類ごとにチェックできるので、交換の相手を探すときにもそのまま見せられます。
      </ListCta>
      <MochicoNudge title="推しのグッズを、まとめて管理" campaign={SLUG}>
        <p>
          Mochico（モチコ）は、イベントごとにグッズを記録できる無料のツールです。<Link href="/blog/random-goods-management">ランダムグッズの管理のコツ</Link>もどうぞ。
        </p>
      </MochicoNudge>

      <OfficialLinks
        items={[
          { href: "https://info.app.fans/skz_village/info/en", title: "公式案内（予約・入場・時間）", icon: <MapPin size={18} strokeWidth={2} /> },
          { href: "https://info.app.fans/skz_village/merch/en", title: "公式 MERCH ページ（値段・特典）", icon: <ShoppingBag size={18} strokeWidth={2} /> },
          { href: "https://info.app.fans/skz_village/faq/en", title: "よくある質問（公式）", icon: <TriangleAlert size={18} strokeWidth={2} /> },
        ]}
      />
      <Sources
        items={[
          { href: "https://info.app.fans/skz_village/info/en", label: "FANS SHOP Information（会期・予約・入場の決まり、2026年12月29日確認）" },
          { href: "https://info.app.fans/skz_village/merch/en", label: "FANS SHOP Information MERCH（ウォン価格・特典・オンライン予約の期間、2026年12月29日確認）" },
          { href: "https://insideseoul.app/magazine/skzoo-itaewon-winter-village-popup-2026-2027", label: "Inside Seoul（発売日の違い・現地の道の様子、2026年12月29日確認）" },
        ]}
      />
    </OshiArticleLayout>
  );
}
