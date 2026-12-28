"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

/** 接続用URLの表示とコピー。コピーできない環境ではURLを選択状態にする */
export function CopyUrl({ url }: { url: string }) {
  const [state, setState] = useState<"idle" | "copied" | "selected">("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setState("copied");
    } catch {
      const el = document.getElementById("ai-tools-url");
      if (el) window.getSelection()?.selectAllChildren(el);
      setState("selected");
    }
    setTimeout(() => setState("idle"), 3000);
  }

  return (
    <div>
      <p className="text-sm font-bold text-slate-700 dark:text-zinc-300 mb-2">接続用のURL</p>
      <div className="flex flex-col sm:flex-row gap-3">
        <code id="ai-tools-url" className="min-w-0 flex-1 break-all rounded-lg border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-4 py-3 text-[15px] text-slate-900 dark:text-zinc-100">{url}</code>
        <button
          type="button"
          onClick={copy}
          className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-lg bg-blue-700 px-5 font-bold text-white hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
        >
          {state === "copied" ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
          {state === "copied" ? "コピーしました" : "URLをコピー"}
        </button>
      </div>
      <p role="status" className="mt-2 text-sm text-slate-600 dark:text-slate-400">{state === "selected" ? "自動でコピーできませんでした。選択されたURLをコピーしてください。" : ""}</p>
    </div>
  );
}
