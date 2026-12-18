// 登録直後（イベントが0件）の画面: 「人気のリストから始める」
//   ゼロから作ることを必須にしない。グッズと価格が入ったリストを選ぶと、そのまま「持ってる」のチェックから始められる
//   * コピーして使う = テンプレートから自分のイベントを作る（作成者は自分）
//   * 参加して使う = 記事で公開している共有リストに参加する（自分の取得状況は自分だけに見える）
import Link from "next/link";
import { CalendarDays, ChevronRight, Copy, Plus, Users } from "lucide-react";
import { formatEventDate } from "@/lib/goods/format";
import { btn } from "@/lib/goods/ui";
import { cn } from "@/lib/utils";
import type { StarterList } from "@/lib/mochico/starter-lists";
import { AppMascot } from "@/components/mochico/MascotColorContext";

export function StarterLists({ lists }: { lists: StarterList[] }) {
  return (
    <section aria-labelledby="starter-title" className="mx-auto max-w-2xl px-4 pb-10 pt-4">
      <div className="flex items-center gap-3">
        <span aria-hidden="true" className="shrink-0">
          <AppMascot size={56} state="peek" />
        </span>
        <div>
          <h1 id="starter-title" className="text-lg font-bold text-slate-900 dark:text-white">
            人気のリストから始める
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">グッズと価格が入ったリストを選ぶと、すぐに「持ってる」をチェックできます。</p>
        </div>
      </div>

      {lists.length > 0 && (
        <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
          {lists.map((l) => {
            const date = formatEventDate(l.startDate, l.endDate);
            const copy = l.kind === "copy";
            return (
              <li key={l.key}>
                <Link
                  href={l.href}
                  className="group flex h-full items-center gap-3 rounded-2xl bg-white p-3.5 shadow-sm ring-1 ring-slate-200 transition hover:ring-violet-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-violet-500/40 active:scale-[0.99] dark:bg-zinc-900 dark:ring-zinc-800 dark:hover:ring-violet-800"
                >
                  <div className="min-w-0 flex-1">
                    <p className="line-clamp-2 font-bold leading-snug text-slate-900 dark:text-white">{l.title}</p>
                    {date && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-slate-600 dark:text-slate-400">
                        <CalendarDays className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        {date}
                      </p>
                    )}
                    <p className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
                      <span className="font-bold tabular-nums text-violet-700 dark:text-violet-300">
                        全{l.count}点・合計{l.total.toLocaleString("ja-JP")}円
                      </span>
                      <span
                        className={cn(
                          "inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-bold",
                          copy ? "bg-violet-100 text-violet-800 dark:bg-violet-950 dark:text-violet-200" : "bg-pink-100 text-pink-800 dark:bg-pink-950 dark:text-pink-200"
                        )}
                      >
                        {copy ? <Copy className="h-3 w-3" aria-hidden="true" /> : <Users className="h-3 w-3" aria-hidden="true" />}
                        {copy ? "コピーして使う" : "参加して使う"}
                      </span>
                    </p>
                  </div>
                  <ChevronRight className="h-5 w-5 shrink-0 text-slate-400 transition group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>
              </li>
            );
          })}
        </ul>
      )}

      <div className="mt-6 rounded-2xl border border-dashed border-slate-300 p-4 text-center dark:border-zinc-700">
        <p className="text-sm text-slate-600 dark:text-slate-400">{lists.length > 0 ? "行きたいイベントが無いときは" : "ライブやイベントを作って、グッズの写真と価格を登録すると、取得状況を一覧で管理できます。"}</p>
        <Link href="/mochico/events/new" className={cn(btn.primary, "mt-3")}>
          <Plus className="h-4 w-4" aria-hidden="true" />
          {lists.length > 0 ? "ゼロからイベントを作る" : "イベントを作成"}
        </Link>
      </div>
      {lists.length > 0 && (
        <p className="mt-4 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
          {lists.some((l) => l.kind === "copy") && "「コピーして使う」は自分のリストとして作成します。"}
          {lists.some((l) => l.kind === "join") && "「参加して使う」は公開中のリストに参加します。あなたの取得状況はあなただけに表示されます。"}
          価格は各公式サイトで確認したものです。
        </p>
      )}
    </section>
  );
}
