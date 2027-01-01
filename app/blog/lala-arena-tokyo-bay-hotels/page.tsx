import Link from "next/link";
import { HotelFrame } from "@/components/affiliate/frames";
import { getBlogPost } from "@/data/blog-posts";
import { mochicoArticleMeta } from "../_components/mochico/meta";
import { ArticleAd, Card, Checklist, H2, OshiArticleLayout, Sources, Toc, type TocItem } from "../_components/oshi/OshiArticle";
import { BayMap } from "./BayMap";
import { Finder } from "./Finder";
import { Answers, LastTrains, LiveDay, Skyline, ThreeAreas } from "./Scenes";
import { CHECKED, HOTELS } from "./hotels";

const post = getBlogPost("lala-arena-tokyo-bay-hotels")!;

export const metadata = mochicoArticleMeta(post, [
  "ららアリーナ東京ベイ ホテル",
  "ららアリーナ ホテル",
  "ららアリーナ 近く ホテル",
  "ららアリーナ東京ベイ 宿泊",
  "ららアリーナ 遠征 ホテル",
  "南船橋 ホテル ライブ",
  "ららアリーナ 終電",
]);

const TOC: TocItem[] = [
  { id: "route", label: "終演後の帰り道は、3つに分かれる" },
  { id: "hotels", label: "会場から近い順に14軒（絞り込み・比較）" },
  { id: "area", label: "どのエリアに泊まる？ 弱点と、向かない人" },
  { id: "day", label: "ライブの日の、宿の使い方" },
  { id: "book", label: "予約の前に確かめること" },
];

export default function Page() {
  return (
    <OshiArticleLayout
      post={post}
      theme="lala"
      heading={
        <>
          <span style={{ display: "inline-block" }}>ららアリーナ東京ベイの</span>
          <mark>ホテル14軒</mark>
          <br />
          終演後の帰り道から選ぶ
        </>
      }
      heroLead="会場から1km以内にある宿は、2軒だけ。だから「近い順」だけでなく、終演後にどう帰るかで選びます。歩ける宿、海浜幕張、船橋の14軒を、夜の地図といっしょにまとめました。"
      heroExtra={<Skyline />}
      stickers={["弱点も書く", "14軒を比較", "帰り道の地図"]}
      unofficialNote="この記事は、会場と鉄道会社の公式ページ、宿の予約サイトの情報を編集部がまとめたものです。宿泊した感想ではありません。LaLa arena TOKYO-BAYや各ホテルとは関係のない、非公式の記事です。"
    >
      <Answers />
      <Toc items={TOC} />

      <H2 id="route" num={1}>
        終演後の帰り道は、3つに分かれる
      </H2>
      <p>スクロールすると、会場から宿の方へ光が進みます。番号は、会場から近い順です。地図は、編集部が作った簡略図です。</p>
      <BayMap />
      <LastTrains />

      <H2 id="hotels" num={2}>
        会場から近い順に14軒
      </H2>
      <p>
        歩ける2軒は、じゃらんnetの船橋・幕張エリアの宿のうち、会場から<strong>直線で1km以内</strong>にあるものすべてです。残りの12軒は、船橋駅と京葉線の駅から歩ける宿から、大浴場、駅からの近さ、部屋にいられる時間に特徴があるものを編集部が選びました。気になる宿は、3軒まで並べて比べられます。
      </p>
      <Finder>
        <HotelFrame slug={post.slug} />
      </Finder>
      <Card kind="memo" label="この一覧の見方">
        <p>
          距離は地図の座標から計算した<strong>直線距離</strong>です。実際に歩く道のりや、電車で移動する距離は、これより長くなります。設備と時間は、{CHECKED}にじゃらんnetの各宿のページで確かめました。「案内は見つからない」と書いた設備も、ないとは限りません。ホテルニューオータニ幕張には公式の動画を付けました。ほかの{HOTELS.length - 1}軒は、編集部が特徴をもとに作った外観のCGで、実際の写真ではありません。細部や周りの景色は実際と違います。ビルの絵はイメージで、窓1つが約10室です。
        </p>
      </Card>

      <H2 id="area" num={3}>
        どのエリアに泊まる？ 弱点と、向かない人
      </H2>
      <ThreeAreas />
      <Card kind="point" label="翌日、ディズニーに行く人は">
        <p>
          舞浜や新浦安に泊まる手もあります。南船橋駅から京葉線の東京方面に乗れば、乗り換えなしで着きます。この記事の14軒では、ホテルニューオータニ幕張に、東京ディズニーリゾートへの無料シャトルバスの案内があります。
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
          { text: "何時までにチェックインすればいいか", why: "終演が遅い日は、着くのが22時を過ぎることもあります。遅れそうなら宿に連絡を" },
          { text: "キャンセル料がかかり始める日", why: "チケットの当落発表より後だと安心です" },
          { text: "大浴場の終わる時間", why: "25:00までの宿と、時間の案内がない宿があります" },
          { text: "幕張メッセで、同じ日に大きな催しがないか", why: "海浜幕張の宿は、そちらの来場者も使います" },
        ]}
      />
      <p>
        会場の座席や入口、ロッカーの場所は「<Link href="/blog/lala-arena-tokyo-bay-guide">ららアリーナ東京ベイ 完全ガイド</Link>」にまとめています。3月の公演に行く人は「<Link href="/blog/travis-japan-jewelry-basket-goods">Travis Japan Jewelry Basketのグッズ記事</Link>」も、荷造りには「<Link href="/blog/live-ensei-checklist">ライブ遠征の持ち物チェックリスト</Link>」も使えます。
      </p>

      <Sources
        items={[
          { href: "https://lalaarenatokyo-bay.com/access/", label: "LaLa arena TOKYO-BAY「アクセス」（南船橋駅から徒歩6分、船橋競馬場駅から徒歩16分）" },
          { href: "https://lalaarenatokyo-bay.com/faq/", label: "LaLa arena TOKYO-BAY「よくあるご質問」（コインロッカー）" },
          { href: "https://timetables.jreast.co.jp/timetable/list1500.html", label: "JR東日本「南船橋駅の時刻表」（2027年1月版。最終電車・行き先・所要時間）" },
          { href: "https://www.jalan.net/120000/LRG_120500/", label: `じゃらんnet「船橋・舞浜・幕張の宿」と各宿のページ（位置・時間・設備。${CHECKED}に確認）` },
          { href: "https://www.jalan.net/kankou/120000/", label: "じゃらんnet「千葉の観光スポット」（地図の目印の位置）" },
        ]}
      />
    </OshiArticleLayout>
  );
}
