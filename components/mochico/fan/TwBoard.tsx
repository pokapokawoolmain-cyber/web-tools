"use client";
// ============================================================
// 台湾版の「叩く売り場」：ハンコ（想買／已入手）を選んでグッズを叩くと、合計・入手率・レシートが動く
//   * 高いグッズほど大きく揺れる。動きを減らす設定の人には動かさず、結果だけ出す
//   * 選んだ内容は端末の外へ送らない。一覧ページへは ?pick=（番号）で「想買」だけを引き継ぐ
// ============================================================
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { GoodsSticker, type ArtKey } from "./GoodsStickers";
import { trackCountryPick, trackMochicoCtaClick } from "@/lib/analytics/mochico";

type Mark = "" | "want" | "own";
interface Goods {
  name: string;
  yen: number;
  art: ArtKey;
}
const fmt = (n: number) => Math.round(n).toLocaleString("en-US");
const still = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const Arrow = () => (
  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
    <path d="M3 10h13M10 4l6 6-6 6" />
  </svg>
);

/** 前の金額から新しい金額へ、数字を回す */
function Roll({ value }: { value: number }) {
  const [shown, setShown] = useState(value);
  const now = useRef(value);
  useEffect(() => {
    const from = now.current;
    if (from === value) return;
    if (still()) {
      now.current = value;
      setShown(value);
      return;
    }
    const t0 = performance.now();
    let id = requestAnimationFrame(function step(t) {
      const k = Math.min(1, Math.max(0, (t - t0) / 420));
      now.current = k < 1 ? from + (value - from) * (1 - (1 - k) ** 4) : value;
      setShown(now.current);
      if (k < 1) id = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(id);
  }, [value]);
  return <>NT${fmt(shown)}</>;
}

export function TwBoard({ goods, perYen, listPath }: { goods: Goods[]; perYen: number; listPath: string }) {
  const [mode, setMode] = useState<"want" | "own">("want");
  const [marks, setMarks] = useState<Mark[]>(() => goods.map(() => ""));
  const [bar, setBar] = useState(false);
  const wall = useRef<HTMLUListElement>(null);
  const receipt = useRef<HTMLElement>(null);
  const timers = useRef<number[]>([]);
  const stop = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };
  useEffect(() => stop, []);

  // 画面下の合計バー：最初の画面を過ぎたら出し、レシートが見えている間は隠す
  useEffect(() => {
    const hero = document.getElementById("tw-hero-go");
    const rc = receipt.current;
    if (!hero || !rc) return;
    let past = false;
    let seen = false;
    const io = new IntersectionObserver(
      (es) => {
        es.forEach((e) => {
          if (e.target === rc) seen = e.isIntersecting;
          else past = !e.isIntersecting && e.boundingClientRect.top < 0;
        });
        setBar(past && !seen);
      },
      { rootMargin: "0px 0px -120px 0px" }
    );
    io.observe(hero);
    io.observe(rc);
    return () => io.disconnect();
  }, []);

  const hit = (i: number, m: "want" | "own") => {
    const b = wall.current?.querySelectorAll<HTMLElement>(".g")[i];
    if (!b || still()) return;
    const k = Math.min(1, goods[i].yen / 12000);
    b.querySelector(".st b")?.animate([{ transform: "scale(3.2) rotate(24deg)", opacity: 0 }, { transform: "scale(.86)", opacity: 1, offset: 0.6 }, { transform: "none" }], { duration: 240, easing: "ease-in" });
    b.animate([{ transform: "none" }, { transform: `translateY(${4 + k * 10}px) rotate(${(i % 2 ? 1 : -1) * (1 + k * 5)}deg) scale(.95)`, offset: 0.45 }, { transform: "none" }], {
      duration: 300,
      delay: 110,
      easing: "cubic-bezier(.3,1.6,.5,1)",
    });
    const p = document.createElement("span");
    p.className = m === "own" ? "pop o" : "pop";
    p.setAttribute("aria-hidden", "true");
    p.textContent = (m === "own" ? "" : "+") + fmt(goods[i].yen * perYen);
    b.append(p);
    const s = 1 + k * 0.5;
    p.animate(
      [
        { transform: "translate(-50%,10px) scale(.4)" },
        { transform: `translate(-50%,-26px) scale(${s}) rotate(-6deg)`, offset: 0.3 },
        { transform: `translate(-50%,-34px) scale(${s}) rotate(-6deg)`, offset: 0.75 },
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
    trackCountryPick("tw");
    const on = marks[i] !== mode;
    put(i, on ? mode : "");
    if (!on) return;
    hit(i, mode);
    quake(Math.min(1, goods[i].yen / 12000));
    if (!still()) navigator.vibrate?.(goods[i].yen > 8000 ? 35 : 12);
  };
  const all = () => {
    trackCountryPick("tw");
    stop();
    if (still()) {
      setMarks(goods.map(() => mode));
      return;
    }
    marks.forEach((v, i) => {
      if (v === mode) return;
      timers.current.push(
        window.setTimeout(() => {
          put(i, mode);
          hit(i, mode);
        }, i * 48)
      );
    });
    timers.current.push(window.setTimeout(() => quake(1), goods.length * 48));
  };
  const reset = () => {
    stop();
    setMarks(goods.map(() => ""));
  };

  const idx = (m: Mark) => marks.flatMap((v, i) => (v === m ? [i] : []));
  const want = idx("want");
  const own = idx("own");
  const yen = (a: number[]) => a.reduce((t, i) => t + goods[i].yen, 0);
  const any = want.length + own.length > 0;
  const rate = Math.round((own.length / goods.length) * 100);
  // 選んだものがあれば引き継ぐ。無ければ全点のまま開く
  const href = want.length ? `${listPath}?pick=${want.join(",")}` : listPath;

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
              <li key={g.name}>
                <button type="button" className={`g ${marks[i]}`} onClick={() => tap(i)}>
                  <GoodsSticker art={g.art} />
                  <span className="n">{g.name}</span>
                  <span className="t">NT${fmt(g.yen * perYen)}</span>
                  <span className="y">¥{fmt(g.yen)}</span>
                  <span className="st">
                    <b>{marks[i] === "own" ? "已入手" : marks[i] === "want" ? "想買" : ""}</b>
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
              {!any && <li className="e">還沒下手，荷包平安。</li>}
              {want.map((i) => (
                <li key={i}>
                  <span>{goods[i].name}</span>
                  <span>{fmt(goods[i].yen * perYen)}</span>
                </li>
              ))}
              {own.map((i) => (
                <li key={i} className="o">
                  <span>{goods[i].name}（已入手）</span>
                  <span>{fmt(goods[i].yen * perYen)}</span>
                </li>
              ))}
            </ul>
            <p className="sum">
              <span>還要噴</span>
              <b>
                <Roll value={yen(want) * perYen} />
              </b>
            </p>
            <p className="sum s">
              <span>日圓定價</span>
              <span>¥{fmt(yen(want))}</span>
            </p>
            <p className="sum s">
              <span>已經噴了</span>
              <span>NT${fmt(yen(own) * perYen)}</span>
            </p>
            <div className="meter" aria-hidden="true">
              <i style={{ transform: `scaleX(${own.length / goods.length})` }} />
            </div>
            <p className="rate">
              <span>入手率</span>
              <span aria-live="polite">
                {own.length} / {goods.length} 款（{rate}%）
              </span>
            </p>
          </div>
          <Link className="go pk" href={href} prefetch={false} onClick={() => trackMochicoCtaClick("hero")}>
            打開完整清單
            <Arrow />
          </Link>
          <p className="fine">免登入就能看。想存成自己的，再登入就好。</p>
        </aside>
      </div>
      <div className={bar ? "bar on" : "bar"} inert={!bar}>
        <div className="in">
          <p>
            {any ? `想買 ${want.length} 款・已入手 ${own.length} 款` : `全包 ${goods.length} 款`}
            <b>
              <Roll value={yen(any ? want : goods.map((_, i) => i)) * perYen} />
            </b>
          </p>
          <Link href={href} prefetch={false} onClick={() => trackMochicoCtaClick("dock")}>
            打開清單
            <Arrow />
          </Link>
        </div>
      </div>
    </>
  );
}

/** 「扭蛋又扭到同一款」の数を数える小さなデモ */
export function GachaCounter({ label, start }: { label: string; start: number }) {
  const [n, setN] = useState(start);
  const num = useRef<HTMLElement>(null);
  const add = (d: number) => {
    setN((v) => Math.max(0, v + d));
    if (!still()) num.current?.animate([{ transform: "scale(1.8)" }, { transform: "none" }], 200);
  };
  return (
    <span className="q">
      <button type="button" onClick={() => add(-1)} aria-label={`${label}少一個`}>
        −
      </button>
      <b ref={num} aria-live="polite">
        {n}
      </b>
      <button type="button" onClick={() => add(1)} aria-label={`${label}多一個`}>
        ＋
      </button>
    </span>
  );
}
