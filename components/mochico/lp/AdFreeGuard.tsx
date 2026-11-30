"use client";
// ============================================================
// Mochico 紹介ページ（/mochico）を広告なしに保つ
//   直接開いた場合は <head> の PrivateAppGuard が自動広告を止める。
//   ただしサイト内リンク（クライアント遷移）で来た場合、前のページで動き始めた自動広告は
//   止まらず、本文に広告リンクが差し込まれることがある。そのときだけ1回再読み込みして、
//   広告を止めた状態で開き直す（2回目は pauseAdRequests=1 なので繰り返さない）。
// ============================================================
import { useEffect } from "react";

type AdsQueue = { loaded?: boolean; pauseAdRequests?: number };

export function AdFreeGuard() {
  useEffect(() => {
    const ads = (window as unknown as { adsbygoogle?: AdsQueue }).adsbygoogle;
    if (ads?.loaded && ads.pauseAdRequests !== 1) window.location.reload();
  }, []);
  return null;
}
