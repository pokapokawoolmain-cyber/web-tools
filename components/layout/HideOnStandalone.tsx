"use client";
// 国別紹介ページでは、共通のヘッダー・フッターを出さない（それ以外のページには影響しない）
import { usePathname } from "next/navigation";
import { isStandaloneRoute } from "@/lib/layout-standalone";

export function HideOnStandalone({ children }: { children: React.ReactNode }) {
  return isStandaloneRoute(usePathname()) ? null : <>{children}</>;
}
