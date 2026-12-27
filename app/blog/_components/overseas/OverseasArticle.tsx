// 海外向けブログの記事本体。データ（lib/overseas/content）を、推し活ガイドと同じ見た目で表示する
import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { JsonLd } from "@/components/seo/JsonLd";
import { MascotSvg } from "@/lib/mochico/icon-render";
import { FX_SOURCE_URL, formatFx, fxRateLabel, type FxInfo } from "@/lib/mochico/i18n/fx";
import { clusterPaths } from "@/lib/overseas/alternates";
import { getOverseasPost, overseasPosts } from "@/lib/overseas/posts";
import { REGION, type Block, type OverseasPost } from "@/lib/overseas/types";
import { UI } from "@/lib/overseas/ui";
import { ArticleLinkTracker } from "../ArticleLinkTracker";
import s from "../oshi/oshi.module.css";
import { withUtm } from "../oshi/utm";
import { GoodsPicker } from "./GoodsPicker";
import { Shell } from "./Shell";
import o from "./overseas.module.css";

const ORIGIN = "https://www.toolboxjp.com";

/** 円と為替の埋め込み（{¥5500}・{rate}・{rateDate}）を文字にする。レートが取れないときは円だけ */
export function fillFx(text: string, post: OverseasPost, fx: FxInfo | null): string {
  return text
    .replace(/\{¥(\d+)\}/g, (_, n: string) => {
      const yen = `¥${Number(n).toLocaleString("en-US")}`;
      if (!fx) return yen;
      const v = `${UI[post.region].approx}\u00a0${formatFx(Number(n), fx)}`;
      return post.region === "tw" ? `${yen}（${v}）` : `${yen} (${v})`;
    })
    .replace(/\{rate\}/g, fx ? fxRateLabel(fx) : "")
    .replace(/\{rateDate\}/g, fx?.date ?? "");
}

export function OverseasArticle({ post, fx }: { post: OverseasPost; fx: FxInfo | null }) {
  const ui = UI[post.region];
  const r = REGION[post.region];
  const url = `${ORIGIN}/blog/${post.region}/${post.slug}`;
  const campaign = `${post.region}-${post.slug}`;
  const modified = post.updatedAt ?? post.publishedAt;
  const fill = (t: string) => fillFx(t, post, fx);

  /** **太字** と [文字](URL) だけの小さな書式 */
  const rich = (raw: string): ReactNode =>
    fill(raw)
      .split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/)
      .map((part, i) => {
        if (part.startsWith("**")) return <strong key={i}>{part.slice(2, -2)}</strong>;
        const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (!m) return <Fragment key={i}>{part}</Fragment>;
        return m[2].startsWith("/") || m[2].startsWith("#") ? (
          <a key={i} href={m[2]}>{m[1]}</a>
        ) : (
          <a key={i} href={m[2]} target="_blank" rel="noopener noreferrer">{m[1]}</a>
        );
      });

  const fxNote = fx && (
    <p className={o.fx}>
      {fill(ui.fx)}
      <a href={FX_SOURCE_URL} target="_blank" rel="noopener noreferrer">{ui.rateFrom}</a>
    </p>
  );

  const block = (b: Block, i: number): ReactNode => {
    switch (b.t) {
      case "p":
        return <p key={i}>{rich(b.text)}</p>;
      case "h3":
        return <h3 key={i}>{b.text}</h3>;
      case "ul":
        return <ul key={i}>{b.items.map((x) => <li key={x}>{rich(x)}</li>)}</ul>;
      case "ol":
        return <ol key={i}>{b.items.map((x) => <li key={x}>{rich(x)}</li>)}</ol>;
      case "table":
        return (
          <Fragment key={i}>
            <div className={s.tableWrap} role="region" aria-label={b.caption} tabIndex={0}>
              <table className={s.table}>
                <thead><tr>{b.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
                <tbody>
                  {b.rows.map((row) => (
                    <tr key={row.join("|")}>{row.map((c, j) => (j === 0 ? <th key={j} scope="row">{rich(c)}</th> : <td key={j}>{rich(c)}</td>))}</tr>
                  ))}
                </tbody>
              </table>
            </div>
            {b.note && <p className={s.tableNote}>{rich(b.note)}</p>}
          </Fragment>
        );
      case "card":
        return <div key={i} className={`${s.card} ${s[b.kind]}`}><p className={s.cardLabel}>{b.label}</p><p>{rich(b.text)}</p></div>;
      case "timeline":
        return (
          <ol key={i} className={s.timeline}>
            {b.items.map((it) => (
              <li key={it.date + it.text} className={it.hot ? s.hot : undefined}>
                <span className={s.tlDate}>{it.date}</span>
                <span className={s.tlText}>{rich(it.text)}</span>
              </li>
            ))}
          </ol>
        );
      case "links":
        return (
          <div key={i} className={s.links}>
            {b.items.map((it) => (
              <a key={it.href} href={it.href} className={s.link} target="_blank" rel="noopener noreferrer">
                <span className={s.linkIcon} aria-hidden="true">{it.icon}</span>
                <span className={s.linkText}>
                  <span className={s.linkTitle}>{it.title}</span>
                  <span className={s.linkDomain}>{new URL(it.href).hostname}</span>
                </span>
              </a>
            ))}
          </div>
        );
      case "picker":
        return (
          <Fragment key={i}>
            <GoodsPicker region={post.region} currency={b.currency} items={b.items} fx={fx} />
            {b.currency === "JPY" && fxNote}
          </Fragment>
        );
      case "cta":
        return (
          <aside key={i} className={s.nudge} aria-label={ui.aside}>
            <div className={s.nudgeHead}>
              <span aria-hidden="true"><MascotSvg size={44} /></span>
              <span>
                <span className={s.nudgeKicker}>{ui.aside}</span>
                <span className={s.nudgeTitle}>{b.title}</span>
              </span>
            </div>
            <p>{rich(b.text)}</p>
            <a href={withUtm(b.href, campaign, "inline")} className={s.nudgeButton} rel={b.href.includes("/mochico/s/") ? "nofollow" : undefined}>
              {b.label}<span aria-hidden="true">→</span>
            </a>
            <span className={s.nudgeNote}>{ui.free}</span>
          </aside>
        );
    }
  };

  const related = [
    ...post.related.map((x) => getOverseasPost(post.region, x)!),
    ...overseasPosts(post.region).filter((p) => p.slug !== post.slug && !post.related.includes(p.slug)),
  ].slice(0, 5);

  const org = { "@type": "Organization", name: "ToolBoxJP", url: ORIGIN };
  const schemas: Record<string, unknown>[] = [
    {
      "@context": "https://schema.org", "@type": "BlogPosting", headline: post.title, description: post.description, url,
      mainEntityOfPage: { "@type": "WebPage", "@id": url }, datePublished: `${post.publishedAt}T00:00:00+09:00`, dateModified: `${modified}T00:00:00+09:00`,
      inLanguage: r.htmlLang, image: `${url}/opengraph-image`, author: org, publisher: { ...org, logo: { "@type": "ImageObject", url: `${ORIGIN}/icon` } },
    },
    {
      "@context": "https://schema.org", "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: ui.hubTitle, item: `${ORIGIN}/blog/${post.region}` },
        { "@type": "ListItem", position: 2, name: post.title, item: url },
      ],
    },
    { "@context": "https://schema.org", "@type": "FAQPage", inLanguage: r.htmlLang, mainEntity: post.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: fill(f.a) } })) },
    ...(post.events ?? []).map((e) => ({
      "@context": "https://schema.org", "@type": "MusicEvent", name: e.name, startDate: e.start, ...(e.door ? { doorTime: e.door } : {}),
      eventStatus: "https://schema.org/EventScheduled", eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      location: { "@type": "Place", name: e.venue, address: { "@type": "PostalAddress", addressLocality: e.city, addressCountry: e.country } },
      performer: { "@type": "MusicGroup", name: e.performer }, url: e.url,
    })),
    ...(post.place
      ? [{ "@context": "https://schema.org", "@type": "StadiumOrArena", name: post.place.name, url: post.place.url, address: { "@type": "PostalAddress", streetAddress: post.place.street, addressLocality: post.place.city, addressCountry: post.place.country } }]
      : []),
  ];

  return (
    <Shell region={post.region} langPaths={clusterPaths(post.cluster)}>
      <JsonLd data={schemas} />
      <ArticleLinkTracker slug={campaign}>
        <div className={`${s.page} ${post.theme === "yoasobi" ? s.themeYoasobi : s.themeOverseas} ${s.liveTheme}`}>
          <nav aria-label="Breadcrumb" className={s.crumbs}>
            <ol>
              <li><Link href={`/blog/${post.region}`}>{ui.blog}</Link></li>
              <li aria-current="page">{ui[post.kind]}</li>
            </ol>
          </nav>
          <article>
            <header className={s.hero}>
              <span className={s.heroGlow} aria-hidden="true"><i /><i /><i /></span>
              <div className={s.stickers}>{post.stickers.map((t) => <span key={t} className={s.sticker}>{t}</span>)}</div>
              <h1 className={s.h1}>{post.h1}</h1>
              <p className={s.lead}>{fill(post.lead)}</p>
              <p className={s.meta}>
                <span>{ui.published}: <time dateTime={post.publishedAt}>{post.publishedAt}</time></span>
                {post.updatedAt && <span>{ui.updated}: <time dateTime={post.updatedAt}>{post.updatedAt}</time></span>}
                <span>{ui.by}</span>
              </p>
              <p className={s.unofficial}>{post.unofficial ?? ui.unofficial}</p>
            </header>
            <div className={s.paper}>
              <div className={s.body}>
                <div className={s.tldr}>
                  <p className={s.tldrTitle}>{ui.tldr}</p>
                  <ol>{post.tldr.map((t) => <li key={t}>{rich(t)}</li>)}</ol>
                </div>
                <details className={s.toc} open>
                  <summary>{ui.toc}</summary>
                  <nav aria-label={ui.toc}><ol>{post.sections.map((x) => <li key={x.id}><a href={`#${x.id}`}>{x.title}</a></li>)}</ol></nav>
                </details>
                {post.sections.map((x) => (
                  <Fragment key={x.id}>
                    <h2 id={x.id}>{x.title}</h2>
                    {x.blocks.map(block)}
                  </Fragment>
                ))}
                <h2 id="faq">{ui.faq}</h2>
                {post.faqs.map((f) => (
                  <details key={f.q} className={s.faq}><summary>{f.q}</summary><p>{fill(f.a)}</p></details>
                ))}
                <div className={s.sources}>
                  <p className={s.sourcesTitle}>{ui.sources}</p>
                  <ul>{post.sources.map((x) => <li key={x.href}><a href={x.href} target="_blank" rel="noopener noreferrer">{x.label}</a></li>)}</ul>
                </div>
              </div>
            </div>
          </article>
          <aside className={s.related} aria-labelledby="related-title">
            <h2 id="related-title" className={s.relatedTitle}>{ui.related}</h2>
            <ul className={s.relatedList}>
              {related.map((p) => (
                <li key={p.slug}>
                  <Link href={`/blog/${p.region}/${p.slug}`} className={s.relatedLink}>
                    <span className={s.relatedTag}>{ui[p.kind]}</span>
                    <span className={s.relatedName}>{p.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
          <div className={s.bottomArea} />
        </div>
      </ArticleLinkTracker>
    </Shell>
  );
}
