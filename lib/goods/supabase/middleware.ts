// middleware 用: アクセスのたびにセッションを検証・更新し、Cookie を書き戻す。
import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { fetchWithTimeout } from "./fetch";
import { SRC_COOKIE, SRC_COOKIE_PATH, decodeSrc } from "../attribution";

export async function refreshGoodsSession(request: NextRequest) {
  const url = process.env.NEXT_PUBLIC_GOODS_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_GOODS_SUPABASE_ANON_KEY;
  let response = NextResponse.next({ request });
  if (!url || !anonKey) return response;

  const supabase = createServerClient(url, anonKey, {
    global: { fetch: fetchWithTimeout },
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        for (const { name, value } of cookiesToSet) request.cookies.set(name, value);
        response = NextResponse.next({ request });
        for (const { name, value, options } of cookiesToSet) response.cookies.set(name, value, options);
      },
    },
  });

  // getUser() は Auth サーバーでトークンを検証する（Cookie の自己申告を信用しない）
  const { data } = await supabase.auth.getUser();

  // 流入元（lib/goods/attribution.ts）: ログインできたら1回だけ記録して Cookie を消す。
  //   記録されるのは «登録して24時間以内» の人だけ（DB 側で判定）。既存ユーザーは消すだけ
  const src = request.cookies.get(SRC_COOKIE)?.value;
  if (src !== undefined && data.user) {
    const v = decodeSrc(src);
    if (v) {
      const { error } = await supabase.rpc("mochico_record_signup_source", { p_entry: v.entry, p_source: v.source, p_campaign: v.campaign });
      if (error) console.error("[mochico-src] rpc failed", error.code);
    }
    response.cookies.set(SRC_COOKIE, "", { path: SRC_COOKIE_PATH, maxAge: 0 });
  }
  return response;
}
