import Link from "next/link";
import { ShoppingBag, Ticket, TriangleAlert } from "lucide-react";
import { getBlogPost } from "@/data/blog-posts";
import { mochicoArticleMeta } from "../_components/mochico/meta";
import { ArticleAd, Bubble, Card, Checklist, H2, MochicoNudge, OfficialLinks, OshiArticleLayout, Sources, Timeline, Tldr, Toc, oshiStyles as s, type TocItem } from "../_components/oshi/OshiArticle";
import { GoodsBudget } from "../_components/oshi/LiveWidgets";
import { Course, DontMiss, HeroNumbers, ListCta, PriceTable, SumRows, priceOf, sumItems, yen, type PriceGroup } from "../_components/oshi/GoodsFeature";
import { LIVE_LISTS } from "../_components/oshi/live-lists";

const SLUG = "yuzuru-hanyu-white-box-tour-goods";
const post = getBlogPost(SLUG)!;
const list = LIVE_LISTS.whitebox;
const items = list.items;
const LIST_URL = list.listUrl!;
const p = (name: string) => priceOf(items, name);
const TOTAL = sumItems(items);

const PAMPHLET = "“WHITE BOX” OFFICIAL PAMPHLET";
const TEE = "Tシャツ（A ブラック／B ホワイト）";
const CHARM = "めじるしチャーム【0＆kaku】";
const FACE_TOWEL = "フェイスタオル";
const ZERO = "0 ぬいぐるみチャーム";
const KAKU = "kaku キーホルダー";
const TEA = "オリジナル アールグレイティー";
/** Tシャツ2色・めじるしチャーム4種まで全部そろえた合計 */
const ALL = TOTAL + p(TEE) + p(CHARM) * 3;

export const metadata = mochicoArticleMeta(post, [
  "羽生結弦 WHITE BOX グッズ",
  "WHITE BOX グッズ 通販",
  "羽生結弦 アイスストーリー グッズ 2027",
  "WHITE BOX 整理券",
  "羽生結弦 ぴあアリーナMM 物販",
  "羽生結弦 グッズ アクセルストア",
  "ICE STORY 4th グッズ 価格",
]);

const TOC: TocItem[] = [
  { id: "buy", label: "買い方は2つ（通販と会場）" },
  { id: "ticket", label: "横浜の電子整理券は1/4まで" },
  { id: "venue", label: "横浜3公演の販売時間" },
  { id: "price", label: "全15点の価格表" },
  { id: "course", label: "1万円・3万円コース" },
  { id: "rule", label: "会場の決まり（ペンライトは使えない）" },
  { id: "schedule", label: "公演の日程" },
];

const PRICE_GROUPS: PriceGroup[] = [
  { title: "読む・着る", rows: [{ name: PAMPHLET }, { name: TEE, note: "1枚の値段。各S・M・L" }, { name: "ジップアップパーカー", note: "S・M・L" }] },
  { title: "タオル・バッグ", rows: [{ name: FACE_TOWEL, note: "ジャガード織" }, { name: "ハンドタオル", note: "ジャガード織" }, { name: "ボストンバッグ" }, { name: "ポータブルクッション" }] },
  { title: "0（ゼロ）と kaku", rows: [{ name: ZERO }, { name: KAKU }, { name: CHARM, note: "1つの値段。全4種（0が3種・kakuが1種）" }] },
  { title: "雑貨", rows: [{ name: "ステンレスマグカップ" }, { name: "ステッカーキーホルダー" }, { name: "アクセサリートレイ" }, { name: TEA, note: "缶入り" }, { name: "WHITE BOX キーホルダー" }] },
];

export default function Page() {
  return (
    <OshiArticleLayout
      post={post}
      theme="whitebox"
      heading={
        <>
          羽生結弦「WHITE BOX」<mark style={{ whiteSpace: "nowrap" }}>グッズ全15点</mark>の価格と買い方
        </>
      }
      heroLead={`横浜と静岡で5公演の「Yuzuru Hanyu ICE STORY 4th “WHITE BOX” TOUR」。公式グッズは全15点、1つずつで${yen(TOTAL)}です。会場で買えるのは、その日のチケットを持つ人だけ。チケットがない人は、1月7日の昼に始まる通販が頼りです。`}
      stickers={["横浜 1/9・11・13", "静岡 2/5・7", "整理券 〜1/4", "通販 1/7 12:00〜"]}
      heroExtra={
        <HeroNumbers
          count={items.length}
          total={TOTAL}
          totalNote={`Tシャツ2色・チャーム4種まで全部だと ${yen(ALL)}`}
          days={[
            { label: "整理券の申込締切まで", at: "2027-01-04T23:59:00+09:00", dateLabel: "1/4(月) 23:59" },
            { label: "通販の開始まで", at: "2027-01-07T12:00:00+09:00", dateLabel: "1/7(木) 12:00" },
            { label: "横浜の初日まで", at: "2027-01-09T17:00:00+09:00", dateLabel: "1/9(土) 17:00" },
            { label: "静岡の初日まで", at: "2027-02-05T16:00:00+09:00", dateLabel: "2/5(金) 16:00" },
            { label: "静岡の千秋楽まで", at: "2027-02-07T16:00:00+09:00", dateLabel: "2/7(日) 16:00" },
          ]}
        />
      }
      unofficialNote="この記事は、「WHITE BOX」公式サイトの案内をもとに ToolBoxJP 編集部がまとめた非公式のガイドです。羽生結弦さん・主催者とは関係ありません。販売時間は目安で、状況により変わると案内されています（2026年12月29日時点）。"
    >
      <ListCta href={LIST_URL} campaign={SLUG} placement="intro" title="15点を、通販が始まる前に選んでおく" button="WHITE BOXのリストで選ぶ">
        通販の受注数には限りがあります。「欲しい」を付けておけば、1月7日の12時に迷わず注文できます。
      </ListCta>

      <Tldr
        items={[
          <>通販は <strong>2027年1/7(木) 12:00から、アクセルストアで</strong>。チケットがなくても買えます</>,
          <>会場で買えるのは <strong>その日のチケットを持つ人だけ</strong>。横浜の電子整理券は 1/4(月) 23:59 まで申込</>,
          <>1アイテム5個まで。<strong>ペンライトなど光るものは、公演では使えません</strong></>,
        ]}
      />

      <Toc items={TOC} />

      <H2 id="buy" num={1}>
        買い方は2つ（通販と会場）
      </H2>
      <div className={s.tableWrap} role="region" aria-label="通販と会場の違い" tabIndex={0}>
        <table className={s.table}>
          <thead>
            <tr>
              <th scope="col"></th>
              <th scope="col">通販</th>
              <th scope="col">会場（横浜）</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">買える人</th>
              <td>だれでも</td>
              <td>その日のチケットを持つ人</td>
            </tr>
            <tr>
              <th scope="row">いつ</th>
              <td>1/7(木) 12:00〜</td>
              <td>1/9・11・13 の 10:30〜</td>
            </tr>
            <tr>
              <th scope="row">個数</th>
              <td>1アイテム5個まで</td>
              <td>1アイテム5個まで</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        通販は受注の上限に達すると終わります。発送の時期は公式ページに書かれていないので、公演に着て行きたいものがあるなら会場で買う方が確実です。海外からは Buyee Connect を通して注文できます。
      </p>
      <Card kind="info" label="静岡の会場販売は、まだ発表されていません（12/29時点）">
        <p>公式サイトに載っている会場販売と整理券の案内は、横浜の3公演だけです。静岡に行く人は、公式Xの続報を待ちましょう。</p>
      </Card>

      <H2 id="ticket" num={2}>
        横浜の電子整理券は1/4まで
      </H2>
      <Timeline
        items={[
          { date: "12/29(火) 18:00", text: <>抽選の申込開始</> },
          { date: "1/4(月) 23:59", text: <><strong>申込締切</strong></>, hot: true },
          { date: "1/6(水) 18:00", text: <>整理番号と、集合時間の発表</> },
          { date: "1/9・11・13", text: <>LINE で整理券の画面を見せて入場</> },
        ]}
      />
      <ul>
        <li>申込は LINE の公式アカウントから。友だちに追加して、「グッズ購入整理券」のバナーから申し込みます。<strong>友だち追加だけでは申し込みになりません</strong></li>
        <li>LINE を使わない人は、Apple か Google のアカウントで、Webページから申し込めます</li>
        <li>申し込めるのは、持っているチケットと同じ日の分だけ。1人1日1回で、あとから変更や取り消しはできません</li>
        <li>整理券は譲れません。QRコードのスクリーンショットも無効です</li>
      </ul>

      <H2 id="venue" num={3}>
        横浜3公演の販売時間
      </H2>
      <div className={s.tableWrap} role="region" aria-label="会場販売の時間" tabIndex={0}>
        <table className={s.table}>
          <thead>
            <tr>
              <th scope="col">公演日</th>
              <th scope="col">整理券あり</th>
              <th scope="col">整理券なし</th>
              <th scope="col">開演</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">1/9(土)</th>
              <td>10:30〜15:30</td>
              <td>15:30〜17:00</td>
              <td>17:00</td>
            </tr>
            <tr>
              <th scope="row">1/11(月・祝)</th>
              <td>10:30〜14:30</td>
              <td>14:30〜16:00</td>
              <td>16:00</td>
            </tr>
            <tr>
              <th scope="row">1/13(水)</th>
              <td>10:30〜14:30</td>
              <td>14:30〜16:00</td>
              <td>16:00</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        終演後にも約1時間の販売があります（最終入場は 1/9 が19:50、1/11 と 1/13 が18:50）。整理券がなくても、当日のチケットがあれば並んだ順に買えますが、数と時間には限りがあります。支払いは現金とキャッシュレスです。
      </p>

      <ArticleAd />

      <H2 id="price" num={4}>
        全15点の価格表
      </H2>
      <PriceTable caption="Yuzuru Hanyu ICE STORY 4th “WHITE BOX” TOUR グッズ" items={items} groups={PRICE_GROUPS} />
      <p className={s.tableNote}>
        公式サイトの商品一覧は画像で公開されています。この表は、Mochico のリストに登録した商品名と価格です（2026年12月29日）。注文の前に、公式の画像でもう一度確かめてください。
      </p>
      <h3>チェックして予算を出す</h3>
      <GoodsBudget items={items} listHref={LIST_URL} listLabel="選んだら Mochico に残す" campaign={SLUG} />

      <H2 id="course" num={5}>
        1万円・3万円コース
      </H2>
      <Course label="1万円コース" title="観た記念に、まずこの3つ" items={items} lines={[{ name: PAMPHLET }, { name: TEE, note: "AかBを1枚" }, { name: FACE_TOWEL }]}>
        残り500円。めじるしチャーム（{yen(p(CHARM))}）まで足すと、少しだけ1万円を超えます。
      </Course>
      <Course
        label="3万円コース"
        title="着るもの＋0とkaku＋おうち時間"
        items={items}
        lines={[{ name: PAMPHLET }, { name: "ジップアップパーカー" }, { name: FACE_TOWEL }, { name: ZERO }, { name: KAKU }, { name: CHARM, note: "4種から1つ" }, { name: "ステンレスマグカップ" }, { name: TEA }]}
      >
        マグカップと紅茶で、公演のあとの余韻まで楽しむ組み合わせです。
      </Course>
      <h3>0（ゼロ）と kaku を全部そろえる</h3>
      <SumRows
        rows={[
          { label: ZERO, value: p(ZERO) },
          { label: KAKU, value: p(KAKU) },
          { label: "めじるしチャーム 全4種", note: `1つ${yen(p(CHARM))}×4`, value: p(CHARM) * 4 },
          { label: "合計", value: p(ZERO) + p(KAKU) + p(CHARM) * 4, strong: true },
        ]}
      />

      <H2 id="rule" num={6}>
        会場の決まり（ペンライトは使えない）
      </H2>
      <DontMiss
        items={[
          { tag: "禁止", title: "ペンライト・サイリウムなど、光るもの", text: "演出の都合で使えないと案内されています。グッズにもペンライトはありません。" },
          { tag: "禁止", title: "撮影と、花・プレゼントの投げ込み", text: "スマホでの撮影もできません。リンクへの投げ込みは禁止で、会場での預かりもありません。" },
          { tag: "原本が必要", title: "顔写真つきの身分証", text: "チケットの名前と同じ本人の身分証が必要です。コピーや期限切れは使えません。" },
          { tag: "ロッカーへ", title: "大きな荷物は持ち込めません", text: "スーツケースはロッカーに預けるよう案内されています。グッズを買ったあとの荷物も、小さくまとめておきましょう。" },
        ]}
      />

      <H2 id="schedule" num={7}>
        公演の日程
      </H2>
      <ul>
        <li><strong>横浜・ぴあアリーナMM</strong>：1/9(土) 17:00、1/11(月・祝) 16:00、1/13(水) 16:00 開演</li>
        <li><strong>静岡・エコパアリーナ</strong>：2/5(金) 16:00、2/7(日) 16:00 開演</li>
      </ul>
      <p>開場はどの日も開演の1時間30分前です。横浜のアリーナS・A席の人は、入場の前にリストバンドの受け取りが必要です。</p>
      <Checklist
        title="WHITE BOX の持ち物"
        icon={<ShoppingBag size={18} strokeWidth={2} />}
        items={[
          { must: true, text: "チケットと、本人の身分証の原本" },
          { must: true, text: "整理券を表示できるスマホ", why: "スクリーンショットは無効" },
          { text: "あたたかい服とひざかけ", why: "氷のある会場は冷える" },
          { text: "たためるエコバッグ", why: "大きな荷物は持ち込めない" },
        ]}
      />
      <Bubble>整理券の番号は1/6の夜、通販は1/7の昼に始まるよ。番号を見てから、会場で買うか通販にするかを決められるね。</Bubble>

      <ListCta href={LIST_URL} campaign={SLUG} placement="footer" title="会場で買うもの、通販に回すもの" button="WHITE BOXのリストを開く">
        会場で買えたものにチェックを付けておくと、通販で足すものがすぐわかります。チャームのように種類があるものは、買った分をメモしておくと安心です。
      </ListCta>
      <MochicoNudge title="公演ごとに、グッズを記録" campaign={SLUG}>
        <p>
          Mochico（モチコ）は、公演ごとにグッズを記録できる無料のツールです。遠征の準備は「<Link href="/blog/live-ensei-checklist">遠征の持ち物チェックリスト</Link>」もどうぞ。
        </p>
      </MochicoNudge>

      <OfficialLinks
        items={[
          { href: "https://whitebox.icestory.jp/goods.html", title: "公式グッズページ（整理券・通販の入口）", icon: <ShoppingBag size={18} strokeWidth={2} /> },
          { href: "https://whitebox.icestory.jp/schedule.html", title: "日程・チケット", icon: <Ticket size={18} strokeWidth={2} /> },
          { href: "https://whitebox.icestory.jp/guidance.html", title: "来場の注意事項", icon: <TriangleAlert size={18} strokeWidth={2} /> },
        ]}
      />
      <Sources
        items={[
          { href: "https://whitebox.icestory.jp/goods.html", label: "「WHITE BOX」公式サイト GOODS（会場販売・電子整理券・通販、2026年12月29日確認）" },
          { href: "https://whitebox.icestory.jp/schedule.html", label: "「WHITE BOX」公式サイト SCHEDULE（2026年12月29日確認）" },
          { href: "https://whitebox.icestory.jp/guidance.html", label: "「WHITE BOX」公式サイト GUIDANCE（2026年12月29日確認）" },
        ]}
      />
    </OshiArticleLayout>
  );
}
