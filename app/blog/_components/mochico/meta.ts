// Mochico ガイド記事の metadata（第1弾記事 oshi-goods-management と同じ形）
import type { Metadata } from "next";
import type { BlogPost } from "@/data/blog-posts";
import { generateMeta } from "@/lib/seo";
import { mochicoIcons } from "@/lib/mochico/page-icons";

export function mochicoArticleMeta(post: BlogPost, keywords: string[], /** 海外版がある記事の hreflang（lib/overseas/alternates.ts） */ languages?: Record<string, string>): Metadata {
  const base = generateMeta({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    keywords,
    ogImage: `/blog/${post.slug}/opengraph-image`,
    type: "article",
  });
  return {
    ...base,
    icons: mochicoIcons(post.slug),
    ...(languages ? { alternates: { ...base.alternates, languages } } : {}),
    openGraph: {
      ...base.openGraph,
      type: "article",
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt ?? post.publishedAt,
    },
  };
}
