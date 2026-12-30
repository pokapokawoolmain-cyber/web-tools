import Link from "next/link";
import { CalendarDays, MapPin, ShoppingBag } from "lucide-react";
import { getBlogPost } from "@/data/blog-posts";
import { mochicoArticleMeta } from "../_components/mochico/meta";
import { ArticleAd, Bubble, Card, Checklist, H2, MochicoNudge, OfficialLinks, OshiArticleLayout, Sources, Stats, Tldr, Toc, oshiStyles as s, type TocItem } from "../_components/oshi/OshiArticle";
import { GoodsBudget } from "../_components/oshi/LiveWidgets";
import { Course, HeroNumbers, ListCta, SumRows, priceOf, sumItems, yen } from "../_components/oshi/GoodsFeature";
import { LIVE_LISTS } from "../_components/oshi/live-lists";

const SLUG = "bigbang-xx-cosmos-kuala-lumpur-popup-goods";
const post = getBlogPost(SLUG)!;
const list = LIVE_LISTS.bigbangkl;
const items = list.items;
const LIST_URL = list.listUrl!;
const p = (name: string) => priceOf(items, name);
const TOTAL = sumItems(items);

/** リンギット価格（Mochico のリストの備考と同じ） */
const GROUPS: { title: string; rows: { name: string; rm: number }[] }[] = [
  {
    title: "クアラルンプール限定",
    rows: [
      { name: "TOUR BRACELET SET - KUALA LUMPUR EDITION", rm: 37 },
      { name: "T-SHIRT - KUALA LUMPUR EDITION", rm: 250 },
      { name: "NAME TAG - KUALA LUMPUR EDITION", rm: 95 },
      { name: "ECO BAG - KUALA LUMPUR EDITION", rm: 110 },
      { name: "ZIP-UP HOODIE - KUALA LUMPUR EDITION", rm: 650 },
    ],
  },
  {
    title: "ペンライトまわり",
    rows: [
      { name: "OFFICIAL LIGHT STICK 20TH ANNIVERSARY EDITION", rm: 250 },
      { name: "OFFICIAL LIGHT STICK KEYRING 20TH ANNIVERSARY EDITION", rm: 120 },
      { name: "LIGHT STICK HAND STRAP", rm: 85 },
      { name: "LIGHT STICK CROSS STRAP", rm: 82 },
      { name: "LIGHT STICK PIN BADGE", rm: 48 },
      { name: "LIGHT STICK CLICKER KEYRING", rm: 90 },
    ],
  },
  {
    title: "ウェア",
    rows: [
      { name: "TOUR HOODIE", rm: 540 },
      { name: "HOODIE", rm: 500 },
      { name: "VINTAGE HOODIE", rm: 680 },
      { name: "VINTAGE ZIP-UP HOODIE", rm: 760 },
      { name: "SETLIST T-SHIRT", rm: 250 },
      { name: "VINTAGE T-SHIRT", rm: 270 },
      { name: "LAYERED T-SHIRT", rm: 475 },
      { name: "UNIFORM JERSEY #20", rm: 460 },
      { name: "JERSEY", rm: 460 },
      { name: "WINDBREAKER", rm: 580 },
      { name: "TRACK JACKET", rm: 670 },
      { name: "JACKET", rm: 680 },
      { name: "COTTON JACKET", rm: 890 },
    ],
  },
  {
    title: "帽子・スカーフ・アクセサリー",
    rows: [
      { name: "TWO-TONE BALLCAP", rm: 180 },
      { name: "BALLCAP", rm: 200 },
      { name: "SNAPBACK", rm: 200 },
      { name: "TOUR BANDANA", rm: 130 },
      { name: "BIG BANDANA", rm: 185 },
      { name: "TWILLY SCARF", rm: 130 },
      { name: "BRACELET", rm: 130 },
      { name: "NECKLACE", rm: 145 },
      { name: "HAIR CLIP", rm: 145 },
    ],
  },
  {
    title: "バッグ・ポーチ・旅行用品",
    rows: [
      { name: "TOUR REUSABLE BAG M", rm: 23 },
      { name: "TOUR REUSABLE BAG L", rm: 28 },
      { name: "CANVAS TOTE BAG BLACK", rm: 110 },
      { name: "CANVAS TOTE BAG GREY", rm: 110 },
      { name: "SHOULDER BAG", rm: 210 },
      { name: "TOTE BAG", rm: 370 },
      { name: "TRAVEL FOLDING BAG", rm: 190 },
      { name: "MULTI POUCH", rm: 100 },
      { name: "METAL LUGGAGE TAG", rm: 65 },
      { name: "FLIGHT SET", rm: 115 },
    ],
  },
  {
    title: "キーリング・小物",
    rows: [
      { name: "PLUSH KEYCHAIN", rm: 119 },
      { name: "PLUSH KEYRING", rm: 85 },
      { name: "KEYCAP KEYRING 1KEY", rm: 45 },
      { name: "KEYCAP KEYRING 3KEYS", rm: 70 },
      { name: "MINI JACKET KEYRING", rm: 130 },
      { name: "MINI POUCH KEYRING", rm: 155 },
      { name: "RHINESTONE CROWN KEYRING", rm: 210 },
      { name: "METAL CARABINER", rm: 80 },
      { name: "PHONE WRISTLET", rm: 95 },
      { name: "STICKER PACK", rm: 20 },
      { name: "ALBUM BADGE COLLECTION", rm: 280 },
    ],
  },
  {
    title: "タオル・家で使うもの・音の出るもの",
    rows: [
      { name: "TOUR SLOGAN TOWEL", rm: 50 },
      { name: "OUTDOOR SLIPPERS", rm: 135 },
      { name: "BIG TOWEL", rm: 190 },
      { name: "TABLE CLOCK", rm: 185 },
      { name: "MAGNETIC GRIP BT SPEAKER", rm: 320 },
      { name: "IN-EAR EARPHONES", rm: 270 },
    ],
  },
];
const ROWS = GROUPS.flatMap((g) => g.rows);
if (ROWS.length !== items.length) throw new Error(`BIGBANG クアラルンプールの表とリストの点数が違います（${ROWS.length}／${items.length}）`);
const TOTAL_RM = ROWS.reduce((a, r) => a + r.rm, 0);
const LIMITED = GROUPS[0].rows;
const LIMITED_RM = LIMITED.reduce((a, r) => a + r.rm, 0);
const LIGHT = "OFFICIAL LIGHT STICK 20TH ANNIVERSARY EDITION";
const LIGHT_JP = priceOf(LIVE_LISTS.bigbang.items, "BIGBANG OFFICIAL LIGHT STICK 20TH ANNIVERSARY EDITION");
const rm = (n: number) => `RM${n.toLocaleString("en-US")}`;
const rmOf = (name: string) => ROWS.find((r) => r.name === name)!.rm;
/** 公式フォトカードは、1回の会計でRM220ごとに1枚 */
const cards = (n: number) => Math.floor(n / 220);
const sumRm = (names: string[]) => names.reduce((a, n) => a + rmOf(n), 0);

const COURSE_1 = ["TOUR BRACELET SET - KUALA LUMPUR EDITION", "NAME TAG - KUALA LUMPUR EDITION", "ECO BAG - KUALA LUMPUR EDITION"];
const COURSE_3 = [...COURSE_1, "T-SHIRT - KUALA LUMPUR EDITION", "PLUSH KEYCHAIN", "TOUR SLOGAN TOWEL"];

export const metadata = mochicoArticleMeta(post, [
  "BIGBANG クアラルンプール グッズ",
  "BIGBANG クアラルンプール ポップアップ",
  "BIGBANG マレーシア グッズ 値段",
  "BIGBANG XX COSMOS KUALA LUMPUR POP-UP",
  "LaLaport BBCC BIGBANG",
  "BIGBANG KUALA LUMPUR EDITION",
]);

const TOC: TocItem[] = [
  { id: "where", label: "場所と期間（KLには別の売場もある）" },
  { id: "limited", label: "KL限定の5点" },
  { id: "card", label: "RM220ごとの公式フォトカード" },
  { id: "price", label: "全60点の値段（リンギットと円の目安）" },
  { id: "course", label: "1万円・3万円以内の組み合わせ" },
  { id: "items", label: "行く前に確かめること" },
];

export default function Page() {
  return (
    <OshiArticleLayout
      post={post}
      theme="bigbang"
      heading={
        <>
          BIGBANG <span style={{ whiteSpace: "nowrap" }}>クアラルンプール</span>
          <span style={{ whiteSpace: "nowrap" }}>POP-UP</span> <mark style={{ whiteSpace: "nowrap" }}>グッズ60点</mark>の値段
        </>
      }
      heroLead={`ワールドツアー「XX : COSMOS」のPOP-UPが、1月2日からLaLaport BBCCで開かれます。全60点の値段をリンギットと円の目安で一覧にしました。「KUALA LUMPUR EDITION」の5点をそろえると${rm(LIMITED_RM)}、約${yen(LIMITED.reduce((a, r) => a + p(r.name), 0))}です。`}
      stickers={["👑 XX : COSMOS", "LaLaport BBCC 1/2〜1/17", "KL限定5点", "RM220でフォトカード"]}
      heroExtra={
        <HeroNumbers
          count={items.length}
          total={TOTAL}
          totalNote={`${rm(TOTAL_RM)} を円に直した目安`}
          days={[
            { label: "POP-UPの初日まで", at: "2027-01-02T00:00:00+09:00", dateLabel: "1/2(土) スタート" },
            { label: "POP-UPの最終日まで", at: "2027-01-17T23:59:00+09:00", dateLabel: "1/17(日) まで" },
          ]}
        />
      }
      unofficialNote="この記事は、LaLaport BBCC の公式イベント案内、BIGBANG ツアーグッズ公式 Instagram の告知画像と、Mochico のリストに登録した価格をもとに ToolBoxJP 編集部がまとめた非公式のガイドです。YG ENTERTAINMENT・主催者・店舗とは関係ありません。円の金額は1リンギット＝39.0546円（2026年12月30日）で計算した目安です。"
    >
      <ListCta href={LIST_URL} campaign={SLUG} placement="intro" title="60点から、先にしぼっておく" button="60点を円の目安で見る">
        リストには円の目安とリンギットの値段が入っています。「欲しい」を付けると合計が出ます。品目ごとの画像はまだありません。
      </ListCta>

      <Tldr
        items={[
          <>場所は <strong>LaLaport BBCC（L3-11a）</strong>、期間は <strong>2027年1/2(土)〜1/17(日)、10:00〜22:00</strong></>,
          <>KL限定は <strong>ブレスレットセット・ネームタグ・エコバッグ・Tシャツ・ジップアップパーカーの5点</strong></>,
          <>1回の会計で <strong>RM220ごとに公式フォトカード1枚</strong>。RM440なら2枚</>,
        ]}
      />

      <Toc items={TOC} />

      <H2 id="where" num={1}>
        場所と期間（KLには別の売場もある）
      </H2>
      <p>
        この記事の60点は、<strong>LaLaport BBCC（Bukit Bintang City Centre）のPOP-UP</strong>のものです。同じ時期のクアラルンプールには、BIGBANGのグッズを売る場所がほかにもあります。名前が似ているので、行き先を間違えないようにしてください。
      </p>
      <div className={s.tableWrap} role="region" aria-label="クアラルンプールの売場" tabIndex={0}>
        <table className={s.table}>
          <thead>
            <tr>
              <th scope="col">場所</th>
              <th scope="col">期間と特徴</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">LaLaport BBCC（L3-11a）</th>
              <td>
                <strong>1/2(土)〜1/17(日) 10:00〜22:00</strong>
                <br />
                この記事のPOP-UP
              </td>
            </tr>
            <tr>
              <th scope="row">Fahrenheit88（2階）</th>
              <td>
                12/26(土)〜1/10(日) 10:00〜22:00
                <br />
                同じツアーの公式POP-UP。12/28からは予約なしで入れる
              </td>
            </tr>
            <tr>
              <th scope="row">Ombak KLCC（G階 G-10）</th>
              <td>
                〜1/11(月) 10:00〜22:00
                <br />
                WeHive主催の別のPOP-UP。商品と値段が違う
              </td>
            </tr>
            <tr>
              <th scope="row">MITEC Hall 1</th>
              <td>
                1/9(土)〜2/2(火)（1/18は休み）
                <br />
                20周年の展示会。グッズを買えるのは入場する人だけ
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        クアラルンプール公演は1月9日(土)と10日(日)、会場は TM Stadium Nasional です。POP-UPは公演の1週間前から、公演の1週間後まで開いています。現地の時刻は日本より1時間遅れです。
      </p>
      <Card kind="info" label="まだ確かめられていないこと（12/30時点）">
        <p>
          LaLaport のPOP-UPについて、入場の予約、1人あたりの購入制限、支払い方法は確認できていません。公式 Instagram に「PURCHASE GUIDE」の投稿があるので、行く前に見てください。Fahrenheit88 の決まり（ペンライトは1会計2本まで、ほかの商品は同じもの3点まで）が、LaLaport でも同じとは限りません。
        </p>
      </Card>

      <H2 id="limited" num={2}>
        KL限定の5点
      </H2>
      <SumRows
        rows={[
          ...LIMITED.map((r) => ({ label: r.name.replace(" - KUALA LUMPUR EDITION", ""), note: rm(r.rm), value: p(r.name) })),
          { label: "5点そろえると", note: rm(LIMITED_RM), value: LIMITED.reduce((a, r) => a + p(r.name), 0), strong: true },
        ]}
      />
      <p>
        いちばん手が届きやすいのは、{rm(37)}のブレスレットセットです。似た名前の商品もあるので、買うときは「KUALA LUMPUR EDITION」の表記を見てください。ジャカルタにも都市限定のグッズがあり、「<Link href="/blog/bigbang-xx-cosmos-jakarta-popup-goods">BIGBANG ジャカルタPOP-UPのグッズ</Link>」にまとめています。
      </p>

      <H2 id="card" num={3}>
        RM220ごとの公式フォトカード
      </H2>
      <p>
        LaLaport の案内によると、<strong>1回の会計でRM220買うと公式フォトカードが1枚、RM440で2枚</strong>もらえます。その後もRM220ごとに1枚ずつ増えます。対象外の商品があり、カードの数にも限りがあります。
      </p>
      <SumRows
        rows={[
          { label: "フォトカード1枚", note: "RM220", value: Math.round(220 * 39.0546) },
          { label: "フォトカード2枚", note: "RM440", value: Math.round(440 * 39.0546) },
        ]}
      />
      <Bubble>条件は「1回の会計」だよ。2回に分けて払うと足りなくなることがあるから、買うものを決めてからレジに並ぼう。</Bubble>

      <ArticleAd />

      <H2 id="price" num={4}>
        全60点の値段（リンギットと円の目安）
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
                </th>
              </tr>
              {g.rows.map((r) => (
                <tr key={r.name}>
                  <th scope="row">{r.name}</th>
                  <td>
                    <span style={{ whiteSpace: "nowrap" }}>{rm(r.rm)}</span>
                    <br />
                    <small>約{yen(p(r.name))}</small>
                  </td>
                </tr>
              ))}
            </tbody>
          ))}
        </table>
      </div>
      <p className={s.tableNote}>
        Mochico のリストに登録した価格です（2026年12月30日時点）。編集部では、公式の価格表との照合はできていません。店頭の表示と違うときは、店頭の値段が正しいものです。
      </p>
      <Stats
        items={[
          { num: rm(TOTAL_RM), label: "全60点を1つずつ" },
          { num: `約${yen(TOTAL)}`, label: "円に直した目安" },
        ]}
      />
      <p>
        20周年ペンライトは{rm(rmOf(LIGHT))}（約{yen(p(LIGHT))}）。日本のツアーグッズでは{yen(LIGHT_JP)}なので、日本の方が約{yen(p(LIGHT) - LIGHT_JP)}安い計算です。日本のグッズは「<Link href="/blog/bigbang-xx-cosmos-japan-goods">BIGBANG 日本ドームツアーのグッズ</Link>」で確認できます。
      </p>
      <h3>チェックして予算を出す（円の目安）</h3>
      <GoodsBudget items={items} listHref={LIST_URL} listLabel="選んだら Mochico に残す" campaign={SLUG} />

      <H2 id="course" num={5}>
        1万円・3万円以内の組み合わせ
      </H2>
      <Course label="1万円以内" title="KL限定の小物を3つ" items={items} lines={COURSE_1.map((name) => ({ name }))}>
        合計{rm(sumRm(COURSE_1))}。RM220を超えるので、対象の商品ならフォトカード{cards(sumRm(COURSE_1))}枚の計算です。
      </Course>
      <Course label="3万円以内" title="限定Tシャツを足して、カード3枚" items={items} lines={COURSE_3.map((name) => ({ name }))}>
        合計{rm(sumRm(COURSE_3))}。RM660を少し超えるので、対象の商品ならフォトカード{cards(sumRm(COURSE_3))}枚の計算です。
      </Course>

      <H2 id="items" num={6}>
        行く前に確かめること
      </H2>
      <Checklist
        title="クアラルンプールPOP-UPの準備"
        icon={<ShoppingBag size={18} strokeWidth={2} />}
        items={[
          { must: true, text: "公式 Instagram の「PURCHASE GUIDE」で、予約と購入制限を見る" },
          { must: true, text: "行き先が LaLaport・Fahrenheit88・Ombak KLCC のどれかを確かめる", why: "この記事の値段は LaLaport のもの" },
          { must: true, text: "海外で使えるカードと、少しの現金", why: "支払い方法は未確認" },
          { text: "手持ちの服のサイズ（着丈・身幅）のメモ", why: "サイズ表は未確認" },
          { text: "スーツケースの空き", why: "パーカーやジャケットはかさばる" },
        ]}
      />

      <ListCta href={LIST_URL} campaign={SLUG} placement="footer" title="RM220の区切りを、リストで組み立てる" button="クアラルンプールのリストを開く">
        各品目の備考にリンギットの値段が入っています。買ったものにチェックを付けておけば、別の売場での二重買いも防げます。
      </ListCta>
      <MochicoNudge title="遠征のグッズも、まとめて記録" campaign={SLUG}>
        <p>
          Mochico（モチコ）は、ライブごとにグッズを記録できる無料のツールです。遠征の準備は「<Link href="/blog/live-ensei-checklist">遠征の持ち物チェックリスト</Link>」もどうぞ。
        </p>
      </MochicoNudge>

      <OfficialLinks
        items={[
          { href: "https://mitsui-shopping-park.com.my/LaLaportBBCC/Events/eventDetail?id=3463&dian_id=1", title: "LaLaport BBCC のPOP-UP案内（公式）", icon: <MapPin size={18} strokeWidth={2} /> },
          { href: "https://www.instagram.com/xxcosmos_official_merch/", title: "ツアーグッズ公式 Instagram（購入案内）", icon: <ShoppingBag size={18} strokeWidth={2} /> },
          { href: "https://ime.co/blog/tour/bigbang-2026-2027-world-tour-in-kuala-lumpur-malaysia/", title: "クアラルンプール公演の案内（主催 iMe）", icon: <CalendarDays size={18} strokeWidth={2} /> },
        ]}
      />
      <Sources
        items={[
          { href: "https://mitsui-shopping-park.com.my/LaLaportBBCC/Events/eventDetail?id=3463&dian_id=1", label: "LaLaport BUKIT BINTANG CITY CENTRE イベント案内（期間・フォトカードの条件、2026年12月30日確認）" },
          { href: "https://www.instagram.com/xxcosmos_official_merch/", label: "BIGBANG ツアーグッズ公式 Instagram（LaLaport の区画・期間・時間と Fahrenheit88 の期間・時間。告知画像の1枚目のみ、2026年12月30日確認）" },
          { href: "https://www.notonlytoy.com.my/pages/xxcosmos-kl", label: "NOT ONLY TOY（Fahrenheit88 の入場方法と購入制限、2026年12月30日確認）" },
          { href: "https://ime.co/blog/tour/bigbang-2026-2027-world-tour-in-kuala-lumpur-malaysia/", label: "iMe（公演の日程と会場、2026年12月30日確認）" },
          { href: "https://thesmartlocal.my/bigbang-pop-up-kl/", label: "The Smart Local（Ombak KLCC のPOP-UPの期間・時間・商品、2026年12月30日確認）" },
          { href: "https://newswav.com/article/bigbang-exhibition-kuala-lumpur-2027-tickets-dates-and-hours-A2612_rDCUMC", label: "Newswav（MITEC の展示会、2026年12月30日確認）" },
          { href: LIST_URL, label: "Mochico のグッズリスト（リンギット価格、2026年12月30日登録）" },
        ]}
      />
    </OshiArticleLayout>
  );
}
