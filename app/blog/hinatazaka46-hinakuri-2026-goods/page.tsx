import Link from "next/link";
import { Package, ShoppingBag, Sun } from "lucide-react";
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

const post = getBlogPost("hinatazaka46-hinakuri-2026-goods")!;
const list = LIVE_LISTS.hinata;
const listHref = list.listUrl ?? "/mochico";

export const metadata = mochicoArticleMeta(post, [
  "ひなくり2026 グッズ",
  "ひなくり 愛知 グッズ",
  "ひなくり ガイシホール グッズ 何時から",
  "日向坂46 ひなくり 会場受取",
  "ひなくり2026 グッズ 値段",
  "日向坂46 クロコくんホール",
  "森本茉莉 卒業セレモニー",
  "ひなくり2026 生写真",
]);

const TOC: TocItem[] = [
  { id: "schedule", label: "ひなくり2026 の日程（兵庫・東京・愛知）" },
  { id: "goods", label: "グッズ全40アイテムと予算計算" },
  { id: "pickup", label: "愛知の「会場受取」は 12/20 まで受付中" },
  { id: "venue", label: "愛知の会場販売は 12:00 から（QOくん）" },
  { id: "marii", label: "森本茉莉さんの卒業セレモニーグッズ（通販）" },
  { id: "entry", label: "入場の本人確認と席のこと" },
];

/** 自作の図：愛知公演の1日の流れ（販売・受取・開場・開演） */
function DayFlow() {
  const X = (h: number) => 26 + ((h - 10) / 12) * 312;
  return (
    <svg viewBox="0 0 360 196" role="img" aria-labelledby="hk-title hk-desc">
      <title id="hk-title">ひなくり2026 愛知公演の1日の流れ</title>
      <desc id="hk-desc">12月22日から24日のクロコくんホール（日本ガイシホール）。会場販売は12時から終演後30分程度まで、会場受取は12時から17時30分まで。開場17時、開演18時30分。</desc>
      {[10, 12, 14, 16, 18, 20, 22].map((h) => (
        <g key={h}>
          <line x1={X(h)} y1="16" x2={X(h)} y2="134" stroke="#d6ecf8" />
          <text x={X(h)} y="150" fontSize="10.5" fill="#4d6478" textAnchor="middle">
            {h}:00
          </text>
        </g>
      ))}
      <text x="26" y="30" fontSize="11" fontWeight="900" fill="#0f2f57">
        会場販売 12:00〜終演後30分程度
      </text>
      <rect x={X(12)} y="38" width={X(21.6) - X(12)} height="16" rx="6" fill="#1f8fc9" />
      <rect x={X(21.6)} y="38" width={X(22) - X(21.6)} height="16" rx="3" fill="#9fd4ef" />
      <text x="26" y="76" fontSize="11" fontWeight="900" fill="#0f2f57">
        会場受取 12:00〜17:30
      </text>
      <rect x={X(12)} y="84" width={X(17.5) - X(12)} height="16" rx="6" fill="#ffb347" />
      <circle cx={X(17)} cy="122" r="7" fill="#136c9c" />
      <text x={X(17) - 10} y="126" fontSize="10.5" fontWeight="800" fill="#136c9c" textAnchor="end">
        開場17:00
      </text>
      <circle cx={X(18.5)} cy="122" r="7" fill="#e2546c" />
      <text x={X(18.5) + 12} y="126" fontSize="10.5" fontWeight="800" fill="#e2546c">
        開演18:30
      </text>
      <text x="26" y="176" fontSize="10.5" fill="#4d6478">
        ※ 3日間とも同じ時間。終演後の販売は列が途切れ次第終了
      </text>
    </svg>
  );
}

export default function Page() {
  return (
    <OshiArticleLayout
      post={post}
      theme="hinata"
      heading={
        <>
          日向坂46「ひなくり2026」<mark>愛知</mark>のグッズガイド
        </>
      }
      heroLead="日向坂46「ひなくり2026」の最後は、12/22〜12/24 の愛知・クロコくんホール（日本ガイシホール）。会場販売は東京より1時間遅い 12:00 から。グッズを会場で受け取る「会場受取」は 12/14 18:00 から受付中で、クレジットカードは 12/20 23:00 まで。"
      stickers={["ひなくり2026", "クロコくんホール", "全40アイテム", "12/22〜12/24"]}
      heroExtra={
        <LiveCountdown
          shows={[
            { label: "会場受取のしめきり・コンビニ決済（12/19 23:00）", start: "2026-12-19T23:00:00+09:00" },
            { label: "会場受取のしめきり・クレジットカード（12/20 23:00）", start: "2026-12-20T23:00:00+09:00" },
            { label: "12/22(火) 愛知の開演", start: "2026-12-22T18:30:00+09:00" },
            { label: "12/23(水) 愛知の開演", start: "2026-12-23T18:30:00+09:00" },
            { label: "12/24(木) 愛知の開演（ツアー最終日）", start: "2026-12-24T18:30:00+09:00" },
          ]}
        />
      }
      unofficialNote="この記事は、日向坂46 公式サイトのお知らせ（会場販売・会場受取・通信販売・一般発売）をもとに ToolBoxJP 編集部がまとめた非公式のガイドです。出演者・主催者とは関係ありません。出演者は予告なく変わることがあります。出かける前に必ず公式の最新情報を確認してください（2026年12月14日時点）。"
    >
      <p>
        日向坂46 の冬の恒例ライブ「ひなくり」。2026年は ARENA TOUR として兵庫・東京・愛知の3都市9公演で開かれ、11月の神戸、12月9日〜11日の東京・代々木に続いて、<strong>12月22日(火)〜24日(木)の愛知・クロコくんホール（日本ガイシホール）</strong>で最終日を迎えます。
      </p>
      <p>
        愛知公演で押さえたいのは2つ。<span className={s.hl}>会場販売が東京より1時間遅い 12:00 から始まること</span>と、<strong>「会場受取」の受付が 12/14(月) 18:00 に始まり、コンビニ決済は 12/19(土) 23:00、クレジットカードは 12/20(日) 23:00 までであること</strong>です。森本茉莉さんの考案グッズは愛知では売られません。
      </p>

      <Tldr
        items={[
          <>愛知は 12/22(火)・23(水)・24(木)、3日とも開場17:00・開演18:30。会場はクロコくんホール（日本ガイシホール）</>,
          <>会場販売は <strong>12:00</strong>〜終演後30分程度（東京より1時間遅い）。チケットがなくても買える</>,
          <>会場受取（愛知）は 12/14 18:00〜12/20 23:00（コンビニ決済は 12/19 23:00 まで）。受取は当日 12:00〜17:30</>,
          <>森本茉莉さんの考案グッズは愛知では販売なし。卒業セレモニーグッズは 12/11 22:00 から通販で受付</>,
        ]}
      />

      <MochicoListCard items={list.items} campaign="hinatazaka46-hinakuri-2026-goods" placement="intro" href={list.listUrl} tour="日向坂46「ひなくり2026」" goodsCount={list.items.length} />

      <Toc items={TOC} />

      <H2 id="schedule" num={1}>
        ひなくり2026 の日程（兵庫・東京・愛知）
      </H2>
      <div className={s.tableWrap} role="region" aria-label="ひなくり2026の日程" tabIndex={0}>
        <table className={s.table}>
          <thead>
            <tr>
              <th scope="col">会場</th>
              <th scope="col">日程</th>
              <th scope="col">開場／開演</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">兵庫・神戸ワールド記念ホール</th>
              <td>11/21(土)〜23(月・祝)（終了）</td>
              <td>16:00／17:30</td>
            </tr>
            <tr>
              <th scope="row">東京・国立代々木競技場 第一体育館</th>
              <td>12/9(水)・10(木)・11(金)（終了）</td>
              <td>17:00／18:30</td>
            </tr>
            <tr>
              <th scope="row">愛知・クロコくんホール（日本ガイシホール）</th>
              <td>
                <strong>12/22(火)・23(水)・24(木)</strong>
              </td>
              <td>17:00／18:30</td>
            </tr>
          </tbody>
        </table>
      </div>
      <Stats
        items={[
          { num: <>11,000<small>円</small></>, label: "全席指定・親子・女性エリア（税込）" },
          { num: <>8,900<small>円</small></>, label: "見切れ席（兵庫・東京の一般発売の価格）" },
          { num: <>9<small>公演</small></>, label: "3都市（兵庫・東京・愛知）" },
          { num: <>2<small>枚</small></>, label: "一般発売の1人あたり上限" },
        ]}
      />
      <p className={s.tableNote}>チケットの価格は兵庫・東京の一般発売のお知らせ（E00930）によります。東京公演のふり返りや会場の情報は「<Link href="/blog/yoyogi-national-gymnasium-guide">国立代々木競技場 第一体育館 完全ガイド</Link>」にあります。</p>

      <H2 id="goods" num={2}>
        グッズ全40アイテムと予算計算
      </H2>
      <p>
        欲しいものに<strong>チェックを入れると合計がその場で出ます</strong>。ペンライトは「ひなくり2026 ペンライト」（3,100円）のほか、箱推しペンライト・推しメンペンライト・ミニペンライトキーホルダーがあります。
      </p>
      <GoodsBudget items={list.items} listHref={listHref} campaign="hinatazaka46-hinakuri-2026-goods" />
      <p className={s.tableNote}>価格は公式のグッズ情報（税込）をもとに作成した Mochico のリストの内容です。推しメン別の商品があります。ビッグスウェット（8,500円）はファンクラブ会員限定です。</p>
      <ul>
        <li>
          <strong>ランダム生写真</strong>は5枚1セットで、新発売は6種（うち2種は森本茉莉さんの過去衣装・過去生写真）。<strong>「2026年 クリスマス」の生写真にはメンバーの直筆サイン入り生写真が入っている</strong>と公式は案内しています。
        </li>
        <li>公演ロゴをモチーフにしたマフラータオルや缶バッジホルダー、歴代サンタ衣装のオーナメントなど、クリスマスらしいアイテムが並びます。</li>
        <li>会場では UNI&apos;S ON AIR コラボのガチャガチャとクレーンゲームも出店しています（11/27 のお知らせ）。東京公演からは<strong>ネームタグキーホルダー</strong>の販売も始まりました（価格は未掲載）。</li>
      </ul>
      <Bubble>生写真や缶バッジのランダムグッズは、何がダブったか分からなくなりがち。Mochicoのリストに参加すれば、絵柄ごとの枚数を残せるから、愛知公演や交換のときに便利だよ。</Bubble>

      <H2 id="pickup" num={3}>
        愛知の「会場受取」は 12/20 まで受付中
      </H2>
      <p>
        「会場受取」は、OFFICIAL GOODS STORE で前もって注文したグッズを、ライブの日に会場で受け取るしくみ。<strong>並ばずに受け取れる</strong>ので、公式も混雑を避けるために使ってほしいと案内しています。
      </p>
      <div className={s.tableWrap} role="region" aria-label="会場受取の受付期間" tabIndex={0}>
        <table className={s.table}>
          <caption>会場受取の注文受付（支払い方法で終わりが違う）</caption>
          <thead>
            <tr>
              <th scope="col">公演</th>
              <th scope="col">コンビニ決済</th>
              <th scope="col">クレジットカード</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">東京</th>
              <td>受付終了</td>
              <td>受付終了</td>
            </tr>
            <tr>
              <th scope="row">愛知</th>
              <td>
                <strong>12/14(月) 18:00〜12/19(土) 23:00</strong>
              </td>
              <td>
                <strong>12/14(月) 18:00〜12/20(日) 23:00</strong>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <ul>
        <li>
          <strong>受取：</strong>愛知はクロコくんホール（日本ガイシホール）で、各日 <strong>12:00〜17:30</strong>。注文のときに受け取る日と時間帯を選び、あとから変えられません。
        </li>
        <li>
          <strong>持っていくもの：</strong>MYページの取引履歴に出る QR コードと、本人確認書類（期限内・コピー不可）。受け取りは本人だけで、袋は用意されていません。
        </li>
        <li>
          <strong>受け取れなかったら：</strong>後日、登録住所へ代引きで配送（送料660円＋手数料550円＝1,210円）。発送は公演終了から約1か月後。ほかの公演の日には受け取れません。
        </li>
        <li>コンビニ決済は手数料がかかり、入金期限は注文の翌日です。注文後の変更・キャンセル、複数の注文のまとめはできません。</li>
      </ul>
      <Card kind="info" label="家で受け取るなら通信販売">
        <p>OFFICIAL GOODS STORE の通信販売（通常配送）は 11/13(金) 20:00 から受付中です（終わりの日時は公式に記載なし）。配送時期が違う商品を一緒に買うと、全部そろってからの発送になります。</p>
      </Card>

      <ArticleAd />

      <H2 id="venue" num={4}>
        愛知の会場販売は 12:00 から（QOくん）
      </H2>
      <Figure caption="編集部作成。時間は日向坂46 公式サイトの「会場販売」「会場受取」のお知らせによります。">
        <DayFlow />
      </Figure>
      <ul>
        <li>
          <strong>時間：</strong>12/22・23・24 とも <strong>12:00〜終演後30分程度</strong>（兵庫・東京は 11:00 からだったので、1時間遅い点に注意）。終演後は列が途切れ次第終わります。
        </li>
        <li>
          <strong>チケットがなくても買えます。</strong>在庫に限りがあり、個数制限を設けることがあります。
        </li>
        <li>
          <strong>支払い：</strong>現金・クレジットカード・電子マネー・QRコード決済。
        </li>
        <li>
          <strong>QOくん（クイックオーダー）：</strong>当日公開される QR コードからスマホで「ほしいリスト」を作り、窓口で「QR表示（確定）」を見せるしくみ。決済の機能はなく、買えることの約束でもありません。完売情報もこのサイトで出ます。
        </li>
        <li>列はスタッフが声をかけたときだけ。自分で列を作ること、深夜から並ぶこと、会場内外でのトレードは禁止です。</li>
        <li>
          <strong>その他お取り扱い商品：</strong>「イチャイチャ虫」のランダム生写真2種（ジャケット写真衣装・集合アーティスト写真衣装）、箱推しペンライト、個別推しメンペンライト、ランダム生写真付きの「ヒめくりカレンダー」も並びます。
        </li>
      </ul>
      <Bubble>QOくんの「ほしいリスト」は当日にしか作れないから、Mochicoのリストで前の日に欲しいものと予算を決めておくと、窓口で迷わないよ。</Bubble>

      <H2 id="marii" num={5}>
        森本茉莉さんの卒業セレモニーグッズ（通販）
      </H2>
      <p>
        森本茉莉さんの卒業セレモニーは <strong>12/11(金) の代々木公演</strong>で行われました。森本さんは愛知公演には参加しません。
      </p>
      <ul>
        <li>
          <strong>卒業セレモニーグッズの通販：</strong>12/11(金) 22:00 から OFFICIAL GOODS STORE で受付中。セレモニーのライブフォト生写真、アクリルフォトパネル、森本さん考案のどんぶりが新しく出ています（終わりの日時は公式に記載なし）。
        </li>
        <li>
          maniko さんのイラストを使った森本さん考案グッズ（ロングスリーブTシャツ・ステッカーなど）は、<strong>愛知の会場では売られません</strong>。12/19(土) の京都パルスプラザのリアルミート&グリート会場では販売予定です。
        </li>
      </ul>

      <H2 id="entry" num={6}>
        入場の本人確認と席のこと
      </H2>
      <ul>
        <li>
          全員に本人確認があります。使えるのは、顔写真付き・期限内の原本1点（マイナンバーカード・運転免許証・パスポート・在留カードまたは特別永住者証明書・障害者手帳）。<strong>学生証・保険証は使えません</strong>。スマホ表示やコピーも不可です。
        </li>
        <li>手荷物検査と金属探知検査があります。チケットは名前入りで、譲渡・転売・名義変更はできません。</li>
        <li>3歳以上は有料。注釈付き席・見切れ席・ステージバック席は、見え方や音に制限があります。</li>
      </ul>
      <Checklist
        title="ひなくり2026 愛知の持ち物"
        icon={<Sun size={18} strokeWidth={2} />}
        items={[
          { must: true, text: "チケットと顔写真付き身分証の原本", why: "学生証・保険証は入場では使えない" },
          { must: true, text: "会場受取の QR コード（MYページ）", why: "受取は 12:00〜17:30" },
          { text: "ペンライト（ひなくり2026・箱推し・推しメン）と予備の電池" },
          { text: "推しメンマフラータオル" },
          { text: "エコバッグ", why: "会場受取は袋がない" },
          { text: "防寒着", why: "12月下旬の夕方、屋外で待つ時間は冷える" },
        ]}
      />
      <MochicoListCard items={list.items} campaign="hinatazaka46-hinakuri-2026-goods" placement="footer" href={list.listUrl} tour="日向坂46「ひなくり2026」" goodsCount={list.items.length} note="ツアーで買ったグッズや生写真の絵柄を Mochico のリストに残しておくと、交換のときにダブりがすぐ分かります。" />

      <OfficialLinks
        items={[
          { href: "https://www.hinatazaka46.com/s/official/news/detail/G00247", title: "ひなくり2026 会場販売のお知らせ", icon: <ShoppingBag size={18} strokeWidth={2} /> },
          { href: "https://www.hinatazaka46.com/s/official/news/detail/G00246", title: "会場受取・通信販売のお知らせ", icon: <Package size={18} strokeWidth={2} /> },
          { href: "https://store.plusmember.jp/hinatazaka46/", title: "日向坂46 OFFICIAL GOODS STORE", icon: <Sun size={18} strokeWidth={2} /> },
        ]}
      />
      <Sources
        items={[
          { href: "https://www.hinatazaka46.com/s/official/news/detail/G00247", label: "日向坂46 公式サイト「ひなくり2026 オフィシャルグッズ 会場販売のお知らせ」（愛知は12:00から・支払い・QOくん・その他お取り扱い商品）2026年12月14日確認" },
          { href: "https://www.hinatazaka46.com/s/official/news/detail/G00246", label: "日向坂46 公式サイト「会場受取・通信販売 受付開始のお知らせ」（愛知の受付期間・受取時間・持ち物・後日配送）2026年12月14日確認" },
          { href: "https://www.hinatazaka46.com/s/official/news/detail/G00251", label: "日向坂46 公式サイト「森本茉莉 卒業セレモニーグッズ 通信販売受付開始！」（2026年12月11日）" },
          { href: "https://www.hinatazaka46.com/s/official/news/detail/G00245", label: "日向坂46 公式サイト「ファンクラブ限定ビッグスウェット」" },
          { href: "https://www.hinatazaka46.com/s/official/news/detail/E00930", label: "日向坂46 公式サイト「兵庫・東京公演 一般発売のお知らせ」（日程・料金・本人確認・席種）" },
          { href: "https://x.com/hinatazaka46/status/2124686551619932362", label: "日向坂46 公式X（兵庫公演の会場販売の様子）" },
        ]}
      />
    </OshiArticleLayout>
  );
}
