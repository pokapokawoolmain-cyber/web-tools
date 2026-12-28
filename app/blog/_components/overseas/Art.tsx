// 海外向けブログの主役の絵。イベントや会場から考えた自作の図形だけを使う（公式のロゴ・画像・キャラクターは描かない）
//   絵の中の文字は記事本文にある事実だけ。飾りなので読み上げからは外す
import type { ReactNode } from "react";
import { MascotSvg } from "@/lib/mochico/icon-render";
import type { Look } from "@/lib/overseas/looks";
import type { Region } from "@/lib/overseas/types";
import o from "./overseas.module.css";

const Svg = ({ w, h, children, className }: { w: number; h: number; children: ReactNode; className?: string }) => (
  <svg viewBox={`0 0 ${w} ${h}`} className={className} aria-hidden="true" focusable="false">{children}</svg>
);

/** GHOST：誰も着ていない服。帽子・パーカー・手袋が、人の形のまま浮いている */
const Ghost = () => (
  <>
    <span className={o.ghostWord} aria-hidden="true">GHOST</span>
    <Svg w={400} h={470} className={o.ghostBody}>
      <g className={o.float}>
        <path d="M138 78c-2-58 112-66 124-4 34 2 54 14 50 24-60-14-122-14-176 0-6-6-4-16 2-20Z" fill="#1c1a22" />
        <path d="M140 80c40-10 84-12 122-6" stroke="#8d84a8" strokeWidth="3" fill="none" strokeDasharray="7 6" />
      </g>
      <g className={o.float2}>
        <path d="M150 158c10-40 92-40 102 0 32 8 56 20 66 42 22 50 42 104 54 160-12 12-32 18-50 14-12-38-24-70-40-100l6 122c-54 14-120 14-174 0l6-122c-16 30-28 62-40 100-18 4-38-2-50-14 12-56 32-110 54-160 10-22 34-34 66-42Z" fill="#2b2833" />
        <path d="M150 158c10-40 92-40 102 0-6 40-94 42-102 0Z" fill="#cfc4ee" stroke="#1c1a22" strokeWidth="10" />
        <path d="M160 166c14 20 68 20 82 0" fill="none" stroke="#8d84a8" strokeWidth="3" />
        <path d="M184 190l-4 62M218 190l6 54" stroke="#cfc4ee" strokeWidth="5" strokeLinecap="round" />
        <path d="M146 318c36-14 74-14 110 0l12 58H134Z" fill="none" stroke="#8d84a8" strokeWidth="3" />
        <path d="M122 236c4 60 4 110-4 168M282 236c-4 60-4 110 4 168M34 340c14 8 28 11 44 10M368 340c-14 8-28 11-44 10" fill="none" stroke="#131118" strokeWidth="4" />
      </g>
      <g className={o.float3} fill="#ff9d5c" stroke="#1c1a22" strokeWidth="5" strokeLinejoin="round">
        <path transform="translate(28 34)" d="M14 340c10-10 30-2 32 10 2 24-4 46-14 60-8 4-10-4-8-14l-6 12c-8 4-12-4-8-14-8 2-10-4-6-12 2-16 4-32 10-42Z" />
        <path transform="translate(-24 34)" d="M386 340c-10-10-30-2-32 10-2 24 4 46 14 60 8 4 10-4 8-14l6 12c8 4 12-4 8-14 8 2 10-4 6-12-2-16-4-32-10-42Z" />
      </g>
    </Svg>
  </>
);

/** 超惑星：画面からはみ出す惑星と輪。その国の街が軌道を回る */
const CITY: Record<Region, string> = { tw: "TAIPEI", kr: "GOYANG", en: "SINGAPORE" };
const Planet = ({ region }: { region: Region }) => (
  <Svg w={600} h={600} className={o.planetArt}>
    <defs><clipPath id="pl"><circle cx="300" cy="300" r="170" /></clipPath></defs>
    <path d="M40 390C-30 300 400 60 560 200" fill="none" stroke="#fff" strokeWidth="26" />
    <circle cx="300" cy="300" r="170" fill="#ffd83a" />
    <g clipPath="url(#pl)">
      <path d="M100 230c120-50 260 20 420-40v60c-140 50-280-10-420 40Z" fill="#ff8a1f" />
      <path d="M100 360c140-30 240 40 420-10v44c-160 40-300-20-420 14Z" fill="#ff5fa2" />
      <circle cx="225" cy="190" r="26" fill="#fff6c9" /><circle cx="372" cy="318" r="17" fill="#fff6c9" /><circle cx="300" cy="432" r="22" fill="#ff8a1f" />
      <path d="M330 100c120 60 150 280 0 390 180 0 180-390 0-390Z" fill="#1d0626" opacity=".16" />
    </g>
    <path d="M40 390c60 90 520-60 520-190" fill="none" stroke="#fff" strokeWidth="26" strokeLinecap="round" />
    <path d="M52 398c80 66 480-60 502-182" fill="none" stroke="#1d0626" strokeWidth="4" strokeDasharray="2 14" strokeLinecap="round" />
    <circle cx="300" cy="300" r="272" fill="none" stroke="#1d0626" strokeWidth="3" strokeDasharray="4 10" />
    <g className={o.orbit}><circle cx="300" cy="28" r="22" fill="#1d0626" /><circle cx="293" cy="22" r="6" fill="#ff3a50" /></g>
    <g className={o.orbitSlow}><circle cx="108" cy="108" r="13" fill="#fff" /></g>
    <g transform="rotate(-20 300 330)"><rect x={300 - CITY[region].length * 15} y="312" width={CITY[region].length * 30} height="50" rx="25" fill="#1d0626" /><text x="300" y="347" textAnchor="middle" fontSize="30" fontWeight="800" letterSpacing="4" fill="#fff" fontFamily="system-ui, sans-serif">{CITY[region]}</text></g>
  </Svg>
);

/** ブルアカ：先生の端末。空に浮かぶ光の輪と、お正月の絵馬 */
const Sensei = () => (
  <Svg w={600} h={420} className={o.senseiArt}>
    <path d="M380 0h220v420H170Z" fill="#fff" opacity=".55" /><path d="M500 0h100v420H290Z" fill="#8fd4ff" opacity=".5" />
    <g transform="translate(-130 -6)"><g className={o.halo} fill="none">
      <ellipse cx="420" cy="118" rx="140" ry="44" stroke="#1583ee" strokeWidth="13" />
      <ellipse cx="420" cy="118" rx="104" ry="30" stroke="#fff" strokeWidth="7" />
      <path d="M420 58v24M420 154v26M262 118h26M552 118h26" stroke="#1583ee" strokeWidth="11" strokeLinecap="round" />
      <circle cx="420" cy="118" r="8" fill="#ffd83a" stroke="none" />
    </g></g>
    <g transform="translate(-66 -30) scale(.74)"><g className={o.sway} stroke="#17294b" strokeWidth="5" strokeLinejoin="round">
      <path d="M470 196c-6-18 14-28 14-6M484 190l-2 26" fill="none" stroke="#e2422d" strokeWidth="7" strokeLinecap="round" />
      <path d="M392 240l90-28 90 28v84H392Z" fill="#ffdca3" /><path d="M380 246l102-34 102 34" fill="none" strokeWidth="9" stroke="#e2422d" strokeLinecap="round" />
      <path d="M482 312c-42-26-26-54 0-36 26-18 42 10 0 36Z" fill="#e2422d" />
    </g></g>
    <g fill="#e2422d"><path transform="translate(140 -10)" d="M330 224l8 12 14-2-6 13 8 12-14-1-9 11-3-14-13-5 12-7Z" /><path d="M578 350l6 9 11-2-5 10 6 9-10-1-7 8-2-10-10-4 9-5Z" /></g>
  </Svg>
);

/** アリラン：越えていく峠。2つの峠は、海外会員の2段階の申し込み */
const PASS: Record<Region, [string, string]> = { tw: ["2/15", "2/25"], kr: ["2/15 신청", "2/25 응모"], en: ["Feb 15", "Feb 25"] };
const Arirang = ({ region }: { region: Region }) => (
  <Svg w={800} h={460} className={o.arirangArt}>
    <circle cx="590" cy="120" r="84" fill="#c4152f" />
    <path d="M0 230c60-60 110-110 170-90s90 80 150 60 120-130 200-110 130 130 280 90v280H0Z" fill="#e2b9a6" />
    <path d="M0 290c70-20 120-90 200-80s110 90 190 70 110-110 190-90 120 90 220 70v200H0Z" fill="#b8453f" />
    <path d="M0 350c90-10 130-90 215-84s120 96 205 84 100-104 180-92 110 72 200 62v140H0Z" fill="#7a1420" />
    <path d="M0 420c120-20 200-60 330-34s260 30 470-24v98H0Z" fill="#1f1411" />
    <path className={o.road} pathLength="100" d="M30 446c60-14 24-50 88-66s26-50 97-112c60 66 40 90 110 112s80-18 134-26 60-34 140-96c40 60 40 70 84 78s60 26 100 34" fill="none" stroke="#fff6e6" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
    {[[215, 266], [600, 256]].map(([x, y], i) => (
      <g key={x}><path d={`M${x} ${y}v-66`} stroke="#1f1411" strokeWidth="6" /><path d={i ? `M${x} ${y - 68}h-146l14 20-14 20h146Z` : `M${x} ${y - 68}h146l-14 20 14 20h-146Z`} fill="#1f1411" /><text x={i ? x - 122 : x + 14} y={y - 39} fontSize="26" fontWeight="800" fill="#fff" fontFamily="system-ui, sans-serif">{PASS[region][i]}</text></g>
    ))}
  </Svg>
);

/** 雪ミク：札幌と小樽。ライブとねんどろいどで街が違う */
const FLAKE = "M0-46V46M-40-23 40 23M-40 23 40-23M0-34l-10-9M0-34l10-9M0 34l-10 9M0 34l10 9M-29-17l-13 3M-29-17l-3-13M29 17l13-3M29 17l3 13M-29 17l-13-3M-29 17l-3 13M29-17l13 3M29-17l3-13";
const Snow = () => (
  <>
    <Svg w={200} h={200} className={o.flake}><path transform="translate(100 100) scale(2)" d={FLAKE} fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" /></Svg>
    <span className={o.snowfall} aria-hidden="true">{Array.from({ length: 14 }, (_, i) => <i key={i} style={{ left: `${(i * 37 + 5) % 100}%`, animationDelay: `${-((i * 1.7) % 9)}s`, animationDuration: `${7 + (i % 4) * 2}s`, scale: `${0.6 + (i % 3) * 0.35}` }} />)}</span>
    <Svg w={800} h={300} className={o.snowArt}>
      <path d="M0 130c120-80 200-30 300-60s220-60 500 20v210H0Z" fill="#b9e3ea" />
      <path d="M0 190c160-50 280 0 420-26s240-20 380 14v122H0Z" fill="#fff" />
      <path d="M60 222h680" stroke="#0c2f40" strokeWidth="7" /><path d="M70 234h660" stroke="#0c2f40" strokeWidth="9" strokeDasharray="5 17" />
      <g className={o.train}><path d="M0 160h118c26 0 40 26 42 58H0Z" fill="#00a5b3" stroke="#0c2f40" strokeWidth="6" strokeLinejoin="round" /><path d="M14 172h24v20H14ZM50 172h24v20H50ZM86 172h24v20H86ZM122 174c12 4 18 12 20 20h-20Z" fill="#e3f5f9" /><path d="M2 203h154" stroke="#fff" strokeWidth="6" /></g>
      {[["SAPPORO", "Feb 5–7", 30, "#00a5b3"], ["OTARU", "Feb 6 & 7", 576, "#e83e8c"]].map(([name, day, x, c]) => (
        <g key={name} transform={`translate(${x} 74)`}><path d="M8 80v66M186 80v66" stroke="#0c2f40" strokeWidth="8" /><rect width="194" height="84" rx="6" fill="#fff" stroke="#0c2f40" strokeWidth="5" /><path d="M3 55h188v14H3Z" fill={c as string} /><text x="97" y="42" textAnchor="middle" fontSize="36" fontWeight="800" textLength={name === "OTARU" ? 122 : 166} lengthAdjust="spacingAndGlyphs" fill="#0c2f40" fontFamily="system-ui, sans-serif">{name}</text><text x="97" y="126" textAnchor="middle" fontSize="32" fontWeight="800" fill="#0c2f40" fontFamily="system-ui, sans-serif">{day}</text></g>
      ))}
      <path d="M0 262c200-30 380 10 800-14v52H0Z" fill="#fff" />
    </Svg>
  </>
);

/** 藤井風：風と洗濯物。グッズにあるTシャツ・タオル・バッグ・ニット帽が干してある */
const Wind = () => (
  <Svg w={800} h={330} className={o.windArt}>
    <g className={o.sun}><circle cx="660" cy="150" r="74" fill="#ffb628" />{Array.from({ length: 12 }, (_, i) => <path key={i} d="M660 58v-24" transform={`rotate(${i * 30} 660 150)`} stroke="#ffb628" strokeWidth="13" strokeLinecap="round" />)}</g>
    <path d="M-10 40c260 60 520 60 820-6" fill="none" stroke="#31220f" strokeWidth="6" />
    <g strokeLinejoin="round" stroke="#31220f" strokeWidth="6">
      <g className={o.wave} style={{ transformOrigin: "150px 62px" }}><path d="M84 62l34-4c12 16 44 18 58 4l34 6 42 56-34 22-16-20c-2 44 2 78 12 116-46 14-90 8-132-6 10-42 10-76 6-112l-22 14-28-28Z" fill="#c4482b" /><path d="M126 150c26-22 56 20 26 42-32-6-46-28-26-42Z" fill="#ffe9b8" /></g>
      <g className={o.wave2} style={{ transformOrigin: "340px 76px" }}><path d="M296 74l92 2c-6 60 10 110-4 176-30 12-62-10-94 0 12-60-2-120 6-178Z" fill="#fff" /><path d="M293 112l94 2M293 206l96 8" stroke="#2f6b4a" strokeWidth="14" /></g>
      <g className={o.wave} style={{ transformOrigin: "480px 72px" }}><path d="M452 74c-2 40 56 40 56 0" fill="none" /><path d="M432 116l98-4 10 104c-36 12-82 12-116 2Z" fill="#2f6b4a" /><path d="M460 150c16 20 34 20 46 0M466 178h34" fill="none" stroke="#ffe9b8" /></g>
      <g className={o.wave2} style={{ transformOrigin: "606px 62px" }}><path d="M566 122c-4-78 88-82 88-4l4 22-94 6Z" fill="#7c9fd6" /><path d="M562 122l96-6 2 26-96 6Z" fill="#fff" /></g>
    </g>
    <g fill="#ffb628" stroke="#31220f" strokeWidth="4">{[[112, 48], [186, 56], [306, 64], [378, 64], [452, 64], [508, 62], [608, 48]].map(([x, y]) => <rect key={x} x={x} y={y} width="11" height="30" rx="4" />)}</g>
    <g fill="none" stroke="#31220f" strokeWidth="6" strokeLinecap="round" className={o.gust}><path pathLength="100" d="M20 300c140-30 240 10 330-14 50-14 40-56 8-46" /><path pathLength="100" d="M430 312c100-18 180 4 270-16 44-12 34-46 6-38" /></g>
  </Svg>
);

/** 台北大巨蛋：客席の階を重ねた輪 */
const Taipei = () => (
  <Svg w={600} h={420} className={o.taipeiArt}>
    <g fill="none" className={o.rings}>
      {[["L5", 270, "#0070bd"], ["L4", 237, "#fff"], ["L3", 204, "#10202f"], ["L2", 171, "#fff"], ["L1", 138, "#0070bd"], ["B2", 105, "#fff"]].map(([l, r, c]) => (
        <g key={l}><path d={`M${330 - +r} 330a${r} ${+r * 0.92} 0 0 1 ${2 * +r} 0`} stroke={c as string} strokeWidth="25" /><text x={330 - +r} y="356" textAnchor="middle" fontSize="19" fontWeight="800" fill="#10202f" fontFamily="system-ui, sans-serif">{l}</text></g>
      ))}
    </g>
    <path d="M270 330c0-80 120-80 120 0Z" fill="#10202f" />
    <path d="M330 330 214 420h232Z" fill="#fff" opacity=".7" />
  </Svg>
);

/** 高尺：球場のスコアボード。3つの駅と歩く時間 */
const Gocheok = () => (
  <div className={o.score} aria-hidden="true">
    <Svg w={600} h={110}><path d="M14 110C40 20 180 4 300 4s260 16 286 106Z" fill="#c9d3cf" /><path d="M60 110C90 40 190 24 300 24s210 16 240 86M150 110c14-60 70-86 150-86s136 26 150 86M300 4v106" fill="none" stroke="#7f8f88" strokeWidth="4" /></Svg>
    <div><b>도보</b><b>분</b>{[["구일역", "3"], ["개봉역", "15"], ["구로역", "20"]].map(([n, m]) => <span key={n} style={{ display: "contents" }}><i>{n}</i><em>{m.padStart(2, "0")}</em></span>)}</div>
  </div>
);

/** インスパイア：空港の発着板。行きと帰りで駅が違う */
const Inspire = () => (
  <div className={o.flap} aria-hidden="true">
    {[["갈 때", "공항화물청사역", "2번 출구"], ["올 때", "인천공항 T2", "터미널"], ["막차", "23:30", "셔틀"]].map(([a, b, c], r) => (
      <div key={a}><small>{a}</small><span>{[...b].map((ch, i) => <i key={i} style={{ animationDelay: `${r * 0.18 + i * 0.05}s` }}>{ch}</i>)}</span><small>{c}</small></div>
    ))}
  </div>
);

/** カラン：持ち込める大きさの箱（35 × 20 × 30 cm） */
const Kallang = () => (
  <Svg w={560} h={440} className={o.kallangArt}>
    <g strokeLinejoin="round" stroke="#141c33" strokeWidth="7">
      <path d="M190 128c0-90 130-90 130 0" fill="none" strokeWidth="18" /><path d="M190 128c0-90 130-90 130 0" fill="none" stroke="#fff" strokeWidth="6" />
      <path d="M90 140h300v240H90Z" fill="#fff" /><path d="M390 140l96-54v232l-96 62Z" fill="#ffd9c6" /><path d="M90 140l96-54h300l-96 54Z" fill="#ffefe5" />
      <path d="M130 236h220v108H130Z" fill="#141c33" /><path d="M130 262h220" stroke="#ff6a2b" strokeDasharray="10 7" />
    </g>
    <g fill="none" stroke="#141c33" strokeWidth="4"><path d="M90 404h300M90 394v20M390 394v20M62 140v240M52 140h20M52 380h20M404 396l98-62M398 388l12 18M496 326l12 18" /></g>
    <g fontFamily="system-ui, sans-serif" fontWeight="800" fontSize="32" fill="#141c33"><text x="240" y="438" textAnchor="middle">35 cm</text><text transform="translate(44 260) rotate(-90)" textAnchor="middle">30 cm</text><text transform="translate(470 400) rotate(-32)" textAnchor="middle">20 cm</text></g>
  </Svg>
);

export function Art({ look, region }: { look: Look; region: Region }) {
  switch (look) {
    case "ghost": return <Ghost />;
    case "planet": return <Planet region={region} />;
    case "sensei": return <Sensei />;
    case "arirang": return <Arirang region={region} />;
    case "snow": return <Snow />;
    case "wind": return <Wind />;
    case "taipei": return <Taipei />;
    case "gocheok": return <Gocheok />;
    case "inspire": return <Inspire />;
    case "kallang": return <Kallang />;
  }
}

export const Avatar = () => <span className={o.avatar} aria-hidden="true"><MascotSvg size={40} /></span>;
