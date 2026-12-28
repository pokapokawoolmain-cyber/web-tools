// ============================================================
// middleware は Mochico の画面でだけ動く。
//   * アプリ本体の画面：セッション更新
//   * ?lang=（表示言語の指定）があれば Cookie（mochico_lang）に残す。以降の画面も同じ言語で表示する
//   * 公開 LP（/mochico）は ?lang= があるときだけ動き、言語別の静的ページ（/mochico/l/<lang>）を返す
//     （?lang= の無い /mochico・アイコン・OG 画像・マニフェスト・ToolBox の既存ページには一切介入しない）
// ============================================================
import { NextResponse, type NextRequest } from "next/server";
import { refreshGoodsSession } from "@/lib/goods/supabase/middleware";
import { LANG_COOKIE, LANG_COOKIE_MAX_AGE, LANG_PARAM, LOCALE_PARAM, parseLocale } from "@/lib/mochico/i18n/locales";

export async function middleware(request: NextRequest) {
  const locale = parseLocale(request.nextUrl.searchParams.get(LANG_PARAM));
  // 同じリクエストの描画でも新しい言語を使う（Cookie の書き戻しは下で）
  if (locale) request.cookies.set(LANG_COOKIE, LOCALE_PARAM[locale]);

  let response: NextResponse;
  if (request.nextUrl.pathname === "/mochico") {
    if (!locale || locale === "ja") response = NextResponse.next({ request });
    else {
      const url = request.nextUrl.clone();
      url.pathname = `/mochico/l/${LOCALE_PARAM[locale]}`;
      url.search = "";
      response = NextResponse.rewrite(url, { request });
    }
  } else {
    response = await refreshGoodsSession(request);
  }

  if (locale) {
    response.cookies.set(LANG_COOKIE, LOCALE_PARAM[locale], {
      path: "/mochico",
      maxAge: LANG_COOKIE_MAX_AGE,
      sameSite: "lax",
      secure: request.nextUrl.protocol === "https:",
    });
  }
  return response;
}

export const config = {
  matcher: [
    "/mochico/(app|events|settings|login|auth|s|account|lists)",
    "/mochico/(app|events|settings|login|auth|s|account|lists)/:path*",
    { source: "/mochico", has: [{ type: "query", key: "lang" }] },
  ],
};
