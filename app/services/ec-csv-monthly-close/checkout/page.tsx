// お申し込み（§4）。決済プロバイダの種別だけをサーバーから渡す。
import { generateMeta } from "@/lib/seo";
import { CheckoutView } from "@/components/pro/CheckoutView";
import { isTestPayment } from "@/lib/pro/payments";
import { PRO_BASE_PATH } from "@/lib/pro/product";

export const dynamic = "force-dynamic";

export const metadata = generateMeta({
  title: "お申し込み",
  description: "EC / CSV 月次締めオートパックのお申し込み手続き。",
  path: `${PRO_BASE_PATH}/checkout`,
  noIndex: true,
});

export default function Page() {
  return <CheckoutView testMode={isTestPayment()} />;
}
