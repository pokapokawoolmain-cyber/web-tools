// ============================================================
// 購入支援（イベント画面の「当日までのチェック」）。純粋関数（UI・テストで共通）
//   * 価格が未登録のグッズは合計に入れず、点数だけ別に数える（勝手に推定しない）
//   * 購入済みの金額 = 価格 × 所持数（ランダム商品は1回の価格 × 引いた回数＝絵柄の数量の合計）
//   * 必要な金額 = 「購入予定」に入れて、まだ取得していないグッズの価格の合計（1点ずつ）
//   * 日付・時刻の判定は日本時間（lib/goods/schedule.ts と同じ）
// ============================================================
import { itemOwned, itemTotal } from "./quantity";
import {
  effectiveSchedule,
  formatScheduleDate,
  jstStart,
  jstToday,
  remainingLabel,
  reservationStatus,
  saleStatus,
  type Schedule,
} from "./schedule";
import type { GoodsItem, Quantities } from "./types";
import { appTr } from "@/lib/mochico/i18n/app-tr";
import type { Locale } from "@/lib/mochico/i18n/locales";

export interface PlanTotals {
  /** 購入予定に入れた点数（取得済みを含む） */
  planned: number;
  /** 購入予定のうち、まだ取得していない点数 */
  toBuy: number;
  /** toBuy の価格の合計（価格未登録は除く） */
  needYen: number;
  /** toBuy のうち価格未登録の点数 */
  toBuyUnpriced: number;
  /** 取得済みのグッズの点数 */
  owned: number;
  /** 取得済みの金額（価格 × 数量。価格未登録は除く） */
  spentYen: number;
  /** 取得済みのうち価格未登録の点数 */
  ownedUnpriced: number;
}

export function planTotals(goods: GoodsItem[], q: Quantities, plans: ReadonlySet<string>): PlanTotals {
  const t: PlanTotals = { planned: 0, toBuy: 0, needYen: 0, toBuyUnpriced: 0, owned: 0, spentYen: 0, ownedUnpriced: 0 };
  for (const g of goods) {
    const qty = itemTotal(g, q);
    const owned = qty > 0;
    if (owned) {
      t.owned += 1;
      if (g.price === null) t.ownedUnpriced += 1;
      else t.spentYen += g.price * qty;
    }
    if (plans.has(g.id)) {
      t.planned += 1;
      if (!owned) {
        t.toBuy += 1;
        if (g.price === null) t.toBuyUnpriced += 1;
        else t.needYen += g.price;
      }
    }
  }
  return t;
}

const DAY = 24 * 60 * 60 * 1000;
function daysBetween(from: string, to: string): number {
  return Math.round((Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / DAY);
}

/** 開催日までの表示。開催日が未設定なら null */
export function liveCountdown(startDate: string | null, endDate: string | null, now: number, l: Locale = "ja"): { label: string; days: number | null; state: "before" | "today" | "during" | "after" } | null {
  if (!startDate) return null;
  const tr = appTr(l);
  const today = jstToday(now);
  const end = endDate ?? startDate;
  if (today < startDate) {
    const d = daysBetween(today, startDate);
    return { label: d === 1 ? tr("開催は明日") : tr("開催まであと{n}日", { n: d }), days: d, state: "before" };
  }
  if (today === startDate) return { label: tr("今日が開催日"), days: 0, state: "today" };
  if (today <= end) return { label: tr("開催期間中"), days: 0, state: "during" };
  return { label: tr("開催は終わりました"), days: null, state: "after" };
}

export interface NextStep {
  /** 例:「予約の締切まであと2日」 */
  title: string;
  /** 例:「12/20(土) 23:59まで」 */
  detail: string | null;
  tone: "urgent" | "normal" | "done";
}

/**
 * 「次にやること」を1つだけ。優先順:
 *   1. 受付中の予約（締切が近いもの。購入予定・未取得のグッズに関係するもの）
 *   2. これから始まる予約・販売（いちばん近いもの）
 *   3. 購入予定が空で、未取得のグッズがある → 買うものを選ぶ
 *   4. 購入予定に未取得が残っている → 当日はこのリストで
 *   5. 購入予定がすべて取得済み
 */
export function nextStep(eventSchedule: Schedule, goods: GoodsItem[], q: Quantities, plans: ReadonlySet<string>, now: number, l: Locale = "ja"): NextStep | null {
  const tr = appTr(l);
  const unowned = goods.filter((g) => !itemOwned(g, q));
  const relevant = plans.size > 0 ? unowned.filter((g) => plans.has(g.id)) : unowned;
  const schedules: Schedule[] = [eventSchedule, ...relevant.map((g) => effectiveSchedule(eventSchedule, g).schedule)];

  // 1. 受付中の予約で、締切がいちばん近いもの
  let open: { s: Schedule; endAt: number } | null = null;
  for (const s of schedules) {
    const st = reservationStatus(s, now);
    if (st.state === "open" && st.endAt !== null && (!open || st.endAt < open.endAt)) open = { s, endAt: st.endAt };
  }
  if (open && relevant.length > 0) {
    const rest = remainingLabel(open.s, now, l);
    return {
      title: !rest ? tr("予約受付中") : rest.startsWith("あと") ? tr("予約の締切まで{rest}", { rest }) : tr("予約の締切は{rest}", { rest }),
      detail: tr("{when}まで", { when: formatScheduleDate(open.s.reserveEndDate!, open.s.reserveEndTime ?? "23:59", now, l) }),
      tone: "urgent",
    };
  }

  // 2. これから始まる予約・販売
  let upcoming: { at: number; kind: "予約開始" | "販売開始"; date: string; time: string | null } | null = null;
  for (const s of schedules) {
    const r = reservationStatus(s, now);
    if (r.state === "before" && r.startAt !== null && (!upcoming || r.startAt < upcoming.at)) {
      upcoming = { at: r.startAt, kind: "予約開始", date: s.reserveStartDate!, time: s.reserveStartTime };
    }
    const sale = saleStatus(s, now);
    if (sale.state === "before" && sale.at !== null && (!upcoming || sale.at < upcoming.at)) {
      upcoming = { at: sale.at, kind: "販売開始", date: s.saleStartDate!, time: s.saleStartTime };
    }
  }
  if (upcoming && relevant.length > 0) {
    const d = daysBetween(jstToday(now), upcoming.date);
    const kind = tr(upcoming.kind);
    const title = d <= 0 ? tr("{kind}は今日", { kind }) : d === 1 ? tr("{kind}は明日", { kind }) : tr("{kind}まであと{n}日", { kind, n: d });
    return { title, detail: tr("{when}〜", { when: formatScheduleDate(upcoming.date, upcoming.time, now, l) }), tone: d <= 1 ? "urgent" : "normal" };
  }

  if (goods.length === 0) return null;
  if (plans.size === 0) {
    return unowned.length > 0 ? { title: tr("買うものを「購入予定」に入れる"), detail: tr("必要な金額がすぐ分かります"), tone: "normal" } : null;
  }
  const toBuy = goods.filter((g) => plans.has(g.id) && !itemOwned(g, q)).length;
  if (toBuy > 0) return { title: tr("購入予定はあと{n}点", { n: toBuy }), detail: tr("買えたらタップして取得済みに"), tone: "normal" };
  return { title: tr("購入予定はすべて取得済み"), detail: null, tone: "done" };
}

/** 次の予約・販売の開始時刻（カウントダウン用）。なければ null */
export function nextStartAt(s: Schedule, now: number): number | null {
  const c = [jstStart(s.reserveStartDate, s.reserveStartTime), jstStart(s.saleStartDate, s.saleStartTime)].filter((x): x is number => x !== null && x > now);
  return c.length ? Math.min(...c) : null;
}
