// Mochico のアイコン / OG 画像用に、ドット絵キャラクター（公式色: purple）を SVG で描く
//   ImageResponse（satori）は CSS 変数を解釈しないため、色を直接埋め込む。
import { BODY, EYES_OPEN, rowRuns } from "@/components/mochico/sprite";
import { MASCOT_PALETTES } from "@/components/mochico/palette";

const P = MASCOT_PALETTES.purple;
const COLOR: Record<string, string> = { O: P.outline, B: P.base, H: P.highlight, S: P.shadow, C: P.cheek, E: P.eye, W: P.spark };
const RUNS = rowRuns(BODY);

/** halo: 濃い背景でも形が分かるように、1マス分の白いふちを付ける */
export function MascotSvg({ size, halo = false }: { size: number; halo?: boolean }) {
  return (
    <svg width={size} height={halo ? (size * 19) / 20 : (size * 17) / 18} viewBox={halo ? "-1 -1 20 19" : "0 0 18 17"} style={{ shapeRendering: "crispEdges" } as never}>
      {halo && RUNS.map((r, i) => <rect key={`h${i}`} x={r.x - 1} y={r.y - 1} width={r.w + 2} height={3} fill="#ffffff" />)}
      {RUNS.map((r, i) => (
        <rect key={i} x={r.x} y={r.y} width={r.w + 0.02} height={1.06} fill={COLOR[r.c]} />
      ))}
      {EYES_OPEN.map(([x, y, c], i) => (
        <rect key={`e${i}`} x={x} y={y} width={1.02} height={1.06} fill={COLOR[c]} />
      ))}
    </svg>
  );
}

/** 正方形アイコン（背景にキャラクター。bg を渡すとページの色に合わせ、白いふちを付ける） */
export function MochicoIcon({ size, rounded = false, padding = 0.18, bg }: { size: number; rounded?: boolean; padding?: number; bg?: readonly [string, string] }) {
  const inner = Math.round(size * (1 - padding * 2));
  return (
    <div
      style={{
        width: size,
        height: size,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: bg ? `linear-gradient(160deg, ${bg[0]} 0%, ${bg[1]} 100%)` : "linear-gradient(160deg, #f4efff 0%, #e4d9ff 100%)",
        borderRadius: rounded ? Math.round(size * 0.22) : 0,
      }}
    >
      <MascotSvg size={inner} halo={!!bg} />
    </div>
  );
}
