"use client";
// ============================================================
// 広告を出さない公開ページ（Mochico 紹介ページ /mochico、SNS Starter Kit /sns-starter-kit 配下）を広告なしに保つ
//   直接開いた場合は <head> の PrivateAppGuard が自動広告を止める（ここでは何もしない）。
//   サイト内リンク（クライアント遷移）で来た場合は、前のページで動き始めた自動広告が
//   止まらず本文に広告が差し込まれることがあるので、1回だけ再読み込みして開き直す。
//
//   2026-12-19 修正：以前は「adsbygoogle.pauseAdRequests が 1 でなければ再読み込み」と
//   判定していたが、広告スクリプトの読み込み後はこの値が残らないため、直接開いても毎回
//   再読み込みが繰り返されていた。今は「このページを直接開いたか」で判定し、
//   さらに短時間に2回は再読み込みしない。
// ============================================================
import { useEffect } from "react";
import { MOCHICO_AD_FREE_PATH_RE } from "@/lib/mochico/private-paths";
import { TOOLBOX_AD_FREE_PATH_RE } from "@/lib/analytics/private-paths";

const isAdFreePath = (p: string) => MOCHICO_AD_FREE_PATH_RE.test(p) || TOOLBOX_AD_FREE_PATH_RE.test(p);

type AdsQueue = { loaded?: boolean };
const KEY = "mochico-adfree-reload";
const COOLDOWN_MS = 30_000;

export function AdFreeGuard() {
  useEffect(() => {
    // 最初に読み込んだ URL が広告を止めるページなら、<head> で広告は止まっている
    const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    let loadedHere = true;
    try {
      if (nav?.name) loadedHere = isAdFreePath(new URL(nav.name).pathname);
    } catch {
      loadedHere = true;
    }
    if (loadedHere) return;

    const ads = (window as unknown as { adsbygoogle?: AdsQueue }).adsbygoogle;
    if (!ads?.loaded) return;
    try {
      const last = Number(sessionStorage.getItem(KEY) ?? 0);
      if (Date.now() - last < COOLDOWN_MS) return;
      sessionStorage.setItem(KEY, String(Date.now()));
    } catch {
      return; // 記録できない環境では繰り返しを防げないので、再読み込みしない
    }
    window.location.reload();
  }, []);
  return null;
}
