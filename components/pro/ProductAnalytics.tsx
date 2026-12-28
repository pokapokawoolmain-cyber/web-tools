"use client";
// 商品ページ表示の計測（§14）。
// 表示のたびに1回だけ送る。StrictModeの二重実行で重複しないようrefで抑止する。
import { useEffect, useRef } from "react";
import { trackProProductView } from "@/lib/analytics/track";

export function ProductAnalytics({ purchaseEnabled }: { purchaseEnabled: boolean }) {
  const fired = useRef(false);

  useEffect(() => {
    if (fired.current) return;
    fired.current = true;
    trackProProductView(purchaseEnabled);
  }, [purchaseEnabled]);

  return null;
}
