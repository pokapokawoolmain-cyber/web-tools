import Link from "next/link";
import { ShoppingBag, Ticket, Zap } from "lucide-react";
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

const post = getBlogPost("befirst-dome-tour-2027-goods")!;
const CAMPAIGN = "befirst-dome-tour-2027-goods";
const list = LIVE_LISTS.befirst;
const TOUR = "BE:FIRST 5th Anniversary DOME TOUR 2027";
const TOTAL = list.items.reduce((a, i) => a + (i.price ?? 0), 0);
const yen = (n: number) => `${n.toLocaleString("ja-JP")}円`;

export const metadata = mochicoArticleMeta(post, [
  "BE:FIRST ドームツアー 2027 グッズ",
  "BE:FIRST 東京ドーム 2027",
  "BE:FIRST グッズ 値段",
  "BE:FIRST ライトスティック VER.2",
  "BE:FIRST AnyPASS",
  "BE:FIRST 京セラドーム 2027",
  "BE:FIRST ベルーナドーム",
  "BE:FIRST 5周年 ツアー",
]);

const TOC: TocItem[] = [
  { id: "schedule", label: "5ドーム10公演の日程と開場・開演" },
  { id: "goods", label: "グッズ19種の価格と予算計算" },
  { id: "ticket", label: "チケット（AnyPASS・SS席特典）" },
  { id: "rules", label: "応援グッズのルールと注意" },
  { id: "items", label: "持ち物チェックリスト" },
];

type Row = { date: string; venue: string; time: string; href?: string };
const SCHEDULE: Row[] = [
  { date: "1/11(月)・12(火)", venue: "東京ドーム", time: "15:00／17:00", href: "/blog/tokyo-dome-guide" },
  { date: "1/16(土)・17(日)", venue: "京セラドーム大阪（追加公演）", time: "15:00／17:00", href: "/blog/kyocera-dome-osaka-guide" },
  { date: "2/13(土)・14(日)", venue: "みずほPayPayドーム福岡", time: "15:00／17:00", href: "/blog/paypay-dome-fukuoka-guide" },
  { date: "3/6(土)・7(日)", venue: "ベルーナドーム（埼玉）", time: "14:30／17:00" },
  { date: "4/3(土)", venue: "バンテリンドーム ナゴヤ（追加）", time: "16:00／18:00", href: "/blog/vantelin-dome-nagoya-guide" },
  { date: "4/4(日)", venue: "バンテリンドーム ナゴヤ（追加）", time: "15:00／17:00", href: "/blog/vantelin-dome-nagoya-guide" },
];

export default function Page() {
  return (
    <OshiArticleLayout
      post={post}
      theme="befirst"
      heading={
        <>
          BE:FIRST 5周年ドームツアー <mark>グッズ</mark>ガイド
        </>
      }
      heroLead="東京ドームから始まる「BE:FIRST 5th Anniversary DOME TOUR 2027」。5つのドーム・10公演の開場と開演、ツアーグッズ18種とライトスティック VER.2 の価格、AnyPASS のチケット、ライトスティックは胸の高さで、といった応援のルールを、BE:FIRST 公式サイトと BMSG 公式ショップの情報だけでまとめました。"
      stickers={["5th Anniversary", "5ドーム10公演", "グッズ19種", "AnyPASS"]}
      heroExtra={
        <LiveCountdown
          shows={[
            { label: "東京ドーム 1/11 開演", start: "2027-01-11T17:00:00+09:00" },
            { label: "京セラドーム大阪 1/16 開演", start: "2027-01-16T17:00:00+09:00" },
            { label: "バンテリンドーム 4/4 開演", start: "2027-04-04T17:00:00+09:00" },
          ]}
        />
      }
      unofficialNote="この記事は、BE:FIRST 公式サイトのツアーページ（SCHEDULE・TICKET・MERCHANDISE・NOTES）と BMSG 公式ショップの情報をもとに ToolBoxJP 編集部がまとめた非公式のガイドです。アーティスト・主催者とは関係ありません。出かける前に必ず公式の最新情報を確認してください（2026年12月20日時点）。"
    >
      <p>
        デビュー5周年の BE:FIRST が回るドームツアーは、<strong>2027年1/11・12 の東京ドーム</strong>から始まり、京セラドーム大阪・みずほPayPayドーム福岡・ベルーナドームを経て、<strong>4/3・4 のバンテリンドーム ナゴヤ</strong>まで5会場10公演。チケットの一般発売は 12/19(土) 10:00 から始まっています（先着順）。
      </p>

      <Tldr
        items={[
          <>5ドーム10公演。東京・大阪・福岡は開場15:00・開演17:00、ベルーナドームは14:30／17:00</>,
          <>ツアーグッズ18種＋ライトスティック VER.2（5,500円）。1つずつ買うと {yen(TOTAL)}</>,
          <>入場はアプリ「AnyPASS」の電子チケットだけ。顔写真の登録はいらない</>,
          <>ライトスティックとタオルは胸の高さで。非公式のペンライト・うちわ・ボードは使えない</>,
          <>会場にクロークはない。荷物は少なめに</>,
        ]}
      />

      <MochicoListCard items={list.items} campaign={CAMPAIGN} placement="intro" href={list.listUrl} tour={TOUR} goodsCount={list.items.length} />

      <Toc items={TOC} />

      <H2 id="schedule" num={1}>
        5ドーム10公演の日程と開場・開演
      </H2>
      <div className={s.tableWrap} role="region" aria-label="ドームツアーの日程" tabIndex={0}>
        <table className={s.table}>
          <thead>
            <tr>
              <th scope="col">日にち</th>
              <th scope="col">会場</th>
              <th scope="col">開場／開演</th>
            </tr>
          </thead>
          <tbody>
            {SCHEDULE.map((r) => (
              <tr key={r.date}>
                <th scope="row">{r.date}</th>
                <td>{r.href ? <Link href={r.href}>{r.venue}</Link> : r.venue}</td>
                <td>{r.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className={s.tableNote}>出典：BE:FIRST 公式サイト ツアーページ「SCHEDULE」（2026年12月20日確認）。開場・開演時間は変わることがあります。</p>
      <Stats
        items={[
          { num: <>10<small>公演</small></>, label: "5つのドーム（1/11〜4/4）" },
          { num: <>19<small>種</small></>, label: "ツアーグッズ18種＋ライトスティック" },
          { num: yen(TOTAL), label: "1つずつ買ったときの合計" },
        ]}
      />

      <H2 id="goods" num={2}>
        グッズ19種の価格と予算計算
      </H2>
      <p>ツアーページの「MERCHANDISE」に並ぶ18種と、公式ライトスティック VER.2 です。欲しいものにチェックを入れると合計が出ます。</p>
      <GoodsBudget items={list.items} listHref={list.listUrl ?? "/mochico"} listLabel="このリストを Mochico で使う（無料）" campaign={CAMPAIGN} />
      <p className={s.tableNote}>
        価格は BE:FIRST 公式サイトのツアーページ「MERCHANDISE」と BMSG 公式ショップで 2026年12月20日に確認。Random Photo Card は1回分で計算しています。
      </p>
      <ul>
        <li>
          <strong>アパレル</strong>：Velour Track Jacket（15,000円・M/L）と Velour Track Pants（10,000円・M/L）のセットアップ、Tour Tee（4,800円）、Long Sleeve Tee（5,800円）はどちらも S〜XL。
        </li>
        <li>
          <strong>タオル2種</strong>：Tour Towel の「Logo」と「Comic」（各2,800円、約34×85cm、綿100%）。
        </li>
        <li>
          <strong>種類があるもの</strong>：Blistaz（全6種・1,300円）、Pin Set（2個セット・全4種・1,200円）、2-Way Strap（全7種・1,800円）。
        </li>
        <li>
          <strong>ランダム</strong>：Random Photo Card（500円）。フォトカードとステッカーのセットです。
        </li>
        <li>
          <strong>BESTY 限定</strong>：thank U BESTY Silicone Band YE（1,000円）。
        </li>
        <li>
          <strong>ライトスティック VER.2</strong>（5,500円）は、BMSG 公式ショップでは 12/20 時点で SOLD OUT です。
        </li>
      </ul>
      <Card kind="memo" label="まだ発表されていないこと">
        <p>会場販売の開始時刻・場所、購入数の上限、支払い方法、事前受注は、ツアーページに書かれていません。発表されたらこの記事も更新します。</p>
      </Card>

      <ArticleAd />

      <H2 id="ticket" num={3}>
        チケット（AnyPASS・SS席特典）
      </H2>
      <ul>
        <li>
          <strong>料金（税込）</strong>：SS席 31,500円、一般指定席・着席指定席 16,500円、注釈付き指定席 15,500円。1公演1人4枚まで。
        </li>
        <li>
          <strong>SS席の特典</strong>：セーフティポーチ・メッセージ入りポストカード・ミニトートバッグ・パス・ネックストラップ。公演当日に会場で渡され、後日の配送はありません。
        </li>
        <li>
          <strong>入場はアプリ「AnyPASS」だけ</strong>。同行者には AnyPASS でチケットを分配し、1人1枚持って入ります。顔写真の登録はいりません。同行者が対応スマホを持っていない場合に限り、当日身分証を見せて入場します。
        </li>
        <li>申込時の氏名・連絡先と来場者が一致しないと入場できません。後日、公式リセールが予定されています。</li>
      </ul>

      <H2 id="rules" num={4}>
        応援グッズのルールと注意
      </H2>
      <Card kind="caution" label="ライトスティックとタオルは胸の高さで">
        <p>
          公式のライトスティック・タオルは<strong>胸の高さ</strong>で使います。頭の上で使うと後ろの人の視界をふさぎます。非公式のペンライト・サイリウム・LED カチューシャ・LED ボード・手作りボード・うちわ・風船などは使えません。
        </p>
      </Card>
      <ul>
        <li>会場にクロークはありません。入場時に手荷物検査をすることがあります。</li>
        <li>許可のない撮影・録画・録音は禁止。泥酔しての入場、入り待ち・出待ちもできません。</li>
        <li>ファンレター・プレゼント・フラワースタンドは受け取ってもらえません。</li>
        <li>転売などが分かった場合、当日その席の本人確認があります。</li>
      </ul>
      <Bubble>ドームは広いから、ライトスティックの電池は新品に。クロークがないので、上着は小さくたためるものがいいね。</Bubble>

      <H2 id="items" num={5}>
        持ち物チェックリスト
      </H2>
      <Checklist
        title="BE:FIRST ドームツアーの持ち物"
        icon={<Zap size={18} strokeWidth={2} />}
        items={[
          { must: true, text: "AnyPASS を入れたスマホとモバイルバッテリー", why: "電子チケットでしか入れない" },
          { must: true, text: "公式ライトスティック（VER.2）", why: "非公式のペンライトは使えない" },
          { text: "身分証", why: "同行者がスマホを持っていない場合など" },
          { text: "小さくたためる上着", why: "クロークがない" },
        ]}
      />

      <MochicoListCard items={list.items} campaign={CAMPAIGN} placement="footer" href={list.listUrl} tour={TOUR} goodsCount={list.items.length} note="Blistaz や 2-Way Strap のように種類があるものも、持っているものを記録しておくと次のドームで迷いません。" />

      <MochicoNudge title="5周年のグッズを記録" campaign={CAMPAIGN}>
        <p>Mochico（モチコ）は、ライブのグッズを公演ごとに記録できる無料のツールです。Random Photo Card のダブりもすぐ分かります。</p>
      </MochicoNudge>

      <OfficialLinks
        items={[
          { href: "https://befirst.tokyo/tour/dometour2027/", title: "DOME TOUR 2027 ツアーページ（日程・グッズ・注意事項）", icon: <Ticket size={18} strokeWidth={2} /> },
          { href: "https://bmsg.shop/", title: "BMSG 公式ショップ", icon: <ShoppingBag size={18} strokeWidth={2} /> },
          { href: "https://l-tike.com/befirst/", title: "ローソンチケット（一般発売）", icon: <Zap size={18} strokeWidth={2} /> },
        ]}
      />
      <Sources
        items={[
          { href: "https://befirst.tokyo/tour/dometour2027/", label: "BE:FIRST 公式サイト「5th Anniversary DOME TOUR 2027」（SCHEDULE・TICKET・MERCHANDISE・NOTES・FAQ）2026年12月20日確認" },
          { href: "https://befirst.tokyo/tour/dometour2027/news/107/", label: "BE:FIRST 公式サイト「一般発売のお知らせ」2026年12月20日確認" },
          { href: "https://bmsg.shop/search?q=LIGHT+STICK+VER.2", label: "BMSG 公式ショップ「BE:FIRST OFFICIAL LIGHT STICK VER.2」2026年12月20日確認" },
        ]}
      />
    </OshiArticleLayout>
  );
}
