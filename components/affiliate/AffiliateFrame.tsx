"use client";
// アフィリエイト枠の外側。「PR」表記・表示とクリックの計測をここにまとめる（どの枠でも必ず付く）
import { useEffect, useId, useRef, type ReactNode } from "react";
import type { FrameType } from "@/lib/affiliate/placements";
import { trackAffiliateClick, trackAffiliateImpression } from "@/lib/analytics/affiliate";
import s from "./affiliate.module.css";

export function AffiliateFrame({
  frame,
  slug,
  title,
  advertiser,
  draft = false,
  pixel,
  children,
}: {
  frame: FrameType;
  slug: string;
  title: string;
  /** 広告の相手（じゃらんnet など） */
  advertiser: string;
  /** 広告リンクが未設定の確認用表示（プレビュー環境だけ） */
  draft?: boolean;
  /** 広告コードに付いている計測用の画像 */
  pixel?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const titleId = useId();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        trackAffiliateImpression(frame, slug);
      },
      { threshold: 0.3 },
    );
    io.observe(el);

    const onClick = (e: MouseEvent) => {
      // 発行されたままの広告コードには属性を足せないので、識別子は外側の要素からも探す
      const a = (e.target as Element | null)?.closest?.("a[href]");
      const item = a?.closest("[data-affiliate-item]")?.getAttribute("data-affiliate-item");
      if (item) trackAffiliateClick(frame, slug, item);
    };
    el.addEventListener("click", onClick);
    el.addEventListener("auxclick", onClick); // ホイールクリックで開いた分
    return () => {
      io.disconnect();
      el.removeEventListener("click", onClick);
      el.removeEventListener("auxclick", onClick);
    };
  }, [frame, slug]);

  return (
    <aside ref={ref} className={`not-prose ${s.frame} ${s[frame]}`} aria-labelledby={titleId} data-affiliate={frame}>
      <p id={titleId} className={s.title}>
        <span className={s.pr}>PR</span>
        {title}
      </p>
      {draft && <p className={s.draft}>確認用の表示です（広告リンクは未設定。本番には出ません）</p>}
      {children}
      <p className={s.note}>広告：{advertiser}。リンク先での申込み・購入により、ToolBoxJP が報酬を受け取ることがあります。</p>
      {pixel && (
        // eslint-disable-next-line @next/next/no-img-element -- 広告コードの計測用画像（最適化を通すと計測できない）
        <img src={pixel} alt="" width={1} height={1} className={s.pixel} />
      )}
    </aside>
  );
}
