import type { Metadata } from "next";
import Link from "next/link";
import { BLOG_POSTS } from "@/data/blog-posts";
import { generateMeta } from "@/lib/seo";
import { getSiteUrl } from "@/lib/utils";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  formatJaDate,
  formatJaMonthDay,
  getPostsBySection,
  getRecentPosts,
  lastTouched,
} from "@/lib/blog/catalog";

export const metadata: Metadata = generateMeta({
  title: "ブログ｜ライブのグッズ・会場ガイド、PDF・画像の使い方、手取りと税金の解説",
  description:
    "ライブ・推し活のグッズ販売時間と会場ガイド、PDFや画像のスマホでの変換方法、手取り・住民税・新NISAの計算、あいさつ文や冠婚葬祭の書き方。公式の発表と実際の操作を確かめて書いた実用記事の一覧です。",
  path: "/blog",
  keywords: ["ライブ グッズ 何時から", "会場 アクセス", "PDF 変換 スマホ", "手取り 計算", "住民税", "新NISA", "あいさつ文 例文"],
});

const RECENT_COUNT = 6;

export default function BlogIndexPage() {
  const siteUrl = getSiteUrl();
  const recent = getRecentPosts(RECENT_COUNT);
  const groups = getPostsBySection();

  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "ToolBoxJP ブログ",
      url: `${siteUrl}/blog`,
      inLanguage: "ja",
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: BLOG_POSTS.length,
        itemListElement: groups
          .flatMap((g) => g.posts)
          .map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `${siteUrl}/blog/${p.slug}`,
            name: p.title,
          })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "ToolBox", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "ブログ", item: `${siteUrl}/blog` },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950">
      <JsonLd data={schemas} />

      <header className="border-b border-slate-200 dark:border-zinc-800">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-10 pb-8 sm:pt-14 sm:pb-10">
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">ブログ</h1>
          <p className="mt-3 max-w-[38em] text-[15px] leading-relaxed text-slate-600 dark:text-zinc-400">
            ライブのグッズや会場、PDFと画像の使い方、手取りや税金の計算など、全{BLOG_POSTS.length}本の記事があります。
            グッズや販売時間は公式の発表を、ツールの手順は実際に操作して確かめてから書いています。
          </p>
          <nav aria-label="記事の分類" className="mt-6">
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-[14px]">
              {groups.map(({ section, posts }) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="text-slate-700 dark:text-zinc-300 underline decoration-slate-300 dark:decoration-zinc-600 underline-offset-4 hover:decoration-slate-700 dark:hover:decoration-zinc-300"
                  >
                    {section.title}
                  </a>
                  <span className="ml-1 text-[12px] tabular-nums text-slate-400 dark:text-zinc-500">{posts.length}</span>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="海外のファン向けブログ" className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-[14px] text-blue-700 dark:text-blue-400">
            <Link href="/blog/tw" hrefLang="zh-TW" lang="zh-TW" className="underline">演唱會周邊（繁體中文）</Link>
            <Link href="/blog/kr" hrefLang="ko" lang="ko" className="underline">콘서트 굿즈（한국어）</Link>
            <Link href="/blog/en" hrefLang="en" lang="en" className="underline">Concert merch（English）</Link>
          </nav>
        </div>
      </header>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-12 space-y-14">
        <section aria-labelledby="recent-title">
          <h2 id="recent-title" className="text-lg font-bold text-slate-900 dark:text-white">
            最近更新した記事
          </h2>
          <ol className="mt-4 border-t border-slate-200 dark:border-zinc-800">
            {recent.map((post) => {
              const touched = lastTouched(post);
              return (
                <li key={post.slug} className="border-b border-slate-200 dark:border-zinc-800">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="group grid grid-cols-[4.5rem_1fr] sm:grid-cols-[6rem_1fr] gap-3 py-3.5"
                  >
                    <time dateTime={touched} className="pt-0.5 text-[13px] tabular-nums text-slate-500 dark:text-zinc-500">
                      {formatJaMonthDay(touched)}
                    </time>
                    <span className="min-w-0">
                      <span className="block text-[15px] font-medium leading-snug text-slate-900 dark:text-white group-hover:underline underline-offset-4">
                        {post.title}
                      </span>
                      <span className="mt-1 block text-[12px] text-slate-500 dark:text-zinc-500">{post.category}</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ol>
        </section>

        {groups.map(({ section, posts }) => (
          <section key={section.id} id={section.id} aria-labelledby={`${section.id}-title`} className="scroll-mt-20">
            <div className="flex items-baseline justify-between gap-4">
              <h2 id={`${section.id}-title`} className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                {section.title}
              </h2>
              <span className="shrink-0 text-[13px] tabular-nums text-slate-400 dark:text-zinc-500">{posts.length}本</span>
            </div>
            {section.lead && (
              <p className="mt-2 text-[14px] leading-relaxed text-slate-600 dark:text-zinc-400">{section.lead}</p>
            )}
            <ul className="mt-5 border-t border-slate-200 dark:border-zinc-800">
              {posts.map((post) => {
                const touched = lastTouched(post);
                return (
                  <li key={post.slug} className="border-b border-slate-200 dark:border-zinc-800">
                    <Link href={`/blog/${post.slug}`} className="group block py-4">
                      <span className="block text-[16px] font-bold leading-snug text-slate-900 dark:text-white group-hover:underline underline-offset-4">
                        {post.title}
                      </span>
                      <span className="mt-1.5 block text-[13px] leading-relaxed text-slate-600 dark:text-zinc-400 line-clamp-2">
                        {post.description}
                      </span>
                      <span className="mt-2 flex flex-wrap gap-x-3 text-[12px] text-slate-500 dark:text-zinc-500">
                        <span>{post.category}</span>
                        <time dateTime={touched} className="tabular-nums">
                          {post.updatedAt ? `${formatJaDate(touched)}更新` : `${formatJaDate(touched)}公開`}
                        </time>
                        <span>約{post.readingMinutes}分</span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
