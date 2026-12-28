// モチコ関連の記事すべてに、ファビコンの背景色（lib/mochico/page-icons.ts）が決まっているか確認する
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { PAGE_ICON_BG } from "../lib/mochico/page-icons";
import { overseasPosts } from "../lib/overseas/posts";
import { REGIONS } from "../lib/overseas/types";

const ja = readdirSync("app/blog").filter((d) => {
  const f = `app/blog/${d}/page.tsx`;
  return existsSync(f) && /mochicoArticleMeta|_components\/oshi\//.test(readFileSync(f, "utf8"));
});
const keys = [...ja, ...REGIONS.flatMap((r) => [r as string, ...overseasPosts(r).map((p) => `${r}/${p.slug}`)]), "oshi-goods-management"];
const missing = keys.filter((k) => !PAGE_ICON_BG[k]);
const unused = Object.keys(PAGE_ICON_BG).filter((k) => !keys.includes(k));
console.warn(`対象 ${new Set(keys).size} ページ / 色なし ${missing.length} / 使われていない指定 ${unused.length}`);
if (missing.length || unused.length) {
  console.error({ missing, unused });
  process.exit(1);
}
