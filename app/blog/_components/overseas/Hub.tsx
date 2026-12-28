// 海外向けブログの一覧の中身（/blog/tw・/blog/kr・/blog/en の page.tsx から使う）
import type { Metadata } from "next";
import Link from "next/link";
import { mochicoIcons } from "@/lib/mochico/page-icons";
import { overseasPosts } from "@/lib/overseas/posts";
import { REGION, REGIONS, type Region } from "@/lib/overseas/types";
import { UI } from "@/lib/overseas/ui";
import { lookOf } from "@/lib/overseas/looks";
import { Art } from "./Art";
import { Shell } from "./Shell";
import o from "./overseas.module.css";

const ORIGIN = "https://www.toolboxjp.com";

export function hubMetadata(region: Region): Metadata {
  const ui = UI[region];
  const url = `${ORIGIN}/blog/${region}`;
  const title = `${ui.hubTitle} | Mochico`;
  return {
    title: { absolute: title },
    description: ui.hubDesc,
    icons: mochicoIcons(region),
    alternates: { canonical: url, languages: { ...Object.fromEntries(REGIONS.map((r) => [REGION[r].hreflang, `${ORIGIN}/blog/${r}`])), "x-default": `${ORIGIN}/blog/en` } },
    openGraph: { type: "website", locale: REGION[region].ogLocale, siteName: "Mochico", url, title, description: ui.hubDesc },
    twitter: { card: "summary_large_image", title, description: ui.hubDesc },
  };
}

export function OverseasHub({ region }: { region: Region }) {
  const ui = UI[region];
  const posts = overseasPosts(region);
  return (
    <Shell region={region}>
      <main className={o.hub}>
        <header className={o.hubHead}>
          <h1>{ui.hubTitle}</h1>
          <p>{ui.hubLead}</p>
        </header>
        {(["live", "venue"] as const).map((k) => (
          <section key={k}>
            <h2>{ui[k]}</h2>
            <ul>
              {posts.filter((p) => p.kind === k).map((p) => (
                <li key={p.slug} className={o[lookOf(p)]}>
                  <Link href={`/blog/${region}/${p.slug}`}>
                    <span className={o.art}><Art look={lookOf(p)} region={region} /></span>
                    <span className={o.poster}><b>{p.title}</b><span>{p.description}</span></span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </main>
    </Shell>
  );
}
