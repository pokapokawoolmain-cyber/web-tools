"use client";
// ============================================================
// 韓国版の「トップローダー飾り（탑꾸）」：グッズを押すとステッカーが貼られ、ウォンの合計と収集率が動く
//   * スマホではケースを固定しない（選ぶ面積を優先）。選んでいる間は、切り替えと合計だけを画面下に出す
//   * 選んだ内容は端末の外へ送らない。一覧ページへは ?pick=（番号）で「살래」だけを引き継ぐ
// ============================================================
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { KrGoods } from "@/lib/mochico/fan-kr";
import { trackCountryPick, trackMochicoCtaClick } from "@/lib/analytics/mochico";
import { KrMascot, KrSticker } from "./KrSticker";

type Mark = "" | "want" | "own";
type Mode = "want" | "own";
const LABEL: Record<Mode, string> = { want: "살래", own: "보유" };
/** ケースの中の置き場所（%）。マスコットのいる中央を空けている */
const SPOTS = [[12, 28], [88, 28], [13, 74], [87, 76], [30, 20], [70, 20], [31, 82], [69, 83], [50, 25], [20, 51], [80, 51], [50, 85], [33, 52], [67, 52], [7, 50], [93, 51], [41, 17], [59, 87], [24, 88], [80, 14], [40, 75]];
const num = (n: number) => Math.round(n).toLocaleString("en-US");
const still = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** 前の金額から新しい金額へ、数字を回す */
function Roll({ value }: { value: number }) {
  const [shown, setShown] = useState(value);
  const now = useRef(value);
  const el = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const from = now.current;
    if (from === value) return;
    if (still()) {
      now.current = value;
      setShown(value);
      return;
    }
    el.current?.animate([{ transform: "scale(1.16)" }, { transform: "none" }], { duration: 260, easing: "cubic-bezier(.2,1.7,.4,1)" });
    const t0 = performance.now();
    let id = requestAnimationFrame(function step(t) {
      const k = Math.min(1, Math.max(0, (t - t0) / 420));
      now.current = k < 1 ? from + (value - from) * (1 - (1 - k) ** 4) : value;
      setShown(now.current);
      if (k < 1) id = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(id);
  }, [value]);
  return <span ref={el} className="roll">₩{num(shown)}</span>;
}

function Seg({ mode, onChange }: { mode: Mode; onChange: (m: Mode) => void }) {
  return (
    <div className="seg" role="group" aria-label="스티커 종류">
      {(["want", "own"] as const).map((m) => (
        <button key={m} type="button" data-m={m} aria-pressed={mode === m} onClick={() => onChange(m)}>{LABEL[m]}</button>
      ))}
    </div>
  );
}

export function KrBoard({ goods, perYen, listPath }: { goods: KrGoods[]; perYen: number; listPath: string }) {
  const n = goods.length;
  const [mode, setMode] = useState<Mode>("want");
  /** 最初は「全部そろえた状態」を見せる。1つでも触ったら空のケースから始める */
  const [demo, setDemo] = useState(true);
  const [marks, setMarks] = useState<Mark[]>(() => goods.map(() => ""));
  /** 一度でも貼ったステッカー（はがれる動きを出すため） */
  const [seen, setSeen] = useState<boolean[]>(() => goods.map(() => true));
  const [spots, setSpots] = useState(() => goods.map((_, i) => ({ at: i % SPOTS.length, r: ((i * 47) % 44) - 22 })));
  const [bar, setBar] = useState<"" | "on" | "on pick">("");
  const box = useRef<HTMLDivElement>(null);
  const pad = useRef<HTMLUListElement>(null);
  const timers = useRef<number[]>([]);
  const stop = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };
  useEffect(() => stop, []);

  // 画面下のバー：選んでいる間は切り替えと合計、通り過ぎたら合計と一覧へのボタン
  useEffect(() => {
    const play = document.getElementById("play");
    const list = pad.current;
    if (!play || !list) return;
    let picking = false;
    let past = false;
    const io = new IntersectionObserver(
      (es) => {
        es.forEach((e) => {
          if (e.target === list) picking = e.isIntersecting;
          else past = !e.isIntersecting && e.boundingClientRect.top < 0;
        });
        setBar(picking ? "on pick" : past ? "on" : "");
      },
      { rootMargin: "0px 0px -90px" }
    );
    io.observe(list);
    io.observe(play);
    return () => io.disconnect();
  }, []);

  const jolt = (yen: number) => {
    if (still()) return;
    const k = 2 + Math.min(1, yen / 12000) * 7;
    box.current?.animate(
      [{ transform: "none" }, { transform: `scale(${1 + k / 300},${1 - k / 200}) rotate(${k / 5}deg)` }, { transform: `scale(${1 - k / 400},${1 + k / 300}) rotate(${-k / 7}deg)` }, { transform: "none" }],
      { duration: 380, delay: 130 }
    );
  };
  const put = (i: number, m: Mark) => {
    setMarks((prev) => prev.map((v, j) => (j === i ? m : v)));
    if (m) setSeen((prev) => (prev[i] ? prev : prev.map((v, j) => v || j === i)));
  };
  const clear = () => {
    stop();
    // いま貼ってあるものだけがはがれて落ちる
    setSeen(goods.map((_, i) => demo || marks[i] !== ""));
    setMarks(goods.map(() => ""));
    setDemo(false);
  };
  const tap = (i: number, el: HTMLElement) => {
    trackCountryPick("kr");
    stop();
    if (demo) clear();
    const on = demo || marks[i] !== mode;
    put(i, on ? mode : "");
    if (still()) return;
    el.querySelector("svg")?.animate([{ transform: "none" }, { transform: "scale(1.3,.75)" }, { transform: "scale(.88,1.18)" }, { transform: "none" }], 320);
    if (!on) return;
    jolt(goods[i].yen);
    navigator.vibrate?.(12);
  };
  const all = () => {
    trackCountryPick("kr");
    stop();
    if (still()) {
      setDemo(false);
      setMarks(goods.map(() => mode));
      return;
    }
    if (demo) clear();
    goods.forEach((_, i) =>
      timers.current.push(
        window.setTimeout(() => {
          put(i, mode);
          if (i === n - 1) jolt(15000);
        }, i * 50)
      )
    );
  };
  const mix = () => {
    const o = spots.map((s) => s.at);
    for (let i = o.length - 1; i; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [o[i], o[j]] = [o[j], o[i]];
    }
    setSpots(o.map((at) => ({ at, r: Math.round(Math.random() * 50 - 25) })));
  };

  const idx = (m: Mark) => marks.flatMap((v, i) => (v === m ? [i] : []));
  const want = idx("want");
  const own = idx("own");
  const any = want.length + own.length > 0;
  const yen = (demo ? goods.map((_, i) => i) : want).reduce((t, i) => t + goods[i].yen, 0);
  const href = want.length ? `${listPath}?pick=${want.join(",")}` : listPath;

  const loader = (first: boolean) => (
    <div className={first && demo ? "tl first" : "tl"} ref={first ? box : undefined} aria-hidden="true">
      <KrMascot />
      {goods.map((g, i) => {
        const k = Math.sqrt(g.yen / 15000);
        const [x, y] = SPOTS[spots[i].at];
        const on = demo || marks[i] !== "";
        return (
          <span
            key={g.art}
            className={`s ${on ? "stuck" : seen[i] ? "off" : ""} ${marks[i]}`}
            style={{ "--w": `clamp(44px,${(11 + k * 13).toFixed(1)}%,${Math.round(86 + k * 90)}px)`, "--x": `${x}%`, "--y": `${y}%`, "--r": `${spots[i].r}deg`, "--i": i } as React.CSSProperties}
          >
            <KrSticker art={g.art} />
          </span>
        );
      })}
    </div>
  );

  return (
    <>
      <div className="case">
        {loader(true)}
        <div className="read">
          <p>
            {demo ? `공식 ${n}종, 하나씩 다 샀을 때` : any ? `살래 ${want.length}종 · 보유 ${own.length}종, 앞으로 쓸 돈` : "아직 텅 빈 탑로더. 지갑은 무사해요."}
            <b><Roll value={yen * perYen} /></b>
          </p>
          <p className="rt">수집률<b aria-live="polite">{own.length}/{n}</b></p>
        </div>
      </div>
      <div className="cta">
        <p className="sub">일본 공식가 ¥{num(yen)} 환산, 대략적인 금액</p>
        <a className="go" href="#sheet" onClick={clear}>내 것만 붙여 보기</a>
        <p className="fine">내한 공연 MD의 원화 가격과 판매 시간은 아직 공개되지 않았어요(12/23 확인). 지금은 일본 공식 가격으로 계산했어요.</p>
      </div>
      <div className="sheet" id="sheet">
        <h2>탑꾸하듯 붙이면 계산 끝</h2>
        <p className="lead">사고 싶은 굿즈를 톡 누르세요. 한 번 더 누르면 떼어져요. 가입은 필요 없어요.</p>
        <div className="tool">
          <Seg mode={mode} onChange={setMode} />
          <button type="button" className="all" onClick={all}>싹쓸이!</button>
          <button type="button" className="rst" onClick={clear}>다 떼기</button>
        </div>
        <ul className="pad" ref={pad}>
          {goods.map((g, i) => (
            <li key={g.art}>
              <button type="button" className={`g ${marks[i]}`} aria-pressed={marks[i] !== ""} onClick={(e) => tap(i, e.currentTarget)}>
                <KrSticker art={g.art} />
                <span className="n">{g.name}</span>
                <span className="t">₩{num(g.yen * perYen)}</span>
                <span className="y">¥{num(g.yen)}</span>
                {marks[i] && <span className="st">{LABEL[marks[i] as Mode]}</span>}
              </button>
            </li>
          ))}
        </ul>
        <div className="mine">
          <h2>내 탑로더 완성!</h2>
          {loader(false)}
          <button type="button" className="mix" onClick={mix}>다시 섞기</button>
        </div>
        <div className="done">
          <Link className="go v" href={href} prefetch={false} onClick={() => trackMochicoCtaClick("hero")}>전체 리스트 열기</Link>
          <p className="fine">로그인 없이 볼 수 있어요. 내 걸로 저장할 때만 로그인하면 돼요.</p>
        </div>
      </div>
      <div className={`bar ${bar}`} inert={!bar}>
        <div className="in">
          <Seg mode={mode} onChange={setMode} />
          <p>
            {demo ? `공식 ${n}종 전부` : `살래 ${want.length}종 · 보유 ${own.length}종`}
            <b><Roll value={yen * perYen} /></b>
          </p>
          <Link href={href} prefetch={false} onClick={() => trackMochicoCtaClick("dock")}>리스트 열기</Link>
        </div>
      </div>
    </>
  );
}

/** ダブったガチャの数を数える小さなデモ */
export function GachaCount({ label, start }: { label: string; start: number }) {
  const [n, setN] = useState(start);
  const el = useRef<HTMLElement>(null);
  const add = (d: number) => {
    setN((v) => Math.max(0, v + d));
    if (!still()) el.current?.animate([{ transform: "scale(1.7,.7)" }, { transform: "none" }], 260);
  };
  return (
    <span className="q">
      <button type="button" onClick={() => add(-1)} aria-label={`${label} 하나 빼기`}>−</button>
      <b ref={el} aria-live="polite">{n}</b>
      <button type="button" onClick={() => add(1)} aria-label={`${label} 하나 더하기`}>+</button>
    </span>
  );
}
