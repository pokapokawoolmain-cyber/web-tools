import Link from "next/link";
import { MapPin, ShoppingBag, Store } from "lucide-react";
import { getBlogPost } from "@/data/blog-posts";
import { mochicoArticleMeta } from "../_components/mochico/meta";
import { ArticleAd, Bubble, Card, Checklist, H2, MochicoNudge, OfficialLinks, OshiArticleLayout, Sources, Tldr, Toc, oshiStyles as s, type TocItem } from "../_components/oshi/OshiArticle";
import { GoodsBudget } from "../_components/oshi/LiveWidgets";
import { Course, DontMiss, HeroNumbers, ListCta, PriceTable, SumRows, expectedDraws, priceOf, sumItems, yen } from "../_components/oshi/GoodsFeature";
import { LIVE_LISTS } from "../_components/oshi/live-lists";

const SLUG = "tougen-anki-tower-records-popup-vol2-goods";
const post = getBlogPost(SLUG)!;
const list = LIVE_LISTS.tougenanki;
const items = list.items;
const LIST_URL = list.listUrl!;
const p = (name: string) => priceOf(items, name);
const TOTAL = sumItems(items);

const BADGE = "描き起こしヴァンパイアシリーズ トレーディング缶バッジ 全6種";
const BIG = "描き起こしヴァンパイアシリーズ BIGアクリルスタンド 全6種";
const STAND = "描き起こしヴァンパイアシリーズ アクリルスタンド 全6種";
const STICKER = "描き起こしヴァンパイアシリーズ ダイカットステッカー 全6種";
const COASTER = "描き起こしヴァンパイアシリーズ トレーディングアクリルコースター 全6種";
const HOLO = "タワーレコード限定商品 描き起こしヴァンパイアシリーズ トレーディングホロ缶バッジ 全6種";
const KINDS = 6;
const PICK = [BIG, STAND, STICKER];
const RANDOM = [BADGE, COASTER, HOLO];
const BIAS = PICK.reduce((a, n) => a + p(n), 0);
const BOXES = RANDOM.reduce((a, n) => a + p(n) * KINDS, 0);
const ALL = BIAS * KINDS + BOXES;
const draws = Math.round(expectedDraws(KINDS));
const short = (n: string) => n.replace("描き起こしヴァンパイアシリーズ ", "").replace("タワーレコード限定商品 ", "").replace(" 全6種", "");

export const metadata = mochicoArticleMeta(post, [
  "桃源暗鬼 タワレコ ポップアップ",
  "桃源暗鬼 POP UP SHOP Vol.2 グッズ",
  "桃源暗鬼 ヴァンパイア グッズ",
  "桃源暗鬼 タワーレコード 渋谷",
  "桃源暗鬼 ポップアップ 名古屋パルコ",
  "桃源暗鬼 あべのHoop",
  "桃源暗鬼 アミュプラザ博多",
  "桃源暗鬼 ホロ缶バッジ",
]);

const TOC: TocItem[] = [
  { id: "where", label: "4店舗の場所と日程" },
  { id: "price", label: "全6点の価格表とセットの値段" },
  { id: "bias", label: "推し1人分・全種そろえる計算" },
  { id: "bonus", label: "購入特典は2,200円ごとに1枚" },
  { id: "limit", label: "購入制限と入場" },
  { id: "online", label: "あとから通販で買えるもの、買えないもの" },
];

export default function Page() {
  return (
    <OshiArticleLayout
      post={post}
      theme="tougenanki"
      heading={
        <>
          桃源暗鬼 <span style={{ whiteSpace: "nowrap" }}>タワレコPOP UP</span> Vol.2 <mark style={{ whiteSpace: "nowrap" }}>グッズ6点</mark>の価格と特典
        </>
      }
      heroLead={`描き起こしの6人が、ヴァンパイア姿でタワーレコードにやってきます。グッズは6アイテム、どれも全6種。推し1人分を選んで買える3点は${yen(BIAS)}、特典のポストカードは2,200円ごとに1枚です。10日間だけの4店舗を、予算から逆算して回りましょう。`}
      stickers={["1/15(金)〜1/24(日)", "渋谷・名古屋・大阪・博多", "タワレコ先行", "入場無料"]}
      heroExtra={
        <HeroNumbers
          count={items.length}
          total={TOTAL}
          totalNote={`全6種をすべてそろえると ${yen(ALL)}`}
          days={[
            { label: "開幕まで", at: "2027-01-15T00:00:00+09:00", dateLabel: "1/15(金) スタート" },
            { label: "最終日まで", at: "2027-01-24T23:59:00+09:00", dateLabel: "1/24(日) まで" },
          ]}
        />
      }
      unofficialNote="この記事は、TVアニメ『桃源暗鬼』公式オンラインストアの発表をもとに ToolBoxJP 編集部がまとめた非公式のガイドです。製作委員会・タワーレコードとは関係ありません。購入制限や特典は変わることがあります（2026年12月29日時点）。"
    >
      <ListCta href={LIST_URL} campaign={SLUG} placement="intro" title="6点×6種。どこまで集めるか、先に決める" button="6点のリストで選ぶ">
        ランダムの3点は種類ごとにチェックできます。店頭で「この柄、もう持ってた？」と迷わないための準備です。
      </ListCta>

      <Tldr
        items={[
          <>2027年<strong>1/15(金)〜1/24(日)</strong>、タワーレコード渋谷・名古屋パルコ・あべのHoop・アミュプラザ博多</>,
          <>推しを選んで買えるのは、BIGアクスタ・アクスタ・ステッカーの3点で <strong>{yen(BIAS)}</strong></>,
          <><strong>ホロ缶バッジはこの4店舗だけ</strong>。あとから通販でも買えません</>,
        ]}
      />

      <Toc items={TOC} />

      <H2 id="where" num={1}>
        4店舗の場所と日程
      </H2>
      <p>4店舗とも同じ日程で、2027年1月15日(金)から24日(日)までです。</p>
      <ul>
        <li><strong>渋谷店</strong>：4F POP UPスペース</li>
        <li><strong>名古屋パルコ店</strong></li>
        <li><strong>あべのHoop店</strong>（大阪）</li>
        <li><strong>アミュプラザ博多店</strong>（福岡）</li>
      </ul>
      <p>
        入場は全日無料。混雑したときは、入場の制限や整理券の配布が行われることがあります。営業時間はお店ごとに違うので、<a href="https://tower.jp/store/" target="_blank" rel="noopener noreferrer">タワーレコードの店舗ページ</a>で確かめてください。
      </p>

      <H2 id="price" num={2}>
        全6点の価格表とセットの値段
      </H2>
      <PriceTable
        caption="桃源暗鬼 POP UP SHOP IN TOWER RECORDS Vol.2 グッズ"
        items={items}
        groups={[
          { title: "種類を選べる", rows: PICK.map((name) => ({ name })) },
          { title: "ランダム（中身が見えない）", rows: RANDOM.map((name) => ({ name, note: `6種セット ${yen(p(name) * KINDS)}` })) },
        ]}
      />
      <p className={s.tableNote}>価格は公式オンラインストアの発表（2026年12月28日発表・29日確認）。商品のサイズは発表されていません。</p>
      <h3>チェックして予算を出す</h3>
      <GoodsBudget items={items} listHref={LIST_URL} listLabel="選んだら Mochico に残す" campaign={SLUG} />

      <H2 id="bias" num={3}>
        推し1人分・全種そろえる計算
      </H2>
      <SumRows
        rows={[
          ...PICK.map((n) => ({ label: short(n), note: "推しの1種", value: p(n) })),
          { label: "推し1人分（3点）", value: BIAS, strong: true },
          { label: "ランダム3点を6種セットで", note: `${RANDOM.map((n) => yen(p(n) * KINDS)).join("＋")}`, value: BOXES },
          { label: "6点を全種すべて", note: "36点", value: ALL, strong: true },
        ]}
      />
      <p>
        ランダムを1つずつ買って全6種をそろえようとすると、平均で約{draws}回かかる計算です（どれも同じ確率で出ると仮定）。缶バッジなら約{yen(p(BADGE) * draws)}。<strong>6種セットなら{yen(p(BADGE) * KINDS)}で、未開封なら全6種がそろう</strong>と案内されています。全員ほしい人は、はじめからセットが確実です。
      </p>
      <Course
        label="1万円コース"
        title="推し1人分＋缶バッジ2種を少しずつ"
        items={items}
        lines={[{ name: BIG, note: "推しの1種" }, { name: STAND, note: "推しの1種" }, { name: STICKER, note: "推しの1種" }, { name: HOLO, note: "タワレコ限定", qty: 3 }, { name: BADGE, qty: 4 }]}
      >
        通販のない限定ホロ缶バッジを、先に確保する組み合わせです。
      </Course>

      <ArticleAd />

      <H2 id="bonus" num={4}>
        購入特典は2,200円ごとに1枚
      </H2>
      <p>
        対象の商品を<strong>2,200円（税込）買うごとに、限定ポストカードを1枚</strong>（全6種からランダム）もらえます。絵柄は選べず、なくなり次第終わりです。
      </p>
      <SumRows
        rows={[
          { label: "1枚", note: "たとえば BIGアクリルスタンド1つ", value: p(BIG) },
          { label: "2枚", note: "BIGアクリルスタンド＋アクリルスタンド", value: p(BIG) + p(STAND) },
          { label: "3枚", note: "6点を1つずつ", value: TOTAL },
        ]}
      />
      <Bubble>アクリルスタンド（1,760円）にステッカー（440円）を足すと、ちょうど2,200円。きれいに1枚もらえるよ。</Bubble>

      <H2 id="limit" num={5}>
        購入制限と入場
      </H2>
      <DontMiss
        items={[
          { tag: "2セットまで", title: "ホロ缶バッジ（タワレコ限定）", text: "1会計につき2セット分まで。単品で買うときも同じ数までです。" },
          { tag: "4セットまで", title: "缶バッジ・アクリルコースター", text: "1会計につき、それぞれ4セット分まで。単品で買うときも同じ数です。" },
          { tag: "各5点まで", title: "BIGアクスタ・アクスタ・ステッカー", text: "種類を選べる商品は、1会計につき各5点までです。" },
        ]}
      />
      <p>制限の数は、予告なく変わることがあります。最新の案内は公式X（@tougenankistore）で確認できます。</p>

      <H2 id="online" num={6}>
        あとから通販で買えるもの、買えないもの
      </H2>
      <Card kind="point" label="会場で優先するのは、ホロ缶バッジ">
        <p>
          ヴァンパイアシリーズの5点は、<strong>後日、公式オンラインストアなどでも販売される予定</strong>です（時期は未発表）。一方、タワーレコード限定のホロ缶バッジは通販がありません。予算が限られているなら、先に買うのはこちらです。
        </p>
      </Card>
      <Checklist
        title="当日のチェック"
        icon={<ShoppingBag size={18} strokeWidth={2} />}
        items={[
          { must: true, text: "行くお店の営業時間を調べる", why: "4店舗で違う" },
          { must: true, text: "公式Xで、整理券の案内を見る" },
          { text: "ランダムに使う金額の上限を決める" },
          { text: "缶バッジやコースターを入れるケース", why: "持ち帰るときの傷を防ぐ" },
        ]}
      />

      <ListCta href={LIST_URL} campaign={SLUG} placement="footer" title="ダブりは、買う前に気づきたい" button="桃源暗鬼のリストを開く">
        出た種類にチェックを付けておくだけ。友だちにリンクを送れば、足りない種類を教え合うのも簡単です。
      </ListCta>
      <MochicoNudge title="ランダムグッズを、種類ごとに記録" campaign={SLUG}>
        <p>
          Mochico（モチコ）は、イベントごとにグッズを記録できる無料のツールです。<Link href="/blog/random-goods-management">ランダムグッズの管理のコツ</Link>や、同じ1月の「<Link href="/blog/rayearth-popup-yurakucho-2027-goods">魔法騎士レイアース POP UP STORE</Link>」の記事もどうぞ。
        </p>
      </MochicoNudge>

      <OfficialLinks
        items={[
          { href: "https://tougenanki-animestore.com/blogs/news/tougenanki_towerrecords202701", title: "公式のお知らせ（価格・特典・購入制限）", icon: <ShoppingBag size={18} strokeWidth={2} /> },
          { href: "https://tower.jp/store/", title: "タワーレコード 店舗一覧", icon: <MapPin size={18} strokeWidth={2} /> },
          { href: "https://tougenanki-animestore.com/", title: "TVアニメ『桃源暗鬼』公式オンラインストア", icon: <Store size={18} strokeWidth={2} /> },
        ]}
      />
      <Sources
        items={[
          { href: "https://tougenanki-animestore.com/blogs/news/tougenanki_towerrecords202701", label: "TVアニメ『桃源暗鬼』公式オンラインストア「POP UP SHOP IN TOWER RECORDS Vol.2」（2026年12月28日発表・29日確認）" },
          { href: "https://www.zaikei.co.jp/releases/3788618/", label: "アカツキソリューションズ プレスリリース（2026年12月29日確認）" },
        ]}
      />
    </OshiArticleLayout>
  );
}
