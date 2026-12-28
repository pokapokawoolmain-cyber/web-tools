"use client";

import { useMemo, useState } from "react";
import { AlertTriangle, Check, Copy, Trash2 } from "lucide-react";
import { KEIGO_LEVELS, toKeigo, type KeigoLevel } from "@/lib/keigo";

const SAMPLES = [
  "会議に遅れるから先に始めておいて。",
  "明日までに資料を見て、修正が必要な箇所を教えてほしい。",
  "了解です。あとで資料送ります。確認しといてください。",
];

export function KeigoConverter() {
  const [text, setText] = useState("");
  const [copied, setCopied] = useState<KeigoLevel | "error" | null>(null);
  const results = useMemo(
    () => (text.trim() ? KEIGO_LEVELS.map((l) => ({ ...l, ...toKeigo(text, l.id) })) : []),
    [text],
  );

  const copy = async (id: KeigoLevel, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(id);
    } catch {
      setCopied("error");
    }
    setTimeout(() => setCopied(null), 2500);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-slate-200 dark:border-zinc-700 overflow-hidden">
        <div className="flex items-center justify-between px-4 py-2 border-b border-slate-100 dark:border-zinc-800">
          <label htmlFor="keigo-input" className="text-sm font-medium text-slate-700 dark:text-slate-300">言い換えたい文章</label>
          <button type="button" onClick={() => setText("")} aria-label="入力を消す" className="min-w-11 min-h-11 inline-flex items-center justify-center rounded-lg text-slate-400 hover:text-red-500 transition-colors">
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
        <textarea
          id="keigo-input"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="例：明日の会議に遅れるから、先に始めておいて。"
          className="w-full h-36 p-4 text-base text-slate-900 dark:text-white bg-transparent resize-y focus:outline-none leading-relaxed placeholder:text-slate-400 dark:placeholder:text-zinc-600"
        />
      </div>

      {!text && (
        <div>
          <p className="text-[13px] text-slate-500 dark:text-zinc-400 mb-2">例文で試す</p>
          <div className="space-y-2">
            {SAMPLES.map((s) => (
              <button key={s} type="button" onClick={() => setText(s)} className="block w-full text-left px-4 py-3 rounded-xl border border-slate-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-[14px] text-slate-700 dark:text-zinc-300 hover:border-slate-400 dark:hover:border-zinc-500 transition-colors">
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      {results.map((r) => {
        const partial = r.sentences.filter((s) => s.status === "partial");
        const done = r.sentences.filter((s) => s.status === "done");
        return (
          <section key={r.id} className="bg-white dark:bg-zinc-900 rounded-2xl border border-slate-200 dark:border-zinc-700 p-4 sm:p-5">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-[15px] font-bold text-slate-900 dark:text-white">{r.label}</h2>
              <button type="button" onClick={() => copy(r.id, r.text)} className="flex-shrink-0 inline-flex items-center gap-1.5 px-3 min-h-11 rounded-lg border border-slate-200 dark:border-zinc-700 text-[13px] font-medium text-slate-700 dark:text-zinc-300 hover:border-slate-400 transition-colors">
                {copied === r.id ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copied === r.id ? "コピーしました" : "コピー"}
              </button>
            </div>
            <p className="mt-3 text-base leading-loose text-slate-900 dark:text-zinc-100 whitespace-pre-wrap break-words">{r.text}</p>

            {partial.length > 0 && (
              <div className="mt-3 flex gap-2 rounded-xl bg-amber-50 dark:bg-amber-950/20 p-3 text-[13px] text-amber-900 dark:text-amber-200">
                <AlertTriangle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <div className="min-w-0">
                  <p className="font-semibold">直せていない文があります。送る前に書き直してください。</p>
                  {partial.map((s, i) => <p key={i} className="mt-1 break-words">「{s.after.trim()}」</p>)}
                </div>
              </div>
            )}
            {partial.length === 0 && done.length === 0 && (
              <p className="mt-3 text-[13px] text-slate-500 dark:text-zinc-400">もともと丁寧な文章のため、変更していません。</p>
            )}
            {r.cautions.map((c) => <p key={c} className="mt-3 text-[13px] leading-relaxed text-amber-800 dark:text-amber-300">{c}</p>)}

            {done.length > 0 && (
              <details className="mt-3 text-[13px] text-slate-600 dark:text-zinc-400">
                <summary className="cursor-pointer py-2 font-medium">直したところを見る（{done.length}文）</summary>
                <p className="mb-2">{r.note}</p>
                <ul className="space-y-2">
                  {done.map((s, i) => (
                    <li key={i} className="border-t border-slate-100 dark:border-zinc-800 pt-2 break-words">
                      <span className="block">元：{s.before.trim()}</span>
                      <span className="block text-slate-900 dark:text-zinc-100">後：{s.after.trim()}</span>
                    </li>
                  ))}
                </ul>
              </details>
            )}
          </section>
        );
      })}

      {copied === "error" && <p role="alert" className="text-[13px] text-red-600 dark:text-red-400">コピーできませんでした。文章を長押しして選び、コピーしてください。</p>}

      <p className="text-[12px] leading-relaxed text-slate-500 dark:text-zinc-500 px-1">
        ※ 決まった規則で言い換えるツールです。誰の動作かを取り違えることがあるため、送る前に読み返してください。入力した文章は外部に送信されません。
      </p>
    </div>
  );
}
