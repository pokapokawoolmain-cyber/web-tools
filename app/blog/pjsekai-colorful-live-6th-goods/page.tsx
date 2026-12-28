import { ShoppingBag, Ticket } from "lucide-react";
import { getBlogPost } from "@/data/blog-posts";
import { mochicoArticleMeta } from "../_components/mochico/meta";
import {
  ArticleAd,
  Bubble,
  Checklist,
  H2,
  MochicoListCard,
  MochicoNudge,
  OfficialLinks,
  OshiArticleLayout,
  Sources,
  Tldr,
  Toc,
  oshiStyles as s,
  type TocItem,
} from "../_components/oshi/OshiArticle";
import { GoodsBudget, LiveCountdown } from "../_components/oshi/LiveWidgets";
import { LIVE_LISTS } from "../_components/oshi/live-lists";

const SLUG = "pjsekai-colorful-live-6th-goods";
const post = getBlogPost(SLUG)!;
const list = LIVE_LISTS.pjsekai;
const TOUR = "プロジェクトセカイ COLORFUL LIVE 6th - Crossing -";
const TOTAL = list.items.reduce((a, i) => a + (i.price ?? 0), 0);
const GOODS = "https://pjsekai.sega.jp/colorfullive/6th-crossing/goods.html";
const SCHEDULE = "https://pjsekai.sega.jp/colorfullive/6th-crossing/schedule-and-ticket.html";
const yen = (n: number) => `${n.toLocaleString("ja-JP")}円`;

export const metadata = mochicoArticleMeta(post, [
  "セカライ6th グッズ",
  "プロセカ ライブ グッズ 2026",
  "COLORFUL LIVE 6th 物販 整理券",
  "セカライ 神戸 物販 何時から",
  "セカライ6th 購入制限",
  "セカライ 会場受取 横浜",
]);

const TOC: TocItem[] = [
  { id: "schedule", label: "公演日程（神戸・横浜の10公演）" },
  { id: "sale", label: "【終了】神戸の当日販売の時間と入場整理券" },
  { id: "goods", label: "グッズの価格と予算計算" },
  { id: "limit", label: "購入制限とランダム商品" },
  { id: "yokohama", label: "横浜公演の会場受取（1/15から）" },
  { id: "items", label: "持ち物チェックリスト" },
];

const SHOWS = [
  ["12/25(金)", "ワールド記念ホール（神戸・終了）", "夜 17:30／18:30"],
  ["12/26(土)", "ワールド記念ホール（神戸・終了）", "昼 11:00／12:00・夜 17:00／18:00"],
  ["12/27(日)", "ワールド記念ホール（神戸・終了）", "昼 11:00／12:00・夜 17:00／18:00"],
  ["2/26(金)", "ぴあアリーナMM（横浜）", "夜 17:30／18:30"],
  ["2/27(土)", "ぴあアリーナMM（横浜）", "昼 11:00／12:00・夜 17:00／18:00"],
  ["2/28(日)", "ぴあアリーナMM（横浜）", "昼 11:00／12:00・夜 17:00／18:00"],
];

export default function Page() {
  return (
    <OshiArticleLayout
      post={post}
      theme="txt"
      heading={
        <>
          セカライ6th <mark>グッズ</mark>と横浜の会場受取
        </>
      }
      heroLead="「プロジェクトセカイ COLORFUL LIVE 6th - Crossing -」は、12/27(日) に神戸公演の日程が終わり、次は 2/26(金) からの横浜・ぴあアリーナMM。横浜の会場受取は 1/15(金) 17:00 に受付が始まります。グッズの価格と購入制限、神戸の当日販売の記録を、公式サイトの案内だけでまとめました。"
      stickers={["横浜 2/26〜28", "会場受取 1/15 17:00〜", "グッズ24点", "購入制限"]}
      heroExtra={
        <LiveCountdown
          shows={[
            { label: "横浜の会場受取 受付開始", start: "2027-01-15T17:00:00+09:00" },
            { label: "横浜の会場受取 受付しめきり", start: "2027-02-19T12:00:00+09:00" },
            { label: "横浜 2/26 夜公演 開演", start: "2027-02-26T18:30:00+09:00" },
          ]}
        />
      }
      unofficialNote="この記事は、プロジェクトセカイ COLORFUL LIVE 6th 公式サイト（SCHEDULE&TICKET・GOODS）の案内をもとに ToolBoxJP 編集部がまとめた非公式のガイドです。セガ・Colorful Palette とは関係ありません。出かける前に必ず公式の最新情報を確認してください（2026年12月28日時点）。"
    >
      <p>
        セカライ6th は、神戸（ワールド記念ホール・12/25〜27）と横浜（ぴあアリーナMM・2/26〜28）の全10公演で、<strong>神戸の5公演は日程が終わりました</strong>。物販は<strong>チケットがなくても</strong>利用できます。
      </p>

      <Tldr
        items={[
          <><strong>横浜の会場受取は 1/15(金) 17:00〜2/19(金) 12:00 に受付</strong>。1回1,000円以上から、チケットがなくても使える</>,
          <>横浜の当日販売の時間と整理券は、12/28 時点でまだ公式サイトに載っていない（未発表）</>,
          <>買える数は原則1会計で各5点まで。リングライトや缶バッジなどランダム商品は別の上限</>,
          <>公演後の通販（事後通販）も予定されているが、時期は未発表</>,
          <>Mochico のリスト24点を1つずつ買うと {yen(TOTAL)}（ランダムは1回分）</>,
        ]}
      />

      <MochicoListCard items={list.items} campaign={SLUG} placement="intro" href={list.listUrl} tour={TOUR} goodsCount={list.items.length} />

      <Toc items={TOC} />

      <H2 id="schedule" num={1}>
        公演日程（神戸・横浜の10公演）
      </H2>
      <div className={s.tableWrap} role="region" aria-label="公演日程（横にスクロールできます）" tabIndex={0}>
        <table className={s.table} style={{ minWidth: 520 }}>
          <thead>
            <tr>
              <th scope="col">日にち</th>
              <th scope="col">会場</th>
              <th scope="col">開場／開演</th>
            </tr>
          </thead>
          <tbody>
            {SHOWS.map(([d, v, t]) => (
              <tr key={d}>
                <th scope="row">{d}</th>
                <td>{v}</td>
                <td>{t}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className={s.tableNote}>出典：公式サイト「SCHEDULE&amp;TICKET」（2026年12月22日確認）。セットリストは A・B の2種類で、登場するメンバーは同じです。</p>
      <ul>
        <li>アリーナ席（15,000円）には称号バッジ・リングライト・硬質カードケースの特典グッズがつき、入場のときに渡されます。</li>
        <li>来場者全員に SONOCA カード（新しく録った歌唱3曲のライブ音源）。ダウンロードは横浜公演のあとの予定です。</li>
        <li>チケットの一般発売（ぴあ）は各公演の前日 23:59 まで。</li>
      </ul>

      <H2 id="sale" num={2}>
        【終了】神戸の当日販売の時間と入場整理券
      </H2>
      <div className={s.tableWrap} role="region" aria-label="神戸公演の当日販売" tabIndex={0}>
        <table className={s.table} style={{ minWidth: 520 }}>
          <thead>
            <tr>
              <th scope="col">日にち</th>
              <th scope="col">販売時間</th>
              <th scope="col">整理券の枠</th>
              <th scope="col">フリー販売</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">12/25(金)</th>
              <td>13:00〜18:30（最終入場18:00）</td>
              <td>13:00〜15:00（A〜D・各30分）</td>
              <td>15:00〜18:30</td>
            </tr>
            <tr>
              <th scope="row">12/26(土)</th>
              <td>9:00〜18:00（最終入場17:30）</td>
              <td>9:00〜12:00（A〜F・各30分）</td>
              <td>12:00〜18:00</td>
            </tr>
            <tr>
              <th scope="row">12/27(日)</th>
              <td>9:00〜18:00（最終入場17:30）</td>
              <td>9:00〜12:00（A〜F・各30分）</td>
              <td>12:00〜18:00</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className={s.tableNote}>出典：公式サイト「GOODS」（2026年12月22日確認）。物販の時間と開場の時間は別です。予告なく変わることがあります。</p>
      <ol>
        <li>「LivePocket（ライブポケット）」に会員登録（無料）する。</li>
        <li>12/19(土) 10:00 から受付の入場整理券で、希望の時間帯（枠）を選ぶ。整理番号は申し込み順です。<strong>1人1日1枠</strong>まで。</li>
        <li>当日は枠の開始10分前に集合。それより前に来て並ぶのは控えるよう案内されています。</li>
      </ol>
      <ul>
        <li>整理券は商品が買えることを約束するものではありません。売り切れることもあります。</li>
        <li>前日・深夜・早朝からの待機や、スタッフの指示がない整列はできません。</li>
        <li>
          <strong>支払い</strong>：クレジットカード（Master・VISA・JCB・銀聯）、交通系IC・iD・PayPay が推奨。現金も使えますが、現金とキャッシュレスの併用はできません。会場で IC カードのチャージはできません。
        </li>
        <li>
          <strong>袋は配られません</strong>（販売・段ボールの提供もなし）。ショッピングバッグ（1,430円）か大きめのバッグを。
        </li>
      </ul>
      <Bubble>上は神戸公演の記録です。横浜公演の当日販売の時間と整理券は、12/28 の時点で公式サイトにまだ書かれていません（未発表）。</Bubble>

      <ArticleAd />

      <H2 id="goods" num={3}>
        グッズの価格と予算計算
      </H2>
      <p>公式サイト「GOODS」に並んでいるアイテムです。メンバー別・ユニット別の商品は1つにまとめています。欲しいものにチェックを入れると合計が出ます。</p>
      <GoodsBudget items={list.items} listHref={list.listUrl ?? "/mochico"} listLabel="このリストを Mochico で使う（無料）" campaign={SLUG} />
      <p className={s.tableNote}>価格は公式サイト「GOODS」で 2026年12月22日に確認（税込）。ランダム商品は1回分、ユニット別で値段が違う商品はバーチャル・シンガーの価格で計算しています。</p>
      <ul>
        <li>公式サイトでは「クリアファイル［メインビジュアル］」と「クリアファイル」が別の商品です。Mochico のリストでは1つ（全27種）にまとめているので、公式は25商品、リストは24点になります。</li>
        <li>チケット風カードセット・はっぴーこれくしょんシール・ミニキャラステッカーは、バーチャル・シンガーだけ値段が高く、他の5ユニットは少し安くなります。</li>
        <li>ペンライトチャーム（400円・全52種）は神戸の当日販売から売り始めた商品で、横浜（当日販売・会場受取）と事後通販でも扱う予定です。専用の整理券はありません。</li>
        <li>BOX で買えるのは ePick card series（4,950円）とグリッター缶バッジコレクション（A 5,500円／B・C 4,400円）です。</li>
      </ul>

      <H2 id="limit" num={4}>
        購入制限とランダム商品
      </H2>
      <p>当日販売は原則<strong>1人1会計で各5点まで</strong>。ランダム商品は次のとおりです。</p>
      <div className={s.tableWrap} role="region" aria-label="ランダム商品の購入制限" tabIndex={0}>
        <table className={s.table}>
          <thead>
            <tr>
              <th scope="col">商品</th>
              <th scope="col">当日販売の上限</th>
            </tr>
          </thead>
          <tbody>
            <tr><th scope="row">リングライト（990円）</th><td>A は30点、B・C は24点まで</td></tr>
            <tr><th scope="row">グリッター缶バッジコレクション（550円）</th><td>A は50点、B・C は40点まで（BOX は5点まで）</td></tr>
            <tr><th scope="row">ePick card series（330円）</th><td>75点まで（BOX は5点まで）</td></tr>
            <tr><th scope="row">3Dビジュアルコレクションカード（385円）</th><td>A は50点、B・C は40点まで</td></tr>
            <tr><th scope="row">ペンライトチャーム（400円）</th><td>バーチャル・シンガーは12点、他のユニットは8点まで</td></tr>
          </tbody>
        </table>
      </div>
      <p className={s.tableNote}>会場受取では ePick card series が30点（BOX 3点）までなど、上限が違う商品があります。</p>
      <ul>
        <li>ランダム商品は販売員が中身を見ずに選んで渡します。自分では選べず、種類の数だけ買っても全部そろうとは限りません。</li>
        <li>買ったあと会場の近くでの待機や、ファンどうしのトレードは控えるよう案内されています。</li>
      </ul>

      <H2 id="yokohama" num={5}>
        横浜公演の会場受取（1/15から）
      </H2>
      <ul>
        <li>
          <strong>受付期間</strong>：2027年1月15日(金) 17:00 〜 2月19日(金) 12:00。神戸の会場受取（〜12/21 12:00）は受付が終わっています。
        </li>
        <li>1回の注文が1,000円（税込）以上で使えます。チケットがなくても利用できます。</li>
        <li>受け取りには<strong>本人確認書類</strong>と、注文後に出る<strong>商品受取コード</strong>が必要です。受け取るのは注文した本人だけです。</li>
        <li>注文のときに受け取る時間を選びます。<strong>時間枠は定員になると終わり</strong>なので、希望の時間がある人は早めに。</li>
        <li>注文したあとの変更とキャンセルはできません。追加で買いたいときは、同じ受取日を選んでもう一度注文します。</li>
        <li>受け取らなかった商品は、公演のあと着払い（770円）で送られます。</li>
      </ul>

      <H2 id="items" num={6}>
        持ち物チェックリスト
      </H2>
      <Checklist
        title="セカライ6th の物販の持ち物"
        icon={<ShoppingBag size={18} strokeWidth={2} />}
        items={[
          { must: true, text: "本人確認書類と商品受取コード", why: "会場受取を使う人は、ないと受け取れない" },
          { must: true, text: "大きめのバッグ", why: "袋の配布がない" },
          { text: "クレジットカードか交通系IC・PayPay", why: "推奨の支払い。現金との併用はできない" },
          { text: "防寒着", why: "2月の屋外の待機列" },
        ]}
      />

      <MochicoListCard items={list.items} campaign={SLUG} placement="footer" href={list.listUrl} tour={TOUR} goodsCount={list.items.length} note="神戸で買ったものを記録しておくと、横浜の会場受取や事後通販で足りないものだけを確認できます。" />

      <MochicoNudge title="ランダム商品の記録に" campaign={SLUG}>
        <p>Mochico（モチコ）は、ライブのグッズを公演ごとに記録できる無料のツールです。缶バッジやペンライトチャームのように種類が多いグッズも、何を持っているかすぐ分かります。</p>
      </MochicoNudge>

      <OfficialLinks
        items={[
          { href: SCHEDULE, title: "SCHEDULE&TICKET（公式）", icon: <Ticket size={18} strokeWidth={2} /> },
          { href: GOODS, title: "GOODS（公式）", icon: <ShoppingBag size={18} strokeWidth={2} /> },
        ]}
      />
      <Sources
        items={[
          { href: SCHEDULE, label: "プロジェクトセカイ COLORFUL LIVE 6th 公式サイト「SCHEDULE&TICKET」2026年12月22日確認" },
          { href: GOODS, label: "プロジェクトセカイ COLORFUL LIVE 6th 公式サイト「GOODS」（当日販売・整理券・購入制限・会場受取）2026年12月28日確認" },
        ]}
      />
    </OshiArticleLayout>
  );
}
