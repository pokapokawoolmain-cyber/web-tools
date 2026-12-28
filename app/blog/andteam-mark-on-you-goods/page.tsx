import Link from "next/link";
import { Heart, ShoppingBag, Sparkles, Ticket } from "lucide-react";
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
import { TravelFrame } from "@/components/affiliate/frames";
import { GoodsBudget, LiveCountdown } from "../_components/oshi/LiveWidgets";
import type { BudgetItem } from "../_components/oshi/LiveWidgets";
import { LIVE_LISTS } from "../_components/oshi/live-lists";

const post = getBlogPost("andteam-mark-on-you-goods")!;
const CAMPAIGN = "andteam-mark-on-you-goods";
const list = LIVE_LISTS.andteam;
const TOUR = "&TEAM「Mark on You」";

export const metadata = mochicoArticleMeta(post, [
  "&TEAM グッズ 2026",
  "&TEAM Mark on You グッズ",
  "&TEAM ツアー 2026 2027 日程",
  "&TEAM 松山 グッズ",
  "&TEAM 札幌 hitaru",
  "&TEAM ペンライト VER.2",
  "&TEAM オンラインくじ",
  "エンティーム グッズ 値段",
]);

/** 会場で売られるアイテム（公式サイトの商品一覧画像、2026年12月19日確認・税込）。メンバー違いは1つとして数える */
const VENUE_GOODS: BudgetItem[] = (list.items as BudgetItem[]).filter((i) => i.name !== "ONLINE KUJI");

const TOC: TocItem[] = [
  { id: "schedule", label: "これからの日程と開場・開演（1/5 熊本〜）" },
  { id: "goods", label: "グッズ20種の価格と予算計算" },
  { id: "buy", label: "会場での買い方（SMART ORDER の整理券）" },
  { id: "kuji", label: "ONLINE KUJI（1回600円・全36種）" },
  { id: "lightstick", label: "ペンライトは電源を入れるだけ" },
  { id: "rules", label: "本人確認と禁止事項" },
  { id: "items", label: "持ち物チェックリスト" },
];

type Row = { date: string; place: string; venue: string; time: string; href?: string };
const SCHEDULE: Row[] = [
  { date: "1/5(火)・6(水)", place: "熊本", venue: "熊本城ホール メインホール", time: "17:00／18:00" },
  { date: "1/10(日)", place: "宮城", venue: "仙台サンプラザホール", time: "17:00／18:00" },
  { date: "1/11(月・祝)", place: "宮城", venue: "仙台サンプラザホール", time: "16:00／17:00" },
  { date: "1/15(金)", place: "新潟", venue: "新潟県民会館 大ホール", time: "17:00／18:00" },
  { date: "1/16(土)", place: "新潟", venue: "新潟県民会館 大ホール", time: "16:00／17:00" },
  { date: "1/19(火)・20(水)", place: "大阪", venue: "グランキューブ大阪", time: "17:00／18:00" },
  { date: "1/22(金)", place: "岡山", venue: "倉敷市民会館", time: "17:00／18:00" },
  { date: "1/23(土)", place: "岡山", venue: "倉敷市民会館", time: "16:00／17:00" },
  { date: "1/28(木)", place: "沖縄", venue: "沖縄コンベンションセンター 劇場棟", time: "17:30／18:30" },
  { date: "2/3(水)", place: "兵庫", venue: "GLION ARENA KOBE", time: "17:00／18:00", href: "/blog/glion-arena-kobe-guide" },
  { date: "2/4(木)", place: "兵庫", venue: "GLION ARENA KOBE", time: "16:30／17:30", href: "/blog/glion-arena-kobe-guide" },
  { date: "2/6(土)", place: "愛知", venue: "IGアリーナ", time: "17:00／18:00", href: "/blog/ig-arena-guide" },
  { date: "2/7(日)", place: "愛知", venue: "IGアリーナ", time: "15:00／16:00", href: "/blog/ig-arena-guide" },
  { date: "2/13(土)", place: "神奈川", venue: "ぴあアリーナMM", time: "16:00／17:00" },
  { date: "2/14(日)", place: "神奈川", venue: "ぴあアリーナMM", time: "15:00／16:00" },
  { date: "2/27(土)", place: "香川", venue: "あなぶきアリーナ香川", time: "16:00／17:00" },
  { date: "2/28(日)", place: "香川", venue: "あなぶきアリーナ香川", time: "15:00／16:00" },
  { date: "3/20(土)", place: "福岡", venue: "マリンメッセ福岡 B館", time: "16:00／17:00", href: "/blog/marine-messe-fukuoka-guide" },
  { date: "3/21(日・祝)・22(月・祝)", place: "福岡", venue: "マリンメッセ福岡 B館", time: "15:00／16:00", href: "/blog/marine-messe-fukuoka-guide" },
  { date: "3/26(金)", place: "宮城", venue: "セキスイハイム スーパーアリーナ", time: "17:00／18:00" },
  { date: "3/27(土)", place: "宮城", venue: "セキスイハイム スーパーアリーナ", time: "15:00／16:00" },
];

export default function Page() {
  return (
    <OshiArticleLayout
      post={post}
      theme="andteam"
      heading={
        <>
          &amp;TEAM「Mark on You」<mark>グッズ</mark>ガイド
        </>
      }
      heroLead="2026年10月から2027年3月まで全国を回る「2026-2027 &TEAM CONCERT TOUR 'Mark on You'」。次は 1/5(火) の熊本。1月は熊本・宮城・新潟・大阪・岡山・沖縄へ。グッズ20種の価格と合計、SMART ORDER の整理券での買い方、1回600円の ONLINE KUJI、電源を入れるだけのペンライト、本人確認のルールを公式の案内だけでまとめました。"
      stickers={["Mark on You", "グッズ20種", "ONLINE KUJI", "全国ツアー"]}
      heroExtra={
        <LiveCountdown
          shows={[
            { label: "熊本城ホール 1/5 開演", start: "2027-01-05T18:00:00+09:00" },
            { label: "IGアリーナ 2/6 開演", start: "2027-02-06T18:00:00+09:00" },
            { label: "ツアー最終 セキスイハイム スーパーアリーナ", start: "2027-03-27T16:00:00+09:00" },
          ]}
        />
      }
      unofficialNote="この記事は、&TEAM 公式サイトとツアー特設ページ（日程・チケット・OFFICIAL MERCHANDISE・ONLINE KUJI・注意事項）、商品一覧の画像をもとに ToolBoxJP 編集部がまとめた非公式のガイドです。アーティスト・主催者とは関係ありません。出かける前に必ず公式の最新情報を確認してください（グッズは2026年12月19日、札幌公演の払い戻しとチケットのお知らせは12月28日に確認）。"
    >
      <p>
        &amp;TEAM のツアー「<strong>Mark on You</strong>」は、2026年10月の東京ガーデンシアターから始まったホールツアーに、2027年2月からのアリーナ公演が続く全国ツアーです。12/19・20 の<strong>松山</strong>、12/26・27 の<strong>札幌</strong>が終わり、次は<strong>1/5(火)・6(水) の熊本</strong>。2027年3/27 の<strong>宮城・セキスイハイム スーパーアリーナ</strong>まで続きます。
      </p>

      <Card kind="caution" label="12/26 札幌公演に行けなかった人へ（払い戻しは郵送・1/10〜1/31）">
        <p>
          大雪による交通機関の運休・遅延などで 12/26(土) の札幌（北海道追加公演）に行けなかった人は、チケット代の払い戻しを受けられます。<strong>受付は 2027/1/10(日)〜1/31(日)・当日消印有効</strong>。次の4つを、記録が残る方法（特定記録郵便・簡易書留など）で「株式会社ウエス」へ送ります。
        </p>
        <ul>
          <li>12/26 公演のチケット（半券を切り離したものは無効。送ったチケットは戻りません）</li>
          <li>予定していた交通のチケットの購入控えの写し（航空券・JRなど）</li>
          <li>交通機関が出す「遅延証明書」か「運休・欠航証明書」など</li>
          <li>振込先の口座情報のメモ</li>
        </ul>
        <p>
          郵送代と払い戻し手数料は自分の負担です。<strong>証明書は早めにもらっておきましょう</strong>。送り先の住所とメモの書き方は、<a href="https://www.andteam-official.jp/news/61e83664cff4" target="_blank" rel="noopener noreferrer">公式のお知らせ</a>で確認してください。LUNÉ Membership (GL) の先行で買った人には、ローソンチケットから別にメールが届きます。
        </p>
        <p>
          この日のハイタッチ会に当選していて参加できなかった人は、熊本（1/5・6）など別の会場に振り替えて参加できます。会場ごとの受付時間は<a href="https://www.andteam-official.jp/news/f08faf0eb7e9" target="_blank" rel="noopener noreferrer">公式のお知らせ</a>にあります。
        </p>
      </Card>

      <Tldr
        items={[
          <>グッズは20種（＋ONLINE KUJI）。1つずつ買うと合計 58,030円（メンバー違いは1つ、ランダムは1回分）。Mochico のリストは ONLINE KUJI 1回分（600円）も入れた21点・58,630円</>,
          <>会場販売は SMART ORDER のデジタル整理券。開場の4時間30分前に発行、その30分後に販売開始</>,
          <>1回の会計で8,000円ごとに PHOTO CARD（全9種からランダム）を1枚プレゼント（LIGHT STICK VER.2 は対象外）</>,
          <>ペンライトは全体制御。電源を入れるだけで、ペアリングや座席の入力はいらない</>,
          <>LUNÉ 会員はランダムで本人確認。会員証（スクショ不可）と写真付き身分証とチケットの3点を持っていく</>,
        ]}
      />

      <MochicoListCard items={list.items} campaign={CAMPAIGN} placement="intro" href={list.listUrl} tour={TOUR} goodsCount={list.items.length} />

      <Toc items={TOC} />

      <H2 id="schedule" num={1}>
        これからの日程と開場・開演（1/5 熊本〜）
      </H2>
      <p>2027年の公演です（開場／開演）。2026年の東京・静岡・岩手・愛知・大阪・広島・福岡・石川・愛媛・北海道は終了しています。</p>
      <div className={s.tableWrap} role="region" aria-label="Mark on You の日程" tabIndex={0}>
        <table className={s.table}>
          <thead>
            <tr>
              <th scope="col">日にち</th>
              <th scope="col">会場</th>
              <th scope="col">開場／開演</th>
            </tr>
          </thead>
          <tbody>
            {SCHEDULE.map((r) => (
              <tr key={r.date + r.venue}>
                <th scope="row">{r.date}</th>
                <td>
                  {r.place}・{r.href ? <Link href={r.href}>{r.venue}</Link> : r.venue}
                </td>
                <td>{r.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Stats
        items={[
          { num: <>16,500<small>円</small></>, label: "指定席・注釈付き指定席（税込）" },
          { num: <>14,500<small>円</small></>, label: "立見（税込）" },
          { num: <>27,500<small>円</small></>, label: "プレミアムシート（LUNÉ 会員限定）" },
        ]}
      />
      <p className={s.tableNote}>3歳以上はチケットが必要で、3歳未満は入場できません。別途プレイガイド手数料がかかります。アリーナ公演の会場販売の詳細は「後日お知らせ」とされています。</p>
      <p>
        <strong>アリーナ公演のチケットは先着で受付中</strong>です。プレイガイド先着先行が 12/26(土) 13:00〜1/13(水) 23:00（ローチケ・イープラス・チケットぴあ・NOL・LINE）。予定枚数になると終わり、買える公演と席種はサイトごとに違います。
      </p>

      <TravelFrame slug={post.slug} />

      <H2 id="goods" num={2}>
        グッズ20種の価格と予算計算
      </H2>
      <p>公式の商品一覧（ワインレッドのラインナップ画像）に載っているアイテムです。欲しいものにチェックを入れると合計が出ます。</p>
      <GoodsBudget items={VENUE_GOODS} listHref={list.listUrl ?? "/mochico"} listLabel="このリストを Mochico で使う（無料）" campaign={CAMPAIGN} />
      <p className={s.tableNote}>価格は &amp;TEAM ツアー特設ページの商品一覧画像で 2026年12月19日に確認（税込）。メンバー違いは1つとして数え、ランダム商品は1回分で計算しています。</p>
      <ul>
        <li>
          <strong>ランダムは3つ</strong>：PHOTO CARD・INSTANT PHOTO CARD（各600円）、ACRYLIC RING（700円）。
        </li>
        <li>
          <strong>ペンライトは2種類</strong>：OFFICIAL LIGHT STICK VER.2（6,500円）と初代（4,130円）。電池は別売りです。
        </li>
        <li>
          <strong>サイズ</strong>：S/S T-SHIRT はワンサイズ、L/S T-SHIRT と JACKET は M・L。
        </li>
        <li>
          <strong>ショッパー</strong>：SHOPPER BAG 700円・SHOPPER BAG MINI 500円。
        </li>
        <li>
          <strong>購入数の上限</strong>（1回の会計）：基本は各3点まで。VER.2 は1点、PHOTO CARD は10点、INSTANT PHOTO CARD と ACRYLIC RING は18点まで。メンバー違いはそれぞれ上限まで買えます（例：IMAGE PICKET は10種で最大30点）。
        </li>
      </ul>

      <H2 id="buy" num={3}>
        会場での買い方（SMART ORDER の整理券）
      </H2>
      <ul>
        <li>
          会場の入口エリアで販売。<strong>SMART ORDER のデジタル整理券が開場の4時間30分前に発行</strong>され、その30分後に販売ブースが開きます。
        </li>
        <li>整理券は1人1枚・1会計ごと。キャリアのメールアドレス（docomo・au・SoftBank）は使えず、スクリーンショットも無効です。呼び出されてから一定時間で失効します。</li>
        <li>
          <strong>支払い</strong>：現金・クレジットカード・交通系IC・電子マネー・QRコード決済。
        </li>
        <li>交換は不良品のみ、購入当日にレシートを持ってブースへ。</li>
        <li>
          <strong>購入特典</strong>：1回の会計で8,000円（税込）ごとに PHOTO CARD を1枚（全9種からランダム）。LIGHT STICK VER.2 は特典の対象外です。
        </li>
      </ul>
      <Bubble>たとえば 松山 12/19 なら開場17:00 なので、整理券の発行は12:30、販売は13:00ごろからの計算。公演ごとに必ず公式の案内で確認してね。</Bubble>

      <ArticleAd />

      <H2 id="kuji" num={4}>
        ONLINE KUJI（1回600円・全36種）
      </H2>
      <ul>
        <li>1回600円（税込）、全36種のランダム。1回の会計で36回まで。</li>
        <li>アプリ「&amp;TEAM ONLINE KUJI」で、会場から500m以内にいるときに購入します。支払いは Visa・Mastercard・JCB・AmEx・PayPay・Paidy。</li>
        <li>開場の4時間30分前からカートが開き、その30分後に ONLINE KUJI BOOTH で受け取れます。受け取りは当日だけ。購入後のキャンセル・返金はできません。</li>
      </ul>

      <H2 id="lightstick" num={5}>
        ペンライトは電源を入れるだけ
      </H2>
      <p>
        今回は全体制御の演出なので、<strong>OFFICIAL LIGHT STICK の電源を入れるだけ</strong>で参加できます。ペアリングや事前の座席入力はいりません。
      </p>
      <ul>
        <li>電池は付いていません。新品のアルカリ電池を、同じメーカーでそろえて入れます。</li>
        <li>VER.2 の最新ファームウェアは 1.4.0。アプリ「&amp;TEAM Official Light Stick V2」で確認できます（ファームウェア 1.0.1 のものは V1 のアプリ）。</li>
        <li>会場には開場中に OFFICIAL LIGHT STICK サポートブースがあります。交換は Weverse Shop（日本配送）で買った保証期間内のものだけで、注文履歴と本人確認が必要です。</li>
      </ul>

      <H2 id="rules" num={6}>
        本人確認と禁止事項
      </H2>
      <Card kind="caution" label="本人確認の3点セット">
        <p>
          プレミアムシートは申込者・同行者の全員、それ以外は LUNÉ 会員がランダムで本人確認されます。① ONLINE MEMBERSHIP CARD（Weverse アプリで表示、スクショ不可）② 写真付きの身分証の原本（学生証・パスポート・マイナンバーカード・運転免許証・写真付きクレジットカード・在留カード・写真付き障害者手帳のどれか1点、コピーや期限切れは不可）③ チケット。当選後に退会すると入場できません。
        </p>
      </Card>
      <ul>
        <li>カメラ・カメラ付き双眼鏡・録音録画機器・危険物は持ち込めません。入場時に手荷物検査があり、会場で荷物は預かりません。</li>
        <li>撮影・録音・ライブ配信は禁止。うちわやペンライトは胸の高さで。公式以外の光る物・音の出る物、肖像を使った非公式グッズは使えません。</li>
        <li>お花やプレゼントは受け取れません（ファンレターは LUNÉ のファンレターボックスへ）。出待ち・入り待ちも禁止です。</li>
        <li>
          <strong>LUNÉ 会員特典</strong>：チケット1枚につきソロフォトカード1枚（9種からランダム）。特典受け取り予約サイトで予約して、MEMBERSHIP 専用入場レーンで受け取ります（プレミアムシートは予約不要）。
        </li>
      </ul>

      <H2 id="items" num={7}>
        持ち物チェックリスト
      </H2>
      <Checklist
        title="Mark on You の持ち物"
        icon={<Heart size={18} strokeWidth={2} />}
        items={[
          { must: true, text: "チケット・ONLINE MEMBERSHIP CARD・写真付き身分証", why: "本人確認の3点セット" },
          { must: true, text: "OFFICIAL LIGHT STICK と新品のアルカリ電池", why: "電源を入れるだけで演出に参加" },
          { must: true, text: "キャリア以外のメールアドレスが使えるスマホ", why: "SMART ORDER の整理券に必要" },
          { text: "クレジットカードか PayPay・Paidy", why: "ONLINE KUJI は現金不可" },
          { text: "防寒着", why: "冬の物販は外で並ぶことがある" },
        ]}
      />

      <MochicoListCard items={list.items} campaign={CAMPAIGN} placement="footer" href={list.listUrl} tour={TOUR} goodsCount={list.items.length} note="ONLINE KUJI も入った全21点のリストです。松山や札幌で買ったものを記録しておくと、アリーナ公演の前に持っていないものだけを確認できます。" />

      <MochicoNudge title="ランダムのカードも、くじも記録" campaign={CAMPAIGN}>
        <p>Mochico（モチコ）は、ライブのグッズを公演ごとに記録できる無料のツールです。PHOTO CARD や ONLINE KUJI のダブりもすぐ分かります。</p>
      </MochicoNudge>

      <OfficialLinks
        items={[
          { href: "https://www.hybejapan-concert.com/statics/andteam_mark_on_you", title: "Mark on You ツアー特設ページ（日程・グッズ・注意事項）", icon: <Ticket size={18} strokeWidth={2} /> },
          { href: "https://www.andteam-official.jp/news/891f690874d2", title: "本人確認・注意事項のお知らせ", icon: <Sparkles size={18} strokeWidth={2} /> },
          { href: "https://www.andteam-official.jp/news/914fd6075b24", title: "会場販売・LIGHT STICK のお知らせ", icon: <ShoppingBag size={18} strokeWidth={2} /> },
        ]}
      />
      <Sources
        items={[
          { href: "https://www.andteam-official.jp/news/f079c1f8efd1", label: "&TEAM 公式サイト「12月26日(土)北海道追加公演 開催判断および希望者払戻のご案内」（2026年12月26日）" },
          { href: "https://www.andteam-official.jp/news/f08faf0eb7e9", label: "&TEAM 公式サイト「12月26日(土)札幌文化芸術劇場 hitaru 会場 メンバー全員ハイタッチ会の開催に関しまして」（2026年12月26日）" },
          { href: "https://www.hybejapan-concert.com/statics/andteam_mark_on_you", label: "&TEAM ツアー特設ページ（SCHEDULE・TICKET・OFFICIAL MERCHANDISE・ONLINE KUJI・LIGHT STICK）と商品一覧画像 2026年12月19日確認" },
          { href: "https://www.andteam-official.jp/news/891f690874d2", label: "&TEAM 公式サイト「本人確認および注意事項」（2026年10月8日）" },
          { href: "https://www.andteam-official.jp/news/914fd6075b24", label: "&TEAM 公式サイト「OFFICIAL MERCHANDISE 会場販売・LIGHT STICK サポートブース」（2026年10月14日）" },
          { href: "https://www.andteam-official.jp/news/2a6725a8861d", label: "&TEAM 公式サイト「OFFICIAL MERCHANDISE 事前販売」（2026年9月14日）" },
          { href: "https://www.andteam-official.jp/news/d35d508871a6", label: "&TEAM 公式サイト「愛媛公演 LUNÉ 会員特典の受け取り予約」2026年12月19日確認" },
          { href: "https://www.andteam-official.jp/news/2ec08dfd4164", label: "&TEAM 公式サイト「北海道公演 LUNÉ 会員特典の受け取り予約」2026年12月19日確認" },
        ]}
      />
    </OshiArticleLayout>
  );
}
