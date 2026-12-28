import Link from "next/link";
import { ShoppingBag, Ticket, Zap } from "lucide-react";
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
import { LIVE_LISTS } from "../_components/oshi/live-lists";

const post = getBlogPost("befirst-dome-tour-2027-goods")!;
const CAMPAIGN = "befirst-dome-tour-2027-goods";
const list = LIVE_LISTS.befirst;
const TOUR = "BE:FIRST 5th Anniversary DOME TOUR 2027";
const TOTAL = list.items.reduce((a, i) => a + (i.price ?? 0), 0);
const yen = (n: number) => `${n.toLocaleString("ja-JP")}円`;

export const metadata = mochicoArticleMeta(post, [
  "BE:FIRST ドームツアー 2027 グッズ",
  "BE:FIRST 東京ドーム 2027",
  "BE:FIRST グッズ 値段",
  "BE:FIRST ライトスティック VER.2",
  "BE:FIRST AnyPASS",
  "BE:FIRST 京セラドーム 2027",
  "BE:FIRST ベルーナドーム",
  "BE:FIRST 5周年 ツアー",
]);

const TOC: TocItem[] = [
  { id: "schedule", label: "5ドーム10公演の日程と開場・開演" },
  { id: "goods", label: "グッズ19種の価格と予算計算" },
  { id: "venue", label: "会場販売の時間と整理券（東京・大阪）" },
  { id: "ticket", label: "チケット（AnyPASS・SS席特典）" },
  { id: "rules", label: "応援グッズのルールと注意" },
  { id: "items", label: "持ち物チェックリスト" },
];

type Row = { date: string; venue: string; time: string; href?: string };
const SCHEDULE: Row[] = [
  { date: "1/11(月)・12(火)", venue: "東京ドーム", time: "15:00／17:00", href: "/blog/tokyo-dome-guide" },
  { date: "1/16(土)・17(日)", venue: "京セラドーム大阪（追加公演）", time: "15:00／17:00", href: "/blog/kyocera-dome-osaka-guide" },
  { date: "2/13(土)・14(日)", venue: "みずほPayPayドーム福岡", time: "15:00／17:00", href: "/blog/paypay-dome-fukuoka-guide" },
  { date: "3/6(土)・7(日)", venue: "ベルーナドーム（埼玉）", time: "14:30／17:00" },
  { date: "4/3(土)", venue: "バンテリンドーム ナゴヤ（追加）", time: "16:00／18:00", href: "/blog/vantelin-dome-nagoya-guide" },
  { date: "4/4(日)", venue: "バンテリンドーム ナゴヤ（追加）", time: "15:00／17:00", href: "/blog/vantelin-dome-nagoya-guide" },
];

export default function Page() {
  return (
    <OshiArticleLayout
      post={post}
      theme="befirst"
      heading={
        <>
          BE:FIRST 5周年ドームツアー <mark>グッズ</mark>ガイド
        </>
      }
      heroLead="東京・大阪公演のグッズ整理券（抽選）は 12/27(日) で受付が終わり、結果は 12/29(火) 15:00 の予定です。整理券がない人も、案内が終わったあとに買える予定。東京ドームは11:00、京セラドーム大阪は10:00から販売です。「BE:FIRST 5th Anniversary DOME TOUR 2027」のグッズの買い方、19種の価格、購入制限、AnyPASS の発券日を、公式の案内だけでまとめました。"
      stickers={["整理券の結果 12/29 15:00", "5ドーム10公演", "グッズ19種", "AnyPASS"]}
      heroExtra={
        <LiveCountdown
          shows={[
            { label: "グッズ整理券 抽選結果（予定）", start: "2026-12-29T15:00:00+09:00" },
            { label: "東京ドーム 1/11 開演", start: "2027-01-11T17:00:00+09:00" },
            { label: "京セラドーム大阪 1/16 開演", start: "2027-01-16T17:00:00+09:00" },
            { label: "バンテリンドーム 4/4 開演", start: "2027-04-04T17:00:00+09:00" },
          ]}
        />
      }
      unofficialNote="この記事は、BE:FIRST 公式サイトのツアーページ（SCHEDULE・TICKET・MERCHANDISE・NOTES）と BMSG 公式ショップの情報をもとに ToolBoxJP 編集部がまとめた非公式のガイドです。アーティスト・主催者とは関係ありません。出かける前に必ず公式の最新情報を確認してください（2026年12月28日時点）。"
    >
      <p>
        デビュー5周年の BE:FIRST が回るドームツアーは、<strong>2027年1/11・12 の東京ドーム</strong>から始まり、京セラドーム大阪・みずほPayPayドーム福岡・ベルーナドームを経て、<strong>4/3・4 のバンテリンドーム ナゴヤ</strong>まで5会場10公演。チケットの一般発売は 12/19(土) 10:00 から始まっています（先着順）。
      </p>

      <Tldr
        items={[
          <><strong>会場グッズの整理券は LINE で抽選</strong>。東京・大阪の受付は 12/27(日) 23:59 で終了。結果は 12/29(火) 15:00 の予定</>,
          <>販売開始は東京ドーム 11:00、京セラドーム大阪 10:00。<strong>チケットがない人は開演時間のあと</strong>から買える</>,
          <>5ドーム10公演。東京・大阪・福岡は開場15:00・開演17:00、ベルーナドームは14:30／17:00</>,
          <>ツアーグッズ18種＋ライトスティック VER.2（5,500円）。1つずつ買うと {yen(TOTAL)}</>,
          <>入場はアプリ「AnyPASS」の電子チケットだけ。顔写真の登録はいらない</>,
          <>ライトスティックとタオルは胸の高さで。非公式のペンライト・うちわ・ボードは使えない</>,
          <>会場にクロークはない。荷物は少なめに</>,
        ]}
      />

      <MochicoListCard items={list.items} campaign={CAMPAIGN} placement="intro" href={list.listUrl} tour={TOUR} goodsCount={list.items.length} />

      <Toc items={TOC} />

      <H2 id="schedule" num={1}>
        5ドーム10公演の日程と開場・開演
      </H2>
      <div className={s.tableWrap} role="region" aria-label="ドームツアーの日程" tabIndex={0}>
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
              <tr key={r.date}>
                <th scope="row">{r.date}</th>
                <td>{r.href ? <Link href={r.href}>{r.venue}</Link> : r.venue}</td>
                <td>{r.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className={s.tableNote}>出典：BE:FIRST 公式サイト ツアーページ「SCHEDULE」（2026年12月20日確認）。開場・開演時間は変わることがあります。</p>
      <TravelFrame slug={post.slug} />

      <Stats
        items={[
          { num: <>10<small>公演</small></>, label: "5つのドーム（1/11〜4/4）" },
          { num: <>19<small>種</small></>, label: "ツアーグッズ18種＋ライトスティック" },
          { num: yen(TOTAL), label: "1つずつ買ったときの合計" },
        ]}
      />

      <H2 id="goods" num={2}>
        グッズ19種の価格と予算計算
      </H2>
      <p>ツアーページの「MERCHANDISE」に並ぶ18種と、公式ライトスティック VER.2 です。欲しいものにチェックを入れると合計が出ます。</p>
      <GoodsBudget items={list.items} listHref={list.listUrl ?? "/mochico"} listLabel="このリストを Mochico で使う（無料）" campaign={CAMPAIGN} />
      <p className={s.tableNote}>
        価格は BE:FIRST 公式サイトのツアーページ「MERCHANDISE」と BMSG 公式ショップで 2026年12月20日に確認。Random Photo Card は1回分で計算しています。
      </p>
      <ul>
        <li>
          <strong>アパレル</strong>：Velour Track Jacket（15,000円・M/L）と Velour Track Pants（10,000円・M/L）のセットアップ、Tour Tee（4,800円）、Long Sleeve Tee（5,800円）はどちらも S〜XL。
        </li>
        <li>
          <strong>タオル2種</strong>：Tour Towel の「Logo」と「Comic」（各2,800円、約34×85cm、綿100%）。
        </li>
        <li>
          <strong>種類があるもの</strong>：Blistaz（全6種・1,300円）、Pin Set（2個セット・全4種・1,200円）、2-Way Strap（全7種・1,800円）。
        </li>
        <li>
          <strong>ランダム</strong>：Random Photo Card（500円）。フォトカードとステッカーのセットです。
        </li>
        <li>
          <strong>BESTY 限定</strong>：thank U BESTY Silicone Band YE（1,000円）。
        </li>
        <li>
          <strong>会場で加わるもの</strong>：メンバープロデュースグッズと、会場ごとにデザインが違う Socks。価格は会場販売のお知らせに書かれていないため、上の合計には入れていません。
        </li>
        <li>
          <strong>ライトスティック VER.2</strong>（5,500円）は、BMSG 公式ショップでは 12/20 時点で SOLD OUT です。
        </li>
      </ul>

      <H2 id="venue" num={3}>
        会場販売の時間と整理券（東京・大阪）
      </H2>
      <div className={s.tableWrap} role="region" aria-label="会場販売の開始時間" tabIndex={0}>
        <table className={s.table}>
          <thead>
            <tr>
              <th scope="col">会場</th>
              <th scope="col">日にち</th>
              <th scope="col">販売開始</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">東京ドーム</th>
              <td>1/11(月・祝)・12(火)</td>
              <td>11:00〜</td>
            </tr>
            <tr>
              <th scope="row">京セラドーム大阪</th>
              <td>1/16(土)・17(日)</td>
              <td>10:00〜</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className={s.tableNote}>出典：BE:FIRST 公式サイト「会場販売と東京・大阪公演の整理券配布について」（2026年12月23日発表・12月25日確認）。</p>
      <h3>整理券の流れ（東京・大阪の受付は終了）</h3>
      <ol>
        <li>LINE で「BMSG 整理券」を友だち追加する。</li>
        <li>
          <strong>12/25(金) 18:00〜12/27(日) 23:59</strong> に、自分がチケットを持っている公演を申し込む形でした（<strong>受付は終了</strong>）。当選は1公演につき1枚までです。
        </li>
        <li>
          抽選結果は <strong>12/29(火) 15:00（予定）</strong>。
        </li>
        <li>当日は呼出番号を LINE で確認し、入場できるようになると届く QR コードを見せて入ります。</li>
      </ol>
      <p>
        <strong>申し込めなかった人・外れた人</strong>も、その日のチケットを持っていれば、整理券の人の案内が終わったあとに買える予定です。始まる時刻は決まっていないので、時間に余裕を持って向かいましょう。
      </p>
      <Card kind="caution" label="チケットの有無で買える時間が違う">
        <p>
          整理券で買えるのは、<strong>その日のチケットを持っている人だけ</strong>です。整理券の案内が終わると、整理券がないチケット所持者への販売が始まる予定です。<strong>チケットがない人は、その公演の開演時間のあと</strong>から買えます。終演後の販売もあります。
        </p>
      </Card>
      <h3>購入制限と特典</h3>
      <ul>
        <li>
          <strong>1人1点まで</strong>：ライトスティック VER.2、Socks、メンバープロデュースの一部（Sou・Chair・N／KUBO’S PANTS／熱封屋／滑る！流れる！納涼そうめんパーク／首飾り Lv.3）。
        </li>
        <li>
          <strong>1人5点まで</strong>：OneCharmSow。<strong>1人10点まで</strong>：Random Photo Card。
        </li>
        <li>そのほかは1人3点まで（メンバー別の商品はメンバーごとに3点まで）。</li>
        <li>
          <strong>特典ステッカー</strong>：1回の会計で税込5,000円以上買うともらえます（会場ごとに違うデザイン・なくなり次第終了）。ライトスティックも対象で、レシートの合算はできません。
        </li>
        <li>開場30分前から開演までは、販売を一時中断することがあります。</li>
        <li>会場で買えなくても、メンバープロデュースグッズは1月中旬ごろに BMSG SHOP で受注販売が予定されています。</li>
      </ul>
      <Card kind="memo" label="まだ発表されていないこと">
        <p>会場の支払い方法は「後日ご案内」とされています。福岡・ベルーナドーム・ナゴヤの販売時間と整理券も、12/28 時点では案内がありません。</p>
      </Card>
      <Card kind="memo" label="ファンクラブ・B-Town のブース">
        <p>
          各公演日、物販ブースが始まってから終演の30分後まで、ドームの会場にファンクラブ「BESTY」と「B-Town」のブースが出ます。<strong>その日のチケットがなくても行けます</strong>。12/27〜4/4 に入会した人と、紹介した会員には特典があります（BESTY はアクリルカラビナかアクリルキーリングのどちらか。全公演を通して1回だけ・なくなり次第終了）。
        </p>
      </Card>

      <ArticleAd />

      <H2 id="ticket" num={4}>
        チケット（AnyPASS・SS席特典）
      </H2>
      <ul>
        <li>
          <strong>料金（税込）</strong>：SS席 31,500円、一般指定席・着席指定席 16,500円、注釈付き指定席 15,500円。1公演1人4枚まで。
        </li>
        <li>
          <strong>SS席の特典</strong>：セーフティポーチ・メッセージ入りポストカード・ミニトートバッグ・パス・ネックストラップ。公演当日に会場で渡され、後日の配送はありません。
        </li>
        <li>
          <strong>入場はアプリ「AnyPASS」だけ</strong>。同行者には AnyPASS でチケットを分配し、1人1枚持って入ります。顔写真の登録はいりません。同行者が対応スマホを持っていない場合に限り、当日身分証を見せて入場します。
        </li>
        <li>
          <strong>発券（AnyPASS に表示される日時）</strong>：東京 1/11 は 12/28(月) 15:00〜、1/12 は 12/29(火) 15:00〜。大阪 1/16 は 1/2(土) 15:00〜、1/17 は 1/3(日) 15:00〜。福岡 2/13 は 1/30(土) 15:00〜、2/14 は 1/31(日) 15:00〜。
        </li>
        <li>
          <strong>SS席は全員の本人確認</strong>があります。運転免許証・マイナンバーカード・パスポートなど、顔写真付き身分証の原本を持っていきます（同行者も）。
        </li>
        <li>申込時の氏名・連絡先と来場者が一致しないと入場できません。</li>
        <li>
          <strong>公式リセール「AnyPASS STORE」</strong>：行けなくなった人のチケットを定価で買えます（先着順）。東京 1/11 は 12/29(火) 12:00〜1/11 8:59、1/12 は 12/30(水) 12:00〜1/12 8:59。大阪 1/16 は 1/3(日) 12:00〜1/16 8:59、1/17 は 1/4(月) 12:00〜1/17 8:59。福岡 2/13 は 1/31(日)、2/14 は 2/1(月)、ベルーナドーム 3/6 は 2/21(日)、3/7 は 2/22(月) の各 12:00 から公演日の 8:59 まで。ナゴヤは後日案内です。SS席を買えるのは BESTY か B-Town〈Architect / Resident〉の会員だけ（同行者も）。
        </li>
      </ul>

      <H2 id="rules" num={5}>
        応援グッズのルールと注意
      </H2>
      <Card kind="caution" label="ライトスティックとタオルは胸の高さで">
        <p>
          公式のライトスティック・タオルは<strong>胸の高さ</strong>で使います。頭の上で使うと後ろの人の視界をふさぎます。非公式のペンライト・サイリウム・LED カチューシャ・LED ボード・手作りボード・うちわ・風船などは使えません。
        </p>
      </Card>
      <ul>
        <li>会場にクロークはありません。入場時に手荷物検査をすることがあります。</li>
        <li>許可のない撮影・録画・録音は禁止。泥酔しての入場、入り待ち・出待ちもできません。</li>
        <li>ファンレター・プレゼント・フラワースタンドは受け取ってもらえません。</li>
        <li>転売などが分かった場合、当日その席の本人確認があります。</li>
      </ul>
      <Bubble>ドームは広いから、ライトスティックの電池は新品に。クロークがないので、上着は小さくたためるものがいいね。</Bubble>

      <H2 id="items" num={6}>
        持ち物チェックリスト
      </H2>
      <Checklist
        title="BE:FIRST ドームツアーの持ち物"
        icon={<Zap size={18} strokeWidth={2} />}
        items={[
          { must: true, text: "AnyPASS を入れたスマホとモバイルバッテリー", why: "電子チケットでしか入れない" },
          { must: true, text: "公式ライトスティック（VER.2）", why: "非公式のペンライトは使えない" },
          { text: "顔写真付きの身分証", why: "SS席は全員の本人確認がある。同行者がスマホを持っていない場合も必要" },
          { text: "小さくたためる上着", why: "クロークがない" },
        ]}
      />

      <MochicoListCard items={list.items} campaign={CAMPAIGN} placement="footer" href={list.listUrl} tour={TOUR} goodsCount={list.items.length} note="Blistaz や 2-Way Strap のように種類があるものも、持っているものを記録しておくと次のドームで迷いません。" />

      <MochicoNudge title="5周年のグッズを記録" campaign={CAMPAIGN}>
        <p>Mochico（モチコ）は、ライブのグッズを公演ごとに記録できる無料のツールです。Random Photo Card のダブりもすぐ分かります。</p>
      </MochicoNudge>

      <OfficialLinks
        items={[
          { href: "https://befirst.tokyo/tour/dometour2027/", title: "DOME TOUR 2027 ツアーページ（日程・グッズ・注意事項）", icon: <Ticket size={18} strokeWidth={2} /> },
          { href: "https://bmsg.shop/", title: "BMSG 公式ショップ", icon: <ShoppingBag size={18} strokeWidth={2} /> },
          { href: "https://l-tike.com/befirst/", title: "ローソンチケット（一般発売）", icon: <Zap size={18} strokeWidth={2} /> },
        ]}
      />
      <Sources
        items={[
          { href: "https://befirst.tokyo/tour/dometour2027/news/124/", label: "BE:FIRST 公式サイト「公式リセールサービス『AnyPASS STORE』のご案内」（2026年12月25日）" },
          { href: "https://befirst.tokyo/tour/dometour2027/", label: "BE:FIRST 公式サイト「5th Anniversary DOME TOUR 2027」（SCHEDULE・TICKET・MERCHANDISE・NOTES・FAQ）2026年12月20日確認" },
          { href: "https://befirst.tokyo/tour/dometour2027/news/128/", label: "BE:FIRST 公式サイト「BE:FIRST Official Fan Club / B-Town ブースのご案内」（2026年12月27日）2026年12月28日確認" },
          { href: "https://befirst.tokyo/tour/dometour2027/news/113/", label: "BE:FIRST 公式サイト「OFFICIAL MERCHANDISE 会場販売と東京・大阪公演の整理券配布について」2026年12月25日確認" },
          { href: "https://befirst.tokyo/tour/dometour2027/news/121/", label: "BE:FIRST 公式サイト「AnyPASSチケット発券・ご入場に関するご案内」2026年12月25日確認" },
          { href: "https://befirst.tokyo/tour/dometour2027/news/107/", label: "BE:FIRST 公式サイト「一般発売のお知らせ」2026年12月20日確認" },
          { href: "https://bmsg.shop/search?q=LIGHT+STICK+VER.2", label: "BMSG 公式ショップ「BE:FIRST OFFICIAL LIGHT STICK VER.2」2026年12月20日確認" },
        ]}
      />
    </OshiArticleLayout>
  );
}
