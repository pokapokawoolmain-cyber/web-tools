import Link from "next/link";
import { Fragment } from "react";
import { getBlogPost } from "@/data/blog-posts";
import { clusterLanguages } from "@/lib/overseas/alternates";
import { mochicoArticleMeta } from "../_components/mochico/meta";
import { GoodsBudget } from "../_components/oshi/LiveWidgets";
import { withUtm } from "../_components/oshi/utm";
import { getTemplate } from "@/lib/mochico/templates";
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
/** 記事の導線はテンプレートページ（ログインなしで一覧と合計を見て、そのまま自分のリストを作れる） */
const TEMPLATE_HREF = "/mochico/templates/yonezu-ghost-2026";
const BUDGET_ITEMS = getTemplate("yonezu-ghost-2026")!.items.map(({ name, price, random }) => ({ name, price, random }));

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
  "米津玄師 GHOST 受注生産",
  "米津玄師 グッズ 通販",
  "米津玄師 GHOST 事後通販",
  "米津玄師 物販 何時から",
  "米津玄師 グッズ 販売時間",
  "米津玄師 ライブ ガチャ",
], clusterLanguages("yonezu-ghost"));

const TOC: TocItem[] = [
  { id: "lineup", label: "グッズ全21アイテムと価格" },
  { id: "budget", label: "予算はいくら？3つのモデルコース" },
  { id: "ways", label: "買い方：事後通販（12/24 19時〜）／受注生産・会場販売は終了" },
  { id: "schedule", label: "記録：会場別の物販時間と整理券の配布日" },
  { id: "nagano", label: "会場物販の様子と、通販で買う人へ" },
  { id: "rules", label: "購入制限・支払い方法・ガチャのルール" },
  { id: "day", label: "通販で買う前に決めておくこと" },
  { id: "after", label: "買ったあとにやっておきたいこと" },
  { id: "world", label: "ワールドツアー（12/26 台北〜2/28 アムステルダム）" },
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
      { name: "GHOST WORLD TOUR TEE", color: "BLACK", price: 5500, note: "12/24〜通販で数量限定" },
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
  { venue: "ポートメッセなごや", day1: "12/8(火) 12:00〜（整理券 〜15:00）", day2: "12/9(水) 13:00〜（整理券 〜15:00）", place: "第1展示館 ホールD（ライブと同じ建物）" },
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
  if (nextIndex === -1) return "国内ツアーはすべて終わったよ。受注生産も12/20で締め切り。これから買えるのは12/24(木) 19:00からの事後通販（在庫販売）だよ！";
  const next = STOPS[nextIndex];
  if (nextTicketIndex === nextIndex) {
    return `次は${next.city}公演（${next.date}）。整理券は${next.ticketLabel}に配布だよ。スマホのリマインダーに「20時 整理券」って入れておこう！`;
  }
  const after = nextTicketIndex === -1 ? "" : `その次の${STOPS[nextTicketIndex].city}公演の整理券は${STOPS[nextTicketIndex].ticketLabel}だよ。`;
  return `次は${next.city}公演（${next.date}）。整理券はもう配布済みだから、取れなかった人は整理券の時間帯が終わったあとの販売や、開場後・終演後の販売を狙おう。${after}`;
}

// 公式ONLINE STOREの受注生産と事後通販（公式のお知らせ 2026-11-26 で確認：2026-11-27）
const ONLINE = [
  { key: "first", label: "1次受注", period: "11/26(木) 12:00〜12/4(金) 23:59", ship: "2027年1月下旬から順次発送", end: "2026-12-04T23:59:59+09:00" },
  { key: "second", label: "2次受注", period: "12/5(土) 0:00〜12/20(日) 23:59", ship: "2027年2月下旬から順次発送", end: "2026-12-20T23:59:59+09:00" },
  { key: "stock", label: "ツアー事後通販（在庫販売）", period: "12/24(木) 19:00〜 なくなり次第終了", ship: "12月下旬から順次発送", end: null },
] as const;

/** もちのひとこと（通販の受付状況に合わせて変える） */
function onlineMessage(now: Date): string {
  if (now <= new Date(ONLINE[0].end)) return "オンラインの受注生産（1次）は12/4(金) 23:59まで。会場で買えなかったものは、ここで注文できるよ。届くのは1月下旬からだから、ライブ当日に使いたいものは会場で買おう！";
  if (now <= new Date(ONLINE[1].end)) return "受注生産の1次は締め切ったけど、2次受注を12/20(日) 23:59まで受付中だよ。届くのは2月下旬から。早く欲しい人は12/24(木) 19:00からの事後通販（在庫販売）もチェック！";
  if (now < new Date("2026-12-24T19:00:00+09:00")) return "受注生産は締め切ったよ。次は12/24(木) 19:00からの事後通販（在庫販売）。なくなり次第終了で、全商品があるわけではないから、欲しいものを先に決めておこう！";
  return "12/24(木) 19:00から事後通販（在庫販売）が始まったよ。なくなり次第終了なので、公式ONLINE STOREで在庫を確認してね。";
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
  const now = new Date();
  return (
    <OshiArticleLayout
      post={post}
      heading={
        <>
          米津玄師「GHOST」ツアーグッズ
          <mark>全21アイテム</mark>と物販攻略
        </>
      }
      heroLead="国内公演は終了し、受注生産も12/20で締め切られました。これから買えるのは12/24(木) 19:00からの公式ONLINE STOREの事後通販（在庫限り）です。12/26 からのワールドツアーの日程も追記しました。全21アイテム（12/22発表の「GHOST WORLD TOUR TEE」を含む）の価格、購入制限、送料、受注と事後通販の違いを公式の発表をもとにまとめました。"
      stickers={["ライブ物販", "GHOST", "価格一覧つき", "事後通販 販売中"]}
      unofficialNote="この記事は、公式サイトの発表をもとにToolBoxJP編集部がまとめた非公式のガイドです。米津玄師さん・REISSUE RECORDSとは関係ありません。販売時間や在庫は変わることがあるので、出かける前に必ず公式の最新情報を確認してください（2026年12月19日更新）。"
    >
      <p>
        11月6日・7日の長野ビッグハット公演で幕を開けた「米津玄師 2026 TOUR / GHOST」。全国6都市14公演のアリーナツアーは、12/17(木)の横浜・K-Arena Yokohama 公演で<strong>国内公演をすべて終えました</strong>。会場物販と会場受け取りも終わり、ここからグッズを買えるのは公式ONLINE STOREだけです。<strong>受注生産（2次）は12/20(日) 23:59で締め切り</strong>、そのあとは<strong>12/24(木) 19:00から事後通販（在庫販売）</strong>が始まります。12月26日からは、アジア・北米・ヨーロッパの11都市を回るワールドツアーも控えています。
      </p>
      <p>
        今回のツアーグッズは、米津さん描き下ろしのビジュアルを使ったアパレルから、リイシューねこちゃん・とんがりくん・ティースくんのキャラクターグッズ、ガチャガチャまで<span className={s.hl}>全21アイテム</span>（12/22にワールドツアー会場で売る「GHOST WORLD TOUR TEE」が加わりました）。公式のグッズページには価格・購入制限・支払い方法が細かく載っていますが、情報量が多いので、通販で注文する前に押さえておきたいところを整理しました。
      </p>

      <Stats
        items={[
          { num: <>{BUDGET_ITEMS.length}<small>アイテム</small></>, label: "ツアーグッズの種類（色違いを除く）" },
          { num: <>3<small>点まで</small></>, label: "1アイテムあたり1人の購入上限" },
          { num: yen(TOTAL_ONE_EACH), label: "全アイテムを1点ずつ買った場合" },
          { num: <>14<small>公演</small></>, label: "国内6都市（11/6〜12/17）" },
        ]}
      />

      <Tldr
        items={[
          <>受注生産は1次・2次とも締め切られました（2次は12/20(日) 23:59まで）</>,
          <>
            <strong>12/24(木) 19:00から事後通販（在庫販売）</strong>。受注生産より早く届くが、なくなり次第終了で全商品があるとは限らない
          </>,
          <>1アイテム1人3点まで（ガチャは6点まで）。送料は1回の注文ごとに全国一律900円</>,
          <>国内公演（全14公演）は12/17の横浜で終了。会場物販・会場受け取りも終了しました</>,
          <>ワールドツアーは 12/26・27 の台北ドームから 2027/2/28 のアムステルダムまで、11都市15公演</>,
        ]}
      />

      <Toc items={TOC} />

      <H2 id="lineup" num={1}>
        グッズ全21アイテムと価格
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
      <p className={s.tableNote}>出典：REISSUE RECORDS「GOODS / GHOST」（2026年12月23日確認）。色違いは「各」同じ価格です。</p>

      <Card kind="memo" label="12/22発表：GHOST WORLD TOUR TEE">
        <p>
          ワールドツアーの会場で売る「<strong>GHOST WORLD TOUR TEE</strong>」（BLACK・{yen(5500)}・M／L／XL）が、<strong>12/24(木) 19:00から公式ONLINE STOREで数量限定</strong>で買えます（なくなり次第終了）。国内ツアーの会場では売られていなかった商品です。ワールドツアー会場のそのほかの商品は、公式に案内がないためこの記事では扱っていません。
        </p>
      </Card>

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
      <p>買うものにチェックを入れると、合計がすぐ分かります（ガチャは1回分で計算）。</p>
      <GoodsBudget items={BUDGET_ITEMS} listHref={TEMPLATE_HREF} campaign="yonezu-ghost-tour-goods" />

      <H2 id="ways" num={3}>
        買い方は4通り（当日・会場受け取り・受注生産・事後通販）
      </H2>
      <h3>① 公演当日に会場で買う（国内公演は終了）</h3>
      <p>
        <strong>12/17の横浜公演で終了しました。</strong>以下は記録です。各会場の外テントなどで販売され、<strong>公演チケットがない人も買えます</strong>。開場後・終演後も販売があります。販売開始からしばらくの混雑する時間帯は、公式アプリ「米津玄師 STORE」の<strong>整理券</strong>で案内される仕組みです。
      </p>
      <p>
        このアプリは、欲しい商品を前もってリストにしておけるグッズオーダーアプリで、整理券の取得にも使います。公式は混雑緩和のためにインストールへの協力を呼びかけているので、行く人は早めに入れておきましょう。
      </p>
      <h3>② 会場受け取り（神奈川公演だけ・終了）</h3>
      <p>
        <strong>12/17で終了しました。</strong>以下は記録です。K-Arena Yokohamaの公演に合わせて、事前に決済して受け取るだけの「会場受け取り」があります。受け取り場所は<strong>横浜ランドマークホール</strong>で、ライブ会場のK-Arena Yokohamaからは徒歩20分以上かかります。ライブ会場ではないので注意しましょう。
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
              <td>12/7(月) 20:00〜12/10(木) 20:00（受付終了）</td>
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
      <h3>③ 公式ONLINE STOREの受注生産で買う（11/26〜12/20）</h3>
      <p>
        11月26日から、公式ONLINE STOREで<strong>ツアーグッズすべてを対象にした受注生産</strong>が始まりました。注文を受けてから作るので、会場で売り切れていた商品も、遠くて会場に行けない人も注文できます。そのかわり、届くのは2027年1月下旬以降です。
      </p>
      <div className={s.tableWrap} role="region" aria-label="オンラインの受注生産と事後通販の日程" tabIndex={0}>
        <table className={s.table}>
          <thead>
            <tr>
              <th scope="col">販売</th>
              <th scope="col">受付期間</th>
              <th scope="col">届く時期</th>
            </tr>
          </thead>
          <tbody>
            {ONLINE.map((o) => (
              <tr key={o.key}>
                <th scope="row">
                  {o.label}
                  {o.end && now > new Date(o.end) ? "（受付終了）" : ""}
                </th>
                <td>{o.period}</td>
                <td>{o.ship}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className={s.tableNote}>出典：米津玄師 ONLINE STORE のお知らせ（2026年11月26日）。配送日時の指定はできません。</p>
      <ul>
        <li>
          <strong>購入制限：</strong>1人1アイテムにつき3点まで（サイズ違いも合計）。ガチャ「リイシューオールスターズ / CANDY COLOR」は6点までで、全8種からランダム（種類は選べません）。
        </li>
        <li>
          <strong>送料：</strong>1回の注文ごとに全国一律900円（税込）。注文を分けると、そのたびに送料がかかります。
        </li>
        <li>
          <strong>ショッピングバッグ：</strong>1回の注文が10,000円（税込・送料と手数料を除く）以上なら、先着で商品と一緒に届きます。
        </li>
      </ul>
      <Card kind="caution">
        <p>
          注文後の<strong>キャンセル・内容変更・返品・交換はできません</strong>。また、届く時期が違う商品を同じ注文に入れると、<strong>全部そろってから</strong>まとめて発送されます。1次と2次で分けて注文するときは、届く時期のずれも考えておきましょう。支払い方法と支払期限は、公式ONLINE STOREの「ご利用ガイド」で確認してください。
        </p>
      </Card>
      <h3>④ ツアー事後通販（在庫販売）で買う（12/24 19:00〜）</h3>
      <p>
        12月24日(木)19:00からは、会場販売で残った在庫を売る<strong>事後通販</strong>が始まります。受注生産と同じ商品ですが、在庫から送るので<strong>受注生産より早く届きます</strong>（12月下旬から順次発送、発送まで2〜4週間ほど）。ただし数量に限りがあり、全商品がそろうわけではありません。同じ日時から、12/22に発表された「GHOST WORLD TOUR TEE」（{yen(5500)}・M／L／XL）も数量限定で販売されます。在庫は注文を完了した時点で確保されるので、カートに入れただけでは安心できない点に注意しましょう。
      </p>
      <p>
        <strong>12/25(金) 朝の時点</strong>で公式ONLINE STOREの一覧を見ると、「在庫確認中」と表示されていたのは<strong>ボルゾイ スウェット</strong>だけでした。サイズごとの在庫は変わり続けるので、商品ページで確認してください。
      </p>
      <Bubble>{onlineMessage(now)}</Bubble>

      <ArticleAd />

      <H2 id="schedule" num={4}>
        会場別の物販時間と、アプリ整理券の配布日
      </H2>
      <p>
        ツアーは長野から横浜・大阪・福岡・宮城・名古屋と回り、12/17の横浜で国内公演を終えました。ここから下は、会場物販の記録として残しています。
      </p>
      <Figure caption="編集部作成。日程と物販の開始時刻は公式サイトの発表によります（2日間で時刻が違う会場は「1日目／2日目」の順）。">
        <TourRoute />
      </Figure>
      <p className={s.tableNote}>
        会場ごとのアクセス・帰り方：<Link href="/blog/k-arena-yokohama-guide">Kアリーナ横浜</Link>／<Link href="/blog/osaka-jo-hall-guide">大阪城ホール</Link>／<Link href="/blog/marine-messe-fukuoka-guide">マリンメッセ福岡</Link>／<Link href="/blog/sekisui-heim-super-arena-guide">セキスイハイムスーパーアリーナ</Link>／<Link href="/blog/port-messe-nagoya-guide">ポートメッセなごや</Link>
      </p>
      <p>
        販売開始時刻と、整理券で案内される時間帯は会場ごとに違い、横浜は10時から、大阪・福岡・宮城・名古屋の平日は昼からでした。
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

      <p>アプリの整理券は、各会場の公演の数日前の<strong>20:00から</strong>配布されていました。</p>
      <Timeline
        items={STOPS.map((st, i) => {
          const { nextTicketIndex } = tourStatus(new Date());
          const past = nextTicketIndex === -1 || i < nextTicketIndex;
          return { date: st.ticketLabel, text: `${st.area}公演の整理券${past ? "（配布済み）" : ""}`, hot: i === nextTicketIndex };
        })}
      />
      <Bubble>{nextTicketMessage(new Date())}</Bubble>

      <H2 id="nagano" num={5}>
        会場物販の様子と、通販で買う人へ
      </H2>
      <p>
        11月6日・7日の長野公演では、さっそく物販に多くの人が集まりました。SNSや知恵袋に投稿された体験談をまとめます（個人の体験談で、公式の在庫情報ではありません）。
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
          <strong>ツアー後の通販</strong>は、前回はワールドツアーのあとしばらくしてから始まったという声がありました。今回はツアー中の11月26日から受注生産が始まり（12/20で終了）、12月24日(木)19:00から事後通販が始まります。
        </li>
      </ul>
      <Card kind="memo" label="公式も「早い時間に品切れ」と発表">
        <p>
          公式ONLINE STOREのお知らせ（11/26）では、会場物販に想定を大きく上回る人が集まり、多くの商品が早い時間に品切れになったと説明されています。受注生産は 12/20(日) 23:59 で締め切られたので、会場で買えなかったものは <strong>12/24(木) 19:00 からの事後通販（在庫限り）</strong>で探すことになります。
        </p>
      </Card>
      <Card kind="point" label="会場で買えなかった人へ">
        <p>
          受注生産（全アイテム対象）は 12/20(日) 23:59 で締め切られました。これから買えるのは 12/24(木) 19:00 からの事後通販だけです。在庫限りで、すべての商品があるわけではありません。欲しいものを先に決めて、始まったらすぐ注文しましょう。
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
      <h3>支払い方法（会場販売・記録）</h3>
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
      <p>オンラインの受注生産では6点まで（全8種からランダム・種類は選べない）。会場でのルールは次のとおりでした。</p>
      <ul>
        <li>先にコイン交換所で専用コインに交換してから、ガチャの列に並びます。</li>
        <li>
          <strong>1回の並びにつき6回まで</strong>（専用コインの交換も6枚まで）。
        </li>
        <li>専用コインは<strong>当日のみ有効</strong>。余らせないように回数を決めてから交換しましょう。</li>
        <li>支払いは現金、クレジットカード、PayPay、交通系IC（PiTaPaを除く）。</li>
      </ul>

      <H2 id="day" num={7}>
        通販で買う前に決めておくこと
      </H2>
      <p>記事内の公式情報をもとに、通販で失敗しないための順番をまとめました。</p>
      <ol>
        <li>
          <strong>まとめて1回で注文：</strong>送料は1回の注文ごとに全国一律900円。分けると、そのたびに送料がかかります。
        </li>
        <li>
          <strong>サイズは注文前に確認：</strong>注文後のキャンセル・内容変更・返品・交換はできません。
        </li>
        <li>
          <strong>12/24(木) 19:00から：</strong>事後通販で注文する。在庫は注文を完了した時点で確保され、カートに入れただけでは確保されません。受注生産（12/20締切）はもう注文できません。
        </li>
      </ol>
      <p>
        これからほかのライブに遠征する人は「
        <Link href="/blog/live-ensei-checklist">ライブ遠征の持ち物チェックリスト</Link>
        」、Kアリーナ横浜の会場情報は「
        <Link href="/blog/k-arena-yokohama-guide">Kアリーナ横浜ガイド</Link>
        」にまとめています。
      </p>
      <Card kind="memo" label="横浜で12/24まで">
        <p>
          Kアリーナ横浜から歩いて行ける紀伊國屋書店 横浜店で、ブックフェア「米津玄師と文学2026」が開催中です（11/8〜12/24）。米津さんがインタビューなどで触れた本が並んでいます（音楽ナタリーの報道より）。
        </p>
      </Card>

      <H2 id="after" num={8}>
        買ったあとにやっておきたいこと
      </H2>
      <p>
        会場で買ったもの、受注生産で注文したもの、事後通販で狙うものを分けてメモしておくと、二重に注文するのを防げます。受注生産の商品は1次が2027年1月下旬から、2次が2月下旬から届く予定なので、「何を注文したか」を残しておくのがおすすめです。
      </p>
      <Bubble>
        ガチャは何が出たかを残しておくと、ダブりを交換に出すときに便利だよ。写真つきだとさらに分かりやすい！
      </Bubble>

      <MochicoListCard
        href={TEMPLATE_HREF}
        items={BUDGET_ITEMS}
        campaign="yonezu-ghost-tour-goods"
        placement="footer"
        tour="米津玄師「GHOST」"
        goodsCount={BUDGET_ITEMS.length}
        note="ツアーのグッズを Mochico のリストで公開中。買ったものをチェックしておけば、ツアー後の通販で買い足すものがすぐ分かります。"
      />
      <p>
        <Link href={withUtm(TEMPLATE_HREF, "yonezu-ghost-tour-goods", "footer")} className={s.hl}>
          この21アイテムで自分の買う物リストを作る（Mochico・無料）
        </Link>
      </p>
      <MochicoNudge title="買ったグッズを、写真つきの一覧にしておくなら" campaign="yonezu-ghost-tour-goods">
        <p>
          「Mochico（モチコ）」は、ライブやイベントごとにグッズを写真つきで一覧にして、持っているものをタップで記録できるアプリです。ガチャのようなランダムグッズは絵柄ごとに個数を記録でき、リストはリンクで友達と共有できます。
        </p>
      </MochicoNudge>

      <H2 id="world" num={9}>
        ワールドツアー（12/26 台北〜2/28 アムステルダム）
      </H2>
      <p>
        国内ツアーのあとは「KENSHI YONEZU 2026-2027 WORLD TOUR / GHOST」。アジア・北米・ヨーロッパの<strong>11都市・15公演</strong>で、全公演がドームかアリーナです（10/22 にシンガポール 1/30 の追加公演が決まり、14公演から15公演になりました）。
      </p>
      <div className={s.tableWrap} role="region" aria-label="ワールドツアーの日程" tabIndex={0}>
        <table className={s.table}>
          <thead>
            <tr>
              <th scope="col">日にち</th>
              <th scope="col">都市</th>
              <th scope="col">会場</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["2026/12/26(土)・27(日)", "台北", "TAIPEI DOME"],
              ["2027/1/14(木)・16(土)・17(日)", "ソウル", "INSPIRE ARENA"],
              ["1/29(金)・30(土)", "シンガポール", "SINGAPORE INDOOR STADIUM"],
              ["2/4(木)", "オークランド（米国）", "OAKLAND ARENA"],
              ["2/6(土)", "ロサンゼルス", "THE KIA FORUM"],
              ["2/9(火)", "メキシコシティ", "SPORTS PALACE"],
              ["2/12(金)", "ニューアーク", "PRUDENTIAL CENTER"],
              ["2/14(日)", "トロント", "SCOTIABANK ARENA"],
              ["2/24(水)", "ロンドン", "THE O2 ARENA"],
              ["2/26(金)", "パリ", "ACCOR ARENA"],
              ["2/28(日)", "アムステルダム", "ZIGGO DOME"],
            ].map(([d, c, v]) => (
              <tr key={d + c}>
                <th scope="row">{d}</th>
                <td>{c}</td>
                <td>{v}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className={s.tableNote}>
        出典：米津玄師 official site「REISSUE RECORDS」の「KENSHI YONEZU 2026-2027 WORLD TOUR / GHOST」（2026年12月22日確認）。開演時間・チケット・現地のグッズ販売は、公式が「各地のプロモーター公式サイトで確認」と案内しています（この記事では未確認）。ワールドツアー会場で売る「GHOST WORLD TOUR TEE」は、12/24(木) 19:00から公式ONLINE STOREでも数量限定で販売されます（REISSUE RECORDS「GOODS / GHOST」、2026年12月23日確認）。
      </p>
      <p>
        海外公演の情報は、現地の言葉でもまとめています：<Link href="/blog/tw/yonezu-ghost-taipei-goods" hrefLang="zh-TW">台北公演（繁體中文）</Link>、<Link href="/blog/kr/yonezu-ghost-korea-goods" hrefLang="ko">韓国公演（한국어）</Link>、<Link href="/blog/en/kenshi-yonezu-ghost-world-tour-merch" hrefLang="en">World Tour（English）</Link>。
      </p>

      <H2 id="links" num={10}>
        公式情報へのリンク
      </H2>
      <p>グッズの写真やサイズ、最新のお知らせは公式で確認できます。</p>
      <OfficialLinks
        items={[
          { href: "https://reissuerecords.net/goods/", title: "GOODS / GHOST（公式グッズページ）", icon: "👕" },
          { href: "https://reissuerecords.net/2026/07/03/2026-tour-ghost/", title: "米津玄師 2026 TOUR / GHOST（公演情報）", icon: "👻" },
          { href: "https://ticket.kenshiyonezu.jp/tour/2026", title: "KENSHI YONEZU TICKET（公式リセール）", icon: "🎫" },
          { href: "https://shop.kenshiyonezu.jp/blogs/news/20261126", title: "受注生産販売のお知らせ（ONLINE STORE）", icon: "🛒" },
          { href: "https://shop.kenshiyonezu.jp/", title: "米津玄師 ONLINE STORE", icon: "🛍️" },
        ]}
      />

      <Sources
        items={[
          { href: "https://reissuerecords.net/goods/", label: "REISSUE RECORDS「GOODS / GHOST」（価格・販売時間・整理券・会場受け取り・支払い方法・購入制限）" },
          { href: "https://shop.kenshiyonezu.jp/blogs/news/20261126", label: "米津玄師 ONLINE STORE「米津玄師 2026 TOUR / GHOST グッズ 受注生産販売について」（2026年11月26日。受注生産・事後通販・購入制限・送料）" },
          { href: "https://reissuerecords.net/2026/07/03/2026-tour-ghost/", label: "REISSUE RECORDS「米津玄師 2026 TOUR / GHOST」（公演日程）" },
          { href: "https://ticket.kenshiyonezu.jp/pages/2026_ticketcaution", label: "KENSHI YONEZU TICKET「注意事項」（本人確認・撮影禁止など）" },
          { href: "https://natalie.mu/music/news/696163", label: "音楽ナタリー「米津玄師ツアー『GHOST』グッズ リイシューねこちゃん、とんがりくん、ティースくんが大集合」" },
          { href: "https://www.thefirsttimes.jp/news/0000910204/", label: "THE FIRST TIMES「『米津玄師 2026 TOUR / GHOST』グッズビジュアル公開」" },
          { href: "https://reissuerecords.net/2026/10/22/kenshi-yonezu-2026-2027-world-tour-ghost/", label: "米津玄師 official site「REISSUE RECORDS」「KENSHI YONEZU 2026-2027 WORLD TOUR / GHOST」（10.22 Update）2026年12月22日確認" },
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
