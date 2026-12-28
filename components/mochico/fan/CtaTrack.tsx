"use client";
// ページ末尾のボタン（押した場所だけを計測する）
import Link from "next/link";
import { trackMochicoCtaClick } from "@/lib/analytics/mochico";

export function CtaTrack({ href, className, children }: { href: string; className?: string; children: React.ReactNode }) {
  return (
    <Link href={href} prefetch={false} className={className} onClick={() => trackMochicoCtaClick("final")}>
      {children}
    </Link>
  );
}
