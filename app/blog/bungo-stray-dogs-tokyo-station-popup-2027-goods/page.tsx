import Link from "next/link";
import { ShoppingBag, Store } from "lucide-react";
import { getBlogPost } from "@/data/blog-posts";
import { mochicoArticleMeta } from "../_components/mochico/meta";
import { ArticleAd, Bubble, Checklist, Facts, H2, MochicoNudge, OfficialLinks, OshiArticleLayout, Sources, Timeline, Tldr, Toc, oshiStyles as s, type TocItem } from "../_components/oshi/OshiArticle";
import { GoodsBudget } from "../_components/oshi/LiveWidgets";
import { Course, DontMiss, HeroNumbers, ListCta, PriceTable, SumRows, priceOf, sumItems } from "../_components/oshi/GoodsFeature";
import { LIVE_LISTS } from "../_components/oshi/live-lists";

const SLUG = "bungo-stray-dogs-tokyo-station-popup-2027-goods";
const post = getBlogPost(SLUG)!;
const list = LIVE_LISTS.bungo;
const items = list.items;
const TOTAL = sumItems(items);
const p = (name: string) => priceOf(items, name);

export const metadata = mochicoArticleMeta(post, ["文豪ストレイドッグス 東京駅 ポップアップ", "文スト 黒の時代 POP UP SHOP", "文スト 黒の時代 グッズ 2027", "文スト 東京駅 整理券", "文スト POP UP 特典", "織田作之助 グッズ", "いちばんプラザ 文スト"]);

const TOC: TocItem[] = [
  { id: "day", label: "推しで選ぶ、行く日" },
  { id: "entry", label: "最初の3日間、朝だけ整理券" },
  { id: "price", label: "全27点の価格表" },
  { id: "course", label: "3,300円と8,800円、ちょうどよく届く組み合わせ" },
  { id: "online", label: "東京駅に行けない人の通販" },
];

export default function Page() {
  return (
    <OshiArticleLayout
      post={post}
      theme="bungo"
      heading={
        <>
          文スト「黒の時代篇」<mark style={{ whiteSpace: "nowrap" }}>グッズ27点</mark>と、特典が替わる日
        </>
      }
      heroLead={`あの酒場の3人に、東京駅の地下で会える2週間。1月8日から21日まで、いちばんプラザに出張POP UP SHOPが開きます。特典のステッカーは、前半が芥川・安吾・鴎外、後半が太宰・織田。推しで行く日が決まります。`}
      stickers={["1/8(金)〜1/21(木)", "東京駅一番街 B1", "特典は1/15に交代", "全27点・通販あり"]}
      heroExtra={
        <HeroNumbers
          count={items.length}
          total={TOTAL}
          totalNote="ランダムの8点も、1つずつ買ったときの計算です"
          days={[
            { label: "整理券の抽選締切まで", at: "2027-01-03T23:59:00+09:00", dateLabel: "1/3(日) 23:59" },
            { label: "開幕まで", at: "2027-01-08T10:00:00+09:00", dateLabel: "1/8(金) 10:00" },
            { label: "特典が太宰・織田に替わるまで", at: "2027-01-15T10:00:00+09:00", dateLabel: "1/15(金)" },
            { label: "閉幕まで", at: "2027-01-21T18:00:00+09:00", dateLabel: "1/21(木) 18:00" },
          ]}
        />
      }
      unofficialNote="この記事は、マリモクラフトのイベントページとプレスリリースをもとに ToolBoxJP 編集部がまとめた非公式のガイドです。作品の権利者、主催者とは関係ありません（2027年1月1日、開幕前の時点）。"
    >
      {list.listUrl && (
        <ListCta href={list.listUrl} campaign={SLUG} placement="intro" title="乾杯の前に、買うものを決めよう" button="27点のリストを開く">
          「欲しい」を押すだけで合計がわかります。3,300円と8,800円、特典の区切りも入店前に確かめられます。
        </ListCta>
      )}
      <Tldr
        items={[
          <>1/8〜10の<strong>10:00〜13:00だけ整理券制</strong>。抽選は<strong>1/3(日)23:59まで</strong>、残りは1/5(火)10:00から先着</>,
          <>特典は3,300円以上でステッカー、8,800円以上でアクリルスタンドも。<strong>1会計で1点</strong></>,
          <>ステッカーは<strong>1/15(金)に絵柄が交代</strong>。太宰と織田は後半</>,
          <>各3点まで。通販は<strong>1/8 10:00〜1/21 23:59</strong></>,
        ]}
      />
      <Toc items={TOC} />
      <H2 id="day" num={1}>
        推しで選ぶ、行く日
      </H2>
      <div className={s.tableWrap} role="region" aria-label="購入特典のホログラムステッカー" tabIndex={0}>
        <table className={`${s.table} ${s.tableFit}`}>
          <thead>
            <tr>
              <th scope="col">期間</th>
              <th scope="col">ステッカー</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">1/8(金)〜1/14(木)</th>
              <td>芥川龍之介・坂口安吾・森鴎外</td>
            </tr>
            <tr>
              <th scope="row">1/15(金)〜1/21(木)</th>
              <td>太宰治・織田作之助</td>
            </tr>
          </tbody>
        </table>
      </div>
      <Facts
        items={[
          { label: "3,300円以上", children: <>ホログラムステッカー</> },
          { label: "8,800円以上", children: <>集合アクリルスタンドと、ホログラムステッカー</> },
          { label: "受け取れる数", children: <>1会計につき1点まで。16,000円分を買っても、アクリルスタンドは1つです</> },
        ]}
      />
      <p>ステッカーは、期間ごとの絵柄から<strong>ランダムで1枚</strong>です。会計を分けたり、友だちと合わせたりして特典を受け取ることはできません。</p>
      <H2 id="entry" num={2}>
        最初の3日間、朝だけ整理券
      </H2>
      <Timeline
        items={[
          { date: "1/3(日) 23:59", text: <>LivePocketの抽選受付が終わる</>, hot: true },
          { date: "1/4(月)", text: <>当落の発表</> },
          { date: "1/5(火) 10:00", text: <>枠が残っていれば、先着の受付が始まる</> },
          { date: "1/8(金)〜10(日) 10:00〜13:00", text: <>整理券のある人だけが入れる。身分証明書の原本が必要</> },
          { date: "そのほかの時間", text: <>予約なしで入れる（混雑すると入場を調整する場合あり）</> },
        ]}
      />
      <p>営業は10:00〜20:30、最終日の1/21(木)だけ18:00まで。改札の外にあるので、乗り換えの途中なら一度出る必要があります。場所は<Link href="/blog/tokyo-station-ichiban-plaza-guide">いちばんプラザのガイド</Link>で確かめてください。</p>
      <H2 id="price" num={3}>
        全27点の価格表
      </H2>
      <PriceTable
        caption="黒の時代篇 POP UP SHOP"
        items={items}
        groups={[
          {
            title: "イベント限定",
            rows: [
              { name: "BIGアクリルスタンド", note: "5種・約35cm" },
              { name: "箔押し缶バッジ", note: "ランダム・BOX 3,300円" },
              { name: "箔押しアクリルキーホルダー", note: "ランダム・BOX 4,400円" },
              { name: "クッション" },
              { name: "ステンレスタンブラー" },
              { name: "巾着M" },
              { name: "缶バッジ＆アクリルカードセット", note: "6種から選ぶ" },
              { name: "クリアファイル（イベント限定）" },
            ],
          },
          {
            title: "イベント限定「Have fun!」",
            rows: [
              { name: "Tシャツ Have fun!" },
              { name: "トートバッグ Have fun!" },
              { name: "メガネケース Have fun!" },
              { name: "アクリルキーホルダー Have fun!", note: "ランダム" },
            ],
          },
          {
            title: "先行販売",
            rows: [
              { name: "アクリルスタンド" },
              { name: "硬質カードケース", note: "ランダム・BOX 3,850円" },
              { name: "フレームマグネット", note: "ランダム・BOX 3,850円" },
              { name: "缶バッジ", note: "ランダム・BOX 2,475円" },
              { name: "ステッカー（シークレットコレクション）", note: "ランダム・6個入りBOX 3,630円" },
              { name: "目ヂカラアクリルキーホルダー", note: "3種から選ぶ" },
              { name: "ポストカードセット" },
              { name: "クリアファイル（先行）" },
              { name: "ステッカー" },
            ],
          },
          {
            title: "先行販売「Have fun!」",
            rows: [
              { name: "ミニアクリルスタンド Have fun!" },
              { name: "フレークシール Have fun!" },
              { name: "パタパタメモ Have fun!" },
              { name: "豆巾着 Have fun!" },
              { name: "缶バッジ Have fun!", note: "ランダム" },
              { name: "クリアファイル Have fun!" },
            ],
          },
        ]}
      />
      <p className={s.tableNote}>価格はマリモクラフトのページと紹介記事で確認しました（税込、2027年1月1日）。似た名前の商品は、区別できるように「イベント限定」「先行」と書き添えています。</p>
      <h3>チェックして予算を出す</h3>
      <GoodsBudget items={items} listHref={list.listUrl ?? "/mochico"} listLabel="買うものを Mochico で管理する" campaign={SLUG} />
      <ArticleAd />
      <H2 id="course" num={4}>
        3,300円と8,800円、ちょうどよく届く組み合わせ
      </H2>
      <Course label="ステッカーまで" title="推し1人と、紙もの3点" items={items} lines={[{ name: "アクリルスタンド", note: "推し1人" }, { name: "ポストカードセット" }, { name: "クリアファイル（イベント限定）" }, { name: "ステッカー" }]}>
        中身を選べるものだけで、3,300円を超えます。
      </Course>
      <Course label="アクリルスタンドまで" title="約35cmの推しと、酒場のグラス気分" items={items} lines={[{ name: "BIGアクリルスタンド" }, { name: "ステンレスタンブラー" }, { name: "アクリルスタンド" }]}>
        3点で8,800円を超えます。BIGアクリルスタンドは高さが約35cmあるので、大きめの袋を。
      </Course>
      <SumRows
        rows={[
          { label: "箔押し缶バッジを1BOX", note: "5個入りの計算", value: p("箔押し缶バッジ") * 5 },
          { label: "箔押しアクリルキーホルダーを1BOX", note: "5個入りの計算", value: p("箔押しアクリルキーホルダー") * 5 },
          { label: "箔押し2種を、どちらもBOXで", note: "これだけでステッカーの条件は超える", value: (p("箔押し缶バッジ") + p("箔押しアクリルキーホルダー")) * 5, strong: true },
        ]}
      />
      <Bubble>箔押し2種のBOXは、合わせて7,700円。8,800円まであと1,100円だから、巾着Mを1つ足すとぴったり届くよ。</Bubble>
      <H2 id="online" num={5}>
        東京駅に行けない人の通販
      </H2>
      <p>
        公式の通販は<strong>1/8(金)10:00〜1/21(木)23:59</strong>。店と同じ日に始まり、店が閉まったあと5時間ほど長く続きます。ただし、<strong>通販にない商品があり、特典の中身や条件も店とは違います</strong>。特典が目当てなら、販売ページで先に確かめてください。
      </p>
      <DontMiss
        items={[
          { tag: "1/3", title: "整理券の抽選は23:59まで", text: <>初日の朝に入りたい人は、先に身分証明書の名前と申し込みの名前をそろえて。</> },
          { tag: "1/14", title: "芥川・安吾・鴎外のステッカーはこの日まで", text: <>翌日からは太宰・織田です。5人そろえるなら2回通うことになります。</> },
          { tag: "1/21", title: "最終日は18:00で閉店", text: <>仕事帰りには間に合わないかもしれません。通販は23:59まで。</> },
        ]}
      />
      <Checklist
        title="地下に降りる前の確認"
        icon={<ShoppingBag size={18} strokeWidth={2} />}
        items={[
          { must: true, text: "整理券と身分証明書の原本", why: "1/8〜10の10:00〜13:00" },
          { must: true, text: "どの期間の特典がほしいか", why: "1/15に交代" },
          { must: true, text: "3,300円か、8,800円か", why: "特典は1会計で1点" },
          { text: "BOXで買うもの", why: "各3点の制限も確認" },
          { text: "約35cmのアクリルスタンドが入る袋" },
        ]}
      />
      {list.listUrl && (
        <ListCta href={list.listUrl} campaign={SLUG} placement="footer" title="グラスを置いたら、記録も1杯" button="文ストのリストで記録する">
          前半と後半で2回行く人も、買い足すものがすぐわかります。
        </ListCta>
      )}
      <MochicoNudge title="ランダムの結果も、推しごとに残す" campaign={SLUG}>
        <p>
          Mochico（モチコ）は、イベントごとにグッズを記録できる無料のツールです。東京駅から山手線で1駅の有楽町では、1/15から<Link href="/blog/matsui-yusei-exhibition-tokyo-goods">松井優征 原画展</Link>も開かれます。
        </p>
      </MochicoNudge>
      <OfficialLinks
        items={[
          { href: "https://marimocraft.co.jp/event/bsd0108/", title: "POP UP SHOP の案内（マリモクラフト）", icon: <Store size={18} strokeWidth={2} /> },
          { href: "https://e-shop.tokyoeki-1bangai.co.jp/shop/e/ebung27/", title: "公式通販（1/8 10:00から）", icon: <ShoppingBag size={18} strokeWidth={2} /> },
        ]}
      />
      <Sources
        items={[
          { href: "https://marimocraft.co.jp/event/bsd0108/", label: "マリモクラフト「文豪ストレイドッグス “出張” POP UP SHOP ～黒の時代篇～」（日程・整理券・特典・グッズ、2027年1月1日確認）" },
          { href: "https://bestcalendar.jp/press/175655", label: "BestCalendar のプレスリリース（特典の条件・通販の期間と注意、2027年1月1日確認）" },
        ]}
      />
    </OshiArticleLayout>
  );
}
