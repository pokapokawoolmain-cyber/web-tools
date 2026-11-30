// ========================================
// robots.txt生成
// /robots.txt にアクセスすると自動生成される
// ========================================
import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/utils";

export default function robots(): MetadataRoute.Robots {
  const siteUrl = getSiteUrl();

  // Buyer Test 用のPreview環境では、サイト全体を索引させない。
  // Vercelのpreviewは既定でnoindexだが、環境変数だけで同じ保証を掛けられるようにしておく
  // （独自ドメインへ載せた場合もpreviewとして扱えるようにするため）。
  if (process.env.PRO_ENVIRONMENT === "preview") {
    return { rules: { userAgent: "*", disallow: "/" } };
  }

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // 顧客の業務データを含む画面と社内用コンソールは索引させない。
      // 各ページ側でも noindex を出しているが、クロール自体を避ける。
      disallow: ["/orders/", "/pro/ops"],
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
