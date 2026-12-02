// ============================================================
// ドット絵風オフィスの絵（SVG）
// Muse版「AI社員の小さなオフィス」の家具・色・配置をそのまま使い、
// 社員の数（1〜6人）に合わせてデスクを並べ直す。
// 社員の見た目（髪型・モニター）は見本の7人分を look 番号で使い回す。
// ============================================================
import type { ReactNode } from "react";
import { COLORS, type Member, type Phase, type StatusKey } from "@/lib/ai-office/office";

export const VIEW_W = 960;
const ROW_HEAD_Y = [230, 466];

export type Desk = { member: Member; cx: number; headY: number; status: StatusKey };

/** デスクの置き場所。3人までは1列、4人以上は2列。1列のときは下のラウンジを詰める */
export function deskLayout(members: Member[]) {
  const centers = (k: number) => (k === 1 ? [480] : k === 2 ? [346, 614] : [212, 480, 748]);
  const row1 = members.slice(0, 3);
  const row2 = members.slice(3, 6);
  const desks = [
    ...row1.map((m, i) => ({ member: m, cx: centers(row1.length)[i], headY: ROW_HEAD_Y[0] })),
    ...row2.map((m, i) => ({ member: m, cx: centers(row2.length)[i], headY: ROW_HEAD_Y[1] })),
  ];
  const twoRows = row2.length > 0;
  return { desks, height: twoRows ? 940 : 700, loungeY: twoRows ? 300 : 60 };
}

const SKY: Record<Phase, [string, string]> = {
  morning: ["#8fd4ff", "#eafaff"],
  day: ["#aee3ff", "#e8f7ff"],
  evening: ["#ff9d5c", "#ffd9a0"],
  night: ["#2c4470", "#54689a"],
  latenight: ["#16233f", "#2c3a5e"],
};

/** 全角を1、半角を0.55として長さを測り、収まる大きさにする（収まらなければ末尾を省略） */
function fitText(text: string, maxUnits: number, base: number, min = 9): { text: string; size: number } {
  const units = (s: string) => [...s].reduce((a, c) => a + (/[ -~]/.test(c) ? 0.55 : 1), 0);
  const u = units(text);
  if (u <= maxUnits) return { text, size: base };
  const size = Math.max(min, (base * maxUnits) / u);
  if (u * (size / base) <= maxUnits * 1.001) return { text, size };
  const chars = [...text];
  let out = "";
  for (const c of chars) {
    if (units(out + c + "…") * (size / base) > maxUnits) break;
    out += c;
  }
  return { text: `${out}…`, size };
}

// ------------------------------------------------------------
// 社員（頭の中心を原点にした座標で描く）
// ------------------------------------------------------------
const SKIN = ["#ffd9b3", "#ffe0bd", "#ffd9b3", "#ffd9b3", "#ffe0bd", "#ffdfc4", "#ffd0a8"];
const HAIR = ["#4a3728", "#2e2a26", "#7c4a21", "#43302a", "#26221f", "#5a3d2b", "#2e2a26"];
const BOB = ["bob2", "bob", "bob3", "bob", "bob2", "bob3", "bob"];

function HairBack({ look }: { look: number }) {
  if (look === 5) return <rect x={-26} y={-6} width={52} height={64} rx={16} fill={HAIR[5]} />;
  return null;
}

function HairFront({ look }: { look: number }) {
  const c = HAIR[look];
  switch (look) {
    case 0:
      return (
        <>
          <path d="M-24 -2 a24 24 0 0 1 48 0 l0 -4 a24 16 0 0 0 -48 0z" fill={c} />
          <path d="M-24 -6 a24 24 0 0 1 48 0 q-12 -10 -24 -4 q-12 -6 -24 4z" fill="#5d4632" />
        </>
      );
    case 1:
      return (
        <>
          <path d="M-24 -4 a24 24 0 0 1 48 0 l-2 -10 a24 15 0 0 0 -44 2z" fill={c} />
          <path d="M-24 -6 q4 -16 24 -16 q20 0 24 16 q-10 -6 -16 -12 q-14 6 -32 12z" fill="#3a352f" />
        </>
      );
    case 2:
      return (
        <>
          <path d="M-24 0 a24 24 0 0 1 48 0 l0 10 q-6 -14 -8 -24 q-16 8 -32 2 q-4 8 -8 12z" fill={c} />
          <circle cx={-18} cy={-18} r={7} fill={c} />
          <circle cx={18} cy={-18} r={7} fill={c} />
          <circle cx={0} cy={-26} r={5} fill="#e4572e" />
        </>
      );
    case 3:
      return (
        <>
          <path d="M-23 -2 a23 23 0 0 1 46 0 l0 -4 a23 15 0 0 0 -46 0z" fill={c} />
          <path d="M-10 -21 q9 -9 17 -1 q-7 1 -9 6 q-4 -3 -8 -5z" fill={c} />
          <path d="M-16 -7 l11 2 M16 -7 l-11 2" stroke={c} strokeWidth={2.2} strokeLinecap="round" />
        </>
      );
    case 4:
      return <path d="M-23 -2 a23 23 0 0 1 46 0 l0 -6 a23 14 0 0 0 -46 1z" fill={c} />;
    case 5:
      return (
        <>
          <path d="M-23 0 a23 23 0 0 1 46 0 q-1 -13 -9 -17 q-13 5 -23 3 q-11 2 -14 14z" fill={c} />
          <rect x={-24} y={-6} width={7} height={27} rx={3.5} fill={c} />
          <rect x={17} y={-6} width={7} height={27} rx={3.5} fill={c} />
          <circle cx={19} cy={-19} r={4} fill="#e9c46a" />
        </>
      );
    default:
      return (
        <>
          <path d="M-23 -2 a23 23 0 0 1 46 0 l0 -4 a23 15 0 0 0 -46 0z" fill={c} />
          <rect x={-25} y={-10} width={8} height={30} rx={4} fill={c} />
          <rect x={17} y={-10} width={8} height={30} rx={4} fill={c} />
          <path d="M-21 -5 a21 21 0 0 1 42 0" stroke="#33302a" strokeWidth={3.5} fill="none" />
          <rect x={-26} y={-6} width={7} height={12} rx={3} fill="#33302a" />
          <path d="M-22 6 q1 11 13 11" stroke="#33302a" strokeWidth={2.5} fill="none" />
          <circle cx={-7} cy={17} r={2.6} fill="#33302a" />
        </>
      );
  }
}

function Character({ look, shirt, typing }: { look: number; shirt: string; typing: boolean }) {
  const arm = typing ? "typearm" : undefined;
  return (
    <g className={BOB[look]}>
      <HairBack look={look} />
      <rect x={-22} y={22} width={44} height={40} rx={11} fill={shirt} />
      {look === 4 && (
        <>
          <path d="M-8 22 h16 l-8 11z" fill="#fff" />
          <path d="M0 33 l-3.5 6 3.5 11 3.5 -11z" fill="#c0392b" />
        </>
      )}
      {look === 6 && <path d="M-8 22 h16 l-8 10z" fill="#fff" />}
      {look === 3 && <circle cx={0} cy={37} r={5} fill="#fff" opacity={0.9} />}
      <circle cx={0} cy={0} r={23} fill={SKIN[look]} />
      <HairFront look={look} />
      {look === 4 ? (
        <>
          <circle cx={-9} cy={2} r={2.2} fill="#33302a" />
          <circle cx={9} cy={2} r={2.2} fill="#33302a" />
          <g fill="rgba(255,255,255,.14)" stroke="#33302a" strokeWidth={2}>
            <circle cx={-9} cy={2} r={7.5} />
            <circle cx={9} cy={2} r={7.5} />
          </g>
          <path d="M-1.5 2 h3 M-16.5 0 l-5 -2 M16.5 0 l5 -2" stroke="#33302a" strokeWidth={2} />
          <path d="M-5 13 h10" stroke="#33302a" strokeWidth={2.4} strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx={-9} cy={2} r={2.8} fill="#33302a" />
          <circle cx={9} cy={2} r={2.8} fill="#33302a" />
          <path d="M-6 11 q6 4 12 0" stroke="#33302a" strokeWidth={2.4} fill="none" strokeLinecap="round" />
        </>
      )}
      <circle cx={-18} cy={9} r={4} fill="#ffb3a0" opacity={look === 4 ? 0.55 : 0.8} />
      <circle cx={18} cy={9} r={4} fill="#ffb3a0" opacity={look === 4 ? 0.55 : 0.8} />
      <rect x={-28} y={30} width={13} height={20} rx={6.5} fill={shirt} className={arm} />
      <rect x={15} y={30} width={13} height={20} rx={6.5} fill={shirt} className={look % 2 === 0 ? undefined : arm} />
    </g>
  );
}

/** モニター（左上を原点に 70×48。画面は内側 60×38） */
function Monitor({ look }: { look: number }) {
  const screens: ReactNode[] = [
    <>
      <rect x={5} y={5} width={60} height={38} fill="#12291e" />
      <path d="M9 34 L23 25 L34 29 L46 17 L60 11" stroke="#4ade80" strokeWidth={2.6} fill="none" />
      <g fill="#4ade80" opacity={0.85}>
        <rect x={9} y={37} width={7} height={4} />
        <rect x={21} y={34} width={7} height={7} />
        <rect x={33} y={31} width={7} height={10} />
        <rect x={45} y={27} width={7} height={14} />
      </g>
      <circle cx={60} cy={9} r={2.2} fill="#4ade80" className="blinkdot" />
    </>,
    <>
      <rect x={5} y={5} width={60} height={38} fill="#101623" />
      <g fontFamily="monospace" fontSize={7}>
        <text x={9} y={15} fill="#c792ea">
          const<tspan fill="#82aaff"> goal</tspan>
        </text>
        <text x={9} y={24} fill="#89ddff">= build(lp)</text>
        <text x={9} y={33} fill="#c3e88d">if (ok)</text>
        <text x={9} y={41} fill="#ffcb6b">
          {"  ship();"}
        </text>
      </g>
    </>,
    <>
      <rect x={5} y={5} width={60} height={38} fill="#fff5ef" />
      <text x={9} y={15} fontSize={7.5} fontWeight={800} fill="#b23c17">
        閲覧 1万回
      </text>
      <path d="M9 36 L21 30 L30 33 L42 22 L54 18 L62 15" stroke="#e4572e" strokeWidth={2.6} fill="none" />
      <path d="M56 30 c-2.5 -4 -9 -1.6 -9 2.4 c0 4 5 6.4 9 9.6 c4 -3.2 9 -5.6 9 -9.6 c0 -4 -6.5 -6.4 -9 -2.4z" fill="#e4572e" />
    </>,
    <>
      <rect x={5} y={5} width={60} height={38} fill="#fff8ec" />
      <rect x={10} y={10} width={6} height={6} fill="#2f9e63" />
      <rect x={20} y={11} width={34} height={4} rx={2} fill="#ddd2bd" />
      <rect x={10} y={21} width={6} height={6} fill="#2f9e63" />
      <rect x={20} y={22} width={28} height={4} rx={2} fill="#ddd2bd" />
      <rect x={10} y={32} width={6} height={6} fill="#d98a12" />
      <rect x={20} y={33} width={31} height={4} rx={2} fill="#ddd2bd" />
    </>,
    <>
      <rect x={5} y={5} width={60} height={38} fill="#f4f6fb" />
      <path d="M35 9 l12 4 v8 c0 8 -5 12 -12 15 c-7 -3 -12 -7 -12 -15 v-8z" fill="#3d7bc4" />
      <path d="M29.5 21 l4 4 7.5 -8" stroke="#fff" strokeWidth={2.5} fill="none" strokeLinecap="round" />
    </>,
    <>
      <rect x={5} y={5} width={60} height={38} fill="#eefaf5" />
      <rect x={11} y={29} width={8} height={9} fill="#2a9d8f" />
      <rect x={23} y={23} width={8} height={15} fill="#3d7bc4" />
      <rect x={35} y={26} width={8} height={12} fill="#e9c46a" />
      <circle cx={51} cy={18} r={8} fill="rgba(255,255,255,.35)" stroke="#e4572e" strokeWidth={3} />
      <path d="M57 24 l7 7" stroke="#e4572e" strokeWidth={3} strokeLinecap="round" />
    </>,
    <>
      <rect x={5} y={5} width={60} height={38} fill="#fff5f7" />
      <text x={11} y={19} fontSize={12} fontWeight={800} fill="#c94f7c">
        ¥
      </text>
      <path d="M10 35 L23 27 L33 31 L47 17 L61 13" stroke="#c94f7c" strokeWidth={2.6} fill="none" />
    </>,
  ];
  const dark = look === 0 || look === 1;
  return (
    <g>
      <rect x={0} y={0} width={70} height={48} rx={5} fill={dark ? "#23262d" : "#2b2f36"} />
      {screens[look % screens.length]}
      <rect x={30} y={48} width={10} height={10} fill="#2b2f36" />
    </g>
  );
}

function DeskUnit({ desk, dozing }: { desk: Desk; dozing: boolean }) {
  const { member, cx, headY, status } = desk;
  const c = COLORS[member.color];
  const look = member.look % 7;
  const monitorLeft = look % 2 === 0;
  return (
    <g transform={`translate(${cx} ${headY})`}>
      <ellipse cx={0} cy={114} rx={82} ry={11} fill="#000" opacity={0.14} />
      <rect x={-34} y={8} width={68} height={62} rx={14} fill={c.chair} />
      <rect x={-26} y={16} width={52} height={40} rx={10} fill={c.chairIn} />
      {!dozing && <Character look={look} shirt={c.shirt} typing={status === "working"} />}
      <rect x={-100} y={58} width={200} height={14} rx={4} fill="#8a5a33" />
      <rect x={-92} y={72} width={12} height={40} fill="#744a29" />
      <rect x={80} y={72} width={12} height={40} fill="#744a29" />
      <rect x={-100} y={58} width={200} height={5} fill="#a06c3c" />
      <g transform={`translate(${monitorLeft ? -96 : 26} 0)`}>
        <Monitor look={look} />
      </g>
      {/* マグカップ（モニターと反対側） */}
      <g transform={`translate(${monitorLeft ? 62 : -78} 0)`}>
        <rect x={0} y={44} width={14} height={15} rx={3} fill={c.shirt} />
        <path d="M14 48 q8 3 0 8" stroke={c.shirt} strokeWidth={3} fill="none" />
        <path className="steam" d="M4 38 q3 -5 0 -9 M10 38 q3 -5 0 -9" stroke="#fff" strokeWidth={2} fill="none" opacity={0.7} />
      </g>
      <rect x={monitorLeft ? 30 : -58} y={48} width={28} height={9} rx={2} fill="#fff" transform={`rotate(-4 ${monitorLeft ? 44 : -44} 52)`} />
      {status === "off" && !dozing && (
        <text x={0} y={-36} textAnchor="middle" fontSize={11} fontWeight={800} fill="#8a8578">
          おやすみ
        </text>
      )}
    </g>
  );
}

export function OfficeScene({
  desks,
  height,
  loungeY,
  phase,
  company,
  goal,
  dozer,
  clock,
  label,
}: {
  desks: Desk[];
  height: number;
  loungeY: number;
  phase: Phase;
  company: string;
  goal: { title: string; progress: number; memo: string };
  /** ソファでうたた寝する社員（深夜・夜） */
  dozer: Member | null;
  clock: { h: number; m: number; s: number } | null;
  label: string;
}) {
  const dark = phase === "night" || phase === "latenight";
  const lampsOn = dark || phase === "evening";
  const sky = SKY[phase];
  const floorRows: number[] = [];
  for (let y = 210; y < height; y += 58) floorRows.push(y);
  const goalText = fitText(goal.title || "目標を設定しよう", 9.6, 16);
  const companyText = fitText(company || "わたしの会社", 13, 11);
  const memoText = fitText(goal.memo, 15.5, 10, 8.5);
  const progress = Math.min(100, Math.max(0, goal.progress));
  const dozeColor = dozer ? COLORS[dozer.color].shirt : "#c2502a";
  const dozeHair = dozer ? HAIR[dozer.look % 7] : HAIR[2];

  return (
    <svg viewBox={`0 0 ${VIEW_W} ${height}`} role="img" aria-label={label}>
      <defs>
        <linearGradient id="aio-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={sky[0]} />
          <stop offset="1" stopColor={sky[1]} />
        </linearGradient>
        <linearGradient id="aio-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c98d54" />
          <stop offset="1" stopColor="#b57a41" />
        </linearGradient>
        <radialGradient id="aio-lamp" cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#ffd98a" stopOpacity=".34" />
          <stop offset=".55" stopColor="#ffd98a" stopOpacity=".12" />
          <stop offset="1" stopColor="#ffd98a" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* 壁と床 */}
      <rect x={0} y={0} width={960} height={150} fill="#f6ead2" />
      <rect x={0} y={142} width={960} height={10} fill="#d9c096" />
      <rect x={0} y={0} width={960} height={14} fill="#e8d5ae" />
      <rect x={0} y={152} width={960} height={height - 152} fill="url(#aio-floor)" />
      <g stroke="#a06a35" strokeWidth={2} opacity={0.55}>
        <path d={floorRows.map((y) => `M0 ${y} H960`).join(" ")} />
        <path
          d={[152, ...floorRows]
            .map((y, i) => {
              const xs = i % 2 === 0 ? [140, 420, 700] : [260, 560, 840];
              const next = Math.min(y + 58, height);
              return xs.map((x) => `M${x} ${y} V${next}`).join(" ");
            })
            .join(" ")}
        />
      </g>

      {/* 窓 */}
      <g>
        <rect x={36} y={26} width={150} height={104} rx={6} fill="#7a5a34" />
        <rect x={44} y={34} width={134} height={88} fill="url(#aio-sky)" />
        <rect x={626} y={26} width={150} height={104} rx={6} fill="#7a5a34" />
        <rect x={634} y={34} width={134} height={88} fill="url(#aio-sky)" />
        <g stroke="#7a5a34" strokeWidth={5}>
          <path d="M111 34 V122 M44 78 H178 M693 34 V122 M634 78 H768" />
        </g>
        <g opacity={phase === "morning" || phase === "day" ? 1 : 0}>
          <circle cx={140} cy={58} r={13} fill="#ffd94d" />
          <circle cx={140} cy={58} r={19} fill="#ffd94d" opacity={0.3} />
        </g>
        <g fill="#ffffff" opacity={dark ? 0 : 0.9}>
          <ellipse cx={70} cy={56} rx={17} ry={8} />
          <ellipse cx={86} cy={50} rx={13} ry={7} />
          <ellipse cx={700} cy={98} rx={18} ry={8} />
          <ellipse cx={718} cy={92} rx={12} ry={6} />
        </g>
        <g opacity={dark ? 1 : 0}>
          <circle cx={716} cy={58} r={12} fill="#f4f1de" />
          <circle cx={710} cy={54} r={10} fill="#b9c8e8" />
          <g fill="#fff">
            <circle cx={656} cy={48} r={2} />
            <circle cx={676} cy={66} r={1.6} />
            <circle cx={742} cy={44} r={1.8} />
            <circle cx={66} cy={52} r={1.8} />
            <circle cx={92} cy={70} r={1.5} />
            <circle cx={150} cy={46} r={2} />
          </g>
        </g>
        <g opacity={phase === "evening" ? 1 : 0}>
          <rect x={44} y={34} width={134} height={88} fill="#ff9d5c" opacity={0.55} />
          <rect x={634} y={34} width={134} height={88} fill="#ff9d5c" opacity={0.55} />
          <circle cx={700} cy={104} r={14} fill="#ff7b3c" />
        </g>
      </g>

      {/* ホワイトボード（会社名・今月の目標・進み具合） */}
      <g>
        <rect x={392} y={20} width={196} height={118} rx={8} fill="#8a8f98" />
        <rect x={398} y={26} width={184} height={106} rx={5} fill="#ffffff" />
        <text x={490} y={42} textAnchor="middle" className="f-maru" fontWeight={800} fontSize={companyText.size} fill="#6f6a5e">
          {companyText.text}
        </text>
        <text x={490} y={60} textAnchor="middle" className="f-maru" fontWeight={900} fontSize={13} fill="#33302a">
          今月の目標
        </text>
        <text x={490} y={82} textAnchor="middle" className="f-maru" fontWeight={900} fontSize={goalText.size} fill="#e4572e">
          {goalText.text}
        </text>
        <rect x={416} y={91} width={124} height={10} rx={5} fill="#efede6" stroke="#d6cdbb" />
        <rect x={416} y={91} width={(124 * progress) / 100} height={10} rx={5} fill="#e4572e" />
        <text x={566} y={100} textAnchor="end" fontSize={10} fontWeight={800} fill="#33302a">
          {progress}%
        </text>
        {memoText.text && (
          <text x={490} y={119} textAnchor="middle" fontSize={memoText.size} fontWeight={700} fill="#6f6a5e">
            {memoText.text}
          </text>
        )}
        <rect x={540} y={124} width={16} height={5} rx={2} fill="#e4572e" />
        <rect x={420} y={124} width={16} height={5} rx={2} fill="#3d7bc4" />
      </g>

      {/* 壁掛け時計 */}
      <g>
        <circle cx={830} cy={72} r={34} fill="#fffdf6" stroke="#7a5a34" strokeWidth={6} />
        <g stroke="#9a8a6a" strokeWidth={2}>
          <path d="M830 44 V50 M830 94 V100 M802 72 H808 M852 72 H858" />
        </g>
        {clock && (
          <>
            <line x1={830} y1={72} x2={830} y2={56} stroke="#33302a" strokeWidth={5} strokeLinecap="round" transform={`rotate(${((clock.h % 12) + clock.m / 60) * 30} 830 72)`} />
            <line x1={830} y1={72} x2={830} y2={48} stroke="#33302a" strokeWidth={3.5} strokeLinecap="round" transform={`rotate(${(clock.m + clock.s / 60) * 6} 830 72)`} />
            <line x1={830} y1={78} x2={830} y2={46} stroke="#e4572e" strokeWidth={2} strokeLinecap="round" transform={`rotate(${clock.s * 6} 830 72)`} />
          </>
        )}
        <circle cx={830} cy={72} r={4} fill="#e4572e" />
      </g>

      {/* ポスター */}
      <g transform="rotate(-2 232 70)">
        <rect x={204} y={34} width={58} height={72} rx={4} fill="#2a9d8f" />
        <text x={233} y={66} textAnchor="middle" className="f-dot" fontSize={18} fill="#fff">
          AI
        </text>
        <text x={233} y={86} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="#dff5f0">
          チームで
        </text>
        <text x={233} y={99} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="#dff5f0">
          がんばる！
        </text>
      </g>

      {/* 本棚 */}
      <g>
        <rect x={18} y={196} width={86} height={196} rx={5} fill="#7a4e26" />
        <rect x={26} y={204} width={70} height={180} fill="#96662f" />
        <rect x={30} y={222} width={10} height={34} fill="#c0392b" />
        <rect x={42} y={218} width={9} height={38} fill="#2a9d8f" />
        <rect x={53} y={224} width={11} height={32} fill="#e9c46a" />
        <rect x={66} y={220} width={9} height={36} fill="#3d7bc4" />
        <rect x={77} y={226} width={10} height={30} fill="#e4572e" />
        <rect x={28} y={256} width={66} height={5} fill="#7a4e26" />
        <rect x={32} y={278} width={12} height={32} fill="#5b84a8" />
        <rect x={46} y={274} width={9} height={36} fill="#e4572e" />
        <rect x={57} y={280} width={10} height={30} fill="#f4a261" />
        <rect x={69} y={276} width={11} height={34} fill="#2a9d8f" />
        <rect x={28} y={310} width={66} height={5} fill="#7a4e26" />
        <rect x={34} y={330} width={24} height={20} rx={3} fill="#8ecae6" />
        <rect x={62} y={326} width={26} height={24} rx={3} fill="#ffb703" />
        <rect x={28} y={350} width={66} height={5} fill="#7a4e26" />
        <rect x={36} y={362} width={48} height={16} rx={3} fill="#6a4c93" />
      </g>

      {/* 観葉植物 */}
      <g className="floaty">
        <path d="M138 356 q-16-26 -4-44 q10 16 6 30 q8-20 22-24 q-2 18 -10 28 q14-8 24 0 q-12 12 -24 12 q6 10 0 18 l-14-4z" fill="#3d9970" />
        <path d="M128 356 h44 l-6 34 h-32z" fill="#c96f4a" />
        <rect x={124} y={350} width={52} height={9} rx={3} fill="#a85638" />
      </g>
      <g className="floaty">
        <path d="M838 356 q-16-26 -4-44 q10 16 6 30 q8-20 22-24 q-2 18 -10 28 q14-8 24 0 q-12 12 -24 12 q6 10 0 18 l-14-4z" fill="#35795a" />
        <path d="M828 356 h44 l-6 34 h-32z" fill="#b85c39" />
        <rect x={824} y={350} width={52} height={9} rx={3} fill="#96502e" />
      </g>

      {/* ラグ */}
      <g transform={`translate(0 ${loungeY})`}>
        <rect x={150} y={430} width={440} height={166} rx={14} fill="#a8442f" />
        <rect x={162} y={442} width={416} height={142} rx={10} fill="#bf5a3c" />
        <rect x={180} y={458} width={380} height={110} rx={8} fill="#d97757" />
        <rect x={198} y={474} width={344} height={78} rx={6} fill="#e08a68" />
      </g>

      {/* 社員のデスク */}
      {desks.map((d) => (
        <DeskUnit key={d.member.id} desk={d} dozing={!!dozer && dozer.id === d.member.id} />
      ))}

      {/* デスクランプ（夕方・夜・深夜） */}
      <g opacity={lampsOn ? 1 : 0}>
        {desks.map((d) => (
          <g key={d.member.id}>
            <circle cx={d.cx} cy={d.headY - 32} r={56} fill="url(#aio-lamp)" />
            <rect x={d.cx - 6} y={d.headY - 54} width={12} height={8} rx={3} fill="#ffd98a" />
            <path d={`M${d.cx} ${d.headY - 46} V${d.headY - 24}`} stroke="#8a8f98" strokeWidth={3} />
          </g>
        ))}
      </g>

      {/* ラウンジ：ソファとテーブル */}
      <g transform={`translate(0 ${loungeY})`}>
        <ellipse cx={238} cy={540} rx={150} ry={14} fill="#000" opacity={0.13} />
        <rect x={118} y={470} width={240} height={34} rx={14} fill="#48786b" />
        <rect x={110} y={498} width={256} height={52} rx={14} fill="#548a7a" />
        <rect x={126} y={506} width={104} height={36} rx={10} fill="#619b8a" />
        <rect x={246} y={506} width={104} height={36} rx={10} fill="#619b8a" />
        <rect x={104} y={500} width={20} height={56} rx={9} fill="#48786b" />
        <rect x={352} y={500} width={20} height={56} rx={9} fill="#48786b" />
        <rect x={140} y={478} width={52} height={26} rx={8} fill="#e9c46a" transform="rotate(-6 166 491)" />
        <rect x={282} y={478} width={52} height={26} rx={8} fill="#f4a261" transform="rotate(5 308 491)" />
        <ellipse cx={238} cy={592} rx={86} ry={13} fill="#000" opacity={0.12} />
        <rect x={168} y={560} width={140} height={12} rx={6} fill="#8a5a33" />
        <rect x={182} y={572} width={10} height={18} fill="#744a29" />
        <rect x={284} y={572} width={10} height={18} fill="#744a29" />
        <rect x={196} y={544} width={34} height={15} rx={2} fill="#fff" transform="rotate(-5 213 551)" />
        <rect x={200} y={547} width={26} height={3} fill="#c9cfd6" />
        <rect x={200} y={552} width={20} height={3} fill="#c9cfd6" />
        <rect x={252} y={546} width={13} height={14} rx={3} fill="#3d7bc4" />
        <path className="steam" d="M256 540 q3-5 0-9 M262 540 q3-5 0-9" stroke="#fff" strokeWidth={2} fill="none" opacity={0.7} />
        {/* うたた寝する社員 */}
        <g opacity={dozer ? 1 : 0}>
          <g transform="rotate(-8 300 492)">
            <rect x={262} y={478} width={66} height={24} rx={12} fill={dozeColor} />
            <circle cx={262} cy={486} r={17} fill="#ffd9b3" />
            <path d="M245 484 a17 17 0 0 1 34 0 l0 6 q-8-8-10-14 q-12 6-24 8z" fill={dozeHair} />
            <path d="M252 488 q4 3 8 0" stroke="#33302a" strokeWidth={2} fill="none" strokeLinecap="round" />
          </g>
          {dozer && (
            <>
              <text className="zzz" x={238} y={462} fontSize={17} fill="#aebfe8" fontWeight={700}>
                Z
              </text>
              <text className="zzz" x={248} y={466} fontSize={13} fill="#aebfe8" fontWeight={700} style={{ animationDelay: "1s" }}>
                Z
              </text>
              <text className="zzz" x={256} y={470} fontSize={10} fill="#aebfe8" fontWeight={700} style={{ animationDelay: "2s" }}>
                Z
              </text>
            </>
          )}
        </g>
      </g>

      {/* CEOのデスク（たいてい空席。名札は「CEO」だけ） */}
      <g transform={`translate(0 ${loungeY})`}>
        <ellipse cx={742} cy={540} rx={140} ry={13} fill="#000" opacity={0.13} />
        <rect x={688} y={450} width={60} height={50} rx={11} fill="#7d5836" />
        <rect x={696} y={457} width={44} height={32} rx={8} fill="#8f683f" />
        <rect x={612} y={512} width={212} height={13} rx={4} fill="#6f4525" />
        <rect x={620} y={525} width={11} height={34} fill="#59371d" />
        <rect x={805} y={525} width={11} height={34} fill="#59371d" />
        <rect x={612} y={512} width={212} height={5} fill="#8a5a33" />
        <rect x={652} y={470} width={58} height={38} rx={4} fill="#2b2f36" opacity={0.55} />
        <rect x={656} y={474} width={50} height={30} fill="#3a3f47" />
        <text x={681} y={493} textAnchor="middle" fontSize={9} fill="#9aa3ad">
          スリープ中
        </text>
        <g transform="rotate(-3 762 500)">
          <rect x={730} y={490} width={64} height={17} rx={4} fill="#f6ead2" stroke="#c9b083" strokeWidth={1.5} />
          <text x={762} y={502} textAnchor="middle" fontSize={10.5} fontWeight={800} fill="#6b4a2f">
            CEO
          </text>
        </g>
        <rect x={800} y={486} width={16} height={24} rx={3} fill="#8ecae6" transform="rotate(8 808 498)" />
      </g>

      {/* 猫 */}
      <g transform={`translate(0 ${loungeY})`}>
        <g className="bob2">
          <ellipse cx={540} cy={586} rx={30} ry={7} fill="#000" opacity={0.12} />
          <path d="M516 578 q-8-16 6-22 q14-5 24 2 q12 8 6 20 q-16 8-36 0z" fill="#f2f2f2" />
          <circle cx={520} cy={556} r={11} fill="#f7f7f7" />
          <path d="M512 548 l-2-9 8 5 M526 547 l3-8 5 7" fill="#f7f7f7" stroke="#ddd" strokeWidth={1} />
          <circle cx={517} cy={557} r={1.8} fill="#333" />
          <circle cx={525} cy={557} r={1.8} fill="#333" />
          <path d="M552 574 q16 2 14-10" stroke="#e8e8e8" strokeWidth={6} fill="none" strokeLinecap="round" />
          <circle cx={512} cy={562} r={3} fill="#ffc9bd" />
          <circle cx={530} cy={562} r={3} fill="#ffc9bd" />
        </g>
      </g>
    </svg>
  );
}

/** CEOデスクのタップ範囲（％） */
export function ceoZone(height: number, loungeY: number) {
  return { left: (612 / VIEW_W) * 100, top: ((440 + loungeY) / height) * 100, width: (212 / VIEW_W) * 100, height: (130 / height) * 100 };
}
