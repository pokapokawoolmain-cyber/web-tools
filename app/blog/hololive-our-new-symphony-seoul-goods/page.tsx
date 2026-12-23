import { ShoppingBag, Ticket } from "lucide-react";
import Link from "next/link";
import { getBlogPost } from "@/data/blog-posts";
import { mochicoArticleMeta } from "../_components/mochico/meta";
import {
  Bubble,
  Card,
  Checklist,
  H2,
  MochicoListCard,
  MochicoNudge,
  OfficialLinks,
  OshiArticleLayout,
  Sources,
  Stats,
  Tldr,
  Toc,
  oshiStyles as s,
  type TocItem,
} from "../_components/oshi/OshiArticle";
import { GoodsBudget } from "../_components/oshi/LiveWidgets";
import { LIVE_LISTS } from "../_components/oshi/live-lists";

const SLUG = "hololive-our-new-symphony-seoul-goods";
const post = getBlogPost(SLUG)!;
const list = LIVE_LISTS.hololiveseoul;
const TOUR = "hololive Our New Symphony in Seoul";
const SHOP = "https://www.ohmakestore.com/goods/goods_list.php?brandCd=041";
const TICKET = "https://ticket.melon.com/performance/index.htm?prodId=214524";
const TICKET_GLOBAL = "https://tkglobal.melon.com/performance/index.htm?langCd=EN&prodId=214524";
const X_POST = "https://x.com/hololive_En/status/2131313979658293614";
const NEWS = "https://hololive.hololivepro.com/en/news/20261204-02-27/";

/** SMG STORE（公式ショップ）の商品ページの価格と仕様。2026年12月23日確認。並びは live-lists.ts と同じ */
const GOODS: { name: string; won: number; spec: string }[] = [
  { name: "アクリルジオラマスタンド", won: 20000, spec: "全体 約160×210mm" },
  { name: "アクリルスタンド", won: 19000, spec: "全8種・本体 60×120mm（タレントを選ぶ）" },
  { name: "CD風アクリルキーリング", won: 12000, spec: "53×45×8mm" },
  { name: "缶バッジセット", won: 9000, spec: "全8種・58×58mm（タレントを選ぶ）" },
  { name: "ノート", won: 7000, spec: "150×210mm・30枚" },
  { name: "エコバッグ", won: 19000, spec: "330×370mm" },
  { name: "ブレスレット型ペンライト", won: 35000, spec: "250×20mm・15色" },
  { name: "Tシャツ", won: 45000, spec: "XL（着丈74cm）／XXL（着丈77cm）・男女共用" },
];
const TOTAL_WON = GOODS.reduce((a, g) => a + g.won, 0);
const TOTAL_YEN = list.items.reduce((a, i) => a + (i.price ?? 0), 0);
const won = (n: number) => `${n.toLocaleString("ja-JP")}ウォン`;
const yen = (n: number) => `${n.toLocaleString("ja-JP")}円`;

export const metadata = mochicoArticleMeta(post, [
  "ホロライブ ソウル グッズ",
  "hololive Our New Symphony グッズ",
  "ホロライブ 韓国 コンサート 2027",
  "Our New Symphony in Seoul チケット 日本から",
  "ホロライブ KBSホール",
]);

const TOC: TocItem[] = [
  { id: "outline", label: "日程・会場・公演の内容" },
  { id: "goods", label: "公式グッズ全8点の値段（ウォンと円の目安）" },
  { id: "sale", label: "事前予約の受け取りと、会場での販売" },
  { id: "ticket", label: "日本からのチケットの買い方" },
  { id: "penlight", label: "ペンライトと会場のルール" },
  { id: "day", label: "当日の時間割とアクセス" },
  { id: "program", label: "曲目（DAY1とDAY2の違い）" },
  { id: "items", label: "持ち物チェックリスト" },
];

export default function Page() {
  return (
    <OshiArticleLayout
      post={post}
      theme="hinata"
      heading={
        <>
          ホロライブ ソウル公演「Our New Symphony」<mark>グッズ</mark>
        </>
      }
      heroLead="2027年1月23日・24日にソウルのKBSホールで開かれる「hololive Concert “Our New Symphony” in Seoul」。公式グッズ全8点の値段、会場での販売、日本からのチケットの買い方、ペンライトの規則を、公式の案内だけでまとめました。"
      stickers={["ソウル・KBSホール", "公式グッズ8点", "会場販売あり", "1/23・24"]}
      unofficialNote="この記事は、hololive 公式の発表、公式ショップ SMG STORE、Melon Ticket の案内をもとに ToolBoxJP 編集部がまとめた非公式のガイドです。カバー株式会社・SMG Holdings・FLASIC とは関係ありません。出かける前に必ず公式の最新情報を確認してください（2026年12月23日時点）。"
    >
      <Tldr
        items={[
          <>1/23(土) 17:00・1/24(日) 14:00 開演、会場はソウル・汝矣島（ヨイド）のKBSホール</>,
          <>公式グッズは全8点。1つずつ買うと {won(TOTAL_WON)}（約{yen(TOTAL_YEN)}）</>,
          <>事前予約は 12/13 で終了。会場でも販売があり、<strong>チケットがない人も買えます</strong></>,
          <>オーケストラの公演で、タレント本人は出演しません（3Dのライブ出演もなし）</>,
          <>会場内で使えるペンライトは hololive の公式品だけ</>,
        ]}
      />

      <MochicoListCard items={list.items} campaign={SLUG} placement="intro" href={list.listUrl} tour={TOUR} goodsCount={list.items.length} />

      <Toc items={TOC} />

      <H2 id="outline" num={1}>
        日程・会場・公演の内容
      </H2>
      <div className={s.tableWrap} role="region" aria-label="公演の概要" tabIndex={0}>
        <table className={s.table}>
          <tbody>
            <tr>
              <th scope="row">DAY1</th>
              <td>2027年1月23日(土) 17:00 開演</td>
            </tr>
            <tr>
              <th scope="row">DAY2</th>
              <td>2027年1月24日(日) 14:00 開演</td>
            </tr>
            <tr>
              <th scope="row">会場</th>
              <td>KBSホール（ソウル・汝矣島）</td>
            </tr>
            <tr>
              <th scope="row">公演時間</th>
              <td>150分（休憩20分を含む）</td>
            </tr>
            <tr>
              <th scope="row">演奏</th>
              <td>FLASIC SYMPHONY ORCHESTRA &amp; BAND、指揮は Sol Chin</td>
            </tr>
            <tr>
              <th scope="row">参加タレント（歌声）</th>
              <td>AZKi、角巻わため、常闇トワ、一伊那尓栖、博衣こより、風真いろは、こぼ・かなえる、ネリッサ・レイヴンクロフト</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className={s.tableNote}>出典：hololive 公式X・Melon Ticket（2026年12月23日確認）。韓国と日本に時差はありません。</p>
      <Card kind="caution" label="タレント本人は出演しません">
        <p>
          生のオーケストラとバンドが hololive の曲を演奏する公演です。タレントは、この公演の編曲に合わせて新しく録音した歌声で参加します。<strong>3Dのライブ出演はない</strong>と案内されています。会場では公式MVを編集した映像も流れます。
        </p>
      </Card>

      <H2 id="goods" num={2}>
        公式グッズ全8点の値段（ウォンと円の目安）
      </H2>
      <p>公式ショップ SMG STORE の事前予約ページに並んでいる8点です。アクリルスタンドと缶バッジセットは、8人の中からタレントを選んで買う形でした（ランダムではありません）。</p>
      <div className={s.tableWrap} role="region" aria-label="グッズの値段" tabIndex={0}>
        <table className={s.table}>
          <thead>
            <tr>
              <th scope="col">グッズ</th>
              <th scope="col">値段</th>
              <th scope="col">サイズ・種類</th>
            </tr>
          </thead>
          <tbody>
            {GOODS.map((g, i) => (
              <tr key={g.name}>
                <th scope="row">{g.name}</th>
                <td>
                  <span style={{ whiteSpace: "nowrap" }}>{won(g.won)}</span>
                  <br />
                  <small>約{yen(list.items[i].price ?? 0)}</small>
                </td>
                <td>{g.spec}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className={s.tableNote}>
        値段は SMG STORE の商品ページ（2026年12月23日確認）。商品名は編集部による日本語訳です。円は1ウォン＝0.121円（12/23のレート）で計算した目安で、実際の支払額はカード会社や両替所のレートで変わります。
      </p>
      <Stats
        items={[
          { num: `${TOTAL_WON / 10000}万ウォン`, label: "全8点を1つずつ" },
          { num: `約${yen(TOTAL_YEN)}`, label: "円に直した目安" },
          { num: `${(19000 * 8) / 10000}万ウォン`, label: "アクリルスタンドを8人そろえる場合" },
        ]}
      />
      <p>買いたいものにチェックを入れると、円の目安で合計が出ます。</p>
      <GoodsBudget items={list.items} listHref={list.listUrl ?? "/mochico"} listLabel="このリストを Mochico で使う（無料）" campaign={SLUG} />
      <Bubble>Tシャツのサイズは XL と XXL の2つだけ。どちらも大きめだから、着丈（74cm・77cm）を手持ちのTシャツと比べてから決めてね。</Bubble>

      <H2 id="sale" num={3}>
        事前予約の受け取りと、会場での販売
      </H2>
      <ul>
        <li>
          <strong>事前予約</strong>：2026年12月8日(火) 17:00 〜 12月13日(日) 23:59。<strong>受付は終わっています</strong>。
        </li>
        <li>
          <strong>予約した商品の受け取り</strong>：1/23(土)・1/24(日) に KBSホールで。配送はありません。
        </li>
        <li>
          <strong>会場での販売</strong>：あり。公演のチケットを持っていない人も買えます。
        </li>
      </ul>
      <Card kind="info" label="まだ分かっていないこと（12/23時点・未確認）">
        <p>会場で売る品目と値段、販売の開始時刻、購入数の制限、支払い方法、終演後の通販は、公式の案内で見つかりませんでした。上の値段は事前予約のものです。</p>
      </Card>
      <p>事前予約の商品ページには、購入特典も載っています。</p>
      <ul>
        <li>
          <strong>5万ウォン以上</strong>：色紙1種（10万ウォンなら2枚のように、金額に応じて増える）
        </li>
        <li>
          <strong>10万ウォン以上</strong>：2027年カレンダー1種（20万ウォンなら2つ）
        </li>
        <li>1回の注文の金額で決まり、別の注文との合算はできません。会場での購入にも特典がつくかは、書かれていません（未確認）。</li>
      </ul>

      <H2 id="ticket" num={4}>
        日本からのチケットの買い方
      </H2>
      <p>
        チケットは Melon Ticket だけで売られています。海外からは <strong>Melon Ticket Global</strong>（英語・中国語・日本語の表示あり）を使います。発売は 12/18(金) 18:00 に始まっています。
      </p>
      <div className={s.tableWrap} role="region" aria-label="チケットの値段" tabIndex={0}>
        <table className={s.table}>
          <thead>
            <tr>
              <th scope="col">席</th>
              <th scope="col">値段</th>
              <th scope="col">円の目安</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["VIP席", 148000],
              ["ピット席", 129000],
              ["R席", 108000],
              ["S席", 90000],
            ].map(([n, w]) => (
              <tr key={n}>
                <th scope="row">{n}</th>
                <td>{won(w as number)}</td>
                <td>約{yen(Math.round(((w as number) * 121) / 1000))}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className={s.tableNote}>Melon Ticket（2026年12月23日確認）。予約手数料は含みません。残席は購入ページで確認してください。</p>
      <ul>
        <li>Melon Ticket のアカウントと、<strong>パスポートでの本人確認</strong>が必要です。韓国以外で発行されたクレジットカードも使えます。</li>
        <li>1人1公演4枚まで。未就学児は入れません（8歳以上）。</li>
        <li>会場での受け取りは開演の3時間前から。購入した本人の身分証が必要です。案内にある例は韓国の身分証なので、海外から行く人はパスポートを持ち、必要なものを購入ページでも確かめてください。</li>
        <li>チケットを譲れるのは、親・子・祖父母・孫の直系の家族だけです。</li>
      </ul>

      <H2 id="penlight" num={5}>
        ペンライトと会場のルール
      </H2>
      <ul>
        <li>
          Melon Ticket Global の注意書きでは、<strong>会場内で使えるのは hololive の公式ペンライトだけ</strong>です。
        </li>
        <li>公式品でも、27cmを超えるもの、改造・自作したもの、壊れて明るさを変えられないもの、明るすぎるものは使えません。</li>
        <li>ウルトラオレンジ（UO）などの強く光るものは禁止です。</li>
        <li>頭より高く上げたり、大きく振ったりするのも禁止です。</li>
        <li>公演中の撮影・録音は禁止。飲み物はふた付きの水だけ、食べ物は持ち込めません。</li>
        <li>花束の持ち込みとフラワースタンドは断られています。コスプレは、まわりの迷惑にならない範囲で認められています。</li>
      </ul>
      <Bubble>日本のライブとはかなり違って、ペンライトは頭より低い位置で、小さく振る公演だよ。ブレスレット型の公式ペンライトは長さ250mm（25cm）だから、27cmの決まりにも収まるよ。</Bubble>

      <H2 id="day" num={6}>
        当日の時間割とアクセス
      </H2>
      <div className={s.tableWrap} role="region" aria-label="当日の時間割" tabIndex={0}>
        <table className={s.table}>
          <thead>
            <tr>
              <th scope="col">できること</th>
              <th scope="col">1/23(土)</th>
              <th scope="col">1/24(日)</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["チケット受け取り（3時間前）", "14:00", "11:00"],
              ["ロビー開場（90分前）", "15:30", "12:30"],
              ["客席に入れる（30分前）", "16:30", "13:30"],
              ["開演", "17:00", "14:00"],
              ["終演の目安（150分後）", "19:30", "16:30"],
            ].map(([a, b, c]) => (
              <tr key={a}>
                <th scope="row">{a}</th>
                <td>{b}</td>
                <td>{c}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className={s.tableNote}>公式の「開演の◯分前」という案内から、編集部が時刻に直したものです。グッズ販売の開始時刻は未確認です。</p>
      <ul>
        <li>
          <strong>地下鉄9号線 国会議事堂駅 4番出口</strong>から徒歩5分
        </li>
        <li>地下鉄5・9号線 汝矣島駅 3番出口から徒歩15〜20分</li>
        <li>住所：13 Yeouigongwon-ro, Yeongdeungpo-gu, Seoul（KBS本館の敷地内）</li>
      </ul>
      <p>開演後は入場を制限されることがあります。公式は、開演の30分前までに着き、10分前までに席に着くよう案内しています。</p>

      <H2 id="program" num={7}>
        曲目（DAY1とDAY2の違い）
      </H2>
      <p>曲目は発表済みです。各日23曲のうち19曲は共通で、4曲だけ日によって変わります。変わる4曲は、録音した歌声が入る曲です。</p>
      <div className={s.tableWrap} role="region" aria-label="日によって変わる曲" tabIndex={0}>
        <table className={s.table}>
          <thead>
            <tr>
              <th scope="col">1/23(土) DAY1</th>
              <th scope="col">1/24(日) DAY2</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["風を仰ぎし麗容な", "Abyssal Hymn"],
              ["爆ラブ＋ケミストリー", "What an amazing swing"],
              ["HELP!!", "Fear and Hope"],
              ["いのち", "サンビタリア"],
            ].map(([a, b]) => (
              <tr key={a}>
                <td>{a}</td>
                <td>{b}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className={s.tableNote}>
        両日とも演奏：Shiny Smily Story、flower rhapsody、スターライト、グローエンブレイス、VIOLET、Howling、BLUE CLAPPER、美少女無罪♡パイレーツ、ABOVE BELOW、Rebellion、Show Them (Who You Are)、暁光クロニクル、キセキ結び、瞬間ハートビート、GREATEST、Stellar Stellar、The Last Frontier、Odyssey、the light。曲目は変わることがあります。
      </p>

      <H2 id="items" num={8}>
        持ち物チェックリスト
      </H2>
      <Checklist
        title="ソウル公演の持ち物"
        icon={<ShoppingBag size={18} strokeWidth={2} />}
        items={[
          { must: true, text: "パスポート", why: "渡航と、チケットの本人確認に" },
          { must: true, text: "チケット、または予約番号の控え" },
          { text: "グッズの予約内容の控え", why: "事前予約した人は会場で受け取る" },
          { text: "hololive の公式ペンライト", why: "27cm以下。公式品以外は使えない" },
          { text: "ふた付きの水", why: "客席に持ち込める飲み物は水だけ" },
          { text: "防寒着", why: "1月のソウルは寒さが厳しい" },
          { text: "グッズを入れる袋", why: "アクリルスタンドやノートが折れないように" },
        ]}
      />

      <MochicoListCard items={list.items} campaign={SLUG} placement="footer" href={list.listUrl} tour={TOUR} goodsCount={list.items.length} note="価格は円の目安です。会場で買ったものにチェックを入れておくと、買い忘れに気づけます。" />

      <MochicoNudge title="買うものを先に決めておく" campaign={SLUG}>
        <p>Mochico（モチコ）は、ライブのグッズを公演ごとに記録できる無料のツールです。欲しいものと買ったものを分けて残せるので、海外の会場でも迷わずに買えます。</p>
      </MochicoNudge>

      <p>
        日本の公演に行く人は「<Link href="/blog/hololive-records-music-stage-2027-goods">hololive RECORDS MUSIC STAGE 2027 のグッズ</Link>」（1/9・10、K-Arena Yokohama）もどうぞ。
      </p>

      <OfficialLinks
        items={[
          { href: TICKET_GLOBAL, title: "Melon Ticket Global（海外からの購入）", icon: <Ticket size={18} strokeWidth={2} /> },
          { href: SHOP, title: "SMG STORE（公式グッズ・韓国語）", icon: <ShoppingBag size={18} strokeWidth={2} /> },
        ]}
      />
      <Sources
        items={[
          { href: SHOP, label: "SMG STORE hololive 商品ページ（価格・サイズ・予約期間・受け取り・購入特典）2026年12月23日確認" },
          { href: TICKET_GLOBAL, label: "Melon Ticket Global（席の値段・注意事項・会場案内・曲目）2026年12月23日確認" },
          { href: TICKET, label: "Melon Ticket 韓国語ページ（開演時刻・主催）2026年12月23日確認" },
          { href: X_POST, label: "hololive (English) 公式X（曲目・発売日・会場販売）2026年12月11日" },
          { href: NEWS, label: "hololive 公式ニュース（公演の発表）2026年12月4日" },
          { href: "https://www.exchangerate-api.com", label: "Rates By Exchange Rate API（円の目安の計算）" },
        ]}
      />
    </OshiArticleLayout>
  );
}
