"use client";
// 参加中のリスト（みんなのリスト・共有されたリスト）を、自分のリストに変えて編集できるようにする
//   参加中のリストの中身は持ち主しか変えられないので、記録ごと自分用にコピーし、元のリストからは抜ける。
//   写真が一部でも写せなかったときは、元のリストを残す（見比べて足せるように）
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Pencil } from "lucide-react";
import { copyEventToMine } from "@/lib/goods/copy-event";
import { goodsBrowserClient } from "@/lib/goods/supabase/browser";
import { friendlyDbError } from "@/lib/goods/validation";
import { btn } from "@/lib/goods/ui";
import { useTr } from "@/lib/mochico/i18n/app-client";
import { useToast } from "./Toast";
import { useOnline } from "./useOnline";

export function CopyToEditButton({ eventId, userId }: { eventId: string; userId: string }) {
  const tr = useTr();
  const router = useRouter();
  const toast = useToast();
  const online = useOnline();
  const ref = useRef<HTMLDialogElement>(null);
  const running = useRef(false);
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState<{ done: number; total: number } | null>(null);
  const [error, setError] = useState<string | null>(null);

  // コピーの途中でページを閉じようとしたら確認を出す
  useEffect(() => {
    if (!busy) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [busy]);

  async function run() {
    if (running.current) return;
    running.current = true;
    setBusy(true);
    setError(null);
    const supabase = goodsBrowserClient();
    try {
      const { eventId: copyId, failedImages } = await copyEventToMine(supabase, userId, eventId, (done, total) => setProgress({ done, total }));
      let left = false;
      if (failedImages === 0) {
        const { error: leaveError } = await supabase.from("event_memberships").delete().eq("event_id", eventId).eq("user_id", userId).eq("role", "member");
        left = !leaveError;
      }
      toast.show(
        failedImages > 0
          ? tr("自分のリストにしました。写真{n}枚はコピーできなかったため、元のリストも残しています。", { n: failedImages })
          : left
            ? tr("自分のリストにしました。グッズの追加や編集ができます。")
            : tr("自分のリストにしました。元のリストもマイイベントに残っています。"),
        failedImages > 0 ? { tone: "error", duration: 10000 } : undefined
      );
      ref.current?.close();
      router.replace(`/mochico/events/${copyId}`);
      router.refresh();
    } catch (err) {
      setError(tr.any(friendlyDbError(err as { code?: string; message?: string; hint?: string })));
      setBusy(false);
      setProgress(null);
      running.current = false;
    }
  }

  return (
    <>
      <button type="button" onClick={() => ref.current?.showModal()} disabled={!online} className={`${btn.secondary} mt-3 w-full sm:w-auto`}>
        <Pencil className="h-4 w-4" aria-hidden="true" />
        {tr("自分のリストにして編集する")}
      </button>
      <dialog
        ref={ref}
        onCancel={(e) => {
          if (busy) e.preventDefault();
        }}
        aria-labelledby="copy-to-edit-title"
        className="goods-sheet m-auto w-[calc(100%-2rem)] max-w-sm rounded-2xl bg-white p-0 text-slate-900 shadow-2xl dark:bg-zinc-900 dark:text-slate-100"
      >
        <div className="p-6">
          <h2 id="copy-to-edit-title" className="text-base font-bold">
            {tr("自分のリストにして編集しますか？")}
          </h2>
          <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            <li>{tr("グッズの追加・削除、名前・価格・写真の変更が自由にできます。")}</li>
            <li>{tr("「持ってる」の数と購入予定は、そのまま引き継ぎます。")}</li>
            <li>{tr("元のリストからは抜けます。このあと元のリストに入った価格の訂正や追加グッズは反映されません。")}</li>
          </ul>
          {busy && (
            <p role="status" className="mt-3 text-sm font-medium tabular-nums text-slate-700 dark:text-slate-300">
              {progress && progress.total > 0 ? tr("写真をコピー中（{done}/{total}）", progress) : tr("コピー中…")}
            </p>
          )}
          {error && (
            <p role="alert" className="mt-3 text-sm font-medium text-red-600 dark:text-red-400">
              {error}
            </p>
          )}
          <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <button type="button" onClick={() => ref.current?.close()} disabled={busy} className={btn.secondary}>
              {tr("キャンセル")}
            </button>
            <button type="button" onClick={run} disabled={busy || !online} className={btn.primary}>
              {busy && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
              {tr("自分のリストにする")}
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
