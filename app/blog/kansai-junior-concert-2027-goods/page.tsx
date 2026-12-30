import Link from "next/link";
import { ShoppingBag, Smartphone, Ticket } from "lucide-react";
import { getBlogPost } from "@/data/blog-posts";
import { mochicoArticleMeta } from "../_components/mochico/meta";
import { ArticleAd, Bubble, Card, Checklist, H2, MochicoNudge, OfficialLinks, OshiArticleLayout, Sources, Tldr, Toc, oshiStyles as s, type TocItem } from "../_components/oshi/OshiArticle";
import { GoodsBudget } from "../_components/oshi/LiveWidgets";
import { Course, DontMiss, HeroNumbers, ListCta, PriceTable, priceOf, sumItems, yen } from "../_components/oshi/GoodsFeature";
import { LIVE_LISTS } from "../_components/oshi/live-lists";

const SLUG = "kansai-junior-concert-2027-goods";
const post = getBlogPost(SLUG)!;
const list = LIVE_LISTS.kansaijr;
const items = list.items;
const LIST_URL = list.listUrl!;
const p = (name: string) => priceOf(items, name);
const TOTAL = sumItems(items);

const TOP = "付け替えペンライトトップ";
const CHARM = "アクリルチャーム";
const FILE = "クリアファイル";
const LIGHT = "ファミクラストアオリジナルペンライト";
const PHOTO = "新写真（グッズオフショット）";

export const metadata = mochicoArticleMeta(post, [
  "関西ジュニアコンサート 2027 グッズ",
  "関西ジュニア グッズ 大阪城ホール",
  "関西ジュニア グッズ 整理券",
  "関西ジュニア グッズ 通販",
  "MERCH MARKET 関西ジュニア",
  "関西ジュニア アクリルチャーム",
]);

const TOC: TocItem[] = [
  { id: "sale", label: "会場販売の時間と、整理券" },
  { id: "price", label: "全5点の価格表" },
  { id: "online", label: "オンライン販売は1/5 19:00から" },
  { id: "course", label: "2,000円以内・5,000円コース" },
  { id: "miss", label: "買う前に知っておきたいこと" },
];

export default function Page() {
  return (
    <OshiArticleLayout
      post={post}
      theme="kansaijr"
      heading={
        <>
          <span style={{ whiteSpace: "nowrap" }}>関西ジュニア</span>
          <span style={{ whiteSpace: "nowrap" }}>コンサート2027</span> <mark style={{ whiteSpace: "nowrap" }}>グッズ5点</mark>の価格と買い方
        </>
      }
      heroLead={`1月3日から5日まで、大阪城ホールで開かれる関西ジュニアコンサート 2027。グッズは全5点、1つずつ買うと${yen(TOTAL)}です。会場販売は整理券が必要な時間と不要な時間に分かれ、1月5日の夜からはオンラインでも買えます。`}
      stickers={["1/3〜1/5 大阪城ホール", "整理券あり", "通販 1/5 19:00〜", "1商品2点まで"]}
      heroExtra={
        <HeroNumbers
          count={items.length}
          total={TOTAL}
          days={[
            { label: "会場販売の開始まで", at: "2027-01-03T14:00:00+09:00", dateLabel: "1/3(日) 14:00" },
            { label: "オンライン販売の開始まで", at: "2027-01-05T19:00:00+09:00", dateLabel: "1/5(火) 19:00" },
            { label: "オンライン販売の締切まで", at: "2027-01-11T23:00:00+09:00", dateLabel: "1/11(月・祝) 23:00" },
          ]}
        />
      }
      unofficialNote="この記事は、ジュニア公式サイトとファミクラストアの発表をもとに ToolBoxJP 編集部がまとめた非公式のガイドです。STARTO ENTERTAINMENT・主催者とは関係ありません。販売時間や個数制限は当日に変わることがあります（2026年12月30日時点）。"
    >
      <ListCta href={LIST_URL} campaign={SLUG} placement="intro" title="5点だから、迷うのは個数だけ" button="関西ジュニアのリストを開く">
        値段つきのリストで、買うものを先に決めておけます。商品の画像はペンライトだけで、ほかの4点はまだありません。
      </ListCta>

      <Tldr
        items={[
          <>会場販売は <strong>1/3 が 14:00〜18:00、1/4・1/5 が 10:00〜17:30</strong></>,
          <><strong>1/3 の全時間と、1/4・1/5 の 12:30 までは整理券が必要</strong>。12:30 からは整理券なしで買えます</>,
          <>オンラインは <strong>1/5(火) 19:00〜1/11(月・祝) 23:00</strong>。会場も通販も1商品2点まで</>,
        ]}
      />

      <Toc items={TOC} />

      <H2 id="sale" num={1}>
        会場販売の時間と、整理券
      </H2>
      <div className={s.tableWrap} role="region" aria-label="会場販売の時間" tabIndex={0}>
        <table className={s.table}>
          <thead>
            <tr>
              <th scope="col">日</th>
              <th scope="col">整理券が必要</th>
              <th scope="col">整理券なし</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">1/3(日)</th>
              <td>14:00〜18:00</td>
              <td>なし</td>
            </tr>
            <tr>
              <th scope="row">1/4(月)</th>
              <td>10:00〜12:30</td>
              <td>
                <strong>12:30〜17:30</strong>
              </td>
            </tr>
            <tr>
              <th scope="row">1/5(火)</th>
              <td>10:00〜12:30</td>
              <td>
                <strong>12:30〜17:30</strong>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>整理券は「MERCH MARKET Goods App」か予約サイトから申し込みます。会員登録が必要で、受付は12月23日(水)19:00に始まっています。</p>
      <ul>
        <li>
          <strong>先着順</strong>。1つのアカウントで、販売日ごとに1回まで
        </li>
        <li>
          <strong>公演のチケットを持っていない人も申し込めます</strong>
        </li>
        <li>入場できるのは申し込んだ本人だけ。譲渡や転売はできません</li>
        <li>整理券があっても、買えることが約束されるわけではありません</li>
      </ul>
      <Card kind="caution" label="1/3 は、整理券がないと買えません">
        <p>
          初日の販売は、全時間が整理券の対象です。整理券が取れなかった人は、<strong>1/4・1/5 の 12:30 以降</strong>か、1/5 の夜に始まるオンライン販売を選べます。整理券の残りは、アプリで確認してください。
        </p>
      </Card>

      <H2 id="price" num={2}>
        全5点の価格表
      </H2>
      <PriceTable
        caption="関西ジュニアコンサート 2027 グッズ"
        items={items}
        groups={[
          { title: "公演グッズ", rows: [{ name: TOP }, { name: CHARM, note: "個人別・全24種" }, { name: FILE }, { name: LIGHT }] },
          { title: "写真", rows: [{ name: PHOTO }] },
        ]}
      />
      <p className={s.tableNote}>
        公演グッズ4点の価格は、ジュニア公式サイトで確認しました（2026年12月30日）。新写真の180円は Mochico のリストに登録した値段で、公式の販売案内とは照合できていません。リストのメモでは、店舗・オンラインとも1月3日の販売開始です。
      </p>
      <h3>チェックして予算を出す</h3>
      <GoodsBudget items={items} listHref={LIST_URL} listLabel="選んだら Mochico に残す" campaign={SLUG} />

      <ArticleAd />

      <H2 id="online" num={3}>
        オンライン販売は1/5 19:00から
      </H2>
      <p>
        ファミクラストアの「MERCH MARKET」で、<strong>2027年1月5日(火)19:00〜1月11日(月・祝)23:00</strong>に注文できます。会場の最後の販売が終わる17:30の、1時間半後に始まります。購入できるのは会場と同じく、1人1商品2点までです。
      </p>
      <p>
        発送の時期は、各商品ページで案内されます。{yen(p(TOP))}の付け替えペンライトトップが、手持ちのどのペンライトに合うかは、公演ページに書かれていません。買う前に商品ページで確かめてください。
      </p>

      <H2 id="course" num={4}>
        2,000円以内・5,000円コース
      </H2>
      <Course label="2,000円以内" title="推し1人分をそろえる" items={items} lines={[{ name: CHARM, note: "推しの1種" }, { name: FILE }, { name: PHOTO, note: "1枚" }]}>
        かさばらない3点。アクリルチャームは24種あるので、2人推しなら{yen(p(CHARM))}足します。
      </Course>
      <Course label="5,000円コース" title="ペンライトを用意する人に" items={items} lines={[{ name: LIGHT }, { name: CHARM, note: "推しの1種" }, { name: FILE }]}>
        ペンライトをもう持っている人は、{yen(p(CHARM) + p(FILE))}で済みます。
      </Course>
      <Bubble>1商品2点までだから、友だちの分をまとめて頼まれたときは、先に個数を数えておこう。</Bubble>

      <H2 id="miss" num={5}>
        買う前に知っておきたいこと
      </H2>
      <DontMiss
        items={[
          { tag: "時間", title: "販売が早く終わることがある", text: "公式は、会場の状況によって時間の変更や、販売の中断・早めの終了があると案内しています。" },
          { tag: "個数", title: "1商品2点までも、変わることがある", text: "在庫には限りがあり、制限の数は変更される場合があります。" },
          { tag: "未確認", title: "支払い方法は、公演ページに記載なし", text: "12月30日の時点では、使えるカードや電子マネーを確認できていません。行く前に公式の案内を見てください。" },
        ]}
      />
      <Checklist
        title="大阪城ホールへ行く前に"
        icon={<ShoppingBag size={18} strokeWidth={2} />}
        items={[
          { must: true, text: "整理券の画面を出せるスマホ", why: "1/3 と、1/4・1/5 の午前は必須" },
          { must: true, text: "申し込んだ本人が行く", why: "整理券は譲れない" },
          { text: "A4が入るかばん", why: "クリアファイルが折れないように" },
          { text: "防寒着", why: "並ぶ時間に備えて" },
        ]}
      />
      <p>
        会場への行き方やロッカーは「<Link href="/blog/osaka-jo-hall-guide">大阪城ホールのガイド</Link>」にまとめています。
      </p>

      <ListCta href={LIST_URL} campaign={SLUG} placement="footer" title="会場で買えなかったものだけ、通販へ" button="関西ジュニアのリストで記録する">
        会場で買ったものにチェックを付けておくと、1/5 の夜に何を注文すればいいかが残ります。
      </ListCta>
      <MochicoNudge title="推しのグッズを、まとめて管理" campaign={SLUG}>
        <p>
          Mochico（モチコ）は、ライブごとにグッズを記録できる無料のツールです。<Link href="/blog/prevent-duplicate-goods">グッズの二重買いを防ぐコツ</Link>もどうぞ。
        </p>
      </MochicoNudge>

      <OfficialLinks
        items={[
          { href: "https://jr-official.starto.jp/s/jr/live/10194?tab=goods", title: "公演ページのグッズ案内（公式）", icon: <Ticket size={18} strokeWidth={2} /> },
          { href: "https://famikura-store.jp/s/j/page/merchmarket_info", title: "MERCH MARKET の販売スケジュール（公式）", icon: <Smartphone size={18} strokeWidth={2} /> },
        ]}
      />
      <Sources
        items={[
          { href: "https://jr-official.starto.jp/s/jr/live/10194?tab=goods", label: "ジュニア公式サイト「関西ジュニアコンサート 2027」（日程・価格・販売時間・整理券・購入制限、2026年12月30日確認）" },
          { href: "https://famikura-store.jp/s/j/page/merchmarket_info", label: "ファミクラストア「MERCH MARKET」（オンライン販売の期間、2026年12月30日確認）" },
          { href: LIST_URL, label: "Mochico のグッズリスト（新写真の価格、2026年12月30日登録）" },
        ]}
      />
    </OshiArticleLayout>
  );
}
