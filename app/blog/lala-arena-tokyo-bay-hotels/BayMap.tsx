"use client";
// 会場から宿までの3つの帰り道。スクロールに合わせて、湾岸の夜の地図の上を光が進み、宿に明かりがともる
//   地図は編集部作成の簡略図。宿・会場・目印は実際の座標、駅・線路・海の形はおおよそ
//   JS が動かなくても、地図の全体と文章はそのまま読める
import type { CSSProperties } from "react";
import { useScrollMap } from "../_components/hotels/useScrollMap";
import { HOTELS, type Side } from "./hotels";
import s from "../_components/hotels/hotels.module.css";

type Step = { time: string; title: string; text: string; cam: [number, number, number]; walk: { north: number; down: number; keisei: number }; lit: Side[]; list?: Side };
// cam … 見る中心（m）と拡大率。walk … その場面までに進んだ割合
const STEPS: Step[] = [
  { time: "終演", title: "多くの人が、南船橋駅へ向かう", text: "会場から南船橋駅の南口までは、徒歩6分。ただし終演後は、人の流れがこの駅に集まります。帰り道は、ここから3つに分かれます。", cam: [230, 20, 0.85], walk: { north: 0, down: 0, keisei: 0 }, lit: [] },
  { time: "① 歩いて帰る", title: "北へ歩けば、駅の列に並ばない", text: "会場から1km以内にあるのは、この2軒だけ。電車に乗らずに部屋まで帰れます。直線距離なので、実際に歩く道のりはこれより長くなります。", cam: [300, -440, 0.75], walk: { north: 1, down: 0, keisei: 0 }, lit: ["walk"], list: "walk" },
  { time: "② 京葉線の下り", title: "海浜幕張まで、電車で6〜8分", text: "東京方面とは反対の、海浜幕張・蘇我方面の電車に乗ります。各駅停車は新習志野、幕張豊砂、海浜幕張の順に停まり、快速は海浜幕張まで停まりません。", cam: [2600, 2080, 0.19], walk: { north: 1, down: 1, keisei: 0 }, lit: ["walk", "down"] },
  { time: "海浜幕張駅", title: "駅のまわりに、6軒", text: "駅から徒歩2〜7分。幕張メッセのそばで、宿がまとまっています。1軒が満室でも、となりを探せるのが強みです。", cam: [4620, 4150, 0.95], walk: { north: 1, down: 1, keisei: 0 }, lit: ["down"], list: "down" },
  { time: "③ 船橋駅へ", title: "京成線なら、乗り換えなし", text: "会場から船橋競馬場駅までは、徒歩16分。京成線に乗れば、京成船橋駅まで2駅です。JRで行くなら、西船橋で総武線に乗り換えます。", cam: [60, -1060, 0.38], walk: { north: 1, down: 1, keisei: 1 }, lit: ["walk", "funabashi"], list: "funabashi" },
  { time: "おやすみ", title: "迷ったら、海浜幕張", text: "電車で6〜8分、駅の近くに宿が6軒。駅の列を避けたいなら、歩ける2軒を先に見ます。翌朝に東京駅や成田空港へ向かうなら、船橋駅側です。", cam: [2100, 1080, 0.135], walk: { north: 1, down: 1, keisei: 1 }, lit: ["walk", "down", "funabashi"] },
];

const NORTH = "M0 0 L40 -330 L250 -520 L230 -760 L172 -838";
const DOWN = "M0 0 L180 130 L500 290 L1955 1643 L3270 2770 L4800 3970";
const KEISEI = "M0 0 L330 -60 L700 -300 L780 -675 L90 -1090 L-410 -1807";
/** min … この拡大率より寄った場面で名前を出す */
const STATIONS: { x: number; y: number; name: string; min?: number; side?: "left" | "right" | "below" }[] = [
  { x: 500, y: 290, name: "南船橋駅", side: "right" },
  { x: 1955, y: 1643, name: "新習志野駅", side: "right", min: 0.15 },
  { x: 3270, y: 2770, name: "幕張豊砂駅", side: "right", min: 0.15 },
  { x: 4800, y: 3970, name: "海浜幕張駅" },
  { x: 780, y: -675, name: "船橋競馬場駅", min: 0.3 },
  { x: 90, y: -1090, name: "大神宮下駅", min: 0.3, side: "right" },
  { x: -410, y: -1807, name: "京成船橋駅", min: 0.3, side: "right" },
  { x: -400, y: -1985, name: "船橋駅", side: "right" },
];
const LANDMARKS: { x: number; y: number; name: string; art: "mall" | "track" | "torii" | "hall"; min: number }[] = [
  { x: -120, y: -230, name: "ららぽーと", art: "mall", min: 0.6 },
  { x: 560, y: -330, name: "船橋競馬場", art: "track", min: 0.6 },
  { x: 293, y: -1377, name: "船橋大神宮", art: "torii", min: 0.4 },
  { x: 4248, y: 4080, name: "幕張メッセ", art: "hall", min: 0.6 },
];
/** 引いた場面では宿の番号が重なるので、まとめて軒数を出す */
const GROUPS: { x: number; y: number; n: number; side: Side }[] = [
  { x: 260, y: -870, n: 2, side: "walk" },
  { x: -560, y: -1700, n: 4, side: "funabashi" },
  { x: 1884, y: 1796, n: 1, side: "down" },
  { x: 3284, y: 2853, n: 1, side: "down" },
  { x: 4560, y: 4230, n: 6, side: "down" },
];

/** 目印の絵。どの拡大率でも同じ大きさで見えるように、画面の px で描いて px 倍する */
function Landmark({ art }: { art: (typeof LANDMARKS)[number]["art"] }) {
  if (art === "track")
    return (
      <>
        <ellipse cy="-8" rx="17" ry="8" fill="none" />
        <ellipse cy="-8" rx="11" ry="4" className={s.glow} />
      </>
    );
  if (art === "torii") return <path className={s.glow} d="M-9 0V-15M9 0V-15M-13 -16H13M-10 -11H10" />;
  if (art === "hall") return <path d="M-18 0V-7Q-9 -17 0 -7Q9 -17 18 -7V0Z" />;
  return (
    <>
      <path d="M-14 0V-12H4V0ZM4 0V-9H15V0Z" />
      <path className={s.glow} d="M-10 -8h9M-10 -4h9M7 -5h5" />
    </>
  );
}

export function BayMap() {
  const { root, stage, step, live, unit } = useScrollMap(STEPS);
  const [cx, cy, k] = STEPS[step].cam;
  const px = unit / k; // 地図の中で「画面の1px」にあたる長さ
  const close = k > 0.3;
  // 画面の端で名前が切れるものは出さない
  const inView = (x: number, y: number) => Math.abs((x - cx) * k) < 450 && Math.abs((y - cy) * k) < 470;
  const scaleM = close ? 200 : 1000;
  return (
    <div ref={root} className={s.walk} data-live={live || undefined}>
      <div ref={stage} className={s.stage}>
        <svg viewBox="-500 -500 1000 1000" role="img" aria-labelledby="bay-title bay-desc" style={{ "--px": px } as CSSProperties}>
          <title id="bay-title">ららアリーナ 東京ベイから、14軒のホテルまでの夜の地図（簡略図）</title>
          <desc id="bay-desc">帰り道は3つ。北へ歩くと会場に近い2軒、京葉線の下りに乗ると新習志野・幕張豊砂・海浜幕張の8軒、京成線かJRで船橋駅側の4軒があります。</desc>
          <defs>
            <linearGradient id="bay-sea" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#0d5578" />
              <stop offset="1" stopColor="#08264c" />
            </linearGradient>
            <radialGradient id="bay-hall">
              <stop offset="0" stopColor="#4fd6ff" stopOpacity="0.8" />
              <stop offset="0.45" stopColor="#3b82f6" stopOpacity="0.35" />
              <stop offset="1" stopColor="#3b82f6" stopOpacity="0" />
            </radialGradient>
            <pattern id="bay-town" width="62" height="54" patternUnits="userSpaceOnUse" patternTransform="rotate(41) scale(2.6)">
              <rect x="5" y="5" width="22" height="17" rx="2" fill="#18265c" />
              <rect x="33" y="5" width="23" height="28" rx="2" fill="#152254" />
              <rect x="5" y="28" width="22" height="20" rx="2" fill="#152254" />
              <rect x="33" y="38" width="23" height="11" rx="2" fill="#18265c" />
              <rect x="11" y="11" width="2" height="2" fill="#ffd98a" opacity="0.6" />
              <rect x="44" y="16" width="2" height="2" fill="#9ed8ff" opacity="0.5" />
            </pattern>
          </defs>
          <g className={s.camera} style={{ transform: `scale(${k}) translate(${-cx}px, ${-cy}px)` }}>
            <rect x="-9000" y="-9000" width="22000" height="22000" fill="#0f193f" />
            <rect x="-9000" y="-9000" width="22000" height="22000" fill="url(#bay-town)" />
            <path fill="url(#bay-sea)" d="M-9000 -300 L-3200 -700 L-1500 -560 L-900 -620 L-760 -900 L-640 -860 L-700 -420 L-420 60 L-260 700 L300 1150 L700 1900 L1250 2500 L2300 3200 L3300 4300 L3900 5200 L5200 6300 L8000 9000 L9000 13000 L-9000 13000 Z" />
            {/* 線路：JR京葉線・総武線、京成本線 */}
            <g fill="none" strokeLinejoin="round" strokeLinecap="round">
              <path stroke="#5f77c9" strokeWidth={4 * px} d="M-9000 -3600 L-2900 -760 L-900 -180 L500 290 L1955 1643 L3270 2770 L4800 3970 L8000 6900" />
              <path stroke="#44548f" strokeWidth={4 * px} d="M-9000 -5200 L-2865 -2560 L-400 -1985 L2700 -900 L5400 300 L9000 1700" />
              <path stroke="#44548f" strokeWidth={3 * px} strokeDasharray={`${7 * px} ${5 * px}`} d="M-9000 -4700 L-410 -1807 L90 -1090 L780 -675 L2000 -330 L3133 60 L9000 2500" />
            </g>

            <circle r={Math.max(230, 42 * px)} fill="url(#bay-hall)" className={s.hall} />
            <g transform={`scale(${Math.max(1, px * 0.16)})`}>
              <path d="M-62 -34 Q0 -66 62 -34 L70 30 Q0 56 -70 30 Z" fill="#0b1f4a" stroke="#7fe3ff" strokeWidth={Math.min(2.5 * px, 14)} strokeLinejoin="round" />
            </g>

            {[NORTH, DOWN, KEISEI].map((d) => (
              <path key={d} className={s.track} d={d} strokeWidth={8 * px} />
            ))}
            <path className={s.line} data-walk="north" d={NORTH} strokeWidth={4 * px} />
            <path className={s.line} data-walk="down" d={DOWN} strokeWidth={4 * px} />
            <path className={s.line} data-walk="keisei" d={KEISEI} strokeWidth={4 * px} />

            {LANDMARKS.filter((m) => k >= m.min).map((m) => (
              <g key={m.name} transform={`translate(${m.x} ${m.y}) scale(${px})`} className={s.landmark}>
                <Landmark art={m.art} />
                <text y={14} textAnchor="middle">
                  {m.name}
                </text>
              </g>
            ))}
            {inView(close ? -560 : 700, close ? 420 : 3500) && (
              <text className={s.sea} transform={`translate(${close ? -560 : 700} ${close ? 420 : 3500}) scale(${px})`} textAnchor="middle">
                東京湾
              </text>
            )}

            {STATIONS.filter((p) => k >= (p.min ?? 0) && inView(p.x, p.y)).map((p) => (
              <g key={p.name} transform={`translate(${p.x} ${p.y})`} className={s.place}>
                <rect x={-5 * px} y={-5 * px} width={10 * px} height={10 * px} rx={2 * px} />
                <text x={p.side === "right" ? 10 * px : p.side === "left" ? -10 * px : 0} y={p.side === "below" ? 19 * px : p.side ? -4 * px : -11 * px} textAnchor={p.side === "right" ? "start" : p.side === "left" ? "end" : "middle"}>
                  {p.name}
                </text>
              </g>
            ))}
            {inView(0, 0) && (
              <text className={s.arena} x={-12 * px} y={Math.max(74, 12 * px) + 12 * px} textAnchor="middle">
                ららアリーナ
              </text>
            )}

            {close
              ? HOTELS.map((h) => (
                  <g key={h.id} transform={`translate(${h.x + (h.nudge?.[0] ?? 0) * px} ${h.y + (h.nudge?.[1] ?? 0) * px})`} className={s.pin} data-lit={STEPS[step].lit.includes(h.side) || undefined}>
                    <circle className={s.halo} r={21 * px} />
                    <circle className={s.bulb} r={11 * px} />
                    <text textAnchor="middle" dy="0.35em">
                      {h.no}
                    </text>
                  </g>
                ))
              : GROUPS.map((g) => (
                  <g key={g.x} transform={`translate(${g.x - 26 * px} ${g.y + 6 * px})`} className={s.pin} data-lit={STEPS[step].lit.includes(g.side) || undefined}>
                    <circle className={s.halo} r={23 * px} />
                    <rect className={s.bulb} x={-19 * px} y={-11 * px} width={38 * px} height={22 * px} rx={11 * px} />
                    <text textAnchor="middle" dy="0.35em">
                      {g.n}軒
                    </text>
                  </g>
                ))}
            <g data-dot className={s.dot}>
              <circle r={13 * px} opacity="0.35" />
              <circle r={6 * px} />
            </g>
          </g>
        </svg>
        <p className={s.compass} aria-hidden="true">
          <svg viewBox="0 0 24 24" width="22" height="22">
            <path d="M12 2 L17 13 L12 10.5 L7 13 Z" fill="#ffd35c" />
            <text x="12" y="23" textAnchor="middle" fontSize="9" fontWeight="900" fill="#fff">
              N
            </text>
          </svg>
          <span className={s.scale} style={{ width: `${(scaleM / px).toFixed(1)}px` }}>
            {scaleM === 1000 ? "1km" : "200m"}
          </span>
        </p>
        <p className={s.mapNote}>
          <span>編集部作成の</span>簡略図<span>。番号は会場から近い順</span>
        </p>
      </div>
      <ol className={s.steps}>
        {STEPS.map((st, i) => (
          <li key={st.time} data-step className={s.step} data-on={i === step || undefined}>
            <div className={s.stepCard}>
              <span className={s.time}>{st.time}</span>
              <p className={s.stepTitle}>{st.title}</p>
              <p className={s.stepText}>{st.text}</p>
              {st.list && (
                <ul className={s.names}>
                  {HOTELS.filter((h) => h.side === st.list && (st.list !== "down" || h.x > 4000)).map((h) => (
                    <li key={h.id}>
                      <a href={`#h-${h.id}`}>
                        <b>{h.no}</b>
                        {h.name}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
