import Link from "next/link";
import { MapPin, ShoppingBag } from "lucide-react";
import { getBlogPost } from "@/data/blog-posts";
import { mochicoArticleMeta } from "../_components/mochico/meta";
import { ArticleAd, Bubble, Card, Checklist, H2, MochicoNudge, OfficialLinks, OshiArticleLayout, Sources, Stats, Timeline, Tldr, Toc, oshiStyles as s, type TocItem } from "../_components/oshi/OshiArticle";
import { GoodsBudget } from "../_components/oshi/LiveWidgets";
import { Course, HeroNumbers, ListCta, SumRows, priceOf, sumItems, yen } from "../_components/oshi/GoodsFeature";
import { LIVE_LISTS } from "../_components/oshi/live-lists";

const SLUG = "bigbang-xx-cosmos-jakarta-popup-goods";
const post = getBlogPost(SLUG)!;
const list = LIVE_LISTS.bigbangjakarta;
const items = list.items;
const LIST_URL = list.listUrl!;
const p = (name: string) => priceOf(items, name);
const TOTAL = sumItems(items);

/** ルピア価格（Mochico のリストの備考と同じ） */
const GROUPS: { title: string; rows: { name: string; idr: number; note?: string }[] }[] = [
  {
    title: "ジャカルタ限定",
    rows: [
      { name: "ZIP UP HOODIE JAKARTA EDITION", idr: 2800000, note: "M・L・XL" },
      { name: "T-SHIRT JAKARTA EDITION", idr: 1000000, note: "M・L・XL" },
      { name: "ECO BAG JAKARTA EDITION", idr: 450000 },
    ],
  },
  {
    title: "ペンライトまわり",
    rows: [
      { name: "OFFICIAL LIGHT STICK 20TH ANNIVERSARY EDITION", idr: 1200000 },
      { name: "OFFICIAL LIGHT STICK KEYRING 20TH ANNIVERSARY EDITION", idr: 500000 },
      { name: "LIGHT STICK CROSS STRAP", idr: 329000, note: "WHITE・BLACK" },
    ],
  },
  {
    title: "ウェア・帽子",
    rows: [
      { name: "TOUR HOODIE_BLACK", idr: 2547000, note: "M・L・XL" },
      { name: "ZIP-UP HOODIE", idr: 2547000, note: "M・L・XL" },
      { name: "LONG SLEEVE T-SHIRT", idr: 934000, note: "WHITE・BLACK、M・L・XL" },
      { name: "SWEATPANTS", idr: 934000, note: "M・L・XL" },
      { name: "BALL CAP", idr: 890000 },
      { name: "ROUTING T-SHIRT_WHITE", idr: 814000, note: "M・L・XL" },
      { name: "LOGO BANDANA", idr: 570000 },
    ],
  },
  {
    title: "小物",
    rows: [
      { name: "MINI RECORD COASTER", idr: 427000 },
      { name: "LOGO METAL KEYCHAIN", idr: 356000 },
      { name: "TOUR METAL KEYCHAIN", idr: 356000 },
      { name: "PIN BUTTON SET", idr: 263000 },
      { name: "TOUR POSTER MAGNET", idr: 214000 },
      { name: "LOGO STICKER PACK", idr: 142000 },
      { name: "TOUR STICKER PACK", idr: 142000 },
    ],
  },
];
const ROWS = GROUPS.flatMap((g) => g.rows);
if (ROWS.length !== items.length) throw new Error(`BIGBANG ジャカルタの表とリストの点数が違います（${ROWS.length}／${items.length}）`);
const TOTAL_IDR = ROWS.reduce((a, r) => a + r.idr, 0);
const LIMITED = GROUPS[0].rows;
const LIGHT = "OFFICIAL LIGHT STICK 20TH ANNIVERSARY EDITION";
const LIGHT_JP = priceOf(LIVE_LISTS.bigbang.items, "BIGBANG OFFICIAL LIGHT STICK 20TH ANNIVERSARY EDITION");
const idr = (n: number) => `Rp ${n.toLocaleString("en-US")}`;

export const metadata = mochicoArticleMeta(post, [
  "BIGBANG ジャカルタ グッズ",
  "BIGBANG ジャカルタ ポップアップ",
  "BIGBANG XX COSMOS JAKARTA POP-UP",
  "BIGBANG JAKARTA EDITION",
  "BIGBANG ジャカルタ 公演 2027",
  "KPOPMERCH LOTTE MALL Jakarta",
]);

const TOC: TocItem[] = [
  { id: "where", label: "ジャカルタの売場は4か所" },
  { id: "limited", label: "ジャカルタ限定の3点" },
  { id: "price", label: "全20点の値段（ルピアと円の目安）" },
  { id: "japan", label: "日本で買えるものと比べる" },
  { id: "course", label: "1万円・3万円コース" },
  { id: "items", label: "行く前に確かめること" },
];

export default function Page() {
  return (
    <OshiArticleLayout
      post={post}
      theme="bigbang"
      heading={
        <>
          BIGBANG <span style={{ whiteSpace: "nowrap" }}>ジャカルタPOP-UP</span> <mark style={{ whiteSpace: "nowrap" }}>グッズ20点</mark>の値段
        </>
      }
      heroLead={`ワールドツアー「XX : COSMOS」のジャカルタ公演（1/16・17）に合わせて、LOTTE MALL のPOP-UPが元日に開きます。全20点の値段をルピアと円の目安で一覧にしました。「JAKARTA EDITION」の3点をそろえると約${yen(LIMITED.reduce((a, r) => a + p(r.name), 0))}です。`}
      stickers={["👑 XX : COSMOS", "LOTTE MALL 1/1〜1/19", "ジャカルタ限定3点", "公演 1/16・17"]}
      heroExtra={
        <HeroNumbers
          count={items.length}
          total={TOTAL}
          totalNote={`${idr(TOTAL_IDR)} を円に直した目安`}
          days={[
            { label: "LOTTE MALLのオープンまで", at: "2027-01-01T00:00:00+09:00", dateLabel: "1/1(金) スタート" },
            { label: "ジャカルタ公演まで", at: "2027-01-16T21:00:00+09:00", dateLabel: "1/16(土) 19:00（現地）" },
            { label: "LOTTE MALLの最終日まで", at: "2027-01-19T23:59:00+09:00", dateLabel: "1/19(火) まで" },
          ]}
        />
      }
      unofficialNote="この記事は、現地メディア IDN Times の記事と、Mochico のリストに登録した価格をもとに ToolBoxJP 編集部がまとめた非公式のガイドです。YG ENTERTAINMENT・主催者・店舗とは関係ありません。円の金額は1ルピア＝0.0088075円（2026年12月29日）で計算した目安です。"
    >
      <ListCta href={LIST_URL} campaign={SLUG} placement="intro" title="ルピアの0の多さに、惑わされない" button="20点を円の目安で見る">
        Rp 1,000,000 は約{yen(p("T-SHIRT JAKARTA EDITION"))}。リストには円の目安で登録してあるので、「欲しい」を付けるだけで予算がわかります。
      </ListCta>

      <Tldr
        items={[
          <>LOTTE MALL Jakarta 1階（Ground Floor）の KPOPMERCH で、<strong>2027年1/1(金)〜1/19(火)</strong></>,
          <>ジャカルタ限定は <strong>ジップパーカー・Tシャツ・エコバッグの3点</strong></>,
          <>公演会場の売場は<strong>チケットを持つ人だけ</strong>。チケットがない人は、街なかのPOP-UPへ</>,
        ]}
      />

      <Toc items={TOC} />

      <H2 id="where" num={1}>
        ジャカルタの売場は4か所
      </H2>
      <Timeline
        items={[
          { date: "1/1(金)〜1/19(火)", text: <><strong>LOTTE MALL Jakarta</strong>：Ground Floor の KPOPMERCH</>, hot: true },
          { date: "1/12(火)〜1/31(日)", text: <><strong>K-Mall</strong>（Menara Jakarta）</> },
          { date: "1/16(土)〜1/31(日)", text: <><strong>Mall of Indonesia</strong>：BNS の店内</> },
          { date: "1/16(土)・1/17(日)", text: <><strong>Jakarta International Stadium</strong>：公演会場。チケットを持つ人だけ</> },
        ]}
      />
      <p>
        この記事の20点は、LOTTE MALL のPOP-UPのものです。ほかの3か所で同じものが並ぶかは、確認できていません。公演は1/16・17とも現地時間の19:00開演です。ジャカルタは日本より2時間遅れています。
      </p>
      <Card kind="info" label="まだ分かっていないこと（12/29時点・未確認）">
        <p>POP-UPの営業時間、入場の予約や整理券、購入制限、支払い方法、購入特典は、確認できる公式の案内を見つけられませんでした。行く前に、公式グッズのInstagram（xxcosmos_official_merch）で確かめてください。</p>
      </Card>

      <H2 id="limited" num={2}>
        ジャカルタ限定の3点
      </H2>
      <SumRows
        rows={[
          ...LIMITED.map((r) => ({ label: r.name, note: `${idr(r.idr)}${r.note ? `・${r.note}` : ""}`, value: p(r.name) })),
          { label: "3点そろえると", note: idr(LIMITED.reduce((a, r) => a + r.idr, 0)), value: LIMITED.reduce((a, r) => a + p(r.name), 0), strong: true },
        ]}
      />
      <p>
        都市の名前が入ったグッズは、旅の記念にもなります。限定ではないジップパーカー（ZIP-UP HOODIE）との差は約{yen(p("ZIP UP HOODIE JAKARTA EDITION") - p("ZIP-UP HOODIE"))}です。名前が似ているので、買うときは「JAKARTA EDITION」の表記を見てください。
      </p>

      <ArticleAd />

      <H2 id="price" num={3}>
        全20点の値段（ルピアと円の目安）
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
                  <th scope="row">
                    {r.name}
                    {r.note && (
                      <>
                        <br />
                        <small>{r.note}</small>
                      </>
                    )}
                  </th>
                  <td>
                    <span style={{ whiteSpace: "nowrap" }}>{idr(r.idr)}</span>
                    <br />
                    <small>約{yen(p(r.name))}</small>
                  </td>
                </tr>
              ))}
            </tbody>
          ))}
        </table>
      </div>
      <p className={s.tableNote}>Mochico のリストに登録した価格です（2026年12月29日時点）。店頭の表示と違うときは、店頭の値段が正しいものです。</p>
      <Stats
        items={[
          { num: idr(TOTAL_IDR), label: "全20点を1つずつ" },
          { num: `約${yen(TOTAL)}`, label: "円に直した目安" },
        ]}
      />
      <h3>チェックして予算を出す（円の目安）</h3>
      <GoodsBudget items={items} listHref={LIST_URL} listLabel="選んだら Mochico に残す" campaign={SLUG} />

      <H2 id="japan" num={4}>
        日本で買えるものと比べる
      </H2>
      <SumRows
        rows={[
          { label: "20周年ペンライト（ジャカルタ）", note: idr(1200000), value: p(LIGHT) },
          { label: "20周年ペンライト（日本のツアーグッズ）", value: LIGHT_JP },
        ]}
      />
      <p>
        20周年ペンライトは、日本の方が約{yen(p(LIGHT) - LIGHT_JP)}安い計算です。日本で買える人は、先に用意してから行く方がお得。現地では、日本のリストにないものを優先しましょう。日本のグッズ34点は「<Link href="/blog/bigbang-xx-cosmos-japan-goods">BIGBANG 日本ドームツアーのグッズ</Link>」にまとめています。1/2からは、クアラルンプールでも<Link href="/blog/bigbang-xx-cosmos-kuala-lumpur-popup-goods">別のPOP-UP</Link>が開かれます。
      </p>

      <H2 id="course" num={5}>
        1万円・3万円コース
      </H2>
      <Course
        label="1万円コース"
        title="軽くて持ち帰りやすい記念品"
        items={items}
        lines={[{ name: "ECO BAG JAKARTA EDITION", note: "ジャカルタ限定" }, { name: "TOUR METAL KEYCHAIN" }, { name: "TOUR POSTER MAGNET" }]}
      >
        スーツケースのすき間に入る3点です。
      </Course>
      <Course
        label="3万円コース"
        title="限定Tシャツを軸に"
        items={items}
        lines={[
          { name: "T-SHIRT JAKARTA EDITION", note: "ジャカルタ限定" },
          { name: "ECO BAG JAKARTA EDITION", note: "ジャカルタ限定" },
          { name: "BALL CAP" },
          { name: "LOGO BANDANA" },
          { name: "MINI RECORD COASTER" },
        ]}
      >
        どれも円の目安なので、カードの明細では少し変わります。
      </Course>
      <Bubble>0を2つ取って、だいたい0.9をかけると円に近くなるよ。Rp 450,000 なら 4,500 → 約4,000円。レジの前で便利だよ。</Bubble>

      <H2 id="items" num={6}>
        行く前に確かめること
      </H2>
      <Checklist
        title="ジャカルタPOP-UPの準備"
        icon={<ShoppingBag size={18} strokeWidth={2} />}
        items={[
          { must: true, text: "公式グッズのInstagramで、営業時間と入場方法を見る" },
          { must: true, text: "海外で使えるカードと、少しの現金", why: "支払い方法は未確認" },
          { text: "手持ちの服のサイズ（着丈・身幅）のメモ", why: "日本のM・Lと同じとは限らない" },
          { text: "スーツケースの空き", why: "パーカーはかさばる" },
        ]}
      />

      <ListCta href={LIST_URL} campaign={SLUG} placement="footer" title="日本の分と、ジャカルタの分を並べて管理" button="ジャカルタのリストを開く">
        公演ごとにリストを分けておくと、「このキーリングは日本で買った？」と迷いません。買ったものはチェックするだけです。
      </ListCta>
      <MochicoNudge title="遠征のグッズも、まとめて記録" campaign={SLUG}>
        <p>
          Mochico（モチコ）は、ライブごとにグッズを記録できる無料のツールです。遠征の準備は「<Link href="/blog/live-ensei-checklist">遠征の持ち物チェックリスト</Link>」もどうぞ。
        </p>
      </MochicoNudge>

      <OfficialLinks
        items={[
          { href: "https://www.instagram.com/xxcosmos_official_merch", title: "公式グッズのInstagram", icon: <ShoppingBag size={18} strokeWidth={2} /> },
          { href: "https://bigbanginjakarta.com/", title: "ジャカルタ公演の公式サイト", icon: <MapPin size={18} strokeWidth={2} /> },
        ]}
      />
      <Sources
        items={[
          { href: "https://www.idntimes.com/korea/kpop/bigbang-pop-up-store-di-jakarta-cek-4-lokasi-dan-jadwalnya-00-hwff8-d0w1z9", label: "IDN Times「BIGBANG Pop-Up Store Jakarta」（4か所の場所と期間、2026年12月18日の記事）" },
          { href: "https://bigbang2026worldtour.com/", label: "BIGBANG XX : COSMOS Tour（ファンによる非公式ガイド。ジャカルタ公演の日時、2026年12月29日確認）" },
          { href: LIST_URL, label: "Mochico のグッズリスト（ルピア価格・サイズ、2026年12月29日登録）" },
        ]}
      />
    </OshiArticleLayout>
  );
}
