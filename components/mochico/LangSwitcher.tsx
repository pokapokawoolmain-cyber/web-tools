"use client";
// ============================================================
// 表示言語の切替（日本語・English・繁體中文・한국어）
//   * リンクで ?lang= を付けて開き直す → middleware が Cookie に残す（以降の画面も同じ言語）
//   * LangSuggest: 言語を選んだことが無い人に、ブラウザの言語に合う版をすすめる（LP 用。勝手には移動しない）
// ============================================================
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Globe, X } from "lucide-react";
import { LANG_COOKIE, LOCALES, LOCALE_HTML_LANG, LOCALE_LABEL, LOCALE_PARAM, detectLocale, type Locale } from "@/lib/mochico/i18n/locales";
import { appDict } from "@/lib/mochico/i18n/dict";
import { cn } from "@/lib/utils";

const href = (path: string, l: Locale) => `${path}?lang=${LOCALE_PARAM[l]}`;

/** 開いている画面の ?l=（共有リスト）や ?next=（ログイン後の戻り先）を、言語を変えても失わないようにする */
function keepQuery(a: HTMLAnchorElement, l: Locale) {
  const q = new URLSearchParams(window.location.search);
  q.set("lang", LOCALE_PARAM[l]);
  a.search = q.toString();
}

export function LangSwitcher({ current, basePath, className, tone = "light" }: { current: Locale; basePath?: string; className?: string; tone?: "light" | "lp" }) {
  const pathname = usePathname() ?? "/mochico";
  const path = basePath ?? pathname;
  return (
    <nav aria-label={appDict(current).lang.label} className={cn("flex flex-wrap items-center gap-1", className)}>
      <Globe className={cn("h-4 w-4 shrink-0", tone === "lp" ? "text-[#5a2fd2]" : "text-slate-500 dark:text-slate-400")} aria-hidden="true" />
      {LOCALES.map((l) => (
        <a
          key={l}
          href={href(path, l)}
          onPointerDown={basePath ? undefined : (e) => keepQuery(e.currentTarget, l)}
          onClick={basePath ? undefined : (e) => keepQuery(e.currentTarget, l)}
          hrefLang={LOCALE_HTML_LANG[l]}
          lang={LOCALE_HTML_LANG[l]}
          aria-current={l === current ? "true" : undefined}
          className={cn(
            "inline-flex min-h-8 items-center rounded-full px-2.5 text-xs font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500",
            l === current
              ? "bg-violet-600 text-white"
              : tone === "lp"
                ? "bg-white/80 text-[#3e3756] ring-1 ring-[#e4d9ff] hover:bg-white"
                : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-zinc-800"
          )}
        >
          {LOCALE_LABEL[l]}
        </a>
      ))}
    </nav>
  );
}

/** ブラウザの言語が今の表示と違い、まだ言語を選んでいないときだけ出す案内 */
export function LangSuggest({ current, basePath }: { current: Locale; basePath: string }) {
  const [target, setTarget] = useState<Locale | null>(null);
  useEffect(() => {
    const chosen = document.cookie.split("; ").some((c) => c.startsWith(`${LANG_COOKIE}=`));
    if (chosen || sessionStorage.getItem("mochico_lang_suggest_closed")) return;
    const want = detectLocale(navigator.languages?.length ? navigator.languages : [navigator.language]);
    if (want !== current) setTarget(want);
  }, [current]);
  if (!target) return null;
  const t = appDict(target).lang;
  return (
    <div role="region" aria-label={t.label} lang={LOCALE_HTML_LANG[target]} className="sticky top-0 z-40 flex items-center justify-center gap-3 bg-[#5a2fd2] px-4 py-2.5 text-sm font-bold text-white">
      <Globe className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{t.suggest(LOCALE_LABEL[target])}</span>
      <a href={href(basePath, target)} className="rounded-full bg-white px-3 py-1 text-[#5a2fd2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
        {t.switchTo(LOCALE_LABEL[target])}
      </a>
      <button
        type="button"
        aria-label={t.close}
        onClick={() => {
          sessionStorage.setItem("mochico_lang_suggest_closed", "1");
          setTarget(null);
        }}
        className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        <X className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}
