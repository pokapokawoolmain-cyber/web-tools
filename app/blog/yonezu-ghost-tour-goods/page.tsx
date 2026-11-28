import Link from "next/link";
import { Fragment } from "react";
import { getBlogPost } from "@/data/blog-posts";
import { mochicoArticleMeta } from "../_components/mochico/meta";
import {
  ArticleAd,
  Bubble,
  Card,
  FanVoices,
  Figure,
  H2,
  MochicoListCard,
  MochicoNudge,
  OfficialLinks,
  OshiArticleLayout,
  Sources,
  Stats,
  Timeline,
  Tldr,
  Toc,
  oshiStyles as s,
  type TocItem,
} from "../_components/oshi/OshiArticle";

const post = getBlogPost("yonezu-ghost-tour-goods")!;

/** 「次の会場」「次の整理券」を日付で切り替えるため、1時間ごとに作り直す */
export const revalidate = 3600;

export const metadata = mochicoArticleMeta(post, [
  "米津玄師 GHOST グッズ",
  "米津玄師 ツアーグッズ 2026",
  "米津玄師 グッズ 値段",
  "米津玄師 物販 整理券",
  "米津玄師 STORE アプリ",
  "GHOST ツアー 会場受け取り",
  "米津玄師 ガチャガチャ",
]);

const TOC: TocItem[] = [
  { id: "lineup", label: "グッズ全20アイテムと価格" },
  { id: "budget", label: "予算はいくら？3つのモデルコース" },
  { id: "ways", label: "買い方は3通り（当日・会場受け取り・オンライン）" },
  { id: "schedule", label: "会場別の物販時間と、アプリ整理券の配布日" },
  { id: "nagano", label: "長野公演の様子と、前回ツアーから分かること" },
  { id: "rules", label: "購入制限・支払い方法・ガチャのルール" },
  { id: "day", label: "当日の動き方と、12月の寒さ対策" },
  { id: "after", label: "買ったあとにやっておきたいこと" },
  { id: "links", label: "公式情報へのリンク" },
];

type Item = { name: string; color?: string; price: number; note?: string };
const GROUPS: { title: string; items: Item[] }[] = [
  {
    title: "アパレル",
    items: [
      { name: "GHOST ジャケット", color: "BLACK", price: 15000 },
      { name: "ボルゾイ ジップフーディ", color: "BLACK", price: 12000 },
      { name: "ボルゾイ スウェット", color: "WASHED BLACK", price: 8800 },
      { name: "GHOST ゲームシャツ", color: "BLACK / WHITE", price: 7800 },
      { name: "IRIS OUT - T", color: "WASHED BLACK", price: 5500 },
      { name: "JANE DOE - T", color: "WASHED BLACK", price: 5500 },
      { name: "ボルゾイ T", color: "OFF WHITE", price: 5000 },
    ],
  },
  {
    title: "バッグ・小物",
    items: [
      { name: "GHOST ストール", price: 6500 },
      { name: "GHOST グローブ", color: "BLACK", price: 6500 },
      { name: "GHOST ベルトバッグ", color: "BLACK", price: 4800 },
      { name: "GHOST バケットバッグ", color: "BLUE", price: 4800 },
      { name: "GHOST キャップ", color: "BLACK / NAVY", price: 4500 },
      { name: "GHOST チェーンクラッチ", color: "BLACK", price: 3500 },
      { name: "GHOST タオル", price: 2500 },
      { name: "GHOST キーポーチ", color: "BLACK / BLUE / ORANGE", price: 1800 },
      { name: "GHOST コード ブレスレット", price: 1400 },
    ],
  },
  {
    title: "キャラクター・ガチャ",
    items: [
      { name: "リイシューねこちゃん チャーム", color: "PASTEL LILAC / ORANGE SHERBET / PASTEL BLUE", price: 2800 },
      { name: "とんがりくん キーリング", color: "WHITE / GRAY / AURORA", price: 2200 },
      { name: "ティースくん ぷっくりシール", price: 700 },
      { name: "リイシューオールスターズ / CANDY COLOR（ガチャガチャ）", price: 700, note: "1回" },
    ],
  },
];
const yen = (n: number) => `¥${n.toLocaleString("ja-JP")}`;
const TOTAL_ONE_EACH = GROUPS.flatMap((g) => g.items).reduce((a, it) => a + it.price, 0);

const SALES: { venue: string; day1: string; day2: string; place: string }[] = [
  { venue: "長野ビッグハット", day1: "11/6(金) 11:00〜（整理券 〜14:00）", day2: "11/7(土) 11:00〜（整理券 〜13:00）", place: "外テント" },
  { venue: "K-Arena Yokohama（11月）", day1: "11/11(水) 10:00〜（整理券 〜13:00）", day2: "11/12(木) 10:00〜（整理券 〜12:00）", place: "外テント" },
  { venue: "大阪城ホール", day1: "11/18(水) 12:00〜（整理券 〜15:00）", day2: "11/19(木) 13:00〜（整理券 〜15:00）", place: "外テント" },
  { venue: "マリンメッセ福岡A館", day1: "11/27(金) 12:00〜（整理券 〜15:00）", day2: "11/28(土) 11:00〜（整理券 〜13:00）", place: "外テント" },
  { venue: "セキスイハイムスーパーアリーナ", day1: "12/3(木) 12:00〜（整理券 〜15:00）", day2: "12/4(金) 13:00〜（整理券 〜15:00）", place: "サブアリーナ" },
  { venue: "ポートメッセなごや", day1: "12/8(火) 12:00〜（整理券 〜15:00）", day2: "12/9(水) 13:00〜（整理券 〜15:00）", place: "第3展示館" },
  { venue: "K-Arena Yokohama（12月）", day1: "12/16(水) 10:00〜（整理券 〜13:00）", day2: "12/17(木) 10:00〜（整理券 〜12:00）", place: "外テント" },
];

// ツアーの進み具合は日付から決める（ページは1時間ごとに作り直す。revalidate を参照）
// 公式（REISSUE RECORDS「GOODS / GHOST」）で確認：2026-11-16
const STOPS = [
  { city: "長野", venue: "長野ビッグハット", date: "11/6・7", sale: "11:00〜", last: "2026-11-07", ticket: "2026-11-02", ticketLabel: "11/2(月) 20:00〜", area: "長野" },
  { city: "横浜", venue: "K-Arena Yokohama", date: "11/11・12", sale: "10:00〜", last: "2026-11-12", ticket: "2026-11-08", ticketLabel: "11/8(日) 20:00〜", area: "神奈川（11月）" },
  { city: "大阪", venue: "大阪城ホール", date: "11/18・19", sale: "12:00〜／13:00〜", last: "2026-11-19", ticket: "2026-11-13", ticketLabel: "11/13(金) 20:00〜", area: "大阪" },
  { city: "福岡", venue: "マリンメッセ福岡A館", date: "11/27・28", sale: "12:00〜／11:00〜", last: "2026-11-28", ticket: "2026-11-20", ticketLabel: "11/20(金) 20:00〜", area: "福岡" },
  { city: "宮城", venue: "セキスイハイムSA", date: "12/3・4", sale: "12:00〜／13:00〜", last: "2026-12-04", ticket: "2026-11-25", ticketLabel: "11/25(水) 20:00〜", area: "宮城" },
  { city: "愛知", venue: "ポートメッセなごや", date: "12/8・9", sale: "12:00〜／13:00〜", last: "2026-12-09", ticket: "2026-12-05", ticketLabel: "12/5(土) 20:00〜", area: "愛知" },
  { city: "横浜", venue: "K-Arena Yokohama", date: "12/16・17", sale: "10:00〜", last: "2026-12-17", ticket: "2026-12-11", ticketLabel: "12/11(金) 20:00〜", area: "神奈川（12月）" },
];

/** 日本時間で、公演最終日の終わり（翌日0時）・整理券の配布開始（20時） */
const endOfDayJst = (ymd: string) => new Date(`${ymd}T23:59:59.999+09:00`);
const ticketOpenJst = (ymd: string) => new Date(`${ymd}T20:00:00+09:00`);

/** 次の公演（まだ終わっていない最初の会場）と、次に配布される整理券。全公演が終われば -1 */
function tourStatus(now: Date) {
  const nextIndex = STOPS.findIndex((st) => now < endOfDayJst(st.last));
  const nextTicketIndex = STOPS.findIndex((st) => now < ticketOpenJst(st.ticket));
  return { nextIndex, nextTicketIndex };
}

/** もちのひとこと（次の公演と整理券の状況に合わせて変える） */
function nextTicketMessage(now: Date): string {
  const { nextIndex, nextTicketIndex } = tourStatus(now);
  if (nextIndex === -1) return "国内ツアーはすべて終わったよ。ツアーグッズはツアー終了後にオンラインストアで販売予定だから、公式の発表を待とう！";
  const next = STOPS[nextIndex];
  if (nextTicketIndex === nextIndex) {
    return `次は${next.city}公演（${next.date}）。整理券は${next.ticketLabel}に配布だよ。スマホのリマインダーに「20時 整理券」って入れておこう！`;
  }
  const after = nextTicketIndex === -1 ? "" : `その次の${STOPS[nextTicketIndex].city}公演の整理券は${STOPS[nextTicketIndex].ticketLabel}だよ。`;
  return `次は${next.city}公演（${next.date}）。整理券はもう配布済みだから、取れなかった人は整理券の時間帯が終わったあとの販売や、開場後・終演後の販売を狙おう。${after}`;
}

/** 自作の図：ツアーの流れ（会場・日程・物販開始時刻） */
function TourRoute() {
  const { nextIndex } = tourStatus(new Date());
  const stops = STOPS.map((st, i) => ({
    ...st,
    done: nextIndex === -1 || i < nextIndex,
    next: i === nextIndex,
    final: i === STOPS.length - 1 && i !== nextIndex && nextIndex !== -1,
  }));
  return (
    <svg viewBox="0 0 360 392" role="img" aria-labelledby="route-title route-desc">
      <title id="route-title">米津玄師 2026 TOUR / GHOST の国内ツアーの流れ</title>
      <desc id="route-desc">
        長野（11/6・7）、横浜（11/11・12）、大阪（11/18・19）、福岡（11/27・28）、宮城（12/3・4）、愛知（12/8・9）、横浜（12/16・17）の順に回る。物販の開始時刻は会場と日によって10時から13時。
      </desc>
      <line x1="40" y1="30" x2="40" y2="366" stroke="#ddd2ff" strokeWidth="4" strokeDasharray="2 8" strokeLinecap="round" />
      {stops.map((st, i) => {
        const y = 30 + i * 56;
        const fill = st.done ? "#f4f2f8" : st.next ? "#ffe4f0" : st.final ? "#efe9ff" : "#fff";
        return (
          <g key={st.date}>
            <circle cx="40" cy={y} r="15" fill={st.done ? "#cfc8e4" : st.next ? "#be185d" : "#7c4dff"} />
            <text x="40" y={y + 4} fontSize="11" fill="#fff" fontWeight="900" textAnchor="middle">
              {i + 1}
            </text>
            <rect x="64" y={y - 22} width="288" height="44" rx="12" fill={fill} stroke={st.next ? "#be185d" : "#ebe6f6"} strokeWidth={st.next ? 2 : 1} />
            <text x="76" y={y - 3} fontSize="13" fontWeight="900" fill="#1b1430">
              {st.city}
              <tspan dx="6" fontSize="11" fontWeight="700" fill="#625b7c">
                {st.venue}
              </tspan>
            </text>
            <text x="76" y={y + 14} fontSize="11" fill="#5a2fd2" fontWeight="800">
              {st.date}
              <tspan dx="8" fill="#3e3756" fontWeight="400">
                物販 {st.sale}
              </tspan>
            </text>
            {(st.done || st.next || st.final) && (
              <text x="342" y={y - 3} fontSize="10.5" fontWeight="900" textAnchor="end" fill={st.done ? "#625b7c" : st.next ? "#be185d" : "#5a2fd2"}>
                {st.done ? "終了" : st.next ? "次はここ" : "FINAL"}
              </text>
            )}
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
      heading={
        <>
          米津玄師「GHOST」ツアーグッズ
          <mark>全20アイテム</mark>と物販攻略
        </>
      }
      heroLead="価格の一覧、予算のモデルコース、アプリ整理券の配布日、会場受け取り、支払い方法まで。公式の発表をもとに、物販の前に知っておきたいことを1ページにまとめました。"
      stickers={["🎤 ライブ物販", "👻 GHOST", "🧾 価格一覧つき", "📅 11/6〜12/17"]}
      unofficialNote="この記事は、公式サイトの発表をもとにToolBoxJP編集部がまとめた非公式のガイドです。米津玄師さん・REISSUE RECORDSとは関係ありません。販売時間や在庫は変わることがあるので、出かける前に必ず公式の最新情報を確認してください（2026年11月29日更新）。"
    >
      <p>
        11月6日・7日の長野ビッグハット公演で幕を開けた「米津玄師 2026 TOUR / GHOST」。全国6都市14公演のアリーナツアーは福岡までの8公演を終え、<strong>残りは宮城（12/3・4）・愛知（12/8・9）・横浜（12/16・17）</strong>です。国内公演のあとは、12月26日からアジア・北米・ヨーロッパの11都市を回るワールドツアーも控えています。
      </p>
      <p>
        今回のツアーグッズは、米津さん描き下ろしのビジュアルを使ったアパレルから、リイシューねこちゃん・とんがりくん・ティースくんのキャラクターグッズ、ガチャガチャまで<span className={s.hl}>全20アイテム</span>。公式のグッズページには価格・購入制限・支払い方法が細かく載っていますが、情報量が多いので、物販の前に押さえておきたいところを整理しました。
      </p>

      <Stats
        items={[
          { num: <>20<small>アイテム</small></>, label: "ツアーグッズの種類（色違いを除く）" },
          { num: <>3<small>点まで</small></>, label: "1アイテムあたり1人の購入上限" },
          { num: yen(TOTAL_ONE_EACH), label: "全アイテムを1点ずつ買った場合" },
          { num: <>14<small>公演</small></>, label: "国内6都市（11/6〜12/17）" },
        ]}
      />

      <Tldr
        items={[
          <>会場物販はチケットがなくても買える。混雑する時間帯は、公式アプリ「米津玄師 STORE」の整理券で案内</>,
          <>神奈川公演だけ、事前決済の「会場受け取り」あり（受け取り場所は横浜ランドマークホール）</>,
          <>1アイテム1人3点まで。ツアーグッズ1万円以上でショッピングバッグの先着プレゼントあり</>,
          <>会場で買えなかった人は公式 ONLINE STORE の受注生産へ（1次は 12/4 23:59 まで・2次は 12/20 まで）</>,
        ]}
      />

      <Toc items={TOC} />

      <H2 id="lineup" num={1}>
        グッズ全20アイテムと価格
      </H2>
      <p>
        公式のグッズページに載っているラインナップを、種類ごとに並べ直しました。価格は公式ページの表記どおりです。サイズ展開は、公式ページやアプリで確認してください。
      </p>
      <div className={s.tableWrap} role="region" aria-label="GHOST ツアーグッズの一覧（横にスクロールできます）" tabIndex={0}>
        <table className={s.table}>
          <caption>米津玄師 2026 TOUR / GHOST ツアーグッズ一覧</caption>
          <thead>
            <tr>
              <th scope="col">アイテム</th>
              <th scope="col">カラー</th>
              <th scope="col" className={s.price}>
                価格
              </th>
            </tr>
          </thead>
          <tbody>
            {GROUPS.map((g) => (
              <Fragment key={g.title}>
                <tr className={s.group}>
                  <th scope="rowgroup" colSpan={3}>
                    {g.title}
                  </th>
                </tr>
                {g.items.map((it) => (
                  <tr key={it.name}>
                    <th scope="row">{it.name}</th>
                    <td>{it.color ?? "—"}</td>
                    <td className={s.price}>
                      {yen(it.price)}
                      {it.note && `／${it.note}`}
                    </td>
                  </tr>
                ))}
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>
      <p className={s.tableNote}>出典：REISSUE RECORDS「GOODS / GHOST」。色違いは「各」同じ価格です。</p>

      <Card kind="memo" label="ショッピングバッグのプレゼント">
        <p>
          ツアーグッズを<strong>1万円以上</strong>買った人には、NAVYのショッピングバッグを1人1枚、先着でプレゼント（なくなり次第終了）。ガチャガチャとCDは金額の対象外で、会計を分けて何枚ももらうことはできません。
        </p>
      </Card>

      <Bubble>
        キャラクターものは色違いが3色ずつ。全色そろえると、チャームは{yen(2800 * 3)}、キーリングは{yen(2200 * 3)}だよ。「推し色はどれ？」を先に決めておくと、レジで迷わないよ。
      </Bubble>

      <H2 id="budget" num={2}>
        予算はいくら？3つのモデルコース
      </H2>
      <p>
        全アイテムを1点ずつ買うと<strong>{yen(TOTAL_ONE_EACH)}</strong>。さすがに全部は…という人のために、公式の価格で組んだモデルコースを3つ用意しました。どれもショッピングバッグの条件（ガチャを除いて1万円以上）を満たしています。
      </p>
      <div className={s.plans}>
        <div className={s.plan}>
          <span className={s.planName}>🧸 キャラ小物コース</span>
          <span className={s.planTotal}>{yen(10000)}</span>
          <ul>
            <li>タオル {yen(2500)}</li>
            <li>ねこちゃんチャーム {yen(2800)}</li>
            <li>とんがりくんキーリング {yen(2200)}</li>
            <li>キーポーチ {yen(1800)}</li>
            <li>ぷっくりシール {yen(700)}</li>
          </ul>
        </div>
        <div className={s.plan}>
          <span className={s.planName}>👕 Tシャツで参戦コース</span>
          <span className={s.planTotal}>{yen(10100)}</span>
          <ul>
            <li>IRIS OUT - T {yen(5500)}</li>
            <li>タオル {yen(2500)}</li>
            <li>コード ブレスレット {yen(1400)}</li>
            <li>ぷっくりシール {yen(700)}</li>
          </ul>
        </div>
        <div className={s.plan}>
          <span className={s.planName}>🧥 冬の遠征ガチ装備コース</span>
          <span className={s.planTotal}>{yen(30500)}</span>
          <ul>
            <li>GHOST ジャケット {yen(15000)}</li>
            <li>GHOST ストール {yen(6500)}</li>
            <li>GHOST グローブ {yen(6500)}</li>
            <li>GHOST タオル {yen(2500)}</li>
          </ul>
        </div>
      </div>
      <p>
        ここにガチャガチャを足すなら、1回{yen(700)}×回数ぶんを別に考えておきましょう（1回の並びで6回まで）。
      </p>

      <H2 id="ways" num={3}>
        買い方は3通り（当日・会場受け取り・オンライン）
      </H2>
      <h3>① 公演当日に会場で買う</h3>
      <p>
        いちばん基本の買い方です。各会場の外テントなどで販売され、<strong>公演チケットがない人も買えます</strong>。開場後・終演後も販売があります。販売開始からしばらくの混雑する時間帯は、公式アプリ「米津玄師 STORE」の<strong>整理券</strong>で案内される仕組みです。
      </p>
      <p>
        このアプリは、欲しい商品を前もってリストにしておけるグッズオーダーアプリで、整理券の取得にも使います。公式は混雑緩和のためにインストールへの協力を呼びかけているので、行く人は早めに入れておきましょう。
      </p>
      <h3>② 会場受け取り（神奈川公演だけ）</h3>
      <p>
        K-Arena Yokohamaの公演に合わせて、事前に決済して受け取るだけの「会場受け取り」があります。受け取り場所は<strong>横浜ランドマークホール</strong>で、ライブ会場のK-Arena Yokohamaからは徒歩20分以上かかります。ライブ会場ではないので注意しましょう。
      </p>
      <div className={s.tableWrap} role="region" aria-label="会場受け取りの予約期間と受取日" tabIndex={0}>
        <table className={s.table}>
          <thead>
            <tr>
              <th scope="col">公演</th>
              <th scope="col">予約期間</th>
              <th scope="col">受け取りできる日時</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">神奈川 11月</th>
              <td>11/3(火祝) 20:00〜11/5(木) 20:00（受付終了）</td>
              <td>11/10(火) 12:00〜21:00 / 11/11(水) 10:00〜21:00 / 11/12(木) 10:00〜18:00</td>
            </tr>
            <tr>
              <th scope="row">神奈川 12月</th>
              <td>
                <strong>12/7(月) 20:00〜12/10(木) 20:00</strong>
              </td>
              <td>12/15(火) 12:00〜21:00 / 12/16(水) 10:00〜21:00 / 12/17(木) 10:00〜18:00</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className={s.tableNote}>商品数と受け取り枠には限りがあります。売り切れ・枠終了のときは、ライブ会場での当日購入になります。</p>
      <Card kind="caution">
        <p>
          会場受け取りは、決済が終わったあとの<strong>キャンセル・サイズ変更・交換ができません</strong>。サイズはよく確かめてから決済しましょう。支払いはアプリに登録したクレジットカード・PayPay・paidyで、銀行振込とコンビニ払いは使えません。
        </p>
      </Card>
      <h3>③ オンラインで買う（受注生産・ツアー事後通販）</h3>
      <p>
        会場で売り切れが相次いだことを受けて、公式 ONLINE STORE で<strong>受注生産</strong>が始まっています。会場に行けない人や、売り切れで買えなかった人はこちらを使えます。
      </p>
      <div className={s.tableWrap} role="region" aria-label="オンラインでの販売" tabIndex={0}>
        <table className={s.table}>
          <tbody>
            <tr>
              <th scope="row">1次受注</th>
              <td>
                <strong>11/26(木) 12:00〜12/4(金) 23:59</strong>（2027年1月下旬から順次発送）
              </td>
            </tr>
            <tr>
              <th scope="row">2次受注</th>
              <td>12/5(土) 0:00〜12/20(日) 23:59（2027年2月下旬から順次発送）</td>
            </tr>
            <tr>
              <th scope="row">ツアー事後通販</th>
              <td>12/24(木) 19:00〜。在庫販売で、なくなり次第終了（受注生産より早く届く）</td>
            </tr>
          </tbody>
        </table>
      </div>

      <ArticleAd />

      <H2 id="schedule" num={4}>
        会場別の物販時間と、アプリ整理券の配布日
      </H2>
      <p>
        ツアーは長野から横浜・大阪・福岡・宮城・名古屋と回り、最後にもう一度横浜に戻ってきます。
      </p>
      <Figure caption="編集部作成。日程と物販の開始時刻は公式サイトの発表によります（2日間で時刻が違う会場は「1日目／2日目」の順）。">
        <TourRoute />
      </Figure>
      <p className={s.tableNote}>
        会場ごとのアクセス・帰り方：<Link href="/blog/k-arena-yokohama-guide">Kアリーナ横浜</Link>／<Link href="/blog/osaka-jo-hall-guide">大阪城ホール</Link>／<Link href="/blog/marine-messe-fukuoka-guide">マリンメッセ福岡</Link>／<Link href="/blog/sekisui-heim-super-arena-guide">セキスイハイムスーパーアリーナ</Link>／<Link href="/blog/port-messe-nagoya-guide">ポートメッセなごや</Link>
      </p>
      <p>
        販売開始時刻と、整理券で案内される時間帯は会場ごとに違います。横浜は10時から、大阪・福岡・宮城・名古屋の平日は昼からなど、かなり差があるので、自分の公演の行を確認しておきましょう。
      </p>
      <div className={s.tableWrap} role="region" aria-label="会場別の物販時間（横にスクロールできます）" tabIndex={0}>
        <table className={s.table} style={{ minWidth: 640 }}>
          <caption>会場別の物販開始時刻（カッコ内は整理券で案内される時間帯）</caption>
          <thead>
            <tr>
              <th scope="col">会場</th>
              <th scope="col">1日目</th>
              <th scope="col">2日目</th>
              <th scope="col">販売場所</th>
            </tr>
          </thead>
          <tbody>
            {SALES.map((r) => (
              <tr key={r.venue}>
                <th scope="row">{r.venue}</th>
                <td>{r.day1}</td>
                <td>{r.day2}</td>
                <td>{r.place}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className={s.tableNote}>販売開始時刻は状況によって前後することがあります。スマホでは表を横にスクロールできます。</p>

      <p>アプリの整理券は、各会場の公演の数日前の<strong>20:00から</strong>配布されます。</p>
      <Timeline
        items={STOPS.map((st, i) => {
          const { nextTicketIndex } = tourStatus(new Date());
          const past = nextTicketIndex === -1 || i < nextTicketIndex;
          return { date: st.ticketLabel, text: `${st.area}公演の整理券${past ? "（配布済み）" : ""}`, hot: i === nextTicketIndex };
        })}
      />
      <Bubble>{nextTicketMessage(new Date())}</Bubble>

      <H2 id="nagano" num={5}>
        長野公演の様子と、前回ツアーから分かること
      </H2>
      <p>
        11月6日・7日の長野公演では、さっそく物販に多くの人が集まりました。SNSや知恵袋に投稿された体験談から、これから行く人に役立ちそうなことをまとめます（個人の体験談で、公式の在庫情報ではありません）。
      </p>
      <FanVoices
        title="長野公演の物販についての声（まとめ）"
        items={[
          { text: "売り切れのお知らせが次々に出て、2日目はさらに減るのが早かったという声が多い。「横浜は早めの整理券を取りたい」という投稿も", from: "長野公演に行ったファンの投稿より（11/6〜11/7）" },
          { text: "整理券は11時台の枠でも「自分の番まで在庫が残るか不安」という声。整理券の順番は配布の取り方で決まる", from: "ファンの投稿より" },
          { text: "物販だけで来た人も多く、駅との行き来で長く歩いたという投稿も。ガチャのコイン交換所やレジのスタッフの対応が丁寧だったという声も", from: "ファンの投稿より" },
          { text: "横浜公演の会場受け取り（11/3〜11/5に予約）では、ボルゾイ スウェットが選べなかったという報告", from: "Yahoo!知恵袋の投稿より" },
        ]}
      />
      <h3>前回ツアー「JUNK」（2025年）の物販から分かること</h3>
      <p>2025年1〜2月のドームツアー「JUNK」でも、同じアプリ「米津玄師 STORE」の整理券方式でした。当時の体験談には、今回にも当てはまりそうなヒントがあります。</p>
      <ul>
        <li>
          <strong>整理券は先着順。</strong>配布開始の20:00ちょうどに操作するのが基本。直前にキャンセルが出て枠が空くこともあり、何度か見直して取れたという人もいました。
        </li>
        <li>
          <strong>整理券がなくても、整理券の時間帯が終わったあとに並べば買える。</strong>ただし人気の商品は昼過ぎに売り切れていた、という体験談があります。
        </li>
        <li>
          <strong>タオルやリストバンドのような小物は売り切れにくい</strong>という声があります（今回のツアーのラインナップでも同じとは限りません）。
        </li>
        <li>
          <strong>ツアー後の通販</strong>は、前回はワールドツアーのあとしばらくしてから始まったという声があります（今回の時期は未発表）。
        </li>
      </ul>
      <Card kind="point" label="これから行く人へ">
        <p>
          「絶対に欲しいアパレル」がある人は、整理券を取って早めの枠で並ぶのがいちばん確実です。小物中心なら、整理券の時間帯が終わったあとや、開場後・終演後の販売でも間に合う可能性があります。どちらにしても、当日の朝に公式SNSで売り切れのお知らせを確認してから出かけましょう。
        </p>
      </Card>

      <H2 id="rules" num={6}>
        購入制限・支払い方法・ガチャのルール
      </H2>
      <h3>購入制限</h3>
      <ul>
        <li>
          <strong>1アイテムにつき1人3点まで。</strong>サイズ展開のある商品は、全サイズの合計で3点までです。
        </li>
        <li>ショッピングバッグは1人1枚まで（ツアーグッズ1万円以上・先着）。</li>
      </ul>
      <h3>支払い方法（会場販売）</h3>
      <div className={s.tableWrap} role="region" aria-label="会場販売で使える支払い方法" tabIndex={0}>
        <table className={s.table}>
          <tbody>
            <tr>
              <th scope="row">現金</th>
              <td>使える</td>
            </tr>
            <tr>
              <th scope="row">クレジットカード</th>
              <td>アプリに事前登録し、現地で決済</td>
            </tr>
            <tr>
              <th scope="row">電子マネー</th>
              <td>iD、QUICPay、交通系IC各種</td>
            </tr>
            <tr>
              <th scope="row">QRコード決済</th>
              <td>PayPay、楽天ペイ、au PAY、d払い、WeChat Pay、Alipay</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className={s.tableNote}>クレジットカードは「アプリで事前登録」が前提です。当日あわてないよう、前日までに登録しておきましょう。</p>
      <h3>ガチャガチャ「リイシューオールスターズ / CANDY COLOR」</h3>
      <ul>
        <li>先にコイン交換所で専用コインに交換してから、ガチャの列に並びます。</li>
        <li>
          <strong>1回の並びにつき6回まで</strong>（専用コインの交換も6枚まで）。
        </li>
        <li>専用コインは<strong>当日のみ有効</strong>。余らせないように回数を決めてから交換しましょう。</li>
        <li>支払いは現金、クレジットカード、PayPay、交通系IC（PiTaPaを除く）。</li>
      </ul>

      <H2 id="day" num={7}>
        当日の動き方と、12月の寒さ対策
      </H2>
      <p>公式の情報をもとに、当日の流れを組み立てるとこんな感じです。</p>
      <ol>
        <li>
          <strong>前日まで：</strong>アプリ「米津玄師 STORE」で欲しい商品をリスト化し、クレジットカードを登録。整理券の配布日（20:00〜）に整理券を取る。
        </li>
        <li>
          <strong>当日の朝：</strong>公式SNSで販売時間の変更や売り切れのお知らせがないかチェック。
        </li>
        <li>
          <strong>整理券の時間帯：</strong>指定された時間に販売場所へ。整理券の時間帯が終わったあとや、開場後・終演後にも販売があります。
        </li>
        <li>
          <strong>買ったら：</strong>荷物をまとめてからライブ会場へ。会場によってはロッカーの数や大きさに限りがあるので、大きなアパレルを買う予定の人は折りたためるバッグがあると安心です。
        </li>
      </ol>
      <Card kind="point" label="残り3会場の販売場所">
        <p>
          宮城はサブアリーナ、愛知はポートメッセなごや第3展示館と屋内ですが、待機列は外にできることがあります。12月の横浜は再び「外テント」。海沿いで風が強いので、カイロ・手袋・温かい飲み物があると並ぶのがずっと楽です。GHOST グローブとストールは、実用面でもいちばん頼れるグッズかもしれません。
        </p>
      </Card>
      <Card kind="caution" label="会場でのルール（公式チケットサイトより）">
        <ul>
          <li>入場時は全員が本人確認。公的身分証明書（コピー不可）を必ず持っていく。</li>
          <li>客席内での撮影・録音・録画は、入場時から退場時まで一切禁止。</li>
          <li>ステージや客席が写った写真・動画をSNSに載せるのも禁止。</li>
          <li>会場周辺で長時間とどまらない。近隣への配慮を。</li>
        </ul>
      </Card>
      <p>
        遠征する人の持ち物は「
        <Link href="/blog/live-ensei-checklist">ライブ遠征の持ち物チェックリスト</Link>
        」に、横浜公演に行く人は「
        <Link href="/blog/k-arena-yokohama-guide">Kアリーナ横浜ガイド</Link>
        」にまとめています。大阪公演に行く人は「
        <Link href="/blog/osaka-jo-hall-guide">大阪城ホール完全ガイド</Link>
        」もどうぞ。
      </p>
      <Card kind="memo" label="横浜公演の寄り道に">
        <p>
          Kアリーナ横浜から歩いて行ける紀伊國屋書店 横浜店で、ブックフェア「米津玄師と文学2026」が開催中です（11/8〜12/24）。米津さんがインタビューなどで触れた本が並んでいます（音楽ナタリーの報道より）。
        </p>
      </Card>

      <H2 id="after" num={8}>
        買ったあとにやっておきたいこと
      </H2>
      <p>
        ツアーは12月まで続き、複数公演に入る人や、友達の分をまとめて買う人も多いはず。「どれをもう買ったか」「ガチャで何が出たか」は、その日のうちにメモしておくのがおすすめです。ツアー後の通販が始まったときに、買い足すものをすぐ判断できます。
      </p>
      <Bubble>
        ガチャは何が出たかを残しておくと、ダブりを交換に出すときに便利だよ。写真つきだとさらに分かりやすい！
      </Bubble>

      <MochicoListCard
        href="https://www.toolboxjp.com/mochico/s/GbM-K6gxn2r--yL4zupShjI6v74V6pEtozHoSR7P8fk"
        tour="米津玄師「GHOST」"
        goodsCount={20}
        note="ツアーのグッズを Mochico のリストで公開中。買ったものをチェックしておけば、ツアー後の通販で買い足すものがすぐ分かります。"
      />
      <MochicoNudge title="買ったグッズを、写真つきの一覧にしておくなら">
        <p>
          「Mochico（モチコ）」は、ライブやイベントごとにグッズを写真つきで一覧にして、持っているものをタップで記録できるアプリです。ガチャのようなランダムグッズは絵柄ごとに個数を記録でき、リストはリンクで友達と共有できます。
        </p>
      </MochicoNudge>

      <H2 id="links" num={9}>
        公式情報へのリンク
      </H2>
      <p>グッズの写真やサイズ、最新のお知らせは公式で確認できます。</p>
      <OfficialLinks
        items={[
          { href: "https://reissuerecords.net/goods/", title: "GOODS / GHOST（公式グッズページ）", icon: "👕" },
          { href: "https://reissuerecords.net/2026/07/03/2026-tour-ghost/", title: "米津玄師 2026 TOUR / GHOST（公演情報）", icon: "👻" },
          { href: "https://ticket.kenshiyonezu.jp/tour/2026", title: "KENSHI YONEZU TICKET（公式リセール）", icon: "🎫" },
          { href: "https://shop.kenshiyonezu.jp/", title: "米津玄師 ONLINE STORE", icon: "🛍️" },
        ]}
      />

      <Sources
        items={[
          { href: "https://reissuerecords.net/goods/", label: "REISSUE RECORDS「GOODS / GHOST」（価格・販売時間・整理券・会場受け取り・支払い方法・購入制限）" },
          { href: "https://reissuerecords.net/2026/07/03/2026-tour-ghost/", label: "REISSUE RECORDS「米津玄師 2026 TOUR / GHOST」（公演日程）" },
          { href: "https://ticket.kenshiyonezu.jp/pages/2026_ticketcaution", label: "KENSHI YONEZU TICKET「注意事項」（本人確認・撮影禁止など）" },
          { href: "https://natalie.mu/music/news/696163", label: "音楽ナタリー「米津玄師ツアー『GHOST』グッズ リイシューねこちゃん、とんがりくん、ティースくんが大集合」" },
          { href: "https://www.thefirsttimes.jp/news/0000910204/", label: "THE FIRST TIMES「『米津玄師 2026 TOUR / GHOST』グッズビジュアル公開」" },
          { href: "https://www.thefirsttimes.jp/news/0000900081/", label: "THE FIRST TIMES「米津玄師、自身最大規模のワールドツアー『GHOST』開催決定」" },
          { href: "https://news.yahoo.co.jp/articles/9df15bb56b74aff470e7dbb2fb2381a32aafde6e", label: "音楽ナタリー「ブックフェア『米津玄師と文学』紀伊國屋書店横浜店で」" },
          { href: "https://search.yahoo.co.jp/realtime/search?p=%E7%B1%B3%E6%B4%A5%20%E7%89%A9%E8%B2%A9%20%E9%95%B7%E9%87%8E", label: "Yahoo!リアルタイム検索「米津 物販 長野」（長野公演の物販についての投稿）" },
          { href: "https://detail.chiebukuro.yahoo.co.jp/qa/question_detail/q10332502760", label: "Yahoo!知恵袋「米津玄師さんの2026TOUR_GHOSTのグッズについて」" },
          { href: "https://note.com/torii_katou/n/n2daca7555c56", label: "note「米津玄師ライブレポ『2025 TOUR / JUNK』宮城 開演前まで」（前回ツアーの整理券・物販）" },
          { href: "https://haru-smile.blog/%E3%80%90%E3%83%A9%E3%82%A4%E3%83%96%E3%80%91%E7%B1%B3%E6%B4%A5%E7%8E%84%E5%B8%AB2025tour%E3%80%80junk%E3%80%80%E3%82%B0%E3%83%83%E3%82%BA%E8%B2%A9%E5%A3%B2%E3%81%AB%E3%81%A4/", label: "ブログ「米津玄師2025TOUR JUNK グッズ販売について」（前回ツアーの物販の体験談）" },
        ]}
      />
    </OshiArticleLayout>
  );
}
