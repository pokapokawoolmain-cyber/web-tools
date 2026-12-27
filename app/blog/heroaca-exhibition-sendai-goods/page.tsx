import Link from "next/link";
import { Info, ShoppingBag, Ticket } from "lucide-react";
import { getBlogPost } from "@/data/blog-posts";
import { mochicoArticleMeta } from "../_components/mochico/meta";
import { ArticleAd, Bubble, Card, Checklist, H2, MochicoNudge, OfficialLinks, OshiArticleLayout, Sources, Tldr, Toc, type TocItem } from "../_components/oshi/OshiArticle";
import { GoodsBudget } from "../_components/oshi/LiveWidgets";
import { Course, DontMiss, HeroNumbers, ListCta, PriceTable, SumRows, priceOf, sumItems, yen } from "../_components/oshi/GoodsFeature";
import { LIVE_LISTS } from "../_components/oshi/live-lists";
import { PRICE_GROUPS } from "./price-groups";

const SLUG = "heroaca-exhibition-sendai-goods";
const post = getBlogPost(SLUG)!;
const list = LIVE_LISTS.heroaca;
const items = list.items;
const LIST_URL = list.listUrl!;
const p = (name: string) => priceOf(items, name);

export const metadata = mochicoArticleMeta(post, [
  "ヒロアカ原画展 仙台 グッズ",
  "ヒロアカ原画展 グッズ 価格",
  "僕のヒーローアカデミア 原画展 仙台",
  "ヒロアカ原画展 購入制限",
  "ヒロアカ原画展 仙台 チケット",
  "ギャラリーミニモリ ヒロアカ",
  "ヒロアカ原画展 仙台 限定 新商品",
  "ヒロアカ 原画展 全種セット",
]);

const TOTAL = sumItems(items);
const SETS = items.filter((i) => i.name.includes("全種セット"));
const SETS_YEN = sumItems(SETS);
const ORDER = ["デジタル原稿プリントセット No.321＆No.324", "ドラマティックジオラマパネル", "額装高精細デジタルカラー キービジュアル「緑谷出久・死柄木弔」", "額装高精細デジタルカラー キービジュアル「ヒーローVS敵(ヴィラン)」", "アクリルフィギュアオールスターセット KEY VISUAL HEROES VS VILLAINS"];
const ORDER_YEN = ORDER.reduce((a, n) => a + p(n), 0);
const CORE = items.length - SETS.length;
const CORE_YEN = TOTAL - SETS_YEN;
const FOIL = "箔5mmアクリルキーホルダー";
const CARD2 = "A5ポストカード2枚セット";
const SUKAJAN = "スカジャン GREAT EXPLOSION MURDER GOD DYNAMIGHT";
const sum = (names: string[]) => names.reduce((a, n) => a + p(n), 0);
const DEKU = [FOIL, "アクリルフィギュア 緑谷出久【Snapshot】", "コスチューム柄ポーチ", "トートバッグ", "緑谷出久の「紡いだ力」結晶ブロックメモ", "デジタル原稿プリント 緑谷出久"];
const KACCHAN = [FOIL, "コスチューム柄ポーチ", "トートバッグ", "爆豪勝己の「音で殺るぞ！！」マルチイヤホンケース", "爆豪勝己の「寝言は寝て死ね」安眠枕カバー", "爆豪勝己の爆ギレアイマスク", "KATSUKI MEMORY", "デジタル原稿プリント（B3）"];
const SHOTO = [FOIL, "コスチューム柄ポーチ", "轟焦凍の保冷保温バッグ", "地獄の轟くん家クリアファイル", "A2アートポスター2枚セット", "轟焦凍VS荼毘Tシャツ", "デジタル原稿プリント（B3）"];
// ランダム商品：1回の枚数と全種の数から、単品5個までで何種まで届くか
const RANDOM_PICK: { single: string; set: string; kinds: number; per: number }[] = [
  { single: "アートコースター", set: "アートコースター 全種セット", kinds: 55, per: 5 },
  { single: "コレクション缶バッジ KEY VISUAL HEROES VS VILLAINS EXTREME", set: "コレクション缶バッジ EXTREME 全種セット", kinds: 16, per: 1 },
  { single: "メタルキーホルダーコレクション KEY VISUAL", set: "メタルキーホルダーコレクション KEY VISUAL 全種セット", kinds: 14, per: 1 },
  { single: "アクリル“X”フィギュアコレクション", set: "アクリル“X”フィギュアコレクション 全種セット", kinds: 20, per: 1 },
  { single: "アクリルパズルコレクション", set: "アクリルパズルコレクション 全種セット", kinds: 27, per: 1 },
];

const TOC: TocItem[] = [
  { id: "real", label: "99点と82点、どちらが本当の全部？" },
  { id: "new", label: "仙台新商品は2つ" },
  { id: "course", label: "1万円・3万円・全点コース" },
  { id: "bias", label: "緑谷・爆豪・轟の推し別予算" },
  { id: "random", label: "単品5個まで。全種セットの選び方" },
  { id: "miss", label: "見逃しやすい順のチェック" },
  { id: "price", label: "全99点の価格表" },
  { id: "day", label: "チケットと当日の動き方" },
];

export default function Page() {
  return (
    <OshiArticleLayout
      post={post}
      theme="heroaca"
      heading={
        <>
          ヒロアカ原画展 仙台 <mark style={{ whiteSpace: "nowrap" }}>グッズ全99点</mark>の価格と予算
        </>
      }
      heroLead="お会計は、1人1回だけ。買い忘れても、もう戻れない。そんな公式ショップに99点が待っています。全部で676,720円、中身が重なる全種セットを除いても82点・505,670円。更に向こうへ行く前に、カゴの中身を決めておこう。"
      stickers={["1/16〜2/28", "仙台新商品あり", "1人1会計", "土日祝は日時指定"]}
      heroExtra={
        <HeroNumbers
          count={items.length}
          total={TOTAL}
          totalNote={`全種セット${SETS.length}点を除くと ${CORE}点・${yen(CORE_YEN)}`}
          days={[
            { label: "開幕まで", at: "2027-01-16T09:30:00+09:00", dateLabel: "1/16(土) 9:30 開場" },
            { label: "最終日まで", at: "2027-02-28T19:00:00+09:00", dateLabel: "2/28(日) 19:00 まで" },
          ]}
        />
      }
      unofficialNote="この記事は、堀越耕平『僕のヒーローアカデミア』原画展の公式サイトと仙台会場の公式サイトをもとに、ToolBoxJP 編集部がまとめた非公式のガイドです。主催者とは関係ありません（2026年12月27日時点）。"
    >
      <ListCta href={LIST_URL} campaign={SLUG} placement="intro" title="1会計勝負。カゴの中身は先に決める" button="99点から本命だけを選び出す">
        全99点が値段つきで並んだリストです。「欲しい」を付けたものだけで合計が出るから、レジの列で計算しなくて大丈夫。展示で感動した直後は、財布のひもがいちばんゆるみます。その前に、冷静な自分で選んでおきましょう。
      </ListCta>

      <Tldr
        items={[
          <>
            全99点で {yen(TOTAL)}。ただし単品と全種セットの中身が重なっている。<strong>全種セットを除くと{CORE}点・{yen(CORE_YEN)}</strong>
          </>,
          <>
            <strong>1回の入場で、1人1会計</strong>。原則2個まで、ランダム単品は5個まで、全種セットは1個まで
          </>,
          <>
            仙台新商品は、箔5mmアクリルキーホルダー（{yen(p(FOIL))}）とA5ポストカード2枚セット（{yen(p(CARD2))}）
          </>,
        ]}
      />

      <Toc items={TOC} />

      <H2 id="real" num={1}>
        99点と82点、どちらが本当の全部？
      </H2>
      <p>
        99点には、ランダム商品の「単品」と「全種セット」が両方入っています。中身は同じものなので、両方買う必要はありません。そもそも<strong>単品と全種セットは同時に買えない</strong>と案内されています。
      </p>
      <SumRows
        rows={[
          { label: `全${items.length}点を1つずつ`, value: TOTAL },
          { label: `全種セット${SETS.length}点`, value: SETS_YEN },
          { label: `全種セットを除く${CORE}点`, note: "ランダムは1回分", value: CORE_YEN, strong: true },
          { label: `会場受注の${ORDER.length}点`, note: "後日発送・送料別", value: ORDER_YEN },
          { label: `当日持ち帰れる${CORE - ORDER.length}点`, note: "82点から会場受注を除いた分", value: CORE_YEN - ORDER_YEN, strong: true },
        ]}
      />
      <p>
        505,670円の半分以上は、会場受注の5点。額装のキービジュアルやオールスターセットなど、3万〜7万円台の大物が並びます。「全部で50万円」と聞いて身構えた人も、手に取りやすい価格のものが、ちゃんとたくさんあります。
      </p>
      <Card kind="memo" label="仙台で本当に全部買える？">
        <p>
          公式のグッズページには「<strong>仙台会場で販売予定のグッズ情報</strong>」と書かれていて、この99点はすべてそのページに載っています。ただ、在庫の状況は会期中に変わります。ページには「在庫あり」「入荷待ち」「完売」などの表示があるので、行く前に確認を。
        </p>
      </Card>

      <H2 id="new" num={2}>
        仙台新商品は2つ
      </H2>
      <p>公式サイトの「仙台新商品」に載っているのは、この2つ。デザイン違いを合わせると5種です。</p>
      <SumRows
        rows={[
          { label: FOIL, note: "緑谷出久／爆豪勝己／轟焦凍の3種", value: p(FOIL) },
          { label: CARD2, note: "【The Beginning】【頑張れ】の2種", value: p(CARD2) },
          { label: "5種を全部", value: p(FOIL) * 3 + p(CARD2) * 2, strong: true },
        ]}
      />
      <p>
        東京・大阪・福岡に行った人も、ここは初めて見るグッズです。「仙台限定」とは書かれていないので、このあとも買えるかどうかは分かりません。
      </p>

      <H2 id="course" num={3}>
        1万円・3万円・全点コース
      </H2>
      <Course
        label="1万円コース"
        title="図録と仙台新商品をしっかり"
        items={items}
        lines={[
          { name: "公式図録", note: "表紙＋中面192ページ" },
          { name: "コスチューム柄ポーチ", note: "推しの1種" },
          { name: CARD2, note: "仙台新商品" },
          { name: FOIL, note: "仙台新商品・推しの1種" },
          { name: "コレクション缶バッジ KEY VISUAL HEROES VS VILLAINS EXTREME", note: "1回分・ランダム" },
          { name: "ワンシーンカードコレクション", note: "1回分・ランダム" },
        ]}
      >
        まず図録。展示室で見た原画を、家でもう一度開けます。残りの320円で、もう1点は足せません。きれいに使い切るコースです。
      </Course>
      <Course
        label="3万円コース"
        title="着る・飾る・めくる、原画展まるごと"
        items={items}
        lines={[
          { name: "緑谷出久＆爆豪勝己 TEE", note: "L／XL" },
          { name: "A2アートポスター2枚セット", note: "3種から1つ" },
          { name: "トートバッグ", note: "緑谷出久／爆豪勝己" },
          { name: "ブロマイド【Snapshot】（全15枚入り）" },
          { name: "公式図録" },
          { name: "フェイスタオル", note: "PINK／BLUE" },
          { name: "万年日めくりカレンダー" },
          { name: CARD2, note: "仙台新商品" },
          { name: FOIL, note: "仙台新商品" },
          { name: "色紙コレクション", note: "1回分・ランダム" },
          { name: "平和の象徴オールマイトクリアファイル" },
        ]}
      />
      <h3>全点コンプリート</h3>
      <p>
        当日持ち帰れる{CORE - ORDER.length}点で {yen(CORE_YEN - ORDER_YEN)}、会場受注の{ORDER.length}点を足して <strong>{yen(CORE_YEN)}</strong>。単品と全種セットは同時に買えないので、99点の {yen(TOTAL)} を1回の会計で支払う、ということはできません。
      </p>

      <ListCta href={LIST_URL} campaign={SLUG} placement="inline" title="カートに入れすぎた？ 大丈夫、削れます" button="本命を残して予算に収める">
        まず気になるものに全部チェックを付けて、そこから外していくのがおすすめです。合計が動くので、「枕カバーをやめればポスターが入る」がすぐ見えます。推しの名言入りほど、外しにくいのが難点です。
      </ListCta>

      <H2 id="bias" num={4}>
        緑谷・爆豪・轟の推し別予算
      </H2>
      <p>名前やコスチュームが入ったグッズ、推しの種類を選べるグッズを、1つずつ集めた計算です。サイズや絵柄の好みで入れ替えてください。</p>
      <h3>緑谷出久</h3>
      <SumRows rows={[...DEKU.map((n) => ({ label: n, value: p(n) })), { label: `${DEKU.length}点の合計`, value: sum(DEKU), strong: true }]} />
      <h3>爆豪勝己</h3>
      <SumRows rows={[...KACCHAN.map((n) => ({ label: n, value: p(n) })), { label: `${KACCHAN.length}点の合計`, value: sum(KACCHAN), strong: true }, { label: "スカジャンも着るなら", note: `${yen(p(SUKAJAN))}を追加`, value: sum(KACCHAN) + p(SUKAJAN) }]} />
      <h3>轟焦凍</h3>
      <SumRows rows={[...SHOTO.map((n) => ({ label: n, value: p(n) })), { label: `${SHOTO.length}点の合計`, value: sum(SHOTO), strong: true }]} />
      <p>
        寝るときはアイマスクと枕カバー、起きたらイヤホンケース。爆豪推しの生活は、朝から晩まで怒鳴られることになります。3人とも推している人は、合わせて {yen(sum(DEKU) + sum(KACCHAN) + sum(SHOTO))}。
      </p>

      <ArticleAd />

      <H2 id="random" num={5}>
        単品5個まで。全種セットの選び方
      </H2>
      <p>
        ランダム商品は17種類。どれも全種セットがあり、値段は「全種分の単品を買った金額」と同じです。つまり、<strong>同じ値段でダブりなし</strong>。しかも単品は1回の入場で5個までなので、多くの商品は単品だけでは1日で全種そろいません。
      </p>
      <SumRows
        rows={RANDOM_PICK.map((r) => ({
          label: r.set,
          note: `単品 ${yen(p(r.single))}。5個買っても最大${r.per * 5}種（全${r.kinds}種）`,
          value: p(r.set),
        }))}
      />
      <Card kind="point" label="判断の目安">
        <p>
          全種ほしいなら、迷わず全種セット。アートコースターは、全種セットだけに特典の3種が付いて58種入りです。「1つ出れば満足」なら単品で。同時には買えないので、<strong>レジの前ではなく、入る前に</strong>どちらにするか決めておきましょう。
        </p>
      </Card>

      <H2 id="miss" num={6}>
        見逃しやすい順のチェック
      </H2>
      <DontMiss
        items={[
          { tag: "1回だけ", title: "公式ショップは、入場1回につき1人1会計", text: "買い足しはできません。複数人の分をまとめて会計することもできないので、友だちの分を頼まれている人は注意を。" },
          { tag: "半券", title: "会計で、当日のチケットの半券を見せる", text: "なくすと買えません。展示に夢中になっても、半券だけはしまう場所を決めておきましょう。グッズだけを買いに入ることもできません。" },
          { tag: "戻れない", title: "展示と公式ショップは行き来できない", text: "退場したあとの再入場もできません。「ショップを見てから、もう一度原画を」は無理なので、展示は心ゆくまで。" },
          { tag: "現地になし", title: "グッズ付チケットは、会場では買えない", text: "描き下ろしイラストのコレクションカードセットが付く3,900円のチケットは、ローソンチケットだけの数量限定。公式ショップでの販売もありません。" },
          { tag: "仙台になし", title: "先の会場で売っていた一部のグッズ", text: "“黒デク”フィギュア、オーロラアクリルスタンド10種、にょきんとマスコットフィギュアは、巡回会場でも事後販売でも扱いがないと案内されています。" },
        ]}
      />

      <H2 id="price" num={7}>
        全99点の価格表
      </H2>
      <PriceTable caption="『僕のヒーローアカデミア』原画展 仙台会場で販売予定のグッズ" items={items} groups={PRICE_GROUPS} totalLabel="99点の合計（単品と全種セットの重なりを含む）" />
      <p className="text-sm">
        価格と種類は<a href="https://heroaca-ex.com/goods/" target="_blank" rel="noopener noreferrer">公式サイトのグッズページ</a>によるものです（2026年12月27日確認）。全種セット{SETS.length}点を除くと、{CORE}点・{yen(CORE_YEN)}です。
      </p>
      <h3>チェックして予算を出す</h3>
      <GoodsBudget items={items} listHref={LIST_URL} listLabel="選んだら Mochico に残す" campaign={SLUG} />

      <H2 id="day" num={8}>
        チケットと当日の動き方
      </H2>
      <p>
        会場は、仙台駅東口側の<strong>東北福祉大学ギャラリーミニモリ</strong>。2/3(水)〜2/5(金)は休館です。
      </p>
      <Card kind="caution" label="土日祝は日時指定。会場の窓口では買えません">
        <p>
          土日祝のチケットは<strong>ローソンチケットだけで販売（先着順）</strong>。枠が残っていれば当日でも買えますが、売り切れる回もあります。平日は日時の指定がなく、会場の窓口でも現金で買えます。
        </p>
      </Card>
      <ul>
        <li>平日 10:00〜17:00、土日祝 9:30〜19:00。最終入場は閉場の30分前。公式ショップも閉場と同時に終わります</li>
        <li>グッズ付 3,900円（数量限定）、一般 2,200円、高校生 1,400円、小中学生 900円</li>
        <li>入場特典は「タブロイド風ステッカー」（全5種・ランダム）を1人1枚</li>
        <li>支払いは現金、カード、電子マネー、バーコード決済。組み合わせて払うことはできません</li>
        <li>車輪つきの荷物や大きな荷物は持ち込めません。購入品の預かりや発送もありません</li>
      </ul>
      <Checklist
        title="入場前のチェック"
        icon={<ShoppingBag size={18} strokeWidth={2} />}
        items={[
          { must: true, text: "買うものと個数をメモしておく", why: "会計は1回きり" },
          { must: true, text: "ランダムは「単品」か「全種セット」か決める", why: "同時に買えない" },
          { must: true, text: "チケットの半券をしまう場所を決める", why: "会計で必要" },
          { text: "公式サイトで在庫の表示を見る", why: "入荷待ち・完売が分かる" },
          { text: "展示エリアとショップに入る前に、お手洗いへ", why: "中にはない" },
        ]}
      />
      <Bubble>平日なら日時の指定なし。予定が読めない人には、平日のほうが向いているよ。</Bubble>

      <ListCta href={LIST_URL} campaign={SLUG} placement="footer" title="会計は一度きり。準備は何度でも" button="ヒロアカ原画展のグッズリストを開く">
        公式ショップに入ったら、スマホでリストを開くだけ。「欲しい」を付けたものを順番にカゴへ入れて、買えたら「持ってる」に。買い忘れに気づくのが、レジの前でありますように。
      </ListCta>
      <MochicoNudge title="ヒーローたちのグッズ、記録も忘れずに" campaign={SLUG}>
        <p>
          Mochico（モチコ）は、イベントごとにグッズを記録できる無料のツールです。同じジャンプ作品が集まる <Link href="/blog/jump-festa-2027-goods">ジャンプフェスタ2027のグッズ</Link>、ダブりに悩む人は <Link href="/blog/random-goods-management">ランダムグッズの管理のコツ</Link> もどうぞ。
        </p>
      </MochicoNudge>

      <OfficialLinks
        items={[
          { href: "https://heroaca-ex.com/goods/", title: "公式グッズページ（在庫の表示つき）", icon: <ShoppingBag size={18} strokeWidth={2} /> },
          { href: "https://heroaca-ex-sendai.com/ticket.html", title: "仙台会場のチケット", icon: <Ticket size={18} strokeWidth={2} /> },
          { href: "https://heroaca-ex-sendai.com/notes.html", title: "仙台会場の注意事項（購入制限・支払い）", icon: <Info size={18} strokeWidth={2} /> },
        ]}
      />
      <Sources
        items={[
          { href: "https://heroaca-ex.com/goods/", label: "堀越耕平『僕のヒーローアカデミア』原画展 公式サイト「グッズ」（2026年12月27日確認）" },
          { href: "https://heroaca-ex-sendai.com/", label: "仙台会場 公式サイト（会期・開場時間、2026年12月27日確認）" },
          { href: "https://heroaca-ex-sendai.com/notes.html", label: "仙台会場 公式サイト「注意事項」（公式ショップの利用方法、2026年12月27日確認）" },
        ]}
      />
    </OshiArticleLayout>
  );
}
