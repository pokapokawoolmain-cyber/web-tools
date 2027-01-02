"use client";
// ============================================================
// 共有カタログの表示＋「自分の管理に追加」
//   未ログイン（または未参加）でも「持ってる／欲しい」をつけられ、取得率と「欲しい」の合計がその場で分かる。
//   チェックはこの端末に置き、保存（ログイン → 参加）のときにまとめてサーバーへ渡す。
//   参加済み・作成者は、同じボタンで自分の記録（マイイベントと同じもの）をその場で変えられる。
// ============================================================
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CalendarDays, Check, Heart, Info, Loader2, Lock, Plus, Share2, X } from "lucide-react";
import { formatEventDate, formatPrice } from "@/lib/goods/format";
import { isScheduleEmpty } from "@/lib/goods/schedule";
import { ScheduleDetail, ScheduleLine } from "./ScheduleInfo";
import { btn } from "@/lib/goods/ui";
import { copyText } from "@/lib/goods/copy-text";
import { cn } from "@/lib/utils";
import { ImageFallback } from "./ImageFallback";
import type { SharedCatalog, SharedGoods } from "@/lib/goods/share";
import { catalogTotal } from "@/lib/goods/share-total";
import type { MyShareRecords } from "@/lib/goods/share-records";
import { goodsBrowserClient } from "@/lib/goods/supabase/browser";
import { sendVisit } from "@/components/mochico/AcquisitionBeacon";
import { campaignFromCookies } from "@/lib/goods/attribution";
import { useFx, useLocale, useT } from "@/lib/mochico/i18n/client";
import { FX_SOURCE_URL, formatFx, fxRateLabel, type FxInfo } from "@/lib/mochico/i18n/fx";
import { loadChecks, saveChecks, summarizeChecks, summarizeMarks, type ShareCheck, type ShareChecks } from "@/lib/goods/share-checks";

export type ShareRelation =
  | { kind: "anonymous" }
  | { kind: "none" }
  | { kind: "member"; eventId: string }
  | { kind: "owner"; eventId: string };

type JoinState = "idle" | "pending" | "error" | "unavailable";

/** ログイン後にこのリストへ戻って追加する */
const loginHref = (listId: string) => `/mochico/login?next=${encodeURIComponent(`/mochico/s/view?l=${listId}&join=1`)}`;

export function ShareCatalogView({ listId, catalog, relation, records, autoJoin }: { listId: string; catalog: SharedCatalog; relation: ShareRelation; records: MyShareRecords | null; autoJoin: boolean }) {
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
  const [checks, setChecks] = useState<ShareChecks>({});
  useEffect(() => {
    if (canCheck) setChecks(loadChecks(listId, goods));
  }, [canCheck, listId, goods]);
  const toggle = useCallback(
    (key: string, c: ShareCheck) => {
      setChecks((prev) => {
        const next = { ...prev };
        if (next[key] === c) delete next[key];
        else next[key] = c;
        saveChecks(listId, goods, next);
        return next;
      });
    },
    [listId, goods]
  );
  const resetChecks = useCallback(() => {
    saveChecks(listId, goods, {});
    setChecks({});
  }, [listId, goods]);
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
      const pending = loadChecks(listId, goods);
      const res = await fetch("/mochico/s/join", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ list: listId, checks: pending }),
      });
      const body = (await res.json().catch(() => ({}))) as { status?: string; eventId?: string };
      if (body.status === "login_required") {
        router.push(loginHref(listId));
        return;
      }
      if ((body.status === "joined" || body.status === "already" || body.status === "owner") && body.eventId) {
        saveChecks(listId, goods, {});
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
  }, [router, listId, goods]);

  useEffect(() => {
    if (autoJoin) join();
  }, [autoJoin, join]);

  return (
    <div className="mx-auto max-w-6xl px-4 pb-32 pt-4">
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

      <p className="mt-1 flex items-start gap-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
        <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        {relation.kind === "owner" ? t.ownerNote : relation.kind === "member" ? t.memberNote : checked ? t.check.saveNote : t.privacyNote}
      </p>
      <SendButton listId={listId} title={event.title} />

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
      <JoinBar listId={listId} relation={relation} state={joinState} onJoin={join} summary={summary} saveFailed={!!mine?.failed} fx={fx} />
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

/** ボタンの押下を、最初に来た記事（登録の流入元と同じ）に付けて数える */
const countCta = () => sendVisit("share_cta", campaignFromCookies(document.cookie));

/** ボタンからの追加（ログイン後の自動追加とは分けて数える） */
function clickJoin(onJoin: () => void) {
  countCta();
  onJoin();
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
              "flex min-h-11 items-center justify-center gap-1 whitespace-nowrap rounded-xl text-xs font-bold transition active:scale-95 max-[359px]:gap-0.5 max-[359px]:text-[11px]",
              owned ? "bg-pink-600 text-white" : "bg-slate-100 text-slate-700 dark:bg-zinc-800 dark:text-slate-200"
            )}
          >
            <Check className="h-4 w-4 shrink-0 max-[359px]:h-3 max-[359px]:w-3" aria-hidden="true" />
            {t.check.owned}
            {(mark.quantity ?? 0) >= 2 && <span className="tabular-nums">×{mark.quantity}</span>}
          </button>
          <button
            type="button"
            onClick={() => onToggle("want")}
            aria-pressed={want}
            aria-label={t.check.wantOf(item.name)}
            className={cn(
              "flex min-h-11 items-center justify-center gap-1 whitespace-nowrap rounded-xl text-xs font-bold transition active:scale-95 max-[359px]:gap-0.5 max-[359px]:text-[11px]",
              want ? "bg-amber-400 text-slate-900" : "bg-slate-100 text-slate-700 dark:bg-zinc-800 dark:text-slate-200"
            )}
          >
            <Heart className={cn("h-4 w-4 shrink-0 max-[359px]:h-3 max-[359px]:w-3", want && "fill-current")} aria-hidden="true" />
            {t.check.want}
          </button>
        </div>
      )}
    </li>
  );
}

type CheckSummary = ReturnType<typeof summarizeChecks> & { hasRandom: boolean };

/** このリストを友だちに送る。アドレス欄の URL はほかの人には開けないので、元の共有 URL を渡す */
function SendButton({ listId, title }: { listId: string; title: string }) {
  const t = useT().share;
  const [result, setResult] = useState<"copied" | "failed" | null>(null);
  const [busy, setBusy] = useState(false);
  async function send() {
    setBusy(true);
    setResult(null);
    try {
      const res = await fetch("/mochico/s/link", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ list: listId }) });
      const body = (await res.json()) as { path?: string };
      if (!res.ok || !body.path) throw new Error("no link");
      const url = window.location.origin + body.path;
      if (typeof navigator.share === "function") {
        try {
          await navigator.share({ title, url });
          return;
        } catch (e) {
          if (e instanceof DOMException && e.name === "AbortError") return; // 自分で閉じた
        }
      }
      setResult((await copyText(url)) ? "copied" : "failed");
    } catch {
      setResult("failed");
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="mt-2 flex flex-wrap items-center gap-2">
      <button type="button" onClick={send} disabled={busy} className={`${btn.ghost} border border-slate-200 dark:border-zinc-800`}>
        <Share2 className="h-4 w-4" aria-hidden="true" />
        {t.send}
      </button>
      <span role="status" className={cn("text-xs font-medium", result === "failed" ? "text-red-600 dark:text-red-400" : "text-slate-600 dark:text-slate-400")}>
        {result === "copied" ? t.sendCopied : result === "failed" ? t.sendFailed : ""}
      </span>
    </div>
  );
}

/** 下の固定バーの左側：「取得率」と「欲しい」の合計（2行） */
function SummaryLine({ summary, fx }: { summary: CheckSummary; fx: FxInfo | null }) {
  const t = useT().share;
  const locale = useLocale();
  return (
    <div className="min-w-0 flex-1 tabular-nums" aria-live="polite">
      <p className="text-[11px] font-bold leading-tight text-pink-700 dark:text-pink-300">
        {t.check.rate} {summary.rate}% <span className="whitespace-nowrap font-medium">({summary.owned}/{summary.total})</span>
      </p>
      <p className="mt-0.5 text-[11px] leading-tight text-slate-600 dark:text-slate-400">
        {t.check.wantCount(summary.want)}
        {summary.want > 0 && (
          <>
            {" "}
            <span className="whitespace-nowrap text-sm font-extrabold text-slate-900 dark:text-white">{formatPrice(summary.wantTotal, locale)}</span>
            {fx && <span className="whitespace-nowrap"> {t.fxApprox(formatFx(summary.wantTotal, fx))}</span>}
          </>
        )}
      </p>
    </div>
  );
}

/** 下の固定バー。グッズが見える範囲を広く取るため、集計とボタンを1行にまとめる（説明は本文側に出す） */
function JoinBar({ listId, relation, state, onJoin, summary, saveFailed, fx }: { listId: string; relation: ShareRelation; state: JoinState; onJoin: () => void; summary: CheckSummary | null; saveFailed: boolean; fx: FxInfo | null }) {
  const t = useT().share;
  const joined = relation.kind === "owner" || relation.kind === "member";
  const checked = !!summary && summary.owned + summary.want > 0;
  const cta = checked ? t.check.save : relation.kind === "anonymous" ? t.loginToAdd : t.add;
  const button = cn(btn.primary, "shrink-0 px-4", !summary && "flex-1");
  const error = joined ? (saveFailed ? t.check.saveFailed : null) : state === "error" ? t.addError : null;
  const notes = [
    !joined && summary?.hasRandom ? t.check.randomNote : null,
    summary && summary.wantUnpriced > 0 ? t.unpricedNote(summary.wantUnpriced) : null,
  ].filter(Boolean);
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white/95 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/95"
      style={{ paddingBottom: "max(0.5rem, env(safe-area-inset-bottom))" }}
    >
      <div className="mx-auto max-w-md px-4 pt-2">
        {!joined && state === "unavailable" ? (
          <p role="alert" className="text-sm font-medium text-amber-700 dark:text-amber-400">{t.unavailableNow}</p>
        ) : (
          <>
            {error && (
              <p role="alert" className="mb-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                {error}
              </p>
            )}
            {notes.length > 0 && <p className="mb-1.5 text-[11px] leading-snug text-slate-500 dark:text-slate-400">{notes.join(" ")}</p>}
            <div className="flex items-center gap-3">
              {summary && <SummaryLine summary={summary} fx={fx} />}
              {joined ? (
                <Link href={`/mochico/events/${relation.eventId}`} className={button}>
                  {t.openInMyEvents}
                </Link>
              ) : relation.kind === "anonymous" ? (
                <Link href={loginHref(listId)} onClick={countCta} className={button}>
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  {cta}
                </Link>
              ) : (
                <button type="button" onClick={() => clickJoin(onJoin)} disabled={state === "pending"} className={button}>
                  {state === "pending" ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Plus className="h-4 w-4" aria-hidden="true" />}
                  {state === "pending" ? t.adding : cta}
                </button>
              )}
            </div>
          </>
        )}
      </div>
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
