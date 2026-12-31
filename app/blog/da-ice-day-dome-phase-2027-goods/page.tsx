import Link from "next/link";
import { MapPin, ShoppingBag, Store } from "lucide-react";
import { getBlogPost } from "@/data/blog-posts";
import { mochicoArticleMeta } from "../_components/mochico/meta";
import { ArticleAd, Bubble, Card, Checklist, H2, MochicoNudge, OfficialLinks, OshiArticleLayout, Sources, Timeline, Tldr, Toc, oshiStyles as s, type TocItem } from "../_components/oshi/OshiArticle";
import { GoodsBudget } from "../_components/oshi/LiveWidgets";
import { Course, DontMiss, HeroNumbers, ListCta, PriceTable, priceOf, sumItems, yen, type PriceGroup } from "../_components/oshi/GoodsFeature";
import { LIVE_LISTS } from "../_components/oshi/live-lists";
import { TravelFrame } from "@/components/affiliate/frames";

const SLUG = "da-ice-day-dome-phase-2027-goods";
const post = getBlogPost(SLUG)!;
const list = LIVE_LISTS.daice;
const items = list.items;
const LIST_URL = list.listUrl!;
const p = (name: string) => priceOf(items, name);
const TOTAL = sumItems(items);
const POPUP_ITEMS = items.filter((i) => i.name.endsWith("（POPUP）"));
const POPUP_TOTAL = sumItems(POPUP_ITEMS);
const MAIN_COUNT = items.length - POPUP_ITEMS.length;

const PRICE_GROUPS: PriceGroup[] = [
  {
    title: "メイングッズ（着るもの）",
    rows: [
      { name: "Tシャツ", note: "S・M・L・XL" },
      { name: "ロングスリーブTシャツ", note: "M・L" },
      { name: "プルオーバーパーカー", note: "BLACK・RED、M・L" },
      { name: "ベースボールシャツ", note: "S・M・L" },
    ],
  },
  {
    title: "メイングッズ（小物）",
    rows: [
      { name: "スティックライト" },
      { name: "フェイスタオル" },
      { name: "トートバッグ" },
      { name: "ポーチ" },
      { name: "バンダナ", note: "BLACK・RED" },
      { name: "どんぶり" },
      { name: "ショルダーストラップ" },
      { name: "マルチチェーン" },
      { name: "ポスター" },
      { name: "ボール型キーホルダー", note: "EC・東京・大阪の3デザイン" },
      { name: "CAPSULE TOY", note: "ランダム・全22種" },
    ],
  },
  {
    title: "POPUP STORE ORIGINAL GOODS",
    rows: [
      { name: "Zip Hoodie（POPUP）", note: "black・beige、M・L" },
      { name: "Knit Scarf（POPUP）", note: "black・brown" },
      { name: "Socks（POPUP）", note: "black・beige" },
      { name: "Hand Towel（POPUP）", note: "brown・pink" },
      { name: "Sticker（POPUP）" },
    ],
  },
];

export const metadata = mochicoArticleMeta(post, [
  "Da-iCE ドーム グッズ",
  "Da-iCE DAY DOME PHASE 2027 グッズ",
  "Da-iCE 東京ドーム グッズ 通販",
  "Da-iCE 京セラドーム グッズ",
  "Da-iCE POPUP STORE グッズ",
  "Da-iCE スティックライト",
]);

const TOC: TocItem[] = [
  { id: "deadline", label: "東京公演までに出荷される決済期限" },
  { id: "price", label: "全20点の価格表" },
  { id: "stock", label: "公式ストア2つで、在庫が違う" },
  { id: "bonus", label: "15,000円ごとの特典" },
  { id: "course", label: "1万円以内・特典に届く組み合わせ" },
  { id: "show", label: "公演の日程と、会場販売" },
];

export default function Page() {
  return (
    <OshiArticleLayout
      post={post}
      theme="daice"
      heading={
        <>
          Da-iCE <span style={{ whiteSpace: "nowrap" }}>DAY DOME PHASE</span> <mark style={{ whiteSpace: "nowrap" }}>グッズ20点</mark>の価格と決済期限
        </>
      }
      heroLead={`初の単独ドーム公演「Da-iCE DAY DOME PHASE 2027」。通販のグッズを東京公演までに出荷してもらうには、メイングッズは1月4日、POPUPの商品は1月5日の、それぞれ23:59までに決済を終える必要があります。全20点、1つずつで${yen(TOTAL)}です。`}
      stickers={["メイン 1/4 23:59まで", "POPUP 1/5 23:59まで", "2/4 東京ドーム", "2/13・14 京セラ"]}
      heroExtra={
        <HeroNumbers
          count={items.length}
          total={TOTAL}
          totalNote={`メイン${MAIN_COUNT}点 ${yen(TOTAL - POPUP_TOTAL)}＋POPUP ${POPUP_ITEMS.length}点 ${yen(POPUP_TOTAL)}`}
          days={[
            { label: "メイングッズの決済期限まで", at: "2027-01-04T23:59:00+09:00", dateLabel: "1/4(月) 23:59" },
            { label: "POPUPの決済期限まで", at: "2027-01-05T23:59:00+09:00", dateLabel: "1/5(火) 23:59" },
            { label: "東京ドーム公演まで", at: "2027-02-04T18:00:00+09:00", dateLabel: "2/4(木) 18:00 開演" },
          ]}
        />
      }
      unofficialNote="この記事は、Da-iCE 公式サイトと公式ストアの発表をもとに ToolBoxJP 編集部がまとめた非公式のガイドです。アーティスト・主催者とは関係ありません。在庫と出荷の予定は変わることがあります（2026年12月30日時点）。"
    >
      <ListCta href={LIST_URL} campaign={SLUG} placement="intro" title="決済の前に、買うものを決めておく" button="20点のリストで選ぶ">
        画像つきのリストです。「欲しい」を付けると合計が出るので、期限までに何を注文するかを決められます。
      </ListCta>

      <Tldr
        items={[
          <>メイングッズは <strong>1/4(月) 23:59 までの決済</strong>で、2/4 の東京公演までに出荷予定</>,
          <>POPUP STORE ORIGINAL GOODS は <strong>1/5(火) 23:59 までの決済</strong>で、同じく東京公演までに出荷予定</>,
          <>すでに売り切れがあり、<strong>2つの公式ストアで在庫が違います</strong></>,
        ]}
      />

      <Toc items={TOC} />

      <H2 id="deadline" num={1}>
        東京公演までに出荷される決済期限
      </H2>
      <div className={s.tableWrap} role="region" aria-label="決済期限と出荷" tabIndex={0}>
        <table className={s.table}>
          <thead>
            <tr>
              <th scope="col">買う場所</th>
              <th scope="col">東京公演までに出荷</th>
              <th scope="col">期限を過ぎたら</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">
                メイングッズ
                <br />
                <small>OFFICIAL SHOP／OFFICIAL WEB STORE</small>
              </th>
              <td>
                <strong>1/4(月) 23:59</strong>までに決済
              </td>
              <td>1月中旬以降に順次出荷</td>
            </tr>
            <tr>
              <th scope="row">
                POPUP の商品
                <br />
                <small>Da-iCE POPUP STORE</small>
              </th>
              <td>
                <strong>1/5(火) 23:59</strong>までに決済
              </td>
              <td>1月下旬以降に順次出荷</td>
            </tr>
            <tr>
              <th scope="row">三井ショッピングパーク &amp;mall・Amazon</th>
              <td>期限の案内なし</td>
              <td>1月下旬から順次出荷</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        期限を過ぎた注文は、<strong>東京公演の初日に間に合わない可能性がある</strong>と案内されています。大阪公演（2/13・14）だけに行く人も、届く日は約束されていないので、早めの方が安心です。
      </p>
      <Card kind="caution" label="「注文」ではなく「決済」、「到着」ではなく「出荷」">
        <p>
          期限までに終える必要があるのは、注文ではなく支払いです。また、公式が示しているのは出荷の予定で、届く日ではありません。生産や配送の状況で遅れることがあり、<strong>公演に間に合わなくてもキャンセルや返金はできません</strong>。
        </p>
      </Card>

      <H2 id="price" num={2}>
        全20点の価格表
      </H2>
      <PriceTable caption="Da-iCE DAY DOME PHASE 2027 グッズ" items={items} groups={PRICE_GROUPS} />
      <p className={s.tableNote}>
        価格は公式ストアで確認しました（2026年12月30日）。CAPSULE TOY の価格と種類数、ボール型キーホルダーの会場ごとのデザインは Mochico のリストによるもので、公式の発表文では詳細を確認できていません。アートディレクターのハイロック氏とのコラボ商品は、この20点に入っていません。
      </p>
      <h3>チェックして予算を出す</h3>
      <GoodsBudget items={items} listHref={LIST_URL} listLabel="選んだら Mochico に残す" campaign={SLUG} />

      <ArticleAd />

      <H2 id="stock" num={3}>
        公式ストア2つで、在庫が違う
      </H2>
      <p>
        メイングッズを扱う公式ストアは2つあります。12月30日に見たところ、<strong>片方で売り切れた商品が、もう片方に残っていました</strong>。
      </p>
      <div className={s.tableWrap} role="region" aria-label="公式ストアの在庫" tabIndex={0}>
        <table className={s.table}>
          <thead>
            <tr>
              <th scope="col">商品</th>
              <th scope="col">OFFICIAL SHOP</th>
              <th scope="col">OFFICIAL WEB STORE</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["スティックライト", "あり", "売り切れ"],
              ["フェイスタオル", "あり", "売り切れ"],
              ["ポスター", "売り切れ", "あり"],
              ["ボール型キーホルダー（EC限定）", "あり", "あり"],
              ["トートバッグ・ポーチ・バンダナ", "売り切れ", "売り切れ"],
              ["どんぶり・ショルダーストラップ・マルチチェーン", "売り切れ", "売り切れ"],
            ].map(([n, a, b]) => (
              <tr key={n}>
                <th scope="row">{n}</th>
                <td>{a}</td>
                <td>{b}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className={s.tableNote}>2026年12月30日に確認した表示です。Tシャツなどの着るものは、サイズごとの在庫を商品ページで見てください。</p>
      <p>
        POPUP STORE では、Zip Hoodie、Socks、Sticker が売り切れで、Knit Scarf（{yen(p("Knit Scarf（POPUP）"))}）と Hand Towel（{yen(p("Hand Towel（POPUP）"))}）は買える表示でした。
      </p>

      <H2 id="bonus" num={4}>
        15,000円ごとの特典
      </H2>
      <ul>
        <li>
          <strong>OFFICIAL SHOP・OFFICIAL WEB STORE</strong>：1回の決済で税込15,000円ごとに「テイクアウトバッグ BLACK」1点（上限2点）
        </li>
        <li>
          <strong>公演会場</strong>：1回の会計で税込15,000円ごとに「テイクアウトバッグ WHITE」1点（上限2点）
        </li>
        <li>三井ショッピングパーク &amp;mall と Amazon は、特典の対象外</li>
      </ul>
      <p>
        送料は15,000円に入りません。複数の決済を足すこともできず、なくなり次第終わります。POPUP STORE の案内には、特典の記載がありませんでした。
      </p>

      <H2 id="course" num={5}>
        1万円以内・特典に届く組み合わせ
      </H2>
      <Course label="1万円以内" title="客席で使う2つ" items={items} lines={[{ name: "スティックライト" }, { name: "フェイスタオル" }]}>
        12月30日の時点では、どちらも OFFICIAL SHOP に在庫がありました。
      </Course>
      <Course label="15,000円コース" title="テイクアウトバッグに届く" items={items} lines={[{ name: "スティックライト" }, { name: "ロングスリーブTシャツ" }, { name: "フェイスタオル" }]}>
        OFFICIAL SHOP の1回の決済でそろえると、特典の条件を500円だけ超えます。
      </Course>
      <Bubble>特典をねらうなら、1つのストアでまとめて決済しよう。2つのストアに分けると、金額は合算されないよ。</Bubble>

      <H2 id="show" num={6}>
        公演の日程と、会場販売
      </H2>
      <Timeline
        items={[
          { date: "2/4(木)", text: <><strong>東京ドーム</strong>：開場16:00・開演18:00</>, hot: true },
          { date: "2/13(土)", text: <><strong>京セラドーム大阪</strong>：開場15:00・開演17:00</> },
          { date: "2/14(日)", text: <><strong>京セラドーム大阪</strong>：開場13:00・開演15:00</> },
        ]}
      />
      <p>
        会場でもグッズが売られる予定ですが、販売の時間と場所は「後日案内」です（12月30日時点）。会場の様子は「<Link href="/blog/tokyo-dome-guide">東京ドームのガイド</Link>」と「<Link href="/blog/kyocera-dome-osaka-guide">京セラドーム大阪のガイド</Link>」にまとめています。
      </p>
      <TravelFrame slug={post.slug} />
      <DontMiss
        items={[
          { tag: "発送", title: "発売日の違う予約商品は、一緒に買えない", text: "OFFICIAL WEB STORE では、予約商品と通常商品も同時に買えません。届く予定が違う通常商品は、いちばん遅いものに合わせてまとめて届きます。" },
          { tag: "サイズ", title: "パーカーは M と L だけ", text: "公式の目安は、M が身丈約65cm・身幅約62cm、L が身丈約70cm・身幅約65cmです。" },
          { tag: "洗濯", title: "プルオーバーパーカーは色落ちする", text: "色あせが出る加工で、白などの淡い色のものに色が移ることがあると案内されています。" },
        ]}
      />
      <Checklist
        title="決済する前の確認"
        icon={<ShoppingBag size={18} strokeWidth={2} />}
        items={[
          { must: true, text: "その場で支払いまで終えられる方法を選ぶ", why: "期限は決済が終わった時刻で決まる" },
          { must: true, text: "売り切れなら、もう1つの公式ストアも見る" },
          { text: "15,000円に届くかを計算する", why: "送料は含まれない" },
          { text: "2月初めに受け取れる住所か確かめる", why: "遠征の前に届くとは限らない" },
        ]}
      />

      <ListCta href={LIST_URL} campaign={SLUG} placement="footer" title="通販で買ったものと、会場で買うものを分ける" button="Da-iCEのリストを開く">
        注文したものにチェックを付けておけば、会場の売場では残りだけを見ればすみます。
      </ListCta>
      <MochicoNudge title="ドーム公演のグッズを、まとめて管理" campaign={SLUG}>
        <p>
          Mochico（モチコ）は、ライブごとにグッズを記録できる無料のツールです。<Link href="/blog/live-goods-shopping-list">ライブグッズの買い物リストの作り方</Link>もどうぞ。
        </p>
      </MochicoNudge>

      <OfficialLinks
        items={[
          { href: "https://shop.da-ice.jp/collections/da-ice-day-dome-phase-2027-goods", title: "Da-iCE OFFICIAL SHOP", icon: <ShoppingBag size={18} strokeWidth={2} /> },
          { href: "https://da-ice-webstore.com/", title: "Da-iCE OFFICIAL WEB STORE", icon: <Store size={18} strokeWidth={2} /> },
          { href: "https://da-ice-popupstore.com/collections/other", title: "Da-iCE POPUP STORE", icon: <Store size={18} strokeWidth={2} /> },
          { href: "https://da-ice.jp/en/news/detail.php?id=1133028", title: "公演の日程（公式）", icon: <MapPin size={18} strokeWidth={2} /> },
        ]}
      />
      <Sources
        items={[
          { href: "https://da-ice.jp/news/detail.php?id=1137927", label: "Da-iCE 公式サイト「オフィシャルグッズ解禁！」（決済期限・出荷・特典、2026年12月21日発表・30日確認）" },
          { href: "https://da-ice.jp/news/detail.php?id=1137928", label: "Da-iCE 公式サイト「POPUP STORE ORIGINAL GOODS 発売決定！」（決済期限・価格、2026年12月30日確認）" },
          { href: "https://shop.da-ice.jp/collections/da-ice-day-dome-phase-2027-goods", label: "Da-iCE OFFICIAL SHOP（価格・在庫、2026年12月30日確認）" },
          { href: "https://da-ice-webstore.com/", label: "Da-iCE OFFICIAL WEB STORE（価格・在庫・サイズ・注意事項、2026年12月30日確認）" },
          { href: "https://da-ice-popupstore.com/collections/other", label: "Da-iCE POPUP STORE（価格・在庫、2026年12月30日確認）" },
          { href: "https://da-ice.jp/en/news/detail.php?id=1133028", label: "Da-iCE 公式サイト（公演の日程、2026年12月30日確認）" },
          { href: LIST_URL, label: "Mochico のグッズリスト（CAPSULE TOY の価格、2026年12月30日登録）" },
        ]}
      />
    </OshiArticleLayout>
  );
}
