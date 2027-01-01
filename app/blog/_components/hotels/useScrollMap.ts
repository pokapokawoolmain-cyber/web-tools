// 動く地図の共通部分。スクロールに合わせて場面を進め、道（data-walk）に線を引き、光（data-dot）を歩かせる
//   walk … その場面までに、それぞれの道を歩いた割合（0〜1）。書いた順に進む道にする
import { useEffect, useRef, useState } from "react";

export function useScrollMap(steps: { walk: Record<string, number> }[]) {
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(steps.length - 1); // サーバーの表示は全体図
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
      const at = (k: string) => (calm.matches ? steps[t > 0.5 ? next : i].walk[k] : steps[i].walk[k] + (steps[next].walk[k] - steps[i].walk[k]) * t);
      let ride = 0; // 次の道を歩き出したら、光をそちらへ移す
      const done = paths.map((path, n) => {
        const p = at(path.dataset.walk!);
        path.style.strokeDasharray = `${lengths[n]}`;
        path.style.strokeDashoffset = `${lengths[n] * (1 - p)}`;
        if (p > 0.03) ride = n;
        return p;
      });
      const pt = paths[ride].getPointAtLength(lengths[ride] * done[ride]);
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
  }, [steps]);

  return { root, stage, step, live, unit };
}
