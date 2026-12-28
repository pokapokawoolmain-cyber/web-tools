import Link from "next/link";
import { KeyRound, Package, ShoppingBag, Ticket, Users } from "lucide-react";
import { getBlogPost } from "@/data/blog-posts";
import { mochicoArticleMeta } from "../_components/mochico/meta";
import {
  ArticleAd,
  Bubble,
  Card,
  Checklist,
  Figure,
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
import { TravelFrame } from "@/components/affiliate/frames";
import { GoodsBudget, LiveCountdown } from "../_components/oshi/LiveWidgets";
import type { BudgetItem } from "../_components/oshi/LiveWidgets";
import { LIVE_LISTS } from "../_components/oshi/live-lists";

const post = getBlogPost("bump-of-chicken-ratio-clavis-goods")!;
const CAMPAIGN = "bump-of-chicken-ratio-clavis-goods";
const list = LIVE_LISTS.bump;
const TOUR = "BUMP OF CHICKEN「Ratio Clavis」";

export const metadata = mochicoArticleMeta(post, [
  "BUMP OF CHICKEN グッズ 2026",
  "Ratio Clavis グッズ",
  "ラティオクラビス グッズ 値段",
  "バンプ ツアーグッズ 整理券",
  "BUMP OF CHICKEN 東京ドーム グッズ",
  "BUMP OF CHICKEN 京セラドーム グッズ",
  "BUMP OF CHICKEN IGアリーナ",
  "BUMP OF CHICKEN 通販 ツアーグッズ",
  "NICOLE グッズ",
]);

/** 会場で売られるアイテム（公式ラインナップ＋BUMP OF CHICKEN SHOP の価格、2026年12月19日確認・税込）。色違いは1つとして数える */
const VENUE_GOODS: BudgetItem[] = [
  { name: "Ratio Clavis Tour TEE（WHITE／BLACK）", price: 4000 },
  { name: "30th Anniversary Long Sleeve TEE（WHITE／BLACK）", price: 5500 },
  { name: "30th Logo Half Zip Hoodie（BLACK）", price: 12000 },
  { name: "NICOLE Kids TEE（WHITE）", price: 3500 },
  { name: "Ratio Clavis Tour Sports Towel（GREEN）", price: 3000 },
  { name: "BUMP OF CHICKEN Logo Sports Towel（BLUE）", price: 3000 },
  { name: "30th Logo Cap（BLACK）", price: 4000 },
  { name: "BUMP OF CHICKEN Logo Eco Bag & Pouch Set（BLUE）", price: 2500 },
  { name: "Ratio Clavis Tour Zip Tote Bag（BLACK）", price: 5500 },
  { name: "Ratio Clavis Tour Socks（BLACK）", price: 2000 },
  { name: "30th Logo Socks（WHITE）", price: 2000 },
  { name: "Ratio Clavis Tour Clear Sticker Sheet", price: 300 },
  { name: "30th Anniversary Sticker Sheet 1996-2005", price: 700 },
  { name: "30th Anniversary Sticker Sheet 2006-2015", price: 700 },
  { name: "30th Anniversary Sticker Sheet 2016-2027", price: 700 },
  { name: "30th Anniversary Sticker Set", price: 2000 },
  { name: "Ratio Clavis Tour Bangle（GREEN）", price: 1000 },
  { name: "BUMP OF CHICKEN Mini CD Key Ring（ランダム）", price: 800, random: true },
  { name: "BUMP OF CHICKEN Mini CD Key Ring Set", price: 8000 },
  { name: "30th Anniversary Medal Key Ring（SILVER）", price: 2500 },
  { name: "Ratio Clavis Blister Pack Key Ring（SILVER）", price: 3500 },
  { name: "NICOLE Mini Figure Collection（ランダム）", price: 800, random: true },
  { name: "NICOLE Carabiner（WHITE）", price: 2000 },
  { name: "BUMP OF CHICKEN Lid Stainless Mug short by BRUNO（IVORY）", price: 3000 },
  { name: "jupiter TEE（BLACK）", price: 5000 },
  { name: "jupiter Acrylic Stand", price: 1800 },
];

const TOC: TocItem[] = [
  { id: "schedule", label: "全10会場の日程と、延期・中止の状況" },
  { id: "goods", label: "会場グッズ全26種の価格と予算計算" },
  { id: "online-only", label: "通販限定の5アイテム（フィギュアは2/10まで）" },
  { id: "seiriken", label: "グッズ販売整理券（LINE）の取り方" },
  { id: "buy", label: "会場で買うときのルール" },
  { id: "venues", label: "会場ガイド（IGアリーナ・京セラドーム・東京ドーム）" },
  { id: "title", label: "ツアータイトル「Ratio Clavis」の意味" },
  { id: "items", label: "持ち物チェックリスト" },
];

/** 自作の図：整理券の流れ（受付は会場ごとに 月18:00 → 火23:59、木12:00 に番号発表、木18:00 から先着） */
function SeirikenFlow() {
  const steps = [
    { x: 14, t: "一次受付（抽選）", d: "5日前 18:00〜", d2: "翌日 23:59", c: "#0f8f88" },
    { x: 102, t: "整理番号の発表", d: "公演の2日前", d2: "12:00", c: "#1d4f6e" },
    { x: 190, t: "二次受付（先着）", d: "公演の2日前", d2: "18:00〜", c: "#3a2a6e" },
    { x: 278, t: "当日", d: "QR が出たら", d2: "売場へ", c: "#b8860b" },
  ];
  return (
    <svg viewBox="0 0 360 178" role="img" aria-labelledby="bk-flow-title bk-flow-desc">
      <title id="bk-flow-title">BUMP OF CHICKEN Ratio Clavis のグッズ販売整理券の流れ</title>
      <desc id="bk-flow-desc">
        LINEで申し込む。一次受付は抽選で、公演初日の5日前の18時から翌日23時59分まで。公演の2日前の12時に整理番号が発表され、同じ日の18時から二次受付が先着で始まる。当日は整理券にQRコードが表示されたら売場に入れる。
      </desc>
      <defs>
        <marker id="bk-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0 0 L10 5 L0 10 z" fill="#7aa9a4" />
        </marker>
      </defs>
      {steps.map((st, i) => (
        <g key={st.t}>
          <rect x={st.x} y="34" width="74" height="96" rx="14" fill="#fff" stroke={st.c} strokeWidth="2" />
          <circle cx={st.x + 37} cy="34" r="13" fill={st.c} />
          <text x={st.x + 37} y="39" fontSize="12" fontWeight="900" fill="#fff" textAnchor="middle">
            {i + 1}
          </text>
          <text x={st.x + 37} y="66" fontSize="9.6" fontWeight="900" fill={st.c} textAnchor="middle">
            {st.t}
          </text>
          <text x={st.x + 37} y="92" fontSize="9.4" fill="#33404a" textAnchor="middle">
            {st.d}
          </text>
          <text x={st.x + 37} y="108" fontSize="9.4" fontWeight="800" fill="#33404a" textAnchor="middle">
            {st.d2}
          </text>
          {i < steps.length - 1 && <line x1={st.x + 76} y1="82" x2={st.x + 86} y2="82" stroke="#7aa9a4" strokeWidth="2" markerEnd="url(#bk-arrow)" />}
        </g>
      ))}
      <text x="14" y="160" fontSize="10" fill="#4b5a63">
        ※ 一次は1日あたり3枠まで申し込めて、当たるのは1枠だけ。
      </text>
      <text x="14" y="174" fontSize="10" fill="#4b5a63">
        ※ 公演の初日を基準にした日程（2日公演でも受付は1回）。
      </text>
    </svg>
  );
}

const SCHEDULE: { date: string; pref: string; venue: string; status: string; href?: string }[] = [
  { date: "10/3(土)・4(日)", pref: "宮城", venue: "ゼビオアリーナ仙台", status: "終了" },
  { date: "10/17(土)・18(日)", pref: "北海道", venue: "北海道立総合体育センター 北海きたえーる", status: "終了" },
  { date: "10/27(火)・28(水)", pref: "東京", venue: "有明アリーナ", status: "終了" },
  { date: "11/7(土)・8(日)", pref: "兵庫", venue: "GLION ARENA KOBE", status: "終了", href: "/blog/glion-arena-kobe-guide" },
  { date: "11/21(土)・22(日)", pref: "香川", venue: "あなぶきアリーナ香川", status: "終了" },
  { date: "11/28(土)・29(日)", pref: "広島", venue: "広島グリーンアリーナ", status: "11/29 は中止 → 振替公演あり（時期は後日発表）" },
  { date: "12/12(土)・13(日)", pref: "福岡", venue: "マリンメッセ福岡A館", status: "延期 → 振替は後日発表", href: "/blog/marine-messe-fukuoka-guide" },
  { date: "12/19(土)・20(日)", pref: "愛知", venue: "IGアリーナ", status: "予定どおり開催", href: "/blog/ig-arena-guide" },
  { date: "2027/1/23(土)・24(日)", pref: "大阪", venue: "京セラドーム大阪", status: "これから", href: "/blog/kyocera-dome-osaka-guide" },
  { date: "2027/2/6(土)・7(日)", pref: "東京", venue: "東京ドーム", status: "これから（ツアー最終）", href: "/blog/tokyo-dome-guide" },
];

export default function Page() {
  return (
    <OshiArticleLayout
      post={post}
      theme="bump"
      heading={
        <>
          BUMP OF CHICKEN「Ratio Clavis」<mark>グッズ</mark>ガイド
        </>
      }
      heroLead="結成30周年のツアー「BUMP OF CHICKEN TOUR 2026-2027 Ratio Clavis」。会場で売られるグッズ全26種の価格と合計、LINE で取る整理券の日程、通販限定のフィギュア（2/10まで）、残りの愛知・京セラドーム・東京ドームの情報を、公式の発表だけでまとめました。"
      stickers={["30th Anniversary", "Ratio Clavis", "グッズ全26種", "京セラ・東京ドーム"]}
      heroExtra={
        <LiveCountdown
          shows={[
            { label: "京セラドーム大阪 整理券（一次・抽選）受付開始", start: "2027-01-18T18:00:00+09:00" },
            { label: "東京ドーム 整理券（一次・抽選）受付開始", start: "2027-02-01T18:00:00+09:00" },
            { label: "THE LIVING DEAD Limited Figure 受注締切", start: "2027-02-10T23:59:00+09:00" },
          ]}
        />
      }
      unofficialNote="この記事は、BUMP OF CHICKEN 公式サイト・30th Anniversary サイト・BUMP OF CHICKEN SHOP・グッズ販売整理券の案内ページをもとに ToolBoxJP 編集部がまとめた非公式のガイドです。アーティスト・主催者とは関係ありません。出かける前に必ず公式の最新情報を確認してください（2026年12月19日時点）。"
    >
      <p>
        BUMP OF CHICKEN の結成30周年ツアー「<strong>Ratio Clavis（ラティオ・クラビス）</strong>」は、2026年10月の宮城から始まり、<strong>2027年2月の東京ドーム</strong>まで全国10会場を回ります。
      </p>
      <p>
        グッズで迷いやすいのは3つ。<span className={s.hl}>会場では LINE で取る「グッズ販売整理券」が必要な時間帯があること</span>、<strong>ポスターやフィギュアなど5アイテムは通販でしか買えないこと</strong>、そして<strong>会場のグッズも全部、ツアーが終わったあとに通販で扱われる予定</strong>であることです。
      </p>

      <Tldr
        items={[
          <>残りは 愛知 IGアリーナ（12/19・20）、京セラドーム大阪（2027/1/23・24）、東京ドーム（2/6・7）。広島 11/29 と福岡 12/12・13 は振替を後日発表</>,
          <>会場グッズは全26種。1つずつ買うと合計 79,800円（色違いは1つ、ランダムは1回分）</>,
          <>整理券は LINE で申し込む。一次は抽選（公演の5日前 18:00〜翌日 23:59）、二次は先着（2日前 18:00〜）</>,
          <>通販限定の THE LIVING DEAD Limited Figure（40,000円）は 2027/2/10 23:59 まで受注。全商品はツアー後に通販予定</>,
        ]}
      />

      <MochicoListCard items={list.items} campaign={CAMPAIGN} placement="intro" href={list.listUrl} tour={TOUR} goodsCount={list.items.length} />

      <Toc items={TOC} />

      <H2 id="schedule" num={1}>
        全10会場の日程と、延期・中止の状況
      </H2>
      <div className={s.tableWrap} role="region" aria-label="Ratio Clavis の日程" tabIndex={0}>
        <table className={s.table}>
          <thead>
            <tr>
              <th scope="col">日にち</th>
              <th scope="col">会場</th>
              <th scope="col">状況（12/19時点）</th>
            </tr>
          </thead>
          <tbody>
            {SCHEDULE.map((r) => (
              <tr key={r.venue}>
                <th scope="row">{r.date}</th>
                <td>
                  {r.pref}・{r.href ? <Link href={r.href}>{r.venue}</Link> : r.venue}
                </td>
                <td>{r.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ul>
        <li>
          <strong>愛知（12/19・20）は予定どおり開催</strong>：ボーカル・ギターの藤原基央さんの喉の症状が回復したため、と 12/14 に発表されました。
        </li>
        <li>
          <strong>広島 11/29 は中止、福岡 12/12・13 は延期</strong>：振替公演の時期と、チケットの振替・払い戻しの方法は「後日あらためて」と案内されています（12/19 時点で未発表）。福岡の延期日にも、グッズ販売・ツアートラック展示・be there ブース・CD 販売は会場で 14:00〜18:30 に行われました。
        </li>
        <li>開場・開演の時間は、公式のツアーページの日程表には書かれていません。チケットの券面とチケット販売ページで確認してください。</li>
      </ul>
      <Stats
        items={[
          { num: <>16,500<small>円</small></>, label: "アリーナS指定（税込）" },
          { num: <>13,200<small>円</small></>, label: "スタンドA指定・着席指定・車椅子指定" },
          { num: <>8,800<small>円</small></>, label: "スタンドB ステージサイド指定" },
        ]}
      />
      <p className={s.tableNote}>行けなくなったときは、公式チケットトレードに出品できます（詳しくはツアーページ）。</p>

      <TravelFrame slug={post.slug} />

      <H2 id="goods" num={2}>
        会場グッズ全26種の価格と予算計算
      </H2>
      <p>
        会場で売られるのは、ツアーロゴの「Ratio Clavis」シリーズ、結成30周年の「30th」シリーズ、マスコットの「NICOLE（ニコル）」、アルバム「jupiter」のアイテムです。欲しいものに<strong>チェックを入れると合計がその場で出ます</strong>。
      </p>
      <GoodsBudget items={VENUE_GOODS} listHref={list.listUrl ?? "/mochico"} listLabel="このリストを Mochico で使う（無料）" campaign={CAMPAIGN} />
      <p className={s.tableNote}>
        価格は 2026年12月19日に BUMP OF CHICKEN SHOP で確認（税込）。会場で売られるアイテムは公式のグッズラインナップ（2026年9月28日）によります。TEE とロングスリーブ TEE は WHITE・BLACK の2色を1つとして数え、ランダム商品は1回分で計算しています。
      </p>
      <div className={s.tableWrap} role="region" aria-label="グッズの合計金額" tabIndex={0}>
        <table className={s.table}>
          <thead>
            <tr>
              <th scope="col">まとめ</th>
              <th scope="col">種類</th>
              <th scope="col">1つずつ買うと</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">会場で売られる全部</th>
              <td>26種</td>
              <td>
                <strong>79,800円</strong>
              </td>
            </tr>
            <tr>
              <th scope="row">通販限定の5アイテム</th>
              <td>5種</td>
              <td>69,200円</td>
            </tr>
            <tr>
              <th scope="row">ぜんぶ合わせると</th>
              <td>31種</td>
              <td>149,000円</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className={s.tableNote}>
        公式ショップでは「30th Anniversary Sticker Sheet」が年代別の3商品（各700円）として並んでいるため、この記事でも Mochico のリストでも3種として数えています（2026年12月23日確認）。リストは通販限定の5アイテムも入れて全31点・149,000円です。
      </p>
      <ul>
        <li>
          <strong>いちばん高いのは</strong> 30th Logo Half Zip Hoodie（12,000円）。次が Mini CD Key Ring Set（8,000円）です。
        </li>
        <li>
          <strong>ランダムは2つ</strong>：Mini CD Key Ring と NICOLE Mini Figure Collection（各800円）。Mini CD Key Ring にはセット商品（8,000円）もあります（内容は商品ページで確認してください）。
        </li>
        <li>
          <strong>30th Anniversary Sticker Sheet は年代で3種</strong>（1996-2005／2006-2015／2016-2027・各700円）。3枚入りの Sticker Set（2,000円）とは別の商品です。
        </li>
        <li>
          <strong>子ども用</strong>は NICOLE Kids TEE（3,500円）。サイズはショップの商品ページで確認してください。
        </li>
      </ul>
      <Bubble>Mini CD Key Ring と NICOLE のフィギュアはランダム。Mochico に入れておけば、どれが出たかを種類ごとに残せるから、ダブりや交換のときに迷わないよ。</Bubble>

      <H2 id="online-only" num={3}>
        通販限定の5アイテム（フィギュアは2/10まで）
      </H2>
      <p>次の5つは<strong>ライブ会場では売られません</strong>。BUMP OF CHICKEN SHOP（be there 会員登録が必要・無料のフリープランでも買えます）で扱います。</p>
      <div className={s.tableWrap} role="region" aria-label="通販限定アイテム" tabIndex={0}>
        <table className={s.table}>
          <thead>
            <tr>
              <th scope="col">アイテム</th>
              <th scope="col">価格</th>
              <th scope="col">ポイント</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">THE LIVING DEAD Limited Figure</th>
              <td>40,000円</td>
              <td>完全受注生産。受付は 2027/2/10(水) 23:59 まで、1注文1点。お届けは 2027年8月下旬ごろから。原案イラストはすしおさん</td>
            </tr>
            <tr>
              <th scope="row">G-SHOCK×BUMP OF CHICKEN</th>
              <td>20,000円</td>
              <td>抽選販売。12/19 時点でショップの表示は SOLD OUT</td>
            </tr>
            <tr>
              <th scope="row">Posing Mascot NICOLE</th>
              <td>6,000円</td>
              <td>ポーズが付けられる NICOLE のマスコット</td>
            </tr>
            <tr>
              <th scope="row">NICOLE Food Storage Container</th>
              <td>2,000円</td>
              <td>be there more 会員限定</td>
            </tr>
            <tr>
              <th scope="row">jupiter B2 Poster</th>
              <td>1,200円</td>
              <td>—</td>
            </tr>
          </tbody>
        </table>
      </div>
      <Card kind="info" label="会場のグッズもツアー後に通販予定">
        <p>整理券の案内ページには「全商品ツアー終了後に通販での取り扱いも予定」とあります。会場に行けない人や、整理券が取れなかった人は、ツアー最終日（2/7）のあとのお知らせを待つのも手です。詳細は「ツアー終了後にご案内」とされています。</p>
      </Card>
      <Card kind="caution" label="フィギュアは会場のサンプルと違う場合あり">
        <p>グッズ売場に展示されている THE LIVING DEAD Limited Figure は試作品で、実際の商品とは仕様・デザインが変わることがあると案内されています。注文の変更・キャンセルはできません。</p>
      </Card>

      <ArticleAd />

      <H2 id="seiriken" num={4}>
        グッズ販売整理券（LINE）の取り方
      </H2>
      <p>
        会場の混雑をやわらげるため、<strong>LINE アプリでデジタル整理券を受け付けています</strong>。「整理券対応時間」に買いたい人は整理券が必要です。LINE の公式アカウントを友だち追加しただけでは申し込みにならないので、受付期間中に手続きを最後まで終えてください。
      </p>
      <Figure caption="編集部作成。日程は整理券の公式案内ページ（info.mogily.me）によります。">
        <SeirikenFlow />
      </Figure>
      <div className={s.tableWrap} role="region" aria-label="残りの会場の整理券受付日程" tabIndex={0}>
        <table className={s.table}>
          <thead>
            <tr>
              <th scope="col">会場</th>
              <th scope="col">一次受付（抽選）</th>
              <th scope="col">番号発表／二次（先着）</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">IGアリーナ（12/19・20）</th>
              <td>12/14(月) 18:00〜12/15(火) 23:59</td>
              <td>12/17(木) 12:00／12/17(木) 18:00〜</td>
            </tr>
            <tr>
              <th scope="row">京セラドーム大阪（1/23・24）</th>
              <td>
                <strong>1/18(月) 18:00〜1/19(火) 23:59</strong>
              </td>
              <td>1/21(木) 12:00／1/21(木) 18:00〜</td>
            </tr>
            <tr>
              <th scope="row">東京ドーム（2/6・7）</th>
              <td>
                <strong>2/1(月) 18:00〜2/2(火) 23:59</strong>
              </td>
              <td>2/4(木) 12:00／2/4(木) 18:00〜</td>
            </tr>
          </tbody>
        </table>
      </div>
      <ul>
        <li>
          <strong>一次は抽選</strong>。時間枠ごとに定員があり、<strong>1日あたり3枠まで申し込めます（当たるのは1枠だけ）</strong>。希望の枠が混んでいると外れることがあるので、複数の枠に申し込むのがすすめられています。
        </li>
        <li>
          <strong>二次は先着</strong>。一次の最後の番号の次から配られます。一次で定員に達した時間枠は受け付けません。一次で当たった人は、同じ会場の二次では取れません。二次で取れるのも1日1枠だけです。
        </li>
        <li>
          <strong>1枚で入れるのは1人</strong>。小学生以下の子どもは一緒に売場に入れますが、個数制限のある商品は整理券を持つ1人分だけです。
        </li>
        <li>券面の「集合予定時間」に売場へ。販売の状況によっては早めに呼ばれることがあり、QR コードが表示されたら入れます。こまめに整理券の画面を確認しましょう。</li>
        <li>一度使った整理券で、整理券対応時間中にもう一度入ることはできません。買い忘れたときは、整理券対応が終わったあとの販売を使います。</li>
        <li>LINE を入れていない人は、整理券対応が終わったあとの販売か、ツアー後の通販を使うよう案内されています。スクリーンショットなどでの譲渡は禁止です。</li>
        <li>整理券は在庫を約束するものではありません。</li>
      </ul>

      <H2 id="buy" num={5}>
        会場で買うときのルール
      </H2>
      <ul>
        <li>
          <strong>袋は配られません。</strong>エコバッグを持っていきましょう（Logo Eco Bag & Pouch Set を最初に買って使う手もあります）。
        </li>
        <li>売場の中での並び直しは禁止です。</li>
        <li>受け取ったときに、商品・色・サイズ・おつりをその場で確認します。売場を離れたあとや後日の連絡には対応できないとされています。</li>
        <li>不良品は良品と交換。公演のあとに気づいた場合は購入から7日以内に、不良の分かる写真を付けて公式の窓口へメールで連絡します（宛先は公式の案内ページに書かれています）。</li>
        <li>
          販売の時間は会場ごとに案内されます。福岡の延期日は 14:00〜18:30 で、グッズ販売のほか<strong>ツアートラックの展示・be there ブース・CD 販売</strong>があり、<strong>フォトスポットはありませんでした</strong>。愛知はエリアマップ（12/17 公開）で場所が案内されています。
        </li>
        <li>
          <strong>be there magazine</strong>：各会場で be there more 会員に『be there magazine』がプレゼントされます。
        </li>
      </ul>

      <H2 id="venues" num={6}>
        会場ガイド（IGアリーナ・京セラドーム・東京ドーム）
      </H2>
      <p>残りの会場の行き方・コインロッカー・帰りの混雑は、会場ごとのガイドにまとめています。</p>
      <ul>
        <li>
          <Link href="/blog/ig-arena-guide">IGアリーナ ガイド</Link>：名城公園駅の「出てすぐ」。駐車場はなく、館内の飲食は完全キャッシュレス。
        </li>
        <li>
          <Link href="/blog/kyocera-dome-osaka-guide">京セラドーム大阪 ガイド</Link>：ドーム前千代崎駅・大正駅からの歩き方と、帰りの混雑の避け方。
        </li>
        <li>
          <Link href="/blog/tokyo-dome-guide">東京ドーム ガイド</Link>：水道橋・後楽園からの入り方と、ゲートごとの動き方。
        </li>
      </ul>

      <H2 id="title" num={7}>
        ツアータイトル「Ratio Clavis」の意味
      </H2>
      <p>
        「Ratio Clavis」はラテン語で<strong>「鍵の理由」</strong>。藤原基央さんがツアーサイトに寄せた文章によると、メンバーの増川弘明さん（チャマ）が「次のツアーはなんだか“鍵”って感じがする」と言ったことがきっかけでした。
      </p>
      <p>
        結成したときから4人が持っている「鍵」と、その鍵で開けていく「扉」。30年歩いてきたバンドが、その鍵を持っている理由と向き合うツアーだ、という趣旨がつづられています。読み方は「ラティオ・クラビス」（かっこよく書けばラティオ・クラヴィス）だそうです。全文はツアーサイトで読めます。
      </p>

      <H2 id="items" num={8}>
        持ち物チェックリスト
      </H2>
      <Checklist
        title="Ratio Clavis の持ち物"
        icon={<KeyRound size={18} strokeWidth={2} />}
        items={[
          { must: true, text: "チケット（スマホ）と充電", why: "整理券の QR も LINE で表示する" },
          { must: true, text: "LINE アプリ（整理券を取った人）", why: "スクショでは入れない" },
          { must: true, text: "エコバッグ", why: "売場で袋は配られない" },
          { text: "Ratio Clavis Tour Sports Towel や Bangle（当日に身につけるなら先に買う）" },
          { text: "モバイルバッテリー", why: "整理券の呼び出しをこまめに確認する" },
          { text: "防寒着", why: "冬の物販や入場は屋外で待つことがある" },
        ]}
      />

      <MochicoNudge title="30周年のグッズを記録しておくなら" campaign={CAMPAIGN}>
        <p>Mochico（モチコ）は、買ったグッズを公演ごとに記録できる無料のツールです。ランダムのキーリングやフィギュアの種類、ダブりがすぐ分かります。</p>
      </MochicoNudge>

      <MochicoListCard items={list.items} campaign={CAMPAIGN} placement="footer" href={list.listUrl} tour={TOUR} goodsCount={list.items.length} note="通販限定の5アイテムも入った全31点のリストです。愛知で買ったものを記録しておくと、京セラドーム・東京ドームの前に、持っていないものだけを確認できます。" />

      <OfficialLinks
        items={[
          { href: "https://bumpofchicken-30th.com/tour/", title: "TOUR 2026-2027 Ratio Clavis（日程・チケット）", icon: <Ticket size={18} strokeWidth={2} /> },
          { href: "https://www.bumpofchicken.com/news/news/3977", title: "グッズラインナップ", icon: <ShoppingBag size={18} strokeWidth={2} /> },
          { href: "https://info.mogily.me/bumpofchicken_ratioclavis/", title: "グッズ販売整理券の受付について", icon: <Users size={18} strokeWidth={2} /> },
          { href: "https://shop.bumpofchicken.com/", title: "BUMP OF CHICKEN SHOP（通販）", icon: <Package size={18} strokeWidth={2} /> },
        ]}
      />
      <Sources
        items={[
          { href: "https://bumpofchicken-30th.com/tour/", label: "BUMP OF CHICKEN 30th Anniversary「TOUR 2026-2027 Ratio Clavis」（スケジュール・チケット料金・ツアータイトルについて）2026年12月19日確認" },
          { href: "https://www.bumpofchicken.com/news/news/3977", label: "BUMP OF CHICKEN 公式サイト「グッズラインナップを公開しました」（2026年9月28日）" },
          { href: "https://shop.bumpofchicken.com/", label: "BUMP OF CHICKEN SHOP（各商品の価格）2026年12月19日確認" },
          { href: "https://info.mogily.me/bumpofchicken_ratioclavis/", label: "「BUMP OF CHICKEN TOUR 2026-2027 Ratio Clavis 整理券受付について」（会場ごとの受付日程・整理券とグッズ販売のルール）2026年12月19日確認" },
          { href: "https://www.bumpofchicken.com/news/news/4282", label: "BUMP OF CHICKEN 公式サイト「THE LIVING DEAD Limited Figure について」（2026年11月24日）" },
          { href: "https://www.bumpofchicken.com/news/news/4367", label: "BUMP OF CHICKEN 公式サイト「愛知公演開催のお知らせ」（2026年12月14日）" },
          { href: "https://www.bumpofchicken.com/news/news/4335", label: "BUMP OF CHICKEN 公式サイト「福岡公演延期のお知らせ」（2026年12月7日）" },
          { href: "https://www.bumpofchicken.com/news/news/4336", label: "BUMP OF CHICKEN 公式サイト「福岡公演の会場におけるグッズ販売等に関するご案内」（2026年12月7日）" },
          { href: "https://www.bumpofchicken.com/news/news/4313", label: "BUMP OF CHICKEN 公式サイト「11月29日広島公演の中止と振替公演について」（2026年11月29日）" },
          { href: "https://www.bumpofchicken.com/news/news/4383", label: "BUMP OF CHICKEN 公式サイト「愛知公演のエリアマップを公開しました」（2026年12月17日）" },
        ]}
      />
    </OshiArticleLayout>
  );
}
