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
import { TravelFrame } from "@/components/affiliate/frames";

const post = getBlogPost("naniwa-danshi-nd5-plus-countdown-goods")!;
const list = LIVE_LISTS.naniwa;
const listHref = list.listUrl ?? "/mochico";

export const metadata = mochicoArticleMeta(post, [
  "なにわ男子 カウコン グッズ",
  "なにわ男子 ND5+ グッズ",
  "なにわ男子 京セラドーム 年越し",
  "なにわ男子 ドーム グッズ 値段",
  "なにわ男子 カウントダウン 帰り",
  "なにわんだーくん グッズ",
  "なにわ男子 東京ドーム 1月",
]);

const TOC: TocItem[] = [
  { id: "schedule", label: "ND⁵⁺ の日程（大阪で年越し→東京）" },
  { id: "goods", label: "グッズ全9アイテムと予算計算" },
  { id: "sale", label: "オンライン販売①は終了、②は1/16から" },
  { id: "night", label: "22:00 開演のカウコン、帰りはどうする？" },
  { id: "prep", label: "年越しドームの持ち物" },
];

/** 自作の図：12/31 22:00 開演のカウコンの夜 */
function CountdownNight() {
  const X = (h: number) => 30 + ((h - 20) / 7) * 300; // 20:00〜27:00(=翌3:00)
  return (
    <svg viewBox="0 0 360 200" role="img" aria-labelledby="nd-title nd-desc">
      <title id="nd-title">12月31日 カウントダウン公演の夜の流れ</title>
      <desc id="nd-desc">12月31日22時に開演し、公演中に0時の年越しを迎える。終演は翌1月1日の深夜。大晦日は大阪メトロや JR が終夜運転をすることが多いが、2026年度の運行は各社の発表を確認する。</desc>
      <rect x="10" y="10" width="340" height="120" rx="14" fill="#14183a" />
      {[20, 22, 24, 26].map((h) => (
        <g key={h}>
          <line x1={X(h)} y1="22" x2={X(h)} y2="118" stroke="#2c3366" />
          <text x={X(h)} y="148" fontSize="10.5" fill="#5b5470" textAnchor="middle">
            {h >= 24 ? `${h - 24}:00` : `${h}:00`}
          </text>
        </g>
      ))}
      <rect x={X(22)} y="46" width={X(25) - X(22)} height="22" rx="8" fill="#c8102e" />
      <rect x={X(25)} y="46" width={X(25.6) - X(25)} height="22" rx="4" fill="#7a2140" />
      <text x={X(22) + 8} y="61" fontSize="11" fontWeight="900" fill="#fff">
        開演 22:00
      </text>
      <text x={X(25.6) + 6} y="61" fontSize="10" fill="#e8e0ff">
        終演は?
      </text>
      <line x1={X(24)} y1="30" x2={X(24)} y2="112" stroke="#ffd166" strokeWidth="3" />
      <text x={X(24) + 8} y="96" fontSize="12" fontWeight="900" fill="#ffd166">
        0:00 年越し
      </text>
      <text x={X(20) + 4} y="96" fontSize="10" fill="#c9c3e8">
        12/31(木)
      </text>
      <text x={X(26) + 4} y="112" fontSize="10" fill="#c9c3e8">
        1/1(金・祝)
      </text>
      <text x="14" y="172" fontSize="10.5" fill="#3e3756">
        終演時間は未発表。帰りの電車（終夜運転）は
      </text>
      <text x="14" y="190" fontSize="10.5" fill="#3e3756">
        大阪メトロ・JR の年末の発表を必ず確認
      </text>
    </svg>
  );
}

export default function Page() {
  return (
    <OshiArticleLayout
      post={post}
      theme="naniwa"
      heading={
        <>
          なにわ男子「ND⁵⁺」<mark>初の単独カウコン</mark>のグッズガイド
        </>
      }
      heroLead="なにわ男子、初めての単独カウントダウンコンサート。12/31 は 22:00 開演で、年越しは京セラドームの中です。会場のグッズ販売は 12/31 が 15:00〜22:00、1/1 が 12:00〜18:30（入場整理券が必要）。オンライン販売②は 2027/1/16 から。終演が深夜になる大晦日の帰り方も考えておきましょう。"
      stickers={["🎍 ND⁵⁺", "🏟️ 京セラドーム", "🛍️ 全9アイテム", "📅 12/31・1/1"]}
      heroExtra={
        <LiveCountdown
          shows={[
            { label: "オンライン販売①の受付開始（11/30 12:00）", start: "2026-11-30T12:00:00+09:00" },
            { label: "オンライン販売①のしめきり（12/6 23:00）", start: "2026-12-06T23:00:00+09:00" },
            { label: "12/31(木) カウコンの開演", start: "2026-12-31T22:00:00+09:00" },
            { label: "1/1(金・祝) 京セラドーム大阪の開演", start: "2027-01-01T18:00:00+09:00" },
            { label: "1/15(金) 東京ドームの開演", start: "2027-01-15T18:00:00+09:00" },
            { label: "1/16(土) 東京ドームの開演", start: "2027-01-16T17:00:00+09:00" },
          ]}
        />
      }
      unofficialNote="この記事は、STARTO ENTERTAINMENT のツアーページ、なにわ男子／Storm Labels 公式Xの発表などをもとに ToolBoxJP 編集部がまとめた非公式のガイドです。出演者・主催者とは関係ありません。出かける前に必ず公式の最新情報を確認してください（2026年12月25日時点）。"
    >
      <p>
        なにわ男子の「なにわ男子 DOME LIVE 2026-2027「ND⁵⁺」〜あけおめぇ 初夢ぇ Stay with MEE〜」は、<strong>グループ初の単独カウントダウンコンサート</strong>。12月31日(木) 22:00 に京セラドーム大阪で開演し、元日の公演のあと、1月には東京ドームで2公演を行います。
      </p>
      <p>
        グッズの<span className={s.hl}>オンライン販売①（11/30〜12/6）は終了</span>しました（注文分は 12/14〜12/23 に発送）。次のオンライン販売②は 2027/1/16(土) 19:00 から。会場販売は<strong>12/31(木) 15:00〜22:00、1/1(金・祝) 12:00〜18:30</strong>で、アプリで予約する入場整理券が必要です。
      </p>

      <Tldr
        items={[
          <>京セラドーム大阪 12/31(木) 22:00（カウコン）・1/1(金・祝) 18:00、東京ドーム 1/15(金) 18:00・1/16(土) 17:00</>,
          <><strong>大阪の会場販売は 12/31 が 15:00〜22:00、1/1 が 12:00〜18:30</strong>。入場整理券（アプリ・先着）が必要で、チケットがなくても申し込める</>,
          <>オンライン販売①は 11/30 12:00〜12/6 23:00（発送 12/14〜23）。②は 2027/1/16 19:00〜1/22 23:00</>,
          <>会場・オンラインとも 1人1商品2点まで。ペンライトとなにわんだーくんぬいぐるみキーホルダーは「継続」商品</>,
        ]}
      />

      <MochicoListCard items={list.items} campaign="naniwa-danshi-nd5-plus-countdown-goods" placement="intro" href={list.listUrl} tour="なにわ男子「ND⁵⁺」" goodsCount={list.items.length} />

      <Toc items={TOC} />

      <H2 id="schedule" num={1}>
        ND⁵⁺ の日程（大阪で年越し→東京）
      </H2>
      <div className={s.tableWrap} role="region" aria-label="ND⁵⁺の日程" tabIndex={0}>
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
              <td>
                <strong>12/31(木)</strong>（単独カウコン）
              </td>
              <td>22:00</td>
            </tr>
            <tr>
              <th scope="row">京セラドーム大阪</th>
              <td>1/1(金・祝)</td>
              <td>18:00</td>
            </tr>
            <tr>
              <th scope="row">東京ドーム</th>
              <td>1/15(金)</td>
              <td>18:00</td>
            </tr>
            <tr>
              <th scope="row">東京ドーム</th>
              <td>1/16(土)</td>
              <td>17:00</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className={s.tableNote}>日程は Storm Labels 公式X、開演時間はツアー「ND⁵」千葉公演（オーラス）での発表を伝えた投稿・報道によります。開場時間は未確認です。</p>
      <TravelFrame slug={post.slug} />
      <Stats
        items={[
          { num: <>11,000<small>円</small></>, label: "ファミリークラブ会員チケット（税込）" },
          { num: <>11,500<small>円</small></>, label: "一般チケット（プレイガイド・税込）" },
          { num: <>4<small>公演</small></>, label: "京セラドーム2・東京ドーム2" },
          { num: <>2<small>点</small></>, label: "1人1商品の上限" },
        ]}
      />
      <p>
        京セラドームの行き方とロッカーは「<Link href="/blog/kyocera-dome-osaka-guide">京セラドーム大阪 完全ガイド</Link>」、1月の東京公演は「<Link href="/blog/tokyo-dome-guide">東京ドーム完全ガイド</Link>」へ。
      </p>

      <H2 id="goods" num={2}>
        グッズ全9アイテムと予算計算
      </H2>
      <p>
        欲しいものに<strong>チェックを入れると合計がその場で出ます</strong>。ジャンボうちわ・ちょこっとミラーシール・ミニフォトカードセットは個人7種で、表示は1つの価格です。
      </p>
      <GoodsBudget items={list.items} listHref={listHref} campaign="naniwa-danshi-nd5-plus-countdown-goods" />
      <p className={s.tableNote}>価格は STARTO のツアーページ（税込）をもとに作成した Mochico のリストの内容です。</p>
      <ul>
        <li>
          <strong>オリジナルペンライト（3,800円）</strong>と<strong>なにわんだーくんぬいぐるみキーホルダー（3,000円）</strong>は「継続」商品。前のツアーで買った人は、そのまま使えます。
        </li>
        <li>新しく出るのは、スクールバッグ（4,000円）・ウィンドブレーカー（8,000円）・なにわんだーくんスクイーズ（1,800円）など。</li>
        <li>個人7種のうちわ・ミラーシール・ミニフォトカードを全員分そろえると、うちわ 5,600円・シール 4,200円・フォトカード 5,600円です。</li>
      </ul>
      <Bubble>個人7種のアイテムは、誰の分を買ったか分からなくなりがち。Mochicoのリストに参加して、メンバーごとに持っているものを記録しておくと、東京ドームの前に買い足すものがすぐ分かるよ。</Bubble>

      <H2 id="sale" num={3}>
        オンライン販売①は終了、②は1/16から
      </H2>
      <div className={s.tableWrap} role="region" aria-label="グッズの買い方" tabIndex={0}>
        <table className={s.table}>
          <caption>グッズの買い方（STARTO のツアーページより）</caption>
          <tbody>
            <tr>
              <th scope="row">オンライン販売①</th>
              <td>
                11/30(月) 12:00〜12/6(日) 23:00（受付終了）。発送 12/14(月)〜12/23(水)（MERCH MARKET）
              </td>
            </tr>
            <tr>
              <th scope="row">オンライン販売②</th>
              <td>2027/1/16(土) 19:00〜1/22(金) 23:00。発送は販売ページで確認</td>
            </tr>
            <tr>
              <th scope="row">会場販売</th>
              <td><strong>12/31(木) 15:00〜22:00、1/1(金・祝) 12:00〜18:30</strong>。物販特設会場。入場整理券が必要</td>
            </tr>
            <tr>
              <th scope="row">購入制限</th>
              <td>会場・オンラインストアとも 1人1商品2点まで（会場は変わることがある）</td>
            </tr>
          </tbody>
        </table>
      </div>
      <h3>大阪の入場整理券のとり方</h3>
      <ul>
        <li>
          アプリ「<strong>MERCH MARKET Goods App</strong>」から申し込みます（会員登録が必要）。「入場整理券予約サイト」のアカウントでもログインできます。
        </li>
        <li>
          <strong>先着順</strong>で、定員になると終わります。申し込めるのは、1つの販売日につき1アカウント1回だけです。
        </li>
        <li>公演チケットがない人も申し込めます。申し込んだ本人だけが入場できます。</li>
        <li>チケットを持っている人は、開場時間（開演の2時間前の予定）を避けて予約するよう案内されています。12/31 なら 20:00 ごろです。</li>
        <li>整理券があっても、売り切れることがあります。</li>
      </ul>
      <Card kind="memo" label="12/31 だけの限定販売">
        <p>
          <Link href="/blog/starto-countdown-2026-goods">東京ドームのカウコン「STARTO to WORLD」</Link>のなにわ男子の「Greetingうちわ」と「チケット風カード」が、12/31 だけ京セラドームの物販会場でも売られる予定です。整理券は「ND⁵⁺」と共通です。
        </p>
      </Card>
      <Card kind="point" label="まだ書かれていないこと">
        <p>支払い方法と、東京ドーム公演（1/15・16）の会場販売の時間は、12/25 時点で公式ページに書かれていません。</p>
      </Card>

      <ArticleAd />

      <H2 id="night" num={4}>
        22:00 開演のカウコン、帰りはどうする？
      </H2>
      <Figure caption="編集部作成。終演時間と大晦日の終夜運転は、2026年11月29日時点で未発表です。">
        <CountdownNight />
      </Figure>
      <p>
        12/31 は 22:00 開演なので、<strong>年越しはドームの中</strong>。終演は元日の深夜になります。大晦日は大阪メトロや JR が終夜運転をすることが多いものの、2026年度の運行はまだ発表されていません。年末に各社の発表を確認しましょう。
      </p>
      <ul>
        <li>近くのホテルは早く埋まります。泊まるなら、なんば・心斎橋・大阪駅周辺など、電車で数駅の範囲も候補に。</li>
        <li>元日の 1/1 は 18:00 開演。連日参加する人は、ホテルを連泊にしておくと荷物の心配が減ります。</li>
        <li>元日はお店の営業時間が変わることがあります。食事や買い物は前日までに準備を。</li>
      </ul>
      <Card kind="caution" label="終演時間は決めつけない">
        <p>カウコンの終演時間は公式に発表されていません。「何時に終わる」と書いたまとめもありますが、帰りの手段は余裕をもって決めておきましょう。</p>
      </Card>

      <H2 id="prep" num={5}>
        年越しドームの持ち物
      </H2>
      <Checklist
        title="ND⁵⁺ 京セラドームの持ち物"
        icon="🎍"
        items={[
          { must: true, text: "チケットと本人確認書類" },
          { must: true, text: "帰りの手段のメモ", why: "終夜運転・ホテルの場所を事前に確認" },
          { text: "オリジナルペンライトと予備の電池" },
          { text: "ジャンボうちわ（推しの1枚）" },
          { text: "防寒着", why: "深夜の大阪はかなり冷える" },
          { text: "モバイルバッテリー", why: "年越しの連絡とチケット表示でスマホの電池が減る" },
        ]}
      />
      <MochicoListCard items={list.items} campaign="naniwa-danshi-nd5-plus-countdown-goods" placement="footer" href={list.listUrl} tour="なにわ男子「ND⁵⁺」" goodsCount={list.items.length} note="大阪で買ったグッズを Mochico のリストに残しておくと、1月の東京ドームやオンライン販売②で、足りないものだけを買えます。" />

      <OfficialLinks
        items={[
          { href: "https://starto.jp/s/p/live/10617", title: "STARTO「ND⁵⁺」ツアーページ", icon: "🎍" },
          { href: "https://famikura-store.jp/s/j/page/merchmarket", title: "MERCH MARKET（オンライン販売）", icon: "🛍️" },
          { href: "https://x.com/728_Storm/status/2115352881054544138", title: "なにわ男子／Storm Labels 公式X（公演決定）", icon: "📣" },
        ]}
      />
      <Sources
        items={[
          { href: "https://starto.jp/s/p/live/10617", label: "STARTO ENTERTAINMENT「なにわ男子 DOME LIVE 2026-2027「ND⁵⁺」」（グッズ・価格・購入制限・会場販売の時間・入場整理券・オンライン販売・チケット料金）2026年12月25日確認" },
          { href: "https://x.com/728_Storm/status/2115352881054544138", label: "なにわ男子／Storm Labels 公式X「ドーム公演決定」（公演日程）" },
          { href: "https://lp.p.pia.jp/event/music/515413/index.html", label: "ぴあ「なにわ男子 DOME LIVE 2026-2027「ND⁵⁺」」" },
          { href: "https://news.infoseek.co.jp/article/oshiraku_29676/", label: "Infoseekニュース「なにわ男子、京セラドームで年越し！」" },
          { href: "https://www.nikkan-gendai.com/articles/view/geino/395075", label: "日刊ゲンダイDIGITAL（京セラドームのカウントダウンコンサート）" },
        ]}
      />
    </OshiArticleLayout>
  );
}
