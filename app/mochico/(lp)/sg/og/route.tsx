// シンガポール版の共有画像（/mochico/sg/og）。2つの公式価格を大きく並べる
import { ImageResponse } from "next/og";
import { MascotSvg } from "@/lib/mochico/icon-render";
import { loadFont } from "@/lib/mochico/article-og";
import { SG_BOOTH, SG_PRE, sgd } from "@/lib/mochico/fan-sg";
import { SG_GOODS } from "@/lib/mochico/templates-sg";

export const dynamic = "force-static";

export async function GET() {
  const l1 = `YOASOBI SINGAPORE MERCH. ALL ${SG_GOODS.length}.`;
  const [booth, pre] = [sgd(SG_BOOTH), sgd(SG_PRE)];
  const font = await loadFont(l1 + booth + pre + "AT THE BOOTH IF YOU PRE-ORDER Mochico", 900, "Sofia Sans Extra Condensed");
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#ff5226", color: "#120c1c", fontFamily: "Head", padding: "36px 56px", position: "relative" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", fontSize: 66, whiteSpace: "nowrap" }}>{l1}</div>
          <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 44 }}>
            <MascotSvg size={60} />
            Mochico
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginTop: 150 }}>
          <div style={{ display: "flex", flexDirection: "column", position: "relative", color: "#fff" }}>
            <div style={{ display: "flex", fontSize: 40, color: "#120c1c" }}>AT THE BOOTH</div>
            <div style={{ display: "flex", fontSize: 150, lineHeight: 1 }}>{booth}</div>
            <div style={{ display: "flex", position: "absolute", left: -14, top: 118, width: 440, height: 14, borderRadius: 9, background: "#120c1c", transform: "rotate(-6deg)" }} />
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontSize: 40 }}>IF YOU PRE-ORDER</div>
            <div style={{ display: "flex", fontSize: 212, lineHeight: 1 }}>{pre}</div>
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 630, fonts: font ? [{ name: "Head", data: font, weight: 900, style: "normal" }] : undefined }
  );
}
