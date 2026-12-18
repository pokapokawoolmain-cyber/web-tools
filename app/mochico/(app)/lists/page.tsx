// みんなのリスト: 記事で紹介しているリストとテンプレートから、いつでも自分の管理に追加できる
//   （登録直後の画面だけでなく、2つ目以降のリストもここから選べるようにする）
import type { Metadata } from "next";
import Link from "next/link";
import { Plus } from "lucide-react";
import { requireUser } from "@/lib/goods/data";
import { getStarterLists } from "@/lib/mochico/starter-lists";
import { btn } from "@/lib/goods/ui";
import { cn } from "@/lib/utils";
import { CopyJoinGuide, StarterListGrid } from "../_components/StarterLists";
import { AppMascot } from "@/components/mochico/MascotColorContext";

export const metadata: Metadata = { title: "みんなのリスト" };

export default async function PublicListsPage() {
  await requireUser("/mochico/lists");
  const lists = await getStarterLists().catch(() => []);

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <h1 className="text-xl font-bold text-slate-900 dark:text-white">みんなのリスト</h1>
      <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
        記事で紹介しているイベントのグッズリストです。選ぶと自分の管理に追加され、すぐに「持ってる」をチェックできます。開催が近い順に並んでいます。
      </p>

      <div className="mt-4">
        {lists.length > 0 ? (
          <StarterListGrid lists={lists} />
        ) : (
          <div className="flex flex-col items-center rounded-2xl border border-dashed border-slate-300 px-6 py-10 text-center dark:border-zinc-700">
            <span aria-hidden="true">
              <AppMascot size={56} state="peek" />
            </span>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">いま公開中のリストはありません。</p>
          </div>
        )}
      </div>

      <div className="mt-4">
        <CopyJoinGuide />
      </div>

      <div className="mt-6 text-center">
        <p className="text-sm text-slate-600 dark:text-slate-400">行きたいイベントが無いときは</p>
        <Link href="/mochico/events/new" className={cn(btn.primary, "mt-2")}>
          <Plus className="h-4 w-4" aria-hidden="true" />
          ゼロからイベントを作る
        </Link>
      </div>
      <p className="mt-6 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">価格は各公式サイトで確認したものです。終わったイベントは表示されません。</p>
    </div>
  );
}
