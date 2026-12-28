// 海外向けブログの枠（その国の言葉のヘッダー・フッター）。ToolBox 共通の日本語ヘッダー・フッターは lib/layout-standalone.ts で隠す
import Link from "next/link";
import type { ReactNode } from "react";
import { MascotSvg } from "@/lib/mochico/icon-render";
import { UI } from "@/lib/overseas/ui";
import { REGION, REGIONS, type Region } from "@/lib/overseas/types";
import o from "./overseas.module.css";

const LANG_NAME: Record<string, string> = { ja: "日本語", "zh-TW": "繁體中文", ko: "한국어", en: "English" };

export function Shell({ region, langPaths, children }: { region: Region; /** 同じ記事の各国版。無ければ一覧へ */ langPaths?: Record<string, string>; children: ReactNode }) {
  const ui = UI[region];
  const r = REGION[region];
  const hubs: Record<string, string> = { ja: "/blog", ...Object.fromEntries(REGIONS.map((x) => [REGION[x].hreflang, `/blog/${x}`])) };
  const langs = langPaths && Object.keys(langPaths).length > 0 ? langPaths : hubs;
  return (
    <div lang={r.htmlLang} className={`${o.root} ${o[region]}`}>
      <header className={o.bar}>
        <div>
          <Link href={r.mochico} prefetch={false} className={o.brand}>
            <MascotSvg size={30} />
            Mochico
          </Link>
          <Link href={`/blog/${region}`} className={o.barLink}>
            {ui.blog}
          </Link>
        </div>
      </header>
      {children}
      <footer className={o.foot}>
        <div>
          <nav aria-label={ui.langs}>
            {Object.entries(langs).map(([l, href]) => (
              <a key={l} href={href} lang={l} hrefLang={l} aria-current={l === r.hreflang ? "true" : undefined}>
                {LANG_NAME[l]}
              </a>
            ))}
          </nav>
          <nav aria-label="Mochico">
            <a href={r.mochico}>{ui.home}</a>
            <a href="/mochico/terms" hrefLang="ja">{ui.terms}</a>
            <a href="/mochico/privacy" hrefLang="ja">{ui.privacy}</a>
          </nav>
          <p>{ui.footer}</p>
        </div>
      </footer>
    </div>
  );
}
