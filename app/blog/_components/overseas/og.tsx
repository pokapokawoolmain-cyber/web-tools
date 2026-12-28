// 海外向けブログの OG 画像。記事の世界観（lib/overseas/looks.ts）の色と図形で描く。書体はその国の文字に合わせる
import { ImageResponse } from "next/og";
import { loadFont, MOCHICO_OG_SIZE, renderMochicoArticleOg } from "@/lib/mochico/article-og";
import { LOOKS, lookOf, type Look } from "@/lib/overseas/looks";
import { getOverseasPost } from "@/lib/overseas/posts";
import { REGION, type Region } from "@/lib/overseas/types";
import { UI } from "@/lib/overseas/ui";

/** 主役の絵（Art.tsx）を1枚の図形に省いたもの。400 × 400。文字は使わない */
const MOTIF: Record<Look, string> = {
  ghost: `<path d="M130 74c0-62 126-62 132 0 36 4 40 22 28 24-60-12-120-12-168 2-14-4-10-20 8-26Z" fill="#1c1a22"/><path d="M146 156c12-44 100-44 112 0 40 10 62 28 72 56l46 134-48 20-46-84 6 118H112l6-118-46 84-48-20 46-134c10-28 34-46 76-56Z" fill="#2b2833"/><ellipse cx="202" cy="158" rx="46" ry="24" fill="#cfc4ee"/><path d="M146 306h112l12 56H134Z" fill="none" stroke="#8d84a8" stroke-width="4"/>`,
  planet: `<path d="M-30 280C-60 200 240 60 420 130" fill="none" stroke="#fff" stroke-width="22"/><circle cx="200" cy="200" r="150" fill="#ffd83a"/><path d="M52 176c100-44 200 16 296-24a150 150 0 0 1 0 74c-110 34-200-10-296 14a150 150 0 0 1 0-64Z" fill="#ff8a1f"/><circle cx="140" cy="108" r="22" fill="#fff6c9"/><path d="M-30 280c40 90 440-40 450-150" fill="none" stroke="#fff" stroke-width="22"/>`,
  sensei: `<ellipse cx="200" cy="110" rx="168" ry="52" fill="none" stroke="#1583ee" stroke-width="16"/><ellipse cx="200" cy="110" rx="126" ry="35" fill="none" stroke="#fff" stroke-width="8"/><path d="M200 36v30M200 154v30" stroke="#1583ee" stroke-width="14"/><path d="M96 256l104-34 104 34v110H96Z" fill="#ffdca3" stroke="#17294b" stroke-width="7"/><path d="M80 262l120-40 120 40" fill="none" stroke="#e2422d" stroke-width="13"/><path d="M200 348c-54-34-32-70 0-46 32-24 54 12 0 46Z" fill="#e2422d"/>`,
  arirang: `<circle cx="290" cy="100" r="80" fill="#c4152f"/><path d="M-60 220c60-80 120-100 180-60s100 60 160-10 100-50 180 10v260H-60Z" fill="#e2b9a6"/><path d="M-60 290c70-90 130-110 190-40s90 40 130-20 110-60 200 20v180H-60Z" fill="#b8453f"/><path d="M-60 350c80-60 130-90 200-40s120 40 170 0 80-20 150 10v120H-60Z" fill="#7a1420"/>`,
  snow: `<g transform="translate(200 200) scale(4)" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"><path d="M0-46V46M-40-23 40 23M-40 23 40-23M0-34l-10-9M0-34l10-9M0 34l-10 9M0 34l10 9M-29-17l-13 3M-29-17l-3-13M29 17l13-3M29 17l3 13M-29 17l-13-3M-29 17l-3 13M29-17l13 3M29-17l3-13"/></g>`,
  wind: `<circle cx="300" cy="130" r="80" fill="#ffb628"/><path d="M-60 60c180 40 340 40 520-10" fill="none" stroke="#31220f" stroke-width="7"/><path d="M80 86l50-6c16 22 60 24 78 6l50 8 60 82-48 32-24-28c-2 64 2 112 18 166-66 20-128 12-188-8 14-60 14-108 8-160l-32 20-40-40Z" fill="#c4482b" stroke="#31220f" stroke-width="8"/>`,
  taipei: `<g fill="none" stroke-width="34"><path d="M10 340a190 178 0 0 1 380 0" stroke="#0070bd"/><path d="M56 340a144 134 0 0 1 288 0" stroke="#fff"/><path d="M102 340a98 91 0 0 1 196 0" stroke="#10202f"/></g><path d="M152 340c0-64 96-64 96 0Z" fill="#0070bd"/>`,
  gocheok: `<path d="M10 190C30 60 130 40 200 40s170 20 190 150Z" fill="#c9d3cf"/><path d="M70 190c20-90 80-150 130-150s110 60 130 150M200 40v150" fill="none" stroke="#7f8f88" stroke-width="6"/><path d="M10 196h380v170H10Z" fill="#050b08" stroke="#c9d3cf" stroke-width="10"/><g fill="#ffb31a">${[0, 1, 2].map((r) => Array.from({ length: 12 }, (_, i) => `<circle cx="${48 + i * 27.5}" cy="${238 + r * 42}" r="${(i * 7 + r * 5) % 4 ? 9 : 4}"/>`).join("")).join("")}</g>`,
  inspire: `<g fill="#31353e">${[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => `<path d="M${10 + c * 98} ${60 + r * 104}h86v88h-86Z" ${(r + c) % 5 === 2 ? 'fill="#ffce1f"' : ""}/>`).join("")).join("")}</g><path d="M0 104h400M0 208h400M0 312h400" stroke="#17191e" stroke-width="6"/>`,
  kallang: `<g stroke="#141c33" stroke-width="9" stroke-linejoin="round"><path d="M130 110c0-90 120-90 120 0" fill="none"/><path d="M30 130h270v220H30Z" fill="#fff"/><path d="M300 130l80-50v210l-80 60Z" fill="#ffd9c6"/><path d="M30 130l80-50h270l-80 50Z" fill="#ffefe5"/><path d="M66 220h198v96H66Z" fill="#141c33"/></g>`,
};

export async function overseasOg(region: Region, params: Promise<{ slug: string }>) {
  const { slug } = await params;
  const post = getOverseasPost(region, slug);
  if (!post) return new Response("Not found", { status: 404 });
  const { kicker, title, lines } = post.og;
  const look = lookOf(post);
  const c = LOOKS[look];
  const foot = "Mochico by ToolBoxJP";
  const font = await loadFont(kicker + title + lines.join("") + foot, 800, REGION[region].font);
  const art = `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="400" height="400">${MOTIF[look]}</svg>`)}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", background: c.bg, color: c.ink, fontFamily: "OG", fontWeight: 800, borderBottom: `28px solid ${c.ac}`, padding: "0 56px 0 72px" }}>
        <div style={{ display: "flex", flexDirection: "column", width: 640 }}>
          <div style={{ display: "flex", alignSelf: "flex-start", fontSize: 28, border: `4px solid ${c.ink}`, padding: "6px 18px" }}>{kicker}</div>
          <div style={{ marginTop: 28, fontSize: title.length > 14 ? 70 : 82, lineHeight: 1.12, wordBreak: region === "kr" ? "keep-all" : "normal" }}>{title}</div>
          <div style={{ marginTop: 24, fontSize: 33, lineHeight: 1.45, display: "flex", flexDirection: "column" }}>
            {lines.map((l) => <span key={l}>{l}</span>)}
          </div>
          <div style={{ marginTop: 34, fontSize: 24 }}>{foot}</div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={art} width={420} height={420} alt="" style={{ marginLeft: 12 }} />
      </div>
    ),
    font ? { ...MOCHICO_OG_SIZE, fonts: [{ name: "OG", data: font, weight: 800, style: "normal" }] } : MOCHICO_OG_SIZE
  );
}

/** 一覧ページ（/blog/tw など）の OG 画像 */
export const overseasHubOg = (region: Region) =>
  renderMochicoArticleOg({ kicker: "Mochico Blog", title: UI[region].hubTitle, subLines: [UI[region].live, UI[region].venue], family: REGION[region].font, foot: "Mochico by ToolBoxJP" });
