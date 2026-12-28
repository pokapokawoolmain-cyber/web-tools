// 海外向けブログの見出し用の書体を作り直す： npx tsx scripts/overseas-fonts.mts
//   見出し（h1・h2）に出てくる文字だけを Google Fonts（すべて OFL）から切り出す。1記事で読み込むのは1〜2ファイルだけ
//   足りない文字は端末の書体で表示されるので、記事を足した後に流せばよい
import { mkdirSync, writeFileSync } from "node:fs";
import { overseasPosts } from "../lib/overseas/posts";
import { lookOf, type Look } from "../lib/overseas/looks";
import { REGIONS, type Region } from "../lib/overseas/types";
import { UI } from "../lib/overseas/ui";

const FONT: Partial<Record<`${Look}-${Region}` | `hub-${Region}`, string>> = {
  "ghost-tw": "WDXL Lubrifont TC", "ghost-kr": "Black Han Sans", "ghost-en": "Six Caps",
  "planet-tw": "LXGW Marker Gothic", "planet-kr": "Bagel Fat One", "planet-en": "Unbounded:wght@800",
  "sensei-tw": "Noto Sans TC:wght@900", "sensei-kr": "Noto Sans KR:wght@900",
  "arirang-kr": "Gasoek One", "arirang-en": "Gasoek One",
  "snow-en": "Titan One", "wind-kr": "Jua",
  "taipei-tw": "Noto Sans TC:wght@900", "gocheok-kr": "Do Hyeon", "inspire-kr": "Black Han Sans", "kallang-en": "Barlow Condensed:wght@800",
  "hub-tw": "WDXL Lubrifont TC", "hub-kr": "Bagel Fat One", "hub-en": "Barlow Condensed:wght@800",
};
/** 主役の絵（Art.tsx）の中で使う文字 */
const IN_ART: Partial<Record<Look, string>> = { inspire: "공항화물청사역인천공항", gocheok: "구일역개봉역구로역도보분" };
const UA = { "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Safari/537.36" };
const ASCII = Array.from({ length: 95 }, (_, i) => String.fromCharCode(32 + i)).join("") + "¥–—’“”・·：？、，。";
const OUT = new URL("../app/blog/_components/overseas/fonts/", import.meta.url);

async function subset(families: string, text: string): Promise<Buffer> {
  const chars = [...new Set(text)].sort().join("");
  for (const family of families.split("|")) {
    const css = await fetch(`https://fonts.googleapis.com/css2?family=${family.replace(/ /g, "+")}&text=${encodeURIComponent(chars)}`, { headers: UA });
    if (!css.ok) continue;
    const url = (await css.text()).match(/src: url\((.+?)\)/)?.[1];
    if (!url) continue;
    const buf = Buffer.from(await (await fetch(url, { headers: UA })).arrayBuffer());
    if (buf.subarray(0, 4).toString() === "wOF2") return buf;
  }
  throw new Error(`書体を取得できません: ${families}`);
}

mkdirSync(OUT, { recursive: true });
const jobs = Object.entries(FONT).map(async ([key, family]) => {
  const [look, region] = key.split("-") as [Look | "hub", Region];
  const text = look === "hub" ? UI[region].hubTitle + UI[region].blog : overseasPosts(region).filter((p) => lookOf(p) === look).map((p) => p.h1 + p.sections.map((s) => s.title).join("") + UI[region].faq + UI[region].tldr).join("");
  const buf = await subset(family!, ASCII + text + (IN_ART[look as Look] ?? ""));
  writeFileSync(new URL(`${key}.woff2`, OUT), buf);
  return `${key}  ${family}  ${(buf.length / 1024).toFixed(1)}KB`;
});
jobs.push(subset("Six Caps", "GHOST").then((b) => (writeFileSync(new URL("ghost-word.woff2", OUT), b), `ghost-word  ${(b.length / 1024).toFixed(1)}KB`)));
jobs.push(subset("DotGothic16", "0123456789:/. -").then((b) => (writeFileSync(new URL("led.woff2", OUT), b), `led  ${(b.length / 1024).toFixed(1)}KB`)));
for (const r of await Promise.allSettled(jobs)) console.log(r.status === "fulfilled" ? r.value : `失敗 ${r.reason}`);
if (REGIONS.some((r) => overseasPosts(r).length === 0)) process.exitCode = 1;
