import Link from "next/link";
import { CloudSnow, ShoppingBag, Ticket } from "lucide-react";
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
import { LIVE_LISTS } from "../_components/oshi/live-lists";

const post = getBlogPost("uverworld-abunai-tour-2026-goods")!;
const CAMPAIGN = "uverworld-abunai-tour-2026-goods";
const list = LIVE_LISTS.uverworld;
const TOUR = "UVERworld「危ない」TOUR 2026";
const TOTAL = list.items.reduce((a, i) => a + (i.price ?? 0), 0);

export const metadata = mochicoArticleMeta(post, [
  "UVERworld グッズ 2026",
  "UVERworld 危ない ツアー グッズ",
  "UVERworld 物販 整理券 LINE",
  "UVERworld 横浜アリーナ グッズ 何時から",
  "UVERworld 武道館 グッズ",
  "UVERworld マリンメッセ グッズ",
  "TAKUYA∞ 生誕祭 限定",
  "UVERworld 通販",
]);

const TOC: TocItem[] = [
  { id: "schedule", label: "残りの公演と、物販・整理券の時間" },
  { id: "seiriken", label: "LINE の物販整理券のとり方" },
  { id: "goods", label: "グッズ28種の価格と予算計算" },
  { id: "limited", label: "公演限定・会場ごとの色違い" },
  { id: "pay", label: "支払い方法と、買うときの注意" },
  { id: "yokohama", label: "横浜アリーナ 12/20・21 の雪と傘" },
  { id: "items", label: "持ち物チェックリスト" },
];

type Row = { date: string; venue: string; time: string; sale: string; ticket: string; free: string; apply: string; href?: string };
const ROWS: Row[] = [
  { date: "12/20(日)", venue: "横浜アリーナ", time: "14:30／16:00", sale: "10:00〜", ticket: "10:00-12:00", free: "12:00〜", apply: "12/17(木) 21:00〜" },
  { date: "12/21(月)", venue: "横浜アリーナ ～TAKUYA∞ 生誕祭～", time: "17:00／18:30", sale: "13:00〜", ticket: "13:00-15:00", free: "15:00〜", apply: "12/17(木) 21:00〜" },
  { date: "12/25(金)", venue: "日本武道館 ～PREMIUM LIVE on Xmas～（昼・夜）", time: "昼 13:00／14:00・夜 18:00／19:00", sale: "10:00〜", ticket: "10:00-12:00", free: "12:00〜", apply: "12/22(火) 21:00〜" },
  { date: "12/30(水)", venue: "マリンメッセ福岡 A館", time: "16:00／17:00", sale: "11:00〜", ticket: "11:00-13:00", free: "13:00〜", apply: "12/27(日) 21:00〜", href: "/blog/marine-messe-fukuoka-guide" },
  { date: "12/31(木)", venue: "マリンメッセ福岡 A館", time: "15:00／16:00", sale: "11:00〜", ticket: "11:00-13:00", free: "13:00〜", apply: "12/27(日) 21:00〜", href: "/blog/marine-messe-fukuoka-guide" },
];

const yen = (n: number) => `${n.toLocaleString("ja-JP")}円`;

export default function Page() {
  return (
    <OshiArticleLayout
      post={post}
      theme="uver"
      heading={
        <>
          UVERworld「危ない」TOUR <mark>グッズ</mark>と物販整理券
        </>
      }
      heroLead="横浜アリーナ・日本武道館・マリンメッセ福岡と続く「UVERworld LIVE “危ない” TOUR 2026」の後半戦。会場ごとの物販開始時刻、LINE の物販整理券の受付日、グッズ28種の価格、横浜限定・生誕祭限定アイテム、会場ごとに色が違うソックスまで、公式の案内だけでまとめました。"
      stickers={["危ない TOUR", "LINE 整理券", "グッズ28種", "生誕祭限定"]}
      heroExtra={
        <LiveCountdown
          shows={[
            { label: "横浜アリーナ 12/21 生誕祭 開演", start: "2026-12-21T18:30:00+09:00" },
            { label: "日本武道館 12/25 昼公演 開演", start: "2026-12-25T14:00:00+09:00" },
            { label: "マリンメッセ福岡 12/31 開演", start: "2026-12-31T16:00:00+09:00" },
          ]}
        />
      }
      unofficialNote="この記事は、UVERworld 公式サイト（公演一覧・お知らせ）と公式グッズサイト（UVERworld OFFICIAL EC SHOP）の案内をもとに ToolBoxJP 編集部がまとめた非公式のガイドです。アーティスト・主催者とは関係ありません。出かける前に必ず公式の最新情報を確認してください（2026年12月20日時点）。"
    >
      <p>
        9月の KT Zepp Yokohama から始まった「UVERworld LIVE “危ない” TOUR 2026」は、全11公演。和歌山・大阪城ホールを終え、<strong>12/20・21 の横浜アリーナ</strong>、<strong>12/25 の日本武道館（昼・夜）</strong>、<strong>12/30・31 のマリンメッセ福岡 A館</strong>の6公演が残っています。12/21 は TAKUYA∞ 生誕祭、12/25 は PREMIUM LIVE on Xmas です。
      </p>

      <Tldr
        items={[
          <>物販は会場ごとに開始時刻が違う。横浜 12/20 と武道館は10:00、横浜 12/21 は13:00、福岡は11:00から</>,
          <>最初の2時間は LINE の物販整理券の時間。整理券がなくても、そのあとの「フリー販売」で買える</>,
          <>整理券の申し込みは先着順。武道館は 12/22(火) 21:00、福岡は 12/27(日) 21:00 から</>,
          <>チケットがなくても買える。グッズ28種を1つずつ買うと {yen(TOTAL)}</>,
          <>12/21 だけの限定 T シャツ、横浜限定のリング、会場ごとに色が違うソックスがある</>,
        ]}
      />

      <MochicoListCard items={list.items} campaign={CAMPAIGN} placement="intro" href={list.listUrl} tour={TOUR} goodsCount={list.items.length} />

      <Toc items={TOC} />

      <H2 id="schedule" num={1}>
        残りの公演と、物販・整理券の時間
      </H2>
      <div className={s.tableWrap} role="region" aria-label="残りの公演と物販の時間（横にスクロールできます）" tabIndex={0}>
        <table className={s.table} style={{ minWidth: 640 }}>
          <thead>
            <tr>
              <th scope="col">日にち・会場</th>
              <th scope="col">開場／開演</th>
              <th scope="col">物販開始</th>
              <th scope="col">整理券の時間</th>
              <th scope="col">フリー販売</th>
              <th scope="col">整理券の申込開始</th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map((r) => (
              <tr key={r.date + r.venue}>
                <th scope="row">
                  {r.date}
                  <br />
                  {r.href ? <Link href={r.href}>{r.venue}</Link> : r.venue}
                </th>
                <td>{r.time}</td>
                <td>{r.sale}</td>
                <td>{r.ticket}</td>
                <td>{r.free}</td>
                <td>{r.apply}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className={s.tableNote}>
        出典：UVERworld 公式サイト「公演一覧」と「物販整理券のお知らせ」（2026年12月17日）、公式グッズサイトの「会場販売時間」（2026年12月20日確認）。当日の状況で時間が前後することがあります。
      </p>
      <ul>
        <li>
          <strong>販売場所</strong>：12/21 の横浜アリーナはセンテニアルホール（横浜アリーナ内2階）、マリンメッセ福岡は会場外の特設テント。12/20 と日本武道館の場所は、公式グッズサイトに書かれていません。
        </li>
        <li>
          公式グッズサイトには「各公演、開場の3時間前から販売」という一般的な説明もありますが、残りの公演には上の表の個別の時刻が出ています。
        </li>
        <li>12/26(土) の日本武道館「UVERworld vs BE:FIRST」（VS シリーズ）も、公式グッズサイトでは 14:00 から販売と案内されています。</li>
      </ul>
      <Stats
        items={[
          { num: <>6<small>公演</small></>, label: "12/20 からの残り（横浜・武道館・福岡）" },
          { num: <>28<small>種</small></>, label: "Mochico のリストのグッズ（色違いは1つ）" },
          { num: yen(TOTAL), label: "1つずつ買ったときの合計（ガチャは1回）" },
        ]}
      />

      <H2 id="seiriken" num={2}>
        LINE の物販整理券のとり方
      </H2>
      <p>
        長時間の待機と混雑、寒さへの対策として、<strong>UVERworld 公式 LINE アカウント</strong>を使った物販整理券が配られます。
      </p>
      <ol>
        <li>UVERworld 公式 LINE アカウントを友だち追加する。</li>
        <li>会場ごとの申込開始時刻（横浜は 12/17、武道館は 12/22、福岡は 12/27 のいずれも 21:00）に申し込む。整理番号は<strong>申し込みの先着順</strong>です。</li>
        <li>当日は整理券の時間帯に販売場所へ。整理券がない人は、フリー販売の時間から買えます。</li>
      </ol>
      <Bubble>21時ちょうどの先着順。スマホのアラームを 20:55 にセットしておくと安心だよ。</Bubble>

      <ArticleAd />

      <H2 id="goods" num={3}>
        グッズ28種の価格と予算計算
      </H2>
      <p>公式グッズサイトの「危ない TOUR 2026」に並んでいるアイテムです（色違いは1つにまとめています）。欲しいものにチェックを入れると合計が出ます。</p>
      <GoodsBudget items={list.items} listHref={list.listUrl ?? "/mochico"} listLabel="このリストを Mochico で使う（無料）" campaign={CAMPAIGN} />
      <p className={s.tableNote}>価格は UVERworld OFFICIAL EC SHOP の「危ない TOUR 2026」で 2026年12月20日に確認（税込）。がちゃがちゃは1回分で計算しています。</p>
      <ul>
        <li>
          <strong>メンバープロデュース</strong>：TAKUYA∞（BECOMETREE のリング・ネックレス・リバーシブル T）、真太郎（“Eye’s” oversized HOODIE）、誠果（Ø STAR Long Sleeve Tee・Wearable Blanket Poncho）、克哉（NEW YEAR XXVII のショーツ・ソックス）のアイテムがあります。
        </li>
        <li>
          <strong>いちばん高いのは</strong> BECOMETREE×SCURRA JEWELRY PARADE ネックレス（23,000円）。冬らしいのはダブルジップフーディー（12,000円）とブランケットポンチョ（7,900円）。
        </li>
        <li>
          <strong>ガチャ</strong>：「がちゃがちゃ」は1回700円。中身や回数の上限は、公式グッズサイトに書かれていません。
        </li>
      </ul>

      <H2 id="limited" num={4}>
        公演限定・会場ごとの色違い
      </H2>
      <div className={s.tableWrap} role="region" aria-label="限定アイテム" tabIndex={0}>
        <table className={s.table}>
          <thead>
            <tr>
              <th scope="col">買える公演</th>
              <th scope="col">アイテム</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">12/21 横浜アリーナ（TAKUYA∞ 生誕祭）だけ</th>
              <td>“ABUNAI” TOUR Tシャツ～男祭り ver.～・～女祭り ver.～（各4,200円）、BECOMETREE × htct∞ REVERSIBLE PHOTO T-SHIRT ver KING&apos;S VS QUEEN&apos;S（8,800円）</td>
            </tr>
            <tr>
              <th scope="row">12/20・21 横浜アリーナだけ</th>
              <td>BECOMETREE×SCURRA JEWELRY PARADE RING round stone・deformed stone の「ゴールド×レッド」（各7,800円）。通信販売も予定されています</td>
            </tr>
            <tr>
              <th scope="row">会場ごとに色が違う</th>
              <td>NEW YEAR XXVII CREW SOCKS（2,200円）：横浜はパープル、東京はグリーン×レッド、福岡はネイビー、ブラックは通販・全公演</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className={s.tableNote}>公式グッズサイトの商品ごとの表記によります。</p>

      <H2 id="pay" num={5}>
        支払い方法と、買うときの注意
      </H2>
      <ul>
        <li>
          <strong>支払い</strong>：現金、クレジットカード（一括払いのみ）、交通系IC、QRコード決済（PayPay・d払い・au PAY・楽天ペイ・メルペイ・銀行Pay・Alipay・WeChat Pay）、電子マネー（楽天Edy・QUICPay・iD・Apple Pay・nanaco・WAON）。電波の状況でキャッシュレスが使えないときは現金だけになります。
        </li>
        <li>
          <strong>チケットがなくても買えます</strong>。ただし当日の販売数には限りがあり、アイテムによっては予告なく購入数を制限することがあります。
        </li>
        <li>
          <strong>袋はありません</strong>。エコバッグ（1,500円）を買うか、大きめのバッグを持っていきましょう。
        </li>
        <li>返品・返金はできません。不良品の交換は、レシートを持って購入後7日以内です。</li>
        <li>
          <strong>通販</strong>はツアーが終わってから予定されています（開始日はまだ発表されていません）。
        </li>
      </ul>

      <H2 id="yokohama" num={6}>
        横浜アリーナ 12/20・21 の雪と傘
      </H2>
      <Card kind="caution" label="公式からのお願い（12/19）">
        <p>
          12/20 の夜から 21 の朝にかけて、関東地方は雪の予報です。電車が遅れることがあるので、時間に余裕を持って出かけましょう。<strong>センタースタンディングは傘の持ち込みが禁止</strong>で、代わりに傘の置き場が用意されます（預かりではなく「置き場」）。クロークに預ける場合は、折りたたみ傘をたたんで預けます。指定席の人は自分の席の下などに置きます。
        </p>
      </Card>
      <Bubble>センタースタンディングは薄着で入る人も多いけど、物販の列と帰り道はとても寒いよ。脱いだ上着をどうするか、先に決めておこう。</Bubble>

      <H2 id="items" num={7}>
        持ち物チェックリスト
      </H2>
      <Checklist
        title="危ない TOUR の持ち物"
        icon={<ShoppingBag size={18} strokeWidth={2} />}
        items={[
          { must: true, text: "LINE が使えるスマホとモバイルバッテリー", why: "物販整理券は LINE で受け取る" },
          { must: true, text: "大きめのバッグ", why: "グッズの袋はない" },
          { text: "交通系IC か QR 決済", why: "会計が早い（電波が悪いときのために現金も少し）" },
          { text: "防寒着・カイロ", why: "冬の物販列と帰り道" },
          { text: "折りたたみ傘", why: "12/20〜21 は雪の予報。センタースタンディングは持ち込み不可" },
        ]}
      />

      <MochicoListCard items={list.items} campaign={CAMPAIGN} placement="footer" href={list.listUrl} tour={TOUR} goodsCount={list.items.length} note="横浜・武道館・福岡で買ったものを記録しておくと、ツアー後の通販で持っていないものだけを確認できます。" />

      <MochicoNudge title="ガチャも限定品も記録" campaign={CAMPAIGN}>
        <p>Mochico（モチコ）は、ライブのグッズを公演ごとに記録できる無料のツールです。会場ごとに色が違うソックスも、どこで買ったか分かります。</p>
      </MochicoNudge>

      <OfficialLinks
        items={[
          { href: "https://www.uverworld.jp/feature/2026_live", title: "危ない TOUR 2026 公演一覧", icon: <Ticket size={18} strokeWidth={2} /> },
          { href: "https://store.plusmember.jp/uverworld/products/list.php?category_id=5331", title: "公式グッズサイト「危ない TOUR 2026」", icon: <ShoppingBag size={18} strokeWidth={2} /> },
          { href: "https://www.uverworld.jp/news/detail/3265", title: "12/20・21 横浜アリーナ公演の案内（雪・傘）", icon: <CloudSnow size={18} strokeWidth={2} /> },
        ]}
      />
      <Sources
        items={[
          { href: "https://www.uverworld.jp/feature/2026_live", label: "UVERworld 公式サイト「UVERworld LIVE “危ない” TOUR 2026」公演一覧 2026年12月20日確認" },
          { href: "https://www.uverworld.jp/news/detail/3251", label: "UVERworld 公式サイト「グッズ・物販整理券のお知らせ」（2026年12月17日）" },
          { href: "https://www.uverworld.jp/news/detail/3265", label: "UVERworld 公式サイト「12/20・21 横浜アリーナ公演にご来場予定の皆様へ」（2026年12月19日）" },
          { href: "https://store.plusmember.jp/uverworld/products/list.php?category_id=5331", label: "UVERworld OFFICIAL EC SHOP「危ない TOUR 2026」（会場販売時間・支払い方法・商品）2026年12月20日確認" },
          { href: "https://store.plusmember.jp/uverworld/user_data/tourgoodslist.php", label: "UVERworld OFFICIAL EC SHOP「TOUR OFFICIAL GOODS」（販売場所）2026年12月20日確認" },
        ]}
      />
    </OshiArticleLayout>
  );
}
