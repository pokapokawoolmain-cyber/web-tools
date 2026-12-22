// 「自分の管理に追加」: Cookie のトークンでサーバー側から参加 RPC を呼ぶ（POST のみ・Origin 検証）
//   event / goods はコピーしない。event_memberships に本人の1行を作るだけ（重複は DB が防ぐ）。
//   本文に未ログイン時の「持ってる／欲しい」（共有カタログのキー → owned|want）があれば、参加後に本人の記録として入れる。
//   書き込みは本人のセッション（RLS: 本人の行・参加中のイベントのグッズだけ）。すでにある記録は上書きしない。
import { createHash } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import { cookies } from "next/headers";
import { goodsServerClient } from "@/lib/goods/supabase/server";
import { SHARE_COOKIE, SHARE_COOKIE_PATH, isShareTokenFormat } from "@/lib/goods/share";
import { isSameOrigin } from "@/lib/goods/http";
import { sanitizeChecks, type ShareChecks } from "@/lib/goods/share-checks";

/** 共有カタログの goods.key と同じ作り方（sort_order + md5(id) の先頭8文字） */
const shareKey = (sortOrder: number, id: string) => `${sortOrder}-${createHash("md5").update(id).digest("hex").slice(0, 8)}`;

type Client = Awaited<ReturnType<typeof goodsServerClient>>;

/** 失敗しても参加そのものは成功扱い（チェックは画面でもう一度つけられる） */
async function importChecks(supabase: Client, userId: string, eventId: string, checks: ShareChecks): Promise<number> {
  if (Object.keys(checks).length === 0) return 0;
  const { data: goods, error } = await supabase.from("goods").select("id, sort_order, kind").eq("event_id", eventId).is("deleted_at", null);
  if (error || !goods) return 0;
  const owned: { goods_id: string; user_id: string; quantity: number; status: string }[] = [];
  const want: { goods_id: string; user_id: string }[] = [];
  for (const g of goods as { id: string; sort_order: number; kind: string }[]) {
    const c = checks[shareKey(g.sort_order, g.id)];
    // ランダム商品は絵柄ごとに記録するため、ここでは入れない（画面で絵柄を選んでもらう）
    if (c === "owned" && g.kind !== "random") owned.push({ goods_id: g.id, user_id: userId, quantity: 1, status: "owned" });
    else if (c === "want") want.push({ goods_id: g.id, user_id: userId });
  }
  const results = await Promise.all([
    owned.length ? supabase.from("ownerships").upsert(owned, { onConflict: "user_id,goods_id", ignoreDuplicates: true }) : null,
    want.length ? supabase.from("purchase_plans").upsert(want, { onConflict: "user_id,goods_id", ignoreDuplicates: true }) : null,
  ]);
  return results.some((r) => r?.error) ? 0 : owned.length + want.length;
}

export async function POST(request: NextRequest) {
  if (!isSameOrigin(request)) {
    return NextResponse.json({ status: "forbidden" }, { status: 403 });
  }
  const store = await cookies();
  const token = store.get(SHARE_COOKIE)?.value;
  if (!isShareTokenFormat(token)) return NextResponse.json({ status: "invalid" }, { status: 400 });

  const payload = (await request.json().catch(() => null)) as { checks?: unknown } | null;
  const checks = sanitizeChecks(payload?.checks);

  const supabase = await goodsServerClient();
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) return NextResponse.json({ status: "login_required" }, { status: 401 });

  const { data, error } = await supabase.rpc("goods_join_via_share", { p_token: token });
  if (error || !data) return NextResponse.json({ status: "error" }, { status: 500 });
  const result = data as { status: string; event_id?: string };
  // 作成者は自分のイベントで記録しているので、共有ページのチェックは入れない
  if ((result.status === "joined" || result.status === "already") && result.event_id) {
    await importChecks(supabase, auth.user.id, result.event_id, checks);
  }

  const res = NextResponse.json(
    { status: result.status, eventId: result.event_id ?? null },
    { headers: { "Cache-Control": "private, no-store" } }
  );
  // 参加できた（または既に参加済み）ならトークンはもう不要
  if (["joined", "already", "owner"].includes(result.status)) {
    res.cookies.set(SHARE_COOKIE, "", { path: SHARE_COOKIE_PATH, maxAge: 0 });
  }
  return res;
}
