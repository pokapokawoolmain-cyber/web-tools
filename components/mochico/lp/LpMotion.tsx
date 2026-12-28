"use client";
// ============================================================
// LP の動きの共通部分（JS が無くても LP は読める）
//   * reveal: 画面に入った要素だけを表示（IntersectionObserver・1回だけ）
//   * dock: ヒーローを過ぎたら、下に「いま見ているところ」と「はじめる」のバーを出す
//           （最後の CTA の面では隠す。ラベルは section の data-name）
//   * 画面外・タブ非表示のマスコットはアニメーションを止める
// ============================================================
import { useEffect, useRef, useState } from "react";
import { Mascot } from "../Mascot";
import { CtaLink } from "./CtaLink";
import s from "./landing.module.css";

export function LpMotion({ rootId, labels = { now: "いま見ているところ", start: "はじめる" } }: { rootId: string; labels?: { now: string; start: string } }) {
  const [show, setShow] = useState(false);
  const [label, setLabel] = useState("");
  const dockRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.getElementById(rootId);
    if (!root) return;
    root.dataset.enhanced = "true";

    // ---------- reveal ----------
    const revealIO = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          (e.target as HTMLElement).dataset.shown = "true";
          revealIO.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    root.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => revealIO.observe(el));

    // ---------- いま見ているところ ----------
    const sectionIO = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setLabel((e.target as HTMLElement).dataset.name ?? "");
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    root.querySelectorAll<HTMLElement>("section[data-name]").forEach((el) => sectionIO.observe(el));

    // ---------- バーの表示（ヒーローを過ぎてから・最後の面では隠す） ----------
    const hero = root.querySelector<HTMLElement>("[data-hero]");
    const final = root.querySelector<HTMLElement>("[data-final]");
    let frame = 0;
    const update = () => {
      frame = 0;
      const pastHero = hero ? hero.getBoundingClientRect().bottom < 0 : true;
      const atFinal = final ? final.getBoundingClientRect().top < window.innerHeight * 0.6 : false;
      setShow(pastHero && !atFinal);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();

    // ---------- 画面外のマスコットを止める ----------
    const mascotIO = new IntersectionObserver((entries) => {
      for (const e of entries) {
        const el = e.target as HTMLElement;
        if (e.isIntersecting && !document.hidden) delete el.dataset.paused;
        else el.dataset.paused = "true";
      }
    });
    root.querySelectorAll<HTMLElement>("[data-mascot]").forEach((el) => mascotIO.observe(el));

    return () => {
      revealIO.disconnect();
      sectionIO.disconnect();
      mascotIO.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [rootId]);

  return (
    <div ref={dockRef} className={s.dock} data-show={show} aria-hidden={!show} inert={!show}>
      <Mascot size={36} float={false} />
      <span className={s.dockLbl}>
        <small>{labels.now}</small>
        {label}
      </span>
      <CtaLink placement="dock" className={s.dockCta}>
        {labels.start}
      </CtaLink>
    </div>
  );
}
