// ============================================================
// Mochico の表示言語（サーバー・クライアント共用）
//   * 日本語が既定。英語・繁体字（台湾）・韓国語の3言語を追加
//   * URL では ?lang=en / zh-tw / ko で指定する（日本語は指定なし。?lang=ja でも可）
//   * 指定された言語は Cookie（mochico_lang・/mochico 配下）に残し、次の画面でも同じ言語にする
//   * 指定が無いときは、ブラウザの言語（Accept-Language）から決める
//   * 翻訳するのは画面の文言だけ。イベント名・グッズ名などユーザーが入力したデータは翻訳しない
// ============================================================

export const LOCALES = ["ja", "en", "zh-TW", "ko"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "ja";

export const LANG_PARAM = "lang";
export const LANG_COOKIE = "mochico_lang";
export const LANG_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

/** URL（?lang=）での書き方 */
export const LOCALE_PARAM: Record<Locale, string> = { ja: "ja", en: "en", "zh-TW": "zh-tw", ko: "ko" };
/** 切替ボタンに出す名前（その言語自身の書き方） */
export const LOCALE_LABEL: Record<Locale, string> = { ja: "日本語", en: "English", "zh-TW": "繁體中文", ko: "한국어" };
/** html の lang・hreflang */
export const LOCALE_HTML_LANG: Record<Locale, string> = { ja: "ja", en: "en", "zh-TW": "zh-Hant-TW", ko: "ko" };
export const LOCALE_HREFLANG: Record<Locale, string> = { ja: "ja", en: "en", "zh-TW": "zh-TW", ko: "ko" };
/** og:locale */
export const LOCALE_OG: Record<Locale, string> = { ja: "ja_JP", en: "en_US", "zh-TW": "zh_TW", ko: "ko_KR" };
/** 数字・日付の書式 */
export const LOCALE_INTL: Record<Locale, string> = { ja: "ja-JP", en: "en-US", "zh-TW": "zh-TW", ko: "ko-KR" };
/** OG 画像の Google Fonts（ラテン文字は JP のフォントにも入っている） */
export const LOCALE_FONT: Record<Locale, string> = { ja: "Noto Sans JP", en: "Noto Sans JP", "zh-TW": "Noto Sans TC", ko: "Noto Sans KR" };

/** ?lang= の値 → Locale（大文字小文字・zh_TW・zh-Hant も受け付ける）。無効なら null */
export function parseLocale(v: string | null | undefined): Locale | null {
  if (!v) return null;
  const k = v.trim().toLowerCase().replace("_", "-");
  if (k === "ja" || k === "jp") return "ja";
  if (k === "en") return "en";
  if (k === "ko" || k === "kr") return "ko";
  if (k === "zh-tw" || k === "zh-hant" || k === "tw" || k === "zh-hk" || k === "zh-hant-tw") return "zh-TW";
  return null;
}

/**
 * Accept-Language（または navigator.languages）から決める。
 *   優先度の高い順に見て、最初に対応できる言語を使う。中国語はどの地域でも繁体字版、
 *   それ以外の未対応の言語（タイ語・スペイン語など）は英語。何も無ければ日本語
 */
export function detectLocale(langs: readonly string[]): Locale {
  for (const raw of langs) {
    const l = raw.trim().toLowerCase();
    if (!l || l === "*") continue;
    if (l.startsWith("ja")) return "ja";
    if (l.startsWith("ko")) return "ko";
    if (l.startsWith("zh")) return "zh-TW";
    if (l.startsWith("en")) return "en";
    return "en";
  }
  return DEFAULT_LOCALE;
}

/** "en-US,en;q=0.9,ja;q=0.8" → 優先度順の配列 */
export function parseAcceptLanguage(header: string | null | undefined): string[] {
  if (!header) return [];
  return header
    .split(",")
    .map((part, i) => {
      const [tag, ...params] = part.trim().split(";");
      const q = params.map((p) => p.trim()).find((p) => p.startsWith("q="));
      return { tag: tag.trim(), q: q ? Number(q.slice(2)) || 0 : 1, i };
    })
    .filter((x) => x.tag && x.q > 0)
    .sort((a, b) => b.q - a.q || a.i - b.i)
    .map((x) => x.tag);
}

/**
 * 国別の紹介ページがある言語。その言語の紹介ページはここの URL を正とし、/mochico?lang=… はここへ移す（middleware）。
 * 韓国版・英語版を作ったら足す（同時に /mochico/l/<lang> の生成対象から外れる）
 */
export const COUNTRY_LP_PATH: Partial<Record<Locale, string>> = { "zh-TW": "/mochico/tw" };

/** path に ?lang= を付けた URL（日本語は付けない） */
export function withLang(path: string, locale: Locale): string {
  if (locale === "ja") return path;
  return `${path}${path.includes("?") ? "&" : "?"}${LANG_PARAM}=${LOCALE_PARAM[locale]}`;
}
