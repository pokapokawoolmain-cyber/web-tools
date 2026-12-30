import Link from "next/link";
import { MapPin, ShoppingBag, Store, Ticket } from "lucide-react";
import { getBlogPost } from "@/data/blog-posts";
import { mochicoArticleMeta } from "../_components/mochico/meta";
import { ArticleAd, Bubble, Card, Checklist, Figure, H2, MochicoNudge, OfficialLinks, OshiArticleLayout, Sources, Tldr, Toc, oshiStyles as s, type TocItem } from "../_components/oshi/OshiArticle";
import { DateCards } from "../_components/oshi/DateCards";
import { GoodsBudget } from "../_components/oshi/LiveWidgets";
import { Course, DontMiss, HeroNumbers, ListCta, PriceTable, SumRows, priceOf, sumItems, yen, type PriceGroup } from "../_components/oshi/GoodsFeature";
import { LIVE_LISTS } from "../_components/oshi/live-lists";
import { TravelFrame } from "@/components/affiliate/frames";
import { VARIANTS } from "./variants";

const SLUG = "mrs-green-apple-harmony2-goods";
const post = getBlogPost(SLUG)!;
const list = LIVE_LISTS.mgaharmony2;
const LIST_URL = list.listUrl!;
const LIST_COUNT = list.items.length;
const LIST_TOTAL = sumItems(list.items);
/** 色・柄・種類ごとに分けた全商品 */
const items = VARIANTS;
const p = (name: string) => priceOf(items, name);

export const metadata = mochicoArticleMeta(post, [
  "ミセス Harmony2 グッズ",
  "Mrs. GREEN APPLE Harmony2 グッズ",
  "ミセス Harmony2 グッズ 値段",
  "ミセス Harmony2 グッズ 先行販売",
  "ミセス Harmony2 ポップアップ",
  "ミセス Harmony2 Tシャツ サイズ",
  "ポピ ラピ ぺぺ マスコット",
  "ミセス Kアリーナ グッズ",
]);

const LIGHT = "MGA Official Light Stick";
const PHOTO = "MGA Special Photo Card Set “Harmony2”";
const FIG_SET = "フィギュア全3種セット";
const TOTAL = sumItems(items);
const PHOTO_MAX = 15;
const PHOTO_KINDS = 41;

/** 「名前 / 種類」の商品のうち、同じ価格の種類を価格表で1行にまとめる。価格が違う種類を混ぜるとビルドで止まる */
const kinds = (base: string, list: string[]) => list.map((k) => `${base} / ${k}`);
const LINES = [
  { group: "ライトスティック", name: LIGHT, of: [LIGHT], note: "単4アルカリ電池3本" },
  { group: "ライトスティック", name: "ミニチュア - ORIGINAL ver. -", of: ["MGA Official Light Stick ミニチュア - ORIGINAL ver. -"], note: "キーホルダー。会場の演出とは連動しない" },
  { group: "着る（S／M／L／XL）", name: "Tシャツ A", of: kinds("Tシャツ A", ["ブラック"]), note: "ブラック" },
  { group: "着る（S／M／L／XL）", name: "Tシャツ B", of: kinds("Tシャツ B", ["ペールイエロー", "ライトピンク", "ブラック"]), note: "ペールイエロー／ライトピンク／ブラック" },
  { group: "着る（S／M／L／XL）", name: "Tシャツ C", of: kinds("Tシャツ C", ["アイボリー", "ブラック"]), note: "アイボリー／ブラック" },
  { group: "着る（S／M／L／XL）", name: "Tシャツ D", of: kinds("Tシャツ D", ["ライトブルー"]), note: "ライトブルー" },
  { group: "着る（S／M／L／XL）", name: "Tシャツ E", of: kinds("Tシャツ E", ["ブラック"]), note: "ブラック" },
  { group: "着る（S／M／L／XL）", name: "ロングスリーブTシャツ", of: kinds("ロングスリーブTシャツ", ["アクアブルー", "ペールグリーン"]), note: "アクアブルー／ペールグリーン" },
  { group: "着る（S／M／L／XL）", name: "ロングスリーブTシャツ（ネイビー）", of: kinds("ロングスリーブTシャツ", ["ネイビー"]) },
  { group: "着る（S／M／L／XL）", name: "スウェット", of: ["スウェット"], note: "淡いブルー" },
  { group: "タオル（約112×40cm）", name: "キービジュアルタオル", of: ["キービジュアルタオル"] },
  { group: "タオル（約112×40cm）", name: "ジャガードロゴタオル", of: ["ジャガードロゴタオル"] },
  { group: "タオル（約112×40cm）", name: "プリントロゴタオル", of: ["プリントロゴタオル"] },
  { group: "バッグ・ポーチ", name: "トートバッグ", of: kinds("トートバッグ", ["A", "B"]), note: "A／B・約38×41cm" },
  { group: "バッグ・ポーチ", name: "コーデュロイミニトートバッグ", of: ["コーデュロイミニトートバッグ"], note: "約24×19×10.5cm" },
  { group: "バッグ・ポーチ", name: "ショッピングバッグ", of: ["ショッピングバッグ"], note: "約43×33×17cm" },
  { group: "バッグ・ポーチ", name: "ポーチ", of: ["ポーチ"], note: "約20×16.5×7cm" },
  { group: "キャラクター・フィギュア", name: "マスコットポーチ", of: kinds("マスコットポーチ", ["ポピ", "ラピ", "ぺぺ"]), note: "ポピ／ラピ／ぺぺ" },
  { group: "キャラクター・フィギュア", name: "マスコット", of: kinds("マスコット", ["ポピ", "ラピ", "ぺぺ"]), note: "ポピ／ラピ／ぺぺ" },
  { group: "キャラクター・フィギュア", name: "フィギュア", of: kinds("フィギュア", ["Ryochan ver.", "Motoki ver.", "Hiloto ver."]), note: "Ryochan／Motoki／Hiloto ver." },
  { group: "キャラクター・フィギュア", name: FIG_SET, of: [FIG_SET], note: "紙の背景つき" },
  { group: "小物", name: "ラバーバンド", of: kinds("ラバーバンド", ["ピンク", "ブルー"]), note: "ピンク／ブルー" },
  { group: "小物", name: PHOTO, of: [PHOTO], note: `ランダム3枚入り・全${PHOTO_KINDS}種` },
  { group: "カスタムアイテム", name: "ベースキーホルダー", of: ["ベースキーホルダー"], note: "りんご型のケース" },
  { group: "カスタムアイテム", name: "ラバーチャーム A〜I", of: kinds("ラバーチャーム", [..."ABCDEFGHI"]) },
  { group: "カスタムアイテム", name: "ラバーチャーム J", of: kinds("ラバーチャーム", ["J"]), note: "りんごのケースに入らない大きさ" },
  { group: "カスタムアイテム", name: "ベースロゴカラビナ", of: ["ベースロゴカラビナ"] },
  { group: "カスタムアイテム", name: "チャーム A〜D", of: kinds("チャーム", [..."ABCD"]) },
  { group: "カスタムアイテム", name: "チャーム E・F・J〜M", of: kinds("チャーム", [..."EFJKLM"]) },
  { group: "カスタムアイテム", name: "チャーム G〜I", of: kinds("チャーム", [..."GHI"]) },
  { group: "カスタムアイテム", name: "ベースショルダーストラップ", of: ["ベースショルダーストラップ / グリーン"], note: "グリーン・約100〜130cm" },
  { group: "カスタムアイテム", name: "ピンズ A・C", of: kinds("ピンズ", [..."AC"]) },
  { group: "カスタムアイテム", name: "ピンズ B・E〜H", of: kinds("ピンズ", [..."BEFGH"]) },
  { group: "カスタムアイテム", name: "ピンズ D・I〜L", of: kinds("ピンズ", [..."DIJKL"]) },
];
const covered = LINES.flatMap((l) => l.of);
if (covered.length !== items.length || new Set(covered).size !== items.length) throw new Error(`価格表にない商品があります（表${covered.length}種・リスト${items.length}種）`);
const TABLE_ITEMS = LINES.map((l) => {
  const prices = new Set(l.of.map(p));
  if (prices.size !== 1) throw new Error(`「${l.name}」に価格の違う種類が混ざっています`);
  return { name: l.name, price: [...prices][0] };
});
const PRICE_GROUPS: PriceGroup[] = [...new Set(LINES.map((l) => l.group))].map((title) => ({
  title,
  rows: LINES.filter((l) => l.group === title).map((l) => ({
    name: l.name,
    note: [l.of.length > 1 ? `全${l.of.length}種・1つの値段` : "", l.note ?? ""].filter(Boolean).join("。") || undefined,
  })),
}));

const TOC: TocItem[] = [
  { id: "route", label: "あなたのチケットなら、どこで買える？" },
  { id: "ship", label: "先行で買ったグッズはいつ届く？" },
  { id: "popup", label: "POP-UPは東京・横浜・大阪の4か所" },
  { id: "course", label: "1万円・3万円コース" },
  { id: "custom", label: "チャームとピンズは、土台から選ぶ" },
  { id: "random", label: "ランダムはフォトカードだけ" },
  { id: "light", label: "持ち込めるライトスティック" },
  { id: "size", label: "Tシャツ・ロンT・スウェットのサイズ" },
  { id: "price", label: "全35点の価格表と予算計算" },
  { id: "show", label: "全20公演の日程と、まだ分からないこと" },
];

const SIZES = [
  { name: "Tシャツ A〜E", rows: ["65・49・19", "69・52・20", "73・55・22", "77・58・24"] },
  { name: "ロングスリーブTシャツ", rows: ["66・53・60", "70・57・61", "74・61・62", "78・65・63"] },
  { name: "スウェット", rows: ["63・55・59", "66・58・60", "69・61・61", "72・64・62"] },
];

export default function Page() {
  return (
    <OshiArticleLayout
      post={post}
      theme="mgaharmony2"
      heading={
        <>
          ミセス「Harmony2」<mark style={{ whiteSpace: "nowrap" }}>グッズ全{LIST_COUNT}点</mark>の価格と買い方
        </>
      }
      heroLead="花と蝶が舞う「Harmony2」のグッズが、12/28に発表されました。初登場のポピ・ラピ・ぺぺに、好きな形を選んで付けるチャームやピンズ。にぎやかなラインナップですが、オンライン先行を使えるかどうかは、チケットをどの先行で買ったかで決まります。まずは自分の買い場所から確かめましょう。"
      stickers={["2/20〜6/2 全20公演", "Kアリーナ横浜", "先行 12/30 23:59まで", "POP-UP 2/17から"]}
      heroExtra={
        <HeroNumbers
          count={LIST_COUNT}
          total={LIST_TOTAL}
          totalNote={`チャームやピンズは1つ・いちばん安い種類で計算。色や種類まで全部なら${items.length}種・${yen(TOTAL)}`}
          days={[
            { label: "オンライン先行の締切まで", at: "2026-12-30T23:59:00+09:00", dateLabel: "12/30(水) 23:59（2/20〜3/17公演分）" },
            { label: "CD購入者限定先行の締切まで", at: "2027-01-05T23:59:00+09:00", dateLabel: "1/5(火) 23:59（チケット）" },
            { label: "POP-UP STORE まで", at: "2027-02-17T00:00:00+09:00", dateLabel: "2/17(水) 原宿・新宿・横浜" },
            { label: "ライブ初日まで", at: "2027-02-20T18:00:00+09:00", dateLabel: "2/20(土) 18:00 開演" },
            { label: "最終公演まで", at: "2027-06-02T19:00:00+09:00", dateLabel: "6/2(水) 19:00 開演" },
          ]}
        />
      }
      unofficialNote="この記事は、Mrs. GREEN APPLE の公式サイトと公式グッズ通販サイトの案内をもとに、ToolBoxJP 編集部がまとめた非公式のガイドです。出演者・主催者とは関係ありません。商品や受付の内容は変わることがあります（2026年12月29日時点）。"
    >
      <ListCta href={LIST_URL} campaign={SLUG} placement="intro" title="ポピか、ラピか、ぺぺか。まずは予算から" button={`${LIST_COUNT}点から欲しいものを選ぶ`}>
        Harmony2 のグッズ{LIST_COUNT}点が、値段つきのリストになっています。「欲しい」を付けると合計がその場で出るので、先行で買う分と POP-UP で見てから決める分を分けられます。
      </ListCta>

      <Tldr
        items={[
          <>
            2/20〜3/17公演分のオンライン先行は<strong>12/30(水) 23:59まで</strong>。Ringo Jam の会員限定チケット先行で当たった人と、その同行者（国内会員）が対象
          </>,
          <>
            <strong>チケットがなくても POP-UP で買えます</strong>。原宿・新宿・横浜が2/17から、大阪が3/5から
          </>,
          <>
            買い逃しても、後日<strong>オンライン受注販売</strong>の予定あり。期間内に注文した人全員に用意されます
          </>,
        ]}
      />

      <Toc items={TOC} />

      <H2 id="route" num={1}>
        あなたのチケットなら、どこで買える？
      </H2>
      <p>オンライン先行は、Ringo Jam の会員なら誰でも使えるわけではありません。チケットを買った先行の名前を確かめて、下の表を見てください。</p>
      <div className={s.tableWrap} role="region" aria-label="チケットの種類ごとの買い方" tabIndex={0}>
        <table className={s.table}>
          <caption>2/20〜3/17公演のチケットを持っている人</caption>
          <tbody>
            <tr>
              <th scope="row">最速先行・全会員＋CD購入者限定先行・全会員先行</th>
              <td>
                <strong>オンライン先行で買える</strong>。12/28(月) 16:00〜12/30(水) 23:59
              </td>
            </tr>
            <tr>
              <th scope="row">CD購入者限定先行</th>
              <td>オンライン先行は対象外。POP-UP か会場販売へ</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className={s.tableWrap} role="region" aria-label="4月以降の公演やチケットがない場合の買い方" tabIndex={0}>
        <table className={s.table}>
          <caption>4/21以降の公演の人・チケットがない人</caption>
          <tbody>
            <tr>
              <th scope="row">4/21以降の公演（会員限定先行・Pontaパス会員先行）</th>
              <td>オンライン先行の受付は後日案内。Pontaパス会員先行の人も、4/21公演分の受付から使えます</td>
            </tr>
            <tr>
              <th scope="row">チケットがない</th>
              <td>POP-UP か、後日のオンライン受注販売へ</td>
            </tr>
          </tbody>
        </table>
      </div>
      <Card kind="point" label="先行のページには、特設サイトから入る">
        <p>
          通販サイトを直接開いても買えません。公式特設サイトの「受付はこちら」からログインして進みます。通販サイトのアカウント登録も必要で、Mrs. GREEN APPLE OFFICIAL STORE の登録とは別です。<strong>注文後の追加・変更・キャンセルはできません</strong>。住所も先に確かめておきましょう。
        </p>
      </Card>
      <h3>買える数と、先行だけの特典</h3>
      <ul>
        <li>
          1会計につき<strong>各商品2点まで</strong>。Tシャツなどは、サイズを問わず2点まで
        </li>
        <li>フォトカードセットだけは{PHOTO_MAX}点まで</li>
        <li>
          1会計で商品代金5,000円（税込・送料と手数料を除く）以上なら、「スマホステッカー」を先着で1枚。<strong>オンライン先行だけの特典</strong>です
        </li>
      </ul>

      <H2 id="ship" num={2}>
        先行で買ったグッズはいつ届く？
      </H2>
      <p>公演日ごとに発送の時期が違います。どの公演も、初日の1週間前までに発送を終える予定です。</p>
      <Figure caption="編集部作成。公式の案内にある発送完了の予定日です（届く日ではありません）。">
        <DateCards
          id="h2ship"
          title="公演日ごとの発送完了予定日"
          desc="2/20・21公演は2/13まで、2/27・28公演は2/20まで、3/6・7公演は2/27まで、3/10・11公演は3/3まで、3/16・17公演は3/9までに発送完了予定。"
          cards={[
            { date: "2/20(土)・21(日) 公演", title: "2/13(土) までに発送完了", fill: "#fbe3ec", ink: "#6f1f47" },
            { date: "2/27(土)・28(日) 公演", title: "2/20(土) までに発送完了", fill: "#e6f3dd", ink: "#23502f" },
            { date: "3/6(土)・7(日) 公演", title: "2/27(土) までに発送完了", fill: "#e2f0fa", ink: "#1d4a6b" },
            { date: "3/10(水)・11(木) 公演", title: "3/3(水) までに発送完了", fill: "#fff1d6", ink: "#6b4708" },
            { date: "3/16(火)・17(水) 公演", title: "3/9(火) までに発送完了", fill: "#ece6f8", ink: "#46307a" },
          ]}
        />
      </Figure>
      <p>地域や天候によっては公演に間に合わないこともある、と案内されています。遠征で早めに家を出る人は、出発日も考えて選びましょう。</p>

      <H2 id="popup" num={3}>
        POP-UPは東京・横浜・大阪の4か所
      </H2>
      <ul>
        <li>
          <strong>原宿</strong>：UNIVERSAL MUSIC STORE HARAJUKU 1F・3F、2/17(水)〜3/3(水)。11:00〜20:00（最終入場 19:30）
        </li>
        <li>
          <strong>新宿</strong>：新宿マルイ 本館 6F、2/17(水)〜2/28(日)。11:00〜20:00（最終入場 19:30）
        </li>
        <li>
          <strong>横浜</strong>：スカイビル 8F、2/17(水)〜3/21(日)。11:00〜19:30（最終入場 19:00）
        </li>
        <li>
          <strong>大阪</strong>：ルクア サウス 11F、3/5(金)〜3/14(日)。11:00〜19:30（最終入場 19:00）
        </li>
      </ul>
      <p>
        横浜のスカイビルは、3月の公演がすべて終わったあとの3/21まで開いています。<strong>ライブの前の日や次の日に寄れる</strong>ので、遠征の人にも使いやすい場所です。
      </p>
      <Card kind="memo" label="入り方と特典の中身は、これから発表">
        <p>1会計で商品代金5,000円（税込）以上なら、POP-UP 限定の特典を先着で1点もらえます。特典の中身と、予約が必要かどうかなどの入場方法は、12/29の時点で「後日案内」です。5店目以降も、決まり次第お知らせがあります。</p>
      </Card>

      <H2 id="course" num={4}>
        1万円・3万円コース
      </H2>
      <Course
        label="1万円コース"
        title="花柄のTシャツで、春を先取り"
        items={items}
        lines={[{ name: "Tシャツ B / ライトピンク", note: "ほかの色も同じ値段" }, { name: "キービジュアルタオル" }, { name: "ラバーバンド / ピンク", note: "ブルーも同じ値段" }, { name: PHOTO, note: "1パック・ランダム3枚" }]}
      >
        着る、かける、腕に付ける。会場で使うものをひととおりそろえて、最後の500円で運だめしもできます。
      </Course>
      <Course
        label="3万円コース"
        title="ライトスティックから、新しい子まで"
        items={items}
        lines={[
          { name: LIGHT, note: "持っている人は引き算を" },
          { name: "Tシャツ A / ブラック", note: "背中のロゴと蝶にラメ" },
          { name: "スウェット" },
          { name: "ジャガードロゴタオル" },
          { name: "マスコット / ポピ", note: "ラピ・ぺぺも同じ値段" },
          { name: "ラバーバンド / ブルー" },
          { name: "ピンズ / D", note: "I〜Lも同じ値段" },
          { name: PHOTO, note: "1パック・ランダム3枚" },
        ]}
      >
        SHADOWS などで MGA Official Light Stick を買った人は、{yen(p(LIGHT))}がまるごと浮きます。
      </Course>
      <h3>ポピ・ラピ・ぺぺを迎えるなら</h3>
      <p>メンバー3人をイメージした、初登場のキャラクターです。通販の商品一覧では、3種が別々の商品として並んでいます。</p>
      <SumRows
        rows={[
          { label: "マスコット＋マスコットポーチ", note: "好きな1キャラ", value: p("マスコット / ポピ") + p("マスコットポーチ / ポピ") },
          { label: "マスコット3種", value: p("マスコット / ポピ") * 3 },
          { label: "3キャラのマスコットとポーチ全部", value: (p("マスコット / ポピ") + p("マスコットポーチ / ポピ")) * 3, strong: true },
        ]}
      />
      <p>
        フィギュアは単品が{yen(p("フィギュア / Motoki ver."))}で、3種セットが{yen(p(FIG_SET))}。<strong>値段は単品3つと同じ</strong>ですが、紙の背景が付くのはセットだけです。3人そろえるなら、セットを選びましょう。
      </p>

      <ListCta href={LIST_URL} campaign={SLUG} placement="inline" title="スウェットか、マスコット3つか" button="合計を見ながらリストで選ぶ">
        スウェットは{yen(p("スウェット"))}、マスコット3種は{yen(p("マスコット / ポピ") * 3)}。値段が近いと迷います。チェックを付け外しして、自分の1万円、3万円を組んでみてください。
      </ListCta>

      <ArticleAd />

      <H2 id="custom" num={5}>
        チャームとピンズは、土台から選ぶ
      </H2>
      <p>
        カスタムアイテムは、土台とパーツが別売りです。どのチャームとピンズも<strong>ランダムではなく、好きな種類を選べます</strong>。先に土台を決めると、買うパーツを間違えません。
      </p>
      <SumRows
        rows={[
          { label: "りんごのケースにラバーチャームを1つ", note: "ベースキーホルダー＋ラバーチャーム A〜I", value: p("ベースキーホルダー") + p("ラバーチャーム / A") },
          { label: "カラビナにチャームを1つ", note: "ベースロゴカラビナ＋チャーム E・F・J〜M", value: p("ベースロゴカラビナ") + p("チャーム / E") },
          { label: "ミニトートを肩かけに", note: "コーデュロイミニトート＋ショルダーストラップ", value: p("コーデュロイミニトートバッグ") + p("ベースショルダーストラップ / グリーン") },
        ]}
      />
      <ul>
        <li>りんごのケースには「M」「G」「A」のラバーチャームが最初から入っています</li>
        <li>
          <strong>ラバーチャーム J は、りんごのケースに入りません</strong>。約9×7.5cmと大きめです
        </li>
        <li>ピンズは、ショルダーストラップのロゴ部分に付けてアレンジできます</li>
      </ul>

      <H2 id="random" num={6}>
        ランダムはフォトカードだけ
      </H2>
      <p>
        公式がランダムと案内しているのは、{PHOTO}（{yen(p(PHOTO))}）だけです。1パック3枚入りで、全{PHOTO_KINDS}種。メンバーの直筆サイン入りカードやセルフィーのカードも、レアとして入っています。
      </p>
      <SumRows
        rows={[
          { label: `全${PHOTO_KINDS}種に必要な最少の数`, note: `1枚もダブらない場合で${Math.ceil(PHOTO_KINDS / 3)}パック`, value: Math.ceil(PHOTO_KINDS / 3) * p(PHOTO) },
          { label: "先行の1会計で買える上限", note: `${PHOTO_MAX}パック・${PHOTO_MAX * 3}枚`, value: PHOTO_MAX * p(PHOTO) },
        ]}
      />
      <p>
        レアもあるので、上限まで買っても全種がそろうとは考えないほうが安全です。先に予算を決めて、ダブった分は<Link href="/blog/random-goods-management">記録しながら交換</Link>するのがおすすめです。
      </p>

      <H2 id="light" num={7}>
        持ち込めるライトスティック
      </H2>
      <ul>
        <li>
          <strong>使える</strong>：MGA Official Light Stick、WELTRAUM Light Band
        </li>
        <li>
          <strong>持ち込みはできるが、公演中は消す</strong>：ミニチュア - ORIGINAL ver. -（演出と連動しません）
        </li>
        <li>
          <strong>持ち込めない</strong>：Atlantis Light Stick、NOAH no HAKOBUNE Light Band など以前の製品、ほかのペンライトやサイリウム
        </li>
      </ul>
      <Card kind="memo" label="電池は家から持っていく">
        <p>
          MGA Official Light Stick は単4のアルカリ電池が3本。<strong>会場の物販で交換用の電池は売っていません</strong>。マンガン電池は使えないので、買うときに種類も確かめましょう。
        </p>
      </Card>

      <H2 id="size" num={8}>
        Tシャツ・ロンT・スウェットのサイズ
      </H2>
      <p>数字は「身丈・身幅・袖丈」の順（cm）です。Tシャツは A〜E のどれも同じ寸法です。</p>
      {SIZES.map((z) => (
        <div key={z.name}>
          <h3>{z.name}</h3>
          <ul>
            {z.rows.map((r, i) => (
              <li key={r}>
                <strong>{["S", "M", "L", "XL"][i]}</strong>：{r}
              </li>
            ))}
          </ul>
        </div>
      ))}
      <p>ロングスリーブは、同じサイズのTシャツより身幅が4〜7cm広い、大きめのシルエットです。中に着込むかどうかも考えて選びましょう。</p>

      <H2 id="price" num={9}>
        全{LIST_COUNT}点の価格表と予算計算
      </H2>
      <p>
        値段が種類で変わるチャームやピンズは、行を分けて載せました。色や種類を1つずつ数えると、全部で{items.length}種あります。
      </p>
      <PriceTable caption="Mrs. GREEN APPLE on “Harmony2” オフィシャルグッズ" items={TABLE_ITEMS} groups={PRICE_GROUPS} total={TOTAL} totalLabel={`全${items.length}種を1つずつ`} />
      <p className={s.tableNote}>
        価格は税込。
        <a href="https://mrsgreenapple.com/feature/harmony_2_goods" target="_blank" rel="noopener noreferrer">
          公式のグッズページ
        </a>
        で確認しました（2026年12月29日）。商品は追加・変更される場合があります。
      </p>
      <h3>チェックして予算を出す</h3>
      <GoodsBudget items={items} listHref={LIST_URL} listLabel="選んだら Mochico に残す" campaign={SLUG} />

      <H2 id="show" num={10}>
        全20公演の日程と、まだ分からないこと
      </H2>
      <p>会場は、すべて Kアリーナ横浜です。</p>
      <h3>16:30開場・18:00開演</h3>
      <ul>
        <li>2/20(土)・21(日)</li>
        <li>2/27(土)・28(日)</li>
        <li>3/6(土)・7(日)</li>
        <li>5/8(土)・9(日)</li>
      </ul>
      <h3>17:30開場・19:00開演</h3>
      <ul>
        <li>3/10(水)・11(木)</li>
        <li>3/16(火)・17(水)</li>
        <li>4/21(水)・22(木)</li>
        <li>5/12(水)・13(木)</li>
        <li>5/18(火)・19(水)</li>
        <li>6/1(火)・2(水)</li>
      </ul>
      <p>
        チケットは全公演で顔写真の登録が必要です。申込者だけでなく同行者も、登録していないと入場できません。会場までの行き方や座席の見え方は「<Link href="/blog/k-arena-yokohama-guide">Kアリーナ横浜 完全ガイド</Link>」、泊まる人は「<Link href="/blog/k-arena-yokohama-hotels">会場の近くのホテル15軒</Link>」にまとめています。
      </p>
      <TravelFrame slug={SLUG} />

      <Card kind="memo" label="まだ発表されていないこと（12/29時点）">
        <p>
          <strong>会場販売の時間と買い方、4/21公演分からのオンライン先行の日程、受注販売の受付期間と対象の商品</strong>は、どれも後日の案内です。会場はとても混みそうなので、公式はオンライン先行と POP-UP を使うように呼びかけています。
        </p>
      </Card>

      <h3>急ぐ順のチェック</h3>
      <DontMiss
        items={[
          { tag: "12/30まで", title: "2/20〜3/17公演分のオンライン先行", text: "23:59まで。在庫の上限に達した商品は、その前に終わることがあります。" },
          { tag: "1/5まで", title: "チケットのCD購入者限定先行", text: "23:59まで。申し込む人だけ、アルバム「POPS」の購入特典「Harmony CODE」が必要です。当落発表は1/23(土) 20:00から。" },
          { tag: "2/17から", title: "原宿・新宿・横浜の POP-UP", text: "新宿は2/28まで、原宿は3/3まで。入り方の案内が出たら、早めに確かめましょう。" },
          { tag: "後日", title: "オンライン受注販売", text: "期間内に注文すれば全員分が用意されます。急がない人は、これを待つのも手です。" },
        ]}
      />
      <Checklist
        title="買う前に決めておくこと"
        icon={<ShoppingBag size={18} strokeWidth={2} />}
        items={[
          { must: true, text: "チケットを買った先行の名前を確かめる", why: "オンライン先行を使えるかが決まる" },
          { must: true, text: "Tシャツのサイズと色を決める", why: "注文後の変更はできない" },
          { text: "カスタムアイテムは土台とパーツをセットで選ぶ" },
          { text: "単4アルカリ電池を3本用意する", why: "会場では買えない" },
        ]}
      />
      <Bubble>先行、POP-UP、受注販売。買える場所は3つ以上あるから、あわてて転売品に手を出さなくて大丈夫だよ。</Bubble>

      <ListCta href={LIST_URL} campaign={SLUG} placement="footer" title="先行で買えた分、POP-UPで探す分" button="Harmony2のリストを開く">
        買えたものを「持ってる」に変えていけば、残りがひと目で分かります。一緒に行く友だちにリンクを送ると、それぞれ自分のチェックを付けられます。
      </ListCta>
      <MochicoNudge title="買ったチャーム、どれだっけ？をなくす" campaign={SLUG}>
        <p>
          Mochico（モチコ）は、公演ごとにグッズを記録できる無料のツールです。チャームやピンズの種類、フォトカードのダブりを残しておくと、POP-UP や会場で同じものを買わずにすみます。2026年のツアーのグッズは「<Link href="/blog/mrs-green-apple-shadows-kobe-goods">ミセス「SHADOWS」グッズの値段と買い方</Link>」で紹介しています。
        </p>
      </MochicoNudge>

      <OfficialLinks
        items={[
          { href: "https://mrsgreenapple.com/feature/harmony_2_goods", title: "Harmony2 グッズ（全商品・買い方）", icon: <ShoppingBag size={18} strokeWidth={2} /> },
          { href: "https://mga.fannect.jp/pages/harmony2", title: "オンライン先行販売の案内", icon: <Store size={18} strokeWidth={2} /> },
          { href: "https://mrsgreenapple.com/feature/harmony_2", title: "Harmony2 特設サイト（日程・チケット）", icon: <Ticket size={18} strokeWidth={2} /> },
          { href: "https://k-arena.com/schedule/20270601-1/", title: "Kアリーナ横浜の公演ページ", icon: <MapPin size={18} strokeWidth={2} /> },
        ]}
      />
      <Sources
        items={[
          { href: "https://mrsgreenapple.com/feature/harmony_2_goods", label: "Mrs. GREEN APPLE OFFICIAL SITE「Harmony2」GOODS（価格・サイズ・注意事項、2026年12月29日確認）" },
          { href: "https://mrsgreenapple.com/news/detail/23617", label: "同「Harmony2」OFFICIAL GOODS ラインナップ公開（販売方法・POP-UP、2026年12月29日確認）" },
          { href: "https://mga.fannect.jp/pages/harmony2", label: "Mrs. GREEN APPLE OFFICIAL LIVE GOODS STORE「Harmony2」（対象者・発送・購入制限・特典、2026年12月29日確認）" },
          { href: "https://mrsgreenapple.com/news/detail/23363", label: "Mrs. GREEN APPLE OFFICIAL SITE「Harmony2」全会員先行のご案内（開場・開演、顔写真登録）" },
          { href: "https://mrsgreenapple.com/feature/harmony_2", label: "同「Harmony2」特設サイト（CD購入者限定先行）" },
        ]}
      />
    </OshiArticleLayout>
  );
}
