import { CalendarDays, ShoppingBag, Ticket } from "lucide-react";
import { getBlogPost } from "@/data/blog-posts";
import { mochicoArticleMeta } from "../_components/mochico/meta";
import {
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
import { GoodsBudget } from "../_components/oshi/LiveWidgets";
import { LIVE_LISTS } from "../_components/oshi/live-lists";

const SLUG = "chiikawa-9090-popup-2027-goods";
const post = getBlogPost(SLUG)!;
const list = LIVE_LISTS.chiikawa9090;
const TOUR = "9090×ちいかわ コラボ第2弾";
const SPECIAL = "https://yz-store.com/pages/9090-chiikawa";
const INSTAGRAM = "https://www.instagram.com/9090s_/";
const PRESS = "https://prtimes.jp/main/html/rd/p/000000211.000034263.html";

/** 見出し行つきの表。1列目を行見出しにする */
function Table({ label, head, rows }: { label: string; head: string[]; rows: string[][] }) {
  return (
    <div className={s.tableWrap} role="region" aria-label={label} tabIndex={0}>
      <table className={s.table}>
        <thead>
          <tr>
            {head.map((h) => (
              <th key={h} scope="col">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([first, ...rest]) => (
            <tr key={first}>
              <th scope="row">{first}</th>
              {rest.map((c, i) => (
                <td key={i} style={/^[\d,]+円$/.test(c) ? { whiteSpace: "nowrap" } : undefined}>
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const yen = (n: number) => `${n.toLocaleString("ja-JP")}円`;

export const metadata = mochicoArticleMeta(post, [
  "9090 ちいかわ 値段",
  "9090 ちいかわ 第2弾",
  "9090 ちいかわ ポップアップ 整理券",
  "9090 ちいかわ 通販 いつ",
  "9090 ちいかわ 購入制限",
]);

const TOC: TocItem[] = [
  { id: "goods", label: "全アイテムの値段と購入制限" },
  { id: "online", label: "1/8 11:00からの通販の買い方" },
  { id: "popup", label: "POPUPの日程（国内4会場・海外）" },
  { id: "entry", label: "国内会場の整理券と当日の流れ" },
  { id: "choose", label: "通販と会場、どちらで買う？" },
  { id: "items", label: "買う前・行く前のチェックリスト" },
];

export default function Page() {
  return (
    <OshiArticleLayout
      post={post}
      theme="kawaiilab"
      heading={
        <>
          9090×ちいかわ <span style={{ whiteSpace: "nowrap" }}>第2弾</span> <mark>値段と買い方</mark>
        </>
      }
      heroLead="2027年1月8日(金)11:00に始まる「9090×ちいかわ」コラボ第2弾。全アイテムの値段と購入制限、通販の注文のしかた、東京・大阪・名古屋・福岡のPOPUPの日程と整理券を、公式発表からまとめました。"
      stickers={["1/8 11:00 発売", "国内4会場", "会場は事前申込", "グッズは2/28まで受注"]}
      unofficialNote="この記事は、株式会社yutori の公式発表をもとに ToolBoxJP 編集部がまとめた非公式のガイドです。yutori・9090・ちいかわの権利者とは関係ありません。買う前に必ず公式の最新情報を確認してください（2026年12月23日時点）。"
    >
      <Tldr
        items={[
          <>通販は <strong>2027年1月8日(金) 11:00</strong> に YZ STORE で開始。会員登録とログインが必要</>,
          <>グッズは <strong>2/28(日) まで受注販売</strong>。パーカーなどの服は在庫がなくなり次第終了</>,
          <>服とグッズは<strong>別々に注文</strong>する。送料も注文ごとにかかる</>,
          <>国内POPUPは東京・大阪・名古屋・福岡。LINE「mogily」の事前申込が必要で、12/17から先着受付中</>,
          <>缶バッジとマーカーチャームの1個売り（ランダム）は、POPUPだけ</>,
        ]}
      />

      <MochicoListCard items={list.items} campaign={SLUG} placement="intro" href={list.listUrl} tour={TOUR} goodsCount={list.items.length} />

      <Toc items={TOC} />

      <H2 id="goods" num={1}>
        全アイテムの値段と購入制限
      </H2>
      <p>値段はすべて税込です。購入制限は、通販と国内POPUPで同じです。海外会場の制限は、会場ごとの案内を確認してください。</p>
      <h3>服（在庫がなくなり次第終了）</h3>
      <Table
        label="服の値段"
        head={["アイテム", "値段", "色・サイズ"]}
        rows={[
          ["90 Logo Zip Hoodie", "13,900円", "ブラック・ブラウン・ライトブルー・ヘザーホワイト／S〜XL"],
          ["Leopard Zip Hoodie", "12,900円", "ピンク・イエロー・ホワイト・ブラウン／S〜XL"],
          ["Gal Oversized Sweater", "14,900円", "ピンク・イエロー・グレー・ブラック／S〜XL"],
          ["Fleece Zip Hoodie", "11,900円", "ブラック・ライトブルー・ブラウン・ピンク／S〜XL"],
          ["Fleece Micro Shorts", "7,900円", "ブラック・ライトブルー・ブラウン・ピンク／S〜L"],
          ["Fleece Pants", "9,900円", "ブラック・ライトブルー・ブラウン・ピンク／S〜XL"],
        ]}
      />
      <h3>グッズ（ちいかわ・ハチワレ・うさぎ・モモンガ）</h3>
      <Table
        label="グッズの値段"
        head={["アイテム", "値段", "メモ"]}
        rows={[
          ["Gal Roomwear NINETY Mascot Keychain", "2,900円", "4キャラクター"],
          ["Gal NINETY Mascot Keychain", "2,900円", "4キャラクター"],
          ["Mascot Backpack", "5,900円", "4キャラクター"],
          ["Gal Slippers", "4,900円", "4キャラクター／23〜25cm・26〜28cm"],
          ["Gal Die-cut Cushion", "5,900円", "4キャラクター"],
          ["Classic Tumbler", "3,900円", "4キャラクター"],
          ["Character Hair Clip", "1,500円", "4キャラクター"],
          ["90 Logo Rubber Keychain", "1,500円", "4キャラクター"],
          ["Gal Puffy Stickers", "900円", "1種類"],
        ]}
      />
      <h3>ランダム商品とコンプリートボックス</h3>
      <Table
        label="ランダム商品の値段"
        head={["アイテム", "1個（全8種）", "全8種セット"]}
        rows={[
          ["Trading Marker Charm", "900円", "7,200円"],
          ["Can Badge", "400円", "3,200円"],
        ]}
      />
      <p className={s.tableNote}>出典：株式会社yutori の発表（2026年12月7日）。8種の内訳は、4キャラクターの「小麦ギャル」と「白ギャル」です。1個売りはPOPUPだけ、全8種セットは通販と国内POPUPで販売されます。</p>
      <Card kind="info" label="海外POPUPだけの商品">
        <p>
          OG Logo Tee（5,500円・4色・XS〜XL）は<strong>海外のPOPUPだけ</strong>で売られます。日本の会場と通販では買えません。
        </p>
      </Card>
      <h3>1人何点まで買える？</h3>
      <Table
        label="購入制限"
        head={["対象", "上限"]}
        rows={[
          ["パーカー・ショーツ・パンツ", "1色につき1点（同じ色のサイズ違いも合わせて1点）"],
          ["Gal Oversized Sweater", "色・サイズに関係なく1人1点"],
          ["キャラクターのグッズ", "1キャラクターにつき1点"],
          ["Gal Puffy Stickers", "1人3点"],
          ["ランダム商品（1個売り）", "それぞれ1人8点"],
          ["全8種セット", "それぞれ1人1点"],
        ]}
      />
      <p>注文を何回かに分けても、点数は合計で数えられます。</p>
      <Stats
        items={[
          { num: yen(2900 * 4), label: "マスコット1種を4キャラクター分" },
          { num: "7,200円", label: "マーカーチャーム全8種" },
          { num: "3,200円", label: "缶バッジ全8種" },
        ]}
      />
      <p>買いたいものにチェックを入れると、合計が出ます。</p>
      <GoodsBudget items={list.items} listHref={list.listUrl ?? "/mochico"} listLabel="このリストを Mochico で使う（無料）" campaign={SLUG} />

      <H2 id="online" num={2}>
        1/8 11:00からの通販の買い方
      </H2>
      <Table
        label="通販の服とグッズの違い"
        head={["", "服", "グッズ"]}
        rows={[
          ["売り方", "通常販売（なくなり次第終了）", "受注販売（期間中に注文）"],
          ["期間", "2027/1/8(金) 11:00〜", "2027/1/8(金) 11:00〜2/28(日)"],
          ["発送の目安", "2027年1月下旬から順次", "2027年7月下旬ごろ"],
        ]}
      />
      <ul>
        <li>
          販売ページは <strong>YZ STORE</strong>。会員登録とログインをしないと買えません（ゲスト購入なし）。
        </li>
        <li>
          <strong>服とグッズは同じカートで買えません。</strong>両方ほしい人は、2回に分けて注文します。送料は注文ごとにかかります。
        </li>
        <li>
          支払いは、<strong>発売日の1/8はクレジットカードだけ</strong>。1/9からは atone とスマホ払い（PayPay・メルペイ）も使えます。
        </li>
        <li>カートに入れただけでは在庫は確保されません。注文したあとのキャンセル、色・サイズの変更、住所の変更はできません。</li>
      </ul>
      <Bubble>先に服を注文して、グッズはあとからでも大丈夫。グッズは2月28日まで受け付けているよ。1月8日の11時は、在庫に限りがある服を優先しよう。</Bubble>

      <H2 id="popup" num={3}>
        POPUPの日程（国内4会場・海外）
      </H2>
      <Table
        label="国内POPUPの日程"
        head={["会場", "期間（2027年）", "営業時間"]}
        rows={[
          ["東京｜ZeroBase渋谷", "1/8(金)〜1/17(日)", "11:00〜21:00"],
          ["大阪｜心斎橋PARCO 9F", "1/22(金)〜1/31(日)", "10:00〜20:00"],
          ["福岡｜福岡PARCO 2F", "2/5(金)〜2/28(日)", "10:00〜20:30"],
          ["名古屋｜名古屋PARCO 西館8F", "2/10(水)〜2/21(日)", "10:00〜20:00（2/17は休み）"],
        ]}
      />
      <Table
        label="海外POPUPの日程"
        head={["海外の会場", "期間（2027年）"]}
        rows={[
          ["上海（会場は未発表）", "1/9〜2/14"],
          ["香港｜MOKO新世紀廣場 1F", "1/9〜1/31"],
          ["台北｜南港ららぽーと 6F", "1/22〜1/31"],
          ["ソウル（会場は未発表）", "1/27〜1/31"],
        ]}
      />
      <p className={s.tableNote}>出典：株式会社yutori の発表（2026年12月7日）。日程は変わることがあります。</p>

      <H2 id="entry" num={4}>
        国内会場の整理券と当日の流れ
      </H2>
      <p>
        国内4会場は、LINE「mogily」での<strong>事前申込制</strong>です。9090公式Instagramのプロフィールから特設ページへ進み、LINE公式アカウント「9090ちいかわイベントチケット」を追加して申し込みます。顔写真の登録も必要です。
      </p>
      <Table
        label="整理券の受付"
        head={["受付", "日時", "状況"]}
        rows={[
          ["1次（抽選）", "12/8(火) 13:00〜12/14(月) 13:59", "終了（12/16に結果発表）"],
          ["2次（先着順）", "12/17(木) 13:00〜", "定員になり次第終了"],
        ]}
      />
      <p className={s.tableNote}>2次の残りの枠は、この記事では確認していません。LINEの申込画面で確認してください。</p>
      <ul>
        <li>
          入場時に<strong>本人確認</strong>があります。身分証は原本を持っていきます。
        </li>
        <li>入れるのは整理券を持つ本人だけです。小学生以下の子どもと、介助が必要な人の付き添いは1名まで一緒に入れますが、付き添いの人は買えません。</li>
        <li>オーダーシートに書いて注文します。会計は1人1回です。枠ごとの完全入れ替え制なので、時間内に買い物を済ませます。</li>
        <li>支払いは現金・クレジットカード・電子マネー・QRコード決済。免税には対応していません。</li>
        <li>紙袋（ショッパー）は有料で、S 100円・M 150円・L 200円。買ったものが入る枚数だけ買えます。</li>
        <li>会場の中や近くでの、客どうしの交換・取引は禁止です。</li>
      </ul>
      <Card kind="caution" label="整理券があっても、買えるとは限りません">
        <p>公式は「当選は商品の購入を保証するものではありません」と案内しています。申し込んだあとのキャンセル、日時の変更、ほかの人への譲渡もできません。</p>
      </Card>

      <H2 id="choose" num={5}>
        通販と会場、どちらで買う？
      </H2>
      <Table
        label="通販と会場の違い"
        head={["ほしいもの", "おすすめ", "理由"]}
        rows={[
          ["マスコット・バッグなど", "通販", "2/28まで注文できる。届くのは7月下旬ごろ"],
          ["すぐに手元にほしい", "国内POPUP", "その場で持ち帰れる。会場の在庫しだい"],
          ["缶バッジなどの1個売り", "POPUP", "通販は全8種セットだけ"],
          ["パーカー・セーター", "通販の1/8 11:00", "在庫がなくなると終わり"],
        ]}
      />
      <Bubble>推しが決まっているなら、キャラクターを選べるグッズが確実。缶バッジのセットは8個で3,200円だから、1個400円で8個買うのと同じ値段。会場で8個買うより、重ならないセットのほうがいいね。</Bubble>

      <H2 id="items" num={6}>
        買う前・行く前のチェックリスト
      </H2>
      <Checklist
        title="通販で買う人"
        icon={<ShoppingBag size={18} strokeWidth={2} />}
        items={[
          { must: true, text: "YZ STORE の会員登録とログイン", why: "1/8 11:00より前に済ませる" },
          { must: true, text: "クレジットカード", why: "発売日はほかの支払い方法が使えない" },
          { text: "服の色とサイズを決めておく", why: "同じ色は1点まで。あとから変えられない" },
          { text: "服とグッズで注文を分ける", why: "送料は2回分かかる" },
        ]}
      />
      <Checklist
        title="会場へ行く人"
        icon={<Ticket size={18} strokeWidth={2} />}
        items={[
          { must: true, text: "LINEの整理券" },
          { must: true, text: "身分証の原本", why: "入場時の本人確認に" },
          { must: true, text: "買うもののメモ", why: "会計は1人1回だけ" },
          { text: "大きめの袋", why: "クッションやパーカーはかさばる。紙袋は有料" },
        ]}
      />

      <MochicoListCard items={list.items} campaign={SLUG} placement="footer" href={list.listUrl} tour={TOUR} goodsCount={list.items.length} note="ほしいものを選んでおくと、オーダーシートを書くときにそのまま見られます。OG Logo Tee は海外POPUPだけの商品です。" />

      <MochicoNudge title="買うものを先に決めておく" campaign={SLUG}>
        <p>Mochico（モチコ）は、グッズをイベントごとに記録できる無料のツールです。ほしいものと買ったものを分けて残せるので、会計が1回だけの会場でも買い忘れを減らせます。</p>
      </MochicoNudge>

      <OfficialLinks
        items={[
          { href: SPECIAL, title: "9090×ちいかわ 特設ページ（YZ STORE）", icon: <ShoppingBag size={18} strokeWidth={2} /> },
          { href: INSTAGRAM, title: "9090 公式Instagram（整理券・最新情報）", icon: <CalendarDays size={18} strokeWidth={2} /> },
        ]}
      />
      <Sources
        items={[
          { href: PRESS, label: "株式会社yutori「9090×ちいかわ」コラボ第2弾の発表（商品・値段・購入制限・通販・POPUP）2026年12月7日" },
        ]}
      />
    </OshiArticleLayout>
  );
}
