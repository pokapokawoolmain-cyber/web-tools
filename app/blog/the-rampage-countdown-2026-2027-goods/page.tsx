import Link from "next/link";
import { MapPin, ShoppingBag, Ticket } from "lucide-react";
import { getBlogPost } from "@/data/blog-posts";
import { mochicoArticleMeta } from "../_components/mochico/meta";
import { ArticleAd, Bubble, Card, Checklist, H2, MochicoNudge, OfficialLinks, OshiArticleLayout, Sources, Timeline, Tldr, Toc, oshiStyles as s, type TocItem } from "../_components/oshi/OshiArticle";
import { GoodsBudget } from "../_components/oshi/LiveWidgets";
import { Course, DontMiss, HeroNumbers, ListCta, PriceTable, SumRows, priceOf, sumItems, yen, type PriceGroup } from "../_components/oshi/GoodsFeature";
import { LIVE_LISTS } from "../_components/oshi/live-lists";

const SLUG = "the-rampage-countdown-2026-2027-goods";
const post = getBlogPost(SLUG)!;
const list = LIVE_LISTS.rampage;
const items = list.items;
const LIST_URL = list.listUrl!;
const p = (name: string) => priceOf(items, name);
const TOTAL = sumItems(items);

const LIGHT = "OFFICIAL FLAG LIGHT PERFECT YEAR EDITION/THE RAMPAGE ver.";
const FLAG = "COUNTDOWN 2026→2027 フラッグ";
const TOWEL = "COUNTDOWN 2026→2027 マフラータオル";
const LONG_T = "COUNTDOWN 2026→2027 ロングスリーブTシャツ/BLACK";
const TOTE = "COUNTDOWN 2026→2027 トートバッグ";
const BLANKET = "COUNTDOWN 2026→2027 ブランケット";
const STAND_A = "COUNTDOWN 2026→2027 PRIVATE STYLE ACRYLIC STAND/A/全8種";
const STAND_B = "COUNTDOWN 2026→2027 PRIVATE STYLE ACRYLIC STAND/B/全8種";
const STAND_A8 = "COUNTDOWN 2026→2027 PRIVATE STYLE ACRYLIC STAND/A/8種セット";
const STAND_B8 = "COUNTDOWN 2026→2027 PRIVATE STYLE ACRYLIC STAND/B/8種セット";
const CARD_A = "COUNTDOWN 2026→2027 PRIVATE STYLE STICKER CARD/A/全8種+シークレット8種";
const CARD_B = "COUNTDOWN 2026→2027 PRIVATE STYLE STICKER CARD/B/全8種+シークレット8種";
const CARD_A8 = "COUNTDOWN 2026→2027 PRIVATE STYLE STICKER CARD/A/8種セット";
const CARD_B8 = "COUNTDOWN 2026→2027 PRIVATE STYLE STICKER CARD/B/8種セット";
const PATCH = "【会場限定】COUNTDOWN 2026→2027 ワッペンキーホルダー";
const GORAKUIN = "【会場限定】COUNTDOWN 2026→2027 御楽印2枚セット";
const SETS = [STAND_A8, STAND_B8, CARD_A8, CARD_B8].reduce((a, n) => a + p(n), 0);

export const metadata = mochicoArticleMeta(post, [
  "THE RAMPAGE カウントダウン グッズ",
  "ランページ カウントダウンライブ 2026 グッズ",
  "THE RAMPAGE COUNTDOWN LIVE 2026→2027",
  "ランページ 北九州メッセ 物販",
  "ランページ カウコン グッズ 時間",
  "ランページ ステッカーカード シークレット",
]);

const TOC: TocItem[] = [
  { id: "sale", label: "会場販売は17:30から、開演後約30分まで" },
  { id: "price", label: "全16点の価格表" },
  { id: "course", label: "5,000円・1万円コース" },
  { id: "random", label: "AとBのメンバー、セットとランダムの違い" },
  { id: "limit", label: "購入制限と支払い方法" },
  { id: "light", label: "フラッグライトの注意" },
  { id: "day", label: "年齢確認と当日の流れ" },
];

const PRICE_GROUPS: PriceGroup[] = [
  { title: "ライブで使う", rows: [{ name: LIGHT, note: "単3アルカリ電池2本つき" }, { name: FLAG }, { name: TOWEL }] },
  { title: "着る・持つ", rows: [{ name: LONG_T, note: "M・L" }, { name: TOTE }, { name: BLANKET }] },
  { title: "アクリルスタンド", rows: [{ name: STAND_A, note: "ランダム" }, { name: STAND_B, note: "ランダム" }, { name: STAND_A8 }, { name: STAND_B8 }] },
  { title: "ステッカーカード", rows: [{ name: CARD_A, note: "ランダム" }, { name: CARD_B, note: "ランダム" }, { name: CARD_A8, note: "シークレットは入らない" }, { name: CARD_B8 }] },
  { title: "会場限定", rows: [{ name: PATCH, note: "約 縦9×横7.6cm" }, { name: GORAKUIN }] },
];

export default function Page() {
  return (
    <OshiArticleLayout
      post={post}
      theme="rampage"
      heading={
        <>
          THE RAMPAGE <span style={{ whiteSpace: "nowrap" }}>カウントダウンライブ</span> <mark style={{ whiteSpace: "nowrap" }}>グッズ16点</mark>の価格と買い方
        </>
      }
      heroLead={`大みそかの北九州メッセで年を越す「THE RAMPAGE COUNTDOWN LIVE 2026→2027」。グッズは全16点、1つずつ買うと${yen(TOTAL)}です。会場の売場が開くのは17:30。終演後の販売はないので、年が明ける前に買いものを済ませましょう。`}
      stickers={["12/31 北九州メッセ", "物販 17:30〜", "会場限定2点", "チケットなしでも買える"]}
      heroExtra={
        <HeroNumbers
          count={items.length}
          total={TOTAL}
          totalNote={`8種セット4つを除くと ${yen(TOTAL - SETS)}`}
          days={[{ label: "会場販売の開始まで", at: "2026-12-31T17:30:00+09:00", dateLabel: "12/31(木) 17:30" }]}
        />
      }
      unofficialNote="この記事は、LDH・EXILE TRIBE STATION の公式発表をもとに ToolBoxJP 編集部がまとめた非公式のガイドです。アーティスト・主催者とは関係ありません。販売時間や個数制限は当日に変わることがあります（2026年12月29日時点）。"
    >
      <ListCta href={LIST_URL} campaign={SLUG} placement="intro" title="17:30に並ぶ前に、買うものを決めておく" button="16点のリストで選んでおく">
        16点が値段つきで並んだリストです。「欲しい」を付けると合計が出るので、列に並びながらでも見直せます。
      </ListCta>

      <Tldr
        items={[
          <>会場販売は <strong>12/31(木) 17:30〜開演後約30分</strong>。場所は場外の特設売場で、終演後の販売はなし</>,
          <>会場でしか買えないのは、ワッペンキーホルダー（{yen(p(PATCH))}）と御楽印2枚セット（{yen(p(GORAKUIN))}）</>,
          <><strong>チケットがなくてもグッズは買えます</strong>。ライブに入れるのは18歳以上だけ</>,
        ]}
      />

      <Toc items={TOC} />

      <H2 id="sale" num={1}>
        会場販売は17:30から、開演後約30分まで
      </H2>
      <Timeline
        items={[
          { date: "14:00", text: <>会場入口で、入場前の年齢確認が始まる</> },
          { date: "17:30", text: <><strong>グッズ・カプセルの販売開始</strong>（場外の特設売場）</>, hot: true },
          { date: "20:30", text: <>開場</> },
          { date: "22:00", text: <>開演</> },
          { date: "22:30ごろ", text: <><strong>グッズ販売の終了予定</strong>（開演の約30分後）</>, hot: true },
        ]}
      />
      <p>
        グッズの売場とカプセルの売場は分かれていて、どちらも建物の外です。<strong>会場の中と、終演後の販売はありません</strong>。前日や早朝から並ぶことと、列への並び直しは断られています。
      </p>
      <p>
        行けない人は、EXILE TRIBE STATION の店舗とオンラインストアで12月11日から販売中です。ただし 12/29 に見たオンラインストアでは、<strong>フラッグライト、フラッグ、アクリルスタンドの8種セット（A・B）、ステッカーカードB（単品とセット）、ロングスリーブTシャツのM</strong>が売り切れでした。会場の在庫とは別の扱いなので、当日の売場で確かめてください。
      </p>

      <H2 id="price" num={2}>
        全16点の価格表
      </H2>
      <PriceTable caption="THE RAMPAGE COUNTDOWN LIVE 2026→2027 グッズ" items={items} groups={PRICE_GROUPS} />
      <p className={s.tableNote}>
        価格は EXILE TRIBE STATION ONLINE STORE（2026年12月29日確認）。会場の売場では、このほかに THE RAMPAGE OFFICIAL LIGHT STICK/NEW とボンボンドロップシールも売られます。
      </p>
      <h3>チェックして予算を出す</h3>
      <GoodsBudget items={items} listHref={LIST_URL} listLabel="選んだら Mochico に残す" campaign={SLUG} />

      <H2 id="course" num={3}>
        5,000円・1万円コース
      </H2>
      <Course
        label="5,000円コース"
        title="会場限定を先に押さえる"
        items={items}
        lines={[{ name: PATCH, note: "会場限定" }, { name: GORAKUIN, note: "会場限定" }, { name: TOWEL }]}
      >
        あとから通販で買えない2点と、年越しの記念になるタオル。
      </Course>
      <Course
        label="1万円コース"
        title="会場限定＋着るもの"
        items={items}
        lines={[{ name: PATCH, note: "会場限定" }, { name: GORAKUIN, note: "会場限定" }, { name: TOWEL }, { name: LONG_T }, { name: CARD_A, note: "AかBを1回" }]}
      >
        長袖Tシャツは M（着丈61・身幅55cm）と L（着丈65・身幅58cm）の2サイズです。
      </Course>

      <ArticleAd />

      <H2 id="random" num={4}>
        AとBのメンバー、セットとランダムの違い
      </H2>
      <div className={s.tableWrap} role="region" aria-label="AとBのメンバー" tabIndex={0}>
        <table className={s.table}>
          <tbody>
            <tr>
              <th scope="row">A</th>
              <td>LIKIYA、RIKU、与那嶺瑠唯、吉野北人、岩谷翔吾、藤原樹、武知海青、龍</td>
            </tr>
            <tr>
              <th scope="row">B</th>
              <td>陣、神谷健太、山本彰吾、川村壱馬、浦川翔平、長谷川慎、鈴木昂秀、後藤拓磨</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>1つずつ買う場合、メンバーは選べません。確実に推しを手に入れたいときは、AかBの8種セットという選び方があります。</p>
      <SumRows
        rows={[
          { label: "アクリルスタンド 8種セット", note: "1回1,000円の8回分と同じ金額", value: p(STAND_A8) },
          { label: "ステッカーカード 8種セット", note: "1回500円の8回分と同じ金額", value: p(CARD_A8) },
          { label: "AとBを両方、セットで16人分", note: "アクリルスタンドとステッカーカード", value: SETS, strong: true },
        ]}
      />
      <Card kind="caution" label="シークレットは、セットには入っていません">
        <p>
          ステッカーカードのシークレット8種は、メンバーのメッセージ入り。公式ストアの説明では、<strong>8種セットにシークレットは含まれません</strong>。ねらうなら1枚{yen(p(CARD_A))}のランダムの方です。
        </p>
      </Card>

      <H2 id="limit" num={5}>
        購入制限と支払い方法
      </H2>
      <ul>
        <li>ステッカーカード A・B（ランダム）：1人50点まで</li>
        <li>会場限定のワッペンキーホルダー、御楽印2枚セット：1人それぞれ5点まで</li>
        <li>カプセル：続けて10回まで。<strong>使えるのは500円玉だけ</strong>（カプセル売場に両替所あり）</li>
      </ul>
      <p>
        支払いは、現金、クレジットカード（一括）、電子マネー（d払い・PayPay・楽天ペイ・QUICPay・iD・交通系IC）、EXILE TRIBE ギフトカード。現金と電子マネーのような組み合わせはできません（ギフトカードは現金とだけ併用可）。
      </p>
      <Bubble>大みそかの夜は、近くのATMが止まっていることもあるよ。カプセルを回す人は、現金を早めに用意しておこう。</Bubble>

      <H2 id="light" num={6}>
        フラッグライトの注意
      </H2>
      <p>
        フラッグライト（{yen(p(LIGHT))}）は、旗を付け替えられるライトです。公式ストアの説明によると、この公演で演出と連動させるには<strong>スマホのアプリで座席の登録が必要</strong>で、以前の LIGHT STICK は連動しません。フラッグ（{yen(p(FLAG))}）は付け替え用の旗です。
      </p>
      <p>
        THE RAMPAGE OFFICIAL LIGHT STICK を買った人には、仕様変更による無料交換の窓口もあります。12/31 は、場外が 17:30〜22:30、会場内が 20:30〜22:30。使ったあとのものも対象で、本体を持って行く必要があります。
      </p>

      <H2 id="day" num={7}>
        年齢確認と当日の流れ
      </H2>
      <DontMiss
        items={[
          { tag: "入場の条件", title: "18歳未満は入れません", text: "12/31時点で18歳以上なら、高校生も入れます。保護者が一緒でも、18歳未満は入れません。" },
          { tag: "原本が必要", title: "全員、身分証の確認があります", text: "顔写真つきなら1点、写真なしなら2点（うち1点は公的な証明書）。コピー、画像、期限切れは使えません。年齢確認を先に済ませても、入場のときにまた必要です。" },
          { tag: "帰りの足", title: "終夜運転は、出発前に確認を", text: "公演ページでは、JRなどの終夜運転は未定と案内されていました。年明けの帰り方は、各社の発表を見てから決めてください。" },
        ]}
      />
      <Checklist
        title="大みそかの持ち物"
        icon={<ShoppingBag size={18} strokeWidth={2} />}
        items={[
          { must: true, text: "身分証の原本", why: "年齢確認と入場で2回使う" },
          { must: true, text: "チケットを表示できるスマホと、充電器" },
          { text: "500円玉", why: "カプセル用" },
          { text: "防寒着", why: "グッズ売場は屋外" },
          { text: "大きめの袋", why: "ブランケットを買う人は特に" },
        ]}
      />
      <p>
        会場への行き方とロッカーは「<Link href="/blog/kitakyushu-messe-guide">北九州メッセのガイド</Link>」にまとめています。小倉駅の新幹線口から徒歩約5分です。会場に行けない人は、12/31 22:00ごろからのCLでのPPV配信があります（見逃し配信はなし）。
      </p>

      <ListCta href={LIST_URL} campaign={SLUG} placement="footer" title="年越しのグッズを、記録に残す" button="カウントダウンのリストを開く">
        買ったものにチェックを付けておけば、あとから通販で足すときも重なりません。ランダムは、出たメンバーごとに記録できます。
      </ListCta>
      <MochicoNudge title="ランダムのダブりを防ぐ" campaign={SLUG}>
        <p>
          Mochico（モチコ）は、ライブごとにグッズを記録できる無料のツールです。<Link href="/blog/random-goods-management">ランダムグッズの管理のコツ</Link>もどうぞ。
        </p>
      </MochicoNudge>

      <OfficialLinks
        items={[
          { href: "https://www.ldh-liveschedule.jp/sys/news/48380/", title: "グッズ販売時間・場所のお知らせ", icon: <MapPin size={18} strokeWidth={2} /> },
          { href: "https://www.exiletribestation.jp/item?category_ids=1240", title: "EXILE TRIBE STATION ONLINE STORE（全商品）", icon: <ShoppingBag size={18} strokeWidth={2} /> },
          { href: "https://www.ldh-liveschedule.jp/sys/tour/44153/", title: "公演ページ（年齢確認・開演時間）", icon: <Ticket size={18} strokeWidth={2} /> },
        ]}
      />
      <Sources
        items={[
          { href: "https://www.ldh-liveschedule.jp/sys/news/48380/", label: "LDH LIVE SCHEDULE「グッズ販売時間・場所のお知らせ」（2026年12月25日発表・29日確認）" },
          { href: "https://www.exiletribestation.jp/item?category_ids=1240", label: "EXILE TRIBE STATION ONLINE STORE（価格・在庫・サイズ・メンバー、2026年12月29日確認）" },
          { href: "https://www.ldh-liveschedule.jp/sys/tour/44153/", label: "LDH LIVE SCHEDULE 公演ページ（2026年12月29日確認）" },
          { href: "https://m.tribe-m.jp/news/detail?news_id=54985", label: "EXILE TRIBE mobile「事前年齢確認のご案内」" },
        ]}
      />
    </OshiArticleLayout>
  );
}
