import Link from "next/link";
import { ShoppingBag, Train, Info } from "lucide-react";
import { getBlogPost } from "@/data/blog-posts";
import { mochicoArticleMeta } from "../_components/mochico/meta";
import { ArticleAd, Bubble, Checklist, Facts, H2, MochicoNudge, OfficialLinks, OshiArticleLayout, Sources, Stats, Tldr, Toc, VenueBasics, oshiStyles as s, type TocItem } from "../_components/oshi/OshiArticle";
import { VenueRoute } from "../_components/oshi/VenueRoute";

const SLUG = "yamato-house-premist-dome-guide";
const post = getBlogPost(SLUG)!;

export const metadata = mochicoArticleMeta(post, ["プレミストドーム アクセス", "札幌ドーム 福住駅 徒歩", "プレミストドーム ロッカー", "プレミストドーム シャトルバス", "札幌ドーム ライブ 冬 服装", "プレミストドーム 持ち込み", "大和ハウス プレミストドーム ガイド"]);

const TOC: TocItem[] = [
  { id: "data", label: "まずは基本データ" },
  { id: "access", label: "福住駅から歩く？ シャトルバスに乗る？" },
  { id: "locker", label: "ロッカーは「使えないかも」で考える" },
  { id: "rules", label: "持ち込めないもの・たばこ・再入場" },
  { id: "wear", label: "外は氷点下、中は20℃。冬の服装" },
  { id: "live", label: "これからの公演" },
];

export default function Page() {
  return (
    <OshiArticleLayout
      post={post}
      heading={
        <>
          <mark>大和ハウス プレミストドーム</mark>完全ガイド：福住駅・シャトルバス・冬の荷物
        </>
      }
      heroLead={`雪の道を歩いて、館内は20℃。札幌のドームは、外と中の温度差がいちばんの相手です。駅からの10分、1月のシャトルバス、使えないかもしれないロッカー。冬の遠征で困りやすい順にまとめました。`}
      stickers={["会場ガイド", "福住駅 徒歩約10分", "ロッカーは要確認", "館内は約20℃"]}
      unofficialNote="この記事は、大和ハウス プレミストドームの公式サイトをもとに ToolBoxJP 編集部がまとめた非公式のガイドです。会場の運営会社とは関係ありません。図は編集部が作った簡略図です。ルールや動線は公演ごとに変わるので、主催者の最新情報もあわせて確認してください（2027年1月1日時点）。"
    >
      <Tldr
        items={[
          <>最寄りは地下鉄東豊線の<strong>福住駅3番出口</strong>。徒歩約10分で、さっぽろ駅からは地下鉄で約13分</>,
          <>1/10・11は<strong>真駒内駅と南郷18丁目駅からシャトルバス</strong>も。大人500円、予約なし</>,
          <>ロッカーは<strong>公演によって使えない</strong>。大きな荷物は駅かホテルへ</>,
          <>館内にATMはなく、コンサートは<strong>再入場できない</strong>。現金と飲みものは先に</>,
        ]}
      />
      <Toc items={TOC} />
      <H2 id="data" num={1}>
        まずは基本データ
      </H2>
      <Stats
        items={[
          { num: <>53,820<small>人</small></>, label: "最大収容（固定席は41,566席）" },
          { num: <>10<small>分</small></>, label: "福住駅3番出口から徒歩（約）" },
          { num: <>20<small>℃</small></>, label: "冬の館内の温度（めやす）" },
          { num: <>2001<small>年</small></>, label: "開業" },
        ]}
      />
      <p>住所は札幌市豊平区羊ケ丘1。2001年に「札幌ドーム」として開業した屋内のドームです。地元の案内や地図では、いまも札幌ドームの名前で書かれていることがあります。</p>
      <H2 id="access" num={2}>
        福住駅から歩く？ シャトルバスに乗る？
      </H2>
      <VenueRoute
        venue="大和ハウス プレミストドーム"
        place="札幌市豊平区羊ケ丘1"
        stops={[
          { from: "福住駅", line: "地下鉄東豊線", time: "徒歩 約10分", how: "3番出口から", main: true },
          { from: "南郷18丁目駅", line: "地下鉄東西線", time: "シャトルバス 約15分", how: "公演日だけの運行" },
          { from: "真駒内駅", line: "地下鉄南北線", time: "シャトルバス 約25分", how: "公演日だけの運行" },
          { from: "新千歳空港", time: "バス 約45分", how: "道路の状況で変わる" },
        ]}
        note="徒歩とバスの時間は公式サイトの目安です。"
      />
      <div className={s.tableWrap} role="region" aria-label="2027年1月10日・11日のシャトルバス" tabIndex={0}>
        <table className={`${s.table} ${s.tableFit}`}>
          <thead>
            <tr>
              <th scope="col">乗り場</th>
              <th scope="col">所要時間</th>
              <th scope="col">行きの運行</th>
              <th scope="col">料金</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">真駒内駅</th>
              <td>約25分</td>
              <td>13:00〜15:00発</td>
              <td>大人500円・子ども250円</td>
            </tr>
            <tr>
              <th scope="row">南郷18丁目駅</th>
              <td>約15分</td>
              <td>13:00〜15:30発</td>
              <td>大人500円・子ども250円</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className={s.tableNote}>出典：公式サイトのお知らせ（2027年1月1日確認）。帰りは順次発車します。予約はできず、混雑すると乗れない場合があります。</p>
      <p>
        帰りは<strong>規制退場</strong>で、席の場所ごとに順番に出ます。福住駅に人が集まるので、地下鉄の最終や飛行機に間に合わせたい人は、時間に余裕のある便を選んでおきましょう。
      </p>
      <Bubble>福住駅までの道は、冬は凍っていることがあるよ。推しのためにもすべらない靴で。ヒールは、かばんに入れていくのも手だね。</Bubble>
      <H2 id="locker" num={3}>
        ロッカーは「使えないかも」で考える
      </H2>
      <Facts
        items={[
          { label: "場所", children: <>1階コンコース5か所と、北ゲート3の横、エレベーターの横</> },
          { label: "使えない日", children: <>イベントによって使えません。Snow Manの公演では、すべて使えないと案内されました</> },
          { label: "おすすめ", children: <>キャリーケースは、札幌駅のロッカーか宿泊先のホテルへ。福住駅に着く前に手ぶらになるのが安全です</> },
          { label: "現金", children: <>館内にATMはありません。地下鉄に乗る前におろしておきましょう</> },
        ]}
      />
      <ArticleAd />
      <H2 id="rules" num={4}>
        持ち込めないもの・たばこ・再入場
      </H2>
      <ul>
        <li>ビン、缶、凍らせたペットボトル、750mlを超えるペットボトル、弁当、クーラーボックスは持ち込めません。</li>
        <li>コンサートでは、一度出ると再入場できません。</li>
        <li>敷地の中は禁煙です。館内に喫煙室があります。</li>
      </ul>
      <H2 id="wear" num={5}>
        外は氷点下、中は20℃。冬の服装
      </H2>
      <p>館内は冬でも20℃くらい。厚いコートを着たままだと暑く、脱ぐと座席の足元がふさがります。</p>
      <Checklist
        title="冬の札幌に持っていくもの"
        icon={<ShoppingBag size={18} strokeWidth={2} />}
        items={[
          { must: true, text: "すべりにくい靴", why: "駅から約10分歩く" },
          { must: true, text: "小さくたためる上着", why: "館内は約20℃" },
          { text: "上着を入れる大きめの袋", why: "座席の下にまとめる" },
          { text: "手袋とカイロ", why: "バスや入場の列で待つ時間に" },
          { text: "ふたができる小さめのペットボトル", why: "750mlまで" },
        ]}
      />
      <H2 id="live" num={6}>
        これからの公演
      </H2>
      <ul>
        <li>
          <strong>Bruno Mars「The Romantic Tour」1/10(日)・11(月祝)</strong>：開場14:00・開演16:00。グッズの先行販売は10:30〜13:00です。価格は「<Link href="/blog/bruno-mars-romantic-tour-2027-goods">Bruno Mars 日本ドームツアーのグッズ</Link>」へ。
        </li>
      </ul>
      <p>先行販売で買ったグッズを持ったまま、開場までの時間を過ごすことになります。ロッカーが使えない日もあるので、買う量は持てる分までにしておきましょう。</p>
      <MochicoNudge title="遠征で買ったグッズを、残しておく" campaign={SLUG}>
        <p>「Mochico（モチコ）」は、ライブごとにグッズを写真つきで一覧にして、持っているものをタップで記録できるアプリです。</p>
      </MochicoNudge>
      <OfficialLinks
        items={[
          { href: "https://www.sapporo-dome.co.jp/access/", title: "アクセス（公式）", icon: <Train size={18} strokeWidth={2} /> },
          { href: "https://www.sapporo-dome.co.jp/rule/qa/", title: "よくある質問（公式）", icon: <Info size={18} strokeWidth={2} /> },
        ]}
      />
      <VenueBasics
        venue="大和ハウス プレミストドーム"
        checked="2027年1月1日"
        rows={[
          { label: "収容", value: "最大53,820人。固定席は41,566席" },
          { label: "クローク", value: "公式に記載なし" },
          { label: "コインロッカー", value: "1階コンコース5か所、北ゲート3の横、エレベーターの横。イベントによって使えない" },
          { label: "トイレ", value: "数や場所は未確認。入場の直後に近い場所を確かめておくと安心" },
          { label: "コンビニ", value: "公式に記載なし。館内にATMはない" },
          { label: "持ち込み", value: "ビン・缶、凍らせたペットボトル、750mlを超えるペットボトル、弁当、クーラーボックスは不可" },
          { label: "物販（次の公演）", value: "Bruno Marsは10:30〜13:00に先行販売、開場後に再開" },
        ]}
        binoculars={[
          { area: "アリーナ前方", view: "ステージが近い。前の人の高さに左右される", mag: "肉眼〜4倍" },
          { area: "アリーナ後方・スタンド前方", view: "表情は見えにくい。モニターと併用", mag: "8倍" },
          { area: "スタンド後方", view: "人の形は分かるが、表情は見えない", mag: "10〜12倍（防振があると安心）" },
        ]}
      />
      <Sources
        items={[
          { href: "https://www.sapporo-dome.co.jp/access/", label: "大和ハウス プレミストドーム「アクセス」（福住駅・空港バス、2027年1月1日確認）" },
          { href: "https://www.sapporo-dome.co.jp/access/subway/", label: "大和ハウス プレミストドーム「地下鉄」（出口・徒歩・所要時間、2027年1月1日確認）" },
          { href: "https://www.sapporo-dome.co.jp/rule/qa/", label: "大和ハウス プレミストドーム「よくある質問」（ロッカー・持ち込み・温度・ATM、2027年1月1日確認）" },
          { href: "https://www.sapporo-dome.co.jp/dome/", label: "大和ハウス プレミストドーム「施設の概要」（収容・開業、2027年1月1日確認）" },
          { href: "https://www.sapporo-dome.co.jp/information/2026/12/21/28099/", label: "1月10日・11日のシャトルバスの案内（2027年1月1日確認）" },
          { href: "https://www.sapporo-dome.co.jp/information/2026/10/28/26940/", label: "コンサート開催時のロッカーの案内（2027年1月1日確認）" },
        ]}
      />
    </OshiArticleLayout>
  );
}
