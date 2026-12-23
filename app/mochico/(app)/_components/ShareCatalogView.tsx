"use client";
// ============================================================
// 共有カタログの表示＋「自分の管理に追加」
//   未ログイン（または未参加）でも「持ってる／欲しい」をつけられ、取得率と「欲しい」の合計がその場で分かる。
//   チェックはこの端末に置き、保存（ログイン → 参加）のときにまとめてサーバーへ渡す。
//   参加済み・作成者は、同じボタンで自分の記録（マイイベントと同じもの）をその場で変えられる。
// ============================================================
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CalendarDays, Check, Heart, Info, Loader2, Lock, Plus, X } from "lucide-react";
import { formatEventDate, formatPrice } from "@/lib/goods/format";
import { isScheduleEmpty } from "@/lib/goods/schedule";
import { ScheduleDetail, ScheduleLine } from "./ScheduleInfo";
import { btn } from "@/lib/goods/ui";
import { cn } from "@/lib/utils";
import { ImageFallback } from "./ImageFallback";
import type { SharedCatalog, SharedGoods } from "@/lib/goods/share";
import { catalogTotal } from "@/lib/goods/share-total";
import type { MyShareRecords } from "@/lib/goods/share-records";
import { goodsBrowserClient } from "@/lib/goods/supabase/browser";
import { sendVisit } from "@/components/mochico/AcquisitionBeacon";
import { useFx, useLocale, useT } from "@/lib/mochico/i18n/client";
import { FX_SOURCE_URL, formatFx, fxRateLabel, type FxInfo } from "@/lib/mochico/i18n/fx";
import { checksStorageKey, clearChecks, loadChecks, saveChecks, summarizeChecks, summarizeMarks, type ShareCheck, type ShareChecks } from "@/lib/goods/share-checks";

export type ShareRelation =
  | { kind: "anonymous" }
  | { kind: "none" }
  | { kind: "member"; eventId: string }
  | { kind: "owner"; eventId: string };

type JoinState = "idle" | "pending" | "error" | "unavailable";

export function ShareCatalogView({ catalog, relation, records, autoJoin }: { catalog: SharedCatalog; relation: ShareRelation; records: MyShareRecords | null; autoJoin: boolean }) {
  const router = useRouter();
  const [detail, setDetail] = useState<SharedGoods | null>(null);
  const [joinState, setJoinState] = useState<JoinState>("idle");
  const inFlight = useRef(false);
  const { event, goods } = catalog;
  const locale = useLocale();
  const t = useT().share;
  const fx = useFx();
  const date = formatEventDate(event.startDate, event.endDate, locale);
  const sum = catalogTotal(goods);
  // 参加前: この端末に置くチェック。参加済み・作成者: 自分の記録（mine）
  const canCheck = relation.kind === "anonymous" || relation.kind === "none";
  const storageKey = useMemo(() => checksStorageKey(goods), [goods]);
  const validKeys = useMemo(() => new Set(goods.map((g) => g.key)), [goods]);
  const [checks, setChecks] = useState<ShareChecks>({});
  useEffect(() => {
    if (canCheck) setChecks(loadChecks(storageKey, validKeys));
  }, [canCheck, storageKey, validKeys]);
  const toggle = useCallback(
    (key: string, c: ShareCheck) => {
      setChecks((prev) => {
        const next = { ...prev };
        if (next[key] === c) delete next[key];
        else next[key] = c;
        saveChecks(storageKey, next);
        return next;
      });
    },
    [storageKey]
  );
  const resetChecks = useCallback(() => {
    clearChecks(storageKey);
    setChecks({});
  }, [storageKey]);
  const checked = Object.keys(checks).length > 0;
  const eventHref = relation.kind === "owner" || relation.kind === "member" ? `/mochico/events/${relation.eventId}` : null;
  const mine = useMyRecords(records);
  const canMark = canCheck || !!mine;
  const markOf = (key: string): Mark | undefined => {
    if (canCheck) return { owned: checks[key] === "owned", want: checks[key] === "want" };
    const r = mine?.items[key];
    return r && { owned: r.quantity > 0, want: r.want, quantity: r.quantity };
  };
  const onMark = (g: SharedGoods, c: ShareCheck) => {
    if (canCheck) return toggle(g.key, c);
    // ランダム商品（絵柄ごと）と2個以上は、ここで数を変えずにマイイベントへ（まちがって減らさない）
    if (c === "owned" && (g.kind === "random" || (mine?.items[g.key]?.quantity ?? 0) >= 2)) {
      if (eventHref) router.push(eventHref);
      return;
    }
    mine?.toggle(g.key, c);
  };
  const summary: CheckSummary | null = canCheck
    ? { ...summarizeChecks(goods, checks), hasRandom: goods.some((g) => g.kind === "random" && checks[g.key] === "owned") }
    : mine
      ? { ...summarizeMarks(goods, (k) => markOf(k) ?? { owned: false, want: false }), hasRandom: false }
      : null;

  const join = useCallback(async () => {
    // 連打・二重送信でも1回だけ送る（DB 側でも UNIQUE で重複しない）
    if (inFlight.current) return;
    inFlight.current = true;
    setJoinState("pending");
    try {
      // ログイン前につけたチェックも一緒に渡す（ログイン後の自動追加でも読めるよう、保存場所から直接読む）
      const pending = loadChecks(storageKey, validKeys);
      const res = await fetch("/mochico/s/join", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ checks: pending }),
      });
      const body = (await res.json().catch(() => ({}))) as { status?: string; eventId?: string };
      if (body.status === "login_required") {
        router.push(`/mochico/login?next=${encodeURIComponent("/mochico/s/view?join=1")}`);
        return;
      }
      if ((body.status === "joined" || body.status === "already" || body.status === "owner") && body.eventId) {
        clearChecks(storageKey);
        router.replace(`/mochico/events/${body.eventId}?${body.status === "joined" ? "added=1" : "already=1"}`);
        router.refresh();
        return;
      }
      setJoinState(["invalid", "revoked", "expired", "unavailable"].includes(body.status ?? "") ? "unavailable" : "error");
    } catch {
      setJoinState("error");
    } finally {
      inFlight.current = false;
    }
  }, [router, storageKey, validKeys]);

  useEffect(() => {
    if (autoJoin) join();
  }, [autoJoin, join]);

  return (
    <div className={cn("mx-auto max-w-6xl px-4 pt-4", canMark ? "pb-64" : "pb-36")}>
      <p className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-pink-50 px-3 py-1 text-xs font-bold text-pink-700 dark:bg-pink-950/50 dark:text-pink-300">
        {t.badge}
      </p>

      {event.coverUrl && (
        <div className="aspect-[5/2] w-full overflow-hidden rounded-2xl bg-slate-200 sm:aspect-[4/1] dark:bg-zinc-800">
          {/* eslint-disable-next-line @next/next/no-img-element -- 署名付きURL */}
          <img src={event.coverUrl} alt="" className="h-full w-full object-cover" referrerPolicy="no-referrer" />
        </div>
      )}
      <h1 className="mt-3 text-xl font-bold leading-snug text-slate-900 sm:text-2xl dark:text-white">{event.title}</h1>
      {sum.priced > 0 && (
        <div className="mt-3 rounded-2xl border border-pink-200 bg-pink-50 px-4 py-3 dark:border-pink-900/60 dark:bg-pink-950/40">
          <p className="text-sm font-bold text-pink-800 dark:text-pink-200">{t.totalLead(goods.length)}</p>
          <p className="mt-0.5 text-3xl font-extrabold tabular-nums tracking-tight text-slate-900 dark:text-white">{t.total(formatPrice(sum.total, locale))}</p>
          {fx && (
            <p className="mt-0.5 text-base font-bold tabular-nums text-slate-700 dark:text-slate-300">{t.fxApprox(formatFx(sum.total, fx))}</p>
          )}
          {sum.unpriced > 0 && <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{t.unpricedNote(sum.unpriced)}</p>}
          {fx && (
            <p className="mt-1 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
              {t.fxDisclaimer} {t.fxNote(fxRateLabel(fx), fx.date)} ·{" "}
              <a href={FX_SOURCE_URL} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                {t.fxSource}
              </a>
            </p>
          )}
        </div>
      )}
      {!canCheck && <TopJoin relation={relation} state={joinState} onJoin={join} />}
      {date && (
        <p className="mt-1 flex items-center gap-1 text-sm text-slate-600 dark:text-slate-400">
          <CalendarDays className="h-4 w-4" aria-hidden="true" />
          <span className="sr-only">{t.eventDate}</span>
          {date}
        </p>
      )}
      <ScheduleDetail schedule={event.schedule} className="mt-1.5" />
      {event.description && <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-slate-700 dark:text-slate-300">{event.description}</p>}

      <p className="mt-5 text-sm font-bold text-slate-800 dark:text-slate-200">
        <span className="tabular-nums">{t.goodsCount(goods.length)}</span>
      </p>
      {canMark && goods.length > 0 && (
        <p className="mt-1 flex items-start gap-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-pink-600 dark:text-pink-400" aria-hidden="true" />
          {canCheck ? t.check.hint : t.check.memberHint}
        </p>
      )}

      {goods.length === 0 ? (
        <p className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-10 text-center text-sm text-slate-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-slate-400">
          {t.empty}
        </p>
      ) : (
        <ul className="mt-2 grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {goods.map((g) => (
            <ShareCard key={g.key} item={g} onOpen={() => setDetail(g)} mark={markOf(g.key)} onToggle={(c) => onMark(g, c)} />
          ))}
        </ul>
      )}

      {canCheck && checked && (
        <div className="mt-4 text-right">
          <button type="button" onClick={resetChecks} className="text-xs font-medium text-slate-500 underline underline-offset-2 dark:text-slate-400">
            {t.check.clear}
          </button>
        </div>
      )}
      <JoinBar relation={relation} state={joinState} onJoin={join} summary={summary} saveFailed={!!mine?.failed} fx={fx} />
      <ShareDetailSheet item={detail} onClose={() => setDetail(null)} />
    </div>
  );
}

interface Mark {
  owned: boolean;
  want: boolean;
  /** 参加済みの人の所持数（2以上のときだけ表示する） */
  quantity?: number;
}

/** 参加済み・作成者の記録。押したらすぐ表示を変えて本人の行へ保存し、失敗したら元に戻す */
function useMyRecords(records: MyShareRecords | null) {
  const [items, setItems] = useState(records?.items ?? {});
  const [failed, setFailed] = useState(false);
  // 保存中のグッズは次の操作を受け付けない（古い保存が後から届いて上書きしないように）
  const busy = useRef(new Set<string>());
  useEffect(() => {
    if (records) setItems(records.items);
  }, [records]);
  if (!records) return null;
  const { userId } = records;
  const toggle = async (key: string, c: ShareCheck) => {
    const prev = items[key];
    if (!prev || busy.current.has(key)) return;
    busy.current.add(key);
    setFailed(false);
    const next = c === "owned" ? { ...prev, quantity: prev.quantity > 0 ? 0 : 1 } : { ...prev, want: !prev.want };
    setItems((s) => ({ ...s, [key]: next }));
    try {
      const db = goodsBrowserClient();
      const { error } =
        c === "owned"
          ? await db.from("ownerships").upsert({ goods_id: prev.goodsId, user_id: userId, quantity: next.quantity, status: next.quantity > 0 ? "owned" : "unowned" }, { onConflict: "user_id,goods_id" })
          : next.want
            ? await db.from("purchase_plans").upsert({ user_id: userId, goods_id: prev.goodsId }, { onConflict: "user_id,goods_id", ignoreDuplicates: true })
            : await db.from("purchase_plans").delete().eq("user_id", userId).eq("goods_id", prev.goodsId);
      if (error) throw error;
    } catch {
      setItems((s) => ({ ...s, [key]: prev }));
      setFailed(true);
    } finally {
      busy.current.delete(key);
    }
  };
  return { items, toggle, failed };
}

/** ボタンからの追加（ログイン後の自動追加とは分けて数える） */
function clickJoin(onJoin: () => void) {
  sendVisit("share_cta");
  onJoin();
}

/** 上部の「このリストで記録する」導線。下の固定バーと同じ動作で、参加済み・作成者には出さない */
function TopJoin({ relation, state, onJoin }: { relation: ShareRelation; state: JoinState; onJoin: () => void }) {
  const t = useT().share;
  if (relation.kind === "owner" || relation.kind === "member" || state === "unavailable") return null;
  const label = t.topCta;
  return relation.kind === "anonymous" ? (
    <Link href={`/mochico/login?next=${encodeURIComponent("/mochico/s/view?join=1")}`} onClick={() => sendVisit("share_cta")} className={`${btn.primary} mt-3 w-full sm:w-auto`}>
      <Plus className="h-4 w-4" aria-hidden="true" />
      {label}
    </Link>
  ) : (
    <button type="button" onClick={() => clickJoin(onJoin)} disabled={state === "pending"} className={`${btn.primary} mt-3 w-full sm:w-auto`}>
      {state === "pending" ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Plus className="h-4 w-4" aria-hidden="true" />}
      {state === "pending" ? t.adding : label}
    </button>
  );
}

function ShareCard({ item, onOpen, mark, onToggle }: { item: SharedGoods; onOpen: () => void; mark?: Mark; onToggle: (c: ShareCheck) => void }) {
  const [failed, setFailed] = useState(false);
  const locale = useLocale();
  const t = useT().share;
  const owned = !!mark?.owned;
  const want = !!mark?.want;
  return (
    <li className={cn("flex flex-col overflow-hidden rounded-2xl", mark && "bg-white shadow-sm ring-1 ring-slate-200 dark:bg-zinc-900 dark:ring-zinc-800", owned && "ring-2 ring-pink-500 dark:ring-pink-500", want && !owned && "ring-2 ring-amber-400 dark:ring-amber-500")}>
      <button
        type="button"
        onClick={onOpen}
        aria-label={t.cardLabel(item.name, formatPrice(item.price, locale))}
        className={cn(
          "flex w-full flex-1 flex-col overflow-hidden bg-white text-left transition active:scale-[0.97] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-500/40 dark:bg-zinc-900",
          !mark ? "h-full rounded-2xl border-2 border-transparent shadow-sm ring-1 ring-slate-200 dark:ring-zinc-800" : "rounded-t-2xl"
        )}
      >
        <div className="relative aspect-square w-full overflow-hidden bg-slate-100 dark:bg-zinc-800">
          {item.thumbUrl && !failed ? (
            // eslint-disable-next-line @next/next/no-img-element -- 署名付きURLのサムネ
            <img src={item.thumbUrl} alt="" loading="lazy" decoding="async" referrerPolicy="no-referrer" onError={() => setFailed(true)} className="h-full w-full object-contain" />
          ) : (
            <ImageFallback missing={item.hasImage} />
          )}
          <span className="absolute right-1.5 top-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-slate-600 shadow-sm dark:bg-zinc-900/90 dark:text-slate-300" aria-hidden="true">
            <Info className="h-4 w-4" />
          </span>
          {item.kind === "random" && (
            <span className="absolute left-1.5 top-1.5 rounded-full border border-slate-300 bg-white/90 px-2 py-0.5 text-xs font-bold text-slate-600 dark:border-zinc-600 dark:bg-zinc-900/90 dark:text-slate-300">
              {t.variantsBadge(item.variants.length)}
            </span>
          )}
        </div>
        <div className="flex flex-1 flex-col gap-0.5 px-2.5 pb-2.5 pt-2">
          {item.category && <span className="line-clamp-1 text-[11px] font-medium text-slate-500 dark:text-slate-400">{item.category}</span>}
          <span className="line-clamp-2 min-h-[2.5em] text-[13px] font-bold leading-tight text-slate-900 dark:text-white">{item.name}</span>
          <span className={cn("mt-auto pt-1 text-sm font-bold tabular-nums", item.price === null ? "text-slate-500 dark:text-slate-400" : "text-slate-900 dark:text-slate-100")}>
            {formatPrice(item.price, locale)}
          </span>
          {item.scheduleOwn && !isScheduleEmpty(item.schedule) && <ScheduleLine schedule={item.schedule} compact className="pt-0.5 text-[11px]" />}
        </div>
      </button>
      {mark && (
        <div className="grid grid-cols-2 gap-1 px-1.5 pb-1.5">
          <button
            type="button"
            onClick={() => onToggle("owned")}
            aria-pressed={owned}
            aria-label={t.check.ownedOf(item.name)}
            className={cn(
              "flex min-h-11 items-center justify-center gap-1 rounded-xl text-xs font-bold transition active:scale-95",
              owned ? "bg-pink-600 text-white" : "bg-slate-100 text-slate-700 dark:bg-zinc-800 dark:text-slate-200"
            )}
          >
            <Check className="h-4 w-4" aria-hidden="true" />
            {t.check.owned}
            {(mark.quantity ?? 0) >= 2 && <span className="tabular-nums">×{mark.quantity}</span>}
          </button>
          <button
            type="button"
            onClick={() => onToggle("want")}
            aria-pressed={want}
            aria-label={t.check.wantOf(item.name)}
            className={cn(
              "flex min-h-11 items-center justify-center gap-1 rounded-xl text-xs font-bold transition active:scale-95",
              want ? "bg-amber-400 text-slate-900" : "bg-slate-100 text-slate-700 dark:bg-zinc-800 dark:text-slate-200"
            )}
          >
            <Heart className={cn("h-4 w-4", want && "fill-current")} aria-hidden="true" />
            {t.check.want}
          </button>
        </div>
      )}
    </li>
  );
}

type CheckSummary = ReturnType<typeof summarizeChecks> & { hasRandom: boolean };

/** 下の固定バーに出す「取得率」と「欲しい」の合計 */
function SummaryLine({ summary, fx }: { summary: CheckSummary; fx: FxInfo | null }) {
  const t = useT().share;
  const locale = useLocale();
  return (
    <div className="grid grid-cols-[auto_1fr] items-center gap-3" aria-live="polite">
      <div className="flex flex-col items-center justify-center rounded-xl bg-pink-50 px-3 py-1.5 dark:bg-pink-950/50">
        <span className="text-[10px] font-bold text-pink-700 dark:text-pink-300">{t.check.rate}</span>
        <span className="text-xl font-extrabold tabular-nums leading-none text-pink-700 dark:text-pink-300">{summary.rate}%</span>
        <span className="mt-0.5 text-[10px] tabular-nums text-pink-700/80 dark:text-pink-300/80">{t.check.ownedCount(summary.owned, summary.total)}</span>
      </div>
      <div className="min-w-0">
        {summary.want > 0 ? (
          <>
            <p className="text-[11px] font-bold text-slate-600 dark:text-slate-400">
              {t.check.wantTotal} · <span className="tabular-nums">{t.check.wantCount(summary.want)}</span>
            </p>
            <p className="text-lg font-extrabold tabular-nums leading-tight text-slate-900 dark:text-white">
              {formatPrice(summary.wantTotal, locale)}
              {fx && <span className="ml-1.5 text-xs font-bold text-slate-500 dark:text-slate-400">{t.fxApprox(formatFx(summary.wantTotal, fx))}</span>}
            </p>
            {summary.wantUnpriced > 0 && <p className="text-[10px] text-slate-500 dark:text-slate-400">{t.unpricedNote(summary.wantUnpriced)}</p>}
          </>
        ) : (
          <p className="text-xs leading-snug text-slate-500 dark:text-slate-400">{t.check.wantNone}</p>
        )}
      </div>
    </div>
  );
}

function JoinBar({ relation, state, onJoin, summary, saveFailed, fx }: { relation: ShareRelation; state: JoinState; onJoin: () => void; summary: CheckSummary | null; saveFailed: boolean; fx: FxInfo | null }) {
  const t = useT().share;
  const checked = !!summary && summary.owned + summary.want > 0;
  const cta = checked ? t.check.save : relation.kind === "anonymous" ? t.loginToAdd : t.add;
  let content: React.ReactNode;
  if (relation.kind === "owner" || relation.kind === "member") {
    content = (
      <>
        {saveFailed && (
          <p role="alert" className="text-sm font-medium text-red-600 dark:text-red-400">
            {t.check.saveFailed}
          </p>
        )}
        {summary && <SummaryLine summary={summary} fx={fx} />}
        <p className="flex items-center gap-1.5 text-sm text-slate-700 dark:text-slate-300">
          <Check className="h-4 w-4 text-pink-600 dark:text-pink-400" aria-hidden="true" />
          {relation.kind === "owner" ? t.ownerNote : t.memberNote}
        </p>
        <Link href={`/mochico/events/${relation.eventId}`} className={`${btn.primary} w-full`}>
          {t.openInMyEvents}
        </Link>
      </>
    );
  } else if (state === "unavailable") {
    content = <p role="alert" className="text-sm font-medium text-amber-700 dark:text-amber-400">{t.unavailableNow}</p>;
  } else {
    content = (
      <>
        {state === "error" && (
          <p role="alert" className="text-sm font-medium text-red-600 dark:text-red-400">
            {t.addError}
          </p>
        )}
        {summary && <SummaryLine summary={summary} fx={fx} />}
        {relation.kind === "anonymous" ? (
          <Link href={`/mochico/login?next=${encodeURIComponent("/mochico/s/view?join=1")}`} onClick={() => sendVisit("share_cta")} className={`${btn.primary} w-full`}>
            <Plus className="h-4 w-4" aria-hidden="true" />
            {cta}
          </Link>
        ) : (
          <button type="button" onClick={() => clickJoin(onJoin)} disabled={state === "pending"} className={`${btn.primary} w-full`}>
            {state === "pending" ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Plus className="h-4 w-4" aria-hidden="true" />}
            {state === "pending" ? t.adding : cta}
          </button>
        )}
        <p className="flex items-start gap-1.5 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
          <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          {checked ? t.check.saveNote : t.privacyNote}
        </p>
        {summary?.hasRandom && <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">{t.check.randomNote}</p>}
      </>
    );
  }
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white/95 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/95"
      style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
    >
      <div className="mx-auto flex max-w-md flex-col gap-2 px-4 pt-3">{content}</div>
    </div>
  );
}

function ShareDetailSheet({ item, onClose }: { item: SharedGoods | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [failed, setFailed] = useState(false);
  const locale = useLocale();
  const tt = useT();
  const t = tt.share;
  const fx = useFx();
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    setFailed(false);
    if (item && !d.open) d.showModal();
    if (!item && d.open) d.close();
  }, [item]);
  const src = item?.imageUrl ?? item?.thumbUrl ?? null;
  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
      aria-labelledby="share-detail-title"
      className="goods-sheet mb-0 mt-auto w-full max-w-lg rounded-t-3xl bg-white p-0 text-slate-900 shadow-2xl sm:m-auto sm:rounded-3xl dark:bg-zinc-900 dark:text-slate-100"
    >
      {item && (
        <div className="goods-slide-up max-h-[88dvh] overflow-y-auto" style={{ paddingBottom: "env(safe-area-inset-bottom)" }}>
          <div className={cn("relative w-full bg-slate-100 dark:bg-zinc-800", item.hasImage ? "aspect-square max-h-[60dvh]" : "h-36")}>
            {src && !failed ? (
              // eslint-disable-next-line @next/next/no-img-element -- 署名付きURL
              <img src={src} alt={item.name} referrerPolicy="no-referrer" onError={() => setFailed(true)} className="h-full w-full object-contain" />
            ) : (
              <ImageFallback missing={item.hasImage} />
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label={tt.common.close}
              className="absolute right-2 top-2 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-slate-700 shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:bg-zinc-900/90 dark:text-slate-200"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
          <div className="p-5">
            {item.category && <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{item.category}</p>}
            <h2 id="share-detail-title" className="mt-0.5 text-lg font-bold leading-snug">
              {item.name}
            </h2>
            <p className="mt-1 text-xl font-bold tabular-nums">
              {formatPrice(item.price, locale)}
              {fx && item.price !== null && <span className="ml-2 text-sm font-medium text-slate-500 dark:text-slate-400">{t.fxApprox(formatFx(item.price, fx))}</span>}
            </p>
            <ScheduleDetail schedule={item.schedule} source={item.scheduleOwn ? "own" : "event"} className="mt-2" />
            {item.description && <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-slate-700 dark:text-slate-300">{item.description}</p>}
            {item.kind === "random" && item.variants.length > 0 && (
              <section className="mt-5" aria-labelledby="share-variants-title">
                <h3 id="share-variants-title" className="text-sm font-bold">
                  {t.variantsTitle(item.variants.length)}
                </h3>
                <ul className="mt-2 grid grid-cols-3 gap-2">
                  {item.variants.map((v, i) => (
                    <li key={`${v.name}-${i}`} className="flex flex-col gap-1">
                      <div className="aspect-square overflow-hidden rounded-xl bg-slate-100 dark:bg-zinc-800">
                        {v.thumbUrl ? (
                          // eslint-disable-next-line @next/next/no-img-element -- 署名付きURLのサムネ
                          <img src={v.thumbUrl} alt="" loading="lazy" referrerPolicy="no-referrer" className="h-full w-full object-contain" />
                        ) : (
                          <span className="flex h-full items-center justify-center text-[10px] text-slate-400">{tt.common.noImage}</span>
                        )}
                      </div>
                      <span className="line-clamp-2 text-xs font-medium">{v.name}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}
