import Link from "next/link";
import { Gem, ShoppingBag, Ticket } from "lucide-react";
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
import { TravelFrame } from "@/components/affiliate/frames";
import { GoodsBudget, LiveCountdown } from "../_components/oshi/LiveWidgets";
import { LIVE_LISTS } from "../_components/oshi/live-lists";

const post = getBlogPost("travis-japan-jewelry-basket-goods")!;
const CAMPAIGN = "travis-japan-jewelry-basket-goods";
const list = LIVE_LISTS.travisjapan;
const TOUR = "Travis Japan「Jewelry Basket」";
const TOTAL = list.items.reduce((a, i) => a + (i.price ?? 0), 0);
const yen = (n: number) => `${n.toLocaleString("ja-JP")}円`;

export const metadata = mochicoArticleMeta(post, [
  "Travis Japan ツアー 2027 グッズ",
  "トラジャ Jewelry Basket グッズ",
  "Travis Japan Jewelry Basket 日程",
  "トラジャ 横浜アリーナ 2027",
  "トラジャ ペンライト 2027",
  "トラチョ グッズ",
  "トラジャ グッズ 値段",
  "Travis Japan MERCH MARKET",
]);

const TOC: TocItem[] = [
  { id: "schedule", label: "全30公演の日程と開演時間" },
  { id: "goods", label: "グッズ10種の価格と予算計算" },
  { id: "rules", label: "購入制限と販売方法" },
  { id: "online", label: "オンライン販売は最終日から" },
  { id: "items", label: "持ち物チェックリスト" },
];

type Row = { venue: string; area: string; days: string[]; href?: string };
const SCHEDULE: Row[] = [
  { area: "神奈川", venue: "横浜アリーナ", days: ["1/4(月) 18:00", "1/5(火) 13:00・18:00", "1/6(水) 18:00", "1/7(木) 13:00・18:00"] },
  { area: "宮城", venue: "セキスイハイムスーパーアリーナ", days: ["1/16(土) 13:00・18:00", "1/17(日) 14:00"], href: "/blog/sekisui-heim-super-arena-guide" },
  { area: "福岡", venue: "マリンメッセ福岡 A館", days: ["2/13(土) 13:00・18:00", "2/14(日) 14:00"], href: "/blog/marine-messe-fukuoka-guide" },
  { area: "愛知", venue: "Aichi Sky Expo（愛知県国際展示場）Aホール", days: ["2/20(土) 13:00・18:00", "2/21(日) 14:00"], href: "/blog/aichi-sky-expo-guide" },
  { area: "千葉", venue: "ららアリーナ 東京ベイ", days: ["3/26(金) 18:00", "3/27(土) 13:00・18:00", "3/28(日) 13:00・18:00"], href: "/blog/lala-arena-tokyo-bay-guide" },
  { area: "北海道", venue: "真駒内セキスイハイムアイスアリーナ", days: ["4/3(土) 13:00・18:00", "4/4(日) 13:30"] },
  { area: "大阪", venue: "大阪城ホール", days: ["5/1(土) 18:00", "5/2(日) 12:30・17:30"], href: "/blog/osaka-jo-hall-guide" },
  { area: "静岡", venue: "エコパアリーナ", days: ["5/22(土) 13:00・18:00", "5/23(日) 13:00・18:00"] },
];

export default function Page() {
  return (
    <OshiArticleLayout
      post={post}
      theme="travis"
      heading={
        <>
          Travis Japan「Jewelry Basket」<mark>グッズ</mark>ガイド
        </>
      }
      heroLead="2027年1月4日の横浜アリーナから5月23日のエコパアリーナまで、8会場30公演を回る「Travis Japan Concert Tour 2027 Jewelry Basket」。横浜アリーナのグッズ販売は 1/4 が10:00から（入場整理券が必要）。全公演の開演時間、グッズ10種の価格と合計、1商品2点までの購入制限、ツアー最終日から始まるオンライン販売を、STARTO ENTERTAINMENT の公式ページだけでまとめました。"
      stickers={["Jewelry Basket", "8会場30公演", "グッズ10種", "1商品2点まで"]}
      heroExtra={
        <LiveCountdown
          shows={[
            { label: "初日 横浜アリーナ 1/4 開演", start: "2027-01-04T18:00:00+09:00" },
            { label: "ららアリーナ 東京ベイ 3/26 開演", start: "2027-03-26T18:00:00+09:00" },
            { label: "最終 エコパアリーナ 5/23 夜公演", start: "2027-05-23T18:00:00+09:00" },
          ]}
        />
      }
      unofficialNote="この記事は、STARTO ENTERTAINMENT 公式サイトの公演ページ（SCHEDULE・TICKET・GOODS）をもとに ToolBoxJP 編集部がまとめた非公式のガイドです。アーティスト・主催者とは関係ありません。出かける前に必ず公式の最新情報を確認してください（2026年12月25日時点）。"
    >
      <p>
        Travis Japan の4枚目のアルバム『Jewelry Basket』を引っさげたツアーは、<strong>2027年1/4(月) の横浜アリーナ</strong>で始まり、宮城・福岡・愛知・千葉・北海道・大阪を回って、<strong>5/23(日) の静岡・エコパアリーナ</strong>で終わります。公式に発表されたグッズは10種。横浜アリーナの会場販売は時間が発表され、入場整理券の予約制です。宮城から先は「決まり次第お知らせ」とされています。
      </p>

      <Tldr
        items={[
          <>8会場30公演。初日は 1/4(月) 18:00 の横浜アリーナ、最終日は 5/23(日) のエコパアリーナ</>,
          <>グッズは10種。メンバー別（7種）のアイテムも1つずつ数えると合計 {yen(TOTAL)}</>,
          <>会場・オンラインとも、1人1商品2点まで</>,
          <><strong>横浜の会場販売は 1/4・5・7 が 10:00〜18:30、1/6 が 12:00〜18:30</strong>。アプリの入場整理券（先着）が必要</>,
          <>オンライン（MERCH MARKET）は 2027/5/23(日) 19:00〜5/29(土) 23:00</>,
        ]}
      />

      <MochicoListCard items={list.items} campaign={CAMPAIGN} placement="intro" href={list.listUrl} tour={TOUR} goodsCount={list.items.length} />

      <Toc items={TOC} />

      <H2 id="schedule" num={1}>
        全30公演の日程と開演時間
      </H2>
      <div className={s.tableWrap} role="region" aria-label="Jewelry Basket の日程" tabIndex={0}>
        <table className={s.table}>
          <thead>
            <tr>
              <th scope="col">会場</th>
              <th scope="col">公演日と開演時間</th>
            </tr>
          </thead>
          <tbody>
            {SCHEDULE.map((r) => (
              <tr key={r.venue}>
                <th scope="row">
                  {r.area}・{r.href ? <Link href={r.href}>{r.venue}</Link> : r.venue}
                </th>
                <td>
                  {r.days.map((d) => (
                    <span key={d} style={{ display: "block" }}>
                      {d}
                    </span>
                  ))}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className={s.tableNote}>出典：STARTO ENTERTAINMENT 公式サイトの公演ページ「SCHEDULE」（2026年12月20日確認）。開場時間は公式ページに書かれていません。</p>
      <TravelFrame slug={post.slug} />

      <Stats
        items={[
          { num: <>30<small>公演</small></>, label: "8会場（2027/1/4〜5/23）" },
          { num: <>10,300<small>円</small></>, label: "ファミリークラブ会員チケット（税込）" },
          { num: <>10,800<small>円</small></>, label: "一般チケット（プレイガイド・税込）" },
        ]}
      />

      <H2 id="goods" num={2}>
        グッズ10種の価格と予算計算
      </H2>
      <p>公式ページの「GOODS」に載っている10種です。欲しいものにチェックを入れると合計が出ます。</p>
      <GoodsBudget items={list.items} listHref={list.listUrl ?? "/mochico"} listLabel="このリストを Mochico で使う（無料）" campaign={CAMPAIGN} />
      <p className={s.tableNote}>価格は STARTO ENTERTAINMENT 公式の公演ページ「GOODS」で 2026年12月20日に確認（表記は「円」）。メンバー別は1つとして数えています。</p>
      <ul>
        <li>
          <strong>メンバー別（個人7種）</strong>：ジャンボうちわ（各800円）、アクリルスタンド（各1,800円）、きゅんきゅんタオル（各2,800円）、ちびトラチャーム（各1,500円）。
        </li>
        <li>
          <strong>ツアーならでは</strong>：モフモフトラチョ（8,500円）、念願の靴ひも（1,000円）、ショッピングバッグ（5,500円）。
        </li>
        <li>
          <strong>オリジナルペンライト</strong>は6,000円。パンフレットは2,500円、Tシャツは4,800円です。
        </li>
      </ul>
      <Bubble>推しのメンバー別4種をそろえると 800＋1,800＋2,800＋1,500＝6,900円。ペンライトと合わせると12,900円だね。</Bubble>

      <ArticleAd />

      <H2 id="rules" num={3}>
        購入制限と販売方法
      </H2>
      <ul>
        <li>
          <strong>会場・オンラインストアとも、1人1商品2点まで</strong>。会場販売の個数制限は変わることがあります。
        </li>
        <li>会場では十分な在庫を用意するとされていますが、数には限りがあります。</li>
      </ul>
      <h3>横浜アリーナの販売時間と入場整理券</h3>
      <div className={s.tableWrap} role="region" aria-label="横浜アリーナのグッズ販売時間" tabIndex={0}>
        <table className={s.table}>
          <thead>
            <tr>
              <th scope="col">日にち</th>
              <th scope="col">グッズ販売時間</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">1/4(月)・5(火)・7(木)</th>
              <td>10:00〜18:30</td>
            </tr>
            <tr>
              <th scope="row">1/6(水)</th>
              <td>12:00〜18:30</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className={s.tableNote}>出典：STARTO ENTERTAINMENT「グッズ情報」（2026年12月25日確認）。販売場所は物販特設会場。当日の状況で時間が変わることがあります。</p>
      <ul>
        <li>
          入場整理券は、アプリ「<strong>MERCH MARKET Goods App</strong>」から申し込みます（会員登録が必要・<strong>先着順</strong>）。1つの販売日につき1アカウント1回、入場する人1人につき1枚です。
        </li>
        <li>公演チケットがない人も申し込めます。</li>
        <li>チケットを持っている人は、開場時間（開演の1時間前の予定）を避けて予約するよう案内されています。</li>
        <li>アプリで「グッズリスト」を作っておくと、会場で二次元コードを見せるだけで会計できます。作らなくても買えますが、商品の取り置きではありません。</li>
        <li>宮城公演から先の販売時間と整理券は「決まり次第お知らせ」です。支払い方法も 12/25 時点では書かれていません。</li>
      </ul>
      <Card kind="memo" label="会場ガイドもどうぞ">
        <p>
          宮城は<Link href="/blog/sekisui-heim-super-arena-guide">セキスイハイムスーパーアリーナ</Link>、福岡は<Link href="/blog/marine-messe-fukuoka-guide">マリンメッセ福岡</Link>、愛知は<Link href="/blog/aichi-sky-expo-guide">Aichi Sky Expo</Link>、千葉は<Link href="/blog/lala-arena-tokyo-bay-guide">ららアリーナ 東京ベイ</Link>（泊まる人は<Link href="/blog/lala-arena-tokyo-bay-hotels">周辺のホテル14軒</Link>）、大阪は<Link href="/blog/osaka-jo-hall-guide">大阪城ホール</Link>のガイドに、アクセスや帰りの混雑をまとめています。
        </p>
      </Card>

      <H2 id="online" num={4}>
        オンライン販売は最終日から
      </H2>
      <ul>
        <li>
          オンラインストア「<strong>MERCH MARKET</strong>」で、<strong>2027/5/23(日) 19:00〜5/29(土) 23:00</strong>。ツアー最終日の夜からです。
        </li>
        <li>受付期間内なら注文できますが、商品によっては発送まで時間がかかります。発送期間は販売ページで確認します。</li>
      </ul>
      <Bubble>オンラインはツアーが全部終わってから。ツアー中に使いたいペンライトやうちわは、会場で買うのが確実だよ。</Bubble>

      <H2 id="items" num={5}>
        持ち物チェックリスト
      </H2>
      <Checklist
        title="Jewelry Basket の持ち物"
        icon={<Gem size={18} strokeWidth={2} />}
        items={[
          { must: true, text: "チケット（スマホ）とモバイルバッテリー" },
          { must: true, text: "オリジナルペンライトとジャンボうちわ", why: "会場で買う場合は早めに" },
          { text: "大きめのバッグ", why: "トラチョやショッピングバッグはかさばる" },
          { text: "冬の防寒着", why: "1〜2月の公演は物販が外になることも" },
        ]}
      />

      <MochicoListCard items={list.items} campaign={CAMPAIGN} placement="footer" href={list.listUrl} tour={TOUR} goodsCount={list.items.length} note="複数公演に入る人は、会場ごとに買ったものを記録しておくと、最終日のオンライン販売で持っていないものだけを確認できます。" />

      <MochicoNudge title="メンバー別グッズを記録" campaign={CAMPAIGN}>
        <p>Mochico（モチコ）は、ライブのグッズを公演ごとに記録できる無料のツールです。7人分のアクスタやチャームも、持っているものがすぐ分かります。</p>
      </MochicoNudge>

      <OfficialLinks
        items={[
          { href: "https://starto.jp/s/p/live/10616", title: "Jewelry Basket 公演ページ（日程）", icon: <Ticket size={18} strokeWidth={2} /> },
          { href: "https://starto.jp/s/p/live/10616?tab=goods", title: "Jewelry Basket グッズ情報", icon: <ShoppingBag size={18} strokeWidth={2} /> },
          { href: "https://famikura-store.jp/s/j/page/merchmarket", title: "MERCH MARKET", icon: <Gem size={18} strokeWidth={2} /> },
        ]}
      />
      <Sources
        items={[
          { href: "https://starto.jp/s/p/live/10616", label: "STARTO ENTERTAINMENT「Travis Japan Concert Tour 2027 Jewelry Basket」SCHEDULE 2026年12月20日確認" },
          { href: "https://starto.jp/s/p/live/10616?tab=goods", label: "同「グッズ情報」（横浜の販売時間・入場整理券・購入制限）2026年12月25日確認" },
          { href: "https://starto.jp/s/p/live/10616?tab=ticket", label: "同「TICKET」2026年12月20日確認" },
        ]}
      />
    </OshiArticleLayout>
  );
}
