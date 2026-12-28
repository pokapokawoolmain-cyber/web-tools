// 国別紹介ページのグッズの絵（すべて自作の図形。公式の商品画像・ロゴは使わない）
import type { SVGProps } from "react";

const O = "#1b0b42";
const V = "#5b2be0";
const L = "#a98bff";
const Y = "#fff021";
const P = "#ff2d7f";
const W = "#fff";
const TEE = "M32 14 12 26l9 19 9-5v46h40V40l9 5 9-19-20-12c-5 9-31 9-36 0Z";
const LONG = "M33 12 17 20 6 72l15 5 9-34v44h40V43l9 34 15-5-11-52-16-8c-6 8-28 8-34 0Z";

type Shape = [d: string, fill: string, extra?: SVGProps<SVGPathElement>];
const ART = {
  jacket: [[LONG, V], ["M46 18h8v69h-8Z", L], ["M33 12c4 12 30 12 34 0l5 6c-6 16-38 16-44 0Z", Y], ["M31 58h12v5H31ZM57 58h12v5H57Z", Y, { stroke: "none" }]],
  hoodie: [[LONG, O], ["M32 14C30 2 70 2 68 14c-2 14-34 14-36 0Z", V], ["M38 60h24l5 17H33Z", L], ["M44 26v14M56 26v14", "none", { stroke: W }]],
  sweat: [[LONG, L], ["M38 36h24v26H38Z", Y], ["M43 56l8-12 7 12Z", P]],
  game: [[LONG, W], ["M33 12h34l-17 18Z", V], ["M10 54l13 4M90 54l-13 4", "none", { stroke: P, strokeWidth: "7" }], ["M36 46h28v8H36Z", P]],
  tee: [[TEE, V], ["M50 36 63 60H37Z", Y], ["M44 66h12v5H44Z", P]],
  tee2: [[TEE, O], ["M50 38c12-14 24 6 0 24-24-18-12-38 0-24Z", P, { stroke: W }]],
  tee3: [[TEE, P], ["M36 40h28v8H36ZM36 53h28v8H36ZM36 66h18v8H36Z", Y]],
  tee4: [[TEE, W], ["M37 62c2-18 8-22 14-22 8 0 12 8 12 22Z", L]],
  stole: [["M22 14c16-10 40-10 56 0l-6 24H28Z", P], ["M28 30h20v56H28ZM54 34h19v44H54Z", V], ["M28 72h20v6H28ZM54 64h19v6H54Z", Y], ["M31 86v8M38 86v8M45 86v8M57 78v8M64 78v8M70 78v8", "none"]],
  glove: [["M34 88V58L22 44c-5-8 5-13 10-6l5 7V18c0-8 10-8 10 0v18-24c0-8 10-8 10 0v24-20c0-8 10-8 10 0v24-12c0-7 9-7 9 0v34c0 14-8 16-8 26Z", O], ["M34 74h34v14H34Z", P]],
  belt: [["M6 34c20 8 68 8 88 0v10c-20 9-68 9-88 0Z", L], ["M24 38h52c10 0 8 38-6 42H30C16 76 14 38 24 38Z", O], ["M28 50h44", "none", { stroke: Y, strokeWidth: "5" }]],
  bucket: [["M30 40C30 2 70 2 70 40", "none", { strokeWidth: "7" }], ["M18 38h64l-7 48H25Z", V], ["M18 38h64l-2 12H20Z", Y]],
  cap: [["M16 58c0-48 62-48 62 0Z", V], ["M14 56c22-7 60-6 80 10-6 9-22 4-34 1-16-3-46 2-46-11Z", P], ["M47 22v34", "none"], ["M43 18h8v6h-8Z", Y]],
  chain: [["M22 44C22 2 78 2 78 44", "none", { stroke: O, strokeWidth: "8", strokeDasharray: "7 4" }], ["M14 42h72v42H14Z", P], ["M14 42h72L50 66Z", V], ["M45 60h10v10H45Z", Y]],
  towel: [["M10 30h80v42H10Z", Y], ["M10 30h12v42H10ZM78 30h12v42H78Z", P], ["M32 58l9-16 9 16 9-16 9 16", "none", { stroke: V, strokeWidth: "6" }]],
  pouch: [["M50 6c10 0 10 18 0 18s-10-18 0-18Z", "none", { strokeWidth: "6" }], ["M24 26h52v56c0 6-52 6-52 0Z", P], ["M24 26h52v12H24Z", Y], ["M66 38v16", "none", { strokeWidth: "5" }]],
  band: [["M50 24c54 0 54 54 0 54s-54-54 0-54Zm0 14c-32 0-32 26 0 26s32-26 0-26Z", V, { fillRule: "evenodd" }], ["M41 60h18v20H41Z", Y]],
  cat: [["M50 2v14", "none", { strokeWidth: "6" }], ["M24 20l14 9h24l14-9 2 27c10 24 0 43-28 43S12 71 22 47Z", L], ["M38 50v7M62 50v7", "none", { strokeWidth: "7" }], ["M45 63l5 5 5-5", "none"], ["M30 66h6v5h-6ZM64 66h6v5h-6Z", P, { stroke: "none" }]],
  cone: [["M50 2v12", "none", { strokeWidth: "6" }], ["M50 14 82 82c-8 10-56 10-64 0Z", W], ["M41 56v6M59 56v6", "none", { strokeWidth: "7" }], ["M43 70h14", "none"], ["M50 14l9 20H41Z", P]],
  tooth: [["M22 22c10-12 20 0 28 0s18-12 28 0c12 18-4 32-7 58-3 10-10 6-12-6-3-14-15-14-18 0-2 12-9 16-12 6C26 54 10 40 22 22Z", W], ["M39 38v6M61 38v6", "none", { strokeWidth: "7" }], ["M43 52c4 5 10 5 14 0", "none"]],
  gacha: [["M50 10c54 0 54 80 0 80s-54-80 0-80Z", Y], ["M11 50h78c-2 52-76 52-78 0Z", P], ["M11 50h78", "none", { strokeWidth: "6" }], ["M27 30c4-7 9-10 15-11", "none", { stroke: W, strokeWidth: "6" }]],
} satisfies Record<string, Shape[]>;

export type ArtKey = keyof typeof ART;

export function GoodsSticker({ art }: { art: ArtKey }) {
  return (
    <svg className="a" viewBox="0 0 100 100" stroke={O} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
      {(ART[art] as Shape[]).map(([d, fill, extra], i) => (
        <path key={i} d={d} fill={fill} {...extra} />
      ))}
    </svg>
  );
}

/** 韓国版（/mochico/kr）の配色。白いフチのついたステッカーにする */
const KR_COLOR: Record<string, string> = { [O]: "#17103a", [V]: "#2f4bff", [L]: "#8fb0ff", [Y]: "#c8ff2e", [P]: "#ff4fa3" };
const kr = (c: string) => KR_COLOR[c] ?? c;

/** 同じ絵を何十回も使うので、形はページに1回だけ書き、KrSticker から参照する */
export function KrStickerDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      <defs>
        {(Object.entries(ART) as [string, Shape[]][]).map(([key, shapes]) => (
          <g key={key} id={`kr-${key}`} strokeLinejoin="round" strokeLinecap="round">
            <g stroke={W} strokeWidth="18">
              {shapes.map(([d, fill], i) => <path key={i} d={d} fill={fill === "none" ? "none" : W} />)}
            </g>
            <g stroke={kr(O)} strokeWidth="4.5">
              {shapes.map(([d, fill, extra], i) => <path key={i} d={d} fill={kr(fill)} {...extra} {...(extra?.stroke ? { stroke: kr(extra.stroke) } : {})} />)}
            </g>
          </g>
        ))}
      </defs>
    </svg>
  );
}
