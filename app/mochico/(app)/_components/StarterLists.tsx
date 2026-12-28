"use client";
// 「みんなのリスト」のカード一覧と、登録直後（イベントが0件）の画面
//   ゼロから作ることを必須にしない。グッズと価格が入ったリストを選ぶと、そのまま「持ってる」のチェックから始められる
//   * コピーして使う = テンプレートから自分のイベントを作る（作成者は自分）
//   * 参加して使う = 記事で公開している共有リストに参加する（自分の取得状況は自分だけに見える）
//   カード: サムネ → リスト名 → 日付・点数・合計 → 記事へのリンク（カード本体とは別のリンク）
import type { ReactNode } from "react";
import Link from "next/link";
import { BookOpen, CalendarDays, Copy, Plus, Users } from "lucide-react";
import { formatEventDate } from "@/lib/goods/format";
import { btn } from "@/lib/goods/ui";
import { cn } from "@/lib/utils";
import type { StarterList } from "@/lib/mochico/starter-lists";
import { AppMascot } from "@/components/mochico/MascotColorContext";
import { useLocale, useT } from "@/lib/mochico/i18n/client";

/**
 * カード本体のリンク。共有リスト（/mochico/s/<token>）はページではなく、開いた記録を Cookie に入れて移動させる入口なので、
 * <Link> にしない（先読みで全リストが「開いた」ことになり、開きたいリストの Cookie が押し出される・閲覧数も増える）
 */
function CardLink({ list, className, children }: { list: StarterList; className: string; children: ReactNode }) {
  return list.kind === "join" ? (
    <a href={list.href} className={className}>
      {children}
    </a>
  ) : (
    <Link href={list.href} className={className}>
      {children}
    </Link>
  );
}

export function StarterListGrid({ lists }: { lists: StarterList[] }) {
  const locale = useLocale();
  const t = useT().lists;
  return (
    <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
      {lists.map((l) => {
        const date = formatEventDate(l.startDate, l.endDate, locale);
        const copy = l.kind === "copy";
        return (
          <li key={l.key} className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 dark:bg-zinc-900 dark:ring-zinc-800">
            <CardLink
              list={l}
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
                  {copy ? t.copy : t.join}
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
                  {locale === "ja" ? `全${l.count}点・合計${l.total.toLocaleString("ja-JP")}円` : t.countTotal(l.count, `¥${l.total.toLocaleString("ja-JP")}`)}
                </p>
              </div>
            </CardLink>
            {l.articleHref && (
              <Link
                href={l.articleHref}
                className="flex min-h-10 items-center gap-1 border-t border-slate-100 px-2.5 text-xs font-bold text-slate-600 hover:bg-slate-50 hover:text-violet-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-violet-500/40 dark:border-zinc-800 dark:text-slate-300 dark:hover:bg-zinc-800"
                aria-label={t.readArticleLabel(l.title)}
                lang={locale === "ja" ? undefined : "ja"}
              >
                <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span lang={locale === "ja" ? undefined : locale === "zh-TW" ? "zh-Hant-TW" : locale}>{t.readArticle}</span>
              </Link>
            )}
          </li>
        );
      })}
    </ul>
  );
}

/** 「コピーして使う」と「参加して使う」の違い（みんなのリストのページと、紹介ページの Q&A で同じ内容） */
export function CopyJoinGuide({ open = false }: { open?: boolean }) {
  const t = useT().lists;
  return (
    <details open={open} className="group rounded-2xl bg-white ring-1 ring-slate-200 dark:bg-zinc-900 dark:ring-zinc-800">
      <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-2 px-4 text-sm font-bold text-slate-900 dark:text-white">
        {t.compareTitle}
        <span className="text-slate-400 transition group-open:rotate-180" aria-hidden="true">
          ▾
        </span>
      </summary>
      <div className="px-1 pb-3 min-[400px]:px-2">
        <table className="w-full table-fixed border-collapse text-left text-xs">
          <thead>
            <tr className="text-slate-600 dark:text-slate-400">
              <th scope="col" className="w-[28%] px-1.5 py-1.5 font-medium">
                <span className="sr-only">{t.compareItem}</span>
              </th>
              <th scope="col" className="px-2 py-1.5 font-bold text-violet-700 dark:text-violet-300">
                {t.copy}
              </th>
              <th scope="col" className="px-2 py-1.5 font-bold text-pink-700 dark:text-pink-300">
                {t.join}
              </th>
            </tr>
          </thead>
          <tbody>
            {t.compare.map(([label, copy, join]) => (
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
          {t.compareHint}
        </p>
      </div>
    </details>
  );
}

/** 登録直後（イベントが0件）の画面 */
export function StarterLists({ lists }: { lists: StarterList[] }) {
  const t = useT().lists;
  return (
    <section aria-labelledby="starter-title" className="mx-auto max-w-6xl px-4 pb-10 pt-4">
      <div className="flex items-center gap-3">
        <span aria-hidden="true" className="shrink-0">
          <AppMascot size={56} state="peek" />
        </span>
        <div>
          <h1 id="starter-title" className="text-lg font-bold text-slate-900 dark:text-white">
            {t.starterTitle}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">{t.starterLead}</p>
        </div>
      </div>

      {lists.length > 0 && (
        <>
          <div className="mt-4">
            <StarterListGrid lists={lists} />
          </div>
          <div className="mt-3 text-right">
            <Link href="/mochico/lists" className="inline-flex min-h-10 items-center text-sm font-bold text-violet-700 hover:underline dark:text-violet-300">
              {t.seeAll}
            </Link>
          </div>
          <div className="mt-2">
            <CopyJoinGuide />
          </div>
        </>
      )}

      <div className="mt-6 rounded-2xl border border-dashed border-slate-300 p-4 text-center dark:border-zinc-700">
        <p className="text-sm text-slate-600 dark:text-slate-400">{lists.length > 0 ? t.noEvent : t.starterEmpty}</p>
        <Link href="/mochico/events/new" className={cn(btn.primary, "mt-3")}>
          <Plus className="h-4 w-4" aria-hidden="true" />
          {lists.length > 0 ? t.createFromScratch : t.createEvent}
        </Link>
      </div>
    </section>
  );
}
