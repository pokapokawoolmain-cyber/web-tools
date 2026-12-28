import "server-only";
// ============================================================
// 共有リンクを SNS・チャットに貼ったときのプレビュー（タイトル・説明・画像）
//
// 人が開いたときは今までどおり /mochico/s/<token> → Cookie → /mochico/s/view（トークンを URL・解析に出さない）。
// SNS のリンクプレビュー取得（X・LINE・Facebook・Slack・Discord など）は Cookie を持たずにリダイレクトを
// たどるため、そのままでは「共有されたグッズリスト」の汎用表示になる。そこで取得ボットにだけ、
// スクリプト・解析タグの無い最小の HTML（OG メタだけ）を返す。検索除外（noindex）は維持する。
//
// 載せるのは共有ページで誰でも見られる情報だけ（イベント名・点数・合計・カバー画像）。
// 作成者・参加者・所持状態は載せない。トークンはログに出さない。
// ============================================================
import { ImageResponse } from "next/og";
import type { SharedCatalog } from "./share";
import { catalogTotal } from "./share-total";
import { loadFont } from "@/lib/mochico/article-og";
import { MascotSvg } from "@/lib/mochico/icon-render";
import { LOCALES, LOCALE_FONT, LOCALE_HREFLANG, LOCALE_HTML_LANG, LOCALE_OG, withLang, type Locale } from "@/lib/mochico/i18n/locales";
import { appDict } from "@/lib/mochico/i18n/dict";

/** プレビュー（ボット向け HTML・OG 画像）の言語別の文言。イベント名は翻訳しない */
const PREVIEW: Record<Locale, {
  desc: (event: string, count: number, total: string | null, unpriced: number) => string;
  fallbackDesc: string;
  count: (n: number) => string;
  total: (yen: string) => string;
  kicker: string;
  foot: string;
}> = {
  ja: {
    desc: (e, c, t, u) => `${e}のグッズ全${c}点のリスト。${t ? `1つずつ買うと合計${t}${u > 0 ? `（価格未登録${u}点を除く）` : ""}。` : ""}Mochicoで自分の持ち物をチェックできます（無料）。`,
    fallbackDesc: "推し活グッズの持ち物管理アプリ Mochico の共有リストです。",
    count: (n) => `グッズ全${n}点`,
    total: (y) => `合計 ${y}`,
    kicker: "Mochico の共有リスト",
    foot: "自分の持ち物をチェックできます（無料）",
  },
  en: {
    desc: (e, c, t, u) => `Merch list for ${e}: ${c} items.${t ? ` One of each comes to ${t}${u > 0 ? ` (excluding ${u} unpriced)` : ""}.` : ""} Check off what you've got on Mochico (free).`,
    fallbackDesc: "A shared list on Mochico, the app for keeping track of your fan merch.",
    count: (n) => `${n} items`,
    total: (y) => `Total ${y}`,
    kicker: "Shared list on Mochico",
    foot: "Check off what you've got — free",
  },
  "zh-TW": {
    desc: (e, c, t, u) => `${e}的周邊清單，共 ${c} 項。${t ? `每項各買一個合計 ${t}${u > 0 ? `（不含未登錄價格的 ${u} 項）` : ""}。` : ""}用 Mochico 記錄自己入手的周邊（免費）。`,
    fallbackDesc: "追星周邊管理 App「Mochico」的分享清單。",
    count: (n) => `周邊共 ${n} 項`,
    total: (y) => `合計 ${y}`,
    kicker: "Mochico 分享清單",
    foot: "記錄自己入手的周邊（免費）",
  },
  ko: {
    desc: (e, c, t, u) => `${e} 굿즈 전 ${c}종 리스트.${t ? ` 하나씩 사면 합계 ${t}${u > 0 ? ` (가격 미등록 ${u}종 제외)` : ""}.` : ""} Mochico로 내 굿즈를 체크할 수 있어요 (무료).`,
    fallbackDesc: "덕질 굿즈 관리 앱 Mochico의 공유 리스트예요.",
    count: (n) => `굿즈 전 ${n}종`,
    total: (y) => `합계 ${y}`,
    kicker: "Mochico 공유 리스트",
    foot: "내 굿즈를 체크할 수 있어요 (무료)",
  },
};

/** リンクプレビューを取りに来るボット（検索エンジンのクローラーは含めない＝今までどおりリダイレクト） */
const PREVIEW_BOT_RE =
  /Twitterbot|facebookexternalhit|Facebot|meta-externalagent|Slackbot-LinkExpanding|Slack-ImgProxy|Discordbot|TelegramBot|WhatsApp|LinkedInBot|Line(?:bot)?\/|line-poker|Pinterestbot|SkypeUriPreview|redditbot|Embedly|Iframely|Mastodon|Bluesky|Cardyb|Applebot|Google-PageRenderer|Hatena|Misskey/i;

export const isLinkPreviewBot = (ua: string | null | undefined): boolean => !!ua && PREVIEW_BOT_RE.test(ua);

export const OG_SIZE = { width: 1200, height: 630 };

/** タイトル：「{イベント名} グッズ一覧 全{点数}点・合計{金額}円」（Muse 依頼の書式） */
export function shareTitle(catalog: SharedCatalog, l: Locale = "ja"): string {
  const sum = catalogTotal(catalog.goods);
  if (l === "ja") {
    const total = sum.priced > 0 ? `・合計${sum.total.toLocaleString("ja-JP")}円` : "";
    return `${catalog.event.title} グッズ一覧 全${catalog.goods.length}点${total}`;
  }
  return appDict(l).share.metaTitle(catalog.event.title, catalog.goods.length, sum.priced > 0 ? `¥${sum.total.toLocaleString("ja-JP")}` : null);
}

function shareDescription(catalog: SharedCatalog, l: Locale): string {
  const sum = catalogTotal(catalog.goods);
  const yen = l === "ja" ? `${sum.total.toLocaleString("ja-JP")}円` : `¥${sum.total.toLocaleString("ja-JP")}`;
  return PREVIEW[l].desc(catalog.event.title, catalog.goods.length, sum.priced > 0 ? yen : null, sum.unpriced);
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** プレビュー取得ボット向けの最小 HTML。catalog が null（無効・期限切れ等）のときは汎用の表示 */
export function sharePreviewHtml({ catalog, pageUrl, imageUrl, locale = "ja" }: { catalog: SharedCatalog | null; pageUrl: string; imageUrl: string | null; locale?: Locale }): string {
  const title = catalog ? `${shareTitle(catalog, locale)} | Mochico` : `${appDict(locale).share.metaFallback} | Mochico`;
  const desc = catalog ? shareDescription(catalog, locale) : PREVIEW[locale].fallbackDesc;
  // 言語別の URL（?lang=）。共有ページは検索に出さないが、SNS・チャットが言語版を見分けられるように付ける
  const alternates =
    LOCALES.map((l) => `<link rel="alternate" hreflang="${LOCALE_HREFLANG[l]}" href="${esc(withLang(pageUrl, l))}">`).join("") +
    `<link rel="alternate" hreflang="x-default" href="${esc(pageUrl)}">`;
  const ogLocales =
    `<meta property="og:locale" content="${LOCALE_OG[locale]}">` +
    LOCALES.filter((l) => l !== locale).map((l) => `<meta property="og:locale:alternate" content="${LOCALE_OG[l]}">`).join("");
  const selfUrl = withLang(pageUrl, locale);
  const img = imageUrl
    ? `<meta property="og:image" content="${esc(imageUrl)}"><meta property="og:image:width" content="${OG_SIZE.width}"><meta property="og:image:height" content="${OG_SIZE.height}"><meta name="twitter:image" content="${esc(imageUrl)}">`
    : "";
  return `<!DOCTYPE html><html lang="${LOCALE_HTML_LANG[locale]}"><head><meta charset="utf-8"><meta name="robots" content="noindex, nofollow"><meta name="referrer" content="no-referrer"><title>${esc(title)}</title><meta name="description" content="${esc(desc)}"><meta property="og:type" content="website"><meta property="og:site_name" content="Mochico"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${esc(selfUrl)}">${ogLocales}${alternates}${img}<meta name="twitter:card" content="${imageUrl ? "summary_large_image" : "summary"}"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(desc)}"></head><body><p>${esc(title)}</p></body></html>`;
}

/** satori は WebP を描けないので、カバーは sharp で JPEG にして data URL で渡す。失敗したらカバー無しで描く */
async function coverDataUrl(url: string | null): Promise<string | null> {
  if (!url) return null;
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(4000) });
    if (!res.ok) return null;
    const buf = Buffer.from(await res.arrayBuffer());
    const sharp = (await import("sharp")).default;
    const jpg = await sharp(buf).rotate().resize(520, 520, { fit: "cover" }).jpeg({ quality: 82 }).toBuffer();
    return `data:image/jpeg;base64,${jpg.toString("base64")}`;
  } catch {
    return null;
  }
}

export async function renderShareOgImage(catalog: SharedCatalog | null, locale: Locale = "ja"): Promise<ImageResponse> {
  const p = PREVIEW[locale];
  const sum = catalog ? catalogTotal(catalog.goods) : null;
  const eventTitle = catalog?.event.title ?? appDict(locale).share.metaFallback;
  const count = catalog ? p.count(catalog.goods.length) : "";
  const total = sum && sum.priced > 0 ? p.total(`¥${sum.total.toLocaleString("ja-JP")}`) : "";
  const kicker = p.kicker;
  const foot = p.foot;

  // イベント名（ユーザーの入力・主に日本語）は日本語のフォント、画面の文言はその言語のフォントで描く
  const family = LOCALE_FONT[locale];
  const [cover, bold, regular, locBold, locRegular] = await Promise.all([
    coverDataUrl(catalog?.event.coverUrl ?? null),
    loadFont(eventTitle + count + total + "¥,0123456789", 800),
    loadFont(kicker + foot, 500),
    family !== "Noto Sans JP" ? loadFont(eventTitle + count + total, 800, family) : Promise.resolve(null),
    family !== "Noto Sans JP" ? loadFont(kicker + foot, 500, family) : Promise.resolve(null),
  ]);
  const fonts = [
    ...(locBold ? [{ name: "NotoLoc", data: locBold, weight: 800 as const, style: "normal" as const }] : []),
    ...(locRegular ? [{ name: "NotoLoc", data: locRegular, weight: 500 as const, style: "normal" as const }] : []),
    ...(bold ? [{ name: "NotoJP", data: bold, weight: 800 as const, style: "normal" as const }] : []),
    ...(regular ? [{ name: "NotoJP", data: regular, weight: 500 as const, style: "normal" as const }] : []),
  ];
  const titleSize = eventTitle.length > 28 ? 46 : eventTitle.length > 16 ? 54 : 64;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          padding: "0 72px",
          background: "linear-gradient(135deg, #ffffff 0%, #f6f1ff 45%, #fdeef6 100%)",
          fontFamily: locBold || locRegular ? "NotoLoc, NotoJP" : "NotoJP",
          color: "#1b1430",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", flex: 1, paddingRight: 40 }}>
          <div style={{ display: "flex", alignItems: "center", alignSelf: "flex-start", fontSize: 26, fontWeight: 500, color: "#5a2fd2", background: "#efe9ff", borderRadius: 999, padding: "8px 22px" }}>
            <MascotSvg size={30} />
            <span style={{ marginLeft: 10 }}>{kicker}</span>
          </div>
          <div style={{ marginTop: 30, fontSize: titleSize, fontWeight: 800, lineHeight: 1.22, display: "flex" }}>{eventTitle}</div>
          {count ? <div style={{ marginTop: 26, fontSize: 38, fontWeight: 800, color: "#3e3756", display: "flex" }}>{count}</div> : null}
          {total ? <div style={{ marginTop: 6, fontSize: 64, fontWeight: 800, color: "#5a2fd2", display: "flex" }}>{total}</div> : null}
          <div style={{ marginTop: 30, fontSize: 24, fontWeight: 500, color: "#625b7c", display: "flex" }}>{foot}</div>
        </div>
        <div
          style={{
            width: 400,
            height: 400,
            borderRadius: 48,
            overflow: "hidden",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "linear-gradient(160deg, #f4efff 0%, #e4d9ff 100%)",
            boxShadow: "0 18px 50px rgba(90,47,210,0.18)",
          }}
        >
          {cover ? (
            // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
            <img src={cover} width={400} height={400} style={{ objectFit: "cover" }} />
          ) : (
            <MascotSvg size={260} />
          )}
        </div>
      </div>
    ),
    fonts.length > 0 ? { ...OG_SIZE, fonts } : OG_SIZE
  );
}
