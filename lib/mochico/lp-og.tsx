// Mochico LP の OG 画像（白基調・公式 purple のキャラクター。架空の実績や数値は載せない）。言語ごとに文言とフォントを変える
import { ImageResponse } from "next/og";
import { MascotSvg } from "@/lib/mochico/icon-render";
import { loadFont } from "@/lib/mochico/article-og";
import { LP_DICT } from "@/lib/mochico/i18n/lp";
import { LOCALE_FONT, type Locale } from "@/lib/mochico/i18n/locales";

export const LP_OG_SIZE = { width: 1200, height: 630 };

export async function renderLpOg(locale: Locale): Promise<ImageResponse> {
  const b = LP_DICT[locale].brand;
  const L1 = b.ogL1;
  const L2 = b.ogL2;
  const L3 = b.ogL3;
  const family = LOCALE_FONT[locale];
  const [bold, regular] = await Promise.all([loadFont(L1 + "Mochicoモチコ", 800, family), loadFont(L2 + L3 + "モチコ", 500, family)]);
  const fonts = [
    ...(bold ? [{ name: "NotoJP", data: bold, weight: 800 as const, style: "normal" as const }] : []),
    ...(regular ? [{ name: "NotoJP", data: regular, weight: 500 as const, style: "normal" as const }] : []),
  ];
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
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 40, fontWeight: 800, color: "#1b1430" }}>
            Mochico
            {locale === "ja" ? <span style={{ fontSize: 24, fontWeight: 500, color: "#625b7c" }}>モチコ</span> : null}
          </div>
          <div style={{ marginTop: 36, fontSize: 64, fontWeight: 800, lineHeight: 1.25, color: "#1b1430", display: "flex", flexDirection: "column" }}>
            {L1.split(/(?<=[、，,])\s*/).map((t, i) => (
              <span key={i}>{t}</span>
            ))}
          </div>
          <div style={{ marginTop: 28, fontSize: 30, fontWeight: 500, color: "#5a2fd2" }}>{L2}</div>
          <div style={{ marginTop: 48, fontSize: 22, fontWeight: 500, color: "#625b7c" }}>{L3}</div>
        </div>
        <div
          style={{
            width: 330,
            height: 330,
            borderRadius: 72,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "linear-gradient(160deg, #f4efff 0%, #e4d9ff 100%)",
          }}
        >
          <MascotSvg size={240} />
        </div>
      </div>
    ),
    { ...LP_OG_SIZE, fonts }
  );
}
