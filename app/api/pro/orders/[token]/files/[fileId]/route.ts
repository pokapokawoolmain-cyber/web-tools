// ============================================================
// GET    /api/pro/orders/[token]/files/[fileId] — ダウンロード
// DELETE /api/pro/orders/[token]/files/[fileId] — 削除（§8 削除フロー）
//
// cross-order leakage 対策の要:
//   fileId 単独では引かない。必ず「トークンから解決した order.id」と
//   組で問い合わせる。他人のfileIdを知っていても取得できない。
// ============================================================
import { NextRequest, NextResponse } from "next/server";
import { handleRouteError, jsonError, jsonOk, requireOrder } from "@/lib/pro/api";
import { getStore } from "@/lib/pro/store";
import { downloadHeaders, isExpired } from "@/lib/pro/files";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ token: string; fileId: string }> }
) {
  try {
    const { token, fileId } = await context.params;
    const order = await requireOrder(token);

    const found = await getStore().getFile(order.id, fileId);
    if (!found) {
      return jsonError("ファイルが見つかりませんでした。", 404);
    }

    // 期限切れは「存在するが取得できない」と明示する。
    // 黙って404にすると、顧客が消えた理由を問い合わせることになる。
    if (isExpired(found.meta)) {
      return jsonError("このファイルは保存期間を過ぎたため削除されています。", 410);
    }

    return new NextResponse(new Uint8Array(found.blob.bytes), {
      status: 200,
      headers: downloadHeaders(found.meta),
    });
  } catch (error) {
    return handleRouteError(error);
  }
}

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ token: string; fileId: string }> }
) {
  try {
    const { token, fileId } = await context.params;
    const order = await requireOrder(token);

    // 納品物は顧客側から消せない（納品の事実を消させない）。
    const found = await getStore().getFile(order.id, fileId);
    if (!found) return jsonError("ファイルが見つかりませんでした。", 404);
    if (found.meta.kind === "delivery") {
      return jsonError("納品物は削除できません。", 403);
    }

    const deleted = await getStore().deleteFile(order.id, fileId);
    return jsonOk({ deleted });
  } catch (error) {
    return handleRouteError(error);
  }
}
