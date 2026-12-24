import Link from "next/link";
import { Gamepad2, ShoppingBag, Sparkles, Ticket } from "lucide-react";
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

const post = getBlogPost("illit-press-start-encore-goods")!;
const CAMPAIGN = "illit-press-start-encore-goods";
const list = LIVE_LISTS.illit;
const TOUR = "ILLIT「PRESS START♥ ENCORE」";

export const metadata = mochicoArticleMeta(post, [
  "ILLIT グッズ",
  "ILLIT アンコール グッズ",
  "PRESS START ENCORE グッズ 値段",
  "ILLIT ララアリーナ",
  "ILLIT LaLa arena TOKYO-BAY",
  "ILLIT 本人確認",
  "ILLIT ペンライト",
  "ILLIT 物販 時間",
  "ILLIT 整理券",
  "アイリット ライブ 2026",
]);

/** 会場で売られるアイテム（公式サイト 12/16 のお知らせの商品画像、2026年12月19日確認・税込） */
const VENUE_GOODS: BudgetItem[] = [
  { name: "ILLIT OFFICIAL LIGHT STICK", price: 6500 },
  { name: "HEAD BAND", price: 3000 },
  { name: "MUFFLER", price: 6000 },
  { name: "KNAPSACK", price: 4000 },
  { name: "L/S T-SHIRT", price: 5500 },
  { name: "KNIT VEST", price: 8000 },
  { name: "SHAKER KEY CHARM", price: 1500 },
  { name: "PHOTO CAN BADGE（ランダム）", price: 600, random: true },
  { name: "PHOTO CARD CASE", price: 2000 },
  { name: "LOCAL KEY HOLDER (CHIBA)（ランダム）", price: 1200, random: true },
  { name: "DEARLIT FLAKE SEAL", price: 1200 },
  { name: "DEARLIT LOCAL KEYRING（ランダム）", price: 800, random: true },
  { name: "DEARLIT PIN BADGE", price: 1200 },
  { name: "DEARLIT MINI CARD", price: 300 },
  { name: "SHIRT（前ツアー）", price: 7500 },
  { name: "MUFFLER TOWEL（前ツアー）", price: 2500 },
  { name: "ID CARD SET（前ツアー）", price: 1500 },
  { name: "IMAGE PICKET（前ツアー）", price: 1300 },
  { name: "S/S T-SHIRT（ENCORE Official Merch.）", price: 6500 },
  { name: "ACRYLIC PHOTO STAND（ENCORE Official Merch.）", price: 3200 },
];

const TOC: TocItem[] = [
  { id: "schedule", label: "4日間の開場・開演とチケット" },
  { id: "goods", label: "会場グッズ20種の価格と予算計算" },
  { id: "buy", label: "物販の時間・整理券・支払い・特典" },
  { id: "capsule", label: "カプセルトイ（1回600円）" },
  { id: "member", label: "GLLIT 会員の特典とお見送り会" },
  { id: "rules", label: "本人確認・禁止事項・ペンライト" },
  { id: "venue", label: "会場ガイド（LaLa arena TOKYO-BAY）" },
  { id: "items", label: "持ち物チェックリスト" },
];

export default function Page() {
  return (
    <OshiArticleLayout
      post={post}
      theme="illit"
      heading={
        <>
          ILLIT「PRESS START♥ ENCORE」<mark>グッズ</mark>ガイド
        </>
      }
      heroLead="12/23・24・26・27 に LaLa arena TOKYO-BAY で開かれる「ILLIT LIVE 'PRESS START♥' ENCORE in JAPAN」。会場で売られるグッズ20種の価格、物販の時間と整理券、5,000円ごとのフォトカード特典、カプセルトイ、本人確認の3点セットを、公式の案内だけでまとめました。"
      stickers={["12/26・27 物販 11:00〜", "整理券 10:00〜", "グッズ20種", "ララアリーナ"]}
      heroExtra={
        <LiveCountdown
          shows={[
            { label: "12/23(水) 開演", start: "2026-12-23T18:30:00+09:00" },
            { label: "12/26(土) 開演", start: "2026-12-26T17:00:00+09:00" },
            { label: "12/27(日) 千秋楽 開演", start: "2026-12-27T17:00:00+09:00" },
          ]}
        />
      }
      unofficialNote="この記事は、ILLIT 日本公式サイトのお知らせ（会場販売・本人確認・注意事項・会員特典）と商品画像、HYBE JAPAN の公演特設ページをもとに ToolBoxJP 編集部がまとめた非公式のガイドです。アーティスト・主催者とは関係ありません。出かける前に必ず公式の最新情報を確認してください（2026年12月24日時点）。"
    >
      <p>
        ILLIT の日本ツアー「PRESS START♥」のアンコール公演が、千葉・船橋の <strong>LaLa arena TOKYO-BAY</strong> で4日間開かれます。グッズは<span className={s.hl}>アンコールの新作14種に、前ツアーの再販4種と「ENCORE Official Merch.」2種</span>を合わせた20種です。
      </p>

      <Tldr
        items={[
          <>12/23(水)・24(木)は開場17:00・開演18:30、12/26(土)・27(日)は開場15:30・開演17:00</>,
          <>物販は12/26(土)・27(日)とも <strong>11:00〜16:30</strong>、整理券の発券は <strong>10:00〜16:20</strong>。チケットがなくても買えます</>,
          <>会場グッズ20種を1つずつ買うと合計 64,300円（メンバー違いは1つ、ランダムは1回分）</>,
          <>会場販売は SMART ORDER のデジタル整理券。支払いは現金・カード・交通系IC・電子マネー・QR</>,
          <>1回の会計で税込5,000円ごとに特典フォトカードを1枚プレゼント（カプセルトイは対象外）</>,
          <>MOKA さんはお見送り会に参加せず、4人で実施と案内されています</>,
        ]}
      />

      <MochicoListCard items={list.items} campaign={CAMPAIGN} placement="intro" href={list.listUrl} tour={TOUR} goodsCount={list.items.length} />

      <Toc items={TOC} />

      <H2 id="schedule" num={1}>
        4日間の開場・開演とチケット
      </H2>
      <div className={s.tableWrap} role="region" aria-label="PRESS START ENCORE の日程" tabIndex={0}>
        <table className={s.table}>
          <thead>
            <tr>
              <th scope="col">日にち</th>
              <th scope="col">開場／開演</th>
              <th scope="col">VIP サウンドチェック</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">12/23(水)</th>
              <td>17:00／18:30</td>
              <td>入場16:00・開始16:30</td>
            </tr>
            <tr>
              <th scope="row">12/24(木)</th>
              <td>17:00／18:30</td>
              <td>入場16:00・開始16:30</td>
            </tr>
            <tr>
              <th scope="row">12/26(土)</th>
              <td>15:30／17:00</td>
              <td>入場14:30・開始15:00</td>
            </tr>
            <tr>
              <th scope="row">12/27(日)</th>
              <td>15:30／17:00</td>
              <td>入場14:30・開始15:00</td>
            </tr>
          </tbody>
        </table>
      </div>
      <Stats
        items={[
          { num: <>15,000<small>円</small></>, label: "指定席・注釈付き指定席・スタンド着席指定席" },
          { num: <>14,000<small>円</small></>, label: "ステージサイド体感席" },
          { num: <>26,000<small>円</small></>, label: "VIP席（GLLIT 会員限定）" },
        ]}
      />
      <ul>
        <li>3歳以上はチケットが必要、3歳未満は入場できません。別途プレイガイド手数料がかかります。</li>
        <li>
          <strong>発券は各公演の開演時間まで</strong>（12/14 13:00 から）。コンビニ払いの人はローソン・ミニストップで発券します。発券しないと払い戻しはありません。
        </li>
        <li>販売の窓口は 12/19 時点ですべて「受付終了」と表示されています。</li>
      </ul>

      <H2 id="goods" num={2}>
        会場グッズ20種の価格と予算計算
      </H2>
      <p>
        ピンクのドット絵の商品画像に載っているアイテムです。チェックを入れると合計が出ます。
      </p>
      <GoodsBudget items={VENUE_GOODS} listHref={list.listUrl ?? "/mochico"} listLabel="リストを Mochico で使う（無料）" campaign={CAMPAIGN} />
      <p className={s.tableNote}>価格は ILLIT 日本公式サイトのお知らせ（2026年12月16日）の商品画像で確認（税込）。メンバー違いは1つとして数え、ランダム商品は1回分で計算しています。</p>
      <ul>
        <li>
          <strong>アンコールの新作</strong>：HEAD BAND・MUFFLER・KNAPSACK・L/S T-SHIRT・KNIT VEST・SHAKER KEY CHARM・PHOTO CAN BADGE・PHOTO CARD CASE・千葉限定の LOCAL KEY HOLDER (CHIBA)・DEARLIT シリーズ（FLAKE SEAL／LOCAL KEYRING／PIN BADGE／MINI CARD）。
        </li>
        <li>
          <strong>前ツアーの再販</strong>：SHIRT・MUFFLER TOWEL・ID CARD SET・IMAGE PICKET。
        </li>
        <li>
          <strong>ランダムは3つ</strong>：PHOTO CAN BADGE（600円）、LOCAL KEY HOLDER (CHIBA)（1,200円）、DEARLIT LOCAL KEYRING（800円）。
        </li>
        <li>
          <strong>サイズ</strong>：L/S T-SHIRT・KNIT VEST・SHIRT は S・M・L、S/S T-SHIRT は M・L。
        </li>
        <li>
          <strong>購入数の上限</strong>（1回の会計）：各5点まで。LIGHT STICK は1点、PHOTO CAN BADGE・LOCAL KEY HOLDER (CHIBA)・DEARLIT LOCAL KEYRING は10点まで。
        </li>
      </ul>

      <H2 id="buy" num={3}>
        物販の時間・整理券・支払い・特典
      </H2>
      <div className={s.tableWrap} role="region" aria-label="物販の時間" tabIndex={0}>
        <table className={s.table}>
          <thead>
            <tr>
              <th scope="col">日にち</th>
              <th scope="col">整理券の発券</th>
              <th scope="col">グッズ販売</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">12/23(水)・24(木)</th>
              <td>12:00〜17:50</td>
              <td>13:00〜18:00</td>
            </tr>
            <tr>
              <th scope="row">12/26(土)・27(日)</th>
              <td>10:00〜16:20</td>
              <td>11:00〜16:30</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className={s.tableNote}>場所は LaLa arena TOKYO-BAY のサブアリーナ。混雑で開始時間が変わることがあります。出典：ILLIT 日本公式サイト（2026年12月24日確認）。</p>
      <p>
        <strong>その日のチケットを持っていない人も買えます</strong>。整理券は先着順で、順番が来るとメールで知らせが届きます。売り切れの情報は、12/24時点で公式サイトのお知らせには出ていません。
      </p>
      <ul>
        <li>
          会場の <strong>OFFICIAL MERCHANDISE 会場販売ブース</strong>で販売。会場の QR コードから <strong>SMART ORDER のデジタル整理券</strong>を取ります。公演日ごとにメール認証が必要で、キャリアのメール（docomo・au・SoftBank）は使えません。
        </li>
        <li>整理券は1人1枚。スマホを持っていない子どもは保護者と一緒に入れます。スクリーンショットは無効、一定時間で失効します。会計が終わったら、もう一度並び直しが必要です。</li>
        <li>
          <strong>支払い</strong>：現金・クレジットカード・交通系IC・電子マネー・QRコード決済。
        </li>
        <li>
          <strong>購入特典</strong>：1回の会計で税込5,000円ごとに、特典フォトカードを1枚プレゼント（数量限定）。
        </li>
        <li>交換は不良品のみ、購入当日にレシートを持って。開演直前に買うと開演に間に合わないことがあると注意されています。</li>
      </ul>
      <Bubble>土日は整理券が10時、販売が11時から。開場は15時30分だから、グッズを先に買ってからゆっくり入場できるよ。整理券は呼ばれてから一定時間で無効になるから、会場の近くで待とう。</Bubble>
      <h3>会場CDの特典</h3>
      <p>
        会場では 5th Mini Album ‘BREAK EVEN’ の CD も、グッズと同じ時間に売られる予定です。1枚買うごとに、会場限定絵柄のセルフィーフォトカード（全4種からランダム1枚）がもらえ、「メンバー全員撮影可能お見送り会」（各日50名、4人で実施予定）の抽選に1回参加できます。
      </p>
      <ul>
        <li>価格は、BURNING・QUIET・MAD の3形態が3,300円、Photo Dump ver. が2,860円、GLLIT ver. が2,530円（税込）。</li>
        <li>CD は会場で全額を払って予約する形です。受け取り方は当日案内されます。</li>
        <li>CD の支払いは現金・クレジットカード・QRコード決済だけ。<strong>交通系ICなどの電子マネーは使えません。</strong></li>
      </ul>

      <ArticleAd />

      <H2 id="capsule" num={4}>
        カプセルトイ（1回600円）
      </H2>
      <p>サブアリーナにカプセルトイのブースが出ます。MULTI MARKER・ACRYLIC PHOTO CHARM・PIN BADGE・RUBBER KEY HOLDER の4種類です。</p>
      <div className={s.tableWrap} role="region" aria-label="カプセルトイの時間" tabIndex={0}>
        <table className={s.table}>
          <thead>
            <tr>
              <th scope="col">日にち</th>
              <th scope="col">営業時間</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">12/23(水)・24(木)</th>
              <td>13:00〜18:00</td>
            </tr>
            <tr>
              <th scope="row">12/26(土)・27(日)</th>
              <td>11:00〜16:30</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className={s.tableNote}>1回600円（税込）、1回の会計で10回まで。コインはその日・その会場でだけ使えます。グッズの購入特典の対象外です。</p>

      <H2 id="member" num={5}>
        GLLIT 会員の特典とお見送り会
      </H2>
      <ul>
        <li>
          <strong>会場限定クリアピクチャーチケット</strong>：GLLIT 会員は公演ごとに1人1枚。日付ごとに写真が違います。特典受け取り予約サイトで予約（12/18 17:00 から4日分受付）し、時間枠の終了5分前までにブースへ。
        </li>
        <li>
          <strong>会員特典ブースの時間</strong>：12/23・24 は 12:00〜18:15、12/26・27 は 10:30〜16:45。
        </li>
        <li>
          <strong>お見送り会</strong>（GLLIT JP 会員・16歳以上、抽選）：各公演の当日昼まで応募でき、当選は Weverse My Spot で発表。終演の約45分後から。MOKA さんは参加せず、4人で行うと案内されています。
        </li>
        <li>
          <strong>ららぽーと TOKYO-BAY とのコラボ</strong>：12/21〜27 にららぽーと TOKYO-BAY・ららテラス TOKYO-BAY でキャンペーンがあります（詳細は施設のサイト）。
        </li>
      </ul>

      <H2 id="rules" num={6}>
        本人確認・禁止事項・ペンライト
      </H2>
      <Card kind="caution" label="本人確認の3点セット">
        <p>
          VIP席は申込者全員、それ以外の席はランダムで本人確認があります。① ONLINE MEMBERSHIP CARD（申込者のみ・スクショ不可。アプリでオフライン保存がおすすめ）② 写真付き身分証の原本（学生証・パスポート・マイナンバーカード・運転免許証・写真付きクレジットカード・在留カード・障害者手帳のどれか）③ チケット。
        </p>
      </Card>
      <ul>
        <li>
          <strong>会場にコインロッカーはないと案内されています</strong>。大きな荷物は外のロッカーへ。カメラ・カメラ付き双眼鏡・録音録画機器・危険物は持ち込めず、入場時に手荷物検査があります。
        </li>
        <li>撮影・録画・録音・ライブ配信は禁止。スマホはマナーモードでカバンの中へ。公演中にスタッフがスマホや双眼鏡を確認することがあります。</li>
        <li>光る物・音の出る物は ILLIT の公式グッズだけ。肖像を使った非公式グッズや大きすぎるグッズは使えません。お花やプレゼントも受け取れません。</li>
        <li>
          <strong>ペンライト</strong>：電源を入れるだけで演出に参加でき、アプリのペアリングや座席入力はいりません。電池は付属しないので、新品のアルカリ単4電池3本（同じメーカー）を入れます。胸の高さで使いましょう。
        </li>
      </ul>

      <H2 id="venue" num={7}>
        会場ガイド（LaLa arena TOKYO-BAY）
      </H2>
      <p>
        JR南船橋駅の南口から徒歩6分。駐車場はありません。館内の飲食は現金が使えない、ロッカーはサブアリーナ横の館外にある（ロッカーも現金不可）など、くわしくは <Link href="/blog/lala-arena-tokyo-bay-guide">LaLa arena TOKYO-BAY ガイド</Link>にまとめました。
      </p>

      <H2 id="items" num={8}>
        持ち物チェックリスト
      </H2>
      <Checklist
        title="PRESS START♥ ENCORE の持ち物"
        icon={<Gamepad2 size={18} strokeWidth={2} />}
        items={[
          { must: true, text: "チケット・ONLINE MEMBERSHIP CARD・写真付き身分証", why: "本人確認の3点セット" },
          { must: true, text: "ペンライトと新品のアルカリ単4電池3本" },
          { must: true, text: "キャリア以外のメールが使えるスマホ", why: "SMART ORDER の整理券に必要" },
          { must: true, text: "交通系ICやスマホ決済", why: "会場のロッカーと館内の飲食は現金不可" },
          { text: "小さめのバッグ", why: "会場内で荷物は預けられない" },
          { text: "防寒着", why: "12月の海沿い。物販で外に並ぶことがある" },
        ]}
      />

      <MochicoListCard items={list.items} campaign={CAMPAIGN} placement="footer" href={list.listUrl} tour={TOUR} goodsCount={list.items.length} note="買ったグッズにチェックを入れておくと、4日間のどの日に何を買ったかを後から見返せます。" />

      <MochicoNudge title="ランダムの缶バッジやキーホルダーも記録" campaign={CAMPAIGN}>
        <p>Mochico（モチコ）は、ライブのグッズを公演ごとに記録できる無料のツールです。ランダムのダブりもすぐ分かります。</p>
      </MochicoNudge>

      <OfficialLinks
        items={[
          { href: "https://www.hybejapan.events/illit/press_start_encore", title: "PRESS START♥ ENCORE 公演特設ページ", icon: <Ticket size={18} strokeWidth={2} /> },
          { href: "https://illit-official.jp/news/31c72d0ed470", title: "OFFICIAL MERCHANDISE 会場販売のお知らせ", icon: <ShoppingBag size={18} strokeWidth={2} /> },
          { href: "https://illit-official.jp/news/232623b7489c", title: "注意・禁止事項（本人確認）", icon: <Sparkles size={18} strokeWidth={2} /> },
        ]}
      />
      <Sources
        items={[
          { href: "https://www.hybejapan.events/illit/press_start_encore", label: "HYBE JAPAN「ILLIT LIVE 'PRESS START♥' ENCORE in JAPAN」（日程・チケット・ペンライト）2026年12月19日確認" },
          { href: "https://illit-official.jp/news/31c72d0ed470", label: "ILLIT 日本公式サイト「OFFICIAL MERCHANDISE 会場販売」と商品・販売時間の画像（2026年12月16日）" },
          { href: "https://illit-official.jp/news/0e11088fd2db", label: "ILLIT 日本公式サイト「公演開催記念イベント」（会場CD・お見送り会の抽選）2026年12月24日確認" },
          { href: "https://illit-official.jp/news/48eee917a2ed", label: "ILLIT 日本公式サイト「Official Merch 事前予約」（2026年11月30日）" },
          { href: "https://illit-official.jp/news/232623b7489c", label: "ILLIT 日本公式サイト「注意・禁止事項」（2026年12月14日）" },
          { href: "https://illit-official.jp/news/f42dee250cf1", label: "ILLIT 日本公式サイト「チケット発券」（2026年12月14日）" },
          { href: "https://illit-official.jp/news/86e14f3740bf", label: "ILLIT 日本公式サイト「VIP席サウンドチェック」（2026年12月15日）" },
          { href: "https://illit-official.jp/news/9a9addc58179", label: "ILLIT 日本公式サイト「会員特典の受け取り予約とブース運営時間」（2026年12月15日）" },
          { href: "https://illit-official.jp/news/94869e7df5ee", label: "ILLIT 日本公式サイト「お見送り会 応募受付」（2026年12月17日）" },
          { href: "https://illit-official.jp/news/9bfd41c1aa1b", label: "ILLIT 日本公式サイト「ららぽーと TOKYO-BAY コラボ」（2026年12月10日）" },
        ]}
      />
    </OshiArticleLayout>
  );
}
