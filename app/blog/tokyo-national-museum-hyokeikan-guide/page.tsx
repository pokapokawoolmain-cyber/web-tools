import Link from "next/link";
import { Ticket, Train } from "lucide-react";
import { getBlogPost } from "@/data/blog-posts";
import { mochicoArticleMeta } from "../_components/mochico/meta";
import { ArticleAd, Bubble, Facts, H2, MochicoNudge, OfficialLinks, OshiArticleLayout, Sources, Timeline, Tldr, Toc, VenueBasics, type TocItem } from "../_components/oshi/OshiArticle";
import { VenueRoute } from "../_components/oshi/VenueRoute";

const SLUG = "tokyo-national-museum-hyokeikan-guide";
const post = getBlogPost(SLUG)!;

export const metadata = mochicoArticleMeta(post, ["表慶館 アクセス", "東京国立博物館 表慶館 行き方", "東京国立博物館 ロッカー", "表慶館 トイレ エレベーター", "FF40周年記念展 アクセス", "東京国立博物館 鶯谷駅", "表慶館 所要時間"]);

const TOC: TocItem[] = [
  { id: "access", label: "上野駅から歩くか、鶯谷駅から歩くか" },
  { id: "building", label: "階段の先に、丸い天井" },
  { id: "day", label: "FF40周年記念展の日のまわり方" },
  { id: "more", label: "せっかくの上野、もう1か所行くなら" },
];

export default function Page() {
  return (
    <OshiArticleLayout
      post={post}
      heading={
        <>
          <mark>東京国立博物館 表慶館</mark>の行き方と、当日のまわり方
        </>
      }
      heroLead={`1909年に開館した、緑の丸屋根の洋館。表慶館は建物そのものが重要文化財です。そこにいま、ファイナルファンタジーの世界がやってきます。駅からの道と、広い敷地で迷わないまわり方をまとめました。`}
      stickers={["会場ガイド", "上野駅 徒歩10分", "1909年の洋館", "駐車場なし"]}
      unofficialNote="この記事は、東京国立博物館の公式サイトと展覧会の公式サイトをもとに ToolBoxJP 編集部がまとめた非公式のガイドです。東京国立博物館とは関係ありません。図は編集部が作った簡略図です（2027年1月1日時点）。"
    >
      <Tldr
        items={[
          <>JR<strong>上野駅公園口</strong>か<strong>鶯谷駅南口</strong>から徒歩10分。入口は<strong>正門</strong></>,
          <>エレベーターとトイレは<strong>2階</strong>。入口は階段とスロープ</>,
          <>駐車場はなし。大きな荷物は<strong>上野駅で預けて</strong>から</>,
        ]}
      />
      <Toc items={TOC} />
      <H2 id="access" num={1}>
        上野駅から歩くか、鶯谷駅から歩くか
      </H2>
      <VenueRoute
        venue="東京国立博物館 正門"
        place="台東区・上野公園の中。表慶館は正門を入った先"
        stops={[
          { from: "上野駅 公園口", line: "JR", time: "徒歩 10分", how: "上野公園を通る", main: true },
          { from: "鶯谷駅 南口", line: "JR", time: "徒歩 10分", how: "人混みを避けたい日に" },
          { from: "上野駅・根津駅", line: "東京メトロ", time: "徒歩 15分", how: "公園を目指して歩く" },
          { from: "京成上野駅", line: "京成線", time: "徒歩 15分", how: "成田空港から来る人に" },
        ]}
        note="徒歩の時間は公式サイトの案内です。"
      />
      <p>土日の上野公園は、動物園や美術館に向かう人で混みます。時間指定のチケットを持っている日は、鶯谷駅から歩くと落ち着いて向かえます。</p>
      <H2 id="building" num={2}>
        階段の先に、丸い天井
      </H2>
      <Facts
        items={[
          { label: "建物", children: <>1909年に開館。建築家の片山東熊が設計した、重要文化財の洋館です</> },
          { label: "入口", children: <>階段とスロープがあります</> },
          { label: "トイレ・エレベーター", children: <>2階に案内があります</> },
          { label: "ロッカー", children: <>確認したページに、表慶館のロッカーの案内はありませんでした。大きな荷物は上野駅へ</> },
          { label: "駐車場", children: <>ありません</> },
        ]}
      />
      <Bubble>古い洋館だから、床も階段も100年選手。歩きやすい靴だと、作品を見上げる余裕ができるよ。</Bubble>
      <ArticleAd />
      <H2 id="day" num={3}>
        FF40周年記念展の日のまわり方
      </H2>
      <Timeline
        items={[
          { date: "駅で", text: <>荷物を預けて、チケットの時間を確認</> },
          { date: "正門から表慶館へ", text: <>入館できるのは閉館の30分前まで</> },
          { date: "展示を見る", text: <>気になるグッズをメモしておく</> },
          { date: "平成館前の広場へ", text: <>グッズ売り場に入ると、展示には戻れない</>, hot: true },
        ]}
      />
      <Facts
        items={[
          { label: "会期", children: <>1/8(金)〜4/4(日)。9:30〜17:00、金・土曜と1/10・3/21は20:00まで</> },
          { label: "休み", children: <>月曜日と、1/12(火)・3/23(火)。1/11・2/22・3/22・3/29の月曜は開館</> },
        ]}
      />
      <p>
        グッズは1回の入館につき会計1回。先に展示を見る理由と価格は「<Link href="/blog/ff40th-exhibition-tokyo-goods">FF40周年記念展のグッズ</Link>」で確かめてください。
      </p>
      <H2 id="more" num={4}>
        せっかくの上野、もう1か所行くなら
      </H2>
      <p>
        東京国立博物館の特別展のチケットがあれば、同じ日に限り、コレクション展も無料で見られます。FF展の特別コレクションの元になった浮世絵や埴輪が好きな人は、展覧会の案内で対象かどうかを確かめてみてください。
      </p>
      <p>
        2/16からは、上野広小路の<Link href="/blog/matsuzakaya-ueno-event-hall-guide">松坂屋上野店</Link>で<Link href="/blog/twisted-wonderland-exhibition-ueno-goods">ツイステッドワンダーランド展</Link>も始まります。どちらも時間が決まっているので、同じ日に回るなら3時間は空けておきましょう（編集部の目安です）。
      </p>
      <MochicoNudge title="展覧会のグッズを、イベントごとに残す" campaign={SLUG}>
        <p>「Mochico（モチコ）」は、イベントごとにグッズを写真つきで一覧にして、持っているものをタップで記録できるアプリです。</p>
      </MochicoNudge>
      <OfficialLinks
        items={[
          { href: "https://www.tnm.jp/modules/r_free_page/index.php?id=113&lang=ja", title: "アクセス（公式）", icon: <Train size={18} strokeWidth={2} /> },
          { href: "https://www.jp.square-enix.com/ff40th/exhibition/", title: "FF40周年記念展 公式サイト", icon: <Ticket size={18} strokeWidth={2} /> },
        ]}
      />
      <VenueBasics
        venue="東京国立博物館 表慶館"
        checked="2027年1月1日"
        rows={[
          { label: "場所", value: "上野公園の中。正門から入る" },
          { label: "クローク", value: "確認したページに記載なし" },
          { label: "コインロッカー", value: "確認したページに記載なし。上野駅の利用がおすすめ" },
          { label: "トイレ", value: "2階に案内あり" },
          { label: "エレベーター", value: "2階に案内あり。入口は階段とスロープ" },
          { label: "駐車場", value: "なし" },
          { label: "再入館", value: "当日の再入館はできる。特別展は、展覧会ごとの案内を確認" },
        ]}
      />
      <Sources
        items={[
          { href: "https://www.tnm.jp/modules/r_free_page/index.php?id=113&lang=ja", label: "東京国立博物館「アクセス」（駅・徒歩・駐車場、2027年1月1日確認）" },
          { href: "https://www.tnm.jp/modules/r_free_page/index.php?id=156&lang=ja", label: "東京国立博物館「来館の案内」（再入館・チケット、2027年1月1日確認）" },
          { href: "https://www.tnm.jp/modules/r_free_page/index.php?id=117&lang=ja", label: "東京国立博物館「表慶館」（建物・入口・設備、2027年1月1日確認）" },
          { href: "https://www.jp.square-enix.com/ff40th/exhibition/", label: "FF40周年記念展 公式サイト（会期・時間・休館日、2027年1月1日確認）" },
        ]}
      />
    </OshiArticleLayout>
  );
}
