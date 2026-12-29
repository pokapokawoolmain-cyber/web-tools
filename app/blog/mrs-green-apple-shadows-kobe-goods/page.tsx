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
import { GoodsBudget } from "../_components/oshi/LiveWidgets";
import { LIVE_LISTS } from "../_components/oshi/live-lists";

const post = getBlogPost("mrs-green-apple-shadows-kobe-goods")!;
const list = LIVE_LISTS.mga;
const listHref = list.listUrl ?? "/mochico";

export const metadata = mochicoArticleMeta(post, [
  "ミセス SHADOWS グッズ",
  "Mrs. GREEN APPLE SHADOWS グッズ 通販",
  "ミセス SHADOWS 受注販売",
  "ミセス SHADOWS 長野 振替公演",
  "ミセス SHADOWS グッズ 値段",
  "SHADOWS ランダムフィギュア",
  "FLYING GHOST ミセス",
  "ミセス Harmony2 グッズ",
]);

const TOC: TocItem[] = [
  { id: "buy", label: "これからSHADOWSのグッズを買う方法" },
  { id: "goods", label: "グッズ全34アイテムの値段と予算計算" },
  { id: "limits", label: "購入制限とランダムフィギュア" },
  { id: "nagano", label: "長野の振替公演（2027年3/23・24）" },
  { id: "booth", label: "会場のお楽しみ：FLYING GHOST・くじ・フォトスポット" },
  { id: "harmony2", label: "2027年2月からの「Harmony2」のグッズ" },
  { id: "record", label: "記録：終わった公演の会場販売と神戸の『旅のしおり』" },
];

/** 自作の図：旅のしおりの配布スポットと会場の位置関係（簡略図） */
function KobeSpots() {
  const spots = [
    { x: 40, y: 54, t: "生田神社" },
    { x: 150, y: 54, t: "神戸マルイ" },
    { x: 262, y: 54, t: "総合案内所" },
    { x: 40, y: 112, t: "三宮センター街" },
    { x: 150, y: 112, t: "元町1番街" },
    { x: 262, y: 112, t: "南京町" },
    { x: 40, y: 170, t: "umie" },
    { x: 150, y: 170, t: "かもめりあ" },
  ];
  return (
    <svg viewBox="0 0 360 300" role="img" aria-labelledby="kb-title kb-desc">
      <title id="kb-title">神戸で『旅のしおり』が配られる場所と会場（簡略図）</title>
      <desc id="kb-desc">
        三宮・元町・ハーバーランドの8か所（生田神社、神戸マルイ、神戸市総合インフォメーションセンター、三宮センター街、元町1番街商店街、南京町商店街、神戸ハーバーランドumie、中突堤中央ターミナルかもめりあ）で配布。会場のGLION ARENA KOBEは海側の新港第2突堤にある。
      </desc>
      <rect x="0" y="0" width="360" height="300" fill="#f8fbfa" />
      <text x="12" y="22" fontSize="11" fontWeight="800" fill="#625b7c">
        三宮・元町・ハーバーランド（山側）
      </text>
      {spots.map((sp) => (
        <g key={sp.t}>
          <rect x={sp.x - 30} y={sp.y - 18} width="108" height="40" rx="12" fill="#fff" stroke="#b7e6d6" />
          <text x={sp.x + 24} y={sp.y + 6} fontSize="11" fontWeight="800" fill="#0b6f54" textAnchor="middle">
            {sp.t}
          </text>
        </g>
      ))}
      <rect x="0" y="212" width="360" height="88" fill="#e0f0ff" />
      <text x="12" y="290" fontSize="10.5" fill="#1d5fae" fontWeight="700">
        神戸港（海側）
      </text>
      <rect x="150" y="222" width="198" height="54" rx="14" fill="#2e1b4f" />
      <text x="249" y="246" fontSize="13" fontWeight="900" fill="#fff" textAnchor="middle">
        GLION ARENA KOBE
      </text>
      <text x="249" y="264" fontSize="10.5" fill="#d9fff5" textAnchor="middle">
        新港第2突堤（三宮から徒歩約20分）
      </text>
    </svg>
  );
}

export default function Page() {
  return (
    <OshiArticleLayout
      post={post}
      theme="mga"
      heading={
        <>
          Mrs. GREEN APPLE「SHADOWS」のグッズ<mark>値段一覧とこれからの買い方</mark>
        </>
      }
      heroLead="ファンクラブツアー「SHADOWS」は12/28の愛知で年内の公演が終わり、残るのは2027年3/23・24の長野（振替公演）だけです。グッズ全34アイテムの値段と予算計算、公式が予告しているオンライン受注販売、長野公演のチケットの扱い、2月に始まる「Harmony2」のグッズの買い方をまとめました。"
      stickers={["SHADOWS", "全34アイテム", "次は長野 3/23・24", "受注販売は後日案内"]}
      unofficialNote="この記事は、Mrs. GREEN APPLE の公式サイト・ファンクラブ「Ringo Jam」の案内、主催者の公演ページなどをもとに ToolBoxJP 編集部がまとめた非公式のガイドです。出演者・主催者とは関係ありません。会場での販売方法は公式の最新情報を確認してください（2026年12月29日時点）。"
    >
      <p>
        Mrs. GREEN APPLE のファンクラブ「Ringo Jam」の10周年を記念したツアー「Mrs. GREEN APPLE Ringo Jam Tour “SHADOWS”」。オリジナルキャラクターのゴースト「メメル」と「ジャミー」が登場する、遊び心たっぷりのツアーです。
      </p>
      <p>
        2026年9月30日の香川から始まり、12月27日・28日の愛知で年内の公演が終わりました。11月の長野公演（11/18・19）は大森元貴さんの体調不良で延期になり、<strong>2027年3月23日(火)・24日(水) に振替公演</strong>があります。
      </p>

      <Tldr
        items={[
          <><strong>オンライン受注販売が後日予定されています</strong>。受付期間中に注文すれば全員分が用意される方式です（受付の日程は12/29時点で確認できていません）</>,
          <>公演前のオンライン先行販売は、全会場分が終了。公式ストアの愛知公演分も「販売終了」の表示です</>,
          <>残る公演は<strong>長野 2027年3/23(火)・24(水)</strong>。11月のチケットは、対応する日の振替公演でそのまま使えます</>,
          <>次のライブ「Harmony2」（2/20〜・Kアリーナ横浜）もグッズを発表済み。2/20〜3/17公演のオンライン先行は<strong>12/30(水) 23:59まで</strong>で、対象者が決まっています</>,
        ]}
      />

      <MochicoListCard items={list.items} campaign="mrs-green-apple-shadows-kobe-goods" placement="intro" href={list.listUrl} tour="ミセス「SHADOWS」" goodsCount={list.items.length} />

      <Toc items={TOC} />

      <H2 id="buy" num={1}>
        これからSHADOWSのグッズを買う方法
      </H2>
      <p>公式は、SHADOWSのグッズの買い方を4つ案内しています。2026年12月29日時点の状況は次のとおりです。</p>
      <div className={s.tableWrap} role="region" aria-label="SHADOWSグッズの買い方と今の状況" tabIndex={0}>
        <table className={s.table}>
          <tbody>
            <tr>
              <th scope="row">オンライン受注販売</th>
              <td>
                <strong>後日予定</strong>。受付期間中に注文した人全員に商品が用意される方式です。受付期間・対象の商品・届く時期は、公式の案内を待ちましょう
              </td>
            </tr>
            <tr>
              <th scope="row">会場販売</th>
              <td>残るのは長野（2027年3/23・24）。販売の時間・場所・買える人は、公演の前に公式で確認してください</td>
            </tr>
            <tr>
              <th scope="row">POP-UP STORE</th>
              <td>最後に案内されていた愛知・名古屋グローバルゲートの会期は 12/29(火) まで（事前予約制）</td>
            </tr>
            <tr>
              <th scope="row">オンライン先行販売</th>
              <td>全会場分が終了（最後の神奈川・愛知公演分の受付は 10/16〜10/18 でした）</td>
            </tr>
          </tbody>
        </table>
      </div>
      <Card kind="memo" label="急いで転売品を買う前に">
        <p>受注販売は、在庫の早い者勝ちではありません。受付が始まったら期間内に注文できるように、欲しいものと予算を先に決めておくのがおすすめです。会場限定Tシャツのように、公式が「会場販売のみ」としている商品もあります。</p>
      </Card>

      <H2 id="goods" num={2}>
        グッズ全34アイテムの値段と予算計算
      </H2>
      <p>
        欲しいものに<strong>チェックを入れると合計がその場で出ます</strong>。Tシャツ・ロングスリーブは色ちがいで6種類あるので、推し色を先に決めておくと迷いません。
      </p>
      <GoodsBudget items={list.items} listHref={listHref} campaign="mrs-green-apple-shadows-kobe-goods" />
      <p className={s.tableNote}>
        価格は公式発表をもとに作成した Mochico のリストの内容です（税込）。会場限定Tシャツは会場販売のみ、シュガーバターサンドの木はPOP-UPと会場販売のみの商品です。受注販売でどの商品が対象になるかは、公式の案内で確認してください。
      </p>
      <Bubble>
        ランダムフィギュアは「通常6種＋シークレット3種」の全9種。通常の6種だけなら「全6種セット」もあるよ。シークレットを狙うかどうかで予算が変わるね。
      </Bubble>

      <H2 id="limits" num={3}>
        購入制限とランダムフィギュア
      </H2>
      <div className={s.tableWrap} role="region" aria-label="購入制限" tabIndex={0}>
        <table className={s.table}>
          <caption>1会計あたりの購入上限（公式グッズページより）</caption>
          <tbody>
            <tr>
              <th scope="row">基本</th>
              <td>各商品2点まで（Tシャツなどはサイズを問わず2点まで）</td>
            </tr>
            <tr>
              <th scope="row">Special Photo Card Set “SHADOWS”</th>
              <td>15点まで</td>
            </tr>
            <tr>
              <th scope="row">ランダムフィギュア</th>
              <td>9点まで（全9種：通常6種＋シークレット3種）</td>
            </tr>
            <tr>
              <th scope="row">ネイルパーツ&シール</th>
              <td>1点まで</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className={s.tableNote}>出典：Mrs. GREEN APPLE オフィシャルグッズ「SHADOWS」オンライン先行の案内。長野の会場販売や受注販売では変わることがあります。</p>
      <p>
        ランダムグッズは、どの絵柄が出たかをその場で記録しておくと、ダブりの交換相手を探すときに便利です。Mochico のリストに参加すると、ランダム商品は<strong>絵柄ごとに個数</strong>を記録できます（記録のしかたは「
        <Link href="/blog/random-goods-management">ランダムグッズの管理方法</Link>
        」で紹介しています）。
      </p>

      <H2 id="nagano" num={4}>
        長野の振替公演（2027年3/23・24）
      </H2>
      <Stats
        items={[
          { num: <>3/23・24</>, label: "振替公演（火・水）" },
          { num: <>17:00</>, label: "開場（2日間とも）" },
          { num: <>18:00</>, label: "開演（2日間とも）" },
        ]}
      />
      <p>会場は、延期前と同じ<strong>長野市若里多目的スポーツアリーナ（ビッグハット）</strong>です。</p>
      <ul>
        <li>
          <strong>11/18(水) のチケットは 3/23(火)、11/19(木) のチケットは 3/24(水)</strong> の公演でそのまま使えます。
        </li>
        <li>公式アプリ「MGA App」は、当日までアンインストールしないでください。Plus member ID も退会しないように、公式が案内しています。</li>
        <li>払い戻しの受付は 12/21(月) 11:59 で終わりました。申し込んだ人への返金は、2027年1月中に登録口座へ行われる予定です。</li>
      </ul>
      <Checklist
        title="長野公演の持ち物"
        icon="👻"
        items={[
          { must: true, text: "チケットが入ったスマホ（MGA App）" },
          { must: true, text: "キャッシュレス決済の手段と現金", why: "これまでの会場の FLYING GHOST は現金不可。愛知では、電波の状況に備えて現金の用意も呼びかけられていた" },
          { text: "MGA Official Light Stick（持っている人）" },
          { text: "防寒着", why: "3月の長野は朝晩が冷え込む" },
          { text: "モバイルバッテリー" },
          { text: "エコバッグ", why: "ブルゾンやニットなどかさばるグッズ用" },
        ]}
      />

      <ArticleAd />

      <H2 id="booth" num={5}>
        会場のお楽しみ：FLYING GHOST・くじ・フォトスポット
      </H2>
      <p>年内の公演で案内されていた企画です。長野でも同じ内容で行われるかは、公演の前に公式特設サイトで確認してください。</p>
      <ul>
        <li>
          <strong>FLYING GHOST（有料ゲーム）：</strong>1回500円（税込）、Ringo Jam 会員（年会員・月会員）向け。1回の会計で最大10プレイ。支払いはクレジットカード（VISA・Mastercard・AMERICAN EXPRESS・JCB）と電子マネー（iD・QUICPay・交通系IC）のみで、現金は使えません。
        </li>
        <li>
          <strong>スピードJAM&apos;Sくじ：</strong>会場から約3km以内の会員が、スマホでその場で抽選。当たったら専用ブースで景品と交換（公演日限定）。
        </li>
        <li>
          <strong>PHOTO SPOT：</strong>メメル・ジャミーと撮れる限定フォトスポットと、未公開のメンバー写真の展示。時間帯優先の「Mrs. Pass」もあります。
        </li>
        <li>
          <strong>Ringo Jam Café フードトラック：</strong>「Mokkun Soda」「Hiropa Soda」「Ryo-chan Soda」各990円（税込）。会員1人1日・1会計3本まで。
        </li>
        <li>
          <strong>CD・映像の会場限定特典くじ：</strong>アルバム「POPS」の購入者向け、ハズレなし（音楽ショップのブース）。
        </li>
      </ul>

      <H2 id="harmony2" num={6}>
        2027年2月からの「Harmony2」のグッズ
      </H2>
      <p>
        ミセスの次のライブは、<strong>Kアリーナ横浜で2027年2/20から6/2まで全20公演</strong>の「Mrs. GREEN APPLE on “Harmony2”」です。グッズは12/28に発表されました。SHADOWSのグッズとは別の商品です。
      </p>
      <div className={s.tableWrap} role="region" aria-label="Harmony2 グッズの買い方" tabIndex={0}>
        <table className={s.table}>
          <tbody>
            <tr>
              <th scope="row">オンライン先行販売</th>
              <td>
                <strong>12/28(月) 16:00〜12/30(水) 23:59</strong>。2/20〜3/17の公演分です。Ringo Jam の会員限定チケット先行で対象公演のチケットを買った、国内の会員が対象。在庫の上限に達すると、期間中でも終わることがあります
              </td>
            </tr>
            <tr>
              <th scope="row">POP-UP STORE</th>
              <td>
                チケットがなくても利用できます。原宿 2/17〜3/3、新宿マルイ 本館 2/17〜2/28、横浜スカイビル 2/17〜3/21、大阪 ルクア サウス 3/5〜3/14
              </td>
            </tr>
            <tr>
              <th scope="row">会場販売</th>
              <td>各公演日に実施予定。詳細は後日案内</td>
            </tr>
            <tr>
              <th scope="row">オンライン受注販売</th>
              <td>後日予定。期間内に注文した人全員に用意される方式</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className={s.tableNote}>
        全会員＋Pontaパス会員先行でチケットを買った人は、4/21公演分以降の受付から。CD購入者限定先行の人は、会場販売かPOP-UPの利用が案内されています（公式・12/28発表）。
      </p>
      <p>
        会場の行き方や見え方は「<Link href="/blog/k-arena-yokohama-guide">Kアリーナ横浜 完全ガイド</Link>」で紹介しています。
      </p>

      <H2 id="record" num={7}>
        記録：終わった公演の会場販売と神戸の『旅のしおり』
      </H2>
      <h3>会場販売の時間（すべて公演前の予定）</h3>
      <div className={s.tableWrap} role="region" aria-label="終わった公演の会場販売時間" tabIndex={0}>
        <table className={s.table}>
          <tbody>
            <tr>
              <th scope="row">神戸 12/2・3</th>
              <td>GLION ARENA KOBE（<Link href="/blog/glion-arena-kobe-guide">会場ガイド</Link>）。10:00〜19:30</td>
            </tr>
            <tr>
              <th scope="row">福岡 12/9・10</th>
              <td>マリンメッセ福岡A館。11:00〜19:30</td>
            </tr>
            <tr>
              <th scope="row">宮城 12/15・16</th>
              <td>セキスイハイムスーパーアリーナ。11:00〜19:30（18:00まではその日のチケットを持つ人だけ）</td>
            </tr>
            <tr>
              <th scope="row">愛知 12/27・28</th>
              <td>
                Aichi Sky Expo（<Link href="/blog/aichi-sky-expo-guide">会場ガイド</Link>）。27日 10:00〜18:30（17:00まではその日のチケットを持つ人だけ）、28日 10:00〜19:30（18:00まで同じ）
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        開演前は<strong>その日のチケットを持つ人だけ</strong>が買える時間帯で、列に並ぶときに券面を見せる方式でした。宮城・愛知では、終演後の販売は予定されていませんでした。会場限定Tシャツは5,300円で、デザインの色が会場ごとに違い、サイズを問わず1人1点まででした（宮城・愛知）。
      </p>
      <h3>神戸の『旅のしおり』と CITY QUEST</h3>
      <p>
        ツアーの開催都市では、全国の「JAM&apos;S」から寄せられた<strong>約2万件</strong>の推しスポット・グルメをまとめた冊子『旅のしおり』が無料で配られました。神戸の配布期間は 11/27〜12/6 でした（終了）。
      </p>
      <Figure caption="編集部作成の簡略図。配布場所は神戸ジャーナルの記事によります。位置関係は実際の地図ではありません。">
        <KobeSpots />
      </Figure>
      <p>
        <strong>CITY QUEST デジタルラリー</strong>は、対象スポットのQRコードを読み込むと黄・赤・青のどれか1色のスタンプがもらえる企画でした。3色そろえると「ご当地 THANK YOU VOICE」がもらえました。
      </p>
      <Card kind="memo" label="しおりは非売品">
        <p>『旅のしおり』は非売品で、転売・オークション・フリマアプリへの出品は禁止されています。</p>
      </Card>

      <MochicoListCard items={list.items} campaign="mrs-green-apple-shadows-kobe-goods" placement="footer" href={list.listUrl} tour="ミセス「SHADOWS」" goodsCount={list.items.length} note="持っているものをMochicoのリストでチェックしておけば、ランダムフィギュアのダブりも、受注販売や長野公演で買い足すものもすぐ分かります。" />

      <OfficialLinks
        items={[
          { href: "https://mga.fannect.jp/pages/shadows", title: "オフィシャルグッズ「SHADOWS」", icon: "🛍️" },
          { href: "https://mrsgreenapple.com/feature/ringojamtour_shadows_special", title: "SHADOWS スペシャル企画（会場のお楽しみ）", icon: "👻" },
          { href: "https://mrsgreenapple.com/news/detail/23448", title: "長野公演の振替日程とチケットの扱い", icon: "🎫" },
          { href: "https://mrsgreenapple.com/news/detail/23617", title: "「Harmony2」グッズの発表と買い方", icon: "🎵" },
        ]}
      />
      <Sources
        items={[
          { href: "https://mrsgreenapple.com/news/detail/22849?lang=en", label: "Mrs. GREEN APPLE OFFICIAL SITE「SHADOWS」グッズの4つの販売方法（受注販売の予定・POP-UPの会期）" },
          { href: "https://mrsgreenapple.com/news/detail/23448", label: "Mrs. GREEN APPLE OFFICIAL SITE「長野公演 振替日程決定とチケット払い戻しに関するご案内」" },
          { href: "https://mrsgreenapple.com/news/detail/23617", label: "Mrs. GREEN APPLE OFFICIAL SITE「Harmony2」オフィシャルグッズの発表" },
          { href: "https://mga.fannect.jp/blogs/news/20261228", label: "Mrs. GREEN APPLE OFFICIAL LIVE GOODS STORE「Harmony2」オンライン先行販売の案内" },
          { href: "https://mrsgreenapple.com/news/detail/22985?lang=en", label: "Mrs. GREEN APPLE OFFICIAL SITE「Harmony2」公演日程" },
          { href: "https://kyodo-osaka.co.jp/search/detail/13432", label: "キョードーインフォメーション「Mrs. GREEN APPLE Ringo Jam Tour “SHADOWS”」（神戸公演の日時・席種・顔写真登録）" },
          { href: "https://mga.fannect.jp/pages/shadows", label: "Mrs. GREEN APPLE オフィシャルグッズ「SHADOWS」（ラインナップ・購入制限・オンライン先行）" },
          { href: "https://mrsgreenapple.com/feature/ringojamtour_shadows_special?lang=en", label: "Mrs. GREEN APPLE OFFICIAL SITE「SHADOWS」スペシャル企画（FLYING GHOST・くじ・フォトスポット・フードトラック）" },
          { href: "https://kobe-journal.com/archives/6954466435.html", label: "神戸ジャーナル「Mrs. GREEN APPLEの『旅のしおり』が神戸で無料配布」" },
          { href: "https://mrsgreenapple.com/news/detail/23395?lang=en", label: "Mrs. GREEN APPLE OFFICIAL SITE「長野公演（11/18・19）延期のお知らせ」" },
          { href: "https://news.infoseek.co.jp/article/sponichin_20261115_0297/", label: "スポニチ（Infoseekニュース）「ミセス 長野2公演の延期を発表」" },
        ]}
      />
    </OshiArticleLayout>
  );
}
