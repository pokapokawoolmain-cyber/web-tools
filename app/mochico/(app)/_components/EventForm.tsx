"use client";
// イベントの作成・編集フォーム
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { goodsBrowserClient } from "@/lib/goods/supabase/browser";
import { removeImages, uploadProcessedImage } from "@/lib/goods/image/storage";
import { LIMITS, friendlyDbError, normalizeOfficialUrl, validateEvent, type FieldErrors } from "@/lib/goods/validation";
import type { GoodsEvent } from "@/lib/goods/types";
import { btn, field } from "@/lib/goods/ui";
import { ImagePicker, type ImageChange } from "./ImagePicker";
import { useToast } from "./Toast";
import { useOnline } from "./useOnline";
import { ConfirmDialog } from "./ConfirmDialog";
import { ScheduleFields } from "./ScheduleFields";
import { EMPTY_SCHEDULE, isReservationOrderValid, isScheduleEmpty, scheduleToRow, type Schedule } from "@/lib/goods/schedule";
import { useTr } from "@/lib/mochico/i18n/app-client";

export function EventForm({ event }: { event?: GoodsEvent }) {
  const tr = useTr();
  const router = useRouter();
  const toast = useToast();
  const online = useOnline();
  const [title, setTitle] = useState(event?.title ?? "");
  const [description, setDescription] = useState(event?.description ?? "");
  const [officialUrl, setOfficialUrl] = useState(event?.officialUrl ?? "");
  const [startDate, setStartDate] = useState(event?.startDate ?? "");
  const [endDate, setEndDate] = useState(event?.endDate ?? "");
  const [cover, setCover] = useState<ImageChange>({ kind: "keep" });
  // 予約・販売スケジュール（開催日とは別）。古いキャッシュ等で無い場合は未設定として扱う
  const [schedule, setSchedule] = useState<Schedule>(event?.schedule ?? EMPTY_SCHEDULE);
  const [errors, setErrors] = useState<FieldErrors>({});
  // 入力し直したらその欄のエラーは消す（直したのに赤いままにしない）
  const clearError = (k: string) => setErrors((e) => (e[k] ? { ...e, [k]: "" } : e));
  const [saving, setSaving] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validateEvent({ title, description, startDate, endDate, officialUrl });
    if (!isReservationOrderValid(schedule)) errs.schedule = tr("予約締切は予約開始より後の日時にしてください");
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      const first = Object.keys(errs)[0];
      document.getElementById(first === "schedule" ? "ev-schedule-reserveEndDate" : `ev-${first}`)?.focus();
      return;
    }
    setSaving(true);
    const supabase = goodsBrowserClient();
    const payload = {
      title: title.trim(),
      description: description.trim() || null,
      start_date: startDate || null,
      end_date: endDate || null,
      ...scheduleToRow(schedule),
      official_url: normalizeOfficialUrl(officialUrl) ?? null,
    };

    try {
      let eventId = event?.id;
      if (!eventId) {
        const { data, error } = await supabase.from("events").insert(payload).select("id").single();
        if (error || !data) throw error;
        eventId = data.id as string;
      } else {
        const { error } = await supabase.from("events").update(payload).eq("id", eventId);
        if (error) throw error;
      }

      // カバー画像（イベント行が存在してからでないと Storage の RLS を通らない）
      if (cover.kind === "new") {
        try {
          const up = await uploadProcessedImage(supabase, eventId, "cover", cover.img);
          const { error } = await supabase.from("events").update({ cover_image_path: up.fullPath }).eq("id", eventId);
          if (error) {
            await removeImages(supabase, [up.fullPath, up.thumbPath]);
            throw error;
          }
          if (event?.coverImagePath) await removeImages(supabase, [event.coverImagePath, event.coverImagePath.replace(/-full\./, "-thumb.")]);
        } catch {
          toast.show(tr("イベントは保存しましたが、画像のアップロードに失敗しました。編集画面から再度お試しください。"), { tone: "error", duration: 7000 });
        }
      } else if (cover.kind === "remove" && event?.coverImagePath) {
        const { error } = await supabase.from("events").update({ cover_image_path: null }).eq("id", eventId);
        if (!error) await removeImages(supabase, [event.coverImagePath, event.coverImagePath.replace(/-full\./, "-thumb.")]);
      }

      if (event) {
        toast.show(tr("イベントを更新しました"));
        router.replace(`/mochico/events/${eventId}`);
      } else {
        // 作成直後はグッズ登録へ（イベント作成 → グッズ登録 → 一覧 の流れ）
        router.replace(`/mochico/events/${eventId}/items/new?first=1`);
      }
      router.refresh();
    } catch (err) {
      setSaving(false);
      toast.show(tr.any(friendlyDbError(err as { code?: string; message?: string })), { tone: "error" });
    }
  }

  async function onDelete() {
    if (!event) return;
    setSaving(true);
    const { error } = await goodsBrowserClient().from("events").update({ deleted_at: new Date().toISOString() }).eq("id", event.id);
    if (error) {
      setSaving(false);
      setConfirmDelete(false);
      toast.show(tr.any(friendlyDbError(error)), { tone: "error" });
      return;
    }
    toast.show(tr("イベントを削除しました"));
    router.replace("/mochico/events");
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-6">
      <div>
        <label htmlFor="ev-title" className={field.label}>
          {tr("イベント名")} <span className="text-red-600 dark:text-red-400">*</span>
        </label>
        <input
          id="ev-title"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            clearError("title");
          }}
          maxLength={LIMITS.eventTitle}
          aria-invalid={!!errors.title}
          aria-describedby={errors.title ? "ev-title-err" : undefined}
          className={field.input}
          placeholder={tr("例: 〇〇 LIVE TOUR 2026 東京公演")}
          autoComplete="off"
        />
        {errors.title && <p id="ev-title-err" className={field.error}>{tr.any(errors.title)}</p>}
      </div>

      {/* 開催日（予約・販売スケジュールとは別）。iPhone の日付欄は既定で縮まないため、列と入力欄の両方を縮められるようにする（横はみ出し防止） */}
      <fieldset>
      <legend className="mb-1 text-xs font-bold text-slate-500 dark:text-slate-400">{tr("開催日")}</legend>
      <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-3">
        <div className="min-w-0">
          <label htmlFor="ev-startDate" className={field.label}>{tr("開始日")}</label>
          <input id="ev-startDate" type="date" value={startDate} onChange={(e) => {
              setStartDate(e.target.value);
              clearError("endDate");
            }} className={field.dateInput} />
        </div>
        <div className="min-w-0">
          <label htmlFor="ev-endDate" className={field.label}>{tr("終了日")}</label>
          <input
            id="ev-endDate"
            type="date"
            value={endDate}
            min={startDate || undefined}
            onChange={(e) => {
              setEndDate(e.target.value);
              clearError("endDate");
            }}
            aria-invalid={!!errors.endDate}
            aria-describedby={errors.endDate ? "ev-endDate-err" : undefined}
            className={field.dateInput}
          />
        </div>
        {errors.endDate && <p id="ev-endDate-err" className={`${field.error} col-span-2`}>{tr.any(errors.endDate)}</p>}
        <p className={`${field.hint} col-span-2`}>{tr("1日だけのイベントは開始日のみでOK")}</p>
      </div>
      </fieldset>

      {/* 予約・販売スケジュール（任意）。設定済みなら最初から開いておく */}
      <details open={!isScheduleEmpty(schedule) || !!errors.schedule} className="rounded-2xl border border-slate-200 p-3 sm:p-4 dark:border-zinc-800">
        <summary className="cursor-pointer text-sm font-bold text-slate-800 dark:text-slate-100">{tr("予約・販売スケジュール（任意）")}</summary>
        <p className={field.hint}>{tr("グッズの予約期間や販売開始日。グッズごとに別の期間を設定することもできます。")}</p>
        <div className="mt-3">
          <ScheduleFields
            idPrefix="ev-schedule"
            value={schedule}
            disabled={saving}
            error={errors.schedule && tr.any(errors.schedule)}
            onChange={(v) => {
              setSchedule(v);
              clearError("schedule");
            }}
          />
        </div>
      </details>

      <div>
        <label htmlFor="ev-description" className={field.label}>{tr("概要")}</label>
        <textarea
          id="ev-description"
          value={description}
          onChange={(e) => {
            setDescription(e.target.value);
            clearError("description");
          }}
          maxLength={LIMITS.eventDescription}
          rows={3}
          aria-invalid={!!errors.description}
          className={field.input}
          placeholder={tr("会場、物販の時間、メモなど")}
        />
        {errors.description && <p className={field.error}>{tr.any(errors.description)}</p>}
      </div>

      <div>
        <label htmlFor="ev-officialUrl" className={field.label}>
          {tr("公式の販売ページ")}<span className="ml-1 text-xs font-normal text-slate-500">{tr("（任意）")}</span>
        </label>
        <input
          id="ev-officialUrl"
          type="url"
          inputMode="url"
          autoComplete="off"
          value={officialUrl}
          onChange={(e) => {
            setOfficialUrl(e.target.value);
            clearError("officialUrl");
          }}
          maxLength={500}
          aria-invalid={!!errors.officialUrl}
          aria-describedby="ev-officialUrl-help"
          className={field.input}
          placeholder="https://"
        />
        <p id="ev-officialUrl-help" className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          {tr("グッズの公式通販・物販のお知らせなど。イベント画面に「公式の販売ページ」として表示されます。")}
        </p>
        {errors.officialUrl && <p className={field.error}>{tr.any(errors.officialUrl)}</p>}
      </div>

      <ImagePicker label={tr("カバー画像")} currentUrl={event?.coverUrl ?? null} value={cover} onChange={setCover} aspect="wide" disabled={saving} />

      <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-between">
        {event ? (
          <button type="button" onClick={() => setConfirmDelete(true)} disabled={saving || !online} className={btn.danger}>
            {tr("イベントを削除")}
          </button>
        ) : (
          <span />
        )}
        <button type="submit" disabled={saving || !online} className={`${btn.primary} sm:min-w-40`}>
          {saving && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
          {event ? tr("保存する") : tr("作成してグッズを登録")}
        </button>
      </div>
      {!online && <p className="text-sm text-amber-700 dark:text-amber-400">{tr("オフラインのため保存できません。")}</p>}

      <ConfirmDialog
        open={confirmDelete}
        title={tr("このイベントを削除しますか？")}
        confirmLabel={tr("削除する")}
        busy={saving}
        onConfirm={onDelete}
        onCancel={() => setConfirmDelete(false)}
      >
        {tr("登録したグッズもあわせて表示されなくなります。この操作は元に戻せません。")}
      </ConfirmDialog>
    </form>
  );
}
