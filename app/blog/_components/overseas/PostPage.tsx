// 海外向けブログの記事ページの中身（/blog/tw・/blog/kr・/blog/en の [slug] から使う）。記事のデータは lib/overseas/content
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getFx } from "@/lib/mochico/i18n/fx";
import { mochicoIcons } from "@/lib/mochico/page-icons";
import { clusterLanguages } from "@/lib/overseas/alternates";
import { getOverseasPost, overseasPosts } from "@/lib/overseas/posts";
import { REGION, type Region } from "@/lib/overseas/types";
import { OverseasArticle } from "./OverseasArticle";

type SlugParams = Promise<{ slug: string }>;

export const postParams = (region: Region) => overseasPosts(region).map((p) => ({ slug: p.slug }));

export async function postMetadata(region: Region, params: SlugParams): Promise<Metadata> {
  const { slug } = await params;
  const post = getOverseasPost(region, slug);
  if (!post) return {};
  const url = `https://www.toolboxjp.com/blog/${region}/${slug}`;
  const title = post.title;
  return {
    title: { absolute: `${title} | Mochico` },
    description: post.description,
    icons: mochicoIcons(`${region}/${slug}`),
    keywords: post.keywords.join(", "),
    alternates: { canonical: url, languages: clusterLanguages(post.cluster) },
    robots: { index: true, follow: true },
    openGraph: { type: "article", locale: REGION[post.region].ogLocale, siteName: "Mochico", url, title, description: post.description, publishedTime: post.publishedAt, modifiedTime: post.updatedAt ?? post.publishedAt },
    twitter: { card: "summary_large_image", title, description: post.description },
  };
}

export async function OverseasPostPage({ region, params }: { region: Region; params: SlugParams }) {
  const { slug } = await params;
  const post = getOverseasPost(region, slug);
  if (!post) notFound();
  return <OverseasArticle post={post} fx={await getFx(REGION[post.region].locale)} />;
}
