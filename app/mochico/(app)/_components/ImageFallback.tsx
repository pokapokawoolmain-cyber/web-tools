"use client";
// 画像なし / 読み込み失敗（Image missing）の表示
import { ImageOff, Package } from "lucide-react";
import { useT } from "@/lib/mochico/i18n/client";

export function ImageFallback({ missing = false, label }: { missing?: boolean; label?: string }) {
  const t = useT().common;
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-1 bg-slate-100 text-slate-400 dark:bg-zinc-800 dark:text-zinc-500">
      {missing ? <ImageOff className="h-7 w-7" aria-hidden="true" /> : <Package className="h-7 w-7" aria-hidden="true" />}
      <span className="text-[11px] font-medium">{label ?? (missing ? t.imageError : t.noImage)}</span>
    </div>
  );
}
