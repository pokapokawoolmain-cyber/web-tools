import Link from "next/link";
import { ShoppingBag, Sparkles, Store } from "lucide-react";
import { getBlogPost } from "@/data/blog-posts";
import { mochicoArticleMeta } from "../_components/mochico/meta";
import { ArticleAd, Bubble, Card, Checklist, H2, MochicoNudge, OfficialLinks, OshiArticleLayout, Sources, Tldr, Toc, type TocItem } from "../_components/oshi/OshiArticle";
import { GoodsBudget } from "../_components/oshi/LiveWidgets";
import { Course, DontMiss, HeroNumbers, ListCta, PriceTable, SumRows, expectedDraws, priceOf, sumItems, yen, type PriceGroup } from "../_components/oshi/GoodsFeature";
import { LIVE_LISTS } from "../_components/oshi/live-lists";

const SLUG = "rayearth-popup-yurakucho-2027-goods";
const post = getBlogPost(SLUG)!;
const list = LIVE_LISTS.rayearth;
const items = list.items;
const LIST_URL = list.listUrl!;
const p = (name: string) => priceOf(items, name);

export const metadata = mochicoArticleMeta(post, [
  "魔法騎士レイアース POP UP STORE",
  "レイアース ポップアップ 有楽町マルイ",
  "レイアース グッズ 価格",
  "レイアース 男装スーツ",
  "レイアース モコナ ぬいぐるみ",
  "レイアース OSMOスタンプ 会場限定",
  "SUKI PLACE6 レイアース",
  "レイアース ポップアップ 事後通販",
]);

const TOTAL = sumItems(items);
const BIG_MOKONA = "特大ぬいぐるみ モコナ";
const GRAPH = "キャラファイングラフ";
const ORDER = p(BIG_MOKONA) + p(GRAPH);
const KNIGHT_ITEMS = ["アロマオイル", "アクリルスタンド", "ハンドタオル", "ボールペン", "アクリルキーホルダー", "缶ミラー", "ガラスマグネット", "クリアファイル", "ダイカットステッカー"];
const KNIGHT = KNIGHT_ITEMS.reduce((a, n) => a + p(n), 0);
const RANDOM: { name: string; kinds: number; note?: string }[] = [
  { name: "トレーディング丸型缶バッジ", kinds: 8 },
  { name: "トレーディングアクリルカード", kinds: 8 },
  { name: "トレーディングミニ色紙", kinds: 8 },
  { name: "トレーディング相良刺繍バッジ", kinds: 4, note: "4種ともモコナ" },
];
const SETS = RANDOM.reduce((a, r) => a + p(r.name) * r.kinds, 0);
const MOKONA_ONLY = ["モコモコナポーチ", "ぬいぐるみキーホルダー モコナ", "ブランケット モコナ", BIG_MOKONA];
const MOKONA = MOKONA_ONLY.reduce((a, n) => a + p(n), 0);
const cards = (n: number) => Math.floor(n / 3000);
const cardDraws = Math.round(expectedDraws(10));

const TOC: TocItem[] = [
  { id: "limited", label: "ここだけ・受注だけの3点" },
  { id: "course", label: "1万円・3万円・全点コース" },
  { id: "bias", label: "推し1人分・4人分とモコナ沼" },
  { id: "random", label: "SETでもそろわないことがある" },
  { id: "miss", label: "見逃しやすい順のチェック" },
  { id: "price", label: "全26点の価格表" },
  { id: "day", label: "当日の動き方と事後通販" },
];

const FOUR = "全4種（光／海／風／モコナ）";
const PRICE_GROUPS: PriceGroup[] = [
  { title: FOUR, rows: KNIGHT_ITEMS.map((name) => ({ name })) },
  { title: "ランダム（1パックの価格）", rows: RANDOM.map((r) => ({ name: r.name, note: `全${r.kinds}種${r.note ? `・${r.note}` : ""}。SET ${yen(p(r.name) * r.kinds)}` })) },
  {
    title: "バッグ・ポーチ・雑貨",
    rows: [
      { name: "ミニバッグ" },
      { name: "トートバッグ" },
      { name: "マグカップ", note: "全2種" },
      { name: "舟形ポーチ", note: "全2種" },
      { name: "パスケース" },
      { name: "マグネット付き缶ケース（キャラメル入り）" },
      { name: "マグネット付き缶ケース（ケースのみ）" },
    ],
  },
  { title: "モコナだけのグッズ", rows: [{ name: "ブランケット モコナ" }, { name: "モコモコナポーチ" }, { name: "ぬいぐるみキーホルダー モコナ" }] },
  { title: "受注生産", rows: [{ name: GRAPH }, { name: BIG_MOKONA }] },
  { title: "会場限定", rows: [{ name: "OSMOスタンプ", note: "全8種（赤／黒）" }] },
];

export default function Page() {
  return (
    <OshiArticleLayout
      post={post}
      theme="rayearth"
      heading={
        <>
          レイアース POP UP STORE <mark style={{ whiteSpace: "nowrap" }}>グッズ全26点</mark>の価格と予算
        </>
      }
      heroLead="光が、海が、風が、男装スーツで有楽町に来る。モコナはシルクハットに蝶ネクタイ。1/15(金)からの17日間、全26点・66,196円の誘惑が待っています。推し1人分なら10,450円。大人になった今の財布で、あの頃の続きを。"
      stickers={["1/15〜1/31", "有楽町マルイ8階", "入場無料", "会場限定あり"]}
      heroExtra={
        <HeroNumbers
          count={items.length}
          total={TOTAL}
          totalNote={`受注生産の2点（${yen(ORDER)}）を除くと 24点・${yen(TOTAL - ORDER)}`}
          days={[
            { label: "開幕まで", at: "2027-01-15T11:00:00+09:00", dateLabel: "1/15(金) 11:00 から" },
            { label: "最終日まで", at: "2027-01-31T19:00:00+09:00", dateLabel: "1/31(日) 19:00 まで" },
          ]}
        />
      }
      unofficialNote="この記事は、TVアニメ『魔法騎士レイアース』公式サイトと、主催の LIBERTAS DREAM の特設ページをもとに、ToolBoxJP 編集部がまとめた非公式のガイドです。権利者・主催者とは関係ありません（2026年12月27日時点）。"
    >
      <ListCta href={LIST_URL} campaign={SLUG} placement="intro" title="伝説の……前に、予算を決める" button="26点から自分の一式を選ぶ">
        全26点が値段つきで並んだリストです。「欲しい」を付けると、自分の合計がその場で出ます。光を選ぶか、海か、風か。それともモコナを全部連れて帰るか。迷う時間も、ちゃんと楽しい。
      </ListCta>

      <Tldr
        items={[
          <>
            <strong>1/15(金)〜1/31(日)、11:00〜19:00</strong>。有楽町マルイ8階 SUKI PLACE6、入場無料
          </>,
          <>
            4人それぞれの種類がある9点で、推し1人分は <strong>{yen(KNIGHT)}</strong>、4人分で {yen(KNIGHT * 4)}
          </>,
          <>
            会場限定は<strong>OSMOスタンプ</strong>。ランダム商品は<strong>SETで買っても全種そろわないことがある</strong>
          </>,
        ]}
      />

      <Toc items={TOC} />

      <H2 id="limited" num={1}>
        ここだけ・受注だけの3点
      </H2>
      <p>26点の中に、ほかと扱いが違う商品が3つあります。先にここを押さえましょう。</p>
      <SumRows
        rows={[
          { label: "OSMOスタンプ", note: "会場限定。全8種（赤／黒）", value: p("OSMOスタンプ"), strong: true },
          { label: BIG_MOKONA, note: "受注生産", value: p(BIG_MOKONA) },
          { label: GRAPH, note: "受注生産。4人そろった1点", value: p(GRAPH) },
        ]}
      />
      <p>
        事後通販も案内されていますが、<strong>「会場限定」と書かれているのはOSMOスタンプだけ</strong>。迷ったら、まずこの1つです。受注生産の2点は、申し込みの方法やお届け時期、送料がまだ発表されていません。
      </p>

      <H2 id="course" num={2}>
        1万円・3万円・全点コース
      </H2>
      <Course
        label="1万円コース"
        title="推しの騎士を、毎日の持ちものに"
        items={items}
        lines={KNIGHT_ITEMS.filter((n) => n !== "ガラスマグネット").map((name) => ({ name, note: "推しの1種" }))}
      >
        推しの種類がある9点から、ガラスマグネット以外の8点。1回の会計で、特典のポストカードは{cards(9680)}枚です。会場限定のOSMOスタンプを入れるなら、アクリルキーホルダーと入れ替えて9,900円に。
      </Course>
      <Course
        label="3万円コース"
        title="推し1人分を全部＋モコナと暮らす"
        items={items}
        lines={[
          ...KNIGHT_ITEMS.map((name) => ({ name, note: "推しの1種" })),
          { name: "ブランケット モコナ" },
          { name: "トートバッグ", note: "4人のデザイン" },
          { name: "モコモコナポーチ" },
          { name: "マグカップ", note: "全2種から1つ" },
          { name: "ぬいぐるみキーホルダー モコナ" },
          { name: "パスケース" },
          { name: "OSMOスタンプ", note: "会場限定" },
          { name: "トレーディング丸型缶バッジ", note: "1パック・ランダム" },
        ]}
      >
        ポストカードは{cards(29810)}枚。あと190円で10枚目なので、丸型缶バッジを1パック足すと30,360円で届きます。
      </Course>
      <h3>全点コンプリート</h3>
      <SumRows
        rows={[
          { label: "受注生産を除く24点", value: TOTAL - ORDER },
          { label: "受注生産の2点", value: ORDER },
          { label: "全26点を1つずつ", note: "ランダムは1パック", value: TOTAL, strong: true },
        ]}
      />

      <ListCta href={LIST_URL} campaign={SLUG} placement="inline" title="ポストカード、あと何円で1枚増える？" button="3,000円の区切りを見ながら選ぶ">
        特典は1会計で3,000円ごとに1枚。チェックを付け外しすると合計が動くので、「あと少し」が見つけやすくなります。受注生産は後回しにして、当日持ち帰るものだけで組むこともできます。
      </ListCta>

      <H2 id="bias" num={3}>
        推し1人分・4人分とモコナ沼
      </H2>
      <p>獅堂光・龍咲海・鳳凰寺風・モコナの4種があるのは、この9点です。</p>
      <SumRows
        rows={[
          ...KNIGHT_ITEMS.map((name) => ({ label: name, value: p(name) })),
          { label: "推し1人分（9点）", value: KNIGHT, strong: true },
          { label: "光・海・風の3人分", value: KNIGHT * 3 },
          { label: "モコナも入れて4人分（36点）", value: KNIGHT * 4, strong: true },
        ]}
      />
      <h3>モコナが推しなら、話は別です</h3>
      <p>
        モコナには、ポーチ・ぬいぐるみキーホルダー・ブランケット・特大ぬいぐるみという専用の4点（{yen(MOKONA)}）があります。9点と合わせて <strong>{yen(KNIGHT + MOKONA)}</strong>。3人の誰よりも、いちばんお金がかかるのはモコナでした。
      </p>

      <ArticleAd />

      <H2 id="random" num={4}>
        SETでもそろわないことがある
      </H2>
      <p>
        ランダム商品は4つ。SETの値段は「種類の数×1パック」と同じです。でも、主催者のページには<strong>「1SETで全種が揃わない場合もあります」</strong>と書かれています。
      </p>
      <SumRows rows={[...RANDOM.map((r) => ({ label: `${r.name} SET`, note: `1パック ${yen(p(r.name))}・全${r.kinds}種${r.note ? `（${r.note}）` : ""}`, value: p(r.name) * r.kinds })), { label: "SETを1つずつ、4点", value: SETS, strong: true }]} />
      <p>「SETを買えばコンプリート」と考えて予算を組むと、足りなくなるかもしれません。推しの絵柄が決まっているなら、種類を選べる9点を先に。ランダムは、最後のお楽しみに残しておくのがおすすめです。</p>
      <Card kind="memo" label="特典のポストカードには、シークレットが2種">
        <p>
          全10種のうち、絵柄が公開されているのは8種。残りの2種はシークレットです。全種そろえるには、どれも同じ確率だとしても平均で約{cardDraws}枚、{yen(cardDraws * 3000)}分の買い物が必要になる計算です。シークレットは、来てくれたらうれしい、くらいの気持ちで。
        </p>
      </Card>

      <H2 id="miss" num={5}>
        見逃しやすい順のチェック
      </H2>
      <DontMiss
        items={[
          { tag: "会場限定", title: `OSMOスタンプ（${yen(p("OSMOスタンプ"))}）`, text: "赤と黒があり、全8種。小さな商品なので、大きなぬいぐるみやバッグに目を奪われていると見落とします。" },
          { tag: "合算NG", title: "ポストカードは、1会計で3,000円ごと", text: "2回に分けたレシートは合算できません。絵柄も選べず、なくなり次第終了です。" },
          { tag: "似た2つ", title: "缶ケースは「キャラメル入り」と「ケースのみ」", text: <>キャラメル入りが {yen(p("マグネット付き缶ケース（キャラメル入り）"))}、ケースのみが {yen(p("マグネット付き缶ケース（ケースのみ）"))}。値段の差は306円です。</> },
          { tag: "19時まで", title: "マルイが開いていても、会場は19:00で終わる", text: "営業時間は11:00〜19:00で、施設の営業時間とは異なります。仕事帰りに寄るなら、時間に余裕をもって。" },
        ]}
      />

      <H2 id="price" num={6}>
        全26点の価格表
      </H2>
      <PriceTable caption="魔法騎士レイアース POP UP STORE「麗しの男装スーツ」グッズ" items={items} groups={PRICE_GROUPS} />
      <p className="text-sm">
        価格・種類・受注生産・会場限定の区別は、<a href="https://libertasdream.com/blogs/pickup/ld_lp_rayearth_popup" target="_blank" rel="noopener noreferrer">LIBERTAS DREAM の特設ページ</a>によるものです（2026年12月27日確認）。予告なく変更される場合があります。
      </p>
      <h3>チェックして予算を出す</h3>
      <GoodsBudget items={items} listHref={LIST_URL} listLabel="選んだら Mochico に残す" campaign={SLUG} />

      <H2 id="day" num={7}>
        当日の動き方と事後通販
      </H2>
      <ul>
        <li>予約はいりません。直接、<Link href="/blog/yurakucho-marui-8f-guide">有楽町マルイの8階</Link>へ</li>
        <li>混雑の状況により、入場規制や整理券の配布があります。最新の案内は公式X（@LD_POPUP）で</li>
        <li>JR有楽町駅は中央口へ。駅を出てから50mほどです。地下鉄の有楽町駅と銀座駅からも歩けます</li>
        <li>商品の数には限りがあり、売り切れることがあります</li>
      </ul>
      <Card kind="memo" label="まだ発表されていないこと">
        <p>
          <strong>購入個数の制限、支払い方法、事後通販の時期と対象商品</strong>は、12/27の時点で特設ページに記載がありませんでした。事後通販は、公式Xか特設ページで案内される予定です。
        </p>
      </Card>
      <Checklist
        title="有楽町へ行く前に"
        icon={<ShoppingBag size={18} strokeWidth={2} />}
        items={[
          { must: true, text: "当日の公式Xを見る", why: "整理券と完売の情報が出る" },
          { must: true, text: "OSMOスタンプの絵柄を決めておく", why: "26点で唯一の「会場限定」" },
          { text: "受注生産の2点を買うか決めておく", why: "合わせて25,300円。その場で決めるには大きい" },
          { text: "会計を1回にまとめる", why: "ポストカードの枚数が変わる" },
        ]}
      />
      <Bubble>17日間って、週末は3回だけ。最後の日曜は1/31だよ。</Bubble>

      <ListCta href={LIST_URL} campaign={SLUG} placement="footer" title="セフィーロへ旅立つ前の、持ちもの確認" button="レイアースのグッズリストを開く">
        会場で買うものと、事後通販を待つもの。リストで分けておけば、当日の8階で迷いません。買ったものに印を付けておくと、通販が始まったときに「あと何が足りない？」がすぐ分かります。
      </ListCta>
      <MochicoNudge title="POP UPの戦利品、まとめて記録" campaign={SLUG}>
        <p>
          Mochico（モチコ）は、イベントごとにグッズを記録できる無料のツールです。ランダムに悩む人は <Link href="/blog/random-goods-management">ランダムグッズの管理のコツ</Link>、ほかの会場も回る人は <Link href="/blog/chiikawa-9090-popup-2027-goods">9090×ちいかわのPOP UP</Link> の記事もどうぞ。
        </p>
      </MochicoNudge>

      <OfficialLinks
        items={[
          { href: "https://libertasdream.com/blogs/pickup/ld_lp_rayearth_popup", title: "特設ページ（全商品・特典・アクセス）", icon: <Store size={18} strokeWidth={2} /> },
          { href: "https://rayearth-anime.com/goods/348/", title: "TVアニメ公式サイトのお知らせ", icon: <Sparkles size={18} strokeWidth={2} /> },
        ]}
      />
      <Sources
        items={[
          { href: "https://libertasdream.com/blogs/pickup/ld_lp_rayearth_popup", label: "LIBERTAS DREAM「TVアニメ『魔法騎士レイアース』POP UP STORE」（2026年12月27日確認）" },
          { href: "https://rayearth-anime.com/goods/348/", label: "TVアニメ『魔法騎士レイアース』公式サイト「期間限定ポップアップストア開催決定！」（2026年12月27日確認）" },
        ]}
      />
    </OshiArticleLayout>
  );
}
