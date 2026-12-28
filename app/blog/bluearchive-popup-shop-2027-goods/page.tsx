import Link from "next/link";
import { Megaphone, ShoppingBag, Store } from "lucide-react";
import { getBlogPost } from "@/data/blog-posts";
import { clusterLanguages } from "@/lib/overseas/alternates";
import { mochicoArticleMeta } from "../_components/mochico/meta";
import { ArticleAd, Bubble, Card, Checklist, H2, MochicoNudge, OfficialLinks, OshiArticleLayout, Sources, Timeline, Tldr, Toc, type TocItem } from "../_components/oshi/OshiArticle";
import { GoodsBudget } from "../_components/oshi/LiveWidgets";
import { Course, DontMiss, HeroNumbers, ListCta, PriceTable, SumRows, expectedDraws, priceOf, sumItems, yen, type PriceGroup } from "../_components/oshi/GoodsFeature";
import { LIVE_LISTS } from "../_components/oshi/live-lists";

const SLUG = "bluearchive-popup-shop-2027-goods";
const post = getBlogPost(SLUG)!;
const list = LIVE_LISTS.bluearchive;
const items = list.items;
const LIST_URL = list.listUrl!;
const p = (name: string) => priceOf(items, name);

export const metadata = mochicoArticleMeta(post, [
  "ブルーアーカイブ POP UP SHOP 2027",
  "ブルアカ ポップアップ グッズ 価格",
  "ブルアカ 巫女服 振袖 グッズ",
  "ブルーアーカイブ ビックカメラ 新宿西口",
  "アニメガ ソフマップ ブルアカ",
  "ブルアカ クリアカード 特典",
  "ゲーム開発部 特異現象捜査部 グッズ",
  "ブルアカ ポップアップ 事後通販",
], clusterLanguages("bluearchive-popup-2027"));

const TOTAL = sumItems(items);
const BIG = "特大タペストリー";
const KEY = "トレーディングアクリルキーホルダー";
const BADGE = "トレーディング缶バッジ";
const STUDENT_ITEMS = [BIG, "B2タペストリー", "アクリルスタンド", "ミニブロマイドホルダーセット", "ネックストラップ"];
const STUDENT = STUDENT_ITEMS.reduce((a, n) => a + p(n), 0);
// キャラ別7人分＋Box2種＋デザイン2種の2点＋1種のみの3点
const EVERY_VERSION = STUDENT * 7 + (p(KEY) + p(BADGE)) * 7 + (p("アクリルパネル") + p("ラバーマット")) * 2 + p("Tシャツ") + p("マグカップ") + p("フェイスタオル");
const cards = (n: number) => Math.floor(n / 3000);
const cardDraws = Math.round(expectedDraws(7));

const TOC: TocItem[] = [
  { id: "where", label: "10会場の違いと日程" },
  { id: "course", label: "1万円・3万円・全点コース" },
  { id: "bias", label: "推し1人分・7人分の計算" },
  { id: "random", label: "ランダム2種とBoxの値段" },
  { id: "miss", label: "見逃しやすい順のチェック" },
  { id: "price", label: "全12点の価格表" },
  { id: "day", label: "当日の動き方と事後通販" },
];

const PRICE_GROUPS: PriceGroup[] = [
  { title: "キャラクター別（全7種）", rows: STUDENT_ITEMS.map((name) => ({ name })) },
  {
    title: "ランダム（1パックの価格）",
    rows: [
      { name: KEY, note: `全7種。Box ${yen(p(KEY) * 7)}` },
      { name: BADGE, note: `全7種・直径約56mm。Box ${yen(p(BADGE) * 7)}` },
    ],
  },
  {
    title: "みんなで1枚・1点",
    rows: [
      { name: "アクリルパネル", note: "全2種" },
      { name: "ラバーマット", note: "全2種" },
      { name: "Tシャツ", note: "全1種" },
      { name: "フェイスタオル", note: "全1種・7人が並ぶデザイン" },
      { name: "マグカップ", note: "全1種" },
    ],
  },
];

export default function Page() {
  return (
    <OshiArticleLayout
      post={post}
      theme="bluearchive"
      heading={
        <>
          ブルアカ POP UP SHOP <mark style={{ whiteSpace: "nowrap" }}>グッズ全12点</mark>の価格と予算
        </>
      }
      heroLead="先生、お年玉の使い道が決まりました。巫女服と振袖の7人が、1/15(金)からビックカメラとアニメガ×ソフマップにやって来ます。全12点で38,060円、推し1人分なら20,130円。そのうち9,900円は、特大タペストリー1枚です。"
      stickers={["国内 1/15〜2/7", "10会場", "千種みのり先生 描き下ろし", "推し1人分 20,130円"]}
      heroExtra={
        <HeroNumbers
          count={items.length}
          total={TOTAL}
          totalNote={`キャラ別・デザイン違いを全部そろえると ${yen(EVERY_VERSION)}`}
          days={[
            { label: "国内の開幕まで", at: "2027-01-15T00:00:00+09:00", dateLabel: "1/15(金) スタート" },
            { label: "国内の最終日まで", at: "2027-02-07T23:59:00+09:00", dateLabel: "2/7(日) まで" },
            { label: "海外の開幕まで", at: "2027-02-27T00:00:00+09:00", dateLabel: "2/27(土) から順次" },
          ]}
        />
      }
      unofficialNote="この記事は、KADOKAWA の発表とアニメガ×ソフマップの告知ページをもとに、ToolBoxJP 編集部がまとめた非公式のガイドです。運営会社・店舗とは関係ありません（2026年12月27日時点）。"
    >
      <ListCta href={LIST_URL} campaign={SLUG} placement="intro" title="先生、その予算で足りますか？" button="12点から任務リストを作る">
        全12点が値段つきで並んだリストです。「欲しい」を付けた分だけ、合計がその場で出ます。特大をB2に変えたら？ 缶バッジを足したら？ レジの前で慌てないように、いまのうちに決めておきましょう。
      </ListCta>

      <Tldr
        items={[
          <>
            国内は <strong>1/15(金)〜2/7(日) の10会場</strong>。描き下ろしのスタンディパネルが置かれるのは、このうち4会場
          </>,
          <>
            キャラ別の5点で、推し1人分は <strong>{yen(STUDENT)}</strong>。特大タペストリーを外すと {yen(STUDENT - p(BIG))} まで下がる
          </>,
          <>
            税込3,000円ごとにクリアカード1枚。<strong>レシートは合算できない</strong>ので、まとめて会計するほうが有利
          </>,
        ]}
      />

      <Toc items={TOC} />

      <H2 id="where" num={1}>
        10会場の違いと日程
      </H2>
      <p>
        登場するのは、「ゲーム開発部」と「特異現象捜査部」から、ユズ・モモイ・ミドリ・アリス・ケイ・ヒマリ・エイミの7人。千種みのり先生が描き下ろした、お正月らしい巫女服と振袖の姿です。
      </p>
      <h3>パネルも見られる「POP UP対象店舗」4会場</h3>
      <ul>
        <li>ビックカメラ 新宿西口店</li>
        <li>ビックカメラ 名古屋駅西店</li>
        <li>ビックカメラ なんば店</li>
        <li>アニメガ×ソフマップ AKIBAアミューズメント館</li>
      </ul>
      <h3>グッズ販売と特典配布の「応援店舗」6会場</h3>
      <ul>
        <li>ビックカメラ 札幌店／あべのキューズモール店</li>
        <li>アニメガ×ソフマップ 仙台駅前店／横浜ビブレ店／神戸ハーバーランド店／天神1号館</li>
      </ul>
      <p>グッズだけが目当てなら、近いほうの店舗で大丈夫。写真も撮りたい人は、パネルのある4会場を選びましょう。ただし、店舗によっては全員分のパネルがそろわない場合があると案内されています。</p>
      <Timeline
        items={[
          { date: "1/15(金)〜2/7(日)", text: <strong>国内10会場</strong>, hot: true },
          { date: "国内の販売終了後", text: "カドストで事後通販（受注販売）を予定。時期は未発表" },
          { date: "2/27(土)〜3/21(日)", text: "台北、ソウル、釜山、上海、北京、杭州、広州、成都、厦門と ANIPLUS ONLINE SHOP" },
          { date: "3/27(土)〜4/11(日)", text: "バンコク、ロサンゼルス、クアラルンプール、香港、ロンドン、マニラ" },
        ]}
      />

      <H2 id="course" num={2}>
        1万円・3万円・全点コース
      </H2>
      <Course
        label="1万円コース"
        title="推しを飾って、推しを連れて歩く"
        items={items}
        lines={[
          { name: "B2タペストリー", note: "推しの1種" },
          { name: "アクリルスタンド", note: "推しの1種" },
          { name: "ネックストラップ", note: "推しの1種" },
          { name: KEY, note: "1パック・ランダム" },
          { name: BADGE, note: "1パック・ランダム" },
        ]}
      >
        1回でまとめて会計すれば、クリアカードは{cards(9680)}枚。壁と机と首もとが、まるごとお正月になります。
      </Course>
      <Course
        label="3万円コース"
        title="推し1人分を全部＋キーホルダーをBoxで"
        items={items}
        lines={[
          ...STUDENT_ITEMS.map((name) => ({ name, note: "推しの1種" })),
          { name: "フェイスタオル", note: "7人が並ぶ1枚" },
          { name: KEY, note: "Box 1つ分の金額", qty: 7 },
          { name: BADGE, note: "1パック・ランダム" },
        ]}
      >
        まとめて会計で、クリアカードは{cards(29590)}枚。あと410円分足すと30,000円に届いて、もう1枚増えます。
      </Course>
      <h3>全点コンプリート</h3>
      <SumRows
        rows={[
          { label: "全12点を1つずつ", note: `クリアカード${cards(TOTAL)}枚`, value: TOTAL, strong: true },
          { label: "7人分・全デザインをそろえる", note: "ランダムはBox 1つずつで計算", value: EVERY_VERSION, strong: true },
        ]}
      />
      <p>クリアカードの枚数は、すべて特典の対象商品で、1回の会計にまとめた場合の計算です。会場によっては購入個数の制限があります。</p>

      <ListCta href={LIST_URL} campaign={SLUG} placement="inline" title="「あと410円」が気になる先生へ" button="3,000円の区切りに合わせて組み替える">
        3,000円ごとに1枚もらえるから、合計の端数がもったいない。チェックを付け替えて、ちょうどいい組み合わせを探せます。買ったものは「持ってる」にしておけば、2回目の来店でもダブりません。
      </ListCta>

      <H2 id="bias" num={3}>
        推し1人分・7人分の計算
      </H2>
      <p>7人それぞれのデザインがあるのは、この5点です。</p>
      <SumRows
        rows={[
          ...STUDENT_ITEMS.map((name) => ({ label: name, value: p(name) })),
          { label: "推し1人分（5点）", value: STUDENT, strong: true },
          { label: "特大タペストリーを除く4点", value: STUDENT - p(BIG) },
          { label: "7人全員分（35点）", value: STUDENT * 7, strong: true },
        ]}
      />
      <p>
        全員推したいけれど予算は抑えたい、という先生には<strong>アクリルスタンド7人分で {yen(p("アクリルスタンド") * 7)}</strong>。7人そろって机の上で初詣ができます。
      </p>

      <ArticleAd />

      <H2 id="random" num={4}>
        ランダム2種とBoxの値段
      </H2>
      <p>中身を選べないのは、アクリルキーホルダーと缶バッジの2つ。どちらも全7種で、Boxの値段はちょうど7パック分です。</p>
      <SumRows
        rows={[
          { label: "アクリルキーホルダー Box", note: `1パック ${yen(p(KEY))}`, value: p(KEY) * 7 },
          { label: "缶バッジ Box", note: `1パック ${yen(p(BADGE))}`, value: p(BADGE) * 7 },
          { label: `キーホルダーをバラで全種（平均 約${cardDraws}パック）`, note: "どれも同じ確率で出ると仮定した計算", value: p(KEY) * cardDraws },
        ]}
      />
      <Card kind="memo" label="Boxの中身について">
        <p>
          告知ページには Box の価格が載っていますが、「1 Boxで必ず7種そろう」という説明までは確認できませんでした。全種そろえるつもりで買うなら、店頭の表示を見てから決めると安心です。
        </p>
      </Card>
      <p>
        特典のクリアカードも全7種のランダム。全種を特典だけで狙うと、平均で約{cardDraws}枚、つまり<strong>約{yen(cardDraws * 3000)}分</strong>の買い物が必要です。推しが出るまで通うより、交換相手を探すほうがお財布にやさしい。
      </p>
      <Bubble>1枚だけ引いて推しが来たら、それはもう大吉。あとはBoxか交換かを、落ち着いて選ぼう。</Bubble>

      <H2 id="miss" num={5}>
        見逃しやすい順のチェック
      </H2>
      <DontMiss
        items={[
          { tag: "合算NG", title: "特典は、1枚のレシートで3,000円ごと", text: "2,000円の会計を2回しても、クリアカードはもらえません。友だちと行くなら、まとめて会計して分けるほうが枚数が増えます。" },
          { tag: "当日だけ", title: "特典の受け取りは購入当日のみ", text: "あとから店に戻っても受け取れません。絵柄は選べず、なくなり次第終了です。" },
          { tag: "対象商品", title: "アキバ☆ソフマップでは「特典対象」の表示を見る", text: "特典の対象と書かれている商品にだけ、クリアカードが付きます。" },
          { tag: "4会場だけ", title: "スタンディパネルは新宿西口・名古屋駅西・なんば・AKIBA", text: "ほかの6会場は、グッズの販売と特典の配布だけの「応援店舗」です。" },
          { tag: "別の特典", title: "事後通販の特典は、会場と違う", text: "カドストの事後通販には、会場とは別の特典が付く予定です。クリアカードが欲しい人は、会期中に会場へ。" },
        ]}
      />

      <H2 id="price" num={6}>
        全12点の価格表
      </H2>
      <PriceTable caption="ブルーアーカイブ POP UP SHOP グッズ" items={items} groups={PRICE_GROUPS} />
      <p className="text-sm">
        価格と種類は <a href="https://a.sofmap.com/contents/?id=animega-sofmap&sid=bluearchive_2701" target="_blank" rel="noopener noreferrer">アニメガ×ソフマップの告知ページ</a>の商品一覧によるものです（2026年12月27日確認）。海外の店舗では、一部の商品を取り扱いません。
      </p>
      <h3>チェックして予算を出す</h3>
      <GoodsBudget items={items} listHref={LIST_URL} listLabel="選んだら Mochico に残す" campaign={SLUG} />

      <H2 id="day" num={7}>
        当日の動き方と事後通販
      </H2>
      <Card kind="memo" label="まだ発表されていないこと">
        <p>
          <strong>整理券の有無、混雑時の入場方法、商品ごとの購入制限の数、事後通販の時期</strong>は、12/27の時点で発表を見つけられませんでした。制限は「会場ごとに設ける場合がある」とだけ案内されています。行く前に、店舗の告知を確認してください。
        </p>
      </Card>
      <Checklist
        title="開幕までのチェック"
        icon={<ShoppingBag size={18} strokeWidth={2} />}
        items={[
          { must: true, text: "行く店舗にパネルがあるか確かめる", why: "展示があるのは4会場" },
          { must: true, text: "欲しいものを1回の会計にまとめる", why: "レシートの合算ができない" },
          { text: "特大タペストリーを飾る場所を決めておく", why: "9,900円。推し1人分の約半分を占める" },
          { text: "細長いものが入るバッグを用意する", why: "タペストリーを買う人向け" },
        ]}
      />

      <ListCta href={LIST_URL} campaign={SLUG} placement="footer" title="1/15の開幕まで、作戦会議を" button="ブルアカのグッズリストを開く">
        国内の会期は24日間。1回で全部そろわなくても、買ったものに印を付けておけば「残りはこれだけ」がすぐ分かります。会場を変えて回る日にも、事後通販を待つときにも使えます。
      </ListCta>
      <MochicoNudge title="ランダムのダブりを減らしたい先生へ" campaign={SLUG}>
        <p>
          Mochico（モチコ）は、イベントごとにグッズを記録できる無料のツールです。<Link href="/blog/random-goods-management">ランダムグッズの管理のコツ</Link>や、同じ時期の <Link href="/blog/genshin-yukiguni-fantasia-popup-goods">原神のPOP UP</Link> の記事もどうぞ。台湾や韓国の会場は、<Link href="/blog/tw/blue-archive-pop-up-shop-taipei-2027">繁体字版</Link>と<Link href="/blog/kr/blue-archive-pop-up-shop-seoul-busan-2027">韓国語版</Link>の記事にまとめています。
        </p>
      </MochicoNudge>

      <OfficialLinks
        items={[
          { href: "https://a.sofmap.com/contents/?id=animega-sofmap&sid=bluearchive_2701", title: "アニメガ×ソフマップの告知ページ（商品一覧・特典）", icon: <Store size={18} strokeWidth={2} /> },
          { href: "https://www.zaikei.co.jp/releases/3786360/", title: "KADOKAWA のプレスリリース（会場・注意事項）", icon: <Megaphone size={18} strokeWidth={2} /> },
        ]}
      />
      <Sources
        items={[
          { href: "https://a.sofmap.com/contents/?id=animega-sofmap&sid=bluearchive_2701", label: "アニメガ×ソフマップ「『ブルーアーカイブ』 POP UP SHOP」（2026年12月27日確認）" },
          { href: "https://www.zaikei.co.jp/releases/3786360/", label: "KADOKAWA プレスリリース「『ブルーアーカイブ POP UP SHOP』開催決定！」（2026年12月27日確認）" },
          { href: "https://hobby.dengeki.com/news/3275570", label: "電撃ホビーウェブ（KADOKAWA）「POP UP SHOPが国内外27会場で順次開催」（2026年12月27日確認）" },
        ]}
      />
    </OshiArticleLayout>
  );
}
