// ========================================
// アーチェリー会員証 Wallet 追加ページ（サブコンテンツ）
// 会員証ツールは東京都アーチェリー協会向けに刷新し、独立した Vercel プロジェクト
// （archery-wallet）へ移した。ここは旧URLを残すための転送だけを行う。
// 独自ドメイン（archery-wallet.toolboxjp.com）の DNS が通ったら DESTINATION を差し替える。
// Route Handler で独立配信するため、toolboxjp の Header/Footer/デザインには非干渉。
// ========================================

const DESTINATION = "https://archery-wallet.vercel.app/";

export const dynamic = "force-static";

export function GET() {
  // 転送先は今後ドメイン変更があるため、恒久（308）ではなく一時（307）で返す
  return new Response(null, {
    status: 307,
    headers: {
      Location: DESTINATION,
      "Cache-Control": "public, max-age=300",
    },
  });
}
