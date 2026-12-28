"use client";
import Link from "next/link";
import { ArrowRight, Repeat } from "lucide-react";
import { trackWorkflowEntry } from "@/lib/analytics/workflow";

/**
 * 画像ツールの処理が終わった直後に出す、画像ワークスペースへの案内。
 * 同じ作業をくり返す人（画像圧縮は1人あたり約3.4回処理している）に「手順の保存」を知らせる。
 * ポップアップにはせず、結果の下に1行だけ置く。
 */
export function WorkspaceNextStep({ toolId }: { toolId: string }) {
  return (
    <Link
      href="/workspace/image"
      onClick={() => trackWorkflowEntry("image", toolId)}
      className="flex items-center gap-3 rounded-xl border border-blue-200 dark:border-blue-900/60 bg-blue-50/60 dark:bg-blue-950/30 px-4 py-3 min-h-[44px] text-[13px] text-slate-700 dark:text-zinc-300 hover:border-blue-400 dark:hover:border-blue-700 transition-colors"
    >
      <Repeat className="w-4 h-4 shrink-0 text-blue-600 dark:text-blue-400" aria-hidden />
      <span className="flex-1">
        <span className="font-semibold text-slate-900 dark:text-white">毎回同じ仕上げをしていますか？</span>
        <span className="block sm:inline sm:ml-1">画像ワークスペースなら、設定を「手順」として保存して、次回は画像を入れて選ぶだけ。50枚までまとめて処理できます。</span>
      </span>
      <ArrowRight className="w-4 h-4 shrink-0 text-blue-600 dark:text-blue-400" aria-hidden />
    </Link>
  );
}
