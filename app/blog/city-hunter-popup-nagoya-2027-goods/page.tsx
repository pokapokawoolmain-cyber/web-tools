import Link from "next/link";
import { ShoppingBag, Store } from "lucide-react";
import { getBlogPost } from "@/data/blog-posts";
import { mochicoArticleMeta } from "../_components/mochico/meta";
import { ArticleAd, Bubble, Checklist, Facts, H2, MochicoNudge, OfficialLinks, OshiArticleLayout, ShowList, Sources, Tldr, Toc, oshiStyles as s, type TocItem } from "../_components/oshi/OshiArticle";
import { GoodsBudget } from "../_components/oshi/LiveWidgets";
import { Course, DontMiss, HeroNumbers, ListCta, PriceTable, SumRows, priceOf, sumItems } from "../_components/oshi/GoodsFeature";
import { LIVE_LISTS } from "../_components/oshi/live-lists";

const SLUG = "city-hunter-popup-nagoya-2027-goods";
const post = getBlogPost(SLUG)!;
const list = LIVE_LISTS.cityhunter;
const items = list.items;
const TOTAL = sumItems(items);
const p = (name: string) => priceOf(items, name);

export const metadata = mochicoArticleMeta(post, ["シティーハンター ポップアップ 名古屋", "シティーハンター POP UP STORE 2027", "シティーハンター グッズ 値段", "ミッドナイト・ランデヴー グッズ", "シティーハンター 特典 カード", "TSUTAYA いまじん 戸田店 シティーハンター", "冴羽リョウ グッズ"]);

const TOC: TocItem[] = [
  { id: "place", label: "名古屋は22時まで。仕事帰りにも寄れる" },
  { id: "bonus", label: "5,000円ごとのカードは、推しを選べる" },
  { id: "price", label: "全36点の価格表" },
  { id: "course", label: "夜の街を、いくらで持ち帰る？" },
];

export default function Page() {
  return (
    <OshiArticleLayout
      post={post}
      theme="cityhunter"
      heading={
        <>
          シティーハンター POP UP STORE 名古屋の<mark style={{ whiteSpace: "nowrap" }}>グッズ36点</mark>の価格
        </>
      }
      heroLead={`新宿のネオンが、名古屋の夜にも灯ります。1月7日から2月7日までの1か月、「ミッドナイト・ランデヴー」のグッズが戸田に登場。いちばん手ごろなステッカーは550円、本当に光るネオンサインは18,700円です。`}
      stickers={["1/7(木)〜2/7(日)", "平日も22:00まで", "入場無料", "5,000円ごとに特典"]}
      heroExtra={
        <HeroNumbers
          count={items.length}
          total={TOTAL}
          totalNote="種類を選べる商品は1種類だけの計算です"
          days={[
            { label: "名古屋の開幕まで", at: "2027-01-07T10:00:00+09:00", dateLabel: "1/7(木) 10:00" },
            { label: "新宿の最終日まで", at: "2027-01-12T21:00:00+09:00", dateLabel: "1/12(火) 21:00" },
            { label: "名古屋の最終日まで", at: "2027-02-07T22:00:00+09:00", dateLabel: "2/7(日) 22:00" },
          ]}
        />
      }
      unofficialNote="この記事は、主催者のイベント案内とプレスリリースをもとに ToolBoxJP 編集部がまとめた非公式のガイドです。作品の権利者、店舗とは関係ありません（2027年1月1日、名古屋会場の開幕前の時点）。"
    >
      {list.listUrl && (
        <ListCta href={list.listUrl} campaign={SLUG} placement="intro" title="伝言板の代わりに、リストへ" button="36点のリストを開く">
          「XYZ」と書く前に、ほしいものをチェック。5,000円ごとの特典が何枚になるかもわかります。
        </ListCta>
      )}
      <Tldr
        items={[
          <>名古屋は<strong>1/7(木)〜2/7(日)</strong>。平日は10:00〜22:00、土日は9:30から。<strong>入場無料</strong></>,
          <><strong>5,000円ごと</strong>に、全5種から<strong>選べる</strong>カード1枚と、サイン入りポストカードの抽選券</>,
          <>新宿のハンズでも<strong>1/12(火)まで</strong>開催中（1/1・1/2は休み）</>,
          <>店舗によって、取り扱いのない商品がある</>,
        ]}
      />
      <Toc items={TOC} />
      <H2 id="place" num={1}>
        名古屋は22時まで。仕事帰りにも寄れる
      </H2>
      <ShowList
        label="シティーハンター POP UP STORE の日程"
        items={[
          { date: "1/7", day: "木", venue: "TSUTAYA いまじん白揚ルビットタウン戸田店", time: "月〜金 10:00〜22:00、土日 9:30〜22:00", until: "2/7(日)" },
          { date: "1/12まで", day: "開催中", venue: "ハンズ新宿店 5F", time: "10:00〜21:00（1/1・1/2は休み）" },
        ]}
      />
      <p>
        名古屋の会場は、<strong>中川区戸田明正2-110</strong>。名古屋駅の周りではないので、車かバスも含めて道順を先に調べておきましょう。混雑したときは、入場制限や整理券の配布が行われる場合があります。
      </p>
      <H2 id="bonus" num={2}>
        5,000円ごとのカードは、推しを選べる
      </H2>
      <Facts
        items={[
          { label: "カード", children: <>全5種から好きなものを1枚。5,000円ごとに1枚もらえます</> },
          { label: "抽選券", children: <>5,000円ごとに1枚。北条司先生のサイン入りポストカードが当たります</> },
        ]}
      />
      <SumRows
        rows={[
          { label: "カード1枚に届く組み合わせの例", note: "アクリルレコードと耐水ステッカー", value: p("アクリルレコード") + p("耐水ステッカー") },
          { label: "カード5枚をそろえる目安", note: "5,000円×5", value: 25000, strong: true },
        ]}
      />
      <p>5,500円のTシャツを1枚選ぶと、それだけでカード1枚に届きます。</p>
      <H2 id="price" num={3}>
        全36点の価格表
      </H2>
      <PriceTable
        caption="ミッドナイト・ランデヴー"
        items={items}
        groups={[
          {
            title: "着る・身につける",
            rows: [
              { name: "ミッドナイト・ランデヴー Tシャツ" },
              { name: "スポットライト Tシャツ" },
              { name: "ディスコティック Tシャツ" },
              { name: "ブラック＆ホワイト ロングスリーブTシャツ" },
              { name: "ミッドナイト・ランデヴー クルーネックスウェット" },
              { name: "ミッドナイト・ランデヴー ジップアップパーカー" },
              { name: "モノグラム マフラー ブラウン" },
              { name: "CITY POP サングラス" },
            ],
          },
          {
            title: "持ち歩く",
            rows: [
              { name: "バッグチャーム" },
              { name: "ネオン エコバッグ" },
              { name: "ネオン ハンカチ" },
              { name: "RYO＆KAORI コインケース" },
              { name: "リョウ マルチケース" },
              { name: "シティライト クリアポーチ" },
            ],
          },
          {
            title: "部屋に置く",
            rows: [
              { name: "LEDネオンサイン ブラック" },
              { name: "ターゲット アートプレート" },
              { name: "アクリルレコード" },
              { name: "アクリルスタンド", note: "3種・1つの価格" },
              { name: "灰皿＆ライターセット" },
              { name: "キャッツアイ マグカップ レトロ" },
              { name: "キャッツアイ ラバーコースター" },
              { name: "キャッツアイ カップスリーブ" },
            ],
          },
          {
            title: "キーホルダー",
            rows: [
              { name: "クラッシュ アクリルキーホルダー" },
              { name: "ネオン メタルキーホルダー" },
              { name: "ステッカー付きカセットテープキーホルダー" },
              { name: "ラメアクリルキーホルダー" },
              { name: "2連アクリルキーホルダー", note: "2種・1つの価格" },
              { name: "天誅 シャカシャカアクキー" },
            ],
          },
          {
            title: "紙もの・ステッカー",
            rows: [
              { name: "クリアファイル", note: "3種・1枚の価格" },
              { name: "レターセット" },
              { name: "名場面ポストカード5枚セット" },
              { name: "耐水ステッカー", note: "3種・1枚の価格" },
              { name: "携帯サイズ耐水ステッカー2枚セット" },
            ],
          },
          {
            title: "ブラインド",
            rows: [
              { name: "ブラインドピックキーホルダー", note: "全8種" },
              { name: "ブラインドアクリルステッカー", note: "全12種" },
              { name: "ブラインド缶マグネット", note: "全10種" },
            ],
          },
        ]}
      />
      <p className={s.tableNote}>価格は主催者のイベント案内で確認しました（税込、2027年1月1日）。新宿と名古屋で共通の商品一覧で、名古屋の店に並ぶものだけを抜き出した表ではありません。</p>
      <h3>チェックして予算を出す</h3>
      <GoodsBudget items={items} listHref={list.listUrl ?? "/mochico"} listLabel="買うものを Mochico で管理する" campaign={SLUG} />
      <ArticleAd />
      <H2 id="course" num={4}>
        夜の街を、いくらで持ち帰る？
      </H2>
      <Course label="5,000円コース" title="喫茶キャッツアイの、ひと休み" items={items} lines={[{ name: "キャッツアイ マグカップ レトロ" }, { name: "キャッツアイ ラバーコースター" }, { name: "キャッツアイ カップスリーブ" }]}>
        3点そろえて、家のコーヒーを喫茶店の味に。5,000円を少し超えるので、カードも1枚もらえます。
      </Course>
      <Course label="1万円コース" title="Tシャツと、光らないネオンたち" items={items} lines={[{ name: "ミッドナイト・ランデヴー Tシャツ" }, { name: "ネオン エコバッグ" }, { name: "ネオン ハンカチ" }]}>
        合計が1万円を超えるので、カードは2枚の計算です。
      </Course>
      <Course label="本気のハードボイルド" title="部屋を、新宿の夜にする" items={items} lines={[{ name: "LEDネオンサイン ブラック" }, { name: "ターゲット アートプレート" }]}>
        2点でカード5枚分に届きます。ネオンサインの大きさと電源は、売り場で確かめてから。
      </Course>
      <Bubble>ブラインド商品は3つあって、ピックが8種、缶マグネットが10種、ステッカーが12種。推しを1枚だけねらうなら、種類の少ないピックが近道だよ。</Bubble>
      <DontMiss
        items={[
          { tag: "1/12", title: "新宿の会場が終わる", text: <>東京の人は、まず新宿へ。同じ時期に名古屋でも買えます。</> },
          { tag: "5,000円", title: "端数を合わせるなら小物で", text: <>550円のステッカーやクリアファイルで、区切りに届かせられます。</> },
          { tag: "2/7", title: "名古屋は日曜が最終日", text: <>売り切れの前に来るなら、22時まで開いている平日の夜が候補です。</> },
        ]}
      />
      <Checklist
        title="出かける前の確認"
        icon={<ShoppingBag size={18} strokeWidth={2} />}
        items={[
          { must: true, text: "店までの行き方", why: "名古屋駅の周りではない" },
          { must: true, text: "目当ての商品の取り扱い", why: "店舗で違う場合がある" },
          { must: true, text: "カードを何枚もらうか", why: "5,000円ごとに1枚" },
          { text: "Tシャツやスウェットのサイズ" },
        ]}
      />
      {list.listUrl && (
        <ListCta href={list.listUrl} campaign={SLUG} placement="footer" title="ミッションの記録は、ここに残す" button="シティーハンターのリストで記録する">
          新宿と名古屋のどちらで買ったかも、メモできます。
        </ListCta>
      )}
      <MochicoNudge title="ブラインドの結果も、忘れない" campaign={SLUG}>
        <p>
          Mochico（モチコ）は、イベントごとにグッズを記録できる無料のツールです。名古屋では、1/23から<Link href="/blog/back-number-popup-2027-goods">back number POP-UP STORE</Link>も開かれます。
        </p>
      </MochicoNudge>
      <OfficialLinks
        items={[
          { href: "https://hakabanogarou.jp/archives/94858", title: "POP UP STORE の案内（主催者）", icon: <Store size={18} strokeWidth={2} /> },
        ]}
      />
      <Sources
        items={[
          { href: "https://hakabanogarou.jp/archives/94858", label: "墓場の画廊「『シティーハンター』POP UP STORE」（日程・グッズ・価格・特典、2027年1月1日確認）" },
          { href: "https://bestcalendar.jp/press/176223", label: "BestCalendar のプレスリリース（名古屋会場の住所・営業時間・入場制限、2027年1月1日確認）" },
        ]}
      />
    </OshiArticleLayout>
  );
}
