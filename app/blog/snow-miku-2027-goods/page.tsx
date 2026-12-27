import Link from "next/link";
import { Disc3, Gift, MapPin, ShoppingBag, Ticket } from "lucide-react";
import { getBlogPost } from "@/data/blog-posts";
import { clusterLanguages } from "@/lib/overseas/alternates";
import { mochicoArticleMeta } from "../_components/mochico/meta";
import { ArticleAd, Bubble, Card, Checklist, H2, MochicoNudge, OfficialLinks, OshiArticleLayout, Sources, Tldr, Toc, type TocItem } from "../_components/oshi/OshiArticle";
import { GoodsBudget } from "../_components/oshi/LiveWidgets";
import { Course, DontMiss, HeroNumbers, ListCta, PriceTable, SumRows, priceOf, sumItems, yen, type PriceGroup } from "../_components/oshi/GoodsFeature";
import { LIVE_LISTS } from "../_components/oshi/live-lists";

const SLUG = "snow-miku-2027-goods";
const post = getBlogPost(SLUG)!;
const list = LIVE_LISTS.snowmiku;
const items = list.items;
const LIST_URL = list.listUrl!;
const p = (name: string) => priceOf(items, name);

export const metadata = mochicoArticleMeta(post, [
  "SNOW MIKU 2027 グッズ",
  "雪ミク 2027 グッズ 価格",
  "SNOW MIKU LIVE! 2027 ペンライト",
  "ねんどろいど 雪ミク Snow Metamorph Ver.",
  "雪ミク ねんどろいど 2027 予約",
  "SNOW MIKU 2027 物販",
  "ウイングベイ小樽 雪ミク 2027",
  "雪ミク ハッピ 2027",
], clusterLanguages("snow-miku-2027"));

const PEN = "SNOW MIKU 2027 ペンライト";
const RING = "SNOW MIKU 2027 リングライト";
const TEE = "SNOW MIKU 2027 Tシャツ";
const HAPPI = "SNOW MIKU 2027 ハッピ";
const TOWEL = "SNOW MIKU 2027 マフラータオル";
const NENDO = "ねんどろいど 雪ミク Snow Metamorph Ver.";
const LIVE = [PEN, RING, TEE, HAPPI, TOWEL];
const TOTAL = sumItems(items);
const LIVE_TOTAL = LIVE.reduce((a, n) => a + p(n), 0);
// CD は共有リストに入っていないので、合計とは別に扱う
const CD = "Metamorphonic! feat. 初音ミク（限定盤）";
const CD_PRICE = 2800;
const CD_BOARD_PRICE = 5550;
const withCd = [...items, { name: CD, price: CD_PRICE }];

const TOC: TocItem[] = [
  { id: "nendo", label: "ねんどろいどの受け取りは小樽だけ" },
  { id: "where", label: "どこで、いつ買える？" },
  { id: "course", label: "1万円・3万円・全点コース" },
  { id: "light", label: "振っていいのはペンライトだけ" },
  { id: "size", label: "Tシャツとハッピのサイズ" },
  { id: "price", label: "6点の価格表" },
  { id: "miss", label: "急ぐ順のチェック" },
  { id: "day", label: "3日間の動き方と未発表のこと" },
];

const PRICE_GROUPS: PriceGroup[] = [
  { title: "光るグッズ", rows: [{ name: PEN, note: "全9色・10×18cm・単4電池3本" }, { name: RING, note: "全9色・ボタン電池（CR1616）2個" }] },
  { title: "着る・巻く", rows: [{ name: TEE, note: "M／L／XL／XXL・絵は巻羊さん" }, { name: HAPPI, note: "絵はさくらしおりさん" }, { name: TOWEL, note: "約107×20cm・絵はあるやさん" }] },
  { title: "フィギュア", rows: [{ name: NENDO, note: "約10cm・1人1個まで・受け取りは小樽" }] },
];

export default function Page() {
  return (
    <OshiArticleLayout
      post={post}
      theme="snowmiku"
      heading={
        <>
          SNOW MIKU 2027 <mark style={{ whiteSpace: "nowrap" }}>グッズ6点</mark>の価格と買える場所
        </>
      }
      heroLead="今年のねんどろいど雪ミクは、Zepp Sapporo では受け取れません。引き換えは小樽で、2日間だけ。ライブグッズの通販も、もう締め切られました。でも、会場で買う道は残っています。ライブグッズ5点で18,800円、ねんどろいどまで入れて27,100円。めたもるの前に、買う場所から決めましょう。"
      stickers={["2/5〜2/7", "札幌・小樽", "ねんどろいど 先着受付中", "地下歩行空間でも販売"]}
      heroExtra={
        <HeroNumbers
          count={items.length}
          total={TOTAL}
          totalNote={`ライブグッズ5点だけなら ${yen(LIVE_TOTAL)}`}
          days={[
            { label: "ねんどろいどの受付終了まで", at: "2027-02-04T23:29:00+09:00", dateLabel: "2/4(木) 23:29・なくなり次第終了" },
            { label: "ライブ初日まで", at: "2027-02-05T13:00:00+09:00", dateLabel: "2/5(金) 13:00 昼公演" },
          ]}
        />
      }
      unofficialNote="この記事は「SNOW MIKU 2027」公式サイトなどの公開情報をもとに、ToolBoxJP 編集部がまとめた非公式のガイドです。主催者とは関係ありません（2026年12月27日時点）。"
    >
      <ListCta href={LIST_URL} campaign={SLUG} placement="intro" title="変身の前に、まずは予算から" button="雪ミクのグッズ6点を選ぶ">
        6点が値段つきで並んだリストです。「欲しい」を付けると合計がその場で出ます。札幌で買うものと小樽で受け取るものを、先に分けておきましょう。
      </ListCta>

      <Tldr
        items={[
          <>
            <strong>ねんどろいど（{yen(p(NENDO))}）は先着で受付中</strong>。受け取りは2/6・7のウイングベイ小樽だけ
          </>,
          <>
            ライブグッズ5点の通販は12/21で終了。<strong>会場と、札幌の地下歩行空間で買える</strong>
          </>,
          <>
            ライブで振っていいのは<strong>ペンライトだけ</strong>。タオルは振れない
          </>,
        ]}
      />

      <Toc items={TOC} />

      <H2 id="nendo" num={1}>
        ねんどろいどの受け取りは小樽だけ
      </H2>
      <p>
        「ひみつの☆めたもる」がテーマの、変身した雪ミク。表情は3つ（きょとん顔・笑顔・ウィンク顔）で、ラビット・ユキネとステッキ、コンパクトも付きます。手に入れる方法は2つです。
      </p>
      <h3>方法1：先に買って、小樽で受け取る</h3>
      <ul>
        <li>
          <strong>エンタGO</strong>で先着販売中。受付は<strong>2/4(木) 23:29まで</strong>、数量に達したら終了
        </li>
        <li>1人1個まで</li>
        <li>
          受け取りは <strong>2/6(土)・7(日) の10:00〜17:00</strong>、ウイングベイ小樽 5番街2Fの特設引換所
        </li>
      </ul>
      <h3>方法2：当日、くじで当てて買う</h3>
      <p>
        同じ5番街2Fの「雪ミク スカイタウン出張所」で、2/6・7に抽選販売があります。その場でくじを引き、当たったら{yen(p(NENDO))}で買えます。1人1個までで、引換券を持っている人は控えるよう案内されています。
      </p>
      <Card kind="memo" label="小樽に行けない人は、買う前に確認を">
        <p>
          <strong>イベントが終わったあとの引き換えはありません</strong>。ライブだけ見て帰る予定なら、先に旅程を見直しましょう。お店での一般販売や後日の通販は、12/27の時点で公式サイトに案内がありませんでした。
        </p>
      </Card>

      <H2 id="where" num={2}>
        どこで、いつ買える？
      </H2>
      <h3>ライブグッズ5点</h3>
      <ul>
        <li>
          <strong>通販</strong>：12/21(月) 23:59で受付終了（HMV&BOOKS online・HMV店舗・Loppi）
        </li>
        <li>
          <strong>チ・カ・ホ（札幌駅前通地下歩行空間）</strong>：2/5(金)〜7(日) 10:00〜19:00。場所は北3条交差点広場（西）
        </li>
        <li>
          <strong>イベント会場</strong>：販売すると案内あり。売り場と時間は、まだ載っていません
        </li>
      </ul>
      <Card kind="point" label="ねらい目はチ・カ・ホ">
        <p>
          売り場の案内に「チケットが必要」とは書かれていません。昼公演（12:00開場）の前にも、夜公演の前にも寄れる時間帯です。アンケートに答えると、先着でショッパーももらえます。
        </p>
      </Card>
      <h3>公式CD（リストの6点とは別）</h3>
      <p>
        『Metamorphonic! feat. 初音ミク』は1/27(水)発売。限定盤が{yen(CD_PRICE)}、2層アクリルボード付が{yen(CD_BOARD_PRICE)}です。CDショップで予約でき、2/6・7は公式物販にも並びます。<strong>お店ごとに特典が違います</strong>（アニメイトは缶バッジ、HMVはスマホホルダーなど。なくなり次第終了）。
      </p>

      <H2 id="course" num={3}>
        1万円・3万円・全点コース
      </H2>
      <Course label="1万円コース" title="ライブで光る、いちばん身軽なセット" items={items} lines={[{ name: PEN }, { name: RING }, { name: TEE, note: "サイズを1つ選ぶ" }]}>
        3点ともチ・カ・ホで買えます。ねんどろいど派なら、ねんどろいど＋リングライトで{yen(p(NENDO) + p(RING))}です。
      </Course>
      <Course label="3万円コース" title="6点ぜんぶと、公式CD" items={withCd} lines={[...LIVE.map((name) => ({ name })), { name: NENDO, note: "小樽で受け取り" }, { name: CD, note: "1/27発売" }]}>
        3万円まで残り100円。ライブのドリンク代600円と、札幌から小樽までの交通費は別に用意しておきましょう。
      </Course>
      <SumRows
        rows={[
          { label: "ライブグッズ5点", value: LIVE_TOTAL },
          { label: "グッズ6点ぜんぶ", note: "ねんどろいど込み", value: TOTAL, strong: true },
          { label: "CD2種も入れた全部", value: TOTAL + CD_PRICE + CD_BOARD_PRICE },
        ]}
      />
      <p>
        <strong>ランダム商品は、この6点にはありません</strong>。運が関わるのは、ねんどろいどの当日くじだけです。
      </p>

      <ListCta href={LIST_URL} campaign={SLUG} placement="inline" title="光る？ 着る？ それとも、ねんどろいど？" button="合計を見ながらリストで選ぶ">
        ハッピを足すと7,000円、タオルなら2,300円。チェックを付け外しすると合計が動くので、迷っている1点の重みが分かります。
      </ListCta>

      <ArticleAd />

      <H2 id="light" num={4}>
        振っていいのはペンライトだけ
      </H2>
      <p>Zepp Sapporo の注意事項には、光りものの決まりがあります。買う前に知っておくと安心です。</p>
      <ul>
        <li>
          振れるペンライトは<strong>片手に1本ずつ、合計2本まで</strong>
        </li>
        <li>
          <strong>ペンライト以外の応援グッズは振らない</strong>。タオルは首にかけて楽しむもの、と考えましょう
        </li>
        <li>リングライトは、決まりの範囲のものなら着けてOK</li>
        <li>25cm以上のものと、ボタン電池以外の電池で光る市販品は使えない</li>
        <li>
          今年の公式ペンライトは大丈夫。<strong>過去の初音ミク公式ライブで売られたペンライトも使えます</strong>
        </li>
      </ul>
      <p>つまり、マジカルミライなどで買った公式ペンライトがあれば、今年の1本は「必要だから」ではなく「ハート型がかわいいから」で選べます。</p>
      <Card kind="memo" label="電池は自分でも用意">
        <p>ペンライトは単4電池が3本、リングライトはCR1616が2個。電池が付いてくるかは商品ページに書かれていません。予備を持っていくと安心です。</p>
      </Card>

      <H2 id="size" num={5}>
        Tシャツとハッピのサイズ
      </H2>
      <ul>
        <li>
          <strong>M</strong>：身丈70・身幅52・袖丈20cm
        </li>
        <li>
          <strong>L</strong>：身丈74・身幅55・袖丈22cm
        </li>
        <li>
          <strong>XL</strong>：身丈78・身幅58・袖丈24cm
        </li>
        <li>
          <strong>XXL</strong>：身丈82・身幅61・袖丈26cm
        </li>
        <li>
          <strong>ハッピ</strong>：身丈 約80・身幅 約65・袖幅 約35cm（サイズは1つ）
        </li>
      </ul>
      <p>
        ハッピは、いちばん大きいXXLのTシャツより身幅が約4cm広め。家にある服を平らに置いて、測って比べるのが確実です。Tシャツは表がロゴ、裏が線画なので、ライブのあとも着やすいデザインです。
      </p>

      <H2 id="price" num={6}>
        6点の価格表
      </H2>
      <PriceTable caption="SNOW MIKU 2027 グッズ（公式CDを除く）" items={items} groups={PRICE_GROUPS} totalLabel="6点の合計" />
      <p className="text-sm">
        価格・サイズは<a href="https://snowmiku.com/2027/goods.html" target="_blank" rel="noopener noreferrer">公式サイトのグッズ情報</a>によるものです（2026年12月27日確認）。Tシャツ・ハッピ・タオルは監修中で、デザインが変わる場合があります。
      </p>
      <h3>チェックして予算を出す</h3>
      <GoodsBudget items={items} listHref={LIST_URL} listLabel="選んだら Mochico に残す" campaign={SLUG} />

      <H2 id="miss" num={7}>
        急ぐ順のチェック
      </H2>
      <DontMiss
        items={[
          { tag: "先着・受付中", title: `ねんどろいどの事前販売（${yen(p(NENDO))}）`, text: "2/4(木) 23:29まで。数量に達すると、その前でも終わります。小樽に行くと決めたら、最初にここから。" },
          { tag: "1/6(水)まで", title: "ライブビューイングの抽選（4,500円）", text: "2/7(日)夜公演を、札幌・小樽・東京・愛知・大阪・福岡の映画館で上映。抽選は23:59まで、先着の一般販売は1/19(火) 12:00から。" },
          { tag: "1/25〜1/31", title: "ライブチケットのリセール", text: "1/25(月) 12:00から1/31(日) 23:59まで受付。申し込みが多いと抽選で、発表は2/3(水) 15:00から。" },
          { tag: "1/27(水)発売", title: "公式CDの店ごとの特典", text: "特典は配布数に達し次第終了。CD自体も数量限定です。" },
        ]}
      />

      <H2 id="day" num={8}>
        3日間の動き方と未発表のこと
      </H2>
      <ul>
        <li>
          <strong>2/5(金)</strong>：札幌の日。チ・カ・ホでライブグッズを買って、Zepp Sapporo へ
        </li>
        <li>
          <strong>2/6(土)・7(日)</strong>：ウイングベイ小樽は10:00〜17:00（最終入場16:30）・入場無料。ねんどろいどの受け取りはこの2日だけ
        </li>
        <li>
          <strong>ライブ</strong>：3日とも昼13:00・夜17:00開演。開場は1時間前
        </li>
        <li>
          <strong>家から</strong>：2/7夜公演の配信が3,900円。2/13(土) 19:00まで見返せます
        </li>
      </ul>
      <p>小樽の開場時間と昼公演の時間は重なります。土日にライブも見る人は、小樽に行く日とライブの日を分けると、ゆとりができます。</p>
      <Card kind="memo" label="まだ発表されていないこと（12/27時点）">
        <p>
          <strong>ウイングベイ小樽の物販に並ぶほかのグッズ、Zepp Sapporo での販売時間、会場での個数制限と支払い方法</strong>は、公式サイトに載っていませんでした。行く前に、公式サイトの最新情報も見てください。
        </p>
      </Card>
      <Checklist
        title="出発までにやること"
        icon={<ShoppingBag size={18} strokeWidth={2} />}
        items={[
          { must: true, text: "小樽に行く日を決めてから、ねんどろいどを申し込む", why: "ほかの場所や後日の引き換えはない" },
          { must: true, text: "引換券をすぐ出せるようにしておく", why: "引換所で商品と交換する" },
          { text: "エコバッグを入れる", why: "ねんどろいどに持ち帰り用の袋は付かない" },
          { text: "雨具と防寒具を用意する", why: "小樽は混むと外で待つ場合がある" },
        ]}
      />
      <Bubble>引換券、エコバッグ、手袋。この3つがそろったら、変身の準備はばっちりだよ。</Bubble>

      <ListCta href={LIST_URL} campaign={SLUG} placement="footer" title="札幌で買う分、小樽で受け取る分" button="雪ミクのリストを開く">
        買えたものから「持ってる」に変えていけば、残りがひと目で分かります。一緒に行く友だちにリンクを送ると、それぞれ自分のチェックを付けられます。
      </ListCta>
      <MochicoNudge title="歴代の雪ミクも、まとめて記録" campaign={SLUG}>
        <p>
          Mochico（モチコ）は、イベントごとにグッズを記録できる無料のツールです。年ごとにイベントを作れば、どの冬に何をお迎えしたか、すぐに見返せます。ほかのライブに行く人は <Link href="/blog/sutopuri-dear-you-fanmeeting-2027-goods">すとぷりのファンミーティング</Link> の記事もどうぞ。海外から来る友だちには、<Link href="/blog/en/snow-miku-2027-merch-tickets">英語版の記事</Link>もあります。
        </p>
      </MochicoNudge>

      <OfficialLinks
        items={[
          { href: "https://snowmiku.com/2027/goods.html", title: "公式サイト グッズ情報", icon: <ShoppingBag size={18} strokeWidth={2} /> },
          { href: "https://enta-go.com/shop/event/SM2027", title: "ねんどろいどの事前販売（エンタGO）", icon: <Gift size={18} strokeWidth={2} /> },
          { href: "https://snowmiku.com/2027/event-chikaho.html", title: "チ・カ・ホのグッズ販売", icon: <MapPin size={18} strokeWidth={2} /> },
          { href: "https://snowmiku.com/2027/event-live.html", title: "ライブ・配信・ライブビューイング", icon: <Ticket size={18} strokeWidth={2} /> },
          { href: "https://karent.jp/cd/22", title: "公式CDの特設ページ", icon: <Disc3 size={18} strokeWidth={2} /> },
        ]}
      />
      <Sources
        items={[
          { href: "https://snowmiku.com/2027/goods.html", label: "SNOW MIKU 2027 公式サイト グッズ情報と各商品ページ（2026年12月27日確認）" },
          { href: "https://snowmiku.com/2027/info-important.html", label: "同 注意事項（ペンライトの決まり、2026年12月27日確認）" },
          { href: "https://snowmiku.com/2027/event-wingbay.html", label: "同 ウイングベイ小樽（2026年12月27日確認）" },
          { href: "https://www.hmv.co.jp/news/article/261028138/", label: "HMV&BOOKS online「『SNOW MIKU 2027』オフィシャルグッズ」（通販の受付期間、2026年12月27日確認）" },
          { href: "https://enta-go.com/shop/event/SM2027", label: "エンタGO（ねんどろいどの受付期間、2026年12月27日確認）" },
          { href: "https://www.crypton.co.jp/cfm/news/2026/11/12_sm27cd", label: "クリプトン・フューチャー・メディア「公式CD」のお知らせ（2026年12月27日確認）" },
        ]}
      />
    </OshiArticleLayout>
  );
}
