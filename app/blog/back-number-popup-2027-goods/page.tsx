import Link from "next/link";
import { ShoppingBag, Store } from "lucide-react";
import { getBlogPost } from "@/data/blog-posts";
import { mochicoArticleMeta } from "../_components/mochico/meta";
import { ArticleAd, Bubble, Checklist, Facts, H2, MochicoNudge, OfficialLinks, OshiArticleLayout, ShowList, Sources, Tldr, Toc, oshiStyles as s, type TocItem } from "../_components/oshi/OshiArticle";
import { GoodsBudget } from "../_components/oshi/LiveWidgets";
import { Course, DontMiss, HeroNumbers, ListCta, PriceTable, priceOf, sumItems, yen } from "../_components/oshi/GoodsFeature";
import { LIVE_LISTS } from "../_components/oshi/live-lists";

const SLUG = "back-number-popup-2027-goods";
const post = getBlogPost(SLUG)!;
const list = LIVE_LISTS.backnumber;
const items = list.items;
const TOTAL = sumItems(items);
const p = (name: string) => priceOf(items, name);

export const metadata = mochicoArticleMeta(post, ["back number ポップアップ 2027", "back number POP-UP STORE 福岡", "back number ポップアップ 予約", "back number グッズ 値段", "Grateful Yesterdays グッズ", "back number ポップアップ 大阪 LUCUA", "さめだるま ぬいぐるみ"]);

const TOC: TocItem[] = [
  { id: "schedule", label: "4都市の会場と営業時間" },
  { id: "reserve", label: "予約が要るのは、この時間" },
  { id: "price", label: "全22点の価格表" },
  { id: "course", label: "6,000円のステッカーに、どう届かせる？" },
  { id: "online", label: "通販なら、2月下旬以降に届く" },
];

export default function Page() {
  return (
    <OshiArticleLayout
      post={post}
      theme="backnumber"
      heading={
        <>
          <span style={{ whiteSpace: "nowrap" }}>back number</span> <span style={{ whiteSpace: "nowrap" }}>POP-UP STORE</span>、4都市の予約と<mark style={{ whiteSpace: "nowrap" }}>グッズ22点</mark>
        </>
      }
      heroLead={`東京の2週間が終わり、次は1月8日の博多へ。名古屋、大阪、仙台と、2月28日まで続きます。入場は無料。ただし、朝いちばんと最初の週末は予約が要ります。行く日が決まったら、時間の確認からどうぞ。`}
      stickers={["1/8(金)〜2/28(日)", "福岡・愛知・大阪・宮城", "入場無料", "全22点・通販あり"]}
      heroExtra={
        <HeroNumbers
          count={items.length}
          total={TOTAL}
          totalNote="アクリルチャームは1個分、NFCフォトキーホルダーは税別の価格で計算しています"
          days={[
            { label: "福岡の開幕まで", at: "2027-01-08T10:00:00+09:00", dateLabel: "1/8(金) 10:00" },
            { label: "愛知の開幕まで", at: "2027-01-23T11:00:00+09:00", dateLabel: "1/23(土) 11:00" },
            { label: "大阪の開幕まで", at: "2027-02-05T11:00:00+09:00", dateLabel: "2/5(金) 11:00" },
            { label: "宮城の開幕まで", at: "2027-02-20T10:00:00+09:00", dateLabel: "2/20(土) 10:00" },
            { label: "宮城の最終日まで", at: "2027-02-28T19:30:00+09:00", dateLabel: "2/28(日) 19:30" },
          ]}
        />
      }
      unofficialNote="この記事は、UNIVERSAL MUSIC STORE の案内ページをもとに ToolBoxJP 編集部がまとめた非公式のガイドです。アーティスト、所属事務所、会場とは関係ありません（2027年1月1日時点）。"
    >
      {list.listUrl && (
        <ListCta href={list.listUrl} campaign={SLUG} placement="intro" title="昨日までの思い出に、何を足す？" button="22点のリストを開く">
          「欲しい」を押すと合計がわかります。6,000円のステッカーに届くかどうかも、入場の前に確かめられます。
        </ListCta>
      )}
      <Tldr
        items={[
          <>福岡は<strong>1/8〜1/17</strong>、愛知は<strong>1/23〜1/31</strong>、大阪は<strong>2/5〜2/14</strong>、宮城は<strong>2/20〜2/28</strong></>,
          <>最初の週末はほぼ<strong>終日予約制</strong>。平日も昼過ぎまでは予約が必要。夕方は予約なしで入れる</>,
          <>会計は1回の入場につき1回。各商品<strong>おおむね3点まで</strong></>,
          <><strong>通販でも販売中</strong>で、届くのは2月下旬以降。NFCフォトキーホルダーとアクリルチャームは<strong>会場だけ</strong></>,
        ]}
      />
      <Toc items={TOC} />
      <H2 id="schedule" num={1}>
        4都市の会場と営業時間
      </H2>
      <ShowList
        label="back number POP-UP STORE の日程"
        items={[
          { date: "1/8", day: "金", venue: "福岡 博多マルイ5F ハカタeスタジアム", time: "10:00〜19:00（最終入場18:30）", until: "1/17(日)" },
          { date: "1/23", day: "土", venue: "愛知 グローバルゲート1F アトリウム", time: "11:00〜19:30（最終入場19:00）", until: "1/31(日)" },
          { date: "2/5", day: "金", venue: "大阪 LUCUA SOUTH 11F SUKI PLACE", time: "11:00〜19:00（最終入場18:30）", until: "2/14(日)" },
          { date: "2/20", day: "土", venue: "宮城 仙台駅前イービーンズ2F CHO-SAN Lab", time: "10:00〜19:30（最終入場19:00）", until: "2/28(日)" },
        ]}
      />
      <Facts
        items={[
          { label: "福岡", children: <>博多マルイは、JR博多駅のすぐ横、KITTE博多の中にあります</> },
          { label: "愛知", children: <>グローバルゲートの最寄りは、あおなみ線のささしまライブ駅です</> },
          { label: "大阪", children: <>LUCUA SOUTHは、2026年から順に開いているルクア大阪の新館で、JR大阪駅に直結しています</> },
          { label: "宮城", children: <>仙台駅前イービーンズは、JR仙台駅の西口側にあります</> },
        ]}
      />
      <H2 id="reserve" num={2}>
        予約が要るのは、この時間
      </H2>
      <div className={s.tableWrap} role="region" aria-label="予約が必要な時間帯" tabIndex={0}>
        <table className={`${s.table} ${s.tableFit}`}>
          <thead>
            <tr>
              <th scope="col">会場</th>
              <th scope="col">終日</th>
              <th scope="col">時間帯だけ</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">福岡</th>
              <td>1/8〜1/10</td>
              <td>1/11〜1/17の10:00〜14:00</td>
            </tr>
            <tr>
              <th scope="row">愛知</th>
              <td>1/23・1/24</td>
              <td>1/25〜1/29は11:00〜15:00、1/30・1/31は11:00〜16:00</td>
            </tr>
            <tr>
              <th scope="row">大阪</th>
              <td>2/5〜2/7</td>
              <td>2/8〜2/10・2/12は11:00〜15:00、2/11・2/13・2/14は11:00〜16:00</td>
            </tr>
            <tr>
              <th scope="row">宮城</th>
              <td>2/20・2/21</td>
              <td>2/22〜2/28の10:00〜14:00</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        予約はLivePocketで、予定の枚数に達するまで先着で受け付けています。愛知と大阪は、あとから予約の時間が延びました。宮城も変わる可能性があるので、<strong>行く前の日にもう一度</strong>確かめてください。
      </p>
      <Bubble>予約なしでねらうなら、平日の夕方だね。売り切れの心配とはトレードオフ。ほしいものが決まっている人は、通販も見ておこう。</Bubble>
      <H2 id="price" num={3}>
        全22点の価格表
      </H2>
      <PriceTable
        caption="POP-UP STORE “Grateful Yesterdays”"
        items={items}
        groups={[
          {
            title: "着る",
            rows: [
              { name: "キービジュアルTシャツ SUMIKURO" },
              { name: "キービジュアルTシャツ GREIGE" },
              { name: "ロゴフォトTシャツ" },
              { name: "thank you sold out Tシャツ" },
              { name: "asia graphic Tシャツ WHT" },
              { name: "asia graphic Tシャツ BLK" },
              { name: "リンガーT" },
              { name: "フーディー" },
            ],
          },
          {
            title: "持ち歩く",
            rows: [
              { name: "MOTTO トートバッグ" },
              { name: "ランチバッグ" },
              { name: "PVCフラットポーチ" },
              { name: "キービジュアルサーモボトル" },
              { name: "ブルーアンバー ハンカチ" },
              { name: "オリジナルショッパー" },
            ],
          },
          {
            title: "つける・飾る",
            rows: [
              { name: "さめだるまぬいぐるみキーホルダーセット" },
              { name: "ミニチュアツアートラック", note: "8種・1台の価格" },
              { name: "ミニチュアCDキーホルダー", note: "9種・1個の価格" },
              { name: "NFCフォトキーホルダー", note: "会場限定・税別の価格" },
              { name: "ポストカードセット" },
              { name: "ラグマット" },
              { name: "ラベルドリンク" },
            ],
          },
          {
            title: "ランダム",
            rows: [
              { name: "ランダムめじるしアクリルチャーム", note: "全14種・会場限定のカプセルトイ" },
            ],
          },
        ]}
      />
      <p className={s.tableNote}>価格は公式の案内ページで確認しました（税込、2027年1月1日）。NFCフォトキーホルダーだけは「1,500円（外税）」の案内です。表と合計には税別の{yen(p("NFCフォトキーホルダー"))}で入れているので、会計では10%の税込で{yen(Math.round(p("NFCフォトキーホルダー") * 1.1))}になる見込みです。</p>
      <h3>チェックして予算を出す</h3>
      <GoodsBudget items={items} listHref={list.listUrl ?? "/mochico"} listLabel="買うものを Mochico で管理する" campaign={SLUG} />
      <ArticleAd />
      <H2 id="course" num={4}>
        6,000円のステッカーに、どう届かせる？
      </H2>
      <p>会場では、1会計<strong>6,000円以上</strong>でステッカーが1枚。先着で、なくなり次第終わります。</p>
      <Course label="Tシャツで届く" title="Tシャツ1枚と、小さなトラック" items={items} lines={[{ name: "ロゴフォトTシャツ" }, { name: "ミニチュアツアートラック", note: "8種から選ぶ" }]}>
        2点でステッカーの条件を超えます。
      </Course>
      <Course label="Tシャツなし" title="ふだん使いだけで" items={items} lines={[{ name: "キービジュアルサーモボトル" }, { name: "ブルーアンバー ハンカチ" }]}>
        職場にも持っていける2点です。こちらも6,000円を超えます。
      </Course>
      <Course label="1点で届く" title="さめだるまに、チャームを1つ" items={items} lines={[{ name: "さめだるまぬいぐるみキーホルダーセット" }, { name: "ランダムめじるしアクリルチャーム" }]}>
        さめだるまのセットだけでは{yen(6000 - p("さめだるまぬいぐるみキーホルダーセット"))}足りません。チャームを1つ足すと届きます。
      </Course>
      <H2 id="online" num={5}>
        通販なら、2月下旬以降に届く
      </H2>
      <div className={s.tableWrap} role="region" aria-label="会場と通販のちがい" tabIndex={0}>
        <table className={`${s.table} ${s.tableFit}`}>
          <thead>
            <tr>
              <th scope="col"></th>
              <th scope="col">会場</th>
              <th scope="col">通販</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">受け取り</th>
              <td>その場で</td>
              <td>2月下旬以降に発送</td>
            </tr>
            <tr>
              <th scope="row">特典</th>
              <td>6,000円以上でステッカー（先着）</td>
              <td>1万円以上でショッパー</td>
            </tr>
            <tr>
              <th scope="row">買える数</th>
              <td>各おおむね3点（アクリルチャームは14点）</td>
              <td>商品ページで確認</td>
            </tr>
            <tr>
              <th scope="row">商品</th>
              <td>全22点</td>
              <td>会場限定のNFCフォトキーホルダーとアクリルチャームはなし</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>支払いは、会場では現金、クレジットカード、電子マネー、QRコード決済が使えます。</p>
      <DontMiss
        items={[
          { tag: "1/8", title: "次の会場は福岡", text: <>1/10までは終日予約制です。予約なしで入れるのは、1/11以降の14:00から。</> },
          { tag: "入場", title: "会計も入場も1回だけ", text: <>買い忘れても戻れません。売り場を出る前にリストの確認を。</> },
          { tag: "2/28", title: "最後は仙台", text: <>終わったあとの販売は案内されていません。通販の締切も商品ページで確かめてください。</> },
        ]}
      />
      <Checklist
        title="出かける前の確認"
        icon={<ShoppingBag size={18} strokeWidth={2} />}
        items={[
          { must: true, text: "行く時間に予約が必要か", why: "延びた会場がある" },
          { must: true, text: "LivePocketの予約画面", why: "予約した人" },
          { must: true, text: "買うものの優先順位", why: "会計は1回だけ" },
          { text: "6,000円に届く組み合わせ" },
          { text: "Tシャツの色とサイズ" },
        ]}
      />
      {list.listUrl && (
        <ListCta href={list.listUrl} campaign={SLUG} placement="footer" title="4都市のどこで買ったかも、思い出" button="back numberのリストで記録する">
          会場で買ったものと、通販で2月に届くもの。同じリストにまとめておけます。
        </ListCta>
      )}
      <MochicoNudge title="届くまで覚えておくのは、リストの仕事" campaign={SLUG}>
        <p>
          Mochico（モチコ）は、イベントごとにグッズを記録できる無料のツールです。福岡では1/23から<Link href="/blog/bruno-mars-romantic-tour-2027-goods">Bruno Marsのドーム公演</Link>もあります。
        </p>
      </MochicoNudge>
      <OfficialLinks
        items={[
          { href: "https://universal-music-store.jp/backnumber-pop-up2026/", title: "POP-UP STORE の案内ページ（UNIVERSAL MUSIC STORE）", icon: <Store size={18} strokeWidth={2} /> },
        ]}
      />
      <Sources
        items={[
          { href: "https://universal-music-store.jp/backnumber-pop-up2026/", label: "UNIVERSAL MUSIC STORE「back number POP-UP STORE “Grateful Yesterdays”」（日程・予約・グッズ・特典・通販、2027年1月1日確認）" },
          { href: "https://www.timeout.jp/osaka/ja/%E3%82%B7%E3%83%A7%E3%83%83%E3%83%94%E3%83%B3%E3%82%B0/lucua-south", label: "Time Out Osaka「LUCUA SOUTH」（場所、2027年1月1日確認）" },
          { href: "https://aichinow.pref.aichi.jp/spots/detail/2401/", label: "Aichi Now「グローバルゲート」（最寄り駅、2027年1月1日確認）" },
        ]}
      />
    </OshiArticleLayout>
  );
}
