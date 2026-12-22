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

const SLUG = "glay-exofire-arena-tour-goods";
const post = getBlogPost(SLUG)!;
const list = LIVE_LISTS.glay;
const TOUR = "GLAY ARENA TOUR 2026-2027 “EXOFIRE”";
const TOTAL = list.items.reduce((a, i) => a + (i.price ?? 0), 0);
const NEWS = "https://www.glay.co.jp/news/detail/10344";
const GOODS = "https://gdirect.jp/special/tour2026_27_goods";
const yen = (n: number) => `${n.toLocaleString("ja-JP")}円`;

export const metadata = mochicoArticleMeta(post, [
  "GLAY EXOFIRE グッズ",
  "GLAY アリーナツアー グッズ 販売時間",
  "GLAY 神戸 グッズ 何時から",
  "GLAY 横浜アリーナ グッズ",
  "GLAY ランダムバラエティグッズ 大当たり",
  "ZURAソックス",
]);

const TOC: TocItem[] = [
  { id: "schedule", label: "2027年の公演とグッズ販売の開始時間" },
  { id: "goods", label: "グッズ18点の価格と予算計算" },
  { id: "venue", label: "会場だけの企画と購入制限" },
  { id: "pay", label: "支払い方法と注意" },
  { id: "items", label: "持ち物チェックリスト" },
];

const ROWS = [
  ["1/16(土)", "兵庫・GLION ARENA KOBE", "12:00"],
  ["1/17(日)", "兵庫・GLION ARENA KOBE", "12:00"],
  ["1/30(土)", "広島グリーンアリーナ", "13:00"],
  ["1/31(日)", "広島グリーンアリーナ", "12:30"],
  ["2/6(土)", "Aichi Sky Expo ホールA", "13:00"],
  ["2/7(日)", "Aichi Sky Expo ホールA", "12:30"],
  ["2/11(木・祝)", "函館アリーナ", "13:00"],
  ["2/13(土)", "函館アリーナ", "13:30"],
  ["2/14(日)", "函館アリーナ", "12:30"],
  ["2/20(土)", "神奈川・横浜アリーナ", "13:00"],
  ["2/21(日)", "神奈川・横浜アリーナ", "12:00"],
];

export default function Page() {
  return (
    <OshiArticleLayout
      post={post}
      theme="enhypen"
      heading={
        <>
          GLAY「EXOFIRE」<mark>グッズ</mark>と販売時間
        </>
      }
      heroLead="2027年1月16日の GLION ARENA KOBE から2月21日の横浜アリーナまで、残り11公演の「GLAY ARENA TOUR 2026-2027 “EXOFIRE”」。会場ごとのグッズ販売の開始時間、グッズ18点の価格、会場だけの「大当たり券」、購入制限と支払い方法を、GLAY 公式サイトの案内だけでまとめました。"
      stickers={["残り11公演", "販売開始時間", "大当たり券", "ZURAソックス"]}
      heroExtra={<LiveCountdown shows={[{ label: "神戸 1/16 グッズ販売開始", start: "2027-01-16T12:00:00+09:00" }, { label: "横浜 2/21 グッズ販売開始", start: "2027-02-21T12:00:00+09:00" }]} />}
      unofficialNote="この記事は、GLAY 公式サイトのお知らせ（会場販売グッズ・場外ブース・企画）の案内をもとに ToolBoxJP 編集部がまとめた非公式のガイドです。GLAY・所属事務所とは関係ありません。出かける前に必ず公式の最新情報を確認してください（2026年12月22日時点）。"
    >
      <Tldr
        items={[
          <>2027年は 1/16・17 神戸、1/30・31 広島、2/6・7 愛知、2/11・13・14 函館、2/20・21 横浜の11公演</>,
          <>グッズ販売とファンクラブブースは 12:00〜13:30 の間に始まる（会場・曜日で違う）。終わりの時間は書かれていない</>,
          <>会場のランダムバラエティグッズには「大当たり券」（ライブロゴのクッション）が入っている。通販は対象外</>,
          <>TERU プロデュース ZURA ソックスは1会計2個まで。Mochico のリスト18点を1つずつ買うと {yen(TOTAL)}</>,
        ]}
      />

      <MochicoListCard items={list.items} campaign={SLUG} placement="intro" href={list.listUrl} tour={TOUR} goodsCount={list.items.length} />

      <Toc items={TOC} />

      <H2 id="schedule" num={1}>
        2027年の公演とグッズ販売の開始時間
      </H2>
      <div className={s.tableWrap} role="region" aria-label="グッズ販売の開始時間" tabIndex={0}>
        <table className={s.table} style={{ minWidth: 420 }}>
          <thead>
            <tr>
              <th scope="col">日にち</th>
              <th scope="col">会場</th>
              <th scope="col">グッズ販売・FCブース開始</th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map(([d, v, t]) => (
              <tr key={d}>
                <th scope="row">{d}</th>
                <td>{v}</td>
                <td>{t}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className={s.tableNote}>出典：GLAY 公式サイト「会場販売グッズ・場外ブース・企画についての詳細情報」（2026年12月4日更新、12月22日確認）。当日の状況で開始・終了の時間は予告なく変わることがあります。売り場の場所は各会場で確認するよう案内されています。</p>
      <Bubble>2026年の公演（大阪・仙台・有明・新潟・北海道・福岡）は終わっているよ。整理券の案内は公式のお知らせには書かれていません。</Bubble>

      <H2 id="goods" num={2}>
        グッズ18点の価格と予算計算
      </H2>
      <p>G-DIRECT で先に通販していたアイテムに加えて、会場では撮り下ろし写真のパンフレット、TERU プロデュースのソックス、JIRO プロデュースのショルダートートなども売られます。</p>
      <GoodsBudget items={list.items} listHref={list.listUrl ?? "/mochico"} listLabel="このリストを Mochico で使う（無料）" campaign={SLUG} />
      <p className={s.tableNote}>価格は Mochico のリスト（2026年12月22日時点）によります。最新の価格と在庫は G-DIRECT の「アリーナツアー オフィシャルグッズ一覧」で確認してください。</p>

      <ArticleAd />

      <H2 id="venue" num={3}>
        会場だけの企画と購入制限
      </H2>
      <ul>
        <li>
          <strong>大当たり券</strong>：会場で売るランダムバラエティグッズ（全20種）の銀袋に「大当たり券」が入っていることがあり、ライブロゴのクッションと交換できます。後日の交換もできますが、会場で開けてその日のうちに交換するのがおすすめと案内されています。<strong>G-DIRECT の通販は対象外</strong>です。
        </li>
        <li>
          <strong>過去のアイテム</strong>：2026年のホールツアーやファンクラブ30周年ライブなどで売っていた商品（一部）と、10月に終わった POP UP STORE の「ビッグショッパー」（会場限定）も売られます。
        </li>
        <li>
          <strong>ZURA ソックス</strong>（TERU プロデュース）は、会場・通販とも<strong>1会計2個まで</strong>。
        </li>
        <li>ファンクラブ「HAPPY SWING」限定グッズは、IC 会員証で確認してからオフィシャルグッズのブースで買います。</li>
        <li>CD 販売ブースでは 1,250円以上で、オリジナルクリアファイル（A4）が先着でもらえます。</li>
        <li>場外にはオフィシャルキッチンカー「EXOFIRE CAFE」（ホットドリンク 各1,000円）も出ます。</li>
      </ul>

      <H2 id="pay" num={4}>
        支払い方法と注意
      </H2>
      <ul>
        <li>
          <strong>支払い</strong>：クレジットカード（Visa・MasterCard・セゾン・JCB・American Express・Diners・Discover）、交通系電子マネー、一部の QR コード払い。会場で交通系のチャージはできません。
        </li>
        <li>通販（G-DIRECT・2026年11月7日 13:00 から）と会場の在庫はつながっていないので、売り切れの状況が違います。</li>
        <li>買う商品・サイズ・数は売り場で確認を。売り場を離れたあとの問い合わせには対応してもらえません。</li>
        <li>不良品以外の返品・交換はできません。</li>
      </ul>

      <H2 id="items" num={5}>
        持ち物チェックリスト
      </H2>
      <Checklist
        title="EXOFIRE の持ち物"
        icon={<ShoppingBag size={18} strokeWidth={2} />}
        items={[
          { must: true, text: "クレジットカードか交通系IC（残高を確認）", why: "会場でチャージできない" },
          { text: "HAPPY SWING の IC 会員証", why: "会員限定グッズとポイント企画に必要" },
          { text: "大きめのバッグ", why: "パーカーやトートはかさばる" },
          { text: "防寒着", why: "1〜2月の函館・神戸・広島" },
        ]}
      />

      <MochicoListCard items={list.items} campaign={SLUG} placement="footer" href={list.listUrl} tour={TOUR} goodsCount={list.items.length} note="通販で買ったものに先にチェックを入れておくと、会場で買うものだけを確認できます。" />

      <MochicoNudge title="メンバープロデュースも記録" campaign={SLUG}>
        <p>Mochico（モチコ）は、ライブのグッズを公演ごとに記録できる無料のツールです。メンバーのプロデュースアイテムも、どの会場で買ったかメモできます。</p>
      </MochicoNudge>

      <OfficialLinks
        items={[
          { href: NEWS, title: "GLAY 公式「会場販売グッズ・場外ブース・企画」", icon: <Ticket size={18} strokeWidth={2} /> },
          { href: GOODS, title: "G-DIRECT アリーナツアー オフィシャルグッズ一覧", icon: <ShoppingBag size={18} strokeWidth={2} /> },
        ]}
      />
      <Sources
        items={[
          { href: NEWS, label: "GLAY 公式サイト「GLAY ARENA TOUR 2026-2027 “EXOFIRE”、会場販売グッズ・場外ブース・企画についての詳細情報発表！」（2026年12月4日更新）2026年12月22日確認" },
        ]}
      />
    </OshiArticleLayout>
  );
}
