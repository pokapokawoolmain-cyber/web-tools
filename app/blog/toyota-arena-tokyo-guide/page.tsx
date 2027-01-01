import Link from "next/link";
import { Train, Info } from "lucide-react";
import { getBlogPost } from "@/data/blog-posts";
import { mochicoArticleMeta } from "../_components/mochico/meta";
import { ArticleAd, Bubble, Facts, H2, MochicoNudge, OfficialLinks, OshiArticleLayout, Sources, Stats, Tldr, Toc, VenueBasics, oshiStyles as s, type TocItem } from "../_components/oshi/OshiArticle";
import { VenueRoute } from "../_components/oshi/VenueRoute";

const SLUG = "toyota-arena-tokyo-guide";
const post = getBlogPost(SLUG)!;

export const metadata = mochicoArticleMeta(post, ["TOYOTA ARENA TOKYO アクセス", "トヨタアリーナ東京 最寄り駅", "TOYOTA ARENA TOKYO ロッカー", "TOYOTA ARENA TOKYO キャパ", "トヨタアリーナ東京 ライブ", "TOYOTA ARENA TOKYO 現金", "お台場 アリーナ アクセス"]);

const TOC: TocItem[] = [
  { id: "data", label: "まずは基本データ" },
  { id: "access", label: "新宿・渋谷からはりんかい線、新橋からはゆりかもめ" },
  { id: "locker", label: "ロッカーは53台。開場の前に埋まると考える" },
  { id: "rules", label: "現金は使えない、車では行けない" },
  { id: "seat", label: "座席は1階・3階・4階" },
  { id: "live", label: "これからの公演" },
];

export default function Page() {
  return (
    <OshiArticleLayout
      post={post}
      heading={
        <>
          <mark>TOYOTA ARENA TOKYO</mark>完全ガイド：駅・ロッカー・キャッシュレス
        </>
      }
      heroLead={`お台場の新しいアリーナは、2つの駅から歩いて5分以内。迷うことは少ない会場ですが、落とし穴が2つあります。ロッカーが53台しかないことと、館内で現金が使えないこと。行く前に、荷物と支払いを決めておきましょう。`}
      stickers={["会場ガイド", "2駅から5分以内", "ロッカー53台", "館内はキャッシュレス"]}
      unofficialNote="この記事は、TOYOTA ARENA TOKYO の公式サイトと紹介記事をもとに ToolBoxJP 編集部がまとめた非公式のガイドです。会場の運営会社とは関係ありません。図は編集部が作った簡略図です。ルールや動線は公演ごとに変わるので、主催者の最新情報もあわせて確認してください（2027年1月1日時点）。"
    >
      <Tldr
        items={[
          <>ゆりかもめ<strong>青海駅から徒歩4分</strong>、りんかい線<strong>東京テレポート駅から徒歩5分</strong></>,
          <>ロッカーは<strong>3階の屋外に53台だけ</strong>。キャリーケースは駅かホテルへ</>,
          <>館内は<strong>キャッシュレスだけ</strong>。スマホの充電も忘れずに</>,
          <>駐車場はなく、館内も敷地も<strong>全面禁煙</strong></>,
        ]}
      />
      <Toc items={TOC} />
      <H2 id="data" num={1}>
        まずは基本データ
      </H2>
      <Stats
        items={[
          { num: <>約8,000<small>人</small></>, label: "ライブの収容（紹介記事の目安）" },
          { num: <>4<small>分</small></>, label: "青海駅から徒歩（244m）" },
          { num: <>53<small>台</small></>, label: "コインロッカー（3階の屋外）" },
          { num: <>10<small>か所</small></>, label: "館内の売店（3階と4階の合計）" },
        ]}
      />
      <p>住所は江東区青海1-3-1。スポーツの試合では最大約10,000人が入ります。ステージの置き方で、ライブの人数は変わります。</p>
      <H2 id="access" num={2}>
        新宿・渋谷からはりんかい線、新橋からはゆりかもめ
      </H2>
      <VenueRoute
        venue="TOYOTA ARENA TOKYO"
        place="江東区青海1-3-1"
        stops={[
          { from: "東京テレポート駅", line: "りんかい線", time: "徒歩 5分", how: "339m。新宿・渋谷方面から便利", main: true },
          { from: "青海駅", line: "ゆりかもめ", time: "徒歩 4分", how: "244m。新橋・豊洲方面から便利" },
        ]}
        note="距離と徒歩の時間は公式サイトの案内です。"
      />
      <p>来るときと別の駅から帰るのも手です。どちらの駅も歩いて5分以内なので、終演後にスマホで混み具合を見てから選べます。</p>
      <H2 id="locker" num={3}>
        ロッカーは53台。開場の前に埋まると考える
      </H2>
      <div className={s.tableWrap} role="region" aria-label="3階屋外のコインロッカー" tabIndex={0}>
        <table className={`${s.table} ${s.tableFit}`}>
          <thead>
            <tr>
              <th scope="col">大きさ</th>
              <th scope="col">料金</th>
              <th scope="col">台数</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">小</th>
              <td>500円</td>
              <td>23台</td>
            </tr>
            <tr>
              <th scope="row">大A</th>
              <td>800円</td>
              <td>22台</td>
            </tr>
            <tr>
              <th scope="row">大B</th>
              <td>1,000円</td>
              <td>8台</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className={s.tableNote}>出典：TOYOTA ARENA TOKYO 公式サイト（2027年1月1日確認）。</p>
      <p>約8,000人の公演に対して53台。使えたら運がいい、くらいに考えておきましょう。キャリーケースは、乗り換えの駅か宿泊先に預けてから。</p>
      <ArticleAd />
      <H2 id="rules" num={4}>
        現金は使えない、車では行けない
      </H2>
      <Facts
        items={[
          { label: "支払い", children: <>館内はキャッシュレスだけです（一部に例外あり）。カード、電子マネー、コード決済の用意を</> },
          { label: "売店", children: <>3階と4階に、合わせて10か所</> },
          { label: "車", children: <>一般の来場者用の駐車場はありません</> },
          { label: "たばこ", children: <>全面禁煙</> },
        ]}
      />
      <Bubble>電子チケットも支払いもスマホだと、電池の減りが早いよ。モバイルバッテリーと、予備のカードを1枚持っておこう。</Bubble>
      <H2 id="seat" num={5}>
        座席は1階・3階・4階
      </H2>
      <ul>
        <li><strong>1階</strong>：アリーナ。床が平らな席では、前の人の高さに左右されます。</li>
        <li><strong>3階・4階</strong>：スタンド。ロッカーと売店も、このフロアの近くです。</li>
      </ul>
      <p>数万人が入るドームより小さな会場です。それでも4階から表情まで見たい人には、8倍くらいの双眼鏡が役に立ちます。</p>
      <H2 id="live" num={6}>
        これからの公演
      </H2>
      <ul>
        <li>
          <strong>EVAN FAN LIVE「EVERLASTING」1/21(木)・22(金)</strong>：1/21は開演19:30、1/22は開演17:00。グッズは「<Link href="/blog/evan-everlasting-tokyo-goods">EVAN FAN LIVEのグッズ</Link>」へ。
        </li>
      </ul>
      <MochicoNudge title="アリーナで買ったグッズを、公演ごとに残す" campaign={SLUG}>
        <p>「Mochico（モチコ）」は、ライブごとにグッズを写真つきで一覧にして、持っているものをタップで記録できるアプリです。</p>
      </MochicoNudge>
      <OfficialLinks
        items={[
          { href: "https://www.toyota-arena-tokyo.jp/access/", title: "アクセス（公式）", icon: <Train size={18} strokeWidth={2} /> },
          { href: "https://www.toyota-arena-tokyo.jp/faq/", title: "よくある質問（公式）", icon: <Info size={18} strokeWidth={2} /> },
        ]}
      />
      <VenueBasics
        venue="TOYOTA ARENA TOKYO"
        checked="2027年1月1日"
        rows={[
          { label: "収容", value: "スポーツは最大約10,000人。ライブは約8,000人が目安（紹介記事）" },
          { label: "クローク", value: "公式に記載なし" },
          { label: "コインロッカー", value: "3階の屋外に53台。500円・800円・1,000円" },
          { label: "トイレ", value: "数は未確認" },
          { label: "コンビニ", value: "公式に記載なし。売店は3階・4階に合わせて10か所" },
          { label: "持ち込み", value: "公演ごとに主催者の案内を確認" },
          { label: "物販（次の公演）", value: "EVANは、会場販売の案内がまだない（1/1時点）" },
        ]}
        binoculars={[
          { area: "アリーナ前方", view: "ステージが近い。前の人の高さに左右される", mag: "肉眼〜4倍" },
          { area: "アリーナ後方・3階", view: "全身がよく見える", mag: "4〜8倍" },
          { area: "4階", view: "全体を見渡せる。表情は見えにくい", mag: "8〜10倍" },
        ]}
      />
      <Sources
        items={[
          { href: "https://www.toyota-arena-tokyo.jp/access/", label: "TOYOTA ARENA TOKYO「アクセス」（駅・距離・駐車場、2027年1月1日確認）" },
          { href: "https://www.toyota-arena-tokyo.jp/faq/", label: "TOYOTA ARENA TOKYO「よくある質問」（ロッカー・支払い・喫煙、2027年1月1日確認）" },
          { href: "https://www.toyota-arena-tokyo.jp/about-the-arena/main-arena/guide/", label: "TOYOTA ARENA TOKYO「メインアリーナ」（フロア・売店、2027年1月1日確認）" },
          { href: "https://ticket.co.jp/entx/?p=9968", label: "チケット流通センターの紹介記事（収容人数の目安、2027年1月1日確認）" },
        ]}
      />
    </OshiArticleLayout>
  );
}
