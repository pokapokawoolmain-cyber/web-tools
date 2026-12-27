import Link from "next/link";
import { ShoppingBag, Store, Ticket } from "lucide-react";
import { getBlogPost } from "@/data/blog-posts";
import { mochicoArticleMeta } from "../_components/mochico/meta";
import { ArticleAd, Bubble, Card, Checklist, H2, MochicoNudge, OfficialLinks, OshiArticleLayout, Sources, Tldr, Toc, type TocItem } from "../_components/oshi/OshiArticle";
import { GoodsBudget } from "../_components/oshi/LiveWidgets";
import { Course, DontMiss, HeroNumbers, ListCta, PriceTable, SumRows, expectedDraws, priceOf, sumItems, yen, type PriceGroup } from "../_components/oshi/GoodsFeature";
import { LIVE_LISTS } from "../_components/oshi/live-lists";

const SLUG = "sutopuri-dear-you-fanmeeting-2027-goods";
const post = getBlogPost(SLUG)!;
const list = LIVE_LISTS.stpr;
const items = list.items;
const LIST_URL = list.listUrl!;
const p = (name: string) => priceOf(items, name);

export const metadata = mochicoArticleMeta(post, [
  "すとぷり グッズ 2027",
  "すとぷり Dear⇌You グッズ",
  "すとぷり ファンミーティング グッズ",
  "すとぷり グッズ 通販 いつまで",
  "すとぷり 缶バッジくじ",
  "すとぷり ペンライト 2027",
  "すとぷり ぬいぐるみキーホルダー",
  "STPR ONLINE STORE 送料",
]);

const SHIPPING = 880;
const PANEL = "2層アクリルパネル";
const BADGE = "すとぷり 缶バッジくじ";
const CARD = "すとぷり クリアカードくじ";
const CHARM = "すとぷり アクリルチャームくじ";
const FILE = "すとぷり クリアファイル";
const TEE = "すとぷり ロングスリーブTシャツ";
const LIGHT = "すとぷり アクリルペンライト";
const TILE = "すとぷり タイルシール";
const MEMBER_ITEMS = ["すとぷりあくきー", "すとぷり アクリルスタンド", "すとぷり フェイスタオル", "すとぷり ぬいぐるみキーホルダー"];
const KUJI: { name: string; kinds: number }[] = [
  { name: BADGE, kinds: 10 },
  { name: CARD, kinds: 10 },
  { name: CHARM, kinds: 8 },
];
const TOTAL = sumItems(items);
const NORMAL = TOTAL - p(PANEL);
const MEMBER = MEMBER_ITEMS.reduce((a, n) => a + p(n), 0);
const KUJI_MIN = KUJI.reduce((a, k) => a + p(k.name) * k.kinds, 0);
// 4人分・色ちがい・くじ全種（重複なしの最少）まで
const EVERY = MEMBER * 4 + p(FILE) * 2 + p(TEE) * 2 + p(LIGHT) + p(TILE) + p(PANEL) + KUJI_MIN;
const draws = (k: number) => Math.round(expectedDraws(k));

const TOC: TocItem[] = [
  { id: "deadline", label: "1/11 23:59までの注文ルール" },
  { id: "course", label: "送料込みの1万円・3万円コース" },
  { id: "bias", label: "推し1人分・4人分の計算" },
  { id: "kuji", label: "くじ3種は何回で全部そろう？" },
  { id: "miss", label: "見逃しやすい順のチェック" },
  { id: "price", label: "全12点の価格表" },
  { id: "day", label: "全国11都市の日程と会場販売" },
];

const FOUR = "全4種（るぅと／莉犬／ころん／ジェル）";
const PRICE_GROUPS: PriceGroup[] = [
  {
    title: "メンバー別（4種）",
    rows: [
      { name: MEMBER_ITEMS[0], note: `${FOUR}・5.3×7.9cm以内` },
      { name: MEMBER_ITEMS[1], note: `${FOUR}・全体 約12×14cm` },
      { name: MEMBER_ITEMS[2], note: FOUR },
      { name: MEMBER_ITEMS[3], note: FOUR },
    ],
  },
  { title: "くじ（1回分の価格）", rows: [{ name: BADGE, note: "全10種・約5.4cm。当たりは直筆サイン入り" }, { name: CARD, note: "全10種・約5.4×8.6cm。当たりは直筆サイン入り" }, { name: CHARM, note: "全8種" }] },
  {
    title: "みんなで使えるグッズ",
    rows: [
      { name: LIGHT, note: "4色に点灯・約20cm。単4電池3本" },
      { name: TEE, note: "Dark Gray／Vanilla White。フリーサイズ" },
      { name: FILE, note: "Type A／Type B" },
      { name: TILE },
    ],
  },
  { title: "すとふぁみ有料会員限定・受注生産", rows: [{ name: PANEL, note: "2027年4月上旬ごろから発送" }] },
];

const TOUR: [string, string, string][] = [
  ["2/13(土)", "静岡・富士市文化会館 ロゼシアター", "昼夜"],
  ["2/23(火・祝)", "広島・上野学園ホール", "昼夜"],
  ["2/28(日)", "香川・サンポートホール高松", "夜"],
  ["3/6(土)", "兵庫・神戸文化ホール", "昼夜"],
  ["3/7(日)", "愛知・Niterra日本特殊陶業市民会館", "昼夜"],
  ["3/28(日)", "宮城・東京エレクトロンホール宮城", "夜"],
  ["3/31(水)", "北海道・札幌市教育文化会館", "夜"],
  ["4/3(土)", "奈良・なら100年会館", "夜"],
  ["4/18(日)", "新潟・新潟県民会館", "夜"],
  ["4/29(木・祝)", "大分・iichikoグランシアタ", "夜"],
  ["5/3(月・祝)・4(火・祝)", "千葉・森のホール21", "両日とも昼夜"],
];

export default function Page() {
  return (
    <OshiArticleLayout
      post={post}
      theme="stpr"
      heading={
        <>
          すとぷり Dear⇌You <mark style={{ whiteSpace: "nowrap" }}>グッズ全12点</mark>の価格と予算
        </>
      }
      heroLead="郵便屋さんになった4人から、お届けものです。すとぷり FAN MEETING TOUR 2027「Dear⇌You」のグッズ通販は、1/11(月・祝) 23:59まで。全12点で22,800円、推し1人分なら7,400円。消印に間に合うように、カートの中身を決めよう。"
      stickers={["通販 1/11 23:59まで", "全国11都市18公演", "推し1人分 7,400円", "送料880円"]}
      heroExtra={
        <HeroNumbers
          count={items.length}
          total={TOTAL}
          totalNote={`会員限定のパネルを除く11点なら ${yen(NORMAL)}`}
          days={[
            { label: "通販の締切まで", at: "2027-01-11T23:59:00+09:00", dateLabel: "1/11(月・祝) 23:59 まで" },
            { label: "ツアー初日まで", at: "2027-02-13T14:00:00+09:00", dateLabel: "2/13(土) 静岡" },
            { label: "千葉公演まで", at: "2027-05-03T14:00:00+09:00", dateLabel: "5/3(月・祝) 森のホール21" },
          ]}
        />
      }
      unofficialNote="この記事は、STPR ONLINE STORE とツアー公式サイトの情報をもとに、ToolBoxJP 編集部がまとめた非公式のガイドです。運営会社・出演者とは関係ありません（2026年12月27日時点）。"
    >
      <ListCta href={LIST_URL} campaign={SLUG} placement="intro" title="4人に出す前に、下書きしておこう" button="12点から宛先を決める">
        全12点が値段つきで並んだリストです。「欲しい」を付けた分だけ合計が出るので、おこづかいの中で何を選ぶか、注文の前にゆっくり考えられます。
      </ListCta>

      <Tldr
        items={[
          <>
            <strong>通販は 1/11(月・祝) 23:59 まで</strong>。数に限りがあり、なくなり次第終了
          </>,
          <>
            メンバーを選べる4点で、推し1人分は <strong>{yen(MEMBER)}</strong>。送料は全国一律 {yen(SHIPPING)}
          </>,
          <>
            <strong>会員限定の2層アクリルパネルは、ほかのグッズと一緒に注文できない</strong>。送料も別にかかる
          </>,
        ]}
      />

      <Toc items={TOC} />

      <H2 id="deadline" num={1}>
        1/11 23:59までの注文ルール
      </H2>
      <p>売り場は STPR ONLINE STORE。1/15(金)ごろから順に届き、ツアーに間に合う予定です。注文の前に、4つだけ確認しておきましょう。</p>
      <ul>
        <li>
          <strong>STPR ID の登録が必要</strong>。最終日に慌てないよう、先に作っておくと安心です
        </li>
        <li>
          <strong>カートに入れただけでは確保されません</strong>。注文確認メールが届くか、注文履歴に表示されて確定です
        </li>
        <li>
          <strong>ツアーグッズだけで1つの注文にする</strong>。ストアのほかの商品とは、同時に注文できません
        </li>
        <li>
          <strong>送料は1回の注文ごとに{yen(SHIPPING)}</strong>。別々に注文した商品は、まとめて送ってもらえません
        </li>
      </ul>
      <SumRows
        rows={[
          { label: "11点を1つずつ", value: NORMAL },
          { label: "送料", value: SHIPPING },
          { label: "1回で注文した合計", value: NORMAL + SHIPPING, strong: true },
          { label: "パネルも別に注文すると", note: `${yen(p(PANEL))}＋送料${yen(SHIPPING)}`, value: TOTAL + SHIPPING * 2 },
        ]}
      />
      <Card kind="memo" label="コンビニで払うなら、期限と手数料に注意">
        <p>コンビニ決済は手数料が262円。注文した日の翌日から3日以内に払わないと、キャンセルになります。クレジットカード、QR決済、楽天ペイ、atone 翌月払いも使えます。</p>
      </Card>

      <H2 id="course" num={2}>
        送料込みの1万円・3万円コース
      </H2>
      <Course
        label="1万円コース"
        title="推しを、毎日のポストに"
        items={items}
        lines={[...MEMBER_ITEMS.map((name) => ({ name, note: "推しの1種" })), { name: TILE }, { name: CARD, note: "1回・ランダム" }]}
      >
        送料を入れても{yen(9000 + SHIPPING)}。すとふぁみ有料会員なら、特典のステッカーが1枚付きます。あと1,000円分足すと、2枚に増えます。
      </Course>
      <Course
        label="3万円コース"
        title="着て、光って、くじも引く"
        items={items}
        lines={[
          ...MEMBER_ITEMS.map((name) => ({ name, note: "推しの1種" })),
          { name: TEE, note: "2色から1枚" },
          { name: LIGHT },
          { name: FILE, note: "Type A と Type B", qty: 2 },
          { name: TILE },
          { name: BADGE, note: "10回", qty: 10 },
          { name: CARD, note: "5回", qty: 5 },
          { name: CHARM, note: "5回", qty: 5 },
        ]}
      >
        送料込みで{yen(28000 + SHIPPING)}。ステッカーは5枚です。くじを減らしてTシャツの色違いを足すなど、入れ替えも自由に。
      </Course>
      <h3>全点コンプリート</h3>
      <SumRows
        rows={[
          { label: "全12点を1つずつ", value: TOTAL, strong: true },
          { label: "4人分・色ちがい・くじ全種まで", note: "くじが1つもかぶらなかった場合", value: EVERY },
        ]}
      />

      <ListCta href={LIST_URL} campaign={SLUG} placement="inline" title="ステッカーがもう1枚。あと何円？" button="5,000円の区切りを見ながら選ぶ">
        会員特典は、1回の注文で5,000円ごとに1枚。チェックを付け外しすると合計が動くので、「あと少し」が見つかります。送料は対象の金額に入りません。
      </ListCta>

      <H2 id="bias" num={3}>
        推し1人分・4人分の計算
      </H2>
      <p>るぅと・莉犬・ころん・ジェルの中から、自分で選べるのはこの4点です。</p>
      <SumRows
        rows={[
          ...MEMBER_ITEMS.map((name) => ({ label: name, value: p(name) })),
          { label: "推し1人分（4点）", value: MEMBER, strong: true },
          { label: "推しが2人いる人", value: MEMBER * 2 },
          { label: "箱推しの4人分（16点）", value: MEMBER * 4, strong: true },
        ]}
      />
      <p>
        まず1つだけ選ぶなら、{yen(p(MEMBER_ITEMS[0]))}のあくきーか、飾って楽しい{yen(p(MEMBER_ITEMS[1]))}のアクリルスタンド。ペンライトは1本で青・赤・黄・オレンジの4色に光るので、箱推しでも<strong>1本で足ります</strong>。
      </p>

      <ArticleAd />

      <H2 id="kuji" num={4}>
        くじ3種は何回で全部そろう？
      </H2>
      <p>どの種類も同じ確率で出ると考えて、全種そろうまでの平均を計算しました。</p>
      <SumRows rows={KUJI.map((k) => ({ label: k.name, note: `全${k.kinds}種。平均で約${draws(k.kinds)}回`, value: draws(k.kinds) * p(k.name), strong: k.name === BADGE }))} />
      <p>
        1つもかぶらなければ、3種の合計は{yen(KUJI_MIN)}。でも現実は、その2〜3倍かかる計算です。<strong>「何回まで」を先に決めて、推しが来たら終わり</strong>くらいがちょうどよさそう。
      </p>
      <Card kind="point" label="直筆サインの当たりがあるのは、缶バッジとクリアカード">
        <p>アクリルチャームくじの説明には、当たりの記載がありません。サインを狙うなら上の2つから。当たる確率は公開されていないので、1回{yen(p(CARD))}のクリアカードで回数を増やすのも手です。</p>
      </Card>

      <H2 id="miss" num={5}>
        見逃しやすい順のチェック
      </H2>
      <DontMiss
        items={[
          { tag: "別の注文", title: `${PANEL}（${yen(p(PANEL))}）`, text: "すとふぁみ有料会員だけが買える受注生産品。ほかのツアーグッズと同じ注文にできないので、カートを分けます。発送は4月上旬ごろからで、2月・3月の公演には間に合いません。" },
          { tag: "会員特典", title: "ミニキャラのステッカーは、1回の注文で5,000円ごと", text: "全4種からランダム。2回に分けた注文は合算できません。数量限定で、なくなり次第終了です。月額会員も年額会員も対象です。" },
          { tag: "電池", title: "ペンライトの付属電池はテスト用", text: "本番では、新しい単4アルカリ乾電池3本に入れ替えるようすすめられています。充電式の電池には対応していません。" },
          { tag: "1/4まで", title: "プレミアム指定席へのアップグレード受付", text: "すとふぁみ最速先行で一般指定席に当選し、入金した人だけが対象。1/4(月)23:59までで、料金は9,900円と手数料です。" },
        ]}
      />

      <H2 id="price" num={6}>
        全12点の価格表
      </H2>
      <PriceTable caption="すとぷり FAN MEETING TOUR 2027「Dear⇌You」Official Goods" items={items} groups={PRICE_GROUPS} />
      <p className="text-sm">
        価格・種類・サイズは <a href="https://official-store.stpr.com/collections/stpr-fanmeeting-2027" target="_blank" rel="noopener noreferrer">STPR ONLINE STORE の商品ページ</a>によるものです（2026年12月27日確認）。ロングスリーブTシャツは身丈 約67・身幅 約56・袖丈 約58cmです。
      </p>
      <h3>チェックして予算を出す</h3>
      <GoodsBudget items={items} listHref={LIST_URL} listLabel="選んだら Mochico に残す" campaign={SLUG} />

      <H2 id="day" num={7}>
        全国11都市の日程と会場販売
      </H2>
      <ul>
        {TOUR.map(([d, v, t]) => (
          <li key={d}>
            <strong>{d}</strong> {v}（{t}）
          </li>
        ))}
      </ul>
      <p>昼公演は13:00開場・14:00開演、夜公演は17:00開場・18:00開演です。</p>
      <Card kind="memo" label="会場販売は「後日お知らせ」">
        <p>
          <strong>会場で売る商品、販売時間、整理券の有無、購入制限</strong>は、12/27の時点で発表されていません。通販の締切のほうが先に来るので、ペンライトやタオルなど公演で使うものは、通販で用意しておくと安心です。
        </p>
      </Card>
      <Checklist
        title="1/11までと、公演の日に"
        icon={<ShoppingBag size={18} strokeWidth={2} />}
        items={[
          { must: true, text: "STPR ID を作る", why: "ないと注文できない" },
          { must: true, text: "ツアーグッズを1回の注文にまとめる", why: "送料と会員特典の枚数が変わる" },
          { must: true, text: "会場には1人1台のスマホ（かタブレット）と身分証", why: "電子チケット。本人確認をする場合がある" },
          { text: "単4アルカリ乾電池を3本買う", why: "ペンライトの付属電池はテスト用" },
        ]}
      />
      <Bubble>おうちの人のカードを使うときは、送料880円も入れた合計を見せて相談しようね。</Bubble>

      <ListCta href={LIST_URL} campaign={SLUG} placement="footer" title="届いたら、返事のかわりにチェックを" button="Dear⇌Youのグッズリストを開く">
        1月に届くグッズと、4月に届くパネル。くじで来てくれた子も、まだ会えていない子も。リストに印を付けておけば、会場販売が始まったときに「あと何がほしい？」がすぐ分かります。
      </ListCta>
      <MochicoNudge title="くじの結果、まとめて記録" campaign={SLUG}>
        <p>
          Mochico（モチコ）は、イベントごとにグッズを記録できる無料のツールです。くじのダブりに悩む人は <Link href="/blog/random-goods-management">ランダムグッズの管理のコツ</Link> もどうぞ。
        </p>
      </MochicoNudge>

      <OfficialLinks
        items={[
          { href: "https://official-store.stpr.com/collections/stpr-fanmeeting-2027", title: "STPR ONLINE STORE（ツアーグッズ）", icon: <Store size={18} strokeWidth={2} /> },
          { href: "https://strawberryprince-fanmeeting2027.stpr.com/", title: "ツアー公式サイト（日程・チケット）", icon: <Ticket size={18} strokeWidth={2} /> },
        ]}
      />
      <Sources
        items={[
          { href: "https://official-store.stpr.com/collections/stpr-fanmeeting-2027", label: "STPR ONLINE STORE「すとぷり FAN MEETING TOUR 2027「Dear⇌You」Official Goods」（2026年12月27日確認）" },
          { href: "https://official-store.stpr.com/pages/guide", label: "STPR ONLINE STORE ご利用ガイド（送料・支払い、2026年12月27日確認）" },
          { href: "https://strawberryprince-fanmeeting2027.stpr.com/", label: "すとぷり FAN MEETING TOUR 2027「Dear⇌You」公式サイト（日程、2026年12月27日確認）" },
          { href: "https://strawberryprince-fanmeeting2027.stpr.com/tickets/", label: "同 チケットページ（アップグレード受付・本人確認、2026年12月27日確認）" },
        ]}
      />
    </OshiArticleLayout>
  );
}
