// 海外向けブログの記事本体。データ（lib/overseas/content）を、イベントの世界観 × 国の道具で表示する
//   * イベントの世界観（主役の絵・色・見出し）= lib/overseas/looks.ts ／ 国の道具（まとめと選び方の形）= region
import { ExternalLink } from "lucide-react";
import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { JsonLd } from "@/components/seo/JsonLd";
import { FX_SOURCE_URL, formatFx, fxRateLabel, type FxInfo } from "@/lib/mochico/i18n/fx";
import { clusterPaths } from "@/lib/overseas/alternates";
import { getOverseasPost, overseasPosts } from "@/lib/overseas/posts";
import { REGION, type Block, type OverseasPost } from "@/lib/overseas/types";
import { UI } from "@/lib/overseas/ui";
import { lookOf } from "@/lib/overseas/looks";
import { ArticleLinkTracker } from "../ArticleLinkTracker";
import { withUtm } from "../oshi/utm";
import { Art, Avatar } from "./Art";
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
  const look = lookOf(post);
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
            <div className={o.tableWrap} role="region" aria-label={b.caption} tabIndex={0}>
              <table className={o.table}>
                <thead><tr>{b.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
                <tbody>
                  {b.rows.map((row) => (
                    <tr key={row.join("|")}>{row.map((c, j) => (j === 0 ? <th key={j} scope="row">{rich(c)}</th> : <td key={j}>{rich(c)}</td>))}</tr>
                  ))}
                </tbody>
              </table>
            </div>
            {b.note && <p className={o.tableNote}>{rich(b.note)}</p>}
          </Fragment>
        );
      case "card":
        return <div key={i} className={`${o.card} ${o[b.kind]}`}><p className={o.cardLabel}>{b.label}</p><p>{rich(b.text)}</p></div>;
      case "timeline":
        return (
          <ol key={i} className={o.timeline}>
            {b.items.map((it) => (
              <li key={it.date + it.text} className={it.hot ? o.hot : undefined}>
                <span className={o.tlDate}>{it.date}</span>
                <span className={o.tlText}>{rich(it.text)}</span>
              </li>
            ))}
          </ol>
        );
      case "links":
        return (
          <div key={i} className={o.links}>
            {b.items.map((it) => (
              <a key={it.href} href={it.href} className={o.link} target="_blank" rel="noopener noreferrer">
                <span className={o.linkText}>
                  <span className={o.linkTitle}>{it.title}</span>
                  <span className={o.linkDomain}>{new URL(it.href).hostname}</span>
                </span>
                <ExternalLink size={20} className={o.linkIcon} aria-hidden="true" />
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
          <aside key={i} className={o.nudge} aria-label={ui.aside}>
            <div className={o.nudgeHead}>
              <Avatar />
              <span>
                <span className={o.nudgeKicker}>{ui.aside}</span>
                <span className={o.nudgeTitle}>{b.title}</span>
              </span>
            </div>
            <p>{rich(b.text)}</p>
            <a href={withUtm(b.href, campaign, "inline")} className={o.nudgeButton} rel={b.href.includes("/mochico/s/") ? "nofollow" : undefined}>
              {b.label}<span aria-hidden="true">→</span>
            </a>
            <span className={o.nudgeNote}>{ui.free}</span>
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
        <div className={`${o.page} ${o[look]}`}>
          <article>
            <header className={o.hero}>
              <nav aria-label="Breadcrumb" className={o.crumbs}>
                <ol>
                  <li><Link href={`/blog/${post.region}`}>{ui.blog}</Link></li>
                  <li aria-current="page">{ui[post.kind]}</li>
                </ol>
              </nav>
              <div className={o.art}><Art look={look} region={post.region} /></div>
              <div className={o.copy}>
                <h1 className={o.h1}>{post.h1}</h1>
                <ul className={o.facts}>{post.stickers.map((t) => <li key={t}>{t}</li>)}</ul>
                <div className={o.lead}>{look === "sensei" && <Avatar />}<p>{fill(post.lead)}</p></div>
                <p className={o.meta}>
                  <span>{ui.published}: <time dateTime={post.publishedAt}>{post.publishedAt}</time></span>
                  {post.updatedAt && <span>{ui.updated}: <time dateTime={post.updatedAt}>{post.updatedAt}</time></span>}
                  <span>{ui.by}</span>
                </p>
                <p className={o.unofficial}>{post.unofficial ?? ui.unofficial}</p>
              </div>
            </header>
            <div className={o.paper}>
              <div className={o.body}>
                <div className={o.tldr}>
                  <p className={o.tldrTitle}>{ui.tldr}</p>
                  <ol>{post.tldr.map((t) => <li key={t}>{rich(t)}</li>)}</ol>
                </div>
                <details className={o.toc} open>
                  <summary>{ui.toc}</summary>
                  <nav aria-label={ui.toc}><ol>{post.sections.map((x) => <li key={x.id}><a href={`#${x.id}`}>{x.title}</a></li>)}</ol></nav>
                </details>
                {post.sections.map((x) => (
                  <Fragment key={x.id}>
                    <h2 id={x.id}><span>{x.title}</span></h2>
                    {x.blocks.map(block)}
                  </Fragment>
                ))}
                <h2 id="faq"><span>{ui.faq}</span></h2>
                {post.faqs.map((f) => (
                  <details key={f.q} className={o.faq}><summary>{f.q}</summary><p>{fill(f.a)}</p></details>
                ))}
                <div className={o.sources}>
                  <p className={o.sourcesTitle}>{ui.sources}</p>
                  <ul>{post.sources.map((x) => <li key={x.href}><a href={x.href} target="_blank" rel="noopener noreferrer">{x.label}</a></li>)}</ul>
                </div>
              </div>
            </div>
          </article>
          <aside className={o.related} aria-labelledby="related-title">
            <h2 id="related-title" className={o.relatedTitle}>{ui.related}</h2>
            <ul className={o.relatedList}>
              {related.map((p) => (
                <li key={p.slug} className={o[lookOf(p)]}>
                  <Link href={`/blog/${p.region}/${p.slug}`} className={o.relatedLink}>
                    <span className={o.relatedTag}>{ui[p.kind]}</span>
                    <span className={o.relatedName}>{p.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </ArticleLinkTracker>
    </Shell>
  );
}
