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

const post = getBlogPost("milk-shakariki-revolution-aichi-goods")!;
const list = LIVE_LISTS.milk;
const listHref = list.listUrl ?? "/mochico";

export const metadata = mochicoArticleMeta(post, [
  "M!LK 大阪城ホール グッズ",
  "M!LK 大阪 物販 整理券",
  "M!LK 愛知 グッズ",
  "シャカリキレボリューション グッズ",
  "シャカレボ グッズ 値段",
  "M!LK Aichi Sky Expo",
  "M!LK 会場受取",
  "ミルクラスタル スティック 3",
  "M!LK アリーナツアー 2026",
]);

const TOC: TocItem[] = [
  { id: "schedule", label: "大阪城ホール公演の日程とツアー全体" },
  { id: "osaka", label: "大阪の会場販売の時間と LINE 整理券" },
  { id: "goods", label: "グッズ全18アイテムと予算計算" },
  { id: "capsule", label: "会員限定のカプセルトイ（大阪）" },
  { id: "pickup", label: "【終了】愛知の「事前購入・会場受取」" },
  { id: "light", label: "ペンライト「ミルクラスタル スティック 3」とうちわのルール" },
  { id: "entry", label: "入場の本人確認と、持ち込めないもの" },
];

/** 自作の図：会場受取の時間枠（12/12・12/13） */
function PickupSlots() {
  const X = (h: number) => 20 + ((h - 9) / 9) * 320;
  return (
    <svg viewBox="0 0 360 200" role="img" aria-labelledby="mk-title mk-desc">
      <title id="mk-title">会場受取の時間枠と公演の時間</title>
      <desc id="mk-desc">12月12日の受取は11:30から15:55、公演は17:00開演。12月13日の受取は9:30から16:25、公演は12:30と17:30開演の2回。受取場所はホールB。</desc>
      {[9, 11, 13, 15, 17, 18].map((h) => (
        <g key={h}>
          <line x1={X(h)} y1="14" x2={X(h)} y2="158" stroke="#f1e4ea" />
          <text x={X(h)} y="174" fontSize="10.5" fill="#625b7c" textAnchor="middle">
            {h}:00
          </text>
        </g>
      ))}
      <text x="20" y="30" fontSize="11.5" fontWeight="900" fill="#1b1430">
        12/12(土)
      </text>
      <rect x={X(11.5)} y="38" width={X(15.92) - X(11.5)} height="16" rx="6" fill="#ff8fb8" />
      <text x={X(11.5) + 6} y="50" fontSize="10" fontWeight="800" fill="#fff">
        受取 11:30〜15:55
      </text>
      <circle cx={X(17)} cy="46" r="7" fill="#b8285d" />
      <text x={X(17)} y="68" fontSize="10" fontWeight="800" fill="#b8285d" textAnchor="middle">
        開演17:00
      </text>
      <text x="20" y="100" fontSize="11.5" fontWeight="900" fill="#1b1430">
        12/13(日)
      </text>
      <rect x={X(9.5)} y="108" width={X(16.42) - X(9.5)} height="16" rx="6" fill="#6cc4ff" />
      <text x={X(9.5) + 6} y="120" fontSize="10" fontWeight="800" fill="#fff">
        受取 9:30〜16:25
      </text>
      <circle cx={X(12.5)} cy="140" r="7" fill="#2b6cb0" />
      <text x={X(12.5)} y="156" fontSize="10" fontWeight="800" fill="#2b6cb0" textAnchor="middle">
        1部 12:30
      </text>
      <circle cx={X(17.5)} cy="140" r="7" fill="#2b6cb0" />
      <text x={X(17.5) - 8} y="156" fontSize="10" fontWeight="800" fill="#2b6cb0" textAnchor="middle">
        2部 17:30
      </text>
      <text x="20" y="194" fontSize="10.5" fill="#625b7c">
        ※ 受取場所はライブ会場（ホールA）ではなくホールB
      </text>
    </svg>
  );
}

export default function Page() {
  return (
    <OshiArticleLayout
      post={post}
      theme="milk"
      heading={
        <>
          M!LK「シャカリキレボリューション」<mark>大阪公演</mark>のグッズガイド
        </>
      }
      heroLead="M!LK 史上最大規模のアリーナツアー、次は 12/25(金)・26(土) の大阪城ホール。グッズは屋外の物販ブースで、先行販売は 25日 11:30〜・26日 9:30〜（予定）。LINE の物販整理券、キャッシュレスのみの支払い、購入制限、大阪限定のご当地ステッカーまで、M!LK 公式のお知らせだけでまとめました。"
      stickers={["シャカレボ", "大阪城ホール", "LINE整理券", "キャッシュレスのみ"]}
      heroExtra={
        <LiveCountdown
          shows={[
            { label: "12/25(金) 大阪の開演", start: "2026-12-25T17:00:00+09:00" },
            { label: "12/26(土) 1部の開演", start: "2026-12-26T12:30:00+09:00" },
            { label: "12/26(土) 2部の開演", start: "2026-12-26T17:30:00+09:00" },
          ]}
        />
      }
      unofficialNote="この記事は、M!LK 公式サイト（スターダストプロモーション）のツアー特設ページ・お知らせなどの公式発表をもとに ToolBoxJP 編集部がまとめた非公式のガイドです。出演者・主催者とは関係ありません。出かける前に必ず公式の最新情報を確認してください（2026年12月22日時点）。"
    >
      <p>
        M!LK の「M!LK ARENA TOUR 2026-2027「シャカリキレボリューション」」は、全6会場19公演・約16万人を動員する、グループ史上最大規模のアリーナツアー。福岡・宮城・神奈川・愛知と回り、<strong>12月25日(金)・26日(土)は大阪城ホール</strong>。ファイナルは 2027年1月15日〜17日の横浜アリーナです。
      </p>
      <p>
        大阪公演のグッズは<span className={s.hl}>全ラインナップを会場で販売</span>（会場受取で完売した商品はないと公式が案内）。ただし<strong>先行販売は、その日のチケットと LINE の物販整理券を持つ本人だけ</strong>が対象で、<strong>支払いはキャッシュレスのみ</strong>です。会場の中にはグッズ売り場がないので、入場前に買います。
      </p>

      <Tldr
        items={[
          <>大阪城ホール：12/25(金) 開場16:00・開演17:00、12/26(土) 1部 11:30／12:30・2部 16:30／17:30</>,
          <>先行販売（予定）は 12/25 が 11:30〜15:30、12/26 が 9:30〜16:00。終演後も列が途切れるまで販売</>,
          <>LINE の物販整理券は 12/18(金) 18:30 から先着。整理券を持つ人全員の呼び出しが終わったら、整理券なしでも買える予定</>,
          <>支払いはクレジットカード・PayPay／d払い／au PAY・交通系ICのみ（現金不可・併用不可）</>,
          <>会員限定カプセルトイ（1回700円）は Bitfan Pass の整理券制。大阪分はまだ空き枠あり（12/21 公式更新）</>,
          <>持ち込めるうちわは「シャカレボうちわ」だけ。光るものは M!LK 公式ペンライトのみ</>,
        ]}
      />

      <MochicoListCard items={list.items} campaign="milk-shakariki-revolution-aichi-goods" placement="intro" href={list.listUrl} tour="M!LK「シャカリキレボリューション」" goodsCount={list.items.length} />

      <Toc items={TOC} />

      <H2 id="schedule" num={1}>
        大阪城ホール公演の日程とツアー全体
      </H2>
      <div className={s.tableWrap} role="region" aria-label="大阪公演の日程" tabIndex={0}>
        <table className={s.table}>
          <thead>
            <tr>
              <th scope="col">日程</th>
              <th scope="col">開場</th>
              <th scope="col">開演</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">12/25(金)</th>
              <td>16:00</td>
              <td>17:00</td>
            </tr>
            <tr>
              <th scope="row">12/26(土) 1部</th>
              <td>11:30</td>
              <td>12:30</td>
            </tr>
            <tr>
              <th scope="row">12/26(土) 2部</th>
              <td>16:30</td>
              <td>17:30</td>
            </tr>
          </tbody>
        </table>
      </div>
      <Stats
        items={[
          { num: <>11,500<small>円</small></>, label: "指定席・ファミリー席・着席指定席（税込）" },
          { num: <>19<small>公演</small></>, label: "全6会場（約16万人）" },
          { num: <>12/25・26</>, label: "大阪城ホール" },
          { num: <>1/15〜17</>, label: "ファイナルは横浜アリーナ" },
        ]}
      />
      <p>
        大阪城ホールへの行き方や帰りの混雑は「<Link href="/blog/osaka-jo-hall-guide">大阪城ホール完全ガイド</Link>」で解説しています。
      </p>

      <H2 id="osaka" num={2}>
        大阪の会場販売の時間と LINE 整理券
      </H2>
      <div className={s.tableWrap} role="region" aria-label="大阪の会場販売の時間" tabIndex={0}>
        <table className={s.table}>
          <thead>
            <tr>
              <th scope="col">日にち</th>
              <th scope="col">先行販売（予定）</th>
              <th scope="col">終演後</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">12/25(金)</th>
              <td>11:30〜15:30</td>
              <td>列が途切れ次第終了</td>
            </tr>
            <tr>
              <th scope="row">12/26(土)</th>
              <td>9:30〜16:00</td>
              <td>列が途切れ次第終了</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className={s.tableNote}>出典：M!LK 公式サイト「【12/25(金)、26(土) 大阪・大阪城ホール公演】会場販売＆整理券配布のお知らせ」（2026年12月17日）。販売時間は予告なく変わることがあります。</p>
      <ul>
        <li>
          <strong>場所</strong>：屋外の物販ブース。入場後の会場内にはグッズ売り場がありません。
        </li>
        <li>
          <strong>先行販売を使えるのは、その日のチケットと整理券を持つ本人だけ</strong>。入口でチケットを確認されます。整理券を持つ人全員の呼び出しが終わったら、整理券がない人も買える予定です（レジの状況で案内できない場合あり）。
        </li>
        <li>
          <strong>LINE の物販整理券</strong>：「【公式】M!LK整理券」の LINE アカウントで、12/18(金) 18:30 から先着で受付（配布枚数に達したら終了。キャンセルが出ることもある）。各日1人1枚・無料。未就学児は保護者1人と一緒に入れます。呼び出しの順番になると LINE に通知が来て、QR コードを係員に見せます。呼び出しに遅れたら列の最後尾に並びます。
        </li>
        <li>
          <strong>支払い</strong>：キャッシュレスのみ。クレジットカード（一括のみ）、QR コード決済（PayPay・d払い・au PAY）、交通系IC。売場でのチャージや支払い方法の併用はできません。通信障害のときだけ現金をお願いされることがあります。
        </li>
        <li>
          <strong>大阪の新商品</strong>：シャカレボご当地ステッカー〈12/25,26 大阪ver.〉（300円・全5種ランダム・1会計10点まで）。ショッパー（300円）、すたぴぃのめぴぃるしちゃーむ（500円）、すたぴぃのシール（600円）も一緒に買えます。
        </li>
      </ul>

      <H2 id="goods" num={3}>
        グッズ全18アイテムと予算計算
      </H2>
      <p>
        欲しいものに<strong>チェックを入れると合計がその場で出ます</strong>。リストの「シャカレボご当地ステッカー」は愛知ver.（全5種ランダム）です。大阪公演では〈大阪ver.〉（全5種ランダム・300円）が売られます。
      </p>
      <GoodsBudget items={list.items} listHref={listHref} campaign="milk-shakariki-revolution-aichi-goods" />
      <p className={s.tableNote}>Mochico のリストの内容です（税込）。価格は大阪公演の会場販売のお知らせと同じです。メンバー別・色別の商品があります。</p>
      <div className={s.tableWrap} role="region" aria-label="主な購入制限" tabIndex={0}>
        <table className={s.table}>
          <caption>主な購入制限（大阪公演の会場販売のお知らせより。当日変わることがあります）</caption>
          <tbody>
            <tr>
              <th scope="row">生写真セット（66杯目・67杯目）</th>
              <td>各10セットまで（5枚ランダム・直筆サイン入りもあり）</td>
            </tr>
            <tr>
              <th scope="row">シャカレボランダムトレカ</th>
              <td>10点まで（全20種から1枚）</td>
            </tr>
            <tr>
              <th scope="row">シャカレボTシャツ</th>
              <td>各メンバー合計2点まで</td>
            </tr>
            <tr>
              <th scope="row">ミルクラスタル スティック 3・シャカレボミラー</th>
              <td>1会計3点まで</td>
            </tr>
            <tr>
              <th scope="row">そのほか多く</th>
              <td>5点まで</td>
            </tr>
          </tbody>
        </table>
      </div>
      <Bubble>生写真とランダムトレカは推しが出るまで…になりがち。Mochicoのリストに参加すれば、ランダムグッズは絵柄ごとに何枚持っているか残せるよ。</Bubble>

      <H2 id="capsule" num={4}>
        会員限定のカプセルトイ（大阪）
      </H2>
      <ul>
        <li>「カプセルレボリューション」は全21種のランダム、1回700円（税込）。<strong>買えるのは、その公演のチケットとカプセルトイの整理券を持つ PREMIUM MILK 会員だけ</strong>。1人5回まで。</li>
        <li>整理券は Bitfan Pass アプリで、大阪分は 12/11(金) 21:00 に受付開始。<strong>12/21 の公式更新で「まだ申し込める枠がある」</strong>と案内されています。12/25 は 11:00〜17:00、12/26 は 9:30〜17:30 の1時間ごとの枠（取得後の変更・キャンセル不可）。</li>
        <li>会場のブースのレジで専用コインを買って回します（1会計5枚まで・当日のみ有効）。支払いはキャッシュレスのみ（交通系ICは PiTaPa を除く）。</li>
        <li>ツアー後に事後受注通販が予定されています。横浜アリーナ分の整理券は 12/22(火) 21:00 から受付です。</li>
      </ul>

      <H2 id="pickup" num={5}>
        【終了】愛知の「事前購入・会場受取」
      </H2>
      <p>愛知公演（12/12・13）で行われた事前購入・会場受取の記録です。大阪公演の会場受取は、公式の会場販売のお知らせで「会場受取での完売商品はない」「当日販売の開始時間は会場受取と異なる」とだけ触れられています。</p>
      <Figure caption="編集部作成。受取の時間枠は公式のお知らせによります（12/12 は9枠、12/13 は14枠）。">
        <PickupSlots />
      </Figure>
      <ul>
        <li>
          <strong>申込（受付終了）：</strong>11/27(金) 18:30〜11/29(日) 23:50 に受け付けました。「スタダ便 会場受取」から（Plus member ID が必要・FC会員番号では不可）。
        </li>
        <li>
          <strong>受取：</strong>Aichi Sky Expo の<strong>ホールB</strong>（ライブ会場のホールAとは別）。当日のチケットを持つ本人だけで、代理受取はできません。マイページの購入履歴の QR コード（スクショ不可）が必要で、本人確認書類を求められることもあります。
        </li>
        <li>
          <strong>支払い：</strong>クレジットカードかコンビニ決済（前払い）。会場受取手数料 440円がかかります。会場受取は1公演につき1回。
        </li>
        <li>
          <strong>受け取れなかったら：</strong>後日配送（送料と手数料で 1,980円・沖縄と離島は 3,080円）。決済後のキャンセル・変更はできません。
        </li>
      </ul>

      <ArticleAd />

      <H2 id="light" num={6}>
        ペンライト「ミルクラスタル スティック 3」とうちわのルール
      </H2>
      <ul>
        <li>ミルクラスタル スティック 3（4,700円・ストラップ付き）は、桃→青→赤→白→黄の5色に切り替わります。単4マンガン電池3本。</li>
        <li>
          購入時の電池は点灯確認用のテスト電池。<strong>公演では新しい電池に入れ替えるのがおすすめ</strong>で、当日の会場での電池販売はありません。
        </li>
        <li>使える光るものは M!LK オフィシャルペンライトだけ（過去の M!LK オフィシャルペンライトも OK）。</li>
        <li>
          うちわは<strong>「シャカレボうちわ」だけ</strong>持ち込めます（1人1枚・装飾禁止）。手作りうちわやメッセージボードは持ち込めません。
        </li>
      </ul>

      <H2 id="entry" num={7}>
        入場の本人確認と、持ち込めないもの
      </H2>
      <ul>
        <li>入場時は同行者を含む全員に本人確認があります。顔写真付きの本人確認書類の原本（コピー不可・期限切れ不可）を持っていきましょう。</li>
        <li>先行分の電子チケットは EBiDAN OFFICIAL APP で発券。複数枚なら入場までに1人1枚ずつ分配します。</li>
        <li>6cm以上の厚底・ヒール、高さのあるカチューシャや帽子、お酒は NG。会場での手荷物預かりもありません。</li>
        <li>撮影・録音・録画は禁止。入り待ち・出待ち、プレゼントも控えるよう案内されています。</li>
      </ul>
      <Checklist
        title="シャカレボ 大阪の持ち物"
        icon="🥛"
        items={[
          { must: true, text: "電子チケット（EBiDAN OFFICIAL APP）と顔写真付き身分証の原本" },
          { must: true, text: "LINE の物販整理券", why: "先行販売はチケットと整理券を持つ本人だけ" },
          { must: true, text: "クレジットカード・PayPay など・交通系IC（残高を確認）", why: "現金は使えない" },
          { text: "ミルクラスタル スティック 3 と新品の単4マンガン電池3本", why: "会場で電池は売っていない" },
          { text: "シャカレボうちわ（1人1枚）" },
          { text: "防寒着", why: "物販ブースは屋外" },
        ]}
      />
      <MochicoListCard items={list.items} campaign="milk-shakariki-revolution-aichi-goods" placement="footer" href={list.listUrl} tour="M!LK「シャカリキレボリューション」" goodsCount={list.items.length} note="受け取ったグッズや、生写真・トレカの絵柄をMochicoのリストに残しておくと、大阪・横浜公演で交換に出すダブりがすぐ分かります。" />

      <OfficialLinks
        items={[
          { href: "https://sd-milk.com/pages/shakarikirevolution", title: "シャカリキレボリューション 特設ページ", icon: "🥛" },
          { href: "https://sd-milk.com/contents/1138842", title: "大阪公演 会場販売＆整理券配布のお知らせ", icon: "🛍️" },
          { href: "https://sd-milk.com/contents/1111850", title: "カプセルトイ 整理券のお知らせ", icon: "🎁" },
        ]}
      />
      <Sources
        items={[
          { href: "https://sd-milk.com/pages/shakarikirevolution", label: "M!LK OFFICIAL SITE「シャカリキレボリューション」特設ページ（日程・チケット・本人確認・禁止事項）" },
          { href: "https://sd-milk.com/contents/1138842", label: "M!LK OFFICIAL SITE「【12/25(金)、26(土) 大阪・大阪城ホール公演】会場販売＆整理券配布のお知らせ」（2026年12月17日）2026年12月22日確認" },
          { href: "https://sd-milk.com/contents/1111850", label: "M!LK OFFICIAL SITE「【12/21更新】カプセルトイ 受付のお知らせ」2026年12月22日確認" },
          { href: "https://sd-milk.com/contents/1132253", label: "M!LK OFFICIAL SITE「愛知公演 事前購入・会場受取」（ラインナップ・価格・購入制限・受取時間・ペンライト）" },
          { href: "https://sd-milk.com/contents/1046046", label: "M!LK OFFICIAL SITE「ARENA TOUR 2026-2027 開催決定」" },
          { href: "https://www.sundayfolk.com/liveinfo/529qwui", label: "サンデーフォークプロモーション「M!LK 愛知公演」（席種・入場条件）" },
          { href: "https://ebidan.jp/schedule/detail/10005647", label: "EBiDAN「【愛知】シャカリキレボリューション」" },
        ]}
      />
    </OshiArticleLayout>
  );
}
