"use client";
// ============================================================
// 台湾版の「叩く売り場」：ハンコ（想買／已入手）を選んでグッズを押すと、金額・取得率・レシートが動く
//   * 結果は保存しない。一覧へ進むときだけ、押したグッズの番号を ?pick= で渡す
//   * 動きを減らす設定の人には、動きなしで同じ結果を出す
// ============================================================
import { useCallback, useEffect, useRef, useState } from "react";
import { trackMochicoCtaClick, type MochicoCtaPlacement } from "@/lib/analytics/mochico";
import { TW_LIST_PATH, ntd, num, type TwGoods } from "@/lib/mochico/tw/shared";
import { Art } from "./art";
import { ArrowRight } from "./icons";

type Mark = "" | "want" | "own";
const still = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** 数字が転がって増減する表示 */
function Roll({ value }: { value: number }) {
  const ref = useRef<HTMLElement>(null);
  const shown = useRef(value);
  useEffect(() => {
    const el = ref.current;
    const from = shown.current;
    if (!el || from === value) return;
    if (still()) {
      shown.current = value;
      el.textContent = `NT$${num(value)}`;
      return;
    }
    const t0 = performance.now();
    let id = requestAnimationFrame(function step(t) {
      const k = Math.min(1, Math.max(0, (t - t0) / 420));
      const v = from + (value - from) * (1 - (1 - k) ** 4);
      shown.current = v;
      el.textContent = `NT$${num(v)}`;
      if (k < 1) id = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(id);
  }, [value]);
  // 表示は上の effect が書き換えるので、最初の値だけを描画する
  const [initial] = useState(value);
  return <b ref={ref}>{`NT$${num(initial)}`}</b>;
}

export function TwListLink({ placement, className, pick, children }: { placement: MochicoCtaPlacement; className?: string; pick?: number[]; children: React.ReactNode }) {
  return (
    <a href={pick?.length ? `${TW_LIST_PATH}?pick=${pick.join(",")}` : TW_LIST_PATH} className={className} onClick={() => trackMochicoCtaClick(placement)}>
      {children}
    </a>
  );
}

export function TwBoard({ goods, perYen }: { goods: TwGoods[]; perYen: number }) {
  const [mode, setMode] = useState<Exclude<Mark, "">>("want");
  const [marks, setMarks] = useState<Mark[]>(() => goods.map(() => ""));
  const [barOn, setBarOn] = useState(false);
  const cells = useRef<(HTMLButtonElement | null)[]>([]);
  const wall = useRef<HTMLUListElement>(null);
  const receipt = useRef<HTMLElement>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const stop = useCallback(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  }, []);
  useEffect(() => stop, [stop]);

  // 下の合計バー：最初の画面を過ぎてから出し、レシートとページ末尾が見えている間は隠す
  useEffect(() => {
    const hero = document.querySelector(".mtw .hero .go");
    const foot = document.querySelector(".mtw .foot");
    const rc = receipt.current;
    if (!hero || !foot || !rc) return;
    let past = false;
    let rcIn = false;
    let footIn = false;
    const io = new IntersectionObserver(
      (es) => {
        for (const e of es) {
          const above = !e.isIntersecting && e.boundingClientRect.top < 0;
          if (e.target === rc) rcIn = e.isIntersecting;
          else if (e.target === foot) footIn = e.isIntersecting || above;
          else past = above;
        }
        setBarOn(past && !rcIn && !footIn);
      },
      { rootMargin: "0px 0px -120px 0px" }
    );
    [hero, foot, rc].forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const hit = (i: number, m: Mark) => {
    const b = cells.current[i];
    if (!b || still()) return;
    const k = Math.min(1, goods[i].yen / 12000);
    b.querySelector(".st b")?.animate(
      [{ transform: "scale(3.2) rotate(24deg)", opacity: 0 }, { transform: "scale(.86)", opacity: 1, offset: 0.6 }, { transform: "none" }],
      { duration: 240, easing: "ease-in" }
    );
    b.animate(
      [{ transform: "none" }, { transform: `translateY(${4 + k * 10}px) rotate(${(i % 2 ? 1 : -1) * (1 + k * 5)}deg) scale(.95)`, offset: 0.45 }, { transform: "none" }],
      { duration: 300, delay: 110, easing: "cubic-bezier(.3,1.6,.5,1)" }
    );
    const p = document.createElement("span");
    p.className = m === "own" ? "pop o" : "pop";
    p.setAttribute("aria-hidden", "true");
    p.textContent = `${m === "own" ? "" : "+"}${num(goods[i].yen * perYen)}`;
    b.append(p);
    const size = 1 + k * 0.5;
    p.animate(
      [
        { transform: "translate(-50%,10px) scale(.4)" },
        { transform: `translate(-50%,-26px) scale(${size}) rotate(-6deg)`, offset: 0.3 },
        { transform: `translate(-50%,-34px) scale(${size}) rotate(-6deg)`, offset: 0.75 },
        { transform: "translate(-50%,-70px) scale(.6)", opacity: 0 },
      ],
      { duration: 800 }
    ).onfinish = () => p.remove();
  };
  const quake = (k: number) => {
    if (still()) return;
    const n = 2 + k * 9;
    wall.current?.animate(
      [0, 1, -1, 0.7, -0.6, 0.3, 0].map((q) => ({ transform: `translate(${q * n}px,${-q * n * 0.6}px)` })),
      { duration: 260 + k * 180, delay: 120 }
    );
  };
  const put = (i: number, m: Mark) => setMarks((prev) => prev.map((v, j) => (j === i ? m : v)));

  const tap = (i: number) => {
    const on = marks[i] !== mode;
    put(i, on ? mode : "");
    if (!on) return;
    hit(i, mode);
    quake(Math.min(1, goods[i].yen / 12000));
    navigator.vibrate?.(goods[i].yen > 8000 ? 35 : 12);
  };
  const all = () => {
    stop();
    const m = mode;
    if (still()) {
      setMarks(goods.map(() => m));
      return;
    }
    marks.forEach((v, i) => {
      if (v === m) return;
      timers.current.push(
        setTimeout(() => {
          put(i, m);
          hit(i, m);
        }, i * 48)
      );
    });
    timers.current.push(setTimeout(() => quake(1), goods.length * 48));
  };
  const reset = () => {
    stop();
    setMarks(goods.map(() => ""));
  };

  const idx = (m: Mark) => marks.flatMap((v, i) => (v === m ? [i] : []));
  const sum = (a: number[]) => a.reduce((t, i) => t + goods[i].yen, 0);
  const want = idx("want");
  const own = idx("own");
  const picked = [...want, ...own].sort((a, b) => a - b);
  const total = goods.reduce((t, g) => t + g.yen, 0);
  const n = goods.length;

  return (
    <>
      <div className="cols">
        <div>
          <div className="tools">
            <div className="seg" role="group" aria-label="選擇印章">
              <button type="button" data-m="want" aria-pressed={mode === "want"} onClick={() => setMode("want")}>
                想買
              </button>
              <button type="button" data-m="own" aria-pressed={mode === "own"} onClick={() => setMode("own")}>
                已入手
              </button>
            </div>
            <button type="button" className="all" onClick={all}>
              全包！
            </button>
            <button type="button" className="rst" onClick={reset}>
              重來
            </button>
          </div>
          <ul className="wall" ref={wall}>
            {goods.map((g, i) => (
              <li key={g.jaName}>
                <button
                  type="button"
                  ref={(el) => {
                    cells.current[i] = el;
                  }}
                  className={marks[i] ? `g ${marks[i]}` : "g"}
                  onClick={() => tap(i)}
                >
                  <Art k={g.art} />
                  <span className="n">{g.name}</span>
                  <span className="t">{ntd(g.yen, perYen)}</span>
                  <span className="y">¥{num(g.yen)}</span>
                  <span className="st">
                    <b>{marks[i] === "own" ? "已入手" : marks[i] ? "想買" : ""}</b>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
        <aside className="rc" ref={receipt} aria-label="敗家明細">
          <div className="paper2">
            <h3>敗家明細</h3>
            <p>米津玄師 GHOST 周邊</p>
            <ul className="ls" tabIndex={0} aria-label="已蓋章的周邊">
              {picked.length === 0 && <li className="e">還沒下手，荷包平安。</li>}
              {want.map((i) => (
                <li key={i}>
                  <span>{goods[i].name}</span>
                  <span>{num(goods[i].yen * perYen)}</span>
                </li>
              ))}
              {own.map((i) => (
                <li key={i} className="o">
                  <span>{goods[i].name}（已入手）</span>
                  <span>{num(goods[i].yen * perYen)}</span>
                </li>
              ))}
            </ul>
            <p className="sum">
              <span>還要噴</span>
              <Roll value={sum(want) * perYen} />
            </p>
            <p className="sum s">
              <span>日圓定價</span>
              <span>¥{num(sum(want))}</span>
            </p>
            <p className="sum s">
              <span>已經噴了</span>
              <span>{ntd(sum(own), perYen)}</span>
            </p>
            <div className="meter">
              <i style={{ transform: `scaleX(${own.length / n})` }} />
            </div>
            <p className="rate">
              <span>入手率</span>
              <span aria-live="polite">
                {own.length} / {n} 款（{Math.round((own.length / n) * 100)}%）
              </span>
            </p>
          </div>
          <TwListLink placement="tw_board" className="go pk" pick={picked}>
            打開完整清單
            <ArrowRight />
          </TwListLink>
          <p className="fine">免登入就能看。想存成自己的，再登入就好。</p>
        </aside>
      </div>
      <div className={barOn ? "bar on" : "bar"} inert={!barOn}>
        <div className="in">
          <p>
            <span>{picked.length ? `想買 ${want.length} 款・已入手 ${own.length} 款` : `全包 ${n} 款`}</span>
            <Roll value={(picked.length ? sum(want) : total) * perYen} />
          </p>
          <TwListLink placement="tw_dock" pick={picked}>
            打開清單
            <ArrowRight />
          </TwListLink>
        </div>
      </div>
    </>
  );
}

/** ランダム商品の数を絵柄ごとに数える見本 */
export function TwCounter({ label, start }: { label: string; start: number }) {
  const [n, setN] = useState(start);
  const ref = useRef<HTMLElement>(null);
  const add = (d: number) => {
    setN((v) => Math.max(0, v + d));
    if (!still()) ref.current?.animate([{ transform: "scale(1.8)" }, { transform: "none" }], 200);
  };
  return (
    <span className="q">
      <button type="button" aria-label={`${label}少一個`} onClick={() => add(-1)}>
        −
      </button>
      <b ref={ref} aria-live="polite">
        {n}
      </b>
      <button type="button" aria-label={`${label}多一個`} onClick={() => add(1)}>
        ＋
      </button>
    </span>
  );
}
