import Link from "next/link";
import { Ticket } from "lucide-react";
import { getBlogPost } from "@/data/blog-posts";
import { mochicoArticleMeta } from "../_components/mochico/meta";
import { ArticleAd, Bubble, Facts, H2, MochicoNudge, OfficialLinks, OshiArticleLayout, ShowList, Sources, Tldr, Toc, VenueBasics, type TocItem } from "../_components/oshi/OshiArticle";
import { VenueRoute } from "../_components/oshi/VenueRoute";

const SLUG = "shibuya-beam-gallery-guide";
const post = getBlogPost(SLUG)!;

export const metadata = mochicoArticleMeta(post, ["渋谷BEAMギャラリー 行き方", "渋谷BEAM アクセス", "渋谷BEAMギャラリー ロッカー", "渋谷BEAM 4階", "渋谷BEAMギャラリー X物語", "宇田川町31-2"]);

const TOC: TocItem[] = [
  { id: "access", label: "ハチ公口から5分。ただし、土日は10分みておく" },
  { id: "locker", label: "大きな荷物は、渋谷に着いたら先に" },
  { id: "wait", label: "混んだら1階で整理券" },
  { id: "live", label: "『X物語』展は1/3〜1/22" },
];

export default function Page() {
  return (
    <OshiArticleLayout
      post={post}
      heading={
        <>
          <mark>渋谷BEAMギャラリー</mark>の行き方と、荷物・整理券の注意
        </>
      }
      heroLead={`ハチ公口から歩いて約5分、宇田川町のビルの4階。道は短いのに、スクランブル交差点とセンター街の人波が待っています。時間指定のチケットを持っている人は、駅に着く時間から逆算を。`}
      stickers={["会場ガイド", "ハチ公口 徒歩約5分", "4階", "荷物は駅で"]}
      unofficialNote="この記事は、会場で開かれる展示の公式サイトと、スポット紹介サイトをもとに ToolBoxJP 編集部がまとめた非公式のガイドです。会場の運営会社とは関係ありません。図は編集部が作った簡略図です（2027年1月1日時点）。"
    >
      <Tldr
        items={[
          <>渋谷駅<strong>ハチ公口から徒歩約5分</strong>。宇田川町31-2、渋谷BEAMの<strong>4階</strong></>,
          <>会場のロッカーの案内は見つからなかった。<strong>荷物は駅で預けて</strong>から</>,
          <>混雑すると<strong>1階で整理券</strong>が配られることがある</>,
        ]}
      />
      <Toc items={TOC} />
      <H2 id="access" num={1}>
        ハチ公口から5分。ただし、土日は10分みておく
      </H2>
      <VenueRoute
        venue="渋谷BEAMギャラリー"
        place="渋谷区宇田川町31-2 渋谷BEAM 4階"
        stops={[
          { from: "渋谷駅 ハチ公口", line: "JR・東京メトロ・東急・京王", time: "徒歩 約5分", how: "スクランブル交差点を渡り、宇田川町へ", main: true },
        ]}
      />
      <p>
        交差点の信号を1回待つだけで、予定は数分ずれます。30分ごとの時間指定で入る人は、<strong>指定時刻の15分前に渋谷駅</strong>を目安にすると慌てません（編集部の目安です）。
      </p>
      <H2 id="locker" num={2}>
        大きな荷物は、渋谷に着いたら先に
      </H2>
      <Facts
        items={[
          { label: "ロッカー", children: <>会場の中にあるという案内は見つかりませんでした。渋谷駅のロッカーか、乗り換え前の駅を使いましょう</> },
          { label: "駐車場", children: <>42台、30分300円と紹介されています</> },
          { label: "ポスター", children: <>大きなポスターを買うなら、筒やケースを持っていくと、帰りの人混みでも折れにくくなります</> },
        ]}
      />
      <H2 id="wait" num={3}>
        混んだら1階で整理券
      </H2>
      <p>混雑したときは、1階で整理券を配ると案内されています。4階に直接上がる前に、1階の案内を見てください。再入場できない展示もあるので、トイレと飲みものは先に済ませておきましょう。</p>
      <Bubble>展示を見たあとは、出口の前でリストをもう一度。渋谷駅まで戻ってから「買い忘れた！」は、つらいからね。</Bubble>
      <ArticleAd />
      <H2 id="live" num={4}>
        『X物語』展は1/3〜1/22
      </H2>
      <ShowList
        label="『X物語』展の時間"
        items={[
          { date: "1/3", day: "日", venue: "初日", time: "9:00〜21:00" },
          { date: "1/4", day: "月", venue: "この日だけ午後から", time: "13:00〜20:00（受付は12:45から）" },
          { date: "平日", day: "月〜金", venue: "1/4をのぞく", time: "10:00〜20:00" },
          { date: "土日祝", day: "1/11を含む", venue: "朝が早い日", time: "9:00〜21:00" },
        ]}
      />
      <p>
        〈物語〉シリーズと秘密結社holoXの展示です。最終入場は閉場の30分前。チケットの選び方とグッズ28点の価格は「<Link href="/blog/x-monogatari-holox-exhibition-goods">『X物語』展のグッズ</Link>」にまとめました。
      </p>
      <MochicoNudge title="展示で買ったグッズを、イベントごとに残す" campaign={SLUG}>
        <p>「Mochico（モチコ）」は、イベントごとにグッズを写真つきで一覧にして、持っているものをタップで記録できるアプリです。</p>
      </MochicoNudge>
      <OfficialLinks
        items={[
          { href: "https://holoxmonogatari.com/", title: "『X物語』展 公式サイト", icon: <Ticket size={18} strokeWidth={2} /> },
        ]}
      />
      <VenueBasics
        venue="渋谷BEAMギャラリー"
        checked="2027年1月1日"
        rows={[
          { label: "場所", value: "渋谷区宇田川町31-2 渋谷BEAM 4階" },
          { label: "クローク", value: "案内は見つからなかった" },
          { label: "コインロッカー", value: "案内は見つからなかった。渋谷駅の利用がおすすめ" },
          { label: "トイレ", value: "未確認。再入場できない展示では、先に駅で" },
          { label: "駐車場", value: "42台、30分300円（紹介サイト）" },
          { label: "混雑したとき", value: "1階で整理券が配られることがある" },
        ]}
      />
      <Sources
        items={[
          { href: "https://holoxmonogatari.com/", label: "『X物語 -バツモノガタリ-』公式サイト（会場・時間・入場方法、2027年1月1日確認）" },
          { href: "https://www.walkerplus.com/spot/ar0313s375937/map.html", label: "ウォーカープラス（渋谷BEAMの駐車場の紹介、2027年1月1日確認）" },
        ]}
      />
    </OshiArticleLayout>
  );
}
