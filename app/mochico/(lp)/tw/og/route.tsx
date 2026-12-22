// 台湾版の紹介ページの OG 画像（/mochico/tw/og）。黄色い値札に合計の台湾ドル
import { ImageResponse } from "next/og";
import { MascotSvg } from "@/lib/mochico/icon-render";
import { loadFont } from "@/lib/mochico/article-og";
import { twFx, twGoods } from "@/lib/mochico/tw/ghost";
import { ntd } from "@/lib/mochico/tw/shared";

export const dynamic = "force-static";
export const revalidate = 43200;

export async function GET() {
  const goods = twGoods();
  const fx = await twFx();
  const price = ntd(goods.reduce((a, g) => a + g.yen, 0), fx.perYen);
  const L1 = "米津玄師 GHOST 周邊";
  const L2 = "全包要噴多少？";
  const L3 = `官方 ${goods.length} 款，每款 1 件・約略金額`;
  const font = await loadFont(`${L1}${L2}${L3}${price}Mochico台北大巨蛋 12.26–27`, 900, "Noto Sans TC");
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 72px", background: "#5b2be0", color: "#fff", fontFamily: "NotoTC" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontSize: 46 }}>{L1}</div>
            <div style={{ display: "flex", fontSize: 92, lineHeight: 1.15 }}>{L2}</div>
          </div>
          <MascotSvg size={150} />
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginTop: 26, padding: "16px 0 26px", background: "#fff021", color: "#1b0b42", transform: "rotate(-2deg)" }}>
          <div style={{ display: "flex", fontSize: 34 }}>{L3}</div>
          <div style={{ display: "flex", fontSize: 150, lineHeight: 1.05, color: "#e00f63" }}>{price}</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 30, fontSize: 30 }}>
          <span>Mochico</span>
          <span>台北大巨蛋 12.26–27</span>
        </div>
      </div>
    ),
    { width: 1200, height: 630, fonts: font ? [{ name: "NotoTC", data: font, weight: 900 as const, style: "normal" as const }] : [] }
  );
}
