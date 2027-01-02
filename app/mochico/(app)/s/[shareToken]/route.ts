// ============================================================
// 共有URL /mochico/s/<token> の入口
//
// ページを描画せず、トークンをリストごとの HttpOnly Cookie に移して /mochico/s/view?l=<目印> へ 303 リダイレクトする。
//   * この応答には HTML もスクリプトも無い → アクセス解析がトークン入り URL を記録しない
//   * 以降の画面（閲覧・ログイン・参加）の URL にトークンが出ない
// トークンの正否はここでは判定しない（/mochico/s/view でサーバー側検証）。ログにも出さない。
//
// 例外: SNS・チャットのリンクプレビュー取得ボットには、OG メタだけの最小 HTML を返す
//   （Cookie を持たないため、リダイレクト先では汎用表示になってしまう）。lib/goods/share-preview.tsx 参照。
// ============================================================
import type { NextRequest } from "next/server";
import { redirectTo } from "@/lib/goods/http";
import { INVALID_LIST_ID, SHARE_COOKIE_MAX_AGE, SHARE_COOKIE_PATH, getSharedCatalog, isShareTokenFormat, readShareToken, shareCookieName, shareCookieValue, shareListId, staleShareCookies } from "@/lib/goods/share";
import { isLinkPreviewBot, sharePreviewHtml } from "@/lib/goods/share-preview";
import { IN_APP_CAMPAIGN, SRC_COOKIE, SRC_COOKIE_MAX_AGE, SRC_COOKIE_PATH, cleanValue, encodeSrc, isBotUa, isPrefetch } from "@/lib/goods/attribution";
import { goodsAdminClient } from "@/lib/goods/supabase/admin";
import { LANG_PARAM, LOCALE_PARAM, parseLocale } from "@/lib/mochico/i18n/locales";

function publicOrigin(request: NextRequest): string {
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host") ?? "www.toolboxjp.com";
  const proto = request.headers.get("x-forwarded-proto") ?? (request.nextUrl.protocol === "https:" ? "https" : "http");
  return `${proto}://${host}`;
}

export async function GET(request: NextRequest, { params }: { params: Promise<{ shareToken: string }> }) {
  const { shareToken } = await params;

  if (isLinkPreviewBot(request.headers.get("user-agent"))) {
    const valid = isShareTokenFormat(shareToken);
    const catalog = valid ? await getSharedCatalog(shareToken) : null;
    const ok = catalog?.status === "ok" ? catalog : null;
    const base = `${publicOrigin(request)}/mochico/s/${valid ? shareToken : ""}`;
    // ボットは Cookie・ブラウザ言語を持たないので、言語は URL の ?lang= だけで決める（無ければ日本語）
    const locale = parseLocale(request.nextUrl.searchParams.get(LANG_PARAM)) ?? "ja";
    const og = locale === "ja" ? `${base}/og` : `${base}/og?${LANG_PARAM}=${LOCALE_PARAM[locale]}`;
    const html = sharePreviewHtml({ catalog: ok, pageUrl: base, imageUrl: ok ? og : null, locale });
    return new Response(html, {
      status: 200,
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Referrer-Policy": "no-referrer",
        "Cache-Control": "public, max-age=0, s-maxage=600",
        "X-Robots-Tag": "noindex, nofollow",
        Vary: "User-Agent",
      },
    });
  }

  const listId = isShareTokenFormat(shareToken) ? shareListId(shareToken) : INVALID_LIST_ID;
  // このブラウザで開いたことのあるリスト（Cookie が残っている間）。開き直しは訪問に数えない
  const reopened = listId !== INVALID_LIST_ID && readShareToken(request.cookies, listId) === shareToken;
  const res = redirectTo(`/mochico/s/view?l=${listId}`);
  res.headers.set("Referrer-Policy", "no-referrer");
  res.headers.set("Cache-Control", "private, no-store");
  res.headers.set("X-Robots-Tag", "noindex, nofollow");
  if (listId !== INVALID_LIST_ID) {
    const name = shareCookieName(listId);
    for (const old of staleShareCookies(request.cookies, name)) res.cookies.set(old, "", { path: SHARE_COOKIE_PATH, maxAge: 0 });
    res.cookies.set(name, shareCookieValue(shareToken), {
      httpOnly: true,
      sameSite: "lax",
      secure: request.nextUrl.protocol === "https:",
      path: SHARE_COOKIE_PATH,
      maxAge: SHARE_COOKIE_MAX_AGE,
    });
  }

  // 流入元の計測（件数と記事slugだけ。トークンは渡さない）。失敗してもリダイレクトは止めない
  //   ボットと先読みは数えない。同じブラウザでの開き直しも数えない（紹介ページ・テンプレートと同じく、再訪で増やさない）
  if (!isBotUa(request.headers.get("user-agent")) && !isPrefetch(request.headers)) {
    const q = request.nextUrl.searchParams;
    const campaign = cleanValue(q.get("utm_campaign"));
    if (!reopened) {
      try {
        const { error } = await goodsAdminClient().rpc("mochico_count_visit", { p_kind: "share", p_campaign: campaign });
        if (error) console.error("[mochico-visit] rpc failed", error.code);
      } catch {
        console.error("[mochico-visit] unexpected failure");
      }
    }
    // アプリ内の「人気のリストから始める」から来た場合は、登録のきっかけとして記録しない
    if (campaign !== IN_APP_CAMPAIGN && !request.cookies.get(SRC_COOKIE)) {
      res.cookies.set(SRC_COOKIE, encodeSrc("share", q.get("utm_source") ?? "", campaign), {
        sameSite: "lax",
        secure: request.nextUrl.protocol === "https:",
        path: SRC_COOKIE_PATH,
        maxAge: SRC_COOKIE_MAX_AGE,
      });
    }
  }
  return res;
}
