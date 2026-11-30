// 決済完了（§4）。検証はクライアントからサーバーAPIを呼んで行う。
import { Suspense } from "react";
import { generateMeta } from "@/lib/seo";
import { CheckoutCompleteView } from "@/components/pro/CheckoutCompleteView";
import { PRO_BASE_PATH } from "@/lib/pro/product";

export const dynamic = "force-dynamic";

export const metadata = generateMeta({
  title: "お申し込み完了",
  description: "お申し込みの完了確認。",
  path: `${PRO_BASE_PATH}/checkout/complete`,
  noIndex: true,
});

export default function Page() {
  return (
    // useSearchParams を使うため Suspense 境界が必要。
    <Suspense fallback={<div className="max-w-xl mx-auto px-4 py-20 text-center text-slate-500">読み込み中…</div>}>
      <CheckoutCompleteView />
    </Suspense>
  );
}
