import "server-only";
// サーバー側で表示言語を決める：?lang=（middleware が Cookie に移す）→ Cookie → Accept-Language → 日本語
import { cookies, headers } from "next/headers";
import { DEFAULT_LOCALE, LANG_COOKIE, detectLocale, parseAcceptLanguage, parseLocale, type Locale } from "./locales";

export async function getRequestLocale(): Promise<Locale> {
  try {
    const fromCookie = parseLocale((await cookies()).get(LANG_COOKIE)?.value);
    if (fromCookie) return fromCookie;
    return detectLocale(parseAcceptLanguage((await headers()).get("accept-language")));
  } catch {
    return DEFAULT_LOCALE;
  }
}
