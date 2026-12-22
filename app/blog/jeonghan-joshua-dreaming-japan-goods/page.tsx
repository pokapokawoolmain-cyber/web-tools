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

const SLUG = "jeonghan-joshua-dreaming-japan-goods";
const post = getBlogPost(SLUG)!;
const list = LIVE_LISTS.jeonghanjoshua;
const TOUR = "JEONGHAN X JOSHUA JOURNEY INTO [DREAMING] - JAPAN";
const TOTAL = list.items.reduce((a, i) => a + (i.price ?? 0), 0);
const SITE = "https://www.seventeen-17.jp/statics/dreaming";
const yen = (n: number) => `${n.toLocaleString("ja-JP")}円`;

export const metadata = mochicoArticleMeta(post, [
  "ジョンハン ジョシュア グッズ",
  "JEONGHAN X JOSHUA Kアリーナ グッズ",
  "JxJ DREAMING JAPAN 横浜",
  "Weverse Pickup Booth",
  "SEVENTEEN ペンライト 購入制限",
  "ジョンハン ジョシュア 一般発売",
]);

const TOC: TocItem[] = [
  { id: "outline", label: "横浜公演の日程とチケット" },
  { id: "pickup", label: "Weverse Pickup Booth での買い方" },
  { id: "goods", label: "グッズ22点の価格と予算計算" },
  { id: "limit", label: "購入制限と支払い" },
  { id: "items", label: "持ち物チェックリスト" },
];

export default function Page() {
  return (
    <OshiArticleLayout
      post={post}
      theme="niziu"
      heading={
        <>
          JEONGHAN X JOSHUA 横浜公演の<mark>グッズ</mark>
        </>
      }
      heroLead="2027年1月13日・14日に Kアリーナ横浜で開かれる「JEONGHAN X JOSHUA JOURNEY INTO [DREAMING] - JAPAN」追加公演。グッズは Weverse Shop で買って会場で受け取る方式です。グッズ22点の価格、購入制限、支払い方法、チケットの一般発売を、SEVENTEEN 日本公式サイトの案内だけでまとめました。"
      stickers={["Kアリーナ横浜", "Weverse Pickup", "グッズ22点", "一般発売 12/26"]}
      heroExtra={
        <LiveCountdown
          shows={[
            { label: "1/13(水) 開演", start: "2027-01-13T17:00:00+09:00" },
            { label: "1/14(木) 開演", start: "2027-01-14T17:00:00+09:00" },
          ]}
        />
      }
      unofficialNote="この記事は、SEVENTEEN Japan official site の特設サイト・お知らせの案内をもとに ToolBoxJP 編集部がまとめた非公式のガイドです。PLEDIS Entertainment・HYBE とは関係ありません。出かける前に必ず公式の最新情報を確認してください（2026年12月22日時点）。"
    >
      <p>
        11月のベルーナドーム2公演に続く<strong>追加公演</strong>が、Kアリーナ横浜で 1/13(水)・1/14(木) に行われます。
      </p>

      <Tldr
        items={[
          <>1/13(水)・1/14(木) とも開場15:30・開演17:00</>,
          <>グッズは Weverse Shop の「会場受取サービス」で先に買い、会場の Weverse Pickup Booth で受け取る方式。チケットがなくても使える</>,
          <>横浜公演の購入できる時間と受け取り時間は、12/22 時点で特設サイトに書かれていない（未発表。ベルーナドームの時間だけ掲載）</>,
          <>1会計で各商品3個まで。ライトスティック 10th Anniversary は1個、VER.3 は2個まで</>,
          <>Mochico のリスト22点を1つずつ買うと {yen(TOTAL)}</>,
        ]}
      />

      <MochicoListCard items={list.items} campaign={SLUG} placement="intro" href={list.listUrl} tour={TOUR} goodsCount={list.items.length} />

      <Toc items={TOC} />

      <H2 id="outline" num={1}>
        横浜公演の日程とチケット
      </H2>
      <ul>
        <li>
          <strong>日程</strong>：2027年1月13日(水)・14日(木)、いずれも OPEN 15:30 ／ START 17:00、Kアリーナ横浜。
        </li>
        <li>
          <strong>料金</strong>：アリーナ指定席 22,000円（CARAT・カラモバ先行だけ。一般販売なし）、スタンド指定席 15,000円（税込）。3歳未満は入場できません。
        </li>
        <li>アリーナ指定席は入場のときに全員の本人確認があります。</li>
        <li>
          <strong>ローチケの抽選先行</strong>（12/18〜20）の結果確認は 12/23(水) 11:00 から。<strong>一般発売</strong>は 12/26(土) 13:00 から先着順です。
        </li>
      </ul>

      <H2 id="pickup" num={2}>
        Weverse Pickup Booth での買い方
      </H2>
      <p>会場の混雑を避けるため、商品を先に Weverse Shop で買い、決めた時間に会場で受け取る方式です。日本公演オリジナルの商品もあります。</p>
      <ol>
        <li>Weverse Shop に会員登録（無料）。アプリは最新版にしておく。</li>
        <li>SEVENTEEN Weverse Shop の会場受取サービスで商品を選び、決済の前に<strong>受け取る時間</strong>を選んで購入する（すべての注文で受取時間の指定と決済が必須）。</li>
        <li>当日、選んだ時間に会場の Weverse Pickup Booth で受け取る。</li>
      </ol>
      <ul>
        <li>買う場所に制限はなく、チケットがない人も使えます。</li>
        <li>
          <strong>受け取らなかった注文は、その日のブース終了後に自動でキャンセル</strong>されます。
        </li>
        <li>買ったあとの、自分の都合での返品・交換はできません。</li>
      </ul>
      <Bubble>横浜公演の「購入できる時間」と「受け取れる時間」、ブースの場所は、特設サイトにまだ載っていません。ベルーナドームのときは購入が 11:00〜16:20、受け取りが 12:00〜16:30 でしたが、横浜も同じとは限らないよ。</Bubble>

      <ArticleAd />

      <H2 id="goods" num={3}>
        グッズ22点の価格と予算計算
      </H2>
      <p>（JAPAN Exclusive）などがついたものが日本公演の商品です。欲しいものにチェックを入れると合計が出ます。</p>
      <GoodsBudget items={list.items} listHref={list.listUrl ?? "/mochico"} listLabel="このリストを Mochico で使う（無料）" campaign={SLUG} />
      <p className={s.tableNote}>価格は Mochico のリスト（2026年12月22日時点）によります。最新の価格と在庫は Weverse Shop で確認してください。</p>
      <ul>
        <li>SEVENTEEN OFFICIAL LIGHT STICK には<strong>電池が入っていません</strong>。単4電池3本を用意しましょう。会場では単4電池（4本セット）と「LIGHT STICK VER.3 DECO RING SET」も売られます。</li>
      </ul>

      <H2 id="limit" num={4}>
        購入制限と支払い
      </H2>
      <ul>
        <li>1人1会計につき<strong>各商品3個まで</strong>。</li>
        <li>SEVENTEEN OFFICIAL LIGHT STICK VER.3 10th Anniversary は1個まで。VER.3 と DECO RING SET は各2個まで。</li>
        <li>UNIFORM SHIRT と PATCH は、オプション（種類）ごとに各1個まで。ほかのオプションがある商品はオプションごとに各3個まで。</li>
        <li>
          <strong>支払い</strong>：Weverse Shop で、PayPal、クレジットカード（VISA・Mastercard・JCB・American Express・Diners Club）、スマホ決済（PayPay・メルペイ・au PAY・楽天ペイ）。
        </li>
      </ul>

      <H2 id="items" num={5}>
        持ち物チェックリスト
      </H2>
      <Checklist
        title="横浜公演の持ち物"
        icon={<ShoppingBag size={18} strokeWidth={2} />}
        items={[
          { must: true, text: "Weverse Shop にログインできるスマホ", why: "受け取りに使う" },
          { must: true, text: "単4電池3本", why: "ライトスティックに電池は入っていない" },
          { text: "写真つきの身分証", why: "アリーナ指定席は全員の本人確認がある" },
          { text: "大きめのバッグ", why: "ブースで受け取った商品を入れる" },
        ]}
      />

      <MochicoListCard items={list.items} campaign={SLUG} placement="footer" href={list.listUrl} tour={TOUR} goodsCount={list.items.length} note="受け取ったグッズにチェックを入れておくと、あとで何を持っているかすぐ分かります。" />

      <MochicoNudge title="JAPAN Exclusive も記録" campaign={SLUG}>
        <p>Mochico（モチコ）は、ライブのグッズを公演ごとに記録できる無料のツールです。日本公演だけの商品も、どこで買ったかメモしておけます。</p>
      </MochicoNudge>

      <OfficialLinks
        items={[
          { href: SITE, title: "JOURNEY INTO [DREAMING] - JAPAN 特設サイト", icon: <Ticket size={18} strokeWidth={2} /> },
          { href: "https://l-tike.com/seventeen/", title: "ローチケ（一般発売）", icon: <Ticket size={18} strokeWidth={2} /> },
        ]}
      />
      <Sources
        items={[
          { href: SITE, label: "SEVENTEEN Japan official site「JEONGHAN X JOSHUA JOURNEY INTO [DREAMING] - JAPAN」特設サイト（SCHEDULE・TICKET・MERCH）2026年12月22日確認" },
          { href: "https://www.seventeen-17.jp/posts/information/iqjvhi", label: "SEVENTEEN Japan official site「追加公演 ローソンチケット抽選先行受付＆一般発売決定！」（2026年12月18日）" },
        ]}
      />
    </OshiArticleLayout>
  );
}
