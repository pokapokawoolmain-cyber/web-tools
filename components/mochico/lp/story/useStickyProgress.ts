"use client";
// ============================================================
// 画面固定（sticky）の場面で、スクロール位置から進捗 p（0〜1）を1つだけ求めて render に渡す
//   * rAF で1フレーム1回だけ描画。React の再描画はしない（render が style を直接書く）
//   * 幅・向きが変わったときだけ measure をやり直す（アドレスバーの伸縮では測り直さない）
//   * 画面外では root[data-offscreen=true]（CSS の常時アニメーションを止める用）
//   * 動きを減らす設定・JS 不可のときは root[data-motion=static]（完成形を静的に並べる）
//   * 片付け：listener / observer / rAF をアンマウントで全部外す
// ============================================================
import { useEffect, type RefObject } from "react";

export const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
/** a〜b の区間での進み具合（0〜1） */
export const span = (p: number, a: number, b: number) => clamp01((p - a) / (b - a));
export const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

/** 同じ値は書き込まないスタイル書き込み（iPhone で毎フレームのスタイル再計算を避ける） */
export function makePut() {
  const cache = new WeakMap<HTMLElement, Record<string, string>>();
  return (el: HTMLElement, prop: string, val: string) => {
    let c = cache.get(el);
    if (!c) cache.set(el, (c = {}));
    if (c[prop] === val) return;
    c[prop] = val;
    el.style.setProperty(prop, val);
  };
}
export const r3 = (v: number) => Math.round(v * 1000) / 1000;
export const r1 = (v: number) => Math.round(v * 10) / 10;

/** JS より先に「動きあり」の初期配置にするインラインスクリプト（4秒で演出が始まらなければ静的に戻す） */
export const MOTION_BOOT_SCRIPT = `(function(){try{var r=document.currentScript.parentNode;if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;r.setAttribute("data-motion","on");setTimeout(function(){if(r.getAttribute("data-ready")!=="true")r.setAttribute("data-motion","static")},4000)}catch(e){}})();`;

export interface StickyScene {
  /** 変形を外した素の配置で測る。戻り値は render に渡される */
  measure: (stage: HTMLElement) => void;
  render: (p: number) => void;
}

export function useStickyProgress(rootRef: RefObject<HTMLElement | null>, setup: (root: HTMLElement, stage: HTMLElement) => StickyScene) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches || root.dataset.motion !== "on") {
      root.dataset.motion = "static";
      return;
    }
    const stage = root.querySelector<HTMLElement>("[data-stage]");
    if (!stage) return;
    // 固定して通過する範囲（[data-track] があればそれ、無ければ root 全体）
    const track = root.querySelector<HTMLElement>("[data-track]") ?? root;
    const scene = setup(root, stage);
    let pin = 0;
    let lastP = -1;
    let frame = 0;
    let alive = true;

    let stickyTop = 0;
    const progress = () => {
      if (pin <= 0) return 0;
      const top = track.getBoundingClientRect().top;
      return clamp01((stickyTop - top) / pin);
    };
    const render = () => {
      frame = 0;
      if (!alive) return;
      const p = progress();
      if (Math.abs(p - lastP) < 0.0004) return;
      lastP = p;
      scene.render(p);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(render);
    };
    const measure = () => {
      if (!alive) return;
      scene.measure(stage);
      stickyTop = parseFloat(getComputedStyle(stage).top) || 0;
      pin = track.offsetHeight - stage.offsetHeight;
      lastP = -1;
      render();
    };

    let lastW = 0;
    let measureFrame = 0;
    const ro = new ResizeObserver(() => {
      const w = stage.clientWidth;
      if (w === lastW) return;
      lastW = w;
      cancelAnimationFrame(measureFrame);
      measureFrame = requestAnimationFrame(measure);
    });
    ro.observe(stage);
    const io = new IntersectionObserver(([e]) => {
      root.dataset.offscreen = String(!e.isIntersecting);
    });
    io.observe(root);

    const cleanup = () => {
      alive = false;
      window.removeEventListener("scroll", schedule);
      reduced.removeEventListener("change", onReduced);
      ro.disconnect();
      io.disconnect();
      cancelAnimationFrame(frame);
      cancelAnimationFrame(measureFrame);
    };
    function onReduced() {
      if (reduced.matches) {
        cleanup();
        root!.dataset.motion = "static";
      }
    }
    window.addEventListener("scroll", schedule, { passive: true });
    reduced.addEventListener("change", onReduced);
    document.fonts?.ready.then(measure);
    root.dataset.ready = "true";
    return cleanup;
    // setup は初回だけ使う（場面ごとの固定処理）
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rootRef]);
}
