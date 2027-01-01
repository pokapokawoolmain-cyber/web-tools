import Link from "next/link";
import { ShoppingBag, Train, Info } from "lucide-react";
import { getBlogPost } from "@/data/blog-posts";
import { mochicoArticleMeta } from "../_components/mochico/meta";
import { ArticleAd, Bubble, Checklist, Facts, H2, MochicoNudge, OfficialLinks, OshiArticleLayout, Sources, Stats, Tldr, Toc, VenueBasics, type TocItem } from "../_components/oshi/OshiArticle";
import { VenueRoute } from "../_components/oshi/VenueRoute";

const SLUG = "belluna-dome-guide";
const post = getBlogPost(SLUG)!;

export const metadata = mochicoArticleMeta(post, ["ベルーナドーム アクセス", "ベルーナドーム 寒い", "ベルーナドーム 冬 ライブ 服装", "ベルーナドーム ロッカー", "ベルーナドーム 帰り 混雑", "西武球場前駅 ライブ", "ベルーナドーム 2027 ライブ"]);

const TOC: TocItem[] = [
  { id: "data", label: "まずは基本データ" },
  { id: "access", label: "池袋からも新宿からも、ゴールは同じ駅" },
  { id: "cold", label: "冬のベルーナは、屋外フェスのつもりで" },
  { id: "locker", label: "荷物と現金は、電車に乗る前に" },
  { id: "live", label: "これからの公演" },
];

export default function Page() {
  return (
    <OshiArticleLayout
      post={post}
      heading={
        <>
          <mark>ベルーナドーム</mark>完全ガイド：西武球場前駅・冬の寒さ・帰り方
        </>
      }
      heroLead={`屋根はある。でも、壁がない。狭山の森に囲まれたこのドームは、冬の夜の空気がそのまま客席に入ってきます。1月と3月にここでライブを見る人へ。行き方の次に大事な、寒さの話まで書きました。`}
      stickers={["会場ガイド", "西武球場前駅", "冬は屋外と同じ服で", "ドーム内ロッカーなし"]}
      unofficialNote="この記事は、ベルーナドームと西武ライオンズの公式サイト、紹介記事をもとに ToolBoxJP 編集部がまとめた非公式のガイドです。会場の運営会社とは関係ありません。図は編集部が作った簡略図です。ルールや動線は公演ごとに変わるので、主催者の最新情報もあわせて確認してください（2027年1月1日時点）。"
    >
      <Tldr
        items={[
          <>最寄りは<strong>西武球場前駅</strong>。徒歩約5分と紹介されている、改札を出ればすぐのドーム</>,
          <>壁がなく<strong>外の空気が入る</strong>。1〜3月の公演は、屋外のつもりで着込む</>,
          <><strong>ドームの中にロッカーもATMもない</strong>。荷物と現金は、乗り換えの駅で済ませる</>,
          <>帰りは駅が混む。紹介記事には<strong>小手指駅へバスで出る</strong>方法も</>,
        ]}
      />
      <Toc items={TOC} />
      <H2 id="data" num={1}>
        まずは基本データ
      </H2>
      <Stats
        items={[
          { num: <>約40,000<small>人</small></>, label: "コンサートの最大収容" },
          { num: <>64.5<small>m</small></>, label: "天井の高さ" },
          { num: <>5<small>分</small></>, label: "西武球場前駅から徒歩（約・紹介記事）" },
          { num: <>0<small>か所</small></>, label: "ドーム内のコインロッカー" },
        ]}
      />
      <p>埼玉県所沢市にある、埼玉西武ライオンズの本拠地です。「西武ドーム」の名前で覚えている人も多い会場。屋根と客席の間が開いていて、横から風が通ります。</p>
      <H2 id="access" num={2}>
        池袋からも新宿からも、ゴールは同じ駅
      </H2>
      <VenueRoute
        venue="ベルーナドーム"
        place="埼玉県所沢市・西武球場前駅のそば"
        stops={[
          { from: "西武球場前駅", line: "西武線", time: "徒歩 約5分", how: "最寄り駅", main: true },
          { from: "池袋方面", line: "西武池袋線", time: "西武球場前駅へ", how: "直通か乗り換えかは、公演日の時刻表で確認" },
          { from: "西武新宿方面", line: "西武新宿線", time: "西武球場前駅へ", how: "途中の駅で乗り換え" },
          { from: "国分寺方面", line: "多摩湖線・山口線", time: "西武球場前駅へ", how: "2つの路線を乗り継ぐ" },
        ]}
        note="徒歩の時間は紹介記事の目安です。"
      />
      <p>臨時の電車が出るかどうかは、公演ごとに違います。行く日が決まったら、西武鉄道の案内で確かめてください。車は、大きなイベントの日に駐車場と周りの道が混み合います。</p>
      <h3>帰りは、終演の前に決めておく</h3>
      <p>
        駅が近いぶん、終演後は一つの駅に人が集まります。急がないなら、席でゆっくり余韻にひたってから出るのも一つ。ローチケの記事では、バスで小手指駅に出る方法も紹介されています。
      </p>
      <H2 id="cold" num={3}>
        冬のベルーナは、屋外フェスのつもりで
      </H2>
      <Checklist
        title="1〜3月の公演に持っていくもの"
        icon={<ShoppingBag size={18} strokeWidth={2} />}
        items={[
          { must: true, text: "厚手の上着", why: "壁がなく、外の空気が入る" },
          { must: true, text: "手袋とネックウォーマー", why: "ペンライトを持つ手が冷える" },
          { must: true, text: "カイロ", why: "背中と足先にもあると安心" },
          { text: "座席に敷くクッション", why: "座面からの冷えを防ぐ" },
          { text: "ひざかけ", why: "1月のBruno Mars公演では、来場者に特製ブランケットが配られる（一部の席は対象外）" },
        ]}
      />
      <Bubble>推しのTシャツは、上着の中に着るか、上着の上から着られる大きめサイズにするか。冬のベルーナは、グッズのサイズ選びから始まっているよ。</Bubble>
      <ArticleAd />
      <H2 id="locker" num={4}>
        荷物と現金は、電車に乗る前に
      </H2>
      <Facts
        items={[
          { label: "ロッカー", children: <>ドームの中にはなく、公式は西武鉄道の駅のロッカーを案内しています。数に限りがあるので、池袋や新宿、ホテルに預けるほうが確実です</> },
          { label: "ATM", children: <>ありません</> },
          { label: "持ち込み", children: <>コンサートのルールは主催者ごとに違います。公演の案内で確かめてください</> },
        ]}
      />
      <H2 id="live" num={5}>
        これからの公演
      </H2>
      <ul>
        <li>
          <strong>Bruno Mars「The Romantic Tour」1/15(金)・16(土)</strong>：1/15は開場15:30・開演17:30、1/16は開場15:00・開演17:00。価格と売り場の時間は「<Link href="/blog/bruno-mars-romantic-tour-2027-goods">Bruno Mars 日本ドームツアーのグッズ</Link>」へ。
        </li>
        <li>
          <strong>BE:FIRST 3/6(土)・7(日)</strong>：グッズは「<Link href="/blog/befirst-dome-tour-2027-goods">BE:FIRST ドームツアーのグッズ</Link>」へ。
        </li>
      </ul>
      <MochicoNudge title="ドームで買ったグッズを、公演ごとに残す" campaign={SLUG}>
        <p>「Mochico（モチコ）」は、ライブごとにグッズを写真つきで一覧にして、持っているものをタップで記録できるアプリです。</p>
      </MochicoNudge>
      <OfficialLinks
        items={[
          { href: "https://www.seibulions.jp/stadium/access/", title: "アクセス（公式）", icon: <Train size={18} strokeWidth={2} /> },
          { href: "https://bellunadome.seibulions.co.jp/faq/", title: "よくある質問（公式）", icon: <Info size={18} strokeWidth={2} /> },
        ]}
      />
      <VenueBasics
        venue="ベルーナドーム"
        checked="2027年1月1日"
        rows={[
          { label: "収容", value: "コンサートは最大約40,000人" },
          { label: "クローク", value: "公式に記載なし" },
          { label: "コインロッカー", value: "ドームの中にはない。西武鉄道の駅のロッカーを利用" },
          { label: "トイレ", value: "数や場所は未確認" },
          { label: "コンビニ", value: "公式に記載なし。ATMもない" },
          { label: "持ち込み", value: "公演ごとに主催者の案内を確認" },
          { label: "物販（次の公演）", value: "Bruno Marsは1/15が12:00から、1/16が11:30から" },
        ]}
        binoculars={[
          { area: "アリーナ前方", view: "ステージが近い。前の人の高さに左右される", mag: "肉眼〜4倍" },
          { area: "アリーナ後方・スタンド前方", view: "表情は見えにくい。モニターと併用", mag: "8倍" },
          { area: "スタンド後方", view: "人の形は分かるが、表情は見えない", mag: "10〜12倍（防振があると安心）" },
        ]}
      />
      <Sources
        items={[
          { href: "https://bellunadome.seibulions.co.jp/faq/", label: "ベルーナドーム「よくある質問」（ロッカー・ATM、2027年1月1日確認）" },
          { href: "https://bellunadome.seibulions.co.jp/business/services/rent/", label: "ベルーナドーム「施設の貸し出し」（収容・天井の高さ、2027年1月1日確認）" },
          { href: "https://www.seibulions.jp/stadium/access/", label: "埼玉西武ライオンズ「アクセス」（路線・駐車場、2027年1月1日確認）" },
          { href: "https://sports.yahoo.co.jp/official/detail/2024040100054-spnaviow", label: "スポーツナビ（寒さ対策の紹介記事、2027年1月1日確認）" },
          { href: "https://tour.l-tike.com/contents/media/article_belluna_dome.html", label: "ローチケの紹介記事（徒歩の時間・帰りの混雑・小手指駅へのバス、2027年1月1日確認）" },
        ]}
      />
    </OshiArticleLayout>
  );
}
