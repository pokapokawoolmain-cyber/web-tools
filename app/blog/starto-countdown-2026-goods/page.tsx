import Link from "next/link";
import { PartyPopper, ShoppingBag, Ticket } from "lucide-react";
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

const post = getBlogPost("starto-countdown-2026-goods")!;
const CAMPAIGN = "starto-countdown-2026-goods";
const list = LIVE_LISTS.starto;
const TOUR = "COUNTDOWN CONCERT 2026-2027 STARTO to WORLD";

export const metadata = mochicoArticleMeta(post, [
  "カウコン 2026 グッズ",
  "STARTO カウントダウン 2026 グッズ",
  "COUNTDOWN CONCERT 2026-2027 グッズ",
  "カウコン 出演者 2026",
  "カウコン 東京ドーム 物販 整理券",
  "Greetingうちわ",
  "Zessei カウコン",
  "ファミクラストア カウコン",
  "カウコン うちわ 買い方",
  "カウコン グッズ 画像",
  "カウコン 持ち物",
]);

/** 公式の発表（STARTO ENTERTAINMENT の公演ページ、2026年12月28日確認・税込）。種類違いは1つとして数える */
const GOODS: BudgetItem[] = [
  { name: "Greetingうちわ（14種）", price: 800 },
  { name: "Greetingミニうちわ（4種）※東京国際フォーラム・ファミクラストア限定", price: 600 },
  { name: "チケット風カード（13種）", price: 400 },
  { name: "スポーツタオル", price: 2200 },
  { name: "キーホルダー", price: 1800 },
  { name: "Zessei（3種）※東京国際フォーラム・ファミクラストア限定", price: 2500 },
];

const TOC: TocItem[] = [
  { id: "about", label: "出演者と司会" },
  { id: "goods", label: "グッズ6品目・全36種の価格" },
  { id: "where", label: "どこで買える？（東京ドーム・東京国際フォーラム）" },
  { id: "online", label: "ファミクラストア オンライン（12/29〜1/31）と届く時期" },
  { id: "photo", label: "グッズの画像はどこで見られる？" },
  { id: "items", label: "持ち物チェックリスト" },
];

const ARTISTS = ["NEWS", "Hey! Say! JUMP", "Kis-My-Ft2", "中島健人", "A.B.C-Z", "King & Prince", "SixTONES", "Snow Man", "なにわ男子", "Travis Japan", "Aぇ! group", "ふぉ～ゆ～", "KEY TO LIT"];

export default function Page() {
  return (
    <OshiArticleLayout
      post={post}
      theme="starto"
      heading={
        <>
          カウコン「STARTO to WORLD」<mark>グッズ</mark>ガイド
        </>
      }
      heroLead="2026年12月31日、東京ドームの「COUNTDOWN CONCERT 2026-2027 STARTO to WORLD」。司会は櫻井翔さん、出演は13組。グッズ6品目・全36種の価格、会場で買うときの入場整理券、東京国際フォーラムとファミクラストアだけの限定品、12/29 からのオンライン販売をまとめました。"
      stickers={["COUNTDOWN", "東京ドーム 12/31", "グッズ全36種", "出演13組"]}
      heroExtra={
        <LiveCountdown
          shows={[
            { label: "ファミクラストア オンライン 受付開始", start: "2026-12-29T10:00:00+09:00" },
            { label: "12/31 東京ドーム 開演", start: "2026-12-31T21:45:00+09:00" },
            { label: "2027年まで", start: "2027-01-01T00:00:00+09:00" },
          ]}
        />
      }
      unofficialNote="この記事は、STARTO ENTERTAINMENT 公式サイトの公演ページをもとに ToolBoxJP 編集部がまとめた非公式のガイドです。アーティスト・主催者とは関係ありません。放送・配信は公演ページに書かれていないため載せていません。必ず公式の最新情報を確認してください（2026年12月28日時点）。"
    >
      <p>
        毎年恒例のカウントダウンコンサート。今年は「<strong>COUNTDOWN CONCERT 2026-2027 STARTO to WORLD</strong>」として、12月31日に東京ドームで開かれます。
      </p>

      <Tldr
        items={[
          <>司会は櫻井翔さん。出演は NEWS・Hey! Say! JUMP・Kis-My-Ft2・Snow Man・SixTONES など13組</>,
          <>グッズは6品目・全36種。1種類ずつ買うと合計 8,300円</>,
          <>東京ドームの開演は 21:45。深夜0時を超えるため、<strong>入場は18歳以上だけ</strong>（保護者同伴でも18歳未満は入れない）</>,
          <>会場販売は入場整理券（MERCH MARKET Goods App・先着）が必要。12/28 時点で申込期間に入っていて、定員に達し次第終わる。チケットがない人が申し込めるのは東京国際フォーラムだけ</>,
          <>販売時間：東京ドーム 12/31 10:00-20:00、東京国際フォーラム ホールE1 12/29・30 10:00-20:00、12/31 10:00-18:00</>,
          <>買えるのは1商品2点まで（Zessei だけ5点まで）。ミニうちわと Zessei は東京国際フォーラムとファミクラストア限定</>,
          <>ファミクラストア オンラインは 12/29(火) 10:00〜2027/1/31(日) 23:59。<strong>発送は 1/4(月) 以降</strong>の予定なので、当日使うものは会場で</>,
        ]}
      />

      <MochicoListCard items={list.items} campaign={CAMPAIGN} placement="intro" href={list.listUrl} tour="カウコン STARTO to WORLD" goodsCount={list.items.length} />

      <Toc items={TOC} />

      <H2 id="about" num={1}>
        出演者と司会
      </H2>
      <p>
        司会は<strong>櫻井翔</strong>さん。出演は次の13組です（公式の表記順）。
      </p>
      <ul>
        {ARTISTS.map((a) => (
          <li key={a}>{a}</li>
        ))}
      </ul>
      <p>
        21:45〜22:15 には「COUNTDOWN ジュニアライブ」として、ACEes・B&amp;ZAI・Howzit ほかジュニアが出演すると書かれています。
      </p>
      <Stats
        items={[
          { num: <>15,000<small>円</small></>, label: "ファミリークラブ会員チケット（税込）" },
          { num: <>13<small>組</small></>, label: "出演アーティスト" },
          { num: <>36<small>種</small></>, label: "グッズ（6品目の種類違いを合計）" },
        ]}
      />
      <p className={s.tableNote}>会員チケットの抽選受付（12/1〜12/3）は終了しています。</p>
      <Card kind="caution" label="開演時間と年齢制限（公式の SCHEDULE より）">
        <ul>
          <li>東京ドームの開演は <strong>12/31(木) 21:45</strong>（21:45〜22:15 は COUNTDOWN ジュニアライブ）。開場時間は公演ページに書かれていません（グッズ欄に「開場は開演の2時間前を予定」とあります）。</li>
          <li>深夜0時を超えて行う公演のため、東京都の条例により<strong>入場は18歳以上に限られ、18歳未満は保護者同伴でも入れません</strong>。</li>
          <li>なにわ男子は中継での出演です。KEY TO LIT の佐々木大光さんは療養中のため出演未定とされています。出演者は変わることがあります。</li>
        </ul>
      </Card>

      <H2 id="goods" num={2}>
        グッズ6品目・全36種の価格
      </H2>
      <GoodsBudget items={GOODS} listHref={list.listUrl ?? "/mochico"} listLabel="このリストを Mochico で使う（無料）" campaign={CAMPAIGN} />
      <p className={s.tableNote}>価格は STARTO ENTERTAINMENT 公式サイトの公演ページで 2026年12月28日に確認（税込）。種類違いは1つとして数えています。「全36種」は各品目の種類数（14＋4＋13＋1＋1＋3）を編集部が足したものです。</p>
      <ul>
        <li>
          <strong>Greetingうちわ（14種・各800円）</strong>：東京ドーム・東京国際フォーラムのどちらでも、出演アーティストのものだけが売られます。
        </li>
        <li>
          <strong>チケット風カード（13種・各400円）</strong>、<strong>スポーツタオル（2,200円）</strong>、<strong>キーホルダー（1,800円）</strong>。
        </li>
        <li>
          <strong>東京国際フォーラム・ファミクラストア限定</strong>：Greetingミニうちわ（4種・各600円）と、エンタメ・マガジンの Zessei（3種・各2,500円）。東京ドームでは売られません。Zessei はファミクラストアの店舗とオンラインですでに販売中です。
        </li>
        <li>
          <strong>購入数</strong>：会場・オンラインとも1人1商品2点まで。Zessei だけ1人5点まで。会場販売の数は変わることがあります。
        </li>
      </ul>
      <Bubble>14組ぶんのうちわは種類が多いから、Mochico で「誰のを買ったか」をチェックしておくと、ドームとフォーラムをはしごするときに迷わないよ。</Bubble>

      <ArticleAd />

      <H2 id="where" num={3}>
        どこで買える？（東京ドーム・東京国際フォーラム）
      </H2>
      <div className={s.tableWrap} role="region" aria-label="販売場所" tabIndex={0}>
        <table className={s.table}>
          <thead>
            <tr>
              <th scope="col">場所</th>
              <th scope="col">買える人</th>
              <th scope="col">ポイント</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">
                <Link href="/blog/tokyo-dome-guide">東京ドーム</Link>
              </th>
              <td>公演チケットを持っている人だけ</td>
              <td>入場整理券が必要。ミニうちわ・Zessei はなし</td>
            </tr>
            <tr>
              <th scope="row">東京国際フォーラム</th>
              <td>入場整理券を取った人</td>
              <td>ミニうちわ・Zessei も買える</td>
            </tr>
            <tr>
              <th scope="row">ファミクラストア オンライン</th>
              <td>だれでも</td>
              <td>12/29 10:00〜1/31 23:59</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className={s.tableWrap} role="region" aria-label="入場整理券の申込期間と販売時間" tabIndex={0}>
        <table className={s.table}>
          <thead>
            <tr>
              <th scope="col">販売場所</th>
              <th scope="col">整理券の申込</th>
              <th scope="col">販売時間</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">東京ドーム</th>
              <td>チケットを持つ人（区分1）：12/21(月) 19:00〜</td>
              <td>12/31(木・祝) 10:00-20:00</td>
            </tr>
            <tr>
              <th scope="row">東京国際フォーラム ホールE1</th>
              <td>区分1：12/21(月) 19:00〜12/23(水) 23:59<br />チケットがない人（区分2）：12/24(木) 19:00〜</td>
              <td>12/29(火)・30(水) 10:00-20:00<br />12/31(木・祝) 10:00-18:00</td>
            </tr>
          </tbody>
        </table>
      </div>
      <ul>
        <li>整理券は専用アプリ「MERCH MARKET Goods App」で申し込みます（会員登録が必要）。<strong>先着順</strong>で、受付期間内でも定員に達したら終わります。</li>
        <li>チケットを持つ人（区分1）は、ファミリークラブ会員サイトの「申込確認」ページから認証してアプリで申し込みます（入金後に申込ボタンが出ます）。代表者・同行者それぞれが申し込みます。</li>
        <li>整理券は1人1枚、各会場の販売日で1回だけ。小学生以下は保護者の同伴が必要です（保護者の整理券は不要ですが、買えるのは整理券を持つ人だけ）。</li>
        <li>なにわ男子の Greetingうちわ・チケット風カードは、12/31 の京セラドーム公演の物販会場でも売られます（詳細はなにわ男子のページで「決まり次第お知らせ」）。</li>
      </ul>

      <H2 id="online" num={4}>
        ファミクラストア オンライン（12/29〜1/31）
      </H2>
      <ul>
        <li>
          注文受付は <strong>2026年12月29日(火) 10:00〜2027年1月31日(日) 23:59</strong>。東京ドームに行けない人も注文できます。
        </li>
        <li>
          <strong>年内には届きません</strong>：ファミクラストアは 12/30(水)〜1/3(日) が発送のお休み。12月中旬〜1月上旬の注文は <strong>1/4(月) 以降、準備ができ次第の発送</strong>と案内されています。商品ごとに発送日が書かれている場合は、販売ページの日付が優先です。
        </li>
        <li>お問い合わせの窓口は 12/29(火)〜1/4(月) がお休みで、1/5(火) に再開します。</li>
        <li>ほかの商品と一緒に注文すると、全部そろってからの一括発送です。急ぐものは分けて注文します。</li>
        <li>MERCH MERKET や Theatre Merch Store の商品とは一緒に注文できません。</li>
        <li>会場に行けない人も、ミニうちわ・Zessei を含めて全6品目をオンラインで買えます。</li>
      </ul>

      <H2 id="photo" num={5}>
        グッズの画像はどこで見られる？
      </H2>
      <p>写真は公式のものなので、この記事には載せていません。見られる場所は次のとおりです。</p>
      <ul>
        <li>
          <strong>Greetingうちわ・ミニうちわ</strong>：ファミクラストアの「<a href="https://famikura-store.jp/s/j/group/list/204390/item#/goods/0" target="_blank" rel="noopener noreferrer">Holiday Greeting Collection 2026-2027</a>」。カウコンで売られるものと同じ商品で、販売が始まる前から商品ページが公開されています。
        </li>
        <li>
          <strong>Zessei</strong>：ファミクラストアの「<a href="https://famikura-store.jp/s/j/page/Zessei" target="_blank" rel="noopener noreferrer">Zessei</a>」のページ。
        </li>
        <li>
          <strong>チケット風カード・スポーツタオル・キーホルダー</strong>：12/29(火) 10:00 からの「<a href="https://famikura-store.jp/s/j/page/top" target="_blank" rel="noopener noreferrer">ファミクラストア オンライン</a>」の販売ページで確認できます。
        </li>
      </ul>
      <Card kind="point" label="担当のうちわが会場にないとき">
        <p>
          会場で売られる Greetingうちわは14種で、公演に出演するアーティストのものだけです。オンラインの商品ページには<strong>19種</strong>が並び、20th Century・SUPER EIGHT・timelesz・堂本光一さん・相葉雅紀さんのうちわもあります。同じうちわはファミクラストアの店舗でも売られています。
        </p>
        <p>ミニうちわの4種は、ACEes・B&amp;ZAI・Howzit・AmBitious です。</p>
      </Card>

      <H2 id="items" num={6}>
        持ち物チェックリスト
      </H2>
      <Checklist
        title="カウコンの持ち物"
        icon={<PartyPopper size={18} strokeWidth={2} />}
        items={[
          { must: true, text: "チケット（スマホ）と充電", why: "東京ドームの物販はチケットを持つ人だけ" },
          { must: true, text: "入場整理券", why: "会場販売に必要" },
          { text: "モバイルバッテリー", why: "年越しをまたぐ長い1日になる" },
          { text: "防寒着・カイロ", why: "大みそかの夜、物販や入退場は外で待つ" },
          { text: "帰りの電車の確認", why: "年越しの深夜の帰り道" },
        ]}
      />

      <MochicoListCard items={list.items} campaign={CAMPAIGN} placement="footer" href={list.listUrl} tour="カウコン STARTO to WORLD" goodsCount={list.items.length} note="6品目のリストです。うちわやカードの種類（担当）はメモ欄に書いておくと、年明けのファミクラストアで買い足すときに便利です。" />

      <MochicoNudge title="うちわ14種・カード13種を記録" campaign={CAMPAIGN}>
        <p>Mochico（モチコ）は、ライブのグッズを公演ごとに記録できる無料のツールです。種類の多いうちわやカードも、持っているものがすぐ分かります。</p>
      </MochicoNudge>

      <OfficialLinks
        items={[
          { href: "https://starto.jp/s/p/live/10631", title: "COUNTDOWN CONCERT 2026-2027 STARTO to WORLD（公演ページ）", icon: <Ticket size={18} strokeWidth={2} /> },
          { href: "https://famikura-store.jp/s/j/page/top", title: "ファミクラストア オンライン", icon: <ShoppingBag size={18} strokeWidth={2} /> },
        ]}
      />
      <Sources
        items={[
          { href: "https://starto.jp/s/p/live/10631", label: "STARTO ENTERTAINMENT 公式サイト「COUNTDOWN CONCERT 2026-2027 STARTO to WORLD」（出演者・司会・チケット・グッズ・販売方法）2026年12月28日確認" },
          { href: "https://famikura-store.jp/s/j/diary/detail/6089?cd=shop_info", label: "ファミクラストア「年末年始の配送およびお問い合せ対応につきまして」（2026年12月15日掲載）2026年12月28日確認" },
          { href: "https://famikura-store.jp/s/j/page/Zessei", label: "ファミクラストア「Zessei」2026年12月28日確認" },
          { href: "https://famikura-store.jp/s/j/group/list/204390/item#/goods/0", label: "ファミクラストア オンライン「Holiday Greeting Collection 2026-2027」（うちわ・ミニうちわの種類）2026年12月28日確認" },
        ]}
      />
    </OshiArticleLayout>
  );
}
