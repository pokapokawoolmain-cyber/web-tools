import Link from "next/link";
import { ShoppingBag, Store } from "lucide-react";
import { getBlogPost } from "@/data/blog-posts";
import { mochicoArticleMeta } from "../_components/mochico/meta";
import { ArticleAd, Bubble, Card, Checklist, Facts, H2, MochicoNudge, OfficialLinks, OshiArticleLayout, Sources, Tldr, Toc, oshiStyles as s, type TocItem } from "../_components/oshi/OshiArticle";
import { GoodsBudget } from "../_components/oshi/LiveWidgets";
import { Course, DontMiss, HeroNumbers, ListCta, PriceTable, SumRows, expectedDraws, priceOf, sumItems, yen } from "../_components/oshi/GoodsFeature";
import { LIVE_LISTS } from "../_components/oshi/live-lists";
import d from "./dual.module.css";

const SLUG = "rou-sho-dual-edge-goods";
const post = getBlogPost(SLUG)!;
const list = LIVE_LISTS.rousho;
const items = list.items;
const LIST_URL = list.listUrl!;
const p = (name: string) => priceOf(items, name);
const sum = (names: string[]) => names.reduce((a, n) => a + p(n), 0);
const TOTAL = sumItems(items);

const CARD = "ランダムコレクションカード";
const BADGE = "ランダム缶バッジ";
const STAND = "アクリルスタンド";
const PARTS = "アクリルパーツ";
const POSTER = "ポスター";
const STICKER = "ステッカーセット";
const FILE = "ダイカットクリアファイル";
const BOOK = "コレクトブック";
const POUCH = "フラットポーチ";
const VANITY = "バニティバッグ";
const CHARM = "バッグチャーム";
const COSTUME = "にじぱぺコスチューム";
const MASCOT = "ぬいぐるみマスコット";

/** 衣装×ライバーで選ぶ4種の商品 */
const BY_OUTFIT = [STAND, POSTER, FILE, COSTUME];
/** ライバーだけで選ぶ2種の商品 */
const BY_LIVER = [PARTS, STICKER, BOOK, VANITY, CHARM, MASCOT];
const ONE_OUTFIT = sum(BY_OUTFIT);
/** 中身を選べる11点を、全種類1つずつ */
const ALL_KINDS = ONE_OUTFIT * 4 + p(POUCH) * 2 + sum(BY_LIVER) * 2;
/** 特典クリアカードの枚数（1会計で税込3,000円ごとに1枚、最大20枚） */
const bonus = (n: number) => Math.min(20, Math.floor(n / 3000));
const cardDraws = Math.round(expectedDraws(10));
const badgeDraws = Math.round(expectedDraws(8));

export const metadata = mochicoArticleMeta(post, [
  "Rou＆Sho Dual Edge グッズ",
  "小柳ロウ 星導ショウ グッズ",
  "小柳ロウ グッズ 2027",
  "星導ショウ グッズ 2027",
  "Dual Edge Wing ver. Mellow ver.",
  "にじさんじ グッズ 1月1日",
  "にじさんじ HMV 2027",
]);

const TOC: TocItem[] = [
  { id: "dual", label: "Wing ver. と Mellow ver.、どちらの2人を選ぶ？" },
  { id: "outfit", label: "衣装で選べるもの、推しで選べるもの" },
  { id: "price", label: "全13点の価格表" },
  { id: "course", label: "3,000円・1万円・両衣装コース" },
  { id: "random", label: "ランダム2点の引きどころ" },
  { id: "store", label: "公式ストアの特典・送料・発送" },
  { id: "hmv", label: "1/2からはHMVの店舗でも" },
];

export default function Page() {
  return (
    <OshiArticleLayout
      post={post}
      theme="rousho"
      heading={
        <>
          <span style={{ whiteSpace: "nowrap" }}>Rou＆Sho</span> <span style={{ whiteSpace: "nowrap" }}>「Dual Edge」</span> <mark style={{ whiteSpace: "nowrap" }}>グッズ13点</mark>の価格
        </>
      }
      heroLead={`羽をまとうWing ver.か、帽子とリボンのMellow ver.か。小柳ロウさんと星導ショウさんが、2つの衣装で元日に登場します。販売は2027年1月1日12:00から、にじさんじオフィシャルストアで。全13点を1つずつで${yen(TOTAL)}です。`}
      stickers={["1/1(金) 12:00〜", "2衣装×2人", "全13点", "HMVは1/2〜1/17"]}
      heroExtra={
        <HeroNumbers
          count={items.length}
          total={TOTAL}
          totalNote={`選べる11点を全種類そろえると ${yen(ALL_KINDS)}`}
          days={[
            { label: "公式ストアの販売開始まで", at: "2027-01-01T12:00:00+09:00", dateLabel: "1/1(金) 12:00" },
            { label: "送料無料キャンペーンの終了まで", at: "2027-01-09T23:59:00+09:00", dateLabel: "1/9(土) 23:59" },
            { label: "HMV店舗での販売終了まで", at: "2027-01-17T23:59:00+09:00", dateLabel: "1/17(日) 時間は店舗ごと" },
          ]}
        />
      }
      unofficialNote="この記事は、にじさんじ公式ニュースと、にじさんじオフィシャルストアの商品ページをもとに ToolBoxJP 編集部がまとめた非公式のガイドです。ANYCOLOR 株式会社とは関係ありません（2027年1月1日、販売開始前の時点）。"
    >
      <ListCta href={LIST_URL} campaign={SLUG} placement="intro" title="Wingか、Mellowか。カートの前に決めよう" button="13点のリストを開く">
        「欲しい」を押すだけで、合計金額がその場でわかります。推しと衣装の作戦会議にどうぞ。
      </ListCta>

      <Tldr
        items={[
          <>にじさんじオフィシャルストアで <strong>1/1(金) 12:00</strong> 販売開始。発送は<strong>2月上旬以降</strong></>,
          <>衣装を選べるのは13点のうち<strong>5点</strong>。ほかは、ライバーで選ぶ6点とランダム2点</>,
          <>1会計で税込3,000円ごとに<strong>クリアカード1枚</strong>。1万円以上の送料無料は<strong>1/9(土) 23:59まで</strong></>,
          <>HMVの店舗では <strong>1/2(土)〜1/17(日)</strong> に販売。一部の店舗と通販は対象外</>,
        ]}
      />

      <Toc items={TOC} />

      <H2 id="dual" num={1}>
        Wing ver. と Mellow ver.、どちらの2人を選ぶ？
      </H2>
      <p>「Dual Edge」の主役は、2つの衣装です。同じ2人でも、選ぶ衣装で棚の景色が変わります。</p>
      <div className={d.dual}>
        <section className={`${d.side} ${d.wing}`} aria-label="Wing ver.">
          <p className={d.name}>
            Wing <small>羽をまとう2人</small>
          </p>
          <dl>
            <dt>イラスト</dt>
            <dd>poppoさん、ELA2さん（原案 みつさん）</dd>
            <dt>にじぱぺの小柳ロウ</dt>
            <dd>トップス＋羽</dd>
            <dt>にじぱぺの星導ショウ</dt>
            <dd>トップス＋羽</dd>
          </dl>
        </section>
        <section className={`${d.side} ${d.mellow}`} aria-label="Mellow ver.">
          <p className={d.name}>
            Mellow <small>小物まで違う2人</small>
          </p>
          <dl>
            <dt>イラスト</dt>
            <dd>八橋はちさん</dd>
            <dt>にじぱぺの小柳ロウ</dt>
            <dd>トップス＋帽子</dd>
            <dt>にじぱぺの星導ショウ</dt>
            <dd>トップス＋リボン＋ステッカーシート</dd>
          </dl>
        </section>
      </div>
      <p>
        違いがいちばんはっきり出るのは、<strong>{COSTUME}</strong>です。Wing ver.は2人とも羽つき。Mellow ver.は、小柳ロウさんが帽子、星導ショウさんがリボンと、付属品まで分かれます。ミニキャラのイラストは丸千代さんです。
      </p>
      <Bubble>にじぱぺコスチュームは衣装だけの商品だよ。着せる「にじぱぺっと」本体は別売りだから、先に手元を確認してね。</Bubble>

      <H2 id="outfit" num={2}>
        衣装で選べるもの、推しで選べるもの
      </H2>
      <p>「Wing ver.でそろえたい」と思っても、全部が衣装別ではありません。選び方は4つに分かれます。</p>
      <Facts
        items={[
          { label: "衣装×ライバー（全4種）", children: <>{BY_OUTFIT.join("、")}</> },
          { label: "衣装だけ（全2種）", children: <>{POUCH}（Wing ver.／Mellow ver.）</> },
          { label: "ライバーだけ（全2種）", children: <>{BY_LIVER.join("、")}</> },
          { label: "選べない（ランダム）", children: <>{CARD}、{BADGE}</> },
        ]}
      />
      <SumRows
        rows={[
          { label: "推し1人・1衣装", note: "衣装×ライバーで選ぶ4点", value: ONE_OUTFIT },
          { label: "推し1人・両衣装", note: "上の4点をWingとMellowで", value: ONE_OUTFIT * 2 },
          { label: "2人・1衣装", note: "4点を2人分＋同じ衣装のフラットポーチ", value: ONE_OUTFIT * 2 + p(POUCH) },
          { label: "推し1人のライバー別6点", note: "衣装の指定なし", value: sum(BY_LIVER) },
          { label: "選べる11点を全種類", note: "ランダム2点は含まない", value: ALL_KINDS, strong: true },
        ]}
      />

      <H2 id="price" num={3}>
        全13点の価格表
      </H2>
      <PriceTable
        caption="Rou＆Sho - Dual Edge -"
        items={items}
        groups={[
          {
            title: "衣装×ライバーで選ぶ（全4種）",
            rows: [
              { name: STAND, note: "本体 約117×152mm以内" },
              { name: POSTER, note: "約364×515mm" },
              { name: FILE, note: "約330×220mm" },
              { name: COSTUME, note: "本体は別売り" },
            ],
          },
          { title: "衣装で選ぶ（全2種）", rows: [{ name: POUCH, note: "約150×190×20mm（持ち手を除く）" }] },
          {
            title: "ライバーで選ぶ（全2種）",
            rows: [
              { name: PARTS, note: "約125×90mm" },
              { name: STICKER, note: "8枚入り・ジッパーケースつき" },
              { name: BOOK, note: "透明リフィル20枚入り" },
              { name: VANITY, note: "約200×130×110mm・メッセージカードつき" },
              { name: CHARM, note: "全長 約350mm・メッセージカードつき" },
              { name: MASCOT, note: "約120×110×60mm" },
            ],
          },
          { title: "ランダム", rows: [{ name: CARD, note: "全10種・約54×86mm" }, { name: BADGE, note: "全8種・直径 約56mm" }] },
        ]}
      />
      <p className={s.tableNote}>
        価格はすべて税込で、公式ニュースとオフィシャルストアで確認しました（2027年1月1日）。1会計で買える数は、ランダム2点が各40点まで、ほかの商品は同一商品につき5点までです。
      </p>
      <h3>チェックして予算を出す</h3>
      <GoodsBudget items={items} listHref={LIST_URL} listLabel="選んだら Mochico に残す" campaign={SLUG} />

      <ArticleAd />

      <H2 id="course" num={4}>
        3,000円・1万円・両衣装コース
      </H2>
      <p>区切りになる金額は2つ。クリアカードがつく<strong>3,000円</strong>と、1/9まで送料が無料になる<strong>1万円</strong>です。</p>
      <Course label="3,000円コース" title="飾るなら、この2点" items={items} lines={[{ name: STAND, note: "好きな衣装の推し" }, { name: FILE, note: "もう片方の衣装" }]}>
        2点で両方の衣装がそろいます。特典のクリアカードは{bonus(sum([STAND, FILE]))}枚の計算です。
      </Course>
      <Course
        label="1万円コース"
        title="推し1人を、1つの衣装で染める"
        items={items}
        lines={[{ name: STAND }, { name: POSTER }, { name: FILE }, { name: COSTUME }, { name: POUCH, note: "同じ衣装で" }]}
      >
        クリアカード{bonus(ONE_OUTFIT + p(POUCH))}枚の計算で、送料無料の1万円も超えます。Wing ver.でもMellow ver.でも同じ金額です。
      </Course>
      <Course
        label="両衣装コース"
        title="推し1人のWingとMellowを、全部"
        items={items}
        lines={[
          { name: STAND, qty: 2 },
          { name: POSTER, qty: 2 },
          { name: FILE, qty: 2 },
          { name: COSTUME, qty: 2 },
          { name: POUCH, qty: 2 },
        ]}
      >
        衣装を選べる5点を、2衣装とも。クリアカードは{bonus((ONE_OUTFIT + p(POUCH)) * 2)}枚の計算です。
      </Course>
      <p>
        全13点を1つずつ買うと{yen(TOTAL)}で、クリアカードは{bonus(TOTAL)}枚。あと{yen(30000 - TOTAL)}で3万円に届くので、カードを1枚足すと<strong>{bonus(TOTAL + p(CARD))}枚</strong>になります。
      </p>
      <p className={s.tableNote}>特典の枚数と送料は、すべて1回の会計で買えた場合の計算です。</p>

      <H2 id="random" num={5}>
        ランダム2点の引きどころ
      </H2>
      <p>
        カードは全10種、缶バッジは全8種で、どちらも絵柄を選べません。どれも同じ確率で出ると仮定すると、全種がそろうまでの平均は次の数です。
      </p>
      <SumRows
        rows={[
          { label: `カード全10種（平均 約${cardDraws}枚）`, note: "重複なしなら10枚で3,500円", value: p(CARD) * cardDraws },
          { label: `缶バッジ全8種（平均 約${badgeDraws}個）`, note: "重複なしなら8個で5,280円", value: p(BADGE) * badgeDraws },
        ]}
      />
      <p>
        推しの1種がほしいだけなら、枚数を先に決めておくのがおすすめです。絵柄ごとの内訳（衣装や2人の割合）は、公式ニュースと商品ページに書かれていません。
      </p>

      <H2 id="store" num={6}>
        公式ストアの特典・送料・発送
      </H2>
      <Facts
        items={[
          { label: "購入特典", children: <>「Rou＆Sho - Dual Edge -」の商品を<strong>1会計で税込3,000円買うごと</strong>に、特典ダイカットクリアカードが1枚。全4種ランダムで、1会計20枚まで。なくなり次第終了</> },
          { label: "送料", children: <>1配送682円。「#新春にじさんじ2027」のタグがついた商品を税込1万円以上買うと無料（1/1 12:00〜1/9 23:59）。Dual Edgeの13点には、このタグがついています</> },
          { label: "年賀状", children: <>同じタグの商品を買うと、1会計につき「年賀状 2枚セット」が1つ。なくなり次第終了</> },
          { label: "発送", children: <>2027年2月上旬以降。倉庫の状況で前後することがあります</> },
          { label: "販売の終了日", children: <>公式ニュースに書かれていません。再販の可能性があると案内されています</> },
        ]}
      />
      <Card kind="info" label="まとめ買いの前に、カートを確認">
        <p>
          商品ページには「本商品以外の商品とは同梱不可」という注意書きがあります。Dual Edge の商品どうしを1回の会計にまとめられるかは、カートで確かめてください。ほかの新春グッズとは、会計が分かれる可能性があります。
        </p>
      </Card>

      <H2 id="hmv" num={7}>
        1/2からはHMVの店舗でも
      </H2>
      <p>
        <strong>2027年1月2日(土)〜17日(日)</strong>は、全国のHMV店舗とHMV&amp;BOOKS店舗でも販売されます。発送を待たずに、店頭で選べるチャンスです。
      </p>
      <Facts
        items={[
          { label: "対象外", children: <>HMV SPOT 有明ガーデン、HMV&amp;BOOKS SPOT 伊丹空港、HMV record shop、HMV&amp;BOOKS online</> },
          { label: "2人に会える店", children: <><strong>HMV阪急西宮ガーデンズ</strong>。POP UP SHOPに、Mellow ver.の2人の等身大スタンディパネルが登場</> },
          { label: "HMV限定の特典", children: <>ステッカー（全10種ランダム）。にじめんの記事によると、にじさんじ関連グッズを税込2,200円買うごとに1枚で、なくなり次第終了</> },
          { label: "1/2・1/3の入場", children: <>にじめんの記事によると、POP UP SHOPの3店（渋谷・博多・阪急西宮）は、LivePocketの電子整理券が必要な時間帯があります</> },
        ]}
      />
      <p>店舗ごとの在庫と、13点すべてが並ぶかどうかは確認できていません。公式ストアのクリアカードとHMVのステッカーは、別の特典です。</p>

      <DontMiss
        items={[
          { tag: "1/1", title: "正午に販売スタート", text: "特典のクリアカードと年賀状は数に限りがあります。買うものは、先に決めておくと安心です。" },
          { tag: "1/9", title: "1万円以上の送料無料は23:59まで", text: "超えそうな人は、日付が変わる前に会計を終わらせてください。" },
          { tag: "1/17", title: "HMVの販売はこの日まで", text: "西宮のパネルが目当てなら、出かける前にHMVの案内で営業時間を確認してください。" },
        ]}
      />
      <Checklist
        title="注文を確定する前の確認"
        icon={<ShoppingBag size={18} strokeWidth={2} />}
        items={[
          { must: true, text: "Wing ver.か、Mellow ver.か", why: "衣装を選べるのは5点" },
          { must: true, text: "小柳ロウさんか、星導ショウさんか", why: "注文後のキャンセル・変更はできない" },
          { must: true, text: "2月上旬以降に受け取れる住所" },
          { text: "クリアカードの3,000円と、送料無料の1万円の区切り" },
          { text: "にじぱぺっと本体を持っているか", why: "コスチュームは衣装だけ" },
        ]}
      />

      <ListCta href={LIST_URL} campaign={SLUG} placement="footer" title="届くのは2月。何を頼んだか、覚えていられる？" button="Dual Edgeのリストで記録する">
        公式ストアで頼んだものとHMVで買ったものを、同じリストで管理できます。届いたら「持ってる」を押すだけ。
      </ListCta>
      <MochicoNudge title="にじさんじのグッズを、まとめて管理" campaign={SLUG}>
        <p>
          Mochico（モチコ）は、イベントごとにグッズを記録できる無料のツールです。<Link href="/blog/voltaction-evolve-goods">VOLTACTION「EVOLVE」のグッズ</Link>と<Link href="/blog/rof-mao-3rd-live-tri-all-in-goods">ROF-MAO 3rd LIVEのグッズ</Link>の記事もどうぞ。
        </p>
      </MochicoNudge>

      <OfficialLinks
        items={[
          { href: "https://shop.nijisanji.jp/TAG_1044", title: "にじさんじオフィシャルストア（Dual Edge）", icon: <ShoppingBag size={18} strokeWidth={2} /> },
          { href: "https://www.hmv.co.jp/news/article/261208116/", title: "HMVのフェア・POP UP SHOPの案内", icon: <Store size={18} strokeWidth={2} /> },
        ]}
      />
      <Sources
        items={[
          { href: "https://www.nijisanji.jp/news/bjgmd_dl7-a", label: "にじさんじ公式ニュース（商品・価格・特典・発送・HMVの期間と対象外の店舗、2027年1月1日確認）" },
          { href: "https://shop.nijisanji.jp/TAG_1044", label: "にじさんじオフィシャルストア（種類の内訳・サイズ・購入制限・タグ・注意書き、2027年1月1日確認）" },
          { href: "https://www.nijisanji.jp/news/bmoqcsa_s", label: "にじさんじ公式ニュース（新春の送料無料キャンペーンと年賀状、2027年1月1日確認）" },
          { href: "https://shop.nijisanji.jp/guide.html", label: "にじさんじオフィシャルストア ご利用ガイド（送料・キャンセル、2027年1月1日確認）" },
          { href: "https://nijimen.kusuguru.co.jp/articles/693537", label: "にじめん（HMV限定ステッカーの条件・電子整理券、2027年1月1日確認）" },
        ]}
      />
    </OshiArticleLayout>
  );
}
