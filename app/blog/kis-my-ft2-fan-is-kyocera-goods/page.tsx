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
  Tldr,
  Toc,
  oshiStyles as s,
  type TocItem,
} from "../_components/oshi/OshiArticle";
import { GoodsBudget, LiveCountdown } from "../_components/oshi/LiveWidgets";
import { LIVE_LISTS } from "../_components/oshi/live-lists";
import { DateCards } from "../_components/oshi/DateCards";

const post = getBlogPost("kis-my-ft2-fan-is-kyocera-goods")!;
const list = LIVE_LISTS.kismy;
const listHref = list.listUrl ?? "/mochico";

export const metadata = mochicoArticleMeta(post, [
  "キスマイ ドームツアー グッズ",
  "Kis-My-Ft2 fan IS グッズ",
  "キスマイ 京セラドーム 2026",
  "キスマイ グッズ 値段",
  "キスマイ ペンライト",
  "スクリ～マ～ズ グッズ",
  "MERCH MARKET キスマイ",
]);

const TOC: TocItem[] = [
  { id: "schedule", label: "ドームツアーの日程（大阪→東京）" },
  { id: "goods", label: "グッズ全11アイテムと予算計算" },
  { id: "sale", label: "通販①は終了、次は2/23から。会場は整理券制" },
  { id: "light", label: "ペンライトは2024年からの同じ商品" },
  { id: "prep", label: "クリスマスの京セラドームの準備" },
];

/** 自作の図：買い方の流れ（通販2回と会場販売） */
function SaleFlow() {
  return (
    <DateCards
      id="km"
      title="fan IS ドームツアー グッズの買い方の流れ"
      desc="事前のオンライン販売は11月25日12時から12月1日23時まで、発送は12月14日から18日。京セラドームの公演は12月25日と26日で、会場販売はアプリの入場整理券が必要で、予約は12月17日19時から先着順。事後のオンライン販売は2027年2月23日19時から3月1日23時までで、スペシャルBOXは販売なし。"
      cards={[
        { date: "11/25(水)〜12/1(火) 23:00", title: "オンライン販売①", note: "MERCH MARKET で注文", fill: "#d6246e", ink: "#fff" },
        { date: "12/14(月)〜12/18(金)", title: "①の発送", note: "京セラドームの公演前に届く予定", fill: "#ffc2da", ink: "#5a1250" },
        { date: "12/25(金)・12/26(土)", title: "京セラドーム大阪の会場販売", note: "アプリの入場整理券が必要（予約は12/17 19:00〜・先着）", fill: "#5a1250", ink: "#fff" },
        { date: "2027/2/23(火・祝)〜3/1(月) 23:00", title: "オンライン販売②", note: "スペシャル BOX は販売なし", fill: "#ffe7a8", ink: "#3b2a12" },
      ]}
    />
  );
}

export default function Page() {
  return (
    <OshiArticleLayout
      post={post}
      theme="kismy"
      heading={
        <>
          Kis-My-Ft2「fan IS・・・・・・」<mark>ドームツアー</mark>のグッズガイド
        </>
      }
      heroLead="Kis-My-Ft2 のドームツアーが、クリスマスの京セラドーム大阪から始まります。公演前に届くオンライン販売①は 12/1 で終了し、次は 2027/2/23 から。会場はアプリの整理券制で、ペンライトは2024年から同じものが使えます。"
      stickers={["💋 fan IS", "🎄 京セラドーム", "🛍️ 全11アイテム", "📅 12/25・12/26"]}
      heroExtra={
        <LiveCountdown
          shows={[
            { label: "オンライン販売①のしめきり（12/1 23:00）", start: "2026-12-01T23:00:00+09:00" },
            { label: "12/25(金) 京セラドーム大阪の開演", start: "2026-12-25T18:00:00+09:00" },
            { label: "12/26(土) 京セラドーム大阪の開演", start: "2026-12-26T15:00:00+09:00" },
          ]}
        />
      }
      unofficialNote="この記事は、STARTO ENTERTAINMENT のツアーページ、avex の Kis-My-Ft2 公式サイト、音楽ニュースなどをもとに ToolBoxJP 編集部がまとめた非公式のガイドです。出演者・主催者とは関係ありません。会場販売の整理券や販売場所は「決まり次第お知らせ」です。出かける前に必ず公式の最新情報を確認してください（2026年12月22日時点）。"
    >
      <p>
        Kis-My-Ft2 の「Kis-My-Ft2 DOME TOUR 2026-2027 fan IS・・・・・・」は、<strong>12月25日(金)・26日(土)の京セラドーム大阪</strong>から始まり、2027年2月の東京ドームまで続くドームツアー。タイトルは、2026年のアリーナツアー「LIVE TOUR 2026 fan IS・・・・・・」と同じです。
      </p>
      <p>
        グッズの<span className={s.hl}>オンライン販売①は 12/1(火) 23:00 で受付を終了</span>しました。ここから京セラドームの公演までに買うなら<strong>会場販売</strong>で、アプリの入場整理券が必要です（予約は 12/17(木) 19:00 に始まった先着順）。次のオンライン販売②は 2027/2/23 からです。
      </p>

      <Tldr
        items={[
          <>京セラドーム大阪は 12/25(金) 18:00・12/26(土) 15:00 開演。会場の入場整理券は先着で、予約は 12/17 19:00 に開始</>,
          <>オンライン販売①は 12/1 で終了（発送は 12/14〜18）。次は②の 2027/2/23〜3/1。会場販売は「MERCH MARKET Goods App」の整理券制</>,
          <>会場・通販とも 1人1商品2点まで。ペンライトは2024年・2025年・2026年と同じ商品</>,
        ]}
      />

      <MochicoListCard items={list.items} campaign="kis-my-ft2-fan-is-kyocera-goods" placement="intro" href={list.listUrl} tour="Kis-My-Ft2「fan IS・・・・・・」" goodsCount={list.items.length} />

      <Toc items={TOC} />

      <H2 id="schedule" num={1}>
        ドームツアーの日程（大阪→東京）
      </H2>
      <div className={s.tableWrap} role="region" aria-label="ドームツアーの日程" tabIndex={0}>
        <table className={s.table}>
          <thead>
            <tr>
              <th scope="col">会場</th>
              <th scope="col">日程</th>
              <th scope="col">開演</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">京セラドーム大阪</th>
              <td>12/25(金)</td>
              <td>18:00</td>
            </tr>
            <tr>
              <th scope="row">京セラドーム大阪</th>
              <td>12/26(土)</td>
              <td>15:00</td>
            </tr>
            <tr>
              <th scope="row">東京ドーム</th>
              <td>2027/2/21(日)・2/22(月)・2/23(火・祝)</td>
              <td>17:00・18:00・17:00</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className={s.tableNote}>出典：STARTO ENTERTAINMENT のツアーページ「SCHEDULE」（2026年12月22日確認）。開場時間は「開演時間の2時間前を予定」とされています。</p>
      <Stats
        items={[
          { num: <>11,000<small>円</small></>, label: "ファミリークラブ会員チケット（税込）" },
          { num: <>2<small>会場</small></>, label: "京セラドーム大阪・東京ドーム" },
          { num: <>12th</>, label: "アルバム「Kis SCENE」" },
          { num: <>2<small>点</small></>, label: "1人1商品の上限" },
        ]}
      />
      <p>
        会場の行き方やロッカーは「<Link href="/blog/kyocera-dome-osaka-guide">京セラドーム大阪 完全ガイド</Link>」、2月の東京公演は「<Link href="/blog/tokyo-dome-guide">東京ドーム完全ガイド</Link>」で解説しています。
      </p>

      <H2 id="goods" num={2}>
        グッズ全11アイテムと予算計算
      </H2>
      <p>
        欲しいものに<strong>チェックを入れると合計がその場で出ます</strong>。ジャンボうちわとアクリルスタンドは個人6種、前髪くりっぷは6種で、表示はいずれも1つの価格です。
      </p>
      <GoodsBudget items={list.items} listHref={listHref} campaign="kis-my-ft2-fan-is-kyocera-goods" />
      <p className={s.tableNote}>価格は STARTO のツアーページ（税込）をもとに作成した Mochico のリストの内容です。</p>
      <div className={s.tableWrap} role="region" aria-label="ドーム公演の新アイテム" tabIndex={0}>
        <table className={s.table}>
          <caption>ドーム公演で新しく出るアイテム（公式の ★ 印）</caption>
          <tbody>
            <tr>
              <th scope="row">COSTUME BOOK</th>
              <td>5,500円。アリーナツアー「LIVE TOUR 2026 fan IS・・・・・・」の衣装の本</td>
            </tr>
            <tr>
              <th scope="row">ジャンボうちわ（個人6種）</th>
              <td>各800円</td>
            </tr>
            <tr>
              <th scope="row">こっそりスクリ～マ～ズのアクリルスタンド（個人6種）</th>
              <td>各1,600円</td>
            </tr>
            <tr>
              <th scope="row">キスマイフォト</th>
              <td>500円</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Tシャツ（5,200円）・スポーツタオル（3,000円）・ショッピングバッグ（4,000円）など、★ のないものはアリーナツアーから続くアイテムです。
      </p>
      <Bubble>同じ「fan IS」でも、アリーナで買ったものとドームで新しく出たものが混ざりやすいよ。Mochicoのリストに参加して、持っているものにチェックを付けておくと買いすぎを防げるよ。</Bubble>

      <H2 id="sale" num={3}>
        通販①は終了、次は2/23から。会場は整理券制
      </H2>
      <Figure caption="編集部作成。日程は STARTO のツアーページのグッズ情報によります。">
        <SaleFlow />
      </Figure>
      <ul>
        <li>
          <strong>オンライン販売①（受付終了）：</strong>「MERCH MARKET」で 11/25(水) 12:00〜12/1(火) 23:00 に受け付けました。発送は 12/14(月)〜12/18(金) なので、注文した人は京セラドームの公演前に届く予定です。
        </li>
        <li>
          <strong>オンライン販売②：</strong>2027/2/23(火・祝) 19:00〜3/1(月) 23:00。<strong>スペシャル BOX は事後の販売がありません</strong>。COSTUME BOOK とペンライトは売り切れ次第終了です。
        </li>
        <li>
          <strong>会場販売：</strong>入場整理券が必要で、アプリ「MERCH MARKET Goods App」から申し込みます（会員登録が必要・事前登録できます）。<strong>京セラドーム大阪の予約は 12/17(木) 19:00 に始まりました</strong>。先着順で、受付期間内でも定員に達すると終了します。各販売日とも1アカウント1人1回、本人だけが入場でき、チケットがない人も申し込めます。整理券があっても売り切れの場合があります。アプリで事前にグッズリストを作ると、会場で二次元コードを見せるだけで買えます（アプリなしでも購入は可能）。販売時間・支払い方法は公式ページに書かれていません（未発表）。東京公演の予約は「詳細が決まり次第お知らせ」です。
        </li>
        <li>
          <strong>購入制限：</strong>会場・オンラインストアともに<strong>1人1商品2点まで</strong>。
        </li>
      </ul>
      <Card kind="caution" label="スペシャル BOX は会場だけ">
        <p>カレンダーとフォトカードブックの「スペシャル BOX（7,500円）」は、ツアー後のオンライン販売がありません。オンライン販売①（〜12/1）は終わったので、<strong>ここから買えるのは会場だけ</strong>です。</p>
      </Card>

      <ArticleAd />

      <H2 id="light" num={4}>
        ペンライトは2024年からの同じ商品
      </H2>
      <ul>
        <li>オリジナルペンライト（6,000円）は、<strong>2024年・2025年・2026年のものと同じ商品</strong>です。持っている人は買い直さなくても使えます。</li>
        <li>公式は、使う前に点灯を確認すること、連続点灯は約4時間であることを案内しています。</li>
        <li>
          くり返し使うときは、<strong>公演ごとに新しいアルカリ乾電池3本</strong>に入れ替えるのがおすすめです。
        </li>
      </ul>
      <Card kind="memo" label="12/3 からは「はぴぬい」も">
        <p>デビュー15周年の企画「Kis-My-Ft2×Choose My Memory」の第2弾として、ファンの投票で衣装を選んだ「Kis-My-Ft2はぴぬい」（個人6種・各3,500円）が 12/3(木) から販売されます（ファミクラストア）。ツアーグッズとは別の商品です。</p>
      </Card>

      <H2 id="prep" num={5}>
        クリスマスの京セラドームの準備
      </H2>
      <p>
        12/25 は金曜の夜、12/26 は土曜の昼。京セラドーム周辺はクリスマスの買い物客も多く、ドーム前のロッカーは早く埋まります。荷物は難波・心斎橋など少し離れた駅のロッカーかホテルに預けるのがおすすめです。
      </p>
      <Checklist
        title="fan IS 京セラドームの持ち物"
        icon="💋"
        items={[
          { must: true, text: "チケットと本人確認書類" },
          { text: "MERCH MARKET Goods App の整理券", why: "会場でグッズを買うときに必要" },
          { text: "オリジナルペンライトと新品のアルカリ乾電池3本", why: "連続点灯は約4時間" },
          { text: "ジャンボうちわ" },
          { text: "防寒着", why: "12/25 は夜の終演。帰りの駅までは寒い" },
          { text: "モバイルバッテリー", why: "整理券もチケットもスマホで使う" },
        ]}
      />
      <MochicoListCard items={list.items} campaign="kis-my-ft2-fan-is-kyocera-goods" placement="footer" href={list.listUrl} tour="Kis-My-Ft2「fan IS・・・・・・」" goodsCount={list.items.length} note="大阪で買ったグッズを Mochico のリストに残しておくと、2月の東京ドームの前に、持っていないものだけを確認できます。" />

      <OfficialLinks
        items={[
          { href: "https://starto.jp/s/p/live/10594", title: "STARTO「fan IS・・・・・・」ツアーページ", icon: "💋" },
          { href: "https://avexnet.jp/contents/KMFT2-XXXX-XXXX/news/1135321", title: "Kis-My-Ft2 公式（avex）ドームツアー開催決定", icon: "📣" },
          { href: "https://famikura-store.jp/s/j/page/merchmarket", title: "MERCH MARKET（オンライン販売）", icon: "🛍️" },
        ]}
      />
      <Sources
        items={[
          { href: "https://starto.jp/s/p/live/10594", label: "STARTO ENTERTAINMENT「Kis-My-Ft2 DOME TOUR 2026-2027 fan IS・・・・・・」（日程・グッズ・価格・購入制限・入場整理券予約・オンライン販売・ペンライトの注意）2026年12月22日確認" },
          { href: "https://avexnet.jp/contents/KMFT2-XXXX-XXXX/news/1135321", label: "Kis-My-Ft2 OFFICIAL WEBSITE（avex）「ドームツアー開催決定！」（2026年8月10日）" },
          { href: "https://natalie.mu/music/news/690443", label: "音楽ナタリー「Kis-My-Ft2がドーム公演日程発表 アルバムタイトルは「Kis SCENE」に決定」" },
          { href: "https://news.yahoo.co.jp/articles/4b0019f616215d54b5ab7cbe58a703ae434ef6da", label: "Yahoo!ニュース（音楽ナタリー配信）" },
          { href: "https://famikura-store.jp/s/j/diary/detail/6072", label: "ファミクラストア「Kis-My-Ft2×Choose My Memory／はぴぬいcollection」" },
        ]}
      />
    </OshiArticleLayout>
  );
}
