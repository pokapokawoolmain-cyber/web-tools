// ============================================================
// Mochico アプリ内部（個人データを扱う非公開ページ）のパス判定
//   公開LP（/mochico）や LP 用の画像・アイコンは含めない。
//   middleware の matcher・vercel.json の noindex ヘッダーと同じ範囲。
// ============================================================
export const MOCHICO_PRIVATE_PATH_RE = /^\/mochico\/(app|events|settings|login|auth|s|account|internal)(\/|$)/;

export const isMochicoPrivatePath = (pathname: string) => MOCHICO_PRIVATE_PATH_RE.test(pathname);

/**
 * 広告（AdSense 自動広告）を出さない公開ページ：Mochico の紹介ページ（/mochico）と国別の紹介ページ（/mochico/tw・/mochico/sg・/mochico/kr 配下）だけ。
 * GA4 の計測は止めない（LP の効果測定に使うため）。利用規約・プライバシーポリシー・ブログ等は対象外。
 */
export const MOCHICO_AD_FREE_PATH_RE = /^\/mochico(\/(tw|sg|kr)(\/list)?)?\/?$/;
