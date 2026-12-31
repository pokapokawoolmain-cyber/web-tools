// ============================================================
// グッズ記事の「見せ場」の部品（2027年のグッズ記事から使用。サーバーコンポーネント）
//   数字はすべて live-lists.ts の items から計算する（記事に合計を手で書かない）。
//   商品名が items に無いとビルドで止まるので、記事とリストのずれに気づける。
// ============================================================
import type { ReactNode } from "react";
import type { BudgetItem } from "./LiveWidgets";
import { DaysLeftCard, type DaysTarget } from "./DaysLeft";
import { withUtm, type CtaPlacement } from "./utm";
import f from "./goods-feature.module.css";

export const yen = (n: number) => `${n.toLocaleString("ja-JP")}円`;
export const sumItems = (items: BudgetItem[]) => items.reduce((a, i) => a + (i.price ?? 0), 0);

/** リストから価格を引く。名前が違う・価格がないときはビルドで止める */
export function priceOf(items: BudgetItem[], name: string): number {
  const hit = items.filter((i) => i.name === name);
  if (hit.length !== 1 || hit[0].price === null) throw new Error(`グッズ「${name}」の価格を1つに決められません（${hit.length}件）`);
  return hit[0].price;
}

/** 全種そろうまでに買う数の平均（どれも同じ確率で出ると仮定した計算） */
export const expectedDraws = (kinds: number) => Array.from({ length: kinds }, (_, i) => kinds / (i + 1)).reduce((a, b) => a + b, 0);

/** ヒーローの数字カード（全◯点・合計◯円・あと◯日） */
export function HeroNumbers({ count, total, days, totalNote, countLabel }: { count: number; total: number; days: DaysTarget[]; totalNote?: string; /** 「全◯点」と言い切れないときの見出し（指定すると「全」を付けない） */ countLabel?: string }) {
  return (
    <div className={f.numbers}>
      <p className={f.numCard}>
        <span className={f.numLabel}>{countLabel ?? "グッズ"}</span>
        <span className={f.num}>
          {!countLabel && <small>全</small>}
          {count}
          <small>点</small>
        </span>
      </p>
      <DaysLeftCard targets={days} />
      <p className={`${f.numCard} ${f.numWide}`}>
        <span className={f.numLabel}>全部1つずつ買うと</span>
        <span className={`${f.num} ${f.numTotal}`}>
          {total.toLocaleString("ja-JP")}
          <small>円</small>
        </span>
        {totalNote && <span className={f.numNote}>{totalNote}</span>}
      </p>
    </div>
  );
}

/** 記事ごとに言葉を変える Mochico への案内 */
export function ListCta({ href, campaign, placement, title, children, button }: { href: string; campaign: string; placement: CtaPlacement; title: string; children: ReactNode; button: string }) {
  return (
    <aside data-own-cta="" className={f.cta} aria-label="Mochicoのグッズリスト">
      <p className={f.ctaTitle}>{title}</p>
      <p className={f.ctaText}>{children}</p>
      <a href={withUtm(href, campaign, placement)} className={f.ctaButton} rel="nofollow">
        {button}
        <span aria-hidden="true">→</span>
      </a>
      <span className={f.ctaNote}>無料・ログインしなくてもチェックできます（チェックはそのブラウザに残ります）。ToolBoxJPのアプリです。</span>
    </aside>
  );
}

export type CourseLine = { name: string; note?: string; qty?: number };
/** 予算別コース。合計は items から計算 */
export function Course({ label, title, items, lines, children }: { label: string; title: string; items: BudgetItem[]; lines: CourseLine[]; children?: ReactNode }) {
  const total = lines.reduce((a, l) => a + priceOf(items, l.name) * (l.qty ?? 1), 0);
  return (
    <section className={f.course} aria-label={`${label}：${title}`}>
      <p className={f.courseHead}>
        <span className={f.courseLabel}>{label}</span>
        <span className={f.courseTitle}>{title}</span>
      </p>
      <ul className={f.lines}>
        {lines.map((l) => (
          <li key={l.name}>
            <span>
              {l.name}
              {(l.qty ?? 1) > 1 && ` ×${l.qty}`}
              {l.note && <small>{l.note}</small>}
            </span>
            <b>{yen(priceOf(items, l.name) * (l.qty ?? 1))}</b>
          </li>
        ))}
      </ul>
      <p className={f.courseSum}>
        <span>合計</span>
        <b>{yen(total)}</b>
      </p>
      {children && <div className={f.courseNote}>{children}</div>}
    </section>
  );
}

/** 計算して見せる行（推し1人分・全員分など） */
export function SumRows({ rows }: { rows: { label: ReactNode; value: number; note?: ReactNode; strong?: boolean }[] }) {
  return (
    <ul className={f.sums}>
      {rows.map((r, i) => (
        <li key={i} className={r.strong ? f.sumStrong : undefined}>
          <span>
            {r.label}
            {r.note && <small>{r.note}</small>}
          </span>
          <b>{yen(r.value)}</b>
        </li>
      ))}
    </ul>
  );
}

export type PriceGroup = { title: string; rows: { name: string; note?: string }[] };
/** 全点の価格表（スマホで横スクロールしない2列）。全商品が1回ずつ入っていないとビルドで止まる */
export function PriceTable({ caption, items, groups, totalLabel, total }: { caption: string; items: BudgetItem[]; groups: PriceGroup[]; totalLabel?: string; /** 同じ価格の種類を1行にまとめた表で、全種類の合計を出すとき */ total?: number }) {
  const names = groups.flatMap((g) => g.rows.map((r) => r.name));
  if (names.length !== items.length || new Set(names).size !== names.length) throw new Error(`価格表の点数がリストと違います（表${names.length}点・リスト${items.length}点）`);
  return (
    <table className={f.table}>
      <caption>{caption}</caption>
      <thead>
        <tr>
          <th scope="col">商品</th>
          <th scope="col">価格（税込）</th>
        </tr>
      </thead>
      {groups.map((g) => (
        <tbody key={g.title}>
          <tr className={f.group}>
            <th scope="colgroup" colSpan={2}>
              {g.title}
            </th>
          </tr>
          {g.rows.map((r) => (
            <tr key={r.name}>
              <th scope="row">
                {r.name}
                {r.note && <small>{r.note}</small>}
              </th>
              <td>{yen(priceOf(items, r.name))}</td>
            </tr>
          ))}
        </tbody>
      ))}
      <tfoot>
        <tr>
          <th scope="row">{totalLabel ?? `全${items.length}点の合計`}</th>
          <td>{yen(total ?? sumItems(items))}</td>
        </tr>
      </tfoot>
    </table>
  );
}

/** 見落としやすい順の「逃したら終わり」リスト */
export function DontMiss({ items }: { items: { tag: string; title: string; text: ReactNode }[] }) {
  return (
    <ol className={f.miss}>
      {items.map((i) => (
        <li key={i.title}>
          <span className={f.missTag}>{i.tag}</span>
          <b>{i.title}</b>
          <p>{i.text}</p>
        </li>
      ))}
    </ol>
  );
}
