// ========================================
// IndexNow 送信（Bing・Yahoo! などへ「このページが新しくなった」と知らせる）
//
// 使い方:
//   node scripts/indexnow.mjs --changed <base> <head>   … 2つのコミットの差分から変わったページを送る
//   node scripts/indexnow.mjs https://www.toolboxjp.com/blog/xxx …   … URL を直接指定して送る
//   --dry-run を付けると、送らずに対象の URL だけ表示する
//
// ルール:
//   - 送るのは sitemap.xml に載っている URL だけ（noindex のページや共有 URL は送らない）
//   - 変わっていないページは送らない（毎回全部送ると IndexNow 側で無視されやすくなる）
//   - キーは公開してよいもの（public/<key>.txt をサイトに置いて持ち主を証明するしくみ）
// ========================================
import { execFileSync } from "node:child_process";

const SITE = "https://www.toolboxjp.com";
const HOST = "www.toolboxjp.com";
const KEY = "2b9a109ff0850af45d61e63f5a5e68be";
const KEY_LOCATION = `${SITE}/${KEY}.txt`;
const ENDPOINT = "https://api.indexnow.org/indexnow";

const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");

function git(...a) {
  return execFileSync("git", a, { encoding: "utf8" });
}

/** app/ 以下のファイルの変更 → そのページの URL（ルートグループ・非公開フォルダ・動的ルートは除く） */
function routeFromAppFile(file) {
  if (!file.startsWith("app/")) return null;
  const parts = file.slice(4).split("/");
  parts.pop(); // ファイル名
  const segs = [];
  for (const p of parts) {
    if (p.startsWith("(") && p.endsWith(")")) continue; // ルートグループ
    if (p.startsWith("_") || p.startsWith("[") || p === "api") return null; // 部品・動的ルート・API
    segs.push(p);
  }
  return segs.length ? `${SITE}/${segs.join("/")}` : SITE;
}

/** data/blog-posts.ts の中で、記事ごとの記述が変わった slug */
function changedBlogSlugs(base, head) {
  const read = (rev) => {
    try {
      return git("show", `${rev}:data/blog-posts.ts`);
    } catch {
      return "";
    }
  };
  const chunks = (text) => {
    const map = new Map();
    const re = /slug:\s*"([^"]+)"/g;
    const hits = [...text.matchAll(re)];
    hits.forEach((m, i) => map.set(m[1], text.slice(m.index, hits[i + 1]?.index ?? text.length)));
    return map;
  };
  const before = chunks(read(base));
  const after = chunks(read(head));
  return [...after].filter(([slug, body]) => before.get(slug) !== body).map(([slug]) => `${SITE}/blog/${slug}`);
}

function urlsFromDiff(base, head) {
  const files = git("diff", "--name-only", base, head).split("\n").filter(Boolean);
  const urls = new Set();
  for (const f of files) {
    const u = routeFromAppFile(f);
    if (u) urls.add(u);
  }
  if (files.includes("data/blog-posts.ts")) changedBlogSlugs(base, head).forEach((u) => urls.add(u));
  return urls;
}

async function sitemapUrls() {
  const res = await fetch(`${SITE}/sitemap.xml`);
  if (!res.ok) throw new Error(`sitemap.xml を読めませんでした（${res.status}）`);
  const xml = await res.text();
  return new Set([...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim()));
}

async function main() {
  let candidates = new Set();
  const i = args.indexOf("--changed");
  if (i >= 0) {
    const [base, head] = [args[i + 1], args[i + 2]];
    if (!base || !head) throw new Error("--changed には <base> <head> の2つが必要です");
    candidates = urlsFromDiff(base, head);
  }
  args.filter((a) => a.startsWith("https://")).forEach((u) => candidates.add(u.replace(/\/$/, "")));

  const listed = await sitemapUrls();
  const urlList = [...candidates].filter((u) => listed.has(u)).sort();
  const skipped = [...candidates].filter((u) => !listed.has(u));
  if (skipped.length) console.log(`sitemap に無いので送らない: ${skipped.length}件\n  ${skipped.join("\n  ")}`);
  if (!urlList.length) {
    console.log("送る URL はありません");
    return;
  }
  console.log(`送る URL: ${urlList.length}件\n  ${urlList.join("\n  ")}`);
  if (dryRun) return;

  const keyRes = await fetch(KEY_LOCATION);
  const keyText = keyRes.ok ? (await keyRes.text()).trim() : "";
  if (keyText !== KEY) throw new Error(`キーのファイル（${KEY_LOCATION}）が公開されていません`);

  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList: urlList.slice(0, 10000) }),
  });
  console.log(`IndexNow の応答: ${res.status} ${res.statusText}`);
  // 200: 受け付け済み / 202: 受け付け（キーの確認待ち）。それ以外は失敗として扱う
  if (res.status !== 200 && res.status !== 202) {
    console.log(await res.text());
    process.exit(1);
  }
}

main().catch((e) => {
  console.error(e.message);
  process.exit(1);
});
