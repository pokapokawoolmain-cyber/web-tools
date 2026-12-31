import Link from "next/link";
import { Heart, ShoppingBag, Ticket } from "lucide-react";
import { getBlogPost } from "@/data/blog-posts";
import { mochicoArticleMeta } from "../_components/mochico/meta";
import {
  ArticleAd,
  Bubble,
  Card,
  Checklist,
  H2,
  MochicoListCard,
  MochicoNudge,
  OfficialLinks,
  OshiArticleLayout,
  Sources,
  Stats,
  Tldr,
  Toc,
  oshiStyles as s,
  type TocItem,
} from "../_components/oshi/OshiArticle";
import { GoodsBudget, LiveCountdown } from "../_components/oshi/LiveWidgets";
import { LIVE_LISTS } from "../_components/oshi/live-lists";
import { TravelFrame } from "@/components/affiliate/frames";

const post = getBlogPost("equal-love-tokyo-dome-goods")!;
const CAMPAIGN = "equal-love-tokyo-dome-goods";
const list = LIVE_LISTS.equallove;
const TOUR = "＝LOVE in TOKYO DOME「全ては＝LOVE」";
const TOTAL = list.items.reduce((a, i) => a + (i.price ?? 0), 0);
const RANDOM_COUNT = list.items.filter((i) => i.random).length;
const yen = (n: number) => `${n.toLocaleString("ja-JP")}円`;

export const metadata = mochicoArticleMeta(post, [
  "イコラブ 東京ドーム グッズ",
  "＝LOVE 東京ドーム 2027",
  "イコラブ 全ては＝LOVE",
  "イコラブ 生写真 東京ドーム",
  "イコラブ 事前販売 サンシャイン",
  "イコラブ バンテリンドーム",
  "＝LOVE Official Fan Light",
  "イコラブ グッズ 値段",
]);

const TOC: TocItem[] = [
  { id: "schedule", label: "東京ドーム・バンテリンドームの日程" },
  { id: "goods", label: "グッズ36種の価格と予算計算" },
  { id: "presale", label: "事前販売（サンシャインシティ）と事前配送" },
  { id: "rules", label: "ペンライトと本人確認のルール" },
  { id: "items", label: "持ち物チェックリスト" },
];

export default function Page() {
  return (
    <OshiArticleLayout
      post={post}
      theme="equal"
      heading={
        <>
          ＝LOVE 東京ドーム「全ては＝LOVE」<mark>グッズ</mark>ガイド
        </>
      }
      heroLead="＝LOVE の東京ドーム公演「＝LOVE in TOKYO DOME『全ては＝LOVE』」と、2月のバンテリンドーム ナゴヤ公演。グッズ36種の価格と合計、ランダムの生写真やミニフォトカード、池袋・サンシャインシティでの事前販売、ペンライトの長さのルールまで、公式サイトと公式ショップの情報だけでまとめました。"
      stickers={["全ては＝LOVE", "東京ドーム", "グッズ36種", "生写真"]}
      heroExtra={
        <LiveCountdown
          shows={[
            { label: "東京ドーム 1/19 開演", start: "2027-01-19T18:00:00+09:00" },
            { label: "東京ドーム 1/20 開演", start: "2027-01-20T18:00:00+09:00" },
            { label: "バンテリンドーム 2/24 開演", start: "2027-02-24T18:00:00+09:00" },
          ]}
        />
      }
      unofficialNote="この記事は、＝LOVE 公式サイト（東京ドーム特設サイト・お知らせ）と ＝LOVE OFFICIAL SHOP の情報をもとに ToolBoxJP 編集部がまとめた非公式のガイドです。アーティスト・主催者とは関係ありません。出かける前に必ず公式の最新情報を確認してください（2026年12月20日時点）。"
    >
      <p>
        ＝LOVE が、<strong>2027年1/19(火)・20(水) に東京ドーム</strong>のステージに立ちます。2月には <strong>2/24(水)・25(木) のバンテリンドーム ナゴヤ</strong>公演も。グッズは、1月の事前販売・事前配送のあと、会場でも売られる予定です（当日販売の詳細は「後日お知らせ」）。
      </p>

      <Tldr
        items={[
          <>東京ドーム 1/19・20、バンテリンドーム ナゴヤ 2/24・25。どの日も開場16:00・開演18:00</>,
          <>グッズは36種（公式ショップでは色・メンバー違いを含めて45件）。1つずつ買うと {yen(TOTAL)}</>,
          <>生写真セット・ミニフォトカード・ステッカーなど、ランダムのものが {RANDOM_COUNT} 種ある</>,
          <>1/8〜11 に池袋・サンシャインシティで事前販売（予約は終了）。15,000円以上で限定ミニフォトカード</>,
          <>愛知公演では長さ26cm以上のペンライトは禁止。顔写真付き電子チケットで本人確認</>,
        ]}
      />

      <MochicoListCard items={list.items} campaign={CAMPAIGN} placement="intro" href={list.listUrl} tour={TOUR} goodsCount={list.items.length} />

      <Toc items={TOC} />

      <H2 id="schedule" num={1}>
        東京ドーム・バンテリンドームの日程
      </H2>
      <div className={s.tableWrap} role="region" aria-label="公演の日程" tabIndex={0}>
        <table className={s.table}>
          <thead>
            <tr>
              <th scope="col">日にち</th>
              <th scope="col">会場</th>
              <th scope="col">開場／開演</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">1/19(火)・20(水)</th>
              <td>
                <Link href="/blog/tokyo-dome-guide">東京ドーム</Link>
              </td>
              <td>16:00／18:00</td>
            </tr>
            <tr>
              <th scope="row">2/24(水)・25(木)</th>
              <td>
                <Link href="/blog/vantelin-dome-nagoya-guide">バンテリンドーム ナゴヤ</Link>
              </td>
              <td>16:00／18:00</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className={s.tableNote}>出典：＝LOVE 公式サイト 東京ドーム特設サイト「SCHEDULE」と愛知公演のお知らせ（2026年12月20日確認）。</p>
      <TravelFrame slug={post.slug} />
      <Stats
        items={[
          { num: <>4<small>公演</small></>, label: "東京ドーム2・バンテリンドーム2" },
          { num: <>36<small>種</small></>, label: "Mochico のリストのグッズ" },
          { num: yen(TOTAL), label: "1つずつ買ったときの合計" },
        ]}
      />
      <p>愛知公演の一般先行は 12/18(金) 18:00〜1/3(日) 23:59 に受付中です（通常チケット 13,000円・税込）。</p>

      <H2 id="goods" num={2}>
        グッズ36種の価格と予算計算
      </H2>
      <p>＝LOVE OFFICIAL SHOP の「＝LOVE in TOKYO DOME『全ては＝LOVE』」に並ぶアイテムです（色違いのキャップは別々、メンバー別は1つとして数えています）。</p>
      <GoodsBudget items={list.items} listHref={list.listUrl ?? "/mochico"} listLabel="このリストを Mochico で使う（無料）" campaign={CAMPAIGN} />
      <p className={s.tableNote}>価格は ＝LOVE OFFICIAL SHOP（事前配送対象商品の一覧）で 2026年12月20日に確認（税込）。ランダム商品は1回分で計算しています。</p>
      <ul>
        <li>
          <strong>ランダム</strong>：生写真セット（STADIUM LIVE 衣装・衣装②、各1,200円・全30種）、ミニフォトカード Vol.12（600円・全63種）、ID PHOTO ステッカーセット vol.10（800円・全30種）、4カットフォトカード vol.6（500円）、ランダム缶バッジ（600円）、ランダム硬質カードケース（800円）、ランダム ID PHOTO ステッカーケース（1,000円）。
        </li>
        <li>
          <strong>メンバー別（全10種）</strong>：個別マフラータオル（2,900円）、個別ビッグうちわ（1,500円）、アクリルスタンドキーホルダー（各1,600円）、Fan Light のカスタムパーツ・アクセサリー（各1,500円）、サングラス（1,800円）など。
        </li>
        <li>
          <strong>Official Fan Light</strong> は6,800円。ドームの記念には PHOTO BOOK（3,500円）やジップパーカー（7,600円）も。
        </li>
      </ul>
      <Bubble>ランダムが多いから、推しを引くまで回すと予算がふくらみがち。生写真は「何セットまで」と先に決めておこう。</Bubble>

      <ArticleAd />

      <H2 id="presale" num={3}>
        事前販売（サンシャインシティ）と事前配送
      </H2>
      <div className={s.tableWrap} role="region" aria-label="事前販売の日時" tabIndex={0}>
        <table className={s.table}>
          <thead>
            <tr>
              <th scope="col">日にち</th>
              <th scope="col">時間</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">1/8(金)</th>
              <td>15:00〜21:00（30分ごとの12枠）</td>
            </tr>
            <tr>
              <th scope="row">1/9(土)・10(日)</th>
              <td>10:00〜21:00（30分ごとの22枠）</td>
            </tr>
            <tr>
              <th scope="row">1/11(月・祝)</th>
              <td>10:00〜20:00（30分ごとの20枠）</td>
            </tr>
          </tbody>
        </table>
      </div>
      <ul>
        <li>
          場所は<strong>池袋・サンシャインシティ 展示ホールA</strong>（ワールドインポートマートビル4F）。入場無料ですが、事前予約のチケット（=LOVE Official App で発券）が必要で、予約は 11/24 に締め切られています。
        </li>
        <li>支払いは現金・カード・電子マネー・QRコード決済。各商品とも数に限りがあります。</li>
        <li>
          <strong>特典</strong>：15,000円以上買うと、事前配送・事前販売限定のミニフォトカード（全1種）を1枚。
        </li>
        <li>
          <strong>事前配送</strong>（受付は 12/1 で終了）は 1/8(金) ごろのお届け予定です。
        </li>
        <li>
          <strong>当日の会場販売</strong>は「後日お知らせ」とされています。
        </li>
        <li>1/8〜1/20 には、三井アウトレットパーク・ららぽーととのコラボも行われます。</li>
      </ul>

      <H2 id="rules" num={4}>
        ペンライトと本人確認のルール
      </H2>
      <Card kind="caution" label="愛知公演のお知らせに書かれているルール">
        <ul>
          <li>公式グッズのペンライトより大きいもの（長さ26cm以上）、過度に光るペンライト、ケミカルライトは持ち込み・使用禁止。扇形・円形に改造したペンライト、光る飾り付きのうちわ・ボードも禁止です。</li>
          <li>入場は<strong>顔写真付き電子チケット</strong>。事前に顔写真の登録が必要で、登録がないと入場できません。同行者も含めて本人確認書類を持っていきます。</li>
          <li>飲酒・アルコールの持ち込み、後ろの人の視界をふさぐ行為や飛び跳ねる行為は禁止。撮影・録画・録音も禁止で、未就学児は入場できません。</li>
        </ul>
      </Card>
      <p className={s.tableNote}>東京ドーム公演のルールは、読んだ公式ページには書かれていませんでした。チケットの案内で必ず確認してください。</p>

      <H2 id="items" num={5}>
        持ち物チェックリスト
      </H2>
      <Checklist
        title="＝LOVE ドーム公演の持ち物"
        icon={<Heart size={18} strokeWidth={2} />}
        items={[
          { must: true, text: "顔写真を登録した電子チケットのスマホ" },
          { must: true, text: "顔写真付きの本人確認書類", why: "同行者も必要" },
          { must: true, text: "Official Fan Light", why: "長さ26cm以上や改造したものは使えない" },
          { text: "推しの個別ビッグうちわ", why: "光る飾りは付けない" },
          { text: "防寒着", why: "1〜2月のドーム公演" },
        ]}
      />

      <MochicoListCard items={list.items} campaign={CAMPAIGN} placement="footer" href={list.listUrl} tour={TOUR} goodsCount={list.items.length} note="生写真やミニフォトカードで何が出たかを残しておくと、交換に出すときに便利です。" />

      <MochicoNudge title="生写真のダブりを記録" campaign={CAMPAIGN}>
        <p>Mochico（モチコ）は、ライブのグッズを公演ごとに記録できる無料のツールです。ランダムの生写真やカードも、持っているものがすぐ分かります。</p>
      </MochicoNudge>

      <OfficialLinks
        items={[
          { href: "https://equal-love.jp/feature/specialsite_tokyodomeconcert", title: "東京ドーム特設サイト", icon: <Ticket size={18} strokeWidth={2} /> },
          { href: "https://store.plusmember.jp/equallove/products/list.php?category_id=5409", title: "＝LOVE OFFICIAL SHOP（東京ドームグッズ）", icon: <ShoppingBag size={18} strokeWidth={2} /> },
          { href: "https://equal-love.jp/news/detail/12498", title: "事前販売のお知らせ", icon: <Heart size={18} strokeWidth={2} /> },
        ]}
      />
      <Sources
        items={[
          { href: "https://equal-love.jp/feature/specialsite_tokyodomeconcert", label: "＝LOVE 公式サイト 東京ドーム特設サイト（SCHEDULE・チケット）2026年12月20日確認" },
          { href: "https://equal-love.jp/news/detail/12568", label: "＝LOVE 公式サイト「愛知公演 一般先行・注意事項」2026年12月20日確認" },
          { href: "https://equal-love.jp/news/detail/12498", label: "＝LOVE 公式サイト「事前販売のお知らせ」2026年12月20日確認" },
          { href: "https://equal-love.jp/news/detail/12499", label: "＝LOVE 公式サイト「事前配送のお知らせ」2026年12月20日確認" },
          { href: "https://equal-love.jp/news/detail/12569", label: "＝LOVE 公式サイト「三井アウトレットパーク・ららぽーとコラボ」2026年12月20日確認" },
          { href: "https://store.plusmember.jp/equallove/products/list.php?category_id=5409", label: "＝LOVE OFFICIAL SHOP「【事前配送対象商品】=LOVE in TOKYO DOME『全ては=LOVE』」2026年12月20日確認" },
        ]}
      />
    </OshiArticleLayout>
  );
}
