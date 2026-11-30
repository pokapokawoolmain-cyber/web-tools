// ============================================================
// LP 用のデモグッズ（完全オリジナルの SVG）。実在のアーティスト・キャラクター画像は使わない。
//   素材感: 缶バッジ=金属の縁と光沢 / アクスタ=透明板と縁の反射 / トレカ=紙の地とホロ箔
//           ペンライト=発光 / タオル=織りの縞 / アクキー=金具と透明板
//   中の柄は Mochico のドット絵（sprite.ts と同じ形・輪郭はぼかさない）
//   どれも viewBox 0 0 100 100・背景は透明。浮遊中のグッズとカード内のグッズは同じ絵を使う。
// ============================================================
import { BODY, EYES_OPEN, rowRuns } from "../../sprite";
import { MASCOT_PALETTES, type MascotColor } from "../../palette";

export type GoodsArtKind = "badge" | "stand" | "light" | "card" | "towel" | "key";

const RUNS = rowRuns(BODY);

/** ドット絵のマスコットを SVG の中に描く（x, y: 左上 / size: 横幅） */
function Pixel({ x, y, size, color = "purple" }: { x: number; y: number; size: number; color?: MascotColor }) {
  const p = MASCOT_PALETTES[color];
  const map: Record<string, string> = { O: p.outline, B: p.base, H: p.highlight, S: p.shadow, C: p.cheek, E: p.eye, W: p.spark };
  return (
    <svg x={x} y={y} width={size} height={(size * 17) / 18} viewBox="0 0 18 17" shapeRendering="crispEdges">
      {RUNS.map((r, i) => (
        <rect key={i} x={r.x} y={r.y} width={r.w} height={1} fill={map[r.c]} />
      ))}
      {EYES_OPEN.map(([ex, ey, c], i) => (
        <rect key={`e${i}`} x={ex} y={ey} width={1} height={1} fill={map[c]} />
      ))}
    </svg>
  );
}

function Badge({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${id}-rim`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f4f2fb" />
          <stop offset="0.45" stopColor="#b9b3cc" />
          <stop offset="0.55" stopColor="#ffffff" />
          <stop offset="1" stopColor="#8d86a6" />
        </linearGradient>
        <radialGradient id={`${id}-face`} cx="0.38" cy="0.32" r="0.8">
          <stop offset="0" stopColor="#fff6fb" />
          <stop offset="0.55" stopColor="#ffd3ea" />
          <stop offset="1" stopColor="#f59bc9" />
        </radialGradient>
        <linearGradient id={`${id}-gloss`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.95" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <circle cx="50" cy="52" r="41" fill="#2a1260" opacity="0.14" />
      <circle cx="50" cy="50" r="41" fill={`url(#${id}-rim)`} />
      <circle cx="50" cy="50" r="37" fill={`url(#${id}-face)`} />
      {/* 放射状のオリジナル柄 */}
      <g opacity="0.35" stroke="#fff" strokeWidth="3">
        {Array.from({ length: 12 }, (_, i) => {
          const a = (i * Math.PI) / 6;
          const r = (v: number) => Math.round(v * 100) / 100; // サーバーとブラウザで小数の末尾がずれないように丸める
          return <line key={i} x1={r(50 + Math.cos(a) * 22)} y1={r(50 + Math.sin(a) * 22)} x2={r(50 + Math.cos(a) * 35)} y2={r(50 + Math.sin(a) * 35)} />;
        })}
      </g>
      <Pixel x={31} y={30} size={38} color="purple" />
      {/* 光沢（左上の反射と、右下の映り込み） */}
      <path d="M22 40 A30 30 0 0 1 58 16 A34 22 0 0 0 22 40 Z" fill={`url(#${id}-gloss)`} />
      <ellipse cx="35" cy="27" rx="13" ry="6" transform="rotate(-32 35 27)" fill="#fff" opacity="0.55" />
      <path d="M70 78 A34 34 0 0 0 84 58" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" fill="none" opacity="0.7" />
    </svg>
  );
}

function Stand({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${id}-acr`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.75" />
          <stop offset="0.5" stopColor="#e9e2ff" stopOpacity="0.35" />
          <stop offset="1" stopColor="#c9f0ff" stopOpacity="0.55" />
        </linearGradient>
        <linearGradient id={`${id}-edge`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#b6a6ef" />
        </linearGradient>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#bfe9ff" />
          <stop offset="1" stopColor="#d9ccff" />
        </linearGradient>
        <clipPath id={`${id}-clip`}>
          <rect x="24" y="8" width="52" height="68" rx="12" />
        </clipPath>
      </defs>
      {/* 台座（透明アクリル） */}
      <ellipse cx="50" cy="88" rx="30" ry="7" fill="#2a1260" opacity="0.12" />
      <path d="M22 82 Q50 74 78 82 L78 86 Q50 94 22 86 Z" fill={`url(#${id}-acr)`} stroke={`url(#${id}-edge)`} strokeWidth="1.4" />
      <rect x="44" y="74" width="12" height="9" fill="#ffffff" opacity="0.7" />
      {/* 板：背景柄 → キャラクター → 透明感 */}
      <g clipPath={`url(#${id}-clip)`}>
        <rect x="24" y="8" width="52" height="68" fill={`url(#${id}-bg)`} />
        <g fill="#fff" opacity="0.65">
          <circle cx="34" cy="20" r="2" />
          <circle cx="66" cy="28" r="1.6" />
          <circle cx="40" cy="64" r="1.4" />
          <path d="M64 58 l2 4 4 2 -4 2 -2 4 -2 -4 -4 -2 4 -2 z" />
        </g>
        <Pixel x={27} y={26} size={46} color="purple" />
        <path d="M24 8 L52 8 L24 52 Z" fill="#fff" opacity="0.28" />
      </g>
      <rect x="24" y="8" width="52" height="68" rx="12" fill={`url(#${id}-acr)`} opacity="0.4" stroke={`url(#${id}-edge)`} strokeWidth="2.2" />
      <path d="M30 14 Q28 30 30 46" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" fill="none" opacity="0.9" />
    </svg>
  );
}

function Light({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${id}-tube`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#c4a8ff" />
          <stop offset="0.35" stopColor="#ffffff" />
          <stop offset="0.6" stopColor="#d9c8ff" />
          <stop offset="1" stopColor="#8f63ff" />
        </linearGradient>
        <radialGradient id={`${id}-glow`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#b997ff" stopOpacity="0.75" />
          <stop offset="1" stopColor="#b997ff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-grip`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#3a2f55" />
          <stop offset="0.4" stopColor="#6f6390" />
          <stop offset="1" stopColor="#231b38" />
        </linearGradient>
      </defs>
      <g transform="rotate(-18 50 50)">
        <ellipse cx="50" cy="32" rx="26" ry="36" fill={`url(#${id}-glow)`} />
        <rect x="41" y="4" width="18" height="56" rx="9" fill={`url(#${id}-tube)`} />
        <rect x="45" y="9" width="3.4" height="44" rx="1.7" fill="#fff" opacity="0.85" />
        <Pixel x={43} y={22} size={14} color="white" />
        <rect x="39" y="58" width="22" height="6" rx="2" fill="#d8d3e8" />
        <rect x="40" y="63" width="20" height="32" rx="6" fill={`url(#${id}-grip)`} />
        <g stroke="#9a8fbd" strokeWidth="1.2" opacity="0.6">
          <line x1="42" y1="70" x2="58" y2="70" />
          <line x1="42" y1="75" x2="58" y2="75" />
          <line x1="42" y1="80" x2="58" y2="80" />
        </g>
        <circle cx="50" cy="88" r="2.6" fill="#ff8ec7" />
      </g>
    </svg>
  );
}

function Card({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      <defs>
        <pattern id={`${id}-paper`} width="4" height="4" patternUnits="userSpaceOnUse">
          <rect width="4" height="4" fill="#fffdf8" />
          <circle cx="1" cy="1" r="0.45" fill="#e9e2d4" />
          <circle cx="3" cy="3" r="0.35" fill="#efe9dd" />
        </pattern>
        <linearGradient id={`${id}-art`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8b5cf6" />
          <stop offset="1" stopColor="#2a1260" />
        </linearGradient>
        <linearGradient id={`${id}-holo`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ff9ad5" stopOpacity="0" />
          <stop offset="0.3" stopColor="#ffd6f0" stopOpacity="0.55" />
          <stop offset="0.45" stopColor="#c7f0ff" stopOpacity="0.65" />
          <stop offset="0.6" stopColor="#fff7b3" stopOpacity="0.5" />
          <stop offset="0.8" stopColor="#c9b8ff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g transform="rotate(6 50 50)">
        <rect x="22" y="7" width="58" height="84" rx="4" fill="#2a1260" opacity="0.14" transform="translate(1.5 2)" />
        <rect x="22" y="7" width="58" height="84" rx="4" fill={`url(#${id}-paper)`} stroke="#e2dccd" strokeWidth="0.8" />
        <rect x="27" y="12" width="48" height="56" rx="2" fill={`url(#${id}-art)`} />
        <g fill="#fff" opacity="0.5">
          <rect x="31" y="16" width="2" height="2" />
          <rect x="68" y="22" width="2" height="2" />
          <rect x="35" y="58" width="2" height="2" />
          <rect x="66" y="60" width="1.5" height="1.5" />
        </g>
        <Pixel x={33} y={25} size={36} color="pink" />
        <rect x="27" y="12" width="48" height="56" rx="2" fill={`url(#${id}-holo)`} />
        <rect x="27" y="72" width="34" height="4" rx="1" fill="#2a1260" />
        <rect x="27" y="79" width="22" height="2.6" rx="1" fill="#b8b1c9" />
        <text x="75" y="85" textAnchor="end" fontSize="6.5" fontWeight="800" fill="#7c4dff" fontFamily="system-ui, sans-serif">
          07
        </text>
      </g>
    </svg>
  );
}

function Towel({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      <defs>
        <pattern id={`${id}-weave`} width="3" height="3" patternUnits="userSpaceOnUse">
          <rect width="3" height="3" fill="#7c4dff" />
          <rect width="1.5" height="1.5" fill="#8b5cf6" />
          <rect x="1.5" y="1.5" width="1.5" height="1.5" fill="#6d3cf0" />
        </pattern>
        <linearGradient id={`${id}-shade`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.18" />
          <stop offset="1" stopColor="#1b0b4a" stopOpacity="0.25" />
        </linearGradient>
      </defs>
      <g transform="rotate(-12 50 50)">
        <rect x="6" y="34" width="88" height="34" rx="3" fill="#2a1260" opacity="0.14" transform="translate(1.5 2.5)" />
        <rect x="6" y="34" width="88" height="34" rx="3" fill={`url(#${id}-weave)`} />
        <rect x="6" y="38" width="88" height="3" fill="#ffd3ea" />
        <rect x="6" y="61" width="88" height="3" fill="#ffd3ea" />
        <text x="54" y="56.5" textAnchor="middle" fontSize="11" fontWeight="900" letterSpacing="1.2" fill="#fffdf8" fontFamily="system-ui, sans-serif">
          MOCHICO
        </text>
        <Pixel x={10} y={43} size={14} color="white" />
        <rect x="6" y="34" width="88" height="34" rx="3" fill={`url(#${id}-shade)`} />
        {/* 両端のフリンジ */}
        <g stroke="#b9a2ff" strokeWidth="1.1" strokeLinecap="round">
          {Array.from({ length: 9 }, (_, i) => (
            <line key={`l${i}`} x1="6" y1={36 + i * 3.8} x2="1.5" y2={36.5 + i * 3.8} />
          ))}
          {Array.from({ length: 9 }, (_, i) => (
            <line key={`r${i}`} x1="94" y1={36 + i * 3.8} x2="98.5" y2={36.5 + i * 3.8} />
          ))}
        </g>
      </g>
    </svg>
  );
}

function Key({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${id}-metal`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff4cf" />
          <stop offset="0.5" stopColor="#d6a93c" />
          <stop offset="1" stopColor="#fff0b8" />
        </linearGradient>
        <linearGradient id={`${id}-acr`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.85" />
          <stop offset="1" stopColor="#c9f0ff" stopOpacity="0.5" />
        </linearGradient>
      </defs>
      <circle cx="50" cy="13" r="9" fill="none" stroke={`url(#${id}-metal)`} strokeWidth="3.2" />
      <g fill="none" stroke={`url(#${id}-metal)`} strokeWidth="2.2">
        <ellipse cx="50" cy="25.5" rx="2.4" ry="3.6" />
        <ellipse cx="50" cy="31.5" rx="3.6" ry="2.4" />
      </g>
      <circle cx="50" cy="36" r="2.2" fill={`url(#${id}-metal)`} />
      {/* 星形の透明アクリル */}
      <path
        d="M50 36 L59 54 L79 57 L64 70 L68 90 L50 80 L32 90 L36 70 L21 57 L41 54 Z"
        fill="#cdbaff"
        stroke="#ffffff"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <Pixel x={36} y={52} size={28} color="cyan" />
      <path d="M50 36 L59 54 L79 57 L64 70 L68 90 L50 80 L32 90 L36 70 L21 57 L41 54 Z" fill={`url(#${id}-acr)`} opacity="0.45" />
      <path d="M41 56 L35 59" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity="0.9" />
    </svg>
  );
}

const ARTS: Record<GoodsArtKind, (p: { id: string }) => React.ReactElement> = {
  badge: Badge,
  stand: Stand,
  light: Light,
  card: Card,
  towel: Towel,
  key: Key,
};

/** id は同じページ内で一意にする（グラデーション等の参照先がぶつからないように） */
export function GoodsArt({ kind, id }: { kind: GoodsArtKind; id: string }) {
  const A = ARTS[kind];
  return <A id={id} />;
}
