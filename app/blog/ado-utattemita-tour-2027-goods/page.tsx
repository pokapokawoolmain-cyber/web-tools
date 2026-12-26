import Link from "next/link";
import { Mic, ShoppingBag, Smartphone } from "lucide-react";
import { getBlogPost } from "@/data/blog-posts";
import { mochicoArticleMeta } from "../_components/mochico/meta";
import {
  ArticleAd,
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
import { GoodsBudget, LiveCountdown } from "../_components/oshi/LiveWidgets";
import type { BudgetItem } from "../_components/oshi/LiveWidgets";
import { LIVE_LISTS } from "../_components/oshi/live-lists";

const post = getBlogPost("ado-utattemita-tour-2027-goods")!;
const CAMPAIGN = "ado-utattemita-tour-2027-goods";
const list = LIVE_LISTS.ado;
const TOUR = "Adoの歌ってみたツアー2027";
const yen = (n: number) => `${n.toLocaleString("ja-JP")}円`;

/** 公式ショップで「通販限定」のもの（会場では売られない） */
const ONLINE_ONLY = ["ニットイヤーフラップキャップ", "ミトングローブ", "タペストリー", "アクリルスタンド"];
const isOnlineOnly = (name: string) => ONLINE_ONLY.some((k) => name.includes(k));
const VENUE_GOODS: BudgetItem[] = (list.items as BudgetItem[]).filter((i) => !isOnlineOnly(i.name));
const VENUE_TOTAL = VENUE_GOODS.reduce((a, i) => a + (i.price ?? 0), 0);

export const metadata = mochicoArticleMeta(post, [
  "Ado 歌ってみたツアー 2027 グッズ",
  "Ado ツアー 2027 物販 整理券",
  "Ado 有明アリーナ グッズ",
  "Ado Cloud Nine 整理券",
  "Ado ペンライト 2027",
  "Ado Asueアリーナ大阪",
  "Ado ポートメッセなごや",
  "Ado グッズ 値段",
]);

const TOC: TocItem[] = [
  { id: "schedule", label: "3会場6公演の日程と開場・開演" },
  { id: "seiriken", label: "Cloud Nine アプリの物販整理券" },
  { id: "goods", label: "会場で買えるグッズと予算計算" },
  { id: "limits", label: "購入数の上限と会場限定アイテム" },
  { id: "online", label: "通販限定・会員限定のアイテム" },
  { id: "rules", label: "持ち込み・ペンライト・服装のルール" },
  { id: "items", label: "持ち物チェックリスト" },
];

const AREAS = [
  { area: "東京", venue: "有明アリーナ", dates: "1/10(日)・11(月・祝)", fc: "12/18(金) 18:00〜12/21(月) 23:59（結果 12/24 12:00〜）", general: "1/5(火) 18:00〜公演当日" },
  { area: "大阪", venue: "Asueアリーナ大阪", dates: "1/30(土)・31(日)", fc: "1/19(火) 18:00〜1/22(金) 23:59（結果 1/25 12:00〜）", general: "1/26(火) 18:00〜公演当日" },
  { area: "愛知", venue: "ポートメッセなごや 第1展示館", dates: "2/27(土)・28(日)", fc: "2/16(火) 18:00〜2/19(金) 23:59（結果 2/22 12:00〜）", general: "2/23(火) 18:00〜公演当日", href: "/blog/port-messe-nagoya-guide" },
];

export default function Page() {
  return (
    <OshiArticleLayout
      post={post}
      theme="ado"
      heading={
        <>
          「Adoの歌ってみたツアー2027」<mark>グッズ</mark>と物販整理券
        </>
      }
      heroLead="2027年1月10日に始まる「Adoの歌ってみたツアー2027」。有明アリーナ・Asueアリーナ大阪・ポートメッセなごやの6公演の物販に向けて、Cloud Nine アプリの整理券の受付日、会場で買えるグッズと価格、購入数の上限、会場限定のポーチ、通販限定・会員限定のアイテムを、公式の案内だけでまとめました。"
      stickers={["歌ってみたツアー", "Cloud Nine 整理券", "会場限定ポーチ", "全6公演"]}
      heroExtra={
        <LiveCountdown
          shows={[
            { label: "有明アリーナ 1/10 開演", start: "2027-01-10T17:00:00+09:00" },
            { label: "Asueアリーナ大阪 1/30 開演", start: "2027-01-30T17:00:00+09:00" },
            { label: "ポートメッセなごや 2/28 開演", start: "2027-02-28T16:00:00+09:00" },
          ]}
        />
      }
      unofficialNote="この記事は、Ado 公式ファンクラブサイト「Adoのドキドキ秘密基地」のニュース（グッズ会場販売・物販整理券・先行販売）、Ado Official Shop、UNIVERSAL MUSIC の Ado 公式ページの情報をもとに ToolBoxJP 編集部がまとめた非公式のガイドです。アーティスト・主催者とは関係ありません。出かける前に必ず公式の最新情報を確認してください（グッズは2026年12月20日、公演の注意事項とリセールは12月26日に確認）。"
    >
      <p>
        「Adoの歌ってみたツアー2027」は全3都市6公演。どの会場も<strong>1日目は開場15:30・開演17:00、2日目は開場14:30・開演16:00</strong>です。物販は<strong>10:00から</strong>で、最初の数時間は Cloud Nine アプリの<strong>物販整理券（無料）</strong>が必要です。
      </p>

      <Tldr
        items={[
          <>物販は10:00から。1日目は14:00まで、2日目は13:00まで整理券が必要。そのあとは整理券なしで買える</>,
          <>整理券は Cloud Nine アプリ。東京は秘密基地会員の抽選が 12/21(月) 23:59 まで、一般の先着は 1/5(火) 18:00 から</>,
          <>会場で売られる16種（秘密基地会員限定3種を含む）を1つずつ買うと {yen(VENUE_TOTAL)}</>,
          <>各会場限定の「思い出も一緒に詰め詰めポーチ」は会場ごとに絵柄が違い、1人1点まで</>,
          <>カプセルトイ（全18種）は整理券なしで買える</>,
          <><strong>双眼鏡は種類を問わず持ち込めない</strong>。ペンライトは Ado 公式のものだけ</>,
        ]}
      />

      <MochicoListCard items={list.items} campaign={CAMPAIGN} placement="intro" href={list.listUrl} tour={TOUR} goodsCount={list.items.length} />

      <Toc items={TOC} />

      <H2 id="schedule" num={1}>
        3会場6公演の日程と開場・開演
      </H2>
      <div className={s.tableWrap} role="region" aria-label="日程と整理券の受付" tabIndex={0}>
        <table className={s.table} style={{ minWidth: 620 }}>
          <thead>
            <tr>
              <th scope="col">会場</th>
              <th scope="col">日にち</th>
              <th scope="col">秘密基地会員の整理券（抽選）</th>
              <th scope="col">一般の整理券（先着）</th>
            </tr>
          </thead>
          <tbody>
            {AREAS.map((a) => (
              <tr key={a.venue}>
                <th scope="row">
                  {a.area}・{a.href ? <Link href={a.href}>{a.venue}</Link> : a.venue}
                </th>
                <td>{a.dates}</td>
                <td>{a.fc}</td>
                <td>{a.general}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className={s.tableNote}>
        開場／開演は全会場共通で、1日目 15:30／17:00、2日目 14:30／16:00。出典：「Adoのドキドキ秘密基地」ニュース（2026年12月14日）と UNIVERSAL MUSIC の Ado 公式ページ（2026年10月19日）。
      </p>
      <Stats
        items={[
          { num: <>6<small>公演</small></>, label: "東京・大阪・愛知（1/10〜2/28）" },
          { num: <>10:00</>, label: "物販の開始時刻（全会場）" },
          { num: yen(VENUE_TOTAL), label: "会場で売られる16種の合計（会員限定を含む）" },
        ]}
      />

      <H2 id="seiriken" num={2}>
        Cloud Nine アプリの物販整理券
      </H2>
      <div className={s.tableWrap} role="region" aria-label="整理券の時間枠" tabIndex={0}>
        <table className={s.table}>
          <thead>
            <tr>
              <th scope="col"></th>
              <th scope="col">整理券の時間枠</th>
              <th scope="col">整理券なしで買える</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">各会場1日目</th>
              <td>10:00〜14:00（1時間ごとに4枠）</td>
              <td>14:00〜</td>
            </tr>
            <tr>
              <th scope="row">各会場2日目</th>
              <td>10:00〜13:00（1時間ごとに3枠）</td>
              <td>13:00〜</td>
            </tr>
          </tbody>
        </table>
      </div>
      <ol>
        <li>
          <strong>Cloud Nine アプリ</strong>を入れる（整理券はアプリの中でしか使えません）。
        </li>
        <li>
          秘密基地の有料会員は、抽選の申し込みフォームから申し込む（1日3枠まで希望できる）。当選メールの「シリアルコード」をアプリで整理券に引き換えます。
        </li>
        <li>
          会員でない人は、一般受付の開始時刻から、アプリの「TICKET」タブで空いている時間枠を<strong>先着</strong>で取る。
        </li>
        <li>当日、整理券の時間になると「間もなくご案内します」（黄色）→「ご案内中です」（青色）に変わったら列に並ぶ。</li>
      </ol>
      <Card kind="caution" label="当日の注意">
        <ul>
          <li>整理券は<strong>呼び出しから90分</strong>で無効になります。スクリーンショットや当選メールでは入れません。</li>
          <li>整理券1枚で1人・1会計。家族や友人と行くときは1人1枚ずつ取ります（小学生以下は同伴者1名まで一緒に入れます）。</li>
          <li>ツアーグッズと「Adoのドキドキ秘密基地」公式グッズは合同販売です。開演中・終演後の販売は会場ごとの案内を確認します。</li>
        </ul>
      </Card>
      <Bubble>東京の一般整理券は 1/5(火) 18:00 から先着。会員抽選に外れても、空いている枠をあとから取れるよ。</Bubble>

      <ArticleAd />

      <H2 id="goods" num={3}>
        会場で買えるグッズと予算計算
      </H2>
      <p>Ado Official Shop の「歌ってみたツアー2027」のうち、通販限定の4種を除いたアイテムです。欲しいものにチェックを入れると合計が出ます。</p>
      <GoodsBudget items={VENUE_GOODS} listHref={list.listUrl ?? "/mochico"} listLabel="このリストを Mochico で使う（無料）" campaign={CAMPAIGN} />
      <p className={s.tableNote}>
        価格は Ado Official Shop で 2026年12月20日に確認（税込）。ランダムアクリルキーホルダーは1回分で計算。会場で追加されるポーチ・コスチューム・ぬいぐるみ・缶バッジは、価格が発表されていないので入れていません。
      </p>
      <ul>
        <li>
          <strong>ペンライト</strong>：「大進化！割とデカいかも？！キラキラペンライト」6,500円。
        </li>
        <li>
          <strong>名前がおもしろいアイテム</strong>：「ハッピー10周年！ハッピートレーナー」（9,000円）、「バラがすごいよ キルティングトートバッグ」（6,000円）、「見せつけろ！バンスクリップ」（2,800円）、「必要ですか？ショッパー」（500円）など。
        </li>
      </ul>

      <H2 id="limits" num={4}>
        購入数の上限と会場限定アイテム
      </H2>
      <p>基本は<strong>1会計につき各商品2点まで</strong>。サイズのある商品は、サイズを問わず合計2点までです。違う上限のものは次のとおり。</p>
      <div className={s.tableWrap} role="region" aria-label="購入数の上限" tabIndex={0}>
        <table className={s.table}>
          <thead>
            <tr>
              <th scope="col">アイテム</th>
              <th scope="col">上限</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">【各会場限定】思い出も一緒に詰め詰めポーチ</th>
              <td>1点</td>
            </tr>
            <tr>
              <th scope="row">【会場追加】わ〜持ち運びやすい！おめでとうぬいぐるみ（ミニ）</th>
              <td>1点</td>
            </tr>
            <tr>
              <th scope="row">【会場追加】やっと出したんだね。おめでとうAdoちゃんぬいぐるみ（デカくない）</th>
              <td>1点</td>
            </tr>
            <tr>
              <th scope="row">【会場追加】パームスプリングス なりきりコスチューム</th>
              <td>2点</td>
            </tr>
            <tr>
              <th scope="row">バラがすごいよ キルティングトートバッグ</th>
              <td>1点</td>
            </tr>
            <tr>
              <th scope="row">一生離さない チェーンピンバッジ（Adoとマイク）</th>
              <td>1点</td>
            </tr>
            <tr>
              <th scope="row">しゃなりしゃなりランダムアクリルキーホルダー（ランダム4種）</th>
              <td>10点</td>
            </tr>
          </tbody>
        </table>
      </div>
      <ul>
        <li>
          <strong>思い出も一緒に詰め詰めポーチ</strong>は会場ごとに絵柄が違い、その会場でしか買えません（Ado と地名のアクリルチャーム・カラビナ付き）。
        </li>
        <li>ぬいぐるみ2種は以前の再販で、仕様の変更はありません。ポーチ以外は、あとで事後販売をすることがあります。</li>
        <li>
          <strong>カプセルトイ</strong>（全18種：ミニミニアクリルスタンド9種・アクリルマグネット4種・パズルキーホルダー4種・チケットカード1種）は整理券なしで買えます。
        </li>
      </ul>

      <H2 id="online" num={5}>
        通販限定・会員限定のアイテム
      </H2>
      <ul>
        <li>
          <strong>通販限定（会場では買えない）</strong>：ニットイヤーフラップキャップ（4,500円）、ミトングローブ（4,300円）、タペストリー（2,500円）、アクリルスタンド（1,500円）。先行通販は 12/13 に終わり、12/28 までに発送予定です。
        </li>
        <li>
          <strong>「Adoのドキドキ秘密基地」会員限定</strong>：公式ロンT ver.1 黒（5,000円）、フェイスタオル ver.5（2,500円）、ステッカーセット（1,000円）。会場ではさらに缶バッジ ver.6（1人2点まで）が加わります。
        </li>
      </ul>
      <Bubble>Mochico のリストは通販限定と会員限定も入れた全20点。会場で買うもの・通販で買ったものを分けて記録できるよ。</Bubble>

      <H2 id="rules" num={6}>
        持ち込み・ペンライト・服装のルール
      </H2>
      <Card kind="caution" label="双眼鏡は持ち込めない">
        <p>
          録画機能つき双眼鏡での盗撮が問題になっているため、<strong>双眼鏡は種類を問わず持ち込めません</strong>。入場時に手荷物検査があります。
        </p>
      </Card>
      <ul>
        <li>
          <strong>ペンライト</strong>：使えるのは Ado 公式のものだけ。今回のキラキラペンライトのほか、ローズペンライト、夜空を照らすペンライト、クールにキメてこっ★ペンライト、流石に多いカナ？でもかわいいでしょう⁈ペンライトを持ち込めます。連動演出はなく、サイリウムや非公式のものは使えません。
        </li>
        <li>
          <strong>応援ボード・うちわ</strong>：視界を妨げるおそれのある応援グッズは使用を控えるよう案内されています。
        </li>
        <li>
          <strong>荷物</strong>：キャリーケースなどの大きな荷物は持ち込めず、会場でも預かってもらえません。近くや駅のコインロッカーへ。
        </li>
        <li>
          <strong>服装</strong>：ドレスコードは「薔薇」（強制ではありません）。コスプレは「なりきりお衣装 part.1」だけ着て来場できます。会場に着替えの場所はありません。
        </li>
        <li>
          <strong>入場</strong>：チケプラアプリの電子チケットと顔認証。座席は公演の5日前に表示されます。再入場はできません。
        </li>
        <li>会場まわりでのグッズのトレーディングや、グッズを並べることは禁止です。</li>
        <li>
          <strong>東京公演の公式リセール</strong>（定価・抽選）：1/10(日) は 12/27(日) 18:00〜1/9(土) 11:59、1/11(月・祝) は 12/28(月) 18:00〜1/10(日) 11:59。毎日12時に抽選があります。VIP席は秘密基地の有料会員だけが申し込めます。1/10 は売り切れ、1/11 は注釈付指定席が若干数販売中と案内されています（12/26 確認）。
        </li>
      </ul>

      <H2 id="items" num={7}>
        持ち物チェックリスト
      </H2>
      <Checklist
        title="歌ってみたツアーの持ち物"
        icon={<Mic size={18} strokeWidth={2} />}
        items={[
          { must: true, text: "Cloud Nine アプリを入れたスマホとモバイルバッテリー", why: "整理券はアプリでしか使えない" },
          { must: true, text: "チケプラアプリの電子チケット", why: "入場は顔認証" },
          { text: "Ado 公式ペンライト", why: "非公式のペンライト・サイリウムは使えない" },
          { text: "薔薇のアクセサリーなど", why: "ドレスコードは薔薇（強制ではない）" },
          { text: "大きめのバッグ", why: "トレーナーやトートはかさばる" },
          { text: "防寒着", why: "1〜2月の物販列" },
        ]}
      />

      <MochicoListCard items={list.items} campaign={CAMPAIGN} placement="footer" href={list.listUrl} tour={TOUR} goodsCount={list.items.length} note="ランダムアクリルキーホルダーで何が出たか、どの会場のポーチを買ったかも記録できます。" />

      <MochicoNudge title="会場限定ポーチを記録" campaign={CAMPAIGN}>
        <p>Mochico（モチコ）は、ライブのグッズを公演ごとに記録できる無料のツールです。会場ごとに絵柄が違うポーチも、どこで買ったか残せます。</p>
      </MochicoNudge>

      <OfficialLinks
        items={[
          { href: "https://ado-dokidokihimitsukichi-daigakuimo.com/articles/news/ariFxi3wsv7WKaupASZdU2gZ", title: "オフィシャルグッズ会場販売のお知らせ", icon: <ShoppingBag size={18} strokeWidth={2} /> },
          { href: "https://ado-dokidokihimitsukichi-daigakuimo.com/articles/news/ar2Ynzs2zjZcwixyAFEHoavc", title: "各会場の物販整理券のお知らせ", icon: <Smartphone size={18} strokeWidth={2} /> },
          { href: "https://ado-officialshop-friedpotato.com/shops/utmt27", title: "Ado Official Shop「歌ってみたツアー2027」", icon: <Mic size={18} strokeWidth={2} /> },
        ]}
      />
      <Sources
        items={[
          { href: "https://ado-dokidokihimitsukichi-daigakuimo.com/articles/news/araRT8KnX2uFpwR4Btj8HZBN", label: "Adoのドキドキ秘密基地「公演案内及び注意・禁止事項についてのご案内」（2026年12月26日）" },
          { href: "https://ado-dokidokihimitsukichi-daigakuimo.com/articles/news/armarSsi7r6aWz7xeuWAo9nU", label: "Adoのドキドキ秘密基地「東京公演 リセール受付のご案内」（2026年12月26日）" },
          { href: "https://ado-dokidokihimitsukichi-daigakuimo.com/articles/news/ariFxi3wsv7WKaupASZdU2gZ", label: "Adoのドキドキ秘密基地「オフィシャルグッズ会場販売に関するお知らせ」（2026年12月14日）" },
          { href: "https://ado-dokidokihimitsukichi-daigakuimo.com/articles/news/ar2Ynzs2zjZcwixyAFEHoavc", label: "Adoのドキドキ秘密基地「各会場の物販整理券に関するお知らせ」（2026年12月14日）" },
          { href: "https://ado-dokidokihimitsukichi-daigakuimo.com/articles/news/arNfEocs4NembLxxm4hp465i", label: "Adoのドキドキ秘密基地「オフィシャル先行販売（通販）ラインナップ」（2026年12月4日）" },
          { href: "https://ado-officialshop-friedpotato.com/shops/utmt27", label: "Ado Official Shop「歌ってみたツアー2027」2026年12月20日確認" },
          { href: "https://www.universal-music.co.jp/ado/news/2026-10-19/", label: "UNIVERSAL MUSIC「『Adoの歌ってみたツアー2027』が開催決定！」（2026年10月19日）" },
        ]}
      />
    </OshiArticleLayout>
  );
}
