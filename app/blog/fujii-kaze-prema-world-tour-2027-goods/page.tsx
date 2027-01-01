import Link from "next/link";
import { Globe, ShoppingBag, Store, Ticket } from "lucide-react";
import { getBlogPost } from "@/data/blog-posts";
import { clusterLanguages } from "@/lib/overseas/alternates";
import { mochicoArticleMeta } from "../_components/mochico/meta";
import { ArticleAd, Bubble, Card, Checklist, H2, MochicoNudge, OfficialLinks, OshiArticleLayout, Sources, Tldr, Toc, type TocItem } from "../_components/oshi/OshiArticle";
import { GoodsBudget } from "../_components/oshi/LiveWidgets";
import { Course, DontMiss, HeroNumbers, ListCta, PriceTable, SumRows, expectedDraws, priceOf, sumItems, yen, type PriceGroup } from "../_components/oshi/GoodsFeature";
import { LIVE_LISTS } from "../_components/oshi/live-lists";
import { TravelFrame } from "@/components/affiliate/frames";

const SLUG = "fujii-kaze-prema-world-tour-2027-goods";
const post = getBlogPost(SLUG)!;
const list = LIVE_LISTS.fujiikaze;
const items = list.items;
const LIST_URL = list.listUrl!;
const p = (name: string) => priceOf(items, name);

export const metadata = mochicoArticleMeta(
  post,
  [
    "藤井風 グッズ",
    "藤井風 Prema World Tour グッズ",
    "藤井風 グッズ 値段",
    "藤井風 ソウル グッズ",
    "藤井風 東京ドーム 2027 グッズ",
    "藤井風 ツアーTシャツ サイズ",
    "Gyaru Kaze Charm",
    "藤井風 ご当地マグネット",
  ],
  clusterLanguages("fujii-kaze-prema"),
);

const TOTAL = sumItems(items);
const OVERSEAS = ["Flame Tee", "Photo Tee"];
const OVERSEAS_SUM = OVERSEAS.reduce((a, n) => a + p(n), 0);
const JAPAN = TOTAL - OVERSEAS_SUM;
const CHARM = "Gyaru Kaze Charm?";
const MAGNET = "ご当地マグネット";
/** 日本公演の当日販売で1人が買える上限（1人1点。チャームは3点、マグネットは2点まで） */
const PER_PERSON = JAPAN + p(CHARM) * 2 + p(MAGNET);
const PREMA_ITEMS: { name: string; colors: number; note: string }[] = [
  { name: "Prema World Tour Tee", colors: 2, note: "Daylight／Midnight" },
  { name: "Kaze's Hands Tee", colors: 2, note: "Chalk／Brick" },
  { name: "Tie-Dye Tee", colors: 2, note: "Vegetable／Night Stroll" },
  { name: "Kaze's Eye Hoodie Tee", colors: 2, note: "Apricot／Water" },
  { name: "Kaze's Eye Hoodie", colors: 2, note: "Sand／Fire" },
  { name: "Prema Knit Bag", colors: 2, note: "Night／Day" },
  { name: "Prema Laundry Bag", colors: 2, note: "Sand／Mint" },
  { name: "Karabiner", colors: 3, note: "Black／Silver／Gold" },
];
const COLORS = PREMA_ITEMS.reduce((a, i) => a + p(i.name) * i.colors, 0);
const WARM = ["Kaze's Eye Hoodie", "Beanie", "Blanket"];
const charmDraws = Math.round(expectedDraws(6));

const TOC: TocItem[] = [
  { id: "status", label: "2027年のグッズは発表された？" },
  { id: "course", label: "1万円・3万円・全点コース" },
  { id: "limit", label: "2026年の上限は1人62,200円だった" },
  { id: "charm", label: "ギャル風チャームは何回引く？" },
  { id: "miss", label: "見逃しやすい順のチェック" },
  { id: "price", label: "全15点の価格表" },
  { id: "day", label: "ソウル・東京・バンコクの動き方" },
];

const noteOf = (name: string) => `全${PREMA_ITEMS.find((i) => i.name === name)!.colors}色（${PREMA_ITEMS.find((i) => i.name === name)!.note}）`;
const PRICE_GROUPS: PriceGroup[] = [
  { title: "Tシャツ・フーディー（S／M／L／XL）", rows: PREMA_ITEMS.slice(0, 5).map((i) => ({ name: i.name, note: noteOf(i.name) })) },
  { title: "バッグ・小物", rows: [{ name: "Prema Knit Bag", note: noteOf("Prema Knit Bag") }, { name: "Prema Laundry Bag", note: noteOf("Prema Laundry Bag") }, { name: "Beanie", note: "頭回り57〜60cm" }, { name: "Face Towel", note: "84×34cm" }, { name: "Blanket", note: "120×60cm" }, { name: "Karabiner", note: noteOf("Karabiner") }] },
  { title: "ランダム・会場限定", rows: [{ name: CHARM, note: "ランダム。リストでは全6種" }, { name: MAGNET, note: "福岡／大阪／東京。各会場で販売" }] },
  { title: "海外公演のデザイン（参考価格）", rows: OVERSEAS.map((name) => ({ name, note: "公式の円価格は確認できず" })) },
];

export default function Page() {
  return (
    <OshiArticleLayout
      post={post}
      theme="fujiikaze"
      heading={
        <>
          藤井風 Prema World Tour <mark style={{ whiteSpace: "nowrap" }}>グッズ全15点</mark>の価格と予算
        </>
      }
      heroLead="1/9(土)、ソウル。4月には東京ドームが帰ってきて、5月はバンコクで再会。2027年の風は、まだ止みません。グッズの予習は、2026年の公演で並んだ全15点・71,600円から。何が欲しいか、いまのうちに整えておきましょう。"
      stickers={["1/9 ソウル", "4/14・15 東京ドーム", "5/1 バンコク", "2027年分は未発表"]}
      heroExtra={
        <HeroNumbers
          count={items.length}
          total={TOTAL}
          totalNote={`日本公演で売られた13点なら ${yen(JAPAN)}。2027年の価格は未発表`}
          days={[
            { label: "ソウル公演まで", at: "2027-01-09T18:00:00+09:00", dateLabel: "1/9(土) 18:00 開演" },
            { label: "東京ドームの最速先行 締切まで", at: "2027-01-11T23:59:00+09:00", dateLabel: "1/11(月) 23:59 まで" },
            { label: "東京ドーム追加公演まで", at: "2027-04-14T19:00:00+09:00", dateLabel: "4/14(水) 19:00 開演" },
            { label: "バンコク公演まで", at: "2027-05-01T21:00:00+09:00", dateLabel: "5/1(土) 19:00 開演（現地時間）" },
          ]}
        />
      }
      unofficialNote="この記事は、Fujii Kaze 公式サイト・ツアー特設サイト・Official Merch Store の情報をもとに、ToolBoxJP 編集部がまとめた非公式のガイドです。アーティスト・主催者とは関係ありません（2026年12月27日時点）。"
    >
      <ListCta href={LIST_URL} campaign={SLUG} placement="intro" title="執着は手放しても、Teeは手放せない" button="15点から欲しいものを選ぶ">
        2026年の公演に並んだ15点が、値段つきのリストになっています。「欲しい」を付けると合計がその場で出るので、ソウルや東京ドームの発表が来たとき、すぐに見比べられます。
      </ListCta>

      <Tldr
        items={[
          <>
            2027年公演のグッズは<strong>まだ発表されていません</strong>。この記事の15点は2026年公演のラインナップ
          </>,
          <>
            日本公演の13点は1つずつで <strong>{yen(JAPAN)}</strong>。海外公演のデザイン2点を足すと {yen(TOTAL)}
          </>,
          <>
            日本の当日販売は<strong>その日のチケットを持つ人だけ</strong>。ほとんどの商品が<strong>1人1点まで</strong>
          </>,
        ]}
      />

      <Toc items={TOC} />

      <H2 id="status" num={1}>
        2027年のグッズは発表された？
      </H2>
      <p>
        いいえ。ソウル、東京ドーム追加公演、バンコクのどれも、<strong>商品・価格・販売時間は12/27の時点で見つかりませんでした</strong>。同じものが並ぶとは限りません。
      </p>
      <p>
        それでも2026年の価格は、予算を決める手がかりになります。国内の公式ストアでは、ツアーグッズ13点がすべて売り切れの表示です。発表が来てから迷わないように、先に欲しい順を決めておくと安心です。
      </p>
      <SumRows
        rows={[
          { label: "日本公演で売られた13点", note: "福岡・大阪・東京", value: JAPAN },
          { label: "海外公演のデザイン2点", note: "Flame Tee／Photo Tee（参考価格）", value: OVERSEAS_SUM },
          { label: "全15点を1つずつ", value: TOTAL, strong: true },
        ]}
      />
      <Card kind="memo" label="Flame Tee と Photo Tee の6,000円は、参考の数字です">
        <p>
          この2点は日本公演の販売リストになく、公式の円価格を見つけられませんでした。台湾・高雄公演では、ファンの記録によると1枚 NT$1,300。ソウルで販売されるか、いくらになるかは未発表です。
        </p>
      </Card>

      <H2 id="course" num={2}>
        1万円・3万円・全点コース
      </H2>
      <Course
        label="1万円コース"
        title="着て、拭いて、ぶら下げる"
        items={items}
        lines={[{ name: "Prema World Tour Tee", note: "2色から1枚" }, { name: "Face Towel" }, { name: "Karabiner", note: "3色から1つ" }]}
      >
        ツアー名の入ったTeeに、使い道の多い2点を。カラビナはふだんのバッグにも付けられるので、公演が終わっても毎日会えます。
      </Course>
      <Course
        label="3万円コース"
        title="フーディーまで着て、まるごと風になる"
        items={items}
        lines={[
          { name: "Kaze's Eye Hoodie", note: "2色から1着" },
          { name: "Tie-Dye Tee", note: "2色から1枚" },
          { name: "Prema World Tour Tee", note: "2色から1枚" },
          { name: "Prema Laundry Bag", note: "2色から1つ" },
          { name: "Face Towel" },
          { name: "Karabiner", note: "3色から1つ" },
          { name: CHARM, note: "1回・ランダム" },
        ]}
      >
        着るものを中心に7点。Laundry Bag は、遠征先で着替えをまとめるのにも向いています。
      </Course>
      <h3>1月のソウルに着ていくなら</h3>
      <SumRows rows={[...WARM.map((name) => ({ label: name, value: p(name) })), { label: "あったか3点", value: WARM.reduce((a, n) => a + p(n), 0), strong: true }]} />
      <p>すでに持っている人は、この3点がそのまま冬の遠征服になります。会場にはクロークがないと案内されているので、かさばる上着より重ね着が動きやすいはずです。</p>

      <ListCta href={LIST_URL} campaign={SLUG} placement="inline" title="欲も、合計も、いったん見つめてみる" button="1万円と3万円で組みくらべる">
        フーディーを外してTeeを2枚にするか、ニットバッグを足すか。チェックを付け外しすると合計が変わります。答えが出るまで、何度でもどうぞ。
      </ListCta>

      <H2 id="limit" num={3}>
        2026年の上限は1人62,200円だった
      </H2>
      <p>
        日本公演の当日販売は、色やサイズが違っても<strong>1商品につき1人1点まで</strong>でした。例外はチャームの3点と、マグネットの2点だけ。つまり、1人が1日で買える上限が決まります。
      </p>
      <SumRows
        rows={[
          { label: "13点を1つずつ", value: JAPAN },
          { label: "チャームをあと2点", value: p(CHARM) * 2 },
          { label: "ご当地マグネットをあと1点", value: p(MAGNET) },
          { label: "1人1日の上限", value: PER_PERSON, strong: true },
        ]}
      />
      <h3>全色そろえたい人の計算</h3>
      <SumRows
        rows={[
          ...PREMA_ITEMS.map((i) => ({ label: `${i.name} 全${i.colors}色`, value: p(i.name) * i.colors })),
          { label: "色ちがい8商品・17点", value: COLORS, strong: true },
        ]}
      />
      <p>同じ条件なら、全色は1日ではそろいません。2027年も1人1点とは限りませんが、<strong>「第1希望の色」を1つに決めておく</strong>と、レジの前で慌てずにすみます。</p>
      <Card kind="point" label="Teeのサイズは、身幅を見て選ぶ">
        <p>
          Prema World Tour Tee・Kaze&apos;s Hands Tee・Tie-Dye Tee は同じ寸法です。Sで身丈67・身幅55cm、Mで71・58cm、Lで75・61cm、XLで79・64cm。本人の着用サイズはXLでした。長袖の Hoodie Tee は身幅がSで50cmと、少し細めです。
        </p>
      </Card>

      <ArticleAd />

      <H2 id="charm" num={4}>
        ギャル風チャームは何回引く？
      </H2>
      <p>
        「Gyaru Kaze Charm?」は1つ{yen(p(CHARM))}のランダム商品で、絵柄は選べません。リストに登録された全6種が同じ確率で出るとすると、全部そろうまでに平均で約{charmDraws}回、{yen(charmDraws * p(CHARM))}かかる計算です。
      </p>
      <p>
        当日販売は1人3点までだったので、<strong>1日で6種をそろえることはできません</strong>。3つとも違う絵柄が出る確率は、約56%。「3つ引いて、出会えた子を連れて帰る」くらいが、いちばん楽しめそうです。
      </p>

      <H2 id="miss" num={5}>
        見逃しやすい順のチェック
      </H2>
      <DontMiss
        items={[
          { tag: "チケット必須", title: "グッズだけ買いに行くことはできない", text: "ツアー特設サイトには、会場でグッズを買えるのは当日のチケットを持つ人だけ、とあります。ソウルでの詳しい買い方は未発表です。" },
          { tag: "その街だけ", title: `ご当地マグネット（${yen(p(MAGNET))}）`, text: "2026年は福岡・大阪・東京の3種で、当日販売は会場ごとでした。ソウルやバンコクのマグネットが出るかは未発表。出たら、いちばん後回しにしにくい1つです。" },
          { tag: "1/11まで", title: "東京ドーム追加公演の最速先行", text: "抽選の受付は1/11(月)23:59まで。グッズを買うにもチケットが必要なので、先にこちらを。ソウル公演の2日後が締切です。" },
          { tag: "持込禁止", title: "ペンライトと応援グッズは使えない", text: "サイリウムや応援グッズ、音や光の出るものの持ち込みと使用は禁止、と案内されています。" },
        ]}
      />

      <H2 id="price" num={6}>
        全15点の価格表
      </H2>
      <PriceTable caption="藤井風 Prema World Tour グッズ（2026年公演のラインナップ）" items={items} groups={PRICE_GROUPS} />
      <p className="text-sm">
        日本公演の13点は<a href="https://fujiikaze.com/news-article/news261104/" target="_blank" rel="noopener noreferrer">公式の当日販売の案内</a>と一致を確認しました（2026年12月27日確認）。海外公演のデザイン2点は、共有リストに登録された参考価格です。
      </p>
      <h3>チェックして予算を出す</h3>
      <GoodsBudget items={items} listHref={LIST_URL} listLabel="選んだら Mochico に残す" campaign={SLUG} />

      <H2 id="day" num={7}>
        ソウル・東京・バンコクの動き方
      </H2>
      <h3>1/9(土) ソウル・高尺スカイドーム</h3>
      <ul>
        <li>16:30開場、18:00開演（日本との時差はありません）。主催は AEG Presents Asia</li>
        <li>グッズの商品、ウォンの価格、販売時間、受け取り方法は未発表</li>
        <li>クロークはなく、大きな荷物の持ち込みは控えるよう案内されています</li>
        <li>
          駅や荷物のことは <Link href="/blog/kr/gocheok-sky-dome-guide">高尺スカイドームのガイド（韓国語）</Link> にまとめています
        </li>
      </ul>
      <h3>4/14(水)・15(木) 東京ドーム</h3>
      <ul>
        <li>17:00開場、19:00開演。指定席は15,000円</li>
        <li>チケットの最速先行（抽選）は1/11(月)23:59まで</li>
        <li>追加公演のグッズと、整理券の有無は未発表</li>
      </ul>
      <TravelFrame slug={post.slug} />
      <h3>5/1(土) バンコク・National Stadium</h3>
      <ul>
        <li>現地時間17:00開場、19:00開演。主催は LIVE NATION TERO</li>
        <li>チケットの一般発売は、現地時間1/22(金)12:00から。グッズは未発表</li>
      </ul>
      <Card kind="memo" label="2026年の日本公演は、こう売られた">
        <p>
          販売開始直後は専用アプリ「Fujii Kaze Goods」の整理券制で、福岡では10:00から30分ごと。13:00以降は整理券なしで買えました。開演中の販売はなく、売り切れたら終了です。4月の東京ドームが同じ方法になるかは、公式の案内を待ちましょう。
        </p>
      </Card>
      <Checklist
        title="発表が来る前に"
        icon={<ShoppingBag size={18} strokeWidth={2} />}
        items={[
          { must: true, text: "色とサイズの第1希望を決める", why: "2026年は1人1点までだった" },
          { must: true, text: "その日のチケットを確認する", why: "ないとグッズを買えない" },
          { text: "公式サイトのお知らせを見る", why: "2026年は公演の10日前に当日販売の案内が出た" },
          { text: "小さくたためる袋を持つ", why: "クロークがない" },
        ]}
      />
      <Bubble>ソウルの発表が来たら、同じ商品かどうかをまずチェックだよ。</Bubble>

      <ListCta href={LIST_URL} campaign={SLUG} placement="footer" title="次の風が吹く前に、荷物を軽くしておく" button="風のグッズリストを開く">
        もう持っているものに印を付けておけば、2027年の会場で「これ、持ってたっけ」と迷いません。残ったものだけが、次に会いにいく理由になります。
      </ListCta>
      <MochicoNudge title="ツアーグッズの思い出、まとめて記録" campaign={SLUG}>
        <p>
          Mochico（モチコ）は、公演ごとにグッズを記録できる無料のツールです。チャームのダブりが気になる人は <Link href="/blog/random-goods-management">ランダムグッズの管理のコツ</Link> もどうぞ。韓国の友だちには <Link href="/blog/kr/fujii-kaze-prema-seoul-goods">韓国語版の記事</Link> もあります。
        </p>
      </MochicoNudge>

      <OfficialLinks
        items={[
          { href: "https://hehn.fujiikaze.com/pwt/", title: "Prema World Tour 特設サイト（日程・チケット）", icon: <Ticket size={18} strokeWidth={2} /> },
          { href: "https://fujiikaze.store.hehnrecords.com/", title: "Fujii Kaze Official Merch Store", icon: <Store size={18} strokeWidth={2} /> },
          { href: "https://fujiikaze.com/news-article/", title: "Fujii Kaze 公式サイトのお知らせ", icon: <Globe size={18} strokeWidth={2} /> },
        ]}
      />
      <Sources
        items={[
          { href: "https://fujiikaze.com/news-article/news261104/", label: "Fujii Kaze 公式「オフィシャルグッズ当日販売についてのご案内」（2026年12月27日確認）" },
          { href: "https://fujiikaze.com/news-article/news261221/", label: "Fujii Kaze 公式「ADDITIONAL DATES FOR PREMA WORLD TOUR」（2026年12月27日確認）" },
          { href: "https://hehn.fujiikaze.com/pwt/", label: "Prema World Tour 特設サイト（2026年12月27日確認）" },
          { href: "https://fujiikaze.store.hehnrecords.com/collections/new-item-1", label: "Fujii Kaze Official Merch Store（価格・サイズ、2026年12月27日確認）" },
          { href: "https://note.com/shirorinn/n/n063f6e6ddd81", label: "shiro（note）高雄公演のグッズの記録（台湾での価格の参考）" },
        ]}
      />
    </OshiArticleLayout>
  );
}
