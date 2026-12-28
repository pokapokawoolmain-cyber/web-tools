import Link from "next/link";
import { ArrowRight, ChevronDown, ChevronRight, Clock, RefreshCw } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { getSiteUrl } from "@/lib/utils";
import { BottomAd, InArticleAd } from "@/components/ads/presets";
import type { BlogPost } from "@/data/blog-posts";
import { TOOLS } from "@/data/tools";
import { blogOgImagePath } from "@/lib/seo";
import { formatJaDate, getRelatedPosts, lastTouched } from "@/lib/blog/catalog";
import { ArticleLinkTracker } from "./ArticleLinkTracker";
import calm from "./calm.module.css";
import { AccountingFrame } from "@/components/affiliate/frames";
import { ServicePromoBottom, ServicePromoTop } from "@/components/blog/ServicePromo";

type Props = {
  post: BlogPost;
  /** 記事の見た目。calm は法事・弔事など落ち着いた話題向け（明朝体の見出し・生成りの紙色） */
  tone?: "default" | "calm";
  children: React.ReactNode;
};

export function BlogLayout({ post, tone = "default", children }: Props) {
  const siteUrl = getSiteUrl();
  const articleUrl = `${siteUrl}/blog/${post.slug}`;
  const ogImageUrl = `${siteUrl}${blogOgImagePath(`/blog/${post.slug}`)}`;
  const relatedTool = post.relatedToolHref ? TOOLS.find((t) => t.href === post.relatedToolHref) : undefined;
  const related = getRelatedPosts(post, 4);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    url: articleUrl,
    mainEntityOfPage: { "@type": "WebPage", "@id": articleUrl },
    datePublished: `${post.publishedAt}T00:00:00+09:00`,
    dateModified: `${lastTouched(post)}T00:00:00+09:00`,
    articleSection: post.category,
    inLanguage: "ja",
    image: ogImageUrl,
    author: { "@type": "Organization", name: "ToolBox", url: siteUrl },
    publisher: {
      "@type": "Organization",
      name: "ToolBox",
      url: siteUrl,
      logo: { "@type": "ImageObject", url: `${siteUrl}/favicon.ico` },
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "ToolBox", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "ブログ", item: `${siteUrl}/blog` },
      { "@type": "ListItem", position: 3, name: post.title, item: articleUrl },
    ],
  };

  const faqSchema = post.faqs?.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: post.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: { "@type": "Answer", text: faq.a },
        })),
      }
    : null;

  const schemas = [articleSchema, breadcrumbSchema, ...(faqSchema ? [faqSchema] : [])];

  const publishedStr = new Date(post.publishedAt).toLocaleDateString("ja-JP", {
    year: "numeric", month: "long", day: "numeric",
  });
  const updatedStr = post.updatedAt
    ? new Date(post.updatedAt).toLocaleDateString("ja-JP", {
        year: "numeric", month: "long", day: "numeric",
      })
    : null;

  return (
    <>
      <JsonLd data={schemas as Record<string, unknown>[]} />
      <div className={tone === "calm" ? `min-h-screen ${calm.calm}` : "min-h-screen bg-white dark:bg-zinc-950"}>
        {/* Breadcrumb */}
        <div className="border-b border-slate-100 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-900">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 py-3 flex items-center gap-1 text-[13px] text-slate-400">
            <Link href="/" className="hover:text-slate-600 transition-colors">ToolBox</Link>
            <ChevronRight className="w-3 h-3" />
            <Link href="/blog" className="hover:text-slate-600 transition-colors">ブログ</Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-slate-500 truncate max-w-[200px]">{post.title}</span>
          </div>
        </div>

        {/* Article（本文内のリンクの押下を計測する） */}
        <ArticleLinkTracker slug={post.slug}>
        <article className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
          {/* Header */}
          <header className="mb-10">
            <div className="flex items-center gap-3 mb-4">
              <span className={`text-[12px] font-medium px-2.5 py-1 rounded-full ${tone === "calm" ? "text-stone-600 dark:text-stone-300 bg-stone-200/70 dark:bg-stone-800" : "text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40"}`}>
                {post.category}
              </span>
              <span className="flex items-center gap-1 text-[12px] text-slate-400">
                <Clock className="w-3 h-3" />約{post.readingMinutes}分
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white leading-snug mb-4">
              {post.title}
            </h1>
            <p className="text-[15px] text-slate-500 dark:text-slate-400 leading-relaxed mb-4">
              {post.description}
            </p>
            <div className="flex items-center gap-4 text-[13px] text-slate-400">
              <time dateTime={post.publishedAt}>公開：{publishedStr}</time>
              {updatedStr && (
                <span className="flex items-center gap-1">
                  <RefreshCw className="w-3 h-3" />
                  <time dateTime={post.updatedAt}>更新：{updatedStr}</time>
                </span>
              )}
            </div>
          </header>

          {/* 自社サービスの案内（記事の冒頭） */}
          <ServicePromoTop post={post} tone={tone} />

          {/* 記事中広告（本文の前・導入後の自然な区切り） */}
          <InArticleAd className="not-prose" />

          {/* Content */}
          <div className="prose prose-slate dark:prose-invert max-w-none
            prose-headings:text-slate-900 dark:prose-headings:text-white
            prose-h2:text-xl prose-h2:font-bold prose-h2:mt-12 prose-h2:mb-4
            prose-h3:text-[17px] prose-h3:font-semibold prose-h3:mt-8 prose-h3:mb-3
            prose-p:text-[15px] prose-p:leading-relaxed prose-p:text-slate-700 dark:prose-p:text-slate-300
            prose-li:text-[15px] prose-li:leading-relaxed prose-li:text-slate-700 dark:prose-li:text-slate-300
            prose-table:text-[14px]
            prose-th:text-slate-800 dark:prose-th:text-zinc-200 prose-th:font-semibold
            prose-td:text-slate-700 dark:prose-td:text-zinc-300
            prose-strong:text-slate-900 dark:prose-strong:text-white
            prose-a:text-blue-600 dark:prose-a:text-blue-400 prose-a:no-underline hover:prose-a:underline
            prose-hr:border-slate-100 dark:prose-hr:border-zinc-800">
            {children}
          </div>

          {/* 自社サービスの紹介（記事の終わり） */}
          <ServicePromoBottom post={post} tone={tone} />

          {/* 会計ソフトの広告（税金・副業の記事だけ。lib/affiliate/placements.ts） */}
          <AccountingFrame slug={post.slug} />

          {/* FAQ section */}
          {post.faqs && post.faqs.length > 0 && (
            <section className="mt-14" aria-label="よくある質問">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-5">
                よくある質問
              </h2>
              <div className="space-y-3">
                {post.faqs.map((faq, i) => (
                  <details
                    key={i}
                    className="group border border-slate-200 dark:border-zinc-700 rounded-xl overflow-hidden"
                  >
                    <summary className="flex items-center justify-between gap-3 px-5 py-4 cursor-pointer select-none list-none bg-slate-50 dark:bg-zinc-900 hover:bg-slate-100 dark:hover:bg-zinc-800 transition-colors">
                      <span className="text-[15px] font-medium text-slate-800 dark:text-zinc-100">
                        Q. {faq.q}
                      </span>
                      <ChevronDown
                        className="h-4 w-4 flex-shrink-0 text-slate-400 group-open:rotate-180 transition-transform duration-200"
                        aria-hidden
                      />
                    </summary>
                    <div className="px-5 py-4 text-[14px] leading-relaxed text-slate-600 dark:text-zinc-400 bg-white dark:bg-zinc-950 border-t border-slate-100 dark:border-zinc-800">
                      A. {faq.a}
                    </div>
                  </details>
                ))}
              </div>
            </section>
          )}

          {/* Related tool CTA */}
          {post.relatedToolHref && (
            <div className="mt-10 p-6 rounded-2xl bg-blue-50 dark:bg-blue-950/30 border border-blue-100 dark:border-blue-900/50">
              <p className="text-[13px] font-semibold text-blue-600 dark:text-blue-400 mb-1">この記事で使ったツール</p>
              <Link
                href={post.relatedToolHref}
                className="inline-flex items-center gap-2 text-[17px] font-bold text-blue-700 dark:text-blue-300 hover:opacity-80 transition-opacity"
              >
                {relatedTool ? `${relatedTool.title}を開く` : "ツールを開く"}
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              {relatedTool && (
                <p className="mt-1.5 text-[13px] leading-relaxed text-slate-600 dark:text-zinc-400">{relatedTool.description}</p>
              )}
            </div>
          )}

          {/* あわせて読みたい（同じツール・同じ分類の記事） */}
          {related.length > 0 && (
            <nav aria-labelledby="related-posts-title" className="mt-14">
              <h2 id="related-posts-title" className="text-lg font-bold text-slate-900 dark:text-white">
                あわせて読みたい
              </h2>
              <ul className="mt-3 border-t border-slate-200 dark:border-zinc-800">
                {related.map((p) => (
                  <li key={p.slug} className="border-b border-slate-200 dark:border-zinc-800">
                    <Link href={`/blog/${p.slug}`} className="group block py-3.5">
                      <span className="block text-[15px] font-medium leading-snug text-slate-900 dark:text-white group-hover:underline underline-offset-4">
                        {p.title}
                      </span>
                      <span className="mt-1 block text-[12px] text-slate-500 dark:text-zinc-500">
                        {p.category}
                        <span className="mx-1.5" aria-hidden>·</span>
                        <time dateTime={lastTouched(p)} className="tabular-nums">{formatJaDate(lastTouched(p))}</time>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          {/* Back */}
          <div className="mt-10 pt-8 border-t border-slate-100 dark:border-zinc-800">
            <Link href="/blog" className="text-[14px] text-slate-400 hover:text-slate-700 dark:hover:text-slate-300 transition-colors">
              ← ブログ一覧に戻る
            </Link>
          </div>

          {/* 記事末尾の広告（操作要素から離れた本文末。審査中は ENABLED=false で非表示） */}
          <BottomAd />
        </article>
        </ArticleLinkTracker>
      </div>
    </>
  );
}
