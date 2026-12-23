import { sendGAEvent } from "@next/third-parties/google";
import type { Market } from "@/lib/goods/attribution";

// ============================================================
// Mochico 公開LP（/mochico）の計測。
//
// 対象は公開LPだけ。アプリ内部（/mochico/app・events・settings・login・auth・s・account・internal）
// では PrivateAppGuard が GA4 を無効化しており、その方針は変えない。
// このファイルの関数も LP の CTA からしか呼ばない。
//
// 送るのは「どの CTA が押されたか（placement）」だけ。個人情報・共有トークン・
// 入力内容は受け取れない signature にしてある。
//
// events.ts / track.ts とは別ファイルにしている（Product #01 の未統合作業と
// 同じファイルを触らないため）。統合時に EVENT_REGISTRY へ寄せてよい。
// ============================================================

/** hero = ファーストビュー / final = ページ末尾の CTA */
export type MochicoCtaPlacement = "hero" | "final" | "dock";

export const MOCHICO_EVENT_REGISTRY = {
  mochico_cta_click: {
    eventName: "mochico_cta_click",
    category: "conversion",
    description:
      "Mochico 公開LPの「Mochicoをはじめる」（/mochico/app へのリンク）の押下。placement のみ付与。遷移直前に送るため、ごく一部は送信前にページが閉じて欠ける可能性がある。",
    service: "toolbox",
    northStarEligible: false,
    version: 1,
  },
  mochico_country_pick: {
    eventName: "mochico_country_pick",
    category: "engagement",
    description:
      "国別の紹介ページ（/mochico/tw・sg・kr）で、グッズを最初に1つ選んだこと。ページを読み込むごとに1回だけ。market（国）のみ付与し、何を選んだかは送らない。",
    service: "toolbox",
    northStarEligible: false,
    version: 1,
  },
} as const;

/** 例外は投げない（計測の失敗で CTA の遷移を止めない）。 */
export function trackMochicoCtaClick(placement: MochicoCtaPlacement): void {
  try {
    if (typeof window === "undefined") return;
    sendGAEvent("event", "mochico_cta_click", { placement, transport_type: "beacon" });
  } catch (e) {
    console.warn("[analytics] mochico_cta_click send failed:", e instanceof Error ? e.message : e);
  }
}

const picked = new Set<Market>();

/** 国別の紹介ページで、最初の1つを選んだ（「見た」と「一覧を開いた」の間を見るため）。例外は投げない */
export function trackCountryPick(market: Market): void {
  try {
    if (typeof window === "undefined" || picked.has(market)) return;
    picked.add(market);
    sendGAEvent("event", "mochico_country_pick", { market });
  } catch (e) {
    console.warn("[analytics] mochico_country_pick send failed:", e instanceof Error ? e.message : e);
  }
}
