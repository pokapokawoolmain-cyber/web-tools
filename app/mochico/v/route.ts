// 訪問・ボタン押下の件数を数える入口（ブラウザの sendBeacon から。lib/goods/attribution.ts 参照）
//   受け取るのは種類と記事slug（utm_campaign）だけ。応答は常に 204（計測の失敗で画面を止めない）
import type { NextRequest } from "next/server";
import { BEACON_KINDS, cleanValue, isBotUa, type VisitKind } from "@/lib/goods/attribution";
import { isSameOrigin } from "@/lib/goods/http";
import { goodsAdminClient } from "@/lib/goods/supabase/admin";

export const runtime = "nodejs";
const NO_CONTENT = () => new Response(null, { status: 204, headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex" } });

/**
 * ブラウザのページからの送信だけを数える。
 *   Origin が同じサイト（無い送信は数えない）、Sec-Fetch-Site がある場合は same-origin。
 *   2026-12-08 にスクリプトからの直接送信と見られる大量の件数（紹介ページ 1日2万件）があったための条件
 */
function fromOurPage(request: NextRequest): boolean {
  if (!request.headers.get("origin") || !isSameOrigin(request)) return false;
  const site = request.headers.get("sec-fetch-site");
  return site === null || site === "same-origin";
}

export async function POST(request: NextRequest) {
  if (!fromOurPage(request) || isBotUa(request.headers.get("user-agent"))) return NO_CONTENT();
  let kind = "";
  let campaign = "";
  try {
    const body = new URLSearchParams(await request.text());
    kind = body.get("k") ?? "";
    campaign = cleanValue(body.get("c"));
  } catch {
    return NO_CONTENT();
  }
  if (!BEACON_KINDS.includes(kind as VisitKind)) return NO_CONTENT();
  try {
    const { error } = await goodsAdminClient().rpc("mochico_count_visit", { p_kind: kind, p_campaign: campaign });
    if (error) console.error("[mochico-visit] rpc failed", error.code);
  } catch {
    console.error("[mochico-visit] unexpected failure");
  }
  return NO_CONTENT();
}
