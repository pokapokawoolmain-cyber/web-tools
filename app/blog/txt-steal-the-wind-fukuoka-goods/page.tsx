import Link from "next/link";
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
  OfficialLinks,
  OshiArticleLayout,
  Sources,
  Stats,
  Timeline,
  Tldr,
  Toc,
  oshiStyles as s,
  type TocItem,
} from "../_components/oshi/OshiArticle";
import { TravelFrame } from "@/components/affiliate/frames";
import { GoodsBudget, LiveCountdown } from "../_components/oshi/LiveWidgets";
import { LIVE_LISTS } from "../_components/oshi/live-lists";
import { DateCards } from "../_components/oshi/DateCards";

const post = getBlogPost("txt-steal-the-wind-fukuoka-goods")!;
const list = LIVE_LISTS.txt;
const listHref = list.listUrl ?? "/mochico";

export const metadata = mochicoArticleMeta(post, [
  "TXT 福岡 グッズ",
  "TOMORROW X TOGETHER STEAL THE WIND グッズ",
  "TXT ドームツアー 2026",
  "TXT POP UP 福岡 PARCO",
  "TXT PayPayドーム",
  "STEAL THE WIND 日本 日程",
  "TXT ライブビューイング 12月20日",
]);

const TOC: TocItem[] = [
  { id: "schedule", label: "日本4都市8公演の日程とチケット" },
  { id: "goods", label: "グッズ全27アイテムと予算計算" },
  { id: "buy", label: "買い方：予約販売・POP UP STORE・会場販売" },
  { id: "popup", label: "POP UP STORE（福岡・東京・大阪）" },
  { id: "events", label: "ハイタッチ会・ライブビューイング" },
  { id: "day", label: "公演の持ち物" },
];

const SHOWS = [
  { d: "12/19(土)", v: "みずほPayPayドーム福岡", o: "15:00", t: "17:00", href: "/blog/paypay-dome-fukuoka-guide" },
  { d: "12/20(日)", v: "みずほPayPayドーム福岡", o: "14:00", t: "16:00", href: "/blog/paypay-dome-fukuoka-guide" },
  { d: "2027/1/7(木)", v: "東京ドーム", o: "16:00", t: "18:00", href: "/blog/tokyo-dome-guide" },
  { d: "1/8(金)", v: "東京ドーム", o: "16:00", t: "18:00", href: "/blog/tokyo-dome-guide" },
  { d: "1/30(土)", v: "京セラドーム大阪", o: "15:00", t: "17:00", href: "/blog/kyocera-dome-osaka-guide" },
  { d: "1/31(日)", v: "京セラドーム大阪", o: "14:00", t: "16:00", href: "/blog/kyocera-dome-osaka-guide" },
  { d: "2/20(土)", v: "バンテリンドーム ナゴヤ", o: "15:00", t: "17:00", href: "/blog/vantelin-dome-nagoya-guide" },
  { d: "2/21(日)", v: "バンテリンドーム ナゴヤ", o: "15:00", t: "17:00", href: "/blog/vantelin-dome-nagoya-guide" },
];

/** 自作の図：POP UP STORE と公演の期間 */
function PopupBars() {
  return (
    <DateCards
      id="tx"
      title="POP UP STORE と公演の期間"
      desc="福岡のPOP UPは12月11日から21日、福岡公演は12月19日・20日。東京のPOP UPは12月23日から1月11日（12/31〜1/2休業）、大阪は1月16日から31日。愛知は開催予定。"
      cards={[
        { date: "12/11(金)〜12/21(月)", title: "福岡 POP UP（福岡PARCO）", note: "公演の前後に寄れる", fill: "#8be9e0", ink: "#0a3d3d" },
        { date: "12/19(土)・12/20(日)", title: "福岡公演（みずほPayPayドーム福岡）", note: "12/20 はライブビューイングも", fill: "#0a6b6b", ink: "#fff" },
        { date: "12/23(水)〜2027/1/11(月)", title: "東京 POP UP（神宮前）", note: "12/31〜1/2 は休業", fill: "#6aa7ff", ink: "#0b2350" },
        { date: "2027/1/16(土)〜1/31(日)", title: "大阪 POP UP（梅田）", note: "愛知は開催予定（詳細は後日）", fill: "#ffd6a8", ink: "#4a2a08" },
      ]}
    />
  );
}

export default function Page() {
  return (
    <OshiArticleLayout
      post={post}
      theme="txt"
      heading={
        <>
          TXT「STEAL THE WIND」<mark>グッズ</mark>ガイド
        </>
      }
      heroLead="TOMORROW X TOGETHER、3度目の日本ドームツアーは福岡を終えて、次は 1/7(木)・8(金) の東京ドームへ。Weverse Shop の会場受取とカプセルトイの時間、会場CDブースと東京限定フォトカード、神宮前の POP UP STORE、グッズ27アイテムの価格を、公式の案内からまとめました。"
      stickers={["🌬️ STEAL THE WIND", "🏟️ 4大ドーム", "🛍️ 全27アイテム", "📅 1/7・1/8 東京ドーム"]}
      heroExtra={
        <LiveCountdown
          shows={[
            { label: "12/11(金) 福岡 POP UP STORE のオープン", start: "2026-12-11T10:00:00+09:00" },
            { label: "12/19(土) 福岡の開演", start: "2026-12-19T17:00:00+09:00" },
            { label: "12/20(日) 福岡の開演", start: "2026-12-20T16:00:00+09:00" },
            { label: "1/7(木) 東京ドームの開演", start: "2027-01-07T18:00:00+09:00" },
          ]}
        />
      }
      unofficialNote="この記事は、TOMORROW X TOGETHER JAPAN OFFICIAL SITE・ライブビューイング公式サイトなどの公式発表をもとに ToolBoxJP 編集部がまとめた非公式のガイドです。出演者・主催者とは関係ありません。東京ドームの会場販売は 12/25 の公式発表をもとにしています（2026年12月26日確認）。出かける前に必ず公式の最新情報を確認してください。"
    >
      <p>
        TOMORROW X TOGETHER の5度目のワールドツアー「TOMORROW X TOGETHER WORLD TOUR ＜STEAL THE WIND＞」。“風”をテーマに、「流れを自分のものにする」という意味をこめたツアーです。日本では3度目のドームツアーで、福岡・東京・大阪・名古屋の4都市8公演を回ります。12/19・20 の福岡が終わり、<strong>次は 1/7(木)・8(金) の東京ドーム</strong>です。
      </p>
      <p>
        グッズは27アイテム（公式ペンライト VER.2 とカプセルトイを含む）。<span className={s.hl}>Weverse Shop の予約販売は 11/29 17:59 で終わり</span>、いまは東京・神宮前の POP UP STORE（12/23〜1/11、12/31〜1/2は休業）が開いています。
      </p>

      <Tldr
        items={[
          <>次の公演は<strong>東京ドーム 1/7(木)・8(金)</strong>。どちらも開場16:00・開演18:00</>,
          <>東京ドームのグッズは <strong>Weverse Shop の「会場受取サービス」</strong>。商品と受取時間の予約は 1/7 が10:00〜17:20、1/8 が11:00〜17:20。商品ページは 1/6(水) 17:00 公開予定</>,
          <>カプセルトイは1回600円、東京ドームの 22G常設テント。予約も整理券もいらない</>,
          <>東京ドームの<strong>会場CDブースは両日 9:30〜開演まで</strong>。東京限定のフォトカードと、ハイタッチ会が当たるスクラッチ</>,
          <>東京の POP UP STORE は神宮前で 1/11 まで。福岡の POP UP は 12/21 で終了</>,
        ]}
      />

      <MochicoListCard items={list.items} campaign="txt-steal-the-wind-fukuoka-goods" placement="intro" href={list.listUrl} tour="TXT「STEAL THE WIND」" goodsCount={list.items.length} />

      <Toc items={TOC} />

      <H2 id="schedule" num={1}>
        日本4都市8公演の日程とチケット
      </H2>
      <div className={s.tableWrap} role="region" aria-label="日本公演の日程（横にスクロールできます）" tabIndex={0}>
        <table className={s.table} style={{ minWidth: 540 }}>
          <thead>
            <tr>
              <th scope="col">日程</th>
              <th scope="col">会場</th>
              <th scope="col">開場</th>
              <th scope="col">開演</th>
            </tr>
          </thead>
          <tbody>
            {SHOWS.map((sh) => (
              <tr key={sh.d}>
                <th scope="row">{sh.d}</th>
                <td>
                  <Link href={sh.href}>{sh.v}</Link>
                </td>
                <td>{sh.o}</td>
                <td>{sh.t}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className={s.tableNote}>出典：TOMORROW X TOGETHER JAPAN OFFICIAL SITE の開催決定のお知らせ。会場名から各会場のガイドへ移動できます。</p>
      <TravelFrame slug={post.slug} />

      <Stats
        items={[
          { num: <>16,500<small>円</small></>, label: "指定席（税込）" },
          { num: <>27,500<small>円</small></>, label: "プレミアムシート（MOA 会員のアップグレード）" },
          { num: <>8<small>公演</small></>, label: "4大ドーム" },
          { num: <>3<small>歳〜</small></>, label: "チケットが必要（3歳未満は入場不可）" },
        ]}
      />

      <H2 id="goods" num={2}>
        グッズ全27アイテムと予算計算
      </H2>
      <p>欲しいものに<strong>チェックを入れると合計がその場で出ます</strong>。キャラクター「PPULBATU」のシュシュや、NEW ERA® とのコラボキャップもあります。</p>
      <GoodsBudget items={list.items} listHref={listHref} campaign="txt-steal-the-wind-fukuoka-goods" />
      <p className={s.tableNote}>価格は公式発表をもとに作成した Mochico のリストの内容です（税込）。LOCAL PPULBATU FIGURE KEYRING は福岡・東京・大阪・愛知の都市ごとのデザインです。カプセルトイは POP UP STORE では専用コインで回します。</p>
      <Bubble>コーデュロイジャケット（15,000円）とユニフォーム（7,800円）で予算が大きく変わるよ。冬のドームの物販列で着るなら、フーディーも人気になりそう。</Bubble>

      <H2 id="buy" num={3}>
        買い方：予約販売・POP UP STORE・会場販売
      </H2>
      <ul>
        <li>
          <strong>Weverse Shop の予約販売（終了）：</strong>一般は 11/27〜11/29 17:59。CAP 以外は 12/11 までに届く予定で、福岡公演に間に合います（TXT X NEW ERA CAP は 12/25〜12/30 に別送）。
        </li>
        <li>
          <strong>購入数（予約販売）：</strong>各商品3個まで。PHOTO CARD・PHOTO CARD 10SET・INSTANT PHOTO CARD・MINI IMAGE PICKET KEYRING・CAN BADGE・LOCAL PPULBATU FIGURE KEYRING は各10個まで。
        </li>
        <li>
          <strong>公演会場：</strong>東京ドームは、Weverse Shop で先に払う「会場受取サービス」とカプセルトイのブースで販売されます（下の表）。大阪・名古屋は「後日別途ご案内」とされています。
        </li>
      </ul>

      <h3>東京ドームのグッズ販売（1/7・8）</h3>
      <div className={s.tableWrap} role="region" aria-label="東京ドームのグッズ販売の時間" tabIndex={0}>
        <table className={s.table}>
          <thead>
            <tr>
              <th scope="col">ブース</th>
              <th scope="col">1/7(木)</th>
              <th scope="col">1/8(金)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">会場受取（注文・時間の予約）</th>
              <td>10:00〜17:20</td>
              <td>11:00〜17:20</td>
            </tr>
            <tr>
              <th scope="row">会場受取（受け取り）</th>
              <td>11:00〜17:30</td>
              <td>12:00〜17:30</td>
            </tr>
            <tr>
              <th scope="row">カプセルトイ（コイン購入）</th>
              <td>10:30〜17:20</td>
              <td>11:30〜17:20</td>
            </tr>
            <tr>
              <th scope="row">カプセルトイ（受け取り）</th>
              <td>11:00〜17:30</td>
              <td>12:00〜17:30</td>
            </tr>
          </tbody>
        </table>
      </div>
      <ol>
        <li>
          <strong>前もって</strong> Weverse Shop に会員登録（無料）し、アプリを最新にしておく。会員でないと使えません。
        </li>
        <li>
          <strong>1/6(水) 17:00 公開予定</strong>の商品ページで、ラインナップと購入制限を見る。
        </li>
        <li>
          <strong>当日</strong>、商品と受取時間を選んで支払う。支払いは PayPal・クレジットカード・スマホ決済（PayPay・メルペイ・au PAY・楽天ペイ）。
        </li>
        <li>
          <strong>予約した時間</strong>に会場のブースで受け取る。受け取らなかった注文は、その日のブース終了後に自動でキャンセルされます。
        </li>
      </ol>
      <ul>
        <li>
          <strong>その日のチケットがなくても使えます</strong>。注文する場所の制限もありません。
        </li>
        <li>
          <strong>購入制限</strong>：1人各3個まで（種類違いはそれぞれ3個）。PHOTO CARD・INSTANT PHOTO CARD・MINI IMAGE PICKET KEYRING・CAN BADGE は各10個、LOCAL PPULBATU FIGURE KEYRING は5個まで。
        </li>
        <li>
          <strong>カプセルトイ</strong>：1回600円。会場の QR から専用サイトを開き、クレジットカードか QR 決済でメダルを買います。1回20枚まで、1日3回（合計60枚）まで。場所は東京ドームの <strong>22G常設テント</strong>です。
        </li>
        <li>受け取りブースの場所は、公式のお知らせの本文には書かれていません（12/26 確認）。</li>
      </ul>

      <h3>東京ドームの会場CDブースと特典</h3>
      <ul>
        <li>
          <strong>時間</strong>：1/7(木)・8(金) とも <strong>9:30〜開演まで</strong>。東京ドームの会場CD販売ブースです。
        </li>
        <li>
          対象のCDを1枚買うごとに、東京公演限定のメンバー別フォトカード（全5種からランダム）1枚と、スクラッチカード1枚がもらえます。
        </li>
        <li>
          スクラッチで「当たり」が出ると、終演後の<strong>メンバー全員ハイタッチ会</strong>に参加できます。当たったら、受付時間のうちに特典引換所へ持っていきます。過ぎると無効です。
        </li>
        <li>
          「PERFECT STORM」と「7TH YEAR」を<strong>同時に</strong>1枚ずつ買うと、スクラッチがもう1枚増えます。別々の会計では増えません。2枚組の「公演記念セット」なら、スクラッチ3枚とフォトカード2枚です。
        </li>
      </ul>

      <ArticleAd />

      <H2 id="popup" num={4}>
        POP UP STORE（福岡・東京・大阪）
      </H2>
      <Figure caption="編集部作成。期間は公式のお知らせ（11/27 更新）によります。">
        <PopupBars />
      </Figure>
      <div className={s.tableWrap} role="region" aria-label="POP UP STORE（横にスクロールできます）" tabIndex={0}>
        <table className={s.table} style={{ minWidth: 560 }}>
          <thead>
            <tr>
              <th scope="col">都市</th>
              <th scope="col">期間・時間</th>
              <th scope="col">場所</th>
              <th scope="col">一般の先着予約</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">福岡</th>
              <td>12/11(金)〜12/21(月) 10:00〜20:30</td>
              <td>福岡PARCO 本館5F PARCO FACTORY</td>
              <td>12/4(金) 18:00〜</td>
            </tr>
            <tr>
              <th scope="row">東京</th>
              <td>12/23(水)〜1/11(月) 11:00〜19:00（12/31〜1/2休業）</td>
              <td>第9SYビル1F（渋谷区神宮前）</td>
              <td>12/16(水) 18:00〜</td>
            </tr>
            <tr>
              <th scope="row">大阪</th>
              <td>1/16(土)〜1/31(日) 11:00〜19:00</td>
              <td>シログチビル1-2F（大阪市北区角田町）</td>
              <td>1/11(月) 18:00〜</td>
            </tr>
          </tbody>
        </table>
      </div>
      <ul>
        <li>予約は Weverse Spot から。一般は1アカウント1日1枠1枚まで。予約の指定日時以外は予約なしでも入店できます（混雑時は整理券の場合あり）。</li>
        <li>1回の入店につき1会計まで。支払いは現金・クレジットカード・電子マネー（端末の状況で現金のみになる場合あり）。</li>
        <li>カプセルトイは専用コイン（レジで購入）が必要です。</li>
      </ul>
      <Card kind="point" label="東京ドームの前に POP UP へ">
        <p>神宮前の POP UP は 1/11 まで開いているので、東京ドーム公演（1/7・8）の前後に寄れます。12/31〜1/2 は休業です。</p>
      </Card>

      <H2 id="events" num={5}>
        ハイタッチ会・ライブビューイング
      </H2>
      <Timeline
        items={[
          { date: "12/1(火) 10:59 まで（終了）", text: "ハイタッチ会 第2回の応募（「PERFECT STORM」の対象商品を購入）" },
          { date: "12/10(木) 20:00 ごろ", text: "ハイタッチ会 第2回の当落発表（Meet Pass アプリ）", hot: true },
          { date: "12/9(水) 18:00〜12/16(水) 22:00", text: "ライブビューイングのプレリクエスト先着（ローソンチケット）" },
          { date: "12/20(日) 16:00", text: "福岡公演 2日目を全国の映画館で生中継" },
        ]}
      />
      <ul>
        <li>ハイタッチ会は終演後に行われ、当選者本人のみ。電子チケット「Meet Pass」と顔写真付き身分証（写真・コピー・期限切れ不可）が必要です。</li>
        <li>ライブビューイングは1人4枚まで。来場特典は「メモリアルチケット風カード」。ペンライトは常時点灯モードで、頭より高く振らないよう案内されています。</li>
        <li>公演の前日などに、ランタンを上げるイベント「THE MAGIC WORLD」も各都市で予定されています。</li>
      </ul>

      <H2 id="day" num={6}>
        公演の持ち物
      </H2>
      <Checklist
        title="STEAL THE WIND の持ち物"
        icon="🌬️"
        items={[
          { must: true, text: "チケット（スマホ）と身分証", why: "主催者の案内に従う" },
          { must: true, text: "Weverse Shop に会員登録したスマホ", why: "会場受取の注文・受け取りに使う" },
          { text: "OFFICIAL LIGHT STICK と単4アルカリ電池3本", why: "VER.2 は電池が付いていない" },
          { text: "Weverse Spot の POP UP 予約画面", why: "神宮前の POP UP に寄る人" },
          { text: "防寒着", why: "1月の夜は冷える" },
          { text: "モバイルバッテリー", why: "チケット・Meet Pass・決済でスマホを使う" },
        ]}
      />
      <p>ドームの行き方・帰りの混雑は「<Link href="/blog/tokyo-dome-guide">東京ドームのガイド</Link>」にまとめています。</p>
      <MochicoListCard items={list.items} campaign="txt-steal-the-wind-fukuoka-goods" placement="footer" href={list.listUrl} tour="TXT「STEAL THE WIND」" goodsCount={list.items.length} note="予約で頼んだもの・POP UPで買ったもの・会場で買ったものを、Mochicoのリスト1つでまとめてチェックできます。" />

      <OfficialLinks
        items={[
          { href: "https://txt-official.jp/news/4268e4e57ee0", title: "日本公演 開催決定（公式）", icon: "🌬️" },
          { href: "https://txt-official.jp/news/c770aef192cb", title: "POP-UP STORE（公式）", icon: "🏬" },
          { href: "https://txt-official.jp/news/250b79c331d9", title: "OFFICIAL MERCHANDISE 予約販売（公式）", icon: "🛍️" },
          { href: "https://api-liveviewing.com/txt_steal_the_wind_in_japan/", title: "ライブビューイング（公式）", icon: "🎬" },
        ]}
      />
      <Sources
        items={[
          { href: "https://txt-official.jp/news/4e690faf065f", label: "TOMORROW X TOGETHER JAPAN OFFICIAL SITE「OFFICIAL MERCHANDISE会場販売に関するご案内【東京公演】」（2026年12月25日）" },
          { href: "https://txt-official.jp/news/789af395ac25", label: "TOMORROW X TOGETHER JAPAN OFFICIAL SITE「東京公演 会場CD販売限定購入特典のご案内」2026年12月25日確認" },
          { href: "https://txt-official.jp/news/eb79577fc3f8", label: "TOMORROW X TOGETHER JAPAN OFFICIAL SITE「OFFICIAL MERCHANDISE 会場販売に関するご案内【福岡公演】」2026年12月25日確認" },
          { href: "https://txt-official.jp/news/4268e4e57ee0", label: "TOMORROW X TOGETHER JAPAN OFFICIAL SITE「日本公演 開催決定」（日程・開場/開演・チケット）" },
          { href: "https://txt-official.jp/news/250b79c331d9", label: "TOMORROW X TOGETHER JAPAN OFFICIAL SITE「OFFICIAL MERCHANDISE 予約販売」（ラインナップ・購入数・お届け）" },
          { href: "https://txt-official.jp/news/c770aef192cb", label: "TOMORROW X TOGETHER JAPAN OFFICIAL SITE「POP-UP STORE」（福岡・東京・大阪）" },
          { href: "https://txt-official.jp/news/02e45668dca1", label: "TOMORROW X TOGETHER JAPAN OFFICIAL SITE「ハイタッチ会」" },
          { href: "https://www.universal-music.co.jp/txt/news/2026-11-11/", label: "UNIVERSAL MUSIC JAPAN「公演終演後メンバー全員ハイタッチ会」" },
          { href: "https://api-liveviewing.com/txt_steal_the_wind_in_japan/", label: "ライブビューイング公式サイト「STEAL THE WIND IN JAPAN」" },
          { href: "https://kstyle.com/article.ksn?articleNo=2284007", label: "Kstyle「TOMORROW X TOGETHER、3度目の日本ドームツアー決定」（ツアーのコンセプト）" },
        ]}
      />
    </OshiArticleLayout>
  );
}
