// 「友だちに送る」: いま見ているリストの共有 URL を返す（POST のみ・Origin 検証）
//   アドレス欄の URL（/mochico/s/view?l=...）はほかの人には開けないため、元の共有 URL をここで渡す。
//   返すのは、この端末が共有 URL を開いて受け取ったものだけ。画面の HTML・URL・ログには出さない。
import { NextResponse, type NextRequest } from "next/server";
import { cookies } from "next/headers";
import { readShareToken } from "@/lib/goods/share";
import { isSameOrigin } from "@/lib/goods/http";

export async function POST(request: NextRequest) {
  const headers = { "Cache-Control": "private, no-store" };
  if (!isSameOrigin(request)) return NextResponse.json({ status: "forbidden" }, { status: 403, headers });
  const payload = (await request.json().catch(() => null)) as { list?: unknown } | null;
  const token = readShareToken(await cookies(), payload?.list);
  if (!token) return NextResponse.json({ status: "invalid" }, { status: 400, headers });
  return NextResponse.json({ status: "ok", path: `/mochico/s/${token}` }, { headers });
}
