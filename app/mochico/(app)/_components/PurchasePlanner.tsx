"use client";
// ============================================================
// イベント画面の「当日までのチェック」（購入支援）
//   開催までの日数 / 次にやること / 購入予定（点数・必要な金額）/ 購入済み（点数・金額）/
//   公式の販売ページ / カレンダーに追加 / 購入予定を選ぶ（シート）
//   * 価格が未登録のグッズは合計に入れず「価格未登録◯点」と添える
//   * 通知は送らない。カレンダー登録（.ics）は本人が押したときだけ作る
// ============================================================
import { useEffect, useMemo, useRef, useState } from "react";
import { CalendarPlus, Check, ChevronDown, ExternalLink, ListChecks, ShoppingBag, X } from "lucide-react";
import { formatPrice } from "@/lib/goods/format";
import { buildEventIcs } from "@/lib/goods/ics";
import { liveCountdown, nextStep, planTotals } from "@/lib/goods/planner";
import { itemOwned } from "@/lib/goods/quantity";
import { EMPTY_SCHEDULE } from "@/lib/goods/schedule";
import type { GoodsEvent, GoodsItem, Quantities } from "@/lib/goods/types";
import { cn } from "@/lib/utils";
import { sendVisit } from "@/components/mochico/AcquisitionBeacon";
import { useTr } from "@/lib/mochico/i18n/app-client";
import { useLocale } from "@/lib/mochico/i18n/client";

const yen = (n: number) => `¥${n.toLocaleString("ja-JP")}`;

interface Props {
  event: GoodsEvent;
  goods: GoodsItem[];
  quantities: Quantities;
  plans: ReadonlySet<string>;
  now: number;
  /** 書き込みできない（オフライン・キャッシュ表示） */
  readOnly: boolean;
  onTogglePlan: (item: GoodsItem, on: boolean) => void;
}

export function PurchasePlanner({ event, goods, quantities, plans, now, readOnly, onTogglePlan }: Props) {
  const tr = useTr();
  const locale = useLocale();
  const [sheet, setSheet] = useState(false);
  // ふだんは2行の要約だけ（グッズをすぐ見られるように）。押すと詳しい内容と操作を開く
  const [expanded, setExpanded] = useState(false);
  const totals = useMemo(() => planTotals(goods, quantities, plans), [goods, quantities, plans]);
  const live = liveCountdown(event.startDate, event.endDate, now, locale);
  const step = useMemo(() => nextStep(event.schedule ?? EMPTY_SCHEDULE, goods, quantities, plans, now, locale), [event.schedule, goods, quantities, plans, now, locale]);
  const ics = useMemo(
    () =>
      buildEventIcs({
        locale,
        eventId: event.id,
        title: event.title,
        startDate: event.startDate,
        endDate: event.endDate,
        schedule: event.schedule ?? EMPTY_SCHEDULE,
        url: typeof window === "undefined" ? `https://www.toolboxjp.com/mochico/events/${event.id}` : `${window.location.origin}/mochico/events/${event.id}`,
      }),
    [event.id, event.title, event.startDate, event.endDate, event.schedule, locale]
  );

  if (goods.length === 0 && !live && !event.officialUrl && !ics) return null;

  function addToCalendar() {
    if (!ics) return;
    sendVisit("calendar_add");
    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `mochico-${event.id.slice(0, 8)}.ics`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 10_000);
  }

  return (
    <section aria-label={tr("当日までのチェック")} className="mt-3 rounded-2xl border border-violet-200 bg-gradient-to-b from-violet-50 to-white dark:border-violet-900/60 dark:from-violet-950/40 dark:to-zinc-900">
      {/* 要約: 開催までの日数・次にやること・金額 */}
      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        aria-expanded={expanded}
        aria-controls="planner-body"
        className="flex w-full items-center gap-2 rounded-2xl px-3 py-2.5 text-left focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-violet-500/40"
      >
        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
        {live && (
          <span
            className={cn(
              "inline-flex shrink-0 items-center rounded-full px-2.5 py-0.5 text-xs font-bold",
              live.state === "after" ? "bg-slate-100 text-slate-600 dark:bg-zinc-800 dark:text-slate-300" : "bg-violet-600 text-white"
            )}
          >
            {live.label}
          </span>
        )}
            {!expanded && step && (
              <span className={cn("min-w-0 text-[13px] font-bold leading-snug", step.tone === "urgent" ? "text-amber-800 dark:text-amber-200" : "text-slate-800 dark:text-slate-100")}>{step.title}</span>
            )}
            {(expanded || !step) && !live && <span className="text-[13px] font-bold text-slate-800 dark:text-slate-100">{tr("当日までのチェック")}</span>}
          </span>
          {!expanded && goods.length > 0 && (
            <span className="mt-1 flex flex-wrap gap-x-3 text-xs tabular-nums text-slate-600 dark:text-slate-400">
              <span>
                {tr("これから買う")} <b className="text-violet-700 dark:text-violet-300">{yen(totals.needYen)}</b> {tr("{n}点", { n: totals.toBuy })}
              </span>
              <span>
                {tr("購入済み")} <b className="text-slate-900 dark:text-white">{yen(totals.spentYen)}</b> {tr("{n}点", { n: totals.owned })}
              </span>
            </span>
          )}
        </span>
        <span className="flex shrink-0 items-center gap-0.5 text-xs font-bold text-violet-700 dark:text-violet-300">
          {expanded ? tr("閉じる") : tr("くわしく")}
          <ChevronDown className={cn("h-4 w-4 transition-transform", expanded && "rotate-180")} aria-hidden="true" />
        </span>
      </button>
      <div id="planner-body" hidden={!expanded} className="px-3 pb-3">
      {step && (
        <div className={cn("rounded-xl px-3 py-2.5", step.tone === "urgent" ? "bg-amber-50 ring-1 ring-amber-200 dark:bg-amber-950/40 dark:ring-amber-900" : "bg-white ring-1 ring-violet-100 dark:bg-zinc-900 dark:ring-zinc-800")}>
          <p className="text-[11px] font-bold text-violet-700 dark:text-violet-300">{tr("次にやること")}</p>
          <p className={cn("mt-0.5 font-bold", step.tone === "urgent" ? "text-amber-900 dark:text-amber-200" : "text-slate-900 dark:text-white")}>
            {step.tone === "done" && <Check className="mr-1 inline h-4 w-4 text-pink-600" aria-hidden="true" />}
            {step.title}
          </p>
          {step.detail && <p className="text-sm text-slate-600 dark:text-slate-400">{step.detail}</p>}
        </div>
      )}

      {/* 購入予定と購入済み */}
      {goods.length > 0 && (
        <dl className="mt-3 grid grid-cols-2 gap-2">
          <div className="rounded-xl bg-white px-3 py-2.5 ring-1 ring-violet-100 dark:bg-zinc-900 dark:ring-zinc-800">
            <dt className="text-xs font-bold text-slate-600 dark:text-slate-400">{tr("これから買う")}</dt>
            <dd className="mt-0.5">
              <span className="text-xl font-bold tabular-nums text-violet-700 dark:text-violet-300">{yen(totals.needYen)}</span>
              <span className="ml-1 text-sm tabular-nums text-slate-600 dark:text-slate-400">{tr("{n}点", { n: totals.toBuy })}</span>
              {totals.toBuyUnpriced > 0 && <span className="block text-[11px] text-slate-500">{tr("価格未登録{n}点は含みません", { n: totals.toBuyUnpriced })}</span>}
            </dd>
          </div>
          <div className="rounded-xl bg-white px-3 py-2.5 ring-1 ring-violet-100 dark:bg-zinc-900 dark:ring-zinc-800">
            <dt className="text-xs font-bold text-slate-600 dark:text-slate-400">{tr("購入済み")}</dt>
            <dd className="mt-0.5">
              <span className="text-xl font-bold tabular-nums text-slate-900 dark:text-white">{yen(totals.spentYen)}</span>
              <span className="ml-1 text-sm tabular-nums text-slate-600 dark:text-slate-400">{tr("{n}点", { n: totals.owned })}</span>
              {totals.ownedUnpriced > 0 && <span className="block text-[11px] text-slate-500">{tr("価格未登録{n}点は含みません", { n: totals.ownedUnpriced })}</span>}
            </dd>
          </div>
        </dl>
      )}

      {/* 操作（3つまで） */}
      <div className="mt-3 flex flex-wrap gap-2">
        {goods.length > 0 && (
          <button
            type="button"
            onClick={() => {
              sendVisit("plan_open");
              setSheet(true);
            }}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-violet-600 px-4 text-sm font-bold text-white shadow-sm hover:bg-violet-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-violet-500/40"
          >
            <ListChecks className="h-4 w-4" aria-hidden="true" />
            {totals.planned > 0 ? tr("購入予定を見直す") : tr("買うものを選ぶ")}
          </button>
        )}
        {event.officialUrl && (
          <a
            href={event.officialUrl}
            target="_blank"
            rel="noopener noreferrer nofollow"
            onClick={() => sendVisit("official_link")}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-white px-4 text-sm font-bold text-violet-700 ring-1 ring-violet-200 hover:bg-violet-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-violet-500/40 dark:bg-zinc-900 dark:text-violet-300 dark:ring-violet-900"
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            {tr("公式の販売ページ")}
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        )}
        {ics && (
          <button
            type="button"
            onClick={addToCalendar}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-white px-4 text-sm font-bold text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-violet-500/40 dark:bg-zinc-900 dark:text-slate-200 dark:ring-zinc-700"
          >
            <CalendarPlus className="h-4 w-4" aria-hidden="true" />
            {tr("カレンダーに追加")}
          </button>
        )}
      </div>
      {ics && <p className="mt-2 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">{tr("開催日と予約・販売の日時を、スマホのカレンダーに入れられます（通知はカレンダーの設定で）。")}</p>}
      </div>

      <PlanSheet open={sheet} goods={goods} quantities={quantities} plans={plans} readOnly={readOnly} onToggle={onTogglePlan} onClose={() => setSheet(false)} />
    </section>
  );
}

/** 購入予定を選ぶシート。未取得のグッズを上に、チェックでその場で保存（合計がすぐ変わる） */
function PlanSheet({
  open,
  goods,
  quantities,
  plans,
  readOnly,
  onToggle,
  onClose,
}: {
  open: boolean;
  goods: GoodsItem[];
  quantities: Quantities;
  plans: ReadonlySet<string>;
  readOnly: boolean;
  onToggle: (item: GoodsItem, on: boolean) => void;
  onClose: () => void;
}) {
  const tr = useTr();
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  const rows = useMemo(() => {
    const unowned = goods.filter((g) => !itemOwned(g, quantities));
    const owned = goods.filter((g) => itemOwned(g, quantities));
    return { unowned, owned };
  }, [goods, quantities]);
  const totals = planTotals(goods, quantities, plans);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
      aria-labelledby="plan-sheet-title"
      className="goods-sheet mb-0 mt-auto flex max-h-[88dvh] w-full max-w-lg flex-col rounded-t-3xl bg-white p-0 text-slate-900 shadow-2xl sm:m-auto sm:rounded-3xl dark:bg-zinc-900 dark:text-slate-100"
    >
      {open && (
        <>
          <div className="flex items-center justify-between gap-2 border-b border-slate-100 px-4 py-3 dark:border-zinc-800">
            <h2 id="plan-sheet-title" className="font-bold">
              {tr("買うものを選ぶ")}
            </h2>
            <button type="button" onClick={onClose} aria-label={tr("閉じる")} className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-slate-100 dark:hover:bg-zinc-800">
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto px-2 py-2">
            {readOnly && <p className="px-2 pb-2 text-sm text-amber-700 dark:text-amber-300">{tr("オフラインのため変更できません。")}</p>}
            <PlanList title={tr("未取得")} items={rows.unowned} plans={plans} readOnly={readOnly} onToggle={onToggle} />
            {rows.owned.length > 0 && <PlanList title={tr("取得済み")} items={rows.owned} plans={plans} readOnly={readOnly} onToggle={onToggle} muted />}
          </div>
          <div className="border-t border-slate-100 px-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 dark:border-zinc-800" aria-live="polite">
            <p className="flex items-baseline justify-between">
              <span className="text-sm text-slate-600 dark:text-slate-400">{tr("これから買う {n}点", { n: totals.toBuy })}</span>
              <span className="text-2xl font-bold tabular-nums text-violet-700 dark:text-violet-300">{yen(totals.needYen)}</span>
            </p>
            {totals.toBuyUnpriced > 0 && <p className="text-right text-[11px] text-slate-500">{tr("価格未登録{n}点は含みません", { n: totals.toBuyUnpriced })}</p>}
            <button type="button" onClick={onClose} className="mt-2 min-h-11 w-full rounded-xl bg-violet-600 text-sm font-bold text-white hover:bg-violet-700">
              {tr("できた")}
            </button>
          </div>
        </>
      )}
    </dialog>
  );
}

function PlanList({
  title,
  items,
  plans,
  readOnly,
  onToggle,
  muted = false,
}: {
  title: string;
  items: GoodsItem[];
  plans: ReadonlySet<string>;
  readOnly: boolean;
  onToggle: (item: GoodsItem, on: boolean) => void;
  muted?: boolean;
}) {
  const tr = useTr();
  const locale = useLocale();
  if (items.length === 0) return null;
  return (
    <section className="mb-2">
      <h3 className="px-2 pb-1 pt-1 text-xs font-bold text-slate-500 dark:text-slate-400">{title}</h3>
      <ul>
        {items.map((g) => {
          const on = plans.has(g.id);
          return (
            <li key={g.id}>
              <label className={cn("flex min-h-12 cursor-pointer items-center gap-3 rounded-xl px-2 py-2 hover:bg-slate-50 dark:hover:bg-zinc-800", muted && "opacity-70")}>
                <input
                  type="checkbox"
                  checked={on}
                  disabled={readOnly}
                  onChange={(e) => onToggle(g, e.target.checked)}
                  aria-label={tr("{name}を購入予定に入れる", { name: g.name })}
                  className="h-5 w-5 shrink-0 accent-violet-600"
                />
                <span className="min-w-0 flex-1 text-sm font-medium leading-snug">{g.name}</span>
                <span className={cn("shrink-0 text-sm font-bold tabular-nums", g.price === null && "font-normal text-slate-500")}>{formatPrice(g.price, locale)}</span>
              </label>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
