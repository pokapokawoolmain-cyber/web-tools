import Link from "next/link";
import { HotelFrame } from "@/components/affiliate/frames";
import { getBlogPost } from "@/data/blog-posts";
import { mochicoArticleMeta } from "../_components/mochico/meta";
import { ArticleAd, Card, Checklist, H2, OshiArticleLayout, Sources, Toc, type TocItem } from "../_components/oshi/OshiArticle";
import { HotelFinder } from "./HotelFinder";
import { NightWalk } from "./NightWalk";
import { Answers, LiveDay, Skyline, TwoSides } from "./Scenes";
import { CHECKED, HOTELS } from "./hotels";

const post = getBlogPost("k-arena-yokohama-hotels")!;

export const metadata = mochicoArticleMeta(post, [
  "Kアリーナ横浜 ホテル",
  "Kアリーナ ホテル 近い",
  "Kアリーナ横浜 周辺 ホテル",
  "Kアリーナ横浜 宿泊",
  "Kアリーナ 遠征 ホテル",
  "Kアリーナ横浜 ホテル 徒歩",
  "Kアリーナ横浜 ホテル 大浴場",
]);

const TOC: TocItem[] = [
  { id: "walk", label: "終演後の帰り道を、地図で歩く" },
  { id: "hotels", label: "会場から近い順に15軒（絞り込み・比較）" },
  { id: "choose", label: "みなとみらい側と横浜駅側、どちらに泊まる？" },
  { id: "day", label: "ライブの日の、宿の使い方" },
  { id: "book", label: "予約の前に確かめること" },
];

export default function Page() {
  return (
    <OshiArticleLayout
      post={post}
      theme="karena"
      heading={
        <>
          Kアリーナ横浜の<mark>近くのホテル15軒</mark>
          <br />
          歩いて帰れる宿を近い順に
        </>
      }
      heroLead="アンコールの余韻のまま、部屋まで歩いて帰る。会場から直線で1km以内の宿を、夜の帰り道の地図といっしょにまとめました。"
      heroExtra={<Skyline />}
      stickers={["会場から近い順", "15軒を比較", "帰り道の地図"]}
      unofficialNote="この記事は、会場の公式ページと宿の予約サイトの情報を編集部がまとめたものです。宿泊した感想ではありません。Kアリーナ横浜や各ホテルとは関係のない、非公式の記事です。"
    >
      <Answers />
      <Toc items={TOC} />

      <H2 id="walk" num={1}>
        終演後の帰り道を、地図で歩く
      </H2>
      <p>スクロールすると、会場から宿の方へ光が進みます。番号は、会場から近い順です。地図は、編集部が作った簡略図です。</p>
      <NightWalk />

      <H2 id="hotels" num={2}>
        会場から近い順に15軒
      </H2>
      <p>
        じゃらんnetの横浜エリアに載っている宿のうち、会場から<strong>直線で1km以内</strong>にある{HOTELS.length}軒です。おすすめ度ではなく、距離の順に並べています。気になる宿は、3軒まで並べて比べられます。
      </p>
      <HotelFinder>
        <HotelFrame slug={post.slug} />
      </HotelFinder>
      <Card kind="memo" label="この一覧の見方">
        <p>
          距離は地図の座標から計算した<strong>直線距離</strong>です。実際に歩く道のりは、これより長くなります。終演後は通れる道も限られます。設備と時間は、{CHECKED}にじゃらんnetの各宿のページで確かめました。書かれていない設備が「ない」とは限りません。部屋や館内の様子は、ホテル公式の動画が見つかった7軒に付けました。残りの8軒は、編集部が特徴をもとに作った外観のCGで、細部や周りの景色は実際と違います。ビルの絵はイメージで、窓1つが約10室です。
        </p>
      </Card>

      <H2 id="choose" num={3}>
        みなとみらい側と横浜駅側、どちらに泊まる？
      </H2>
      <TwoSides />
      <Card kind="point" label="キャリーケースは、先に宿へ">
        <p>
          会場のコインロッカーは現金のみで、キャリーケースの館内への持ち込みは控えるよう案内されています。開演前に宿へ寄って預けておくと身軽です。ロッカーやクロークの場所は「<Link href="/blog/k-arena-yokohama-guide">Kアリーナ横浜 完全ガイド</Link>」にまとめています。
        </p>
      </Card>

      <ArticleAd />

      <H2 id="day" num={4}>
        ライブの日の、宿の使い方
      </H2>
      <LiveDay />

      <H2 id="book" num={5}>
        予約の前に確かめること
      </H2>
      <Checklist
        title="宿を予約する前に"
        icon="🌙"
        items={[
          { text: "何時までにチェックインすればいいか", why: "規制退場のあとは、着くのが遅くなります。遅れそうなら宿に連絡を" },
          { text: "キャンセル料がかかり始める日", why: "チケットの当落発表より後だと安心です" },
          { text: "開演前に荷物を預けられるか", why: "預けられる時間も見ておきます" },
          { text: "いっしょに泊まる人数で、ベッドは足りるか" },
        ]}
      />
      <p>
        ツアーで行く人は、公演の日程とグッズをまとめた「<Link href="/blog/mrs-green-apple-harmony2-goods">Mrs. GREEN APPLE Harmony 2のグッズ記事</Link>」もどうぞ。荷造りには「<Link href="/blog/live-ensei-checklist">ライブ遠征の持ち物チェックリスト</Link>」が使えます。
      </p>

      <Sources
        items={[
          { href: "https://k-arena.com/access/", label: "Kアリーナ横浜「アクセス」" },
          { href: "https://k-arena.com/news/20260204-1/", label: "Kアリーナ横浜「入退場についてのお知らせ（高島水際線デッキを利用するルートのご案内）」" },
          { href: "https://k-arena.com/faq", label: "Kアリーナ横浜「よくあるご質問」（規制退場・ロッカー）" },
          { href: "https://www.welcome.city.yokohama.jp/spot/details.php?bbid=885", label: "横浜市観光情報サイト「Kアリーナ横浜」（会場の位置）" },
          { href: "https://www.jalan.net/kankou/140000/140200/", label: "じゃらんnet「横浜の観光スポット」（地図の目印の位置）" },
          { href: "https://detail.chiebukuro.yahoo.co.jp/qa/question_detail/q11292526026", label: "Yahoo!知恵袋「Kアリーナ横浜の退場に2時間掛かるのでしょうか？」（帰りの所要時間の体験談）" },
          { href: "https://www.jalan.net/140000/LRG_140200/SML_140202/", label: `じゃらんnet「横浜・ベイエリアの宿」と各宿のページ（位置・時間・設備。${CHECKED}に確認）` },
        ]}
      />
    </OshiArticleLayout>
  );
}
