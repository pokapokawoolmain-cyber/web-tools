import Link from "next/link";
import { Flower2, Package, ShoppingBag, Ticket, Wand2 } from "lucide-react";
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

const post = getBlogPost("niziu-fes-2026-goods")!;
const CAMPAIGN = "niziu-fes-2026-goods";
const list = LIVE_LISTS.niziu;
const TOUR = "NiziU「Who? U! NiziU Fes.」";

export const metadata = mochicoArticleMeta(post, [
  "NiziU グッズ 2026",
  "NiziU Fes グッズ",
  "Who? U! NiziU Fes. グッズ 値段",
  "NiziU 北九州メッセ",
  "NiziU 代々木 グッズ",
  "NiziU ペンライト VER.2 無線",
  "NiziU ランダムトレカ",
  "NiziU ツアー 2026 RIO",
  "NIZOO グッズ",
]);

/** 会場で売られるアイテム（公式グッズ画像で「ONLINE STORE LIMITED」の表示がないもの。2026年12月19日確認・税込） */
const VENUE_GOODS: BudgetItem[] = [
  { name: "NiziU OFFICIAL LIGHT STICK VER.2", price: 7500 },
  { name: "LIGHT STICK VER.2 CUSTOM KEYRING", price: 2000 },
  { name: "パンフレット", price: 3000 },
  { name: "ピンバッチ（会場別）", price: 1200 },
  { name: "NIZOO ペンライトミニバッグ", price: 5900 },
  { name: "うちわ（Image picket）", price: 800 },
  { name: "ランダムトレーディングカード", price: 550, random: true },
  { name: "缶バッチ（Photo badge）", price: 600 },
  { name: "フォトカードセット（8枚入り）A", price: 1400 },
  { name: "フォトカードセット（8枚入り）B", price: 1400 },
  { name: "アクリルスタンド A", price: 1000 },
  { name: "アクリルスタンド B", price: 1000 },
  { name: "ブリスターキーホルダー", price: 1600 },
  { name: "トレカケース", price: 2200 },
  { name: "マフラータオル", price: 2500 },
  { name: "スウェットパンツ", price: 14000 },
  { name: "タイダイロングTシャツ", price: 7500 },
  { name: "コンパクトシャツ", price: 14000 },
  { name: "靴下", price: 2500 },
  { name: "トートバッグ", price: 2800 },
  { name: "バンダナ", price: 2800 },
  { name: "ナップサック", price: 4800 },
  { name: "ファーポーチ", price: 4500 },
  { name: "マフラータオルホルダー", price: 3900 },
  { name: "Weni フェイスキーホルダー", price: 2800 },
  { name: "TINY NIZOO バッグチャーム", price: 3900 },
  { name: "TINY NIZOO 巾着ポーチ", price: 3600 },
  { name: "NIZOO ネックストラップ", price: 1800 },
];

const TOC: TocItem[] = [
  { id: "schedule", label: "日程と開場・開演（北九州・代々木）" },
  { id: "goods", label: "会場グッズ28種の価格と予算計算" },
  { id: "online", label: "通販限定の5アイテムと通販の期間" },
  { id: "venue-sale", label: "会場販売の時間・支払い・特典" },
  { id: "trading", label: "ランダムトレカとミーグリ抽選券" },
  { id: "lightstick", label: "ペンライト VER.2 の無線制御（アプリはつながない）" },
  { id: "rules", label: "入場・持ち込みのルール" },
  { id: "venues", label: "会場ガイド（北九州メッセ・代々木第一体育館）" },
  { id: "items", label: "持ち物チェックリスト" },
];

/** 自作の図：ペンライトの準備（公式の注意事項をもとに編集部が作成） */
function LightStickSteps() {
  const steps = [
    { t: "新品のアルカリ電池", d: "開演10分前に入れ替え" },
    { t: "アプリとの接続を解除", d: "つないだままだと無線が効かない" },
    { t: "電源ボタンを2秒", d: "長押しで電源オン" },
    { t: "あとは会場におまかせ", d: "公演中は無線で色が変わる" },
  ];
  return (
    <svg viewBox="0 0 360 210" role="img" aria-labelledby="nz-ls-title nz-ls-desc">
      <title id="nz-ls-title">NiziU OFFICIAL LIGHT STICK VER.2 の公演前の準備</title>
      <desc id="nz-ls-desc">
        1 新品のアルカリ電池を開演10分前に入れる。2 アプリ NiziU LIGHT STICK VER.2 との接続を解除する。3 電源ボタンを2秒長押しする。4 公演中は会場の無線制御で色が変わる。
      </desc>
      {steps.map((st, i) => {
        const y = 14 + i * 48;
        return (
          <g key={st.t}>
            <rect x="10" y={y} width="340" height="40" rx="20" fill={i % 2 ? "#f1f3fb" : "#fdf0f4"} stroke="#d5dbf0" />
            <circle cx="32" cy={y + 20} r="14" fill="#2c3566" />
            <text x="32" y={y + 25} fontSize="13" fontWeight="900" fill="#fff" textAnchor="middle">
              {i + 1}
            </text>
            <text x="56" y={y + 18} fontSize="12" fontWeight="900" fill="#2c3566">
              {st.t}
            </text>
            <text x="56" y={y + 33} fontSize="10.5" fill="#4b5068">
              {st.d}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export default function Page() {
  return (
    <OshiArticleLayout
      post={post}
      theme="niziu"
      heading={
        <>
          NiziU「Who? U! NiziU Fes.」<mark>グッズ</mark>ガイド
        </>
      }
      heroLead="NiziU のアリーナツアー「NiziU Live with U 2026-2027 “Who? U! NiziU Fes.”」。北九州メッセ（12/19・20）と国立代々木競技場 第一体育館（1/20〜24）に向けて、会場で買えるグッズ28種の価格と合計、通販限定の5アイテム、ランダムトレカのミーグリ抽選券、ペンライトの無線制御の準備を、公式の案内だけでまとめました。"
      stickers={["Who? U! NiziU Fes.", "グッズ28種", "北九州・代々木", "ペンライト無線"]}
      heroExtra={
        <LiveCountdown
          shows={[
            { label: "北九州メッセ 12/20 開演", start: "2026-12-20T16:00:00+09:00" },
            { label: "代々木第一体育館 1/20 開演", start: "2027-01-20T18:30:00+09:00" },
            { label: "通販の受付終了", start: "2027-01-24T23:59:00+09:00" },
          ]}
        />
      }
      unofficialNote="この記事は、NiziU 公式サイトのツアーページ（日程・チケット・グッズ・注意事項）とグッズラインナップの画像、JYP JAPAN ONLINE STORE をもとに ToolBoxJP 編集部がまとめた非公式のガイドです。アーティスト・主催者とは関係ありません。出かける前に必ず公式の最新情報を確認してください（2026年12月19日時点）。"
    >
      <p>
        NiziU のツアー「<strong>Who? U! NiziU Fes.</strong>」は、11月の神戸から始まり、<strong>12/19・20 の北九州メッセ</strong>、そして<strong>2027年1月の国立代々木競技場 第一体育館</strong>で締めくくられます。
      </p>
      <p>
        グッズは全33種。そのうち<span className={s.hl}>フォトスローガン・パーカー・タンブラーの5アイテムは通販限定</span>で、会場では買えません。会場で買えるのは28種です。
      </p>

      <Tldr
        items={[
          <>北九州メッセは 12/19(土) 開場16:00・開演17:00、12/20(日) 開場15:00・開演16:00。会場販売は両日 11:00〜開演後30分</>,
          <>会場グッズ28種を1つずつ買うと合計 101,550円。通販限定の5アイテム（34,600円）を足すと 136,150円</>,
          <>1回の会計で1万円ごとに NiziU のフォトカード（ランダム）を1枚プレゼント。会場の支払いは現金とクレジットカード</>,
          <>ペンライト VER.2 は全公演で無線制御。アプリとつないだままだと動かないので、公演前に接続を解除する</>,
          <>RIO さんは活動休止中のため、このツアーには出演しません</>,
        ]}
      />

      <MochicoListCard items={list.items} campaign={CAMPAIGN} placement="intro" href={list.listUrl} tour={TOUR} goodsCount={list.items.length} />

      <Toc items={TOC} />

      <H2 id="schedule" num={1}>
        日程と開場・開演（北九州・代々木）
      </H2>
      <div className={s.tableWrap} role="region" aria-label="Who? U! NiziU Fes. の日程" tabIndex={0}>
        <table className={s.table}>
          <thead>
            <tr>
              <th scope="col">日にち</th>
              <th scope="col">会場</th>
              <th scope="col">開場／開演</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">11/22(日)・23(月)</th>
              <td>
                兵庫・<Link href="/blog/glion-arena-kobe-guide">ジーライオンアリーナ神戸</Link>
              </td>
              <td>終了</td>
            </tr>
            <tr>
              <th scope="row">11/28(土)</th>
              <td>北海道・北海きたえーる</td>
              <td>終了</td>
            </tr>
            <tr>
              <th scope="row">12/4(金)・5(土)</th>
              <td>愛知・ポートメッセなごや 第1展示館</td>
              <td>終了</td>
            </tr>
            <tr>
              <th scope="row">12/19(土)</th>
              <td rowSpan={2}>
                福岡・<Link href="/blog/kitakyushu-messe-guide">北九州メッセ</Link>
              </td>
              <td>16:00／17:00</td>
            </tr>
            <tr>
              <th scope="row">12/20(日)</th>
              <td>15:00／16:00</td>
            </tr>
            <tr>
              <th scope="row">2027/1/20(水)・21(木)</th>
              <td rowSpan={3}>
                東京・<Link href="/blog/yoyogi-national-gymnasium-guide">国立代々木競技場 第一体育館</Link>
              </td>
              <td>17:30／18:30</td>
            </tr>
            <tr>
              <th scope="row">1/23(土)</th>
              <td>16:00／17:00</td>
            </tr>
            <tr>
              <th scope="row">1/24(日)</th>
              <td>15:00／16:00</td>
            </tr>
          </tbody>
        </table>
      </div>
      <Stats
        items={[
          { num: <>13,500<small>円</small></>, label: "全席指定（税込）" },
          { num: <>4<small>歳から</small></>, label: "チケットが必要（4歳未満は入場不可）" },
          { num: <>8<small>人</small></>, label: "出演メンバー（RIO は不参加）" },
        ]}
      />
      <ul>
        <li>
          <strong>RIO さんは不参加</strong>：公式のツアーページに「活動休止中のRIOは本ツアーに不参加となります」と書かれています。体調などにより出演メンバーが変わる場合がある、とも案内されています。
        </li>
        <li>12/19 時点で、代々木の 1/23・24 は公式の日程表に SOLD OUT と表示されています。</li>
        <li>チケットの転売・譲渡は禁止。公演の中止・延期を除いて払い戻しはありません。</li>
      </ul>

      <TravelFrame slug={post.slug} />

      <H2 id="goods" num={2}>
        会場グッズ28種の価格と予算計算
      </H2>
      <p>
        新しく出たのは<strong>パンフレット（3,000円）・会場ごとに柄が違うピンバッチ（1,200円）・NIZOO ペンライトミニバッグ（5,900円）</strong>の3つ。ほかにアパレル、NIZOO と Weni のぬいぐるみ系、トレカまわりがそろいます。欲しいものにチェックを入れると合計が出ます。
      </p>
      <GoodsBudget items={VENUE_GOODS} listHref={list.listUrl ?? "/mochico"} listLabel="このリストを Mochico で使う（無料）" campaign={CAMPAIGN} />
      <p className={s.tableNote}>
        価格は NiziU 公式サイトのグッズラインナップ画像で 2026年12月19日に確認（税込）。メンバー違いは1つとして数え、ランダム商品は1回分で計算しています。
      </p>
      <ul>
        <li>
          <strong>ピンバッチは会場別</strong>：兵庫・北海道・愛知・福岡・東京A（1/20〜21）・東京B（1/23〜24）の6種類で、その会場でだけ売られる「会場別販売」です。
        </li>
        <li>
          <strong>メンバー別</strong>：うちわ・缶バッチ・アクリルスタンド・ブリスターキーホルダー・トレカケース・マフラータオル・トートバッグ・バンダナ・Weni フェイスキーホルダーなどはメンバーごとの絵柄。TINY NIZOO の2種と NIZOO ネックストラップは NIZOO のキャラクター別です。
        </li>
        <li>
          <strong>サイズ</strong>：スウェットパンツとタイダイロングTシャツは M・L。靴下はワンサイズです。
        </li>
        <li>
          <strong>いちばん高いのは</strong> スウェットパンツとコンパクトシャツ（各14,000円）。
        </li>
      </ul>

      <H2 id="online" num={3}>
        通販限定の5アイテムと通販の期間
      </H2>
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
              <th scope="row">パーカー（メンバー別）</th>
              <td>12,000円</td>
              <td>メンバー別フォトカード付き。M・L</td>
            </tr>
            <tr>
              <th scope="row">パーカー（NiziU）</th>
              <td>12,000円</td>
              <td>白のグループ版。M・L</td>
            </tr>
            <tr>
              <th scope="row">フォトスローガン</th>
              <td>3,000円</td>
              <td>メンバー別フォトカード付き</td>
            </tr>
            <tr>
              <th scope="row">タンブラー（NIZOO）</th>
              <td>3,800円</td>
              <td>NIZOO のキャラクター別</td>
            </tr>
            <tr>
              <th scope="row">タンブラー（NiziU）</th>
              <td>3,800円</td>
              <td>ロゴ入りのグループ版</td>
            </tr>
          </tbody>
        </table>
      </div>
      <Card kind="info" label="通販は 1/24(日) 23:59 まで">
        <p>
          通販は 2026年10月21日(水) 11:00〜2027年1月24日(日) 23:59。JYP JAPAN ONLINE STORE と Sony Music Shop で、どちらもアカウント登録が必要です。在庫には限りがあり、発送時期は各サイトで確認します。通販でも1回の注文で1万円ごとにフォトカードが付きます（会場とはデザイン違い）。
        </p>
      </Card>

      <ArticleAd />

      <H2 id="venue-sale" num={4}>
        会場販売の時間・支払い・特典
      </H2>
      <div className={s.tableWrap} role="region" aria-label="会場販売の時間" tabIndex={0}>
        <table className={s.table}>
          <thead>
            <tr>
              <th scope="col">会場</th>
              <th scope="col">販売時間</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">北九州メッセ 12/19(土)・20(日)</th>
              <td>
                <strong>11:00〜開演後30分</strong>
              </td>
            </tr>
            <tr>
              <th scope="row">国立代々木競技場 第一体育館</th>
              <td>「詳細は後日お知らせ」（12/19 時点で未発表）</td>
            </tr>
          </tbody>
        </table>
      </div>
      <ul>
        <li>
          <strong>支払い</strong>：現金と各種クレジットカード。交換は不良品のみなので、受け取ったときに商品とおつりを確認します。
        </li>
        <li>
          <strong>終演後の販売はありません</strong>。売り切れ次第終了で、当日は告知なく購入制限がかかることがあります。
        </li>
        <li>
          <strong>購入特典</strong>：1回の会計で10,000円ごとに NiziU のフォトカードを1枚（ランダム）。なくなり次第終了です。2万円なら2枚になるので、友だちとまとめて買うときは会計を分けるか合わせるかを先に決めておくと迷いません。
        </li>
        <li>
          <strong>会場のくじ</strong>：ハズレなしのスペシャルくじが会場で売られます。1回の購入は10回まで、WithU または WithU MOBILE 会員限定（デジタル会員証が必要）です。
        </li>
      </ul>

      <H2 id="trading" num={5}>
        ランダムトレカとミーグリ抽選券
      </H2>
      <p>
        ランダムトレーディングカード（550円）は<strong>全70種</strong>。会場で売られるカードには、<strong>各公演日8名に Meet&amp;Greet の抽選券</strong>が入っています（その日だけ有効、開演前までに登録が必要）。直筆サイン入りインスタント写真の抽選券が入っているカードもあります。
      </p>
      <Bubble>ランダムトレカは70種もあるから、Mochico で「持ってる・ダブり」をメンバーごとに記録しておくと交換のときにすぐ見せられるよ。</Bubble>

      <H2 id="lightstick" num={6}>
        ペンライト VER.2 の無線制御（アプリはつながない）
      </H2>
      <p>
        全公演で <strong>NiziU OFFICIAL LIGHT STICK VER.2</strong> の無線制御が行われます。公式サイトで買ったものでないと正しく動かないことがある、とされています。
      </p>
      <Figure caption="編集部作成。手順は NiziU 公式サイトのツアーページの注意事項によります。">
        <LightStickSteps />
      </Figure>
      <ul>
        <li>
          <strong>今回の公演ではアプリ「NiziU LIGHT STICK VER.2」を使った演出はありません</strong>。アプリとつないだままだと無線制御が効かないので、公演前に接続を解除してください。
        </li>
        <li>電池は新品のアルカリ電池を、開演の10分前に入れ替えるようにと案内されています。マンガン電池・充電池は動かないことがあります。新旧や違うメーカーの電池をまぜない、使わないときは電池を抜く（半日ほどで消耗することがある）も注意点です。</li>
        <li>開演前のチェックで勝手に色が変わることがありますが、正常に動いているしるしです。</li>
        <li>初代の NiziU OFFICIAL LIGHT STICK と NiziU LIGHT STRAP は演出の対象外です。</li>
      </ul>

      <H2 id="rules" num={7}>
        入場・持ち込みのルール
      </H2>
      <ul>
        <li>本人確認をすることがあるので、身分証（顔写真付きを推奨）を持っていきます。</li>
        <li>公式以外のペンライト・光る物・音の出る物、手作りのうちわ・ボード・バナー、風船や紙テープ、装飾した公式グッズ、肖像を使った非公式グッズは禁止です。</li>
        <li>ペンライトやうちわは胸の高さまで。帽子やカチューシャも後ろの人の視界をさえぎらないように。ペンライトはストラップを手首に通します。</li>
        <li>会場内での撮影・録音、プレゼントやお花の受け取りはできません。徹夜での待機も禁止です。</li>
        <li>終演後は規制退場になることがあります。</li>
      </ul>

      <H2 id="venues" num={8}>
        会場ガイド（北九州メッセ・代々木第一体育館）
      </H2>
      <ul>
        <li>
          <Link href="/blog/kitakyushu-messe-guide">北九州メッセ ガイド</Link>：JR小倉駅 新幹線口から徒歩約5分。館内のコインロッカーは1回100円。
        </li>
        <li>
          <Link href="/blog/yoyogi-national-gymnasium-guide">国立代々木競技場 第一体育館 ガイド</Link>：原宿・明治神宮前・渋谷からの歩き方と、帰りの混雑。
        </li>
      </ul>

      <H2 id="items" num={9}>
        持ち物チェックリスト
      </H2>
      <Checklist
        title="NiziU Fes. の持ち物"
        icon={<Flower2 size={18} strokeWidth={2} />}
        items={[
          { must: true, text: "チケット（スマホ）と身分証", why: "本人確認をすることがある" },
          { must: true, text: "NiziU OFFICIAL LIGHT STICK VER.2 と新品のアルカリ電池", why: "開演10分前に入れ替える" },
          { must: true, text: "現金かクレジットカード", why: "会場販売はこの2つ" },
          { text: "デジタル会員証（WithU／WithU MOBILE）", why: "会場のくじは会員限定" },
          { text: "トレカケースやスリーブ", why: "ランダムトレカを交換するとき" },
          { text: "防寒着", why: "冬の物販は外で並ぶことがある" },
        ]}
      />

      <MochicoListCard items={list.items} campaign={CAMPAIGN} placement="footer" href={list.listUrl} tour={TOUR} goodsCount={list.items.length} note="通販限定の5アイテムも入った全33点のリストです。北九州で買ったものを記録しておくと、代々木や通販の前に、持っていないものだけを確認できます。" />

      <MochicoNudge title="トレカのダブりも、買ったグッズも記録" campaign={CAMPAIGN}>
        <p>Mochico（モチコ）は、ライブのグッズを公演ごとに記録できる無料のツールです。ランダムトレカの種類やダブりもすぐ分かります。</p>
      </MochicoNudge>

      <OfficialLinks
        items={[
          { href: "https://niziu.com/s/n123/page/livewithu2026_2027", title: "Who? U! NiziU Fes.（日程・チケット・グッズ・注意事項）", icon: <Ticket size={18} strokeWidth={2} /> },
          { href: "https://jypj-store.com/collections/niziu-official-goods", title: "JYP JAPAN ONLINE STORE（通販）", icon: <ShoppingBag size={18} strokeWidth={2} /> },
          { href: "https://www.sonymusicshop.jp/goods/niziu/", title: "Sony Music Shop（通販）", icon: <Package size={18} strokeWidth={2} /> },
          { href: "https://niziu.com/s/n123/diary/goods/list", title: "NiziU 公式 グッズのお知らせ", icon: <Wand2 size={18} strokeWidth={2} /> },
        ]}
      />
      <Sources
        items={[
          { href: "https://niziu.com/s/n123/page/livewithu2026_2027", label: "NiziU 公式サイト「NiziU Live with U 2026-2027 “Who? U! NiziU Fes.”」（日程・開場開演・チケット・RIOの不参加・会場販売・ペンライト・注意事項）2026年12月19日確認" },
          { href: "https://niziu.com/s/n123/page/livewithu2026_2027#goods", label: "同ページ掲載のグッズラインナップ画像（各商品の価格・ONLINE STORE LIMITED・会場別販売の表示）2026年12月19日確認" },
          { href: "https://niziu.com/s/n123/diary/goods/list", label: "NiziU 公式サイト「オフィシャルグッズラインナップ、先行通販決定！」（2026年10月21日）" },
          { href: "https://jypj-store.com/collections/niziu-official-goods", label: "JYP JAPAN ONLINE STORE（通販の価格）2026年12月19日確認" },
        ]}
      />
    </OshiArticleLayout>
  );
}
