// ============================================================
// 要件フォーム（§5）
//
// 【Operation 04.1】store を直接読むのをやめた（理由は注文ページと同じ）。
// 既存の記入内容と提出済みファイルは、フォーム側がAPIから取得する。
// ============================================================
import { notFound } from "next/navigation";
import { isValidAccessToken } from "@/lib/pro/ids";
import { RequirementsLoader } from "@/components/pro/RequirementsLoader";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "内容のご記入 | EC / CSV 月次締めオートパック",
  robots: { index: false, follow: false },
};

export default async function Page({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  if (!isValidAccessToken(token)) notFound();

  return (
    <div className="bg-white">
      <RequirementsLoader token={token} />
    </div>
  );
}
