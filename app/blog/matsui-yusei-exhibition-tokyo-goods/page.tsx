import Link from "next/link";
import { ShoppingBag, Ticket } from "lucide-react";
import { getBlogPost } from "@/data/blog-posts";
import { mochicoArticleMeta } from "../_components/mochico/meta";
import { ArticleAd, Bubble, Checklist, Facts, H2, MochicoNudge, OfficialLinks, OshiArticleLayout, Sources, Tldr, Toc, oshiStyles as s, type TocItem } from "../_components/oshi/OshiArticle";
import { GoodsBudget } from "../_components/oshi/LiveWidgets";
import { Course, DontMiss, HeroNumbers, ListCta, PriceTable, SumRows, priceOf, sumItems, yen } from "../_components/oshi/GoodsFeature";
import { LIVE_LISTS } from "../_components/oshi/live-lists";

const SLUG = "matsui-yusei-exhibition-tokyo-goods";
const post = getBlogPost(SLUG)!;
const list = LIVE_LISTS.matsui;
const items = list.items;
const TOTAL = sumItems(items);
const p = (name: string) => priceOf(items, name);
const SETS = ["描き下ろし缶バッジセット（白黒台紙）", "描き下ろし缶バッジセット（淡い色台紙）", "描き下ろし缶バッジセット（青緑台紙）"];
const BLOCKS = ["アクリルブロック（ネウロ）", "アクリルブロック（渚＆業）", "アクリルブロック（時行）"];
const STANDS = ["描き下ろしアクリルスタンド A", "描き下ろしアクリルスタンド B", "描き下ろしアクリルスタンド C"];
const sum = (names: string[]) => names.reduce((a, n) => a + p(n), 0);

export const metadata = mochicoArticleMeta(post, ["松井優征 原画展 グッズ", "松井優征 原画展 東京", "松井優征 原画展 有楽町マルイ", "ネウロ グッズ 2027", "暗殺教室 原画展 グッズ", "逃げ上手の若君 原画展 グッズ", "The Appeal of Human 東京 グッズ"]);

const TOC: TocItem[] = [
  { id: "outline", label: "10日間の原画展、入り方は？" },
  { id: "price", label: "東京の新発売19点の価格表" },
  { id: "title", label: "ネウロ、暗殺教室、逃げ若。あなたはどの棚から？" },
  { id: "bonus", label: "しおり15種と、2,000円の区切り" },
];

export default function Page() {
  return (
    <OshiArticleLayout
      post={post}
      theme="matsui"
      heading={
        <>
          松井優征 原画展 東京の<mark style={{ whiteSpace: "nowrap" }}>新発売19点</mark>と、しおり15種
        </>
      }
      heroLead={`謎を食べる魔人と、月を壊した先生と、逃げる若君。3つの作品の原稿が、10日間だけ有楽町に集まります。東京で新しく発売されるグッズは19点、1つずつで${yen(TOTAL)}。作品別に見ると、選ぶ順番が見えてきます。`}
      stickers={["1/15(金)〜1/24(日)", "有楽町マルイ8F", "東京の新発売19点", "2,000円ごとにしおり"]}
      heroExtra={
        <HeroNumbers
          count={items.length}
          total={TOTAL}
          countLabel="東京の新発売"
          totalNote="大阪から続けて販売される商品は含みません"
          days={[
            { label: "開幕まで", at: "2027-01-15T11:00:00+09:00", dateLabel: "1/15(金) 11:00" },
            { label: "閉幕まで", at: "2027-01-24T19:00:00+09:00", dateLabel: "1/24(日) 19:00" },
          ]}
        />
      }
      unofficialNote="この記事は、原画展の公式サイトをもとに ToolBoxJP 編集部がまとめた非公式のガイドです。作者、出版社、主催者とは関係ありません（2027年1月1日、開幕前の時点）。"
    >
      {list.listUrl && (
        <ListCta href={list.listUrl} campaign={SLUG} placement="intro" title="謎は、もう解けている" button="19点のリストを開く">
          ほしいものに「欲しい」を押すだけで合計がわかります。しおりが何枚もらえるかの作戦にも使えます。
        </ListCta>
      )}
      <Tldr
        items={[
          <><strong>1/15(金)〜1/24(日)</strong>の10日間、有楽町マルイ8階で。11:00〜19:00、最終入場は18:30</>,
          <>入場は<strong>2,200円</strong>（小学生以上）。BIGポストカードがランダムで1枚つく</>,
          <>2,000円ごとに<strong>しおり1枚</strong>。エポスカードなら、もう1枚</>,
          <>会計は<strong>原則1回</strong>、後日の配送はなし</>,
        ]}
      />
      <Toc items={TOC} />
      <H2 id="outline" num={1}>
        10日間の原画展、入り方は？
      </H2>
      <Facts
        items={[
          { label: "会場", children: <><Link href="/blog/yurakucho-marui-8f-guide">有楽町マルイ</Link> 8階</> },
          { label: "チケット", children: <>2,200円。一部の日時は指定制です</> },
          { label: "支払い", children: <>前売りはキャッシュレス。当日券は、残りがある場合だけ販売されます</> },
          { label: "入場特典", children: <>BIGポストカード。全3種から1枚、ランダム</> },
          { label: "グッズの会計", children: <>原則1回。大きな商品も、その日に自分で持ち帰ります</> },
        ]}
      />
      <H2 id="price" num={2}>
        東京の新発売19点の価格表
      </H2>
      <PriceTable
        caption="松井優征 原画展 東京会場の新発売"
        items={items}
        groups={[
          {
            title: "描き下ろし",
            rows: [
              { name: "描き下ろしアクリルスタンド A" },
              { name: "描き下ろしアクリルスタンド B" },
              { name: "描き下ろしアクリルスタンド C" },
              { name: "描き下ろしスクエア缶バッジ" },
              { name: "描き下ろし缶バッジセット（白黒台紙）" },
              { name: "描き下ろし缶バッジセット（淡い色台紙）" },
              { name: "描き下ろし缶バッジセット（青緑台紙）" },
              { name: "描き下ろしクリアファイル3種セット" },
              { name: "描き下ろし箔押しポストカード" },
            ],
          },
          {
            title: "作品から",
            rows: [
              { name: "アクリルブロック（ネウロ）", note: "魔人探偵脳噛ネウロ" },
              { name: "アクリルブロック（渚＆業）", note: "暗殺教室" },
              { name: "アクリルブロック（時行）", note: "逃げ上手の若君" },
              { name: "無限の責苦マスキングテープ" },
              { name: "ネウロのおでこメモ付箋" },
              { name: "泰家の本音おでこメモ付箋" },
              { name: "モチーフピンズセット" },
              { name: "トレーディングステッカー", note: "ランダム・全6種" },
            ],
          },
          {
            title: "佐藤オオキさんデザイン",
            rows: [
              { name: "佐藤オオキデザイン Tシャツ", note: "2種・1枚の価格" },
              { name: "佐藤オオキデザイン トートバッグ", note: "2種・1枚の価格" },
            ],
          },
        ]}
      />
      <p className={s.tableNote}>価格は公式サイトで確認しました（税込、2027年1月1日）。アクリルスタンドのA〜Cは、3種を見分けるために編集部がつけた記号です。大阪会場から続けて販売される商品（枠つきアクリルスタンド1,980円、アクリルキーホルダー880円など）は表に入れていません。</p>
      <h3>チェックして予算を出す</h3>
      <GoodsBudget items={items} listHref={list.listUrl ?? "/mochico"} listLabel="買うものを Mochico で管理する" campaign={SLUG} />
      <ArticleAd />
      <H2 id="title" num={3}>
        ネウロ、暗殺教室、逃げ若。あなたはどの棚から？
      </H2>
      <div className={s.tableWrap} role="region" aria-label="作品別のグッズ" tabIndex={0}>
        <table className={`${s.table} ${s.tableFit}`}>
          <thead>
            <tr>
              <th scope="col">作品</th>
              <th scope="col">まずはこの1点</th>
              <th scope="col">遊び心の1点</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">魔人探偵脳噛ネウロ</th>
              <td>アクリルブロック（ネウロ） 4,950円</td>
              <td>おでこメモ付箋 990円</td>
            </tr>
            <tr>
              <th scope="row">暗殺教室</th>
              <td>アクリルブロック（渚＆業） 4,950円</td>
              <td>大阪から続く商品も要チェック</td>
            </tr>
            <tr>
              <th scope="row">逃げ上手の若君</th>
              <td>アクリルブロック（時行） 4,950円</td>
              <td>泰家の本音おでこメモ付箋 990円</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        泰家の付箋は、おでこに本音を書ける1冊。同僚への伝言に使うと、言いにくいことも伝わるかもしれません。責任は持てませんが。
      </p>
      <SumRows
        rows={[
          { label: "アクリルスタンド3種", note: "描き下ろし", value: sum(STANDS) },
          { label: "缶バッジセット3種", note: "白黒・淡い色・青緑", value: sum(SETS) },
          { label: "アクリルブロック3作品", note: "ネウロ・渚＆業・時行", value: sum(BLOCKS) },
          { label: "おでこメモ付箋2種", note: "ネウロ・泰家", value: p("ネウロのおでこメモ付箋") + p("泰家の本音おでこメモ付箋") },
        ]}
      />
      <H2 id="bonus" num={4}>
        しおり15種と、2,000円の区切り
      </H2>
      <p>しおりは2,000円ごとに1枚。全15種からランダムです。エポスカードで払うと1枚増えます。</p>
      <Course label="しおり1枚" title="描き下ろしを、気軽に" items={items} lines={[{ name: "描き下ろしクリアファイル3種セット" }, { name: "描き下ろしスクエア缶バッジ" }]}>
        2点で2,000円を少しだけ超えます。
      </Course>
      <Course label="しおり2枚" title="おでこで語る、机の上" items={items} lines={[{ name: "描き下ろしアクリルスタンド A", note: "B・Cも同じ価格" }, { name: "ネウロのおでこメモ付箋" }, { name: "泰家の本音おでこメモ付箋" }]}>
        3点で4,000円を超えるので、しおりは2枚の計算です。
      </Course>
      <Bubble>19点全部を1回で買うと、しおりは21枚の計算。それでも15種がそろうとは限らないから、交換できる友だちがいると心強いね。</Bubble>
      <h3>複製原画は、会場で見てWEBで注文</h3>
      <p>44,000円と55,000円の複製原画は、WEBの受注販売です。持ち帰りの荷物には入れなくて大丈夫。締切は公式サイトで確かめてください。</p>
      <DontMiss
        items={[
          { tag: "1/15", title: "初日は金曜の11:00から", text: <>東京の新発売19点が最初に並ぶ日です。</> },
          { tag: "会計", title: "やり直せるとは思わないで", text: <>原則1回です。1周見て、リストを見直してから並びましょう。</> },
          { tag: "1/24", title: "最終日は日曜", text: <>最終入場は18:30。遅くなるほど、売り切れが増えるかもしれません。</> },
        ]}
      />
      <Checklist
        title="8階に上がる前の確認"
        icon={<ShoppingBag size={18} strokeWidth={2} />}
        items={[
          { must: true, text: "チケットと、指定した日時" },
          { must: true, text: "会計は原則1回", why: "頼まれものも一緒に" },
          { must: true, text: "持ち帰る袋", why: "後日の配送はない" },
          { text: "エポスカード", why: "しおりがもう1枚" },
          { text: "しおりの枚数を増やす端数", why: "2,000円ごと" },
        ]}
      />
      {list.listUrl && (
        <ListCta href={list.listUrl} campaign={SLUG} placement="footer" title="10日間の思い出に、しおりをはさむ" button="原画展のリストで記録する">
          買ったものに「持ってる」を押すだけ。大阪で買ったものも一緒に残せます。
        </ListCta>
      )}
      <MochicoNudge title="展示のグッズを、作品ごとに残す" campaign={SLUG}>
        <p>
          Mochico（モチコ）は、イベントごとにグッズを記録できる無料のツールです。同じ1月の東京では、<Link href="/blog/ff40th-exhibition-tokyo-goods">FF40周年記念展</Link>も開かれています。
        </p>
      </MochicoNudge>
      <OfficialLinks
        items={[
          { href: "https://matsuiyuseigengaten.anicarm.com/", title: "松井優征 原画展 公式サイト", icon: <Ticket size={18} strokeWidth={2} /> },
        ]}
      />
      <Sources
        items={[
          { href: "https://matsuiyuseigengaten.anicarm.com/", label: "「松井優征 原画展 ～The Appeal of Human～」公式サイト（日程・チケット・グッズ・特典、2027年1月1日確認）" },
        ]}
      />
    </OshiArticleLayout>
  );
}
