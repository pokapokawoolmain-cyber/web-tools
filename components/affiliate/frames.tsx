// ============================================================
// アフィリエイト枠（サーバー側）。記事のスラッグから、出すかどうか・リンク先を決める
//   置く記事は lib/affiliate/placements.ts、リンクは lib/affiliate/config.ts
// ============================================================
import { AREAS } from "@/lib/affiliate/areas";
import { ESSENTIAL_HTML, FREEE_HTML, JALAN_AREA_HTML, JALAN_BANNER_HTML, type EssentialKey } from "@/lib/affiliate/config";
import { PLACEMENTS, hasFrame } from "@/lib/affiliate/placements";
import { AffiliateFrame } from "./AffiliateFrame";
import { TravelStops, type LinkedStop } from "./TravelStops";
import s from "./affiliate.module.css";

/** 遠征枠：会場・日程セクションの直後に置く（数字カードの直後には置かない） */
export function TravelFrame({ slug }: { slug: string }) {
  const stops = hasFrame(slug, "travel") ? PLACEMENTS[slug].stops ?? [] : [];
  const linked: LinkedStop[] = stops.map((st) => ({ ...st, areaName: AREAS[st.area].name, linkHtml: JALAN_AREA_HTML[st.area] }));
  if (linked.length === 0) return null;
  const buildDate = new Date(Date.now() + 9 * 3600_000).toISOString().slice(0, 10);
  return <TravelStops slug={slug} stops={linked} buildDate={buildDate} bannerHtml={JALAN_BANNER_HTML} />;
}

/** 会場ガイドの遠征枠：行き方か帰り方のセクションの終わりに置く */
export const VenueStayFrame = ({ slug }: { slug: string }) => <StayFrame slug={slug} frame="venue" title={`${PLACEMENTS[slug]?.stay?.venue}へ遠征する人へ`} />;
/** ホテル記事の遠征枠：宿の一覧の途中に置く */
export const HotelFrame = ({ slug }: { slug: string }) => <StayFrame slug={slug} frame="hotel" title="遠征の日の空室を探す" />;

/** エリアの広告コードが無い会場では出さない */
function StayFrame({ slug, frame, title }: { slug: string; frame: "venue" | "hotel"; title: string }) {
  const stay = hasFrame(slug, frame) ? PLACEMENTS[slug].stay : undefined;
  const linkHtml = stay && JALAN_AREA_HTML[stay.area];
  if (!stay || !linkHtml) return null;
  return (
    <AffiliateFrame frame={frame} slug={slug} title={title} advertiser="じゃらんnet">
      <p className={s.lead}>{stay.note}</p>
      <div className={`${s.ticket} ${s.linked}`} data-affiliate-item={stay.area}>
        <span className={s.stub}>
          <span className={s.stubDate}>{stay.ride.join("")}</span>
        </span>
        <span className={s.ticketMain}>
          <span className={s.ticketVenue}>泊まるエリアの目安</span>
          {/* 広告コードは改変しない（発行されたまま出し、見た目は外側の CSS だけで整える） */}
          <span className={s.ticketArea} dangerouslySetInnerHTML={{ __html: linkHtml }} />
          <span className={s.ticketGo}>
            宿を探す<span aria-hidden="true">→</span>
          </span>
        </span>
      </div>
      <p className={s.tip}>予約の前に、キャンセル料がかかり始める日を確認しておくと安心です。</p>
    </AffiliateFrame>
  );
}

const ESSENTIALS: { key: EssentialKey; name: string; how: string; weak: string; unfit: string }[] = [
  { key: "binoculars", name: "双眼鏡", how: "倍率だけでなく、明るさと重さも比べる", weak: "倍率が高いほど、見える範囲が狭く、手ぶれも目立つ", unfit: "ステージに近い席の人。近いと全身が収まりにくい" },
  { key: "earplugs", name: "ライブ用耳栓", how: "音をふさぐ型ではなく、音量を下げる型を。下がる音の大きさ（dB）を見る", weak: "耳に合う大きさでないと、外れたり、効き目が落ちたりする", unfit: "眠るときなど、音をしっかりふさぎたい人" },
  { key: "acrylic-case", name: "アクスタケース", how: "台座を外した本体の高さと幅を測り、ケースの内側の寸法と比べる", weak: "大きいと入らず、小さいと中で動く", unfit: "何体もまとめて運びたい人。手帳型やバインダー型が合う" },
  { key: "card-file", name: "トレカファイル", how: "スリーブに入れたまま収まるポケットか、ページを足せるかを見る", weak: "枚数が増えるほど、重く、かさばる", unfit: "持ち歩くのが1〜2枚だけの人。1枚用の硬いケースで足りる" },
];

/** 弱点と向かない人。良い点だけを並べない */
const Limits = ({ weak, unfit }: { weak: string; unfit: string }) => (
  <dl className={s.limits}>
    <div>
      <dt>弱点</dt>
      <dd>{weak}</dd>
    </div>
    <div>
      <dt>向かない人</dt>
      <dd>{unfit}</dd>
    </div>
  </dl>
);

/** 必需品枠：記事末尾、Mochico の案内の後。リンクが入っている商品だけを出し、1つも無ければ枠ごと出さない */
export function EssentialsFrame({ slug }: { slug: string }) {
  if (!hasFrame(slug, "essentials")) return null;
  const items = ESSENTIALS.flatMap((it) => {
    const html = ESSENTIAL_HTML[it.key];
    return html ? [{ ...it, html }] : [];
  });
  if (items.length === 0) return null;
  return (
    <AffiliateFrame frame="essentials" slug={slug} title={items.length > 1 ? "ライブ前にそろえる必需品の選び方" : `ライブ前に知っておきたい、${items[0].name}の選び方`} advertiser="楽天市場">
      <ul className={items.length > 1 ? s.goods : `${s.goods} ${s.single}`}>
        {items.map((it) => (
          <li key={it.key}>
            <div className={s.good} data-affiliate-item={it.key}>
              {/* 広告コードは改変しない（発行されたまま出し、見た目は外側の CSS だけで整える） */}
              <span className={s.goodGo} dangerouslySetInnerHTML={{ __html: it.html }} />
              <span className={s.goodHow}>{it.how}</span>
              <Limits weak={it.weak} unfit={it.unfit} />
            </div>
          </li>
        ))}
      </ul>
    </AffiliateFrame>
  );
}

/** 会計枠：税金・副業記事の末尾 */
export function AccountingFrame({ slug }: { slug: string }) {
  if (!FREEE_HTML || !hasFrame(slug, "accounting")) return null;
  return (
    <AffiliateFrame frame="accounting" slug={slug} title="副業の帳簿づけと確定申告に、freee会計" advertiser="freee会計（Wiz）">
      <p className={s.lead}>申告の時期に、領収書の山と向き合わないために。会計ソフトは次の3つで比べると選びやすく、freee会計はどれにも対応しています。</p>
      <ol className={s.steps}>
        <li>
          <strong>取引の取り込み</strong>銀行口座・カードの明細を連携できるか
        </li>
        <li>
          <strong>書類づくり</strong>自分の申告（白色・青色）の書類まで作れるか
        </li>
        <li>
          <strong>続けやすさ</strong>スマホのアプリで記録できるか
        </li>
      </ol>
      <Limits
        weak="使い続けるには利用料がかかる。このリンクからは、先に問い合わせが必要"
        unfit="着なくなった服など、生活で使っていた物を売っただけの人。原則として税金がかからず、帳簿も要らない"
      />
      {/* 広告コードは改変しない（発行されたまま出し、見た目は外側の CSS だけで整える） */}
      <div className={s.cta} data-affiliate-item="freee" dangerouslySetInnerHTML={{ __html: FREEE_HTML }} />
      <p className={s.ctaNote}>リンク先は、株式会社Wizの問い合わせフォームです。氏名・電話番号・メールアドレスの入力が必要です。</p>
    </AffiliateFrame>
  );
}
