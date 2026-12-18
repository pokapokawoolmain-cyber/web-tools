// 「みんなのリスト」のカード一覧と、登録直後（イベントが0件）の画面
//   ゼロから作ることを必須にしない。グッズと価格が入ったリストを選ぶと、そのまま「持ってる」のチェックから始められる
//   * コピーして使う = テンプレートから自分のイベントを作る（作成者は自分）
//   * 参加して使う = 記事で公開している共有リストに参加する（自分の取得状況は自分だけに見える）
//   カード: サムネ → リスト名 → 日付・点数・合計 → 記事へのリンク（カード本体とは別のリンク）
import Link from "next/link";
import { BookOpen, CalendarDays, Copy, Plus, Users } from "lucide-react";
import { formatEventDate } from "@/lib/goods/format";
import { btn } from "@/lib/goods/ui";
import { cn } from "@/lib/utils";
import type { StarterList } from "@/lib/mochico/starter-lists";
import { AppMascot } from "@/components/mochico/MascotColorContext";

export function StarterListGrid({ lists }: { lists: StarterList[] }) {
  return (
    <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
      {lists.map((l) => {
        const date = formatEventDate(l.startDate, l.endDate);
        const copy = l.kind === "copy";
        return (
          <li key={l.key} className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 dark:bg-zinc-900 dark:ring-zinc-800">
            <Link
              href={l.href}
              className="group flex flex-1 flex-col focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-violet-500/40"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-violet-100 to-pink-100 dark:from-violet-950 dark:to-pink-950">
                {l.thumbUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element -- 署名付きURLのカバー画像
                  <img src={l.thumbUrl} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover transition group-hover:scale-[1.03]" />
                ) : (
                  <span className="flex h-full w-full items-center justify-center" aria-hidden="true">
                    <AppMascot size={56} state="peek" />
                  </span>
                )}
                <span
                  className={cn(
                    "absolute left-1.5 top-1.5 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-bold shadow-sm",
                    copy ? "bg-violet-600 text-white" : "bg-pink-600 text-white"
                  )}
                >
                  {copy ? <Copy className="h-3 w-3" aria-hidden="true" /> : <Users className="h-3 w-3" aria-hidden="true" />}
                  {copy ? "コピーして使う" : "参加して使う"}
                </span>
              </div>
              <div className="flex flex-1 flex-col gap-1 px-2.5 pb-2 pt-2">
                <p className="line-clamp-3 text-[13px] font-bold leading-snug text-slate-900 dark:text-white">{l.title}</p>
                {date && (
                  <p className="flex items-center gap-1 text-[11px] text-slate-600 dark:text-slate-400">
                    <CalendarDays className="h-3 w-3 shrink-0" aria-hidden="true" />
                    {date}
                  </p>
                )}
                <p className="mt-auto pt-0.5 text-xs font-bold tabular-nums text-violet-700 dark:text-violet-300">
                  全{l.count}点・合計{l.total.toLocaleString("ja-JP")}円
                </p>
              </div>
            </Link>
            {l.articleHref && (
              <Link
                href={l.articleHref}
                className="flex min-h-10 items-center gap-1 border-t border-slate-100 px-2.5 text-xs font-bold text-slate-600 hover:bg-slate-50 hover:text-violet-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-violet-500/40 dark:border-zinc-800 dark:text-slate-300 dark:hover:bg-zinc-800"
                aria-label={`${l.title}の記事を読む`}
              >
                <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                記事を読む
              </Link>
            )}
          </li>
        );
      })}
    </ul>
  );
}

/** 「コピーして使う」と「参加して使う」の違い（みんなのリストのページと、紹介ページの Q&A で同じ内容） */
const COMPARE: [string, string, string][] = [
  ["リストの持ち主", "自分（自分専用の新しいリストができる）", "運営（Mochico 公式アカウントのリストに入る）"],
  ["グッズの追加・削除・価格の修正", "自分でできる", "できない（持ち主だけ）"],
  ["元のリストが更新されたとき", "反映されない（コピーした時点の内容のまま）", "自動で反映される（価格の修正や追加グッズがそのまま見える）"],
  ["「持ってる」チェック・購入予定", "できる", "できる"],
  ["自分のチェックが他人に見えるか", "見えない", "見えない（持ち主にも見えない）"],
  ["やめたいとき", "リストを削除", "リストから抜ける"],
];

export function CopyJoinGuide({ open = false }: { open?: boolean }) {
  return (
    <details open={open} className="group rounded-2xl bg-white ring-1 ring-slate-200 dark:bg-zinc-900 dark:ring-zinc-800">
      <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-2 px-4 text-sm font-bold text-slate-900 dark:text-white">
        「コピーして使う」と「参加して使う」の違い
        <span className="text-slate-400 transition group-open:rotate-180" aria-hidden="true">
          ▾
        </span>
      </summary>
      <div className="px-1 pb-3 min-[400px]:px-2">
        <table className="w-full table-fixed border-collapse text-left text-xs">
          <thead>
            <tr className="text-slate-600 dark:text-slate-400">
              <th scope="col" className="w-[28%] px-1.5 py-1.5 font-medium">
                <span className="sr-only">項目</span>
              </th>
              <th scope="col" className="px-2 py-1.5 font-bold text-violet-700 dark:text-violet-300">
                コピーして使う
              </th>
              <th scope="col" className="px-2 py-1.5 font-bold text-pink-700 dark:text-pink-300">
                参加して使う
              </th>
            </tr>
          </thead>
          <tbody>
            {COMPARE.map(([label, copy, join]) => (
              <tr key={label} className="border-t border-slate-100 align-top dark:border-zinc-800">
                <th scope="row" className="px-2 py-2 font-medium text-slate-600 dark:text-slate-400">
                  {label}
                </th>
                <td className="px-2 py-2 text-slate-900 dark:text-slate-100">{copy}</td>
                <td className="px-2 py-2 text-slate-900 dark:text-slate-100">{join}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="px-2 pt-2 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
          中身を自分に合わせて変えたいときは「コピー」、中身は任せてチェックだけしたいときは「参加」がおすすめです。
        </p>
      </div>
    </details>
  );
}

/** 登録直後（イベントが0件）の画面 */
export function StarterLists({ lists }: { lists: StarterList[] }) {
  return (
    <section aria-labelledby="starter-title" className="mx-auto max-w-6xl px-4 pb-10 pt-4">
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
        <>
          <div className="mt-4">
            <StarterListGrid lists={lists} />
          </div>
          <div className="mt-3 text-right">
            <Link href="/mochico/lists" className="inline-flex min-h-10 items-center text-sm font-bold text-violet-700 hover:underline dark:text-violet-300">
              みんなのリストをすべて見る →
            </Link>
          </div>
          <div className="mt-2">
            <CopyJoinGuide />
          </div>
        </>
      )}

      <div className="mt-6 rounded-2xl border border-dashed border-slate-300 p-4 text-center dark:border-zinc-700">
        <p className="text-sm text-slate-600 dark:text-slate-400">{lists.length > 0 ? "行きたいイベントが無いときは" : "ライブやイベントを作って、グッズの写真と価格を登録すると、取得状況を一覧で管理できます。"}</p>
        <Link href="/mochico/events/new" className={cn(btn.primary, "mt-3")}>
          <Plus className="h-4 w-4" aria-hidden="true" />
          {lists.length > 0 ? "ゼロからイベントを作る" : "イベントを作成"}
        </Link>
      </div>
    </section>
  );
}
