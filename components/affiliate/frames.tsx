// ============================================================
// アフィリエイト枠（サーバー側）。記事のスラッグから、出すかどうか・リンク先を決める
//   置く記事は lib/affiliate/placements.ts、リンクは lib/affiliate/config.ts
// ============================================================
import { AREAS, jalanAreaUrl } from "@/lib/affiliate/areas";
import { ESSENTIAL_LINKS, FREEE, JALAN, resolveFreee, resolveJalan, type AdLink, type EssentialKey } from "@/lib/affiliate/config";
import { PLACEMENTS, hasFrame } from "@/lib/affiliate/placements";
import { AffiliateFrame } from "./AffiliateFrame";
import { TravelStops, type LinkedStop } from "./TravelStops";
import s from "./affiliate.module.css";

/** 遠征枠：会場・日程セクションの直後に置く（数字カードの直後には置かない） */
export function TravelFrame({ slug }: { slug: string }) {
  const stops = hasFrame(slug, "travel") ? PLACEMENTS[slug].stops ?? [] : [];
  // 商品リンクが無く、バナーの広告コードだけがあるとき：公演の一覧は案内だけにして、バナーをそのまま載せる
  const banner = JALAN.deepLink ? null : JALAN.bannerHtml;
  let draft = false;
  const linked: LinkedStop[] = [];
  for (const st of stops) {
    if (banner) {
      linked.push({ ...st, areaName: AREAS[st.area].name });
      continue;
    }
    const link = resolveJalan(jalanAreaUrl(st.area, st.from));
    const undated = resolveJalan(jalanAreaUrl(st.area));
    if (!link || !undated) return null;
    draft = link.draft;
    linked.push({ ...st, areaName: AREAS[st.area].name, href: link.href, hrefUndated: undated.href });
  }
  if (linked.length === 0) return null;
  const buildDate = new Date(Date.now() + 9 * 3600_000).toISOString().slice(0, 10);
  return <TravelStops slug={slug} stops={linked} buildDate={buildDate} draft={draft} bannerHtml={banner} pixel={JALAN.deepLink?.pixel} />;
}

const ESSENTIALS: { key: EssentialKey; name: string; how: string }[] = [
  { key: "binoculars", name: "双眼鏡", how: "倍率だけでなく、明るさと重さも比べる。倍率が高いほど手ぶれしやすい" },
  { key: "earplugs", name: "ライブ用耳栓", how: "音をふさぐ型ではなく、音量を下げる型を。下がる音の大きさ（dB）を見る" },
  { key: "acrylic-case", name: "アクスタケース", how: "台座を外した本体の高さと幅を測り、ケースの内側の寸法と比べる" },
  { key: "card-file", name: "トレカファイル", how: "スリーブに入れたまま収まるポケットか、ページを足せるかを見る" },
];

/** 必需品枠：記事末尾、Mochico の案内の後。リンクが入っている商品だけを出し、1つも無ければ枠ごと出さない */
export function EssentialsFrame({ slug }: { slug: string }) {
  if (!hasFrame(slug, "essentials")) return null;
  const items = ESSENTIALS.flatMap((it) => {
    const link: AdLink | null = ESSENTIAL_LINKS[it.key];
    return link ? [{ ...it, link }] : [];
  });
  if (items.length === 0) return null;
  return (
    <AffiliateFrame frame="essentials" slug={slug} title="ライブ前にそろえる必需品の選び方" advertiser="楽天市場">
      <ul className={s.goods}>
        {items.map((it) => (
          <li key={it.key}>
            <a href={it.link.href} target="_blank" rel="sponsored nofollow noopener" className={s.good} data-affiliate-item={it.key}>
              <span className={s.goodName}>{it.name}</span>
              <span className={s.goodHow}>{it.how}</span>
              <span className={s.goodGo}>
                楽天市場で探す<span aria-hidden="true">→</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </AffiliateFrame>
  );
}

/** 会計枠：税金・副業記事の末尾 */
export function AccountingFrame({ slug }: { slug: string }) {
  if (!hasFrame(slug, "accounting")) return null;
  const link = resolveFreee();
  if (!link) return null;
  return (
    <AffiliateFrame frame="accounting" slug={slug} title="副業の帳簿づけと確定申告に、freee会計" advertiser="freee会計（Wiz）" draft={link.draft} pixel={FREEE?.pixel}>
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
      <a href={link.href} target="_blank" rel="sponsored nofollow noopener" className={s.cta} data-affiliate-item="freee">
        freee会計の詳しい内容を見る<span aria-hidden="true">→</span>
      </a>
    </AffiliateFrame>
  );
}
