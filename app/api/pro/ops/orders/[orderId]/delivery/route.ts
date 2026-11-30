// ============================================================
// POST /api/pro/ops/orders/[orderId]/delivery — 納品物の登録（社内用・§12）
//
// 納品できるのは READY_FOR_DELIVERY（= QA PASS済み）の注文だけ。
// 「開発用の中間ファイルをそのまま全部渡す」ことを避けるため、
// 登録するファイルは明示的にアップロードしたものだけになる。
// ============================================================
import { NextRequest } from "next/server";
import { handleRouteError, isOpsAuthorized, jsonError, jsonOk } from "@/lib/pro/api";
import { getStore } from "@/lib/pro/store";
import { setStatus } from "@/lib/pro/orders";
import { newFileId } from "@/lib/pro/ids";
import { MAX_FILE_SIZE_BYTES, buildFileMeta, safeDisplayName } from "@/lib/pro/files";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function POST(request: NextRequest, context: { params: Promise<{ orderId: string }> }) {
  try {
    if (!isOpsAuthorized(request)) return jsonError("認証が必要です。", 401);

    const { orderId } = await context.params;
    const store = getStore();
    const order = await store.getOrderById(orderId);
    if (!order) return jsonError("注文が見つかりませんでした。", 404);

    if (order.status !== "READY_FOR_DELIVERY") {
      return jsonError("QA完了後（納品準備済み）の注文にのみ登録できます。", 409);
    }

    const form = await request.formData();
    const entries = form.getAll("file").filter((f): f is File => f instanceof File);
    if (entries.length === 0) return jsonError("ファイルが選択されていません。", 400);

    const saved: string[] = [];
    for (const entry of entries) {
      if (entry.size > MAX_FILE_SIZE_BYTES) {
        return jsonError(`「${safeDisplayName(entry.name)}」がサイズ上限を超えています。`, 400);
      }
      const bytes = new Uint8Array(await entry.arrayBuffer());
      const meta = buildFileMeta({
        id: newFileId(),
        orderId: order.id,
        kind: "delivery",
        originalName: safeDisplayName(entry.name),
        sizeBytes: bytes.byteLength,
      });
      const stored = await store.putFile(meta, {
        bytes: Buffer.from(bytes),
        contentType: meta.contentType,
      });
      saved.push(stored.originalName);
    }

    const next = await setStatus(order, "DELIVERED");
    return jsonOk({ saved, status: next.status });
  } catch (error) {
    return handleRouteError(error);
  }
}
