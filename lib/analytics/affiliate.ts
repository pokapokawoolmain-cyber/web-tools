import { sendGAEvent } from "@next/third-parties/google";
import type { FrameType } from "@/lib/affiliate/placements";
import { createGaQueue, isGaReady } from "./ga-queue";

// ============================================================
// アフィリエイト枠の計測
//   affiliate_impression … 枠が画面に入ったとき（1ページにつき枠ごとに1回）
//   affiliate_click      … 枠の中の広告リンクの押下
// 枠クリック率 = affiliate_click ÷ affiliate_impression。
// 送るのは枠種別・記事スラッグ・押したリンクの識別子だけ。広告リンクの URL や個人情報は送らない。
// ============================================================

export const AFFILIATE_EVENT_REGISTRY = {
  affiliate_impression: {
    eventName: "affiliate_impression",
    category: "engagement",
    description: "アフィリエイト枠の表示。frame_type（travel / venue / hotel / essentials / accounting）・article_slug のみ付与。",
    service: "toolbox",
    northStarEligible: false,
    version: 1,
  },
  affiliate_click: {
    eventName: "affiliate_click",
    category: "conversion",
    description: "アフィリエイト枠の広告リンクの押下。frame_type・article_slug・item（エリア名のキーや商品の種類）のみ付与。",
    service: "toolbox",
    northStarEligible: false,
    version: 1,
  },
} as const;

type Params = { frame_type: FrameType; article_slug: string; item?: string };

// 画面を開いた直後は GA の準備前のことがあるので、待ち行列を通す
const push = createGaQueue<[string, Params]>(([name, params]) => sendGAEvent("event", name, { ...params, transport_type: "beacon" }), {
  isReady: isGaReady,
});

/** 例外は投げない（計測の失敗でリンクの遷移を止めない） */
function send(name: keyof typeof AFFILIATE_EVENT_REGISTRY, params: Params): void {
  try {
    if (typeof window !== "undefined") push([name, params]);
  } catch (e) {
    console.warn(`[analytics] ${name} send failed:`, e instanceof Error ? e.message : e);
  }
}

export const trackAffiliateImpression = (frame: FrameType, slug: string) => send("affiliate_impression", { frame_type: frame, article_slug: slug });
export const trackAffiliateClick = (frame: FrameType, slug: string, item: string) =>
  send("affiliate_click", { frame_type: frame, article_slug: slug, item });
