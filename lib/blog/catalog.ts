// ========================================
// ブログ記事の並べ方をまとめた共通の部品
//  - 一覧ページの分類（カテゴリをいくつかの棚にまとめる）
//  - 新しく更新された順
//  - 記事末尾の「あわせて読みたい」
//  - ツールページに出す関連記事
// data/blog-posts.ts（全記事の台帳）だけを元にする。
// ========================================
import { BLOG_POSTS, type BlogPost } from "@/data/blog-posts";

/** 最後に手を入れた日（更新日がなければ公開日） */
export function lastTouched(post: BlogPost): string {
  return post.updatedAt ?? post.publishedAt;
}

/** "2026-12-14" → "2026年12月14日"（実行環境のタイムゾーンに左右されない） */
export function formatJaDate(iso: string): string {
  const [y, m, d] = iso.split("-").map((v) => Number(v));
  if (!y || !m || !d) return iso;
  return `${y}年${m}月${d}日`;
}

/** "2026-12-14" → "12月14日" */
export function formatJaMonthDay(iso: string): string {
  const [, m, d] = iso.split("-").map((v) => Number(v));
  if (!m || !d) return iso;
  return `${m}月${d}日`;
}

export type BlogSection = {
  id: string;
  title: string;
  lead: string;
  categories: string[];
};

/** 一覧ページの棚。ここに無いカテゴリは「そのほか」に入る */
export const BLOG_SECTIONS: BlogSection[] = [
  {
    id: "oshi",
    title: "ライブ・推し活",
    lead: "グッズの販売時間と価格、会場までの行き方、当日の持ち物。公式の発表を確かめて更新しています。",
    categories: ["推し活ガイド", "推し活・グッズ管理"],
  },
  {
    id: "pdf-image",
    title: "PDF・画像・写真",
    lead: "スマホとパソコンでの変換、圧縮、証明写真。アプリを入れずにできる手順をまとめています。",
    categories: ["PDF活用", "画像変換", "画像・写真", "証明写真", "カラーツール", "QR・テキスト", "テキスト・Web"],
  },
  {
    id: "money",
    title: "お金・手取り・税金",
    lead: "手取り、住民税、年末調整、新NISA。計算ツールと一緒に使える解説です。",
    categories: ["お金・投資", "計算ツール", "仕事・副業", "学生向け"],
  },
  {
    id: "letters",
    title: "仕事の書類・冠婚葬祭",
    lead: "あいさつ文、契約書、香典や法要の日数。失礼にならない書き方と数え方です。",
    categories: ["文書・ビジネス", "冠婚葬祭"],
  },
  {
    id: "ai-sns",
    title: "AI・コミュニティ運営",
    lead: "AIの文章の整え方と、小さなコミュニティやSNSの始め方です。",
    categories: ["AI活用", "コミュニティSNSづくり"],
  },
];

const OTHER_SECTION: BlogSection = {
  id: "other",
  title: "そのほか",
  lead: "",
  categories: [],
};

export function sectionOf(category: string): BlogSection {
  return BLOG_SECTIONS.find((s) => s.categories.includes(category)) ?? OTHER_SECTION;
}

/** 新しく手を入れた順（同じ日なら公開日の新しい順） */
export function sortByRecent(posts: BlogPost[]): BlogPost[] {
  return [...posts].sort((a, b) => {
    const t = lastTouched(b).localeCompare(lastTouched(a));
    return t !== 0 ? t : b.publishedAt.localeCompare(a.publishedAt);
  });
}

export function getRecentPosts(limit: number, excludeSlug?: string): BlogPost[] {
  return sortByRecent(BLOG_POSTS.filter((p) => p.slug !== excludeSlug)).slice(0, limit);
}

/** 棚ごとの記事（棚の順は BLOG_SECTIONS の順、中は新しい順。空の棚は出さない） */
export function getPostsBySection(): { section: BlogSection; posts: BlogPost[] }[] {
  const all = [...BLOG_SECTIONS, OTHER_SECTION];
  return all
    .map((section) => ({
      section,
      posts: sortByRecent(BLOG_POSTS.filter((p) => sectionOf(p.category).id === section.id)),
    }))
    .filter((g) => g.posts.length > 0);
}

function toolIdOf(post: BlogPost): string | undefined {
  if (post.relatedToolId) return post.relatedToolId;
  const m = post.relatedToolHref?.match(/^\/tools\/([a-z0-9-]+)\/?$/);
  return m?.[1];
}

/**
 * 記事末尾の「あわせて読みたい」。
 * 同じツールを使う記事 → 同じカテゴリ → 同じ棚の順に、新しいものから集める。
 */
export function getRelatedPosts(post: BlogPost, limit = 4): BlogPost[] {
  const picked: BlogPost[] = [];
  const seen = new Set<string>([post.slug]);
  const take = (list: BlogPost[]) => {
    for (const p of sortByRecent(list)) {
      if (picked.length >= limit) return;
      if (seen.has(p.slug)) continue;
      seen.add(p.slug);
      picked.push(p);
    }
  };
  const tool = toolIdOf(post);
  if (tool) take(BLOG_POSTS.filter((p) => toolIdOf(p) === tool));
  take(BLOG_POSTS.filter((p) => p.category === post.category));
  const section = sectionOf(post.category).id;
  take(BLOG_POSTS.filter((p) => sectionOf(p.category).id === section));
  return picked;
}

/** ツールページに出す、そのツールを使う記事 */
export function getPostsForTool(toolId: string): BlogPost[] {
  return sortByRecent(BLOG_POSTS.filter((p) => toolIdOf(p) === toolId));
}
