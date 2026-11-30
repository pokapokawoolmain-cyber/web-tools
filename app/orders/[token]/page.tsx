// ============================================================
// ご注文ページ（§9）
//
// 【Operation 04.1】store を直接読むのをやめた。
//
// 以前はここで findOrderByToken() を呼んでいたが、Vercel では
// このページの関数と /api/pro/* の関数が別インスタンスになり、
// fsストアの /tmp が共有されないため、購入直後に必ず404になった。
// データ取得は OrderView（Client）が API 経由で行う。
//
// このファイルの責務は「トークンの形式検証」と「メタデータ」のみ。
// ============================================================
import { notFound } from "next/navigation";
import { isValidAccessToken } from "@/lib/pro/ids";
import { OrderView } from "@/components/pro/OrderView";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "ご注文ページ | EC / CSV 月次締めオートパック",
  robots: { index: false, follow: false },
};

export default async function Page({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;

  // 形式が不正なトークンはストアへ問い合わせるまでもなく拒否する。
  // 「存在しない注文」と同じ応答にして、列挙の手がかりを与えない。
  if (!isValidAccessToken(token)) notFound();

  return (
    <div className="bg-white">
      <OrderView token={token} />
    </div>
  );
}
