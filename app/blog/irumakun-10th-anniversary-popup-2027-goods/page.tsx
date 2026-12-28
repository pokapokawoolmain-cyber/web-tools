import Link from "next/link";
import { ShoppingBag, Sparkles, Store } from "lucide-react";
import { getBlogPost } from "@/data/blog-posts";
import { mochicoArticleMeta } from "../_components/mochico/meta";
import { ArticleAd, Bubble, Card, Checklist, H2, MochicoNudge, OfficialLinks, OshiArticleLayout, Sources, Tldr, Toc, type TocItem } from "../_components/oshi/OshiArticle";
import { GoodsBudget } from "../_components/oshi/LiveWidgets";
import { Course, DontMiss, HeroNumbers, ListCta, PriceTable, SumRows, expectedDraws, priceOf, sumItems, yen, type PriceGroup } from "../_components/oshi/GoodsFeature";
import { LIVE_LISTS } from "../_components/oshi/live-lists";

const SLUG = "irumakun-10th-anniversary-popup-2027-goods";
const post = getBlogPost(SLUG)!;
const list = LIVE_LISTS.irumakun;
const items = list.items;
const LIST_URL = list.listUrl!;
const p = (name: string) => priceOf(items, name);

export const metadata = mochicoArticleMeta(post, [
  "入間くん 10周年 POP UP SHOP",
  "魔入りました！入間くん グッズ 価格",
  "入間くん ポップアップ アニメイト 2027",
  "入間くん 10th Anniversary Collection",
  "ぴよぴよぬいぐるみキーホルダー ふわふわVer.",
  "入間くん アニメイト 整理券",
  "入間くん グッズ 通販 予約",
  "入間くん オペラ カルエゴ グッズ",
]);

const A = "10th Anniversary Collection ";
const STAND = `${A}アクリルスタンド`;
const KEY = `${A}アクリルキーホルダー`;
const FILE = `${A}クリアファイルセット`;
const BADGE = `${A}缶バッジコレクション`;
const CARD = `${A}カードセレクション`;
const PANEL = `${A}アクリルパネル`;
const PIYO = "ぴよぴよぬいぐるみキーホルダーふわふわVer.";
const POSTER = "B3布ポスター";
const TEE = "Tシャツ";
const SCENE_BADGE = "名場面缶バッジコレクション第2弾";
const SCENE_STICKER = "名場面ステッカーセレクション第2弾";
const TOTE = "コマアートトートバッグ";
const POUCH = "コマアートフラットポーチ";
const HAIR = "ヘアアクセサリーセット";
const TOTAL = sumItems(items);
const OSHI_ITEMS = [STAND, KEY, FILE, PIYO];
const OSHI = OSHI_ITEMS.reduce((a, n) => a + p(n), 0);
const RANDOM = [BADGE, CARD, SCENE_BADGE, SCENE_STICKER];
const BOXES = RANDOM.reduce((a, n) => a + p(n) * 10, 0);
const draws = Math.round(expectedDraws(10));
// 選べる絵柄を全部（ぬいぐるみは7体で計算）＋BOX4つ
const EVERY = (p(STAND) + p(KEY) + p(FILE)) * 5 + p(PIYO) * 7 + (p(POSTER) + p(TEE)) * 2 + p(PANEL) + p(TOTE) + p(POUCH) + p(HAIR) + BOXES;

const TOC: TocItem[] = [
  { id: "stock", label: "もう売り切れたもの・まだ予約できるもの" },
  { id: "course", label: "1万円・3万円・全点コース" },
  { id: "bias", label: "推し1人分・5人分の計算" },
  { id: "random", label: "ランダム4種とBOXの値段" },
  { id: "miss", label: "見逃しやすい順のチェック" },
  { id: "price", label: "全14点の価格表" },
  { id: "day", label: "初日の整理券と当日の動き方" },
];

const FIVE = "全5種（入間／アスモデウス／クララ／オペラ／カルエゴ）";
const PRICE_GROUPS: PriceGroup[] = [
  { title: "推しを選べるグッズ", rows: [{ name: STAND, note: FIVE }, { name: KEY, note: FIVE }, { name: FILE, note: `${FIVE}・2枚セット` }, { name: PIYO, note: "約14×14cm。種類は「6種」の表記と7体の画像" }] },
  { title: "ランダム（1パックの価格・全10種）", rows: RANDOM.map((name) => ({ name, note: `1BOX（10パック）${yen(p(name) * 10)}` })) },
  { title: "着る・飾る", rows: [{ name: TEE, note: "全2種（入間＆モフエゴ／入間）・フリーサイズ" }, { name: POSTER, note: "全2種（入間／入間軍）" }, { name: PANEL, note: "約14.4×19.8cm" }] },
  { title: "バッグ・雑貨", rows: [{ name: TOTE, note: "約40×36×12cm・A4が入る" }, { name: POUCH, note: "約23×17cm" }, { name: HAIR, note: "ヘアピンとヘアゴム" }] },
];

export default function Page() {
  return (
    <OshiArticleLayout
      post={post}
      theme="irumakun"
      heading={
        <>
          入間くん 10周年 POP UP <mark style={{ whiteSpace: "nowrap" }}>グッズ全14点</mark>の価格と予算
        </>
      }
      heroLead="開幕は2/27(土)。なのに、オペラ先輩のふわふわは、もう通販で売り切れています。連載10周年の POP UP SHOP はアニメイト新宿・梅田で16日間。全14点で25,740円、推し1人分なら6,490円。会場で買うか、いま予約するか。先に決めた悪魔が勝ちます。"
      stickers={["2/27〜3/14", "アニメイト新宿・梅田", "通販の予約 受付中", "初日はLINE整理券"]}
      heroExtra={
        <HeroNumbers
          count={items.length}
          total={TOTAL}
          totalNote={`推し1人分（4点）なら ${yen(OSHI)}`}
          days={[
            { label: "開幕まで", at: "2027-02-27T08:30:00+09:00", dateLabel: "2/27(土) 整理券は8:30から（新宿）" },
            { label: "最終日まで", at: "2027-03-14T00:00:00+09:00", dateLabel: "3/14(日) まで" },
          ]}
        />
      }
      unofficialNote="この記事は、アニメイトと秋田書店オンラインショップの公式ページをもとに、ToolBoxJP 編集部がまとめた非公式のガイドです。出版社・店舗とは関係ありません（2026年12月27日時点）。"
    >
      <ListCta href={LIST_URL} campaign={SLUG} placement="intro" title="粛に。まずは予算を決めよう" button="14点から推しの分を選ぶ">
        全14点が値段つきで並んだリストです。「欲しい」を付けると合計がその場で出ます。予約する分と会場で買う分を分けて考えたいときの、作戦メモにどうぞ。
      </ListCta>

      <Tldr
        items={[
          <>
            <strong>2/27(土)〜3/14(日)、アニメイト新宿と梅田</strong>。同じグッズの予約が通販で始まっている
          </>,
          <>
            入間・アスモデウス・クララ・オペラ・カルエゴなら、推し1人分は <strong>{yen(OSHI)}</strong>
          </>,
          <>
            <strong>ふわふわのぬいぐるみは、オペラ・カルエゴ・サリバン・バラムが2つの通販とも売り切れ</strong>（12/27確認）
          </>,
        ]}
      />

      <Toc items={TOC} />

      <H2 id="stock" num={1}>
        もう売り切れたもの・まだ予約できるもの
      </H2>
      <p>
        POP UP のグッズは、<strong>秋田書店オンラインショップとアニメイト通販でも予約を受け付けています</strong>。ただし、ぴよぴよぬいぐるみキーホルダーふわふわVer.は、早くも品薄です。
      </p>
      <h3>ぬいぐるみの予約状況（12/27の表示）</h3>
      <ul>
        <li>
          <strong>アスモデウス</strong>：秋田書店・アニメイトの両方で予約できる
        </li>
        <li>
          <strong>入間・クララ</strong>：秋田書店だけ予約できる（アニメイト通販は販売終了）
        </li>
        <li>
          <strong>オペラ・カルエゴ・サリバン・バラム</strong>：どちらの通販も売り切れ
        </li>
      </ul>
      <p>
        ぬいぐるみ以外の13点は、秋田書店の通販ですべて予約できました。在庫は変わるので、買う前にもう一度見てください。<strong>会場に並ぶ数や、通販の再販があるかは発表されていません</strong>。
      </p>
      <Card kind="point" label="通販で買うなら">
        <p>
          秋田書店オンラインショップの送料は1注文770円、お届けは2月下旬ごろから順次。1人5個まで（ランダム商品は50個まで）です。発売日が先のほかの商品と一緒に注文すると、いちばん遅い商品に合わせて届きます。
        </p>
      </Card>

      <H2 id="course" num={2}>
        1万円・3万円・全点コース
      </H2>
      <Course
        label="1万円コース"
        title="推しの4点と、小さなお楽しみ"
        items={items}
        lines={[...OSHI_ITEMS.map((name) => ({ name, note: "推しの1種" })), { name: POUCH }, { name: BADGE, note: "1パック・ランダム" }, { name: CARD, note: "1パック・ランダム" }, { name: SCENE_STICKER, note: "1パック・ランダム" }]}
      >
        ちょうど9,900円。秋田書店の通販なら特典ステッカーが3枚、アニメイトのフェアならポストカードが9枚の計算です。ぬいぐるみが売り切れていたら、布ポスター（{yen(p(POSTER))}）に替えても1万円以内です。通販で買うときは、このほかに送料がかかります（秋田書店は770円）。
      </Course>
      <Course
        label="3万円コース"
        title="部屋も服もバッグも、10周年"
        items={items}
        lines={[
          ...OSHI_ITEMS.map((name) => ({ name, note: "推しの1種" })),
          { name: PANEL },
          { name: TEE, note: "2種から1枚" },
          { name: TOTE },
          { name: POSTER, note: "2種から1枚" },
          { name: HAIR },
          { name: BADGE, note: "1BOX分", qty: 10 },
          { name: CARD, note: "5パック", qty: 5 },
          { name: SCENE_BADGE, note: "1パック・ランダム" },
          { name: SCENE_STICKER, note: "1パック・ランダム" },
        ]}
      >
        缶バッジは1BOX分の10パックで計算しました。トートはA4が入る大きさなので、帰り道の荷物入れにもなります。
      </Course>
      <h3>全点コンプリート</h3>
      <SumRows
        rows={[
          { label: "全14点を1つずつ", note: "ランダムは1パック", value: TOTAL, strong: true },
          { label: "選べる絵柄を全部＋BOX4つ", note: "ぬいぐるみは7体で計算", value: EVERY },
        ]}
      />

      <ListCta href={LIST_URL} campaign={SLUG} placement="inline" title="欲望に忠実に。ただし、上限つきで" button="1,100円の区切りを見ながら選ぶ">
        アニメイトのポストカードは1,100円ごと、秋田書店のステッカーは3,300円ごと。チェックを付け外しすると合計が動くので、「あと1点でもう1枚」が見つかります。
      </ListCta>

      <H2 id="bias" num={3}>
        推し1人分・5人分の計算
      </H2>
      <p>入間・アスモデウス・クララ・オペラ・カルエゴには、自分で選べるグッズが4点あります。</p>
      <SumRows
        rows={[
          ...OSHI_ITEMS.map((name) => ({ label: name.replace(A, ""), value: p(name) })),
          { label: "推し1人分（4点）", value: OSHI, strong: true },
          { label: "問題児3人分", note: "入間・アスモデウス・クララ", value: OSHI * 3 },
          { label: "5人全員分（20点）", value: OSHI * 5, strong: true },
        ]}
      />
      <h3>入間が推しなら、あと2点</h3>
      <p>
        布ポスター（{yen(p(POSTER))}）とTシャツ（{yen(p(TEE))}）にも、入間の絵柄があります。全部で <strong>{yen(OSHI + p(POSTER) + p(TEE))}</strong>。Tシャツは七つの大罪をモチーフにした絵柄で、身丈 約74・身幅 約55cmのフリーサイズです。
      </p>
      <h3>サリバン・バラムが推しなら</h3>
      <p>
        名前で選べるのは、ふわふわのぬいぐるみ（{yen(p(PIYO))}）だけ。その1つが2つの通販とも売り切れています。いまのところ会場が頼りなので、行ける人は早めの日を考えておきましょう。
      </p>

      <ArticleAd />

      <H2 id="random" num={4}>
        ランダム4種とBOXの値段
      </H2>
      <p>どれも全10種。BOXの値段は10パック分と同じで、割引はありません。</p>
      <SumRows rows={[...RANDOM.map((name) => ({ label: `${name.replace(A, "")} BOX`, note: `1パック ${yen(p(name))}`, value: p(name) * 10 })), { label: "BOXを1つずつ、4箱", value: BOXES, strong: true }]} />
      <p>
        10周年の缶バッジとカードは、5人が2種ずつ。1パックで推しに会える確率は<strong>5回に1回</strong>です（どれも同じ確率と仮定）。バラで10種を全部そろえるには、平均で約{draws}パック、缶バッジなら{yen(draws * p(BADGE))}かかる計算になります。
      </p>
      <Card kind="memo" label="「1BOXで全種そろう」とは書かれていません">
        <p>10種類で10パック入りなので期待したくなりますが、公式ページに中身の保証は見つかりませんでした。全種そろえたい人は、お店の表示か店員さんに確かめてから。</p>
      </Card>

      <H2 id="miss" num={5}>
        見逃しやすい順のチェック
      </H2>
      <DontMiss
        items={[
          { tag: "品薄", title: `ふわふわのぬいぐるみ（${yen(p(PIYO))}）`, text: "予約の段階で、7体のうち4体が2つの通販とも売り切れ。入間・アスモデウス・クララが推しなら、残っているうちに決めるのが安心です。" },
          { tag: "店で違う特典", title: "アニメイトはポストカード、秋田書店はステッカー", text: "アニメイトはグッズ1,100円ごと・書籍1点ごとにポストカード（全5種）。秋田書店の通販は3,300円ごとにステッカー（全5種）。どちらも絵柄は選べず、なくなり次第終了です。" },
          { tag: "予約もOK", title: "秋田書店の特典は、先に予約した人にも付く", text: "フェア期間中に発売予定の対象商品を予約済みなら対象です。2/27まで待つ必要はありません。" },
          { tag: "2/27だけ", title: "初日はLINEの入場整理券が必要", text: "先着順で、枠が埋まると受付終了。商品の購入を約束するものではありません。" },
        ]}
      />

      <H2 id="price" num={6}>
        全14点の価格表
      </H2>
      <PriceTable caption="魔入りました！入間くん 10th Anniversary Collection POP UP SHOP グッズ" items={items} groups={PRICE_GROUPS} />
      <p className="text-sm">
        価格と種類は<a href="https://www.animate.co.jp/onlyshop/55458/" target="_blank" rel="noopener noreferrer">アニメイトの告知ページ</a>、サイズは<a href="https://shop.akitashoten.co.jp/view/page/irumapopup2027" target="_blank" rel="noopener noreferrer">秋田書店オンラインショップ</a>の商品ページによるものです（2026年12月27日確認）。
      </p>
      <Card kind="memo" label="ぬいぐるみは6種？ 7種？">
        <p>アニメイトの告知は「6種」ですが、名前と画像は7体分あります。秋田書店の通販にも、7体それぞれの商品ページがありました。会場に7体とも並ぶかは、公式の案内を待ちましょう。</p>
      </Card>
      <h3>チェックして予算を出す</h3>
      <GoodsBudget items={items} listHref={LIST_URL} listLabel="選んだら Mochico に残す" campaign={SLUG} />

      <H2 id="day" num={7}>
        初日の整理券と当日の動き方
      </H2>
      <p>2/27(土)だけ、オンリーショップスペースに入るにはLINEアプリの整理券が必要です。</p>
      <ul>
        <li>
          <strong>アニメイト新宿</strong>：当日の8:30〜19:30に受付
        </li>
        <li>
          <strong>アニメイト梅田</strong>：当日の9:30〜20:30に受付
        </li>
        <li>1人1アカウントで1枚まで。取った本人だけが入れます</li>
        <li>番号順の入場で、時間は選べません。呼び出しはLINEの画面だけで確認できます</li>
        <li>整理券の画面は、入口とレジの両方で見せます。スマホの充電を忘れずに</li>
        <li>呼び出される前に、売り場の近くで待つことはできません</li>
      </ul>
      <Card kind="memo" label="まだ発表されていないこと">
        <p>
          <strong>2/28以降の入場方法と、会場での個数制限の数</strong>は、12/27の時点で記載がありませんでした。個数制限は「設ける場合がある」とだけ案内されています。
        </p>
      </Card>
      <Checklist
        title="開幕までにやること"
        icon={<ShoppingBag size={18} strokeWidth={2} />}
        items={[
          { must: true, text: "ぬいぐるみの在庫を2つの通販で見る", why: "入間とクララは秋田書店だけに残っていた" },
          { must: true, text: "初日に行くなら、LINEを入れておく", why: "整理券がLINEアプリ専用" },
          { text: "予約と会場の分担を決める", why: "二重に買うのを防ぐ" },
          { text: "会計をまとめる", why: "特典の枚数が変わる" },
        ]}
      />
      <Bubble>予約したものには、その日のうちに印を付けよう。2か月後の自分は、きっと忘れてるよ。</Bubble>

      <ListCta href={LIST_URL} campaign={SLUG} placement="footer" title="放課後の作戦会議は、このリストで" button="入間くんのグッズリストを開く">
        予約したもの、会場で買うもの、まだ迷っているもの。友だちにリンクを送れば、それぞれ自分のチェックを付けられます。新宿組と梅田組の分担にもどうぞ。
      </ListCta>
      <MochicoNudge title="予約したグッズ、忘れないうちに記録" campaign={SLUG}>
        <p>
          Mochico（モチコ）は、イベントごとにグッズを記録できる無料のツールです。缶バッジのダブりに悩む人は <Link href="/blog/random-goods-management">ランダムグッズの管理のコツ</Link>、ほかの POP UP も回る人は <Link href="/blog/rayearth-popup-yurakucho-2027-goods">レイアースの POP UP STORE</Link> の記事もどうぞ。
        </p>
      </MochicoNudge>

      <OfficialLinks
        items={[
          { href: "https://www.animate.co.jp/onlyshop/55458/", title: "アニメイトの告知ページ（商品・整理券）", icon: <Store size={18} strokeWidth={2} /> },
          { href: "https://shop.akitashoten.co.jp/view/page/irumapopup2027", title: "秋田書店オンラインショップ 特設ページ（通販・特典）", icon: <ShoppingBag size={18} strokeWidth={2} /> },
          { href: "https://www.animate-onlineshop.jp/contents/fair_event/detail.php?id=116952", title: "アニメイトの同時開催フェア", icon: <Sparkles size={18} strokeWidth={2} /> },
        ]}
      />
      <Sources
        items={[
          { href: "https://www.animate.co.jp/onlyshop/55458/", label: "アニメイト「「魔入りました！入間くん」10th Anniversary Collection POP UP SHOP」（2026年12月27日確認）" },
          { href: "https://www.animate-onlineshop.jp/contents/fair_event/detail.php?id=116952", label: "アニメイト「10th Anniversary Collectionフェア」（2026年12月27日確認）" },
          { href: "https://shop.akitashoten.co.jp/view/page/irumapopup2027", label: "秋田書店オンラインショップ 特設ページと各商品ページ（在庫・サイズ、2026年12月27日確認）" },
          { href: "https://shop.akitashoten.co.jp/view/guide", label: "秋田書店オンラインショップ ご利用ガイド（送料、2026年12月27日確認）" },
        ]}
      />
    </OshiArticleLayout>
  );
}
