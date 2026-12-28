// 韓国版の共有画像（/mochico/kr/og）。トップローダーに合計金額。為替に合わせて12時間ごとに作り直す
import { ImageResponse } from "next/og";
import { MascotSvg } from "@/lib/mochico/icon-render";
import { loadFont } from "@/lib/mochico/article-og";
import { formatFx } from "@/lib/mochico/i18n/fx";
import { getKrFx, KR_GOODS, KR_TOTAL_YEN } from "@/lib/mochico/fan-kr";

export const revalidate = 43200;

export async function GET() {
  const total = formatFx(KR_TOTAL_YEN, await getKrFx());
  const l1 = "요네즈 켄시 GHOST 굿즈";
  const l2 = "다 사면 얼마?";
  const l3 = `공식 ${KR_GOODS.length}종, 일본 정가 환산(대략)`;
  const [head, body] = await Promise.all([loadFont(`${l1}${l2}₩0123456789,`, 400, "Bagel Fat One"), loadFont(`${l3}Mochico`, 900, "Noto Sans KR")]);
  const fonts = [
    ...(head ? [{ name: "Head", data: head, weight: 400 as const, style: "normal" as const }] : []),
    ...(body ? [{ name: "Body", data: body, weight: 900 as const, style: "normal" as const }] : []),
  ];
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#ffb8dc", color: "#17103a", fontFamily: "Body", padding: "40px 56px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", fontFamily: "Head", fontSize: 54 }}>{l1}</div>
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 34 }}>
            <MascotSvg size={56} />
            Mochico
          </div>
        </div>
        <div style={{ display: "flex", fontFamily: "Head", fontSize: 122, lineHeight: 1.1 }}>{l2}</div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "#c8ff2e", border: "10px solid #17103a", borderRadius: 44, marginTop: 24, height: 316 }}>
          <div style={{ display: "flex", fontFamily: "Head", fontSize: 176, lineHeight: 1.1 }}>{total}</div>
          <div style={{ display: "flex", fontSize: 32, marginTop: 6 }}>{l3}</div>
        </div>
      </div>
    ),
    { width: 1200, height: 630, fonts: fonts.length > 0 ? fonts : undefined }
  );
}
