// ========================================
// ブログ記事ごとのシェア画像（1200×630）
// 専用の opengraph-image.tsx を持たない記事が使う。
// 生成りの紙に、分類・タイトル・更新日を組むだけの落ち着いた版面。
// ========================================
import { ImageResponse } from "next/og";
import { getBlogPost } from "@/data/blog-posts";

export const runtime = "edge";

const SITE_LABEL = "ToolBoxJP";

/** 画像に使う文字だけを含んだ Noto Sans JP を取得する（失敗したら標準フォントで描く） */
async function loadFont(text: string, weight: 400 | 700): Promise<ArrayBuffer | null> {
  try {
    const url = `https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@${weight}&text=${encodeURIComponent(text)}`;
    const css = await fetch(url, {
      headers: {
        // Safari の UA だと woff を返す（Satori が読める形式）
        "User-Agent":
          "Mozilla/5.0 (Macintosh; U; Intel Mac OS X 10_6_8; de-at) AppleWebKit/533.21.1 (KHTML, like Gecko) Version/5.0.5 Safari/533.21.1",
      },
    }).then((r) => r.text());
    const src = css.match(/src: url\((.+?)\)/)?.[1];
    if (!src) return null;
    return await fetch(src).then((r) => r.arrayBuffer());
  } catch {
    return null;
  }
}

function jaDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return y && m && d ? `${y}年${m}月${d}日` : iso;
}

/** 版面の幅（1200 - 左右の余白）に対して、最後の行が数文字だけにならない文字の大きさを選ぶ */
const TEXT_WIDTH = 1032;
function pickTitleSize(text: string): number {
  // 全角は1文字＝文字の大きさ、半角は約0.55文字ぶんで数える
  const units = [...text].reduce((n, ch) => n + (/[\x20-\x7e]/.test(ch) ? 0.55 : 1), 0);
  for (const size of [64, 58, 52, 48]) {
    const perLine = Math.floor(TEXT_WIDTH / size);
    const lines = Math.ceil(units / perLine);
    const lastLine = units - perLine * (lines - 1);
    if (lines <= 3 && (lines === 1 || lastLine >= 4)) return size;
  }
  return 44;
}

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getBlogPost(slug);

  const title = post?.title ?? "ToolBoxJP ブログ";
  const category = post?.category ?? "ブログ";
  const touched = post ? (post.updatedAt ?? post.publishedAt) : "";
  const dateLine = post ? `${post.updatedAt ? "更新" : "公開"} ${jaDate(touched)}` : "";

  // 「｜」より後ろは補足として小さく別の行に組む（見出しの最後の1文字だけが次の行に落ちるのを防ぐ）
  const [main, ...rest] = title.split(/[｜|]/);
  const sub = rest.join("｜").trim();
  const titleSize = pickTitleSize(main.trim());

  const [bold, regular] = await Promise.all([
    loadFont(`${title}${SITE_LABEL}`, 700),
    loadFont(`${category}${dateLine}0123456789`, 400),
  ]);
  const fonts = [
    ...(bold ? [{ name: "Noto Sans JP", data: bold, weight: 700 as const }] : []),
    ...(regular ? [{ name: "Noto Sans JP", data: regular, weight: 400 as const }] : []),
  ];

  return new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "630px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 84px 64px",
          background: "#f6f4ee",
          color: "#1c1b18",
          fontFamily: "'Noto Sans JP', sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: "26px", fontWeight: 400, color: "#6b665c" }}>{category}</div>
          <div
            style={{
              display: "block",
              marginTop: "28px",
              fontSize: `${titleSize}px`,
              fontWeight: 700,
              lineHeight: 1.38,
              letterSpacing: "-0.01em",
              lineClamp: sub ? 3 : 4,
            }}
          >
            {main.trim()}
          </div>
          {sub && (
            <div
              style={{
                display: "block",
                marginTop: "20px",
                fontSize: "32px",
                fontWeight: 700,
                lineHeight: 1.45,
                color: "#4a463e",
                lineClamp: 2,
              }}
            >
              {sub}
            </div>
          )}
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            borderTop: "2px solid #1c1b18",
            paddingTop: "22px",
          }}
        >
          <div style={{ display: "flex", fontSize: "30px", fontWeight: 700 }}>{SITE_LABEL}</div>
          <div style={{ display: "flex", fontSize: "24px", fontWeight: 400, color: "#6b665c" }}>{dateLine}</div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: fonts.length > 0 ? fonts : undefined, // 空配列だと satori が落ちるため既定フォントで描く
      headers: { "Cache-Control": "public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400" },
    }
  );
}
