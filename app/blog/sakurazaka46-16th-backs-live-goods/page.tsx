import { Flower2, MonitorPlay, Package, ShoppingBag, Ticket } from "lucide-react";
import { getBlogPost } from "@/data/blog-posts";
import { mochicoArticleMeta } from "../_components/mochico/meta";
import {
  ArticleAd,
  Bubble,
  Card,
  Checklist,
  Figure,
  H2,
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
import { GoodsBudget, LiveCountdown } from "../_components/oshi/LiveWidgets";
import type { BudgetItem } from "../_components/oshi/LiveWidgets";

const post = getBlogPost("sakurazaka46-16th-backs-live-goods")!;
const CAMPAIGN = "sakurazaka46-16th-backs-live-goods";

export const metadata = mochicoArticleMeta(post, [
  "櫻坂46 バックスライブ グッズ",
  "バクラ グッズ",
  "16th BACKS LIVE グッズ",
  "櫻坂46 BACKS LIVE 物販 何時から",
  "櫻坂46 ぴあアリーナMM グッズ",
  "バクラ 配信",
  "櫻坂46 推しメンマフラータオル",
]);

/**
 * 会場で売られる公式グッズ（OFFICIAL GOODS STORE の BACKS LIVE カテゴリと、
 * 会場販売のお知らせの「その他お取り扱い商品」。2026年12月8日に確認、税込）
 * 色違い・メンバー違いは1つとして数え、ランダム商品は1回分で計算する
 */
const BACKS_GOODS: BudgetItem[] = [
  { name: "ランダム生写真【16th BACKS LIVE キービジュアル】(5枚1セット)", price: 1200, random: true },
  { name: "ランダム生写真【15th BACKS オープニング衣装】(5枚1セット)", price: 1200, random: true },
  { name: "ランダム生写真【15th BACKS ライブ衣装】(5枚1セット)", price: 1200, random: true },
  { name: "ロゴTシャツ（ブラック／ホワイト）", price: 3500 },
  { name: "ビッグスウェット（ブラック／グレー）", price: 8500 },
  { name: "シュシュキーホルダー（ホワイト／レッド）", price: 2100 },
  { name: "ラバーバンド（ブラック／ホワイト）", price: 800 },
  { name: "ルームソックス", price: 2600 },
  { name: "ノート＆鉛筆セット", price: 1800 },
  { name: "楽譜クリップ", price: 2800 },
  { name: "ランダムポストカード(2枚1セット)", price: 500, random: true },
  { name: "ランダム缶バッジ", price: 500, random: true },
  { name: "ロゴマフラータオル", price: 2200 },
  { name: "推しメンマフラータオル（14人）", price: 2500 },
  { name: "クリアファイル（14人）", price: 600 },
  { name: "トートバッグ（14人）", price: 3200 },
];
const OTHER_GOODS: BudgetItem[] = [
  { name: "愛MUST BE ランダム生写真【ジャケット写真衣装】", price: 1200, random: true },
  { name: "愛MUST BE ランダム生写真【MV衣装】", price: 1200, random: true },
  { name: "愛MUST BE ランダム生写真【自称バレエダンサーMV衣装】", price: 1200, random: true },
  { name: "愛MUST BE ランダム生写真【元凶MV衣装】", price: 1200, random: true },
  { name: "愛MUST BE ランダム生写真【2026年サンタ衣装】", price: 1200, random: true },
  { name: "愛MUST BE 生写真ホルダー", price: 1500 },
  { name: "ランダムクリアカード【愛MUST BE】", price: 600, random: true },
  { name: "ランダムクリアカード【自称バレエダンサー】", price: 600, random: true },
  { name: "ランダムクリアカード【元凶】", price: 600, random: true },
  { name: "「自称バレエダンサー」アクリルキーホルダー（全2色）", price: 1100 },
  { name: "箱推しペンライト", price: 3800 },
  { name: "個別推しメンペンライト（BACKS LIVE 出演メンバー）", price: 4000 },
];
const ALL_GOODS = [...BACKS_GOODS, ...OTHER_GOODS];

const MEMBERS = "石森璃花・稲熊ひな・遠藤光莉・遠藤理子・大沼晶保・小田倉麗奈・勝又春・幸阪茉里乃・小島凪紗・佐藤愛桜・中川智尋・松本和子・目黒陽色・山田桃実";

const TOC: TocItem[] = [
  { id: "schedule", label: "日程・開場時間・出演メンバー" },
  { id: "goods", label: "グッズ全28種の価格と予算計算" },
  { id: "venue", label: "会場販売は11時から（チケットなしでOK）" },
  { id: "online", label: "通販は 12/8 18:00 から" },
  { id: "stream", label: "配信（3,500円・見逃しなし）" },
  { id: "entry", label: "入場の本人確認と持ち物" },
];

/** 自作の図：公演日の1日の流れ（会場販売・開場・開演） */
function DayFlow() {
  const X = (h: number) => 26 + ((h - 10) / 12) * 312;
  return (
    <svg viewBox="0 0 360 172" role="img" aria-labelledby="bk-title bk-desc">
      <title id="bk-title">16th Single BACKS LIVE!! 公演日の1日の流れ</title>
      <desc id="bk-desc">12月15日と16日のぴあアリーナMM。会場販売は11時から終演後30分程度まで。開場17時30分、開演19時。終演時刻は発表されていません。</desc>
      {[10, 12, 14, 16, 18, 20, 22].map((h) => (
        <g key={h}>
          <line x1={X(h)} y1="16" x2={X(h)} y2="110" stroke="#f5d6e2" />
          <text x={X(h)} y="126" fontSize="10.5" fill="#6b5463" textAnchor="middle">
            {h}:00
          </text>
        </g>
      ))}
      <text x="26" y="30" fontSize="11" fontWeight="900" fill="#3d2a4f">
        会場販売 11:00〜終演後30分程度
      </text>
      <rect x={X(11)} y="38" width={X(21) - X(11)} height="16" rx="6" fill="#c2477a" />
      <rect x={X(21)} y="38" width={X(22) - X(21)} height="16" rx="3" fill="#f5c6d8" />
      <circle cx={X(17.5)} cy="88" r="7" fill="#3d2a4f" />
      <text x={X(17.5) - 10} y="92" fontSize="10.5" fontWeight="800" fill="#3d2a4f" textAnchor="end">
        開場17:30
      </text>
      <circle cx={X(19)} cy="88" r="7" fill="#c2477a" />
      <text x={X(19) + 12} y="92" fontSize="10.5" fontWeight="800" fill="#8f2f58">
        開演19:00
      </text>
      <text x="26" y="152" fontSize="10.5" fill="#6b5463">
        ※ 2日間とも同じ時間。終演時刻は未発表（薄い色の部分は目安）
      </text>
    </svg>
  );
}

export default function Page() {
  return (
    <OshiArticleLayout
      post={post}
      theme="sakura"
      heading={
        <>
          櫻坂46「16th Single BACKS LIVE!!」<mark>グッズ</mark>ガイド
        </>
      }
      heroLead="櫻坂46「16th Single BACKS LIVE!!」は 12/15(火)・16(水) にぴあアリーナMM で開かれます。会場販売は両日 11:00 から、チケットがなくても買えます。通販は 12/8 18:00 に始まりました。グッズ全28種の価格と、全部買ったときの合計をまとめました。"
      stickers={["16th BACKS LIVE!!", "ぴあアリーナMM", "グッズ全28種", "12/15・16"]}
      heroExtra={
        <LiveCountdown
          shows={[
            { label: "12/15(火) 会場販売の開始", start: "2026-12-15T11:00:00+09:00" },
            { label: "12/15(火) 開演", start: "2026-12-15T19:00:00+09:00" },
            { label: "12/16(水) 開演", start: "2026-12-16T19:00:00+09:00" },
          ]}
        />
      }
      unofficialNote="この記事は、櫻坂46 公式サイトのお知らせ（会場販売・通信販売・一般発売・配信）と櫻坂46 OFFICIAL GOODS STORE をもとに ToolBoxJP 編集部がまとめた非公式のガイドです。出演者・主催者とは関係ありません。出かける前に必ず公式の最新情報を確認してください（2026年12月14日時点）。"
    >
      <p>
        櫻坂46 の16枚目シングル「愛MUST BE」の BACKS メンバー14人によるライブ「16th Single BACKS LIVE!!」。<strong>12月15日(火)・16日(水)に横浜のぴあアリーナMM</strong>で開かれます。
      </p>
      <p>
        グッズで押さえたいのは3つ。<span className={s.hl}>会場販売は両日 11:00〜終演後30分程度で、公演チケットがなくても買えること</span>、<strong>会場には BACKS LIVE のグッズ16種に加えて「愛MUST BE」の生写真やペンライトなど12種も並ぶこと</strong>、そして<strong>通販が 12/8(火) 18:00 から始まっていること</strong>です。
      </p>

      <Tldr
        items={[
          <>12/15(火)・16(水)、ぴあアリーナMM。両日 開場17:30・開演19:00。出演は BACKS メンバー14人</>,
          <>会場販売は 11:00〜終演後30分程度。チケットなしで買える。現金・クレジット・電子マネー・QR・AEON Pay が使える</>,
          <>会場で売られる28種を1つずつ買うと合計 53,400円（BACKS LIVE グッズ16種だけなら 35,200円）</>,
          <>配信は 3,500円（12/15・16 生配信、12/19・20 に再配信。見逃し配信なし）</>,
        ]}
      />

      <Toc items={TOC} />

      <H2 id="schedule" num={1}>
        日程・開場時間・出演メンバー
      </H2>
      <div className={s.tableWrap} role="region" aria-label="16th Single BACKS LIVE!! の日程" tabIndex={0}>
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
              <th scope="row">12/15(火)</th>
              <td>ぴあアリーナMM（神奈川・横浜）</td>
              <td>17:30／19:00</td>
            </tr>
            <tr>
              <th scope="row">12/16(水)</th>
              <td>ぴあアリーナMM（神奈川・横浜）</td>
              <td>17:30／19:00</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        <strong>出演メンバー（16th Single BACKS MEMBER・14人）：</strong>
        {MEMBERS}
      </p>
      <Stats
        items={[
          { num: <>9,800<small>円</small></>, label: "全席指定・親子・女性エリア（税込）" },
          { num: <>9,300<small>円</small></>, label: "立見" },
          { num: <>8,200<small>円</small></>, label: "見切れ席" },
          { num: <>15,800<small>円</small></>, label: "Lemino スペシャルシート" },
        ]}
      />
      <p className={s.tableNote}>一般発売は 11/29(日) 12:00 からローソンチケットで先着順、1人2枚まで（公式サイト E00709）。残っているかどうかはローソンチケットで確認してください。</p>

      <H2 id="goods" num={2}>
        グッズ全28種の価格と予算計算
      </H2>
      <p>
        会場で売られるのは、<strong>BACKS LIVE のグッズ16種</strong>と、お知らせに「その他お取り扱い商品」として出ている<strong>「愛MUST BE」関連とペンライトの12種</strong>です。欲しいものに<strong>チェックを入れると合計がその場で出ます</strong>。
      </p>
      <GoodsBudget items={ALL_GOODS} listHref="/mochico" listLabel="Mochico で自分のグッズリストを作る（無料）" campaign={CAMPAIGN} />
      <p className={s.tableNote}>
        価格は 2026年12月8日に櫻坂46 OFFICIAL GOODS STORE と会場販売のお知らせで確認（税込）。色違い・メンバー違いは1つとして数え、ランダム商品は1回分で計算しています。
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
              <th scope="row">BACKS LIVE グッズ</th>
              <td>16種</td>
              <td>35,200円</td>
            </tr>
            <tr>
              <th scope="row">その他お取り扱い商品（愛MUST BE・ペンライトなど）</th>
              <td>12種</td>
              <td>18,200円</td>
            </tr>
            <tr>
              <th scope="row">会場で売られる全部</th>
              <td>
                <strong>28種</strong>
              </td>
              <td>
                <strong>53,400円</strong>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <ul>
        <li>
          <strong>推しメン別</strong>があるのは、推しメンマフラータオル（2,500円）・クリアファイル（600円）・トートバッグ（3,200円）の3つで、14人それぞれのデザインがあります。
        </li>
        <li>
          <strong>ランダム生写真</strong>は5枚1セット1,200円。BACKS LIVE のキービジュアルに加えて、15th BACKS のオープニング衣装・ライブ衣装、「愛MUST BE」の5種（2026年サンタ衣装を含む）が並びます。
        </li>
        <li>
          <strong>ペンライト：</strong>箱推しペンライト（3,800円）と、BACKS LIVE 出演メンバーだけの個別推しメンペンライト（4,000円）。
        </li>
        <li>ルームソックス・ノート＆鉛筆セット・楽譜クリップなど、ライブの日以外にも使える小物が多いのも今回の特徴です。</li>
      </ul>
      <Bubble>生写真やクリアカードはランダムだから、どの絵柄が出たか分からなくなりがち。Mochico にリストを作っておけば、絵柄ごとの枚数を残せて交換のときに便利だよ。</Bubble>

      <H2 id="venue" num={3}>
        会場販売は11時から（チケットなしでOK）
      </H2>
      <Figure caption="編集部作成。時間は櫻坂46 公式サイトの会場販売のお知らせ（G00251）と一般発売のお知らせ（E00709）によります。">
        <DayFlow />
      </Figure>
      <ul>
        <li>
          <strong>時間：</strong>12/15・16 とも <strong>11:00〜終演後30分程度</strong>。終演後は列が途切れ次第終わります。
        </li>
        <li>
          <strong>公演のチケットがなくても買えます。</strong>在庫に限りがあり、個数制限を設けることがあります。
        </li>
        <li>
          <strong>支払い：</strong>現金・クレジットカード・電子マネー・QRコード決済・AEON Pay。
        </li>
        <li>
          <strong>QOくん：</strong>当日公開される QR コードからスマホで欲しいものを選んでおけるしくみ。決済の機能はありません。売り切れの情報も QOくんのサイトで出ます。
        </li>
        <li>自分で列を作ること、深夜から並ぶこと、会場の中や周りでのトレードは禁止です。</li>
        <li>整理券や「会場受取」の案内は、12/14 時点のお知らせには<strong>書かれていません</strong>。</li>
        <li>
          <strong>ガチャガチャも出店：</strong>UNI&apos;S ON AIR コラボのアイテムが当たるガチャガチャが、両日 <strong>11:00〜19:00</strong> に出ます（12/11 のお知らせ）。
        </li>
      </ul>
      <Card kind="caution" label="平日の昼に買える人は早めに">
        <p>2日とも平日で、開場は 17:30。仕事帰りに寄る人が多い夕方は混みやすいと考えられます。昼に行けない人は、次の通販も選択肢に入れておきましょう。</p>
      </Card>

      <ArticleAd />

      <H2 id="online" num={4}>
        通販は 12/8 18:00 から
      </H2>
      <p>
        BACKS LIVE のグッズは、<strong>櫻坂46 OFFICIAL GOODS STORE で 12/8(火) 18:00 から通販</strong>が始まっています。会場に行けない人や、平日昼に並べない人はこちらで買えます。受付の終わりの日時は、12/8 時点では公式に書かれていません。
      </p>
      <Card kind="info" label="通販と会場で並ぶものは同じ？">
        <p>通販ストアの BACKS LIVE のページに出ているのは BACKS LIVE グッズ16種です。「愛MUST BE」の生写真やペンライトなど、会場の「その他お取り扱い商品」が通販でも買えるかは、ストアの各商品ページで確かめてください。</p>
      </Card>

      <H2 id="stream" num={5}>
        配信（3,500円・見逃しなし）
      </H2>
      <ul>
        <li>
          <strong>料金：</strong>3,500円（税込）。12/8 12:00 から販売中。
        </li>
        <li>
          <strong>生配信：</strong>12/15(火)・16(水)、どちらも 18:00 開場・19:00 開演。
        </li>
        <li>
          <strong>再配信：</strong>12/19(土)・20(日) の 20:00 から。<strong>見逃し配信はありません。</strong>
        </li>
        <li>
          <strong>見られるサービス：</strong>Stagecrowd・Rakuten TV・ABEMA・Lemino・Hulu・U-NEXT。
        </li>
      </ul>

      <H2 id="entry" num={6}>
        入場の本人確認と持ち物
      </H2>
      <ul>
        <li>
          全員に本人確認があります。使えるのは<strong>顔写真付きの身分証の原本1点</strong>（マイナンバーカード・運転免許証・パスポート・在留カードまたは特別永住者証明書・障害者手帳）。<strong>学生証・保険証は使えません</strong>。マイナンバーカードはスマホ表示や電子証明では使えません。
        </li>
        <li>電子チケットは顔写真の登録が必要です。手荷物検査と金属探知検査があります。</li>
        <li>3歳以上はチケットが必要です。</li>
        <li>
          <strong>大きな荷物は持ち込めません。</strong>バックパック・キャリーバッグなど座席に置けない荷物は禁止で、荷物の預かりもありません。会場の外のコインロッカーも当日は使えないことがあります（12/10 の入場の注意事項）。
        </li>
        <li>再入場はできません。ペンライトは長さ 26.5cm 以下だけ持ち込めます。会場のトイレは少ないので、駅などで先に済ませるよう案内されています。</li>
      </ul>
      <Checklist
        title="16th BACKS LIVE!! の持ち物"
        icon={<Flower2 size={18} strokeWidth={2} />}
        items={[
          { must: true, text: "チケットと顔写真付き身分証の原本", why: "学生証・保険証は使えない" },
          { must: true, text: "スマホ（電子チケット・QOくん）と充電", why: "QOくんで欲しいものを先に選べる" },
          { text: "ペンライト（箱推し・個別推しメン）と予備の電池" },
          { text: "推しメンマフラータオル" },
          { text: "小さめのバッグ", why: "大きな荷物は持ち込めず、預かりもない" },
          { text: "エコバッグ" },
          { text: "防寒着", why: "12月の横浜・みなとみらいは海風で冷える" },
        ]}
      />

      <MochicoNudge title="BACKS LIVE で買ったグッズを残すなら" campaign={CAMPAIGN}>
        <p>Mochico（モチコ）は、買ったグッズや生写真の絵柄を公演ごとに記録できる無料のツールです。ランダムグッズのダブりや、交換したいものがすぐ分かります。</p>
      </MochicoNudge>

      <OfficialLinks
        items={[
          { href: "https://sakurazaka46.com/s/s46/news/detail/G00251", title: "16th Single BACKS LIVE!! 会場販売のお知らせ", icon: <ShoppingBag size={18} strokeWidth={2} /> },
          { href: "https://store.plusmember.jp/sakurazaka46/", title: "櫻坂46 OFFICIAL GOODS STORE", icon: <Package size={18} strokeWidth={2} /> },
          { href: "https://sakurazaka46.com/s/s46/news/detail/E00709", title: "一般発売・本人確認のお知らせ", icon: <Ticket size={18} strokeWidth={2} /> },
          { href: "https://sakurazaka46.com/s/s46/news/detail/E00712", title: "配信・出演メンバーのお知らせ", icon: <MonitorPlay size={18} strokeWidth={2} /> },
        ]}
      />
      <Sources
        items={[
          { href: "https://sakurazaka46.com/s/s46/news/detail/G00251", label: "櫻坂46 公式サイト「16th Single BACKS LIVE!! 会場販売のお知らせ」（販売時間・支払い・QOくん・その他お取り扱い商品）2026年12月8日確認" },
          { href: "https://sakurazaka46.com/s/s46/news/detail/G00252", label: "櫻坂46 公式サイト「16th Single BACKS LIVE!! にてガチャガチャの出店が決定！」（2026年12月11日）" },
          { href: "https://sakurazaka46.com/s/s46/news/detail/E00714", label: "櫻坂46 公式サイト「ぴあアリーナMM公演入場に関する注意事項」（2026年12月10日・荷物・再入場・ペンライトの長さ・本人確認）" },
          { href: "https://sakurazaka46.com/s/s46/news/detail/G00250", label: "櫻坂46 公式サイト「通信販売のお知らせ」（12/8 18:00 開始）2026年12月8日確認" },
          { href: "https://store.plusmember.jp/sakurazaka46/", label: "櫻坂46 OFFICIAL GOODS STORE（BACKS LIVE カテゴリの商品と価格）2026年12月8日確認" },
          { href: "https://sakurazaka46.com/s/s46/news/detail/E00709", label: "櫻坂46 公式サイト「一般発売のお知らせ」（日程・料金・本人確認）2026年12月8日確認" },
          { href: "https://sakurazaka46.com/s/s46/news/detail/E00712", label: "櫻坂46 公式サイト「配信のお知らせ」（料金・配信日時・出演メンバー）2026年12月8日確認" },
        ]}
      />
    </OshiArticleLayout>
  );
}
