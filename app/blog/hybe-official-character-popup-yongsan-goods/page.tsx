import Link from "next/link";
import { ShoppingBag, Ticket } from "lucide-react";
import { getBlogPost } from "@/data/blog-posts";
import { mochicoArticleMeta } from "../_components/mochico/meta";
import { ArticleAd, Bubble, Card, Checklist, H2, MochicoNudge, OfficialLinks, OshiArticleLayout, Sources, Stats, Tldr, Toc, oshiStyles as s, type TocItem } from "../_components/oshi/OshiArticle";
import { GoodsBudget } from "../_components/oshi/LiveWidgets";
import { Course, DontMiss, HeroNumbers, ListCta, SumRows, priceOf, sumItems, yen } from "../_components/oshi/GoodsFeature";
import { LIVE_LISTS } from "../_components/oshi/live-lists";

const SLUG = "hybe-official-character-popup-yongsan-goods";
const post = getBlogPost(SLUG)!;
const list = LIVE_LISTS.hybechara;
const items = list.items;
const LIST_URL = list.listUrl!;
const p = (name: string) => priceOf(items, name);
const TOTAL = sumItems(items);

/** ウォン価格（Mochico のリストの備考と同じ） */
const GROUPS: { title: string; artist?: string; rows: { name: string; won: number; random?: boolean }[] }[] = [
  {
    title: "PPULBATU",
    artist: "TOMORROW X TOGETHER",
    rows: [
      { name: "PPULBATU Plush Keyring", won: 26000 },
      { name: "PPULBATU Coin Pouch", won: 24000 },
      { name: "PPULBATU Figure (Original Ver.)", won: 24000 },
      { name: "PPULBATU Lucky Draw (Wappen)", won: 8000, random: true },
    ],
  },
  {
    title: "ENCHIN",
    artist: "ENHYPEN",
    rows: [
      { name: "ENCHIN Plush Keyring", won: 26000 },
      { name: "ENCHIN Photocard Holder", won: 20000 },
      { name: "ENCHIN Pouch", won: 29000 },
      { name: "ENCHIN Lucky Draw (Cushion Keyring)", won: 11000, random: true },
    ],
  },
  {
    title: "DEARLiT",
    artist: "ILLIT",
    rows: [
      { name: "DEARLiT Plush Keyring", won: 26000 },
      { name: "DEARLiT Scrunchie", won: 20000 },
      { name: "DEARLiT Plush Pouch", won: 26000 },
      { name: "DEARLiT Lucky Draw (Lucky Keyring)", won: 10000, random: true },
    ],
  },
  {
    title: "Gliddy",
    artist: "EVAN",
    rows: [
      { name: "Gliddy Plush Keyring", won: 26000 },
      { name: "Gliddy Reversible Pouch", won: 29000 },
      { name: "Gliddy Photocard Holder", won: 20000 },
      { name: "Gliddy Lucky Draw (Keycap Keyring)", won: 10000, random: true },
    ],
  },
  {
    title: "FIM'S CLUB",
    artist: "LE SSERAFIM",
    rows: [
      { name: "FIM'S CLUB Plush Keyring", won: 25000 },
      { name: "FIM'S CLUB Face Pouch", won: 24000 },
      { name: "FIM'S CLUB Photocard Holder", won: 15000 },
      { name: "FIM'S CLUB Lucky Draw (Cleaner Keyring)", won: 10000, random: true },
    ],
  },
  {
    title: "MINITEEN",
    artist: "SEVENTEEN",
    rows: [
      { name: "MINITEEN Magnet Keyring", won: 28000 },
      { name: "MINITEEN Coin Pouch", won: 24000 },
      { name: "MINITEEN Plush Pen", won: 13000 },
      { name: "MINITEEN Lucky Draw (Magnet)", won: 10000, random: true },
    ],
  },
  {
    title: "Twimi",
    artist: "TWS",
    rows: [
      { name: "Twimi Face Plush Keyring", won: 25000 },
      { name: "Twimi Face Cushion", won: 38000 },
      { name: "Twimi Photocard Holder", won: 24000 },
      { name: "Twimi Lucky Draw (Can Badge)", won: 5000, random: true },
    ],
  },
  {
    title: "BBNEXDO",
    artist: "BOYNEXTDOOR",
    rows: [
      { name: "BBNEXDO Plush Keyring", won: 26000 },
      { name: "BBNEXDO Mirror Keyring", won: 20000 },
      { name: "BBNEXDO Cushion", won: 43000 },
      { name: "BBNEXDO Lucky Draw (Figure)", won: 24000, random: true },
    ],
  },
  {
    title: "キオスク",
    rows: [
      { name: "Card Cover Sticker（キオスク）", won: 6000 },
      { name: "Name Sticker（キオスク）", won: 3000 },
    ],
  },
];
const ROWS = GROUPS.flatMap((g) => g.rows);
if (ROWS.length !== items.length) throw new Error(`HYBE キャラクターの表とリストの点数が違います（${ROWS.length}／${items.length}）`);
const TOTAL_WON = ROWS.reduce((a, r) => a + r.won, 0);
const CHARACTERS = GROUPS.filter((g) => g.artist);
const won = (n: number) => `${n.toLocaleString("ja-JP")}ウォン`;
const groupWon = (g: (typeof GROUPS)[number]) => g.rows.reduce((a, r) => a + r.won, 0);
const groupYen = (g: (typeof GROUPS)[number]) => g.rows.reduce((a, r) => a + p(r.name), 0);

export const metadata = mochicoArticleMeta(post, [
  "HYBE キャラクター ポップアップ",
  "HYBE 龍山 ポップアップ 2027",
  "PPULBATU グッズ 値段",
  "ENCHIN グッズ 値段",
  "MINITEEN ポップアップ ソウル",
  "FIM'S CLUB グッズ",
  "Twimi グッズ",
  "BBNEXDO グッズ",
]);

const TOC: TocItem[] = [
  { id: "when", label: "日程と場所、入り方" },
  { id: "oshi", label: "推し別の合計" },
  { id: "price", label: "全34点の値段（ウォンと円の目安）" },
  { id: "random", label: "ランダムのLucky Draw" },
  { id: "course", label: "5,000円・1万円以内の組み合わせ" },
  { id: "items", label: "行く前に確かめること" },
];

export default function Page() {
  return (
    <OshiArticleLayout
      post={post}
      theme="hybechara"
      heading={
        <>
          HYBE <span style={{ whiteSpace: "nowrap" }}>公式キャラクター</span>
          <span style={{ whiteSpace: "nowrap" }}>POP-UP</span> <mark style={{ whiteSpace: "nowrap" }}>グッズ34点</mark>の値段
        </>
      }
      heroLead={`PPULBATU、ENCHIN、MINITEEN など、HYBE のアーティストの公式キャラクター8つが、ソウルの龍山に集まります。グッズは全34点。推しのキャラクターだけをそろえた場合の合計も、ウォンと円の目安で出しました。`}
      stickers={["ソウル・HYBE龍山", "1/8〜1/20", "8キャラクター", "全34点"]}
      heroExtra={
        <HeroNumbers
          count={items.length}
          total={TOTAL}
          totalNote={`${won(TOTAL_WON)}を円に直した目安`}
          days={[
            { label: "POP-UPの初日まで", at: "2027-01-08T11:00:00+09:00", dateLabel: "1/8(金) 11:00" },
            { label: "POP-UPの最終日まで", at: "2027-01-20T20:00:00+09:00", dateLabel: "1/20(水) 20:00 まで" },
          ]}
        />
      }
      unofficialNote="この記事は、Weverse の公式の利用案内と、Mochico のリストに登録した価格をもとに ToolBoxJP 編集部がまとめた非公式のガイドです。HYBE・各レーベル・アーティストとは関係ありません。円の金額は100ウォン＝12.153円（2026年12月30日）で計算した目安です。"
    >
      <ListCta href={LIST_URL} campaign={SLUG} placement="intro" title="8キャラ分、画像を見ながら選ぶ" button="34点のリストを開く">
        画像と円の目安つきのリストです。「欲しい」を付けると合計が出るので、推しが2組いても予算がすぐわかります。
      </ListCta>

      <Tldr
        items={[
          <>期間は <strong>2027年1/8(金)〜1/20(水)、11:00〜20:00</strong>。場所はソウルの HYBE 龍山1階</>,
          <>入場は <strong>Weverse での事前予約制（1人週1回まで）</strong>、支払いは<strong>カードと Samsung Pay・Apple Pay だけ</strong></>,
          <>入場は <strong>ログインした画面のQRコード</strong>で。スクリーンショットは使えず、20分以上の遅れは入場できません</>,
        ]}
      />

      <Toc items={TOC} />

      <H2 id="when" num={1}>
        日程と場所、入り方
      </H2>
      <div className={s.tableWrap} role="region" aria-label="POP-UPの案内" tabIndex={0}>
        <table className={s.table}>
          <tbody>
            <tr>
              <th scope="row">期間</th>
              <td>2027年1月8日(金)〜20日(水)</td>
            </tr>
            <tr>
              <th scope="row">時間</th>
              <td>11:00〜20:00（日本と時差なし）</td>
            </tr>
            <tr>
              <th scope="row">場所</th>
              <td>
                HYBE 龍山 1階
                <br />
                <small>ソウル市 龍山区 漢江大路42</small>
              </td>
            </tr>
            <tr>
              <th scope="row">入場</th>
              <td>Weverse の専用ページでの事前予約制</td>
            </tr>
            <tr>
              <th scope="row">支払い</th>
              <td>カード、Samsung Pay、Apple Pay（現金とQRコード決済は不可）</td>
            </tr>
          </tbody>
        </table>
      </div>
      <h3>予約と入場の決まり</h3>
      <ul>
        <li>予約の受付は2026年12月29日(火)13:00に始まっています。Weverse のアカウントでログインして、専用ページから申し込みます。</li>
        <li>1つの予約で入れるのは1人だけです。<strong>予約と利用は1人週1回まで</strong>です。</li>
        <li>予約できる年齢は、アクセスする国・地域で決まります。韓国は満14歳以上、アメリカは満13歳以上、その他の国・地域は満16歳以上です。</li>
        <li>入場には、ログインした画面のQRコードが必要です。<strong>スクリーンショットでは入れません。</strong></li>
        <li>予約時間の10分前から、店の横の屋外スペースで待ちます。<strong>20分以上遅れると入れません。</strong></li>
        <li>中にいられるのは最大1時間で、再入場はできません。</li>
      </ul>
      <p>
        満席でも、キャンセルが出るとまた予約できるようになります。当日に空きがあれば、その場で予約して入ることもできます。予約の変更は、いったんキャンセルしてから取り直す形です。
      </p>
      <Card kind="info" label="まだ確かめられていないこと（12/30時点）">
        <p>
          公式の利用案内には、グッズの値段、商品ごとの購入数の上限、購入特典の内容は書かれていません。購入数の上限は会場で確認できます。
        </p>
      </Card>

      <H2 id="oshi" num={2}>
        推し別の合計
      </H2>
      <p>キャラクターごとに4点ずつ。1つずつ全部買った場合の合計です。</p>
      <SumRows rows={CHARACTERS.map((g) => ({ label: g.title, note: `${g.artist}・${won(groupWon(g))}`, value: groupYen(g) }))} />
      <p>
        ランダムの Lucky Draw は、1回分だけを数えています。どのキャラクターも、ぬいぐるみキーリングは25,000〜26,000ウォンです。MINITEEN だけは、マグネット型のキーリングで28,000ウォンです。
      </p>

      <ArticleAd />

      <H2 id="price" num={3}>
        全34点の値段（ウォンと円の目安）
      </H2>
      <div className={s.tableWrap} role="region" aria-label="グッズの値段" tabIndex={0}>
        <table className={s.table}>
          <thead>
            <tr>
              <th scope="col">グッズ</th>
              <th scope="col">値段</th>
            </tr>
          </thead>
          {GROUPS.map((g) => (
            <tbody key={g.title}>
              <tr>
                <th scope="colgroup" colSpan={2}>
                  {g.title}
                  {g.artist && `（${g.artist}）`}
                </th>
              </tr>
              {g.rows.map((r) => (
                <tr key={r.name}>
                  <th scope="row">
                    {r.name}
                    {r.random && (
                      <>
                        <br />
                        <small>ランダム</small>
                      </>
                    )}
                  </th>
                  <td>
                    <span style={{ whiteSpace: "nowrap" }}>{won(r.won)}</span>
                    <br />
                    <small>約{yen(p(r.name))}</small>
                  </td>
                </tr>
              ))}
            </tbody>
          ))}
        </table>
      </div>
      <p className={s.tableNote}>Mochico のリストに登録した価格です（2026年12月30日時点）。公式の利用案内に値段は載っておらず、公式の価格表との照合はできていません。会場の表示と違うときは、会場の値段が正しいものです。</p>
      <Stats
        items={[
          { num: won(TOTAL_WON), label: "全34点を1つずつ" },
          { num: `約${yen(TOTAL)}`, label: "円に直した目安" },
        ]}
      />
      <h3>チェックして予算を出す（円の目安）</h3>
      <GoodsBudget items={items} listHref={LIST_URL} listLabel="選んだら Mochico に残す" campaign={SLUG} />

      <H2 id="random" num={4}>
        ランダムのLucky Draw
      </H2>
      <p>どのキャラクターにも、中身を選べない Lucky Draw が1つずつあります。1回の値段は、中身によって違います。</p>
      <SumRows
        rows={CHARACTERS.flatMap((g) => g.rows.filter((r) => r.random))
          .sort((a, b) => a.won - b.won)
          .map((r) => ({ label: r.name, note: won(r.won), value: p(r.name) }))}
      />
      <Bubble>いちばん安いのは Twimi の缶バッジ、いちばん高いのは BBNEXDO のフィギュア。全部で何種類あるかは、まだ確認できていないよ。</Bubble>

      <H2 id="course" num={5}>
        5,000円・1万円以内の組み合わせ
      </H2>
      <Course label="5,000円以内" title="推しのぬいぐるみと、運だめし1回" items={items} lines={[{ name: "ENCHIN Plush Keyring" }, { name: "ENCHIN Lucky Draw (Cushion Keyring)", note: "ランダム" }]}>
        ENCHIN の例です。ほかのキャラクターでも、ぬいぐるみキーリングと Lucky Draw の組み合わせはだいたい同じ金額です（BBNEXDO は約6,000円）。
      </Course>
      <Course label="1万円以内" title="2組の推しを1つずつ" items={items} lines={[{ name: "MINITEEN Magnet Keyring" }, { name: "MINITEEN Plush Pen" }, { name: "Twimi Face Plush Keyring" }, { name: "Twimi Lucky Draw (Can Badge)", note: "ランダム" }]}>
        MINITEEN と Twimi の例です。どれも小さく、機内に持ち込む荷物にも入れやすいものを選びました。
      </Course>

      <H2 id="items" num={6}>
        行く前に確かめること
      </H2>
      <DontMiss
        items={[
          { tag: "予約", title: "飛行機より先に、予約の空きを見る", text: "各回に人数の上限があります。当日枠は空きがあるときだけなので、日程を決める前に予約してください。" },
          { tag: "支払い", title: "現金だけで行かない", text: "現金とQRコード決済は使えません。本人名義でないカードは使えない場合があるので、自分のカードを用意してください。" },
          { tag: "売り切れ", title: "34点が全部そろっているとは限らない", text: "公式の案内には、すべての商品が早く品切れになる場合があると書かれています。" },
        ]}
      />
      <Checklist
        title="HYBE龍山へ行く準備"
        icon={<ShoppingBag size={18} strokeWidth={2} />}
        items={[
          { must: true, text: "Weverse のアカウントと、ログインしたスマホ", why: "予約と入場、会計でQRコードを見せるため" },
          { must: true, text: "海外で使える自分名義のカード", why: "現金は使えない" },
          { text: "充電器と通信手段", why: "QRコードの画面を現地で開くため" },
        ]}
      />

      <ListCta href={LIST_URL} campaign={SLUG} placement="footer" title="Lucky Drawで出たものを、忘れないうちに" button="キャラクターPOP-UPのリストを開く">
        何が出たかをその場で記録しておくと、友だちとの交換もすぐに決まります。
      </ListCta>
      <MochicoNudge title="推しが何組いても、まとめて管理" campaign={SLUG}>
        <p>
          Mochico（モチコ）は、イベントごとにグッズを記録できる無料のツールです。<Link href="/blog/random-goods-management">ランダムグッズの管理のコツ</Link>もどうぞ。
        </p>
      </MochicoNudge>
      <p>
        日本の公演のグッズは「<Link href="/blog/enhypen-blood-saga-tokyo-dome-goods">ENHYPEN</Link>」「<Link href="/blog/txt-steal-the-wind-fukuoka-goods">TOMORROW X TOGETHER</Link>」「<Link href="/blog/illit-press-start-encore-goods">ILLIT</Link>」にまとめています。
      </p>

      <OfficialLinks
        items={[
          { href: "https://weverse.io/txt/notice/42079", title: "公式の利用案内（Weverse・TXT）", icon: <Ticket size={18} strokeWidth={2} /> },
          { href: "https://weverse.io/tws/notice/42087", title: "公式の利用案内（Weverse・TWS）", icon: <Ticket size={18} strokeWidth={2} /> },
        ]}
      />
      <Sources
        items={[
          { href: LIST_URL, label: "Mochico のグッズリスト（ウォン価格、2026年12月30日登録）" },
          { href: "https://weverse.io/txt/notice/42079", label: "Weverse「HYBE MUSIC GROUP OFFICIAL CHARACTER POP-UPのご利用案内」（日程・場所・予約・入場・支払い、2026年12月30日確認）" },
          { href: "https://sports.khan.co.kr/en/article/202610221211007/", label: "スポーツ京郷（Gliddy が EVAN の公式キャラクターであること）" },
          { href: "https://sports.khan.co.kr/en/article/202609221829007", label: "スポーツ京郷（Twimi が TWS の公式キャラクターであること）" },
        ]}
      />
    </OshiArticleLayout>
  );
}
