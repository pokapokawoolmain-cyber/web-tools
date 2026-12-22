"use client";
// 紹介ページ・テンプレートページを開いたことを数え、最初に来た入口を Cookie に残す（lib/goods/attribution.ts）
//   送るのは種類と utm_campaign（記事slug）だけ
import { useEffect } from "react";
import { IN_APP_CAMPAIGN, SRC_COOKIE, SRC_COOKIE_MAX_AGE, SRC_COOKIE_PATH, VIEW_KINDS, cleanValue, encodeSrc, type Entry, type VisitKind } from "@/lib/goods/attribution";

/** 件数を1つ送る（ページ遷移中でも届くよう sendBeacon。失敗しても何もしない） */
export function sendVisit(kind: VisitKind, campaign = ""): void {
  try {
    if (VIEW_KINDS.includes(kind)) {
      const key = `mochico_v:${kind}:${location.pathname}`;
      if (sessionStorage.getItem(key)) return;
      sessionStorage.setItem(key, "1");
    }
    const body = new URLSearchParams({ k: kind, c: cleanValue(campaign) });
    if (!navigator.sendBeacon?.("/mochico/v", body)) {
      void fetch("/mochico/v", { method: "POST", body, keepalive: true }).catch(() => {});
    }
  } catch {
    // 計測の失敗で画面を止めない
  }
}

/** 今の URL の utm_campaign（記事slug）。無ければ '' */
export function currentCampaign(): string {
  try {
    return cleanValue(new URLSearchParams(window.location.search).get("utm_campaign"));
  } catch {
    return "";
  }
}

/** defaultCampaign: utm_campaign が無いときに使う名前（国別の紹介ページを日本語版と分けて数えるため） */
export function AcquisitionBeacon({ entry, defaultCampaign = "" }: { entry: Entry; defaultCampaign?: string }) {
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const campaign = cleanValue(q.get("utm_campaign")) || defaultCampaign;
    if (campaign !== IN_APP_CAMPAIGN && !document.cookie.split("; ").some((c) => c.startsWith(`${SRC_COOKIE}=`))) {
      const secure = location.protocol === "https:" ? "; Secure" : "";
      document.cookie = `${SRC_COOKIE}=${encodeSrc(entry, q.get("utm_source") ?? "", campaign)}; Path=${SRC_COOKIE_PATH}; Max-Age=${SRC_COOKIE_MAX_AGE}; SameSite=Lax${secure}`;
    }
    sendVisit(entry, campaign);
  }, [entry, defaultCampaign]);
  return null;
}
