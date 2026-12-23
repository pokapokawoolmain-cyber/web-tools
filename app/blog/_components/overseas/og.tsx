// 海外向けブログの OG 画像（日本語記事と同じデザイン。書体だけその国の文字に合わせる）
import { renderMochicoArticleOg } from "@/lib/mochico/article-og";
import { getOverseasPost } from "@/lib/overseas/posts";
import { REGION, type Region } from "@/lib/overseas/types";
import { UI } from "@/lib/overseas/ui";

export async function overseasOg(region: Region, params: Promise<{ slug: string }>) {
  const { slug } = await params;
  const post = getOverseasPost(region, slug);
  if (!post) return new Response("Not found", { status: 404 });
  return renderMochicoArticleOg({ kicker: post.og.kicker, title: post.og.title, subLines: post.og.lines, family: REGION[post.region].font, foot: "Mochico by ToolBoxJP" });
}

/** 一覧ページ（/blog/tw など）の OG 画像 */
export const overseasHubOg = (region: Region) =>
  renderMochicoArticleOg({ kicker: "Mochico Blog", title: UI[region].hubTitle, subLines: [UI[region].live, UI[region].venue], family: REGION[region].font, foot: "Mochico by ToolBoxJP" });
