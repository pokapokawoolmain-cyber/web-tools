"use client";
// 終演後の帰り道。スクロールに合わせて、夜の地図の上を光が歩き、宿に明かりがともる
//   地図は編集部作成の簡略図。宿・会場・道の目印は実際の座標、海や道の形はおおよそ
//   JS が動かなくても、地図の全体と文章はそのまま読める
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { HOTELS, type Side } from "./hotels";
import s from "./hotels.module.css";

type Step = { time: string; title: string; text: string; cam: [number, number, number]; south: number; west: number; lit: Side[] };
// cam … 見る中心（m）と拡大率。south / west … その場面までに歩いた割合
const STEPS: Step[] = [
  { time: "終演", title: "アンコールが終わる", text: "Kアリーナ横浜は、全公演で規制退場。呼ばれるまでは席で待ちます。終演時は、決められたルート以外の階段が閉まります。", cam: [0, 20, 2.6], south: 0, west: 0, lit: [] },
  { time: "となりの宿", title: "いちばん近いのは、同じ街区のホテル", text: "①ヒルトン横浜は、会場のすぐとなり。会場からの直線距離は約120mです。", cam: [-90, 40, 3.2], south: 0, west: 0, lit: ["arena"] },
  { time: "南へ出る", title: "新高島・みなとみらい駅の方面へ", text: "出る向きは大きく2つ。みなとみらい側に泊まる人は、横浜駅へ向かう人の流れとここで分かれます。みなとみらい駅の方へは、住宅地を避けてグランモール軸を通ります。", cam: [80, 495, 0.78], south: 1, west: 0, lit: ["arena", "minatomirai"] },
  { time: "西へ渡る", title: "横浜駅へは、水際線デッキを渡る", text: "観客の多くが向かう道です。会場を出てから、歩道橋の前で列が詰まったという体験談があります。駅に着くまで30分程度の人も、1時間半かかった人も。", cam: [-260, 10, 2.1], south: 1, west: 0.55, lit: ["arena"] },
  { time: "横浜駅", title: "川の向こうに、駅前の宿", text: "駅の東口に出たら、きた東口・西口のまわりに宿が集まっています。電車に乗らずに、部屋まで歩けます。", cam: [-650, -270, 1.2], south: 1, west: 1, lit: ["arena", "yokohama"] },
  { time: "おやすみ", title: "出る向きで、宿を選ぶ", text: "人の流れと分かれて歩くなら、みなとみらい側。翌朝の電車が早いなら、横浜駅側。次は、15軒を近い順に見ていきます。", cam: [-168, 195, 0.56], south: 1, west: 1, lit: ["arena", "minatomirai", "yokohama"] },
];

const SOUTH = "M0 0 L-102 9 L-139 10 L-157 206 L-200 268 L-413 262";
const WEST = "M0 0 L-102 9 L-139 10 L-228 -3 L-402 59 L-440 50 L-600 -30 L-735 -128";
const PLACES: { x: number; y: number; name: string }[] = [
  { x: -431, y: 262, name: "新高島駅" },
  { x: 85, y: 845, name: "みなとみらい駅" },
  { x: -790, y: -110, name: "横浜駅" },
];

/** near … 引きの場面では名前が重なるので、寄った場面だけに出す。
 *  目印（位置はじゃらんの観光ページの地図から。絵は編集部作成） */
const LANDMARKS: { x: number; y: number; name: string; art: "tower" | "wheel" | "mall" | "hall" | "park"; below?: boolean; right?: boolean; near?: boolean }[] = [
  { x: 46, y: 1044, name: "ランドマークタワー", art: "tower", below: true },
  { x: 566, y: 1058, name: "大観覧車", art: "wheel", below: true },
  { x: -172, y: 966, name: "ぴあアリーナMM", art: "hall", below: true, near: true },
  { x: -359, y: -223, name: "横浜ベイクォーター", art: "mall", below: true },
  { x: -157, y: 150, name: "アンパンマン\nミュージアム", art: "mall", right: true, near: true },
  { x: -411, y: 118, name: "日産本社", art: "mall", near: true },
  { x: 390, y: 420, name: "臨港パーク", art: "park", below: true },
];
const SPOKES = [0, 45, 90, 135, 180, 225, 270, 315];

/** 目印の絵。どの拡大率でも同じ大きさで見えるように、画面の px で描いて px 倍する */
function Landmark({ art }: { art: (typeof LANDMARKS)[number]["art"] }) {
  if (art === "tower")
    return (
      <>
        <path d="M-7 0 L-5.5 -40 L5.5 -40 L7 0 Z" />
        <path className={s.glow} d="M-4 -8h8M-4 -14h8M-3.8 -20h7.6M-3.6 -26h7.2M-3.4 -32h6.8" />
        <path d="M0 -40v-7" />
      </>
    );
  if (art === "wheel")
    return (
      <>
        <path d="M-9 0 L0 -18 L9 0" fill="none" />
        <g transform="translate(0 -18)">
          <g className={s.wheel}>
            <circle r="15" fill="none" />
            {SPOKES.map((d) => (
              <g key={d} transform={`rotate(${d})`}>
                <path d="M0 0V-15" />
                <circle className={s.cabin} cy="-15" r="2.4" />
              </g>
            ))}
          </g>
        </g>
      </>
    );
  if (art === "hall") return <path d="M-14 0V-8Q0 -19 14 -8V0Z" />;
  if (art === "park")
    return (
      <g className={s.tree}>
        <circle cx="-7" cy="-7" r="5" />
        <circle cx="3" cy="-9" r="6.5" />
        <circle cx="11" cy="-6" r="4.5" />
      </g>
    );
  return (
    <>
      <path d="M-12 0V-13H3V0ZM3 0V-9H13V0Z" />
      <path className={s.glow} d="M-8 -9h7M-8 -5h7M6 -5h4" />
    </>
  );
}

export function NightWalk() {
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(STEPS.length - 1); // サーバーの表示は全体図
  const [live, setLive] = useState(false);
  const [unit, setUnit] = useState(2.2); // 画面の1pxが、地図の何単位か

  useEffect(() => {
    const el = root.current;
    const st = stage.current;
    if (!el || !st) return;
    const cards = [...el.querySelectorAll<HTMLElement>("[data-step]")];
    const paths = [...el.querySelectorAll<SVGPathElement>("[data-walk]")];
    const dot = el.querySelector<SVGGElement>("[data-dot]");
    const lengths = paths.map((p) => p.getTotalLength());
    const calm = matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;

    const draw = () => {
      raf = 0;
      // 地図が上に固定されるスマホでは、文章が出てくる画面の下の方を基準にする
      const line = innerHeight * (matchMedia("(min-width: 900px)").matches ? 0.55 : 0.78);
      const mids = cards.map((c) => {
        const r = c.getBoundingClientRect();
        return r.top + r.height / 2;
      });
      let i = mids.findIndex((m) => m > line);
      i = i === -1 ? cards.length - 1 : Math.max(0, i - 1);
      const next = Math.min(i + 1, cards.length - 1);
      const t = next === i ? 0 : Math.min(1, Math.max(0, (line - mids[i]) / (mids[next] - mids[i])));
      const at = (k: "south" | "west") => (calm.matches ? STEPS[t > 0.5 ? next : i][k] : STEPS[i][k] + (STEPS[next][k] - STEPS[i][k]) * t);
      const p = { south: at("south"), west: at("west") };
      paths.forEach((path, n) => {
        const k = path.dataset.walk as "south" | "west";
        path.style.strokeDasharray = `${lengths[n]}`;
        path.style.strokeDashoffset = `${lengths[n] * (1 - p[k])}`;
      });
      const west = p.west > 0.03; // デッキの方へ歩き出したら、光を移す
      const n = west ? paths.findIndex((x) => x.dataset.walk === "west") : paths.findIndex((x) => x.dataset.walk === "south");
      const pt = paths[n].getPointAtLength(lengths[n] * (west ? p.west : p.south));
      dot?.setAttribute("transform", `translate(${pt.x} ${pt.y})`);
      setStep(t > 0.5 ? next : i);
    };
    const ask = () => {
      raf ||= requestAnimationFrame(draw);
    };
    const size = new ResizeObserver(() => {
      setUnit(1000 / Math.min(st.clientWidth, st.clientHeight));
      ask();
    });
    size.observe(st);
    // 画面の近くにあるときだけ動かす
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        addEventListener("scroll", ask, { passive: true });
        ask();
      } else removeEventListener("scroll", ask);
    });
    io.observe(el);
    setLive(true);
    return () => {
      io.disconnect();
      size.disconnect();
      removeEventListener("scroll", ask);
      cancelAnimationFrame(raf);
    };
  }, []);

  const [cx, cy, k] = STEPS[step].cam;
  const px = unit / k; // 地図の中で「画面の1px」にあたる長さ
  return (
    <div ref={root} className={s.walk} data-live={live || undefined}>
      <div ref={stage} className={s.stage}>
        <svg viewBox="-500 -500 1000 1000" role="img" aria-labelledby="walk-title walk-desc" style={{ "--px": px } as CSSProperties}>
          <title id="walk-title">Kアリーナ横浜から、まわりの15軒のホテルまでの夜の地図（簡略図）</title>
          <desc id="walk-desc">会場を出る向きは2つ。南に出ると新高島駅・みなとみらい側の宿、高島水際線デッキを西へ渡ると横浜駅側の宿があります。</desc>
          <defs>
            <linearGradient id="walk-sea" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#0c4a6e" />
              <stop offset="1" stopColor="#0a2a52" />
            </linearGradient>
            <radialGradient id="walk-hall">
              <stop offset="0" stopColor="#ff5fa8" stopOpacity="0.85" />
              <stop offset="0.45" stopColor="#8b5cf6" stopOpacity="0.4" />
              <stop offset="1" stopColor="#8b5cf6" stopOpacity="0" />
            </radialGradient>
            <pattern id="walk-town" width="62" height="54" patternUnits="userSpaceOnUse" patternTransform="rotate(-27)">
              <rect x="5" y="5" width="22" height="17" rx="2" fill="#1a2358" />
              <rect x="33" y="5" width="23" height="28" rx="2" fill="#172050" />
              <rect x="5" y="28" width="22" height="20" rx="2" fill="#172050" />
              <rect x="33" y="38" width="23" height="11" rx="2" fill="#1a2358" />
              <rect x="10" y="10" width="3" height="3" fill="#ffd98a" opacity="0.6" />
              <rect x="44" y="14" width="3" height="3" fill="#ffd98a" opacity="0.4" />
              <rect x="18" y="38" width="3" height="3" fill="#9ed8ff" opacity="0.45" />
            </pattern>
          </defs>
          <g className={s.camera} style={{ transform: `scale(${k}) translate(${-cx}px, ${-cy}px)` }}>
            <rect x="-2600" y="-2600" width="5200" height="5200" fill="#10173f" />
            <rect x="-2600" y="-2600" width="5200" height="5200" fill="url(#walk-town)" />
            <path
              fill="url(#walk-sea)"
              d="M9 -375 L-112 -290 L-227 -200 L-322 -112 L-452 -16 L-670 102 L-612 120 L-396 28 L-253 -40 L-121 -117 L47 -148 L158 -151 L273 -115 L347 -3 L345 170 L440 330 L520 560 L700 720 L720 900 L560 1010 L640 1400 L2600 1400 L2600 -2600 L300 -2600 Z"
            />
            <g fill="none" stroke="#33407f" strokeLinecap="round" strokeLinejoin="round">
              <path strokeWidth="16" d="M-524 216 L-413 262 L-121 297 L123 308 L330 285" />
              <path strokeWidth="20" d="M-590 10 L-389 88 L-415 445 L-431 648" />
              <path strokeWidth="14" d="M-637 452 L-433 467 L-199 398 L123 308" />
              <path strokeWidth="26" d="M-217 -731 L-656 -157 L-690 266 L-703 490 L-495 868 L-49 1450" />
            </g>
            <path fill="none" stroke="#2f7d6a" strokeWidth="14" strokeLinecap="round" d="M-285 439 L-140 714 L0 900" />
            <path fill="none" stroke="#7a86c9" strokeWidth="9" d="M-263 -857 L-661 -358 L-850 -68 L-860 140 L-725 473 L-386 1097 L-213 1430" />
            <path fill="none" stroke="#6573c4" strokeWidth="5" strokeDasharray="16 12" d="M-850 -13 L-568 248 L-431 262 L-189 339 L85 845 L186 1148" />

            <circle r="230" fill="url(#walk-hall)" className={s.hall} />
            <path d="M-46 -46 L14 -62 L56 -22 L40 42 L-28 58 L-54 14 Z" fill="#1b1240" stroke="#ff8fc4" strokeWidth={2.5 * px} strokeLinejoin="round" />

            <path className={s.track} d={SOUTH} strokeWidth={9 * px} />
            <path className={s.track} d={WEST} strokeWidth={9 * px} />
            <path className={s.line} data-walk="south" d={SOUTH} strokeWidth={4 * px} />
            <path className={s.line} data-walk="west" d={WEST} strokeWidth={4 * px} />

            {LANDMARKS.filter((m) => !m.near || k > 0.7).map((m) => (
              <g key={m.name} transform={`translate(${m.x} ${m.y}) scale(${px})`} className={s.landmark}>
                <Landmark art={m.art} />
                {m.name.split("\n").map((line, i, all) => (
                  <text key={line} x={m.right ? 17 : 0} y={m.right ? 1 - (all.length - 1 - i) * 13 : m.below ? 14 : -19} textAnchor={m.right ? "start" : "middle"}>
                    {line}
                  </text>
                ))}
              </g>
            ))}
            <text className={s.sea} transform={`translate(230 -330) scale(${px})`} textAnchor="middle">
              横浜港
            </text>

            {PLACES.map((p) => (
              <g key={p.name} transform={`translate(${p.x} ${p.y})`} className={s.place}>
                <rect x={-5 * px} y={-5 * px} width={10 * px} height={10 * px} rx={2 * px} />
                <text y={-11 * px} textAnchor="middle">
                  {p.name}
                </text>
              </g>
            ))}
            <text className={s.arena} y={-74 - 4 * px} textAnchor="middle">
              Kアリーナ横浜
            </text>

            {HOTELS.map((h) => (
              <g key={h.id} transform={`translate(${h.x + (h.nudge ?? 0) * px} ${h.y})`} className={s.pin} data-lit={STEPS[step].lit.includes(h.side) || undefined}>
                <circle className={s.halo} r={21 * px} />
                <circle className={s.bulb} r={11 * px} />
                <text textAnchor="middle" dy="0.35em">
                  {h.no}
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
          <span className={s.scale} style={{ width: `${(200 / px).toFixed(1)}px` }}>
            200m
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
              {i > 0 && i < STEPS.length - 1 && i !== 3 && (
                <ul className={s.names}>
                  {HOTELS.filter((h) => h.side === STEPS[i].lit.at(-1)).map((h) => (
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
