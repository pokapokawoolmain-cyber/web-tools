// 海外向けブログの一覧。記事を足すときは content にファイルを作り、ここに並べる（サイトマップ・一覧・関連記事に自動で出る）
import type { OverseasPost } from "./types";
import { BTS_POSTS } from "./content/bts-arirang";
import { BLUEARCHIVE_POSTS } from "./content/bluearchive";
import { SNOW_MIKU_POSTS } from "./content/snow-miku";
import { TW_POSTS } from "./content/tw";
import { KR_POSTS } from "./content/kr";
import { EN_POSTS } from "./content/en";

export const OVERSEAS_POSTS: OverseasPost[] = [...SNOW_MIKU_POSTS, ...BLUEARCHIVE_POSTS, ...BTS_POSTS, ...TW_POSTS, ...KR_POSTS, ...EN_POSTS];
export const overseasPosts = (region: string) => OVERSEAS_POSTS.filter((p) => p.region === region);
export const getOverseasPost = (region: string, slug: string) => OVERSEAS_POSTS.find((p) => p.region === region && p.slug === slug);

// 関連記事の指定ミスをビルドで止める
for (const p of OVERSEAS_POSTS) for (const r of p.related) if (!getOverseasPost(p.region, r)) throw new Error(`overseas: ${p.region}/${p.slug} の related「${r}」がありません`);
