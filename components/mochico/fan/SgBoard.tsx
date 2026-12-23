"use client";
// ============================================================
// シンガポール版のポスター：商品名を叩くと、欲しいものは丸で囲み、買ったものは線で消す
//   * 文字の大きさは価格に比例。予約と会場の価格を切り替えられる
//   * 選んだ内容は端末の外へ送らない。一覧ページへは ?pick=（番号）で「Want」だけを引き継ぐ
// ============================================================
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { SgGoods } from "@/lib/mochico/templates-sg";
import { trackCountryPick, trackMochicoCtaClick } from "@/lib/analytics/mochico";

type Mark = "" | "want" | "own";
type Price = "pre" | "booth";
const fmt = (n: number) => `S$${Math.round(n).toLocaleString("en-US")}`;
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
    el.current?.animate([{ transform: "scale(1.14) rotate(-1.5deg)" }, { transform: "none" }], { duration: 260, easing: "cubic-bezier(.2,1.5,.4,1)" });
    const t0 = performance.now();
    let id = requestAnimationFrame(function step(t) {
      const k = Math.min(1, Math.max(0, (t - t0) / 360));
      now.current = k < 1 ? from + (value - from) * (1 - (1 - k) ** 4) : value;
      setShown(now.current);
      if (k < 1) id = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(id);
  }, [value]);
  return <span ref={el} className="roll">{fmt(shown)}</span>;
}

export function SgBoard({ goods, listPath }: { goods: SgGoods[]; listPath: string }) {
  const [mode, setMode] = useState<"want" | "own">("want");
  const [price, setPrice] = useState<Price>("pre");
  const [marks, setMarks] = useState<Mark[]>(() => goods.map(() => ""));
  const [bar, setBar] = useState(false);
  const bill = useRef<HTMLDivElement>(null);
  const total = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);
  const stop = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };
  useEffect(() => stop, []);

  // 画面下の合計バー：最初の画面を過ぎたら出し、大きな合計が見えている間は隠す
  useEffect(() => {
    const hero = document.getElementById("sg-hero");
    const box = total.current;
    if (!hero || !box) return;
    let past = false;
    let seen = false;
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => {
        if (e.target === box) seen = e.isIntersecting;
        else past = !e.isIntersecting && e.boundingClientRect.top < 0;
      });
      setBar(past && !seen);
    });
    io.observe(hero);
    io.observe(box);
    return () => io.disconnect();
  }, []);

  const jolt = (sgd: number) => {
    if (still()) return;
    const n = 2 + Math.min(1, sgd / 140) * 9;
    bill.current?.animate(
      [0, 1, -1, 0.6, -0.4, 0].map((q) => ({ transform: `translate(${q * n}px,${-q * n * 0.5}px) rotate(${q * n * 0.05}deg)` })),
      { duration: 300, delay: 150 }
    );
  };
  const put = (i: number, m: Mark) => setMarks((prev) => prev.map((v, j) => (j === i ? m : v)));
  const tap = (i: number) => {
    trackCountryPick("sg");
    const on = marks[i] !== mode;
    put(i, on ? mode : "");
    if (!on) return;
    jolt(goods[i].pre);
    if (!still()) navigator.vibrate?.(12);
  };
  const all = () => {
    trackCountryPick("sg");
    stop();
    if (still()) {
      setMarks(goods.map(() => mode));
      return;
    }
    goods.forEach((_, i) =>
      timers.current.push(
        window.setTimeout(() => {
          put(i, mode);
          if (i % 7 === 0) jolt(140);
        }, i * 42)
      )
    );
  };
  const reset = () => {
    stop();
    setMarks(goods.map(() => ""));
  };

  const idx = (m: Mark) => marks.flatMap((v, i) => (v === m ? [i] : []));
  const want = idx("want");
  const own = idx("own");
  const any = want.length + own.length > 0;
  const sum = (a: number[], p: Price) => a.reduce((t, i) => t + goods[i][p], 0);
  const href = want.length ? `${listPath}?pick=${want.join(",")}` : listPath;

  return (
    <>
      <div className="tool">
        <div className="seg" role="group" aria-label="Marker">
          <button type="button" aria-pressed={mode === "want"} onClick={() => setMode("want")}>Want</button>
          <button type="button" aria-pressed={mode === "own"} onClick={() => setMode("own")}>Got it</button>
        </div>
        <div className="seg pr" role="group" aria-label="Price">
          <button type="button" aria-pressed={price === "pre"} onClick={() => setPrice("pre")}>Pre-order</button>
          <button type="button" aria-pressed={price === "booth"} onClick={() => setPrice("booth")}>At the booth</button>
        </div>
      </div>
      <div className="bill" ref={bill}>
        {goods.map((g, i) => (
          <button
            key={g.name}
            type="button"
            className={`g ${marks[i]}`}
            aria-pressed={marks[i] !== ""}
            style={{ "--s": Math.round(12 + 68 * Math.sqrt(g.pre / 290)) } as React.CSSProperties}
            onClick={() => tap(i)}
          >
            {g.name} <small>{fmt(g[price])}</small>
            {marks[i] && <span className="sr">, {marks[i] === "want" ? "want" : "got it"}</span>}
            {marks[i] === "want" && (
              <svg className="c" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                <path d="M62 5C28-3 1 18 2 52s28 48 56 45 42-26 40-52S70 1 34 9" />
              </svg>
            )}
            {marks[i] === "own" && (
              <svg className="x" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                <path d="M0 66C30 34 60 60 100 26 66 62 34 58 6 88" />
              </svg>
            )}
          </button>
        ))}
      </div>
      <div className="ops">
        <button type="button" onClick={all}>Take it all</button>
        <button type="button" onClick={reset}>Start over</button>
      </div>
      <div className="dmg" ref={total}>
        <h3>The damage</h3>
        <p className="f tot"><Roll value={sum(want, price)} /></p>
        <div>
          <dl>
            <div><dt>{price === "pre" ? "Saved by pre-ordering" : "Extra for buying at the booth"}</dt><dd>{fmt(sum(want, "booth") - sum(want, "pre"))}</dd></div>
            <div><dt>Already paid</dt><dd>{fmt(sum(own, price))}</dd></div>
            <div><dt>Completion rate</dt><dd aria-live="polite">{own.length} / {goods.length} ({Math.round((own.length / goods.length) * 100)}%)</dd></div>
          </dl>
          <Link className="go v" href={href} prefetch={false} onClick={() => trackMochicoCtaClick("hero")}>Open the full list</Link>
          <p className="fine">Look without an account. Log in only when you want to save it as yours.</p>
        </div>
      </div>
      <div className={bar ? "bar on" : "bar"} inert={!bar}>
        <div className="in">
          <p>
            {any ? `Want ${want.length}, got ${own.length}` : `All ${goods.length}`}
            {price === "pre" ? ", pre-order" : ", at the booth"}
            <b><Roll value={sum(any ? want : goods.map((_, i) => i), price)} /></b>
          </p>
          <Link href={href} prefetch={false} onClick={() => trackMochicoCtaClick("dock")}>Open list</Link>
        </div>
      </div>
    </>
  );
}

/** ダブったカードの数を数える小さなデモ */
export function DoublesCounter({ label, start }: { label: string; start: number }) {
  const [n, setN] = useState(start);
  const num = useRef<HTMLElement>(null);
  const add = (d: number) => {
    setN((v) => Math.max(0, v + d));
    if (!still()) num.current?.animate([{ transform: "scale(1.8)" }, { transform: "none" }], 200);
  };
  return (
    <span className="q">
      <button type="button" onClick={() => add(-1)} aria-label={`One fewer ${label}`}>−</button>
      <b ref={num} aria-live="polite">{n}</b>
      <button type="button" onClick={() => add(1)} aria-label={`One more ${label}`}>+</button>
    </span>
  );
}
