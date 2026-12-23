// ============================================================
// Mochico ガイド記事の OG 画像（LP・第1弾記事と同じ白基調・公式 purple。架空の数値は載せない）
//   各記事の opengraph-image.tsx から呼ぶ。見た目は app/blog/oshi-goods-management/opengraph-image.tsx と同じ。
// ============================================================
import { ImageResponse } from "next/og";
import { MascotSvg } from "@/lib/mochico/icon-render";

export const MOCHICO_OG_SIZE = { width: 1200, height: 630 };
const FOOT = "ToolBoxJP ブログ ｜ Mochico ガイド";

/** Google Fonts の取得はビルド時にまれに失敗するので、少し待って数回やり直す */
/** family は Google Fonts の名前（既定は Noto Sans JP。繁体字は Noto Sans TC、韓国語は Noto Sans KR） */
export async function loadFont(text: string, weight: number, family = "Noto Sans JP"): Promise<ArrayBuffer | null> {
  for (let attempt = 0; attempt < 4; attempt++) {
    const font = await loadFontOnce(text, weight, family);
    if (font) return font;
    await new Promise((r) => setTimeout(r, 400 * (attempt + 1)));
  }
  return null;
}

async function loadFontOnce(text: string, weight: number, family: string): Promise<ArrayBuffer | null> {
  try {
    const css = await fetch(
      `https://fonts.googleapis.com/css2?family=${family.replace(/ /g, "+")}:wght@${weight}&text=${encodeURIComponent(text)}`,
      {
        headers: {
          // satori は woff/ttf を要求するため、旧 Safari の UA で取得する（Mochico LP の OG と同じ方式）
          "User-Agent":
            "Mozilla/5.0 (Macintosh; U; Intel Mac OS X 10_6_8; de-at) AppleWebKit/533.21.1 (KHTML, like Gecko) Version/5.0.5 Safari/533.21.1",
        },
      }
    ).then((r) => r.text());
    const url = css.match(/src: url\((.+?)\)/)?.[1];
    if (!url) return null;
    const res = await fetch(url);
    return res.ok ? await res.arrayBuffer() : null;
  } catch {
    return null;
  }
}

export async function renderMochicoArticleOg({
  kicker = "推し活・グッズ管理",
  title,
  subLines,
  family = "Noto Sans JP",
  foot = FOOT,
}: {
  kicker?: string;
  /** 大きく出す見出し（1〜2行に収まる長さ） */
  title: string;
  /** 見出しの下の説明（行ごとに改行） */
  subLines: string[];
  /** 書体（海外向けブログはその国の文字の Noto Sans） */
  family?: string;
  foot?: string;
}) {
  const [bold, regular] = await Promise.all([loadFont(title, 800, family), loadFont(kicker + subLines.join("") + foot, 500, family)]);
  const fonts = [
    ...(bold ? [{ name: "NotoJP", data: bold, weight: 800 as const, style: "normal" as const }] : []),
    ...(regular ? [{ name: "NotoJP", data: regular, weight: 500 as const, style: "normal" as const }] : []),
  ];
  const titleSize = title.length > 12 ? 60 : 72;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          padding: "0 88px",
          background: "linear-gradient(135deg, #ffffff 0%, #f6f1ff 45%, #fdeef6 100%)",
          fontFamily: "NotoJP",
          color: "#1b1430",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", flex: 1, paddingRight: 32 }}>
          <div
            style={{
              display: "flex",
              alignSelf: "flex-start",
              fontSize: 26,
              fontWeight: 500,
              color: "#5a2fd2",
              background: "#efe9ff",
              borderRadius: 999,
              padding: "8px 22px",
            }}
          >
            {kicker}
          </div>
          <div style={{ marginTop: 34, fontSize: titleSize, fontWeight: 800, lineHeight: 1.2, color: "#1b1430" }}>{title}</div>
          <div style={{ marginTop: 22, fontSize: 34, fontWeight: 500, lineHeight: 1.5, color: "#3e3756", display: "flex", flexDirection: "column" }}>
            {subLines.map((l) => (
              <span key={l}>{l}</span>
            ))}
          </div>
          <div style={{ marginTop: 52, fontSize: 22, fontWeight: 500, color: "#625b7c" }}>{foot}</div>
        </div>
        <div
          style={{
            width: 280,
            height: 280,
            borderRadius: 64,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "linear-gradient(160deg, #f4efff 0%, #e4d9ff 100%)",
          }}
        >
          <MascotSvg size={200} />
        </div>
      </div>
    ),
    // フォントが1つも取れなかったときは fonts を渡さず、@vercel/og の既定フォントで描く（ビルドを止めない）
    fonts.length > 0 ? { ...MOCHICO_OG_SIZE, fonts } : MOCHICO_OG_SIZE
  );
}
