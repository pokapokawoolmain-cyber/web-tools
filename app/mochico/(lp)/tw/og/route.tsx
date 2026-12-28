// 台湾版の共有画像（/mochico/tw/og）。黄色い値札に合計金額。為替に合わせて12時間ごとに作り直す
import { ImageResponse } from "next/og";
import { MascotSvg } from "@/lib/mochico/icon-render";
import { loadFont } from "@/lib/mochico/article-og";
import { formatFx } from "@/lib/mochico/i18n/fx";
import { getTwFx, TW_GOODS, TW_TOTAL_YEN } from "@/lib/mochico/fan-tw";

export const revalidate = 43200;

export async function GET() {
  const total = formatFx(TW_TOTAL_YEN, await getTwFx());
  const l1 = "米津玄師 GHOST 周邊";
  const l2 = "全包要噴多少？";
  const l3 = `官方 ${TW_GOODS.length} 款・日本官網定價換算・約略金額`;
  const [tc, num] = await Promise.all([loadFont(l1 + l2 + l3 + "Mochico", 900, "Noto Sans TC"), loadFont("NT$,0123456789", 400, "Bowlby One")]);
  const fonts = [
    ...(tc ? [{ name: "TC", data: tc, weight: 900 as const, style: "normal" as const }] : []),
    ...(num ? [{ name: "Num", data: num, weight: 400 as const, style: "normal" as const }] : []),
  ];
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#5b2be0", color: "#fff", fontFamily: "TC", padding: "44px 60px", position: "relative" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", fontSize: 46 }}>{l1}</div>
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 34 }}>
            <MascotSvg size={56} />
            Mochico
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 92, lineHeight: 1.15 }}>{l2}</div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "#fff021", color: "#1b0b42", marginTop: 34, height: 300, transform: "rotate(-2.5deg)" }}>
          <div style={{ display: "flex", fontFamily: "Num", fontSize: 150, lineHeight: 1.1, color: "#e00f63" }}>{total}</div>
          <div style={{ display: "flex", fontSize: 32, marginTop: 10 }}>{l3}</div>
        </div>
      </div>
    ),
    { width: 1200, height: 630, fonts: fonts.length > 0 ? fonts : undefined }
  );
}
