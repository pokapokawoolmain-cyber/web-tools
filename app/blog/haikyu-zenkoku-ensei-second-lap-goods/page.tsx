import Link from "next/link";
import { MapPin, ShoppingBag, TriangleAlert } from "lucide-react";
import { getBlogPost } from "@/data/blog-posts";
import { mochicoArticleMeta } from "../_components/mochico/meta";
import { ArticleAd, Bubble, Card, Checklist, H2, MochicoNudge, OfficialLinks, OshiArticleLayout, Sources, Timeline, Tldr, Toc, type TocItem } from "../_components/oshi/OshiArticle";
import { GoodsBudget } from "../_components/oshi/LiveWidgets";
import { Course, DontMiss, HeroNumbers, ListCta, PriceTable, SumRows, expectedDraws, priceOf, sumItems, yen, type PriceGroup } from "../_components/oshi/GoodsFeature";
import { LIVE_LISTS } from "../_components/oshi/live-lists";

const SLUG = "haikyu-zenkoku-ensei-second-lap-goods";
const post = getBlogPost(SLUG)!;
const list = LIVE_LISTS.haikyu;
const items = list.items;
const LIST_URL = list.listUrl!;
const p = (name: string) => priceOf(items, name);

export const metadata = mochicoArticleMeta(post, [
  "ハイキュー 全国遠征 POP UP STORE",
  "ハイキュー セカンドラップ グッズ 価格",
  "ハイキュー ポップアップ 香川",
  "ハイキュー ポップアップ 大分",
  "ハイキュー ポップアップ 鹿児島",
  "ハイキュー ポップアップ 和歌山",
  "ハイキュー グッズ BOX 値段",
  "飛び回れ ハイキュー 整理券",
]);

const TOTAL = sumItems(items);
const NEW_ITEMS = ["描き下ろしアクリルスタンド", "描き下ろしクリアファイル", "描き下ろしアクリルキーホルダー", "描き下ろしアクリルブロック"];
const PLAYER = NEW_ITEMS.reduce((a, n) => a + p(n), 0);
const LINK_STAND = "繋がるビジュアル アクリルスタンド";
// ランダム商品：名前と種類の数（BOXの値段は「種類の数×1回分」と同じ）
const RANDOM: { name: string; kinds: number }[] = [
  { name: "描き下ろしトレーディングアクリルブロックキーホルダー", kinds: 10 },
  { name: "描き下ろしトレーディングホロ加工缶バッジ", kinds: 10 },
  { name: "描き下ろしトレーディングクリアカード", kinds: 10 },
  { name: "繋がるビジュアル トレーディングホロ加工缶バッジA", kinds: 8 },
  { name: "繋がるビジュアル トレーディングホロ加工缶バッジB", kinds: 8 },
  { name: "繋がるビジュアル トレーディングクリアカードA", kinds: 8 },
  { name: "繋がるビジュアル トレーディングクリアカードB", kinds: 8 },
  { name: "ゴミ捨て場の決戦 烏野高校 トレーディングホロ加工缶バッジ", kinds: 9 },
  { name: "ゴミ捨て場の決戦 音駒高校 トレーディングホロ加工缶バッジ", kinds: 8 },
  { name: "ゴミ捨て場の決戦 烏野高校 トレーディングクリアカード", kinds: 9 },
  { name: "ゴミ捨て場の決戦 音駒高校 トレーディングクリアカード", kinds: 8 },
];
const BOX_TOTAL = RANDOM.reduce((a, r) => a + p(r.name) * r.kinds, 0);
const STAND_KINDS: [string, number][] = [
  ["描き下ろしアクリルスタンド", 10],
  ["2期ビジュアル アクリルスタンド", 26],
  ["3期ビジュアル アクリルスタンド", 5],
  ["4期ビジュアル アクリルスタンド", 6],
  [LINK_STAND, 16],
  ["ゴミ捨て場の決戦 アクリルスタンド", 17],
];
const STANDS = STAND_KINDS.reduce((a, [, k]) => a + k, 0);
const STANDS_YEN = STAND_KINDS.reduce((a, [n, k]) => a + p(n) * k, 0);
const draws10 = Math.round(expectedDraws(10));

const TOC: TocItem[] = [
  { id: "tour", label: "次はどこ？ 会場と日程" },
  { id: "course", label: "1万円・3万円・全点コース" },
  { id: "bias", label: "推し1人分・10人分の計算" },
  { id: "random", label: "ランダム11種のBOX価格" },
  { id: "miss", label: "見逃しやすい順のチェック" },
  { id: "price", label: "29点の価格表" },
  { id: "day", label: "整理券と当日の動き方" },
];

const box = (name: string) => {
  const r = RANDOM.find((x) => x.name === name)!;
  return { name, note: `ランダム全${r.kinds}種。BOX ${yen(p(name) * r.kinds)}` };
};
const PRICE_GROUPS: PriceGroup[] = [
  {
    title: "描き下ろし（10人）",
    rows: [
      { name: "描き下ろしアクリルスタンド", note: "キャラ別10種" },
      { name: "描き下ろしアクリルブロック", note: "キャラ別10種" },
      { name: "描き下ろしアクリルキーホルダー", note: "キャラ別10種" },
      { name: "描き下ろしクリアファイル", note: "キャラ別10種＋集合KV" },
      { name: "描き下ろしアクリルパネル 集合KV" },
      ...RANDOM.slice(0, 3).map((r) => box(r.name)),
    ],
  },
  {
    title: "繋がるビジュアル（16人）",
    rows: [{ name: LINK_STAND, note: "全16種" }, { name: "繋がるビジュアル アクリルパネル" }, ...RANDOM.slice(3, 7).map((r) => box(r.name))],
  },
  {
    title: "ゴミ捨て場の決戦",
    rows: [{ name: "ゴミ捨て場の決戦 アクリルスタンド", note: "全17種" }, ...RANDOM.slice(7).map((r) => box(r.name))],
  },
  {
    title: "2期・3期・4期ビジュアル、場面写",
    rows: [
      { name: "2期ビジュアル アクリルスタンド", note: "全26種" },
      { name: "3期ビジュアル アクリルスタンド", note: "全5種" },
      { name: "4期ビジュアル アクリルスタンド", note: "全6種" },
      { name: "場面写クリアファイル", note: "全5種" },
    ],
  },
  {
    title: "タオル・バッグ・雑貨",
    rows: [
      { name: "ネームフェイスタオル", note: "全19種" },
      { name: "スローガン ハンドタオル", note: "全10種" },
      { name: "全国遠征ロゴレジャートートバッグ" },
      { name: "アニマルマスコット巾着 集合" },
      { name: "洗濯ネット ミニキャラ" },
      { name: "スローガン アイコンモチーフ リングノート", note: "B5" },
    ],
  },
];

export default function Page() {
  return (
    <OshiArticleLayout
      post={post}
      theme="haikyu"
      heading={
        <>
          ハイキュー!! 全国遠征 <mark style={{ whiteSpace: "nowrap" }}>グッズ29点</mark>の価格と予算
        </>
      }
      heroLead={`アクリルスタンドだけで${STANDS}種。全部並べたら${yen(STANDS_YEN)}。47都道府県をめざす遠征の2周目は、棚の前で足が止まる物量です。価格がわかる29点を1つずつなら44,550円。香川・大分・鹿児島に来る前に、レギュラーを選んでおこう。`}
      stickers={["和歌山 〜1/11", "香川 1/15〜31", "大分 2/4〜23", "鹿児島 2/27〜3/14"]}
      heroExtra={
        <HeroNumbers
          count={items.length}
          countLabel="価格がわかるグッズ"
          total={TOTAL}
          totalNote={`ランダム11種のBOXを1つずつ買うと ${yen(BOX_TOTAL)}`}
          days={[
            { label: "和歌山の最終日まで", at: "2027-01-11T18:00:00+09:00", dateLabel: "1/11(月) 18:00 まで" },
            { label: "香川の開幕まで", at: "2027-01-15T00:00:00+09:00", dateLabel: "1/15(金) スタート" },
            { label: "大分の開幕まで", at: "2027-02-04T00:00:00+09:00", dateLabel: "2/4(木) スタート" },
            { label: "鹿児島の開幕まで", at: "2027-02-27T00:00:00+09:00", dateLabel: "2/27(土) スタート" },
            { label: "鹿児島の最終日まで", at: "2027-03-14T23:59:00+09:00", dateLabel: "3/14(日) まで" },
          ]}
        />
      }
      unofficialNote="この記事は、「飛び回れ！ハイキュー!!全国遠征POP UP STORE ～セカンドラップ～」公式サイトの情報をもとに、ToolBoxJP 編集部がまとめた非公式のガイドです。主催者とは関係ありません。公式サイトには価格の記載がないため、価格はアニメ情報サイト「にじめん」掲載の一覧と照合しました（2026年12月27日時点）。"
    >
      <ListCta href={LIST_URL} campaign={SLUG} placement="intro" title="全員は連れて帰れない。だからスタメンを決める" button="29点からスタメンを選ぶ">
        29点が値段つきで並んだリストです。「欲しい」を付けていくと、合計がその場で出ます。推しのアクスタを軸に、ランダムを何回引くか。コートに入る前に、作戦をまとめておけます。
      </ListCta>

      <Tldr
        items={[
          <>
            いまは和歌山（〜1/11）。次は<strong>香川 1/15(金)〜、大分 2/4(木)〜、鹿児島 2/27(土)〜</strong>
          </>,
          <>
            描き下ろしの推し1人分は4点で <strong>{yen(PLAYER)}</strong>。ランダムのBOXは {yen(3520)}〜{yen(14300)}
          </>,
          <>
            <strong>会場とその周辺でのグッズ交換は禁止</strong>。「現地で交換すればいい」は使えない
          </>,
        ]}
      />

      <Toc items={TOC} />

      <H2 id="tour" num={1}>
        次はどこ？ 会場と日程
      </H2>
      <Timeline
        items={[
          { date: "12/24(木)〜1/11(月)", text: <><strong>和歌山</strong>：イオンモール和歌山 3F イオンホール（10:00〜19:00、最終日は18:00まで）</> },
          { date: "1/15(金)〜1/31(日)", text: <><strong>香川</strong>：イオンモール綾川 1階フラワーコート</>, hot: true },
          { date: "2/4(木)〜2/23(火)", text: <><strong>大分</strong>：イオンパークプレイス大分店 サニーウォーク中央 特設会場</> },
          { date: "2/27(土)〜3/14(日)", text: <><strong>鹿児島</strong>：イオンモールKAGOSHIMA BAY 2F イオンホール</> },
        ]}
      />
      <p>
        香川・大分・鹿児島の営業時間は、公式サイトにまだ載っていません。埼玉・岩手・岐阜の3会場は終了しています。
      </p>
      <Card kind="memo" label="29点のほかに、新商品があります">
        <p>
          公式サイトのグッズページには、<strong>描き下ろしと繋がるビジュアルの「缶入りイラストカードセット」「ブリスタズキーホルダー」、描き下ろしの「アクリルステッカー」</strong>が NEW として載っています。価格の記載がないため、この記事の合計とリストには入れていません。わかり次第、追記します。
        </p>
      </Card>

      <H2 id="course" num={2}>
        1万円・3万円・全点コース
      </H2>
      <Course
        label="1万円コース"
        title="推し1人分＋ランダムを1回ずつ"
        items={items}
        lines={[
          ...NEW_ITEMS.map((name) => ({ name, note: "推しの1種" })),
          { name: RANDOM[0].name, note: "1回分" },
          { name: RANDOM[1].name, note: "1回分" },
          { name: RANDOM[2].name, note: "1回分" },
        ]}
      >
        描き下ろしの7種類をひと通り。残りの760円は、クリアカードをもう1枚引くか、帰りの飲み物代に。
      </Course>
      <Course
        label="3万円コース"
        title="推し1人分＋BOX2つ＋応援グッズ"
        items={items}
        lines={[
          ...NEW_ITEMS.map((name) => ({ name, note: "推しの1種" })),
          { name: RANDOM[1].name, note: "BOX 1つ分の金額", qty: 10 },
          { name: RANDOM[2].name, note: "BOX 1つ分の金額", qty: 10 },
          { name: LINK_STAND, note: "推しの1種（16人の中にいる場合）" },
          { name: "描き下ろしアクリルパネル 集合KV" },
          { name: "ネームフェイスタオル", note: "全19種から1枚" },
          { name: "全国遠征ロゴレジャートートバッグ", note: "持ち帰り用にも" },
        ]}
      >
        缶バッジとクリアカードを、箱で開ける楽しみつき。荷物の預かりも配送もないので、トートは最初に確保しておくと助かります。
      </Course>
      <h3>全点コンプリート</h3>
      <SumRows
        rows={[
          { label: "29点を1つずつ", note: "ランダムは1回分", value: TOTAL, strong: true },
          { label: "ランダム11種をBOXで1つずつ", value: BOX_TOTAL },
          { label: `アクリルスタンド全${STANDS}種`, value: STANDS_YEN },
        ]}
      />

      <ListCta href={LIST_URL} campaign={SLUG} placement="inline" title="ランダムに何回トスを上げるか" button="推しの分とランダムの配分を決める">
        推しの分を先に決めて、残った予算がランダムの回数。リストなら、アクスタを1つ外したときの合計もすぐ出ます。友だちにリンクを送れば、それぞれ自分のチェックを付けられます。
      </ListCta>

      <H2 id="bias" num={3}>
        推し1人分・10人分の計算
      </H2>
      <p>
        描き下ろしに登場するのは、<strong>日向翔陽・影山飛雄・黒尾鉄朗・孤爪研磨・木兎光太郎・赤葦京治・宮侑・宮治・星海光来・佐久早聖臣</strong>の10人です。
      </p>
      <SumRows
        rows={[
          ...NEW_ITEMS.map((name) => ({ label: name, value: p(name) })),
          { label: "推し1人分（4点）", value: PLAYER, strong: true },
          { label: "推しコンビ2人分", note: "たとえば日向と影山、宮侑と宮治", value: PLAYER * 2 },
          { label: "10人全員分（40点）", value: PLAYER * 10, strong: true },
        ]}
      />
      <p>
        及川徹、岩泉一、青根高伸、二口堅治、牛島若利、天童覚、昼神幸郎が推しの人は「繋がるビジュアル」へ。こちらは16人が登場し、アクリルスタンドは{yen(p(LINK_STAND))}です。
      </p>

      <ArticleAd />

      <H2 id="random" num={4}>
        ランダム11種のBOX価格
      </H2>
      <p>29点のうち11点がランダムです。BOXの値段は、どれも「種類の数×1回分」と同じ。バラで買うより安くなるわけではありません。</p>
      <SumRows rows={[...RANDOM.map((r) => ({ label: r.name.replace("トレーディング", ""), note: `1回 ${yen(p(r.name))}・全${r.kinds}種`, value: p(r.name) * r.kinds })), { label: "BOXを1つずつ、11箱", value: BOX_TOTAL, strong: true }]} />
      <p>
        描き下ろし缶バッジをバラで全10種そろえようとすると、平均で約{draws10}回、{yen(p(RANDOM[1].name) * draws10)}かかる計算です（どれも同じ確率で出ると仮定）。BOXなら{yen(p(RANDOM[1].name) * 10)}。ただし、<strong>「1箱で必ず全種そろう」という案内は公式サイトで見つけられませんでした</strong>。会場の表示を確かめてから選びましょう。
      </p>
      <Card kind="caution" label="繋がるビジュアルのAとBは、最初の画像が間違っていました">
        <p>
          公式サイトのお詫びによると、正しくは<strong>牛島若利・天童覚がA、黒尾鉄朗・孤爪研磨がB</strong>です。缶バッジもクリアカードも同じ。SNSに残っている古い画像を見て買うと、推しが入っていない箱を選んでしまいます。
        </p>
      </Card>

      <H2 id="miss" num={5}>
        見逃しやすい順のチェック
      </H2>
      <DontMiss
        items={[
          { tag: "禁止", title: "会場・周辺でのグッズ交換", text: "交換も売買も、施設の中とその周りでは固く断られています。ダブりの交換は、帰ってから友だち同士で。ランダム商品のサーチ行為も禁止です。" },
          { tag: "全員に必要", title: "整理券は、未就学児にも1枚", text: "整理券を配る日は、小さな子どもを含む全員分が必要です。1人1枚までなので、代表者がまとめて受け取ることはできません。" },
          { tag: "発売延期", title: "アクリルステッカー2種は、発売日が未定", text: "「デフォルメキャラ」（全11種）と「アニマルマスコット」（全12種）は発売が延期され、新しい日程は決まっていません。この記事の29点には含めていません。" },
          { tag: "お会計1回", title: "混雑時は、1人1会計まで", text: "整理券の対応中や入場制限中は、お会計が1人1回になります。買い忘れてもレジに戻れないので、リストを見ながら最後に確認を。" },
          { tag: "預かりなし", title: "取り置き・配送・荷物預かりはなし", text: "キャリーケースなど車輪つきの荷物は会場に持ち込めません。遠征の人は、駅などのロッカーに預けてから。" },
        ]}
      />

      <H2 id="price" num={6}>
        29点の価格表
      </H2>
      <PriceTable caption="ハイキュー!!全国遠征POP UP STORE セカンドラップ グッズ（価格がわかる分）" items={items} groups={PRICE_GROUPS} totalLabel="この29点の合計" />
      <p className="text-sm">
        商品名と種類は<a href="https://haikyu-zenkokuensei.com/goods" target="_blank" rel="noopener noreferrer">公式サイトのグッズページ</a>、価格は<a href="https://nijimen.kusuguru.co.jp/topics/676067" target="_blank" rel="noopener noreferrer">にじめんの一覧</a>と照合しました（2026年12月27日確認）。会場によって取り扱いや在庫が変わることがあります。
      </p>
      <h3>チェックして予算を出す</h3>
      <GoodsBudget items={items} listHref={LIST_URL} listLabel="選んだら Mochico に残す" campaign={SLUG} />

      <H2 id="day" num={7}>
        整理券と当日の動き方
      </H2>
      <ul>
        <li>混雑する日は、<strong>9:30ごろから</strong>整理券が配られることがあります。場所は公式Xで案内</li>
        <li>徹夜や早朝から並ぶのは禁止。小学生以下は、18歳以上の保護者と一緒に</li>
        <li>整理券があっても、欲しいものが買えるとは限りません。空いていればフリー入場になることも</li>
        <li>支払いは現金、クレジットカード、交通系ICなどの電子マネー。レジ袋は有料</li>
        <li>写真は撮れます。フラッシュ、自撮り棒、三脚は使えません</li>
      </ul>
      <Checklist
        title="遠征前日のチェック"
        icon={<ShoppingBag size={18} strokeWidth={2} />}
        items={[
          { must: true, text: "公式Xで、整理券と購入制限の案内を見る", why: "制限の数は、会期中にも変わることがある" },
          { must: true, text: "推しがAとBのどちらにいるか確かめる", why: "最初の画像に誤りがあった" },
          { text: "大きめのエコバッグを持つ", why: "荷物の預かりも配送もない" },
          { text: "ランダムに使う金額の上限を決める", why: "会場では交換できない" },
        ]}
      />
      <Bubble>「あと1回だけ」は、だいたい3回になる。上限を先に決めた人が、いちばん楽しく帰れるよ。</Bubble>

      <ListCta href={LIST_URL} campaign={SLUG} placement="footer" title="香川・大分・鹿児島へ。準備ができた人から強い" button="ハイキュー!!のグッズリストを開く">
        会場で交換できないから、ダブりを出さないことがいちばんの節約です。買ったものに印を付けておけば、「缶バッジはもう持ってる？」と迷いません。次の会場まで足を延ばす日にも、そのまま使えます。
      </ListCta>
      <MochicoNudge title="ダブりとうまく付き合う" campaign={SLUG}>
        <p>
          Mochico（モチコ）は、イベントごとにグッズを記録できる無料のツールです。<Link href="/blog/random-goods-management">ランダムグッズの管理のコツ</Link>や、<Link href="/blog/jump-festa-2027-goods">ジャンプフェスタ2027のグッズ</Link>の記事もどうぞ。
        </p>
      </MochicoNudge>

      <OfficialLinks
        items={[
          { href: "https://haikyu-zenkokuensei.com/", title: "公式サイト（日程・お詫びと訂正）", icon: <MapPin size={18} strokeWidth={2} /> },
          { href: "https://haikyu-zenkokuensei.com/goods", title: "グッズページ（新商品の画像も）", icon: <ShoppingBag size={18} strokeWidth={2} /> },
          { href: "https://haikyu-zenkokuensei.com/notice", title: "注意事項（整理券・支払い・持ち込み）", icon: <TriangleAlert size={18} strokeWidth={2} /> },
        ]}
      />
      <Sources
        items={[
          { href: "https://haikyu-zenkokuensei.com/", label: "「飛び回れ！ハイキュー!!全国遠征POP UP STORE ～セカンドラップ～」公式サイト（日程・グッズ・注意事項、2026年12月27日確認）" },
          { href: "https://nijimen.kusuguru.co.jp/topics/676067", label: "にじめん「香川会場が決定！」（グッズの価格・種類、2026年12月27日確認）" },
        ]}
      />
    </OshiArticleLayout>
  );
}
